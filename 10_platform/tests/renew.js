// Run from 10_platform: node tests/renew.js  (site on :8788)
// The same level bought again: by default the student goes on where they stopped (level, marks, homework, books); the team can also
// choose «from the first day». Then the course, the plan, the homework, the exam and the books start empty, everything from before stays
// (hand-ins as history, the lesson marks and the old books in the student's file), and a page that was still open cannot bring the old marks back.
const { chromium } = require('playwright'); const F = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const ck = (r) => r.headers.getSetCookie().map((x) => x.split(';')[0]).join('; ');
const call = async (u, body, c, m) => { const r = await fetch(L + u, { method: m || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(c ? { Cookie: c } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) }); return { r, j: await r.json().catch(() => ({})) }; };
(async () => {
  const ts = String(Date.now()).slice(-8), email = `renew${ts}@example.com`, R = await call('/api/auth/register', { first_name: 'Renew', last_name: 'Tester', phone: '010' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', dob: '2000-01-01', gender: 'm', terms: true, consent: true }), S = ck(R.r);
  const A = ck((await call('/api/admin/login', { password: 'local-test-pass-123' })).r), uid = F.sql(`SELECT id FROM users WHERE email='${email}'`)[0].id;
  const enrol = (x) => call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2'], package: 'komplett', months: 6, sessions: 0, trainer_id: '', course_gate: true, ...x }, A).then((x) => x.j);
  const course = (lv = 'A1') => call('/api/me/course?lv=' + lv, null, S).then((x) => x.j), hw = () => call('/api/me/assignments', null, S).then((x) => x.j), learn = () => call('/api/me/learn', null, S).then((x) => x.j.data), day = () => call('/api/me/day?l=ar', null, S).then((x) => x.j), file = () => call(`/api/admin/follow?user=${uid}&file=1`, null, A).then((x) => x.j);
  const e1 = await enrol(); ok('first activation: nothing to choose', e1.ok && !e1.again, JSON.stringify(e1).slice(0, 160));
  // some real work: week 1 lessons passed, homework handed in, own marks, a day closed, a book chapter, a word of the word bank
  const c0 = await course(), it = c0.weeks[0].items.filter((x) => !x.opt && !['write', 'exam'].includes(x.k)), at = new Date().toISOString();
  F.sql(`INSERT INTO course_progress (user_id, level, k, item, best, tries, passed, last) VALUES ${it.map((x) => `(${uid},'A1','${x.k}','${x.id}',90,1,'${at}','${at}')`).join(',')}`);
  const rec = (await hw()).items.find((a) => a.required && !a.lock && a.kind === 'audio'); F.sql(`INSERT INTO submissions (user_id, assignment_id, text, status, grade, created) VALUES (${uid},${rec.id},'(recording)','reviewed',90,'${at}')`);   // the speaking lesson is passed by its recording
  const h0 = await hw(), a1 = h0.items.find((a) => a.required && !a.lock && a.kind !== 'audio'), sub = await call('/api/me/submit', { assignment_id: a1.id, text: 'Ich heiße Renew und ich wohne in Kairo. Ich lerne Deutsch.', lang: 'ar' }, S); ok('homework handed in', sub.j.ok, a1.title);
  const old = { gram: { 'a1-praesens': 100 }, read: { 'a1-kairo': 90 }, fun: { 'nico-a1-1': 1 }, plan: { 'a1-90-12/1': 1 }, words: { 'das Haus': ['', 'بيت', 'house'] }, beruf: { x: 50 } }; await call('/api/me/learn', { data: old, uid }, S);
  const lic = (await call('/api/me', null, S)).j.user.lic_key; F.sql(`INSERT OR REPLACE INTO book_progress (lic_key, band, data, updated) VALUES ('${lic}',1,'{"done":{"1":1},"ex":{"1:e1":{"got":4,"max":5,"at":1}}}',1),('${lic}',0,'{"w":{"Haus":{}}}',1)`);
  const c1 = await course(); ok('work counts', c1.pct > 0, c1.pct + ' %');
  F.sql(`UPDATE enrollments SET current_level='A2' WHERE user_id=${uid} AND status='active'`);
  // 1. renewed, nothing chosen: go on
  const e2 = await enrol(), me2 = (await call('/api/me', null, S)).j, c2 = await course(), h2 = await call('/api/me/learn', null, S);
  ok('renewal goes on: the level the student was in', e2.ok && !e2.again && me2.level === 'A2', me2.level); ok('renewal goes on: marks stay', c2.pct === c1.pct); ok('renewal goes on: own marks and books stay', h2.j.data.gram['a1-praesens'] === 100 && me2.user.lic_key === lic);
  // 2. renewed «from the first day»
  await new Promise((r) => setTimeout(r, 30)); const e3 = await enrol({ fresh: true }), me3 = (await call('/api/me', null, S)).j, c3 = await course(), h3 = await hw(), l3 = await learn(), d3 = await day();
  ok('start again: only the level with work is reset', e3.ok && JSON.stringify(e3.again) === '["A1"]', JSON.stringify(e3.again)); ok('start again: first level, empty course', me3.level === 'A1' && c3.pct === 0 && c3.weeks[0].items.every((x) => x.st !== 'pass'), me3.level + ' ' + c3.pct);
  const x3 = h3.items.find((a) => a.id === a1.id); ok('start again: the homework is open, the old hand-in is its history', ['open', 'late'].includes(x3.status) && !x3.submission && x3.history.length === 1 && /Renew/.test(x3.history[0].text), x3.status + ' ' + x3.history.length); ok('the student is told', h3.before && h3.before.hw === 2);
  ok('start again: own marks of the level gone, words and job German stay', !(l3.gram || {})['a1-praesens'] && !(l3.fun || {})['nico-a1-1'] && !Object.keys(l3.plan || {}).length && l3.words['das Haus'] && l3.beruf.x === 50, JSON.stringify(l3).slice(0, 200));
  ok('start again: the plan is at day 1', d3.ok && d3.pos === 1 && d3.done === 0, `${d3.pos} ${d3.done}`);
  ok('start again: empty books, word bank moves on', me3.user.lic_key && me3.user.lic_key !== lic && F.sql(`SELECT band FROM book_progress WHERE lic_key='${me3.user.lic_key}'`).map((x) => x.band).join() === '0'); ok('the old books are still there', F.sql(`SELECT COUNT(*) n FROM book_progress WHERE lic_key='${lic}'`)[0].n === 2);
  await call('/api/me/learn', { data: old, uid }, S); const l4 = await learn(); ok('a page opened before does not bring the old marks back', !(l4.gram || {})['a1-praesens'] && !(l4.plan || {})['a1-90-12/1'] && l4.words['das Haus']);
  await call('/api/me/learn', { data: { rst: l4.rst, gram: { 'a1-praesens': 60 } }, uid }, S); ok('new marks are saved', (await learn()).gram['a1-praesens'] === 60);
  const f3 = await file(), cy = (f3.cycles || [])[0]; ok('the file keeps the first time: lessons, homework, book', cy && cy.level === 'A1' && cy.les.length >= it.length - 1 && cy.hw === 2 && cy.books.length === 1 && cy.books[0].done === 1 && f3.subs.some((s) => /Renew/.test(s.text || '')), JSON.stringify(cy || {}).slice(0, 200));
  F.sql(`INSERT INTO submissions (user_id, assignment_id, text, status, grade, created) VALUES (${uid},${rec.id},'(recording 2)','reviewed',90,'${new Date().toISOString()}')`);
  { const w = (await course()).weeks[0].items.filter((x) => !x.opt && x.st !== 'pass' && !['speak', 'write', 'exam'].includes(x.k)), t2 = new Date().toISOString(); F.sql(`INSERT INTO course_progress (user_id, level, k, item, best, tries, passed, last) VALUES ${w.map((x) => `(${uid},'A1','${x.k}','${x.id}',85,1,'${t2}','${t2}')`).join(',')}`); }
  const again = await call('/api/me/submit', { assignment_id: a1.id, text: 'Hallo, ich fange noch einmal an. Ich lerne jeden Tag.', lang: 'ar' }, S), h5 = await hw(), x5 = h5.items.find((a) => a.id === a1.id); ok('the homework can be handed in again', again.j.ok && x5.submission && x5.history.length === 1 && x5.status === 'submitted', x5.status);
  // 3. the pages
  const b = await chromium.launch(), errs = [];
  try { const c = await b.newContext({ viewport: { width: 1280, height: 900 } }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(L + '/admin/'); await p.fill('#pw', 'local-test-pass-123'); await p.click('#lf button:not(#lts button)'); await p.waitForSelector('.kpi'); await p.evaluate(() => document.querySelector('[data-v="students"]').click()); await p.waitForSelector('#stT tr[data-q]', { timeout: 40000 }); await p.fill('#flt', email);
    const row = p.locator(`#stT tr:has([data-sfile="${uid}"])`); await row.locator('summary.btn').first().click(); ok('admin: the choice is there, «go on» is the default', await row.locator('input[type=radio][value=""]').first().isChecked());
    await row.locator(`input[name="fr${uid}"][value="1"]`).check(); await row.locator(`[data-enroll="${uid}"]`).click(); await p.waitForSelector('#dlg:not(.hide)', { timeout: 5000 }); ok('admin: asked once more before the old work is put aside', /من أول يوم/.test(await p.innerText('#dlg'))); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/renew_admin.png' });
    await p.click('#dlgY'); await p.waitForFunction(() => /من الأول/.test(document.body.innerText) && /اتفعّل/.test(document.body.innerText), null, { timeout: 15000 }).catch(() => {}); ok('admin: the second new start is saved too', F.sql(`SELECT COUNT(*) n FROM course_cycles WHERE user_id=${uid}`)[0].n === 2);
    const s = await b.newContext({ viewport: { width: 390, height: 844 } }); await s.addCookies(S.split('; ').map((x) => { const i = x.indexOf('='); return { name: x.slice(0, i), value: x.slice(i + 1), url: L }; })); const q = await s.newPage(); q.on('pageerror', (e) => errs.push(e.message)); await q.goto(L + '/app/?lang=ar#hw'); await q.waitForSelector('#hwAgain', { timeout: 20000 }); ok('student: the homework page says that the old work is kept', /محفوظ/.test(await q.innerText('#hwAgain'))); if (process.env.SHOT) await q.screenshot({ path: process.env.SHOT + '/renew_app.png' });
    ok('no page errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
