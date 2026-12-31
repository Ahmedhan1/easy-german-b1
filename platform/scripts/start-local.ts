/**
 * Runs the new Worker on this computer against the local database of the existing site (tools/bootstrap_local.py), so the
 * existing test suites can compare both. The configuration is written to .wrangler/ on every start and is only meant for
 * `wrangler dev`: it must never be deployed, because the local database is stored under the id of the production one.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { getPlatformProxy } from "wrangler";
import { isMediaPath } from "../src/edge/media-paths";

const ROOT = join(import.meta.dir, "..");
const SITE = join(ROOT, "../10_platform");
const STATE = join(SITE, ".wrangler/state");
const PORT = process.env.PORT ?? "8790";

const siteConfig = Bun.TOML.parse(readFileSync(join(SITE, "wrangler.toml"), "utf8")) as {
  d1_databases: { database_id: string }[];
  kv_namespaces: { id: string }[];
  vars: Record<string, string>;
};
const secrets = Object.fromEntries(
  readFileSync(join(SITE, ".dev.vars"), "utf8")
    .split("\n")
    .filter((line) => line.includes("="))
    .map((line) => [line.slice(0, line.indexOf("=")).trim(), line.slice(line.indexOf("=") + 1).trim()]),
);
const staging = Bun.JSONC.parse(readFileSync(join(ROOT, "wrangler.jsonc"), "utf8")) as Record<string, unknown> & {
  assets: object;
  vars: Record<string, string>;
};

const configPath = join(ROOT, `.wrangler/local-${PORT}.json`);
mkdirSync(join(ROOT, ".wrangler"), { recursive: true });
writeFileSync(
  configPath,
  JSON.stringify({
    ...staging,
    $schema: undefined,
    name: "dabei-local",
    main: join(ROOT, "scripts/local-worker.ts"),
    workers_dev: false,
    assets: { ...staging.assets, directory: join(ROOT, "dist") },
    d1_databases: [
      { binding: "DB", database_name: "dabei-local", database_id: siteConfig.d1_databases[0]?.database_id },
    ],
    kv_namespaces: [{ binding: "LIC", id: siteConfig.kv_namespaces[0]?.id }],
    r2_buckets: [
      { binding: "UPLOADS", bucket_name: "dabei-uploads" },
      { binding: "MEDIA", bucket_name: "dabei-media" },
      { binding: "PAPERS", bucket_name: "dabei-papers" },
    ],
    // the meter sees the queries of the Worker only
    ...(process.env.D1_METER || process.env.NO_DESK ? { durable_objects: undefined, migrations: undefined } : {}),
    vars: {
      ...siteConfig.vars,
      ...secrets,
      // counts every database query, for tests/d1_budget.js
      ...(process.env.D1_METER ? { D1_METER: "1" } : {}),
      LEGACY_COOKIES: staging.vars.LEGACY_COOKIES,
      PASSWORD_ITERATIONS: staging.vars.PASSWORD_ITERATIONS,
      PUBLIC_ORIGIN: `http://127.0.0.1:${PORT}`,
    },
  }),
);

const local = await getPlatformProxy<{ MEDIA: R2Bucket; PAPERS: R2Bucket; DB: D1Database }>({
  configPath,
  persist: { path: join(STATE, "v3") },
});
for (const [bucket, folder] of [
  [local.env.MEDIA, "voice"],
  [local.env.PAPERS, "learn/lv"],
] as const) {
  // only what is new or was recorded again; asking the local bucket for its list takes most of a minute
  const listFile = join(STATE, `loaded-${folder.replace("/", "-")}.json`);
  const known = existsSync(listFile) && (await bucket.list({ limit: 1 })).objects.length;
  const sizes: Record<string, number> = known ? JSON.parse(readFileSync(listFile, "utf8")) : {};
  const root = join(SITE, "public");
  for (const name of readdirSync(join(root, folder), { recursive: true, encoding: "utf8" })) {
    const key = relative(root, join(root, folder, name));
    if (!isMediaPath(`/${key}`)) continue;
    const { size } = statSync(join(root, key));
    if (sizes[key] === size) continue;
    sizes[key] = size;
    await bucket.put(key, readFileSync(join(root, key)), {
      httpMetadata: { contentType: key.endsWith(".pdf") ? "application/pdf" : "audio/mpeg" },
    });
  }
  writeFileSync(listFile, JSON.stringify(sizes));
}
// all of them can run again at any time, except the first
for (const name of readdirSync(join(ROOT, "migrations"))
  .filter((file) => file.endsWith(".sql"))
  .sort()) {
  const exists = await local.env.DB.prepare("SELECT 1 FROM sqlite_master WHERE name = 'auth_user'").first();
  if (exists && name.startsWith("0000")) continue;
  const sql = readFileSync(join(ROOT, "migrations", name), "utf8");
  const statements = sql.split("--> statement-breakpoint").map((part) => local.env.DB.prepare(part.trim()));
  await local.env.DB.batch(statements);
}
await local.dispose();

const server = Bun.spawn(
  [
    "bunx",
    "wrangler",
    "dev",
    "--config",
    configPath,
    "--port",
    PORT,
    "--ip",
    "127.0.0.1",
    "--inspector-port",
    "0",
    "--persist-to",
    STATE,
  ],
  { cwd: ROOT, stdio: ["ignore", "inherit", "inherit"] },
);
process.exit(await server.exited);
