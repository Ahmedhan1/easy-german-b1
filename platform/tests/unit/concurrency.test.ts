import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "esbuild";
import { convertV4MiniflareOptions, Miniflare } from "miniflare";
import { afterAll, beforeAll, expect, it } from "vitest";

/**
 * Requests to /api/me could hang or fail with 500: one request waited for a promise that another request had started, and
 * the browser had already left that other request. Only the real runtime (workerd) ends a request's promises like that, so
 * the whole Worker is built and started here. Every round begins as after a release: a new instance that has to check the
 * tables, a database at the usual distance, and browsers that leave in the middle of the first requests.
 *
 * LEGACY_WORKER=<file> runs the same against another version of the existing Worker. The one before the fix
 * (git show 6cd17e66b^:10_platform/public/_worker.js) does not pass.
 */
const ROOT = join(import.meta.dirname, "../..");
const ACCOUNTS = 8;
const ROUNDS = 3;
const PATIENCE = 6_000;
const DATABASE_DELAY = 15;

/**
 * The Worker with a database that answers after some milliseconds, as over the network. A request with `leave` in its
 * address ends after that many milliseconds, whatever it has begun: a closed connection does the same at Cloudflare, but
 * not in the local runtime.
 */
const ENTRY = `
  import edge, { Desk as RealDesk } from ${JSON.stringify(join(ROOT, "src/edge/index.ts"))};
  const later = async (work) => { await new Promise((ok) => setTimeout(ok, ${DATABASE_DELAY})); return work(); };
  const real = new WeakMap();
  const statement = (inner) => {
    const outer = { bind: (...values) => statement(inner.bind(...values)) };
    for (const name of ["first", "all", "run", "raw"]) outer[name] = (...a) => later(() => inner[name](...a));
    real.set(outer, inner);
    return outer;
  };
  let database;
  const slow = (db) => database ??= {
    prepare: (query) => statement(db.prepare(query)),
    batch: (list) => later(() => db.batch(list.map((one) => real.get(one) ?? one))),
    exec: (query) => later(() => db.exec(query)),
  };
  const leaves = (request, answer) => {
    const leave = Number(new URL(request.url).searchParams.get("leave"));
    return leave ? Promise.race([answer, new Promise((ok) => setTimeout(() => ok(new Response("left")), leave))]) : answer;
  };
  // at a desk (src/edge/desk.ts) or, without one, in the Worker
  export class Desk extends RealDesk {
    constructor(state, env) { super(state, { ...env, DB: slow(env.DB) }); }
    fetch(request) { return leaves(request, super.fetch(request)); }
  }
  export default {
    fetch: (request, env, ctx) => leaves(request, edge.fetch(request, { ...env, DB: slow(env.DB) }, ctx)),
  };
`;

let worker: Miniflare;
let script = "";
const state = mkdtempSync(join(tmpdir(), "dabei-concurrency-"));

const options = (instance: number, withDesk: boolean) =>
  convertV4MiniflareOptions({
    modules: true,
    script,
    compatibilityDate: "2025-06-01",
    compatibilityFlags: ["nodejs_compat"],
    ...(withDesk ? { durableObjects: { DESK: { className: "Desk", useSQLite: true } } } : {}),
    d1Databases: ["DB"],
    d1Persist: join(state, "d1"),
    kvNamespaces: ["LIC"],
    r2Buckets: ["UPLOADS", "MEDIA", "PAPERS"],
    serviceBindings: { ASSETS: () => new Response("{}", { status: 404 }) as never },
    bindings: {
      INSTANCE: String(instance),
      SECRET: "unit-test-secret-of-at-least-24-characters",
      ADMIN_PASSWORD: "unit-test-admin",
      PUBLIC_ORIGIN: "https://dabeideutsch.com",
      LEGACY_COOKIES: "keep",
      PASSWORD_ITERATIONS: "20000",
      MAIL_MOCK: "1",
      AI_MOCK: "1",
    },
  });

const statements = (file: string) =>
  readFileSync(file, "utf8")
    .split(/--> statement-breakpoint|;\s*\n/)
    .map((part) => part.replace(/^--.*$/gm, "").trim())
    .filter(Boolean);

beforeAll(async () => {
  const replaced = process.env.LEGACY_WORKER;
  const bundle = await build({
    stdin: { contents: ENTRY, resolveDir: ROOT },
    bundle: true,
    write: false,
    format: "esm",
    platform: "neutral",
    mainFields: ["module", "main"],
    conditions: ["workerd", "worker", "import"],
    external: ["node:*", "cloudflare:*"],
    plugins: replaced
      ? [{ name: "legacy", setup: (b) => void b.onResolve({ filter: /_worker\.js$/ }, () => ({ path: replaced })) }]
      : [],
  });
  script = bundle.outputFiles[0]?.text ?? "";
  worker = new Miniflare(options(0, false));
  const db = await worker.getD1Database("DB");
  const migrations = readdirSync(join(ROOT, "migrations"))
    .filter((name) => name.endsWith(".sql"))
    .sort()
    .map((name) => join(ROOT, "migrations", name));
  for (const file of [join(ROOT, "db/baseline.sql"), ...migrations]) {
    await db.batch(statements(file).map((one) => db.prepare(one)));
  }
});
afterAll(async () => {
  await worker?.dispose();
  rmSync(state, { recursive: true, force: true });
});

const call = async (path: string, cookie: string, patience: number) =>
  fetch(new URL(path, await worker.ready), { headers: { Cookie: cookie }, signal: AbortSignal.timeout(patience) });

async function newAccount(number: number): Promise<string> {
  const response = await fetch(new URL("/api/auth/register", await worker.ready), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: "Neu",
      last_name: "Hier",
      phone: `0109999${String(number).padStart(4, "0")}`,
      password: "a-new-password",
      lang: "en",
    }),
  });
  expect(response.status, await response.clone().text()).toBe(200);
  return response.headers
    .getSetCookie()
    .map((line) => line.split(";")[0])
    .join("; ");
}

it.each([
  { where: "in the Worker", withDesk: false },
  { where: "at the desks", withDesk: true },
])("answers everybody $where although other browsers leave in the middle of their first requests", async (setup) => {
  await worker.setOptions(options(0, setup.withDesk));
  const cookies: string[] = [];
  const first = setup.withDesk ? 100 : 1;
  for (let number = first; number < first + ACCOUNTS; number++) cookies.push(await newAccount(number));

  for (let round = 1; round <= ROUNDS; round++) {
    await worker.setOptions(options(round, setup.withDesk));
    await (await worker.getD1Database("DB")).prepare("DELETE FROM service_state WHERE k = 'tables'").run();
    // these open the page first and leave after 10 to 120 ms …
    const leaving = [10, 25, 45, 70, 95, 120].map(async (ms, index) =>
      (await call(`/api/me?leave=${ms}`, cookies[index] ?? "", PATIENCE)).text(),
    );
    await new Promise((ok) => setTimeout(ok, 5));
    // … while these wait for their answer
    const answers = await Promise.all(
      cookies.flatMap((cookie) =>
        ["/api/me", "/api/me", "/api/config"].map((path) =>
          call(path, cookie, PATIENCE).then(
            async (response) => `${path} ${response.status} ${(await response.text()).slice(0, 90)}`,
            (error: Error) => `${path} ${error.name}`,
          ),
        ),
      ),
    );
    await Promise.all(leaving);
    expect(
      answers.filter((answer) => !/ 200 \{/.test(answer) || answer.includes('"ok":false')),
      `round ${round}`,
    ).toEqual([]);
  }
});
