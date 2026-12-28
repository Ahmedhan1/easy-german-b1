import { and, desc, eq, sql } from "drizzle-orm";
import type { Student } from "../auth/student";
import { setBooksActive, syncBooks } from "../books/licences";
import { COURSE_WEEKS } from "../course/lessons";
import type { Database } from "../db/client";
import { bookProgress, certificates, courseOverride, enrollments, users } from "../db/schema";
import { noticeQueries } from "../notes/notice";
import { bookLicence } from "../shared/book-licence";
import type { Level } from "../shared/levels";
import { lastMoment } from "../shared/subscription";
import { timestamp } from "../shared/values";
import { bandsOf } from "../shop/books";
import { daysOf, isForChildren } from "../shop/packages";
import { joinPlans } from "./join";
import { newStart } from "./new-start";

interface Services {
  db: Database;
  env: { ASSETS: Fetcher; LIC: KVNamespace; AI_MOCK?: string; COURSE_TEST_EXEMPT?: string };
}
export interface Subscription {
  package: string;
  levels: readonly Level[];
  start: string;
  end: string;
  sessions: number;
  trainerId: number | null;
  /** The levels begin at the first day again; the old work is put aside. */
  isNewStart: boolean;
  by: string;
}
interface Situation {
  before: Before;
  passed: { level: string | null }[];
  accessSetting?: string | undefined;
  /** Of a paid order: what runs now, which it must not take away. */
  running?: Parameters<typeof joinPlans>[0];
}

const DAY_MS = 86_400_000;
const MAX_DAYS = 1100;
const USUAL_MONTHS = 3;

/** The end of a subscription: after so many days, or else months; a year has twelve months of thirty days and five days. */
export function endOf(start: string, { days, months }: { days: number; months: number }): string {
  const length = days > 0 ? Math.min(MAX_DAYS, days) : daysOf(months > 0 ? months : USUAL_MONTHS);
  return new Date(Date.parse(start) + length * DAY_MS).toISOString();
}

/** What enrol() has to know about the time before. */
export const beforeQueries = (db: Database, userId: number) =>
  [
    db
      .select({ levels: enrollments.levels, currentLevel: enrollments.currentLevel })
      .from(enrollments)
      .where(eq(enrollments.userId, userId))
      .orderBy(desc(enrollments.id))
      .limit(1),
    db
      .select({ level: certificates.level })
      .from(certificates)
      .where(and(eq(certificates.userId, userId), eq(certificates.type, "exam"))),
  ] as const;

type Before = Awaited<ReturnType<typeof beforeQueries>[0]>[number] | undefined;

/** Where a student goes on: at the level they were at, or the next one when its exam is passed. */
function levelToGoOn(levels: readonly string[], before: Before, passed: readonly { level: string | null }[]) {
  const last = levels.indexOf(before?.currentLevel ?? "");
  const hasPassed = last > 0 && passed.some(({ level }) => level === levels[last]);
  return levels[hasPassed ? last + 1 : last] ?? levels[Math.max(0, last)];
}

/** The books of a level that starts again are empty: a new key. What was solved in the other books moves along. */
async function moveBooks(db: Database, from: string, to: string, levels: readonly Level[]) {
  const again = JSON.stringify(levels.flatMap(bandsOf));
  await db
    .insert(bookProgress)
    .select(
      sql`SELECT ${bookLicence(to)}, band, data, updated FROM book_progress
        WHERE lic_key = ${bookLicence(from)} AND band NOT IN (SELECT value FROM json_each(${again}))`,
    )
    .onConflictDoNothing();
}

/**
 * Starts a subscription in place of the running one, or joins a paid order with it; opens its books and tells the
 * student.
 */
export async function enrol({ db, env }: Services, student: Student, wanted: Subscription, situation: Situation) {
  const { before, passed, accessSetting, running } = situation;
  const { start, trainerId, by } = wanted;
  const { id: userId, licKey } = student;
  const isChild = isForChildren(wanted.package);
  const again =
    wanted.isNewStart && before
      ? await newStart(db, env.ASSETS, { userId, licKey, levels: wanted.levels, isChild, by })
      : { levels: [], changes: [] as const };
  const isAgain = again.levels.length > 0;
  const length = Date.parse(wanted.end) - Date.parse(start);
  const joined = running ? joinPlans(running, { ...wanted, length }, passed) : null;
  const { levels, end, sessions } = joined ?? wanted;
  const firstLevel = isAgain ? again.levels[0] : undefined;
  const isActive = and(eq(enrollments.userId, userId), eq(enrollments.status, "active"));
  const row = { levels: JSON.stringify(levels), end, sessionsTotal: sessions };
  const subscription = joined?.goesOn
    ? ([
        db
          .update(enrollments)
          .set({ ...row, ...(firstLevel && { currentLevel: firstLevel }) })
          .where(eq(enrollments.id, joined.goesOn)),
      ] as const)
    : ([
        db.update(enrollments).set({ status: "ended" }).where(isActive),
        db.insert(enrollments).values({
          ...{ userId, created: timestamp(), package: wanted.package, start, ...row },
          currentLevel: isAgain
            ? joined
              ? firstLevel
              : levels[0]
            : (joined?.currentLevel ?? levelToGoOn(levels, before, passed)),
        }),
      ] as const);
  await db.batch([
    ...subscription,
    db.update(users).set({ status: "active", trainerId }).where(eq(users.id, userId)),
    ...noticeQueries(db, userId, { kind: "active", ref: "enr", detail: { t: levels.join(" + ") }, go: "#home" }),
    ...again.changes,
  ]);

  const oldKey = isAgain ? licKey : null;
  const until = lastMoment(end, accessSetting);
  const books = await syncBooks(
    { db, env },
    { ...student, licKey: isAgain ? null : licKey },
    { levels: isChild ? [] : levels, until: until === null ? null : new Date(until).toISOString(), hasEnd: true },
  );
  if (books.key !== licKey) await db.update(users).set({ licKey: books.key }).where(eq(users.id, userId));
  if (oldKey && books.key) {
    const ignore = () => undefined;
    await moveBooks(db, oldKey, books.key, again.levels).catch(ignore);
    await setBooksActive(env.LIC, oldKey, false).catch(ignore);
  }
  return { key: books.key, isBooksOk: books.ok, again: again.levels, levels, end };
}

/** Local tests only: the older suites open any lesson, so a student they enrol gets what the admin can also grant. */
export async function openEveryLesson({ db, env }: Services, userId: number, levels: readonly Level[]) {
  if (!env.AI_MOCK || !env.COURSE_TEST_EXEMPT) return;
  const at = timestamp();
  const rows = levels.map((level) => ({ userId, level, upto: COURSE_WEEKS[level], by: "test", at }));
  await db
    .insert(courseOverride)
    .values(rows.map((row) => ({ ...row, note: "local test fixture" })))
    .onConflictDoNothing();
}
