import { inArray } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { settingReader } from "../access/student-access";
import { countAiUse } from "../ai/allowance";
import { assistantOf, dailyUses, isAvailable } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import { bodyOf, type StudentApi } from "../api/context";
import { settings } from "../db/schema";
import { markWriting } from "../marking/mark";
import { anything, integer, text } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { parseJson } from "../shared/values";
import { articleVisit } from "./visit";

const MAX_BODY = 8000;
const SHORTEST = 15;
const PER_DAY = 12;
const DAY = 86_400;
const LONGEST_TASK = 400;
const talkSchema = z.object({
  ...{ id: integer(), text: text(1500) },
  lang: anything.transform((value) => (isLanguage(String(value)) ? (value as "ar" | "en" | "de") : "ar")),
});

/** Corrects what a student answers to the question at the end of a magazine text. Nothing is stored. */
export async function answerQuestion(c: Context<StudentApi>) {
  const { db } = c.var;
  const body = await bodyOf(c, MAX_BODY, talkSchema);
  const { student, article } = await articleVisit(c, body.id);
  const pack = parseJson<{ talk?: string }>(article.pack);
  if (!pack) return failure("gone", 404);
  if (body.text.length < SHORTEST) return failure("short", 400);
  const [[own], [everybody], rows] = await db.batch([
    countUse(db, `rdtalk:${student.id}`, DAY),
    countAiUse(db),
    db.select().from(settings).where(inArray(settings.key, AI_SETTINGS)),
  ]);
  const assistant = assistantOf(c, settingReader(rows));
  const isAllowed = (own?.uses ?? 0) <= PER_DAY && (everybody?.uses ?? 0) <= dailyUses(assistant);
  if (!isAllowed) return failure("many", 429);
  if (!isAvailable(assistant)) return failure("ai", 503);
  const task = (pack.talk ?? "").slice(0, LONGEST_TASK);
  try {
    const work = { language: body.lang, task, level: article.lv, text: body.text, school: null };
    return json({ ok: true, ai: await markWriting(assistant, work) });
  } catch {
    return failure("ai", 502);
  }
}
