import { json } from "../shared/http";
import { legacySetCookie, REALMS } from "./legacy-cookies";

/** An answer that signs this browser in; the edge makes a session of Better Auth from the cookie. */
export async function signedInAnswer(secret: string, userId: number, answer: object): Promise<Response> {
  const response = json(answer);
  const session = { realm: "student", identity: String(userId), issuedAt: new Date() } as const;
  response.headers.append("Set-Cookie", await legacySetCookie(secret, session));
  return response;
}

export function signedOutAnswer(): Response {
  const response = json({ ok: true });
  response.headers.append("Set-Cookie", `${REALMS.student.cookie}=; Path=/; Max-Age=0`);
  return response;
}
