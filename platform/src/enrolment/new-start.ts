import { and, eq, inArray, sql } from "drizzle-orm";
import { courseIndex } from "../course/lessons";
import { restartedAt } from "../course/state";
import type { Database } from "../db/client";
import { courseCycles, courseOverride, courseProgress, learnProgress } from "../db/schema";
import { fieldsOf, type Progress, summaryOf, takeLevel } from "../progress/merge";
import type { Level } from "../shared/levels";
import { parseJson, timestamp } from "../shared/values";

interface NewStart {
  userId: number;
  licKey: string | null;
  levels: readonly Level[];
  isChild: boolean;
  /** Who decided it. */
  by: string;
}

/**
 * A level from its first day again. Nothing is deleted: lesson marks and the ticks of the plan move into course_cycles,
 * hand-ins, exams and tries stay where they are, and only what comes after `since` counts for the course. Returns the
 * levels that had any work, and the changes, for the batch that also starts the subscription.
 */
export async function newStart(
  db: Database,
  assets: Fetcher,
  { userId, licKey, levels, isChild, by }: NewStart,
): Promise<{ levels: Level[]; changes: ReturnType<typeof changesFor> | [] }> {
  const ofLevels = <T extends typeof courseProgress | typeof courseOverride>(table: T) =>
    and(eq(table.userId, userId), inArray(table.level, [...levels]));
  const since = restartedAt(userId, sql`l.value`);
  const [marks, overrides, counts, [saved]] = await db.batch([
    db.select().from(courseProgress).where(ofLevels(courseProgress)),
    db.select().from(courseOverride).where(ofLevels(courseOverride)),
    db
      .select({
        level: sql<string>`l.value`.as("level"),
        homework: sql<number>`(SELECT COUNT(*) FROM submissions s JOIN assignments a ON a.id = s.assignment_id
          WHERE s.user_id = ${userId} AND a.level = l.value AND s.created > ${since})`.as("homework"),
        exams: sql<number>`(SELECT COUNT(*) FROM exams e
          WHERE e.user_id = ${userId} AND e.level = l.value AND e.created > ${since})`.as("exams"),
      })
      .from(sql`json_each(${JSON.stringify(levels)}) l`),
    db.select({ data: learnProgress.data }).from(learnProgress).where(eq(learnProgress.userId, userId)),
  ]);
  const index = await courseIndex(assets);
  let progress: Progress = fieldsOf(parseJson(saved?.data));
  const cycles: { level: Level; data: object }[] = [];
  for (const level of levels) {
    const { kept, taken } = takeLevel(progress, index, level, isChild);
    progress = kept;
    const count = counts.find((row) => row.level === level);
    const lessons = marks.filter((row) => row.level === level);
    if (!lessons.length && !count?.homework && !count?.exams && !Object.keys(taken).length) continue;
    const { userId: _, level: __, ...override } = overrides.find((row) => row.level === level) ?? {};
    const data = {
      cp: lessons.map(({ k, item, best, tries, passed, last }) => ({ k, item, best, tries, passed, last })),
      ov: "at" in override ? override : null,
      learn: taken,
      hw: count?.homework ?? 0,
      ex: count?.exams ?? 0,
    };
    cycles.push({ level, data });
  }
  if (!cycles.length) return { levels: [], changes: [] };
  return {
    levels: cycles.map(({ level }) => level),
    changes: changesFor(db, { userId, licKey, by }, cycles, progress),
  };
}

function changesFor(
  db: Database,
  { userId, licKey, by }: Pick<NewStart, "userId" | "licKey" | "by">,
  cycles: { level: Level; data: object }[],
  progress: Progress,
) {
  const since = timestamp();
  const levels = cycles.map(({ level }) => level);
  // a browser that still holds the old marks is told to drop them, and does not bring them back
  const rst = { ...fieldsOf(progress.rst), ...Object.fromEntries(levels.map((level) => [level, since])) };
  const kept = { ...progress, rst };
  const row = { data: JSON.stringify(kept), summary: JSON.stringify(summaryOf(kept)), updated: Date.now() };
  return [
    db
      .insert(courseCycles)
      .values(cycles.map(({ level, data }) => ({ userId, level, since, by, licKey, data: JSON.stringify(data) }))),
    db.delete(courseProgress).where(and(eq(courseProgress.userId, userId), inArray(courseProgress.level, levels))),
    db.delete(courseOverride).where(and(eq(courseOverride.userId, userId), inArray(courseOverride.level, levels))),
    db
      .insert(learnProgress)
      .values({ userId, ...row })
      .onConflictDoUpdate({ target: learnProgress.userId, set: row }),
  ] as const;
}
