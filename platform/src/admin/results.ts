import { and, desc, eq, isNotNull, ne, sql } from "drizzle-orm";
import type { Context } from "hono";
import { assistantMark, PASS_MARK } from "../course/homework";
import { assignments, exams, officialResults, submissions, users } from "../db/schema";
import { json } from "../shared/http";
import { LEVELS } from "../shared/levels";
import type { AdminApi } from "./staff";

/** Do our own marks fit? Compared with official exams, and those of the assistant with those of the trainers. */
const RESULTS_READ = 2000;
const RESULTS_SHOWN = 200;
const MARKS_READ = 1000;
/** Among so many of the newest hand-ins: without a limit the search reads all of them when few were marked twice. */
const HAND_INS_SEARCHED = 20_000;
/** Points between two marks that still mean the same, and that mean something else. */
const NEAR = 10;
const FAR = 20;

const average = (values: number[]) =>
  values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null;

export async function examResults(c: Context<AdminApi>) {
  const { db } = c.var;
  /** The best level exam here up to the day of the official one. */
  const here = (value: ReturnType<typeof sql>) => sql<number | null>`(SELECT MAX(${value}) FROM ${exams} e
    WHERE e.user_id = ${officialResults.userId} AND e.level = ${officialResults.level}
      AND substr(e.created, 1, 10) <= ${officialResults.day})`;
  const [results, marked] = await db.batch([
    db
      .select({
        ...{ level: officialResults.level, inst: officialResults.inst, day: officialResults.day },
        ...{ score: officialResults.score, passed: officialResults.passed, uid: users.id, name: users.name },
        here: here(sql`e.score`).as("here"),
        hp: here(sql`e.passed = 1`).as("hp"),
      })
      .from(officialResults)
      .innerJoin(users, and(eq(users.id, officialResults.userId), eq(users.role, "student")))
      .orderBy(desc(officialResults.day))
      .limit(RESULTS_READ),
    db
      .select({ level: assignments.level, grade: submissions.grade, review: submissions.ai })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .innerJoin(users, and(eq(users.id, submissions.userId), eq(users.role, "student")))
      .where(
        and(
          sql`${submissions.id} > (SELECT COALESCE(MAX(id), 0) FROM submissions) - ${HAND_INS_SEARCHED}`,
          ...[isNotNull(submissions.grade), isNotNull(submissions.ai), ne(submissions.ai, "")],
        ),
      )
      .orderBy(desc(submissions.id))
      .limit(MARKS_READ),
  ]);
  const levels = LEVELS.map((level) => {
    const ofLevel = results.filter((result) => result.level === level);
    const both = ofLevel.flatMap(({ score, here: own }) => (score === null || own === null ? [] : [{ score, own }]));
    const passedHere = ofLevel.filter(({ hp }) => hp === 1);
    return {
      ...{ level, n: ofLevel.length, passed: ofLevel.filter(({ passed }) => passed).length, both: both.length },
      ...{ there: average(both.map(({ score }) => score)), here: average(both.map(({ own }) => own)) },
      ...{ hp: passedHere.length, hpp: passedHere.filter(({ passed }) => passed).length },
    };
  });
  const pairs = marked.flatMap(({ level, grade, review }) => {
    const mark = assistantMark(review);
    return mark === null || grade === null ? [] : [{ level, grade, mark }];
  });
  const marks = LEVELS.map((level) => {
    const ofLevel = pairs.filter((pair) => pair.level === level);
    const differences = ofLevel.map(({ grade, mark }) => grade - mark);
    const howMany = (isIt: (difference: number) => boolean) => differences.filter(isIt).length;
    return {
      ...{ level, n: ofLevel.length, same: howMany((difference) => difference === 0) },
      near: howMany((difference) => Math.abs(difference) <= NEAR),
      far: howMany((difference) => Math.abs(difference) > FAR),
      diff: average(differences) ?? 0,
      pass: ofLevel.filter(({ grade, mark }) => grade >= PASS_MARK === mark >= PASS_MARK).length,
    };
  });
  const hasAny = ({ n }: { n: number }) => n > 0;
  return json({
    ok: true,
    ...{ levels: levels.filter(hasAny), items: results.slice(0, RESULTS_SHOWN), marks: marks.filter(hasAny) },
  });
}
