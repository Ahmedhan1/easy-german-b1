import { and, eq, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf, type StudentApi, signedOut, studentOf } from "../../api/context";
import type { Database } from "../../db/client";
import { arcadeRuns, l60Log, l60State, lifeLog, lifeState, points } from "../../db/schema";
import { actionKey, anything, isActionKey, text } from "../../shared/fields";
import { failure, json } from "../../shared/http";
import { KeptFiles } from "../../shared/kept-files";
import { parseJson, timestamp } from "../../shared/values";
import { admission, sessionsLeft } from "../access";
import { earnedPoints } from "../points";
import { studentDay } from "../rules";
import { gameBody, openRunsQuery } from "../runs";
import { enter } from "../visit";
import { difference, isLevel, newLife } from "./life";
import { ACTIONS, play } from "./play";
import { fromStored, isTooFast, stored, type Trail, wasPlayed, withStep } from "./trail";
import type { Episode, Life, StoryGame } from "./types";

const ATTEMPTS = 3;
const EPISODE_POINTS = 10;
const SPEEDS = [0.8, 0.9, 1];

/** Each game has its own tables, with the same columns. */
const TABLES: Record<StoryGame, { state: typeof lifeState; log: typeof lifeLog }> = {
  germanlife: { state: lifeState, log: lifeLog },
  last60: { state: l60State as unknown as typeof lifeState, log: l60Log as unknown as typeof lifeLog },
};
const EPISODE_NAMES: Record<StoryGame, RegExp> = { germanlife: /^s\d\de\d\d$/, last60: /^c\d\d$/ };
const storyGame = (value: unknown): StoryGame => (value === "last60" ? "last60" : "germanlife");
const game = anything.transform(storyGame);

const files = new KeptFiles();
const episodesOf = async (uploads: R2Bucket, name: StoryGame) =>
  (await files.read<{ episodes: { id: string }[] }>(uploads, `arcade/${name}/index.json`))?.episodes ?? [];
const readEpisode = async (uploads: R2Bucket, name: StoryGame, id: string) =>
  EPISODE_NAMES[name].test(id) ? files.read<Episode>(uploads, `arcade/${name}/${id}/episode.json`) : null;

interface SavedLife {
  ver: number;
  life: Life;
  trail: Trail;
}
const lifeQuery = (db: Database, name: StoryGame, userId: number) => {
  const { state } = TABLES[name];
  return db.select({ ver: state.ver, state: state.state }).from(state).where(eq(state.userId, userId));
};
function savedLife([row]: { ver: number; state: string }[]): SavedLife | null {
  const saved = fromStored(parseJson<Life>(row?.state));
  return row && saved ? { ver: row.ver, ...saved } : null;
}

interface Player {
  db: Database;
  uploads: R2Bucket;
  name: StoryGame;
  userId: number;
  level: string;
}

/** Begins the life of a new player, with what the first episode gives them. */
async function beginLife({ db, uploads, name, userId, level }: Player, fallback?: Episode): Promise<SavedLife | null> {
  const [first] = await episodesOf(uploads, name);
  const episode = (first && (await readEpisode(uploads, name, first.id))) || fallback;
  const state = JSON.stringify(newLife({ userId, game: name, start: episode?.start, level }));
  const values = { userId, ver: 0, state, updated: timestamp() };
  await db.insert(TABLES[name].state).values(values).onConflictDoNothing();
  return savedLife(await lifeQuery(db, name, userId));
}

