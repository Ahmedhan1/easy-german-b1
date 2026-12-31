import { and, countDistinct, eq, gte, inArray, isNotNull, ne, type SQL, sql } from "drizzle-orm";
import type { Context } from "hono";
import { accessOf, settingReader } from "../access/student-access";
import { trialQuery } from "../access/trial";
import { assignmentsOf } from "../course/assignments";
import { courseOf } from "../course/routes";
import { courseQueries, restartedAt } from "../course/state";
import type { Database } from "../db/client";
import {
  activity,
  assignments,
  bookProgress,
  courseProgress,
  courseTries,
  enrollments,
  learnProgress,
  settings,
  studentWork,
  submissions,
  users,
} from "../db/schema";
import { firstTryQuery, levelStart } from "../homework/list";
import { LESSON_PARTS } from "../plan/finished";
import { volumesOf } from "../plan/volumes";
import { eventQueries, eventsOf } from "../progress/events";
import { savedLicence } from "../shared/book-licence";
import { json } from "../shared/http";
import { isLevel, type Level } from "../shared/levels";
import { isOneOf } from "../shared/one-of";
import { ACCESS_SETTING, currentLevelQuery, subscriptionQuery } from "../shared/subscription";
import { parseJson, timestamp, toInteger } from "../shared/values";
import { isForChildren } from "../shop/packages";
import {
  nameOfTrainer,
  nextSession,
  ownFirst,
  runningStudents,
  theirSubscription,
  unreadQuestions,
  waitingHomework,
} from "./running-students";
import type { AdminApi, Member } from "./staff";
import { fileQueries, studentFile } from "./student-file";
import { planOfStudent, planQueries } from "./student-plan";
import { mayWorkWith, studentsOf } from "./students";

/** What the students did, day by day: all of them as one table, or one student in detail. */
const PERIODS = [1, 7, 14, 30, 90];
const USUAL_PERIOD = 30;
const DAY_MS = 86_400_000;
/** The school's day: Riyadh, and Cairo in summer. */
const SCHOOL_OFFSET_MS = 3 * 3_600_000;
const STUDENTS_SHOWN = 500;
const EVENTS_SHOWN = 1200;

function periodOf(c: Context<AdminApi>) {
  const wanted = toInteger(c.req.query("days"));
  const days = PERIODS.includes(wanted) ? wanted : USUAL_PERIOD;
  const midnight = Math.floor((Date.now() + SCHOOL_OFFSET_MS) / DAY_MS) * DAY_MS - SCHOOL_OFFSET_MS;
  const from = new Date(midnight - (days - 1) * DAY_MS).toISOString();
  return { days, from, day0: new Date(midnight).toISOString(), today: schoolDay(midnight) };
}
const schoolDay = (time: number) => new Date(time + SCHOOL_OFFSET_MS).toISOString().slice(0, 10);
const dayIn = (column: SQL | typeof activity.at | typeof submissions.created) =>
  sql<string>`substr(datetime(${column}, '+3 hours'), 1, 10)`;

/** The students on this part of the table, and whether more follow. */
async function studentsShown(db: Database, member: Member, offset: number) {
  const page = runningStudents(db, member, STUDENTS_SHOWN + 1, offset);
  const found = await db
    .select({ id: enrollments.userId })
    .from(enrollments)
    .innerJoin(users, eq(users.id, enrollments.userId))
    .where(inArray(enrollments.id, page))
    .orderBy(...ownFirst(member));
  const ids = found.slice(0, STUDENTS_SHOWN).map(({ id }) => id);
  return { ids, hasMore: found.length > ids.length };
}

