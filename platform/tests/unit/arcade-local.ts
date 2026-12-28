import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, expect } from "vitest";
import legacy from "../../../10_platform/public/_worker.js";
import { signLegacyValue } from "../../src/auth/legacy-cookies";
import edge from "../../src/edge/index";
import { startLocalEnvironment, startMemoryEnvironment } from "./local-worker";

/**
 * The API of the story games has to answer like the existing Worker. Both get an environment of their own with the same
 * accounts and the real files of the games; every request goes to both, and the answers and the data are compared.
 */
const FILES = join(import.meta.dirname, "../../../10_platform/arcade_media");
export const PAYING = 1;
export const PREVIEW = 2;
export const NEWCOMER = 3;
const CHILD = 4;
export const ENDED = 5;
export const TRAINER = 6;
const BLOCKED = 7;
export const EVERYBODY = [PAYING, PREVIEW, NEWCOMER, CHILD, ENDED, TRAINER, BLOCKED];
const DAY_MS = 86_400_000;
const TODAY = new Date().toISOString().slice(0, 10);
/** Stands in a body for the run that began last: its name is random, so each environment has its own. */
export const LAST_RUN = "<last run>";

export type Json = Record<string, unknown>;
export interface Call {
  user?: number;
  staff?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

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

class Side {
  lastRun = "";

  private constructor(
    private readonly worker: { fetch: (...args: unknown[]) => Promise<Response> },
    private readonly local:
      | Awaited<ReturnType<typeof startLocalEnvironment>>
      | ReturnType<typeof startMemoryEnvironment>,
  ) {}

  static async start(worker: object, inMemory: boolean): Promise<Side> {
    const local = inMemory ? startMemoryEnvironment() : await startLocalEnvironment();
    if ("migrate" in local) await local.migrate();
    const side = new Side(worker as Side["worker"], local);
    await side.fill();
    return side;
  }

  stop = () => this.local.stop();
  sql = (query: string, ...values: unknown[]) => this.local.env.DB.prepare(query).bind(...values);

