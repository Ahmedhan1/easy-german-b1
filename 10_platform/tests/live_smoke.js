// Read-only check of production: node tests/live_smoke.js   (SHOT=dir saves screenshots)
// No sign-in, no form is sent, nothing is written. It checks what a visitor without an account sees:
// - the deployed files are the ones in this checkout (same bytes for learn.js, the learning data and new recordings);
// - books site: sign-in page in three languages and three sizes, protected pages redirect, 403/404 pages, headers;
// - platform: every public page on a phone and a desktop (status, JS errors, failed requests, broken images, sideways
//   scrolling), the links on those pages, the learning data, every reading picture, recorded voices (and that they decode).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BK = process.env.LIVE_BOOKS || 'https://books.dabeideutsch.com', MAIN = process.env.LIVE_MAIN || 'https://dabeideutsch.com';
const PUB = path.join(__dirname, '..', 'public'), SHOT = process.env.SHOT;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex').slice(0, 16);
const live = async (u) => Buffer.from(await (await fetch(u, { cache: 'no-store' })).arrayBuffer());
const PAGES = ['/', '/app/', '/account/', '/test/', '/shop/', '/trial/', '/verify/', '/cert/', '/courses/a1/', '/courses/b2/', '/guide/egypt-germany-official-route/', '/guide/free-german-resources/', '/goethe-telc/', '/learn-german-from-zero/', '/german-for-work/',
  '/german-for-nursing/', '/german-family-reunion/', '/german-online-egypt/', '/ausbildung-germany/', '/contact.html', '/privacy.html'];
