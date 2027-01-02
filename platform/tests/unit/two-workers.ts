import { afterAll, beforeAll, beforeEach, expect, vi } from "vitest";
import legacy from "../../../10_platform/public/_worker.js";
import { signLegacyValue } from "../../src/auth/legacy-cookies";
import edge from "../../src/edge/index";
import { parseJson } from "../../src/shared/values";
import { startLocalEnvironment, startMemoryEnvironment } from "./local-worker";
import type { memoryStore } from "./memory-database";

/**
 * A moved part of the API has to answer like the existing Worker. Both get an environment of their own with the same
 * accounts; every request goes to both, and the answers and the data are compared.
 */
export const PAYING = 1;
export const PREVIEW = 2;
export const NEWCOMER = 3;
export const CHILD = 4;
export const ENDED = 5;
export const TRAINER = 6;
export const BLOCKED = 7;
/** Without a subscription, in the free days after the placement test. */
export const ON_TRIAL = 8;
export const EVERYBODY = [PAYING, PREVIEW, NEWCOMER, CHILD, ENDED, TRAINER, BLOCKED, ON_TRIAL];
const DAY_MS = 86_400_000;

export type Json = Record<string, unknown>;
export interface Call {
  user?: number;
  staff?: string;
  body?: unknown;
  /** Without it a request with a body is sent with POST. */
  method?: string;
  headers?: Record<string, string>;
}
type Local = Awaited<ReturnType<typeof startLocalEnvironment>> | ReturnType<typeof startMemoryEnvironment>;

export class Side {
  /** Changes a body before it is sent, when both sides need different values in it. */
  rewrite = (body: string) => body;
  onAnswer: (path: string, answer: Json) => void = () => undefined;

  private constructor(
    private readonly worker: { fetch: (...args: unknown[]) => Promise<Response> },
    private readonly local: Local,
    private readonly tables: readonly string[],
  ) {}

  static async start(worker: object, inMemory: boolean, tables: readonly string[]): Promise<Side> {
    const local = inMemory ? startMemoryEnvironment() : await startLocalEnvironment();
    if ("migrate" in local) await local.migrate();
    const side = new Side(worker as Side["worker"], local, tables);
    await side.addAccounts();
    return side;
  }

  get uploads() {
    return this.local.env.UPLOADS;
  }
  /** The licences of the books site. */
  get licences() {
    return this.local.env.LIC as unknown as ReturnType<typeof memoryStore>;
  }
  get secret() {
    return this.local.env.SECRET;
  }
  get database() {
    return this.local.env.DB;
  }
  /** Bindings on top of the usual ones, for the next requests. */
  bindings: Json = {};
  /** What the Worker still does after its answer. */
  private after: Promise<unknown>[] = [];
  settled = async () => void (await Promise.allSettled(this.after.splice(0)));
  stop = () => this.local.stop();
  sql = (query: string, ...values: unknown[]) => this.local.env.DB.prepare(query).bind(...values);

  async send(path: string, { user, staff, body, method, headers = {} }: Call = {}): Promise<Response> {
    const { SECRET } = this.local.env;
    const issuedAt = new Date();
    const cookies = [
      user && `dds=${await signLegacyValue(SECRET, { realm: "student", identity: String(user), issuedAt })}`,
      staff && `dda=${await signLegacyValue(SECRET, { realm: "staff", identity: staff, issuedAt })}`,
      headers.Cookie,
    ];
    const isFile = body instanceof Uint8Array;
    const text = typeof body === "string" || isFile ? body : JSON.stringify(body);
    const request = new Request(`http://localhost${path}`, {
      method: method ?? (body === undefined ? "GET" : "POST"),
      headers: { "Content-Type": "application/json", ...headers, Cookie: cookies.filter(Boolean).join("; ") },
      ...(body === undefined
        ? {}
        : { body: typeof text === "string" ? this.rewrite(text) : (text as Uint8Array<ArrayBuffer>) }),
    });
    const ctx = {
      waitUntil: (work: Promise<unknown>) => void this.after.push(work),
      passThroughOnException: () => undefined,
    };
    const response = await this.worker.fetch(request, { ...this.local.env, ...this.bindings }, ctx);
    if (response.ok && response.headers.get("Content-Type")?.includes("json")) {
      this.onAnswer(path, (await response.clone().json()) as Json);
    }
    return response;
  }

  asBefore = (data: Record<string, Json[]>): Record<string, Json[]> => data;

  async data(): Promise<Record<string, Json[]>> {
    const { tables } = this;
    const results = await this.local.env.DB.batch<Json>(tables.map((table) => this.sql(`SELECT * FROM ${table}`)));
    return Object.fromEntries(tables.map((table, index) => [table, results[index]?.results ?? []]));
  }

  async clear(): Promise<void> {
    const tables = [...this.tables, "hits"];
    await this.local.env.DB.batch(tables.map((table) => this.sql(`DELETE FROM ${table}`)));
  }

