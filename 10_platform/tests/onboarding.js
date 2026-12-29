// Run from 10_platform: node tests/onboarding.js   (site on :8788 with the local D1, .dev.vars with GOOGLE_MOCK=1)
// First visit, as simplified in the platform audit (docs/qa/AUTH_AND_ONBOARDING_AUDIT.md):
//  - registration asks only first name, last name, mobile (with the reason), e-mail (optional) and password;
//    every field has a real label (screen readers, tap on the label focuses the field)
//  - a new Google user lands on one short step (name from Google, mobile) and then on the dashboard
//  - certificate details (birth date/place, country, city) are optional and live on the profile page;
//    saving the short step never erases them; enrolled students see a reminder card, the level exam names what is missing
// Synthetic accounts only (*@example.com), local database.
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const stamp = () => String(Date.now()).slice(-7) + Math.floor(Math.random() * 90 + 10);
(async () => {
  sql('DELETE FROM hits');
  const b = await chromium.launch(), errs = [];
  try {
    for (const [dev, vp, lg] of [['desktop', { width: 1280, height: 860 }, 'en'], ['phone', { width: 360, height: 780 }, 'ar']]) {
      const c = await b.newContext({ viewport: vp }); const p = await c.newPage();
      p.on('pageerror', (e) => { if (!/gis is not defined|google/i.test(e.message)) errs.push(`${dev}: ${e.message}`); });
      // ---- registration form
      await p.goto(`${L}/account/?lang=${lg}#register`); await p.waitForSelector('#fR:not(.hide)');
      const names = await p.$$eval('#fR input:not([type=hidden])', (xs) => xs.map((x) => x.name).filter((n) => n && !/^cf-/.test(n)));   // Turnstile adds its own hidden field
      ok(`${dev}: registration asks only student or parent, name, mobile, e-mail, password`, JSON.stringify([...new Set(names)].sort()) === JSON.stringify(['email', 'first_name', 'kind', 'last_name', 'password', 'phone']), names.join(','));
      const req = await p.$$eval('#fR input[required]', (xs) => xs.map((x) => x.name));
      ok(`${dev}: e-mail is optional`, !req.includes('email'), req.join(','));
      const unl = await p.$$eval('form input:not([type=hidden])', (xs) => xs.filter((x) => !x.closest('#ts,#fgTs') && !(x.labels && x.labels.length) && !x.getAttribute('aria-label')).map((x) => x.closest('form').id + ':' + x.name));
      ok(`${dev}: every field of the sign-in, forgot and register forms has a label`, !unl.length, unl.join(','));
      ok(`${dev}: the mobile field says why it is needed`, ((await p.textContent('#rPh, #rPhoneI-hint')) || '').length > 20);
      const ts = stamp(), em = `onb${ts}@example.com`;
      await p.fill('#fR [name=first_name]', 'Lina'); await p.fill('#fR [name=last_name]', 'Fathy'); await p.fill('#fR [name=phone]', '0103' + ts.slice(-7)); await p.fill('#fR [name=email]', em); await p.fill('#fR [name=password]', 'secret123');
      const said = []; p.on('response', async (r) => { if (/auth\/register/.test(r.url())) said.push(r.status(), (await r.text().catch(() => '')).slice(0, 200)); });
      await p.click('#bR'); await p.waitForURL(/\/app\//, { timeout: 20000 }).catch(async (e) => { throw new Error(`${e.message}: the server said ${said.join(' ') || 'nothing'}, the page «${(await p.innerText('main')).slice(0, 400)}»`); }); await appReady(p, { timeout: 20000 });
      ok(`${dev}: after registering the dashboard opens at once (no extra form)`, !(await p.$('#cpf')));
      // ---- profile page: certificate details optional, saved, and not erased by the short form
      await p.evaluate(() => { location.hash = '#profile'; }); await p.waitForSelector('#cpf [name=birth_date]');
      ok(`${dev}: profile page: certificate details are optional`, !(await p.$('#cpf [name=birth_date][required]')) && !(await p.$('#cpf [name=country][required]')));
      await p.fill('#cpf [name=birth_date]', '1996-03-04'); await p.fill('#cpf [name=birth_place]', 'Tanta'); await p.fill('#cpf [name=country]', 'Egypt');
      await p.click('#cpf button'); await appReady(p); await p.waitForTimeout(500);
      const row = sql(`SELECT birth_date, birth_place, country FROM users WHERE email = '${em}'`)[0];
      ok(`${dev}: certificate details saved`, row.birth_date === '1996-03-04' && row.birth_place === 'Tanta' && row.country === 'Egypt', JSON.stringify(row));
      const r = await p.evaluate(() => fetch('/api/me/profile', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Lina', last_name: 'Fathy', profile: 1 }) }).then((x) => x.json()));
      const row2 = sql(`SELECT birth_date, birth_place, country FROM users WHERE email = '${em}'`)[0];
      ok(`${dev}: a save without the certificate fields keeps them (no data loss)`, r.ok && row2.birth_date === '1996-03-04' && row2.country === 'Egypt', JSON.stringify(row2));
      await c.close();

      // ---- a new Google user: one short step (name prefilled from Google, mobile), then the dashboard
      const g = await b.newContext({ viewport: vp }); const q = await g.newPage(); q.on('pageerror', (e) => { if (!/gis is not defined|google/i.test(e.message)) errs.push(`${dev} google: ${e.message}`); });
      await q.goto(`${L}/account/?lang=${lg}`); const cid = await q.evaluate(() => fetch('/api/config').then((x) => x.json()).then((j) => j.google));
      const gm = `g${stamp()}@example.com`;
      const gr = await q.evaluate(([cid, gm]) => fetch('/api/auth/google', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ credential: 'mock:' + JSON.stringify({ aud: cid, sub: 'gs' + gm, email: gm, email_verified: 'true', name: 'Karim Nabil', given_name: 'Karim', family_name: 'Nabil' }) }) }).then((x) => x.json()), [cid, gm]);
      ok(`${dev}: Google sign-in creates the account (needs a mobile number)`, gr.ok && gr.needPhone, JSON.stringify(gr));
      await q.goto(`${L}/app/`); await q.waitForSelector('#cpf');
      const gf = await q.$$eval('#cpf input', (xs) => xs.map((x) => x.name));
      ok(`${dev}: Google user: the first step asks only name and mobile`, JSON.stringify(gf.sort()) === JSON.stringify(['first_name', 'last_name', 'phone']), gf.join(','));
      ok(`${dev}: Google user: the name comes from Google`, (await q.inputValue('#cpf [name=first_name]')) === 'Karim' && (await q.inputValue('#cpf [name=last_name]')) === 'Nabil');
      await q.fill('#cpf [name=phone]', '0104' + stamp().slice(-7)); await q.click('#cpf button');
      await appReady(q, { timeout: 20000 }); await q.waitForTimeout(400);
      ok(`${dev}: Google user: dashboard after one step`, !(await q.$('#cpf')) && /#home|\/app\/$/.test(q.url()), q.url());
      // enrolled: reminder card on the dashboard, and the level exam says what is missing
      const uid = sql(`SELECT id FROM users WHERE email = '${gm}'`)[0].id;
      const A = await g.newPage(); await A.goto(L + '/admin/'); await A.fill('#pw', process.env.ADMIN_PW || 'local-test-pass-123'); await A.click('#lf button:not(#lts button)'); await A.waitForSelector('.kpi', { timeout: 20000 });
      const en = await A.evaluate((uid) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid, action: 'enroll', levels: ['A1'], package: 'test', months: 1, sessions: 0, trainer_id: '' }) }).then((x) => x.json()), uid);
      ok(`${dev}: setup: enrolled`, en.ok, JSON.stringify(en));
      await q.goto(q.url().split('#')[0] + '#stats'); await q.reload(); await appReady(q);
      ok(`${dev}: enrolled without certificate details: reminder card («My progress») with a button to the profile`, !!(await q.waitForSelector('#view [data-go="profile"]', { timeout: 8000 }).catch(() => null)));
      await g.close();
    }
    ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('ERROR ' + e.message, false); }
  await b.close();
  sql('DELETE FROM hits');
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
