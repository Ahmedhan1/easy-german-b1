import { and, asc, eq, gt, isNotNull, lt, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { TRIAL_SETTING, trialCookie, trialLength } from "../access/trial";
import { linkRun, runId, testResult } from "../account/placement";
import { type Api, bodyOf, languageOf, visitorOf } from "../api/context";
import { refuse } from "../api/refuse";
import { hmac } from "../auth/crypto";
import { bookings, leads, questions, settings, slots } from "../db/schema";
import { anything, integer, text } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import { isLimited } from "../shared/rate-limit";
import { type Texts, TOO_MANY } from "../shared/texts";
import { timestamp } from "../shared/values";

/** The forms of the public pages: everybody may send them, so Turnstile checks that a person does. */
const NO_PERSON: Texts = {
  ar: "تحقق الأمان فشل، حدّث الصفحة وجرّب مرة أخرى.",
  en: "Security check failed – reload and try again.",
  de: "Sicherheitsprüfung fehlgeschlagen – Seite neu laden.",
};
const NO_CONTACT: Texts = {
  ar: "اكتب الاسم ورقم هاتف صحيح.",
  en: "Please enter your name and a valid mobile number.",
  de: "Bitte Name und gültige Handynummer eingeben.",
};
const NO_QUESTION: Texts = {
  ar: "اكتب سؤالك ورقم هاتف صحيح.",
  en: "Please enter your question and a valid mobile number.",
  de: "Bitte Frage und gültige Handynummer eingeben.",
};
const TAKEN: Texts = {
  ar: "هذا الموعد حُجز، اختر موعد آخر.",
  en: "That slot was just booked – pick another one.",
  de: "Der Termin ist schon vergeben – bitte einen anderen wählen.",
};
const HOUR = 3600;
const SHORTEST_PHONE = 8;
const SHORTEST_QUESTION = 5;
const CALLS_SHOWN = 60;
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const contact = {
  name: text(80),
  phone: anything.transform((value) =>
    String(value ?? "")
      .trim()
      .slice(0, 30)
      .replace(/[^\d+]/g, ""),
  ),
  /** The answer of Turnstile in the browser. */
  ts: anything.transform((value) => (typeof value === "string" ? value : "")),
};

async function isPerson(env: Api["Bindings"], visitor: string, token: string) {
  if (!env.TURNSTILE_SECRET) return true;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  form.append("remoteip", visitor);
  try {
    const response = await fetch(VERIFY_URL, { method: "POST", body: form });
    return Boolean(((await response.json()) as { success?: boolean }).success);
  } catch {
    return false;
  }
}

/** The fields of a form; ends the request when there are too many or no person sends it. */
async function formOf<T extends z.ZodType<{ ts: string }>>(
  c: Context<Api>,
  { limit, uses, maxLength, schema }: { limit: string; uses: number; maxLength: number; schema: T },
): Promise<z.output<T>> {
  const visitor = visitorOf(c);
  const language = languageOf(c);
  if (await isLimited(c.var.db, `${limit}:${visitor}`, uses, HOUR)) refuse(TOO_MANY[language], 429);
  const form = await bodyOf(c, maxLength, schema);
  return (await isPerson(c.env, visitor, form.ts)) ? form : refuse(NO_PERSON[language], 403);
}

const leadSchema = z.object({ ...contact, ...testResult, email: text(120), sid: runId, lang: anything });
/** The registration at the end of the placement test, without an account. It begins the free days of the phone number. */
export async function register(c: Context<Api>) {
  const { db } = c.var;
  const form = await formOf(c, { limit: "lead", uses: 40, maxLength: 200_000, schema: leadSchema });
  const { name, phone } = form;
  if (name.length < 2 || phone.length < SHORTEST_PHONE) return failure(NO_CONTACT[languageOf(c)], 400);
  const [[trial], [earlier]] = await db.batch([
    db.select({ value: settings.value }).from(settings).where(eq(settings.key, TRIAL_SETTING)),
    db
      .select({ until: leads.trialUntil })
      .from(leads)
      .where(and(eq(leads.phone, phone), isNotNull(leads.trialUntil)))
      .orderBy(asc(leads.id))
      .limit(1),
  ]);
  const until = earlier?.until ? Date.parse(earlier.until) : Date.now() + trialLength(trial?.value);
  const { email, goal, level, scores, detail, writing, speaking_key: speakingKey } = form;
  const [stored] = await db
    .insert(leads)
    .values({
      ...{ created: timestamp(), name, phone, email, goal, level, writing, speakingKey, package: form.package },
      scores: JSON.stringify(scores).slice(0, 4000),
      detail: JSON.stringify(detail).slice(0, 20_000),
      trialUntil: new Date(until).toISOString(),
      lang: isLanguage(String(form.lang)) ? String(form.lang) : "ar",
    })
    .returning({ id: leads.id });
  const id = stored?.id ?? 0;
  if (form.sid) await linkRun(db, form.sid, id, null);
  const isRunning = until > Date.now();
  // whoever has the token may ask for the first opinion about this test
  const token = await hmac(c.env.SECRET, `lead:${id}`);
  const answer = json({ ok: true, id, token, trial: isRunning ? "active" : "used", trial_until: until });
  if (isRunning) answer.headers.append("Set-Cookie", await trialCookie(c.env.SECRET, until, id));
  return answer;
}

const questionSchema = z.object({ ...contact, topic: text(60), message: text(3000) });
export async function askQuestion(c: Context<Api>) {
  const form = await formOf(c, { limit: "q", uses: 25, maxLength: 20_000, schema: questionSchema });
  const { name, phone, topic, message } = form;
  if (message.length < SHORTEST_QUESTION || phone.length < SHORTEST_PHONE) {
    return failure(NO_QUESTION[languageOf(c)], 400);
  }
  await c.var.db.insert(questions).values({ created: timestamp(), name, phone, topic, message });
  return json({ ok: true });
}

/** The calls with the team that are still free. */
export async function freeCalls(c: Context<Api>) {
  const isFree = and(eq(slots.kind, "consult"), lt(slots.booked, slots.capacity), gt(slots.startsAt, timestamp()));
  const calls = await c.var.db
    .select({ id: slots.id, starts_at: slots.startsAt, minutes: slots.minutes })
    .from(slots)
    .where(isFree)
    .orderBy(asc(slots.startsAt))
    .limit(CALLS_SHOWN);
  return json({ slots: calls });
}

const callSchema = z.object({ ...contact, slot_id: integer(), note: text(500) });
export async function bookCall(c: Context<Api>) {
  const { db } = c.var;
  const form = await formOf(c, { limit: "b", uses: 15, maxLength: 20_000, schema: callSchema });
  const { slot_id: slotId, name, phone, note } = form;
  const language = languageOf(c);
  if (name.length < 2 || phone.length < SHORTEST_PHONE) return failure(NO_CONTACT[language], 400);
  // seat and booking in one transaction: no seat is taken when storing the booking fails
  const isFree = and(eq(slots.id, slotId), lt(slots.booked, slots.capacity), gt(slots.startsAt, timestamp()));
  const [taken] = await db.batch([
    db
      .update(slots)
      .set({ booked: sql`${slots.booked} + 1` })
      .where(isFree)
      .returning({ id: slots.id }),
    db.insert(bookings).select(sql`
        SELECT NULL, ${slotId}, ${timestamp()}, ${name}, ${phone}, ${note}, 'booked', NULL, 0 WHERE changes() = 1`),
  ]);
  return taken.length ? json({ ok: true }) : failure(TAKEN[language], 409);
}
