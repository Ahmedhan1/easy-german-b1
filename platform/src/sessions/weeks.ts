import { and, asc, eq, gte, sql } from "drizzle-orm";
import type { CourseState } from "../course/state";
import type { Database } from "../db/client";
import { bookings, enrollments, slots } from "../db/schema";
import { clamp, toInteger } from "../shared/values";

/** The booked course sessions of a level since the subscription began, without Train to Hire. */
export const bookedSessionsQuery = (db: Database, userId: number, level: Parameters<typeof sql>[1]) =>
  db
    .select({ id: slots.id, week: slots.week })
    .from(bookings)
    .innerJoin(slots, eq(slots.id, bookings.slotId))
    .where(
      and(
        eq(bookings.userId, userId),
        eq(bookings.status, "booked"),
        eq(slots.kind, "session"),
        sql`(${slots.level} IS NULL OR ${slots.level} = '' OR ${slots.level} = ${level})`,
        gte(
          slots.startsAt,
          sql`(SELECT start FROM ${enrollments} WHERE user_id = ${userId} AND status = 'active' ORDER BY id DESC LIMIT 1)`,
        ),
      ),
    )
    .orderBy(asc(slots.startsAt), asc(slots.id));

/** The week each booked session belongs to: its own, or else the n-th session to week n. */
export const weeksOfSessions = (booked: readonly { id: number; week: number | null }[]) =>
  new Map(booked.map(({ id, week }, index) => [id, week ? toInteger(week) : index + 1]));

export interface WeekGate {
  isOpen: boolean;
  week?: number | null;
  miss?: CourseState["weeks"][number]["miss"];
}
/** A session of a week of the course opens once that week is complete. */
export function weekGate(course: CourseState | null, wanted: number | null): WeekGate {
  if (!course?.gate || course.free) return { isOpen: true };
  const week = course.weeks[clamp(wanted || 1, 1, course.n) - 1];
  if (!week) return { isOpen: false, week: wanted, miss: [] };
  return week.done ? { isOpen: true, week: week.w } : { isOpen: false, week: week.w, miss: week.miss };
}
/** The same as it is sent. */
export const gateAnswer = ({ isOpen, week, miss }: WeekGate) => ({
  ok: isOpen,
  ...(week !== undefined && { w: week }),
  ...(miss && { miss }),
});
