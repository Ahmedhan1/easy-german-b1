import { constantTimeEqual, hmac } from "./crypto";

/**
 * The signed cookies of the site before Better Auth. A browser that still holds one stays signed in and gets a session of
 * Better Auth for it; while LEGACY_COOKIES is "keep", they are also handed out next to it, for the way back.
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

export async function readLegacyValue(secret: string, realm: Realm, value: string): Promise<Session | null> {
  const parts = value.split(".");
  const signature = parts.pop() ?? "";
  const expires = Number(parts[0]);
  const { lifetime, scope } = REALMS[realm];
  const signed = parts.join(realm === "student" ? ":" : ".");
  if (!expires || expires < Date.now()) return null;
  if (!constantTimeEqual(await hmac(secret, `${scope}:${signed}`), signature)) return null;
  const identity = realm === "student" ? parts[1] : parts.length === 1 ? ADMIN_ID : parts[2];
  return identity ? { realm, identity, issuedAt: new Date(expires - lifetime) } : null;
}

export async function legacySetCookie(secret: string, session: Session): Promise<string> {
  const { cookie, lifetime, sameSite } = REALMS[session.realm];
  const maxAge = Math.round((session.issuedAt.getTime() + lifetime - Date.now()) / 1000);
  return `${cookie}=${await signLegacyValue(secret, session)}; Path=/; HttpOnly; Secure; SameSite=${sameSite}; Max-Age=${maxAge}`;
}
