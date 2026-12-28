import { and, desc, eq, type SQL, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { studentVisit, subscriptionInUse } from "../access/visit";
import { countAiUse } from "../ai/allowance";
import { type Assistant, assistantOf, dailyUses, isAvailable } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import { transcribe } from "../ai/speech";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { sha256 } from "../auth/crypto";
import { courseOf, openedLessons } from "../course/routes";
import { courseQueries, lessonKey, restartedAt } from "../course/state";
import type { Database } from "../db/client";
import { assignments, points, submissions, users } from "../db/schema";
import { plainGerman } from "../marking/german";
import { markSpeaking, markWriting } from "../marking/mark";
import { shownReview } from "../marking/review";
import { hasOpenGap, type SchoolTask, schoolTask } from "../marking/school-task";
import { evidenceQueries } from "../plan/evidence";
import { anything, integer, text } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { isLevel } from "../shared/levels";
import { countUse } from "../shared/rate-limit";
import { currentLevelOf } from "../shared/subscription";
import { NOTHING_TO_SEND, type Texts, TOO_MANY } from "../shared/texts";
import { parseJson, timestamp } from "../shared/values";
import { firstTryQuery, homeworkPlaces, levelStart, usesReceipts } from "./list";
import { isRecordingOf, recordingKey } from "./recordings";

const MAX_BODY = 20_000;
const SHORTEST = 10;
const DAY_SECONDS = 86_400;
const DAY_MS = DAY_SECONDS * 1000;
const PER_DAY = 300;
const POINTS = 10;
const POINTS_ON_TIME = 5;

const NEEDS_VOICE: Texts = {
  ar: "هذا واجب كلام: سجّل صوتك أو ارفع ملفًا صوتيًا، ثم أرسله.",
  en: "This is a speaking task: record your voice or upload a voice file, then send it.",
  de: "Das ist eine Sprechaufgabe: Nimm deine Stimme auf oder lade eine Sprachdatei hoch und sende sie ab.",
};
const OPEN_GAP: Texts = {
  ar: "في نصك تعبير لم تكمله بعد: ضع كلماتك مكان النقاط (…) ثم أرسل.",
  en: "One phrase in your text is not finished: put your own words in place of the dots (…), then send it.",
  de: "Ein Ausdruck in deinem Text ist noch offen: Schreib deine Wörter an die Stelle der Punkte (…) und sende ihn dann.",
};
const SAME_TEXT: Texts = {
  ar: "هذا هو النص نفسه الذي طلب مدرّبك تعديله. عدّله أولًا ثم أرسله.",
  en: "This is the same text your trainer asked you to change. Change it first, then send it.",
  de: "Das ist derselbe Text, den du überarbeiten sollst. Ändere ihn zuerst und sende ihn dann.",
};

const handInSchema = z.object({
  assignment_id: integer(),
  text: text(5000),
  audio_key: recordingKey,
  lang: anything,
  /** The number the browser gives a hand-in, so that one that is sent twice is stored once. */
  request_id: anything,
});
const isRequestId = (value: unknown) => /^[0-9a-f-]{36}$/i.test(String(value));

type HandedIn = Pick<typeof submissions.$inferSelect, "id" | "requestHash" | "ai" | "award">;
const handedInQuery = (db: Database, userId: number, which: SQL) =>
  db
    .select({ id: submissions.id, requestHash: submissions.requestHash, ai: submissions.ai, award: submissions.award })
    .from(submissions)
    .where(and(eq(submissions.userId, userId), which))
    .orderBy(submissions.id)
    .limit(1);

interface NewHandIn {
  userId: number;
  assignmentId: number;
  text: string;
  audioKey: string | null;
  ai: string | null;
  isLate: boolean;
  status: string;
  requestId: string | null;
  requestHash: string | null;
}

/**
 * Stores a hand-in and its points: only the first one of a homework earns them. All in one batch, so that two at the
 * same moment cannot both be the first, and the same request a second time changes nothing.
 */
const storeQueries = (db: Database, work: NewHandIn) => {
  const { userId, assignmentId, requestId } = work;
  const at = timestamp();
  const award = POINTS + (work.isLate ? 0 : POINTS_ON_TIME);
  const isFirst = sql`NOT EXISTS (SELECT 1 FROM ${submissions} s WHERE s.user_id = ${userId} AND s.assignment_id = ${assignmentId})`;
  return [
    db
      .insert(submissions)
      .values({
        ...{ userId, assignmentId, created: at, text: work.text, audioKey: work.audioKey, ai: work.ai },
        ...{ late: work.isLate ? 1 : 0, status: work.status, requestId, requestHash: work.requestHash },
        award: sql`CASE WHEN ${isFirst} THEN ${award} ELSE 0 END`,
      })
      .onConflictDoNothing(),
    db.insert(points).select(sql`
      SELECT NULL, s.user_id, ${at}, s.award, 'homework' FROM ${submissions} s
      WHERE changes() = 1 AND s.id = last_insert_rowid() AND s.award > 0
        AND EXISTS (SELECT 1 FROM ${users} u WHERE u.id = s.user_id AND u.role = 'student')`),
    handedInQuery(
      db,
      userId,
      requestId
        ? eq(submissions.requestId, requestId)
        : sql`${submissions.id} = (SELECT MAX(id) FROM ${submissions} WHERE user_id = ${userId} AND assignment_id = ${assignmentId})`,
    ),
  ] as const;
};

interface Review {
  language: Language;
  assignment: typeof assignments.$inferSelect;
  text: string;
  school: SchoolTask | null;
  recording: R2ObjectBody | null;
}
/** What the assistant says about the text and the recording. A part nobody could mark is left to the trainer. */
async function review(assistant: Assistant, { language, assignment, text: written, school, recording }: Review) {
  const { task, level, model } = assignment;
  const failed = (error: unknown) => console.warn("not marked", error instanceof Error ? error.message : error);
  const writing = async () =>
    written.length < SHORTEST
      ? undefined
      : markWriting(assistant, { language, task, level, text: written, school: school ?? { model } });
  const speaking = async () => {
    if (!recording) return undefined;
    const type = recording.httpMetadata?.contentType || "audio/webm";
    const said = await transcribe(assistant, { audio: await recording.blob(), type });
    return markSpeaking(assistant, { language, task, level, text: said, school });
  };
  const [ofText, ofVoice] = await Promise.all([writing().catch(failed), speaking().catch(failed)]);
  return { ...(ofText && { writing: ofText }), ...(ofVoice && { speaking: ofVoice }) };
}

const levelOf = (assignmentId: number) =>
  sql`(SELECT ${assignments.level} FROM ${assignments} WHERE ${assignments.id} = ${assignmentId})`;

/** Hands in a homework: a text, a recording or both. */
export async function handIn(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, handInSchema);
  const { db, session } = c.var;
  const { userId } = session;
  const { assignment_id: assignmentId, text: written, audio_key: audioKey } = body;
  const hasRequestId = usesReceipts(c) && body.request_id !== undefined && body.request_id !== null;
  const requestId = hasRequestId && body.request_id ? String(body.request_id) : null;
  const ofThisHomework = eq(submissions.assignmentId, assignmentId);
  // without a number, the same recording is the same hand-in
  const isSame = requestId
    ? eq(submissions.requestId, requestId)
    : and(ofThisHomework, eq(submissions.audioKey, audioKey), sql`${submissions.audioKey} <> ''`);
  const level = levelOf(assignmentId);
  const read = {
    own: [
      db.select().from(assignments).where(eq(assignments.id, assignmentId)),
      handedInQuery(db, userId, isSame ?? sql`0`),
      db
        .select({ id: submissions.id, text: submissions.text, status: submissions.status, ai: submissions.ai })
        .from(submissions)
        .where(
          and(
            eq(submissions.userId, userId),
            ofThisHomework,
            sql`${submissions.created} > ${restartedAt(userId, level)}`,
          ),
        )
        .orderBy(desc(submissions.id))
        .limit(1),
      firstTryQuery(db, userId, level),
    ],
    course: courseQueries(db, userId, level),
    evidence: evidenceQueries(db, userId),
  } as const;
  const queries = [...read.own, ...read.course, ...read.evidence] as const;
  const { rows, ...visit } = await studentVisit(c, { settings: AI_SETTINGS, queries });
  const [[assignment], [before], [last], [firstTry], progress, overrides, courseWork, ...evidence] = rows;
  const { student, access, setting } = visit;
  const subscription = subscriptionInUse(c, visit);
  const current = currentLevelOf(subscription);

  // the level the student is at, or another one of the plan
  if (!assignment?.active || !isLevel(assignment.level)) return json({ ok: false }, 400);
  if (assignment.level !== current && !access.levels.includes(assignment.level)) return json({ ok: false }, 400);
  const wanted = body.lang || student.lang;
  const language = isLanguage(String(wanted)) ? (wanted as Language) : "ar";
  if (written.length < SHORTEST && !audioKey)
    return failure(NOTHING_TO_SEND[languageOf(c, String(body.lang || ""))], 400);
  if (assignment.kind === "audio" && !audioKey && assignment.required !== 0) {
    return json({ ok: false, need: "audio", error: NEEDS_VOICE[language] }, 400);
  }
  if (hasRequestId && !isRequestId(body.request_id)) return failure("request_id", 422);

  const requestHash = requestId && (await sha256(JSON.stringify([assignmentId, written, audioKey || null])));
  const model = assignment.model || null;
  const shown = (ai: string | null) => shownReview(ai, { text: written, language, model });
  const answer = ({ id, award, ai }: HandedIn, more = {}) =>
    json({ ok: true, id, ...more, points: award, ai: shown(ai), model });
  if (before) {
    if (requestId && before.requestHash !== requestHash) return failure("request_conflict", 409);
    return answer(requestId ? before : { ...before, award: 0 });
  }

  const course = await courseOf(c, visit, assignment.level, { progress, overrides, handedIn: courseWork }, evidence);
  const place = course.gate ? homeworkPlaces(course).get(assignmentId) : undefined;
  if (place?.lock) {
    const { item, lock } = place;
    // the plan of the days may have opened a homework before its week
    const opened = item.lock ? null : await openedLessons(c, visit, assignment.level, evidence);
    if (!opened?.has(lessonKey(item.k, item.id))) return json({ ok: false, error: "locked", lock }, 403);
  }

  const school = await schoolTask(c.env.ASSETS, parseJson(assignment.ref));
  // stopped with a clear word instead of being marked down
  if (assignment.kind !== "audio" && hasOpenGap(written, school)) {
    return json({ ok: false, need: "gap", error: OPEN_GAP[language] }, 400);
  }
  const isRepeated =
    !audioKey &&
    last &&
    plainGerman(last.text) === plainGerman(written) &&
    (last.text ?? "").trim().length === written.length;
  if (isRepeated && last.status === "redo") {
    return json({ ok: false, need: "change", error: SAME_TEXT[language] }, 400);
  }
  if (isRepeated && last.ai) return answer({ ...last, award: 0, requestHash: null }, { same: true });

  const assistant = assistantOf(c, setting);
  const canMark = isAvailable(assistant);
  const today = countUse(db, `sub:${userId}`, DAY_SECONDS);
  const [[own], [everybody]] = canMark ? await db.batch([today, countAiUse(db)]) : [await today, []];
  if ((own?.uses ?? 0) > PER_DAY) return failure(TOO_MANY[languageOf(c)], 429);
  const recording = audioKey ? await c.env.UPLOADS.get(audioKey) : null;
  if (audioKey && !isRecordingOf(recording, userId)) return failure("audio", 403);

  const isAllowed = canMark && (everybody?.uses ?? 0) <= dailyUses(assistant);
  const ai = isAllowed ? await review(assistant, { language, assignment, text: written, school, recording }) : null;
  const due = levelStart(subscription, assignment.level, firstTry?.first) + (assignment.dueDays ?? 0) * DAY_MS;
  const [, , [stored]] = await db.batch(
    storeQueries(db, {
      ...{
        userId,
        assignmentId,
        text: written,
        audioKey: audioKey || null,
        requestId,
        requestHash: requestHash || null,
      },
      ai: ai && JSON.stringify(ai),
      isLate: assignment.level === current && Date.now() > due,
      status: assignment.required === 0 ? "done" : "submitted",
    }),
  );
  if (!stored) return failure("receipt", 503);
  // the same number, sent at the same moment with another text
  if (stored.requestHash !== (requestHash || null)) return failure("request_conflict", 409);
  return answer(stored);
}
