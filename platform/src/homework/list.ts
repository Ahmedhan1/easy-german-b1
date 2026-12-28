import { and, asc, count, desc, eq, min, type SQL, sql } from "drizzle-orm";
import type { Context } from "hono";
import { requireSubscription, studentVisit } from "../access/visit";
import type { StudentApi } from "../api/context";
import { type Assignment, assignmentsOf } from "../course/assignments";
import { PASS_MARK } from "../course/homework";
import { courseOf, type Learner } from "../course/routes";
import {
  type CourseItem,
  type CourseState,
  courseQueries,
  findLesson,
  isHomeworkKind,
  restartedAt,
} from "../course/state";
import type { Database, RowsOf } from "../db/client";
import { assignments, courseCycles, courseTries, type enrollments, submissions, workNotes } from "../db/schema";
import { shownReview } from "../marking/review";
import { bookPageOf, homeworkText } from "../notes/work";
import { isLanguage, json } from "../shared/http";
import { isLevel, type Level } from "../shared/levels";
import { storedRow } from "../shared/stored-row";
import { currentLevelOf, currentLevelQuery } from "../shared/subscription";
import { parseJson } from "../shared/values";

const DAY_MS = 86_400_000;
const WEEK_MS = 7 * DAY_MS;
const BOOK_WORK_SHOWN = 60;
const HISTORY_TEXT = 600;

/** The first exercise of a level since it was started, or started again. */
export const firstTryQuery = (db: Database, userId: number, level: SQL) =>
  db
    .select({ first: min(courseTries.created).as("first") })
    .from(courseTries)
    .where(
      and(
        eq(courseTries.userId, userId),
        eq(courseTries.level, level),
        sql`${courseTries.created} > ${restartedAt(userId, level)}`,
      ),
    );

/** The homework of the level a student is at: what is handed in, corrected and noted. */
export const homeworkQueries = (db: Database, userId: number) => {
  const level = currentLevelQuery(userId);
  return [
    db
      .select({ row: submissions })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(and(eq(submissions.userId, userId), eq(assignments.level, level)))
      .orderBy(asc(submissions.id)),
    db
      .select({
        since: courseCycles.since,
        homework: sql<number | null>`json_extract(${courseCycles.data}, '$.hw')`.as("homework"),
        lessons: sql<number | null>`json_array_length(${courseCycles.data}, '$.cp')`.as("lessons"),
      })
      .from(courseCycles)
      .where(and(eq(courseCycles.userId, userId), eq(courseCycles.level, level)))
      .orderBy(desc(courseCycles.since))
      .limit(1),
    db
      .select({ srcId: workNotes.srcId, n: count().as("n") })
      .from(workNotes)
      .where(and(eq(workNotes.userId, userId), eq(workNotes.src, "sub")))
      .groupBy(workNotes.srcId),
    db
      .select({
        id: submissions.id,
        created: submissions.created,
        text: submissions.text,
        status: submissions.status,
        grade: submissions.grade,
        feedback: submissions.feedback,
        title: assignments.title,
        ref: assignments.ref,
      })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(
        and(
          eq(assignments.src, "book"),
          sql`${submissions.id} IN (SELECT MAX(id) FROM submissions WHERE user_id = ${userId} GROUP BY assignment_id)`,
        ),
      )
      .orderBy(desc(submissions.id))
      .limit(BOOK_WORK_SHOWN),
    firstTryQuery(db, userId, level),
  ] as const;
};
type Rows = RowsOf<ReturnType<typeof homeworkQueries>>;

/** From when the weeks of a level count: the first level from the start of the plan, a later one from its first exercise. */
export function levelStart(
  { start, levels }: Pick<typeof enrollments.$inferSelect, "start" | "levels">,
  level: Level,
  first: string | null | undefined,
) {
  const isLater = (parseJson<string[]>(levels) ?? []).indexOf(level) > 0;
  if (!isLater) return Date.parse(start);
  return first ? Math.max(Date.parse(start), Date.parse(first)) : Date.now();
}

/** Reading and listening homework is the exercise of its lesson: passed there means done here. */
function isSolvedInLesson(course: CourseState, level: Level, ref: unknown[] | null): boolean {
  const [kind, ofLevel, id] = ref ?? [];
  if (!ref || isHomeworkKind(String(kind)) || ofLevel !== level) return false;
  return findLesson(course, String(kind), String(id))?.st === "pass";
}

interface Place {
  item: CourseItem;
  /** Why it is closed: the lesson before it is not done, or its week is not open yet. */
  lock: CourseItem["lock"] | { r: "week"; w: number } | null;
}
/** Where each homework stands in the course. */
export function homeworkPlaces({ weeks }: CourseState): Map<number, Place> {
  const places = new Map<number, Place>();
  for (const { w, open, items, extra } of weeks) {
    for (const item of [...items, ...extra]) {
      if (!item.asg || places.has(item.asg)) continue;
      places.set(item.asg, { item, lock: open ? (item.lock ?? null) : { r: "week", w: w - 1 } });
    }
  }
  return places;
}

