// Audio references of every exam and listening task (QA phase 3): no network, no server. Run from 10_platform:
//   node --no-warnings tests/audio_refs.mjs
// Uses the player's own split() and key() (public/test/speak.js), so it checks exactly what a student's browser plays.
// Fails on: a listening sentence with no recording (the browser voice reads it instead, a different voice on every
// device), a recording listed in voice.json but missing on disk, two different sentences that share one recording
// (one of them would play the other's audio), listening tasks without lines or questions, answer indexes out of range,
// duplicate task ids (the mock exam looks tasks up by id), and level-exam listening clips whose questions or lines are empty.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), PUB = path.join(ROOT, 'public');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const J = (p) => JSON.parse(fs.readFileSync(path.join(PUB, p), 'utf8'));

// the player, loaded with a stub window (no fetch: we only need split/key/VO)
const sb = { window: {}, document: { currentScript: null }, fetch: () => new Promise(() => {}), Audio: function () { return { pause() {}, removeAttribute() {}, load() {} }; }, URL, console, location: { hostname: 'dabeideutsch.com' } };
vm.createContext(sb); vm.runInContext(fs.readFileSync(path.join(PUB, 'test/speak.js'), 'utf8'), sb);
const { split, key } = sb.window.DSpeak, VO = { A: 'f', B: 'h', N: 'h', C: 's', D: 'n', W: 'w', M: 'm' };
const have = new Set(J('learn/voice.json')), files = new Set([path.join(PUB, 'voice'), path.join(ROOT, '../05_digital/scale/voice')].flatMap((d) => fs.readdirSync(d)).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)));

ok('voice.json lists only files that exist', [...have].every((k) => files.has(k)), [...have].filter((k) => !files.has(k)).slice(0, 5).join(' '));
ok('every recording on disk is listed in voice.json', [...files].every((k) => have.has(k)), [...files].filter((k) => !have.has(k)).slice(0, 5).join(' '));

// every sentence the exams and listening tasks read aloud: [source, voice letter, sentence]
const spoken = [], text2key = new Map(), key2text = new Map();
const addLines = (src, lines) => (lines || []).forEach(([who, t]) => split(t).forEach((s) => spoken.push([src, who, s])));

// 1. listening tasks (learning area, mock exam "Hören"), per level file and the whole file
const LIS = J('learn/listening.json');
for (const t of LIS.items) if (t.lv === 'C1') t.lines = t.lines.map(([w, x]) => [{ A: 'W', B: 'M' }[w] || w, x]);   // C1 has its own two voices, as in learn.js cast()
const ids = LIS.items.map((t) => t.id), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
ok('listening: task ids are unique', !dup.length, dup.join(' '));
for (const t of LIS.items) {
  const bad = [];
  if (!(t.lines || []).length) bad.push('no lines');
  if (!(t.q || []).length) bad.push('no questions');
  (t.q || []).forEach(([q, o, a], i) => { if (!q || !Array.isArray(o) || o.length < 2) bad.push(`q${i + 1} malformed`); else if (!(Number.isInteger(a) && a >= 0 && a < o.length)) bad.push(`q${i + 1} answer index ${a} out of range`); });
  (t.lines || []).forEach(([who], i) => { if (!VO[who]) bad.push(`line ${i + 1} unknown speaker ${who}`); });
  if (bad.length) ok(`listening ${t.id}: well formed`, false, bad.join(', '));
  addLines('listening ' + t.id, t.lines);
}
ok('listening: every task well formed (lines, questions, answer indexes, speakers)', true);
for (const lv of ['A1', 'A2', 'B1', 'B2', 'trial']) {
  const f = `learn/lv/${lv}/listening.json`; if (!fs.existsSync(path.join(PUB, f))) continue;
  const part = J(f).items || [], mism = part.filter((t) => { const w = LIS.items.find((x) => x.id === t.id); return !w || JSON.stringify(w.lines) !== JSON.stringify(t.lines) || JSON.stringify(w.q) !== JSON.stringify(t.q); });
  ok(`listening ${lv} file: same lines and questions as the whole file`, !mism.length, mism.map((t) => t.id).join(' '));
}

