// Run from 10_platform: node tests/social.js  (site on :8788, see tests/README.md)
// Social pages: the admin types the Facebook/Instagram/TikTok/YouTube links in «Site texts & settings», they show in
// every page footer under «Follow us»; a link to any other site is not saved; empty = nothing shown.
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x !== '' ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch(), c = await b.newContext(), p = await c.newPage(), errs = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
  const login = await p.request.post(L + '/api/admin/login', { data: { password: process.env.ADMIN_PW || 'local-test-pass-123' } });
  ok('admin signed in', (await login.json()).ok);
  await p.goto(L + '/admin/'); const api = (m, body) => p.evaluate(([m, body]) => fetch('/api/admin/settings', { method: m, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then((r) => r.json()), [m, body]);
  const before = await api('GET'); await p.click('button[data-v=settings]'); await p.waitForSelector('#sc_facebook', { timeout: 15000 });
  await p.fill('#sc_facebook', 'https://www.facebook.com/dabeideutsch'); await p.fill('#sc_instagram', 'https://evil.example.com/x');
  await p.click('#saveS'); await p.waitForTimeout(1500);
  const s = await api('GET');
  ok('facebook link saved', s.links && s.links.facebook === 'https://www.facebook.com/dabeideutsch', JSON.stringify(s.links));
  ok('a link to another site is not saved', s.links && !s.links.instagram);
  ok('books link kept', s.links && s.links.books === (before.links || {}).books);
  await p.goto(L + '/'); await p.waitForSelector('footer');
  ok('footer shows «Follow us» with the Facebook page', await p.$eval('footer', (f) => !!f.querySelector('a[href="https://www.facebook.com/dabeideutsch"][target=_blank]')));
  ok('only the pages that are set are shown', !(await p.$('footer a[href*="evil"]')) && !(await p.$('footer a[href*="instagram"]')));
  await p.goto(L + '/admin/'); await api('PUT', { links: { books: (before.links || {}).books } });
  const p2 = await (await b.newContext()).newPage(); await p2.goto(L + '/'); await p2.waitForSelector('footer');   // new visitor (the site keeps the settings for a minute)
  ok('empty again: nothing shown', !(await p2.$('footer a[href*="facebook.com"]')));
  ok('no JS errors', !errs.length, errs.join(' | ')); await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
