// Run from 10_platform: node tests/optorder.js  (no server, no network)
// Every bank keeps the right answer at one place. Here every list of questions is put in the order the student sees: no place may win.
// Also: a blank value in a hand-in is no answer (D17), and the minutes of a mock exam in the day plan are those of its timers (D09).
const fs = require('fs'), J = (f) => JSON.parse(fs.readFileSync('public/learn/' + f, 'utf8')), W = fs.readFileSync('public/_worker.js', 'utf8'), LJ = fs.readFileSync('public/app/learn.js', 'utf8');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c || process.env.V) console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' — ' + JSON.stringify(x).slice(0, 400))); };
const S = fs.readFileSync('public/assets/site.js', 'utf8'), win = {}; new Function('window', S.slice(S.indexOf('window.optRnd'), S.indexOf('window.arN = ')))(win);
const cut = (a, b) => { const i = W.indexOf(a); if (i < 0) throw new Error('not found: ' + a); return W.slice(i, W.indexOf(b, i)); };
const K = new Function('return (() => {' + cut('const cHash = ', '\n') + '\n' + cut('function optOrder(', '// the questions of a graded lesson') + '\n' + cut('const EXAM = {', 'const DEFAULT_ASSIGNMENTS') + '\n' + cut('function examPublic(', '\n}') + '\n}\n' + cut('const pickOf = ', '\n') + '\nreturn { optOrder, examForm, examPublic, pickOf }; })()')();
const topShare = (qs, M) => { const c = {}; let n = 0; qs.forEach((q, i) => { if ((q.o || []).length < 3) return; const at = M[i].indexOf(q.a); c[at] = (c[at] || 0) + 1; n++; }); return n ? { n, max: Math.max(...Object.values(c)) / n } : { n: 0, max: 0 }; };
const sane = (qs, M) => qs.every((q, i) => [...M[i]].sort((a, b) => a - b).join() === (q.o || []).map((_, k) => k).join());
// 1. every lesson, in the browser's order and in the server's
const lessons = []; const mc = (q) => ((q.t === 'rf' || q.t === 'order' || q.t === 'gap') ? { o: [] } : Array.isArray(q) ? { o: q[1], a: q[2] } : { o: q.o, a: q.a });
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) { for (const [f, k] of [['grammar', 'topics'], ['reading', 'texts'], ['listening', 'items'], ['exams', 'items'], ['fun', 'items']]) { let d; try { d = J(`lv/${lv}/${f}.json`); } catch { continue; } for (const x of f === 'exams' ? Object.values(d.tests).flat() : d[k]) if (Array.isArray(x.q) && x.q.length) lessons.push([lv, f, x.id, x.q.map(mc)]); } }
for (const [f, d] of [['grammar', J('grammar.json').topics]]) for (const x of d) lessons.push(['all', f, x.id, x.q.map(mc)]);
let bad = [], tot = {};
for (const [lv, f, id, qs] of lessons) for (const [who, M] of [['page', win.optMix(qs, id)], ['server', K.optOrder(qs, 'secret|' + f + '|' + id)]]) { if (!sane(qs, M)) bad.push(['lost option', lv, f, id]); const t = topShare(qs, M); if (t.n >= 3 && t.max > Math.ceil(t.n / 3) / t.n + 0.001 + (new Set(qs.map((q) => (q.o || []).length)).size > 2 ? 0.34 : 0)) bad.push([who, lv, f, id, t]); const o = tot[f] || (tot[f] = [0, 0, 0, 0]); qs.forEach((q, i) => { if (q.o && q.o.length === 3) o[M[i].indexOf(q.a)]++; }); }
ok(`${lessons.length} lessons: every option is there once, no place holds more than its share`, lessons.length >= 390 && !bad.length, bad.slice(0, 5));
for (const [f, c] of Object.entries(tot)) { const n = c[0] + c[1] + c[2]; if (n > 60) ok(`${f}: all places used alike`, Math.max(c[0], c[1], c[2]) / n < 0.4, c); }
// 2. the level exam, 40 attempts of each form: always the same place never reaches 60 % and the numbers stay those of the bank
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) for (const f of [0, 1]) { const E = K.examForm(lv, f), key = [...E.g, ...E.r.items, ...E.h.flatMap((c) => c.items)]; let worst = 0, same = 0, keyless = true, first = '';
  for (let a = 1; a <= 40; a++) { const P = K.examPublic(lv, f, a), it = [...P.grammar, ...P.reading.items, ...P.listening.flatMap((c) => c.items)]; if (JSON.stringify(P).includes('"a":')) keyless = false; if (it.some((q, i) => q.o !== key[i][1] || [...q.s].sort().join() !== q.o.map((_, k) => k).join())) same++; for (const pos of [0, 1, 2]) worst = Math.max(worst, it.filter((q, i) => q.s[pos] === key[i][2]).length / it.length); if (a === 1) first = JSON.stringify(P); }
  ok(`exam ${lv} form ${f + 1}: one place is never worth more than half`, worst <= 0.5, worst); ok(`exam ${lv} form ${f + 1}: no key, no lost option, the same order after a reload`, keyless && !same && first === JSON.stringify(K.examPublic(lv, f, 1)), same); }
// 3. a blank value is no answer
for (const v of [null, undefined, '', ' ', '\t', [], [0], {}, true, false, NaN, -1, 3, 1.5, '1.5', '0x1', '1e0', '-0', 'a']) ok(`no answer: ${JSON.stringify(v)}`, K.pickOf(v, 3) === -1, K.pickOf(v, 3));
for (const [v, r] of [[0, 0], ['0', 0], [2, 2], ['1', 1]]) ok(`answer ${JSON.stringify(v)}`, K.pickOf(v, 3) === r);
// 4. the day plan
const src = LJ.split('const mockMin = (lv) =>')[1].split(';')[0], sum = (lv) => [...src.matchAll(new RegExp(lv + ': (\\d+)', 'g'))].reduce((a, m) => a + +m[1], 0), c = [0, 0, 0]; let nm = 0, same = true; const ref = {};
for (const f of fs.readdirSync('public/learn/daily').filter((x) => /\.(ar|en|de)\.json$/.test(x))) { const d = J('daily/' + f); for (const x of d.d) { (x.quiz || []).forEach((q, i) => { if (q.o.length === 3) c[q.o.indexOf(q.a)]++; const k = d.vol + x.n + '|' + i, o = q.o.join('|'); if (ref[k] && ref[k] !== o) same = false; ref[k] = o; }); for (const t of x.tasks) if (t.k === 'mock') { nm++; if (t.m !== sum(t.go[1])) ok(`${f} day ${x.n}: minutes of the mock exam`, false, [t.m, sum(t.go[1])]); } if (x.min > 120) ok(`${f} day ${x.n}: two hours at most`, false, x.min); } }
ok('quick check of the day: the places are used alike', c[0] + c[1] + c[2] > 5000 && Math.max(...c) / (c[0] + c[1] + c[2]) < 0.35, c); ok('quick check: the same order in every language', same); ok('mock exams in the plans carry the minutes of their timers', nm > 60, nm);
// 5. nobody shows options in the order of the bank
ok('the mock exam uses the mixed order', /q\.s\.map\(\(i\) =>/.test(LJ) && !/q\.o\.map\(\(o, i\) => `<button type="button" class="o\$\{st\.ans/.test(LJ)); ok('the level exam uses the order of the attempt', /it\.s \|\|/.test(fs.readFileSync('public/app/app.js', 'utf8')));
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
