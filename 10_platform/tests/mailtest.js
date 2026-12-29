// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/mailtest.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium } = require('playwright'); const { execSync } = require('child_process');
const L = (process.env.BASE || 'http://127.0.0.1:8788'), ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const lastMail = (to, kind) => (sql(`SELECT body FROM mail_log WHERE to_addr = '${to}' AND kind = '${kind}' ORDER BY id DESC LIMIT 1`)[0] || {}).body || '';
// a mail leads to the site that sent it: the real address, or the one under test
const VERIFY = new RegExp(`(?:https://dabeideutsch\\.com|${L.replace(/[.]/g, '\\.')})(/api/auth/verify\\?t=[a-f0-9]{64})`);
const RESET = new RegExp(`(?:https://dabeideutsch\\.com|${L.replace(/[.]/g, '\\.')})(/account/reset/\\?t=[a-f0-9]{64})`);
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  // the server stops sending at 95 e-mails a day (tested in its own right): a long local run may have used them up, so its rows get an old date
  sql("UPDATE mail_log SET created = '2000-01-01T00:00:00Z' WHERE created >= date('now', '-1 day')");
  const b = await chromium.launch(); const ts = String(Date.now()).slice(-7), email = `mail${ts}@example.com`;
  const c1 = await b.newContext(), p1 = await c1.newPage(); const errs = []; p1.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
  await p1.addInitScript(() => { localStorage.setItem('dd_lang', 'ar'); });
  await p1.goto(L + '/account/');
  const reg = await p1.evaluate(([e, ts]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Mona', last_name: 'Ali', phone: '0108' + ts, email: e, password: 'oldpass123', country: 'Egypt', city: 'Cairo', birth_date: '2000-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((r) => r.json()), [email, ts]);
  await p1.waitForTimeout(800);
  const vm = lastMail(email, 'verify'), vlink = (vm.match(VERIFY) || [])[1];
  ok('registration sends a verification email', reg.ok && !!vlink, vm.split('\n')[0]);
  await p1.goto(L + '/app/'); await p1.waitForSelector('#nav button[data-v]'); await p1.waitForTimeout(600);
  ok('dashboard asks to confirm the email', await p1.evaluate(() => !!document.querySelector('#veR')));
  await p1.click('#veR'); await p1.waitForTimeout(800); ok('resend button works', /أُرسل/.test(await p1.$eval('#veM', (e) => e.textContent)));
  const vlink2 = (lastMail(email, 'verify').match(VERIFY) || [])[1];
  const r1 = await p1.request.get(L + vlink, { maxRedirects: 0 }); ok('old link invalid after resend', /verify=failed/.test(r1.headers().location || ''), r1.headers().location);
  const r2 = await p1.request.get(L + vlink2, { maxRedirects: 0 }); ok('new link confirms and goes to dashboard', /\/app\/\?verified=1/.test(r2.headers().location || ''), r2.headers().location);
  ok('email marked verified', sql(`SELECT email_verified v FROM users WHERE email = '${email}'`)[0].v === 1);
  const r3 = await p1.request.get(L + vlink2, { maxRedirects: 0 }); ok('confirmation link works only once', /verify=failed/.test(r3.headers().location || ''));
  await p1.goto(L + '/app/?verified=1'); await p1.waitForTimeout(1200); ok('dashboard: notice shown, card gone', await p1.evaluate(() => document.body.innerText.includes('بريدك الإلكتروني تأكّد') && !document.querySelector('#veR')));
  // a second device is logged in
  const c2 = await b.newContext(), p2 = await c2.newPage(); await p2.goto(L + '/account/');
  await p2.evaluate((e) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: e, password: 'oldpass123' }) }), email);
  ok('second device logged in', (await p2.evaluate(() => fetch('/api/me').then((r) => r.status))) === 200);
  // forgot password through the UI
  const c3 = await b.newContext(), p3 = await c3.newPage(); p3.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); await p3.addInitScript(() => { localStorage.setItem('dd_lang', 'ar'); });
  await p3.goto(L + '/account/'); await p3.click('#fgLink'); await p3.fill('#fF [name=login]', email); await p3.click('#fgB'); await p3.waitForTimeout(1000);
  ok('forgot form answers', /سيصلك رابط/.test(await p3.$eval('#m', (e) => e.textContent)));
  const rm = lastMail(email, 'reset'), rlink = (rm.match(RESET) || [])[1];
  ok('reset email sent with a link', !!rlink);
  const n0 = sql(`SELECT COUNT(*) n FROM mail_log WHERE to_addr = 'nobody${ts}@example.com'`)[0].n;
  await p3.fill('#fF [name=login]', `nobody${ts}@example.com`); await p3.click('#fgB'); await p3.waitForTimeout(800);
  ok('unknown email: same answer, nothing sent', /سيصلك رابط/.test(await p3.$eval('#m', (e) => e.textContent)) && sql(`SELECT COUNT(*) n FROM mail_log WHERE to_addr = 'nobody${ts}@example.com'`)[0].n === n0);
  await p3.goto(L + rlink); await p3.waitForSelector('#pw1');
  ok('token hidden from the address bar', !/[a-f0-9]{64}/.test(p3.url()), p3.url());
  await p3.fill('#pw1', 'newpass123'); await p3.fill('#pw2', 'newpass12x'); await p3.click('#b'); await p3.waitForTimeout(300);
  ok('mismatched passwords refused', /غير متطابقتين/.test(await p3.$eval('#m', (e) => e.textContent)));
  await p3.fill('#pw2', 'newpass123'); await p3.click('#b'); await p3.waitForURL(/\/app\//, { timeout: 8000 });
  ok('new password saved, logged in', (await p3.evaluate(() => fetch('/api/me').then((r) => r.status))) === 200);
  ok('other device logged out', (await p2.evaluate(() => fetch('/api/me').then((r) => r.status))) === 401);
  const login = (pw) => p2.evaluate(([e, pw]) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: e, password: pw }) }).then((r) => r.status), [email, pw]);
  ok('old password rejected', (await login('oldpass123')) === 403); ok('new password works', (await login('newpass123')) === 200);
  const again = await p3.evaluate((t) => fetch('/api/auth/reset', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ t, password: 'another123' }) }).then((r) => r.json()), rlink.split('t=')[1]);
  ok('reset link works only once', again.code === 'expired');
  ok('no JS errors', !errs.length, errs.join(' | '));
  console.log(`\n${pass} passed, ${fail} failed`); await b.close();
})().catch((e) => { console.log('CRASH', e.message); process.exit(1); });
