import { and, desc, eq, gt, type SQL, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { enrollments, users } from "../db/schema";
import { timestamp } from "../shared/values";
import type { Member } from "./staff";
import { studentsOf } from "./students";

/** The students of this member with a running subscription, and what waits for the team at each. */
const newest = sql`(SELECT id FROM enrollments n WHERE n.user_id = ${users.id} AND n.status = 'active'
  ORDER BY n.id DESC LIMIT 1)`;
export const theirSubscription = and(eq(enrollments.id, newest), eq(enrollments.userId, users.id));
const isRunning = (member: Member) =>
  and(eq(users.status, "active"), gt(enrollments.end, timestamp()), studentsOf(member));
/** The own students of a trainer first, then the newest subscription. */
export const ownFirst = ({ userId }: Member) => [
  // the shared administrator has none: the database walks through the newest ones and need not sort all of them
  ...(userId ? [desc(sql`(COALESCE(${users.trainerId}, 0) = ${userId})`)] : []),
  desc(enrollments.id),
];

/** The subscriptions of a part of the running students, in this order. */
export function runningStudents(db: Database, member: Member, limit: number, offset = 0) {
  const ids = { id: enrollments.id };
  // a trainer's students have to be sorted; for the shared administrator the walk begins at the newest subscription and ends
  // with the last one shown (CROSS JOIN keeps the order of the tables)
  const students = member.userId
    ? db.select(ids).from(users).innerJoin(enrollments, theirSubscription).$dynamic()
    : db.select(ids).from(enrollments).crossJoin(users).$dynamic();
  return students
    .where(and(theirSubscription, isRunning(member)))
    .orderBy(...ownFirst(member))
    .limit(limit)
    .offset(offset);
}

// "users.…" is written out: in a query of one table Drizzle leaves the table out, and the inner table would be meant
export const nameOfTrainer = sql<string | null>`(SELECT t.name FROM users t WHERE t.id = users.trainer_id)`;
export const unreadQuestions = sql<number>`(SELECT COUNT(*) FROM messages m
  WHERE m.user_id = users.id AND m.sender = 'student' AND m.seen = 0)`;
/** Only the last version of a homework waits; every shadowing exercise counts for itself. */
export const waitingHomework = sql<number>`(SELECT COUNT(*) FROM submissions s JOIN assignments a ON a.id = s.assignment_id
  WHERE s.user_id = users.id AND s.status = 'submitted' AND (a.src = 'shadow' OR NOT EXISTS (SELECT 1 FROM submissions v
    WHERE v.user_id = s.user_id AND v.assignment_id = s.assignment_id AND v.id > s.id)))`;
export const nextSession = (condition: SQL) => sql<string | null>`(SELECT MIN(l.starts_at) FROM bookings b
  JOIN slots l ON l.id = b.slot_id WHERE b.user_id = users.id AND b.status = 'booked' AND ${condition})`;
