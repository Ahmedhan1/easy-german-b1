import { and, desc, eq, gt, inArray, isNull, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { type Api, languageOf } from "../api/context";
import { limitedForm, publicForm, turnstileField } from "../api/public-form";
import { sha256 } from "../auth/crypto";
import { hashForAccount } from "../auth/password";
import { normaliseEmail, phoneForms } from "../auth/phone";
import { signedInAnswer } from "../auth/student-cookie";
import { emailTokens, users } from "../db/schema";
import { sendPasswordLink } from "../mail/account-mail";
import { canSendMail } from "../mail/send";
import { languageField, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLimited } from "../shared/rate-limit";
import { timestamp } from "../shared/values";
import { INCOMPLETE, passwordField, SHORTEST_PASSWORD } from "./fields";

const HOUR = 3600;
const MAILS_PER_HOUR = 3;

/** The link of a mail while it still counts; the database only knows the hash of its secret. */
const openLink = async (secret: string, kind: "verify" | "reset") =>
  and(
    eq(emailTokens.hash, /^[a-f0-9]{64}$/.test(secret) ? await sha256(secret) : ""),
    eq(emailTokens.kind, kind),
    isNull(emailTokens.used),
    gt(emailTokens.expires, timestamp()),
  );

/** GET /api/auth/verify: the link with which somebody confirms an address. */
export async function confirmEmail(c: Context<Api>) {
  const { db } = c.var;
  const isOpen = await openLink(c.req.query("t") ?? "", "verify");
  // an address that was changed since stays unconfirmed
  const owner = db
    .select({ id: emailTokens.userId })
    .from(emailTokens)
    .where(and(isOpen, eq(emailTokens.email, users.email)));
  const [, used] = await db.batch([
    db.update(users).set({ emailVerified: 1 }).where(inArray(users.id, owner)),
    db.update(emailTokens).set({ used: timestamp() }).where(isOpen).returning({ hash: emailTokens.hash }),
  ]);
  return c.redirect(c.env.PUBLIC_ORIGIN + (used.length ? "/app/?verified=1" : "/account/?verify=failed"));
}

const forgotSchema = z.object({ login: text(120), lang: languageField, ts: turnstileField });
/** POST /api/auth/forgot: the answer is the same without such an account, so that nobody can look for accounts. */
export async function askForPassword(c: Context<Api>) {
  const { db } = c.var;
  const rules = { limit: "fg", uses: 10, seconds: HOUR, maxLength: 2000 };
  const { login, lang } = await publicForm(c, { ...rules, schema: forgotSchema });
  if (!canSendMail(c.env)) return json({ ok: false, code: "nomail" }, 503);
  if (!login) return json({ ok: true });
  const email = normaliseEmail(login);
  const phones = phoneForms(login);
  const [student] = await db
    .select()
    .from(users)
    .where(
      and(
        // the plus keeps the database from reading every student instead of looking the address up
        sql`+${users.role} = 'student'`,
        or(eq(users.email, email), phones.length ? inArray(users.phone, phones) : undefined),
      ),
    )
    .orderBy(desc(eq(users.email, email)), desc(eq(users.phone, phones[0] ?? "")), users.id)
    .limit(1);
  if (student?.email && !(await isLimited(db, `fgu:${student.id}`, MAILS_PER_HOUR, HOUR))) {
    c.executionCtx.waitUntil(sendPasswordLink(db, c.env, student, lang ?? "ar"));
  }
  return json({ ok: true });
}

const resetSchema = z.object({ t: passwordField, password: passwordField, lang: languageField });
/** POST /api/auth/reset: a new password with the link of the mail. Every session from before ends. */
export async function choosePassword(c: Context<Api>) {
  const { db } = c.var;
  const rules = { limit: "rs", uses: 20, seconds: HOUR, maxLength: 2000 };
  const { t: secret, password, lang } = await limitedForm(c, { ...rules, schema: resetSchema });
  if (password.length < SHORTEST_PASSWORD) return failure(INCOMPLETE[languageOf(c, lang)], 400);
  const isOpen = await openLink(secret, "reset");
  const expired = () => json({ ok: false, code: "expired" }, 400);
  const [link] = await db.select().from(emailTokens).where(isOpen);
  if (!link) return expired();
  const changed = timestamp();
  const [, used] = await db.batch([
    db
      .update(users)
      .set({
        ...{ pass: await hashForAccount(password), pwChanged: changed },
        emailVerified: sql`CASE WHEN ${users.email} = ${link.email} THEN 1 ELSE ${users.emailVerified} END`,
      })
      // of two requests with the same link only one changes something
      .where(inArray(users.id, db.select({ id: emailTokens.userId }).from(emailTokens).where(isOpen))),
    db
      .update(emailTokens)
      .set({ used: changed })
      .where(and(eq(emailTokens.userId, link.userId), eq(emailTokens.kind, "reset"), isNull(emailTokens.used)))
      .returning({ hash: emailTokens.hash }),
  ]);
  return used.length ? signedInAnswer(c.env.SECRET, link.userId, { ok: true }) : expired();
}
