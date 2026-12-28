// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/qa_regress.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
// Regression tests for the QA-report findings (run against the local copy).
const { chromium } = require('playwright'); const { execSync } = require('child_process');
const L = (process.env.BASE || 'http://127.0.0.1:8788'), PW = 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const kv = (key) => { try { return JSON.parse(execSync(`npx wrangler@4.176.0 kv key get "${key}" --binding LIC --local`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString()); } catch { return null; } };
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  const b = await chromium.launch(); const c = await b.newContext(); const p = await c.newPage(); const dialogs = [];
  p.on('dialog', (d) => { dialogs.push(d.message()); d.dismiss(); }); const perr = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || perr.push(String(e.message).slice(0, 160)));
  await p.goto(L + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', PW); await p.click('#lf button:not(#lts button)'); await p.waitForSelector('.kpi');
  const api = (path, body, m) => p.evaluate(([path, body, m]) => fetch('/api/admin/' + path, { method: m || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then((r) => r.json()), [path, body, m]);
  // a fresh student
  const ts = String(Date.now()).slice(-7), sc = await b.newContext(), sp = await sc.newPage(); await sp.goto(L + '/account/');
  const reg = await sp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Reg', last_name: 'Test', phone: '0107' + ts, email: 'reg' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Giza', birth_date: '1999-01-01', birth_place: 'Giza', lang: 'en' }) }).then((r) => r.json()), ts);
  const uid = sql(`SELECT id FROM users WHERE email = 'reg${ts}@example.com'`)[0].id;
  // 1. books follow the levels exactly
  let r = await api('students', { id: uid, action: 'enroll', levels: ['A1', 'A2', 'B1', 'B2'], package: 'komplett', months: 12, sessions: 12, trainer_id: '' });
  const key = r.lic_key; let lic = kv('lic:' + key);
  ok('enroll A1–B2 grants 23 books', lic && lic.books.length === 23, lic && lic.books.length);
  r = await api('students', { id: uid, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' });
  lic = kv('lic:' + key); ok('re-enroll with A1 only leaves exactly the 5 A1 books', lic && JSON.stringify(lic.books) === '[1,2,3,4,5]', lic && JSON.stringify(lic.books));
  ok('same key kept for the student', r.lic_key === key);
  // 2. pause locks the key, re-activate unlocks
  await api('students', { id: uid, action: 'status', status: 'paused' }); lic = kv('lic:' + key); ok('pause locks the book key', lic && lic.active === false);
  await api('students', { id: uid, action: 'status', status: 'active' }); lic = kv('lic:' + key); ok('re-activate unlocks it', lic && lic.active === true);
  // 3. certificate rules
  const pl = await sp.evaluate(() => fetch('/api/placement', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ goal: 'Arbeit', level: 'B2', scores: { label: 'B2', start: 'B2.4', Grammatik: 0.9, Lesen: 1, Hören: 0.88, Schreiben: 0 }, detail: {}, writing: '', lang: 'en' }) }).then((r) => r.json()));
  const lead = sql(`SELECT id FROM leads WHERE user_id = ${uid} AND COALESCE(review,'') <> 'trial' ORDER BY id DESC LIMIT 1`)[0].id;
  const S0 = (await api('settings')).signature || {};
  await api('settings', { signature: { img: '', name: '', title: '' } }, 'PUT');
  r = await api('placements', { id: lead, action: 'release', level: 'B2', start: 'B2.4', points: { Hören: 22, Lesen: 25, Schreiben: 0, Sprechen: 0 } });
  ok('B2 with 0 writing/speaking is refused', !r.ok && r.code === 'missing', r.error);
  r = await api('placements', { id: lead, action: 'release', level: 'B2', start: 'B2.4', points: { Hören: 12, Lesen: 12, Schreiben: 10, Sprechen: 13 } });
  ok('total 47/100 is refused', !r.ok && r.code === 'low', r.error);
  r = await api('placements', { id: lead, action: 'release', level: 'B2', start: 'B2.4', points: { Hören: 20, Lesen: 20, Schreiben: 15, Sprechen: 16 } });
  ok('no signature uploaded is refused', !r.ok && r.code === 'nosig', r.error);
  r = await api('placements', { id: lead, action: 'release', level: 'A2', start: 'A2.3', points: { Hören: 22, Lesen: 25, Schreiben: 0, Sprechen: 0 }, report_only: true });
  ok('report only works and issues no certificate', r.ok && !r.cert_id && sql(`SELECT COUNT(*) n FROM certificates WHERE user_id = ${uid} AND type = 'placement'`)[0].n === 0);
  await api('settings', { signature: { img: 'data:image/png;base64,iVBORw0KGgo=', name: 'Test', title: '' } }, 'PUT');
  r = await api('placements', { id: lead, action: 'release', level: 'B1', start: 'B1.2', points: { Hören: 20, Lesen: 20, Schreiben: 15, Sprechen: 16 } });
  ok('complete review ≥60 with signature issues a certificate', r.ok && /^DD-PT-[A-Z2-9]{5}-[A-Z2-9]{5}$/.test(r.cert_id || ''), r.cert_id);
  await api('settings', { signature: S0 }, 'PUT');
  const v = await sp.evaluate((id) => fetch('/api/cert?brief=1&id=' + id).then((r) => r.json()), r.cert_id);
  ok('public verification hides birth data', v.ok && !('birth_date' in v.cert) && !('detail' in v.cert));
  // 4. student-facing bits
  await sp.goto(L + '/app/#stats'); await sp.waitForSelector('.kp'); await sp.waitForTimeout(800);
  const rank = await sp.evaluate(() => [...document.querySelectorAll('.kp .card')].map((x) => x.innerText).join(' | '));
  ok('no "#1" rank for a student with 0 points', !/#\d/.test(rank.split('|').pop() || ''), rank.slice(-60));
  // 5. admin UI never blocks with a native dialog
  await p.click('.side button[data-v="students"]'); await p.waitForSelector('#stT'); await p.click(`#stT tr[data-q*="reg${ts}"] details summary`).catch(() => p.click('#stT tr:nth-child(2) details summary'));
  const net = []; p.on('response', (r) => { if (r.url().includes('/api/admin/students') && r.request().method() === 'POST') net.push(r.status()); });
  const vis = await p.isVisible(`[data-enroll="${uid}"]`).catch(() => 'err');
  await p.click(`[data-enroll="${uid}"]`); await p.waitForFunction(() => /اتفعّل/.test((document.querySelector('#dlgToast') || {}).innerText || ''), null, { timeout: 15000 }).catch(() => {});
  perr.push(`enroll button visible ${vis}, POST statuses ${JSON.stringify(net)}`);
  const toast = await p.$eval('#dlgToast', (e) => e.innerText).catch(() => '');
  ok('activation shows an in-page notice (no native dialog), page still works', dialogs.length === 0 && /اتفعّل/.test(toast), `notice "${toast.slice(0, 80)}", dialogs ${JSON.stringify(dialogs)}, page errors ${JSON.stringify(perr)}`);
  await p.click('.side button[data-v="overview"]'); await p.waitForSelector('.kpi'); const ready = await p.evaluate(() => document.body.innerText.includes('جاهزية البيع'));
  ok('sales-readiness checklist on overview', ready);
  console.log(`\n${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.message); process.exit(1); });
