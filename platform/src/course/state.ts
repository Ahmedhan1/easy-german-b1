import { and, asc, eq, type SQL, type SQLWrapper, sql } from "drizzle-orm";
import type { Section } from "../access/sections";
import type { Database } from "../db/client";
import { assignments, courseOverride, courseProgress, submissions } from "../db/schema";
import type { Level } from "../shared/levels";
import type { Assignment } from "./assignments";
import { type HandedIn, homeworkMark, type Mark, PASS_MARK } from "./homework";
import { type CourseIndex, courseWeeks, type LessonKind } from "./lessons";

/**
 * When the team lets a student start a level again, everything from before stays stored, but only what came after that
 * moment counts for the course. Empty: everything counts.
 */
export const restartedAt = (user: SQLWrapper | number, level: SQLWrapper | string) =>
  sql<string>`COALESCE((SELECT MAX(cc.since) FROM course_cycles cc WHERE cc.user_id = ${user} AND cc.level = ${level}), '')`;

/** What the state of a course is worked out from. */
export const courseQueries = (db: Database, userId: number, level: Level | SQL) =>
  [
    db
      .select({
        k: courseProgress.k,
        item: courseProgress.item,
        best: courseProgress.best,
        tries: courseProgress.tries,
        passed: courseProgress.passed,
      })
      .from(courseProgress)
      .where(and(eq(courseProgress.userId, userId), eq(courseProgress.level, level))),
    db
      .select()
      .from(courseOverride)
      .where(and(eq(courseOverride.userId, userId), eq(courseOverride.level, level))),
    db
      .select({
        id: submissions.id,
        assignmentId: submissions.assignmentId,
        status: submissions.status,
        grade: submissions.grade,
        ai: submissions.ai,
      })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(
        and(
          eq(submissions.userId, userId),
          eq(assignments.level, level),
          sql`${submissions.created} > ${restartedAt(userId, level)}`,
        ),
      )
      .orderBy(asc(submissions.id)),
  ] as const;

interface CourseRows {
  progress: Pick<typeof courseProgress.$inferSelect, "k" | "item" | "best" | "tries" | "passed">[];
  override: typeof courseOverride.$inferSelect | undefined;
  handedIn: (HandedIn & { assignmentId: number })[];
}

export interface CourseRules {
  index: CourseIndex;
  level: Level;
  homework: readonly Assignment[];
  /** The preview account of the team sees every section, and nothing is locked. */
  all: boolean;
  sections: readonly Section[];
  packageName: string | null;
  /** Only homework the trainer has graded well enough counts (COURSE_FINAL_GRADES). */
  needsTrainer: boolean;
}

/** Why a lesson is not open yet: the week before, or the lesson before it. */
type Lock = { r: "week"; w: number } | { r: "prev"; k: string; id: string; t: string };

export interface CourseItem extends Omit<Partial<Mark>, "st" | "by"> {
  k: LessonKind | "hw";
  id: string;
  t: string;
  st: Mark["st"] | "open" | "exam";
  go?: string[];
  opt?: boolean;
  hw?: boolean;
  best?: number | null;
  tries?: number;
  /** The homework that belongs to it. */
  asg?: number;
  req?: boolean;
  by?: "trainer" | "practice" | "ai" | "staff";
  lock?: Lock;
}
interface Missing {
  k: string;
  id: string;
  t: string;
  st: string;
  g: number | null;
}
export interface CourseWeek {
  w: number;
  open: boolean;
  done: boolean;
  /** Counted as complete by the team. */
  staff: boolean;
  items: CourseItem[];
  /** Homework of the team that belongs to no lesson. */
  extra: CourseItem[];
  miss: Missing[];
}

/** Lessons whose mark is that of a homework. */
export const isHomeworkKind = (kind: string) => kind === "speak" || kind === "write";
/** Exam training and the speaking club are practice: every lesson is open, marks still count. */
const isFreeChoice = (packageName: string | null) => /^(exam|club)\b/i.test(packageName ?? "");
export const lessonKey = (kind: string, id: string) => `${kind}|${id}`;

