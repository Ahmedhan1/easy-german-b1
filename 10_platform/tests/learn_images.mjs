// No server. Speaking and Listening pictures: every unit/item has one, each a 768×512 WebP photo within 80 KB (tools/scene_art/import_owner_photos.py),
// the picture-description units point at a picture made for their model text, every reading story has its own photo,
// and the daily reading has a photo for each practice place and each news category.
// Run from 10_platform: node tests/learn_images.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), IMG = ROOT + "/public/learn/img/";
const J = (f) => JSON.parse(fs.readFileSync(ROOT + "/public/learn/" + f + ".json", "utf8"));
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : fail++; console.log((c ? "OK   " : "FAIL ") + n + (x ? " — " + x : "")); };
const webp = (f) => { const b = fs.readFileSync(f); if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const k = b.toString("ascii", 12, 16); if (k === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === "VP8L") { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; } if (k === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; return null; };
// a lesson without a picture of its own borrows one (platform/src/web/frame/lesson-pictures.ts)
const BORROWED = Object.fromEntries([...fs.readFileSync(new URL("../../platform/src/web/frame/lesson-pictures.ts", import.meta.url), "utf8").matchAll(/"([\w-]+)": "([\w-]+)"/g)].map((m) => [m[1], m[2]]));
const files = [...J("listening").items.map((x) => "gen/" + (BORROWED[x.id] || x.id) + ".webp"), ...J("speaking").units.map((u) => u.img || "gen/" + u.id + ".webp")];
const bad = [], big = [];
for (const f of files) { const p = IMG + f; if (!fs.existsSync(p)) { bad.push(f + " missing"); continue; } const d = webp(p); if (!d || (f.startsWith("gen/") || f.startsWith("scene/")) && (d[0] !== 768 || d[1] !== 512)) bad.push(f + " " + d); if (fs.statSync(p).size > 80 * 1024) big.push(f + " " + Math.round(fs.statSync(p).size / 1024) + " KB"); }
ok(files.length + " Speaking/Listening pictures exist as 768×512 WebP", !bad.length, bad.slice(0, 5).join(", "));
ok("every picture is within the 80 KB photo budget", !big.length, big.slice(0, 5).join(", "));
const bild = J("speaking").units.filter((u) => u.kind === "bild"), drawn = { "s-a1-bild-markt": "scene/markt.webp", "s-a1-wohnung": "scene/wohnung.webp", "s-a2-bild-klinik": "scene/klinik.webp", "s-b1-bild-pflege": "scene/pflege.webp", "s-b2-bild-uni": "scene/uni.webp" };
ok("picture-description units whose photo did not match the model text use the drawn picture", Object.entries(drawn).every(([id, f]) => bild.find((u) => u.id === id)?.img === f));
for (const lv of ["A1", "A2", "B1", "B2", "C1"]) { const s = JSON.parse(fs.readFileSync(`${ROOT}/public/learn/lv/${lv}/speaking.json`, "utf8")); ok(lv + ": the per-level file has the same pictures", s.units.every((u) => (u.img || "") === (J("speaking").units.find((x) => x.id === u.id).img || ""))); }
for (const f of ["reading", ...["A1", "A2", "B1", "B2", "C1", "trial"].map((l) => "lv/" + l + "/reading")]) {
  const T = J(f).texts, miss = T.filter((t) => !t.img || !fs.existsSync(IMG + t.img) || /\.svg$/.test(t.img)).map((t) => t.id);
  ok(f + ": every story has a photo (" + T.length + ")", !miss.length, miss.slice(0, 5).join(", "));
}
const story = fs.readdirSync(IMG + "read").filter((f) => { const d = webp(IMG + "read/" + f); return !d || d[0] !== 768 || d[1] !== 512 || fs.statSync(IMG + "read/" + f).size > 80 * 1024; });
ok("story photos are 768×512 WebP within 80 KB", !story.length, story.join(", "));
const W = fs.readFileSync(ROOT + "/public/_worker.js", "utf8"), cats = JSON.parse(/const RD_CATS = (\[[^\]]+\])/.exec(W)[1]), places = JSON.parse(/const RD_PLACES = (\[[^\]]+\])/.exec(W)[1]);
const slug = (c) => c.toLowerCase().replace(/ü/g, "ue").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ß/g, "ss").replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
const rdMiss = [...cats.map((c) => "rd/" + slug(c) + ".webp"), ...places.map((p) => "rd/practice-" + p + ".webp")].filter((f) => !fs.existsSync(IMG + f));
ok("daily reading: a photo for each of " + cats.length + " categories and " + places.length + " practice places", !rdMiss.length && places.length === 7, rdMiss.join(", "));
const pages = ["home", "city", "shop", "student"].filter((n) => !fs.existsSync(ROOT + "/public/assets/photo/" + n + ".webp") || fs.statSync(ROOT + "/public/assets/photo/" + n + ".webp").size > 120 * 1024);
ok("page photos exist within 120 KB", !pages.length, pages.join(", "));
console.log(`${pass} passed, ${fail} failed`); process.exitCode = fail ? 1 : 0;
