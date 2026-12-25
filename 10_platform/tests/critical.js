// Run from 10_platform: node tests/critical.js   (site on :8788, local copy only; synthetic accounts)
// 1. saves of two and more devices at the same moment (lessons, ticks, word list, check answers, messages, notes): nothing is lost,
//    seen again after a fresh sign-in; five rounds.
// 2. the admin finds every student: more than 1,000 newer accounts, by name (أ/ا, ة/ه), number (+20, spaces, ٠١٢), e-mail; pages of the list.
// 3. the student, the trainer's desk, the student page and the list of all students show the same numbers.
const F = require('./fixture'), L = process.env.BASE || 'http://127.0.0.1:8788'; let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c && !x ? '' : ' — ' + (typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 400))); };
const call = async (u, d, c, m) => { const r = await fetch(L + u, { method: m || (d ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', cookie: c || '' }, ...(d ? { body: JSON.stringify(d) } : {}) }); return { s: r.status, j: await r.json().catch(() => ({})), c: r.headers.getSetCookie().map((x) => x.split(';')[0]).join('; ') }; };
(async () => {
  F.sql('DELETE FROM hits'); const ts = String(Date.now()).slice(-7), email = `crit${ts}@example.com`, reg = (over = {}) => call('/api/auth/register', { first_name: 'أحمد', last_name: 'فاطمة' + ts, phone: '0101' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', dob: '2000-01-01', gender: 'f', terms: true, consent: true, ...over });
  const S1 = (await reg()).c, S2 = (await call('/api/auth/login', { login: email, password: 'secret123' })).c, A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c, uid = F.sql(`SELECT id FROM users WHERE email='${email}'`)[0].id;
  const en = await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1'], package: 'komplett', months: 12, sessions: 48 }, A); F.sql(`INSERT INTO course_override (user_id, level, upto, by, at, note) VALUES (${uid}, 'A1', 99, 'test', '2026-01-01T00:00:00Z', 'test') ON CONFLICT(user_id, level) DO UPDATE SET upto = 99`); ok('a paid student on two devices', en.j.ok && !!S1 && !!S2 && S1 !== S2, en.j);
  // 1 --------------------------------------------------------------------------------------------------------------------------------
  const want = {}, st = []; let busy = 0;
  for (let round = 0; round < 5; round++) { const jobs = [];
    for (let i = 0; i < 12; i++) { const id = `r${round}-${i}`, d = { gram: { ['g' + id]: 80 + i }, plan: { ['p/' + id]: 1 }, words: { ['w' + id]: 1 }, days: { ['2026-01-' + String(round * 5 + (i % 5) + 1).padStart(2, '0')]: 1 }, srs: { ['s' + id]: { b: i, t: Date.now() } } }; want[id] = 80 + i;
      jobs.push(call('/api/me/learn', { uid, data: d }, i % 2 ? S1 : S2).then((r) => { st.push(r.s); if (r.s === 503) { busy++; delete want[id]; } })); }
    await Promise.all(jobs); }
  ok('60 saves in 5 bursts are answered', st.every((x) => x === 200), st.filter((x) => x !== 200));
  const S3 = (await call('/api/auth/login', { login: email, password: 'secret123' })).c, D = (await call('/api/me/learn', null, S3)).j.data || {}, lost = Object.keys(want).filter((id) => !(D.gram && D.gram['g' + id] === want[id] && D.plan['p/' + id] && D.words['w' + id] && D.srs['s' + id]));
  ok('after a fresh sign-in every one of them is there', !lost.length && Object.keys(want).length === 60, `${lost.length} of 60 lost: ${lost.slice(0, 5)}`);
  const msgs = await Promise.all(Array.from({ length: 8 }, (_, i) => call('/api/me/messages', { body: `Frage ${i} ${ts}` }, i % 2 ? S1 : S2))); const ml = (await call('/api/me/messages', null, S3)).j, mt = JSON.stringify(ml);
  ok('8 messages at once: all stored, each once', msgs.every((x) => x.s === 200) && [0, 1, 2, 3, 4, 5, 6, 7].every((i) => mt.split(`Frage ${i} ${ts}`).length === 2), [msgs.map((x) => x.s), mt.slice(0, 200)]);
  const day0 = (await call('/api/me/day', null, S3)).j, asg = (await call('/api/me/assignments', null, S3)).j.items.filter((a) => a.skill === 'schreiben' && a.kind === 'text' && !a.lock).slice(0, 1);
  if (asg.length) { const id = crypto.randomUUID(), body = { assignment_id: asg[0].id, text: 'Ich heiße Mona. Ich wohne in Kairo und ich lerne Deutsch. Ich arbeite in einem Büro. '.repeat(4), request_id: id }; const h = await Promise.all([1, 2, 3, 4].map((i) => call('/api/me/submit', body, i % 2 ? S1 : S2))); const n = F.sql(`SELECT COUNT(*) n FROM submissions WHERE user_id=${uid}`)[0].n; ok('the same homework sent four times at once is stored once, every answer says so', n === 1 && h.every((x) => x.s === 200 && x.j.ok), [n, h.map((x) => [x.s, x.j.error || x.j.ok])]); }
  else ok('an open homework exists', false, 'none');
  // 2 --------------------------------------------------------------------------------------------------------------------------------
  F.sql(`WITH RECURSIVE c(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM c WHERE i < 1100) INSERT INTO users (email, phone, name, pass, role, status, created) SELECT 'bulk${ts}-' || i || '@example.com', '0159${ts.slice(0, 3)}' || (10000 + i), 'Bulk ' || i, 'x', 'student', 'active', '2026-01-01T00:00:00.000Z' FROM c`);
  try {
    const t0 = Date.now(), first = (await call('/api/admin/students', null, A)).j, t1 = Date.now() - t0; ok('the list opens with the newest 300 and names the total', first.students.length === 300 && first.total > 1100 && !first.students.some((x) => x.id === uid), [first.students.length, first.total, t1 + ' ms']);
    for (const [w, q] of [['name written without hamza', 'احمد فاطمه' + ts], ['part of the name', 'فاطمة' + ts], ['number', '0101' + ts], ['number with +20 and spaces', `+20 101 ${ts.slice(0, 3)} ${ts.slice(3)}`], ['number in Arabic digits', ('0101' + ts).replace(/\d/g, (c) => '٠١٢٣٤٥٦٧٨٩'[c])], ['e-mail in capitals', email.toUpperCase()]]) {
      const r = (await call('/api/admin/students?q=' + encodeURIComponent(q), null, A)).j; ok(`found behind 1,100 newer accounts by ${w}`, r.students && r.students.length === 1 && r.students[0].id === uid && r.total === 1, [q, r.total]); }
    const seen = (await call('/api/admin/students?n=1500', null, A)).j; ok('a longer list goes back further', seen.students.length === Math.min(1500, seen.total) && seen.students.some((x) => x.id === uid), [seen.students.length, seen.total]);
    ok("a search with % or ' is harmless", (await call('/api/admin/students?q=' + encodeURIComponent("%' OR 1=1 --"), null, A)).j.total === 0);
  } finally { F.sql(`DELETE FROM users WHERE email LIKE 'bulk${ts}-%'`); }
  ok('nobody but the admin may list students', (await call('/api/admin/students', null, S1)).s === 401 && (await call('/api/admin/students')).s === 401);
  // 3 --------------------------------------------------------------------------------------------------------------------------------
  const d1 = (await call('/api/me/day', null, S3)).j, pg = (await call('/api/admin/student?id=' + uid, null, A)).j, lst = (await call('/api/admin/students?q=' + encodeURIComponent(email), null, A)).j.students[0]; let desk = null; for (let o = 0; o !== null && o < 3000 && !desk;) { const x = (await call('/api/admin/desk?o=' + o, null, A)).j; desk = x.students.find((s) => s.id === uid) || null; o = x.more; }
  ok('desk and student page: the same day, the same sums', !!desk && !!pg.day && desk.day.n === pg.day.n && desk.day.v === d1.v && JSON.stringify(desk.sum) === JSON.stringify(pg.sum), [desk && desk.sum, pg.sum, desk && desk.day.v, d1.v]);
  const T1 = d1.day.tasks.filter((t) => !t.o).map((t) => !!t.ok), T2 = pg.day.day.tasks.filter((t) => !t.o).map((t) => !!t.ok), T3 = desk ? desk.day.steps.map((t) => !!t.ok) : []; ok('student, trainer and desk: every step has the same state', T1.length > 1 && JSON.stringify(T1) === JSON.stringify(T2) && JSON.stringify(T1) === JSON.stringify(T3), [T1, T2, T3]);
  ok('one hand-in and 8 messages wait, as everywhere', desk.to_grade === 1 && desk.unread === 8 && pg.unread === 8 && lst.unread === 8 && lst.subs === 1, [desk.to_grade, desk.unread, pg.unread, lst.unread, lst.subs]);
  const req = d1.day.tasks.filter((t) => !t.o); ok('steps are open, so the day is not done', req.some((t) => !t.ok) && !d1.map[d1.n - 1].d, [req.length, d1.n]);
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
