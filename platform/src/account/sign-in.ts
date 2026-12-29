import { eq } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { type Api, bodyOf, languageOf, visitorOf } from "../api/context";
import { type Candidate, candidatesQuery, isChildName, isPasswordOf } from "../auth/identities";
import { signedInStudent } from "../auth/student";
import { signedInAnswer, signedOutAnswer } from "../auth/student-cookie";
import { authSession } from "../db/auth-schema";
import { users } from "../db/schema";
import { languageField, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { countUse, isLimited, usesOf } from "../shared/rate-limit";
import { TOO_MANY, WRONG_SIGN_IN } from "../shared/texts";
import { timestamp } from "../shared/values";
import { passwordField } from "./fields";

const QUARTER_HOUR = 900;
/** Wrong passwords of one address; right ones do not count against a class that shares an address. */
const WRONG_TRIES = 40;
const TRIES = 300;
/** A name is easier to guess than a number, so tries for one child are counted from everywhere. */
const TRIES_FOR_CHILD = 20;

const schema = z.object({ login: text(120), password: passwordField, lang: languageField });

/** POST /api/auth/login: phone, email or the user name of a child, with a password. */
export async function signIn(c: Context<Api>) {
  const { db } = c.var;
  const { login, password, lang } = await bodyOf(c, 3000, schema);
  const language = languageOf(c, lang);
  const wrong = `lgf:${visitorOf(c)}`;
  const [[failures], [all], candidates, forChild] = await db.batch([
    usesOf(db, wrong, QUARTER_HOUR),
    countUse(db, `login:${visitorOf(c)}`, QUARTER_HOUR),
    candidatesQuery(db, login),
    ...(isChildName(login) ? [countUse(db, `fl:${login.toLowerCase()}`, QUARTER_HOUR)] : []),
  ]);
  if ((failures?.uses ?? 0) >= WRONG_TRIES || (all?.uses ?? 0) > TRIES) return failure(TOO_MANY[language], 429);

  const isClosed = (forChild?.[0]?.uses ?? 0) > TRIES_FOR_CHILD;
  let found: Candidate | undefined;
  for (const candidate of isClosed ? [] : candidates) {
    if (await isPasswordOf(db, candidate, password, Number(c.env.PASSWORD_ITERATIONS))) {
      found = candidate;
      break;
    }
  }
  if (!found) {
    await isLimited(db, wrong, WRONG_TRIES, QUARTER_HOUR);
    return failure(WRONG_SIGN_IN[language], 403);
  }
  const { user, family } = found;
  return signedInAnswer(c.env.SECRET, user.id, { ok: true, ...(family && { family }) });
}

export const signOut = () => signedOutAnswer();

/** POST /api/auth/logout-all: every session of the account ends, also with a copied cookie. */
export async function signOutEverywhere(c: Context<Api>) {
  const { db } = c.var;
  const student = await signedInStudent(db, c.env.SECRET, c.var.cookies);
  if (!student) return json({ ok: false }, 401);
  await db.batch([
    db.update(users).set({ signedOut: timestamp() }).where(eq(users.id, student.id)),
    db.delete(authSession).where(eq(authSession.userId, String(student.id))),
  ]);
  return signedOutAnswer();
}
