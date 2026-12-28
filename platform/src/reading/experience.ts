import { and, eq, gte, lt, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { points, xpEvents } from "../db/schema";
import { timestamp } from "../shared/values";

const DAY = 86_400_000;
const LONGEST_STREAK_DAYS = 400;
const DAY_EVENT = "day:";

/** The event that a day counts for the streak. */
export const dayEvent = (day: string) => `${DAY_EVENT}${day}`;

const dayBefore = (days: number) => new Date(Date.now() - days * DAY).toISOString().slice(0, 10);

export const streakQuery = (db: Database, userId: number) =>
  db
    .select({ event: xpEvents.ev })
    .from(xpEvents)
    .where(
      and(
        eq(xpEvents.userId, userId),
        gte(xpEvents.ev, dayEvent(dayBefore(LONGEST_STREAK_DAYS))),
        lt(xpEvents.ev, "day;"),
      ),
    );

/** Days in a row up to today; until something is done today, up to yesterday. */
export function streakOf(rows: readonly { event: string }[]): number {
  const days = new Set(rows.map(({ event }) => event));
  const first = days.has(dayEvent(dayBefore(0))) ? 0 : 1;
  let length = 0;
  while (days.has(dayEvent(dayBefore(first + length)))) length++;
  return length;
}

interface Award {
  event: string;
  points: number;
  reason: string;
}

/** The queries that give points for an event once, however often it is reported; the second one answers what was new. */
export const awardQueries = (db: Database, userId: number, { event, points: value, reason }: Award) =>
  [
    db
      .insert(points)
      .select(
        sql`SELECT NULL, ${userId}, ${timestamp()}, ${value}, ${reason} WHERE NOT EXISTS (SELECT 1 FROM ${xpEvents} WHERE ${xpEvents.userId} = ${userId} AND ${xpEvents.ev} = ${event})`,
      ),
    db
      .insert(xpEvents)
      .values({ userId, ev: event, pts: value, created: timestamp() })
      .onConflictDoNothing()
      .returning({ points: xpEvents.pts }),
  ] as const;
