// Run from 10_platform: node tests/kursbuch.js  (see tests/README.md – books Worker on :8797 with the dabei:kb* keys of
// band 2 in the local KV and the local licence TEST-READ-ERAA-BCDE for books 1–5; 12_ops/check/full_check.sh sets this up)
// Kursbuch (licensed course book pages in every band): button in the book, units, page images behind the licence,
// answers typed in the page are kept after a reload and reach a second device, "done" counts, word → "My words",
// three languages, phone layout, no JS errors.
const { chromium } = require('playwright');
const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), KEY = process.env.BOOK_KEY || 'TEST-READ-ERAA-BCDE';
let pass = 0, fail = 0; const ok = (name, c, extra = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  const b = await chromium.launch(), errs = [];
  const login = async (vp) => {
    const c = await b.newContext({ viewport: vp }), p = await c.newPage();
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(BK + '/'); await p.fill('#k', KEY); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    return { c, p };
  };
  try {
    const { c, p } = await login({ width: 1366, height: 860 });
    await p.goto(BK + '/band2/'); await p.waitForSelector('#dabeiKb', { timeout: 15000 }).catch(() => {});
    ok('book shows the course book button', !!(await p.$('#dabeiKb')), await p.$eval('#dabeiKb', (a) => a.getAttribute('href')).catch(() => 'none'));
    await p.evaluate(() => { localStorage.removeItem('dabei-kb-2'); localStorage.removeItem('dabei-kb-2:last'); localStorage.setItem('dabei-explain', 'en'); });
    await p.goto(BK + '/band2/kursbuch'); await p.waitForSelector('.kb-page', { timeout: 15000 });
    const units = await p.$$eval('#kbSel option', (o) => o.length);
    ok('units listed', units >= 5, units + ' units');
    const imgs = await p.$$eval('.kb-img img', (a) => a.map((i) => i.getAttribute('src')));
    const st = await p.evaluate(async (u) => { const r = await fetch(u); return [r.status, r.headers.get('content-type'), (await r.arrayBuffer()).byteLength]; }, imgs[0]);
    ok('page image served (webp, behind the licence)', st[0] === 200 && st[1] === 'image/webp' && st[2] > 20000, st.join(' '));
    ok('original page shown next to the electronic page on a wide screen', await p.$eval('.kb-img', (f) => !f.hidden));
    // go to a unit with exercises and gaps
    const ids = await p.evaluate(async () => (await (await fetch('/band2/kursbuch.json')).json()).units.map((u) => u.id));
    let target = ids[0];
    for (const id of ids) { await p.goto(BK + '/band2/kursbuch#u=' + id); await p.waitForTimeout(400); if ((await p.$$('.kb-ex')).length >= 3 && (await p.$$('.kb-in')).length >= 1) { target = id; break; } }
    await p.goto(BK + '/band2/kursbuch#u=' + target); await p.reload(); await p.waitForSelector('.kb-ex');
    const nex = await p.$$eval('.kb-ex', (e) => e.length);
    ok('exercises with number and instruction', nex >= 3 && (await p.$eval('.kb-ex .kb-no', (e) => /^[A-D]\d+$/.test(e.textContent))), nex + ' exercises');
    // answer in the notes of the first exercise + done
    await p.$eval('.kb-ex .kb-notes', (d) => { d.open = true; }); await p.fill('.kb-ex .kb-notes textarea', 'Ich heiße Nour.');
    await p.check('.kb-ex .kb-done input'); await p.waitForTimeout(300);
    ok('done counter', /^1 of \d+ done$/.test(await p.$eval('#kbStat', (e) => e.textContent)), await p.$eval('#kbStat', (e) => e.textContent));
    await p.reload(); await p.waitForSelector('.kb-ex');
    ok('answer kept after reload', (await p.$eval('.kb-ex .kb-notes textarea', (t) => t.value)) === 'Ich heiße Nour.' && (await p.$eval('.kb-ex .kb-done input', (i) => i.checked)));
    await p.waitForTimeout(3500); // sync to the licence (2.5 s after the last change)
    // second device: same licence, empty browser
    const d2 = await login({ width: 1366, height: 860 });
    await d2.p.goto(BK + '/band2/kursbuch#u=' + target); await d2.p.waitForSelector('.kb-ex');
    ok('answer reaches a second device', (await d2.p.$eval('.kb-ex .kb-notes textarea', (t) => t.value)) === 'Ich heiße Nour.');
    // the book progress still works next to the course book answers
    const prog = await d2.p.evaluate(async () => (await (await fetch('/api/progress?band=2')).json()).data);
    ok('answers stored inside the band progress (field kb)', prog && prog.kb && Object.keys(prog.kb.a || {}).length >= 1);
    // gap fields typed directly in the text
    const nIn = await p.$$eval('.kb-in', (e) => e.length);
    ok('gap fields in the text', nIn >= 1, nIn + ' fields');
    // word -> My words
    await p.evaluate(() => { const s = document.querySelector('.kb-line span'); const r = document.createRange(); const tn = s.firstChild; const w = tn.textContent.match(/[A-Za-zÄÖÜäöüß]{3,}/); r.setStart(tn, w.index); r.setEnd(tn, w.index + w[0].length); getSelection().removeAllRanges(); getSelection().addRange(r); document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true })); });
    await p.waitForSelector('.kb-pop:not([hidden])');
    const word = await p.$eval('.kb-pop b', (e) => e.textContent);
    await p.click('.kb-pop button:last-child'); await p.waitForTimeout(1500);
    const W = await p.evaluate(async () => (await (await fetch('/api/words')).json()).data);
    ok('selected word saved to My words', !!(W && W.w && W.w['kb:' + word.toLowerCase()]), word);
    // languages
    await p.click('.kb-lg button:nth-child(2)'); await p.waitForTimeout(400);
    ok('Arabic interface', (await p.$eval('.kb-back', (e) => e.textContent)).includes('العودة'));
    await p.click('.kb-lg button:nth-child(3)'); await p.waitForTimeout(400);
    ok('German interface', (await p.$eval('.kb-back', (e) => e.textContent)).includes('Zurück'));
    // licence
    const lic = await p.evaluate(async () => [(await fetch('/band6/kursbuch.json')).status, (await fetch('/band2/kb/A1/p999.webp')).status, (await fetch('/band2/kb/A1/p012.webp')).status]);
    ok('other bands and pages of other bands are refused', lic[0] === 403 && lic[1] === 404 && lic[2] === 404, lic.join(' '));
    const anon = await b.newContext(); const ap = await anon.newPage(); const r = await ap.goto(BK + '/band2/kursbuch.json');
    ok('logged-out visitors get nothing', r.url().replace(/\/$/, '') === BK && !(await ap.content()).includes('"units"'), r.url());
    // the publisher's recordings: a player at the exercise, served with ranges, only for tracks of this band
    const au = await p.evaluate(async () => {
      const d = await (await fetch('/band2/kursbuch.json')).json(); let x = null;
      d.units.forEach((u) => u.pages.forEach((pg) => pg.els.forEach((e) => { if (!x && e.aud) x = [u.id, u.book, e.aud]; })));
      if (!x) return null;
      const r = await fetch('/band2/kba/' + x[1] + '/' + x[2] + '.mp3', { headers: { Range: 'bytes=0-99' } });
      const f = await fetch('/band2/kba/A2/1.02.mp3');
      // KB-02: an ETag and revalidation instead of a day-long cache (a replaced recording keeps its track number)
      const u = '/band2/kba/' + x[1] + '/' + x[2] + '.mp3', full = await fetch(u, { cache: 'no-store' }), et = full.headers.get('etag'), cc = full.headers.get('cache-control');
      const again = et ? await fetch(u, { cache: 'no-store', headers: { 'If-None-Match': et } }) : null;
      window.__kbEtag = [et, cc, again && again.status];
      return [x[0], r.status, r.headers.get('content-type'), (await r.arrayBuffer()).byteLength, f.status];
    });
    const kbE = await p.evaluate(() => window.__kbEtag || []);
    ok('course audio: ETag + no-cache, unchanged recording answers 304 (KB-02)', !!kbE[0] && /no-cache/.test(kbE[1] || '') && kbE[2] === 304, JSON.stringify(kbE));
    ok('a band 2 exercise has its recording', !!au, String(au));
    if (au) {
      ok('recording streams in ranges, foreign tracks refused', au[1] === 206 && au[2] === 'audio/mpeg' && au[3] === 100 && au[4] === 404, au.join(' '));
      await p.goto(BK + '/band2/kursbuch#u=' + au[0]); await p.reload(); await p.waitForSelector('.kb-ex');
      ok('player shown under the exercise', (await p.$$('.kb-ex .kb-aud audio')).length >= 1);
    }
    // the publisher's answer key: folded at the end of the exercise, opens on a click
    const kn = await p.$$eval('.kb-ex .kb-key', (a) => a.length);
    ok('solutions at the exercises', kn >= 3, kn + ' solutions');
    if (kn) {
      ok('solution folded until asked', await p.$eval('.kb-ex .kb-key', (d) => !d.open));
      await p.$eval('.kb-ex .kb-key', (d) => { d.open = true; });
      ok('solution text shown', (await p.$eval('.kb-ex .kb-key .kb-key-t', (d) => d.innerText.trim().length)) > 3);
    }
    // the publisher's free online exercises of the Kapitel
    const web = await p.$$eval('.kb-web a', (a) => a.map((x) => x.href));
    ok('online exercises of the Kapitel linked', web.length >= 3 && web.every((h) => h.startsWith('https://www.schubert-verlag.de/aufgaben/')), web.length + ' links');
    // phone
    const m = await login({ width: 360, height: 780 });
    await m.p.goto(BK + '/band2/kursbuch#u=' + target); await m.p.waitForSelector('.kb-ex');
    ok('phone: no sideways scrolling', (await m.p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 1);
    ok('phone: original page hidden until asked', await m.p.$eval('.kb-img', (f) => f.hidden));
    await m.p.click('.kb-tg'); ok('phone: original page opens', await m.p.$eval('.kb-img', (f) => !f.hidden));
  } catch (e) { ok('no crash', false, e.message.slice(0, 200)); }
  ok('no JS errors', errs.length === 0, errs.join(' | ').slice(0, 300));
  console.log(`${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0);
})();
