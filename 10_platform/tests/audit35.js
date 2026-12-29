// The external audit with 35 findings (Dec 2026), its reproduction steps as a test. Run from 10_platform: node tests/audit35.js  (site on :8788)
// Two accounts in one browser, homework seeded by many students at once, bookings beyond the credit, late lists after a
// change of level, one bonus per hand-in, long texts, voice tasks, access in days, counters, two devices. Synthetic data only.
const { chromium } = require('playwright'); const { sql } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', TS = String(Date.now()).slice(-6), DAY = 864e5;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const call = async (path, body, cookie, ip = '10.35.0.1') => { const r = await fetch(L + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', 'x-forwarded-for': ip, ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined }); let j = {}; try { j = await r.json(); } catch {} return { s: r.status, j, c: (r.headers.get('set-cookie') || '').split(';')[0] }; };
let N = 0; const student = async () => { const n = ++N, email = `a35x${TS}${n}@example.com`; const r = await call('/api/auth/register', { first_name: 'Audit', last_name: 'Nummer' + n, phone: '0107' + TS + n, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1998-05-04', birth_place: 'Cairo', lang: 'ar' }); if (!r.j.ok) throw new Error('register ' + JSON.stringify(r.j)); return { email, c: r.c, id: sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id }; };
(async () => {
  sql('DELETE FROM hits');
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const enroll = async (s, levels, x = {}) => { const r = await call('/api/admin/students', { id: s.id, action: 'enroll', levels, package: 'test', months: 3, sessions: 0, trainer_id: '', ...x }, A); if (!r.j.ok) throw new Error('enroll ' + JSON.stringify(r.j)); return r.j; };
  const S = await Promise.all([student(), student(), student()]).catch(async () => [await student(), await student(), await student()]), [s1, s2, s3] = S;
  await enroll(s1, ['A1', 'A2']); await enroll(s2, ['A1']);
  // 03: one credit, four dates at once
  await enroll(s3, ['A1'], { sessions: 1 });
  const at = (d) => new Date(Date.now() + d * DAY).toISOString(), slots = [3, 4, 5, 6].map((d) => sql(`INSERT INTO slots (starts_at, minutes, capacity, kind, level, title) VALUES ('${at(d)}', 45, 5, 'session', 'A1', 'a35') RETURNING id`)[0].id);
  try {
    const bk = await Promise.all(slots.map((id) => call('/api/me/sessions', { slot_id: id }, s3.c))), rows = sql(`SELECT COUNT(*) n FROM bookings WHERE user_id = ${s3.id} AND status = 'booked'`)[0].n, seats = sql(`SELECT SUM(booked) n FROM slots WHERE id IN (${slots})`)[0].n;
    ok('03 four bookings at once with one credit: one is stored, the seat counter agrees', rows === 1 && rows === seats, JSON.stringify({ st: bk.map((x) => x.s), rows, seats }));
  } finally { sql(`DELETE FROM bookings WHERE slot_id IN (${slots})`); sql(`DELETE FROM slots WHERE id IN (${slots})`); }
  // 02: homework of a level is unique
  const dup = sql("SELECT level, ref, title, COUNT(*) n FROM assignments WHERE COALESCE(src,'') IN ('', 'plan') AND active = 1 GROUP BY level, COALESCE(ref, title) HAVING n > 1");
  ok('02 every homework of a level exists once', !dup.length, JSON.stringify(dup.slice(0, 3)));
  // 04: before the start and after the end of the subscription
  const hw = async (s) => (await call('/api/me/assignments', null, s.c));
  const w1 = (await hw(s1)).j.items, wr = w1.find((a) => a.week === 1 && a.skill === 'schreiben'), sp = w1.find((a) => a.week === 1 && a.skill === 'sprechen');
  sql(`UPDATE enrollments SET start = '${at(5)}', end = '${at(95)}' WHERE user_id = ${s2.id}`);
  const pre = await call('/api/me/submit', { assignment_id: wr.id, text: 'Ich heiße Audit und wohne in Kairo.' }, s2.c);
  ok('04 a subscription that starts in 5 days takes no homework yet, and says when it starts', pre.s === 403 && !!pre.j.starts, JSON.stringify({ s: pre.s, ...pre.j }));
  sql(`UPDATE enrollments SET start = '${at(-60)}', end = '${at(-30)}' WHERE user_id = ${s2.id}`);
  ok('04 a subscription that ended 30 days ago takes no homework', (await call('/api/me/submit', { assignment_id: wr.id, text: 'Ich heiße Audit und wohne in Kairo.' }, s2.c)).s === 403);
  sql(`UPDATE enrollments SET start = '${at(0)}', end = '${at(90)}' WHERE user_id = ${s2.id}`);
  // 05: a new level starts with its full time, also in the trainer's lists
  sql(`UPDATE enrollments SET start = '${at(-40)}', current_level = 'A2' WHERE user_id = ${s1.id}`);
  const lateS = (await hw(s1)).j.items.filter((a) => a.level !== 'A1' && Date.parse(a.due) < Date.now()).length, q0 = (await call('/api/admin/queue', null, A)).j, lateT = q0.overdue.filter((o) => o.id === s1.id), day = (await call(`/api/admin/follow?id=${s1.id}`, null, A)).j;
  ok('05 the first day in A2 after 40 days of A1: nothing is late for the student or in the trainer\'s queue', !lateS && !lateT.length && typeof q0.total === 'number', JSON.stringify({ lateS, total: q0.total, lateT: lateT.map((o) => o.overdue.length) }));
  if (day && day.ok) ok('05 … nor on the student\'s page of the trainer', !(day.late || day.overdue || day.hw || []).length, JSON.stringify((day.late || day.overdue || day.hw || []).length));
  sql(`UPDATE enrollments SET start = '${at(0)}', current_level = 'A1' WHERE user_id = ${s1.id}`);
  // 13: the voice task needs a voice recording
  const v = await call('/api/me/submit', { assignment_id: sp.id, text: 'Ich heiße Audit und wohne in Kairo.' }, s1.c);
  ok('13 a voice task is not done with a short text alone', v.s === 400 && v.j.error, JSON.stringify({ s: v.s, e: v.j.error }));
  // 12: the bonus for an excellent homework comes once
  const pts = () => sql(`SELECT COALESCE(SUM(pts),0) n FROM points WHERE user_id = ${s1.id}`)[0].n, msgs = () => sql(`SELECT COUNT(*) n FROM messages WHERE user_id = ${s1.id}`)[0].n;
  await call('/api/me/submit', { assignment_id: wr.id, text: 'Ich heiße Audit und wohne in Kairo. Ich lerne Deutsch.' }, s1.c);
  const sub = sql(`SELECT id FROM submissions WHERE user_id = ${s1.id} ORDER BY id DESC LIMIT 1`)[0].id, G = (g, f = 'Sehr gut gemacht!') => call('/api/admin/queue', { id: sub, grade: g, feedback: f }, A);
  await G(95); const p1 = pts(), m1 = msgs(); await G(95); const p2 = pts(), m2 = msgs(); await G(70, 'Bitte noch einmal lesen.'); const p3 = pts();
  ok('12 the same grade sent twice: one bonus, one message', p1 === p2 && m1 === m2, JSON.stringify({ p1, p2, m1, m2 }));
  ok('12 the grade corrected to 70: the bonus is taken back', p3 === p1 - 10, JSON.stringify({ p1, p3 }));
  // 17: a long text reaches the trainer whole
  const long = 'Aufgabe\n\n' + 'Das ist ein Satz. '.repeat(170) + 'LETZTE ZEILE'; await call('/api/me/messages', { body: long }, s1.c);
  const got = sql(`SELECT body FROM messages WHERE user_id = ${s1.id} AND sender = 'student' ORDER BY id DESC LIMIT 1`)[0].body;
  ok('17 a text of 3,000 characters arrives with its last line', got.endsWith('LETZTE ZEILE'), String(got.length));
  const tooLong = await call('/api/me/messages', { body: 'x'.repeat(9000) }, s1.c); ok('17 a text beyond the limit is refused with a reason, not cut', tooLong.s === 400 && !!tooLong.j.error, JSON.stringify(tooLong.j).slice(0, 120));
  // 33: access in days
  const span = async (x) => { await enroll(s2, ['A2'], x); const e = sql(`SELECT start, end FROM enrollments WHERE user_id = ${s2.id} AND status = 'active'`)[0]; return Math.round((Date.parse(e.end) - Date.parse(e.start)) / DAY); };
  const sp42 = await span({ months: 1.4 }), sp70 = await span({ days: 70 }), sp75 = await span({ months: 2.5 }), y = await span({ months: 12 });
  ok('33 1.4 months = 42 days, 70 days = 70, 2.5 months = 75, a year = 365', sp42 === 42 && sp70 === 70 && sp75 === 75 && y === 365, JSON.stringify({ sp42, sp70, sp75, y }));
  // 11, 22: two devices, saved words
  const save = (d) => call('/api/me/learn', { data: d }, s1.c), read = async () => (await call('/api/me/learn', null, s1.c)).j.data;
  await save({ read: { 'a1-kairo': 80 }, words: { Haus: ['das', 'بيت', 'house'], Tür: ['die', 'باب', 'door'] } }); await save({ test: { 'a1-t1': 90 }, words: { Tür: 0 } });
  const d = await read(); ok('11 snapshots from two devices are joined', d.read['a1-kairo'] === 80 && d.test['a1-t1'] === 90, JSON.stringify(d).slice(0, 160));
  const sm = JSON.parse(sql(`SELECT summary FROM learn_progress WHERE user_id = ${s1.id}`)[0].summary); ok('22 a word taken off the list is not counted for the trainer', sm.words === 1, String(sm.words));
  // 01, 07, 08, 19, 21 in the browser
  const b = await chromium.launch(), errs = [];
  try {
    const X = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await X.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    const inn = async (s) => { await p.goto(L + '/account/'); await p.evaluate((s) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: s, password: 'secret123' }) }), s.email); };
    const open = async (v) => { await p.goto(L + '/app/?lang=en&n=' + Math.random() + '#home'); await p.waitForSelector('#tdHead, #view h2', { timeout: 30000 }); await p.waitForFunction(() => document.querySelector('#nav [data-v], #nav .navtabs'), null, { timeout: 20000 }); await p.evaluate((v) => { const e = document.createElement('button'); e.dataset.lgo = JSON.stringify(v); document.querySelector('#view').appendChild(e); e.click(); }, v); };
    await enroll(s2, ['A1', 'A2']);
    await inn(s1); await open(['write', 'A1', 'a1-w2']); await p.waitForSelector('#wtx', { timeout: 30000 }); await p.fill('#wtx', 'GEHEIMER ENTWURF von Konto eins'); await p.waitForTimeout(300);
    const o1 = await p.evaluate((id) => { const m = document.querySelector('#wtM'); m && !m.hidden && (document.querySelector('#wtx').value = '', m.click()); return Object.keys(JSON.parse(localStorage.getItem('dd_learn_u' + id) || '{}').write || {}); }, s1.id);
    ok('08 opening the model answer without a text of one\'s own is no result', !o1.includes('a1-w2'), JSON.stringify(o1));
    await p.evaluate(() => fetch('/api/auth/logout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }));
    await inn(s2); await open(['write', 'A1', 'a1-w2']); await p.waitForSelector('#wtx', { timeout: 30000 });
    const t2 = await p.inputValue('#wtx'); ok('01 the draft of the first account is not shown to the second one in the same browser', !/GEHEIMER/.test(t2), t2.slice(0, 40));
    const srv = (await call('/api/me/learn', null, s2.c)).j.data || {}; ok('01 the record of the second account is empty on the server', !Object.keys(srv.read || {}).length && !Object.keys(srv.write || {}).length, JSON.stringify(srv).slice(0, 120));
    // a page of account 1 that is still open must not write into account 2
    const mix = await call('/api/me/learn', { uid: s1.id, data: { read: { 'a1-kairo': 80 } } }, s2.c), after = (await call('/api/me/learn', null, s2.c)).j.data || {}; ok('01 progress sent from a page of another account is refused', mix.s === 409 && !(after.read || {})['a1-kairo'], JSON.stringify({ s: mix.s }));
    await open(['read', 'A1', 'a1-kairo']); await p.waitForSelector('[data-qcheck]', { timeout: 30000 }); await p.click('[data-qcheck]'); await p.waitForTimeout(1500);
    const e7 = await p.evaluate((id) => ({ r: Object.keys(JSON.parse(localStorage.getItem('dd_learn_u' + id) || '{}').read || {}), t: document.querySelector('.qres').textContent, done: document.querySelectorAll('.qz.done').length }), s2.id);
    ok('07 checking a reading without any answer: nothing is counted and the page says so', !e7.r.length && !e7.done && e7.t.length > 5, JSON.stringify(e7));
    // the level is changed on the page itself (an A2 student looks at A1), then a lesson, then the browser's Back button
    sql(`UPDATE enrollments SET current_level = 'A2' WHERE user_id = ${s2.id} AND status = 'active'`);
    await open(['read', 'A2']); await p.waitForSelector('#view [data-lv="A1"]', { timeout: 30000 }); await p.click('#view [data-lv="A1"]'); await p.waitForTimeout(700);
    const T = p.locator('#view [data-lgo*=\'"read","A1","\']').first(), pick = await T.getAttribute('data-lgo'); await T.click();
    await p.waitForSelector('#view [data-qcheck]', { timeout: 20000 }); await p.goBack(); await p.waitForTimeout(1500);
    const back = await p.evaluate(() => ({ h: JSON.stringify(history.state || {}).slice(0, 120), lv: ((document.querySelector('#view [data-lv].gold') || {}).textContent || '') }));
    ok('19 back from an A1 lesson: the list is still A1', back.lv === 'A1', `${pick} → ${JSON.stringify(back)}`);
    ok('no script errors', !errs.length, errs.slice(0, 3).join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL', e.message); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
