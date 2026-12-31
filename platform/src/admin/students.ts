import { and, eq, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { users } from "../db/schema";
import { failure } from "../shared/http";
import type { Member } from "./staff";

export const seesEverybody = ({ can }: Member) => can("all_students") || can("assign_students");

/** The students this member of the team works with: a trainer has their own ones and those without an active trainer. */
export function studentsOf(member: Member) {
  const { userId } = member;
  const isStudent = eq(users.role, "student");
  if (seesEverybody(member)) return isStudent;
  const isFree = sql`(${users.trainerId} IS NULL OR ${users.trainerId} NOT IN
    (SELECT t.id FROM users t WHERE t.role = 'trainer' AND t.status = 'active'))`;
  return and(isStudent, sql`(${users.trainerId} = ${userId} OR ${isFree})`);
}

export async function mayWorkWith(db: Database, member: Member, userId: number): Promise<boolean> {
  const own = and(eq(users.id, userId), studentsOf(member));
  return (await db.select({ id: users.id }).from(users).where(own)).length > 0;
}

export const notYours = () => failure("هذا الطالب ليس من طلابك", 403);
