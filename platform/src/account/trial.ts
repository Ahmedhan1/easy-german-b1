import { and, eq, isNull, sql } from "drizzle-orm";
import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { TRIAL_SETTING, trialCookie, trialLength, trialOfVisitor, trialQuery } from "../access/trial";
import { studentVisit } from "../access/visit";
import { type Api, languageOf, type StudentApi } from "../api/context";
import { trialLicence } from "../books/licences";
import { leads, users } from "../db/schema";
import { isLanguage, json } from "../shared/http";
import type { Texts } from "../shared/texts";
import { timestamp } from "../shared/values";

const TRIAL_USED: Texts = {
  ar: "هذا الرقم خذ الفصل المجاني من قبل.",
  en: "This number already used the free chapter.",
  de: "Diese Nummer hat das Gratis-Kapitel schon genutzt.",
};

/** What the account may open now, and the account itself. */
async function entitledVisit(c: Context<StudentApi>) {
  const { rows, ...visit } = await studentVisit(c, {
    settings: [TRIAL_SETTING],
    queries: [lateWorkQuery(c.var.db, c.var.session.userId)],
  });
  const { access, subscription, setting, student } = visit;
  const account = { access, subscription, setting, isActive: student.status === "active" };
  return { ...visit, ent: entitlementsOf(account, rows[0]) };
}

/** Signs in or registers first, then comes back to the address of the free chapter. */
const SIGN_IN = "/account/?trial=1&next=%2Ftrial%2F";
const goTo = (address: string) =>
  new Response(`location.replace(${JSON.stringify(address)});`, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
export const signInForTrial = createMiddleware<StudentApi>(async (c, next) => {
  await next();
  if (c.res.status !== 401) return;
  c.res = undefined;
  c.res = goTo(SIGN_IN);
});
/** The page of the free chapter from before the app: it starts the trial and opens it there. */
export async function openTrial(c: Context<StudentApi>) {
  const started = await startTrial(c);
  const page = goTo(started.ok ? "/app/#learn" : "/app/#home");
  for (const cookie of started.headers.getSetCookie()) page.headers.append("Set-Cookie", cookie);
  return page;
}

/** Whether this browser has free days, for visitors without an account too. */
export async function trialStatus(c: Context<Api>) {
  const until = await trialOfVisitor(c.env.SECRET, c.var.cookies);
  const isActive = until !== null && until > Date.now();
  return json({ active: isActive, until: isActive ? until : null });
}

/** The free chapter: once for each account and phone number, on every device. */
export async function startTrial(c: Context<StudentApi>) {
  const { db } = c.var;
  const { ent, access, student, setting, trial: earlier } = await entitledVisit(c);
  if (access.paid) return json({ ok: true, ent });
  let trial = earlier;
  if (!trial) {
    const { id, name, firstName, lastName, phone, email, country, city } = student;
    const browser = (c.req.header("Accept-Language") ?? "").slice(0, 2);
    const whole = [firstName, lastName].filter(Boolean).join(" ") || name;
    const until = new Date(Date.now() + trialLength(setting(TRIAL_SETTING))).toISOString();
    // two devices at the same moment: the trial begins once
    const [, [begun]] = await db.batch([
      db.insert(leads).select(sql`
        SELECT NULL, ${timestamp()}, ${whole}, ${phone || ""}, ${email || ""}, 'free chapter',
          NULL, NULL, NULL, NULL, NULL, NULL, 'new', '', NULL, ${until}, ${isLanguage(browser) ? browser : "ar"},
          ${id}, 'trial', NULL, NULL, NULL, ${country || ""}, ${city || ""}
        WHERE NOT EXISTS (SELECT 1 FROM ${leads}
          WHERE (user_id = ${id} OR phone = ${phone || "-"}) AND trial_until IS NOT NULL)`),
      trialQuery(db, id),
    ]);
    trial = begun;
  }
  const until = Date.parse(trial?.until ?? "");
  if (!trial || !(until > Date.now())) return json({ ok: false, error: TRIAL_USED[languageOf(c)], ent }, 409);
  // a key the student already has is never replaced
  if (!student.licKey && c.env.LIC) {
    const licKey = await trialLicence(c.env.LIC, student, until);
    await db
      .update(users)
      .set({ licKey })
      .where(and(eq(users.id, student.id), isNull(users.licKey)));
  }
  const now = earlier ? ent : (await entitledVisit(c)).ent;
  const answer = json({ ok: true, ent: now });
  answer.headers.append("Set-Cookie", await trialCookie(c.env.SECRET, until, trial.lead));
  return answer;
}
