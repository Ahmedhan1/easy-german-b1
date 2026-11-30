// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/langsw.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
const { chromium, devices } = require('playwright');
const L = (process.env.BASE || 'http://127.0.0.1:8788');
(async () => {
  const b = await chromium.launch(); const res = [];
  for (const [dn, dev] of [['desktop', { viewport: { width: 1366, height: 860 } }], ['mobile', devices['iPhone 13']]]) {
    const c = await b.newContext({ ...dev }); const p = await c.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('dd_test_skip', '1'); sessionStorage.setItem('dd_wl', '1'); } catch {} });
    const sw = async (l) => { await p.click('#langsw > button'); await p.click(`#langsw a[data-l=${l}]`); await p.waitForLoadState('load'); await p.waitForTimeout(600); };
    const st = () => p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, nav: (document.querySelector('#mainnav a') || {}).textContent, h1: (document.querySelector('h1') || {}).textContent?.slice(0, 25) }));
    for (const url of ['/', '/#packages', '/test/', '/contact']) {
      await p.goto(L + url); await p.waitForTimeout(500);
      for (const l of ['en', 'de', 'ar']) { await sw(l); const s = await st(); res.push(`${dn} ${url} -> ${l}: ${s.lang === l && s.dir === (l === 'ar' ? 'rtl' : 'ltr') ? 'OK' : 'FAIL'} (${s.lang}/${s.dir} "${s.nav}" "${s.h1}")`); }
    }
    // back button after switching on another page
    await p.goto(L + '/'); await p.waitForTimeout(400); await p.goto(L + '/contact'); await p.waitForTimeout(400); await sw('de'); await p.goBack(); await p.waitForTimeout(1200);
    const s = await st(); res.push(`${dn} back to / after switching on /contact: ${s.lang === 'de' ? 'OK' : 'FAIL'} (${s.lang})`);
    await c.close();
  }
  console.log(res.join('\n')); await b.close();
})();
