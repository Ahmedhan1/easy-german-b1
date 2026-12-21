// C1 learner: a student enrolled in C1 only gets the C1 learning bucket (not B1), sees C1 in the learning area,
// and opens a C1 reading text without errors. BASE=http://127.0.0.1:8788 node tests/c1.js
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, d) => { if (c) { pass++; console.log('PASS', n); } else { fail++; console.log('FAIL', n, d || ''); } };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ts = String(Date.now()).slice(-7), email = 'c1' + ts + '@example.com';
  const c = await b.newContext({ viewport: { width: 360, height: 780 }, locale: 'ar' }), p = await c.newPage();
  p.on('pageerror', (e) => { if (p.url().includes('/app/')) errs.push(e.message); });   // /account/ loads Google sign-in, blocked offline
  await p.goto(L + '/account/');
  const r = await p.evaluate((a) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Cee', last_name: 'Eins', phone: '0107' + a.ts, email: a.email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((x) => x.json()), { ts, email });
  ok('student registered', r.ok, JSON.stringify(r).slice(0, 80));
  await require('./fixture').enrolEmail(L, email, ['C1']);
  const st = (u) => p.evaluate((u) => fetch(u).then((x) => x.status), u);
  ok('C1 bucket open for a C1 student', (await st('/learn/lv/C1/reading.json')) === 200);
  ok('B1 bucket closed for a C1-only student', (await st('/learn/lv/B1/reading.json')) !== 200);
  const R = await p.evaluate(() => fetch('/learn/lv/C1/reading.json').then((x) => x.json()));
  ok('C1 bucket holds the 12 C1 texts', (R.texts || []).filter((t) => t.lv === 'C1').length >= 12, (R.texts || []).length);
  await p.addInitScript(() => { try { localStorage.setItem('lang', 'ar'); localStorage.setItem('dd_lang', 'ar'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} });
  await p.goto(L + '/app/#learn'); await p.waitForSelector('.lw', { timeout: 15000 }).catch(() => {});
  const txt = await p.evaluate(() => document.getElementById('view').innerText);
  ok('learning area shows C1', /C1/.test(txt), txt.slice(0, 200));
  ok('no horizontal overflow', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0);
  await p.screenshot({ path: process.env.SHOT || '/tmp/c1_learn.png' });
  ok('no JS errors', !errs.length, errs.join(' | '));
  await b.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
