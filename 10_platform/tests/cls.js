// Run from 10_platform: node tests/cls.js  (site on :8788)
// Layout shift (CLS) of the public pages on a first visit (empty browser storage), phone and desktop (PERF-01/02/03).
// Before the fix (production Lighthouse, desktop): shop 0.396, test 0.252, account 0.133; locally shop 0.57.
// The offer bar, the footer, the shop's price, pills and grids keep their space while the page loads.
// Threshold: 0.1 = the «good» limit of Core Web Vitals.
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch();
  try {
    for (const vp of [{ width: 390, height: 844, isMobile: true, tag: 'phone' }, { width: 1366, height: 900, isMobile: false, tag: 'desktop' }]) {
      for (const [u, lang] of [['/', 'ar'], ['/grammar/a1-artikel/', 'ar'], ['/en/', 'en'], ['/exam/goethe-b1/', 'ar'], ['/shop/', 'ar'], ['/shop/?lang=en', 'en'], ['/test/', 'ar'], ['/account/', 'ar'], ['/account/?lang=de', 'de']]) {
        const c = await b.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile }), p = await c.newPage();
        await p.addInitScript(() => { window.__ls = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__ls.push({ v: e.value, src: (e.sources || []).map((s) => (s.node && s.node.tagName ? s.node.tagName.toLowerCase() + (s.node.id ? '#' + s.node.id : '') : '?')).join(',') }); }).observe({ type: 'layout-shift', buffered: true }); });
        await p.goto(L + u, { waitUntil: 'load' }); await p.waitForTimeout(3000);
        const ls = await p.evaluate(() => window.__ls), cls = ls.reduce((s, x) => s + x.v, 0);
        ok(`${vp.tag} ${u}: layout shift ${cls.toFixed(3)} < 0.1`, cls < 0.1, ls.filter((x) => x.v > 0.01).map((x) => x.v.toFixed(3) + ' ' + x.src).join(' | '));
        await c.close();
      }
    }
    // slow script (CI runners, slow phones): the header comes from site.js after the page has painted. The content must not
    // jump down when it arrives (an element that was below the screen has an empty previousRect: it came up into view, it did not jump down) (CI: desktop /test/ 0.134 = main#app 0 → 112 px + late fonts). site.js held back 800 ms.
    for (const [u, lang] of [['/test/', 'ar'], ['/test/', 'en']]) {
      const c = await b.newContext({ viewport: { width: 1366, height: 900 } }), p = await c.newPage();
      await p.route(/\/assets\/site\.js|\/build\/main/, async (r) => { await new Promise((z) => setTimeout(z, 800)); r.continue(); });
      await p.addInitScript((lg) => { localStorage.setItem('dd_lang', lg); window.__mv = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) for (const s of e.sources || []) if (s.previousRect.height && s.currentRect.y - s.previousRect.y > 40) window.__mv.push((s.node && s.node.tagName ? s.node.tagName.toLowerCase() + (s.node.id ? '#' + s.node.id : '') : '?') + ' ' + Math.round(s.previousRect.y) + '→' + Math.round(s.currentRect.y)); }).observe({ type: 'layout-shift', buffered: true }); }, lang);
      await p.goto(L + u, { waitUntil: 'load' }); await p.waitForSelector('header'); await p.waitForTimeout(1500);
      const mv = await p.evaluate(() => window.__mv);
      ok(`slow script ${u} (${lang}): nothing jumps down when the header arrives`, !mv.length, mv.join(' | '));
      await c.close();
    }
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
