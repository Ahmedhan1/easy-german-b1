/**
 * What students cost and how many of them the site carries. They do what students do: they open the app, study a lesson, do
 * homework, play an episode, read, answer in the interview simulator, listen, and save their progress.
 *
 *   bun scripts/load.ts cost <log file>            one student on a local copy with a meter (D1_METER=1 bun run start:local)
 *   bun scripts/load.ts local 100 [500 1000 …]     everybody within half a minute (or within ARRIVAL seconds), on a local copy
 *   bun scripts/load.ts staging 100 [500 1000 …]   the same on the staging copy, with a budget; OWNER_AGREED=1
 *
 * Staging and production share the daily limits of one Cloudflare account (Free plan: 100,000 requests of the Worker, 100,000
 * written rows). So a run on staging has a budget, and every run stops at the first sign of trouble. There is no way to
 * point this at production.
 */
import { Database } from "bun:sqlite";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { setTimeout as pause } from "node:timers/promises";

const [mode = "", ...rest] = process.argv.slice(2);
if (!["cost", "local", "staging"].includes(mode)) throw new Error("say cost, local or staging");
const isStaging = mode === "staging";
// at the end of December such runs used up to 70 % of the requests and 88 % of the written rows of a day
if (isStaging && process.env.OWNER_AGREED !== "1") {
  throw new Error("staging uses the daily allowance of the live site: ask the owner, then start with OWNER_AGREED=1");
}
const SITE = isStaging
  ? "https://dabei-staging.gymio-lic.workers.dev"
  : `http://127.0.0.1:${process.env.PORT ?? "8788"}`;
/** Requests that reach the Worker, for one start of this script. */
const BUDGET = isStaging ? Number(process.env.BUDGET ?? 3000) : Number.POSITIVE_INFINITY;
/** Recordings never ask the database, but are half of all requests: without them the allowance of a day reaches further. */
const WITHOUT_RECORDINGS = process.env.RECORDINGS === "0";
/** Signed-in students (a list of cookies), so that a second run does not register them again. */
const ACCOUNTS_FILE = process.env.ACCOUNTS;
const ACCOUNTS = mode === "cost" ? 1 : Number(process.env.STUDENTS ?? (isStaging ? 20 : 100));
/** A rush by default; ARRIVAL=600 spreads the same students over ten minutes. */
const ARRIVAL_MS = Number(process.env.ARRIVAL ?? 30) * 1000;
const MAX_FAILURES = 0.02;
const MAX_P95_MS = 5000;
/** Too early to judge by shares. */
const MIN_ANSWERS = 100;
const BOT_CHECK = "XXXX.DUMMY.TOKEN.XXXX";
const LOCAL_DATA = join(import.meta.dir, "../../10_platform/.wrangler/state/v3/d1/miniflare-D1DatabaseObject");
const PUBLIC = join(import.meta.dir, "../../10_platform/public/learn");
const readJson = <T>(file: string) => JSON.parse(readFileSync(join(PUBLIC, file), "utf8")) as T;

const RECORDINGS = readJson<string[]>("voice.json").filter((name) => /^[fhsn]/.test(name));
const TODAY = new Date().toISOString().slice(0, 10);

const percentile = (values: number[], share: number) =>
  Math.round(values.toSorted((a, b) => a - b)[Math.min(values.length - 1, Math.floor(values.length * share))] ?? 0);

class Answers {
  readonly times = new Map<string, number[]>();
  readonly failures = new Map<string, number>();
  /** Answers that are no failure, although nothing was given: they cost less than the real thing. */
  readonly refused = new Map<string, number>();
  readonly latest: number[] = [];
  add(name: string, milliseconds: number, failure?: string) {
    const list = this.times.get(name) ?? [];
    list.push(milliseconds);
    this.times.set(name, list);
    this.latest.push(milliseconds);
    if (failure) this.failures.set(failure, (this.failures.get(failure) ?? 0) + 1);
    if (failure || this.latest.length % 50 === 0) this.check();
  }
  get total() {
    return this.latest.length;
  }
  private check() {
    if (this.total < MIN_ANSWERS) return;
    const failed = [...this.failures.values()].reduce((sum, count) => sum + count, 0);
    if (failed / this.total > MAX_FAILURES) stopped = `${failed} of ${this.total} requests failed`;
    else if (percentile(this.latest.slice(-500), 0.95) > MAX_P95_MS)
      stopped = `the slowest 5 % take over ${MAX_P95_MS} ms`;
  }
}
let used = 0;
let stopped: string | undefined;

