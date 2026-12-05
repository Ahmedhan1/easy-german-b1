// Read-only smoke test against production: node tests/live_smoke.js
// No sign-in, no form is sent, nothing is written. Books site: sign-in page in three languages and three sizes, protected
// pages redirect, 404 page, headers, no console errors. Platform: app loads, new learning data and assets are served.
const { chromium } = require('playwright');
const BK = process.env.LIVE_BOOKS || 'https://books.dabeideutsch.com', MAIN = process.env.LIVE_MAIN || 'https://dabeideutsch.com';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const [lg, vp] of [['en', { width: 1366, height: 860 }], ['ar', { width: 360, height: 780 }], ['de', { width: 820, height: 1180 }]]) {
    const c = await b.newContext({ viewport: vp }), p = await c.newPage();
    p.on('pageerror', (e) => errs.push(lg + ': ' + e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(lg + ': ' + m.text()));
    const t0 = Date.now(), r = await p.goto(BK + '/?lang=' + lg, { waitUntil: 'load' }), ms = Date.now() - t0;
    ok(`books ${lg} ${vp.width}px: sign-in page (${ms} ms)`, r.status() === 200 && (await p.getAttribute('html', 'lang')) === lg && !!(await p.$('#f #k')) && !!(await p.$('a[href$="/api/me/books"]')));
    ok(`books ${lg}: new design (header, language switch)`, !!(await p.$('header.top .seg a[aria-current]')));
    ok(`books ${lg}: fits the screen`, (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 1);
    await c.close();
  }
  for (const u of ['/a1', '/kompass/a1', '/account', '/band2/']) { const r = await fetch(BK + u, { redirect: 'manual' }); ok(`books ${u} without licence → sign-in`, r.status === 302 && (r.headers.get('location') || '').endsWith('/'), r.status + ' ' + r.headers.get('location')); }
  { const r = await fetch(BK + '/nope-' + Date.now(), { headers: { Accept: 'text/html' } }); ok('books: unknown page → styled 404', r.status === 404 && /class="card msg"/.test(await r.text())); }
  { const r = await fetch(BK + '/'); ok('books: security headers', !!r.headers.get('strict-transport-security') && r.headers.get('x-content-type-options') === 'nosniff' && !!r.headers.get('permissions-policy')); }
  { const r = await fetch(BK + '/api/words'); ok('books: word API closed without a licence', r.status === 401); }
  // platform
  { const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); p.on('pageerror', (e) => errs.push('app: ' + e.message));
    const r = await p.goto(MAIN + '/app/', { waitUntil: 'load' }); ok('platform /app/ loads', r.status() === 200); await c.close(); }
  for (const f of ['grammar', 'speaking', 'listening', 'reading', 'writing']) {
    const r = await fetch(MAIN + '/learn/' + f + '.json'); const j = r.ok ? await r.json() : {};
    const n = (j.topics || j.units || j.items || j.texts || j.tasks || []).length;
    ok(`platform: ${f}.json served (${n} items)`, r.ok && n >= ({ grammar: 32, speaking: 32, listening: 80, reading: 60, writing: 40 })[f]);
  }
  { const R = await (await fetch(MAIN + '/learn/reading.json')).json(), g = R.texts.filter((t) => /^gen\//.test(t.img || ''));
    const st = await Promise.all(g.slice(0, 26).map((t) => fetch(MAIN + '/learn/img/' + t.img, { method: 'HEAD' }).then((r) => r.status)));
    ok(`platform: pictures of the reading texts served (${g.length})`, g.length === 26 && st.every((s) => s === 200), st.join(',')); }
  { const V = await (await fetch(MAIN + '/learn/voice.json')).json(), pick = [V[0], V[Math.floor(V.length / 2)], V[V.length - 1]];
    const st = await Promise.all(pick.map((k) => fetch(MAIN + '/voice/' + k + '.mp3', { method: 'HEAD' }).then((r) => r.status)));
    ok(`platform: recorded voices served (${V.length} files listed)`, st.every((s) => s === 200), st.join(',')); }
  ok('no JS errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
