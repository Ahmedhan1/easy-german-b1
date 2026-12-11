// Every HTML page must load its scripts and style sheets with the current content version (?v=…), or a deploy
// reaches students only when Cloudflare's 4-hour browser cache runs out. Fix: python3 tools/stamp_assets.py
// Run from 10_platform: node tests/assetstamp.mjs
import { spawnSync } from "node:child_process"; import path from "node:path"; import { fileURLToPath } from "node:url";
const tool = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "tools", "stamp_assets.py");
const r = spawnSync("python3", [tool, "--check"], { encoding: "utf8" });
console.log(r.stdout.trim());
const ok = r.status === 0;
console.log(ok ? "OK   pages carry current asset versions" : "FAIL some pages load an old asset version – run: python3 tools/stamp_assets.py");
console.log(`${ok ? 1 : 0} passed, ${ok ? 0 : 1} failed`);
