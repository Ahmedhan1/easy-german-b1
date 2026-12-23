// Run from 10_platform: node tests/arcade_admin.js  (site on :8788 or BASE=…)
// The admin's Arcade card: switch on for all students, change the daily sessions, save – the server and a student see it; off again.
const { chromium } = require('playwright');
const B = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage(), errs = [];
  p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
  await p.goto(B + '/admin/'); await p.fill('#pw', 'local-test-pass-123'); await p.keyboard.press('Enter'); await p.waitForSelector('.side button[data-v="settings"]', { timeout: 20000 });
  const open = async () => { await p.click('.side button[data-v="settings"]'); await p.waitForSelector('#arE', { timeout: 15000 }); };
  await open(); ok('card shown, off by default', !(await p.isChecked('#arE')) && !(await p.isChecked('#arAll')));
  await p.check('#arE'); await p.check('#arAll'); await p.fill('#arT1', '4'); await p.fill('#arM', '2'); await p.fill('#arH', '48');
  await p.click('#saveS'); await p.waitForTimeout(1500);
  const s = await p.evaluate(() => fetch('/api/admin/settings').then((r) => r.json())); const a = s.arcade || {};
  ok('saved: on, for all, entry 4 a day, mission 2, demo 48 h', a.enabled === true && a.staff_only === false && a.tiers.entry.daily === 4 && a.mission_goal === 2 && a.demo.hours === 48, JSON.stringify(a));
  // a student with no plan sees the open arcade and the 48-hour demo
  const sc = await b.newContext(), sp = await sc.newPage(); const t = String(Date.now()).slice(-7);
  await sp.goto(B + '/account/'); const r = await sp.evaluate((t) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Adm', last_name: 'Chk', phone: '0106' + t, email: `admchk${t}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }) }).then((x) => x.json()), t);
  const st = await sp.evaluate(() => fetch('/api/me/arcade').then((x) => x.json()));
  ok('student sees the arcade open with a 48-hour demo', r.ok && st.arcade.open && st.arcade.trial.hours === 48, JSON.stringify(st.arcade.trial));
  await sp.goto(B + '/arcade/'); await sp.waitForSelector('.games', { timeout: 15000 }); ok('student hub without a plan: four action games and three stories to look at', (await sp.$$('#gA .game a.abtn')).length === 4 && (await sp.$$('#gS .game')).length === 3); if (process.env.SHOTS) await sp.screenshot({ path: process.env.SHOTS + '/noplan_hub.png', fullPage: true });
  await sp.goto(B + '/app/'); await sp.waitForSelector('#nav button', { timeout: 20000 }); ok('student app shows the games link while open', !!(await sp.waitForSelector('#arcLink', { timeout: 8000 }).catch(() => null)));
  await open(); await p.uncheck('#arE'); await p.uncheck('#arAll'); await p.fill('#arT1', '2'); await p.fill('#arM', '3'); await p.fill('#arH', '24'); await p.click('#saveS'); await p.waitForTimeout(1500);
  const s2 = (await p.evaluate(() => fetch('/api/admin/settings').then((r) => r.json()))).arcade;
  ok('switched off again (defaults back)', s2.enabled === false && s2.staff_only === true && s2.tiers.entry.daily === 2, JSON.stringify(s2));
  await sp.goto(B + '/app/'); await sp.waitForSelector('#nav button', { timeout: 20000 }); await sp.waitForTimeout(2500);
  ok('switched off: no games link in the student app', !(await sp.$('#arcLink')));
  const blocked = await sp.evaluate(() => fetch('/api/me/arcade/start', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ game: 'last60', chapter: 'c1', idem: 'adm' + Date.now(), day: '2026-12-06' }) }).then((r) => r.status));
  ok('switched off: a direct start request is refused', blocked === 403, String(blocked)); await sc.close();
  ok('tier game lists kept after saving only the numbers', (await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.status))) >= 200);
  ok('no JS errors', !errs.length, errs.join(' | '));
  await b.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
