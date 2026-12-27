import { eq, sql } from "drizzle-orm";
import * as z from "zod";
import type { AuthGateway } from "../auth/gateway";
import { authenticate } from "../auth/identities";
import type { Database } from "../db/client";
import { familyAccounts, hits } from "../db/schema";

const WINDOW = 900;
const MESSAGES = {
  ar: { many: "محاولات كثيرة، جرّب بعد قليل.", wrong: "البيانات خطأ. جرّب مرة أخرى." },
  en: { many: "Too many attempts, please try again later.", wrong: "Wrong login details – try again." },
  de: { many: "Zu viele Versuche – bitte später erneut.", wrong: "Falsche Zugangsdaten – bitte erneut." },
};
const Language = z.enum(["ar", "en", "de"]);
const Json = z.string().transform((text, ctx) => {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    ctx.addIssue({ code: "custom", message: "not JSON" });
    return z.NEVER;
  }
});
const Credentials = z.object({
  login: z.string().max(200).catch(""),
  password: z.string().max(1000).catch(""),
  lang: z.string().optional(),
});

const answer = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

const slot = (key: string) => `${key}:${Math.floor(Date.now() / 1000 / WINDOW)}`;

async function count(db: Database, key: string): Promise<number> {
  const [row] = await db
    .insert(hits)
    .values({ k: slot(key), n: 1, exp: Math.floor(Date.now() / 1000) + WINDOW })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + 1` } })
    .returning({ n: hits.n });
  return row?.n ?? 0;
}

/** POST /api/auth/login: phone, email or a child's user name with a password. Same answers and limits as before. */
export async function signIn(request: Request, gateway: AuthGateway, iterations: number): Promise<Response> {
  const { db } = gateway;
  const ip = request.headers.get("CF-Connecting-IP") ?? "0";
  const text = await request.text();
  if (text.length > 3000) return answer(413, { ok: false });
  const parsed = Json.pipe(Credentials).safeParse(text);
  if (!parsed.success) return answer(400, { ok: false });
  const { login, password, lang } = parsed.data;
  const query = new URL(request.url).searchParams.get("lang");
  const messages =
    MESSAGES[Language.catch("ar").parse(lang ?? query ?? request.headers.get("Accept-Language")?.slice(0, 2))];

  // 40 wrong tries in 15 minutes per address; right ones do not count against a class that shares an address
  const failures = await db.query.hits.findFirst({ where: eq(hits.k, slot(`lgf:${ip}`)) });
  if ((failures?.n ?? 0) >= 40 || (await count(db, `login:${ip}`)) > 300) {
    return answer(429, { ok: false, error: messages.many });
  }
  const user = await authenticate(db, login.trim().slice(0, 120), password, iterations);
  if (!user) {
    await count(db, `lgf:${ip}`);
    return answer(403, { ok: false, error: messages.wrong });
  }
  const family = await db.query.familyAccounts.findFirst({ where: eq(familyAccounts.userId, user.id) });
  const response = answer(200, { ok: true, ...(family && { family: family.kind }) });
  const cookies = await gateway.open({ realm: "student", identity: String(user.id), issuedAt: new Date() });
  for (const cookie of cookies) response.headers.append("Set-Cookie", cookie);
  return response;
}
