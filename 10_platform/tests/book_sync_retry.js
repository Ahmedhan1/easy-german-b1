// Run from 10_platform: BASE=http://127.0.0.1:8824 node tests/book_sync_retry.js  (local mock server only)
// A confirmed subscription payment whose books-site licence update fails: the enrolment opens once, the failure is
// visible (overview warning, student row, admin notice), «retry» opens the books without touching the enrolment
// (same end date, one enrolment row), and a second confirmation of the same order changes nothing.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const path = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
if (!['localhost', '127.0.0.1'].includes(new URL(L).hostname)) throw Error('Local mock only');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits"); sql("INSERT OR REPLACE INTO settings (key, value) VALUES ('test_book_sync_fail', '1')");
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    const ts = String(Date.now()).slice(-7), email = `bsync${ts}@example.com`;
    await p.goto(L + '/account/');
    const api = (u, d) => p.evaluate(([u, d]) => fetch('/api/' + u, d ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) } : {}).then(async (r) => ({ status: r.status, ...(await r.json()) })), [u, d]);
    ok('register test student', (await api('auth/register', { first_name: 'Book', last_name: 'Sync', phone: '0106' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' })).ok);
    const ord = await api('shop/package', { id: 'pro', level: 'B1', phone: '0106' + ts });
    ok('subscription order created (EGP, test only)', ord.ok && ord.order.total === 2999, JSON.stringify(ord).slice(0, 160));
    const id = ord.order.id, uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const A = await b.newContext({ viewport: { width: 1366, height: 900 } }), ap = await A.newPage(); ap.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('admin: ' + e.message));
    await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    const aapi = (u, d) => ap.evaluate(([u, d]) => fetch('/api/admin/' + u, d ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) } : {}).then(async (r) => ({ status: r.status, ...(await r.json()) })), [u, d]);
    const r1 = await aapi('shop/order', { id, action: 'approve', levels: ['B1'], months: 3, sessions: 12 });
    ok('confirmed payment enrols even when the books site fails, and says so', r1.ok && r1.books_ok === false, JSON.stringify(r1).slice(0, 160));
    const e1 = sql(`SELECT id, end, levels FROM enrollments WHERE user_id = ${uid}`);
    ok('exactly one enrolment, B1', e1.length === 1 && e1[0].levels === '["B1"]');
    const r2 = await aapi('shop/order', { id, action: 'approve', levels: ['B1'], months: 3, sessions: 12 });
    ok('second confirmation of the same order changes nothing', r2.ok && r2.already && sql(`SELECT COUNT(*) n FROM enrollments WHERE user_id = ${uid}`)[0].n === 1);
    const ov = await aapi('overview');
    ok('overview names the books-site failure', (ov.ready || []).some((x) => /لم تُفتح على موقع الكتب/.test(x.text)));
    await ap.click('button[data-v=students]'); await ap.click(`#stT tr:has([data-sfile="${uid}"]) summary.btn`); await ap.waitForSelector(`[data-resync="${uid}"]`, { state: 'attached', timeout: 15000 });
    ok('student row shows the retry button', true);
    const rf = await aapi('students', { id: uid, action: 'resync_books' });
    ok('retry while the books site is still down: refused, visible error, nothing extended', !rf.ok && rf.status === 502 && sql(`SELECT end FROM enrollments WHERE user_id = ${uid}`)[0].end === e1[0].end);
    sql("DELETE FROM settings WHERE key = 'test_book_sync_fail'");
    await ap.evaluate((uid) => { const btn = document.querySelector(`[data-resync="${uid}"]`); btn.closest('details').open = true; }, uid);
    await ap.click(`[data-resync="${uid}"]`);
    await ap.waitForFunction((uid) => !document.querySelector(`[data-resync="${uid}"]`), uid, { timeout: 15000 });
    const e2 = sql(`SELECT id, end FROM enrollments WHERE user_id = ${uid}`), u2 = sql(`SELECT lic_key FROM users WHERE id = ${uid}`)[0];
    ok('retry from the admin opens the books, same single enrolment and end date', e2.length === 1 && e2[0].id === e1[0].id && e2[0].end === e1[0].end && !!u2.lic_key, JSON.stringify([e2, u2]));
    ok('failure cleared for this student', !sql(`SELECT user_id FROM book_sync_fail WHERE user_id = ${uid}`).length);
    const me = await api('me'); ok('student has B1 access after payment', me.ent && me.ent.paid && JSON.stringify(me.ent).includes('B1'), JSON.stringify(me.ent).slice(0, 160));
    ok('order total kept', sql(`SELECT total, status FROM shop_orders WHERE id = '${id}'`)[0].total === 2999);
    // Google's sign-in script throws «gis is not defined» when its second file is blocked by the sandbox network (not our code)
    const own = errs.filter((e) => !/gis is not defined/.test(e)); ok('no browser errors', !own.length, own.join(' | '));
  } finally { sql("DELETE FROM settings WHERE key = 'test_book_sync_fail'"); await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exitCode = fail ? 1 : 0; }
})();
