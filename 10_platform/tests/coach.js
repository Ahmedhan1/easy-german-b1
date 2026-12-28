// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/coach.js  (see tests/README.md)
// The chat coach («اسأل المساعد») inside the student app for a subscribed student, in English, Arabic and on a phone.
// The old free-chapter pages (/trial/) no longer exist as a chapter: they start the A1.1 trial in the app, where the coach is
// for subscribers only, so every run signs up through /trial/ and is then enrolled by the admin.
const __P = require('path'), __OS = require('os'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium, devices } = require('playwright');
const B = (process.env.BASE || 'http://127.0.0.1:8788'), errs = [];
(async () => {
  const b = await chromium.launch();
  const A = await b.newContext(), ap = await A.newPage(); await ap.goto(B + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
  for (const [lng, dev] of [['en', null], ['ar', null], ['ar', 'iPhone 13']]) {
    const c = await b.newContext(dev ? { ...devices[dev], locale: 'ar-EG' } : { viewport: { width: 1280, height: 760 }, locale: lng });
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(B + '/trial/'); await p.waitForURL(/account/);
    if (lng === 'en') await p.evaluate(() => localStorage.setItem('dd_lang', 'en'));
    const ts = String(Date.now()).slice(-7), em = 'c' + ts + '@example.com';
    await p.click('#tR'); for (const [k, v] of Object.entries({ first_name: 'Omar', last_name: 'Ali', phone: '0102' + ts, email: em, password: 'secret123' })) await p.fill(`#fR [name=${k}]`, v);
    await p.click('#bR'); await p.waitForURL(/\/app\//, { timeout: 20000 });
    const en = await ap.evaluate((em) => fetch('/api/admin/students').then((r) => r.json()).then((j) => j.students.find((u) => u.email === em)).then((u) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: u.id, action: 'enroll', levels: ['A1'], package: 'a1', months: 1, sessions: 0, trainer_id: '' }) }).then((r) => r.json())), em);
    if (!en.ok) throw new Error('enroll ' + JSON.stringify(en));
    await p.goto(B + '/app/#home'); await p.reload(); await p.waitForTimeout(2000);
    if (!(await p.$('#coachBtn'))) { console.log('SKIPPED: the coach is off in this copy (no AI key in settings) – nothing to test'); await c.close(); break; }
    await p.waitForTimeout(800); await p.click('#coachBtn'); await p.waitForTimeout(400);
    const col = await p.$eval('#coachMsgs .m.a', (e) => getComputedStyle(e).color + ' on ' + getComputedStyle(e).backgroundColor);
    await p.screenshot({ path: `${__OUT}/coach_${lng}${dev ? '_m' : ''}_1.png` });
    await p.click('#coachChips button >> nth=0'); await p.waitForFunction(() => document.querySelectorAll('#coachMsgs .row.a .m:not(.typing)').length > 1 && !document.querySelector('#coachMsgs .typing') && document.querySelector('#coachMsgs [data-totr]')); await p.waitForTimeout(1500);
    await p.fill('#coachIn', 'Was bedeutet "gute Laune"?'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
    const n = await p.$$eval('#coachMsgs .m', (e) => e.length);
    await p.screenshot({ path: `${__OUT}/coach_${lng}${dev ? '_m' : ''}_2.png` });
    console.log(lng, dev || 'desktop', '| bubble:', col, '| messages:', n, '| fab hidden:', await p.$eval('#coachBtn', (e) => getComputedStyle(e).display === 'none'));
    await c.close();
  }
  console.log('JS ERRORS:', errs.join(' || ') || 'none'); await b.close();
})().catch((e) => { console.log('FAIL', e.message); process.exit(1); });
