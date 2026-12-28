// «Saving takes longer than usual» is never shown to anybody: not to a student when the server refuses for minutes (the work is kept
// and sent again by itself), not to the team in «see as this student» (there a save is answered and nothing is stored). Only without
// internet the page says so, and that line goes when the connection is back. BASE=http://127.0.0.1:8788 node tests/save_quiet.js
const { chromium } = require('playwright'), F = require('./fixture'), L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !x ? '' : ' — ' + x)); };
(async () => {
  const ts = String(Date.now()).slice(-7), email = `sq${ts}@example.com`, h = { 'content-type': 'application/json' };
  const call = async (u, b, c) => { const r = await fetch(L + u, { method: b ? 'POST' : 'GET', headers: { ...h, ...(c ? { Cookie: c } : {}) }, body: b ? JSON.stringify(b) : undefined }); return { s: r.status, j: await r.json().catch(() => ({})), c: (r.headers.get('set-cookie') || '').split(';')[0] }; };
  const S = (await call('/api/auth/register', { first_name: 'Save', last_name: 'Quiet', phone: '0104' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1997-01-01', birth_place: 'Cairo', lang: 'ar' })).c; await F.enrolEmail(L, email, ['A1']);
  const id = F.sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id, A = (await call('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })).c, V = A + '; ' + (await call('/api/admin/viewas', { user: id }, A)).c;
  const b = await chromium.launch(), open = async (cks) => { const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }); await c.addCookies(cks.split('; ').map((x) => { const i = x.indexOf('='); return { name: x.slice(0, i), value: x.slice(i + 1), url: L }; })); const p = await c.newPage(); await p.clock.install(); return [p, c]; };
  const done = async (p) => { await p.goto(L + '/app/?lang=ar#home'); await p.waitForSelector('#tdSteps'); await p.locator('#tdSteps button:has-text("أنهيته")').first().click(); };
  // the clock of the page runs forward: the tries come after 10, 20, 30 … seconds
  const later = async (p, n, until) => { for (let i = 0; i < n && !until(); i++) { await p.clock.runFor(31000); await p.waitForTimeout(250); } }, note = (p) => p.locator('#svErr').count(), row = () => JSON.stringify(F.sql(`SELECT data FROM learn_progress WHERE user_id = ${id}`));
  // ---- the team looks at the platform of this student
  { const before = row(), [p, c] = await open(V); const st = []; p.on('response', (r) => { if (r.request().method() === 'POST' && /\/api\/me\/learn/.test(r.url())) st.push(r.status()); }); await done(p); await later(p, 12, () => st.length > 4);
    ok('view: a save is answered, not refused', st.length > 0 && st.every((x) => x === 200), st.join()); ok('view: no notice about saving', !(await note(p))); ok('view: nothing is stored for the student', row() === before); await c.close(); }
  // ---- the student, the server refuses
  const [p, c] = await open(S); let n = 0, down = true; await p.route(/\/api\/me\/learn(\?day=\w+)?$/, (q) => q.request().method() !== 'POST' ? q.continue() : (n++, down) ? q.fulfill({ status: 503, body: '{"ok":false}' }) : q.continue());
  await done(p); await later(p, 30, () => n > 5); ok('six refused tries and still no notice', n > 5 && !(await note(p)), n + ' tries');
  await c.setOffline(true); const n1 = n; await p.waitForFunction(() => navigator.onLine === false); await later(p, 12, () => n > n1); await p.waitForTimeout(300); ok('without internet the page says so', (await note(p)) === 1 && /لا يوجد إنترنت/.test(await p.textContent('#svErr')));
  await c.setOffline(false); await p.waitForFunction(() => !document.querySelector('#svErr'), null, { timeout: 5000 }).catch(() => {}); ok('and the line goes when the connection is back', !(await note(p)));
  down = false; const n2 = n; await later(p, 12, () => n > n2); await p.waitForTimeout(1000); ok('then the work is stored by itself', /plan/.test(row()), row().slice(0, 200));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL crashed', e.message.slice(0, 600)); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
