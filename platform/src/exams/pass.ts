import { eq, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { certificates, enrollments, points, users } from "../db/schema";
import { isLevel, type Level } from "../shared/levels";
import { secretLetters } from "../shared/random";
import { parseJson, timestamp } from "../shared/values";

const POINTS = 50;
const PASS_ON_AVERAGE = 60;
const PASS_IN_EACH_PART = 40;

/** Percent for each part of an exam. */
export type Detail = Record<string, number>;

export const average = (marks: number[]) => Math.round(marks.reduce((sum, mark) => sum + mark, 0) / marks.length);

export function resultOf(detail: Detail) {
  const marks = Object.values(detail);
  const score = average(marks);
  return { score, isPassed: score >= PASS_ON_AVERAGE && marks.every((mark) => mark >= PASS_IN_EACH_PART) };
}

/** Certificates are checked with their number alone, so nobody may guess one. */
export const certificateNumber = (kind: string) => `DD-${kind}-${secretLetters(5)}-${secretLetters(5)}`;

interface Pass {
  cert: string;
  student: typeof users.$inferSelect;
  subscription: typeof enrollments.$inferSelect | undefined;
  level: Level;
  score: number;
  detail: Detail;
}
/** The certificate, the points and the next level of the plan: all or nothing, together with the result. */
export function passQueries(db: Database, { cert, student, subscription, level, score, detail }: Pass) {
  const at = timestamp();
  const [firstName = "", ...others] = student.name.split(" ");
  const ofTwentyFive = Object.fromEntries(
    Object.entries(detail).map(([part, mark]) => [part, Math.round(mark * 25) / 100]),
  );
  const levels = parseJson<unknown[]>(subscription?.levels) ?? [];
  const next = levels[levels.indexOf(level) + 1];
  return [
    db.insert(certificates).values({
      ...{ id: cert, userId: student.id, level, name: student.name, score, issued: at, type: "exam" },
      detail: JSON.stringify({ points: ofTwentyFive, exam_date: at, place: "Online" }),
      firstName: student.firstName || firstName,
      lastName: student.lastName || others.join(" "),
      birthDate: student.birthDate || null,
      birthPlace: student.birthPlace || null,
    }),
    db.insert(points).select(sql`
      SELECT NULL, id, ${at}, ${POINTS}, ${`exam ${level}`} FROM ${users} WHERE id = ${student.id} AND role = 'student'`),
    ...(subscription && isLevel(next) && subscription.currentLevel === level
      ? [db.update(enrollments).set({ currentLevel: next }).where(eq(enrollments.id, subscription.id))]
      : []),
  ] as const;
}
