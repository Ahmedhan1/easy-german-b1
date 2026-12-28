import { and, desc, eq, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { enrollments } from "../db/schema";
import { parseJson, toInteger } from "./values";

const DAY = 86_400_000;
const DEFAULT_GRACE_DAYS = 7;

/** The settings row that says whether, and how many days after its end, a subscription closes. */
export const ACCESS_SETTING = "access";

/** The running subscription of an account; the newest one counts. */
export const subscriptionQuery = (db: Database, userId: number) =>
  db
    .select()
    .from(enrollments)
    .where(and(eq(enrollments.userId, userId), eq(enrollments.status, "active")))
    .orderBy(desc(enrollments.id))
    .limit(1);

/** The last moment of a subscription with its days of grace; null when it has no end or the team set no limit. */
export function lastMoment(end: string | null, access: string | undefined): number | null {
  const endsAt = Date.parse(end ?? "");
  if (Number.isNaN(endsAt)) return null;
  const saved = parseJson<{ enforce_end?: boolean; grace_days?: unknown }>(access);
  const graceDays = Math.max(0, toInteger(saved?.grace_days, DEFAULT_GRACE_DAYS));
  return saved?.enforce_end === false ? null : endsAt + graceDays * DAY;
}

/** The same once the end date has passed; null before. */
export const graceUntil = (end: string | null, access: string | undefined): number | null =>
  Date.parse(end ?? "") < Date.now() ? lastMoment(end, access) : null;

/** The level the student is at; the first one of the subscription when none is set. */
export const currentLevelOf = ({
  currentLevel,
  levels,
}: Pick<typeof enrollments.$inferSelect, "currentLevel" | "levels">) =>
  currentLevel || parseJson<string[]>(levels)?.[0];

/** The same inside a query, before the subscription itself is known. */
export const currentLevelQuery = (userId: number) =>
  sql`(SELECT COALESCE(NULLIF(e.current_level, ''), json_extract(e.levels, '$[0]')) FROM ${enrollments} e
    WHERE e.user_id = ${userId} AND e.status = 'active' ORDER BY e.id DESC LIMIT 1)`;

/** Whether the end date and the days of grace after it have passed. */
export function hasEnded(end: string | null, access: string | undefined): boolean {
  const until = graceUntil(end, access);
  return until !== null && until < Date.now();
}
