// Roles and visibility: one admin, two trainers, three students (one without a trainer).
// Checks who sees which homework, recording, message and level exam, that recordings play for the right
// trainer only, that grading needs a grade, and that a level exam whose writing/speaking was not marked
// waits for the trainer before any certificate is issued.
// Run from 10_platform against the local copy: node tests/roles.js   (BASE=… to change the address)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const ANS = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'a1ans.json')));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
// each "context" is a browser tab with its own cookies (the session cookies are Secure, which only a browser keeps on localhost)
let BR; const ctx = async () => { const c = await BR.newContext(); const pg = await c.newPage(); await pg.goto(L + '/robots.txt'); return {
  call: (u, method, data, type) => pg.evaluate(async ([u, method, data, type]) => { const body = data == null ? undefined : type ? new Uint8Array(data) : JSON.stringify(data);
    const r = await fetch(u, { method, headers: { 'content-type': type || 'application/json' }, body }); let j = null; try { j = await r.json(); } catch {} return { s: r.status, j }; }, [u, method, data, type]) }; };
const post = (c, u, data) => c.call(u, 'POST', data);
const get = (c, u) => c.call(u, 'GET');
const put = (c, u, data) => c.call(u, 'PUT', data);
const upload = (c, kind) => c.call('/api/upload?kind=' + kind, 'POST', [...AUDIO], 'audio/webm');
const status = async (c, u) => (await c.call(u, 'GET')).s;
const AUDIO = Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(4000, 7)]);

