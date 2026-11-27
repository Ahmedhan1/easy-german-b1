// Smoke test for an interactive edition: node webtest.js <edition_dir> <screenshot_dir>
// Visits every tab of every chapter on desktop + phone, answers and checks all exercises, tests flashcards; reports JS errors.
const { chromium } = require('playwright');
(async () => {
  const dir = process.argv[2], out = process.argv[3], shots = process.argv[4] !== 'noshots';
  const b = await chromium.launch(); const errs = [];
  for (const vp of [{ width: 1366, height: 900, n: 'desk' }, { width: 390, height: 844, n: 'mob' }]) {
    const p = await b.newPage({ viewport: vp });
    p.on('pageerror', e => errs.push(vp.n + ' ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/youtube|ERR_|net::/.test(m.text())) errs.push(vp.n + ' console ' + m.text()); });
    await p.goto('file://' + dir + '/index.html'); await p.waitForTimeout(400);
    if (shots) await p.screenshot({ path: `${out}/w_${vp.n}_home.png` });
    const kaps = await p.evaluate(() => window.BOOK.chapters.map(c => c.kap));
    let checked = 0;
    for (const kap of kaps) {
      for (const t of ['start', 'video', 'words', 'grammar', 'practice', 'speak']) {
        await p.goto(`file://${dir}/index.html#k${kap}/${t}`); await p.waitForTimeout(120);
        if (t === 'practice' || t === 'video') {
          await p.$$eval('.ex .opts', gs => gs.forEach(g => g.querySelector('.opt').click()));
          await p.$$eval('input.gap', is => is.forEach(i => i.value = 'x'));
          for (const bt of await p.$$('.ex .check')) { await bt.click(); checked++; }
        }
        if (shots && kap === kaps[0]) await p.screenshot({ path: `${out}/w_${vp.n}_${t}.png` });
      }
    }
    await p.goto(`file://${dir}/index.html#k${kaps[0]}/words`); await p.click('#saveAll');
    await p.goto(`file://${dir}/index.html#flash`); await p.waitForTimeout(200); await p.click('#flip'); await p.click('#good');
    if (shots) await p.screenshot({ path: `${out}/w_${vp.n}_flash.png` });
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    console.log(vp.n, 'chapters', kaps.length, 'exercise checks', checked, 'horizontal overflow', overflow);
  }
  console.log('ERRORS:', errs.length ? '\n' + errs.join('\n') : 'none'); await b.close();
})();
