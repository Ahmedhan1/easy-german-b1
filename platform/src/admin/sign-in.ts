import { and, eq, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { type Api, bodyOf, visitorOf } from "../api/context";
import { refuse } from "../api/refuse";
import { constantTimeEqual, hmac, pbkdf2 } from "../auth/crypto";
import { ADMIN_ID, legacySetCookie, REALMS } from "../auth/legacy-cookies";
import { LEGACY_ITERATIONS, verifyPassword } from "../auth/password";
import { ADMIN_PASSWORD_SETTING } from "../auth/staff";
import { signedInStudent } from "../auth/student";
import type { Database } from "../db/client";
import { hits, settings, users } from "../db/schema";
import { anything, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { isPerson } from "../shared/turnstile";
import { parseJson } from "../shared/values";
import type { AdminApi } from "./staff";

/** The sign-in of the team: the admin with a password alone, a trainer with an e-mail address too. */
const QUARTER = 900;
const HOUR = 3600;
/** Wrong passwords: from one address in a quarter of an hour, and from everywhere in an hour. */
const TRIES_PER_ADDRESS = 10;
const TRIES_PER_HOUR = 60;
const SHORTEST_PASSWORD = 10;
const TOO_MANY_HERE = "محاولات كثيرة، انتظر ربع ساعة.";
const TOO_MANY_EVERYWHERE = "تسجيل الدخول متوقف مؤقتًا بسبب محاولات كثيرة. جرّب بعد ساعة.";

/**
 * Runs a password check. The try is counted before the check and taken back when it was right, so that many at the same
 * moment cannot get past the limit.
 */
async function limitedCheck(db: Database, visitor: string, isRight: () => Promise<boolean>): Promise<boolean> {
  const here = `al:${visitor}`;
  const [own] = await countUse(db, here, QUARTER);
  if ((own?.uses ?? 0) > TRIES_PER_ADDRESS) refuse(TOO_MANY_HERE, 429);
  const [everywhere] = await countUse(db, "alf", HOUR);
  if ((everywhere?.uses ?? 0) > TRIES_PER_HOUR) refuse(TOO_MANY_EVERYWHERE, 429);
  if (!(await isRight())) return false;
  const windowOf = (name: string, seconds: number) => `${name}:${Math.floor(Date.now() / 1000 / seconds)}`;
  await db
    .update(hits)
    .set({ n: sql`MAX(0, ${hits.n} - 1)` })
    .where(inArray(hits.k, [windowOf(here, QUARTER), windowOf("alf", HOUR)]));
  return true;
}

interface AdminPassword {
  salt: string;
  hash: string;
  at?: number;
}
/** The password set in the admin area, until then the one of the secrets. Without the settings row that one works again. */
async function isAdminPassword(db: Database, env: Api["Bindings"], password: string): Promise<boolean> {
  const [row] = await db.select().from(settings).where(eq(settings.key, ADMIN_PASSWORD_SETTING));
  const own = parseJson<AdminPassword>(row?.value);
  if (own) return constantTimeEqual(await pbkdf2(password, own.salt, LEGACY_ITERATIONS), own.hash);
  if (!env.ADMIN_PASSWORD) return false;
  return constantTimeEqual(await hmac(env.SECRET, password), await hmac(env.SECRET, env.ADMIN_PASSWORD));
}

async function signedIn(secret: string, identity: string, answer: object, issuedAt = new Date()) {
  const response = json(answer);
  response.headers.append("Set-Cookie", await legacySetCookie(secret, { realm: "staff", identity, issuedAt }));
  return response;
}

const NO_PERSON = "تحقق الأمان فشل، حدّث الصفحة وجرّب مرة أخرى.";
const password = anything.transform((value) => String(value || ""));
const signInSchema = z.object({ email: text(120), password, ts: password });
export async function signInStaff(c: Context<Api>) {
  const { db } = c.var;
  const { email, password: tried, ts } = await bodyOf(c, 4000, signInSchema);
  if (!(await isPerson(c.env, visitorOf(c), ts))) return failure(NO_PERSON, 403);
  if (!email) {
    const isRight = await limitedCheck(db, visitorOf(c), () => isAdminPassword(db, c.env, tried));
    return isRight ? signedIn(c.env.SECRET, ADMIN_ID, { ok: true }) : failure("كلمة المرور خطأ.", 403);
  }
  const isTrainer = and(eq(users.role, "trainer"), eq(users.status, "active"), eq(users.email, email.toLowerCase()));
  const [trainer] = await db.select().from(users).where(isTrainer).limit(1);
  const isRight = await limitedCheck(
    db,
    visitorOf(c),
    async () => Boolean(trainer) && verifyPassword(tried, trainer?.pass ?? ""),
  );
  if (!isRight || !trainer) return failure("بيانات الدخول غير صحيحة. حاول مرة أخرى.", 403);
  return signedIn(c.env.SECRET, String(trainer.id), { ok: true, role: "trainer" });
}

const passwordSchema = z.object({ password, old: password });
/** Whoever changes the password has to know the present one; every other admin sign-in ends. */
export async function changePassword(c: Context<AdminApi>) {
  const { db } = c.var;
  const { password: wanted, old } = await bodyOf(c, 2000, passwordSchema);
  if (wanted.length < SHORTEST_PASSWORD) return failure("يجب أن تكون كلمة المرور 10 حروف على الأقل.", 400);
  const isRight = await limitedCheck(db, visitorOf(c), () => isAdminPassword(db, c.env, old));
  if (!isRight) return failure("كلمة المرور الحالية غير صحيحة.", 403);
  const issuedAt = new Date();
  const salt = crypto.randomUUID();
  const hash = await pbkdf2(wanted, salt, LEGACY_ITERATIONS);
  const value = JSON.stringify({ salt, hash, at: issuedAt.getTime() } satisfies AdminPassword);
  await db
    .insert(settings)
    .values({ key: ADMIN_PASSWORD_SETTING, value })
    .onConflictDoUpdate({ target: settings.key, set: { value } });
  return signedIn(c.env.SECRET, ADMIN_ID, { ok: true }, issuedAt);
}

/** Ends the sign-in, and with it the look at the platform as a student with the account made for that. */
export async function signOutStaff(c: Context<AdminApi>) {
  const response = json({ ok: true });
  const end = (cookie: string) => response.headers.append("Set-Cookie", `${cookie}=; Path=/; Max-Age=0`);
  end(REALMS.staff.cookie);
  const student = await signedInStudent(c.var.db, c.env.SECRET, c.var.cookies);
  if (student?.role === "preview") end(REALMS.student.cookie);
  return response;
}
