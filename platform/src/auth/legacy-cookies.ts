import { constantTimeEqual, hmac } from "./crypto";

/**
 * The signed cookies of the site before Better Auth. A browser that still holds one stays signed in and gets a session of
 * Better Auth for it. A cookie this deployment has signed itself is read here; one the old site signed with its own secret
 * is shown to that site once (old-site.ts). While LEGACY_COOKIES is "keep", they are also handed out next to the new
 * session, for a way back to a site with the same secret.
 *
 *   student  dds = <expires>.<user id>.<signature>
 *   staff    dda = <expires>[.trainer.<user id>].<signature>
 */
export type Realm = "student" | "staff";

export interface Session {
  realm: Realm;
  /** `users.id` as text, or ADMIN_ID for the shared administrator login. */
  identity: string;
  issuedAt: Date;
}

export const ADMIN_ID = "admin";
const DAY = 86_400_000;

export const REALMS = {
  student: { cookie: "dds", lifetime: 180 * DAY, sameSite: "Lax", scope: "user" },
  staff: { cookie: "dda", lifetime: 7 * DAY, sameSite: "Strict", scope: "admin" },
} as const;

/** The expiry carries the time of sign-in: it is compared with the last password change. */
export async function signLegacyValue(secret: string, session: Session): Promise<string> {
  const { lifetime, scope } = REALMS[session.realm];
  const expires = String(session.issuedAt.getTime() + lifetime);
  const payload =
    session.realm === "student"
      ? `${expires}.${session.identity}`
      : session.identity === ADMIN_ID
        ? expires
        : `${expires}.trainer.${session.identity}`;
  const signed = session.realm === "student" ? `${expires}:${session.identity}` : payload;
  return `${payload}.${await hmac(secret, `${scope}:${signed}`)}`;
}

/** Clocks differ a little; a cookie from further in the future was not made by either site. */
const CLOCK_MS = 300_000;

/** What a cookie claims, before anybody has checked its signature; null when it cannot be one or is over. */
export function claimOf(realm: Realm, value: string): Claim | null {
  const parts = value.split(".");
  const signature = parts.pop() ?? "";
  const expires = Number(parts[0]);
  const issued = expires - REALMS[realm].lifetime;
  if (!signature || !(expires > Date.now()) || issued > Date.now() + CLOCK_MS) return null;
  const isAdmin = realm === "staff" && parts.length === 1;
  const identity = realm === "student" ? parts[1] : parts[2];
  const isWhole = isAdmin || (/^\d+$/.test(identity ?? "") && parts.length === (realm === "student" ? 2 : 3));
  if (!isWhole) return null;
  const session = { realm, identity: isAdmin ? ADMIN_ID : String(identity), issuedAt: new Date(issued) };
  return { session, signed: parts.join(realm === "student" ? ":" : "."), signature };
}
interface Claim {
  session: Session;
  signed: string;
  signature: string;
}

export async function readLegacyValue(secret: string, realm: Realm, value: string): Promise<Session | null> {
  const claim = claimOf(realm, value);
  if (!claim) return null;
  const genuine = await hmac(secret, `${REALMS[realm].scope}:${claim.signed}`);
  return constantTimeEqual(genuine, claim.signature) ? claim.session : null;
}

export const forgetLegacyCookie = (realm: Realm) => `${REALMS[realm].cookie}=; Path=/; Max-Age=0`;

export async function legacySetCookie(secret: string, session: Session): Promise<string> {
  const { cookie, lifetime, sameSite } = REALMS[session.realm];
  const maxAge = Math.round((session.issuedAt.getTime() + lifetime - Date.now()) / 1000);
  return `${cookie}=${await signLegacyValue(secret, session)}; Path=/; HttpOnly; Secure; SameSite=${sameSite}; Max-Age=${maxAge}`;
}
