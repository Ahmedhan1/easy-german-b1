import { inArray } from "drizzle-orm";
import { type Context, Hono } from "hono";
import * as z from "zod";
import { settingReader } from "../access/student-access";
import { accountVisit } from "../access/visit";
import { countAiUse } from "../ai/allowance";
import { type Assistant, ask, assistantOf, dailyUses, groqAddress, isAvailable, objectIn } from "../ai/assistant";
import { AI_SETTINGS, listOf } from "../ai/config";
import { type Turn, withKeys } from "../ai/providers";
import { transcribe } from "../ai/speech";
import { type Streamed, streamAnswer } from "../ai/stream";
import { bodyOf, languageOf, requireSession, type StudentApi, upkeep } from "../api/context";
import { refuse } from "../api/refuse";
import { isSignedInTeam } from "../auth/staff";
import type { Student } from "../auth/student";
import { settings } from "../db/schema";
import { anything, text } from "../shared/fields";
import { cleanText, eventStream, failure, isLanguage, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { NOT_AVAILABLE, TOO_MANY } from "../shared/texts";
import { interviewBank } from "./bank";
import { mockReport, mockTurn } from "./live-mock";
import { interviewerPrompt, isInterviewLevel, OPENING, reportPrompt, SPEECH } from "./live-prompts";

/**
 * A spoken interview with Frau Schulz, for the team until it is good enough for students. The browser sends the
 * conversation so far; the guide comes from our own bank and never from the request. Nothing of it is stored.
 */
interface Visit {
  student: Student;
  assistant: Assistant;
}
const DAY = 86_400;
const USES_PER_DAY = 1500;
const MAX_BODY = 40_000;
const TURNS = 24;
const BYTES = { min: 1000, max: 3 * 1024 * 1024 };
const LIVE_MODELS = "openai/gpt-oss-20b,openai/gpt-oss-120b";
/** The team may ask for one of these, to compare them. */
const MODELS_TO_COMPARE = ["openai/gpt-oss-20b", "openai/gpt-oss-120b", "qwen/qwen3.8-27b"];
const USUAL_LEVEL = "B1";

const liveModels = ({ config }: Assistant) => listOf(config.live_model || LIVE_MODELS);
/** The last letters of a key help the team in the log, not in an answer. */
const withoutKeys = (errors: string[]) => errors.map((error) => error.replace(/…\w{4}/, "…"));
const nameOf = ({ firstName, lastName }: Student) =>
  [cleanText(firstName, 30), cleanText(lastName, 30)].filter(Boolean).join(" ");

const turn = z
  .object({ r: anything, t: text(800), cut: anything })
  .catch({ r: "", t: "", cut: false })
  .transform(({ r, t, cut }): Turn => {
    const isInterviewer = r === "iv";
    const content = t || "(nichts verstanden)";
    return {
      role: isInterviewer ? "assistant" : "user",
      content: isInterviewer && cut ? `${content}\n[unterbrochen]` : content,
    };
  });
const talkSchema = z.object({
  ...{ track: text(30), level: anything, lang: anything, model: text(60) },
  history: anything.transform((list) => (Array.isArray(list) ? list.slice(-TURNS) : [])).pipe(z.array(turn)),
});

/** The conversation of a request and the interview it belongs to. */
async function talkOf(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, talkSchema);
  const bank = await interviewBank(c.env.ASSETS);
  const track = bank?.tracks.find(({ id }) => id === body.track) ?? refuse("track", 400);
  const usual = isInterviewLevel(track.lv) ? track.lv : USUAL_LEVEL;
  return { ...body, track, level: isInterviewLevel(body.level) ? body.level : usual };
}

/** Lets the team and the preview account in. */
async function teamVisit(c: Context<StudentApi>): Promise<Visit> {
  const { db, cookies } = c.var;
  const settingsQuery = db.select().from(settings).where(inArray(settings.key, AI_SETTINGS));
  const { student, rows } = await accountVisit(c, settingsQuery);
  const isTeam = student.role === "preview" || (await isSignedInTeam(db, c.env.SECRET, cookies));
  if (!isTeam) refuse("preview", 403);
  return { student, assistant: assistantOf(c, settingReader(rows[0])) };
}

/** A visit that asks the assistant for something, and is counted. */
async function liveVisit(c: Context<StudentApi>): Promise<Visit> {
  const visit = await teamVisit(c);
  const { db } = c.var;
  const { student, assistant } = visit;
  if (!isAvailable(assistant)) refuse("ai", 503);
  const [[own], [everybody]] = await db.batch([countUse(db, `ivc:${student.id}`, DAY), countAiUse(db)]);
  const isTooMuch = (own?.uses ?? 0) > USES_PER_DAY || (everybody?.uses ?? 0) > dailyUses(assistant);
  if (isTooMuch) refuse(TOO_MANY[languageOf(c)], 429);
  return visit;
}

async function interviews(c: Context<StudentApi>) {
  const { assistant } = await teamVisit(c);
  const bank = await interviewBank(c.env.ASSETS);
  const tracks = (bank?.tracks ?? []).map(({ id, de, lv, t }) => ({ id, de, lv, t }));
  return json({
    ...{ ok: true, ai: isAvailable(assistant), mock: Boolean(c.env.AI_MOCK) },
    ...{ tracks, levels: Object.keys(SPEECH) },
  });
}