type Json = Record<string, unknown>;
interface Asked {
  body?: object;
  recording?: Blob;
  /** Answers that are right here, too: a lesson that is locked, a game that was played enough today. */
  fine?: number[];
}
class Student {
  constructor(
    readonly number: number,
    cookies: string,
    readonly answers: Answers,
  ) {
    this.keep(cookies.split("; "));
  }
  /** Kept as a browser does. Without the renewed session every request would read it from the database again. */
  private readonly cookies = new Map<string, string>();
  private keep(pairs: string[]) {
    for (const pair of pairs) this.cookies.set(pair.split("=")[0] ?? "", pair);
  }
  /** The pass for the files of a chapter is sent to that chapter only. */
  private cookieFor(path: string) {
    const isFile = path.startsWith("/arcade/media/");
    return [...this.cookies].flatMap(([name, pair]) => (name === "ddg" && !isFile ? [] : pair)).join("; ");
  }
  async ask(name: string, path: string, { body, recording, fine = [] }: Asked = {}): Promise<Json> {
    if (stopped) return {};
    if (++used > BUDGET) {
      stopped = `the budget of ${BUDGET} requests is used up`;
      return {};
    }
    const start = performance.now();
    const headers = {
      Cookie: this.cookieFor(path),
      Origin: SITE,
      "Content-Type": recording?.type ?? "application/json",
    };
    const init: RequestInit = { headers, signal: AbortSignal.timeout(20_000) };
    if (body ?? recording) Object.assign(init, { method: "POST", body: recording ?? JSON.stringify(body) });
    let answer: Json = {};
    const status = await fetch(SITE + path, init)
      .then(async (response) => {
        const text = await response.text();
        this.keep(cookiesOf(response));
        if (response.headers.get("Content-Type")?.includes("json")) answer = JSON.parse(text) as Json;
        return response.status;
      })
      .catch((error: Error) => error.name);
    const isGood = status === 200 || fine.includes(Number(status));
    if (isGood && status !== 200) {
      const refusal = `${name}: ${status}`;
      this.answers.refused.set(refusal, (this.answers.refused.get(refusal) ?? 0) + 1);
    }
    this.answers.add(name, performance.now() - start, isGood ? undefined : `${name}: ${status}`);
    return answer;
  }
  async listen(count: number) {
    if (WITHOUT_RECORDINGS) return;
    for (let index = 0; index < count; index++) {
      const name = RECORDINGS[(this.number * 7 + index) % RECORDINGS.length];
      await this.ask("recording", `/voice/${name}.mp3`);
    }
  }
  think = (seconds = 2) => pause(mode === "cost" ? 0 : seconds * 500 * (1 + Math.random() * 2));
  save(change: Json) {
    return this.ask("save progress", "/api/me/learn", { body: { data: change } });
  }
}

const key = () => crypto.randomUUID();
const LISTENING = readJson<{ items: { id: string; lv: string }[] }>("listening.json").items.filter(
  ({ lv }) => lv === "A1",
);
const RECORDING_BYTES = 40_000;

