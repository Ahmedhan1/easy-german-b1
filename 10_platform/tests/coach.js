// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/coach.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium, devices } = require('playwright');
const B = (process.env.BASE || 'http://127.0.0.1:8788'), errs = [];
(async () => {
  const b = await chromium.launch();
  for (const [lng, dev] of [['en', null], ['ar', null], ['ar', 'iPhone 13']]) {
    const c = await b.newContext(dev ? { ...devices[dev], locale: 'ar-EG' } : { viewport: { width: 1280, height: 760 }, locale: lng });
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(B + '/trial/'); await p.waitForURL(/account/);
    if (lng === 'en') await p.evaluate(() => localStorage.setItem('dd_lang', 'en'));
    const ts = String(Date.now()).slice(-7);
    await p.click('#tR'); for (const [k, v] of Object.entries({ first_name: 'Omar', last_name: 'Ali', country: 'Egypt', city: 'Giza', birth_date: '1999-01-01', birth_place: 'Giza', phone: '0102' + ts, email: 'c' + ts + '@example.com', password: 'secret123' })) await p.fill(`#fR [name=${k}]`, v);
    await p.click('#bR'); await p.waitForURL(/\/trial\//);
    // a local copy without the chapter file (R2 private/trial-book-data.js, built by tools/build_trial.py) goes on to the dashboard
    await p.waitForTimeout(1500); if (/\/app\//.test(p.url())) { console.log('SKIPPED: no free chapter in the local R2 – build it with tools/build_trial.py (KV_DIR=backup) to test the chat'); await c.close(); break; }
    await p.waitForSelector('#coachBtn'); await p.waitForTimeout(800);
    await p.click('#coachBtn'); await p.waitForTimeout(400);
    const col = await p.$eval('#coachMsgs .m.a', (e) => getComputedStyle(e).color + ' on ' + getComputedStyle(e).backgroundColor);
    await p.screenshot({ path: `${__OUT}/coach_${lng}${dev ? '_m' : ''}_1.png` });
    await p.click('#coachChips button >> nth=0'); await p.waitForSelector('#coachMsgs .row.a:nth-last-child(1) .m:not(.typing)'); await p.waitForTimeout(1500);
    await p.fill('#coachIn', 'Was bedeutet "gute Laune"?'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
    const n = await p.$$eval('#coachMsgs .m', (e) => e.length);
    await p.screenshot({ path: `${__OUT}/coach_${lng}${dev ? '_m' : ''}_2.png` });
    console.log(lng, dev || 'desktop', '| bubble:', col, '| messages:', n, '| fab hidden:', await p.$eval('#coachBtn', (e) => getComputedStyle(e).display === 'none'));
    await c.close();
  }
  console.log('JS ERRORS:', errs.join(' || ') || 'none'); await b.close();
})().catch((e) => { console.log('FAIL', e.message); process.exit(1); });