  async send(path: string, { user, staff, body, headers = {} }: Call = {}): Promise<Response> {
    const { SECRET } = this.local.env;
    const issuedAt = new Date();
    const cookies = [
      user && `dds=${await signLegacyValue(SECRET, { realm: "student", identity: String(user), issuedAt })}`,
      staff && `dda=${await signLegacyValue(SECRET, { realm: "staff", identity: staff, issuedAt })}`,
    ];
    const text = typeof body === "string" ? body : JSON.stringify(body);
    const request = new Request(`http://localhost${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: { Cookie: cookies.filter(Boolean).join("; "), "Content-Type": "application/json", ...headers },
      ...(body === undefined ? {} : { body: text.replace(LAST_RUN, this.lastRun) }),
    });
    const response = await this.worker.fetch(request, this.local.env, this.local.ctx);
    if (path.endsWith("/start") && response.ok) {
      this.lastRun = ((await response.clone().json()) as { run: { id: string } }).run.id;
    }
    return response;
  }

  async data(): Promise<Record<string, Json[]>> {
    const results = await this.local.env.DB.batch<Json>(TABLES.map((table) => this.sql(`SELECT * FROM ${table}`)));
    return Object.fromEntries(TABLES.map((table, index) => [table, results[index]?.results ?? []]));
  }

  async clear(): Promise<void> {
    const tables = [...TABLES, "hits", "learn_progress"];
    await this.local.env.DB.batch(tables.map((table) => this.sql(`DELETE FROM ${table}`)));
  }

  private async fill(): Promise<void> {
    const { UPLOADS, DB } = this.local.env;
    const at = new Date().toISOString();
    const inDays = (days: number) => new Date(Date.now() + days * DAY_MS).toISOString();
    const names = ["Mona Kamal", "Preview", "Omar", "Ali Kamal", "Sara Nabil", "Trainer", "Blocked"];
    const roles: Record<number, string> = { [PREVIEW]: "preview", [TRAINER]: "trainer" };
    const accounts = EVERYBODY.map((id) =>
      this.sql(
        "INSERT INTO users (id, created, name, email, role, status, last_seen) VALUES (?,?,?,?,?,?,?)",
        id,
        at,
        names[id - 1],
        `account${id}@example.com`,
        roles[id] ?? "student",
        id === BLOCKED ? "blocked" : "active",
        at,
      ),
    );
    const plans: [number, string, string][] = [
      [PAYING, "a1", inDays(30)],
      [CHILD, "kids", inDays(30)],
      [ENDED, "b1", inDays(-20)],
      [BLOCKED, "a1", inDays(30)],
    ];
    const subscriptions = plans.map(([user, name, end]) =>
      this.sql(
        `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, "end", status) VALUES (?,?,?,'["A1"]','A1',?,?,'active')`,
        user,
        at,
        name,
        at,
        end,
      ),
    );
    await DB.batch([...accounts, ...subscriptions]);
    const isUsed = /(^|\/)(index|episode|key)\.json$/;
    const files = readdirSync(FILES, { recursive: true, encoding: "utf8" }).filter((name) => isUsed.test(name));
    await Promise.all(files.map((name) => UPLOADS.put(`arcade/${name}`, readFileSync(join(FILES, name)))));
    await UPLOADS.put("arcade/last60/c1/voice.mp3", "0123456789");
    await UPLOADS.put("arcade/last60/c1/chapter.json", "{}");
  }
}

let sides: { old: Side; current: Side };
export const current = () => sides.current;
export const old = () => sides.old;
/** The same change of the data on both sides. */
const onBoth = (change: (side: Side) => Promise<unknown>) => Promise.all([change(sides.old), change(sides.current)]);
export const change = (query: string, ...values: unknown[]) => onBoth((side) => side.sql(query, ...values).run());

/** Without what differs by nature: random names of runs, times and row numbers. JSON columns are read. */
function neutral(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(neutral);
  if (value && typeof value === "object") {
    const entries = Object.entries(value).filter(([key]) => !["t0", "secs", "week_secs"].includes(key));
    return Object.fromEntries(
      entries.map(([key, inner]) => [key, key === "id" && typeof inner === "number" ? 0 : neutral(inner)]),
    );
  }
  if (typeof value !== "string") return value;
  if (/^[[{]/.test(value)) return neutral(JSON.parse(value));
  return value.replace(/^r[\da-f]{20}$/, "<run>").replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>");
}

async function readAnswer(response: Response) {
  const text = await response.text();
  const isJson = response.headers.get("Content-Type")?.includes("json");
  const body: unknown = isJson ? JSON.parse(text) : text;
  return { status: response.status, body };
}

export async function compareData() {
  expect(neutral(await sides.current.data())).toEqual(neutral(await sides.old.data()));
}

/** Sends the request to both and compares the answers. */
export async function ask(path: string, call: Call = {}) {
  const [expected, result] = await Promise.all(
    [sides.old, sides.current].map(async (side) => readAnswer(await side.send(path, call))),
  );
  expect(neutral(result), `${path} ${JSON.stringify(call.body ?? "")}`).toEqual(neutral(expected));
  return result as { status: number; body: Json };
}

/** Like ask(), and what both wrote is compared as well. */
export async function both(path: string, call: Call = {}) {
  const result = await ask(path, call);
  await compareData();
  return result;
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
export const saveRules = (value: Json) =>
  change("INSERT OR REPLACE INTO settings (key, value) VALUES ('arcade', ?)", JSON.stringify(value));
export const saveProgress = (user: number, goal: number, done: number) =>
  change(
    "INSERT OR REPLACE INTO learn_progress (user_id, data, updated) VALUES (?, ?, 0)",
    user,
    JSON.stringify({ goal, days: { [TODAY]: done } }),
  );
export const OPEN = { enabled: true, staff_only: false };

/** Every test begins with the games open to students and without any game played. */
export function setUpArcade({ inMemory = false } = {}) {
  beforeAll(async () => {
    const [previous, moved] = await Promise.all([Side.start(legacy, inMemory), Side.start(edge, inMemory)]);
    sides = { old: previous, current: moved };
  }, 60_000);
  afterAll(() => onBoth((side) => side.stop()));
  beforeEach(async () => {
    await onBoth((side) => side.clear());
    await saveRules(OPEN);
  });
}