(async () => {
  // 1. the live site serves this checkout
  const V = JSON.parse(fs.readFileSync(path.join(PUB, 'learn', 'voice.json'), 'utf8'));
  const g = V.find((k) => k[0] === 'r'), h = V.find((k) => k[0] === 'k');
  for (const f of ['app/learn.js', 'learn/voice.json', 'learn/reading.json', 'learn/listening.json', 'voice/' + g + '.mp3', 'voice/' + h + '.mp3']) {
    const a = sha(fs.readFileSync(path.join(PUB, f))), b = sha(await live(MAIN + '/' + f));
    ok(`deployed = this checkout: ${f}`, a === b, a + ' / live ' + b);
  }
  const b = await chromium.launch(), errs = [];
  // 2. books site
  for (const [lg, vp] of [['en', { width: 1366, height: 860 }], ['ar', { width: 360, height: 780 }], ['de', { width: 820, height: 1180 }]]) {
    const c = await b.newContext({ viewport: vp }), p = await c.newPage();
    p.on('pageerror', (e) => errs.push('books ' + lg + ': ' + e.message)); p.on('console', (m) => m.type() === 'error' && errs.push('books ' + lg + ': ' + m.text()));
    const t0 = Date.now(), r = await p.goto(BK + '/?lang=' + lg, { waitUntil: 'load' }), ms = Date.now() - t0;
    ok(`books ${lg} ${vp.width}px: sign-in page (${ms} ms)`, r.status() === 200 && (await p.getAttribute('html', 'lang')) === lg && !!(await p.$('#f #k')) && !!(await p.$('a[href$="/api/me/books"]')));
    ok(`books ${lg}: new design (header, language switch)`, !!(await p.$('header.top .seg a[aria-current]')));
    ok(`books ${lg}: fits the screen`, (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 1);
    await p.click('#f button[type=submit], #f button'); await p.waitForTimeout(300);
    ok(`books ${lg}: empty key is refused in the page (nothing sent)`, p.url().startsWith(BK + '/'));
    if (SHOT) await p.screenshot({ path: path.join(SHOT, `books-${lg}-${vp.width}.png`), fullPage: true });
    await c.close();
  }
  for (const u of ['/a1', '/b2', '/kompass/a1', '/account', '/band2/']) { const r = await fetch(BK + u, { redirect: 'manual' }); ok(`books ${u} without licence → sign-in`, r.status === 302 && (r.headers.get('location') || '').endsWith('/'), r.status + ' ' + r.headers.get('location')); }
  { const r = await fetch(BK + '/nope-' + Date.now(), { headers: { Accept: 'text/html' } }); ok('books: unknown page → styled 404', r.status === 404 && /class="card msg"/.test(await r.text())); }
  { const r = await fetch(BK + '/'); ok('books: security headers', !!r.headers.get('strict-transport-security') && r.headers.get('x-content-type-options') === 'nosniff' && !!r.headers.get('permissions-policy')); }
  { const r = await fetch(BK + '/api/words'); ok('books: word API closed without a licence', r.status === 401); }
  { const r = await fetch(BK + '/api/activate', { method: 'GET' }); ok('books: activation does not answer GET with data', r.status >= 400 || r.status === 302, String(r.status)); }
  // 3. platform pages on a phone and a desktop
  const links = new Set(), bad = [];
  for (const vp of [{ width: 390, height: 844 }, { width: 1366, height: 860 }]) {
    const c = await b.newContext({ viewport: vp }), p = await c.newPage();
    let cur = ''; p.on('pageerror', (e) => errs.push(cur + ': ' + e.message));
    p.on('console', (m) => m.type() === 'error' && !/401|Unauthorized|favicon/i.test(m.text()) && errs.push(cur + ': ' + m.text()));
    p.on('response', (r) => { const u = r.url(); if (r.status() >= 400 && u.startsWith(MAIN) && !/\/api\/(me|trial|auth)/.test(u)) bad.push(cur + ' → ' + r.status() + ' ' + u.slice(MAIN.length)); });
    for (const u of PAGES) {
      cur = u + ' @' + vp.width; const t0 = Date.now(), r = await p.goto(MAIN + u, { waitUntil: 'load' }), ms = Date.now() - t0; await p.waitForTimeout(400);
      const st = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        img: [...document.images].filter((i) => i.complete && i.src && !i.naturalWidth && i.loading !== 'lazy').map((i) => i.src.slice(-40)),
        a: [...document.querySelectorAll('a[href]')].map((a) => a.href) }));
      ok(`platform ${u} @${vp.width}px (${r.status()}, ${ms} ms, fits, pictures load)`, r.status() === 200 && st.over <= 1 && !st.img.length, `over ${st.over} ${st.img.join(',')}`);
      st.a.forEach((h) => { try { const x = new URL(h); if (x.origin === MAIN || x.origin === BK) links.add(x.origin + x.pathname); } catch {} });
      if (SHOT && /^\/(app|account|test)?\/?$/.test(u)) await p.screenshot({ path: path.join(SHOT, `main${u.replace(/\W/g, '_')}-${vp.width}.png`), fullPage: true });
    }
    await c.close();
  }
  ok('platform: no failed requests while loading the pages', !bad.length, bad.slice(0, 4).join(' | '));
  { const dead = [];
    for (const u of links) { if (/\/(api|logout|admin)\b/.test(u)) continue; const r = await fetch(u, { redirect: 'manual' }); if (r.status >= 400) dead.push(r.status + ' ' + u); }
    ok(`platform: links on the public pages work (${links.size})`, !dead.length, dead.slice(0, 5).join(' | ')); }
  // 4. learning data, pictures, voices
  for (const f of ['grammar', 'speaking', 'listening', 'reading', 'writing']) {
    const r = await fetch(MAIN + '/learn/' + f + '.json'); const j = r.ok ? await r.json() : {};
    const n = (j.topics || j.units || j.items || j.texts || j.tasks || []).length;
    ok(`platform: ${f}.json served (${n} items)`, r.ok && n >= ({ grammar: 32, speaking: 32, listening: 80, reading: 60, writing: 40 })[f]);
  }
  { const R = await (await fetch(MAIN + '/learn/reading.json')).json(), im = [...new Set(R.texts.map((t) => t.img).filter(Boolean))];
    const st = await Promise.all(im.map((i) => fetch(MAIN + '/learn/img/' + i, { method: 'HEAD' }).then((r) => r.status)));
    ok(`platform: every reading picture is served (${im.length}, ${im.filter((i) => /^gen\//.test(i)).length} drawn)`, st.every((s) => s === 200), im.filter((_, i) => st[i] !== 200).slice(0, 4).join(',')); }
  { const pick = [...'fmrk'].flatMap((v) => { const ks = V.filter((k) => k[0] === v); return [0, 1, 2, 3, 4].map((i) => ks[Math.floor(i * (ks.length - 1) / 4)]); });
    const st = await Promise.all(pick.map((k) => fetch(MAIN + '/voice/' + k + '.mp3', { method: 'HEAD' }).then((r) => r.status + ' ' + r.headers.get('content-type'))));
    ok(`platform: recordings served as audio (20 of ${V.length}, all four voices)`, st.every((s) => /^200 audio\/mpeg/.test(s)), st.filter((s) => !/^200 audio/.test(s)).slice(0, 3).join(','));
    const c = await b.newContext(), p = await c.newPage(); await p.goto(MAIN + '/');
    const d = await p.evaluate(async (ks) => { const ac = new OfflineAudioContext(1, 1, 22050); const out = [];
      for (const k of ks) { try { const a = await ac.decodeAudioData(await (await fetch('/voice/' + k + '.mp3')).arrayBuffer()); out.push(Math.round(a.duration * 10) / 10); } catch { out.push(0); } } return out; }, [g, h, V[0]]);
    ok(`platform: recordings decode in the browser (${d.join(' s, ')} s)`, d.every((x) => x > 0.3)); await c.close(); }
  ok('no JS errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
