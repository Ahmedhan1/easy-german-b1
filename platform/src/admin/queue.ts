import { and, asc, desc, eq, inArray, isNull, min, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { assignmentsOf } from "../course/assignments";
import { restartedAt } from "../course/state";
import {
  assignments,
  courseTries,
  enrollments,
  messages,
  notices,
  points,
  submissions,
  users,
  workNotes,
} from "../db/schema";
import { levelStart } from "../homework/list";
import { isLatestHandIn } from "../homework/waiting";
import { shownReview } from "../marking/review";
import { noticeQueries } from "../notes/notice";
import { noteRow } from "../notes/student-notes";
import { homeworkText } from "../notes/work";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel, type Level } from "../shared/levels";
import { isOneOf } from "../shared/one-of";
import { storedRow } from "../shared/stored-row";
import { clamp, parseJson, timestamp } from "../shared/values";
import { ownFirst, runningStudents } from "./running-students";
import type { AdminApi } from "./staff";
import { studentsOf } from "./students";

/** The homework that waits for a trainer. */
const SHOWN = 200;
/** So many students are looked through for late homework: the own ones first, then those with the newest subscription. */
const STUDENTS_CHECKED = 500;
const NOTES_READ = 1000;
const MAX_BODY = 8000;
const EXCELLENT = 90;
const BONUS = 10;
const DAY_MS = 86_400_000;

/** Students whose required homework is late; `checked` when there are more students than were looked through. */
async function overdueHomework(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const level = enrollments.currentLevel;
  const first = db
    .select({ first: min(courseTries.created).as("first") })
    .from(courseTries)
    .where(
      and(
        eq(courseTries.userId, users.id),
        sql`${courseTries.level} = ${level}`,
        sql`${courseTries.created} > ${restartedAt(sql`${users.id}`, sql`${level}`)}`,
      ),
    );
  const page = runningStudents(db, member, STUDENTS_CHECKED + 1);
  const found = await db
    .select({ id: enrollments.id, userId: enrollments.userId })
    .from(enrollments)
    .innerJoin(users, eq(users.id, enrollments.userId))
    .where(inArray(enrollments.id, page))
    .orderBy(...ownFirst(member));
  const checked = found.slice(0, STUDENTS_CHECKED);
  if (!checked.length) return { overdue: [] };
  const [students, handedIn] = await db.batch([
    db
      .select({
        ...{
          id: users.id,
          name: users.name,
          phone: users.phone,
          first: sql<string | null>`(${first})`.as("first_try"),
        },
        ...{ start: enrollments.start, levels: enrollments.levels, currentLevel: level },
      })
      .from(enrollments)
      .innerJoin(users, eq(users.id, enrollments.userId))
      .where(
        isOneOf(
          enrollments.id,
          checked.map(({ id }) => id),
        ),
      )
      .orderBy(asc(users.id), asc(enrollments.id)),
    db
      .selectDistinct({ userId: submissions.userId, assignmentId: submissions.assignmentId })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(
        and(
          isOneOf(
            submissions.userId,
            checked.map(({ userId }) => userId),
          ),
          sql`${submissions.created} > ${restartedAt(sql`${submissions.userId}`, sql`${assignments.level}`)}`,
        ),
      ),
  ]);
  const done = new Set(handedIn.map(({ userId, assignmentId }) => `${userId}|${assignmentId}`));
  const levels = [...new Set(students.map(({ currentLevel }) => currentLevel))].filter(isLevel);
  const homework = new Map<Level, Awaited<ReturnType<typeof assignmentsOf>>>();
  for (const one of levels) homework.set(one, await assignmentsOf(db, c.env.ASSETS, one));
  const overdue = students.flatMap(({ id, name, phone, first: firstTry, currentLevel, start, levels: every }) => {
    if (!isLevel(currentLevel)) return [];
    const from = levelStart({ start, levels: every }, currentLevel, firstTry);
    const late = (homework.get(currentLevel) ?? []).filter(
      (task) => task.required && !done.has(`${id}|${task.id}`) && from + (task.dueDays ?? 0) * DAY_MS < Date.now(),
    );
    const titles = late.map(({ title }) => title);
    return late.length ? [{ id, name, phone, current_level: currentLevel, start, overdue: titles }] : [];
  });
  return { overdue, ...(found.length > checked.length && { checked: checked.length }) };
}