export function homeworkList(
  { student, subscription }: Learner & { subscription: typeof enrollments.$inferSelect },
  {
    level,
    tasks,
    course,
    withReceipts,
  }: { level: Level; tasks: readonly Assignment[]; course: CourseState; withReceipts: boolean },
  [handedIn, [cycle], noteCounts, bookWork, [firstTry]]: Rows,
) {
  const start = levelStart(subscription, level, firstTry?.first);
  const notes = new Map(noteCounts.map(({ srcId, n }) => [srcId, n]));
  const notesOn = (id: number) => notes.get(String(id)) ?? 0;
  const language = isLanguage(student.lang) ? student.lang : "ar";
  const refOf = (text: string | null) => {
    const ref = parseJson<unknown>(text);
    return Array.isArray(ref) ? (ref as unknown[]) : null;
  };
  const places = homeworkPlaces(course);
  const markOf = (id: number) => {
    const item = places.get(id)?.item;
    return item ? { st: item.st, g: item.g ?? null, by: item.by || null } : null;
  };

  const items = tasks.map((task) => {
    const { id, title, kind, week, required, model } = task;
    const every = handedIn.map(({ row }) => row).filter((row) => row.assignmentId === id);
    // when the level was started again, the hand-ins from before are history
    const last = every.filter((row) => row.created > (cycle?.since ?? "")).at(-1);
    const due = start + (task.dueDays ?? 0) * DAY_MS;
    const ref = refOf(task.ref);
    const isSolved = isSolvedInLesson(course, level, ref);
    const openStatus = due < Date.now() ? "late" : "open";
    const review = last && shownReview(last.ai, { text: last.text ?? "", language, model });
    const { request_id, request_hash, award, ...own } = last ? storedRow(submissions, last) : {};
    return {
      id,
      title,
      task: task.task,
      kind,
      week,
      skill: task.skill || (kind === "audio" ? "sprechen" : "schreiben"),
      required,
      ref,
      due: new Date(due).toISOString(),
      status: last ? last.status : isSolved ? "done" : openStatus,
      lock: course.gate ? (places.get(id)?.lock ?? null) : null,
      mark: markOf(id),
      model: last && last.status !== "redo" ? model || null : null,
      has_model: Boolean(model),
      submission: last ? { ...own, ai: review, notes: notesOn(last.id) } : null,
      history: every
        .filter((row) => row !== last)
        .reverse()
        .map((row) => ({
          id: row.id,
          created: row.created,
          status: row.status,
          grade: row.grade,
          feedback: row.feedback,
          late: row.late,
          text: (row.text ?? "").slice(0, HISTORY_TEXT),
          audio: Boolean(row.audioKey),
          notes: notesOn(row.id),
        })),
    };
  });

  const books = bookWork.map(({ ref, text, ...row }) => {
    const place = parseJson<unknown>(ref);
    return { ...row, text: homeworkText(text, place), notes: notesOn(row.id), to: bookPageOf(place) };
  });
  return {
    ok: true,
    books,
    receipts: withReceipts,
    level,
    week: Math.max(1, Math.floor((Date.now() - start) / WEEK_MS) + 1),
    start: subscription.start,
    pass: PASS_MARK,
    course: { cur: course.cur, gate: course.gate },
    before: cycle ? { since: cycle.since, hw: cycle.homework || 0, les: cycle.lessons || 0 } : null,
    items,
  };
}

/** Whether the browser numbers its hand-ins, so that one that is sent twice is stored once. */
export const usesReceipts = (c: Context<StudentApi>) => c.env.HOMEWORK_RECEIPTS !== "0";

export async function homework(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const level = currentLevelQuery(session.userId);
  const queries = [...courseQueries(db, session.userId, level), ...homeworkQueries(db, session.userId)] as const;
  const { rows, ...visit } = await studentVisit(c, { queries });
  const subscription = requireSubscription(visit);
  const [progress, overrides, handedIn, ...own] = rows;
  const wanted = currentLevelOf(subscription);
  if (!isLevel(wanted)) return json({ ok: false, error: "level" }, 403);
  const [course, tasks] = await Promise.all([
    courseOf(c, visit, wanted, { progress, overrides, handedIn }),
    assignmentsOf(db, c.env.ASSETS, wanted),
  ]);
  const rules = { level: wanted, tasks, course, withReceipts: usesReceipts(c) };
  return json(homeworkList({ ...visit, subscription }, rules, own));
}
