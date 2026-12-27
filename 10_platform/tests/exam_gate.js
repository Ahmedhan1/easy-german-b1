// Run from 10_platform: node tests/exam_gate.js  (no server)
// The level exam opens by the same rule as the course page (D16): normally a hand-in counts, with COURSE_FINAL_GRADES=1 the last hand-in must be reviewed with 80 or more.
// And a blank value in the exam form scores nothing at every level (D17).
const W = require('fs').readFileSync('public/_worker.js', 'utf8'), cut = (a, b) => { const i = W.indexOf(a); if (i < 0) throw new Error(a); return W.slice(i, W.indexOf(b, i)); };
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c) console.log('FAIL ' + n + ' — ' + JSON.stringify(x)); };
const mk = new Function('assignmentsFor', 'courseTables', 'SINCE', 'weakOf', cut('const soon = ', '/** an object whose') + cut('const CPASS = ', ',') + ';\n' + cut('const aiMark = ', '/** @returns') + cut('const hwMark = ', '// what the plan') + cut('async function examStatus(', '/** the chosen option') + 'return examStatus;');
const status = async (strict, subs, rule = null) => { const DB = { prepare: (q) => ({ first: async () => (rule ? { value: JSON.stringify(rule) } : null), bind: () => ({ all: async () => ({ results: subs.map((s, i) => ({ id: i + 1, ...s })) }), first: async () => null }) }) }; return mk(async () => [1, 2].map((id) => ({ id, required: 1 })), async () => {}, () => "''", () => [])({ DB, COURSE_FINAL_GRADES: strict ? '1' : undefined }, 7, 'A1'); };
(async () => {
  const good = { assignment_id: 1, status: 'reviewed', grade: 90 }, T = [
    ['nothing handed in', [], 0, 0], ['handed in, not reviewed', [good, { assignment_id: 2, status: 'submitted', grade: null }], 1, 0], ['reviewed with 0', [good, { assignment_id: 2, status: 'reviewed', grade: 0 }], 1, 0],
    ['reviewed with 79', [good, { assignment_id: 2, status: 'reviewed', grade: 79 }], 1, 0], ['reviewed with 80', [good, { assignment_id: 2, status: 'reviewed', grade: 80 }], 1, 1], ['asked for a new version', [good, { assignment_id: 2, status: 'redo', grade: 50 }], 0, 0],
    ['new version handed in', [good, { assignment_id: 2, status: 'redo', grade: 50 }, { assignment_id: 2, status: 'submitted', grade: null }], 1, 0], ['new version reviewed', [good, { assignment_id: 2, status: 'redo', grade: 50 }, { assignment_id: 2, status: 'reviewed', grade: 85 }], 1, 1],
    ['handed in, then asked for a new version', [good, { assignment_id: 2, status: 'submitted', grade: null }, { assignment_id: 2, status: 'redo', grade: 40 }], 0, 0]];
  for (const [n, s, a, b] of T) { const x = await status(false, s), y = await status(true, s); ok(`${n}: normal rule`, x.eligible === !!a, x); ok(`${n}: with final grades`, y.eligible === !!b, y); }
  const forms = new Function(cut('const EXAM = ', 'const EXAM_POINTS') + 'return [EXAM, EXAM2, EXAM3]')(), mark = new Function('E', 'A', cut('const pickOf = ', '\n') + '\n' + cut('const mcItems = [...E.g.map', 'const s = await getSettings(env), cfg = s.ai;') + 'return detail');
  for (const [i, F] of forms.entries()) for (const [lv, E] of Object.entries(F)) { for (const [n, v] of [['nothing', undefined], ['null', null], ['empty text', ''], ['a blank', ' '], ['false', false], ['an empty list', []]]) { const r = mark(E, new Proxy({}, { get: () => v })); ok(`${lv} form ${i + 1}: ${n} scores nothing`, Object.values(r).every((x) => x === 0), r); }
    const A = {}; E.g.forEach((x, k) => (A['g' + k] = x[2])); E.r.items.forEach((x, k) => (A['r' + k] = String(x[2]))); E.h.forEach((c, ci) => c.items.forEach((x, k) => (A[`h${ci}_${k}`] = x[2]))); const r = mark(E, A); ok(`${lv} form ${i + 1}: all right is 100`, Object.values(r).every((x) => x === 100), r); }
  // the switch of the owner (admin, settings «exam opens after the trainer has seen every homework»; audit R-01)
  const h = (s2) => status(false, [good, { assignment_id: 2, grade: null, ...s2 }], { exam_review: true }), w = await h({ status: 'submitted' }), d = await h({ status: 'done' }), s = await h({ status: 'reviewed', grade: 40 }), x = await h({ status: 'redo' });
  ok('switch on: handed in is not enough, the student reads what it waits for', !w.eligible && w.open === 1 && w.unseen === 1 && !d.eligible, w); ok('switch on: seen by the trainer opens it, whatever the mark', s.eligible && !s.unseen, s); ok('switch on: a new version is asked for', !x.eligible && !x.unseen, x);
  ok('switch off: as before', (await status(false, [good, { assignment_id: 2, status: 'submitted' }], { exam_review: false })).eligible);
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