/** What a student does in one sitting, as the browser asks for it (the numbers of requests come from the real app). */
const ACTIVITIES: Record<string, (student: Student) => Promise<void>> = {
  "open the app": async (student) => {
    await student.ask("account and day", "/api/me?pre=1&l=ar&c=1&v=1");
  },
  "a listening lesson": async (student) => {
    const lesson = LISTENING[student.number % LISTENING.length];
    await student.ask("lesson texts", "/learn/pack/listening.json?b=A1", { fine: [403] });
    await student.think();
    await student.listen(7);
    await student.think();
    const body = { lv: "A1", k: "hear", id: lesson?.id, ans: [0, 1, 0, 1, 0], lang: "ar" };
    await student.ask("answers", "/api/me/course/check", { body, fine: [403, 429] });
    await student.save({ days: { [TODAY]: 1 + (student.number % 5) } });
  },
  "my words": async (student) => {
    await student.ask("word bank", "/api/me/words");
    await student.think();
    await student.listen(10);
    await student.save({ days: { [TODAY]: 2 + (student.number % 5) } });
  },
  homework: async (student) => {
    const { items } = await student.ask("homework list", "/api/me/assignments");
    const open = (items as { id: number; kind: string; lock?: unknown }[] | undefined)?.find(
      ({ kind, lock }) => kind === "text" && !lock,
    );
    await student.think(4);
    if (!open) return;
    const text = "Ich heiße Lina und ich wohne in Kairo. Ich lerne jeden Tag Deutsch und arbeite in einem Büro.";
    const body = { assignment_id: open.id, text: `${text} ${key()}`, lang: "ar", request_id: key() };
    await student.ask("hand in homework", "/api/me/submit", { body, fine: [403, 409, 429] });
  },
  "an episode of a game": async (student) => {
    const [game, ep] = ["germanlife", "s01e01"];
    await student.ask("games", "/api/me/arcade");
    const begin = { game, chapter: ep, idem: key(), day: TODAY };
    await student.ask("start a game", "/api/me/arcade/start", { body: begin, fine: [403, 429] });
    await student.ask("episode texts", `/arcade/media/${game}/${ep}/episode.json`, { fine: [403] });
    for (const [number, action] of EPISODE_ACTIONS.entries()) {
      const body = { game, ep, idem: key(), ...action };
      // an account that plays for several students is further on than this one
      await student.ask("step of a game", "/api/me/arcade/life/act", { body, fine: [400, 403, 409] });
      if (number % 4 === 0 && number * 3 < EPISODE_LINES.length) {
        const lines = EPISODE_LINES.slice(number * 3, number * 3 + 12).join(",");
        await student.ask("lines of a game", `/arcade/media/${game}/${ep}/voices?f=${lines}`, { fine: [403] });
      }
      const picture = EPISODE_PICTURES[number];
      if (picture) await student.ask("picture of a game", `/arcade/media/${game}/${ep}/${picture}`, { fine: [403] });
      await student.think(0.5);
    }
  },
  "the daily text": async (student) => {
    const { items } = await student.ask("texts of the day", "/api/me/reading");
    const first = (items as { id: number }[] | undefined)?.[0];
    await student.think();
    if (first) await student.ask("a text", `/api/me/reading/a?id=${first.id}`, { fine: [403, 404] });
    await student.listen(8);
  },
  "an answer in the interview simulator": async (student) => {
    await student.ask("interview", "/learn/pack/interview.json?b=paid", { fine: [403] });
    await student.think(4);
    const recording = new Blob([new Uint8Array(RECORDING_BYTES)], { type: "audio/webm" });
    const { key: audio_key } = await student.ask("upload a recording", "/api/upload?kind=hw", {
      recording,
      fine: [429],
    });
    const body = { track: "callcenter", q: "cc1", audio_key, consent: "interview-audio-v1", lang: "ar" };
    if (audio_key) await student.ask("interview answer", "/api/me/interview", { body, fine: [403, 429] });
  },
  "the level exam": async (student) => {
    await student.ask("exam", "/api/me/exam");
    const { exam } = await student.ask("start the exam", "/api/me/exam", { body: { action: "start" }, fine: [403] });
    if (!exam) return;
    await student.think(4);
    const answers = Object.fromEntries(Array.from({ length: 12 }, (_, index) => [`g${index}`, index % 3]));
    await student.ask("hand in the exam", "/api/me/exam", {
      body: {
        answers,
        writing: "Ich schreibe eine kurze Nachricht an meinen Freund in Berlin. ".repeat(4),
        lang: "ar",
      },
      fine: [403, 409],
    });
  },
};
interface EpisodeBeat {
  id: string;
  kind: string;
  spots?: { id: string }[];
  opts?: { id: string; keep?: boolean }[];
}
const episode = readFileSync(
  join(import.meta.dir, "../../10_platform/arcade_media/germanlife/s01e01/episode.json"),
  "utf8",
);
/** The story from the first beat to the last, with the first answer everywhere. */
const EPISODE_ACTIONS = (JSON.parse(episode) as { beats: EpisodeBeat[] }).beats.flatMap(({ id: at, kind, ...beat }) => {
  if (kind === "explore")
    return [...(beat.spots ?? []).map(({ id }) => ({ act: "inspect", id, at })), { act: "next", at }];
  if (kind === "talk") return [{ act: "say", id: beat.opts?.find(({ keep }) => !keep)?.id, at }];
  if (kind === "decide") return [{ act: "decide", id: beat.opts?.[0]?.id, at }];
  return [{ act: kind === "recap" ? "finish" : "next", at }];
});
const EPISODE_LINES = [...new Set(Array.from(episode.matchAll(/"(v_\w+\.mp3)"/g), ([, name]) => name as string))];
const EPISODE_PICTURES = [
  ...new Set(Array.from(episode.matchAll(/"img":\s*"(\w+)"/g), ([, name]) => `${name as string}_s.webp`)),
];

