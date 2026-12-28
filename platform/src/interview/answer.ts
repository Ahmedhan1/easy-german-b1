import type { Context } from "hono";
import * as z from "zod";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { studentVisit, subscriptionInUse } from "../access/visit";
import { countAiUse } from "../ai/allowance";
import { ask, assistantOf, dailyUses, isAvailable, objectIn } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import { transcribe } from "../ai/speech";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { saveWork } from "../course/work";
import { isRecordingOf, recordingKey } from "../homework/recordings";
import { anything, text } from "../shared/fields";
import { cleanText, failure, isLanguage, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { type Texts, TOO_MANY } from "../shared/texts";
import { clamp } from "../shared/values";
import { interviewBank } from "./bank";
import { recruiterPrompt } from "./prompts";

const DAY_SECONDS = 86_400;
const PER_DAY = 300;
const CONSENT = "interview-audio-v1";

const NOT_AVAILABLE: Texts = {
  ar: "التصحيح الفوري غير متاح الآن، جرّب بعد قليل، والترينر سيراجع معك.",
  en: "Instant feedback isn't available right now – try again shortly; your trainer will review it.",
  de: "Die Sofortkorrektur ist gerade nicht verfügbar – bitte gleich nochmal; dein Trainer prüft nach.",
};

const answerSchema = z.object({
  audio_key: recordingKey,
  track: text(30),
  q: text(20),
  /** The short question in between that this recording answers. */
  follow: text(20),
  lang: anything,
  /** The student agreed that the recording is sent to the assistant. */
  consent: anything,
});

interface RecruiterAnswer {
  [part: string]: unknown;
  tips?: unknown;
  corrections?: unknown;
}
interface Fix {
  original: string;
  corrected: string;
}
const mark = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? Math.round(clamp(value, 0, 100)) : null;

/** What a recruiter says about one recorded answer in the interview simulator. */
export async function interviewAnswer(c: Context<StudentApi>) {
  const body = await bodyOf(c, 4000, answerSchema);
  const { db, session } = c.var;
  const { userId } = session;
  const visit = await studentVisit(c, { settings: AI_SETTINGS, queries: [lateWorkQuery(db, userId)] });
  const { student, access, subscription, setting, rows } = visit;
  subscriptionInUse(c, visit);
  const account = { access, subscription, setting, isActive: true };
  if (!access.all && !entitlementsOf(account, rows[0]).sec.includes("interview")) return failure("plan", 403);
  const assistant = assistantOf(c, setting);
  if (!isAvailable(assistant)) return failure("ai", 503);
  const [[own], [everybody]] = await db.batch([countUse(db, `iv:${userId}`, DAY_SECONDS), countAiUse(db)]);
  const isTooMuch = (own?.uses ?? 0) > PER_DAY || (everybody?.uses ?? 0) > dailyUses(assistant);
  if (isTooMuch) return failure(TOO_MANY[languageOf(c)], 429);

  const recording = body.audio_key ? await c.env.UPLOADS.get(body.audio_key) : null;
  if (!recording || !isRecordingOf(recording, userId)) return failure("audio", 403);
  const bank = await interviewBank(c.env.ASSETS);
  const track = bank?.tracks.find(({ id }) => id === body.track);
  const question = track?.q.find(({ id }) => id === body.q);
  if (!bank || !track || !question) return failure("question", 400);
  if (body.consent !== CONSENT) return failure("consent", 403);

  try {
    const type = recording.httpMetadata?.contentType || "audio/webm";
    const said = await transcribe(assistant, { audio: await recording.blob(), type });
    if (!said.trim()) return json({ ok: true, ai: { skipped: true } });
    const follow = track.iv && bank.live?.follow?.[track.iv.voice]?.[body.follow];
    const content = [
      `Interview: ${track.de} (target level ${track.lv})`,
      `Question: ${question.de}`,
      `What it tests: ${question.why.en}`,
      `Possible elements (equivalent ideas are welcome, no private information required): ${(question.outline ?? []).join(", ")}`,
      `Follow-up: ${typeof follow === "string" ? follow : "none"}`,
      `\nTranscript of the answer:\n${said}`,
    ].join("\n");
    const system = recruiterPrompt(isLanguage(String(body.lang)) ? (body.lang as keyof Texts) : "ar");
    const reply = await ask(assistant, { system, turns: [{ role: "user", content }], json: true });
    const result = objectIn<RecruiterAnswer>(reply.text);
    const score = mark(result?.score);
    if (!result || score === null) throw new Error("incomplete evaluation");
    // only corrections of what was really said
    const isReal = (fix: Partial<Fix> | null): fix is Fix =>
      typeof fix?.original === "string" &&
      typeof fix.corrected === "string" &&
      fix.original.trim() !== "" &&
      said.toLowerCase().includes(fix.original.trim().toLowerCase());
    const fixes: (Partial<Fix> | null)[] = Array.isArray(result.corrections) ? result.corrections : [];
    const tips: unknown[] = Array.isArray(result.tips) ? result.tips : [];
    const summary = cleanText(result.summary, 1200);
    const better = cleanText(result.better, 2000);
    if (student.role === "student") {
      const data = { task: cleanText(question.de, 300), text: cleanText(said, 4000), better, sum: summary };
      const work = { userId, kind: "interview", level: cleanText(track.lv, 4), item: question.id, score, data };
      // the student gets the answer also when it could not be kept
      c.executionCtx.waitUntil(saveWork(db, work).catch((error: unknown) => console.error("work not saved", error)));
    }
    return json({
      ok: true,
      ai: {
        ...{ score, summary, better, transcript: said },
        content: mark(result.content),
        german: mark(result.german),
        politeness: mark(result.politeness),
        cefr: cleanText(result.cefr, 3),
        verdict: cleanText(result.verdict, 12),
        tips: tips.filter((tip) => typeof tip === "string").slice(0, 3),
        corrections: fixes.filter(isReal).slice(0, 4),
      },
    });
  } catch (error) {
    console.warn("interview not marked", error instanceof Error ? error.message : error);
    return failure(NOT_AVAILABLE[languageOf(c)], 502);
  }
}
