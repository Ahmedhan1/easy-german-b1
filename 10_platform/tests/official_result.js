// The result of an official exam (Goethe, telc, …), told by the student (audit R-19): form in ar/en/de, trainer and admin see it, nobody else.   node tests/official_result.js  (BASE = local copy)
const { chromium } = require('playwright'); const { trainerWithStudent, fast } = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788', AXE = process.env.AXE, SH = process.env.SHOTS; if (!/127\.0\.0\.1|localhost/.test(L)) throw new Error('local copy only');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' — ' + JSON.stringify(x).slice(0, 300))); };
const call = async (p, b, c) => { const r = await fetch(L + p, { method: b ? 'POST' : 'GET', headers: { 'content-type': 'application/json', cookie: c || '' }, ...(b ? { body: JSON.stringify(b) } : {}) }); return { s: r.status, j: await r.json().catch(() => ({})), c: (r.headers.get('set-cookie') || '').split(';')[0] }; };
(async () => {
  const T = await trainerWithStudent(L), uid = T.student, email = fast(`SELECT email FROM users WHERE id = ${uid}`)[0].email, S = (await call('/api/auth/login', { login: email, password: 'secret123' })).c, good = { level: 'A1', inst: 'goethe', day: '2026-11-20', score: 81, passed: true };
  ok('without a sign-in: refused', (await call('/api/me/official')).s === 401 && (await call('/api/me/official', good)).s === 401);
  ok('nothing told yet', (await call('/api/me/official', null, S)).j.items.length === 0);
  for (const [n, b] of [['a day in the future', { day: '2099-01-01' }], ['no day', { day: '' }], ['101 points', { score: 101 }], ['half a point', { score: 70.5 }], ['an unknown level', { level: 'D1' }], ['an unknown provider', { inst: '<b>' }], ['no word whether it was passed', { passed: undefined }]]) ok(n + ': refused', (await call('/api/me/official', { ...good, ...b }, S)).s === 400);
  // the form, as the student sees it
  const br = await chromium.launch(), errs = [];
  for (const [lang, w] of [['ar', 390], ['en', 1280], ['de', 390]]) {
    const c = await br.newContext({ viewport: { width: w, height: 860 }, deviceScaleFactor: 1 }); await c.addCookies([{ name: S.split('=')[0], value: S.slice(S.indexOf('=') + 1), url: L }]); await c.addInitScript((l) => localStorage.setItem('dabei-lang', l), lang);
    const p = await c.newPage(); p.on('pageerror', (e) => /gis|Turnstile/.test(e.message) || errs.push(e.message)); await p.goto(L + (lang === 'ar' ? '/app/' : '/app/?lang=' + lang) + '#certs'); await p.waitForSelector('#offF', { timeout: 20000 });
    if (lang === 'ar') { await p.click('#offF button[type=submit]'); ok('nothing chosen: the form says what is missing', (await p.textContent('#offM')).length > 5); }
    await p.selectOption('#offF [name=level]', lang === 'ar' ? 'A1' : lang === 'en' ? 'A2' : 'B1'); await p.selectOption('#offF [name=inst]', 'telc'); await p.fill('#offF [name=day]', '2026-12-01'); await p.fill('#offF [name=score]', '77'); await p.check('#offF [name=passed][value="1"]'); await p.click('#offF button[type=submit]');
    await p.waitForSelector('[data-offdel]'); await p.waitForFunction(() => document.querySelector('#offM') && document.querySelector('#offM').textContent); ok(`${lang}: saved and shown`, (await p.textContent('#offC')).includes('77/100'));
    ok(`${lang}: nothing wider than the screen`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (AXE) { await p.addScriptTag({ path: AXE }); const v = await p.evaluate(async () => (await axe.run('#offC', { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((x) => x.id)); ok(`${lang}: no accessibility error`, v.length === 0, v); }
    if (SH) await p.locator('#offC').screenshot({ path: `${SH}/official_${lang}.png` });
    if (lang === 'de') { await p.locator('[data-offdel^="B1"]').click(); await p.waitForFunction(() => !document.querySelector('[data-offdel^="B1"]')); ok('the student can take it back', (await call('/api/me/official', null, S)).j.items.length === 2); }
    // the reminder: a level exam passed 30 days ago, nothing told yet
    if (lang === 'ar') { fast(`INSERT INTO certificates (id, user_id, level, name, score, issued, type) VALUES ('DD-OFF-${uid}', ${uid}, 'A1', 'Klick', 80, '${new Date(Date.now() - 30 * 864e5).toISOString()}', 'exam')`); const p2 = await c.newPage(); await p2.goto(L + '/app/#home'); await p2.waitForFunction(() => (document.querySelector('#view') || document.querySelector('main')).innerText.trim().length > 80); await p2.waitForTimeout(2500); ok('some weeks after the level exam the home page asks', await p2.locator('#offAsk').count() === 1);
      if (await p2.locator('#offAsk').count()) { await p2.locator('#offAsk .soft').click(); ok('«later» takes the question away', await p2.locator('#offAsk').count() === 0); await p2.reload(); await p2.waitForTimeout(2500); ok('and it stays away after a reload', await p2.locator('#offAsk').count() === 0); } }
    await c.close();
  }
  // who sees it
  const A = (await call('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })).c, O = (await call('/api/admin/official', null, A)).j, a1 = O.levels.find((x) => x.level === 'A1');
  ok('the admin sees the numbers per level', a1 && a1.n >= 1 && a1.passed >= 1 && O.items.some((x) => x.uid === uid), O.levels); ok('students do not see the list', (await call('/api/admin/official', null, S)).s === 401);
  // the automatic mark beside the trainer's (audit R-04): 70 → 74 (near), 85 → 60 (far, other decision)
  const before = ((O.marks || []).find((x) => x.level === 'A1')) || { n: 0, near: 0, far: 0, pass: 0 }, as = fast(`SELECT id FROM assignments WHERE level = 'A1' LIMIT 2`);
  for (const [i, ai, t] of [[0, 70, 74], [1, 85, 60]]) fast(`INSERT INTO submissions (user_id, assignment_id, created, text, status, grade, ai) VALUES (${uid}, ${as[i].id}, '2026-01-0${i + 1}T10:00:00.000Z', 'x', 'reviewed', ${t}, '${JSON.stringify({ writing: { score: ai } })}')`);
  const m1 = ((await call('/api/admin/official', null, A)).j.marks || []).find((x) => x.level === 'A1') || {}; ok('automatic and trainer marks are compared', m1.n === before.n + 2 && m1.near === before.near + 1 && m1.far === before.far + 1 && m1.pass === before.pass + 1, [before, m1]);
  const TR = (await call('/api/admin/login', { email: T.login, password: T.password })).c; ok('a trainer without the overview does not see the list of all', [401, 403].includes((await call('/api/admin/official', null, TR)).s)); const F = await call(`/api/admin/follow?user=${uid}&file=1`, null, TR); ok('the trainer sees it in the file of the student', (F.j.official || []).length === 2, F.j.official);
  ok('no script error', errs.length === 0, errs); await br.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
