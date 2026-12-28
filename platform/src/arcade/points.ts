import { type SQL, sql } from "drizzle-orm";
import { users } from "../db/schema";
import { timestamp } from "../shared/values";

interface Earned {
  userId: number;
  points: number;
  reason: string;
  /** Checked at the moment of writing. */
  when: SQL;
}

/** A row for the table points, in the order of its columns; only students collect points. */
export const earnedPoints = ({ userId, points, reason, when }: Earned) =>
  sql`SELECT NULL, ${userId}, ${timestamp()}, ${points}, ${reason} WHERE EXISTS (SELECT 1 FROM ${users} WHERE ${users.id} = ${userId} AND ${users.role} = 'student') AND ${when}`;
