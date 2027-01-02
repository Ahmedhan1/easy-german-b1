import { getCookieCache } from "better-auth/cookies";
import { createMiddleware } from "hono/factory";
import type { Api, Env } from "../api/context";
import { createDatabase, type Database } from "../db/client";
import { patientDatabase } from "../db/patient";
import type { Cookies } from "../shared/cookies";
import { failure, json } from "../shared/http";
import { type Auth, createAuth } from "./auth";
import { type Account, saveIdentity } from "./identities";
import {
  ADMIN_ID,
  forgetLegacyCookie,
  legacySetCookie,
  REALMS,
  type Realm,
  readLegacyValue,
  type Session,
} from "./legacy-cookies";
import { spendOldCookie, vouchedFor } from "./old-site";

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

interface Opener {
  env: Env;
  var: { db: Database };
}
async function startSession({ env, var: { db } }: Opener, realm: Realm, account: Account, issuedAt: Date) {
  const user = await saveIdentity(db, account);
  if (!user) return null;
  const response = await (await authOf(env, realm)).api.openSession({
    body: { user, issuedAt },
    headers: new Headers(),
    asResponse: true,
  });
  return { identity: user.id, cookies: response.headers.getSetCookie() };
}

/** Opens a session for somebody who has proved who they are, and returns its cookies. */
export async function openSession(c: Opener, realm: Realm, account: Account, issuedAt = new Date()): Promise<string[]> {
  const session = await startSession(c, realm, account, issuedAt);
  if (!session) return [];
  const { SECRET, LEGACY_COOKIES } = c.env;
  const { identity, cookies } = session;
  // without a shared secret the old cookie may still name whoever used this browser before
  const old =
    LEGACY_COOKIES === "keep"
      ? await legacySetCookie(SECRET, { realm, identity, issuedAt })
      : forgetLegacyCookie(realm);
  return [old, ...cookies];
}

/** Ends the session of this browser, and returns the cookies that make the browser forget it. */
export async function closeSession(
  { env, req, var: { cookies, db } }: { env: Env; req: { raw: Request }; var: { cookies: Cookies; db: Database } },
  realm: Realm,
): Promise<string[]> {
  const forgotten = [forgetLegacyCookie(realm)];
  await spendOldCookie(env, db, realm, cookies.get(REALMS[realm].cookie) ?? "");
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
const OPENS: Record<Realm, string> = { student: "/api/me", staff: "/api/admin/whoami" };
const ADOPTING_PATHS = new Set(Object.values(OPENS));

/** The pages of the app ask this one again after a moment, and show what they know until then. */
const NOT_SURE = { error: "try again in a moment", status: 503 } as const;

/** Finds out who is signed in, for all routes. */
export const readSessions = createMiddleware<Api>(async (c, next) => {
  const { env, req } = c;
  const { cookies, db } = c.var;
  const sessions: Sessions = {};
  const adopted: Session[] = [];
  const first: string[] = [];
  const opensPage = req.method === "GET" && ADOPTING_PATHS.has(req.path);
  for (const realm of realms) {
    const token = cookies.get(tokenCookie(realm));
    if (token !== undefined) {
      const { session, renewed } = await readSession(env, realm, req.raw, token);
      if (session) sessions[realm] = session;
      first.push(...renewed);
      continue;
    }
    const value = cookies.get(REALMS[realm].cookie);
    if (!value) continue;
    let old = await readLegacyValue(env.SECRET, realm, value);
    if (!old && env.OLD_SITE) {
      const word = await vouchedFor(env, db, req.header("CF-Connecting-IP") ?? "0", realm, value);
      if (word.kind === "genuine") old = word.session;
      else if (word.kind === "refused" && word.forget) first.push(forgetLegacyCookie(realm));
      else if (word.kind === "unknown" && req.path === OPENS[realm]) return failure(NOT_SURE.error, NOT_SURE.status);
    }
    if (!old) continue;
    sessions[realm] = old;
    if (opensPage) adopted.push(old);
  }
  c.set("sessions", sessions);
  await next();
  // the old cookie is enough for this request; the new session can also begin with the next one. It stays in the browser
  // until the person signs out: after a way back to the old site they are still signed in there
  for (const { realm, identity, issuedAt } of c.res.ok ? adopted : []) {
    const account = identity === ADMIN_ID ? ADMIN_ID : Number(identity);
    first.push(...((await startSession(c, realm, account, issuedAt).catch(() => null))?.cookies ?? []));
  }
  if (!first.length) return;
  // what the route itself sets comes last, so that a sign-out is not undone
  const own = c.res.headers.getSetCookie();
  c.header("Set-Cookie", undefined);
  for (const cookie of [...first, ...own]) c.header("Set-Cookie", cookie, { append: true });
});
