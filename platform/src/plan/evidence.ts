import { and, asc, eq, gt, inArray, isNotNull, sql } from "drizzle-orm";
import { packageSections } from "../access/sections";
import { type CourseIndex, courseIndex, courseWeeks } from "../course/lessons";
import { restartedAt } from "../course/state";
import type { Database, RowsOf } from "../db/client";
import { byItself } from "../db/pack";
import {
  assignments,
  bookings,
  bookProgress,
  courseOverride,
  courseProgress,
  enrollments,
  exams,
  learnProgress,
  sessionLog,
  slots,
  stepOk,
  studentTasks,
  submissions,
  users,
} from "../db/schema";
import { savedLicence } from "../shared/book-licence";
import { contentFile } from "../shared/content";
import { LEVELS } from "../shared/levels";
import { parseJson, timestamp } from "../shared/values";

/** What the days of the plan are marked from: everything a student has done, wherever it was done. */

/** The progress of the app (learn_progress): kind of lesson → lesson → result. */
export type LearnData = Record<string, Record<string, unknown> | undefined>;

interface Exercise {
  got?: number;
  max?: number;
  /** tries, the result of the first one, and when */
  n?: number;
  f?: number | null;
  at?: number;
}
interface BookEvidence {
  /** Finished chapters. */
  done: Record<string, unknown>;
  /** Course books: finished pages ("c01:9:page"), marks of questions by pages ("9-11"), written answers. */
  pages: Record<string, unknown>;
  marks: Record<string, unknown>;
  exercises: Record<string, Exercise | undefined>;
  /** Where the reader was last. */
  at: unknown;
}

export type HomeworkEvidence = Awaited<ReturnType<typeof homeworkQuery>>[number];
export interface Evidence {
  learn: LearnData;
  /** Passed lessons and exams as "A1/gram/a1-praesens". */
  passed: Set<string>;
  /** When the lessons of a level were passed. */
  passedAt: Map<string, string[]>;
  /** The weeks of a level the team counted as complete. */
  countedWeeks: Map<string, number>;
  /** The last hand-in of every homework. */
  homework: HomeworkEvidence[];
  homeworkByPlace: Map<string, HomeworkEvidence>;
  books: Map<number, BookEvidence>;
  tasks: (typeof studentTasks.$inferSelect)[];
  /** Live sessions that took place since the subscription began. */
  sessions: number;
  /** Steps a trainer counted as done, as "<volume>/<step>", with the name of the trainer. */
  allowed: Map<string, string>;
  /** The last day a trainer opened ahead of time, by volume. */
  openedUpTo: Map<string, number>;
  /** Lessons that are extra in the course of the package. */
  extras: Set<string>;
  weekOfLesson: Map<string, number>;
  bookExercises: BookExercises;
  /** The preview account: it marks its exercises in the browser. */
  isPreview: boolean;
}

/** /app/bookex.json: the exercises that make a chapter complete, "w1:1 e1:3": id and number in the book. */
type BookExercises = Record<string, Record<string, string> | undefined>;

type Ids = readonly number[];
const lastHandIns = (ids: Ids) =>
  sql`${submissions.id} IN (SELECT MAX(id) FROM submissions WHERE user_id IN ${ids} GROUP BY user_id, assignment_id)`;

const homeworkQuery = (db: Database, ids: Ids) =>
  db
    .select({
      userId: submissions.userId,
      id: submissions.id,
      status: submissions.status,
      grade: submissions.grade,
      created: submissions.created,
      asg: sql<number>`${assignments.id}`.as("asg"),
      ref: assignments.ref,
      title: assignments.title,
      src: assignments.src,
    })
    .from(submissions)
    .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
    .where(and(lastHandIns(ids), gt(submissions.created, restartedAt(submissions.userId, assignments.level))));

// a batch returns rows by the names of their columns, so expressions and a second "id" need names of their own
const part = (name: string, path: string) => sql<string | null>`json_extract(${bookProgress.data}, ${path})`.as(name);

/** Live sessions since the start of the subscription: booked ones and those a trainer closed without a booking. */
const sessionsQuery = (db: Database, ids: Ids) =>
  db
    .select({
      userId: enrollments.userId,
      n: sql<number>`(SELECT COUNT(*) FROM ${bookings} b JOIN ${slots} s ON s.id = b.slot_id
          WHERE b.user_id = enrollments.user_id AND b.status = 'booked' AND s.kind = 'session'
          AND COALESCE(s.level, '') <> 'HIRE' AND s.starts_at >= enrollments.start AND s.starts_at < ${timestamp()})
        + (SELECT COUNT(*) FROM ${sessionLog} l
          WHERE l.user_id = enrollments.user_id AND l.slot_id IS NULL AND l.at >= enrollments.start)`,
    })
    .from(enrollments)
    .where(and(eq(enrollments.status, "active"), inArray(enrollments.userId, ids)));

