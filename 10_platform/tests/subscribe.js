// Run from 10_platform: node tests/subscribe.js  (site on :8788)
// Buying a subscription with InstaPay, like the PDF books: the student picks a package in the app (level if the package
// lets them pick), the request opens the payment step on /shop/ (InstaPay details, receipt upload), the status shows
// «checking receipt», a second request is refused while one is checked, nothing opens from the receipt alone, the team
// asks for another receipt, the student uploads again, the team approves → enrolment with the package's levels, months
// and sessions, the learning files of that level open, the order cannot enrol twice.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path'); const fs = require('fs'); const os = require('os');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits");
  const png = __P.join(os.tmpdir(), 'receipt_test.png'); fs.writeFileSync(png, Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), Buffer.alloc(4000, 7)]));
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    const ts = String(Date.now()).slice(-7), email = `sub${ts}@example.com`;
    await p.goto(L + '/account/');
    await p.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Sub', last_name: 'Scriber', phone: '0105' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }) }), [ts, email]);
    await p.goto(L + '/app/?lang=en#shop'); await p.waitForSelector('[data-pk=pro] [data-pkbuy]', { timeout: 15000 });
    const facts = async (id, l) => { const x = (await p.locator(`[data-pk=${id}] li`).allTextContents()); return l.map((r) => x.filter((y) => r.test(y)).length); };   // every fact stands on the card, and only once
    let fx = await facts('pro', [/A1 \/ A2 \/ B1 \/ B2/, /Access for 90 days/, /12 live sessions/, /personal trainer/i]); ok('package cards say what they open, each fact once', fx.every((n) => n === 1), String(fx));
    fx = await facts('a1', [/Level: A1$/, /Access for 60 days/, /No live sessions/]); ok('A1 package: A1, 60 days, no live sessions', fx.every((n) => n === 1), String(fx));
    await p.click('[data-pk=pro] [data-pkbuy]'); await p.waitForSelector('[data-pk=pro] [data-pklv]');
    await p.selectOption('[data-pk=pro] [data-pklv]', 'A2');
    await Promise.all([p.waitForURL(/\/shop\/orders\/\?id=/, { timeout: 15000 }), p.click('[data-pk=pro] [data-pkgo]')]);
    await p.waitForSelector('.paybox #rf', { timeout: 15000 });
    ok('request opens the order page with the InstaPay payment step and the amount', /2,?999|2999/.test(await p.textContent('.paybox')) && !!(await p.$('.tl')), (await p.textContent('.paybox')).slice(0, 120));
    const oid = sql(`SELECT id, status, items, bands FROM shop_orders WHERE user_id = (SELECT id FROM users WHERE email = '${email}') ORDER BY created DESC LIMIT 1`)[0];
    ok('order stored as a subscription (A2, 3 months, 12 sessions)', oid && oid.bands === '[]' && /"levels":\["A2"\].*"months":3.*"sessions":12/.test(oid.items) && oid.status === 'awaiting_payment', JSON.stringify(oid));
    await p.setInputFiles('#rf input[type=file]', png); await p.fill('#rf input[name=ref]', 'IPN-123'); await p.click('#rf button[type=submit]');
    await p.waitForFunction(() => /receipt|Beleg|الإيصال/i.test(document.querySelector('.hero').textContent) && !document.querySelector('#rf'), null, { timeout: 15000 });
    ok('receipt uploaded → «checking receipt»', sql(`SELECT status FROM shop_orders WHERE id = '${oid.id}'`)[0].status === 'review');
    const me1 = await p.evaluate(() => fetch('/api/me').then((r) => r.json()));
    ok('nothing opens from the receipt alone', !me1.ent.paid && !me1.enrollment);
    const dup = await p.evaluate(() => fetch('/api/shop/package', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: 'a1' }) }).then((r) => r.status));
    ok('second subscription request refused while one is checked', dup === 409, String(dup));
    // the team
    const A = await b.newContext({ viewport: { width: 1366, height: 900 } }), ap = await A.newPage(); ap.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('admin: ' + e.message));
    await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    await ap.goto(L + '/admin/#order=' + oid.id); await ap.reload(); await ap.waitForSelector(`#o_${oid.id}`, { timeout: 15000 });
    ok('admin sees the subscription with levels / months / sessions', /اشتراك/.test(await ap.textContent(`#o_${oid.id}`)) && (await ap.$eval(`[data-pmo="${oid.id}"]`, (e) => e.value)) === '3');
    ap.once('dialog', (d) => d.accept('الإيصال مش واضح'));
    await ap.evaluate((id) => fetch('/api/admin/shop/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, action: 'info', note: 'Please upload a clearer receipt' }) }).then((r) => r.json()), oid.id);
    ok('team asks for another receipt → status «info»', sql(`SELECT status FROM shop_orders WHERE id = '${oid.id}'`)[0].status === 'info');
    await p.goto(L + '/shop/?lang=en#mine'); await p.waitForSelector(`[data-pay="${oid.id}"]`, { timeout: 15000 });
    ok('student sees what is needed', /clearer receipt/.test(await p.textContent('#mine')));
    await p.click(`[data-pay="${oid.id}"]`); await p.waitForSelector('#rf'); await p.setInputFiles('#rf input[type=file]', png); await p.click('#rf button[type=submit]');
    await p.waitForFunction(() => !document.querySelector('#rf'), null, { timeout: 15000 });
    ok('second receipt → back to «checking»', sql(`SELECT status FROM shop_orders WHERE id = '${oid.id}'`)[0].status === 'review');
    await ap.reload(); await ap.waitForSelector(`#o_${oid.id} [data-sa=approve]`);
    const r = await ap.evaluate((id) => fetch('/api/admin/shop/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, action: 'approve', levels: ['A2'], months: 3, sessions: 12 }) }).then((r) => r.json()), oid.id);
    ok('team approves → enrolled in A2', r.ok && JSON.stringify(r.enrolled) === '["A2"]', JSON.stringify(r));
    const again = await ap.evaluate((id) => fetch('/api/admin/shop/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, action: 'approve', levels: ['A2'] }) }).then((r) => r.json()), oid.id);
    const n = sql(`SELECT COUNT(*) n FROM enrollments WHERE user_id = (SELECT id FROM users WHERE email = '${email}')`)[0].n;
    ok('approving again does not enrol twice', again.already && n === 1, `${JSON.stringify(again)} enrolments=${n}`);
    const e = sql(`SELECT levels, sessions_total, package, end, start FROM enrollments WHERE user_id = (SELECT id FROM users WHERE email = '${email}')`)[0];
    ok('enrolment = package: A2, 12 sessions, ~3 months, package «pro»', e.levels === '["A2"]' && e.sessions_total === 12 && e.package === 'pro' && Math.round((Date.parse(e.end) - Date.parse(e.start)) / 864e5) === 90, JSON.stringify(e));
    const st = await p.evaluate(() => Promise.all(['/learn/lv/A2/reading.json', '/learn/lv/B1/reading.json'].map((u) => fetch(u).then((r) => r.status))));
    ok('A2 content opens, B1 stays closed', JSON.stringify(st) === '[200,403]', JSON.stringify(st));
    await p.goto(L + '/app/?lang=en#home'); await p.reload(); await p.waitForTimeout(2500);
    ok('student app: subscribed now (only the work sections of a later level wait)', (await p.$$eval('#nav button.lk', (x) => x.map((y) => y.dataset.v))).every((v) => ['beruf', 'interview', 'hire', 'jobs'].includes(v)));
    ok('message to the student', sql(`SELECT COUNT(*) n FROM messages WHERE user_id = (SELECT id FROM users WHERE email = '${email}') AND body LIKE '%فُعّل%'`)[0].n >= 1);
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
