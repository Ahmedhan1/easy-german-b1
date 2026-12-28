import { getCookieCache } from "better-auth/cookies";
import { lt } from "drizzle-orm";
import { authSession } from "../db/auth-schema";
import type { Database } from "../db/client";
import { createDatabase } from "../db/client";
import { type Auth, createAuth } from "./auth";
import { syncIdentity } from "./identities";
import {
  type LegacySession,
  legacySetCookie,
  REALMS,
  type Realm,
  readLegacyValue,
  signLegacyValue,
} from "./legacy-cookies";

export interface AuthEnv {
  DB: D1Database;
  SECRET: string;
  /** "keep": the old cookie is still handed out next to the new one, so a rollback signs nobody out. */
  LEGACY_COOKIES: "keep" | "drop";
}

interface Incoming {
  request: Request;
  /** The cookies of `request`, in the form the Worker reads. */
  cookies: Map<string, string>;
  setCookies: string[];
}

const realms = Object.keys(REALMS) as Realm[];

function parseCookies(header: string | null): Map<string, string> {
  const cookies = new Map<string, string>();
  for (const part of (header ?? "").split(";")) {
    const at = part.indexOf("=");
    if (at > 0) cookies.set(part.slice(0, at).trim(), part.slice(at + 1).trim());
  }
  return cookies;
}

const sessionCookie = (realm: Realm) => `__Secure-dabei-${realm}.session_token`;

/**
 * Better Auth is started once per Worker instance: starting it takes several times the CPU time of reading a session.
 * Only finished instances are kept, because a request must never wait for a promise of another request.
 */
const started = new WeakMap<D1Database, Map<Realm, Auth>>();

/** Translates between Better Auth sessions (what the browser holds) and the cookies the existing Worker understands. */
export class AuthGateway {
  private database: Database | undefined;

  constructor(
    private readonly env: AuthEnv,
    private readonly origin: string,
  ) {}

  /** Made on first use: most requests need no database here. */
  get db(): Database {
    this.database ??= createDatabase(this.env.DB);
    return this.database;
  }

  private async auth(realm: Realm): Promise<Auth> {
    const kept = started.get(this.env.DB) ?? new Map<Realm, Auth>();
    const existing = kept.get(realm);
    if (existing) return existing;
    const created = createAuth(this.db, realm, this.env.SECRET, this.origin);
    await created.$context;
    started.set(this.env.DB, kept.set(realm, created));
    return created;
  }

  /** Opens a Better Auth session and returns the cookies for the browser; the old cookie comes first while it is kept. */
  async open(session: LegacySession): Promise<string[]> {
    if (!(await syncIdentity(this.db, session.identity))) return [];
    await this.db.delete(authSession).where(lt(authSession.expiresAt, new Date()));
    const response = await (await this.auth(session.realm)).api.openSession({
      body: { identity: session.identity, issuedAt: session.issuedAt },
      headers: new Headers(),
      asResponse: true,
    });
    const legacy = this.env.LEGACY_COOKIES === "keep" ? [await legacySetCookie(this.env.SECRET, session)] : [];
    return [...legacy, ...response.headers.getSetCookie()];
  }

  /**
   * The session as the browser got it, signed, at most five minutes ago. Checking the signature takes a fraction of the
   * CPU time of starting Better Auth, which a new Worker instance would otherwise do for its first request.
   */
  private async remembered(realm: Realm, request: Request, signedToken: string) {
    const options = { cookiePrefix: `dabei-${realm}`, isSecure: true, secret: this.env.SECRET };
    // a damaged cookie throws
    const cache = await getCookieCache(request, options).catch(() => null);
    // a token has no character that a cookie would encode
    if (!cache || cache.session.token !== signedToken.split(".")[0]) return;
    return cache.session as typeof cache.session & { realm?: string };
  }

  /**
   * Puts the sessions of a request into the form the Worker reads. `setCookies` belongs on the response: a renewed
   * session cache, or a new session for a browser that still holds only the old cookie.
   */
  async incoming(request: Request, adopt: boolean): Promise<Incoming> {
    const cookies = parseCookies(request.headers.get("Cookie"));
    const setCookies: string[] = [];
    let changed = false;
    for (const realm of realms) {
      const { cookie } = REALMS[realm];
      if (cookies.has(sessionCookie(realm))) {
        let session = await this.remembered(realm, request, cookies.get(sessionCookie(realm)) ?? "");
        if (!session) {
          const auth = await this.auth(realm);
          const result = await auth.api.getSession({ headers: request.headers, returnHeaders: true });
          setCookies.push(...result.headers.getSetCookie());
          session = result.response?.session;
        }
        if (session?.realm === realm) {
          const legacy = { realm, identity: session.userId, issuedAt: new Date(session.createdAt) };
          cookies.set(cookie, await signLegacyValue(this.env.SECRET, legacy));
        } else {
          cookies.delete(cookie);
        }
        changed = true;
      } else if (adopt && cookies.has(cookie)) {
        const legacy = await readLegacyValue(this.env.SECRET, realm, cookies.get(cookie) ?? "");
        // the old cookie is enough for this request; the new session can also begin with the next one
        if (legacy) setCookies.push(...(await this.open(legacy).catch(() => [])));
      }
    }
    if (!changed) return { request, cookies, setCookies };
    const headers = new Headers(request.headers);
    headers.set("Cookie", [...cookies].map(([name, value]) => `${name}=${value}`).join("; "));
    return { request: new Request(request, { headers }), cookies, setCookies };
  }

  /** Replaces the sign-in and sign-out cookies of a Worker response by Better Auth sessions. */
  async outgoing(request: Request, setCookies: string[]): Promise<string[]> {
    const result: string[] = [];
    for (const header of setCookies) {
      const realm = realms.find((name) => header.startsWith(`${REALMS[name].cookie}=`));
      if (!realm) {
        result.push(header);
        continue;
      }
      const value = header.slice(REALMS[realm].cookie.length + 1).split(";")[0] ?? "";
      if (!value) {
        result.push(header, ...(await this.close(realm, request)));
        continue;
      }
      const session = await readLegacyValue(this.env.SECRET, realm, value);
      result.push(...(session ? await this.open(session) : [header]));
    }
    return result;
  }

  private async close(realm: Realm, request: Request): Promise<string[]> {
    if (!parseCookies(request.headers.get("Cookie")).has(sessionCookie(realm))) return [];
    const response = await (await this.auth(realm)).api.signOut({ headers: request.headers, asResponse: true });
    return response.headers.getSetCookie();
  }

  async closeEverywhere(request: Request): Promise<void> {
    const result = await (await this.auth("student")).api.getSession({ headers: request.headers });
    if (result) await (await this.auth("student")).api.closeAllSessions({ body: { identity: result.user.id } });
  }
}