/** Everything of one student, or of several: then evidenceRowsOf() has the rows of each. */
export const evidenceQueries = (db: Database, ...ids: Ids) =>
  [
    byItself(
      db
        .select({ userId: learnProgress.userId, data: learnProgress.data })
        .from(learnProgress)
        .where(inArray(learnProgress.userId, ids)),
    ),
    db
      .select({
        userId: courseProgress.userId,
        level: courseProgress.level,
        k: courseProgress.k,
        item: courseProgress.item,
        passed: courseProgress.passed,
      })
      .from(courseProgress)
      .where(and(inArray(courseProgress.userId, ids), isNotNull(courseProgress.passed))),
    db.select().from(courseOverride).where(inArray(courseOverride.userId, ids)),
    homeworkQuery(db, ids),
    byItself(
      db
        .select({
          userId: sql<number>`${users.id}`.as("user_id"),
          band: bookProgress.band,
          done: part("done", "$.done"),
          pages: part("pages", "$.kb.d"),
          marks: part("marks", "$.kb.q"),
          exercises: part("exercises", "$.ex"),
          at: part("at", "$.kb.at.p"),
        })
        .from(users)
        .innerJoin(bookProgress, and(eq(bookProgress.licKey, savedLicence()), gt(bookProgress.band, 0)))
        .where(inArray(users.id, ids)),
    ),
    db.select().from(studentTasks).where(inArray(studentTasks.userId, ids)).orderBy(asc(studentTasks.id)),
    db
      .selectDistinct({ userId: exams.userId, level: exams.level })
      .from(exams)
      .where(
        and(inArray(exams.userId, ids), eq(exams.passed, 1), gt(exams.created, restartedAt(exams.userId, exams.level))),
      ),
    sessionsQuery(db, ids),
    db.select().from(stepOk).where(inArray(stepOk.userId, ids)),
  ] as const;

export type EvidenceRows = RowsOf<ReturnType<typeof evidenceQueries>>;

export const evidenceRowsOf = (rows: EvidenceRows, userId: number) =>
  // a tuple stays a tuple, which map() does not say
  rows.map((some: { userId: number }[]) => some.filter((row) => row.userId === userId)) as unknown as EvidenceRows;

const record = <T = unknown>(text: string | null) => parseJson<Record<string, T>>(text) ?? {};

interface Placement {
  packageName: string | null;
  /** The setting with the sections of every package. */
  planSetting: string | undefined;
  isPreview: boolean;
}

export async function evidenceOf(
  assets: Fetcher,
  [learn, lessons, overrides, homework, books, tasks, passedExams, sessions, allowed]: EvidenceRows,
  { packageName, planSetting, isPreview }: Placement,
): Promise<Evidence> {
  const [index, bookExercises] = await Promise.all([
    courseIndex(assets),
    contentFile<BookExercises>(assets, "/app/bookex.json"),
  ]);
  const passedAt = new Map<string, string[]>();
  for (const { level, passed } of lessons) passedAt.set(level, [...(passedAt.get(level) ?? []), String(passed)]);
  const homeworkByPlace = new Map<string, HomeworkEvidence>();
  for (const row of homework) {
    const ref = parseJson<unknown>(row.ref);
    if (Array.isArray(ref) && ref.length > 2) homeworkByPlace.set(`${ref[1]}/${ref[0]}/${ref[2]}`, row);
  }
  const bookRow = ({ done, pages, marks, exercises, at }: (typeof books)[number]): BookEvidence => ({
    done: record(done),
    pages: record(pages),
    marks: record(marks),
    exercises: record<Exercise>(exercises),
    at: at || null,
  });
  const isDayOpened = (row: (typeof allowed)[number]) => row.q === "reach";
  return {
    learn: parseJson<LearnData>(learn[0]?.data) ?? {},
    passed: new Set([
      ...lessons.map(({ level, k, item }) => `${level}/${k}/${item}`),
      ...passedExams.map(({ level }) => `${level}/exam/${level}`),
    ]),
    passedAt,
    countedWeeks: new Map(overrides.map(({ level, upto }) => [level, upto])),
    homework,
    homeworkByPlace,
    books: new Map(books.map((row) => [row.band, bookRow(row)])),
    tasks,
    sessions: sessions[0]?.n ?? 0,
    allowed: new Map(allowed.filter((row) => !isDayOpened(row)).map((row) => [`${row.v}/${row.q}`, row.byName || "1"])),
    openedUpTo: new Map(allowed.filter(isDayOpened).map((row) => [row.v, row.n ?? 0])),
    ...lessonPlaces(index, planSetting, packageName),
    bookExercises: bookExercises ?? {},
    isPreview,
  };
}

/** Which lessons are extra in the course of a package, and the week of each. The same for all with this package. */
function lessonPlaces(index: CourseIndex, planSetting: string | undefined, packageName: string | null) {
  const sections = packageSections(planSetting, packageName);
  const name = sections.join();
  const known = places.get(index)?.get(name);
  if (known) return known;
  const extras = new Set<string>();
  const weekOfLesson = new Map<string, number>();
  for (const level of LEVELS) {
    courseWeeks(index, level, sections).forEach((lessons, position) => {
      for (const { k, id, opt } of lessons) {
        const place = `${level}/${k}/${id}`;
        if (opt) extras.add(place);
        weekOfLesson.set(place, position + 1);
      }
    });
  }
  const result = { extras, weekOfLesson };
  const ofIndex = places.get(index) ?? new Map<string, typeof result>();
  places.set(index, ofIndex.set(name, result));
  return result;
}
const places = new WeakMap<CourseIndex, Map<string, { extras: Set<string>; weekOfLesson: Map<string, number> }>>();
