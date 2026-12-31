import { and, eq, gt, notExists, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import type { Database } from "../db/client";
import { assignments, submissions } from "../db/schema";

const newer = alias(submissions, "newer");
/** Handed in again: only the last version waits for a mark. Every shadowing exercise counts for itself. */
export const isLatestHandIn = (db: Database) =>
  or(
    eq(assignments.src, "shadow"),
    notExists(
      db
        .select({ one: sql`1` })
        .from(newer)
        .where(
          and(
            eq(newer.userId, submissions.userId),
            eq(newer.assignmentId, submissions.assignmentId),
            gt(newer.id, submissions.id),
          ),
        ),
    ),
  );
