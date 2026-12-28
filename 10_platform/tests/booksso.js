// Run from 10_platform: node tests/booksso.js  (see tests/README.md)
// One click from the student area into the books (single sign-on), against the local site (BASE, :8788) and the local
// books Worker (BOOKS_BASE, :8797, started with --persist-to ../../10_platform/.wrangler/state so both share LIC and D1).
const __P = require('path');
const { chromium } = require('playwright'); const { execSync } = require('child_process');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), PW = 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const kv = (key) => { try { return JSON.parse(execSync(`npx wrangler@4.176.0 kv key get "${key}" --binding LIC --local`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString()); } catch { return null; } };
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  const prev = sql("SELECT value FROM settings WHERE key = 'links'")[0];
  sql(`INSERT INTO settings (key, value) VALUES ('links', '{"books":"${BK}/"}') ON CONFLICT(key) DO UPDATE SET value = excluded.value`);
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext(), p = await c.newPage();
    await p.goto(L + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', PW); await p.click('#lf button:not(#lts button)'); await p.waitForSelector('.kpi');
    const api = (path, body) => p.evaluate(([path, body]) => fetch('/api/admin/' + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then((r) => r.json()), [path, body]);
    // a fresh student, enrolled in A1
    const ts = String(Date.now()).slice(-7), sc = await b.newContext(), sp = await sc.newPage(); sp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await sp.goto(L + '/account/');
    await sp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Sso', last_name: 'Test', phone: '0109' + ts, email: 'sso' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Giza', birth_date: '1999-01-01', birth_place: 'Giza', lang: 'ar' }) }).then((r) => r.json()), ts);
    const uid = sql(`SELECT id FROM users WHERE email = 'sso${ts}@example.com'`)[0].id;
    // before a subscription: the link just opens the books site (no key to sign in with)
    let r = await sp.goto(L + '/api/me/books'); ok('not subscribed → plain books site', sp.url().startsWith(BK + '/') && !sp.url().includes('/sso'), sp.url());
    const en = await api('students', { id: uid, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' });
    const key = en.lic_key; ok('enrolled, key created', !!key);
    // the dashboard buttons use the one-click link
    await sp.goto(L + '/app/#mybooks'); await sp.waitForSelector('#view a[href*="books"]');
    const hrefs = await sp.$$eval('a[href*="books"]', (as) => as.map((a) => a.getAttribute('href')));
    ok('the buttons of «My books» use /api/me/books', hrefs.length >= 2 && hrefs.every((h) => h === '/api/me/books' || h.startsWith('/api/me/books?to=')), JSON.stringify(hrefs));
    // one click → signed in on the books site, landing on the asked level
    await sp.goto(L + '/api/me/books?to=/a1'); await sp.waitForURL(BK + '/a1', { timeout: 15000 }).catch(() => {});
    ok('one click lands on the books level page', sp.url() === BK + '/a1', sp.url());
    const chk = await sp.evaluate(() => fetch('/api/check').then((r) => r.json())); ok('books session is active', chk.ok === true, JSON.stringify(chk));
    ok('signed link removed from the address bar history', !sp.url().includes('sso?t='));
    let lic = kv('lic:' + key); ok('exactly one device registered', lic && lic.devices.length === 1, lic && lic.devices.length);
    // a second click: already signed in, no new device
    await sp.goto(L + '/api/me/books'); await sp.waitForURL(BK + '/', { timeout: 15000 }).catch(() => {});
    lic = kv('lic:' + key); ok('second click keeps one device', sp.url() === BK + '/' && lic.devices.length === 1, sp.url() + ' ' + lic.devices.length);
    // a bad link (tampered, expired or the wrong signature) never signs in, and shows the normal login box
    const fresh = await b.newContext(), fp = await fresh.newPage(); fp.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    const ck = async () => (await sc.cookies()).filter((x) => x.name === 'dds').map((x) => x.name + '=' + x.value).join('; ');
    const link = await sp.evaluate(() => fetch('/api/me/books', { redirect: 'manual' }).then((r) => r.status));
    const raw = await (await fetch(L + '/api/me/books?to=/a1', { redirect: 'manual', headers: { Cookie: await ck() } })).headers.get('location');
    ok('link is a 2-minute signed token for the books site', /\/sso\?t=[\w-]+\.[\w-]+&to=%2Fa1$/.test(raw || ''), raw);
    const t = new URL(raw).searchParams.get('t'), [pl, sig] = t.split('.');
    ok('token does not reveal the licence key', !Buffer.from(pl, 'base64url').toString('latin1').includes(key) && !raw.includes(key));
    const forged = pl + '.' + Buffer.from(JSON.stringify({ k: key, n: 'x', e: Date.now() + 9e5 })).toString('base64url');
    await fp.goto(BK + '/sso?t=' + encodeURIComponent(forged)); await fp.waitForTimeout(800);
    ok('forged token → expired page with login box, not signed in', (await fp.content()).includes('id="k"') && !(await fp.evaluate(() => fetch('/api/check').then((r) => r.ok))));
    const act = await fp.evaluate((tk) => fetch('/api/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sso: tk, id: 'x1' }) }).then((r) => r.status), forged);
    ok('forged token refused by /api/activate', act === 403, act);
    // a valid link on a second device signs that device in too (device limit unchanged)
    await fp.goto(raw); await fp.waitForURL(BK + '/a1', { timeout: 15000 }).catch(() => {});
    lic = kv('lic:' + key); ok('valid link on a 2nd browser → signed in (same machine = same device slot)', fp.url() === BK + '/a1' && lic.devices.length >= 1 && lic.devices.length <= 2, fp.url() + ' ' + lic.devices.length);
    ok('open redirect blocked (to=//evil)', !/evil/.test((await (await fetch(L + '/api/me/books?to=//evil.example', { redirect: 'manual', headers: { Cookie: await ck() } })).headers.get('location')) || ''));
    // «see it as this student»: the team opens the student's books without using one of the student's devices, reading only
    const put = (o) => { require('fs').writeFileSync('/tmp/booksso_lic.json', JSON.stringify(o)); execSync(`npx wrangler@4.176.0 kv key put "lic:${key}" --path /tmp/booksso_lic.json --binding LIC --local`, { cwd: ROOT, stdio: 'ignore' }); };
    lic = kv('lic:' + key); const mine = lic.devices.slice(); put({ ...lic, devices: [1, 2, 3].map((n) => ({ id: 'full' + n, name: 'D' + n, first: new Date().toISOString(), last: new Date().toISOString() })) });
    const va = await api('viewas', { user: uid }); ok('the team opens the platform as this student', va.ok, JSON.stringify(va));
    const vp = await c.newPage(); await vp.goto(L + va.url); await vp.goto(L + '/api/me/books?to=/band1/'); await vp.waitForTimeout(2500);
    ok('view with all three devices taken: the book opens', vp.url().startsWith(BK + '/band1/') && !/3 أجهزة|already/i.test(await vp.locator('body').innerText()), vp.url());
    const sv = await vp.evaluate(() => fetch('/api/progress?band=1', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ updated: Date.now(), data: { notes: { probe: 'viewer' } } }) }).then((r) => r.json()));
    const gv = await vp.evaluate(() => fetch('/api/progress?band=1').then((r) => r.json())); ok('view: a change is answered but never stored in the student\'s book', sv.ok && sv.view && !JSON.stringify(gv.data || {}).includes('viewer'), JSON.stringify([sv, gv]).slice(0, 200));
    ok('view: no device of the student can be removed', (await vp.evaluate(() => fetch('/api/device/remove', { method: 'POST', body: '{"id":"full1"}' }).then((r) => r.status))) === 403);
    lic = kv('lic:' + key); ok('view: the devices of the student are unchanged', lic.devices.map((d) => d.id).join() === 'full1,full2,full3', JSON.stringify(lic.devices.map((d) => d.id)));
    const vraw = await vp.evaluate(() => 1) && await (await fetch(L + '/api/me/books?to=/a1', { redirect: 'manual', headers: { Cookie: (await c.cookies()).map((x) => x.name + '=' + x.value).join('; ') } })).headers.get('location');
    const vact = await fetch(BK + '/api/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sso: new URL(vraw).searchParams.get('t'), id: 'steal' }) }); ok('a view link can never register a device', vact.status === 403, vact.status);
    const own = await api('preview', {}); ok('own preview account still opens', own.ok); const ow = sql("SELECT lic_key FROM users WHERE note = 'preview:admin:0'")[0]; ok('the preview account keeps its own licence', !!(ow && ow.lic_key));
    // three devices on a small package, five on a big one (three levels or more)
    const reg = async (id) => { const u = await (await fetch(L + '/api/me/books?to=/a1', { redirect: 'manual', headers: { Cookie: await ck() } })).headers.get('location'); const r = await fetch(BK + '/api/activate', { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'UA-' + id }, body: JSON.stringify({ sso: new URL(u).searchParams.get('t'), id, hw: 'hw' + id, fp: 'fp' + id, name: id }) }); return [r.status, await r.json()]; };
    let q = await reg('n4'); ok('small package: the fourth device is refused and the number is right', q[0] === 403 && /3/.test(q[1].error), JSON.stringify(q));
    await api('students', { id: uid, action: 'enroll', levels: ['A1', 'A2', 'B1', 'B2', 'C1'], package: 'komplett', months: 12, sessions: 0, trainer_id: '' });
    const q4 = await reg('n4'), q5 = await reg('n5'), q6 = await reg('n6'); ok('big package: devices 4 and 5 are accepted', q4[0] === 200 && q5[0] === 200, JSON.stringify([q4, q5])); ok('big package: device 6 is refused, the message says 5', q6[0] === 403 && /5/.test(q6[1].error), JSON.stringify(q6));
    lic = kv('lic:' + key); put({ ...lic, devices: mine });
    // paused student: no signed link any more
    await api('students', { id: uid, action: 'status', status: 'paused' });
    const loc = await (await fetch(L + '/api/me/books', { redirect: 'manual', headers: { Cookie: await ck() } })).headers.get('location');
    ok('paused → no signed link', loc && !loc.includes('/sso'), loc);
    await api('students', { id: uid, action: 'status', status: 'active' });
    // logged out → account page, back to the books after login
    const anon = await (await fetch(L + '/api/me/books', { redirect: 'manual' })).headers.get('location');
    ok('logged out → /account/?next=/api/me/books', anon === '/account/?next=/api/me/books', anon);
    // books site: dabei Deutsch brand, link back to the main site, sign-in button
    const home = await fp.goto(BK + '/'); const h = await fp.content();
    ok('books site carries the dabei Deutsch brand and a link home', /DABEI DEUTSCH/.test(h) && h.includes('/app/'));
    const lo = await (await b.newContext()).newPage(); await lo.goto(BK + '/'); const lh = await lo.content();
    ok('login page offers «sign in with your account»', lh.includes('/api/me/books') && lh.includes('id="k"'));
    void link; void pl; void home; void r;
  } finally {
    if (prev) sql(`UPDATE settings SET value = '${prev.value.replace(/'/g, "''")}' WHERE key = 'links'`); else sql("DELETE FROM settings WHERE key = 'links'");
    console.log('JS ERRORS:', errs.join(' | ') || 'none'); console.log(`\n${pass} passed, ${fail} failed`); await b.close();
  }
})();
