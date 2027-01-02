import { eq, inArray, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { type Api, languageOf } from "../api/context";
import { publicForm, turnstileField } from "../api/public-form";
import { hashForAccount } from "../auth/password";
import { phoneForms } from "../auth/phone";
import { signedInAnswer } from "../auth/sessions";
import type { Database } from "../db/client";
import { familyAccounts, users } from "../db/schema";
import { sendVerification } from "../mail/account-mail";
import { anything, languageField, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { timestamp } from "../shared/values";
import {
  emailField,
  INCOMPLETE,
  isDay,
  isEmail,
  passwordField,
  phoneField,
  SHORTEST_PASSWORD,
  SHORTEST_PHONE,
  TAKEN,
} from "./fields";

const HOUR = 3600;
const PARENT = "parent";

/** The account that the statement before this one in a batch has added belongs to a parent; without one, nothing. */
export const newestIsParent = (db: Database) =>
  db
    .insert(familyAccounts)
    .select(
      sql`SELECT last_insert_rowid(), ${PARENT}, NULL, NULL, NULL, ${timestamp()} WHERE changes() = 1 ON CONFLICT DO NOTHING`,
    );

const registerSchema = z.object({
  ...{ name: text(80), first_name: text(50), last_name: text(50) },
  ...{ phone: phoneField, email: emailField, password: passwordField },
  birth_date: anything.transform((value) => (isDay(value) ? String(value) : null)),
  ...{ birth_place: text(60), country: text(60), city: text(60) },
  ...{ lang: languageField, kind: anything, ts: turnstileField },
});

/** POST /api/auth/register: a new account, for a student or a parent, that is signed in at once. */
export async function registerAccount(c: Context<Api>) {
  const { db } = c.var;
  const rules = { limit: "reg", uses: 80, seconds: HOUR, maxLength: 5000 };
  const form = await publicForm(c, { ...rules, schema: registerSchema });
  const { phone, email, password } = form;
  const language = languageOf(c, form.lang);
  const { lang = "ar" } = form;
  const name = form.name || `${form.first_name} ${form.last_name}`.trim();
  const isComplete = name.length >= 2 && phone.length >= SHORTEST_PHONE && password.length >= SHORTEST_PASSWORD;
  if (!isComplete || (email && !isEmail(email))) return failure(INCOMPLETE[language], 400);

  const taken = (by: "phone" | "email") => json({ ok: false, code: "taken", by, error: TAKEN[language] }, 409);
  const phones = phoneForms(phone);
  const isSame = or(inArray(users.phone, phones), email ? eq(users.email, email) : undefined);
  const [existing] = await db.select({ phone: users.phone }).from(users).where(isSame).limit(1);
  if (existing) return taken(phones.includes(existing.phone ?? "") ? "phone" : "email");
  const [first = "", ...others] = name.split(" ");
  const firstName = form.first_name || first;
  const isParent = form.kind === PARENT;
  const account = {
    ...{ created: timestamp(), name, phone, email: email || null, pass: await hashForAccount(password), lang },
    ...{ firstName, lastName: form.last_name || others.join(" "), birthDate: form.birth_date },
    ...{ birthPlace: form.birth_place || null, country: form.country || null, city: form.city || null },
  };
  const [[added]] = await db.batch([
    // the same form twice at the same moment makes one account
    db.insert(users).values(account).onConflictDoNothing().returning(),
    ...(isParent ? [newestIsParent(db)] : []),
  ]);
  if (!added) return taken("phone");
  if (email) {
    const newcomer = { id: added.id, email, emailVerified: 0, firstName: form.first_name, name };
    const mail = sendVerification(db, c.env, newcomer, lang);
    c.executionCtx.waitUntil(mail.catch(() => undefined));
  }
  return signedInAnswer(c, added, { ok: true, ...(isParent && { family: PARENT }) });
}