/** The state of a course: every lesson with its mark or why it is locked, every week, and the next step. */
export async function courseState(
  { index, level, homework, all, sections, packageName, needsTrainer }: CourseRules,
  { progress, override, handedIn }: CourseRows,
  /** The lessons the plan of the days has reached; only asked for when something is locked. */
  openedByPlan: () => Promise<ReadonlySet<string>>,
) {
  const gate = !all;
  const isFree = isFreeChoice(packageName);
  const results = new Map(progress.map((row) => [lessonKey(row.k, row.item), row]));
  const lastHandedIn = new Map(handedIn.map((row) => [row.assignmentId, row]));
  const homeworkByRef = new Map(homework.map((row) => [row.ref, row]));
  const countedUpTo = override?.upto ?? 0;
  // handed in is enough: a low or missing mark never makes a student send it again, only the trainer's "redo" does
  const counts = (item: CourseItem) =>
    item.st === "pass" || (!needsTrainer && Boolean(item.asg) && (item.st === "low" || item.st === "wait"));

  const weeks: CourseWeek[] = [];
  let isOpen = true;
  let total = 0;
  let passed = 0;
  courseWeeks(index, level, all ? null : sections).forEach((lessons, position) => {
    const w = position + 1;
    const staff = w <= countedUpTo;
    const linked = new Set<number>();
    const items = lessons.map(({ k, id, t, go, opt = false, hw = false }): CourseItem => {
      const item: CourseItem = { k, id, t, go, opt, hw, st: "open" };
      if (k === "exam") return { ...item, st: "exam" };
      if (isHomeworkKind(k) && hw) {
        const task = homeworkByRef.get(JSON.stringify([k, level, id]));
        if (!task) return { ...item, opt: true };
        linked.add(task.id);
        item.asg = task.id;
        item.req = task.required === 1;
        if (needsTrainer && !item.req) item.opt = true;
        Object.assign(item, homeworkMark(lastHandedIn.get(task.id), needsTrainer && item.req));
        if (!item.req && item.st !== "todo") item.st = "pass";
      } else {
        const result = results.get(lessonKey(k, id));
        item.best = result?.best ?? null;
        item.tries = result?.tries ?? 0;
        if (result?.passed) item.st = "pass";
      }
      return staff && !item.opt && item.st !== "pass" ? { ...item, st: "pass", by: "staff" } : item;
    });
    const extra = homework
      .filter((task) => task.required && task.week === w && !linked.has(task.id) && task.src !== "hire")
      .map(({ id, title }): CourseItem => {
        const mark = homeworkMark(lastHandedIn.get(id), needsTrainer);
        const item: CourseItem = { k: "hw", id: String(id), t: title, asg: id, req: true, ...mark };
        return staff && item.st !== "pass" ? { ...item, st: "pass", by: "staff" } : item;
      });

    if (gate && !isFree) lockItems(items, isOpen, w, needsTrainer);
    const core = items.filter((item) => !item.opt && item.k !== "exam");
    const required = [...core, ...extra];
    const missing = required.filter((item) => !counts(item));
    const done = missing.length === 0;
    total += core.length;
    passed += core.filter(counts).length;
    const miss = missing.map(({ k, id, t, st, g, best }) => ({ k, id, t, st, g: g ?? best ?? null }));
    weeks.push({ w, open: !gate || isOpen, done, staff, items, extra, miss });
    if (gate && !isFree && !done) isOpen = false;
  });

  if (weeks.some(({ items }) => items.some((item) => item.lock))) {
    const opened = await openedByPlan();
    for (const item of weeks.flatMap((week) => week.items)) {
      if (opened.has(lessonKey(item.k, item.id))) delete item.lock;
    }
  }
  const { next, waiting } = nextStep(weeks, needsTrainer);
  const lastWeek = weeks.length;
  return {
    ok: true,
    lv: level,
    n: lastWeek,
    gate,
    ...(isFree && { free: true }),
    pass: PASS_MARK,
    pct: total ? Math.round((passed / total) * 100) : 0,
    done: passed,
    total,
    cur: next?.w ?? waiting?.w ?? weeks.find((week) => !week.done)?.w ?? lastWeek,
    next,
    waiting,
    weeks,
    override: override ? { upto: countedUpTo, by: override.by, at: override.at, note: override.note } : null,
  };
}
export type CourseState = Awaited<ReturnType<typeof courseState>>;

/**
 * Inside an open week the lessons open one after the other: a graded lesson must be passed, a homework handed in. Passed
 * lessons always stay open for revision, also when a later grade closes the week again.
 */
function lockItems(items: CourseItem[], isWeekOpen: boolean, week: number, needsTrainer: boolean) {
  let before: CourseItem | undefined;
  for (const item of items) {
    if (item.k === "exam" || item.st === "pass") continue;
    if (!isWeekOpen) item.lock = { r: "week", w: week - 1 };
    else if (item.opt) continue;
    else if (before) item.lock = { r: "prev", k: before.k, id: before.id, t: before.t };
    else if (needsTrainer || !isHomeworkKind(item.k) || item.st === "todo" || item.st === "redo") before = item;
  }
}

/** The first lesson to do; if there is none, what the course waits for. */
function nextStep(weeks: CourseWeek[], needsTrainer: boolean) {
  for (const { w, open, done, items, extra, miss } of weeks) {
    if (!open) break;
    const core = items.filter((item) => !item.opt && item.k !== "exam");
    const toDo = [...core, ...extra].filter(
      ({ st, lock, asg }) => st !== "pass" && st !== "wait" && !lock && (needsTrainer || !(asg && st === "low")),
    );
    // new lessons before those with a low mark, so nobody goes in a circle
    const item = toDo.find(({ st }) => st !== "low") ?? toDo[0];
    if (item) {
      const next = { k: item.k, id: item.id, t: item.t, go: item.go ?? ["hw"], w, st: item.st };
      return { next, waiting: null };
    }
    if (!done) return { next: null, waiting: { w, items: miss } };
  }
  return { next: null, waiting: null };
}

export function findLesson(state: CourseState, kind: string, id: string): CourseItem | undefined {
  return state.weeks.flatMap((week) => week.items).find((item) => item.k === kind && item.id === id);
}
