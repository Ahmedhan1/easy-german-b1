// Read-only check of production: node tests/live_smoke.js   (SHOT=dir saves screenshots)
// No sign-in, no form is sent, nothing is written. It checks what a visitor without an account sees:
// - the deployed files are the ones in this checkout (same bytes for learn.js, the learning data and new recordings);
// - books site: sign-in page in three languages and three sizes, protected pages redirect, 403/404 pages, headers;
// - platform: every public page on a phone and a desktop (status, JS errors, failed requests, broken images, sideways
//   scrolling), the links on those pages, that the learning data stays subscribers-only (403), every reading picture,
//   recorded voices of every kind (and that they decode).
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
  // 1. the live site serves this checkout (public files, byte for byte) …
  //    voice.json is a list of recorded-sentence keys; one recording of each kind (f/h/s/n) is compared and must decode below
  const V = JSON.parse(fs.readFileSync(path.join(PUB, 'learn', 'voice.json'), 'utf8'));
  const kinds = [...new Set(V.map((k) => k[0]))], picks = kinds.map((c) => V.find((k) => k[0] === c));
  ok('voice.json: a list of recording keys of several kinds', Array.isArray(V) && V.length > 1000 && picks.length >= 2 && picks.every(Boolean), kinds.join(''));
  //    the voices w, m, g, b (kids, C1) are served by the books host
  const far = (k) => 'wmgbsn'.includes(k[0]);
  for (const [f, disk, url] of [...['app/learn.js', 'learn/voice.json', 'test/score.js', ...picks.filter((k) => !far(k)).map((k) => 'voice/' + k + '.mp3')].map((f) => [f, path.join(PUB, f), MAIN + '/' + f]), ...picks.filter(far).map((k) => [k + '.mp3', path.join(__dirname, '../../05_digital/scale/voice', k + '.mp3'), BK + '/_dabei/voice/' + k + '.mp3'])]) {
    // a script is asked for with its version (?v=…); the address without it may be an older copy in the cache for a day and no page uses it
    const ver = /^app\//.test(f) ? ((await live(MAIN + '/app/')).toString().match(new RegExp(path.basename(f).replace('.', '\\.') + '(\\?v=[a-z0-9]+)')) || [])[1] || '' : '', a = sha(fs.readFileSync(disk)), b = sha(await live(url + ver));
    ok(`deployed = this checkout: ${f}`, a === b, a + ' / live ' + b);
  }
  // … and the learning content stays for subscribers: a visitor gets exactly 403 «subscribers only», never the file, never
  // cached (whole files, per-level buckets including the teaser titles, the video list)
  const LV = fs.readdirSync(path.join(PUB, 'learn', 'lv', 'A1')).filter((f) => f.endsWith('.json'))[0];
  for (const u of ['/learn/reading.json', '/learn/listening.json', '/learn/grammar.json', '/app/videos.json', '/learn/lv/A1/' + LV, '/learn/lv/common/' + LV, '/learn/lv/trial/' + LV, '/learn/lv/paid/hire.json']) {
    const r = await fetch(MAIN + u, { cache: 'no-store' }), t = await r.text();
    ok(`subscribers only for a visitor: ${u}`, r.status === 403 && /"subscribers only"/.test(t) && /no-store/.test(r.headers.get('cache-control') || ''), r.status + ' ' + t.slice(0, 50));
  }
  // the teaser bucket is open on purpose (the blurred «locked» previews of the app and Train to Hire): titles only – no
  // question, option, answer, text, word list or media link may ever be in it
  const BAD = new Set(['q', 'o', 'a', 'ans', 'answer', 'answers', 'key', 'lines', 'paras', 'text', 'body', 'words', 'quiz', 'items_full', 'url', 'src', 'yt', 'video', 'audio', 'mp3', 'sol', 'solution']);
  const badKeys = (x, out = []) => { if (Array.isArray(x)) x.forEach((v) => badKeys(v, out)); else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) { if (BAD.has(k)) out.push(k); badKeys(v, out); } return out; };
  for (const f of fs.readdirSync(path.join(PUB, 'learn', 'lv', 'teaser'))) {
    const r = await fetch(MAIN + '/learn/lv/teaser/' + f, { cache: 'no-store' }); const j = r.ok ? await r.json() : null; if (f === 'kids.json' && j) (Array.isArray(j) ? j : j.units || []).forEach((u, i, l) => { if (u.id === 'k1-hallo') l[i] = { id: u.id }; });   // the first children's unit is free for everyone
    const bk = j ? badKeys(j) : ['(no json)'];
    ok(`teaser ${f}: titles only for a visitor (no content fields), never in a shared cache`, r.status === 200 && !bk.length && /no-store|private/.test(r.headers.get('cache-control') || ''), r.status + ' ' + [...new Set(bk)].join(','));
  }
  const b = await chromium.launch(), errs = [];
  // 2. books site
  for (const [lg, vp] of [['en', { width: 1366, height: 860 }], ['ar', { width: 360, height: 780 }], ['de', { width: 820, height: 1180 }]]) {
    const c = await b.newContext({ viewport: vp }), p = await c.newPage();
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('books ' + lg + ': ' + e.message)); p.on('console', (m) => m.type() === 'error' && errs.push('books ' + lg + ': ' + m.text()));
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
    let cur = ''; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(cur + ': ' + e.message));
    p.on('console', (m) => m.type() === 'error' && !/401|Unauthorized|favicon/i.test(m.text()) && errs.push(cur + ': ' + m.text()));
    p.on('response', (r) => { const u = r.url(); if (r.status() >= 400 && u.startsWith(MAIN) && !/\/api\/(me|trial|auth)/.test(u)) bad.push(cur + ' → ' + r.status() + ' ' + u.slice(MAIN.length)); });
    for (const u of PAGES) {
      cur = u + ' @' + vp.width; const t0 = Date.now(), r = await p.goto(MAIN + u, { waitUntil: 'load' }), ms = Date.now() - t0; await p.waitForTimeout(400);
      const look = () => p.evaluate(() => ({ over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        img: [...document.images].filter((i) => i.complete && i.src && !i.naturalWidth && i.loading !== 'lazy').map((i) => i.src.slice(-40)),
        a: [...document.querySelectorAll('a[href]')].map((a) => a.href) })), st = await look().catch(async () => { await p.waitForTimeout(2500); return look(); });   // a visitor of /app/ is sent on to the sign-in page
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
  // 4. pictures and voices (public). The learning data itself is subscribers-only (checked in 1.); its pictures are public:
  //    the list comes from the deployed reading.json of this checkout, every picture must be served
  { const R = JSON.parse(fs.readFileSync(path.join(PUB, 'learn', 'reading.json'), 'utf8')), im = [...new Set(R.texts.map((t) => t.img).filter(Boolean))];
    const st = await Promise.all(im.map((i) => fetch(MAIN + '/learn/img/' + i, { method: 'HEAD' }).then((r) => r.status)));
    ok(`platform: every reading picture is served (${im.length}, ${im.filter((i) => /^gen\//.test(i)).length} drawn)`, im.length >= 40 && st.every((s) => s === 200), im.filter((_, i) => st[i] !== 200).slice(0, 4).join(',')); }
  { const pick = kinds.flatMap((v) => { const ks = V.filter((k) => k[0] === v); return [0, 1, 2, 3, 4].map((i) => ks[Math.floor(i * (ks.length - 1) / 4)]); });
    const st = await Promise.all(pick.map((k) => fetch((far(k) ? BK + '/_dabei/voice/' : MAIN + '/voice/') + k + '.mp3', { method: 'HEAD' }).then((r) => r.status + ' ' + r.headers.get('content-type'))));
    ok(`platform: recordings served as audio (${pick.length} of ${V.length}, every kind: ${kinds.join('')})`, st.every((s) => /^200 audio\/mpeg/.test(s)), st.filter((s) => !/^200 audio/.test(s)).slice(0, 3).join(','));
    const c = await b.newContext(), p = await c.newPage(); await p.goto(MAIN + '/');
    const d = await p.evaluate(async (ks) => { const ac = new OfflineAudioContext(1, 1, 22050); const out = [];
      for (const k of ks) { try { const a = await ac.decodeAudioData(await (await fetch(k)).arrayBuffer()); out.push(Math.round(a.duration * 10) / 10); } catch { out.push(0); } } return out; }, picks.map((k) => (far(k) ? BK + '/_dabei/voice/' : '/voice/') + k + '.mp3'));
    ok(`platform: recordings decode in the browser (${d.join(' s, ')} s)`, d.length === picks.length && d.every((x) => x > 0.3)); await c.close(); }
  ok('no JS errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
