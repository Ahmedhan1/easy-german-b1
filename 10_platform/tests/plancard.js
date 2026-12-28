// Run from 10_platform: node tests/plancard.js  (site on :8788)
// «Your plan includes» on the student dashboard (SUB-04): built from what the server grants the account, not from the
// package's sales text. A B1 student (no sessions, no personal trainer in that package) sees B1, the access end date,
// lessons, mock exams, level exam, homework, instant feedback – and no sessions or trainer line. A Ziel student sees three
// levels, «0 of 36» speaking sessions and «trainer will be assigned». A registered student without a subscription sees
// no card. The buttons open the right page, on a phone without overflow and without JS errors.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits");
  const b = await chromium.launch(), errs = [];
  try {
    const A = await b.newContext(), ap = await A.newPage(); await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    const student = async (tag, vp, enroll) => {
      const c = await b.newContext({ viewport: vp }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(tag + ': ' + e.message));
      const ts = String(Date.now()).slice(-7), email = `plan${tag}${ts}@example.com`;
      await p.goto(L + '/account/');
      const rg = await p.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Plan', last_name: 'Card', phone: '0106' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }) }).then((r) => r.json()), [ts, email]);
      if (!rg.ok) throw new Error('register ' + JSON.stringify(rg));
      const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
      if (enroll) { const en = await ap.evaluate((a) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(a) }).then((r) => r.json()), { id: uid, action: 'enroll', trainer_id: '', ...enroll });
        if (!en.ok) throw new Error('enroll ' + JSON.stringify(en)); }
      await p.goto(L + '/app/?lang=en#stats'); await p.reload(); await p.waitForSelector('#view .card', { timeout: 20000 }); await p.waitForTimeout(800);
      return { c, p };
    };
    // 1. B1 package: one level, no sessions, no personal trainer
    { const { c, p } = await student('b1', { width: 390, height: 844 }, { levels: ['B1'], package: 'b1', months: 3, sessions: 0 });
      ok('B1: the dashboard shows «Your plan includes»', !!(await p.$('#planC')));
      if (process.env.OUT) await (await p.$('#planC')).screenshot({ path: require('path').join(process.env.OUT, 'plancard_phone.png') });   // evidence for the report (full check sets OUT)
      const t = await p.textContent('#planC');
      ok('B1: package name and level', /Your plan: .*B1/i.test(t) && /Levels:\s*B1\b/.test(t), t.slice(0, 160));
      ok('B1: access end date from the enrollment', /Access until (\d{1,2} \w+|\w+ \d{1,2},) 20\d\d/.test(t), t.slice(0, 200));
      ok('B1: lessons, mock exams, level exam, homework, instant feedback', ['All lessons', '4 timed mock exams with all four parts', 'level exam', 'homework', 'Instant automatic feedback'].every((w) => t.includes(w)));
      ok('B1: no speaking sessions line (the package has none)', !/Speaking sessions/.test(t));
      ok('B1: no trainer line (no personal trainer in this package)', !/trainer:|assign your personal trainer/.test(t));
      ok('B1: no horizontal overflow on a phone', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
      const lis = await p.$$eval('#planC li', (x) => x.map((e) => e.getBoundingClientRect().height));
      ok('B1: every line is at least 40 px tall (touch target)', lis.length >= 6 && lis.every((h) => h >= 40), lis.map(Math.round).join(','));
      await p.click('#planC li:has-text("mock exams") button'); await p.waitForSelector('#mockCard', { timeout: 20000 }).catch(() => {});
      ok('B1: «Open» next to mock exams opens the mock exam card', !!(await p.$('#mockCard [data-mock="4"]')));
      if (process.env.OUT && (await p.$('#mockCard'))) await (await p.$('#mockCard')).screenshot({ path: require('path').join(process.env.OUT, 'mockcard_phone.png') });
      await c.close(); }
    // 2. Ziel package: three levels, 36 sessions, personal trainer not yet assigned
    { const { c, p } = await student('ziel', { width: 1366, height: 900 }, { levels: ['A1', 'A2', 'B1'], package: 'ziel', months: 9, sessions: 36 });
      const t = await p.textContent('#planC').catch(() => '');
      ok('Ziel: three levels', /Levels:\s*A1 · A2 · B1/.test(t), t.slice(0, 160));
      ok('Ziel: speaking sessions 0 of 36', /Speaking sessions: 0 of 36 used/.test(t));
      ok('Ziel: personal trainer will be assigned', /assign your personal trainer/.test(t));
      // with a book licence: the books line is a real link to the books (never a button that navigates the page)
      sql(`UPDATE users SET lic_key = 'PLANCARD-TEST' WHERE email LIKE 'planziel%'`); await p.reload(); await p.waitForSelector('#planC', { timeout: 20000 });
      ok('Ziel + book licence: «Open» next to the books is a link to /api/me/books', (await p.locator('#planC li:is(:has(svg use[href*="book-2"]), [data-part="books"]) a[href="/api/me/books"]').count()) === 1);
      ok('plan card: no line navigates with a script (onclick)', (await p.locator('#planC [onclick]').count()) === 0);
      await p.click('#planC li:has-text("Speaking sessions") button'); await p.waitForTimeout(800);
      ok('Ziel: «Open» next to the sessions opens the sessions page', /#sess/.test(p.url()) || /session/i.test(await p.textContent('#view h1, #view h2').catch(() => '')), p.url());
      await c.close(); }
    // 3. registered, not subscribed: no plan card (nothing is promised that the account does not have)
    { const { c, p } = await student('none', { width: 390, height: 844 }, null);
      ok('no subscription: no «Your plan includes» card', !(await p.$('#planC')));
      await c.close(); }
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
