// What a student asks the chat assistant is kept, and the trainer reads it when looking at the platform as this student: questions with
// their answers, the ones the page answers by itself, one without an answer; reading only, never for another trainer or student.
// BASE=http://127.0.0.1:8788 node tests/coach_log.js
const { chromium } = require('playwright'); const F = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT || require('os').tmpdir();
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !x ? '' : ' — ' + x)); };
(async () => {
  const ts = String(Date.now()).slice(-7), h = { 'content-type': 'application/json', connection: 'close' };
  const call = async (u, b, c) => { const r = await fetch(L + u, { method: b ? 'POST' : 'GET', headers: { ...h, ...(c ? { Cookie: c } : {}) }, body: b ? JSON.stringify(b) : undefined }); let j = {}; try { j = await r.json(); } catch {} return { s: r.status, j, c: (r.headers.get('set-cookie') || '').split(';')[0] }; };
  const A = (await call('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })).c, id = (e) => F.sql(`SELECT id FROM users WHERE email = '${e}'`)[0].id;
  const tr = async (n) => { const e = `cl${n}${ts}@example.com`; await call('/api/admin/trainers', { name: 'Trainer ' + n, email: e, password: 'trainer-pass-1', phone: `012${n}` + ts }, A); return { id: id(e), c: (await call('/api/admin/login', { email: e, password: 'trainer-pass-1' })).c }; };
  const st = async (n, t) => { const e = `cls${n}${ts}@example.com`, c = (await call('/api/auth/register', { first_name: 'Chat', last_name: 'Log' + n, phone: `010${n}` + ts, email: e, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1997-01-01', birth_place: 'Cairo', lang: 'ar' })).c, i = id(e);
    await call('/api/admin/students', { id: i, action: 'enroll', levels: ['A1'], package: 'pro', months: 3, sessions: 12, trainer_id: t.id, course_gate: true }, A); return { id: i, c }; };
  const T1 = await tr(1), T2 = await tr(2), S = await st(1, T1), S2 = await st(2, T2);
  const b = await chromium.launch(), errs = [];
  const page = async (ck, vp) => { const c = await b.newContext({ viewport: vp, locale: 'ar', ...(vp.width < 500 ? { hasTouch: true, isMobile: true } : {}) }), i = ck.indexOf('='); await c.addCookies([{ name: ck.slice(0, i), value: ck.slice(i + 1), url: L }]); await c.addInitScript(() => { try { localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} }); const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); return p; };
  // ---- the student asks: the assistant, then a question the page answers by itself
  const s = await page(S.c, { width: 1200, height: 850 }); await s.goto(L + '/app/?lang=ar'); await s.waitForSelector('#coachBtn', { state: 'attached', timeout: 20000 });
  await s.click('#coachBtn'); ok('the line under the chat speaks only of automatic answers', (await s.textContent('#coach .foot')).trim() === 'ردود آلية فورية وقد تخطئ أحيانًا.');
  const ask = async (q) => { const n = await s.locator('#coachMsgs .row.a .m').count(); await s.fill('#coachIn', q); await s.keyboard.press('Enter'); await s.waitForFunction((n) => !document.querySelector('#typing') && document.querySelectorAll('#coachMsgs .row.a .m').length > n, n); };
  const Q1 = 'ما الفرق بين weil و denn؟ <b id="xss">x</b>', Q2 = 'أين أجد القواعد؟'; await ask(Q1); await ask(Q2);
  const rows = () => F.sql(`SELECT q, a FROM coach_chat WHERE user_id = ${S.id} ORDER BY id`); let R = []; for (let i = 0; i < 20 && R.length < 2; i++) { R = rows(); if (R.length < 2) await s.waitForTimeout(250); }
  ok('both questions are kept with their answers', R.length === 2 && R[0].q === Q1 && !!R[0].a && R[1].q === Q2 && !!R[1].a, JSON.stringify(R));
  // older messages and one that got no answer
  F.sql(`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 60) INSERT INTO coach_chat (user_id, at, q, a) SELECT ${S.id}, datetime('now'), 'Frage ' || i, CASE WHEN i = 60 THEN NULL ELSE 'Antwort ' || i || ' [[go:gram]]' END FROM n`);
  // ---- who may read
  const v = await call('/api/admin/viewas', { user: S.id }, T1.c), VC = T1.c + '; ' + v.c; ok('the own trainer opens the view', v.j.ok); ok('another trainer cannot', (await call('/api/admin/viewas', { user: S.id }, T2.c)).s === 403);
  const g = await call('/api/me/coach', null, VC); ok('50 at a time, newest page first', g.j.items.length === 50 && g.j.more === true && g.j.items[49].q === 'Frage 60', JSON.stringify(g.j).slice(0, 120));
  const g2 = await call('/api/me/coach?before=' + g.j.items[0].id, null, VC); ok('then the older ones', g2.j.items.length === 12 && g2.j.more === false && g2.j.items[0].q === Q1);
  ok('another student sees only the own chat', (await call('/api/me/coach', null, S2.c)).j.items.length === 0); ok('nobody without sign-in, no trainer without the view', (await call('/api/me/coach')).s === 401 && (await call('/api/me/coach', null, T1.c)).s === 401);
  ok('nothing can be sent as the student', (await call('/api/ai/chat', { messages: [{ role: 'user', content: 'x' }] }, VC)).s === 403 && (await call('/api/me/coach', { q: 'x', a: 'y' }, VC)).s === 403 && rows().length === 62);
  // ---- the trainer on the screen, computer and phone
  for (const [n, vp] of [['desktop', { width: 1200, height: 850 }], ['phone', { width: 390, height: 844 }]]) {
    const t = await page(T1.c, vp); await t.goto(L + '/admin/'); await t.waitForSelector('.dkC'); await t.evaluate((u) => fetch('/api/admin/viewas', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ user: u }) }), S.id);
    await t.goto(L + '/app/?lang=ar#home'); await t.waitForSelector('#vwBar'); await t.waitForSelector('#vwChat'); await t.waitForTimeout(500); await t.screenshot({ path: `${OUT}/coach_log_${n}_bar.png` });
    await t.click('#vwChat'); await t.waitForSelector('#coachMsgs .row.u');
    ok(n + ': the newest messages are open', (await t.locator('#coachMsgs .row.u').count()) === 50 && (await t.locator('#coachMsgs .row.u').last().textContent()).trim() === 'Frage 60'); ok(n + ': no answer is said', (await t.locator('#coachMsgs .m.err').count()) === 1); ok(n + ': no field to write', !(await t.$('#coachIn')) && !(await t.$('#coachQ')));
    ok(n + ': the chat opens at its end', await t.$eval('#coachMsgs', (e) => e.scrollHeight - e.scrollTop - e.clientHeight < 5));
    await t.waitForTimeout(600); await t.screenshot({ path: `${OUT}/coach_log_${n}_1.png` });
    await t.click('#coachOld button'); await t.waitForFunction(() => document.querySelectorAll('#coachMsgs .row.u').length === 62); ok(n + ': the first question of the student stands on top, as plain text', (await t.locator('#coachMsgs .row.u').first().textContent()).trim() === Q1 && !(await t.$('#xss')) && !(await t.$('#coachOld'))); ok(n + ': no tags of the assistant', !/\[\[/.test(await t.textContent('#coachMsgs')));
    await t.$eval('#coachMsgs', (e) => { e.style.scrollBehavior = 'auto'; e.scrollTop = 0; }); await t.screenshot({ path: `${OUT}/coach_log_${n}_2.png` });
    ok(n + ': nothing wider than the screen', (await t.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0); await t.context().close();
  }
  // ---- a student who asked nothing, and one whose subscription ran out
  F.sql(`UPDATE enrollments SET end = '2020-01-01T00:00:00Z' WHERE user_id = ${S2.id}`); const e = await page(T2.c, { width: 1200, height: 850 }); await e.goto(L + '/admin/'); await e.waitForSelector('#view'); await e.evaluate((u) => fetch('/api/admin/viewas', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ user: u }) }), S2.id);
  await e.goto(L + '/app/?lang=ar'); await e.waitForSelector('#vwChat'); await e.click('#vwChat'); await e.waitForSelector('#coachMsgs .when:not(#coachLd)'); ok('an empty chat says so, also after the end of the subscription', /لا توجد رسائل/.test(await e.textContent('#coachMsgs')));
  ok('no script errors', !errs.length, errs.slice(0, 3).join(' | ')); await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL crashed', e.message.slice(0, 600)); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
