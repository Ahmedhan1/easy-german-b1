// Run from 10_platform: node tests/access.js  (site on :8788, see tests/README.md)
// Who may open the learning area: a registered student who has not subscribed sees the sections locked (what is inside,
// the package prices, how to subscribe) and the server refuses the content files; logged-out visitors are refused too;
// after the admin enrols the student everything opens. «Books & prices» inside the app: PDF prices, bundles and the
// same cart as /shop/. Phone + desktop, no JS errors.
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav');
const { enrolEmail } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x !== '' ? ' — ' + x : '')); };
const FILES = ['reading', 'listening', 'writing', 'grammar', 'speaking', 'exams', 'fun', 'beruf'];
(async () => {
  const b = await chromium.launch(), errs = [];
  const anon = await (await b.newContext()).newPage();
  const st = []; for (const f of FILES) st.push((await anon.goto(L + '/learn/' + f + '.json')).status());
  ok('logged out: every content file refused', st.every((s) => s === 403), st.join(','));
  ok('logged out: videos list refused', (await anon.goto(L + '/app/videos.json')).status() === 403);
  ok('pictures stay public', (await anon.goto(L + '/learn/img/read/a1-kairo.webp')).status() === 200);
  ok('voice list stays public (open placement test)', (await anon.goto(L + '/learn/voice.json')).status() === 200);
  const ts = String(Date.now()).slice(-7), email = 'access' + ts + '@example.com';
  const rc = await b.newContext(), rp = await rc.newPage(); await rp.goto(L + '/account/');
  const r = await rp.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Acc', last_name: 'Ess', phone: '0107' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-01', birth_place: 'Cairo' }) }).then((r) => r.json()), [ts, email]);
  ok('student registered (not subscribed)', r.ok); const cookies = await rc.cookies(); await rc.close();
  for (const [tag, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1366, height: 800 }]]) {
    const c = await b.newContext({ viewport: vp, locale: 'ar' }); await c.addCookies(cookies);
    await c.addInitScript(() => { try { localStorage.setItem('dd_test_skip', String(Date.now())); if (!sessionStorage.getItem('t0')) { sessionStorage.setItem('t0', '1'); Object.keys(localStorage).filter((k) => k.startsWith('dd_cart')).forEach((k) => localStorage.removeItem(k)); } } catch (e) {} });
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(tag + ': ' + e.message));
    const learnReq = []; p.on('request', (q) => { if (/\/learn\/(?!img\/|voice\.json)[\w-]+\.json|\/app\/videos\.json/.test(q.url())) learnReq.push(q.url()); });
    await p.goto(L + '/app/#home'); await appReady(p, { timeout: 15000 });
    ok(tag + ': learning sections marked as locked in the menu', (await p.$$('#nav button.lk')).length >= 11);
    ok(tag + ': home shows the packages with prices', /\d/.test(await p.textContent('.pkg .pkp b').catch(() => '')));
    await p.waitForSelector('#homeShop .sb', { timeout: 8000 }).catch(() => {});
    ok(tag + ': home shows the PDF book bundles with prices', (await p.$$('#homeShop .sb')).length >= 1);
    for (const v of ['learn', 'read', 'gram', 'beruf']) {
      await openTab(p, v); await p.waitForTimeout(700);
      ok(`${tag}: ${v} is locked with subscribe + prices`, !!(await p.$('.lockc')) && !!(await p.$('.lockc a.btn.wa')) && (await p.$$('.pkg .pk')).length >= 1);
    }
    ok(tag + ': no content file was even requested', !learnReq.length, learnReq.join(' '));
    ok(tag + ': server refuses the content to this student', (await p.evaluate(() => fetch('/learn/reading.json').then((r) => r.status))) === 403);
    await openTab(p, 'shop'); await p.waitForSelector('.shopc .sb');
    await p.click('.shopc .sb [data-cart]'); await p.waitForTimeout(400);
    const cart = await p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_cart')) || 'x') || '[]'));
    ok(tag + ': add a bundle to the cart from the app', cart.length === 1 && cart[0].t === 'k', JSON.stringify(cart));
    ok(tag + ': cart button shows the count and leads to the shop', /\(1\)/.test(await p.textContent('.shopc .shh a')) && /\/shop\/#cart$/.test(await p.getAttribute('.shopc .shh a', 'href')));
    await p.click('.shopc .sbl summary'); ok(tag + ': every book with its price', (await p.$$('.shopc .sbl li')).length >= 20);
    ok(tag + ': fits the screen', await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth <= 1));
    await p.click('.shopc .shh a'); await p.waitForSelector('#drawer:not(.hide)', { timeout: 8000 }).catch(() => {});
    ok(tag + ': the shop opens with the cart from the app', !!(await p.$('#drawer:not(.hide)')));
    await c.close();
  }
  await enrolEmail(L, email, ['A1']);
  const c = await b.newContext({ viewport: { width: 1366, height: 800 } }); await c.addCookies(cookies); const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('enrolled: ' + e.message));
  await p.goto(L + '/app/#read'); await p.waitForTimeout(2000);
  ok('after enrolment: nothing in the menu is locked except the work sections of a later level (what is not part of the A1 plan is not shown)', (await p.$$eval('#nav button.lk', (x) => x.map((y) => y.dataset.v))).every((v) => ['beruf', 'interview', 'hire', 'jobs'].includes(v)) && !(await p.$('.lockc')));
  // enrolled in A1: the A1 files open, other levels and the whole files (staff only) stay closed (see tests/entitlements.js)
  ok('after enrolment: A1 content open, A2 and the whole files closed', JSON.stringify(await p.evaluate(() => Promise.all(['/learn/lv/A1/reading.json', '/learn/lv/A2/reading.json', '/learn/reading.json'].map((u) => fetch(u).then((r) => r.status))))) === '[200,403,403]');
  ok('after enrolment: books & prices still in the menu', !!(await p.$('#nav button[data-v=shop]')));
  ok('no JS errors', !errs.length, errs.join(' | ')); await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