const cookiesOf = (response: Response) =>
  response.headers
    .getSetCookie()
    .map((line) => line.split(";")[0] ?? "")
    .filter((pair) => !pair.endsWith("="));
const send = (path: string, body: object, Cookie = "", method = "POST") =>
  fetch(SITE + path, {
    method,
    headers: { "Content-Type": "application/json", Origin: SITE, Cookie },
    body: JSON.stringify(body),
  });

/** What only a local copy allows: writing straight into its database. The exam opens when every homework is handed in. */
let localDatabase: Database | undefined;
function openLocalDatabase(): Database {
  localDatabase ??= readdirSync(LOCAL_DATA)
    .filter((file) => /^[0-9a-f]{64}\.sqlite$/.test(file))
    .map((file) => new Database(join(LOCAL_DATA, file)))
    .find((database) => database.query("SELECT 1 FROM sqlite_master WHERE name = 'assignments'").get());
  if (!localDatabase) throw new Error("no local database");
  localDatabase.run("PRAGMA busy_timeout = 8000");
  return localDatabase;
}
function allowExam(userId: number) {
  openLocalDatabase().run(
    `INSERT INTO submissions (user_id, assignment_id, created, text, status, grade)
     SELECT ?, id, ?, 'x', 'reviewed', 90 FROM assignments WHERE level = 'A1' AND active = 1 AND required = 1`,
    [userId, new Date(Date.now() - 86_400_000).toISOString()],
  );
}

/** Made-up people: subscribers on a local copy, with the free trial on staging. */
async function newStudents(count: number): Promise<string[]> {
  if (ACCOUNTS_FILE) return JSON.parse(readFileSync(ACCOUNTS_FILE, "utf8")) as string[];
  let admin = "";
  if (!isStaging) {
    const answer = await send("/api/admin/login", { password: process.env.ADMIN_PW ?? "local-test-pass-123" });
    admin = cookiesOf(answer).join("; ");
    const arcade = { enabled: true, staff_only: false };
    const opened = await send("/api/admin/settings", { arcade }, admin, "PUT");
    if (!opened.ok) throw new Error(`opening the games: ${opened.status}`);
  }
  const students: string[] = [];
  for (let number = 0; number < count; number++) {
    const phone = `010${String(Date.now()).slice(-5)}${String(number).padStart(3, "0")}`;
    // from one address only a few people may register in an hour
    if (!isStaging) openLocalDatabase().run("DELETE FROM hits");
    const person = { first_name: "Load", last_name: "Test", phone, password: key(), ts: BOT_CHECK };
    const response = await send("/api/auth/register", person);
    if (!response.ok) throw new Error(`registration: ${response.status} ${await response.text()}`);
    let cookie = cookiesOf(response).join("; ");
    if (isStaging) {
      const trial = await send("/api/me/trial", {}, cookie);
      if (!trial.ok) throw new Error(`trial: ${trial.status} ${await trial.text()}`);
      cookie = [cookie, ...cookiesOf(trial)].join("; ");
    } else {
      const me = await fetch(`${SITE}/api/me`, { headers: { Cookie: cookie } });
      const { user } = (await me.json()) as { user: { id: number } };
      const enrol = {
        id: user.id,
        action: "enroll",
        levels: ["A1", "A2", "B1", "B2"],
        package: "komplett",
        months: 6,
        sessions: 0,
      };
      const enrolled = await send("/api/admin/students", enrol, admin);
      if (!enrolled.ok) throw new Error(`enrolment: ${enrolled.status} ${await enrolled.text()}`);
      allowExam(user.id);
    }
    students.push(cookie);
  }
  if (process.env.KEEP) writeFileSync(process.env.KEEP, JSON.stringify(students), { mode: 0o600 });
  return students;
}

