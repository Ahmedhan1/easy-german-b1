/**
 * Students at the same time, on the staging copy only: the address is fixed.
 *
 *   bun scripts/load-staging.ts 100 [500 1000 …]
 *
 * Everybody opens the app within half a minute and does what a student does: the day, a lesson, a recording, saving progress.
 * Staging and production share the daily limits of one Cloudflare account (Free plan: 100,000 Worker requests, 100,000
 * written rows). So a run has a budget, and it stops at the first sign of trouble.
 */
import { setTimeout as pause } from "node:timers/promises";

const SITE = "https://dabei-staging.gymio-lic.workers.dev";
/** Requests that reach the Worker, for one start of this script. */
const BUDGET = Number(process.env.BUDGET ?? 10_000);
const ACCOUNTS = 20;
const ARRIVAL_MS = 30_000;
const MAX_FAILURES = 0.02;
const MAX_P95_MS = 5000;
/** Too early to judge by shares. */
const MIN_ANSWERS = 100;
const BOT_CHECK = "XXXX.DUMMY.TOKEN.XXXX";
const RECORDINGS = ["f00318dec", "h30778a58", "h7c152c86", "hc7ebf969"];

interface Answers {
  times: Map<string, number[]>;
  failures: Map<string, number>;
}
let used = 0;
let stopped: string | undefined;

const percentile = (values: number[], share: number) =>
  Math.round(values.toSorted((a, b) => a - b)[Math.min(values.length - 1, Math.floor(values.length * share))] ?? 0);

function check({ times, failures }: Answers) {
  const all = [...times.values()].flat();
  if (all.length < MIN_ANSWERS) return;
  const failed = [...failures.values()].reduce((sum, count) => sum + count, 0);
  if (failed / all.length > MAX_FAILURES) stopped = `${failed} of ${all.length} requests failed`;
  else if (percentile(all.slice(-500), 0.95) > MAX_P95_MS) stopped = `the slowest 5 % take over ${MAX_P95_MS} ms`;
}

async function ask(name: string, path: string, answers: Answers, init: RequestInit, isWorker = true) {
  if (stopped) return;
  if (isWorker && ++used > BUDGET) {
    stopped = `the budget of ${BUDGET} requests is used up`;
    return;
  }
  const start = performance.now();
  const status = await fetch(SITE + path, { ...init, signal: AbortSignal.timeout(20_000) })
    .then(async (response) => {
      await response.arrayBuffer();
      return response.status;
    })
    .catch((error: Error) => error.name);
  const list = answers.times.get(name) ?? [];
  list.push(performance.now() - start);
  answers.times.set(name, list);
  if (status !== 200) {
    const failure = `${name}: ${status}`;
    answers.failures.set(failure, (answers.failures.get(failure) ?? 0) + 1);
    if (status === 429) stopped = "the site limits the requests";
  }
  if (answers.failures.size || list.length % 50 === 0) check(answers);
}

/** Made-up people with the free trial; the number of a run is in their phone number. */
async function newStudent(number: number): Promise<string> {
  const phone = `010${String(Date.now()).slice(-6)}${String(number).padStart(2, "0")}`;
  const response = await fetch(`${SITE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: "Load",
      last_name: "Test",
      phone,
      password: crypto.randomUUID(),
      ts: BOT_CHECK,
    }),
  });
  if (!response.ok) throw new Error(`registration: ${response.status} ${await response.text()}`);
  const cookies = (answer: Response) => answer.headers.getSetCookie().map((cookie) => cookie.split(";")[0]);
  const Cookie = cookies(response).join("; ");
  const headers = { Cookie, Origin: SITE, "Content-Type": "application/json" };
  const trial = await fetch(`${SITE}/api/me/trial`, { method: "POST", headers, body: "{}" });
  if (!trial.ok) throw new Error(`trial: ${trial.status} ${await trial.text()}`);
  return [Cookie, ...cookies(trial)].join("; ");
}

const thinking = () => pause(1000 + Math.random() * 3000);

async function visit(cookie: string, number: number, answers: Answers) {
  await pause(Math.random() * ARRIVAL_MS);
  const headers = { Cookie: cookie, Origin: SITE, "Content-Type": "application/json" };
  const read = (name: string, path: string, isWorker?: boolean) => ask(name, path, answers, { headers }, isWorker);
  await read("page (static)", "/app/", false);
  await Promise.all([read("settings", "/api/config"), read("account and day", "/api/me?pre=1&l=ar")]);
  await thinking();
  await read("lesson", "/learn/lv/trial/grammar.json");
  await read("recording", `/voice/${RECORDINGS[number % RECORDINGS.length]}.mp3`);
  await thinking();
  const day = new Date().toISOString().slice(0, 10);
  const body = JSON.stringify({ data: { days: { [day]: 1 + (number % 5) } } });
  await ask("save progress", "/api/me/learn", answers, { method: "POST", headers, body });
  await read("progress", "/api/me/learn");
}

const steps = process.argv.slice(2).map(Number);
if (!steps.length || steps.some((step) => !(step > 0))) throw new Error("say how many students: 100 500 …");
const cookies: string[] = [];
for (let number = 0; number < ACCOUNTS; number++) cookies.push(await newStudent(number));

for (const students of steps) {
  if (stopped) break;
  const answers: Answers = { times: new Map(), failures: new Map() };
  const start = performance.now();
  await Promise.all(
    Array.from({ length: students }, (_, number) => visit(cookies[number % ACCOUNTS] as string, number, answers)),
  );
  const seconds = (performance.now() - start) / 1000;
  const total = [...answers.times.values()].reduce((sum, { length }) => sum + length, 0);
  console.log(
    `\n${students} students: ${total} requests in ${Math.round(seconds)} s, ${Math.round(total / seconds)}/s`,
  );
  for (const [name, times] of answers.times)
    console.log(
      `  ${name.padEnd(16)} median ${percentile(times, 0.5)} ms, 95 % ${percentile(times, 0.95)} ms, 99 % ${percentile(times, 0.99)} ms`,
    );
  console.log(`  failures: ${[...answers.failures].map(([name, count]) => `${name} × ${count}`).join(", ") || "none"}`);
}
console.log(`\n${used} requests to the Worker. ${stopped ? `Stopped: ${stopped}` : "Not stopped."}`);
