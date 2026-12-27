import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getPlatformProxy } from "wrangler";
import type edge from "../../src/edge/index";

type Env = Parameters<typeof edge.fetch>[1];

const ROOT = join(import.meta.dirname, "../..");
const SECRET = "unit-test-secret-of-at-least-24-characters";
export const ORIGIN = "https://staging.test";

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
  await run(readFileSync(join(ROOT, "db/baseline.sql"), "utf8"));
  const migrations = readdirSync(join(ROOT, "migrations"))
    .filter((name) => name.endsWith(".sql"))
    .sort()
    .map((name) => readFileSync(join(ROOT, "migrations", name), "utf8"));
  return {
    env,
    ctx: proxy.ctx as unknown as ExecutionContext,
    migrate: async () => {
      for (const migration of migrations) await run(migration);
    },
    backfill: () => run(migrations.at(-1) ?? ""),
    stop: () => proxy.dispose(),
  };
}
