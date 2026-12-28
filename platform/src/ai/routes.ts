import { eq, inArray } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { settingReader } from "../access/student-access";
import { trialOfVisitor } from "../access/trial";
import { type Api, bodyOf, languageOf, visitorOf } from "../api/context";
import { constantTimeEqual, hmac } from "../auth/crypto";
import { signedInStudent } from "../auth/student";
import { saveWork } from "../course/work";
import { leads, settings } from "../db/schema";
import { isRecordingOf, recordingKey } from "../homework/recordings";
import { markSpeaking, markWriting } from "../marking/mark";
import { opinionOf, storeOpinion } from "../marking/placement-test";
import { schoolTask } from "../marking/school-task";
import { anything, integer, text } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { NO_TRIAL, NOT_AVAILABLE, TOO_MANY } from "../shared/texts";
import { countAiUse } from "./allowance";
import { type Assistant, assistantOf, dailyUses, isAvailable } from "./assistant";
import { answerChat, chatFields } from "./coach";
import { AI_SETTINGS } from "./config";
import { transcribeFile } from "./speech";

/** What the assistant does on the public pages: the placement test, homework of the free chapter, the Coach. */
const MAX_BODY = 60_000;
const DAY = 86_400;
const SHORTEST_TEXT = 10;

const language = anything.transform((value) => (isLanguage(String(value)) ? (value as "ar" | "en" | "de") : "ar"));
const assessSchema = z.object({
  ...{ id: integer(), token: text(200), lang: language },
  /** The two tasks as they were shown. */
  ...{ task: text(600), speak_task: text(400) },
});
const homeworkSchema = z.object({
  ...{ lang: language, level: text(4), task: text(600), text: text(4000), ref: text(80), audio_key: recordingKey },
});
const chatSchema = z.object({ lang: language, ...chatFields });

/** Counts one use for this visitor and one for everybody; false when either has had enough today. */
async function mayAsk(c: Context<Api>, assistant: Assistant, name: string, perDay: number): Promise<boolean> {
  const { db } = c.var;
  const [[own], [everybody]] = await db.batch([countUse(db, `${name}:${visitorOf(c)}`, DAY), countAiUse(db)]);
  return (own?.uses ?? 0) <= perDay && (everybody?.uses ?? 0) <= dailyUses(assistant);
}

/** The assistant, or null while it is switched off or without a provider. */
async function availableAssistant(c: Context<Api>): Promise<Assistant | null> {
  const rows = await c.var.db.select().from(settings).where(inArray(settings.key, AI_SETTINGS));
  const assistant = assistantOf(c, settingReader(rows));
  return isAvailable(assistant) ? assistant : null;
}

/** Marks the placement test of a visitor who registered with it; the token came with the registration. */
export async function assessPlacement(c: Context<Api>) {
  const { db } = c.var;
  const body = await bodyOf(c, MAX_BODY, assessSchema);
  const assistant = await availableAssistant(c);
  if (!assistant) return failure(NOT_AVAILABLE[languageOf(c)], 503);
  const isGenuine = body.id && constantTimeEqual(await hmac(c.env.SECRET, `lead:${body.id}`), body.token);
  if (!isGenuine) return json({ ok: false }, 403);
  if (!(await mayAsk(c, assistant, "aa", 60))) return failure(TOO_MANY[languageOf(c)], 429);
  const [lead] = await db.select().from(leads).where(eq(leads.id, body.id));
  if (!lead) return json({ ok: false }, 404);
  if (lead.ai) return json({ ok: true, ai: JSON.parse(lead.ai) });
  const { level, writing, speakingKey } = lead;
  const test = { level, writing, speaking_key: speakingKey, task: body.task, speak_task: body.speak_task };
  const opinion = await opinionOf(assistant, c.env.UPLOADS, { ...test, language: body.lang });
  await storeOpinion(db, lead.id, opinion);
  return json({ ok: true, ai: opinion });
}

/** Who may ask the assistant without being a visitor of the placement test. */
async function learnerOf(c: Context<Api>) {
  const { db, cookies } = c.var;
  const student = await signedInStudent(db, c.env.SECRET, cookies);
  const until = student ? null : await trialOfVisitor(c.env.SECRET, cookies);
  return { student, mayAsk: Boolean(student) || (until ?? 0) > Date.now() };
}

/** Marks a text or a recording that nobody hands in: tasks of the writing section and of the free chapter. */
export async function checkHomework(c: Context<Api>) {
  const { db } = c.var;
  const { UPLOADS, ASSETS } = c.env;
  const body = await bodyOf(c, MAX_BODY, homeworkSchema);
  const [assistant, learner] = await Promise.all([availableAssistant(c), learnerOf(c)]);
  if (!assistant) return failure(NOT_AVAILABLE[languageOf(c)], 503);
  if (!learner.mayAsk) return failure(NO_TRIAL[languageOf(c)], 403);
  if (!(await mayAsk(c, assistant, "ah", 80))) return failure(TOO_MANY[languageOf(c)], 429);
  const { student } = learner;
  const { task, ref, text: written } = body;
  const level = body.level || "A1";
  const common = { language: body.lang, task, level };
  try {
    const school = ref ? await schoolTask(ASSETS, ["write", level, ref]) : null;
    const isText = written.length > SHORTEST_TEXT;
    const writing = isText ? await markWriting(assistant, { ...common, text: written, school }) : undefined;
    const recording = body.audio_key ? await UPLOADS.get(body.audio_key) : null;
    const isOwn = student ? isRecordingOf(recording, student.id) : !recording?.customMetadata?.user;
    const said = recording && isOwn ? await transcribeFile(assistant, recording) : null;
    const speaking = said === null ? undefined : await markSpeaking(assistant, { ...common, text: said, school: null });
    if (writing && ref && student?.role === "student") {
      const work = {
        userId: student.id,
        kind: "write",
        level,
        item: ref,
        score: "score" in writing ? writing.score : null,
      };
      await saveWork(db, { ...work, data: { task, text: written, ai: writing } });
    }
    return json({ ok: true, ai: { ...(writing && { writing }), ...(speaking && { speaking }) } });
  } catch {
    return failure(NOT_AVAILABLE[languageOf(c)], 502);
  }
}

export async function chat(c: Context<Api>) {
  const { lang, messages, ctx: page } = await bodyOf(c, MAX_BODY, chatSchema);
  const [assistant, learner] = await Promise.all([availableAssistant(c), learnerOf(c)]);
  if (!assistant) return failure(NOT_AVAILABLE[languageOf(c)], 503);
  if (!learner.mayAsk) return failure(NO_TRIAL[languageOf(c)], 403);
  const isAllowed = () => mayAsk(c, assistant, "ac", 150);
  return answerChat(c, { assistant, student: learner.student, language: lang, messages, page, isAllowed });
}
