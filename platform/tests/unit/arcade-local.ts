import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { both, change, compareWorkers, type Json, type Side, saveSetting } from "./two-workers";

/** The story games on both Workers, with the real files of the games. */
const FILES = join(import.meta.dirname, "../../../10_platform/arcade_media");
const TODAY = new Date().toISOString().slice(0, 10);
/** Stands in a body for the run that began last: its name is random, so each environment has its own. */
export const LAST_RUN = "<last run>";

export const readJson = <T>(path: string) => JSON.parse(readFileSync(join(FILES, path), "utf8")) as T;

const TABLES = [
  "arcade_runs",
  "arcade_daily",
  "arcade_trial",
  "arcade_best",
  "life_state",
  "life_log",
  "l60_state",
  "l60_log",
  "points",
];

async function prepare(side: Side) {
  let lastRun = "";
  side.rewrite = (body) => body.replace(LAST_RUN, lastRun);
  side.onAnswer = (path, answer) => {
    if (path.endsWith("/start")) lastRun = (answer.run as { id: string }).id;
  };
  const isUsed = /(^|\/)(index|episode|key)\.json$/;
  const files = readdirSync(FILES, { recursive: true, encoding: "utf8" }).filter((name) => isUsed.test(name));
  await Promise.all(files.map((name) => side.uploads.put(`arcade/${name}`, readFileSync(join(FILES, name)))));
  await side.uploads.put("arcade/last60/c1/voice.mp3", "0123456789");
  await side.uploads.put("arcade/last60/c1/chapter.json", "{}");
}

interface Step {
  k: string;
  ep: string;
  beat: string;
  act: string;
  delta: Json;
  at: string;
}
/**
 * The old server writes a row for every step of a story; the new one keeps them with the life and writes them together
 * (src/arcade/story/trail.ts). Unfolded, they have to be the same steps in the same order.
 */
export function unfoldSteps(data: Record<string, Json[]>): Record<string, Json[]> {
  const unfolded = { ...data };
  for (const game of ["life", "l60"]) {
    const rowsOf = (user: unknown, steps: Step[]) =>
      steps.map(({ k, delta, ...step }) => ({ id: 0, user_id: user, idem: k, ...step, delta: JSON.stringify(delta) }));
    const logged = (data[`${game}_log`] ?? []).flatMap((row) =>
      rowsOf(row.user_id, JSON.parse(String(row.delta)) as Step[]),
    );
    const lives = (data[`${game}_state`] ?? []).map((row) => {
      const { trail, ...life } = JSON.parse(String(row.state)) as Json & { trail?: { steps: Step[] } };
      logged.push(...rowsOf(row.user_id, trail?.steps ?? []));
      return { ...row, state: JSON.stringify(life) };
    });
    Object.assign(unfolded, { [`${game}_log`]: logged, [`${game}_state`]: lives });
  }
  return unfolded;
}

let keys = 0;
export const newKey = () => `test-key-${++keys}`;
export const startBody = (game: string, chapter: string, more: Json = {}) => ({
  game,
  chapter,
  idem: newKey(),
  day: TODAY,
  ...more,
});
export const start = (user: number, game: string, chapter: string, more: Json = {}) =>
  both("/api/me/arcade/start", { user, body: startBody(game, chapter, more) });
export const saveRules = (value: Json) => saveSetting("arcade", value);
export const saveProgress = (user: number, goal: number, done: number) =>
  change(
    "INSERT OR REPLACE INTO learn_progress (user_id, data, updated) VALUES (?, ?, 0)",
    user,
    JSON.stringify({ goal, days: { [TODAY]: done } }),
  );
export const OPEN = { enabled: true, staff_only: false };

/** Every test begins with the games open to students and without any game played. */
export const setUpArcade = ({ inMemory = false } = {}) =>
  compareWorkers({
    tables: TABLES,
    inMemory,
    asBefore: unfoldSteps,
    prepare,
    beforeEachTest: async () => {
      await change("DELETE FROM learn_progress");
      await saveRules(OPEN);
    },
  });
