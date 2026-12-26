// Static audit of every exam on the site, exam by exam (no browser, no network):
//   level exams      EXAM[level] in 10_platform/public/_worker.js (served by /api/me/exam, graded on the server)
//   Zwischentests    10_platform/public/learn/exams.json  tests[level][]
//   Probeprüfungen   built in public/app/learn.js (mockExam): 4 per level, set n uses content n-1 of reading/listening/writing/speaking
// Checks per marked question: question text, ≥ 2 options, no empty or repeated option, the key points at an option;
// listening has lines to play; writing/speaking tasks exist; the 4 mock exams of a level share no text or task.
// Usage: node 12_ops/check/exams_audit.mjs [OUT_DIR]   → OUT_DIR/EXAM_BY_EXAM_TEST_REPORT.csv, exit 1 on a broken key
import fs from 'fs'; import path from 'path'; import vm from 'vm';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), PUB = path.join(ROOT, '10_platform/public');
const OUT = process.argv[2] || path.join(ROOT, 'docs/audit');
const W = fs.readFileSync(path.join(PUB, '_worker.js'), 'utf8');
const i0 = W.indexOf('const EXAM = {'); let d = 0, i1 = i0 + 'const EXAM = '.length;
for (let i = i1; i < W.length; i++) { const ch = W[i]; if (ch === '{') d++; else if (ch === '}') { d--; if (!d) { i1 = i + 1; break; } } }
const EXAM = vm.runInNewContext('(' + W.slice(i0 + 'const EXAM = '.length, i1) + ')');
const J = (f) => JSON.parse(fs.readFileSync(path.join(PUB, 'learn', f), 'utf8'));
const EX = J('exams.json'), R = J('reading.json'), H = J('listening.json'), WR = J('writing.json'), SP = J('speaking.json');
const L = fs.readFileSync(path.join(PUB, 'app/learn.js'), 'utf8'); const MOCKS = +(L.match(/const MOCKS = (\d+)/) || [])[1];
const rows = [['exam', 'kind', 'level', 'questions', 'listening_clips', 'writing_task', 'speaking_task', 'minutes', 'static_check', 'issues', 'browser_tests']];
let bad = 0;
const qcheck = (where, q, o, a, issues) => {
  if (!String(q || '').trim()) issues.push(`${where}: empty question`);
  if (!Array.isArray(o) || o.length < 2) { issues.push(`${where}: fewer than 2 options`); return; }
  if (o.some((x) => !String(x).trim())) issues.push(`${where}: empty option`);
  if (new Set(o.map((x) => String(x).trim().toLowerCase())).size !== o.length) issues.push(`${where}: repeated option`);
  if (!(Number.isInteger(a) && a >= 0 && a < o.length)) issues.push(`${where}: answer key ${a} points at no option`);
};
const add = (r, issues) => { if (issues.length) bad++; rows.push([...r, issues.length ? 'FAIL' : 'ok', issues.join(' | '), r[1] === 'level exam' ? 'levelexam.js examattempt.js examui.js' : r[1] === 'Probeprüfung' ? 'mockexam.js' : 'learn.js learn2.js']); };
// 1. level exams
const EXAM2 = vm.runInNewContext('(' + /\nconst EXAM2 = (\{[\s\S]*?\n\});\n/.exec(W)[1] + ')');
for (const [lv, E, f] of [...Object.entries(EXAM), ...Object.entries(EXAM2).map(([k, v]) => [k, v, '-form2'])]) {
  const is = [];
  E.g.forEach(([q, o, a], i) => qcheck(`Grammatik ${i + 1}`, q, o, a, is));
  if (!String(E.r.text || '').trim()) is.push('reading text empty');
  E.r.items.forEach(([q, o, a], i) => qcheck(`Lesen ${i + 1}`, q, o, a, is));
  E.h.forEach((c, k) => { if (!(c.lines || []).length) is.push(`Hören ${k + 1}: nothing to play`); c.items.forEach(([q, o, a], i) => qcheck(`Hören ${k + 1}.${i + 1}`, q, o, a, is)); });
  if (!E.w) is.push('no writing task'); if (!E.s) is.push('no speaking task');
  const n = E.g.length + E.r.items.length + E.h.reduce((s, c) => s + c.items.length, 0);
  add([`level-exam-${lv}${f || ''}`, 'level exam', lv, n, E.h.length, E.w ? 'yes' : 'no', E.s ? 'yes' : 'no', +(W.match(/const EXAM_MIN = (\d+)/) || [])[1]], is);
}
// 2. Zwischentests
for (const [lv, list] of Object.entries(EX.tests)) for (const t of list) {
  const is = []; (t.items || []).forEach(([q, o, a], i) => qcheck(`Frage ${i + 1}`, q, o, a, is)); if (!(t.items || []).length) is.push('no questions');
  const qs = (t.items || []).map((x) => x[0]); if (new Set(qs).size !== qs.length) is.push('a question appears twice');
  add([t.id, 'Zwischentest', lv, (t.items || []).length, 0, 'no', 'no', ''], is);
}
// 3. Probeprüfungen, rebuilt exactly as mockExam() picks them
const pick = (arr, n, k) => { const a = arr.slice().sort((x, y) => (x.id < y.id ? -1 : 1)); return a.length ? Array.from({ length: Math.min(n, a.length) }, (_, i) => a[(k * n + i) % a.length]) : []; };
for (const lv of Object.keys(EX.tests)) {
  const rT = R.texts.filter((t) => t.lv === lv && (t.q || []).some((q) => q.t === 'mc' || q.t === 'rf')), hT = H.items.filter((t) => t.lv === lv && (t.q || []).length);
  const wT = WR.tasks.filter((t) => t.lv === lv), sT = (SP.units || []).filter((u) => u.lv === lv && u.t), used = {};
  const mins = (EX.levels[lv]?.parts || []).map((p) => `${p.m} ${p.min}`).join(' / ');
  for (let no = 1; no <= MOCKS; no++) {
    const is = [], k = no - 1; if (!rT.length || !hT.length || !wT.length) { add([`mock-${lv}-${no}`, 'Probeprüfung', lv, 0, 0, 'no', 'no', mins], ['not enough content: the app shows "no content"']); continue; }
    const r = pick(rT, 2, k), h = pick(hT, 2, k), w = pick(wT, 1, k)[0], s = pick(sT, 1, k)[0]; let n = 0;
    r.forEach((t) => t.q.forEach((q, i) => { if (q.t === 'mc') { n++; qcheck(`Lesen ${t.id}.${i + 1}`, q.q, q.o, q.a, is); } else if (q.t === 'rf') { n++; qcheck(`Lesen ${t.id}.${i + 1}`, q.q, ['Richtig', 'Falsch'], q.a, is); } }));
    h.forEach((t) => { if (!(t.lines || t.text || t.audio || t.script)) is.push(`Hören ${t.id}: nothing to play`); t.q.forEach(([q, o, a], i) => { n++; qcheck(`Hören ${t.id}.${i + 1}`, q, o, a, is); }); });
    for (const id of [...r, ...h, w, s].filter(Boolean).map((x) => x.id)) { if (used[id]) is.push(`${id} also in Probeprüfung ${used[id]}`); else used[id] = no; }
    add([`mock-${lv}-${no}`, 'Probeprüfung', lv, n, h.length, w ? w.id : 'no', s ? s.id : 'no (module hidden)', mins], is);
  }
}
fs.mkdirSync(OUT, { recursive: true });
const csv = (v) => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
fs.writeFileSync(path.join(OUT, 'EXAM_BY_EXAM_TEST_REPORT.csv'), rows.map((r) => r.map(csv).join(',')).join('\n') + '\n');
console.log(`${rows.length - 1} exams checked, ${bad} with issues → ${path.join(OUT, 'EXAM_BY_EXAM_TEST_REPORT.csv')}`);
for (const r of rows.slice(1)) if (r[8] !== 'ok') console.log('  ' + r[0] + ': ' + r[9]);
process.exit(bad ? 1 : 0);