/** What is counted for these students only: with thousands of accounts counting everybody would use up the day's reading. */
function tableQueries(db: Database, member: Member, ids: number[], from: string) {
  const isTheirs = isOneOf(users.id, ids);
  const triedDay = dayIn(courseTries.created as unknown as SQL);
  const parts = sql.join(
    [...LESSON_PARTS, "kids"].map((part) => sql`${part}`),
    sql`, `,
  );
  const inBooks = sql`${bookProgress.licKey} = ${savedLicence()} AND ${bookProgress.band} > 0`;
  const count = sql<number>`COUNT(*)`;
  const solvedAt = sql`json_extract(e.value, '$.at')`;
  const solvedDay = sql<string>`substr(datetime(${solvedAt} / 1000, 'unixepoch', '+3 hours'), 1, 10)`;
  return [
    db
      .select({
        ...{ id: users.id, name: users.name, phone: users.phone, last_seen: users.lastSeen },
        ...{ trainer_id: users.trainerId, package: enrollments.package, current_level: enrollments.currentLevel },
        ...{ levels: enrollments.levels, start: enrollments.start, end: enrollments.end },
        sessions_total: enrollments.sessionsTotal,
        trainer: nameOfTrainer.as("trainer"),
        to_grade: waitingHomework.as("to_grade"),
        unread: unreadQuestions.as("unread"),
        next_session: nextSession(sql`l.starts_at > ${timestamp()}`).as("next_session"),
      })
      .from(users)
      .innerJoin(enrollments, theirSubscription)
      .where(isTheirs)
      .orderBy(...ownFirst(member)),
    db
      .select({
        ...{ userId: courseTries.userId, d: triedDay.as("d"), n: count.as("n") },
        sc: sql<number | null>`AVG(${courseTries.score})`.as("sc"),
        t: sql<string>`MAX(${courseTries.created})`.as("t"),
      })
      .from(courseTries)
      .where(and(gte(courseTries.created, from), isOneOf(courseTries.userId, ids)))
      .groupBy(courseTries.userId, triedDay),
    db
      .select({
        ...{ userId: activity.userId, d: dayIn(activity.at).as("d") },
        n: sql<number>`SUM(json_array_length(${activity.items}))`.as("n"),
        t: sql<string>`MAX(${activity.at})`.as("t"),
      })
      .from(activity)
      .where(and(gte(activity.at, from), isOneOf(activity.userId, ids)))
      .groupBy(activity.userId, dayIn(activity.at)),
    db
      .select({
        ...{ userId: submissions.userId, d: dayIn(submissions.created).as("d"), n: count.as("n") },
        t: sql<string>`MAX(${submissions.created})`.as("t"),
      })
      .from(submissions)
      .where(and(gte(submissions.created, from), isOneOf(submissions.userId, ids)))
      .groupBy(submissions.userId, dayIn(submissions.created)),
    // the books: exercises solved per day
    db
      .select({
        ...{ userId: sql<number>`${users.id}`.as("user_id"), d: solvedDay.as("d"), n: count.as("n") },
        t: sql<number | null>`MAX(${solvedAt})`.as("t"),
        sc: sql<number>`AVG(100.0 * json_extract(e.value, '$.got') / json_extract(e.value, '$.max'))`.as("sc"),
      })
      .from(users)
      .innerJoin(bookProgress, inBooks)
      .innerJoin(sql`json_each(${bookProgress.data}, '$.ex') e`, sql`json_extract(e.value, '$.max') > 0`)
      .where(isTheirs)
      .groupBy(users.id, solvedDay),
    // a course book keeps only the last time
    db
      .select({
        ...{ userId: sql<number>`${users.id}`.as("user_id"), band: bookProgress.band, updated: bookProgress.updated },
        answers: sql<number>`(SELECT COUNT(*) FROM json_each(${bookProgress.data}, '$.kb.a')
          WHERE COALESCE(value, '') != '')`.as("answers"),
        pages: sql<number>`(SELECT COUNT(*) FROM json_each(${bookProgress.data}, '$.kb.d') WHERE value)`.as("pages"),
        at: sql<unknown>`json_extract(${bookProgress.data}, '$.kb.at.p')`.as("at"),
      })
      .from(users)
      .innerJoin(bookProgress, inBooks)
      .where(isTheirs),
    // the totals since the start, counted as on the page of the student
    db
      .select({ userId: courseProgress.userId, place: sql<string>`${courseProgress.k} || '/' || item`.as("place") })
      .from(courseProgress)
      .where(and(isNotNull(courseProgress.passed), ne(courseProgress.k, "exam"), isOneOf(courseProgress.userId, ids)))
      .union(
        db
          .select({ userId: learnProgress.userId, place: sql<string>`j.key || '/' || i.key`.as("place") })
          .from(learnProgress)
          .innerJoin(sql`json_each(${learnProgress.data}) j`, sql`j.key IN (${parts})`)
          .innerJoin(sql`json_each(CASE WHEN j.type = 'object' THEN j.value ELSE '{}' END) i`, sql`1`)
          .where(isOneOf(learnProgress.userId, ids)),
      ),
    db
      .select({ userId: submissions.userId, n: countDistinct(submissions.assignmentId).as("n") })
      .from(submissions)
      .where(isOneOf(submissions.userId, ids))
      .groupBy(submissions.userId),
  ] as const;
}

