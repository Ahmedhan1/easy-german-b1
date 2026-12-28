// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/e2e4.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium } = require('playwright'); const fs = require('fs');
const B = (process.env.BASE || 'http://127.0.0.1:8788'), out = (m) => console.log(m), ANS = JSON.parse(fs.readFileSync(__P.join(__FX, 'a1ans.json')));
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] }); const errs = [];
  const mk = async (lang) => { const ctx = await b.newContext({ viewport: { width: 1366, height: 860 }, permissions: ['microphone'], acceptDownloads: true }); await ctx.addInitScript((l) => { try { localStorage.setItem('dd_lang', l) } catch (e) {} }, lang); await ctx.route(/youtube|challenges\.cloudflare|accounts\.google/, (r) => r.fulfill({ status: 204, body: '' })); ctx.on('page', (p) => p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(p.url() + ' :: ' + e.message))); return ctx; };
  // 0 welcome modal + skip
  const hc = await mk('ar'), h = await hc.newPage(); await h.goto(B + '/'); await h.waitForSelector('#wl', { timeout: 8000 }); out('WELCOME modal: ' + (await h.$eval('#wl h3', (e) => e.innerText))); await h.click('#wlS'); await h.reload(); await h.waitForTimeout(3500); out('modal after skip: ' + (await h.$('#wl') ? 'shown' : 'hidden'));
  // 1 placement test anonymous -> blurred preview + register
  const sc = await mk('ar'), s = await sc.newPage(); await s.goto(B + '/test/'); await s.waitForSelector('#go'); out('SKIP link on test: ' + (await s.$('#skipT') ? 'yes' : 'no'));
  await s.selectOption('#goal', { index: 1 }); await s.click('#go');
  for (let g = 0; g < 30; g++) { await s.waitForTimeout(250); const t = await s.$eval('.tcard .eyebrow', (e) => e.textContent).catch(() => '');
    if (/Grammatik|Lesen|Hören/.test(t)) { await s.evaluate(() => document.querySelectorAll('.qq').forEach((q) => q.querySelectorAll('input')[0].click())); await s.click('#nx'); }
    else if (/Schreiben/.test(t)) { await s.fill('#wt', 'Hallo Anna, ich kann am Samstag nicht kommen, weil ich arbeiten muss. Hast du am Sonntag Zeit?'); await s.click('#nx'); }
    else if (/Sprechen/.test(t)) { await s.click('#rec'); await s.waitForTimeout(2000); await s.click('#rec'); await s.waitForTimeout(500); await s.click('#nx'); await s.waitForSelector('#rf, #sendL'); break; } else break; }
  out('PREVIEW blurred: ' + (await s.$('.blurred') ? 'yes' : 'no') + ' | form fields: ' + (await s.$$eval('#rf input', (e) => e.map((x) => x.name).join(','))));
  await s.screenshot({ path: __P.join(__OUT, 'p4_preview.png'), fullPage: true });
  const EM = 'nour' + Date.now() + '@example.com';
  await s.fill('#rf [name=first_name]', 'Nour'); await s.fill('#rf [name=last_name]', 'El-Sayed'); await s.fill('#rf [name=phone]', '0101234' + String(Date.now()).slice(-4)); await s.fill('#rf [name=email]', EM);
  await s.fill('#rf [name=city]', 'Alexandria'); await s.fill('#rf [name=birth_date]', '1998-04-12'); await s.fill('#rf [name=birth_place]', 'Alexandria'); await s.fill('#rf [name=password]', 'secret123');
  await s.click('#rf button:not(#ts button)'); await s.waitForSelector('a[href="/app/#placement"]', { timeout: 20000 });   // the page after sending; the heading alone is there before already
  await s.waitForTimeout(500); out('AFTER submit: ' + (await s.$eval('.tcard', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 170))));
  await s.goto(B + '/app/#placement'); await s.waitForSelector('#view .card'); await s.waitForTimeout(600); out('APP placement (pending): ' + (await s.$eval('#view', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 140))));
  // 2 admin review + signature + excel
  const ac = await mk('ar'), a = await ac.newPage(); await a.goto(B + '/admin/'); await a.waitForSelector('#pw', { state: 'visible' }); await a.fill('#pw', 'local-test-pass-123'); await a.click('#lf button:not(#lts button)'); await a.waitForSelector('.kpi');
  await a.click('button[data-v=signature]'); await a.waitForSelector('#sgF'); await a.setInputFiles('#sgF', __P.join(__FX, 'sig.png')); await a.waitForTimeout(800); await a.fill('#sgN', 'Ahmed Han'); await a.fill('#sgT', 'Kursleitung'); await a.click('#sgS'); await a.waitForTimeout(500); out('SIGNATURE: ' + (await a.$eval('#sgM', (e) => e.innerText)));
  await a.click('button[data-v=placements]'); await a.waitForSelector('[data-rel]', { timeout: 10000 }); await a.waitForTimeout(500);
  out('ADMIN review card: ' + (await a.$eval('#plList .pkE', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 230))));
  const [dl] = await Promise.all([a.waitForEvent('download', { timeout: 20000 }), a.click('#xls')]); const fp = __P.join(__OUT, dl.suggestedFilename()); await dl.saveAs(fp); out('EXCEL: ' + dl.suggestedFilename() + ' ' + fs.statSync(fp).size + ' bytes');
  const id = await a.$eval('[data-rel]', (e) => e.dataset.rel); await a.fill(`[data-p="${id}"][data-k="Hören"]`, '21.5'); await a.fill(`[data-p="${id}"][data-k="Lesen"]`, '16.6'); await a.fill(`[data-p="${id}"][data-k="Schreiben"]`, '15.75'); await a.fill(`[data-p="${id}"][data-k="Sprechen"]`, '19');
  await a.selectOption(`[data-lv="${id}"]`, 'A2'); await a.fill(`[data-st="${id}"]`, 'B1.1'); await a.fill(`[data-nt="${id}"]`, 'Sehr gute Aussprache. Grammatik: Perfekt üben.'); await a.click(`[data-rel="${id}"]`); await a.waitForTimeout(900);
  // 3 student sees released + certificate
  await s.goto(B + '/app/?r=1#placement'); await s.waitForSelector('#view .kp'); out('APP placement (released): ' + (await s.$eval('#view', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 200))));
  const ch = await s.$eval('a[href*="/cert/"]', (e) => e.getAttribute('href')); const cp = await sc.newPage(); await cp.goto(B + ch); await cp.waitForSelector('.cp'); await cp.waitForTimeout(1500);
  out('CERT placement: ' + (await cp.$eval('.cp', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 420))) + ' | signature img: ' + (await cp.$$eval('.cp .sig img', (e) => e.length)));
  await cp.screenshot({ path: __P.join(__OUT, 'p4_cert_placement.png') });
  // 4 incomplete profile gate (API register w/o birth date)
  const gc = await mk('en'), g = await gc.newPage(); await g.goto(B + '/'); await g.evaluate(() => fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Google User', phone: '0122' + String(Date.now()).slice(-7), password: 'secret123' }) }));
  // name + phone are enough to open the app (audit #33/#92); birth date and country are asked on the profile page, not as a gate
  await g.goto(B + '/app/'); await g.waitForSelector('#nav button'); out('PROFILE gate for name + phone only: ' + ((await g.$('#cpf')) ? 'shown (wrong)' : 'not shown'));
  await g.goto(B + '/app/#acct'); await g.click('[data-go=profile]'); await g.waitForSelector('#cpf'); await g.fill('#cpf [name=country]', 'Egypt'); await g.fill('#cpf [name=birth_date]', '1995-01-01'); await g.click('#cpf button'); await g.waitForTimeout(1500); await g.waitForSelector('#nav button');
  // 5 level exam -> exam certificate with points
  await a.click('button[data-v=students]'); await a.waitForSelector('#stT'); const sid = await a.$eval(`#stT tr[data-q*="${EM}"] [data-sfile]`, (e) => e.dataset.sfile).catch(() => null);
  if (sid) { await a.click(`#stT tr[data-q*="${EM}"] details summary`); await a.check(`[data-lv="${sid}"][value=A1]`); a.once('dialog', (d) => d.accept()); await a.click(`[data-enroll="${sid}"]`); await a.waitForTimeout(1200);
    const ids = await s.evaluate(() => fetch('/api/me/assignments').then((r) => r.json()).then((j) => j.items.filter((x) => x.required).map((x) => [x.id, x.kind])));
    for (const x of ids) await s.evaluate(async ([x, kind]) => { const up = () => fetch('/api/upload?kind=hw', { method: 'POST', headers: { 'content-type': 'audio/webm' }, body: new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, ...Array(4000).fill(7)]) }).then((r) => r.json()).then((r) => r.key); return fetch('/api/me/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ assignment_id: x, text: 'Ich heiße Nour und ich komme aus Alexandria in Ägypten.', ...(kind === 'audio' ? { audio_key: await up() } : {}) }) }).then(async (r) => r.ok ? '' : r.status + ' ' + (await r.text()).slice(0, 200)); }, x).then((bad) => bad && out('HOMEWORK ' + x + ' refused: ' + bad));
    // the speaking part needs a recording (no recording = no pass)
    const ex = await s.evaluate(async (ans) => { const up = await fetch('/api/upload?kind=hw', { method: 'POST', headers: { 'Content-Type': 'audio/webm' }, body: new Uint8Array(4000).fill(7) }).then((r) => r.json());
      await fetch('/api/me/exam', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'start' }) });   // the server keeps the exam clock (EX-05)
      return fetch('/api/me/exam', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: ans, writing: 'Liebe Frau Weber, ich bin krank und komme am Montag wieder. Viele Grüße', audio_key: up.key }) }).then((r) => r.json()); }, ANS);
    out('LEVEL EXAM: passed=' + ex.passed + ' score=' + ex.score + ' cert=' + ex.cert + (ex.error ? ' error=' + ex.error : '') + (ex.passed == null ? ' status=' + JSON.stringify(await s.evaluate(() => fetch('/api/me/exam').then((r) => r.json()).then((j) => j.status)).catch(() => null)) : ''));
    const ep = await sc.newPage(); await ep.goto(B + '/cert/?id=' + ex.cert); await ep.waitForSelector('.cp'); await ep.waitForTimeout(1200); out('CERT exam: ' + (await ep.$eval('.cp', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 380))));
    await ep.screenshot({ path: __P.join(__OUT, 'p4_cert_exam.png') }); await ep.click('[data-m=course]'); await ep.waitForSelector('.cl'); await ep.waitForTimeout(800); await ep.screenshot({ path: __P.join(__OUT, 'p4_cert_course.png') }); out('COURSE design ok, sig: ' + (await ep.$$eval('.cl .sg img', (e) => e.length))); }
  // 6 SEO files
  for (const u of ['/robots.txt', '/sitemap.xml', '/manifest.webmanifest', '/assets/og.jpg']) { const r = await s.request.get(B + u); out('SEO ' + u + ': ' + r.status() + ' ' + r.headers()['content-type']); }
  out('JS ERRORS: ' + (errs.length ? errs.join('\n') : 'none'));
  await b.close();
})().catch((e) => { console.log('FAIL', e.message); process.exit(1); });