/** GET /api/me/arcade/life: the episodes and the player's life. */
export async function storyOverview(c: Context<StudentApi>): Promise<Response> {
  const { db, session } = c.var;
  const name = storyGame(c.req.query("game"));
  const queries = [lifeQuery(db, name, session.userId), openRunsQuery(db, session.userId, name)] as const;
  const visit = await enter(c, { day: studentDay(c.req.query("day")), queries });
  if (!visit) return signedOut();
  const { access } = visit;
  if (!access.open) return json({ ok: true, open: false });
  const [lives, openRuns] = visit.rows;
  const all = await episodesOf(c.env.UPLOADS, name);
  const saved = savedLife(lives);
  const episodes = all.filter(({ id }) => access.staff || access.released[name]?.includes(id));
  const isDone = (id: string | undefined) => Boolean(id && saved?.life.ep[id]?.done);
  const { trial } = access;
  const onTrial = Boolean(trial && "active" in trial && trial.active && trial.game === name);
  return json({
    ok: true,
    open: true,
    game: name,
    staff: access.staff,
    may: access.staff || access.games.includes(name) || onTrial,
    paid: access.paid,
    mission: access.mission,
    left: sessionsLeft(access),
    daily: access.daily,
    reason: access.reason,
    episodes,
    unlocked: episodes
      .filter((_, index) => access.staff || index === 0 || isDone(episodes[index - 1]?.id))
      .map(({ id }) => id),
    state: saved?.life ?? null,
    ver: saved?.ver ?? 0,
    runs: openRuns.map(({ id, chapter, status, updated }) => ({ id, chapter, status, updated })),
  });
}

const actionFields = z.object({
  game,
  ep: text(10),
  act: text(10),
  // typed answers are longer than the names of places and options
  id: text(160),
  at: text(30),
  idem: actionKey,
  level: text(10),
  late: anything,
});

interface PlayedAction {
  name: StoryGame;
  userId: number;
  idem: string;
  episode: string;
  beat: string;
  /** such as "decide:b" */
  act: string;
  before: SavedLife;
  life: Life;
  changes: Record<string, unknown>;
  /** The run this action completes. */
  completes?: string;
}

/**
 * Writes the new life together with the step that marks the action as done. Everything depends on the version the life was
 * read in: when another request was faster, nothing at all is written and the action is played again.
 */
async function savePlayed(db: Database, played: PlayedAction): Promise<boolean> {
  const { name, userId, idem, before, episode, completes } = played;
  const { state, log } = TABLES[name];
  const at = timestamp();
  const mine = and(eq(state.userId, userId), eq(state.ver, before.ver));
  const unchanged = sql`EXISTS (SELECT 1 FROM ${state} WHERE ${mine})`;
  const step = { k: idem, ep: episode, beat: played.beat, act: played.act, delta: played.changes, at };
  const { trail, toLog } = withStep(before.trail, step, Boolean(completes));
  const save = db
    .update(state)
    .set({ state: stored(played.life, trail), ver: before.ver + 1, updated: at })
    .where(mine)
    .returning({ ver: state.ver });
  if (!toLog.length) return (await save).length > 0;
  const entry = db
    .insert(log)
    // in the order of the columns of the table
    .select(
      sql`SELECT NULL, ${userId}, ${idem}, ${episode}, ${played.beat}, ${`steps:${toLog.length}`}, ${JSON.stringify(toLog)}, ${at} WHERE ${unchanged}`,
    );
  if (!completes) {
    const [, saved] = await db.batch([entry, save]);
    return saved.length > 0;
  }
  const reason = `arcade ${name} ${episode}`;
  const [, , , saved] = await db.batch([
    entry,
    db
      .update(arcadeRuns)
      .set({ status: "completed", updated: at })
      .where(and(eq(arcadeRuns.id, completes), unchanged)),
    db.insert(points).select(earnedPoints({ userId, points: EPISODE_POINTS, reason, when: unchanged })),
    save,
  ]);
  return saved.length > 0;
}

/**
 * POST /api/me/arcade/life/act: one action of the player. The server owns the life; the browser only says what the
 * player did, with a key that makes a repeated request harmless.
 */
