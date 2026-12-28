import { and, asc, eq, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { users } from "../db/schema";
import { parseJson } from "../shared/values";

/** The trainers students can have, those with the fewest active students first. */
export const activeTrainersQuery = (db: Database) => {
  const students = sql<number>`(SELECT COUNT(*) FROM users s
    WHERE s.trainer_id = users.id AND s.role = 'student' AND s.status = 'active')`;
  return db
    .select({ id: users.id, name: users.name })
    .from(users)
    .where(and(eq(users.role, "trainer"), eq(users.status, "active")))
    .orderBy(students, asc(users.id));
};
type Trainers = Awaited<ReturnType<typeof activeTrainersQuery>>;

/** Helpers of the office have an account like a trainer, but no students. `permissions` is the setting with them. */
export function isHelper(permissions: string | undefined): (id: number) => boolean {
  const saved = parseJson<Record<string, string[] | undefined>>(permissions) ?? {};
  return (id) => saved[id]?.includes("staff_only") ?? false;
}

/**
 * The trainer of a package that is sold with one: the team's choice, else the one the student has, else the one with the
 * fewest students. The admin can change it later.
 */
export function trainerFor(trainers: Trainers, permissions: string | undefined, now: number | null, chosen: number) {
  if (chosen) return { id: chosen, isAutomatic: false };
  if (now && trainers.some(({ id }) => id === now)) return { id: now, isAutomatic: false };
  const isOffice = isHelper(permissions);
  const free = trainers.find(({ id }) => !isOffice(id));
  return free ? { id: free.id, isAutomatic: true } : null;
}
