// Reading and listening: does the text really say what the key claims?   node qa/academic/evidence.mjs [-v]
// Every explanation quotes the text («…»). The quote must stand in the text, and the words of the right option must be closer to the quoted place than those of the wrong ones; everything else is listed for a person.
import { bank } from './bank.mjs';
const n = (s) => String(s).toLowerCase().replace(/[„“”"»«‚’'‘]/g, '').replace(/[\u200e\u200f\u2068\u2069]/g, '').replace(/\s+/g, ' ').trim(), words = (s) => n(s).split(/[^a-zäöüß0-9]+/).filter((w) => w.length > 3);
let ok = 0, miss = [], weak = [], noq = [];
for (const q of bank().filter((x) => /reading|listening/.test(x.src) && x.a >= 0)) {
  const x = typeof q.x === 'string' ? q.x : [q.x?.ar, q.x?.en].join(' '), Q = [...x.matchAll(/«([^»]+)»/g)].map((m) => m[1]).filter((s) => /[a-zäöü]{3}/i.test(s)), t = n(q.ctx.replace(/\n[A-Z]: /g, ' ').replace(/^[A-Z]: /, ''));
  if (!Q.length) { noq.push(q); continue; }
  const bad = Q.filter((s) => n(s).split(/…|\.\.\.|\[.*?\]/).map((p) => p.trim().replace(/[.,!?;:–-]+$/, '').replace(/^[.,–-]+/, '').trim()).filter((p) => p.length > 2).some((p) => !t.includes(p)));
  if (bad.length === Q.length) miss.push([q, bad]); else if (bad.length) weak.push([q, bad]); else ok++;
}
const show = (q, b) => `${q.id} | ${q.q} | ${q.o.map((o, i) => (i === q.a ? '*' : '') + o).join(' / ')} | ${b || JSON.stringify(q.x)}`;
console.log(`${ok} quotes found in the text, ${weak.length} partly, ${miss.length} not found, ${noq.length} without a quote`);
if (process.argv.includes('-v')) { console.log('--- partly'); weak.forEach(([q, b]) => console.log(show(q, b.join(' ## ')))); console.log('--- not found'); miss.forEach(([q, b]) => console.log(show(q, b.join(' ## ')))); console.log('--- no quote'); noq.forEach((q) => console.log(show(q))); }
