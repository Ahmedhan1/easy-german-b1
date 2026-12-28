import { and, desc, eq, gt, type SQL, sql } from "drizzle-orm";
import { enrollments, users } from "../db/schema";
import { timestamp } from "../shared/values";
import type { Member } from "./staff";
import { studentsOf } from "./students";

/** The students of this member with a running subscription, and what waits for the team at each. */
const newest = sql`(SELECT id FROM enrollments n WHERE n.user_id = ${users.id} AND n.status = 'active'
  ORDER BY n.id DESC LIMIT 1)`;
export const theirSubscription = eq(enrollments.id, newest);
export const isRunning = (member: Member) =>
  and(eq(users.status, "active"), gt(enrollments.end, timestamp()), studentsOf(member));
/** The own students of a trainer first, then the newest subscription. */
export const ownFirst = ({ userId }: Member) => [
  desc(sql`(${userId} > 0 AND COALESCE(${users.trainerId}, 0) = ${userId})`),
  desc(enrollments.id),
];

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
