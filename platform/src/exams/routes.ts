import { and, desc, eq, gt, isNull, notExists, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { studentVisit, subscriptionInUse } from "../access/visit";
import { type Assistant, assistantOf, isAvailable } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import { transcribe } from "../ai/speech";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { assignmentsOf } from "../course/assignments";
import type { Database } from "../db/client";
import { certificates, enrollments, examAttempts, exams, points, users } from "../db/schema";
import { isRecordingOf, recordingKey } from "../homework/recordings";
import { markSpeaking, markWriting } from "../marking/mark";
import { anything, text } from "../shared/fields";
import { failure, isLanguage, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { isLevel, type Level } from "../shared/levels";
import { secretLetters } from "../shared/random";
import { currentLevelOf, currentLevelQuery } from "../shared/subscription";
import type { Texts } from "../shared/texts";
import { parseJson, timestamp, toInteger } from "../shared/values";
import { isForChildren } from "../shop/packages";
import { choiceMarks, type ExamForm, examForm, FORMS, hasExam, shownExam } from "./questions";
import { examQueries, examStanding, FAILED, PASSED, PENDING, RULES_SETTING, weakParts } from "./standing";

const MINUTE_MS = 60_000;
const EXAM_MS = 60 * MINUTE_MS;
/** So long after the deadline a hand-in still counts: slow uploads. */
const GRACE_MS = 10 * MINUTE_MS;
/** So long an exam may be on its way through the marking before a new one can begin. */
const MARKING_MS = 3 * MINUTE_MS;
const POINTS = 50;
const MAX_BODY = 40_000;
const SHORTEST = 10;
const PASS_ON_AVERAGE = 60;
const PASS_IN_EACH_PART = 40;

const BEING_MARKED: Texts = {
  ar: "امتحانك وصلنا ويجري تصحيحه الآن. انتظر دقيقة ثم حدّث الصفحة.",
  en: "Your exam has arrived and is being marked. Wait a minute, then reload the page.",
  de: "Deine Prüfung ist angekommen und wird gerade korrigiert. Warte eine Minute und lade die Seite neu.",
};

/** The running exam of a student, and which of the three forms it is: the number of exams before it. */
const attemptQuery = (db: Database, userId: number, level: Level | ReturnType<typeof currentLevelQuery>) =>
  db
    .select({
      id: examAttempts.id,
      started: examAttempts.started,
      deadline: examAttempts.deadline,
      before: sql<number>`MAX(
        (SELECT COUNT(*) FROM exam_attempts earlier WHERE earlier.user_id = exam_attempts.user_id
          AND earlier.level = exam_attempts.level AND earlier.id < exam_attempts.id
          AND earlier.submitted IS NOT NULL AND COALESCE(earlier.exam_id, -1) <> 0),
        (SELECT COUNT(*) FROM exams e WHERE e.user_id = exam_attempts.user_id AND e.level = exam_attempts.level))`.as(
        "before",
      ),
    })
    .from(examAttempts)
    .where(and(eq(examAttempts.userId, userId), eq(examAttempts.level, level), isNull(examAttempts.submitted)))
    .orderBy(desc(examAttempts.id))
    .limit(1);
type Attempt = Awaited<ReturnType<typeof attemptQuery>>[number];

const isOver = ({ deadline }: Attempt) => Date.now() > Date.parse(deadline) + GRACE_MS;
const formOf = (attempt: Attempt) => attempt.before % FORMS;
const shownAttempt = ({ id, started, deadline }: Attempt) => ({
  id,
  started: Date.parse(started),
  deadline: Date.parse(deadline),
  now: Date.now(),
  grace_ms: GRACE_MS,
});

/** The account, whether it may take the exam of its level, and the exam that is running. */
async function examVisit(c: Context<StudentApi>, settings: readonly string[] = []) {
  const { db, session } = c.var;
  const { userId } = session;
  const { rows, ...visit } = await studentVisit(c, {
    settings: [RULES_SETTING, ...settings],
    queries: [...examQueries(db, userId), attemptQuery(db, userId, currentLevelQuery(userId))],
  });
  const [handedIn, lastExam, [attempt]] = rows;
  const { student, setting } = visit;
  const isPreview = student.role === "preview";
  // an exam that is running when the subscription ends may still be handed in
  const isRunning = c.req.method === "POST" && attempt && !isOver(attempt);
  const subscription = subscriptionInUse(c, visit, { evenEnded: Boolean(isRunning) });
  // a children's plan has a learning record of its own: no exam for adults, whatever level the account carries
  if (!isPreview && isForChildren(subscription.package)) return { refusal: failure("kids", 403) };
  const level = currentLevelOf(subscription);
  if (!hasExam(level)) return { refusal: failure("level", 400) };
  const rules = {
    homework: await assignmentsOf(db, c.env.ASSETS, level),
    rulesSetting: setting(RULES_SETTING),
    needsTrainer: c.env.COURSE_FINAL_GRADES === "1",
    isPreview,
  };
  const status = examStanding(rules, [handedIn, lastExam]);
  return { student, setting, subscription, level, status, attempt: isPreview ? undefined : attempt, isPreview };
}

/** The form the team looks at. */
const wantedForm = (c: Context) => Math.abs(toInteger(c.req.query("form"))) % FORMS;

/** Whether the exam is open. The questions are only handed out while an exam is running: the clock starts here. */
export async function exam(c: Context<StudentApi>) {
  const visit = await examVisit(c);
  if (visit.refusal) return visit.refusal;
  const { level, status, attempt, isPreview } = visit;
  if (isPreview) return json({ ok: true, status, exam: shownExam(level, wantedForm(c)), attempt: null });
  return json({
    ok: true,
    status,
    exam: status.eligible && attempt ? shownExam(level, formOf(attempt), attempt.id) : null,
    attempt: attempt ? shownAttempt(attempt) : null,
    startable: status.eligible && !attempt,
  });
}

/** Several clicks at once: the database lets one exam begin, and everybody reads that one afterwards. */
async function begin(db: Database, userId: number, level: Level): Promise<Attempt | undefined> {
  const now = Date.now();
  const iso = (time: number) => new Date(time).toISOString();
  const isMarked = and(isNull(examAttempts.examId), gt(examAttempts.submitted, iso(now - MARKING_MS)));
  const running = db
    .select({ one: sql`1` })
    .from(examAttempts)
    .where(
      and(eq(examAttempts.userId, userId), eq(examAttempts.level, level), or(isNull(examAttempts.submitted), isMarked)),
    );
  // the result may have come since the click was allowed: it would open a second exam
  const marked = db
    .select({ one: sql`1` })
    .from(exams)
    .where(and(eq(exams.userId, userId), eq(exams.level, level), gt(exams.created, iso(now - MARKING_MS))));
  const [, [attempt]] = await db.batch([
    db
      .insert(examAttempts)
      .select(
        sql`SELECT NULL, ${userId}, ${level}, ${iso(now)}, ${iso(now + EXAM_MS)}, NULL, NULL WHERE ${notExists(running)} AND ${notExists(marked)}`,
      )
      .onConflictDoNothing(),
    attemptQuery(db, userId, level),
  ]);
  return attempt;
}

const handInSchema = z.object({
  action: anything,
  answers: z.record(z.string(), z.unknown()).nullish(),
  writing: text(6000),
  audio_key: recordingKey,
  lang: anything,
});
type HandIn = z.output<typeof handInSchema>;

/** Starts the exam, or hands it in. */
export async function sendExam(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, handInSchema);
  const visit = await examVisit(c, AI_SETTINGS);
  if (visit.refusal) return visit.refusal;
  const { student, setting, subscription, level, status, attempt, isPreview } = visit;
  const { db } = c.var;
  const refused = { ok: false, error: "not eligible", status };
  if (body.action === "start" && !isPreview) {
    if (!status.eligible) return json(refused, 403);
    const running = attempt ?? (await begin(db, student.id, level));
    if (!running) return failure(BEING_MARKED[languageOf(c, student.lang)], 409);
    return json({ ok: true, exam: shownExam(level, formOf(running), running.id), attempt: shownAttempt(running) });
  }
  if (!status.eligible) return json(refused, 403);
  if (!isPreview && !attempt) return json({ ok: false, error: "no_attempt", status }, 409);

  const recording = body.audio_key ? await c.env.UPLOADS.get(body.audio_key) : null;
  if (recording && !isRecordingOf(recording, student.id)) return failure("audio", 403);
  const form = attempt ? formOf(attempt) : wantedForm(c);
  const work = { body, recording, form: examForm(level, form), level, isLate: Boolean(attempt && isOver(attempt)) };
  const assistant = assistantOf(c, setting);
  if (!attempt) {
    const { detail, ai, score, passed, isPending } = await grade(assistant, work);
    const shown = { score: isPending ? null : score, detail, passed: passed === PASSED, ai, cert: null };
    return json({ ok: true, preview: true, pending: isPending, ...shown });
  }

  // one hand-in for each exam: a double tap or a second tab comes too late
  const thisAttempt = and(eq(examAttempts.id, attempt.id), isNull(examAttempts.submitted));
  const claimed = await db
    .update(examAttempts)
    .set({ submitted: timestamp() })
    .where(thisAttempt)
    .returning({ id: examAttempts.id });
  if (!claimed.length) return failure("duplicate", 409);
  try {
    const result = await grade(assistant, work);
    const { detail, ai, score, passed, isPending } = result;
    const cert = passed === PASSED ? `DD-${level}-${secretLetters(5)}-${secretLetters(5)}` : null;
    const store = [
      db
        .insert(exams)
        .values({
          ...{ userId: student.id, level, created: timestamp(), score, passed },
          detail: JSON.stringify({
            ...{ detail, ai, writing: body.writing, audio_key: body.audio_key || null, form: form + 1 },
            ...{ attempt: attempt.id, started: attempt.started, deadline: attempt.deadline },
            ...(work.isLate && { late: true }),
          }),
        })
        .returning({ id: exams.id }),
      db.update(examAttempts).set({ examId: sql`last_insert_rowid()` }).where(eq(examAttempts.id, attempt.id)),
    ] as const;
    const rewards = cert ? passQueries(db, { cert, student, subscription, level, score, detail }) : [];
    const [[stored]] = await db.batch([...store, ...rewards]);
    if (isPending)
      return json({ ok: true, pending: true, score: null, detail, passed: false, ai, cert, id: stored?.id });
    const shown = { score, detail, weak: weakParts(detail), passed: passed === PASSED, ai, cert };
    return json({ ok: true, ...shown, ...(work.isLate && { late: true }) });
  } catch (error) {
    // nothing was stored: the exam stays open
    await db.update(examAttempts).set({ submitted: null }).where(eq(examAttempts.id, attempt.id));
    throw error;
  }
}

interface ExamWork {
  body: HandIn;
  recording: R2ObjectBody | null;
  form: ExamForm;
  level: Level;
  isLate: boolean;
}
type Detail = Record<string, number>;

/** What the assistant says about the text and the recording; a part it could not mark is left to the trainer. */
async function openParts(assistant: Assistant, { body, recording, form, level }: ExamWork) {
  if (!isAvailable(assistant)) return {};
  const language: Language = isLanguage(String(body.lang)) ? (body.lang as Language) : "ar";
  const { task, points: asked } = form.writing;
  const wanted = Number(/ca\. (\d+) Wörter/.exec(task)?.[1] ?? 0);
  const words = wanted ? { words: [Math.round(wanted * 0.8), Math.round(wanted * 1.5)] } : {};
  const failed = (error: unknown) => console.warn("exam not marked", error instanceof Error ? error.message : error);
  const writing = async () => {
    if (body.writing.length <= SHORTEST) return undefined;
    const school = { points: asked, ...words };
    return markWriting(assistant, { language, task, level, text: body.writing, school });
  };
  const speaking = async () => {
    if (!recording) return undefined;
    const type = recording.httpMetadata?.contentType || "audio/webm";
    const said = await transcribe(assistant, { audio: await recording.blob(), type });
    const { task: topic, points: parts } = form.speaking;
    return markSpeaking(assistant, { language, task: topic, level, text: said, school: { points: parts } });
  };
  const [ofText, ofVoice] = await Promise.all([writing().catch(failed), speaking().catch(failed)]);
  return { ...(ofText && { writing: ofText }), ...(ofVoice && { speaking: ofVoice }) };
}

type Review = Readonly<Record<string, unknown>>;
const average = (marks: number[]) => Math.round(marks.reduce((sum, mark) => sum + mark, 0) / marks.length);
/** The average of the marks for these parts; null when one is missing, because half a mark is none. */
function markOf(review: Review | undefined, parts: readonly string[]): number | null {
  const marks = parts.map((part) => ((review?.[part] ?? "") === "" ? Number.NaN : Number(review?.[part])));
  return marks.every(Number.isFinite) ? average(marks) : null;
}

async function grade(assistant: Assistant, work: ExamWork) {
  const { body, form, isLate } = work;
  const detail: Detail = choiceMarks(form, body.answers ?? {});
  // too late is a failed exam: nobody marks the open parts
  const ai: { writing?: Review; speaking?: Review } = isLate ? {} : await openParts(assistant, work);
  const { writing, speaking } = ai;
  const open = [
    ["Schreiben", markOf(writing, ["score"]), body.writing.length > SHORTEST],
    ["Sprechen", markOf(speaking, ["fluency", "grammar", "vocabulary", "task"]), body.audio_key !== ""],
  ] as const;
  let isPending = false;
  for (const [part, mark, isHandedIn] of open) {
    if (isLate || (mark === null && !isHandedIn)) detail[part] = 0;
    else if (mark === null) isPending = true;
    else detail[part] = mark;
  }
  const marks = Object.values(detail);
  const score = average(marks);
  const isPassed = score >= PASS_ON_AVERAGE && marks.every((mark) => mark >= PASS_IN_EACH_PART);
  const passed = isPending ? PENDING : isPassed && !isLate ? PASSED : FAILED;
  return { detail, ai, score, passed, isPending };
}

interface Pass {
  cert: string;
  student: typeof users.$inferSelect;
  subscription: typeof enrollments.$inferSelect;
  level: Level;
  score: number;
  detail: Detail;
}
/** The certificate, the points and the next level of the plan: all or nothing, together with the result. */
function passQueries(db: Database, { cert, student, subscription, level, score, detail }: Pass) {
  const at = timestamp();
  const [firstName = "", ...others] = student.name.split(" ");
  const ofTwentyFive = Object.fromEntries(
    Object.entries(detail).map(([part, mark]) => [part, Math.round(mark * 25) / 100]),
  );
  const levels = parseJson<unknown[]>(subscription.levels) ?? [];
  const next = levels[levels.indexOf(level) + 1];
  return [
    db.insert(certificates).values({
      ...{ id: cert, userId: student.id, level, name: student.name, score, issued: at, type: "exam" },
      detail: JSON.stringify({ points: ofTwentyFive, exam_date: at, place: "Online" }),
      firstName: student.firstName || firstName,
      lastName: student.lastName || others.join(" "),
      birthDate: student.birthDate || null,
      birthPlace: student.birthPlace || null,
    }),
    db.insert(points).select(sql`
      SELECT NULL, id, ${at}, ${POINTS}, ${`exam ${level}`} FROM ${users} WHERE id = ${student.id} AND role = 'student'`),
    ...(isLevel(next) && subscription.currentLevel === level
      ? [db.update(enrollments).set({ currentLevel: next }).where(eq(enrollments.id, subscription.id))]
      : []),
  ] as const;
}
