/**
 * Puts the scripts and styles of this build into the upload bucket of the deployment, before the deploy itself. A deploy
 * replaces all static files at once, while tabs opened before it still ask for the old names, and for some seconds a
 * server with the previous version is asked for the new ones. Whatever is missing there, the Worker reads from here
 * (src/edge/build-files.ts). The names carry a hash of the content, so only new files are sent and none ever changes.
 *
 *   CLOUDFLARE_API_TOKEN=… bun scripts/keep-build.ts [wrangler.production.jsonc]
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { BUILD_TYPES, buildKey } from "../src/edge/build-files";
import { listObjects, putObject } from "./r2";

const ROOT = join(import.meta.dir, "..");
const config = process.argv[2] ?? "wrangler.jsonc";
const { r2_buckets } = Bun.JSONC.parse(readFileSync(join(ROOT, config), "utf8")) as {
  r2_buckets: { binding: string; bucket_name: string }[];
};
const bucket = r2_buckets.find(({ binding }) => binding === "UPLOADS")?.bucket_name;
if (!bucket) throw new Error(`${config}: no bucket for UPLOADS`);

const kept = await listObjects(bucket, "build/");
const names = readdirSync(join(ROOT, "dist/build"));
let sent = 0;
for (const name of names) {
  const key = buildKey(`/build/${name}`);
  if (!key) throw new Error(`${name}: the Worker would not serve this name`);
  if (kept.has(key)) continue;
  const type = BUILD_TYPES[name.split(".").pop() ?? ""] ?? "";
  await putObject(bucket, key, readFileSync(join(ROOT, "dist/build", name)), type);
  sent++;
}
console.log(`${bucket}: ${names.length} files of this build, ${sent} of them new, ${kept.size + sent} kept in all`);