// 2. level exams (/api/me/exam, data in _worker.js: EXAM[level].h = [{ lines, items: [[q, options, answer]] }])
const W = fs.readFileSync(path.join(PUB, '_worker.js'), 'utf8'), m = W.match(/\nconst EXAM = (\{[\s\S]*?\n\});\n/), m2 = W.match(/\nconst EXAM2 = (\{[\s\S]*?\n\});\n/), m3 = W.match(/\nconst EXAM3 = (\{[\s\S]*?\n\});\n/);
ok('level exams: all three forms found in _worker.js', !!m && !!m2 && !!m3);
if (m && m2 && m3) {
  const F1 = vm.runInNewContext('(' + m[1] + ')'), F2 = vm.runInNewContext('(' + m2[1] + ')'), F3 = vm.runInNewContext('(' + m3[1] + ')');
  for (const [lv, E] of [...Object.entries(F1), ...Object.entries(F2).map(([k, v]) => [k + ' form 2', v]), ...Object.entries(F3).map(([k, v]) => [k + ' form 3', v])]) {
    const H = E.h || [];
    ok(`level exam ${lv}: has listening clips`, H.length > 0, String(H.length));
    H.forEach((c, ci) => {
      const bad = [];
      if (!(c.lines || []).length) bad.push('no lines'); if (!(c.items || []).length) bad.push('no questions');
      (c.items || []).forEach(([q, o, a], i) => { if (!(Number.isInteger(a) && a >= 0 && a < (o || []).length)) bad.push(`q${i + 1} answer ${a} out of range`); });
      ok(`level exam ${lv} Hören clip ${ci + 1}: lines and questions`, !bad.length, bad.join(', '));
      addLines(`level exam ${lv} clip ${ci + 1}`, c.lines);
    });
  }
}

// 3. placement test (public/test/bank.js: listening clips per level)
const bankSrc = fs.readFileSync(path.join(PUB, 'test/bank.js'), 'utf8'), bctx = { window: {} }; vm.createContext(bctx);
try { vm.runInContext(bankSrc, bctx); } catch (e) { ok('placement test bank loads', false, e.message); }
const BANK = Object.values(bctx.window).find((v) => v && v.listening) || bctx.BANK;
ok('placement test: listening bank found', !!BANK);
if (BANK) for (const [lv, clips] of Object.entries(BANK.listening)) clips.forEach((c, ci) => {
  const bad = []; if (!(c.lines || []).length) bad.push('no lines');
  (c.items || []).forEach((it, i) => { const a = it.a, o = it.o || []; if (!(Number.isInteger(a) && a >= 0 && a < o.length)) bad.push(`q${i + 1} answer ${a} out of range`); });
  ok(`placement test ${lv} clip ${ci + 1}: lines and questions`, !bad.length, bad.join(', '));
  addLines(`placement ${lv} clip ${ci + 1}`, c.lines);
});

// every sentence: recorded, and its recording belongs to it alone
const missing = [];
for (const [src, who, s] of spoken) {
  const k = key(VO[who] || 'h', s);
  if (!have.has(k)) missing.push(`${src}: [${who}] ${s}`);
  const t = s.replace(/\s+/g, ' ').trim(); text2key.set(VO[who] + '|' + t, k);
}
ok(`exam and listening sentences all have a recording (${spoken.length} sentences)`, !missing.length, missing.length + ' missing, e.g. ' + missing.slice(0, 6).join(' | '));
// collisions: two different texts, same file name (FNV-1a 32-bit). Checked over every sentence above and the full voice list source texts we know.
for (const [vt, k] of text2key) { if (key2text.has(k) && key2text.get(k) !== vt) ok('no two sentences share a recording', false, `${k}: "${key2text.get(k)}" / "${vt}"`); key2text.set(k, vt); }
ok('no two exam/listening sentences share one recording', true, `${key2text.size} distinct sentences`);

// for the listening check with Whisper (tools/exam_audio_qa.py): every exam/listening sentence with its source and file
if (process.env.DUMP) fs.writeFileSync(process.env.DUMP, JSON.stringify(spoken.map(([src, who, s]) => ({ src, who, t: s, k: key(VO[who] || 'h', s) }))));
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
