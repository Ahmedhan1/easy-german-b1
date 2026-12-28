import { and, desc, eq, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { type StudentApi, signedOut, studentOf } from "../api/context";
import type { Database } from "../db/client";
import { arcadeBest, arcadeRuns, points, users } from "../db/schema";
import { anything, flag, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { KeptFiles } from "../shared/kept-files";
import { countUse } from "../shared/rate-limit";
import { parseJson, timestamp, toInteger } from "../shared/values";
import { type Access, sessionsLeft } from "./access";
import { earnedPoints } from "./points";
import { isoWeek, studentDay } from "./rules";
import { gameBody, isClosed, openRunsQuery, ownRun } from "./runs";
import { judge, type StageKey, type StageScore } from "./stage-score";
import { enter } from "./visit";

/**
 * LIE OR DIE. Answers are judged here, never in the browser: key.json with the answers and explanations stays in the
 * private bucket.
 */
const GAME = "lieordie";
const BOARD_SIZE = 20;
const BOARD_ROWS = 200;
const POINTS_FROM_SCORE = 40;
const ATTEMPTS = 3;

interface Stage {
  id: string;
  level: number;
}
const files = new KeptFiles();
const stagesOf = async (uploads: R2Bucket): Promise<Stage[]> =>
  (await files.read<{ stages: Stage[] }>(uploads, `arcade/${GAME}/index.json`))?.stages ?? [];

interface StageRequest {
  access: Access;
  userId: number;
  stage: string;
}

/** A stage opens when the one before it was solved; the team may play all of them. */
export async function isStageOpen(db: Database, uploads: R2Bucket, { access, userId, stage }: StageRequest) {
  if (access.staff) return true;
  const stages = (await stagesOf(uploads)).filter(({ id }) => access.released[GAME]?.includes(id));
  const at = stages.findIndex(({ id }) => id === stage);
  const before = stages[at - 1];
  if (!before) return at === 0;
  const solved = await db
    .select({ best: arcadeBest.best })
    .from(arcadeBest)
    .where(and(eq(arcadeBest.userId, userId), eq(arcadeBest.game, GAME), eq(arcadeBest.chapter, before.id)));
  return solved.length > 0;
}

/** "Mona K.": the ranking shows no full names. */
function boardName(row: { firstName: string | null; lastName: string | null; name: string | null }): string {
  const words = (row.name ?? "").trim().split(/\s+/);
  const first = (row.firstName || row.name || "").trim().split(/\s+/)[0] || "–";
  const last = (row.lastName || words[1] || "").trim();
  return first + (last ? ` ${last[0]}.` : "");
}

const boardQuery = (db: Database, week: string, stages: string[]) => {
  const total = sql<number>`SUM(${arcadeBest.weekBest})`;
  const seconds = sql<number>`SUM(${arcadeBest.weekSecs})`;
  return db
    .select({
      userId: arcadeBest.userId,
      pts: total,
      n: sql<number>`COUNT(*)`,
      firstName: users.firstName,
      lastName: users.lastName,
      name: users.name,
    })
    .from(arcadeBest)
    .innerJoin(users, eq(users.id, arcadeBest.userId))
    .where(and(eq(arcadeBest.game, GAME), eq(arcadeBest.week, week), inArray(arcadeBest.chapter, stages)))
    .groupBy(arcadeBest.userId)
    .orderBy(desc(total), seconds)
    .limit(BOARD_ROWS);
};

/** GET /api/me/arcade/lod: the stages, the own results and the ranking of the week. */
export async function stageOverview(c: Context<StudentApi>): Promise<Response> {
  const visit = await enter(c, { day: studentDay(c.req.query("day")) });
  if (!visit) return signedOut();
  const { access, student } = visit;
  if (!access.open) return json({ ok: true, open: false });
  const { db } = c.var;
  const released = access.released[GAME] ?? [];
  const stages = (await stagesOf(c.env.UPLOADS)).filter(({ id }) => access.staff || released.includes(id));
  const level = toInteger(c.req.query("level"));
  const ranked = stages.filter((stage) => !level || Number(stage.level) === level).map(({ id }) => id);
  const week = isoWeek();
  const [results, openRuns, rows] = await db.batch([
    db
      .select()
      .from(arcadeBest)
      .where(and(eq(arcadeBest.userId, student.id), eq(arcadeBest.game, GAME))),
    openRunsQuery(db, student.id, GAME),
    boardQuery(db, week, ranked),
  ]);
  const best = Object.fromEntries(
    results.map((row) => [row.chapter, { best: row.best, secs: row.secs, week: row.week === week ? row.weekBest : 0 }]),
  );
  const isUnlocked = (index: number) => access.staff || index === 0 || Boolean(best[stages[index - 1]?.id ?? ""]);
  const place = rows.findIndex((row) => row.userId === student.id);
  const own = rows[place];
  return json({
    ok: true,
    open: true,
    staff: access.staff,
    games: access.games,
    paid: access.paid,
    mission: access.mission,
    left: sessionsLeft(access),
    daily: access.daily,
    reason: access.reason,
    stages,
    unlocked: stages.filter((_, index) => isUnlocked(index)).map(({ id }) => id),
    best,
    week,
    level,
    board: rows.slice(0, BOARD_SIZE).map((row, index) => ({
      rank: index + 1,
      name: boardName(row),
      pts: row.pts,
      n: row.n,
      me: row.userId === student.id,
    })),
    me: own ? { rank: place + 1, pts: own.pts, n: own.n } : null,
    runs: openRuns.map(({ id, chapter, status, updated }) => ({ id, chapter, status, updated })),
  });
}

type Run = typeof arcadeRuns.$inferSelect;

/**
 * Saves the judged answer. The run must still be as it was read: of two answers at the same moment, the second one is
 * judged again on the result of the first.
 */
async function saveScore(db: Database, run: Run, score: StageScore): Promise<boolean> {
  const at = timestamp();
  const unchanged = and(
    eq(arcadeRuns.id, run.id),
    sql`${arcadeRuns.srv} IS ${run.srv}`,
    eq(arcadeRuns.status, run.status),
  );
  const srv = JSON.stringify(score);
  const saveRun = (status: string) =>
    db.update(arcadeRuns).set({ srv, status, updated: at }).where(unchanged).returning({ id: arcadeRuns.id });
  const { final } = score;
  if (!final) return (await saveRun(run.status)).length > 0;

  const stillUnchanged = sql`EXISTS (SELECT 1 FROM ${arcadeRuns} WHERE ${unchanged})`;
  const week = isoWeek();
  const isNewWeek = sql`${arcadeBest.week} <> excluded.week`;
  const faster = (
    result: typeof arcadeBest.best | typeof arcadeBest.weekBest,
    seconds: typeof arcadeBest.secs | typeof arcadeBest.weekSecs,
  ) => {
    const better = sql.raw(`excluded.${result.name}`);
    const time = sql.raw(`excluded.${seconds.name}`);
    return sql`${better} > ${result} OR (${better} = ${result} AND ${time} < ${seconds})`;
  };
  const [, , saved] = await db.batch([
    db
      .insert(arcadeBest)
      // in the order of the columns of the table
      .select(
        sql`SELECT ${run.userId}, ${GAME}, ${run.chapter}, ${final.score}, ${final.secs}, ${week}, ${final.score}, ${final.secs}, ${at} WHERE ${stillUnchanged}`,
      )
      .onConflictDoUpdate({
        target: [arcadeBest.userId, arcadeBest.game, arcadeBest.chapter],
        set: {
          secs: sql`CASE WHEN ${faster(arcadeBest.best, arcadeBest.secs)} THEN excluded.secs ELSE ${arcadeBest.secs} END`,
          best: sql`MAX(${arcadeBest.best}, excluded.best)`,
          weekSecs: sql`CASE WHEN ${isNewWeek} OR ${faster(arcadeBest.weekBest, arcadeBest.weekSecs)} THEN excluded.week_secs ELSE ${arcadeBest.weekSecs} END`,
          weekBest: sql`CASE WHEN ${isNewWeek} THEN excluded.week_best ELSE MAX(${arcadeBest.weekBest}, excluded.week_best) END`,
          week: sql`excluded.week`,
          updated: sql`excluded.updated`,
        },
      }),
    db.insert(points).select(
      earnedPoints({
        userId: run.userId,
        points: Math.round(final.score / 10),
        reason: `arcade ${GAME} ${run.chapter}`,
        when: sql`${final.score} >= ${POINTS_FROM_SCORE} AND ${stillUnchanged}`,
      }),
    ),
    saveRun("completed"),
  ]);
  return saved.length > 0;
}

const answerFields = z.object({
  id: text(30),
  step: integer(-1),
  hints: integer(),
  reset: flag,
  stmt: text(20),
  answer: anything.transform((value) => String(value ?? "")),
});

/** POST /api/me/arcade/answer: judges one answer of a stage. */
export async function answerStage(c: Context<StudentApi>): Promise<Response> {
  const { db, session } = c.var;
  const body = await gameBody(c, 4000, answerFields);
  const runQuery = db
    .select()
    .from(arcadeRuns)
    .where(ownRun(body?.id ?? "", session.userId));
  const [accounts, [use], runs] = await db.batch([
    session.query,
    countUse(db, `arca:${session.userId}`, 600),
    runQuery,
  ]);
  if (!studentOf(c, accounts)) return signedOut();
  if ((use?.uses ?? 0) > 400) return failure("rate", 429);
  if (!body) return failure("too large", 413);
  let run = runs[0];
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    if (!run || run.game !== GAME) return failure("run", 404);
    if (isClosed(run)) return failure("closed", 409);
    const key = await files.read<StageKey>(c.env.UPLOADS, `arcade/${GAME}/${run.chapter}/key.json`);
    if (!key) return failure("stage", 404);
    const score = parseJson<StageScore>(run.srv) ?? {};
    const judged = judge(key, score, body);
    if ("refused" in judged) return failure(judged.refused, 400);
    if (!judged.changed || (await saveScore(db, run, score))) return json({ ok: true, ...judged.answer });
    [run] = await runQuery;
  }
  return failure("busy", 503);
}
