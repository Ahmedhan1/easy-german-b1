// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/trial.js  (see tests/README.md)
// The free trial is the A1.1 sample only. The old free-chapter address /trial/ (still linked from older posts and the
// placement result) signs up / signs in, starts that trial and opens it in the app – the A1.2 chapter is not handed out.
// A second device with the same account sees the same trial end; the admin sees the trial as a lead, not as a placement.
const { chromium } = require('playwright');
const B = (process.env.BASE || 'http://127.0.0.1:8788'), out = (x) => console.log(x), errs = [];
(async () => {
  const b = await chromium.launch();
  const mk = async () => b.newContext({ locale: 'ar-EG' });
  const c1 = await mk(), p = await c1.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => { out('DIALOG ' + d.message()); d.accept(); });
  await p.goto(B + '/'); out('HERO note: ' + (await p.$eval('[data-i18n=hero_note]', (e) => e.innerText).catch(() => 'none')));
  await p.goto(B + '/trial/'); await p.waitForURL(/\/account\//); out('REDIRECT: ' + p.url());
  await p.waitForSelector('#fR:not(.hide)'); out('BANNER: ' + (await p.$eval('#fL', (e) => e.previousElementSibling.innerText)).slice(0, 90));
  const ts = String(Date.now()).slice(-7), em = 'trial' + ts + '@example.com';
  await p.fill('#fR [name=first_name]', 'Salma'); await p.fill('#fR [name=last_name]', 'Adel'); await p.fill('#fR [name=country]', 'Egypt'); await p.fill('#fR [name=city]', 'Cairo');
  await p.fill('#fR [name=birth_date]', '2000-02-02'); await p.fill('#fR [name=birth_place]', 'Cairo'); await p.fill('#fR [name=phone]', '0109' + ts); await p.fill('#fR [name=email]', em); await p.fill('#fR [name=password]', 'secret123');
  await p.click('#bR'); await p.waitForURL(/\/app\/#learn/, { timeout: 20000 }); await p.waitForTimeout(2500);
  const me = await p.evaluate(() => fetch('/api/me').then((r) => r.json()));
  out('TRIAL in app: ' + p.url() + ' | trial=' + (me.ent && me.ent.trial) + ' levels=' + JSON.stringify(me.ent && me.ent.levels) + ' | book key: ' + !!(me.user && me.user.lic_key));
  if (!(me.ent && me.ent.trial)) throw new Error('trial not started: ' + JSON.stringify(me.ent));
  for (const sp of ['/trial/shadowing', '/trial/homework']) { await p.goto(B + sp); await p.waitForURL(/\/app\//, { timeout: 15000 }); out(sp + ' -> ' + p.url()); }
  await p.goto(B + '/app/#home'); await p.reload(); await p.waitForTimeout(2500);
  out('APP trial card: ' + (await p.evaluate(() => [...document.querySelectorAll('.card h3')].map((h) => h.innerText).filter((t) => /مجاني|A1\.1|Gratis|free/i.test(t)).join(' | '))));
  // second device, login with the same account: same trial end
  const c2 = await mk(), q = await c2.newPage(); q.on('pageerror', (e) => errs.push(e.message));
  await q.goto(B + '/trial/'); await q.waitForURL(/\/account\//); await q.click('#tL'); await q.fill('#fL [name=login]', em); await q.fill('#fL [name=password]', 'secret123'); await q.click('#bL');
  await q.waitForURL(/\/app\//, { timeout: 20000 }); await q.waitForTimeout(1500);
  const t2 = await q.evaluate(() => fetch('/api/me').then((r) => r.json()).then((j) => j.trial));
  out('DEVICE2: ' + q.url() + ' | SAME expiry both devices: ' + (me.trial === t2 && !!t2));
  // admin: trial rows hidden from placements
  const a = await (await mk()).newPage(); await a.goto(B + '/admin/'); await a.waitForSelector('#pw', { state: 'visible' }); await a.fill('#pw', 'local-test-pass-123'); await a.click('#lf button'); await a.waitForSelector('.kpi');
  const pls = await a.evaluate(() => fetch('/api/admin/placements').then((r) => r.json())); out('ADMIN placements include trial row: ' + pls.some((x) => x.review === 'trial'));
  const lds = await a.evaluate((e) => fetch('/api/admin/leads').then((r) => r.json()).then((l) => l.filter((x) => x.email === e).map((x) => x.goal + '/' + x.review)), em); out('ADMIN leads for user: ' + JSON.stringify(lds));
  out('JS ERRORS: ' + (errs.join(' || ') || 'none')); await b.close();
})().catch((e) => { console.log('FAIL', e.message); process.exit(1); });