/** Which models our keys may use; the keys themselves are never told. */
async function models(c: Context<StudentApi>) {
  const { assistant } = await teamVisit(c);
  const { config, keys } = assistant;
  const configured = { live: liveModels(assistant), assess: config.groq_model, whisper: config.whisper_model };
  if (c.env.AI_MOCK) return json({ ok: true, mock: true, models: [], configured });
  const errors: string[] = [];
  const response = await withKeys({ keys: keys.groq, label: "groq models", errors }, (key) =>
    fetch(`${groqAddress(c.env)}/openai/v1/models`, { headers: { Authorization: `Bearer ${key}` } }),
  );
  const list = response ? ((await response.json()) as { data?: { id: string }[] }).data : [];
  const ids = (list ?? []).map(({ id }) => id).sort();
  return json({ ok: Boolean(response), models: ids, errors: withoutKeys(errors), configured });
}

/** What the candidate said: a few seconds of sound, written down and forgotten. */
async function hear(c: Context<StudentApi>) {
  const { student, assistant } = await liveVisit(c);
  const type = (c.req.header("Content-Type") ?? "").split(";")[0]?.trim() ?? "";
  if (!/^audio\/(wav|x-wav|webm|ogg|mp4|mpeg)$/.test(type)) return failure("type", 415);
  const sound = await c.req.arrayBuffer();
  const bytes = sound.byteLength;
  if (bytes < BYTES.min || bytes > BYTES.max) return failure("size", 413);
  const bank = await interviewBank(c.env.ASSETS);
  const track = bank?.tracks.find(({ id }) => id === c.req.query("track"));
  const words = [...new Set(track?.q.flatMap(({ kw }) => kw ?? []))].slice(0, 14).join(", ");
  const subject = track ? `. ${track.de}: ${words}` : "";
  // with names and words of the job there are fewer mistakes, and «äh» is written instead of left out
  const hint = `${nameOf(student)}${subject}. Äh, also, ich ... ich habe, ähm, gearbeitet.`;
  const start = Date.now();
  try {
    const scripted = c.env.AI_MOCK && decodeURIComponent(c.req.header("X-Mock-Transcript") ?? "");
    const said = scripted || (await transcribe(assistant, { audio: new Blob([sound], { type }), type, hint }));
    return json({ ok: true, text: cleanText(said, 1200), ms: Date.now() - start, bytes });
  } catch {
    return failure(NOT_AVAILABLE[languageOf(c)], 502);
  }
}

/** What the interviewer says next, word by word: {"t": "…"} for every piece, {"done": 1, …} at the end. */
async function speak(c: Context<StudentApi>) {
  const { student, assistant } = await liveVisit(c);
  const { track, level, history: turns, model } = await talkOf(c);
  const start = Date.now();
  return eventStream(c.executionCtx, async (send) => {
    let firstAfter = 0;
    const say = async (piece: string) => {
      firstAfter ||= Date.now() - start;
      await send({ t: piece });
    };
    const answer = async (): Promise<Streamed> => {
      if (c.env.AI_MOCK) {
        for (const piece of mockTurn(track, turns).match(/\S+\s*/g) ?? []) await say(piece);
        return { isAnswered: true, model: "mock", usage: null, errors: [] };
      }
      const question = {
        system: interviewerPrompt(track, level, nameOf(student)),
        turns: turns.length ? turns : [{ role: "user" as const, content: OPENING }],
        json: false,
      };
      const isComparing = MODELS_TO_COMPARE.includes(model);
      const wanted = { models: isComparing ? [model] : liveModels(assistant), orWorkersAi: !model };
      return streamAnswer(assistant, question, wanted, say);
    };
    const failed = (): Streamed => ({ isAnswered: false, model: "", usage: null, errors: [] });
    const { isAnswered, model: used, usage, errors } = await answer().catch(failed);
    if (!isAnswered) await send({ error: "ai", detail: withoutKeys(errors).slice(0, 4) });
    const times = { first_ms: firstAfter, total_ms: Date.now() - start };
    const tokens = usage && {
      in: usage.prompt_tokens,
      out: usage.completion_tokens,
      cached: usage.prompt_tokens_details?.cached_tokens ?? 0,
      reasoning: usage.completion_tokens_details?.reasoning_tokens ?? 0,
    };
    await send({ done: 1, ok: isAnswered, model: used, ...times, usage: tokens });
  });
}

/** The whole conversation, judged. */
async function report(c: Context<StudentApi>) {
  const { assistant } = await liveVisit(c);
  const { track, level, lang, history: turns } = await talkOf(c);
  if (!turns.some(({ role }) => role === "user")) return failure("empty", 400);
  const start = Date.now();
  const answer = (report: object, provider: string) => json({ ok: true, report, provider, ms: Date.now() - start });
  if (c.env.AI_MOCK) return answer(mockReport(level, turns), "mock");
  const talk = turns.map(({ role, content }) => (role === "assistant" ? "Frau Schulz: " : "Kandidat: ") + content);
  const question = {
    system: reportPrompt(level, isLanguage(String(lang)) ? (lang as "ar" | "en" | "de") : "ar"),
    turns: [{ role: "user" as const, content: `Interview: ${track.de}\n\n${talk.join("\n")}` }],
    json: true,
  };
  try {
    const { text: judged, provider } = await ask(assistant, question);
    return answer(objectIn(judged) ?? {}, provider);
  } catch {
    return failure(NOT_AVAILABLE[languageOf(c)], 502);
  }
}

const signedIn = [upkeep, requireSession] as const;
export const liveInterview = new Hono<StudentApi>()
  .get("/", ...signedIn, interviews)
  .get("/models", ...signedIn, models)
  .post("/stt", ...signedIn, hear)
  .post("/turn", ...signedIn, speak)
  .post("/report", ...signedIn, report);