/** These ask the language model, whose free allowance a day staging shares with production. */
const WITH_AI = new Set(["homework", "an answer in the interview simulator"]);
/** How often an activity is chosen for a visit. */
const PLAN: [name: string, share: number][] = [
  ["a listening lesson", 0.7],
  ["my words", 0.4],
  ["homework", 0.3],
  ["an episode of a game", 0.15],
  ["the daily text", 0.25],
  ["an answer in the interview simulator", 0.1],
  ["the level exam", 0.03],
];
async function visit(student: Student) {
  await pause(Math.random() * ARRIVAL_MS);
  await ACTIVITIES["open the app"]?.(student);
  for (const [name, share] of PLAN) {
    if (stopped) return;
    if (isStaging && WITH_AI.has(name)) continue;
    await student.think();
    if (Math.random() < share) await ACTIVITIES[name]?.(student);
  }
}

const listOf = (counts: Map<string, number>) =>
  [...counts].map(([name, count]) => `${name} × ${count}`).join(", ") || "none";

async function measureCost(log: string) {
  const [cookie = ""] = await newStudents(1);
  const student = new Student(1, cookie, new Answers());
  // the first visit of an account does more than every later one
  await ACTIVITIES["open the app"]?.(student);
  await pause(500);
  const columns = ["requests", "statements", "rows read", "rows written", "KV", "R2"];
  console.log(`| Activity | ${columns.join(" | ")} |\n|${" -- |".repeat(columns.length + 1)}`);
  for (const [name, act] of Object.entries(ACTIVITIES)) {
    const before = readFileSync(log, "utf8").length;
    const asked = used;
    await act(student);
    await pause(700);
    const lines = readFileSync(log, "utf8").slice(before).split("\n");
    const counted = { statements: 0, read: 0, written: 0, kv: 0, r2: 0 };
    for (const line of lines) {
      const [mark, , kind = "", read, written] = line.split(" ");
      if (mark !== "[meter]") continue;
      if (kind.startsWith("kv.")) counted.kv++;
      if (kind.startsWith("r2.")) counted.r2++;
      if (kind !== "d1") continue;
      counted.statements++;
      counted.read += Number(read);
      counted.written += Number(written);
    }
    console.log(`| ${name} | ${used - asked} | ${Object.values(counted).join(" | ")} |`);
  }
  const { failures, refused } = student.answers;
  console.log(`\nfailures: ${listOf(failures)}\nrefused: ${listOf(refused)}`);
}

async function carry(steps: number[]) {
  if (!steps.length || steps.some((step) => !(step > 0))) throw new Error("say how many students: 100 500 …");
  const cookies = await newStudents(ACCOUNTS);
  for (const students of steps) {
    if (stopped) break;
    const answers = new Answers();
    const start = performance.now();
    await Promise.all(
      Array.from({ length: students }, (_, number) =>
        visit(new Student(number, cookies[number % cookies.length] ?? "", answers)),
      ),
    );
    const seconds = (performance.now() - start) / 1000;
    const rate = Math.round(answers.total / seconds);
    console.log(`\n${students} students: ${answers.total} requests in ${Math.round(seconds)} s, ${rate}/s`);
    for (const [name, times] of answers.times) {
      const [median, slow, slowest] = [0.5, 0.95, 0.99].map((share) => percentile(times, share));
      console.log(`  ${name.padEnd(20)} ${times.length} × median ${median} ms, 95 % ${slow} ms, 99 % ${slowest} ms`);
    }
    console.log(`  failures: ${listOf(answers.failures)}\n  refused: ${listOf(answers.refused)}`);
  }
  console.log(`\n${used} requests to the Worker. ${stopped ? `Stopped: ${stopped}` : "Not stopped."}`);
}

if (mode === "cost") await measureCost(rest[0] ?? "");
else await carry(rest.map(Number));
