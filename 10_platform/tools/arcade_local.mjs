// Puts the listed Arcade files (paths below arcade_media/, one per line) into the LOCAL bucket of `wrangler dev` / `pages dev`,
// in one process: one `wrangler r2 object put` per file took most of an hour on every test runner.
//   npx --yes -p wrangler@4.176.0 node tools/arcade_local.mjs <list.txt> <state directory>     (called by tools/arcade_r2.sh --local)
import { execSync } from "node:child_process";
import { readFileSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, resolve } from "node:path";
const { getPlatformProxy } = createRequire(realpathSync(execSync("command -v wrangler").toString().trim()))("wrangler");
const TYPES = { ".mp3": "audio/mpeg", ".webp": "image/webp", ".json": "application/json" }, [list, state] = process.argv.slice(2);
const local = await getPlatformProxy({ configPath: "wrangler.toml", persist: { path: resolve(state, "v3") } });
const bucket = local.env.UPLOADS, files = readFileSync(list, "utf8").split("\n").filter(Boolean), total = files.length;
await Promise.all(Array.from({ length: 8 }, async () => { for (let k = files.pop(); k; k = files.pop()) await bucket.put("arcade/" + k, readFileSync("arcade_media/" + k), { httpMetadata: { contentType: TYPES[extname(k)] } }); }));
await local.dispose(); console.log(`${total} files put into the local bucket`);
