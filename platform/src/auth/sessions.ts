import { getCookieCache } from "better-auth/cookies";
import { createMiddleware } from "hono/factory";
import type { Api, Env } from "../api/context";
import { createDatabase, type Database } from "../db/client";
import { patientDatabase } from "../db/patient";
import { FORGET_BOOKMARK } from "../db/replicas";
import type { Cookies } from "../shared/cookies";
import { json } from "../shared/http";
import { type Auth, createAuth } from "./auth";
import { type Account, saveIdentity } from "./identities";
import { ADMIN_ID, legacySetCookie, REALMS, type Realm, readLegacyValue, type Session } from "./legacy-cookies";

/** Who is signed in with this browser: as a student, as a member of the team, or both. */
export interface Sessions extends Partial<Record<Realm, Session>> {
  /** The student as whom a member of the team looks at the platform. */
  viewed?: number;
}

const realms = Object.keys(REALMS) as Realm[];
const tokenCookie = (realm: Realm) => `__Secure-dabei-${realm}.session_token`;

/**
 * Better Auth is started once per Worker instance: starting it takes several times the CPU time of reading a session.
 * Only finished instances are kept, because a request must never wait for a promise of another request.
 */
const started = new WeakMap<D1Database, Map<Realm, Auth>>();

async function authOf(env: Env, realm: Realm): Promise<Auth> {
  const kept = started.get(env.DB) ?? new Map<Realm, Auth>();
  const existing = kept.get(realm);
  if (existing) return existing;
  const created = createAuth(createDatabase(patientDatabase(env.DB)), realm, env.SECRET, env.PUBLIC_ORIGIN);
  await created.$context;
  started.set(env.DB, kept.set(realm, created));
  return created;
}

/**
 * The session as the browser got it, signed, at most five minutes ago. Checking the signature takes a fraction of the
 * CPU time of starting Better Auth, which a new Worker instance would otherwise do for its first request.
 */
async function remembered(env: Env, realm: Realm, request: Request, signedToken: string) {
  const options = { cookiePrefix: `dabei-${realm}`, isSecure: true, secret: env.SECRET };
  // a damaged cookie throws
  const cache = await getCookieCache(request, options).catch(() => null);
  // a token has no character that a cookie would encode
  if (!cache || cache.session.token !== signedToken.split(".")[0]) return;
  return cache.session as typeof cache.session & { realm?: string };
}

/** The session of one realm; `renewed` belongs on the answer: the browser keeps it for the next five minutes. */
async function readSession(env: Env, realm: Realm, request: Request, token: string) {
  let session = await remembered(env, realm, request, token);
  let renewed: string[] = [];
  if (!session) {
    const auth = await authOf(env, realm);
    const result = await auth.api.getSession({ headers: request.headers, returnHeaders: true });
    renewed = result.headers.getSetCookie();
    session = result.response?.session;
  }
  if (session?.realm !== realm) return { renewed };
  return { renewed, session: { realm, identity: session.userId, issuedAt: new Date(session.createdAt) } };
}

/** Opens a session for somebody who has proved who they are, and returns its cookies. */
export async function openSession(
  { env, var: { db } }: { env: Env; var: { db: Database } },
  realm: Realm,
  account: Account,
  issuedAt = new Date(),
): Promise<string[]> {
  const user = await saveIdentity(db, account);
  if (!user) return [];
  const response = await (await authOf(env, realm)).api.openSession({
    body: { user, issuedAt },
    headers: new Headers(),
    asResponse: true,
  });
  const old =
    env.LEGACY_COOKIES === "keep" ? [await legacySetCookie(env.SECRET, { realm, identity: user.id, issuedAt })] : [];
  return [...old, ...response.headers.getSetCookie()];
}

/** Ends the session of this browser, and returns the cookies that make the browser forget it. */
export async function closeSession(
  { env, req, var: { cookies } }: { env: Env; req: { raw: Request }; var: { cookies: Cookies } },
  realm: Realm,
): Promise<string[]> {
  const forgotten = [`${REALMS[realm].cookie}=; Path=/; Max-Age=0`, ...(realm === "student" ? [FORGET_BOOKMARK] : [])];
  if (!cookies.has(tokenCookie(realm))) return forgotten;
  const auth = await authOf(env, realm);
  const response = await auth.api.signOut({ headers: req.raw.headers, asResponse: true });
  return [...forgotten, ...response.headers.getSetCookie()];
}

export function withCookies(response: Response, cookies: readonly string[]): Response {
  for (const cookie of cookies) response.headers.append("Set-Cookie", cookie);
  return response;
}

type Caller = Parameters<typeof openSession>[0] & Parameters<typeof closeSession>[0];

/** An answer that signs this browser in as a student, or out. */
export const signedInAnswer = async (c: Caller, account: Account, answer: object) =>
  withCookies(json(answer), await openSession(c, "student", account));
export const signedOutAnswer = async (c: Caller) => withCookies(json({ ok: true }), await closeSession(c, "student"));

/**
 * A browser that still holds only the cookie of the old site gets a session with the request every signed-in page starts
 * with. Only with that one: parallel requests would each open a session.
 */
const ADOPTING_PATHS = new Set(["/api/me", "/api/admin/whoami"]);

/** Finds out who is signed in, for all routes. */
export const readSessions = createMiddleware<Api>(async (c, next) => {
  const { env, req } = c;
  const { cookies } = c.var;
  const sessions: Sessions = {};
  const adopted: Session[] = [];
  const first: string[] = [];
  for (const realm of realms) {
    const token = cookies.get(tokenCookie(realm));
    if (token !== undefined) {
      const { session, renewed } = await readSession(env, realm, req.raw, token);
      if (session) sessions[realm] = session;
      first.push(...renewed);
      continue;
    }
    const old = await readLegacyValue(env.SECRET, realm, cookies.get(REALMS[realm].cookie) ?? "");
    if (!old) continue;
    sessions[realm] = old;
    if (req.method === "GET" && ADOPTING_PATHS.has(req.path)) adopted.push(old);
  }
  c.set("sessions", sessions);
  await next();
  // the old cookie is enough for this request; the new session can also begin with the next one
  for (const { realm, identity, issuedAt } of c.res.ok ? adopted : []) {
    const account = identity === ADMIN_ID ? ADMIN_ID : Number(identity);
    first.push(...(await openSession(c, realm, account, issuedAt).catch(() => [])));
  }
  if (!first.length) return;
  // what the route itself sets comes last, so that a sign-out is not undone
  const own = c.res.headers.getSetCookie();
  c.header("Set-Cookie", undefined);
  for (const cookie of [...first, ...own]) c.header("Set-Cookie", cookie, { append: true });
});
