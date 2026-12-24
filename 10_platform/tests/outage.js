// The daily request limit is reached (or the server is down): /api/* and the content packs do not answer. A student who
// was signed in still gets the dashboard and the lessons (plain files), progress stays in the browser and is sent when the
// server is back. Also: how many server requests a normal visit makes. BASE=http://127.0.0.1:8788 node tests/outage.js
const { chromium } = require('playwright'); const F = require('./fixture'); const fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788', R = JSON.parse(fs.readFileSync(__dirname + '/../public/_routes.json', 'utf8'));
let pass = 0, fail = 0; const ok = (n, c, d) => { if (c) { pass++; console.log('PASS', n); } else { fail++; console.log('FAIL', n, d === undefined ? '' : d); } };
const call = async (path, body, cookie) => { const r = await fetch(L + path, { method: 'POST', headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: JSON.stringify(body) }); return { r, j: await r.clone().json().catch(() => ({})) }; };
const hit = (l, p) => l.some((x) => (x.endsWith('*') ? p.startsWith(x.slice(0, -1)) : x === p));
(async () => {
  const b = await chromium.launch(), ts = String(Date.now()).slice(-7), email = `out${ts}@example.com`, c = await b.newContext({ viewport: { width: 390, height: 800 }, locale: 'ar', baseURL: L }), p = await c.newPage(), errs = [];
  p.on('pageerror', (e) => { if (/\/app\//.test(p.url())) errs.push(e.message); });
  await p.goto(L + '/account/');
  await p.evaluate((a) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(a) }), { first_name: 'Out', last_name: 'Age', phone: '01081' + ts.slice(1), email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1997-01-01', birth_place: 'Cairo', lang: 'ar' });
  const a = await call('/api/admin/login', { password: 'local-test-pass-123' }), ac = (a.r.headers.get('set-cookie') || '').split(';')[0], uid = F.sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2'], package: 'a2', months: 6, sessions: 0, trainer_id: '' }, ac); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j));
  await p.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (x) {} });
  let seen = []; p.on('request', (r) => { const u = new URL(r.url()); if (u.origin === L && hit(R.include, u.pathname) && !hit(R.exclude, u.pathname)) seen.push(r.method() + ' ' + u.pathname); });
  const go = (...x) => p.evaluate((x) => { const e = document.createElement('button'); e.dataset.lgo = JSON.stringify(x); document.body.append(e); e.click(); e.remove(); }, x);
  await p.goto(L + '/app/'); await p.waitForSelector('#nav button[data-v]', { state: 'attached' }); await p.waitForTimeout(1500);
  seen = []; await p.goto(L + '/app/'); await p.waitForSelector('#nav button[data-v]', { state: 'attached' }); await p.waitForTimeout(1500);
  console.log('second visit:', seen.join(', ')); ok('opening the dashboard again: at most 3 server requests', seen.length <= 3, seen.length);
  const me = await p.evaluate(() => localStorage.getItem('dd_me') || ''); ok('last account data kept without e-mail, phone, birth data', me && !me.includes(email) && !me.includes('01081') && !me.includes('1997-01-01'), me.slice(0, 200));
  let on = true; const dead = (r) => (on ? r.fulfill({ status: 404, contentType: 'text/html', body: '<h1>404</h1>' }) : r.fallback());
  await p.route('**/api/**', dead); await p.route('**/learn/pack/**', dead);
  await p.goto(L + '/app/'); await p.waitForSelector('#nav button[data-v]', { state: 'attached', timeout: 10000 }).catch(() => {});
  ok('server down: the dashboard opens with a clear note', await p.locator('#downB').count() === 1 && await p.locator('#nav button').count() > 3, p.url());
  for (const s of ['gram', 'read', 'hear']) { await go(s, 'A1'); await p.waitForTimeout(1500); const n = await p.locator('#view [data-lgo]').count(); ok('server down: lessons listed in ' + s, n > 5, n + ' ' + (await p.locator('#view').innerText()).slice(0, 150)); }
  await p.locator('#view [data-lgo]').nth(2).click(); await p.waitForTimeout(1000); ok('server down: a lesson opens', (await p.locator('#view').innerText()).length > 300);
  await p.screenshot({ path: (process.env.SHOTS || '/tmp') + '/outage.png' });
  await p.evaluate(() => { const k = 'dd_learn_u' + JSON.parse(localStorage.getItem('dd_me')).me.user.id, P = JSON.parse(localStorage.getItem(k) || '{}'); (P.read = P.read || {})['outage-test'] = 77; localStorage.setItem(k, JSON.stringify(P)); });
  on = false; await p.goto(L + '/app/'); await p.waitForSelector('#nav button[data-v]', { state: 'attached' }); await p.waitForTimeout(1000); ok('server back: the note is gone', await p.locator('#downB').count() === 0);
  await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(800);
  const d = F.sql(`SELECT data FROM learn_progress WHERE user_id = ${uid}`)[0]; ok('server back: progress made meanwhile is sent', d && JSON.parse(d.data).read?.['outage-test'] === 77, d && d.data.slice(0, 200));
  await p.evaluate(() => fetch('/api/auth/logout', { method: 'POST' })); await p.goto(L + '/app/'); await p.waitForURL('**/account/**', { timeout: 8000 }).catch(() => {}); ok('signed out: account page, kept data removed', /account/.test(p.url()) && !(await p.evaluate(() => localStorage.getItem('dd_me'))));
  const c2 = await b.newContext(), q = await c2.newPage(); await q.route('**/api/**', (r) => r.fulfill({ status: 404, contentType: 'text/html', body: 'x' })); await q.goto(L + '/app/'); await q.waitForTimeout(1500); ok('server down, unknown visitor: a polite page, no loop', await q.locator('#downP').count() === 1);
  ok('no page errors', !errs.length, errs.join(' | '));
  console.log(`${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL', e); process.exit(1); });
