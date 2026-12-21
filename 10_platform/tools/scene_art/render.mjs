// node tools/scene_art/render.mjs <outdir> [id ...]  → <outdir>/<id>.svg and .png (768×512); convert.py makes the WebP files
import { SCENES, BILD } from "./scenes.mjs";
import { TOPICS } from "./topics.mjs";
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url), { chromium } = require("playwright");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const out = process.argv[2], only = new Set(process.argv.slice(3)); fs.mkdirSync(out, { recursive: true });
const items = Object.fromEntries([...JSON.parse(fs.readFileSync(ROOT + "/public/learn/listening.json")).items, ...JSON.parse(fs.readFileSync(ROOT + "/public/learn/speaking.json")).units].map((x) => [x.id, x]));
const jobs = [...Object.entries(SCENES).map(([id, f]) => [id, () => f(items[id] || {})]), ...Object.entries(BILD).map(([id, f]) => ["bild-" + id, f]), ...Object.entries(TOPICS)].filter(([id]) => !only.size || only.has(id));
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 768, height: 512 }, deviceScaleFactor: 1 });
for (const [id, f] of jobs) {
  const s = f(); fs.writeFileSync(`${out}/${id}.svg`, s);
  await p.setContent(`<html><body style="margin:0">${s}</body></html>`); await p.screenshot({ path: `${out}/${id}.png`, clip: { x: 0, y: 0, width: 768, height: 512 } });
}
await b.close(); console.log(jobs.length + " rendered; missing scenes:", Object.keys(items).filter((id) => !SCENES[id] && !(items[id].img)).join(", ") || "none");
