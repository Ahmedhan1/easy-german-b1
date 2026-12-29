/**
 * Uploads the media library (recorded voices, large PDFs) to R2, independently of any application deploy.
 *
 *   bun scripts/sync-media.ts            upload what is missing or different
 *   bun scripts/sync-media.ts --check    only compare; exit code 1 when something is missing
 *
 * The bucket's MD5 (etag) decides what is sent, so an unchanged library costs a handful of list calls and an
 * interrupted run simply continues. Nothing is ever deleted from the bucket.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { bucketOf, isMediaPath, MEDIA_BUCKET, PAPERS_BUCKET } from "../src/edge/media-paths";
import { listObjects, putObject } from "./r2";

const ROOT = join(import.meta.dir, "../../10_platform/public");
const PARALLEL = 6;
const CONTENT_TYPES: Record<string, string> = { mp3: "audio/mpeg", pdf: "application/pdf" };

function localFiles(): string[] {
  return ["voice", "learn/lv"].flatMap((folder) =>
    readdirSync(join(ROOT, folder), { recursive: true, encoding: "utf8" })
      .map((name) => join(ROOT, folder, name))
      .filter((path) => statSync(path).isFile())
      .map((path) => relative(ROOT, path))
      .filter((key) => isMediaPath(`/${key}`)),
  );
}

const remote = new Map([...(await listObjects(MEDIA_BUCKET)), ...(await listObjects(PAPERS_BUCKET))]);
const local = localFiles();
const pending = local.filter(
  (key) =>
    remote.get(key) !==
    createHash("md5")
      .update(readFileSync(join(ROOT, key)))
      .digest("hex"),
);
console.log(`${local.length} media files, ${local.length - pending.length} already in R2, ${pending.length} to send`);

if (process.argv.includes("--check")) process.exit(pending.length ? 1 : 0);

let sent = 0;
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    for (let key = pending.pop(); key; key = pending.pop()) {
      const type = CONTENT_TYPES[key.split(".").pop() ?? ""] ?? "application/octet-stream";
      await putObject(bucketOf(key), key, readFileSync(join(ROOT, key)), type);
      if (++sent % 500 === 0) console.log(`${new Date().toISOString()} ${sent} sent`);
    }
  }),
);
console.log(`done, ${sent} sent`);
