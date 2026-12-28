// Screenshot tour for a visual review: admin, trainer, and students on different packages (not subscribed yet, A1 only,
// all levels A1–B2), every page, desktop and mobile. Also fails on JS errors, 5xx and the red error note.
// Run from 10_platform: OUT=/some/dir node tests/tour.js
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav'); const path = require('path'), fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const OUT = process.env.OUT || path.join(require('os').tmpdir(), 'tour'); fs.mkdirSync(OUT, { recursive: true });
const fails = []; let shots = 0;
const VP = { desk: { width: 1366, height: 860 }, mob: { width: 390, height: 844 } };
async function page(b, dev, tag) { const c = await b.newContext({ viewport: VP[dev] }); await c.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch {} });
  const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || fails.push(`${tag} JS: ${e.message.slice(0, 140)}`));
  p.on('response', (r) => { if (r.url().startsWith(L) && r.status() >= 500) fails.push(`${tag} ${r.status()} ${r.url().replace(L, '')}`); }); return p; }
const shot = async (p, name) => { await p.waitForTimeout(700); if (await p.locator('[role=alert]').filter({ hasText: /مشكلة|went wrong/ }).count()) fails.push(name + ': red error note'); await p.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true }); shots++; };
// on phones the admin menu is a closed drawer: click the item, or press it from script when it is hidden
const go = (p, sel) => p.click(sel, { force: true, timeout: 3000 }).catch(() => p.evaluate((s) => document.querySelector(s).click(), sel));
const call = (p, u, m, d) => p.evaluate(async ([u, m, d]) => { const r = await fetch(u, { method: m, headers: { 'content-type': 'application/json' }, body: d ? JSON.stringify(d) : undefined }); return r.json().catch(() => ({})); }, [u, m, d]);

(async () => {
  const b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] }); const T = Date.now(), tag = String(T).slice(-6);
  // set-up: trainer + 3 students
  const a0 = await page(b, 'desk', 'setup'); await a0.goto(L + '/robots.txt'); await call(a0, '/api/admin/login', 'POST', { password: ADMIN_PW });
  const tEmail = `tour_${T}@example.com`; await call(a0, '/api/admin/trainers', 'POST', { name: 'مدرّب الجولة', phone: '0126' + tag + '1', email: tEmail, password: 'trainerpass123' });
  const tid = (await call(a0, '/api/admin/trainers', 'GET')).find((x) => x.email === tEmail).id;
  const studs = { pending: null, a1: ['A1'], full: ['A1', 'A2', 'B1', 'B2'] };
  for (const [k, lv] of Object.entries(studs)) { const s = await page(b, 'desk', 'setup'); await s.goto(L + '/robots.txt');
    await call(s, '/api/auth/register', 'POST', { first_name: 'سارة', last_name: k, name: 'سارة ' + k, phone: '0109' + tag + k.length, email: `tour_${k}_${T}@example.com`, password: 'secret1234', country: 'Egypt', birth_date: '1998-03-02' });
    const id = (await call(a0, '/api/admin/students', 'GET')).students.find((x) => x.email === `tour_${k}_${T}@example.com`).id;
    if (lv) await call(a0, '/api/admin/students', 'POST', { id, action: 'enroll', levels: lv, package: k === 'full' ? 'Komplett' : 'Level', months: 3, sessions: 12, trainer_id: String(tid) });
    await call(s, '/api/me/messages', 'POST', { body: 'سؤال عن الواجب' }); await s.context().close(); }
  for (const dev of ['desk', 'mob']) {
    // admin: every page
    const a = await page(b, dev, `admin/${dev}`); await a.goto(L + '/admin/'); await a.fill('#pw', ADMIN_PW); await a.click('#lf button:not(#lts button)'); await a.waitForSelector('.kpi');
    for (const v of await a.$$eval('.side button[data-v]', (x) => x.map((y) => y.dataset.v))) { await go(a, `.side button[data-v="${v}"]`); await a.waitForTimeout(1200); await shot(a, `admin_${dev}_${v}`); }
    await a.context().close();
    // trainer
    const t = await page(b, dev, `trainer/${dev}`); await t.goto(L + '/admin/'); await t.fill('#em', tEmail); await t.fill('#pw', 'trainerpass123'); await t.click('#lf button:not(#lts button)'); await t.waitForSelector('.side button[data-v]', { state: 'attached' }); await t.waitForTimeout(800);
    for (const v of await t.$$eval('.side button[data-v]', (x) => x.map((y) => y.dataset.v))) { await go(t, `.side button[data-v="${v}"]`); await t.waitForTimeout(1200); await shot(t, `trainer_${dev}_${v}`); }
    await t.context().close();
    // students
    for (const k of Object.keys(studs)) {
      const s = await page(b, dev, `student-${k}/${dev}`); await s.goto(L + '/robots.txt'); await call(s, '/api/auth/login', 'POST', { login: `tour_${k}_${T}@example.com`, password: 'secret1234' });
      await s.goto(L + '/app/'); await appReady(s);
      for (const v of await tabs(s)) { await openTab(s, v); await s.waitForTimeout(1200); await shot(s, `student_${k}_${dev}_${v}`); }
      await s.context().close();
    }
  }
  // public pages
  for (const dev of ['desk', 'mob']) { const p = await page(b, dev, `public/${dev}`);
    for (const u of ['/', '/test/', '/contact', '/account/', '/courses/a1/', '/guide/german-level-for-germany/', '/german-for-nursing/', '/learn-german-from-zero/', '/verify/', '/privacy']) { await p.goto(L + u); await p.waitForTimeout(1500); await shot(p, `public_${dev}_${u.replace(/\W+/g, '_') || 'home'}`); }
    await p.context().close(); }
  await b.close();
  console.log(`${shots} screenshots in ${OUT}`); console.log(fails.length ? 'FAILURES:\n  ' + [...new Set(fails)].join('\n  ') : 'NO FAILURES'); process.exit(fails.length ? 1 : 0);
})();
