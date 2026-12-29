import { constantTimeEqual, hmac } from "./crypto";

/**
 * "See it as this student": a signed cookie for two hours. It only counts together with the session of the member of the
 * team who asked for it.
 */
export const VIEW_COOKIE = "ddv";
const HOURS = 2;
const SECONDS = HOURS * 3600;
const ATTRIBUTES = "Path=/; HttpOnly; Secure; SameSite=Lax";

interface Viewer {
  role: string;
  userId: number;
}
export const viewerOf = ({ role, userId }: Viewer) => `${role}-${userId}`;
const signatureOf = (secret: string, expires: string, student: string, viewer: string) =>
  hmac(secret, `view:${expires}:${student}:${viewer}`);

export async function viewCookie(secret: string, viewer: string, student: number): Promise<string> {
  const expires = String(Date.now() + SECONDS * 1000);
  const signature = await signatureOf(secret, expires, String(student), viewer);
  return `${VIEW_COOKIE}=${expires}.${student}.${viewer}.${signature}; ${ATTRIBUTES}; Max-Age=${SECONDS}`;
}
export const noViewCookie = `${VIEW_COOKIE}=; ${ATTRIBUTES}; Max-Age=0`;

/** What the cookie says; null when it is over or not from here. */
export async function readView(secret: string, value: string): Promise<{ student: number; viewer: string } | null> {
  const [expires = "", student = "", viewer = "", signature = ""] = value.split(".");
  if (!(Number(expires) > Date.now())) return null;
  const isGenuine = constantTimeEqual(await signatureOf(secret, expires, student, viewer), signature);
  return isGenuine ? { student: Number(student), viewer } : null;
}
