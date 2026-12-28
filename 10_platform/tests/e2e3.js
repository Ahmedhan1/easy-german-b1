// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/e2e3.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium } = require('playwright'); const fs = require('fs');
const B = (process.env.BASE || 'http://127.0.0.1:8788'), out = (m) => console.log(m), ANS = JSON.parse(fs.readFileSync(__P.join(__FX, 'a1ans.json')));
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] }); const errs = [];
  const mk = async (lang) => { const ctx = await b.newContext({ viewport: { width: 1366, height: 860 }, permissions: ['microphone'] }); await ctx.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); localStorage.setItem('dd_test_skip', String(Date.now())) } catch (e) {} }, lang); await ctx.route(/youtube|challenges\.cloudflare|accounts\.google/, (r) => r.fulfill({ status: 204, body: '' })); ctx.on('page', (p) => p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(p.url() + ' :: ' + e.message))); return ctx; };
  // 1 register
  const sc = await mk('ar'), s = await sc.newPage();
  await s.goto(B + '/account/#register'); await s.waitForSelector('#fR:not(.hide)');
  await s.fill('#fR [name=first_name]', 'Mariam'); await s.fill('#fR [name=last_name]', 'Hassan'); /* registration asks only name, phone, e-mail, password (certificate details later, in the profile) */ if (await s.$('#fR [name=birth_date]')) throw new Error('registration still asks for the birth date'); await s.fill('#fR [name=phone]', '0105555' + String(Date.now()).slice(-4)); await s.fill('#fR [name=email]', (globalThis.EM = 'mariam' + Date.now() + '@example.com')); await s.fill('#fR [name=password]', 'secret123'); await s.click('#bR');
  await s.waitForURL(/\/app\//); await s.waitForSelector('.topline'); out('REGISTER -> ' + (await s.$eval('#view', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 90))));
  // 2 admin: trainer + enroll
  const ac = await mk('ar'), a = await ac.newPage(); await a.goto(B + '/admin/'); await a.waitForSelector('#pw', { state: 'visible' }); await a.fill('#pw', 'local-test-pass-123'); await a.click('#lf button:not(#lts button)'); await a.waitForSelector('.kpi');
  await a.click('button[data-v=trainers]'); await a.waitForSelector('#tadd'); await a.fill('#tn', 'Coach Ahmed ' + (globalThis.CN = String(Date.now()).slice(-6))); await a.fill('#tp', '0112' + String(Date.now()).slice(-7)); await a.fill('#te', 'trainer' + (globalThis.TS = Date.now()) + '@example.com'); await a.fill('#tpw', 'trainerpass1'); await a.click('#tadd'); await a.waitForTimeout(900);
  out('TRAINERS: ' + (await a.$$eval('table.t tr', (r) => r.length - 1)));
  await a.click('button[data-v=students]'); await a.waitForSelector('#stT'); await a.click(`#stT tr:has-text("${globalThis.EM}") details summary`); await a.check('[data-lv] >> nth=0'); await a.check('[data-lv] >> nth=1');
  await a.selectOption('select[data-tr] >> nth=0', { label: 'Coach Ahmed ' + globalThis.CN }); a.once('dialog', (d) => { out('ENROLL dialog: ' + d.message().replace(/\n/g, ' ')); d.accept(); }); await a.click('[data-enroll]'); await a.waitForTimeout(1500);
  // sessions + file
  await a.click('button[data-v=groups]'); await a.waitForSelector('#roomC'); await a.evaluate(() => { document.querySelector('#addC').open = true; }); await a.fill('#gd', new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10)); await a.fill('#gt', '19:00'); await a.selectOption('#gl', 'A1'); await a.fill('#gti', 'Speaking Club A1'); await a.fill('#gw', '2'); await a.click('#ga'); await a.waitForTimeout(1200);
  out('GROUP sessions: ' + (await a.$$eval('.pkE', (e) => e.length)));
  await a.click('button[data-v=files]'); await a.waitForSelector('#fu'); await a.selectOption('#fl', 'A1'); await a.fill('#ft', 'A1.1 Kursbuch'); await a.setInputFiles('#ff', __P.join(__FX, 'test.pdf')); await a.click('#fu'); await a.waitForTimeout(1200); out('FILES: ' + (await a.$$eval('table.t tr', (r) => r.length - 1)));
  // 3 student active
  await s.reload(); await s.waitForSelector('#tdHead'); out('STUDENT home: ' + (await s.$eval('#tdHead', (e) => e.innerText.replace(/\s+/g, ' '))) + ' | key: ' + (await s.$eval('#lk', (e) => e.innerText).catch(() => 'none')));
  await s.screenshot({ path: __P.join(__OUT, 'p3_home.png') });
  // homework x3
  await s.click('#nav button[data-v=hw]'); await s.waitForSelector('.hw');
  // this week's homework that takes a text, through the page (the weekly plan opens the current week)
  const ids = await s.$$eval('#hw-now textarea[data-t]', (e) => e.map((x) => x.dataset.t)); out('HOMEWORK items this week: ' + ids.length);
  for (const [i, id] of ids.entries()) {
    await s.waitForSelector(`[data-send="${id}"]`, { state: 'attached' }); await s.$eval(`#a${id}`, (d) => { d.open = true; const i = d.querySelector('.hwsend'); if (i) i.open = true; }); await s.fill(`[data-t="${id}"]`, 'Ich heiße Mariam, ich komme aus Kairo und ich wohne in Gizeh. Ich spreche Arabisch und ein bisschen Deutsch.');
    if (i === 0 && (await s.$(`[data-rec="${id}"]`))) { await s.click(`[data-rec="${id}"]`); await s.waitForTimeout(1800); await s.click(`[data-rec="${id}"]`); await s.waitForTimeout(500); }
    await s.click(`[data-send="${id}"]`); await s.waitForTimeout(2200);
  }
  // the rest of the required homework (later weeks) through the API, so the level exam opens in step 7
  await s.evaluate(() => { const up = () => fetch('/api/upload?kind=hw', { method: 'POST', headers: { 'content-type': 'audio/webm' }, body: new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, ...Array(4000).fill(7)]) }).then((r) => r.json()).then((r) => r.key); return fetch('/api/me/assignments').then((r) => r.json()).then(async (j) => { for (const a of j.items.filter((x) => x.required && x.status !== 'submitted' && x.status !== 'reviewed')) await fetch('/api/me/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ assignment_id: a.id, text: 'Ich heiße Mariam und ich komme aus Kairo. Ich lerne jeden Tag Deutsch.', ...(a.kind === 'audio' ? { audio_key: await up() } : {}) }) }); }); });
  out('HOMEWORK statuses: ' + (await s.$$eval('.hw .st', (e) => e.map((x) => x.innerText).join(' | '))) + ' | AI boxes: ' + (await s.$$eval('.aibox', (e) => e.length)));
  await s.screenshot({ path: __P.join(__OUT, 'p3_hw.png'), fullPage: true });
  // 4 trainer reviews
  const tc = await mk('ar'), t = await tc.newPage(); await t.goto(B + '/admin/'); await t.waitForSelector('#pw', { state: 'visible' }); await t.fill('#em', 'trainer' + globalThis.TS + '@example.com'); await t.fill('#pw', 'trainerpass1'); await t.click('#lf button:not(#lts button)');
  await t.waitForSelector('.side button[data-v=queue]'); await t.click('.side button[data-v=queue]'); await t.waitForTimeout(1200); out('TRAINER nav: ' + (await t.$$eval('.side button[data-v]', (e) => e.map((x) => x.dataset.v).join(','))) + ' | queue items: ' + (await t.$$eval('.pkE', (e) => e.length)));
  const firstId = await t.$eval('[data-rv]', (e) => e.dataset.rv); await t.fill(`[data-g="${firstId}"]`, '92'); await t.fill(`[data-fb="${firstId}"]`, 'Sehr gut! Achte auf die Großschreibung.'); await t.click(`[data-rv="${firstId}"]`); await t.waitForTimeout(700);
  const forb = await t.evaluate(() => fetch('/api/admin/leads').then((r) => r.status)); out('TRAINER blocked from leads: ' + forb);
  // 5 messages
  await s.click('#nav button[data-v=msgs]'); await s.waitForSelector('#chat'); out('STUDENT msgs: ' + (await s.$$eval('#chat .m', (e) => e.map((x) => x.innerText.split('\n')[0]).join(' | '))));
  await s.fill('#mi', 'Danke! Wann ist die nächste Sitzung?'); await s.click('#mf button'); await s.waitForTimeout(700);
  await t.click('button[data-v=inbox]'); await t.waitForSelector('[data-u]'); await t.click('[data-u]'); await t.waitForSelector('#dkI'); await t.fill('#dkI', 'Am Donnerstag um 19 Uhr!'); await t.click('#dkMf button'); await t.waitForTimeout(600);
  await s.click('#nav button[data-v=home]'); await s.click('#nav button[data-v=msgs]'); await s.waitForTimeout(800); out('CHAT after reply: ' + (await s.$$eval('#chat .m', (e) => e.length)) + ' messages');
  // 6 sessions + files
  await s.click('#nav button[data-v=sess]'); await s.waitForSelector('[data-book]'); await s.click('[data-book]:not([disabled])'); await s.waitForTimeout(800); out('SESSIONS booked: ' + (await s.$$eval('[data-cancel]', (e) => e.length)));
  await require('./_nav').openTab(s, 'files'); await s.waitForSelector('a[href*="/api/me/file"]'); const href = await s.$eval('a[href*="/api/me/file"]', (e) => e.href); const r = await s.evaluate(async (h) => { const x = await fetch(h, { credentials: 'include' }); return x.status + ' ' + x.headers.get('content-type') + ' ' + (await x.arrayBuffer()).byteLength + 'B'; }, href); out('FILE download: ' + r);
  // 7 exam
  await s.click('#nav button[data-v=exam]'); await s.waitForSelector('#exGo'); await s.click('#exGo'); await s.waitForSelector('#exAsk');
  for (const [k, v] of Object.entries(ANS)) await s.check(`input[name="${k}"][value="${v}"]`);
  await s.fill('#exW', 'Liebe Frau Weber, ich bin leider krank. Ich habe Fieber und Kopfschmerzen. Ich komme am Montag wieder. Viele Grüße, Mariam');
  await s.click('#exRec'); await s.waitForTimeout(1800); await s.click('#exRec'); await s.waitForTimeout(500);   // speaking part (no recording = no pass)
  await s.click('#exAsk'); await s.click('#exSend'); await s.waitForSelector('.lvl-ring, .card.center', { timeout: 20000 }); await s.waitForTimeout(800);
  out('EXAM result: ' + (await s.$eval('.card.center', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 160))));
  const certHref = await s.$eval('a[href*="/cert/"]', (e) => e.getAttribute('href')).catch(() => null);
  if (certHref) { const cp = await sc.newPage(); await cp.goto(B + certHref); await cp.waitForSelector('.cp'); await cp.waitForTimeout(1200); out('CERT page: ' + (await cp.$eval('.cp h1', (e) => e.innerText)) + ' | ' + (await cp.$eval('.cp .grid', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 90))) + ' | qr: ' + (await cp.$$eval('#qr canvas, #qr img', (e) => e.length)));
    await cp.screenshot({ path: __P.join(__OUT, 'p3_cert.png') }); const vp = await sc.newPage(); await vp.goto(B + '/verify/?id=' + certHref.split('id=')[1]); await vp.waitForSelector('#out .aibox, #out .msg, #out[data-result]'); out('VERIFY: ' + (await vp.$eval('#out', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 100)))); }
  await s.goto(B + '/app/#stats'); await s.waitForSelector('.kp'); out('HOME after exam: ' + (await s.$eval('.kp', (e) => e.innerText.replace(/\s+/g, ' '))));
  await require('./_nav').openTab(s, 'rank'); await s.waitForSelector('.lb'); out('LEADERBOARD: ' + (await s.$eval('.lb', (e) => e.innerText.replace(/\s+/g, ' '))));
  // 8 english dashboard
  const ec = await mk('en'); await ec.addCookies(await sc.cookies()); const e2 = await ec.newPage(); await e2.goto(B + '/app/'); await e2.waitForSelector('#tdHead'); out('EN dashboard nav: ' + (await e2.$$eval('#nav button', (e) => e.map((x) => x.innerText.trim()).join(' / '))));
  await e2.screenshot({ path: __P.join(__OUT, 'p3_home_en.png') });
  // 9 login flow
  const lc = await mk('de'), l = await lc.newPage(); await l.goto(B + '/account/'); await l.fill('#fL [name=login]', globalThis.EM); await l.fill('#fL [name=password]', 'wrongpass'); await l.click('#bL'); await l.waitForTimeout(600); out('LOGIN wrong: ' + (await l.$eval('#m', (e) => e.innerText)));
  await l.fill('#fL [name=password]', 'secret123'); await l.click('#bL'); await l.waitForURL(/\/app\//); out('LOGIN ok -> ' + l.url());
  out('JS ERRORS: ' + (errs.length ? errs.join('\n') : 'none'));
  await b.close();
})().catch((e) => { console.log('FAIL', e.message); process.exit(1); });
