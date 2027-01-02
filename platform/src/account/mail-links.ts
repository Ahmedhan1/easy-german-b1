import { and, desc, eq, inArray, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { type Api, languageOf } from "../api/context";
import { limitedForm, publicForm, turnstileField } from "../api/public-form";
import { isChildName } from "../auth/identities";
import { hashForAccount } from "../auth/password";
import { cleanLogin, normaliseEmail, phoneForms } from "../auth/phone";
import { signedInAnswer } from "../auth/sessions";
import type { Database } from "../db/client";
import { emailTokens, familyAccounts, users } from "../db/schema";
import { sendPasswordLink } from "../mail/account-mail";
import { canSendMail } from "../mail/send";
import { noticeQueries } from "../notes/notice";
import { languageField, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { isLimited } from "../shared/rate-limit";
import { timestamp } from "../shared/values";
import { INCOMPLETE, passwordField, SHORTEST_PASSWORD } from "./fields";
import { askTeam, endLinks, isOpenEntrance, isOpenVerification } from "./sign-in-links";

const HOUR = 3600;
const MAILS_PER_HOUR = 3;

/** GET /api/auth/verify: the link with which somebody confirms an address. */
export async function confirmEmail(c: Context<Api>) {
  const { db } = c.var;
  const isOpen = await isOpenVerification(c.req.query("t") ?? "");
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
/**
 * POST /api/auth/forgot: a link by mail where the account has an address that is reached, otherwise the team sees who
 * waits and sends a link by WhatsApp. The answer is the same without such an account, so that nobody can look for
 * accounts.
 */
export async function askForPassword(c: Context<Api>) {
  const { db } = c.var;
  const rules = { limit: "fg", uses: 10, seconds: HOUR, maxLength: 2000 };
  const { login: typed, lang } = await publicForm(c, { ...rules, schema: forgotSchema });
  const login = cleanLogin(typed);
  const answer = () => json({ ok: true, mail: canSendMail(c.env) });
  if (!login) return answer();
  const email = normaliseEmail(login);
  const phones = phoneForms(login);
  const children = db
    .select({ id: familyAccounts.userId })
    .from(familyAccounts)
    .where(and(eq(familyAccounts.login, email), eq(familyAccounts.kind, "child")));
  const isMeant = isChildName(login)
    ? inArray(users.id, children)
    : or(eq(users.email, email), phones.length ? inArray(users.phone, phones) : undefined);
  const [student] = await db
    .select()
    .from(users)
    // the plus keeps the database from reading every student instead of looking the address up
    .where(and(sql`+${users.role} = 'student'`, isMeant))
    .orderBy(desc(eq(users.email, email)), desc(eq(users.phone, phones[0] ?? "")), users.id)
    .limit(1);
  if (student && !["blocked", "archived"].includes(student.status ?? "")) {
    // after the answer, so that its time does not tell either
    c.executionCtx.waitUntil(
      help(c, student, lang ?? "ar").catch((error) => console.error("no help to sign in", error)),
    );
  }
  return answer();
}

async function help(c: Context<Api>, student: typeof users.$inferSelect, language: Language) {
  const { db } = c.var;
  if (student.email && canSendMail(c.env)) {
    if (await isLimited(db, `fgu:${student.id}`, MAILS_PER_HOUR, HOUR)) return;
    if (await sendPasswordLink(db, c.env, student, language)) return;
  }
  await askTeam(db, student.id);
}

/** The student can see that somebody came in with a link of the team, also when it was somebody else. */
const toldOf = (db: Database, { kind, userId }: typeof emailTokens.$inferSelect) =>
  kind === "link" ? noticeQueries(db, userId, { kind: "link", ref: "link", detail: {}, go: "#acct" }) : [];

const resetSchema = z.object({ t: passwordField, password: passwordField, lang: languageField });
const expired = () => json({ ok: false, code: "expired" }, 400);
/** Whoever opens the link of a mail has the address; the team sends its links without one. */
const confirmed = (email: string | null) =>
  sql`CASE WHEN ${users.email} = ${email} THEN 1 ELSE ${users.emailVerified} END`;

/** POST /api/auth/reset: a new password with a link. Every session from before ends. */
export async function choosePassword(c: Context<Api>) {
  const { db } = c.var;
  const rules = { limit: "rs", uses: 20, seconds: HOUR, maxLength: 2000 };
  const { t: secret, password, lang } = await limitedForm(c, { ...rules, schema: resetSchema });
  if (password.length < SHORTEST_PASSWORD) return failure(INCOMPLETE[languageOf(c, lang)], 400);
  const isOpen = await isOpenEntrance(secret);
  const [link] = await db.select().from(emailTokens).where(isOpen);
  if (!link) return expired();
  const [, used] = await db.batch([
    db
      .update(users)
      .set({ pass: await hashForAccount(password), pwChanged: timestamp(), emailVerified: confirmed(link.email) })
      // of two requests with the same link only one changes something
      .where(inArray(users.id, db.select({ id: emailTokens.userId }).from(emailTokens).where(isOpen))),
    endLinks(db, link.userId),
    ...toldOf(db, link),
  ]);
  return used.length ? signedInAnswer(c, link.userId, { ok: true }) : expired();
}

/** POST /api/auth/enter: the same link opens the account and leaves the password, and every other session, as they are. */
export async function enterWithLink(c: Context<Api>) {
  const { db } = c.var;
  const rules = { limit: "en", uses: 60, seconds: HOUR, maxLength: 2000 };
  const { t: secret } = await limitedForm(c, { ...rules, schema: resetSchema });
  // whoever takes the link away is the one it signs in
  const [link] = await db
    .update(emailTokens)
    .set({ used: timestamp() })
    .where(await isOpenEntrance(secret))
    .returning();
  if (!link) return expired();
  const [[user], [family]] = await db.batch([
    db
      .update(users)
      .set({ emailVerified: confirmed(link.email) })
      .where(eq(users.id, link.userId))
      .returning(),
    db.select({ kind: familyAccounts.kind }).from(familyAccounts).where(eq(familyAccounts.userId, link.userId)),
    endLinks(db, link.userId),
    ...toldOf(db, link),
  ]);
  return user ? signedInAnswer(c, user, { ok: true, ...(family && { family: family.kind }) }) : expired();
}
