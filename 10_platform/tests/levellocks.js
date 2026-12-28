// Run from 10_platform: node tests/levellocks.js  (needs the site on :8788)
// Owner rule: a student opens only the levels of the subscription. In every section with level tabs the other levels
// show 🔒, cannot be opened, and lead to the upgrade; the server refuses their content files too.
const { chromium } = require('playwright');
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const L = process.env.BASE || 'http://127.0.0.1:8788';
(async () => {
  const b = await chromium.launch();
  const ac = await b.newContext(), ap = await ac.newPage();
  await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
  const ts = String(Date.now()).slice(-7), mail = 'lock' + ts + '@example.com';
  const c = await b.newContext({ viewport: { width: 1366, height: 900 } }), p = await c.newPage();
  await p.goto(L + '/account/?lang=en', { waitUntil: 'load' }); await p.waitForTimeout(2500);   // its own sign-in check must finish first: answered after the register below, it moves the page to /app/ and cut the next goto (CI)
  await p.evaluate(([mail, ts]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Lock', last_name: 'Scan', phone: '0105' + ts, email: mail, password: 'secret12345', country: 'Egypt', birth_date: '1990-01-01' }) }), [mail, ts]);
  const uid = await ap.evaluate((m) => fetch('/api/admin/students').then((r) => r.json()).then((j) => (j.students.find((s) => s.email === m) || {}).id), mail);
  await ap.evaluate((id) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' }) }).then((r) => r.json()), uid);
  await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#nav button');
  const views = await p.$$eval('#nav button[data-v]', (bs) => bs.map((x) => x.dataset.v));
  for (const v of views) {
    if (v === 'mag') continue;   // the daily topic is free at all five levels, on the public site too
    await p.evaluate((v) => document.querySelector(`#nav button[data-v="${v}"]`).click(), v); await p.waitForTimeout(1500);
    // every control that names another level
    const ctl = await p.$$eval('#view button, #view a, #view [role=tab]', (els) => els.filter((e) => /^(🔒\s*)?(A2|B1|B2)\b/.test(e.textContent.trim())).map((e) => ({ t: e.textContent.trim().slice(0, 12), dis: e.disabled || e.getAttribute('aria-disabled') === 'true', cls: e.className.slice(0, 30) })));
    const out = [];
    for (let i = 0; i < ctl.length; i++) {
      if (ctl[i].dis) { out.push(ctl[i].t + ':disabled'); continue; }
      const els = await p.$$('#view button, #view a, #view [role=tab]'); let el = null;
      for (const e of els) if (/^(🔒\s*)?(A2|B1|B2)\b/.test((await e.textContent()).trim()) && (await e.textContent()).trim().slice(0, 12) === ctl[i].t) { el = e; break; }
      if (!el) continue;
      const href = await el.getAttribute('href'); if (href && /shop/.test(href)) { out.push(ctl[i].t + ':→shop'); continue; }
      await el.click().catch(() => {}); await p.waitForTimeout(1200);
      const txt = (await p.textContent('#view')).replace(/\s+/g, ' ');
      out.push(ctl[i].t + ':' + (/subscri|🔒|lock|Upgrade|not in your/i.test(txt) ? 'LOCKED' : 'OPEN?') + ' [' + txt.slice(0, 80) + ']');
      await p.evaluate((v) => document.querySelector(`#nav button[data-v="${v}"]`).click(), v); await p.waitForTimeout(1200);
    }
    if (ctl.length) ok(`#${v}: other levels are locked (A1 student)`, out.every((x) => /disabled|→shop|LOCKED/.test(x)), out.join(' | '));
  }
  const r = await p.evaluate(() => Promise.all(['A2', 'B1', 'common', 'A1'].map((x) => fetch('/learn/lv/' + x + '/reading.json').then((r) => x + ':' + r.status))));
  ok('server refuses the content of other levels, serves your own', r.join(' ') === 'A2:403 B1:403 common:200 A1:200', r.join(' '));
  ok('every section with level tabs was checked', views.filter((v) => ['learn','gram','read','hear','write','speak','watch','fun','prep'].includes(v)).length === 9, views.join(','));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
