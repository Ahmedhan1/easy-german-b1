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
import { isMediaPath, MEDIA_BUCKET } from "../src/edge/media-paths";

const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID ?? "4679bb21f13d7a85e83c68ea96972c34";
const API = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/r2/buckets/${MEDIA_BUCKET}/objects`;
const AUTH = { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN ?? ""}` };
const ROOT = join(import.meta.dir, "../../10_platform/public");
const PARALLEL = 6;
/** Cloudflare allows 1,200 API calls in five minutes for the whole account; this leaves a third of them for deploys. */
const CALL_INTERVAL_MS = 375;
const CONTENT_TYPES: Record<string, string> = { mp3: "audio/mpeg", pdf: "application/pdf" };

interface ListPage {
  success: boolean;
  result: { key: string; etag: string; size: number }[];
  result_info?: { cursor?: string; is_truncated?: boolean };
}

let nextCall = 0;
async function waitForTurn() {
  const start = Math.max(Date.now(), nextCall);
  nextCall = start + CALL_INTERVAL_MS;
  await Bun.sleep(start - Date.now());
}

async function call(url: string, init: RequestInit = {}): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    await waitForTurn();
    const response = await fetch(url, { ...init, headers: { ...AUTH, ...init.headers } }).catch(
      () => new Response(null, { status: 599 }),
    );
    if (response.ok) return response;
    if (attempt === 8 || (response.status < 500 && response.status !== 429)) {
      throw new Error(`HTTP ${response.status} for ${url}: ${(await response.text()).slice(0, 200)}`);
    }
    const wait = Number(response.headers.get("retry-after")) || Math.min(60, 2 ** attempt);
    await Bun.sleep(wait * 1000);
  }
}

async function remoteFiles(): Promise<Map<string, string>> {
  const files = new Map<string, string>();
  let cursor = "";
  do {
    const query = new URLSearchParams({ per_page: "1000", ...(cursor && { cursor }) });
    const page = (await (await call(`${API}?${query}`)).json()) as ListPage;
    for (const object of page.result) files.set(object.key, object.etag);
    cursor = page.result_info?.is_truncated ? (page.result_info.cursor ?? "") : "";
  } while (cursor);
  return files;
}

function localFiles(): string[] {
  return ["voice", "learn/lv"].flatMap((folder) =>
    readdirSync(join(ROOT, folder), { recursive: true, encoding: "utf8" })
      .map((name) => join(ROOT, folder, name))
      .filter((path) => statSync(path).isFile())
      .map((path) => relative(ROOT, path))
      .filter((key) => isMediaPath(`/${key}`)),
  );
}

const remote = await remoteFiles();
const local = localFiles();
const pending = local.filter(
  (key) =>
    remote.get(key) !==
    createHash("md5")
      .update(readFileSync(join(ROOT, key)))
      .digest("hex"),
);
console.log(
  `${local.length} media files, ${local.length - pending.length} already in ${MEDIA_BUCKET}, ${pending.length} to send`,
);

if (process.argv.includes("--check")) process.exit(pending.length ? 1 : 0);

let sent = 0;
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    for (let key = pending.pop(); key; key = pending.pop()) {
      const type = CONTENT_TYPES[key.split(".").pop() ?? ""] ?? "application/octet-stream";
      await call(`${API}/${encodeURI(key)}`, {
        method: "PUT",
        headers: { "Content-Type": type },
        body: readFileSync(join(ROOT, key)),
      });
      if (++sent % 500 === 0) console.log(`${new Date().toISOString()} ${sent} sent`);
    }
  }),
);
console.log(`done, ${sent} sent`);