/** What happened on one day: how much, the sum of the results and how many there were, homework. */
interface DayCount {
  n: number;
  s: number;
  c: number;
  hw: number;
}
interface Counted {
  userId: number;
  d: string;
  n: number;
  t: string;
  sc?: number | null;
}

async function everybody(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { days, from, today } = periodOf(c);
  const offset = Math.max(0, toInteger(c.req.query("o")));
  const { ids, hasMore } = await studentsShown(db, member, offset);
  const [found, tries, changes, handIns, exercises, books, lessons, homework] = await db.batch(
    tableQueries(db, member, ids, from),
  );
  const students = found.map((student) => ({
    ...student,
    days: {} as Record<string, DayCount>,
    last: null as string | null,
    tot: { les: 0, hw: 0, ex: 0, kb: 0 },
  }));
  const byId = new Map(students.map((student) => [student.id, student]));
  const add = ({ userId, d, n, t, sc = null }: Counted, isHomework = false) => {
    const student = byId.get(userId);
    if (!student) return;
    const day = student.days[d] ?? { n: 0, s: 0, c: 0, hw: 0 };
    student.days[d] = day;
    day.n += n;
    if (sc !== null) {
      day.s += sc * n;
      day.c += n;
    }
    if (isHomework) day.hw += n;
    if (!student.last || t > student.last) student.last = t;
  };
  for (const row of tries) add(row);
  // a finished lesson is written in both tables, as a try and as saved progress: the larger number of the day counts
  const tried = new Map(tries.map(({ userId, d, n }) => [`${userId}|${d}`, n]));
  for (const row of changes) add({ ...row, n: Math.max(0, row.n - (tried.get(`${row.userId}|${row.d}`) ?? 0)) });
  for (const row of handIns) add(row, true);

  const isInPeriod = (time: number) => new Date(time).toISOString() >= from;
  for (const { userId, d, n, t, sc } of exercises) {
    const student = byId.get(userId);
    if (student) student.tot.ex += n;
    if (t && isInPeriod(t)) add({ userId, d, n, sc, t: new Date(t).toISOString() });
  }
  for (const { userId, band, updated, answers, pages, at } of books) {
    const student = byId.get(userId);
    if (student) student.tot.kb += answers + pages;
    const isWorkedIn = band > 100 && (answers || pages || at);
    if (isWorkedIn && isInPeriod(updated)) {
      add({ userId, d: schoolDay(updated), n: 1, t: new Date(updated).toISOString() });
    }
  }
  for (const { userId } of lessons) {
    const student = byId.get(userId);
    if (student) student.tot.les++;
  }
  for (const { userId, n } of homework) {
    const student = byId.get(userId);
    if (student) student.tot.hw = n;
  }
  return json({ ok: true, days, from, today, students, ...(hasMore && { more: offset + STUDENTS_SHOWN }) });
}

const detailQueries = (db: Database, member: Member, id: number, from: string) => {
  const sessions = sql<number>`(SELECT COUNT(*) FROM bookings b JOIN slots l ON l.id = b.slot_id
      WHERE b.user_id = ${users.id} AND l.kind = 'session' AND b.status = 'booked'
      AND l.starts_at >= ${enrollments.start} AND l.starts_at < ${timestamp()})
    + (SELECT COUNT(*) FROM session_log g
      WHERE g.user_id = ${users.id} AND g.slot_id IS NULL AND g.at >= ${enrollments.start})`;
  return [
    db
      .select({ student: users, sessions: sessions.as("sessions") })
      .from(users)
      .leftJoin(enrollments, theirSubscription)
      .where(and(eq(users.id, id), studentsOf(member))),
    db.select().from(settings).where(eq(settings.key, ACCESS_SETTING)),
    trialQuery(db, id),
    subscriptionQuery(db, id),
    ...courseQueries(db, id, currentLevelQuery(id)),
    firstTryQuery(db, id, currentLevelQuery(id)),
    db
      .selectDistinct({ id: submissions.assignmentId })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(
        and(
          eq(submissions.userId, id),
          sql`${submissions.created} > ${restartedAt(sql`${submissions.userId}`, sql`${assignments.level}`)}`,
        ),
      ),
    ...eventQueries(db, id, from),
  ] as const;
};

