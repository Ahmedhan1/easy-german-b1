import { desc, eq, or } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { type Api, languageOf } from "../api/context";
import { limitedForm } from "../api/public-form";
import { signedInAnswer } from "../auth/student-cookie";
import { familyAccounts, users } from "../db/schema";
import { anything, languageField, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { WRONG_SIGN_IN } from "../shared/texts";
import { parseJson, timestamp } from "../shared/values";
import { emailField } from "./fields";
import { newestIsParent } from "./register";

const QUARTER_HOUR = 900;
const TOKEN_INFO = "https://oauth2.googleapis.com/tokeninfo?id_token=";
const TEST_CREDENTIAL = "mock:";

const identitySchema = z.object({
  /** The site this sign-in was made for. */
  aud: z.string(),
  sub: z.string().min(1),
  email: emailField,
  email_verified: z.union([z.literal("true"), z.literal(true)]),
  ...{ name: text(80), given_name: text(50), family_name: text(50) },
});

/** What Google says about the credential; null when it is not genuine, not for us, or the address is not confirmed. */
async function identityOf({ env, req }: Context<Api>, credential: string) {
  // local tests only: the credential is the answer of Google itself
  const isTest = env.GOOGLE_MOCK === "1" && ["127.0.0.1", "localhost"].includes(new URL(req.url).hostname);
  const answer: unknown =
    isTest && credential.startsWith(TEST_CREDENTIAL)
      ? parseJson(credential.slice(TEST_CREDENTIAL.length))
      : await fetch(TOKEN_INFO + encodeURIComponent(credential))
          .then((response) => response.json())
          .catch(() => null);
  const { data } = identitySchema.safeParse(answer);
  return data?.aud === env.GOOGLE_CLIENT_ID ? data : null;
}

const schema = z.object({ credential: anything, lang: languageField, kind: anything });
/** POST /api/auth/google: signs in, or makes the account with the first sign-in. */
export async function signInWithGoogle(c: Context<Api>) {
  const { db } = c.var;
  if (!c.env.GOOGLE_CLIENT_ID) return json({ ok: false }, 503);
  // each try costs a question to Google
  const rules = { limit: "gg", uses: 40, seconds: QUARTER_HOUR, maxLength: 5000 };
  const { credential, lang, kind } = await limitedForm(c, { ...rules, schema });
  const wrong = () => failure(WRONG_SIGN_IN[languageOf(c, lang)], 403);
  const google = await identityOf(c, String(credential || ""));
  if (!google) return wrong();

  const { sub, email } = google;
  const isSame = or(eq(users.googleSub, sub), email ? eq(users.email, email) : undefined);
  const [found] = await db
    .select({ user: users, family: familyAccounts.kind })
    .from(users)
    .leftJoin(familyAccounts, eq(familyAccounts.userId, users.id))
    .where(isSame)
    .orderBy(desc(eq(users.googleSub, sub)))
    .limit(1);
  if (!found) {
    const isParent = kind === "parent";
    const account = {
      ...{ created: timestamp(), name: google.name || email.slice(0, 80), email, googleSub: sub, emailVerified: 1 },
      lang: lang ?? "ar",
      ...{ firstName: google.given_name || null, lastName: google.family_name || null },
    };
    const [[added]] = await db.batch([
      db.insert(users).values(account).returning({ id: users.id }),
      ...(isParent ? [newestIsParent(db)] : []),
    ]);
    if (!added) return wrong();
    return signedInAnswer(c.env.SECRET, added.id, { ok: true, needPhone: true, ...(isParent && { family: "parent" }) });
  }

  const { user, family } = found;
  // the team never signs in here: its address would otherwise be linked to a student session
  if (user.role !== "student" && user.role !== "preview") return wrong();
  const changes = {
    ...(!user.googleSub && { googleSub: sub }),
    // Google has just proved who owns the address. Whoever typed it before without confirming it may be somebody else:
    // the old password and every session made with it end
    ...(!user.googleSub && !user.emailVerified && user.pass && { pass: null, pwChanged: timestamp() }),
    ...(!user.emailVerified && user.email === email && { emailVerified: 1 }),
  };
  if (Object.keys(changes).length) await db.update(users).set(changes).where(eq(users.id, user.id));
  return signedInAnswer(c.env.SECRET, user.id, { ok: true, needPhone: !user.phone, ...(family && { family }) });
}
