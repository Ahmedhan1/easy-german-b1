import { and, desc, eq, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { requireSubscription, studentVisit, subscriptionInUse } from "../access/visit";
import { bodyOf, type StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { officialResults } from "../db/schema";
import { anything, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { timestamp } from "../shared/values";

/** What a student tells us about an official exam (Goethe, telc, …), to compare it with our own exam. */
const INSTITUTES = ["goethe", "telc", "oesd", "testdaf", "other"];
const FIRST_DAY = "2015-01-01";
const DAY_MS = 86_400_000;
const MOST_RESULTS = 30;

const resultsQuery = (db: Database, userId: number) =>
  db
    .select({
      ...{ level: officialResults.level, inst: officialResults.inst, day: officialResults.day },
      ...{ score: officialResults.score, passed: officialResults.passed },
    })
    .from(officialResults)
    .where(eq(officialResults.userId, userId))
    .orderBy(desc(officialResults.day));

export async function officialExams(c: Context<StudentApi>) {
  const { rows, ...visit } = await studentVisit(c, { queries: [resultsQuery(c.var.db, c.var.session.userId)] });
  requireSubscription(visit);
  return json({ ok: true, items: rows[0] });
}

const resultSchema = z.object({
  level: text(4).transform((value) => value.toUpperCase()),
  inst: anything,
  day: text(20),
  score: anything,
  passed: anything,
  del: anything,
});
const isDay = (day: string) =>
  /^\d{4}-\d\d-\d\d$/.test(day) && day >= FIRST_DAY && Date.parse(day) <= Date.now() + DAY_MS;

export async function saveOfficialExam(c: Context<StudentApi>) {
  const { level, inst, day, score: sent, passed, del } = await bodyOf(c, 1000, resultSchema);
  const { db, session } = c.var;
  const { userId } = session;
  const visit = await studentVisit(c, { queries: [] });
  subscriptionInUse(c, visit);
  if (visit.student.role === "preview") return json({ ok: false }, 403);
  if (!isLevel(level) || !isDay(day)) return failure("date", 400);
  const results = resultsQuery(db, userId);
  if (del) {
    const isIt = and(
      eq(officialResults.userId, userId),
      eq(officialResults.level, level),
      eq(officialResults.day, day),
    );
    const [, items] = await db.batch([db.delete(officialResults).where(isIt), results]);
    return json({ ok: true, items });
  }
  const score = sent === "" || sent === null || sent === undefined ? null : Number(sent);
  const isScore = score === null || (Number.isInteger(score) && score >= 0 && score <= 100);
  if (!INSTITUTES.includes(String(inst)) || !isScore || typeof passed !== "boolean") return failure("fields", 400);
  const [stored, items] = await db.batch([
    db
      .insert(officialResults)
      .select(sql`
        SELECT ${userId}, ${level}, ${String(inst)}, ${day}, ${score}, ${passed ? 1 : 0}, ${timestamp()}
        WHERE (SELECT COUNT(*) FROM ${officialResults} WHERE user_id = ${userId}) < ${MOST_RESULTS}`)
      .onConflictDoUpdate({
        target: [officialResults.userId, officialResults.level, officialResults.day],
        set: {
          inst: sql`excluded.inst`,
          score: sql`excluded.score`,
          passed: sql`excluded.passed`,
          at: sql`excluded.at`,
        },
      })
      .returning({ day: officialResults.day }),
    results,
  ]);
  return stored.length ? json({ ok: true, items }) : failure("many", 400);
}
