// the progress is saved again by itself after a fault or without a connection, and a server fault never shows «bad request»
const { chromium } = require('playwright'), F = require('./fixture'), L = process.env.BASE || 'http://127.0.0.1:8788';
let ok = 0, bad = 0; const t = (n, c, x = '') => { c ? ok++ : bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const ts = String(Date.now()).slice(-8), email = `sv${ts}@example.com`; const r = await fetch(L + '/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Sara', last_name: 'Test', phone: '010' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1997-01-01', birth_place: 'Cairo', lang: 'ar' }) });
  const ck = r.headers.getSetCookie().map((x) => x.split(';')[0]); await F.enrolEmail(L, email, ['A1']);
  const bj = await fetch(L + '/api/me/learn', { method: 'POST', headers: { 'content-type': 'application/json', cookie: ck.join('; ') }, body: '{"data":' }); t('a broken request is refused', bj.status >= 400 && !/bad request/.test(await bj.text()), String(bj.status));
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }); await c.addCookies(ck.map((x) => { const i = x.indexOf('='); return { name: x.slice(0, i), value: x.slice(i + 1), url: L }; }));
  const p = await c.newPage(); let n = 0, down = true; await p.route(/\/api\/me\/learn(\?day=\w+)?$/, (q) => q.request().method() !== 'POST' ? q.continue() : (n++, down) ? q.fulfill({ status: 503, body: '{"ok":false}' }) : q.continue());
  await p.goto(L + '/app/?lang=ar#home'); await p.waitForSelector('#tdSteps'); await p.locator('#tdSteps button:has-text("أنهيته")').first().click();
  await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(500); const n0 = n; down = false; await p.waitForTimeout(23000);
  const s = await (await fetch(L + '/api/me/learn', { headers: { cookie: ck.join('; ') } })).json(); t('saved again by itself', n0 >= 1 && n > n0 && /"plan":\{"/.test(JSON.stringify(s)), n0 + '/' + n + ' requests, ' + JSON.stringify(s).slice(0, 200)); await b.close();
  console.log(`\n${ok} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
