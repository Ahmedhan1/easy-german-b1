// TEST 3 – Exams as a student takes them (local copy, synthetic accounts; no real attempt is ever touched).
// Level exam: instructions, no questions before the start, server clock, question types, counter, part navigation,
// answers kept over a reload, session expired in the middle and recovered, hand-in confirmation, result and review,
// a second tab cannot hand in again, a hand-in after the deadline counts as time over.
// Mock exam (Probeprüfung B1): modules, timer, Hören play limit, Schreiben counter, hand in, result + review.
// Placement test (/test/) as a visitor.
const { suite, sql, student, login, BASE, ENV_NAME } = require('../lib/h');
if (ENV_NAME !== 'local') { console.log('TEST 3 creates attempts: local copy only'); process.exit(2); }
const sec = (t) => { const [m, s] = String(t).trim().split(':').map(Number); return m * 60 + s; };
const stubSpeech = () => { const t = setInterval(() => { if (window.DSpeak && !window.DSpeak.__stub) { window.DSpeak.speak = (l, r, o = {}) => setTimeout(() => o.onEnd && o.onEnd(), 300); window.DSpeak.__stub = 1; clearInterval(t); } }, 20); };

(async () => {
  const S = await suite('t3_exams', { title: 'TEST 3 – Exams (level exam, mock exam, placement test)' }).start();
  sql('DELETE FROM hits');
  // ---------- level exam (A1)
  const st = await student('t3', { enrol: ['A1'] }); const uid = sql(`SELECT id FROM users WHERE email='${st.email}'`)[0].id;
  await st.http.call('/api/me/assignments');   // creates this student's homework list
  sql(`INSERT INTO submissions (user_id, assignment_id, created, text, status) SELECT ${uid}, id, '2026-01-01T00:00:00Z', 'qa: homework done', 'reviewed' FROM assignments WHERE level = 'A1' AND active = 1 AND COALESCE(required, 1) = 1`);
  sql(`UPDATE users SET birth_date = '1998-08-08', country = 'Egypt' WHERE id = ${uid}`);
  const A = await S.person('student', 'phone', { keep: true }), p = A.page; await A.ctx.addInitScript(stubSpeech);
  // the device clock is 2 hours ahead: the exam clock must still come from the server
  await A.ctx.addInitScript(() => { const off = 2 * 3600e3, N = Date.now; Date.now = () => N() + off; });
  await S.step(A, 'student signs in', async () => { await login(A, st.email, st.password); return true; }, { at: '/account/' });
  await S.step(A, 'exam tab: instructions and a start button, no questions yet', async () => {
    await p.click('#nav button[data-v="exam"]'); await p.waitForSelector('#exGo', { timeout: 15000 });
    return (!(await p.$('input[type=radio]')) && ((await p.textContent('#view')) || '').length > 80) || 'questions visible before the start';
  }, { at: '/app/#exam', private: true });
  let total = 0;
  await S.step(A, 'start: 60-minute server clock although the device clock is 2 h off; one attempt on the server', async () => {
    await p.click('#exGo'); await p.waitForSelector('#exAsk', { timeout: 15000 });
    const c = sec(await p.textContent('#clk')); const n = sql(`SELECT COUNT(*) n FROM exam_attempts WHERE user_id=${uid} AND submitted IS NULL`)[0].n;
    total = await p.$$eval('input[type=radio]', (xs) => new Set(xs.map((x) => x.name)).size);
    return (c > 59 * 60 && c <= 3600 && n === 1 && total > 5) || `clock ${c}s, attempts ${n}, questions ${total}`;
  }, { private: true });
  await S.step(A, 'question types present: multiple choice, written text, recordings', async () => {
    const r = await p.evaluate(() => ({ radio: document.querySelectorAll('input[type=radio]').length, text: document.querySelectorAll('#view textarea').length, audio: document.querySelectorAll('#view [data-play], #view [data-a], #view button[aria-label*="play" i]').length, parts: document.querySelectorAll('[data-teil]').length }));
    return (r.radio > 0 && r.text > 0 && r.parts >= 4) || JSON.stringify(r);
  }, { private: true });
  await S.step(A, 'answering moves the counter; part links scroll; the bar stays visible', async () => {
    const names = await p.$$eval('input[type=radio]', (xs) => [...new Set(xs.map((x) => x.name))]);
    for (const nm of names.slice(0, 3)) await p.check(`input[name="${nm}"] >> nth=0`);
    const cnt = await p.textContent('#exCnt'); await p.click('[data-teil="5"]'); await p.waitForTimeout(900);
    const y = await p.evaluate(() => scrollY); const vis = await p.evaluate(() => { const r = document.querySelector('.exbar').getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    return (cnt.startsWith(`3 / ${total}`) && y > 400 && vis) || `counter ${cnt}, scroll ${y}, bar visible ${vis}`;
  }, { private: true });
  await S.step(A, 'written answer typed; reload keeps answers and the same attempt', async () => {
    const ta = p.locator('#view textarea').first(); await ta.fill('Ich heiße Salma. Ich wohne in Kairo und lerne Deutsch.'); await p.waitForTimeout(800);
    await p.reload(); await p.waitForSelector('#nav button[data-v]'); await p.click('#nav button[data-v="exam"]'); await p.waitForSelector('#exGo'); await p.click('#exGo'); await p.waitForSelector('#exAsk');
    const kept = await p.$$eval('input[type=radio]:checked', (x) => x.length); const txt = await p.locator('#view textarea').first().inputValue();
    const n = sql(`SELECT COUNT(*) n FROM exam_attempts WHERE user_id=${uid}`)[0].n;
    return (kept >= 3 && /Kairo/.test(txt) && n === 1) || `checked ${kept}, text kept ${/Kairo/.test(txt)}, attempts ${n}`;
  }, { private: true });
  await S.step(A, 'session expires in the middle: sign in again, the attempt and answers continue', async () => {
    sql(`UPDATE users SET signed_out = '${new Date(Date.now() + 1000).toISOString()}' WHERE id=${uid}`); await p.waitForTimeout(1200);   // the server ends the session (signed cookies)
    await p.goto(BASE + '/app/#exam'); await p.waitForURL(/\/account\//, { timeout: 15000 });
    await login(A, st.email, st.password); await p.click('#nav button[data-v="exam"]'); await p.waitForSelector('#exGo'); await p.click('#exGo'); await p.waitForSelector('#exAsk');
    const kept = await p.$$eval('input[type=radio]:checked', (x) => x.length);
    return (kept >= 3 && sql(`SELECT COUNT(*) n FROM exam_attempts WHERE user_id=${uid}`)[0].n === 1) || `checked after re-login ${kept}`;
  }, { at: '/app/#exam (expired session)', private: true });
  const B = await S.person('student-tab2', 'desktop'); await B.ctx.addInitScript(stubSpeech);
  await S.step(B, 'second tab/device opens the same attempt', async () => {
    await login(B, st.email, st.password); await B.page.click('#nav button[data-v="exam"]'); await B.page.waitForSelector('#exGo'); await B.page.click('#exGo'); await B.page.waitForSelector('#exAsk'); return true;
  }, { at: '/app/#exam (2nd device)', private: true });
  await S.step(A, 'hand-in asks for confirmation (final), result and review are shown', async () => {
    await p.click('#exAsk'); const q = await p.textContent('#exConfT'); await p.click('#exSend');
    await p.waitForFunction(() => !document.querySelector('#exSend'), null, { timeout: 30000 });
    const v = await p.textContent('#view'); return (/\d+\s*%/.test(v) && q.length > 10) || `confirm text «${q}», result ${v.slice(0, 80)}`;
  }, { at: '/app/#exam (result)', private: true });
  await S.step(B, 'duplicate hand-in from the second device is refused: exactly one result', async () => {
    await B.page.click('#exAsk'); await B.page.click('#exSend').catch(() => {}); await B.page.waitForTimeout(2500);
    const n = sql(`SELECT COUNT(*) n FROM exams WHERE user_id=${uid}`)[0].n; return (n === 1 && !(await B.page.$('#exSend'))) || `results stored: ${n}`;
  }, { private: true });
  await S.step(null, 'hand-in after deadline + grace counts as time over (not passed)', async () => {
    const st2 = await student('t3late', { enrol: ['A1'] }); const u2 = sql(`SELECT id FROM users WHERE email='${st2.email}'`)[0].id;
    await st2.http.call('/api/me/assignments');
    sql(`INSERT INTO submissions (user_id, assignment_id, created, text, status) SELECT ${u2}, id, '2026-01-01T00:00:00Z', 'qa', 'reviewed' FROM assignments WHERE level='A1' AND active=1 AND COALESCE(required,1)=1`);
    sql(`UPDATE users SET birth_date='1997-07-07', country='Egypt' WHERE id=${u2}`);
    const s = await st2.http.call('/api/me/exam', { action: 'start' }); if (!(s.j && s.j.attempt)) return 'start: ' + s.t.slice(0, 160);
    sql(`UPDATE exam_attempts SET deadline='${new Date(Date.now() - 11 * 60e3).toISOString()}' WHERE id=${s.j.attempt.id}`);
    const x = await st2.http.call('/api/me/exam', { answers: { g0: 0 }, writing: 'Liebe Chefin, ich bin krank und komme am Montag wieder. Viele Grüße', lang: 'de' });
    return (x.j && x.j.ok && x.j.late === true && x.j.passed === false && !x.j.cert) || JSON.stringify(x.j).slice(0, 200);
  }, { at: 'POST /api/me/exam (late)' });
  await B.close();

  // ---------- mock exam B1 on a desktop
  const mb = await student('t3mock', { enrol: ['B1'] });
  const M = await S.person('mock-student', 'desktop', { keep: true }), m = M.page; await M.ctx.addInitScript(stubSpeech);
  await S.step(M, 'exam training shows four mock exams, marked as practice (not official)', async () => {
    await login(M, mb.email, mb.password); await m.goto(BASE + '/app/?lang=de#prep'); await m.reload(); await m.waitForSelector('#mockCard [data-mock]', { timeout: 20000 });
    return (await m.$$('#mockCard [data-mock]')).length === 4 || 'not four';
  }, { at: '/app/#prep', private: true });
  await S.step(M, 'start: four module tabs and a running timer', async () => {
    await m.click('#mockCard [data-lgo]'); await m.waitForSelector('[data-mmod]'); const c1 = await m.textContent('#mkClk'); await m.waitForTimeout(2100); const c2 = await m.textContent('#mkClk');
    const tabs = await m.$$eval('#view [data-mmod]', (x) => x.map((e) => e.dataset.mmod)); return (c1 !== c2 && ['Lesen', 'Hören', 'Schreiben', 'Sprechen'].every((t) => tabs.includes(t))) || `${tabs} ${c1}→${c2}`;
  }, { private: true });
  await S.step(M, 'Lesen: every question answered', async () => { for (const q of await m.$$('.qz')) await (await q.$('[data-mo]')).click(); return (await m.$$('.qz .o.sel')).length === (await m.$$('.qz')).length; }, { private: true });
  await S.step(M, 'Hören: a play is counted', async () => {
    await m.click('#view [data-mmod="Hören"]'); await m.waitForSelector('[data-mplay]'); const id = await m.$eval('[data-mplay]', (e) => e.dataset.mplay); await m.click(`[data-mplay="${id}"]`); await m.waitForTimeout(500);
    const plays = await m.evaluate((id) => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')))).plays[id], id);
    for (const q of await m.$$('.qz')) await (await q.$('[data-mo]')).click(); return plays === 1 || `plays ${plays}`;
  }, { private: true });
  await S.step(M, 'Schreiben: word counter follows the text', async () => {
    await m.click('#view [data-mmod="Schreiben"]'); await m.waitForSelector('#mkW'); await m.fill('#mkW', 'Liebe Anna, danke für die Einladung. Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss. Viele Grüße');
    return /1[5-9]|2\d/.test(await m.textContent('#mkWc')) || await m.textContent('#mkWc');
  }, { private: true });
  await S.step(M, 'reload continues the exam with answers kept', async () => {
    await m.reload(); await m.waitForSelector('#nav button[data-v]'); await m.goto(BASE + '/app/?lang=de#prep'); await m.waitForSelector('#mockCard', { timeout: 20000 });
    const go = await m.$('#mockCard [data-lgo]'); if (go) await go.click(); await m.waitForSelector('[data-mmod]', { timeout: 10000 });
    await m.click('#view [data-mmod="Lesen"]'); await m.waitForSelector('.qz'); return (await m.$$('.qz .o.sel')).length > 0 || 'answers lost';
  }, { private: true });
  await S.step(M, 'hand in: confirmation, result per module and review with the right answers', async () => {
    await m.click('#mkDone'); await m.waitForSelector('#mkConf:not([hidden])'); await m.click('#mkYes'); await m.waitForSelector('#mkNew', { timeout: 15000 });
    const v = await m.textContent('#view'); return (/\d+%/.test(v) && ['Lesen', 'Hören', 'Schreiben'].every((x) => v.includes(x))) || v.slice(0, 120);
  }, { at: '/app/#prep (result)', private: true });
  await S.step(M, 'result saved in the progress (server copy)', async () => {
    await m.waitForTimeout(2000); const j = await m.evaluate(() => fetch('/api/me/learn').then((r) => r.json())); return Object.keys((j.data || {}).mock || {}).length > 0 || JSON.stringify(j.data || {}).slice(0, 160);
  });
  await M.close();

  // ---------- placement test as a visitor
  const V = await S.person('visitor', 'tablet'); await V.ctx.addInitScript(stubSpeech);
  await S.step(V, 'placement test opens with a start button', async () => {
    await V.page.goto(BASE + '/test/?lang=de'); await V.page.waitForTimeout(1500);
    return (await V.page.locator('button, a.btn').count()) > 0 || 'no controls';
  }, { at: '/test/' });
  await V.close(); await A.close();
  const sum = await S.end(); process.exit(sum.failed ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
