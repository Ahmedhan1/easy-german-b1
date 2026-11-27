// End-to-end test of the licence server: node licencetest.js <baseUrl> <key> <screenshotDir>
// 4 separate browser profiles = 4 devices. Expect: 3 activate, the 4th is refused; book loads; YouTube iframe gets an origin.
const { chromium } = require('playwright');
(async () => {
  const [base, key, out] = process.argv.slice(2);
  const b = await chromium.launch(); const res = [];
  const devices = [{ n: 'Laptop', vp: { width: 1366, height: 860 } }, { n: 'PC', vp: { width: 1920, height: 1000 } }, { n: 'Tablet', vp: { width: 820, height: 1180 }, ua: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' }, { n: 'Friend', vp: { width: 1280, height: 800 } }];
  for (const [i, d] of devices.entries()) {
    const ctx = await b.newContext({ viewport: d.vp, userAgent: d.ua }); const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '/'); await p.fill('#k', key); await p.click('button'); await p.waitForTimeout(800);
    const msg = await p.textContent('#m').catch(() => '');
    const inLib = await p.$('.bk') !== null;
    res.push(`${d.n}: ${inLib ? 'ACTIVATED' : 'REFUSED – ' + msg.slice(0, 90)}`);
    if (i === 0 && inLib) {
      await p.screenshot({ path: out + '/lic_library.png' });
      await p.click('.bk'); await p.waitForTimeout(800);
      const lic = await p.textContent('.licensee').catch(() => 'none');
      await p.goto(base + '/band1/index.html#k1/video'); await p.waitForTimeout(500);
      await p.click('#playBtn'); await p.waitForTimeout(6000);
      const src = await p.$eval('#ytHost iframe', f => f.src).catch(() => 'no iframe');
      res.push(`  licensee banner: ${lic}`); res.push(`  youtube iframe: ${src.slice(0, 120)}`);
      await p.screenshot({ path: out + '/lic_video.png' });
      const b3 = await p.goto(base + '/band3/index.html'); res.push(`  book not in licence (band3): HTTP ${b3.status()}`);
    }
    if (errs.length) res.push('  JS errors: ' + errs.join(' | '));
    await ctx.close();
  }
  console.log(res.join('\n')); await b.close();
})();
