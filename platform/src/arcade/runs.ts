import { and, desc, eq, inArray, lt, type SQL, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf, type StudentApi, signedOut, studentOf } from "../api/context";
import type { Database } from "../db/client";
import { arcadeDaily, arcadeRuns, arcadeTrial } from "../db/schema";
import { actionKey, anything, flag, integer, isActionKey, text } from "../shared/fields";
import { BadInput, failure, json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { clamp, parseJson, timestamp, toInteger } from "../shared/values";
import { type Access, admission, sessionsLeft } from "./access";
import { isStageOpen } from "./lie-or-die";
import { studentDay } from "./rules";
import { enter } from "./visit";

type Run = typeof arcadeRuns.$inferSelect;

const HOUR_MS = 3_600_000;
const RUNS_SHOWN = 30;
const MAX_TRIAL_HOURS = 72;
const DEFAULT_TRIAL_HOURS = 24;
const MAX_SAVED_STATE = 16_000;
const OPEN = ["active", "paused"];
const CLOSED = ["completed", "abandoned"];

export const isClosed = (run: { status: string }) => CLOSED.includes(run.status);

const runView = ({ userId: _, idem: __, state, srv, ...run }: Run) => ({
  ...run,
  state: parseJson(state),
  srv: parseJson(srv),
});

/** The runs of a player that were begun and not finished, the latest first. */
export const openRunsQuery = (db: Database, userId: number, game: string, chapter?: string) =>
  db
    .select()
    .from(arcadeRuns)
    .where(
      and(
        eq(arcadeRuns.userId, userId),
        eq(arcadeRuns.game, game),
        chapter === undefined ? undefined : eq(arcadeRuns.chapter, chapter),
        inArray(arcadeRuns.status, OPEN),
      ),
    )
    .orderBy(desc(arcadeRuns.updated))
    .limit(10);

/** One run, if it belongs to this account. */
export const ownRun = (id: string, userId: number): SQL | undefined =>
  and(eq(arcadeRuns.id, id), eq(arcadeRuns.userId, userId));

/** GET /api/me/arcade: what this account may play, and its latest runs. */
export async function overview(c: Context<StudentApi>): Promise<Response> {
  const visit = await enter(c, { day: studentDay(c.req.query("day")) });
  if (!visit) return signedOut();
  const { access, student } = visit;
  if (!access.open) return json({ ok: true, arcade: { open: false } });
  const runs = await c.var.db
    .select()
    .from(arcadeRuns)
    .where(eq(arcadeRuns.userId, student.id))
    .orderBy(desc(arcadeRuns.updated))
    .limit(RUNS_SHOWN);
  return json({ ok: true, arcade: { ...access, left: sessionsLeft(access), runs: runs.map(runView) } });
}

/** POST /api/me/arcade/trial: the free chapter, once per account: the row is never deleted. */
export async function startTrial(c: Context<StudentApi>): Promise<Response> {
  const visit = await enter(c, { limit: { name: "arct", max: 10, seconds: 3600 } });
  if (!visit) return signedOut();
  const { access, rules, student, limited } = visit;
  if (limited) return failure("rate", 429);
  if (!access.open) return failure("closed", 403);
  if (access.paid) return failure("paid", 409);
  const { game, chapter } = rules.demo;
  const hours = clamp(toInteger(rules.demo.hours, DEFAULT_TRIAL_HOURS), 1, MAX_TRIAL_HOURS);
  const started = new Date();
  const expires = new Date(started.getTime() + hours * HOUR_MS).toISOString();
  const saved = await c.var.db
    .insert(arcadeTrial)
    .values({ userId: student.id, game, chapter, started: started.toISOString(), expires })
    .onConflictDoNothing()
    .returning();
  return saved.length ? json({ ok: true, trial: { game, chapter, expires, active: true } }) : failure("used", 409);
}

const startFields = z.object({ game: text(20), chapter: text(20), idem: actionKey, day: anything, fresh: flag });

interface NewRun {
  userId: number;
  game: string;
  chapter: string;
  idem: string;
  kind: string;
  /** The unfinished run this one replaces. */
  replaces: Run | undefined;
}

/**
 * Saves a new run and, for a subscriber, takes one of the sessions of the day. All in one transaction: two requests at
 * the same moment can never both take the last session, and no session is taken without a run.
 */
async function createRun(db: Database, access: Access, { replaces, ...run }: NewRun): Promise<Run | undefined> {
  const id = `r${crypto.randomUUID().replace(/-/g, "").slice(0, 20)}`;
  const at = timestamp();
  const { userId, game, chapter, idem, kind } = run;
  const values = { id, userId, game, chapter, day: access.day, kind, status: "active", created: at, updated: at, idem };
  if (kind !== "paid") {
    return (await db.insert(arcadeRuns).values(values).onConflictDoNothing().returning())[0];
  }
  const { day } = access;
  const ofToday = and(eq(arcadeDaily.userId, userId), eq(arcadeDaily.day, day));
  const sessionLeft = sql`EXISTS (SELECT 1 FROM ${arcadeDaily} WHERE ${ofToday} AND ${arcadeDaily.used} < ${arcadeDaily.allowance})`;
  const wasSaved = sql`EXISTS (SELECT 1 FROM ${arcadeRuns} WHERE ${arcadeRuns.id} = ${id})`;
  const [, saved] = await db.batch([
    db
      .insert(arcadeDaily)
      .values({ userId, day, allowance: access.daily, used: 0, plan: access.tier, updated: at })
      .onConflictDoNothing(),
    db
      .insert(arcadeRuns)
      // in the order of the columns of the table
      .select(
        sql`SELECT ${id}, ${userId}, ${game}, ${chapter}, ${day}, ${kind}, 'active', ${at}, ${at}, 0, NULL, ${idem}, NULL WHERE ${sessionLeft}`,
      )
      .onConflictDoNothing()
      .returning(),
    db
      .update(arcadeDaily)
      .set({ used: sql`${arcadeDaily.used} + 1`, updated: at })
      .where(and(ofToday, wasSaved)),
    db
      .update(arcadeRuns)
      .set({ status: "abandoned", updated: at })
      .where(and(eq(arcadeRuns.id, replaces?.id ?? ""), wasSaved)),
  ]);
  return saved[0];
}

/** POST /api/me/arcade/start: begins a chapter, or goes on with the run that is already open. */
export async function startRun(c: Context<StudentApi>): Promise<Response> {
  const { game, chapter, idem, day, fresh } = await bodyOf(c, 1000, startFields);
  const visit = await enter(c, { day: studentDay(day), limit: { name: "arcs", max: 30, seconds: 600 } });
  if (!visit) return signedOut();
  const { access, student, limited } = visit;
  if (limited) return failure("rate", 429);
  if (!isActionKey(idem)) return failure("idem", 400);
  const kind = admission(access, game, chapter);
  if (!kind) return failure(access.open ? access.reason || "locked" : "closed", 403);
  const { db } = c.var;
  if (game === "lieordie" && !(await isStageOpen(db, c.env.UPLOADS, { access, userId: student.id, stage: chapter }))) {
    return failure("order", 403);
  }

  const sameRequest = db
    .select()
    .from(arcadeRuns)
    .where(and(eq(arcadeRuns.userId, student.id), eq(arcadeRuns.idem, idem)));
  const [[same], [open]] = await db.batch([sameRequest, openRunsQuery(db, student.id, game, chapter)]);
  // an unfinished run of this chapter is continued, never charged again
  const going = same ?? (fresh ? undefined : open);
  if (going) return json({ ok: true, run: runView(going), resumed: true });
  if (kind === "paid" && !access.mission?.done) {
    return json({ ok: false, error: "mission", mission: access.mission }, 403);
  }
  const run = await createRun(db, access, { userId: student.id, game, chapter, idem, kind, replaces: open });
  if (run) return json({ ok: true, run: runView(run) });
  const [twin] = await sameRequest;
  if (twin) return json({ ok: true, run: runView(twin), resumed: true });
  return json({ ok: false, error: "limit", daily: access.daily }, 429);
}

const saveFields = z.object({ id: text(30), ver: integer(), state: anything, status: anything });

/** The fields of an action during a game; anything unreadable is answered like a request that is too large. */
export async function gameBody<T extends z.ZodType>(c: Context, maxLength: number, schema: T) {
  try {
    return await bodyOf(c, maxLength, schema);
  } catch (error) {
    if (error instanceof BadInput) return null;
    throw error;
  }
}

/** POST /api/me/arcade/save: a checkpoint. It only replaces an older one, so a second device never goes back. */
export async function saveRun(c: Context<StudentApi>): Promise<Response> {
  const { db, session } = c.var;
  const body = await gameBody(c, 24_000, saveFields);
  const mine = ownRun(body?.id ?? "", session.userId);
  const [accounts, [use], [run]] = await db.batch([
    session.query,
    countUse(db, `arcv:${session.userId}`, 600),
    db.select().from(arcadeRuns).where(mine),
  ]);
  if (!studentOf(c, accounts)) return signedOut();
  if ((use?.uses ?? 0) > 120) return failure("rate", 429);
  if (!body) return failure("too large", 413);
  if (!run) return failure("run", 404);
  if (isClosed(run)) return json({ ok: false, error: "closed", run: runView(run) }, 409);
  const { ver } = body;
  const state = JSON.stringify(body.state ?? null);
  if (state.length > MAX_SAVED_STATE) return failure("too large", 413);
  const status = ["active", "paused", "completed"].find((name) => name === body.status) ?? "active";
  const saved = await db
    .update(arcadeRuns)
    .set({ state, ver, status, updated: timestamp() })
    .where(and(mine, lt(arcadeRuns.ver, ver)))
    .returning({ id: arcadeRuns.id });
  if (saved.length) return json({ ok: true, ver });
  const [newer] = await db.select().from(arcadeRuns).where(mine);
  return json({ ok: false, error: "stale", run: runView(newer ?? run) }, 409);
}
