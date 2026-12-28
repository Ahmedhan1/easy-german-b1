import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import { assignmentsOf } from "../course/assignments";
import type { Database } from "../db/client";
import {
  assignments,
  bookings,
  enrollments,
  messages,
  sessionLog,
  slots,
  submissions,
  users,
  workNotes,
} from "../db/schema";
import { shownReview } from "../marking/review";
import { noteRow } from "../notes/student-notes";
import { homeworkText } from "../notes/work";
import { homeworkCounts, taskRow } from "../plan/day";
import { sessionsUsedQuery } from "../plan/sessions";
import { json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { storedRow } from "../shared/stored-row";
import { subscriptionQuery } from "../shared/subscription";
import { parseJson, toInteger } from "../shared/values";
import {
  isRunning,
  nameOfTrainer,
  nextSession,
  ownFirst,
  theirSubscription,
  unreadQuestions,
  waitingHomework,
} from "./running-students";
import type { AdminApi, Member } from "./staff";
import { planOfStudent, planQueries } from "./student-plan";
import { notYours, studentsOf } from "./students";

/** The work page of a trainer, and the page with everything about one student. */
const ON_PAGE = 30;
const HOUR_MS = 3_600_000;

const lastOf = (table: string, column: string) =>
  sql<string | null>`(SELECT MAX(${sql.raw(column)}) FROM ${sql.raw(table)} x WHERE x.user_id = ${users.id})`;

function studentsOnPage(db: Database, member: Member, offset: number) {
  // the page is chosen first, so that everything else is counted for its students only
  const page = db
    .select({ id: enrollments.id })
    .from(users)
    .innerJoin(enrollments, theirSubscription)
    .where(isRunning(member))
    .orderBy(...ownFirst(member))
    .limit(ON_PAGE + 1)
    .offset(offset);
  const hourAgo = new Date(Date.now() - HOUR_MS).toISOString();
  const closed = sql<number>`(SELECT COUNT(*) FROM session_log g
      WHERE g.user_id = ${users.id} AND g.slot_id IS NULL AND g.at >= ${enrollments.start})
    + (SELECT COUNT(*) FROM bookings b JOIN slots l ON l.id = b.slot_id WHERE b.user_id = ${users.id}
      AND l.kind = 'session' AND b.status = 'booked' AND l.starts_at >= ${enrollments.start})`;
  return db
    .select({
      ...{ id: users.id, name: users.name, phone: users.phone, seen: users.lastSeen },
      ...{ package: enrollments.package, levels: enrollments.levels, currentLevel: enrollments.currentLevel },
      ...{ start: enrollments.start, end: enrollments.end, sessionsTotal: enrollments.sessionsTotal },
      trainer: nameOfTrainer.as("trainer"),
      toGrade: waitingHomework.as("to_grade"),
      unread: unreadQuestions.as("unread"),
      exams: sql<number>`(SELECT COUNT(*) FROM exams x WHERE x.user_id = ${users.id} AND x.passed = 2)`.as("exams"),
      nextSession: nextSession(sql`l.kind = 'session' AND l.starts_at > ${hourAgo}`).as("next_session"),
      closed: closed.as("closed"),
      lastTry: lastOf("course_tries", "created").as("last_try"),
      lastChange: lastOf("activity", "at").as("last_change"),
      lastHomework: lastOf("submissions", "created").as("last_homework"),
    })
    .from(enrollments)
    .innerJoin(users, eq(users.id, enrollments.userId))
    .where(inArray(enrollments.id, page))
    .orderBy(...ownFirst(member));
}

/** Every own student as one line: where they are in the plan, today's steps, what waits for the trainer. */
export async function desk(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const offset = Math.max(0, toInteger(c.req.query("o")));
  const found = await studentsOnPage(db, member, offset);
  const page = found.slice(0, ON_PAGE);
  const rows = page.length ? await db.batch(planQueries(db, ...page.map(({ id }) => id))) : null;
  const lines = page.map(async (student) => {
    const { id, name, phone, trainer, start, end, seen, unread, exams } = student;
    const plan = rows && (await planOfStudent(c.env.ASSETS, { id, subscription: student }, rows));
    if (!plan) return null;
    const { evidence, position, books, sum } = plan;
    const moments = books.map(({ updated }) => (updated ? new Date(updated).toISOString() : null));
    const last = [student.lastTry, student.lastChange, student.lastHomework, ...moments].filter(Boolean).sort();
    return {
      ...{ id, name, phone, trainer, pkg: student.package, level: student.currentLevel, start, end, sum },
      ...{ last: last.at(-1) ?? null, seen, to_grade: student.toGrade, unread, exams },
      next_session: student.nextSession,
      sessions: [student.closed, student.sessionsTotal],
      redo: homeworkCounts(evidence.homework).redo.length,
      tasks: evidence.tasks.filter(({ ok }) => !ok).map(taskRow),
      day: position && dayInShort(position),
    };
  });
  const students = await Promise.all(lines);
  return json({ ok: true, students, more: found.length > ON_PAGE ? offset + ON_PAGE : null });
}

type Position = NonNullable<Awaited<ReturnType<typeof planOfStudent>>["position"]>;
function dayInShort({ v, lv, n, N, all, total, due, pos, day }: Position) {
  const steps = day.tasks.filter((step) => !step.o).map(({ k, t, ok }) => ({ k, t, ok }));
  return { v, lv, n, N, all, total, due, end: !pos, title: day.title, live: day.live ?? null, steps };
}

const studentQueries = (db: Database, member: Member, id: number) =>
  [
    db
      .select({ row: users, trainer: nameOfTrainer.as("trainer") })
      .from(users)
      .where(and(eq(users.id, id), studentsOf(member))),
    subscriptionQuery(db, id),
    db
      .select({
        row: submissions,
        ...{ title: assignments.title, task: assignments.task, level: assignments.level, week: assignments.week },
        ...{ skill: assignments.skill, required: assignments.required, src: assignments.src },
        ...{ model: assignments.model, ref: assignments.ref },
      })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(eq(submissions.userId, id))
      .orderBy(desc(submissions.id))
      .limit(300),
    db
      .select()
      .from(workNotes)
      .where(and(eq(workNotes.userId, id), eq(workNotes.src, "sub")))
      .orderBy(asc(workNotes.id)),
    db.select().from(sessionLog).where(eq(sessionLog.userId, id)).orderBy(desc(sessionLog.id)).limit(100),
    db
      .select({
        ...{ id: slots.id, bid: sql<number>`${bookings.id}`.as("bid"), starts_at: slots.startsAt },
        ...{ minutes: slots.minutes, title: slots.title, link: slots.link, host: slots.host },
        ...{ attended: bookings.attended, status: bookings.status },
      })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .where(and(eq(bookings.userId, id), eq(slots.kind, "session"), eq(bookings.status, "booked")))
      .orderBy(desc(slots.startsAt))
      .limit(30),
    db
      .select({ n: sql<number>`COUNT(*)`.as("n") })
      .from(messages)
      .where(and(eq(messages.userId, id), eq(messages.sender, "student"), eq(messages.seen, 0))),
    sessionsUsedQuery(db, id),
  ] as const;

type HandIn = Awaited<ReturnType<typeof studentQueries>[2]>[number];
/** Every homework with its versions, the newest first; a shadowing exercise is one of its own each time. */
function homeworkWithVersions(handIns: HandIn[], notes: Map<string, (typeof workNotes.$inferSelect)[]>) {
  const groups = Map.groupBy(handIns, ({ row, src }) => (src === "shadow" ? `s${row.id}` : row.assignmentId));
  return [...groups.values()].flatMap((versions) => {
    const [newest] = versions;
    if (!newest) return [];
    const { row, title, task, level, week, skill, required, src, model, ref } = newest;
    const about = { asg: row.assignmentId, title, task, level, week, skill, required, src, model, ref };
    return { ...about, v: versions.map((version) => versionOf(version, notes.get(String(version.row.id)) ?? [])) };
  });
}
const versionOf = ({ row, ref, model }: HandIn, notes: (typeof workNotes.$inferSelect)[]) => ({
  id: row.id,
  at: row.created,
  text: homeworkText(row.text, parseJson<unknown>(ref)),
  audio: Boolean(row.audioKey),
  audio_key: row.audioKey,
  ai: shownReview(row.ai, { text: row.text ?? "", language: "ar", model }),
  ...{ grade: row.grade, feedback: row.feedback, status: row.status, late: row.late, reviewed: row.reviewed },
  notes: notes.map(noteRow),
});

/** One student, everything the trainer works with on one page: the day, the homework, tasks, sessions. */
export async function studentPage(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { ASSETS } = c.env;
  const { v: volume = "", n } = c.req.query();
  const id = toInteger(c.req.query("id"));
  const [[found], [subscription], handIns, notes, log, booked, [unread], [used], ...planRows] = await db.batch([
    ...studentQueries(db, member, id),
    ...planQueries(db, id),
  ]);
  if (!found) return notYours();
  const { row: student, trainer } = found;
  const wanted = { volume, day: toInteger(n), withSteps: true };
  const { evidence, position, sum } = await planOfStudent(ASSETS, { id, subscription }, planRows, wanted);
  const homework = homeworkWithVersions(
    handIns,
    Map.groupBy(notes, ({ srcId }) => srcId),
  );
  const begun = new Set(handIns.map(({ row }) => row.assignmentId));
  const week = position?.day.w ?? 0;
  const ofLevel = position && isLevel(position.lv) ? await assignmentsOf(db, ASSETS, position.lv) : [];
  const todo = ofLevel
    .filter((task) => task.required && task.src !== "hire" && !begun.has(task.id))
    .map((one) => ({
      ...{ asg: one.id, title: one.title, task: one.task, week: one.week, skill: one.skill },
      now: one.week <= week,
    }));
  const inVolume = position ? log.filter(({ vol }) => vol === position.v) : log;
  return json({
    ok: true,
    user: {
      ...{ id, name: student.name, phone: student.phone, last_seen: student.lastSeen, note: student.note },
      ...{ trainer, trainer_id: student.trainerId, lang: student.lang },
    },
    pkg: subscription?.package ?? null,
    level: subscription?.currentLevel ?? null,
    start: subscription?.start ?? null,
    end: subscription?.end ?? null,
    day: position,
    sum,
    tasks: evidence.tasks.slice(-60).map(taskRow),
    hw: homework,
    todo,
    unread: unread?.n ?? 0,
    sessions: {
      used: used?.n ?? 0,
      total: subscription?.sessionsTotal ?? 0,
      log: log.map((row) => storedRow(sessionLog, row)),
      booked,
      n: 1 + Math.max(0, ...inVolume.map((row) => row.n ?? 0)),
    },
  });
}
