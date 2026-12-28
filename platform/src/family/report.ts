import { and, asc, desc, eq, gt, notInArray, sql } from "drizzle-orm";
import type { Database, RowsOf } from "../db/client";
import { bookings, exams, learnProgress, parentNotes, slots, users } from "../db/schema";
import { daysOfWork, workEvents, workQueries } from "../progress/events";
import { fieldsOf, type Progress, summaryOf } from "../progress/merge";
import { UNIT_NAMES } from "../shared/kids-units";
import { subscriptionQuery } from "../shared/subscription";
import { ago, parseJson, timestamp } from "../shared/values";
import { isForChildren, packageName, type packageNamesQuery } from "../shop/packages";

const DAY_MS = 86_400_000;
const DAYS_SHOWN = 28;
const WEEK = 7;
const MONTH = 30;
/** How far back days with homework or work in the books count as days of study. */
const DAYS_COUNTED = 400;

const trainerName = sql<string | null>`(SELECT t.name FROM ${users} t
  WHERE t.id = ${users.trainerId} AND t.role = 'trainer' AND t.status = 'active')`;
/** What the report of one student needs. */
export const reportQueries = (db: Database, userId: number) =>
  [
    db
      .select({
        name: users.name,
        data: learnProgress.data,
        trainer: trainerName.as("trainer"),
        note: parentNotes.note,
      })
      .from(users)
      .leftJoin(learnProgress, eq(learnProgress.userId, users.id))
      .leftJoin(parentNotes, eq(parentNotes.userId, users.id))
      .where(and(eq(users.id, userId), notInArray(users.status, ["blocked", "archived"]))),
    subscriptionQuery(db, userId),
    db
      .select({ starts_at: slots.startsAt, minutes: slots.minutes, title: slots.title })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .where(and(eq(bookings.userId, userId), eq(bookings.status, "booked"), gt(slots.startsAt, timestamp())))
      .orderBy(asc(slots.startsAt))
      .limit(3),
    db
      .select({ level: exams.level, score: exams.score })
      .from(exams)
      .where(and(eq(exams.userId, userId), eq(exams.passed, 1)))
      .orderBy(desc(exams.id))
      .limit(5),
    ...workQueries(db, userId, ago(DAYS_COUNTED * DAY_MS)),
  ] as const;

export type ReportRows = RowsOf<ReturnType<typeof reportQueries>>;
interface SavedUnit {
  done?: unknown;
  /** the result of every step */
  st?: Record<string, unknown>;
}

const isStarted = ([id, unit]: [string, SavedUnit | null]) => /^k[12]-[a-z]+$/.test(id) && Boolean(unit?.st);
function unitOf([id, unit]: [string, SavedUnit | null]) {
  const marks = Object.values(unit?.st ?? {}).filter((mark) => typeof mark === "number");
  const sum = marks.reduce((total, mark) => total + mark, 0);
  return { id, done: Boolean(unit?.done), steps: marks.length, avg: marks.length ? Math.round(sum / marks.length) : 0 };
}

/** The last four weeks, oldest day first. */
const calendarOf = (days: Record<string, unknown>) =>
  Array.from({ length: DAYS_SHOWN }, (_, index): [day: string, work: number] => {
    const day = ago((DAYS_SHOWN - 1 - index) * DAY_MS).slice(0, 10);
    return [day, Number(days[day]) || 0];
  });
const studied = (days: [string, number][]) => days.filter(([, work]) => work).length;

function homeworkSince(handedIn: ReportRows[4], days: number) {
  const from = ago(days * DAY_MS);
  const recent = handedIn.filter(({ created }) => created > from);
  return new Set(recent.map(({ assignmentId }) => assignmentId)).size;
}

/** What a parent sees: progress only, no phone number, address, message or payment. Null for a closed account. */
export function reportOf(rows: ReportRows, names: Awaited<ReturnType<typeof packageNamesQuery>>) {
  const [[student], [subscription], sessions, passed, handedIn, books] = rows;
  if (!student) return null;
  const progress = parseJson<Progress>(student.data) ?? {};
  const work = workEvents([handedIn, books], ago(DAYS_COUNTED * DAY_MS));
  const days = { ...fieldsOf(progress.days) };
  for (const [day, count] of daysOfWork(work)) days[day] = (Number(days[day]) || 0) + count;
  const { streak, last, ...learnt } = summaryOf({ ...progress, days });
  const { read, hear, write, speak, gram, dict, fun, words } = learnt;
  const exercises = work.filter(({ st, k }) => k === "book" && st === "ex").reduce((sum, { n }) => sum + (n ?? 0), 0);

  const course = fieldsOf(progress.kids) as Record<string, SavedUnit | null>;
  const units = Object.entries(course).filter(isStarted).map(unitOf);
  const isKids = Boolean(subscription) && isForChildren(subscription?.package ?? null);
  const calendar = calendarOf(days);
  const isNew = (id: string) => Number(course[id]?.done) > Date.now() - WEEK * DAY_MS;
  const nextUnit = Object.keys(UNIT_NAMES).find((id) => !course[id]?.done) ?? "";
  return {
    week: {
      days: studied(calendar.slice(-WEEK)),
      prev: studied(calendar.slice(-2 * WEEK, -WEEK)),
      units: Object.keys(course).filter((id) => UNIT_NAMES[id] && isNew(id)),
      hw: homeworkSince(handedIn, WEEK),
      next: isKids || units.length ? nextUnit : "",
    },
    note: student.note ?? "",
    name: (student.name ?? "").split(" ")[0] ?? "",
    plan: subscription ? packageName(subscription.package, names) : "",
    kids: isKids,
    level: subscription && !isKids ? subscription.currentLevel : "",
    until: subscription?.end ?? null,
    trainer: student.trainer ?? "",
    ...{ days: calendar, streak, last, units },
    learn: { read, hear, write, speak, gram, dict, fun, book: exercises, words },
    ...{ homework: homeworkSince(handedIn, MONTH), sessions, exams: passed },
  };
}
export type ParentReport = NonNullable<ReturnType<typeof reportOf>>;
