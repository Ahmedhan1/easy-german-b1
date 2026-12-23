// Public pages on a phone (Pixel 7): recovery fixes PQ-11 (offer bar) and PQ-12 (link to the English twin).
// Run from 10_platform (site on :8788, offer active in the local settings).
// PQ-11: the offer bar sits above the header on every page (pages without <main> used to move it under the header),
//        and its icon stays on the text's line (in English and German the icon stood alone on a first line).
// PQ-12: the breadcrumb link to the page in another language never breaks across lines.
const { chromium, devices } = require('playwright');
const L = (process.env.BASE || 'http://127.0.0.1:8788').replace(/\/$/, ''), SH = process.env.SHOTS;
const PAGES = ['/', '/shop/', '/trial/', '/test/', '/contact', '/courses/a1/', '/learn-german-from-zero/', '/goethe-telc/', '/guide/german-job-ads/'];
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch(), errs = [];
  try {
    for (const lg of ['ar', 'en', 'de']) {
      const c = await b.newContext({ ...devices['Pixel 7'], locale: lg });
      await c.addInitScript((lg) => { try { localStorage.setItem('dd_lang', lg); } catch {} }, lg);
      const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(`${lg} ${p.url()}: ${e.message}`));
      for (const u of PAGES) {
        await p.goto(L + u + '?lang=' + lg, { waitUntil: 'load' });
        await p.waitForFunction(() => { const f = document.querySelector('#flash'); return f && !f.classList.contains('pending'); }, null, { timeout: 15000 });
        const m = await p.evaluate(() => {
          const f = document.querySelector('#flash'), h = document.querySelector('header.top');
          const lines = (e) => { const rg = document.createRange(); rg.selectNodeContents(e); return [...new Set([...rg.getClientRects()].filter((r) => r.width).map((r) => Math.round(r.top)))]; };
          const r = { on: !!f && !f.classList.contains('hide') && f.getBoundingClientRect().height > 0 };
          if (r.on) {
            const fr = f.getBoundingClientRect(), hr = h.getBoundingClientRect(), ic = f.querySelector('svg.ic'), tx = f.querySelector('span:not(.cd)');
            const ir = ic.getBoundingClientRect(), tl = lines(tx), tr = tx.getBoundingClientRect();
            r.above = fr.bottom <= hr.top + 0.5 && fr.top >= -0.5; r.barH = Math.round(fr.height); r.textLines = tl.length;
            r.iconOnTextLine = ir.bottom > tr.top && ir.top < tr.top + 30;   // the icon overlaps the first text line vertically
          }
          const a = document.querySelector('.crumb a[hreflang]');
          r.twin = a ? { text: a.textContent.trim(), lines: lines(a).length } : null;
          return r;
        });
        const tag = `${lg} ${u}`;
        ok(`${tag}: offer bar shown`, m.on);
        if (m.on) {
          ok(`${tag}: offer bar above the header (PQ-11)`, m.above, JSON.stringify(m));
          ok(`${tag}: offer icon on the text's line, bar not taller than its text needs (PQ-11)`, m.iconOnTextLine && m.barH <= 16 + 24 * m.textLines + 2, JSON.stringify(m));
        }
        if (m.twin) ok(`${tag}: link «${m.twin.text}» on one line (PQ-12)`, m.twin.lines === 1, JSON.stringify(m.twin));
        if (SH && (u === '/' || u === '/learn-german-from-zero/')) await p.screenshot({ path: `${SH}/public_${lg}${u.replace(/\//g, '_')}.png` });
      }
      await c.close();
    }
    ok('no script errors', !errs.length, errs.slice(0, 3).join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
