// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/trial.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium } = require('playwright');
const B = (process.env.BASE || 'http://127.0.0.1:8788'), out = (x) => console.log(x), errs = [];
(async () => {
  const b = await chromium.launch();
  const mk = async () => { const c = await b.newContext({ locale: 'ar-EG', permissions: ['microphone'] }); return c; };
  const c1 = await mk(), p = await c1.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => { out('DIALOG ' + d.message()); d.accept(); });
  await p.goto(B + '/'); out('HERO ctas: ' + (await p.$$eval('.ctas a', (e) => e.map((x) => x.innerText.trim() + ' -> ' + x.getAttribute('href')).join(' | '))));
  await p.click('.ctas a[href="/trial/"]'); await p.waitForURL(/\/account\//); out('REDIRECT: ' + p.url());
  await p.waitForSelector('#fR:not(.hide)'); out('BANNER: ' + (await p.$eval('#fL', (e) => e.previousElementSibling.innerText)).slice(0, 90));
  const ts = String(Date.now()).slice(-7), em = 'trial' + ts + '@example.com';
  await p.fill('#fR [name=first_name]', 'Salma'); await p.fill('#fR [name=last_name]', 'Adel'); await p.fill('#fR [name=country]', 'Egypt'); await p.fill('#fR [name=city]', 'Cairo');
  await p.fill('#fR [name=birth_date]', '2000-02-02'); await p.fill('#fR [name=birth_place]', 'Cairo'); await p.fill('#fR [name=phone]', '0109' + ts); await p.fill('#fR [name=email]', em); await p.fill('#fR [name=password]', 'secret123');
  await p.click('#bR'); await p.waitForURL(/\/trial\//, { timeout: 15000 }); await p.waitForTimeout(2500);
  out('TRIAL url: ' + p.url() + ' | until set: ' + (await p.evaluate(() => !!window.TRIAL_UNTIL)) + ' | bar: ' + (await p.$eval('#trialbar', (e) => e.innerText.replace(/\s+/g, ' ')).catch(() => 'none')));
  out('CHAPTER content chars: ' + (await p.evaluate(() => document.body.innerText.length)));
  await p.screenshot({ path: __P.join(__OUT, 'trial_book.png') });
  for (const sp of ['/trial/shadowing', '/trial/homework']) { await p.goto(B + sp); await p.waitForTimeout(2000); out(sp + ' -> ' + p.url() + ' chars ' + (await p.evaluate(() => document.body.innerText.length))); }
  await p.goto(B + '/app/'); await p.waitForTimeout(2500); out('APP trial card: ' + (await p.evaluate(() => [...document.querySelectorAll('.card h3')].map((h) => h.innerText).filter((t) => /مجاني|Gratis|free/i.test(t)).join(' | '))));
  await p.screenshot({ path: __P.join(__OUT, 'trial_app.png') });
  // second device, login with same account
  const c2 = await mk(), q = await c2.newPage(); q.on('pageerror', (e) => errs.push(e.message));
  await q.goto(B + '/trial/'); await q.waitForURL(/\/account\//); await q.click('#tL'); await q.fill('#fL [name=login]', em); await q.fill('#fL [name=password]', 'secret123'); await q.click('#bL');
  await q.waitForURL(/\/trial\//, { timeout: 15000 }); await q.waitForTimeout(2000); out('DEVICE2 trial: ' + q.url() + ' until=' + (await q.evaluate(() => window.TRIAL_UNTIL)));
  const u1 = await p.evaluate(() => fetch('/api/me').then((r) => r.json()).then((j) => j.trial)); out('SAME expiry both devices: ' + (u1 === (await q.evaluate(() => window.TRIAL_UNTIL))));
  // admin: trial rows hidden from placements
  const a = await (await mk()).newPage(); await a.goto(B + '/admin/'); await a.waitForSelector('#pw', { state: 'visible' }); await a.fill('#pw', 'local-test-pass-123'); await a.click('#lf button'); await a.waitForSelector('.kpi');
  const pls = await a.evaluate(() => fetch('/api/admin/placements').then((r) => r.json())); out('ADMIN placements include trial row: ' + pls.some((x) => x.review === 'trial'));
  const lds = await a.evaluate((e) => fetch('/api/admin/leads').then((r) => r.json()).then((l) => l.filter((x) => x.email === e).map((x) => x.goal + '/' + x.review)), em); out('ADMIN leads for user: ' + JSON.stringify(lds));
  out('JS ERRORS: ' + (errs.join(' || ') || 'none')); await b.close();
})().catch((e) => { console.log('FAIL', e.message); process.exit(1); });
