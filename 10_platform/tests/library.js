// Run from 10_platform: node tests/library.js  (books Worker on :8797 with the local data of 12_ops/check/seed_library.py:
// bands 101 and 103 and the local licence TEST-LIBR-ARYA-BCDE, which owns band 1 (A1) only)
// Library books (bands 101+): listed on the level page, open with any book of the same level and closed for other levels,
// original pages behind the licence, the publisher's tracks on their page (with speed), done + notes kept and counted, phone layout.
const { chromium } = require('playwright');
const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), KEY = process.env.LIB_KEY || 'TEST-LIBR-ARYA-BCDE';
let pass = 0, fail = 0; const ok = (name, c, extra = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage();
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(BK + '/'); await p.fill('#k', KEY); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    await p.goto(BK + '/a1');
    const libs = await p.$$eval('a[data-lib]', (a) => a.map((x) => [x.dataset.lib, x.getAttribute('href'), x.className]));
    ok('A1 page lists the A1 library books, open', libs.length === 3 && libs.every((l) => l[1] === `/band${l[0]}/` && !/lock/.test(l[2])), JSON.stringify(libs));
    await p.goto(BK + '/a2');
    const l2 = await p.$$eval('a[data-lib]', (a) => a.map((x) => x.className));
    ok('A2 library books shown locked for an A1 licence', l2.length === 3 && l2.every((x) => /lock/.test(x)));
    // publishers: every book under its own publisher with its real cover; Easy German never mixed in
    await p.goto(BK + '/');
    const pubs = await p.$$eval('.pubgrid a.pub', (a) => a.map((x) => [x.getAttribute('href'), x.querySelector('b').textContent]));
    ok('library home lists the publishers (Schubert, Klett, Hueber, Cornelsen)', pubs.length === 4 && ['schubert', 'klett', 'hueber', 'cornelsen'].every((id) => pubs.some((x) => x[0] === '/verlag/' + id)), JSON.stringify(pubs));
    const want = { klett: ['NW-A1', 'NWU-A1', 'NW-A2', 'NWU-A2'], hueber: ['FIT-A1', 'ZB1', 'MIB-P'], cornelsen: ['PT-A2'], schubert: ['BEG-A1', 'BEG-A2', 'BEG-B1', 'ERK-B2', 'SP-B1', 'SP-B2'] };
    for (const [id, codes] of Object.entries(want)) {
      await p.goto(BK + '/verlag/' + id); await p.waitForLoadState('load');
      const cv = await p.$$eval('.grid a.bk img', (im) => im.map((i) => [i.getAttribute('src').match(/covers\/(.+)\.webp/)?.[1], i.complete && i.naturalWidth > 100]));
      const txt = await p.textContent('main');
      ok(`${id}: its own books with real covers (${codes.join(', ')}), no Easy German`, cv.length === codes.length && codes.every((c) => cv.some((x) => x[0] === c && x[1])) && !/Easy German/i.test(txt), JSON.stringify(cv));
    }
    const bk = await p.goto(BK + '/buch/beg-a1'); 
    ok('Begegnungen A1+ has its own book page (Schubert, real cover)', bk.status() === 200 && /Begegnungen A1\+/.test(await p.textContent('h1')) && /Schubert/.test(await p.textContent('main')));
    ok('a library book link goes to its pages', (await p.goto(BK + '/buch/nw-a1')).url().endsWith('/band101/'));
    const st = await p.evaluate(async () => [(await fetch('/band104/')).status, (await fetch('/band104/kursbuch.json')).status, (await fetch('/api/progress?band=104')).status, (await fetch('/api/progress?band=101')).status]);
    ok('other level closed (book, data, progress), own level open', st[0] === 403 && st[1] === 403 && st[2] === 403 && st[3] === 200, st.join(' '));
    await p.evaluate(() => { localStorage.removeItem('dabei-kb-101'); localStorage.removeItem('dabei-kb-101:last'); localStorage.setItem('dabei-explain', 'ar'); });
    await p.goto(BK + '/band101/'); await p.waitForSelector('.kb-lib', { timeout: 15000 });
    ok('book opens in the page reader', (await p.$$eval('#kbSel option', (o) => o.length)) >= 15);
    ok('back link goes to the level page', (await p.$eval('.kb-back', (a) => a.getAttribute('href'))) === '/a1');
    const img = await p.$eval('.kb-lib img', (i) => i.getAttribute('src'));
    const is = await p.evaluate(async (u) => { const r = await fetch(u); return [r.status, r.headers.get('content-type'), (await r.arrayBuffer()).byteLength]; }, img);
    ok('original page image served (webp)', is[0] === 200 && is[1] === 'image/webp' && is[2] > 15000, is.join(' '));
    // a unit with the publisher's tracks
    const D = await p.evaluate(async () => (await fetch('/band101/kursbuch.json')).json());
    ok('band marked as library book of A1', D.lib === 'a1');
    const first = D.units.find((x) => x.k === 1), firstTr = first.pages.flatMap((pg) => pg.aud || []);
    ok('the first tracks lie in chapter 1', firstTr.includes('1.02'), firstTr.slice(0, 4).join(','));
    const u = D.units.find((x) => x.pages.some((pg) => (pg.aud || []).length));
    await p.goto(BK + '/band101/kursbuch#u=' + u.id); await p.waitForSelector('.kb-lib');
    await p.$$eval('.kb-lib details.kb-more', (ds) => ds.forEach((d) => { d.open = true; })); await p.waitForSelector('.kb-lib .kb-aud audio');
    const src = await p.$eval('.kb-lib .kb-aud audio', (a) => a.getAttribute('src'));
    const as = await p.evaluate(async (s) => { const r = await fetch(s, { headers: { Range: 'bytes=0-99' } }); return [r.status, r.headers.get('content-type')]; }, src);
    ok('track on its page plays (range request)', as[0] === 206 && as[1] === 'audio/mpeg', src + ' ' + as.join(' '));
    { const sp = p.locator('.kb-lib .kb-aud-s', { hasText: '×' }).first(); await sp.click(); ok('speed button', /0\.8×/.test(await sp.textContent())); }
    const bad = await p.evaluate(async () => (await fetch('/band101/kba/NW-A1/9.99.mp3')).status);
    ok('tracks outside this book are refused', bad === 404);
    // done + notes
    await p.check('.kb-lib .kb-done input'); await p.$eval('.kb-lib .kb-notes', (d) => { d.open = true; }); await p.fill('.kb-lib .kb-notes textarea', 'Seite gelesen');
    await p.waitForTimeout(300);
    const stat = await p.$eval('#kbStat', (e) => e.textContent);
    ok('done counter counts pages', /^1 /.test(stat), stat);
    await p.waitForTimeout(3500); await p.reload(); await p.waitForSelector('.kb-lib');
    ok('done and notes kept after a reload', await p.$eval('.kb-lib .kb-done input', (e) => e.checked) && (await p.$eval('.kb-lib .kb-notes textarea', (t) => t.value)) === 'Seite gelesen');
    const srv = await p.evaluate(async () => (await (await fetch('/api/progress?band=101')).json()));
    ok('progress synced with the licence', JSON.stringify(srv).includes('Seite gelesen'));
    ok('no horizontal overflow on a phone', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    // Fit A1 prints no track numbers: its 73 tracks stand on the pages of their exercises
    const D3 = await p.evaluate(() => fetch('/band103/kursbuch.json').then((r) => (r.ok ? r.json() : null)));
    ok('book without printed track numbers has its tracks on the pages', !!D3 && D3.units.reduce((n, x) => n + x.pages.reduce((m, pg) => m + (pg.aud || []).length, 0), 0) === 73);
    await c.close();
  } catch (e) { ok('run', false, e.message); }
  ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
