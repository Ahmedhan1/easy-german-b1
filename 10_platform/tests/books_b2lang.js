// Run from 10_platform: node tests/books_b2lang.js  (books Worker on :8797 with the local data of 12_ops/check/seed_test_data.py)
// The B2 books explain their grammar in German. Each of the three explanation languages shows its own text: German the book's,
// Arabic and English the ones of 05_digital/scale/i18n. Also the chapters 13–16 of the third printed C1 book on the page of the level.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const BK = (process.env.BOOKS_BASE || process.env.BOOKS || 'http://127.0.0.1:8797').replace(/\/$/, ''), KEY = 'TEST-READ-ALLB-OOKS', I = path.resolve(__dirname, '../../05_digital/scale/i18n');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !x ? '' : ' — ' + x)); };
const texts = (lg, n) => Object.fromEntries(fs.readFileSync(path.join(I, lg, `band${n}.txt`), 'utf8').split('\n').filter((l) => l.startsWith('G ')).map((l) => { const p = l.slice(2).split(' ¦ '); return [p[0].trim(), [p[2].trim(), p[3].trim()]]; }));
(async () => {
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 1280, height: 860 } }); await c.route(/youtube\.com|ytimg\.com|youtube-nocookie\.com/, (r) => r.fulfill({ status: 204, body: '' }));
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(BK + '/'); await p.fill('#k', KEY); await p.keyboard.press('Enter'); await p.waitForSelector('.lvgrid', { timeout: 20000 });
    for (const n of [12, 13, 14, 15, 16]) {
      const en = texts('en', n), ar = texts('ar', n);
      await p.goto(`${BK}/band${n}/#k1/grammar`); await p.waitForSelector('#dabeiLang button', { timeout: 20000 });
      const read = () => p.evaluate(() => Object.fromEntries(window.BOOK.chapters.flatMap((ch) => (ch.grammar || []).map((g) => [ch.kap + ':' + g.id, [g.explanation, g.pitfall, g._fb]]))));
      const got = {};
      for (const [lg, name] of [['en', 'EN'], ['ar', 'ع'], ['de', 'DE'], ['en', 'EN']]) {
        await p.evaluate((l) => { const x = [...document.querySelectorAll('#dabeiLang button')].find((e) => (e.dataset.l || e.dataset.lang || e.lang || '').startsWith(l) || e.textContent.trim().toLowerCase().startsWith(l === 'ar' ? 'ع' : l)); x.click(); }, lg);
        await p.waitForTimeout(150); got[lg] = await read();
      }
      const k = Object.keys(got.de), same = (lg, t) => k.filter((x) => got[lg][x][0] !== t[x][0] || got[lg][x][1] !== t[x][1]);
      ok(`band ${n}: ${k.length} points, every one in English`, k.length === Object.keys(en).length && !same('en', en).length, same('en', en).slice(0, 3).join());
      ok(`band ${n}: every one in Arabic`, !same('ar', ar).length, same('ar', ar).slice(0, 3).join());
      ok(`band ${n}: German shows the book's own text, no short note`, k.every((x) => !got.de[x][2] && got.de[x][0] !== got.en[x][0] && !/[\u0600-\u06ff]/.test(got.de[x][0])));
      const shown = await p.evaluate(() => (document.querySelector('.gbox') || {}).textContent || ''); ok(`band ${n}: the page shows the English text`, shown.includes(en['1:g1'][0].slice(0, 40)), shown.slice(0, 120));
    }
    await p.goto(BK + '/c1?lang=en'); const t = await p.textContent('body'), pdf = await p.$$eval('a[href*="book-c1-"]', (x) => x.map((a) => a.getAttribute('href')));
    ok('C1: three printed books', [1, 2, 3].every((i) => pdf.some((h) => h.includes(`book-c1-${i}.pdf`))), pdf.join(' ')); ok('C1: the third book lists chapter 16', t.includes('C1.3') && t.includes('Stift oder Tastatur?'));
    ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('exception: ' + e.message.split('\n')[0], false); }
  finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