(async () => {
  BR = await chromium.launch();
  const T = Date.now(), tag = String(T).slice(-7);
  const A = await ctx();
  ok((await post(A, '/api/admin/login', { password: ADMIN_PW })).j?.ok, 'admin logs in');
  // trainers
  const tr = [];
  for (const i of [1, 2]) {
    const email = `tr${i}_${T}@example.com`;
    const r = await post(A, '/api/admin/trainers', { name: `Trainer ${i} ${tag}`, phone: `012${i}${tag}`, email, password: 'trainerpass123' });
    ok(r.j?.ok, `admin adds trainer ${i}`);
    const list = (await get(A, '/api/admin/trainers')).j; tr.push({ ...list.find((x) => x.email === email), email });
  }
  // students: S1 → trainer 1, S2 → trainer 2, S3 → no trainer
  const st = [];
  for (const i of [1, 2, 3]) {
    const c = await ctx(), phone = `015${i}${tag}`;
    const r = await post(c, '/api/auth/register', { name: `Student ${i} ${tag}`, phone, email: `st${i}_${T}@example.com`, password: 'secret1234' });
    ok(r.j?.ok, `student ${i} registers`);
    const all = (await get(A, '/api/admin/students')).j.students; const u = all.find((x) => x.phone === phone);
    const trainer_id = i === 3 ? '' : String(tr[i - 1].id);
    const e = await post(A, '/api/admin/students', { id: u.id, action: 'enroll', levels: ['A1'], package: 'test', months: 3, sessions: 12, trainer_id });
    ok(e.j?.ok, `admin activates student ${i}${i === 3 ? ' without a trainer' : ' with trainer ' + i}`);
    st.push({ c, id: u.id, phone });
  }
  // a stopped trainer cannot be picked
  const stopped = await post(A, '/api/admin/trainers', { name: `Stopped ${tag}`, phone: `0129${tag}`, email: `trs_${T}@example.com`, password: 'trainerpass123' });
  const sid = (await get(A, '/api/admin/trainers')).j.find((x) => x.email === `trs_${T}@example.com`).id;
  await post(A, '/api/admin/trainers', { delete: sid });
  const bad = await post(A, '/api/admin/students', { id: st[2].id, action: 'trainer', trainer_id: String(sid) });
  ok(stopped.j?.ok && bad.s === 400, 'a stopped trainer cannot be given students');
  // every student hands in the first homework with a recording, and writes a message
  for (const [i, s] of st.entries()) {
    const as = (await get(s.c, '/api/me/assignments')).j; const list = Array.isArray(as) ? as : as.items || as.assignments || [];
    const up = await upload(s.c, 'hw');
    ok(up.j?.key, `student ${i + 1} uploads a recording`);
    const sub = await post(s.c, '/api/me/submit', { assignment_id: list.find((x) => x.required).id, text: 'Ich heiße Test und ich komme aus Kairo. Ich wohne in Gizeh.', audio_key: up.j.key });
    ok(sub.j?.ok, `student ${i + 1} hands in homework with the recording`);
    s.audio = up.j.key; s.list = list;
    await post(s.c, '/api/me/messages', { body: `Hallo von Student ${i + 1}` });
  }
  // placement recording (anonymous visitor)
  const V = await ctx(); ok((await upload(V, 'tests')).s === 403, 'anonymous upload refused (no R2 filling without an account)');
  await post(V, '/api/auth/register', { first_name: 'Visitor', last_name: tag, phone: '0178' + tag, email: 'visitor' + tag + '@example.com', password: 'secret123', country: 'Egypt', city: 'Giza', birth_date: '1999-01-01', birth_place: 'Giza', lang: 'ar' });
  const pu = await upload(V, 'tests');
  ok(pu.j?.key, 'registered visitor uploads a placement recording');
  const ld = await post(V, '/api/lead', { name: 'Visitor ' + tag, phone: '0177' + tag, goal: 'work', level: 'A2', scores: { Hören: 10 }, detail: {}, writing: 'Ich bin Visitor.', speaking_key: pu.j.key, lang: 'ar' });
  // trainers log in
  const TC = [];
  for (const t of tr) { const c = await ctx(); const r = await post(c, '/api/admin/login', { email: t.email, password: 'trainerpass123' }); ok(r.j?.role === 'trainer', `trainer ${t.name} logs in`); TC.push(c); }
  const q1 = (await get(TC[0], '/api/admin/queue')).j.items.map((x) => x.user_id), q2 = (await get(TC[1], '/api/admin/queue')).j.items.map((x) => x.user_id);
  ok(q1.includes(st[0].id) && !q1.includes(st[1].id), 'trainer 1 sees student 1 homework, not student 2');
  ok(q2.includes(st[1].id) && !q2.includes(st[0].id), 'trainer 2 sees student 2 homework, not student 1');
  ok(q1.includes(st[2].id) && q2.includes(st[2].id), 'both trainers see the student without a trainer (nothing gets lost)');
  const qa = (await get(A, '/api/admin/queue')).j.items.map((x) => x.user_id);
  ok(st.every((s) => qa.includes(s.id)), 'admin sees all homework');
  // recordings
  const code = (c, k) => status(c, '/api/admin/file?key=' + encodeURIComponent(k));
  const code2 = (c, k) => status(c, '/api/admin/hwfile?key=' + encodeURIComponent(k));
  ok((await code2(TC[0], st[0].audio)) === 200, 'trainer 1 plays student 1 recording');
  ok((await code2(TC[0], st[2].audio)) === 200, 'trainer 1 plays the recording of the student without a trainer');
  ok((await code2(TC[0], st[1].audio)) === 403, 'trainer 1 cannot play student 2 recording');
  ok((await code(TC[1], st[1].audio)) === 200, 'trainer 2 plays student 2 recording');
  if (ld.j?.ok) ok((await code(TC[0], pu.j.key)) === 200 && (await code(TC[1], pu.j.key)) === 200, 'both trainers play the placement-test recording (was refused before)');
  else console.log('  · placement lead not created here (' + JSON.stringify(ld.j) + ') – placement recording check skipped');
  ok((await code(A, st[1].audio)) === 200, 'admin plays every recording');
  ok((await code(TC[0], 'hw/does-not-exist.webm')) === 403 && (await code(A, 'hw/does-not-exist.webm')) === 404, 'unknown recordings are refused / not found');
  // messages
  const m1 = (await get(TC[0], '/api/admin/messages')).j.map((x) => x.id);
  ok(m1.includes(st[0].id) && m1.includes(st[2].id) && !m1.includes(st[1].id), 'trainer 1 inbox: own student + student without trainer, not student 2');
  ok((await get(TC[0], '/api/admin/messages?user=' + st[1].id)).s === 403, 'trainer 1 cannot open student 2 messages');
  ok(Array.isArray((await get(TC[0], '/api/admin/messages?user=' + st[0].id)).j), 'trainer 1 opens student 1 messages');
  ok((await post(TC[0], '/api/admin/messages', { user: st[1].id, body: 'x' })).s === 403, 'trainer 1 cannot write to student 2');
  ok((await post(TC[0], '/api/admin/messages', { user: st[0].id, body: '' })).s === 400, 'an empty reply is refused');
  ok((await post(TC[0], '/api/admin/messages', { user: st[0].id, body: 'Gut gemacht!' })).j?.ok, 'trainer 1 replies to student 1');
  // grading
  const sub1 = (await get(TC[0], '/api/admin/queue')).j.items.find((x) => x.user_id === st[0].id), sub2 = (await get(A, '/api/admin/queue')).j.items.find((x) => x.user_id === st[1].id);
  ok((await post(TC[0], '/api/admin/queue', { id: sub1.id, grade: null, feedback: 'x' })).s === 400, 'marking without a grade is refused (used to save 0)');
  ok((await post(TC[0], '/api/admin/queue', { id: sub2.id, grade: 80 })).s === 403, 'trainer 1 cannot mark student 2 homework');
  ok((await post(TC[0], '/api/admin/queue', { id: sub1.id, grade: 85, feedback: 'Sehr gut, achte auf die Verben.' })).j?.ok, 'trainer 1 marks student 1 homework');
  const sm = (await get(st[0].c, '/api/me/messages')).j; const smList = Array.isArray(sm) ? sm : sm.messages || sm.items || [];
  ok(smList.some((x) => /Verben/.test(x.body)) && smList.some((x) => /Gut gemacht/.test(x.body)), 'student 1 receives the feedback and the reply');
  // trainer changes without a new subscription
  const before = (await get(A, '/api/admin/students')).j.students.find((x) => x.id === st[0].id);
  ok((await post(A, '/api/admin/students', { id: st[0].id, action: 'trainer', trainer_id: String(tr[1].id) })).j?.ok, 'admin moves student 1 to trainer 2');
  const after = (await get(A, '/api/admin/students')).j.students.find((x) => x.id === st[0].id);
  ok(after.eid === before.eid && after.start === before.start && after.trainer_name === tr[1].name, 'the subscription stays the same (no reset), trainer name shown');
  ok(!(await get(TC[0], '/api/admin/students')).j.students.some((x) => x.id === st[0].id) && (await get(TC[0], '/api/admin/messages?user=' + st[0].id)).s === 403, 'trainer 1 no longer sees student 1');
  await post(A, '/api/admin/students', { id: st[0].id, action: 'trainer', trainer_id: String(tr[0].id) });
  // level exam: AI off → writing and speaking wait for the trainer, no certificate yet
  const S = (await get(A, '/api/admin/settings')).j; const aiWas = S.ai;
  try {
    await put(A, '/api/admin/settings', { ai: { ...aiWas, enabled: false } });
    for (const a of st[0].list.slice(1).filter((x) => x.required)) await post(st[0].c, '/api/me/submit', { assignment_id: a.id, text: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', ...(a.kind === 'audio' ? { audio_key: (await upload(st[0].c, 'hw')).j.key } : {}) });
    const exUp = await upload(st[0].c, 'hw');
    ok((await post(st[0].c, '/api/me/exam', { action: 'start' })).j?.attempt, 'student 1 starts the exam (the server keeps the clock, EX-05)');
    const ex = await post(st[0].c, '/api/me/exam', { answers: ANS, writing: 'Liebe Frau Weber, ich bin leider krank. Ich komme am Montag wieder. Viele Grüße', audio_key: exUp.j.key });
    ok(ex.j?.ok && ex.j.pending === true && !ex.j.cert, 'exam with writing + speaking but no automatic marking → waits for the trainer, no certificate');
    const stt = (await get(st[0].c, '/api/me/exam')).j.status;
    ok(stt.pending && !stt.eligible && !stt.wait_ms, 'student sees "waiting for trainer", cannot retake meanwhile');
    const exList = (await get(TC[0], '/api/admin/exams')).j, mine = exList.find((x) => x.user_id === st[0].id);
    ok(mine && mine.passed === 2, 'trainer 1 sees the exam waiting for marking');
    ok(!(await get(TC[1], '/api/admin/exams')).j.some((x) => x.user_id === st[0].id), 'trainer 2 does not see it');
    ok((await code(TC[0], exUp.j.key)) === 200 && (await code(TC[1], exUp.j.key)) === 403, 'exam recording plays for trainer 1 only');
    ok((await post(TC[0], '/api/admin/exams', { id: mine.id })).s === 400, 'releasing without writing/speaking marks is refused');
    const rel = await post(TC[0], '/api/admin/exams', { id: mine.id, Schreiben: 75, Sprechen: 70, note: 'Gut!' });
    ok(rel.j?.ok && rel.j.passed && rel.j.cert, 'trainer marks writing + speaking → passed, certificate issued');
    ok((await post(TC[0], '/api/admin/exams', { id: mine.id, Schreiben: 10, Sprechen: 10 })).s === 409, 'a marked exam cannot be marked twice');
    const me = (await get(st[0].c, '/api/me')).j;
    ok(me.certificates?.some((c) => c.id === rel.j.cert) && me.exam?.passed, 'student sees the passed exam and the certificate');
    // exam with nothing written or recorded can never pass on multiple choice alone
    for (const a of st[1].list.slice(1).filter((x) => x.required)) await post(st[1].c, '/api/me/submit', { assignment_id: a.id, text: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', ...(a.kind === 'audio' ? { audio_key: (await upload(st[1].c, 'hw')).j.key } : {}) });
    await post(st[1].c, '/api/me/exam', { action: 'start' });
    const ex2 = await post(st[1].c, '/api/me/exam', { answers: ANS, writing: '', audio_key: null });
    ok(ex2.j?.ok && !ex2.j.passed && !ex2.j.cert && ex2.j.detail.Schreiben === 0 && ex2.j.detail.Sprechen === 0, 'empty writing + no recording → not passed (used to pass on multiple choice only)');
  } finally {
    await put(A, '/api/admin/settings', { ai: aiWas });
  }
  // stopping a trainer: their students show up for the others
  await post(A, '/api/admin/trainers', { delete: tr[1].id });
  const q1b = (await get(TC[0], '/api/admin/queue')).j; const ov = (await get(A, '/api/admin/overview')).j;
  ok((await get(TC[0], '/api/admin/students')).j.students.some((x) => x.id === st[1].id), 'after trainer 2 is stopped, trainer 1 sees student 2');
  ok((await post(TC[1], '/api/admin/login', { email: tr[1].email, password: 'trainerpass123' })).s >= 400, 'the stopped trainer cannot log in');
  ok(JSON.stringify(ov).includes('بدون ترينر'), 'overview warns about students without an active trainer');
  await post(A, '/api/admin/trainers', { activate: tr[1].id });
  console.log(`\n${pass} passed, ${fail} failed`);
  await BR.close(); process.exit(fail ? 1 : 0);
})();
