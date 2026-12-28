import { and, desc, eq, ne, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { TRIAL_SETTING, trialCookie, trialLength } from "../access/trial";
import { accountVisit, studentVisit } from "../access/visit";
import { type Assistant, assistantOf, isAvailable } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import { transcribe } from "../ai/speech";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { leads, placementRuns } from "../db/schema";
import { markSpeaking, markWriting } from "../marking/mark";
import { anything, text } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { type Texts, TOO_MANY } from "../shared/texts";
import { parseJson, timestamp } from "../shared/values";

const PREVIEW_STORES_NOTHING =
  "هذا وضع معاينة: الاختبار لا يُسجَّل ولا يذهب للمراجعة. جرّبه بحساب طالب لو تريد أن ترى النتيجة.";
const STILL_IN_REVIEW: Texts = {
  ar: "نتيجتك السابقة ما زالت عند الترينر للمراجعة. ستجد التقرير والشهادة في حسابك فور أن تُراجَع، وبعدها يمكنك أن تعيد الاختبار.",
  en: "Your last result is still with the trainer for review. The report and certificate appear in your account once it is reviewed; after that you can take the test again.",
  de: "Dein letztes Ergebnis wird gerade von der Trainerin geprüft. Bericht und Zertifikat erscheinen danach in deinem Konto; dann kannst du den Test wiederholen.",
};

const DAY_SECONDS = 86_400;
const TESTS_PER_DAY = 12;
const SHORTEST_TEXT = 10;
const DEFAULT_LEVEL = "A2";

const record = anything.transform((value) => (value && typeof value === "object" ? value : {}));
/** The random number of a test run in a browser. */
export const runId = anything.transform((value) =>
  typeof value === "string" && /^[\w-]{8,40}$/.test(value) ? value : "",
);
/** What the test found out, as the page sends it. */
export const testResult = {
  ...{ goal: text(80), level: text(10), scores: record, detail: record, writing: text(4000), package: text(40) },
  speaking_key: anything.transform((key) => (typeof key === "string" && /^tests\/[\w.-]+$/.test(key) ? key : null)),
};
const testSchema = z.object({
  /** The run of the test in this browser. */
  sid: runId,
  ...testResult,
  /** The two tasks as they were shown. */
  ...{ task: text(600), speak_task: text(400) },
  lang: anything,
});
type Test = z.output<typeof testSchema>;

/** The result of the placement test goes to a trainer, one at a time. */
export async function sendPlacement(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { userId } = session;
  const test = await bodyOf(c, 60_000, testSchema);
  const waiting = and(eq(leads.userId, userId), eq(leads.review, "pending"));
  const waitingQuery = db.select({ id: leads.id }).from(leads).where(waiting).orderBy(desc(leads.id)).limit(1);
  const visit = await studentVisit(c, {
    settings: [TRIAL_SETTING, ...AI_SETTINGS],
    queries: [
      countUse(db, `pl:${userId}`, DAY_SECONDS),
      db
        .select({ id: leads.id })
        .from(placementRuns)
        .innerJoin(leads, eq(leads.id, placementRuns.leadId))
        .where(and(eq(placementRuns.sid, test.sid), eq(leads.userId, userId), ne(placementRuns.sid, ""))),
      waitingQuery,
    ],
  });
  const { student, setting, trial: earlier, rows } = visit;
  const [[count], [sameRun], [inReview]] = rows;
  if (student.role === "preview") return failure(PREVIEW_STORES_NOTHING, 400);
  if ((count?.uses ?? 0) > TESTS_PER_DAY) return failure(TOO_MANY[languageOf(c)], 429);
  // the same test sent again, after a lost answer or a second tap
  if (sameRun) return json({ ok: true, id: sameRun.id, again: 1 });
  if (inReview) {
    const error = STILL_IN_REVIEW[isLanguage(student.lang) ? student.lang : "ar"];
    return json({ ok: false, code: "pending", error }, 409);
  }

  const until = earlier?.until ? Date.parse(earlier.until) : Date.now() + trialLength(setting(TRIAL_SETTING));
  const detail = JSON.stringify({ ...test.detail, tasks: { w: test.task, s: test.speak_task } }).slice(0, 20_000);
  const { name, phone, email, country, city } = student;
  const [stored] = await db
    .insert(leads)
    .select(sql`
      SELECT NULL, ${timestamp()}, ${name}, ${phone}, ${email}, ${test.goal}, ${test.level},
        ${JSON.stringify(test.scores).slice(0, 4000)}, ${detail}, ${test.writing}, ${test.speaking_key}, ${test.package},
        'new', '', NULL, ${new Date(until).toISOString()}, ${isLanguage(String(test.lang)) ? test.lang : "ar"},
        ${userId}, 'pending', NULL, NULL, NULL, ${country}, ${city}
      WHERE NOT EXISTS (SELECT 1 FROM ${leads} WHERE user_id = ${userId} AND review = 'pending')`)
    .returning({ id: leads.id });
  if (!stored) {
    // two at the same moment: one of them is stored
    const [other] = await waitingQuery;
    return json({ ok: true, id: other?.id, again: 1 });
  }
  if (test.sid) await linkRun(db, test.sid, stored.id, userId);
  const assistant = assistantOf(c, setting);
  if (isAvailable(assistant)) {
    const mark = async () => {
      const ai = await markForTrainer(assistant, c.env.UPLOADS, test);
      if (ai) await db.update(leads).set({ ai }).where(eq(leads.id, stored.id));
    };
    c.executionCtx.waitUntil(mark());
  }
  const isRunning = until > Date.now();
  const answer = json({ ok: true, id: stored.id, trial: isRunning ? "active" : "used", trial_until: until });
  if (isRunning) answer.headers.append("Set-Cookie", await trialCookie(c.env.SECRET, until, stored.id));
  return answer;
}

/** The run of the test in this browser now belongs to a registration. */
export const linkRun = (db: Database, sid: string, leadId: number, userId: number | null) =>
  db
    .insert(placementRuns)
    .values({ at: timestamp(), sid, leadId, userId })
    .onConflictDoUpdate({
      target: placementRuns.sid,
      set: { leadId, userId: sql`COALESCE(excluded.user_id, ${placementRuns.userId})` },
    });

/** A first opinion about the text and the recording, for the trainer who decides. */
async function markForTrainer(assistant: Assistant, uploads: R2Bucket, test: Test): Promise<string | null> {
  const common = { language: "ar", level: test.level || DEFAULT_LEVEL, school: null } as const;
  const writing = async () =>
    test.writing.length > SHORTEST_TEXT
      ? markWriting(assistant, { ...common, task: test.task, text: test.writing })
      : undefined;
  const speaking = async () => {
    const recording = test.speaking_key ? await uploads.get(test.speaking_key) : null;
    if (!recording) return undefined;
    const type = recording.httpMetadata?.contentType || "audio/webm";
    const said = await transcribe(assistant, { audio: await recording.blob(), type });
    return markSpeaking(assistant, { ...common, task: test.speak_task, text: said });
  };
  const unmarked = () => undefined;
  const [ofText, ofVoice] = await Promise.all([writing().catch(unmarked), speaking().catch(unmarked)]);
  if (!ofText && !ofVoice) return null;
  return JSON.stringify({ ...(ofText && { writing: ofText }), ...(ofVoice && { speaking: ofVoice }) }).slice(0, 30_000);
}

/** The last placement test of an account; the result once a trainer has released it. */
export async function placementResult(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { rows } = await accountVisit(
    c,
    db
      .select()
      .from(leads)
      .where(and(eq(leads.userId, session.userId), sql`COALESCE(${leads.review}, '') <> 'trial'`))
      .orderBy(desc(leads.id))
      .limit(1),
  );
  const test = rows[0][0];
  if (!test) return json({ ok: true, placement: null });
  const { id, created, review, level, scores, detail, final, ai, certId, note } = test;
  if (review !== "released") return json({ ok: true, placement: { id, created, review } });
  return json({
    ok: true,
    placement: {
      ...{ id, created, review, level, cert_id: certId, note, ai: parseJson(ai) },
      ...{ scores: parseJson(scores) ?? {}, detail: parseJson(detail) ?? {}, final: parseJson(final) ?? {} },
    },
  });
}
