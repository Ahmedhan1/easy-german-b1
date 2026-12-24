// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/uifixes.js  (see tests/README.md)
// Regression tests for defects found by the end-to-end audit:
//   UI-15   «Add words» buttons: only for levels the student can load, and every click says what happened
//   PERF-04 admin: naming the fields of a long list must not freeze the page (it scanned the whole page per field)
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  const b = await chromium.launch();
  try {
    const a = await (await b.newContext()).newPage();
    await a.goto(L + '/admin/'); await a.waitForSelector('#pw', { state: 'visible' }); await a.fill('#pw', PW); await a.click('#lf button'); await a.waitForSelector('.kpi');
    // ---- UI-15 ----
    const sp = await (await b.newContext()).newPage(); await sp.goto(L + '/account/'); const ts = String(Date.now()).slice(-7), errs = [];
    const reg = await sp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Wort', last_name: 'Start', phone: '0105' + ts, email: 'uifix' + ts + '@example.com', password: 'secret123', lang: 'en' }) }).then((r) => r.json()), ts);
    const d = await a.evaluate(() => fetch('/api/admin/students').then((r) => r.json())), u = d.students.find((x) => (x.email || '') === `uifix${ts}@example.com`);
    ok('test student registered', reg.ok && !!u);
    const en = await a.evaluate((id) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' }) }).then((r) => r.json()), u.id);
    ok('student enrolled in A1 only', en.ok);
    sp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await sp.goto(L + '/app/#words'); await sp.waitForSelector('#view [data-starter]', { timeout: 15000 }).catch(() => {});
    const levels = await sp.$$eval('#view [data-starter]', (x) => x.map((e) => e.dataset.starter));
    ok('A1 student: an «add words» button for A1 only (none for locked levels)', JSON.stringify(levels) === '["A1"]', JSON.stringify(levels));
    const total = () => sp.evaluate(() => +((document.querySelector('#view .card b') || {}).textContent || 0));
    const note = () => sp.evaluate(() => ((document.querySelector('#view [role=status]') || {}).textContent || '').trim());
    const t0 = await total(); await sp.click('#view [data-starter="A1"]'); await sp.waitForFunction((t) => +((document.querySelector('#view .card b') || {}).textContent || 0) > t, t0, { timeout: 5000 }).catch(() => {});
    const t1 = await total(), n1 = await note();
    ok('first click adds words and says how many', t1 > t0 && n1.includes(String(t1 - t0)), `${t0} -> ${t1}, note "${n1}"`);
    for (let i = 0; i < 4; i++) { await sp.click('#view [data-starter="A1"]'); await sp.waitForTimeout(600); }
    const t2 = await total(), n2 = await note();
    ok('once every A1 word is in the list, a click says so instead of doing nothing', n2.length > 0 && !/^＋/.test(n2), `${t2} words, note "${n2}"`);
    ok('no JavaScript errors on the words page', errs.length === 0, JSON.stringify(errs));
    // ---- UI-16: a slow reply after the student left the view (CI run 49072172378: «Cannot set properties of null») ----
    let release; const held = new Promise((r) => { release = r; });
    await sp.route('**/api/me/verify-email', async (rt) => { await held; await rt.continue(); });
    await sp.goto(L + '/app/#stats'); const card = await sp.waitForSelector('#veR', { timeout: 15000 }).then(() => true).catch(() => false);
    ok('«My progress» shows «confirm your email» to a student with an unconfirmed email', card);
    if (card) {
      const e0 = errs.length; await sp.click('#veR'); await sp.click('#nav button[data-v="words"]', { force: true }); await sp.waitForSelector('#view [data-starter]', { timeout: 15000 }).catch(() => {});
      release(); await sp.waitForTimeout(2500);
      ok('«send the link again», then leaving home before the reply: no JavaScript error', errs.length === e0, JSON.stringify(errs.slice(e0)));
    }
    await sp.unroute('**/api/me/verify-email');
    // ---- PERF-04 ----
    await a.click('.side button[data-v="students"]'); await a.waitForSelector('#stT');
    const ms = await a.evaluate(async () => {
      const box = document.createElement('div'); let h = '';
      for (let i = 0; i < 1500; i++) h += `<label class="f">Feld ${i}</label><input class="f"><label class="small"><input type="checkbox"> x</label><select class="f"><option>1</option></select>`;
      const t = performance.now(); box.innerHTML = h; document.querySelector('#view').appendChild(box);
      await new Promise((r) => setTimeout(r, 0)); await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
      const dt = performance.now() - t, named = [...box.querySelectorAll('input.f')].filter((f) => f.getAttribute('aria-label') === f.previousElementSibling.textContent).length; box.remove(); return [Math.round(dt), named];
    });
    ok('admin: 4,500 new fields are named in under 1.5 s (no freeze)', ms[0] < 1500, `${ms[0]} ms`);
    ok('admin: every new field gets the name of its label', ms[1] === 1500, `${ms[1]} of 1500`);
  } catch (e) { ok('test ran to the end', false, String(e.message).slice(0, 200)); }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
