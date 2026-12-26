// every level plan leads through everything of its level: each lesson, text, dialogue, task, playlist and job field has a day; no day is too long; three languages have the same steps
const fs = require("fs"), path = require("path"), P = path.join(__dirname, "../public/learn"), J = (f) => JSON.parse(fs.readFileSync(path.join(P, f)));
let ok = 0, bad = 0; const T = (n, c, x = "") => { c ? ok++ : bad++; if (!c) console.log("FAIL", n, x); };
const R = J("reading.json").texts, all = { gram: J("grammar.json").topics.filter((g) => !g.xt), read: R, dict: R, hear: J("listening.json").items, write: J("writing.json").tasks, speak: J("speaking.json").units.filter((u) => u.t), fun: [...J("fun.json").items, ...J("fun.json").playlists] }, jobs = J("beruf.json").fields;
const vols = fs.readdirSync(path.join(P, "daily")).filter((f) => /^[abc][12]-.*\.ar\.json$/.test(f)).map((f) => f.slice(0, -8));
T("there are level volumes", vols.length >= 19, vols.length);
for (const v of vols) {
  const lv = v.slice(0, 2).toUpperCase(), D = J(`daily/${v}.ar.json`).d, has = new Set(D.flatMap((d) => d.tasks.filter((t) => t.p).map((t) => t.p.slice(1).join("/")))), go = new Set(D.flatMap((d) => d.tasks.filter((t) => t.go).map((t) => t.go.join("/"))));
  for (const k of Object.keys(all)) { const miss = all[k].filter((x) => x.lv === lv && !has.has(k + "/" + x.id)).map((x) => x.id); T(`${v}: every ${k} has a day`, !miss.length, miss.join(" ")); }
  T(`${v}: every job field that starts here`, jobs.filter((b) => b.lv.startsWith(lv)).every((b) => go.has("beruf/" + b.id)));
  T(`${v}: mock exam before the level exam, certificate last`, (() => { const at = (k) => D.findIndex((d) => d.tasks.some((t) => t.k === k)); return at("mock") > 0 && at("exam") > at("mock") && at("cert") >= at("exam"); })());
  const cap = +v.split('-')[1] === 60 ? 150 : +v.split('-')[1] === 75 ? 135 : 125, long = D.filter((d) => d.min > cap).map((d) => `${d.n}:${d.min}`); T(`${v}: no day longer than its package allows (a chapter and 3–4 pages a day: 90 days 2:05, 75 days 2:15, 60 days 2:30)`, !long.length, long.join(" "));
  T(`${v}: the minutes are the sum of the steps`, D.every((d) => d.min === d.tasks.reduce((a, t) => a + (t.o ? 0 : t.m), 0)));
  for (const l of ["en", "de"]) T(`${v}: ${l} has the same steps`, JSON.stringify(J(`daily/${v}.${l}.json`).d.map((d) => d.tasks.map((t) => [t.k, t.p, t.o]))) === JSON.stringify(D.map((d) => d.tasks.map((t) => [t.k, t.p, t.o]))));
}
console.log(`${ok} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
