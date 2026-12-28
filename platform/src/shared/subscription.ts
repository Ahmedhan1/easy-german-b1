import { and, desc, eq } from "drizzle-orm";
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

/** Whether the end date and the days of grace after it have passed. */
export function hasEnded(end: string | null, access: string | undefined): boolean {
  const endsAt = Date.parse(end ?? "");
  if (!(endsAt < Date.now())) return false;
  const saved = parseJson<{ enforce_end?: boolean; grace_days?: unknown }>(access);
  const graceDays = Math.max(0, toInteger(saved?.grace_days, DEFAULT_GRACE_DAYS));
  return saved?.enforce_end !== false && endsAt + graceDays * DAY < Date.now();
}
