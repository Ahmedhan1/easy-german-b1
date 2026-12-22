// Every sentence the games speak, with its file and voice (input of tools/arcade_voices.py)
import fs from "node:fs";
const P = new URL("../public/arcade/", import.meta.url), rd = (f) => fs.readFileSync(new URL(f, P), "utf8");
const arr = (src, name) => { const a = src.indexOf(name + "=["), b = src.indexOf("\n];", a); return Function("d", "return " + src.slice(a + name.length + 1, b + 2))({}); };
const out = [], add = (file, voice, text) => out.push({ file, voice, text });
{ const g = arr(rd("drache/game.js"), "const missions").flat();
  g.forEach((r, i) => add(`drache/speech/${i}.mp3`, i < 8 ? "F1" : i < 16 ? "M1" : "F2", r[0].replace("…", r[1]).replace(" .", "."))); }
{ const w = arr(rd("krone/kingdom.js"), "const words").map((x) => x[0] + ". " + x[3]), o = arr(rd("krone/frontier.js"), "export const orders"), c = arr(rd("krone/frontier.js"), "export const calls"), k = arr(rd("krone/storm.js"), "export const cries"), j = arr(rd("krone/isles.js"), "export const journeys");
  [...w.map((t) => ["F1", t]), ...o.map((x) => ["M1", x[0]]), ...c.map((x) => ["M2", x[0]]), ...k.map((x) => ["M2", x[0]]), ...j.map((x) => ["F2", x[0]])].forEach(([v, t], i) => add(`krone/speech/${i}.mp3`, v, t)); }
for (const d of JSON.parse(rd("kurier/words.json")).d) for (const w of d.w) add(`kurier/speech/${(w[0] + "-" + w[1]).toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9-]/g, "")}.mp3`, "F1", `${w[0]} ${w[1]}`);
console.log(JSON.stringify(out));
