import { and, eq, inArray, ne } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { accountVisit } from "../access/visit";
import { bodyOf, type StudentApi } from "../api/context";
import { legacySetCookie } from "../auth/legacy-cookies";
import { hashForAccount, verifyPassword } from "../auth/password";
import { normaliseEmail, normalisePhone, phoneForms } from "../auth/phone";
import type { Student } from "../auth/student";
import { enrollments, users } from "../db/schema";
import { sendVerification } from "../mail/account-mail";
import { canSendMail } from "../mail/send";
import { anything, text } from "../shared/fields";
import { cleanText, failure, isLanguage, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { isLevel } from "../shared/levels";
import { isLimited } from "../shared/rate-limit";
import { subscriptionQuery } from "../shared/subscription";
import { type Texts, TOO_MANY } from "../shared/texts";
import { timestamp } from "../shared/values";

const WRONG_PASSWORD: Texts = {
  ar: "اكتب كلمة المرور الحالية بشكل صحيح لتغيير كلمة المرور أو البريد الإلكتروني.",
  en: "Enter your current password correctly to change your password or email.",
  de: "Gib dein aktuelles Passwort richtig ein, um Passwort oder E-Mail zu ändern.",
};
const WRONG_EMAIL: Texts = {
  ar: "هذا البريد الإلكتروني غير صحيح.",
  en: "This email address is not valid.",
  de: "Diese E-Mail-Adresse ist ungültig.",
};
const TAKEN: Texts = {
  ar: "الرقم أو هذا البريد الإلكتروني عليه حساب من قبل. سجّل دخول.",
  en: "This number or email already has an account – please log in.",
  de: "Für diese Nummer oder E-Mail gibt es schon ein Konto – bitte einloggen.",
};
const INCOMPLETE: Texts = {
  ar: "اكتب الاسم، ورقم هاتف صحيح، وكلمة مرور 8 حروف على الأقل.",
  en: "Enter your name, a valid mobile number and a password of at least 8 characters.",
  de: "Bitte Name, gültige Handynummer und ein Passwort mit mindestens 8 Zeichen eingeben.",
};

const QUARTER_HOUR = 900;
const HOUR = 3600;
const GUESSES = 10;
const VERIFY_MAILS = 3;
const SHORTEST_PASSWORD = 8;
const SHORTEST_PHONE = 8;

const languageOfAccount = ({ lang }: Student): Language => (isLanguage(lang) ? lang : "ar");

/** A field the form did not send stays as it is; the short form of the first visit sends only names and phone. */
const optional = (maxLength: number) =>
  anything.transform((value) => (value === undefined ? undefined : cleanText(value, maxLength) || null));
const profileSchema = z.object({
  phone: anything.transform((value) => normalisePhone(String(value ?? ""))),
  email: anything.transform((value) => normaliseEmail(String(value ?? ""))),
  password: anything.transform((value) => (value ? String(value) : "")),
  current: anything.transform((value) => String(value || "")),
  lang: anything,
  /** The names and the other personal details are sent as well. */
  profile: anything,
  ...{ first_name: text(50), last_name: text(50) },
  birth_date: anything.transform((value) => {
    if (value === undefined) return undefined;
    return /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? String(value) : null;
  }),
  ...{ birth_place: optional(60), country: optional(60), city: optional(60) },
});

/** The student changes their own account; either everything that was sent is stored or nothing. */
export async function changeProfile(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const body = await bodyOf(c, 3000, profileSchema);
  const isOther = ne(users.id, session.userId);
  const taken = (condition: ReturnType<typeof eq>) =>
    db.select({ id: users.id }).from(users).where(and(condition, isOther)).limit(1);
  const { student, rows } = await accountVisit(
    c,
    taken(eq(users.email, body.email)),
    taken(inArray(users.phone, phoneForms(body.phone))),
  );
  const [[emailOwner], [phoneOwner]] = rows;
  const language = languageOfAccount(student);
  const isNewEmail = Boolean(body.email) && body.email !== (student.email || "");
  const isNewPhone = body.phone.length >= SHORTEST_PHONE && body.phone !== student.phone;

  // a stolen session alone cannot take the account over; an account made with Google sets its first password without one
  if ((body.password || isNewEmail) && student.pass) {
    if (await isLimited(db, `cur:${student.id}`, GUESSES, QUARTER_HOUR)) return failure(TOO_MANY[language], 429);
    if (!(await verifyPassword(body.current, student.pass))) {
      return json({ ok: false, error: WRONG_PASSWORD[language], code: "current" }, 403);
    }
  }
  if (isNewEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)) return failure(WRONG_EMAIL[language], 400);
  if ((isNewEmail && emailOwner) || (isNewPhone && phoneOwner)) return failure(TAKEN[language], 409);
  if (body.password && body.password.length < SHORTEST_PASSWORD) return failure(INCOMPLETE[language], 400);
  const { first_name: firstName, last_name: lastName } = body;
  if (body.profile && !(firstName && lastName)) return failure(INCOMPLETE[language], 400);

  const { birth_date: birthDate, birth_place: birthPlace, country, city } = body;
  const changes = {
    ...(body.password && { pass: await hashForAccount(body.password), pwChanged: timestamp() }),
    ...(isNewEmail && { email: body.email, emailVerified: 0 }),
    ...(isNewPhone && { phone: body.phone }),
    ...(Boolean(body.lang) && { lang: isLanguage(String(body.lang)) ? String(body.lang) : "ar" }),
    ...(Boolean(body.profile) && {
      ...{ firstName, lastName, name: `${firstName} ${lastName}` },
      // undefined leaves a column as it is
      ...{ birthDate, birthPlace, country, city },
    }),
  };
  if (Object.keys(changes).length) await db.update(users).set(changes).where(eq(users.id, student.id));
  if (isNewEmail) {
    const changed = { ...student, email: body.email, emailVerified: 0 };
    c.executionCtx.waitUntil(sendVerification(db, c.env, changed, language).catch(() => undefined));
  }
  const answer = json({ ok: true });
  if (body.password) {
    // every session from before the change has ended; this browser stays signed in
    const renewed = { realm: "student", identity: String(student.id), issuedAt: new Date() } as const;
    answer.headers.append("Set-Cookie", await legacySetCookie(c.env.SECRET, renewed));
  }
  return answer;
}

/** Sends the mail with which an account confirms its address once more. */
export async function askToVerify(c: Context<StudentApi>) {
  const { db } = c.var;
  const { student } = await accountVisit(c);
  if (!student.email || student.emailVerified) return json({ ok: true, already: true });
  if (!canSendMail(c.env)) return json({ ok: false, code: "nomail" }, 503);
  const language = languageOfAccount(student);
  if (await isLimited(db, `ve:${student.id}`, VERIFY_MAILS, HOUR)) return failure(TOO_MANY[language], 429);
  return json({ ok: await sendVerification(db, c.env, student, language) });
}

const levelSchema = z.object({ level: anything });

/** The preview account of the team looks at another level. */
export async function previewLevel(c: Context<StudentApi>) {
  const { level } = await bodyOf(c, 200, levelSchema);
  const { db, session } = c.var;
  const { student, rows } = await accountVisit(c, subscriptionQuery(db, session.userId));
  const [subscription] = rows[0];
  if (student.role !== "preview" || !subscription) return json({ ok: false }, 403);
  if (!isLevel(level)) return json({ ok: false }, 400);
  await db.update(enrollments).set({ currentLevel: level }).where(eq(enrollments.id, subscription.id));
  return json({ ok: true });
}
