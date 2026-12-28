// Run from 10_platform: node tests/adminstudents.js  (site on :8788)
// Student management in the admin: mark a test account, archive (cannot sign in, books closed, hidden, restorable),
// permanent delete (owner only, typed confirmation, refused when a confirmed payment exists), audit log, Excel export
// (real .xlsx with the activity columns), and a team member with the «payments» role: sees orders, cannot export,
// cannot archive or delete students, does not show up as a trainer.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path'); const fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits");
  const b = await chromium.launch(), errs = [];
  try {
    const ts = String(Date.now()).slice(-7);
    const reg = async (tag) => { const c = await b.newContext(), p = await c.newPage(); await p.goto(L + '/account/');
      const email = `adm${tag}${ts}@example.com`, phone = '0104' + tag.charCodeAt(0) % 10 + ts.slice(-6);
      const r = await p.evaluate(([email, phone, tag]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Adm', last_name: tag, phone, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((r) => r.json()), [email, phone, tag]);
      if (!r.ok) throw new Error('register ' + JSON.stringify(r)); return { c, p, email, phone, id: sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id }; };
    const S1 = await reg('t'), S2 = await reg('p');
    const A = await b.newContext({ viewport: { width: 1366, height: 900 }, acceptDownloads: true }), ap = await A.newPage(); ap.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('admin: ' + e.message));
    await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    const act = (id, body) => ap.evaluate(([id, body]) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, ...body }) }).then(async (r) => ({ s: r.status, ...(await r.json()) })), [id, body]);
    ok('looks like a test account (example.com)', (await ap.evaluate(() => fetch('/api/admin/students').then((r) => r.json()))).students.find((u) => u.email && u.email.startsWith('admt'))?.looks_test === true);
    ok('mark as test account', (await act(S1.id, { action: 'test', value: 1 })).ok && sql(`SELECT is_test FROM users WHERE id = ${S1.id}`)[0].is_test === 1);
    // archive: the student is signed out everywhere and hidden from the list
    ok('archive', (await act(S1.id, { action: 'archive' })).ok && sql(`SELECT status FROM users WHERE id = ${S1.id}`)[0].status === 'archived');
    ok('archived student cannot use the session any more', (await S1.p.evaluate(() => fetch('/api/me').then((r) => r.status))) === 401);
    const lst = await ap.evaluate(() => Promise.all([fetch('/api/admin/students').then((r) => r.json()), fetch('/api/admin/students?archived=1').then((r) => r.json())]));
    ok('hidden from the list, shown in the archive', !lst[0].students.some((u) => u.id === S1.id) && lst[1].students.some((u) => u.id === S1.id));
    ok('restore brings the account back', (await act(S1.id, { action: 'restore' })).ok && sql(`SELECT status FROM users WHERE id = ${S1.id}`)[0].status === 'pending');
    // delete: wrong confirmation, then the phone number
    const d0 = await act(S1.id, { action: 'delete', confirm: 'nope' }); ok('delete needs the exact phone/email', d0.s === 400);
    const d1 = await act(S1.id, { action: 'delete', confirm: S1.phone }); ok('test account deleted with its data', d1.ok && !sql(`SELECT id FROM users WHERE id = ${S1.id}`).length, JSON.stringify(d1));
    // a confirmed payment protects the records
    sql(`INSERT INTO shop_orders (id, created, user_id, items, bands, total, status) VALUES ('DDTEST${ts}', '2026-01-01', ${S2.id}, '[]', '[1]', 100, 'approved')`);
    const d2 = await act(S2.id, { action: 'delete', confirm: S2.phone }); ok('delete refused when a payment is confirmed (archive instead)', d2.s === 409 && sql(`SELECT id FROM users WHERE id = ${S2.id}`).length === 1, d2.error);
    const au = await ap.evaluate(() => fetch('/api/admin/audit').then((r) => r.json()));
    ok('audit log: mark, archive, restore, delete (masked contact)', ['mark_test', 'archive', 'restore', 'delete'].every((a) => au.rows.some((x) => x.action === a && x.target === 'user:' + S1.id)) && !JSON.stringify(au.rows.find((x) => x.action === 'delete')).includes(S1.phone), au.rows.slice(0, 5).map((x) => x.action).join(','));
    // Excel
    await ap.click('[data-v="students"]'); await ap.waitForSelector('#exX', { timeout: 15000 });
    await ap.fill('#exF', '2020-01-01');
    const [dl] = await Promise.all([ap.waitForEvent('download'), ap.click('#exX')]);
    const f = __P.join(require('os').tmpdir(), 'students_test.xlsx'); await dl.saveAs(f);
    const head = execSync(`python3 -c "import zipfile,sys;z=zipfile.ZipFile(sys.argv[1]);s=z.read('xl/worksheets/sheet1.xml').decode();print(len(z.namelist()), s.count('<row '), 'استخدم المنصة' in s, sys.argv[2] in s)" ${f} ${S2.email}`).toString().trim();
    ok('Excel export: valid .xlsx with activity columns and the students', /^6 \d+ True True$/.test(head) && +head.split(' ')[1] >= 2, head);
    ok('export written to the audit log', (await ap.evaluate(() => fetch('/api/admin/audit').then((r) => r.json()))).rows.some((x) => x.action === 'export'));
    // team member with the «payments» role
    const em = `pay${ts}@example.com`;
    const tr = await ap.evaluate((em) => fetch('/api/admin/trainers', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Payments Team', email: em, password: 'secret12345', phone: '0103' + String(Date.now()).slice(-7) }) }).then((r) => r.json()), em);
    const tid = sql(`SELECT id FROM users WHERE email = '${em}'`)[0].id;
    const presets = (await ap.evaluate(() => fetch('/api/admin/trainers').then((r) => r.json())))[0].presets;
    await ap.evaluate(([tid, list]) => fetch('/api/admin/trainers', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ perms: tid, list: [...list, 'staff_only'] }) }).then((r) => r.json()), [tid, presets.payments]);
    ok('team member created with the payments role', tr.ok);
    const T = await b.newContext(), tp = await T.newPage(); await tp.goto(L + '/admin/');
    const tl = await tp.evaluate((em) => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: em, password: 'secret12345' }) }).then((r) => r.json()), em);
    const r3 = await tp.evaluate((sid) => Promise.all([fetch('/api/admin/shop/orders').then((r) => r.status), fetch('/api/admin/students/export').then((r) => r.status), fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: sid, action: 'archive' }) }).then((r) => r.status), fetch('/api/admin/audit').then((r) => r.status), fetch('/api/admin/settings').then((r) => r.status)]), S2.id);
    ok('payments role: orders yes; export, archive, audit log, settings no', tl.ok && JSON.stringify(r3) === '[200,403,403,404,403]' || (tl.ok && r3[0] === 200 && r3.slice(1).every((x) => x >= 400)), JSON.stringify(r3));
    const trs = (await ap.evaluate(() => fetch('/api/admin/students').then((r) => r.json()))).trainers;
    ok('team member is not offered as a trainer', !trs.some((t) => t.id === tid));
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
