/**
 * Uploads media to R2, independently of any application deploy: the library (recorded voices, large PDFs), or the files of
 * the games for the staging copy.
 *
 *   bun scripts/sync-media.ts            upload what is missing or different
 *   bun scripts/sync-media.ts --check    only compare; exit code 1 when something is missing
 *   bun scripts/sync-media.ts --voices   only the recorded voices, where the PDFs are not at hand
 *   … --staging-games                    the pictures, voices and texts of the games, into the bucket of staging only
 *
 * The bucket's MD5 (etag) decides what is sent, so an unchanged library costs a handful of list calls and an
 * interrupted run simply continues. Nothing is ever deleted from the bucket. The games of production have their own tool
 * (10_platform/tools/arcade_r2_sync.py).
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { bucketOf, isMediaPath, MEDIA_BUCKET, PAPERS_BUCKET } from "../src/edge/media-paths";
import { listObjects, putObject } from "./r2";

const SITE = join(import.meta.dir, "../../10_platform");
const STAGING_UPLOADS = "dabei-staging-uploads";
const PARALLEL = 6;
const CONTENT_TYPES: Record<string, string> = {
  mp3: "audio/mpeg",
  pdf: "application/pdf",
  webp: "image/webp",
  json: "application/json",
};

interface MediaFile {
  bucket: string;
  key: string;
  path: string;
}
const filesIn = (folder: string) =>
  readdirSync(folder, { recursive: true, encoding: "utf8" }).filter((name) => statSync(join(folder, name)).isFile());

const library = (): MediaFile[] =>
  (process.argv.includes("--voices") ? ["voice"] : ["voice", "learn/lv"]).flatMap((folder) =>
    filesIn(join(SITE, "public", folder))
      .map((name) => `${folder}/${name}`)
      .filter((key) => isMediaPath(`/${key}`))
      .map((key) => ({ bucket: bucketOf(key), key, path: join(SITE, "public", key) })),
  );
const stagingGames = (): MediaFile[] =>
  filesIn(join(SITE, "arcade_media"))
    .filter((name) => /\.(mp3|webp|json)$/.test(name))
    .map((name) => ({ bucket: STAGING_UPLOADS, key: `arcade/${name}`, path: join(SITE, "arcade_media", name) }));

const isForGames = process.argv.includes("--staging-games");
const local = isForGames ? stagingGames() : library();
const remote = new Map(
  isForGames
    ? await listObjects(STAGING_UPLOADS, "arcade/")
    : [...(await listObjects(MEDIA_BUCKET)), ...(await listObjects(PAPERS_BUCKET))],
);
const pending = local.filter(
  ({ key, path }) => remote.get(key) !== createHash("md5").update(readFileSync(path)).digest("hex"),
);
console.log(`${local.length} media files, ${local.length - pending.length} already in R2, ${pending.length} to send`);

if (process.argv.includes("--check")) process.exit(pending.length ? 1 : 0);

let sent = 0;
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    for (let file = pending.pop(); file; file = pending.pop()) {
      const { bucket, key, path } = file;
      const type = CONTENT_TYPES[key.split(".").pop() ?? ""] ?? "application/octet-stream";
      await putObject(bucket, key, readFileSync(path), type);
      if (++sent % 500 === 0) console.log(`${new Date().toISOString()} ${sent} sent`);
    }
  }),
);
console.log(`done, ${sent} sent`);
