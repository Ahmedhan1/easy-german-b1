import { and, count, eq, gt, min, sql } from "drizzle-orm";
import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import * as z from "zod";
import { PLAN_SETTING } from "../access/sections";
import type { StudentAccess } from "../access/student-access";
import { studentVisit } from "../access/visit";
import { bodyOf, type StudentApi } from "../api/context";
import { refuse } from "../api/refuse";
import type { Student } from "../auth/student";
import type { Database } from "../db/client";
import { type courseOverride, courseProgress, courseTries, type enrollments } from "../db/schema";
import { type EvidenceRows, evidenceOf, evidenceQueries } from "../plan/evidence";
import { openedByPlan } from "../plan/position";
import { anything, text } from "../shared/fields";
import { cleanText, failure, isLanguage, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { isLevel, LEVELS, type Level } from "../shared/levels";
import { timestamp } from "../shared/values";
import { isForChildren } from "../shop/packages";
import { assignmentsOf } from "./assignments";
import { PASS_MARK } from "./homework";
import { courseIndex } from "./lessons";
import {
  answerForTrainer,
  answerKey,
  isQuizKind,
  isRight,
  lessonQuestions,
  quizVersion,
  withoutAnswer,
} from "./questions";
import { type CourseState, courseQueries, courseState, findLesson } from "./state";
import { answerRows, saveWork } from "./work";

type Subscription = typeof enrollments.$inferSelect;
export interface Learner {
  student: Student;
  access: StudentAccess;
  subscription: Subscription | undefined;
  setting: (key: string) => string | undefined;
}
export type CourseRows = Pick<Parameters<typeof courseState>[1], "progress" | "handedIn"> & {
  overrides: (typeof courseOverride.$inferSelect)[];
};

/** What the course needs of a request, whoever sent it: the student or somebody of the team. */
interface CourseContext {
  var: { db: Database };
  env: { ASSETS: Fetcher; COURSE_FINAL_GRADES?: string };
}

/** The course of a student from the rows of courseQueries(). */
export async function courseOf(
  c: CourseContext,
  { student, access, subscription, setting }: Learner,
  level: Level,
  { progress, overrides, handedIn }: CourseRows,
  /** What the plan of the days is worked out from, when it was read anyway. */
  evidence?: EvidenceRows,
): Promise<CourseState> {
  const { db } = c.var;
  const assets = c.env.ASSETS;
  const [index, homework] = await Promise.all([courseIndex(assets), assignmentsOf(db, assets, level)]);
  const packageName = access.all ? null : (subscription?.package ?? null);
  const rules = {
    index,
    level,
    homework,
    packageName,
    all: access.all,
    sections: access.sections,
    needsTrainer: c.env.COURSE_FINAL_GRADES === "1",
  };
  const learner = { student, access, subscription, setting };
  return courseState(rules, { progress, override: overrides[0], handedIn }, () =>
    openedLessons(c, learner, level, evidence),
  );
}

/** The lessons of a level that the plan of the days has opened, whatever the course says. */
export async function openedLessons(
  c: CourseContext,
  { student, access, subscription, setting }: Learner,
  level: Level,
  evidence?: EvidenceRows,
): Promise<ReadonlySet<string>> {
  if (!subscription) return new Set();
  const { db } = c.var;
  const rows = evidence ?? (await db.batch(evidenceQueries(db, student.id)));
  const packageName = access.all ? null : subscription.package;
  const placement = { packageName, planSetting: setting(PLAN_SETTING), isPreview: false };
  return openedByPlan(c.env.ASSETS, subscription, await evidenceOf(c.env.ASSETS, rows, placement), level);
}

/** The course of a student for another part of the API. */
export async function courseFor(c: Context<StudentApi>, learner: Learner, level: Level): Promise<CourseState> {
  const [progress, overrides, handedIn] = await c.var.db.batch(courseQueries(c.var.db, learner.student.id, level));
  return courseOf(c, learner, level, { progress, overrides, handedIn });
}

/** Why this course is closed for an account; empty when it is open. */
export function courseRefusal({ access, subscription }: Pick<Learner, "access" | "subscription">, level: Level) {
  if (access.all) return "";
  if (!access.levels.includes(level)) return "level";
  return isForChildren(subscription?.package ?? null) ? "kids" : "";
}

const TRIES = 10;
const TRIES_WINDOW_MS = 3_600_000;

interface Lesson {
  kind: string;
  id: string;
}
const NO_LESSON: Lesson = { kind: "", id: "" };

/** The student and their course of a level; refuses levels outside the package. With a lesson, also the tries at it. */
async function courseVisit(c: Context<StudentApi>, wanted: string, { kind, id }: Lesson = NO_LESSON) {
  const { db, session } = c.var;
  const { userId } = session;
  const queriesFor = (level: Level) => {
    const ofLesson = and(eq(courseTries.k, kind), eq(courseTries.item, id));
    const lately = gt(courseTries.created, new Date(Date.now() - TRIES_WINDOW_MS).toISOString());
    const tries = db
      .select({ n: count(), first: min(courseTries.created) })
      .from(courseTries)
      .where(and(eq(courseTries.userId, userId), eq(courseTries.level, level), ofLesson, lately));
    return [...courseQueries(db, userId, level), tries] as const;
  };
  const asked = isLevel(wanted) ? wanted : LEVELS[0];
  const { rows, ...learner } = await studentVisit(c, { queries: queriesFor(asked) });
  const { subscription } = learner;
  // without a level the current one is meant
  const level = wanted || subscription?.currentLevel || "";
  if (!isLevel(level)) return refuse("level", 403);
  const refusal = courseRefusal(learner, level);
  if (refusal) return refuse(refusal, 403);
  const [progress, overrides, handedIn, [tries]] = level === asked ? rows : await db.batch(queriesFor(level));
  const courseRows = { progress, overrides, handedIn };
  return { learner, level, tries, courseRows, state: await courseOf(c, learner, level, courseRows) };
}

export async function course(c: Context<StudentApi>) {
  const { state } = await courseVisit(c, cleanText(c.req.query("lv"), 4));
  return json(state);
}

/** A lesson of the course that is open, with its questions. */
async function openQuiz(c: Context<StudentApi>, wanted: string, { kind, id }: Lesson, language: Language) {
  const visit = await courseVisit(c, wanted, { kind, id });
  if (!isQuizKind(kind)) return refuse("kind", 400);
  const lesson = findLesson(visit.state, kind, id);
  if (!lesson) return refuse("not found", 404);
  if (lesson.lock) throw new HTTPException(403, { res: json({ ok: false, error: "locked", lock: lesson.lock }, 403) });
  const questions = await lessonQuestions(c.env.ASSETS, { level: visit.level, kind, id }, language);
  if (!questions.length) return refuse("not found", 404);
  // with the secret and the account in it, nobody can work out the order of the options
  const seed = [c.env.SECRET, visit.learner.student.id, kind, id].join("|");
  return { ...visit, lesson, kind, questions, seed };
}

const quizLanguage = (value: unknown): Language => (isLanguage(String(value)) ? (value as Language) : "ar");

/** The questions about the key words of a text. */
export async function wordQuiz(c: Context<StudentApi>) {
  const { lv, id, lang } = c.req.query();
  const lesson = { kind: "voc", id: cleanText(id, 80) };
  const { questions, seed } = await openQuiz(c, cleanText(lv, 4), lesson, quizLanguage(lang));
  const items = questions.map((question, index) => withoutAnswer(question, `${seed}|${index}`));
  return json({ ok: true, quiz_version: await quizVersion(seed, questions), items });
}

const MAX_BODY = 20_000;
const answersSchema = z.object({
  lv: text(4),
  k: text(8),
  id: text(80),
  lang: anything,
  /** The version of the questions the page shows. */
  version: anything,
  /** A single question that a video stops at. */
  one: anything,
  a: anything,
  ans: anything,
});

/** Marks the answers of a lesson. The right answers and the explanations come only with a pass. */
export async function checkAnswers(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, answersSchema);
  const language = quizLanguage(body.lang);
  const quiz = await openQuiz(c, body.lv, { kind: body.k, id: body.id }, language);
  const { learner, level, state, lesson, kind, questions, seed, tries, courseRows } = quiz;
  const { id } = body;
  if (isGiven(body.version) && body.version !== (await quizVersion(seed, questions)))
    return failure("quiz_version", 409);
  if (isGiven(body.one)) {
    // nothing is saved: the questions under the video are what counts
    const question = kind === "fun" ? questions[Number(body.one)] : undefined;
    if (!question) return failure("not found", 404);
    const right = isRight(question, body.a);
    return json({ ok: true, right, x: right ? (question.x ?? null) : null });
  }

  const wasPassed = lesson.st === "pass";
  if (state.gate && !wasPassed && tries && tries.n >= TRIES) {
    const wait = Math.max(0, Date.parse(tries.first ?? "") + TRIES_WINDOW_MS - Date.now());
    return json({ ok: false, error: "tries", wait_ms: wait }, 429);
  }
  const answers: unknown[] = Array.isArray(body.ans) ? body.ans : [];
  const results = questions.map((question, index) => isRight(question, answers[index]));
  const right = results.filter(Boolean).length;
  // a pass is exact, and the score is rounded down: it never says 80 for less
  const isPass = right * 100 >= PASS_MARK * questions.length;
  const score = Math.floor((right * 100) / questions.length);

  const { student, access } = learner;
  const isCounted = state.gate || student.role === "preview";
  const newRows = isCounted ? await saveTry(c, { userId: student.id, level, kind, id }, score, isPass) : courseRows;
  if (student.role === "student") {
    const q = answerRows(questions.map((question, index) => answerForTrainer(question, answers[index], language)));
    const work = saveWork(c.var.db, { userId: student.id, kind, level, item: id, score, data: { q } });
    c.executionCtx.waitUntil(work.catch((error: unknown) => console.error("work not saved", error)));
  }
  const now = access.all ? state : await courseOf(c, learner, level, newRows);
  return json({
    ok: true,
    score,
    pass: isPass,
    need: PASS_MARK,
    n: questions.length,
    right,
    res: results,
    keys: isPass || wasPassed ? questions.map(answerKey) : null,
    next: now.next,
    pct: now.pct,
    waiting: now.waiting,
    ...(isPass && !wasPassed && { course: now }),
  });
}

const isGiven = (value: unknown) => value !== null && value !== undefined;

/** Writes the try and reads the course again, in one transaction. */
async function saveTry(
  c: Context<StudentApi>,
  { userId, level, kind, id }: { userId: number; level: Level; kind: string; id: string },
  score: number,
  isPass: boolean,
): Promise<CourseRows> {
  const { db } = c.var;
  const at = timestamp();
  const lesson = { userId, level, k: kind, item: id };
  const [, , progress, overrides, handedIn] = await db.batch([
    db.insert(courseTries).values({ ...lesson, created: at, score }),
    db
      .insert(courseProgress)
      .values({ ...lesson, best: score, tries: 1, passed: isPass ? at : null, last: at })
      .onConflictDoUpdate({
        target: [courseProgress.userId, courseProgress.level, courseProgress.k, courseProgress.item],
        set: {
          best: sql`MAX(${courseProgress.best}, excluded.best)`,
          tries: sql`${courseProgress.tries} + 1`,
          passed: sql`COALESCE(${courseProgress.passed}, excluded.passed)`,
          last: at,
        },
      }),
    ...courseQueries(db, userId, level),
  ]);
  return { progress, overrides, handedIn };
}
