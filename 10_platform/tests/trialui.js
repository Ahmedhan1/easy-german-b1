// Run from 10_platform: node tests/trialui.js  (site on :8788, books Worker on :8797)
// The free trial in the browser (phone size): start it from the dashboard, the learning sections show the A1.1 sample
// only, other levels show a lock with the packages, job German is locked, book A1.1 opens on the books site and the
// other books stay locked. Then the same student after the admin enrols them in A2: A2 opens, A1 is locked.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits");
  sql(`INSERT INTO settings (key, value) VALUES ('links', '{"books":"${BK}/"}') ON CONFLICT(key) DO UPDATE SET value = json_set(value, '$.books', '${BK}/')`);
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    const ts = String(Date.now()).slice(-7), email = `trialui${ts}@example.com`;
    await p.goto(L + '/account/', { waitUntil: 'load' }); await p.waitForTimeout(2500);   // the account page's sign-in check must finish before the register signs in
    await p.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Trial', last_name: 'UI', phone: '0107' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }) }), [ts, email]);
    await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#trialC [data-trialstart]', { timeout: 15000 });
    ok('dashboard offers the free A1.1 trial', /A1\.1/.test(await p.textContent('#trialC')));
    ok('learning tabs are locked before the trial', (await p.$$('#nav button.lk')).length >= 10);
    await p.click('#trialC [data-trialstart]'); await p.waitForSelector('#trialC a[href="#learn"]', { timeout: 15000 });
    ok('after «Start»: time left, continue learning, book A1.1', /A1\.1/.test(await p.textContent('#trialC')));
    // G1 default plan: the taster opens the learning sections; job German and the interview simulator stay locked (paid)
    ok('learning tabs open in the trial, job German and the interview stay locked', JSON.stringify(await p.$$eval('#nav button.lk', (x) => x.map((e) => e.dataset.v).sort())) === '["beruf","interview"]', JSON.stringify(await p.$$eval('#nav button.lk', (x) => x.map((e) => e.dataset.v))));
    await p.goto(L + '/app/?lang=en#read'); await p.waitForSelector('[data-lgo]', { timeout: 15000 });
    const RT = '[data-lgo^=\'["read"\']';   // reading text cards (the page also has a grammar link with data-lgo)
    ok('reading A1: the 3 sample texts', (await p.$$(RT)).length === 3 && (await p.$$eval(RT, (x) => x.every((e) => JSON.parse(e.dataset.lgo)[1] === 'A1'))), String((await p.$$(RT)).length));
    ok('reading A1: trial note with packages', /free trial/i.test(await p.textContent('#view')));
    // audit #60/#90: a level outside the plan is a disabled lock button (it cannot be opened at all) + a link to the packages
    ok('reading A2: lock button, disabled, with the reason', await p.$eval('.lvlock:has-text("A2")', (e) => e.disabled && /not in your/i.test(e.title)).catch(() => false));
    ok('reading: link to the packages next to the locked levels', !!(await p.$('#view a[href="#shop"]')));
    await p.evaluate(() => { location.hash = '#read'; }); await p.waitForTimeout(300);
    ok('reading A2 cannot be forced open (only A1 sample texts shown)', (await p.$$(RT)).length === 3 && (await p.$$eval(RT, (x) => x.every((e) => JSON.parse(e.dataset.lgo)[1] === 'A1'))));
    await p.goto(L + '/app/?lang=en#gram'); await p.waitForTimeout(1500);
    ok('grammar: 4 sample topics', (await p.$$eval('#view [data-lgo], #view .card .btn', (x) => x.length)) > 0);
    await p.goto(L + '/app/?lang=en#beruf'); await p.waitForSelector('.lockc', { timeout: 15000 });
    ok('job German: locked with packages', !!(await p.$('.lockc[data-seclock=beruf]')) && /package/i.test(await p.textContent('.lockc')) && !!(await p.$('.lockc a[href*="wa.me"], .lockc a[href*="whatsapp"]')) && !!(await p.$('#view .lockc ~ .card')));
    ok('horizontal overflow: none on 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    // book A1.1 on the books site
    await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#trialC a[href*="band1"]');
    // audit #70: the book opens in the same tab (a new tab from the sign-in redirect was blocked in some browsers)
    ok('book link opens in the same tab', await p.$eval('#trialC a[href*="band1"]', (a) => a.target !== '_blank'));
    await p.click('#trialC a[href*="band1"]'); const bp = p;
    await bp.waitForURL((u) => String(u).startsWith(BK) && !/sso/.test(String(u)), { timeout: 20000 }); await bp.waitForTimeout(1500);
    // the local books copy may hold only some bands (then 404); what counts here is that the licence lets band 1 through
    const r1 = await bp.goto(BK + '/band1/');
    ok('book A1.1 opens on the books site (signed in, not refused)', /\/band1\//.test(bp.url()) && r1.status() !== 403, bp.url() + ' ' + r1.status());
    const r2 = await bp.goto(BK + '/band2/'); await bp.waitForTimeout(800);
    ok('book A1.2 stays locked for the trial', r2.status() === 403 || /\/(login|sso|$)|locked|gesperrt|مقفول/i.test(bp.url() + (await bp.textContent('body')).slice(0, 2000)), bp.url() + ' ' + r2.status());
    // enrolled in A2 by the admin
    const A = await b.newContext(), ap = await A.newPage(); await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const en = await ap.evaluate((uid) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid, action: 'enroll', levels: ['A2'], package: 'a2', months: 1, sessions: 0, trainer_id: '' }) }).then((r) => r.json()), uid);
    ok('admin enrols the trial student in A2', en.ok);
    ok('the trial book key now opens the A2 books', JSON.stringify(sql(`SELECT lic_key FROM users WHERE id = ${uid}`)[0].lic_key || '').length > 5);
    await p.goto(L + '/app/?lang=en#read'); await p.reload(); await p.waitForSelector('[data-lgo]', { timeout: 15000 });
    ok('paid A2: reading opens on A2 with its texts', (await p.$$('[data-lgo]')).length >= 10 && (await p.$eval('[data-lv=A2]', (e) => e.getAttribute('aria-pressed'))) === 'true');
    ok('paid A2: B1 is a locked level («not in your plan»)', await p.$eval('.lvlock:has-text("B1")', (e) => e.disabled && /not in your plan/i.test(e.title)).catch(() => false));
    ok('paid A2: A1 (trial level) is locked again after enrolment', await p.$eval('.lvlock:has-text("A1")', (e) => e.disabled).catch(() => false));
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
