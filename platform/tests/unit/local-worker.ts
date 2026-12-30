import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getPlatformProxy } from "wrangler";
import type edge from "../../src/edge/index";
import { memoryBucket, memoryDatabase, memoryStore } from "./memory-database";

type Env = Parameters<typeof edge.fetch>[1];

const ROOT = join(import.meta.dirname, "../..");
export const SITE = join(ROOT, "../10_platform/public");
export const SECRET = "unit-test-secret-of-at-least-24-characters";
export const ORIGIN = "https://staging.test";

const baseline = () => readFileSync(join(ROOT, "db/baseline.sql"), "utf8");
const migrationFiles = () =>
  readdirSync(join(ROOT, "migrations"))
    .filter((name) => name.endsWith(".sql"))
    .sort()
    .map((name) => readFileSync(join(ROOT, "migrations", name), "utf8"));

/**
 * The old Worker does not know questions with a gap to fill in, so the comparison leaves them out of the lessons for
 * both sides. How they are marked is tested in written-forms.test.ts and in the browser.
 */
const withoutGaps = (text: string) =>
  JSON.stringify(JSON.parse(text), (_, value) =>
    Array.isArray(value) ? value.filter((entry) => entry?.t !== "gap") : value,
  );
/** The static files of the site. */
const siteFiles = {
  fetch: async (request: Request) => {
    const file = join(SITE, new URL(request.url).pathname);
    if (!existsSync(file)) return new Response(null, { status: 404 });
    if (file.endsWith("/grammar.json")) return new Response(withoutGaps(readFileSync(file, "utf8")));
    return new Response(readFileSync(file));
  },
} as unknown as Fetcher;

/** The bindings a Worker needs for its API, all of them in memory. */
export const startMemoryEnvironment = () => ({
  env: {
    ASSETS: siteFiles,
    DB: memoryDatabase([baseline(), ...migrationFiles()]),
    UPLOADS: memoryBucket(),
    LIC: memoryStore() as unknown as KVNamespace,
    SECRET,
    PUBLIC_ORIGIN: ORIGIN,
    PASSWORD_ITERATIONS: "30000",
    LEGACY_COOKIES: "keep",
  },
  ctx: { waitUntil: () => undefined, passThroughOnException: () => undefined },
  stop: async () => undefined,
});

const statements = (sql: string) =>
  sql
    .split(/--> statement-breakpoint|;\s*\n/)
    .map((part) => part.replace(/^--.*$/gm, "").trim())
    .filter(Boolean);

/** An empty in-memory copy of the bindings of the staging Worker, with the production table structure. */
export async function startLocalEnvironment() {
  const proxy = await getPlatformProxy<Env>({ configPath: join(ROOT, "wrangler.jsonc"), persist: false });
  const env = { ...proxy.env, SECRET, PUBLIC_ORIGIN: ORIGIN, PASSWORD_ITERATIONS: "30000" };
  const run = async (sql: string) => {
    await env.DB.batch(statements(sql).map((statement) => env.DB.prepare(statement)));
  };
  await run(baseline());
  const migrations = migrationFiles();
  return {
    env,
    ctx: proxy.ctx as unknown as ExecutionContext,
    migrate: async () => {
      for (const migration of migrations) await run(migration);
    },
    backfill: () => run(migrations.find((sql) => sql.includes("INSERT")) ?? ""),
    stop: () => proxy.dispose(),
  };
}
