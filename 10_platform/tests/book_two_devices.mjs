// One text of a book written on two devices (audit R-14): nothing a student wrote may disappear without a trace.
// The rule stands in three places (books Worker, course-book reader, app.js of our own books): all three must give the same result.   node tests/book_two_devices.mjs
import fs from 'node:fs'; import path from 'node:path';
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../05_digital/scale/');
let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' - ' + JSON.stringify(x))); };
const cut = (f) => { const t = fs.readFileSync(R + '/' + f, 'utf8'), i = t.indexOf('function keepText('); let d = 0, j = t.indexOf('{', i); for (; j < t.length; j++) { if (t[j] === '{') d++; if (t[j] === '}' && !--d) break; } return new Function(t.slice(i, j + 1) + '; return keepText;')(); };
const F = ['src/worker.js', 'reader/kursbuch.js', 'patch_app.py'].map(cut), same = (n, args, test) => { const r = F.map((f) => f(...structuredClone(args))), s = r.map((x) => JSON.stringify(x)); ok(n, s.every((x) => x === s[0]) && test(r[0]), r[0]); };
const A = 'Ich fahre morgen mit dem Zug nach Berlin.', B = 'Wir bleiben zu Hause und lernen.';
same('two different texts: the newer one stands, the other one is kept', [{ x: A }, { x: B }, null, 5], (r) => r.o.x === B && r.old.x[0] === A && r.old.x[1] === 5);
same('writing on (the text grows): nothing to keep', [{ x: A }, { x: A + ' Dort besuche ich meine Tante.' }, null, 5], (r) => !r.old.x);
same('a small correction: nothing to keep', [{ x: A }, { x: A.replace('morgen', 'heute') }, null, 5], (r) => !r.old.x);
same('the text was emptied: it is kept', [{ x: A }, { x: '' }, null, 5], (r) => r.o.x === '' && r.old.x[0] === A);
same('taken out in steps: the longest version stays', [{ x: A.slice(0, 25) }, { x: '' }, { x: [A, 3] }, 9], (r) => r.old.x[0] === A && r.old.x[1] === 3);
same('texts of different exercises are both there', [{ x: A }, { y: B }, null, 5], (r) => r.o.x === A && r.o.y === B && !Object.keys(r.old).length);
const w = (...L) => JSON.stringify(L);
same('writing on one page from two devices: all entries', [{ 'p:w': w([1, 2, 'eins', 10]) }, { 'p:w': w([5, 6, 'zwei', 9]) }, null, 5], (r) => JSON.parse(r.o['p:w']).map((e) => e[2]).sort().join() === 'eins,zwei');
same('the same spot: the newer entry, whichever copy is newer', [{ 'p:w': w([1, 2, 'neu', 20]) }, { 'p:w': w([1, 2, 'alt', 10]) }, null, 5], (r) => JSON.parse(r.o['p:w'])[0][2] === 'neu');
same('an entry that was taken out does not come back', [{ 'p:w': w([1, 2, 'weg', 10], [3, 4, 'da', 10]) }, { 'p:w': w([1, 2, '', 20], [3, 4, 'da', 10]) }, null, 5], (r) => JSON.parse(r.o['p:w']).filter((e) => e[2]).map((e) => e[2]).join() === 'da');
same('entries saved before this rule (no time) stay', [{ 'p:w': w([1, 2, 'früher']) }, { 'p:w': w([3, 4, 'jetzt', 7]) }, null, 5], (r) => JSON.parse(r.o['p:w']).length === 2);
const many = Object.fromEntries([...Array(60).keys()].map((i) => ['k' + i, [A + i, i]])); same('at most 40 earlier texts, the latest ones', [{}, {}, many, 5], (r) => Object.keys(r.old).length === 40 && !!r.old.k59 && !r.old.k5);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