/** One student: the days, the course, late homework and where they are in the plan. */
async function oneStudent(c: Context<AdminApi>, id: number) {
  const { db, member } = c.var;
  const { ASSETS, SECRET } = c.env;
  const { days, from, day0 } = periodOf(c);
  const [found, accessRows, [trial], [subscription], progress, overrides, handedIn, [firstTry], done, ...rest] =
    await db.batch([...detailQueries(db, member, id, from), ...planQueries(db, id)]);
  const [one] = found;
  if (!one) return json({ ok: false, error: "forbidden" }, 403);
  const { student } = one;
  const [handIns, books, tries, changes, booked, examRows, questions, awards, ...planRows] = rest;
  const [planSetting, , ...evidence] = planRows;
  const setting = settingReader([...accessRows, ...planSetting]);
  const { position, evidence: own, sum } = await planOfStudent(ASSETS, { id, subscription }, planRows);
  const isChild = isForChildren(subscription?.package ?? null);

  // the rights of the student, not of the browser of the team
  const visitor = { secret: SECRET, cookies: new Map<string, string>() };
  const access = await accessOf(student, { setting, subscription, trial }, visitor);
  const level = isLevel(subscription?.currentLevel) ? subscription.currentLevel : (access.levels[0] ?? null);
  const learner = { student, subscription, setting, access: { ...access, all: false } };
  const courseRows = { progress, overrides, handedIn };
  const course = level && !isChild ? await courseOf(c, learner, level, courseRows, evidence) : null;

  const lateHomework = async (ofLevel: Level, running: typeof enrollments.$inferSelect) => {
    const start = levelStart(running, ofLevel, firstTry?.first);
    const handed = new Set(done.map((row) => row.id));
    const isLate = (dueDays: number | null) => start + (dueDays ?? 0) * DAY_MS < Date.now();
    return (await assignmentsOf(db, ASSETS, ofLevel))
      .filter((task) => task.required && !handed.has(task.id) && isLate(task.dueDays))
      .map(({ title }) => title);
  };
  const events = eventsOf([handIns, books, tries, changes, booked, examRows, questions, awards], from);
  return json({
    ok: true,
    user: { id, name: student.name, phone: student.phone, last_seen: student.lastSeen, note: student.note },
    pkg: subscription?.package ?? null,
    start: subscription?.start ?? null,
    end: subscription?.end ?? null,
    sessions_total: subscription?.sessionsTotal ?? 0,
    sessions_used: subscription ? one.sessions : 0,
    vols: subscription ? volumesOf(subscription) : [],
    sum,
    plan: position && planInShort(position),
    level,
    course,
    kids: isChild ? (own.learn.kids ?? {}) : null,
    hw: level && subscription && !isChild ? await lateHomework(level, subscription) : [],
    ...{ days, from, day0, events: events.slice(0, EVENTS_SHOWN) },
  });
}
type Position = NonNullable<Awaited<ReturnType<typeof planOfStudent>>["position"]>;
const planInShort = ({ pos, N, lv, all, due, total }: Position) => {
  return { n: pos || N, N, lv, all, due, total, end: !pos };
};

/** The answers of one exercise. */
async function exerciseOf(c: Context<AdminApi>, userId: number, id: number) {
  const { db, member } = c.var;
  if (!(await mayWorkWith(db, member, userId))) return json({ ok: false, error: "forbidden" }, 403);
  const [work] = await db
    .select()
    .from(studentWork)
    .where(and(eq(studentWork.id, id), eq(studentWork.userId, userId)));
  if (!work) return json({ ok: false }, 404);
  const { id: _, userId: user_id, ...row } = work;
  return json({ ok: true, id, user_id, ...row, data: parseJson(row.data) ?? {} });
}

async function fileOf(c: Context<AdminApi>, userId: number) {
  const { db, member } = c.var;
  if (!(await mayWorkWith(db, member, userId))) return json({ ok: false, error: "forbidden" }, 403);
  return json({ ok: true, ...(await studentFile(c.env.ASSETS, await db.batch(fileQueries(db, userId)))) });
}

export async function follow(c: Context<AdminApi>) {
  const { user, work, file } = c.req.query();
  if (!user) return everybody(c);
  const userId = toInteger(user);
  if (work) return exerciseOf(c, userId, toInteger(work));
  return file ? fileOf(c, userId) : oneStudent(c, userId);
}