  private async addAccounts(): Promise<void> {
    const at = new Date().toISOString();
    const inDays = (days: number) => new Date(Date.now() + days * DAY_MS).toISOString();
    const names = ["Mona Kamal", "Preview", "Omar", "Ali Kamal", "Sara Nabil", "Trainer", "Blocked", "Hana"];
    const roles: Record<number, string> = { [PREVIEW]: "preview", [TRAINER]: "trainer" };
    const accounts = EVERYBODY.map((id) =>
      this.sql(
        "INSERT INTO users (id, created, name, email, phone, role, status, last_seen) VALUES (?,?,?,?,?,?,?,?)",
        id,
        at,
        names[id - 1],
        `account${id}@example.com`,
        id === ON_TRIAL ? "+201000000008" : null,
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
    const trial = this.sql(
      "INSERT INTO leads (created, phone, trial_until) VALUES (?, '+201000000008', ?)",
      at,
      inDays(2),
    );
    await this.local.env.DB.batch([...accounts, ...subscriptions, trial]);
  }
}

let sides: { old: Side; current: Side };
export const current = () => sides.current;
export const old = () => sides.old;
export const onBoth = <Result>(action: (side: Side) => Promise<Result>) =>
  Promise.all([action(sides.old), action(sides.current)]);
/** Uploads the same recording of a student to both sides. */
export const addRecording = (key: string, user = PAYING) =>
  onBoth((side) =>
    side.uploads.put(key, new Uint8Array(4000), {
      httpMetadata: { contentType: "audio/webm" },
      customMetadata: { user: String(user), who: `u${user}` },
    }),
  );
/** The same change of the data on both sides. */
export const change = (query: string, ...values: unknown[]) => onBoth((side) => side.sql(query, ...values).run());
export const saveSetting = (key: string, value: unknown) =>
  change("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", key, JSON.stringify(value));

/** The reference of a failure is random as well; only the new server knows a discount for renewals. */
const BY_NATURE = ["t0", "secs", "week_secs", "ref", "renewal"];

/** Without what differs by nature: random names of runs, times and row numbers. JSON columns are read. */
export function neutral(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(neutral);
  if (value && typeof value === "object") {
    const entries = Object.entries(value).filter(
      ([key]) => !(BY_NATURE.includes(key) && !(key === "ref" && typeof value === "object" && "kind" in value)),
    );
    // a step of the plan: the old server leaves out "ok" where the new one says that it is not done
    if ("k" in value && "t" in value && !("ok" in value)) entries.push(["ok", false]);
    return Object.fromEntries(
      entries.map(([key, inner]) => {
        if (key === "updated" && Math.abs(Date.now() - Number(inner)) < 60_000) return [key, "<now>"];
        if (["started", "deadline", "now", "until", "trial_until"].includes(key) && Number(inner) > 1e12)
          return [key, "<moment>"];
        if (key === "wait_ms") return [key, Number(inner) > 0];
        // meanings of words: the new server asks for «sich fühlen», the old one for «fühlen», so the lists have two versions
        if (key === "q" && typeof inner === "string") return [key, inner.replace(/^«sich /, "«")];
        if (key === "quiz_version" && JSON.stringify(value).includes('"q":"«')) return [key, String(inner).length];
        return [key, key === "id" && typeof inner === "number" ? 0 : neutral(inner)];
      }),
    );
  }
  if (typeof value !== "string") return value;
  const column = /^[[{]/.test(value) ? parseJson<object>(value) : null;
  if (column) return neutral(column);
  return value
    .replace(/^r[\da-f]{20}$/, "<run>")
    .replace(/\b([\da-f]{64}|[\da-f]{48})\b/g, "<token>")
    .replace(/^([A-Z2-9]{4}-){3}[A-Z2-9]{4}$/, "<licence>")
    .replace(/^DD-([ABC][12]|PT)-\w{5}-\w{5}$/, "<certificate $1>")
    .replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>");
}

async function readAnswer(response: Response) {
  const text = await response.text();
  const isJson = response.headers.get("Content-Type")?.includes("json");
  const body: unknown = isJson ? JSON.parse(text) : text;
  return { status: response.status, body };
}

export async function compareData() {
  expect(neutral(sides.current.asBefore(await sides.current.data()))).toEqual(neutral(await sides.old.data()));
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

interface Comparison {
  /** What the part of the API writes; compared by both() and emptied before every test. */
  tables: readonly string[];
  /** Without the emulator: for many requests one after the other. */
  inMemory?: boolean;
  /** Turns what the new Worker stores in another form into that of the old one, for the comparison. */
  asBefore?: Side["asBefore"];
  /** Once for every side. */
  prepare?: (side: Side) => Promise<unknown>;
  beforeEachTest?: () => Promise<unknown>;
}

export function compareWorkers({ tables, inMemory = true, asBefore, prepare, beforeEachTest }: Comparison) {
  beforeAll(async () => {
    const [previous, moved] = await Promise.all([
      Side.start(legacy, inMemory, tables),
      Side.start(edge, inMemory, tables),
    ]);
    sides = { old: previous, current: moved };
    if (asBefore) moved.asBefore = asBefore;
    if (prepare) await onBoth(prepare);
  }, 60_000);
  afterAll(() => onBoth((side) => side.stop()));
  beforeEach(async () => {
    // both Workers tidy up with some of their requests, chosen by chance: not in the middle of a comparison
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    await onBoth((side) => side.clear());
    await beforeEachTest?.();
  });
}
