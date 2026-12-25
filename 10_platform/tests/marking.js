// Marking of homework: what the school teaches is never marked as wrong, real mistakes stay.  node tests/marking.js
// Part 1 runs the rules of public/_worker.js themselves over all writing and speaking tasks; part 2 (BASE) hands in through the API.
const fs = require('fs'), path = require('path'), P = path.join(__dirname, '../public'), W = fs.readFileSync(P + '/_worker.js', 'utf8'), J = (f) => JSON.parse(fs.readFileSync(P + f, 'utf8'));
const a = W.indexOf('const plainDe ='), b = W.indexOf('/** what the school itself says about a task'), c = W.indexOf('const unfinished ='), v = W.indexOf('function aiView('); if ([a, b, c, v].some((x) => x < 0)) throw new Error('worker changed: marking rules not found');
const M = new Function('str', W.slice(a, b) + W.slice(c, W.indexOf('\n', c)) + '\n' + W.slice(v, W.indexOf('\n}\n', v) + 3) + 'return { cleanMarks, fixText, markSays, unfinished, aiView, plainDe };')((x, n) => String(x || '').slice(0, n));
let n = 0, bad = 0; const ok = (t, y, x = '') => { y ? n++ : bad++; if (!y || process.env.V) console.log((y ? 'ok   ' : 'FAIL ') + t + (y ? '' : ' ' + JSON.stringify(x).slice(0, 400))); };
const mk = (o, k, e = 'قاعدة') => ({ original: o, corrected: k, explanation: e }), ref = (t) => ({ say: t.red, model: t.model, points: t.points, words: t.words });
const WT = J('/learn/writing.json').tasks, SU = J('/learn/speaking.json').units, by = (id) => WT.find((x) => x.id === id);
(async () => {
  // ---- the content: every list in the student's language, one phrase per button, model answers complete
  for (const t of [...WT, ...SU]) ok(`${t.id}: check list in Arabic and English`, t.ck && t.ck.ar.length === t.check.length && t.ck.en.length === t.check.length && t.ck.ar.every((x) => /[\u0600-\u06FF]/.test(x)), t.ck);
  ok('every writing task has its own title in three languages', new Set(WT.map((t) => t.n.ar)).size === WT.length && WT.every((t) => t.n.de && t.n.en));
  ok('titles of the homework plan differ', Object.values(J('/learn/hwplan.json')).every((L) => new Set(L.map((x) => x.title)).size === L.length));
  ok('no phrase with a slash', !WT.some((t) => t.red.some((x) => /\s\/\s|\p{L}\/\p{L}/u.test(x))));
  // ---- whatever the marker says about the model answer or a taught phrase is not shown
  let wrong = []; for (const t of WT) { const R = ref(t), S = t.model.split(/(?<=[.!?])\s+|\n+/).filter(Boolean); for (const s of S) if (M.cleanMarks([mk(s, s.replace(/\w+/, 'Falsch'))], t.model, R).length) wrong.push([t.id, s]);
    for (const x of t.red) { const full = x.replace(/…/g, 'Morgen'), txt = t.model + '\n' + full; if (!x.includes('…') && M.cleanMarks([mk(x, x + ' bitte sehr')], txt, R).length) wrong.push([t.id, x]); }
    if (M.unfinished(t.model, R)) wrong.push([t.id, 'model unfinished']); }
  for (const u of SU) { const model = u.lines.map((x) => x[1]).join('\n'); for (const [, s] of u.lines) if (M.cleanMarks([mk(s, 'Etwas ganz anderes')], model, { say: u.phr.map((x) => x[0]), model }, true).length) wrong.push([u.id, s]); }
  ok('model answers and taught phrases are never marked as wrong', !wrong.length, wrong.slice(0, 5));
  // ---- false corrections that a student really got
  const T = 'Liebe Frau Wagner,\nes tut mir leid, aber ich kann morgen nicht zum Kurs kommen. Ich bin krank. Was sind die Hausaufgaben? Mein Hobby ist Fußballspielen.\nViele Grüße\nHassan', R = ref(by('a1-w1'));
  for (const [o, k, e] of [['Liebe Frau Wagner,', 'Sehr geehrte Frau Wagner,'], ['Viele Grüße', 'Mit freundlichen Grüßen'], ['Was sind die Hausaufgaben?', 'Könnten Sie mir bitte die Hausaufgaben mitteilen?'], ['es tut mir leid', 'Es tut mir leid'], ['Ich bin krank.', 'Ich bin krank.'], ['Ich bin krank.', 'Ich bin krank'], ['Hassan', '[Name]'],
    ['Fußballspielen', 'Fußball spielen'], ['Ich bin sehr müde', 'Ich bin müde'], ['kann morgen nicht', 'könnte morgen nicht', 'صيغة أكثر لباقة'], ['zum Kurs kommen', 'zum Kurs kommen, …']]) ok(`false correction gone: ${o} -> ${k}`, !M.cleanMarks([mk(o, k, e)], T, R).length);
  // ---- real mistakes stay, once, and the corrected text is the learner's own text
  const E = 'Liebe Frau Wagner,\nich kann nicht kommen, weil ich bin krank. Ich habe ein Termin. ich gehe zum artzt.\nViele Grüße\nAli', C = M.cleanMarks([mk('weil ich bin krank', 'weil ich krank bin'), mk('ein Termin', 'einen Termin'), mk('ich gehe', 'Ich gehe'), mk('artzt', 'Arzt'), mk('Termin', 'Termine'), mk('weil ich bin krank', 'weil ich krank bin')], E, R);
  ok('real mistakes stay and each one once', C.length === 4, C); ok('the corrected text is the own text with the corrections', M.fixText(E, C) === E.replace('weil ich bin krank', 'weil ich krank bin').replace('ein Termin', 'einen Termin').replace('ich gehe', 'Ich gehe').replace('artzt', 'Arzt'));
  ok('formal task: the formal greeting may be asked for', M.cleanMarks([mk('Hallo Frau', 'Sehr geehrte Frau')], 'Hallo Frau Beck, ich schreibe Ihnen.', { say: ['Sehr geehrte Frau …,'] }).length === 1);
  ok('a transcript is not judged by capital letters', !M.cleanMarks([mk('mein name', 'Mein Name')], 'mein name ist ali', {}, true).length);
  for (const [k, w] of [[0, 'لا توجد'], [1, 'خطأ لغوي واحد'], [2, 'خطآن'], [5, '5 أخطاء'], [12, '12 خطأ']]) ok(`summary for ${k} mistakes`, M.markSays('ar', { err: k }).includes(w)); ok('summary has no German for Arabic', !/[a-z]{4}/i.test(M.markSays('ar', { err: 3, points: [{ ok: 1 }, { ok: 0 }], words: 10, min: 25 })));
  ok('an open phrase is found', M.unfinished('Liebe Frau Wagner, ich kann morgen nicht …', { say: ['ich kann morgen nicht …'] }) && !M.unfinished('Ich kann heute nicht kommen', { say: ['ich kann … nicht'] }));
  // ---- results stored before the new rules are cleaned when read
  const old = M.aiView(JSON.stringify({ writing: { score: 60, summary: 'نص جيد لكن استخدم أسلوبًا رسميًا', tips: ['x'], improve: ['y'], corrections: [mk('Viele Grüße', 'Mit freundlichen Grüßen'), mk('Ich bin krank.', 'Ich bin leider krank.'), mk('Was sind die Hausaufgaben?', 'Wie sind die Aufgaben?')], improved_text: 'z' } }), T, 'ar', by('a1-w1').model + '\nWas sind die Hausaufgaben?');
  ok('an old result shows no false correction', old.writing.score === 60 && !old.writing.tips && !old.writing.corrections.some((x) => /Grüße|Hausaufgaben/.test(x.original)), old);
  if (process.env.BASE) await api(); console.log(`${n} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
async function api() {
  const { sql } = require('./fixture'), L = process.env.BASE, call = async (p, body, cookie) => { const r = await fetch(L + p, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', 'CF-Connecting-IP': '192.0.2.' + (1 + Date.now() % 250), ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined }); return { s: r.status, j: await r.json().catch(() => null), c: (r.headers.getSetCookie() || []).map((x) => x.split(';')[0]).join('; ') }; };
  const T = String(Date.now()).slice(-7), email = `mk${T}@example.com`, A = (await call('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })).c, S = (await call('/api/auth/register', { first_name: 'Mona', last_name: 'Test', phone: '0109' + T, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-02', birth_place: 'Cairo', lang: 'ar' })).c;
  const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1'], package: 'komplett', months: 6, sessions: 0, trainer_id: '', course_gate: false }, A);
  const items = async () => (await call('/api/me/assignments', null, S)).j.items, X = (await items()).find((x) => x.ref && x.ref[2] === 'a1-w1'), t = by('a1-w1'), rows = () => sql(`SELECT id, status FROM submissions WHERE user_id = ${uid} AND assignment_id = ${X.id} ORDER BY id`), hand = (text) => call('/api/me/submit', { assignment_id: X.id, text, lang: 'ar' }, S);
  ok('the homework has its own title', /Krank: Kurs absagen/.test(X.title), X.title);
  let r = await hand('Liebe Frau Wagner,\nes tut mir leid, aber …\nIch bin krank.\nViele Grüße\nMona'); ok('an unfinished phrase is not handed in, with a clear word', r.s === 400 && r.j.need === 'gap' && /تكمله/.test(r.j.error) && !rows().length, r);
  r = await hand(t.model); const w = r.j.ai && r.j.ai.writing; ok('the model answer: full marks, no mistake, said to be the model', w && w.score === 100 && !w.corrections.length && w.copied && /لا توجد أخطاء/.test(w.summary), r.j);
  const own = 'Liebe Frau Wagner,\nes tut mir leid, ich kann morgen nicht zum Kurs kommen, weil ich habe keine Zeit. Mein Sohn ist auch krank und wir gehen zusammen zum Arzt. Was sind die Hausaufgaben?\nViele Grüße\nMona';
  r = await hand(own); const o = r.j.ai && r.j.ai.writing; ok('own text: only the real mistake is shown, not the greeting or the question', o && o.corrections.length === 1 && /weil/.test(o.corrections[0].original), o); ok('points of the task are listed', o && o.points.length === t.points.length); ok('corrected text = own text with the correction', o && o.improved_text === own.replace('weil ich habe keine Zeit', 'weil ich keine Zeit habe'), o && o.improved_text);
  const n0 = rows().length; r = await hand(own + ' '); ok('the same text again makes no second hand-in', r.j.ok && r.j.same && rows().length === n0, rows());
  sql(`UPDATE submissions SET status = 'redo' WHERE id = ${rows().at(-1).id}`); r = await hand(own); ok('sent back for corrections: the unchanged text is not taken, and the page says why', r.s === 400 && r.j.need === 'change' && rows().length === n0, r); r = await hand(own.replace('habe keine Zeit', 'keine Zeit habe')); ok('the changed text is taken', r.j.ok && rows().length === n0 + 1, r.j);
  // an old stored result with false corrections, as the student and the trainer read it
  sql(`UPDATE submissions SET ai = '${JSON.stringify({ writing: { score: 62, summary: 'alt', tips: ['Schreibstil'], corrections: [mk('Viele Grüße', 'Mit freundlichen Grüßen'), mk('Liebe Frau Wagner', 'Sehr geehrte Frau Wagner')] } })}' WHERE id = ${rows().at(-1).id}`);
  const s1 = (await items()).find((x) => x.id === X.id).submission.ai.writing; ok('student: the old false corrections are gone', !s1.corrections.length && !s1.tips && /لا توجد أخطاء/.test(s1.summary), s1);
  const q = (await call('/api/admin/queue', null, A)).j, it = ((q && q.items) || []).find((x) => x.user_id === uid); ok('trainer: the same clean result', it && !it.ai.writing.corrections.length, q && Object.keys(q));
}
