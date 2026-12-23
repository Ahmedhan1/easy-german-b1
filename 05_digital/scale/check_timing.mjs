// Do the line times (timing/band<N>.json) still belong to the chapters of the live books? Run after every change to book data
// (removing a chapter renumbers the rest; without new timings the app silently falls back to whole seconds).
//   node check_timing.mjs <folder with the live band<N>.js>      exit 1 = run align_timing.py again
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path';
const dir = process.argv[2], here = path.dirname(new URL(import.meta.url).pathname); let ok = 0; const bad = [];
for (const f of fs.readdirSync(dir).filter((x) => /^band\d+\.js$/.test(x))) {
  const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), c, { timeout: 5000 });
  const n = f.slice(4, -3), tf = path.join(here, 'timing', `band${n}.json`), T = fs.existsSync(tf) ? JSON.parse(fs.readFileSync(tf)).chapters : {};
  for (const ch of c.window.BOOK.chapters) {
    if (!ch.transcript || !ch.transcript.length) continue; const x = T[ch.kap];
    x && x.n === ch.transcript.length && x.video === ch.video_id && x.t.every((t, i) => i === 0 || t >= x.t[i - 1]) ? ok++ : bad.push(`band${n} ${ch.kap}`);
  }
}
console.log(`${ok} chapters match, ${bad.length} do not${bad.length ? ': ' + bad.join(', ') : ''}`); process.exit(bad.length ? 1 : 0);