export async function homeworkQueue(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const isWaiting = and(eq(submissions.status, "submitted"), isLatestHandIn(db), studentsOf(member));
  const work = { title: assignments.title, task: assignments.task, level: assignments.level };
  const triesBefore = sql<number>`(SELECT COUNT(*) FROM submissions p WHERE p.user_id = ${submissions.userId}
    AND p.assignment_id = ${submissions.assignmentId} AND p.id < ${submissions.id})`;
  const [[rows, notes], late] = await Promise.all([
    db.batch([
      db
        .select({
          row: submissions,
          ...{ ...work, model: assignments.model, week: assignments.week, skill: assignments.skill },
          ...{ ref: assignments.ref, name: users.name, phone: users.phone, tries: triesBefore.as("tries") },
          // all that wait are counted on the way: they are read for the order anyway
          ...{ waiting: sql<number>`COUNT(*) OVER ()`.as("waiting") },
          ...{ oldest: sql<string>`MIN(${submissions.created}) OVER ()`.as("oldest") },
        })
        .from(submissions)
        .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
        .innerJoin(users, eq(users.id, submissions.userId))
        .where(isWaiting)
        .orderBy(desc(sql`COALESCE(${users.trainerId} = ${member.userId}, 0)`), asc(submissions.id))
        .limit(SHOWN),
      db
        .select({ note: workNotes })
        .from(workNotes)
        .innerJoin(submissions, sql`${submissions.id} = CAST(${workNotes.srcId} AS INTEGER)`)
        .where(and(eq(workNotes.src, "sub"), eq(submissions.status, "submitted")))
        .orderBy(asc(workNotes.id))
        .limit(NOTES_READ),
    ]),
    overdueHomework(c),
  ]);
  const notesOn = Map.groupBy(notes, ({ note }) => note.srcId);
  return json({
    items: rows.map(({ row, waiting: _, oldest: __, ...rest }) => ({
      ...storedRow(submissions, row),
      ...rest,
      text: homeworkText(row.text, parseJson<unknown>(rest.ref)),
      ai: shownReview(row.ai, { text: row.text ?? "", language: "ar", model: rest.model }),
      notes: (notesOn.get(String(row.id)) ?? []).map(({ note }) => noteRow(note)),
    })),
    ...late,
    total: rows[0]?.waiting ?? 0,
    oldest: rows[0]?.oldest ?? null,
  });
}

const gradeSchema = z.object({ id: integer(), grade: anything, feedback: text(3000), redo: anything });

/** Marks a homework, or gives it back to be improved. */
export async function markHomework(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { id, grade: sent, feedback, redo } = await bodyOf(c, MAX_BODY, gradeSchema);
  const [work] = await db
    .select({
      ...{ userId: submissions.userId, status: submissions.status, grade: submissions.grade },
      ...{ feedback: submissions.feedback, title: assignments.title },
      notes: sql<number>`(SELECT COUNT(*) FROM work_notes n WHERE n.src = 'sub' AND n.src_id = ${String(id)})`.as(
        "notes",
      ),
    })
    .from(submissions)
    .innerJoin(users, eq(users.id, submissions.userId))
    .leftJoin(assignments, eq(assignments.id, submissions.assignmentId))
    .where(and(eq(submissions.id, id), studentsOf(member)));
  if (!work) return failure("هذا الواجب ليس لطالب من طلابك", 403);
  const { userId, title } = work;
  const at = timestamp();
  const go = `#fix/sub/${id}`;
  const given = typeof sent === "number" ? sent : null;
  const thisWork = eq(submissions.id, id);
  const message = (sign: string) =>
    db.insert(messages).values({ userId, created: at, sender: "trainer", body: `${sign} ${feedback}`, go, q: title });
  /** The mark speaks for the corrections written with it: their own notice goes. */
  const notice = (kind: string) => [
    db
      .delete(notices)
      .where(
        and(eq(notices.userId, userId), eq(notices.k, "note"), eq(notices.ref, `sub/${id}`), isNull(notices.seen)),
      ),
    ...noticeQueries(db, userId, {
      kind,
      ref: `sub/${id}`,
      detail: { t: title, g: given === null ? null : Math.round(given), n: work.notes },
      go,
    }),
  ];
  if (redo) {
    if (feedback.length < 5) return failure("اكتب للطالب يعدّل ما بالضبط", 400);
    const grade = given === null ? null : clamp(Math.round(given), 0, 100);
    await db.batch([
      db.update(submissions).set({ grade, feedback, status: "redo", reviewed: at }).where(thisWork),
      message("🔁"),
      ...notice("redo"),
    ]);
    return json({ ok: true });
  }
  if (given === null || !(given >= 0 && given <= 100)) return failure("اكتب الدرجة من 0 لـ 100 الأول", 400);
  const grade = Math.round(given);
  const wasReviewed = work.status === "reviewed";
  const isNewText = feedback !== (work.feedback ?? "");
  // sent twice: no second message and no second bonus
  if (wasReviewed && work.grade === grade && !isNewText) return json({ ok: true, same: true });
  const reason = `excellent homework #${id}`;
  // bonuses from before this rule do not carry the number of the hand-in
  const hadBonus = wasReviewed && (work.grade ?? 0) >= EXCELLENT ? 1 : 0;
  const bonus =
    grade >= EXCELLENT
      ? db.insert(points).select(sql`SELECT NULL, ${userId}, ${at}, ${BONUS}, ${reason} WHERE ${hadBonus} = 0
          AND NOT EXISTS (SELECT 1 FROM ${points} p WHERE p.user_id = ${userId} AND p.reason = ${reason})`)
      : db.delete(points).where(and(eq(points.userId, userId), eq(points.reason, reason)));
  await db.batch([
    db.update(submissions).set({ grade, feedback, status: "reviewed", reviewed: at }).where(thisWork),
    bonus,
    ...(feedback && isNewText ? [message("📝")] : []),
    ...notice("reviewed"),
  ]);
  return json({ ok: true });
}