export async function act(c: Context<StudentApi>): Promise<Response> {
  const body = await gameBody(c, 2000, actionFields);
  const { db, session } = c.var;
  const { userId } = session;
  const played = [
    openRunsQuery(db, userId, body?.game ?? "", body?.ep ?? ""),
    lifeQuery(db, body?.game ?? "germanlife", userId),
  ] as const;
  const visit = await enter(c, { queries: played, isStep: true });
  if (!visit) return signedOut();
  const { access } = visit;
  if (!body) return failure("too large", 413);
  const { game: name, idem, ep, at, level, late } = body;
  if (!isActionKey(idem)) return failure("idem", 400);
  const action = ACTIONS.find((known) => known === body.act);
  if (!action) return failure("act", 400);
  if (!admission(access, name, ep)) return failure(access.open ? "locked" : "closed", 403);
  const uploads = c.env.UPLOADS;
  const episode = await readEpisode(uploads, name, ep);
  if (!episode) return failure("episode", 404);

  const id = action === "answer" ? body.id : body.id.slice(0, 30);
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const [[run], lives] = attempt ? await db.batch(played) : visit.rows;
    const saved = savedLife(lives);
    if (saved && wasPlayed(saved.trail, idem)) {
      return json({ ok: true, repeat: true, state: saved.life, ver: saved.ver });
    }
    if (saved && isTooFast(saved.trail)) return failure("rate", 429);
    // the task and the allowance of the day were checked when the run began
    if (!run) return failure("session", 409);
    const before = saved ?? (await beginLife({ db, uploads, name, userId, level }, episode));
    if (!before) break;
    // begun and played by another request in the meantime: this very action may be part of it now
    if (!saved && before.ver) continue;
    const life = structuredClone(before.life);
    const { refused, beat, outcome } = play(life, episode, { name: action, id, at, late: late === true });
    if (refused) return json({ ok: false, error: refused, beat, state: life, ver: before.ver }, 409);
    const changes = difference(before.life, life);
    const isSaved = await savePlayed(db, {
      name,
      userId,
      idem,
      episode: ep,
      beat: beat ?? "",
      act: action + (id ? `:${id.slice(0, 60)}` : ""),
      before,
      life,
      changes,
      ...(action === "finish" ? { completes: run.id } : {}),
    });
    if (isSaved) return json({ ok: true, state: life, ver: before.ver + 1, delta: changes, ...outcome });
  }
  return failure("busy", 503);
}

const preferenceFields = z.object({ game, level: text(10), tr: anything, speed: anything });

/** POST /api/me/arcade/life/prefs: level, translation and speed. */
export async function savePreferences(c: Context<StudentApi>): Promise<Response> {
  const body = await bodyOf(c, 1000, preferenceFields);
  const visit = await enter(c, { limit: { name: "arcp", max: 60, seconds: 600 } });
  if (!visit) return signedOut();
  const { access, student, limited } = visit;
  if (limited) return failure("rate", 429);
  const { game: name, level, tr } = body;
  if (!access.open || !(access.staff || access.games.includes(name))) return failure("locked", 403);
  const { db } = c.var;
  const player = { db, uploads: c.env.UPLOADS, name, userId: student.id, level };
  const { state } = TABLES[name];
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const saved = savedLife(await lifeQuery(db, name, student.id)) ?? (await beginLife(player));
    if (!saved) break;
    const { life, trail, ver } = saved;
    if (isLevel(level)) life.level = level;
    if (typeof tr === "boolean") life.prefs.tr = tr;
    const speed = SPEEDS.find((known) => known === Number(body.speed));
    if (speed) life.prefs.speed = speed;
    const written = await db
      .update(state)
      .set({ state: stored(life, trail), ver: ver + 1, updated: timestamp() })
      .where(and(eq(state.userId, student.id), eq(state.ver, ver)))
      .returning({ ver: state.ver });
    if (written.length) return json({ ok: true, state: life, ver: ver + 1 });
  }
  return failure("busy", 503);
}

/** POST /api/me/arcade/life/reset: begins again. For the team's preview account only, never for a student's life. */
export async function resetLife(c: Context<StudentApi>): Promise<Response> {
  const { db, session } = c.var;
  const student = studentOf(c, await session.query);
  if (!student) return signedOut();
  if (student.role !== "preview") return failure("preview account only", 403);
  const name = (await gameBody(c, 200, z.object({ game })))?.game ?? "germanlife";
  const { state, log } = TABLES[name];
  await db.batch([
    db.delete(state).where(eq(state.userId, student.id)),
    db.delete(log).where(eq(log.userId, student.id)),
    db
      .update(arcadeRuns)
      .set({ status: "abandoned", updated: timestamp() })
      .where(
        and(
          eq(arcadeRuns.userId, student.id),
          eq(arcadeRuns.game, name),
          inArray(arcadeRuns.status, ["active", "paused"]),
        ),
      ),
  ]);
  return json({ ok: true });
}
