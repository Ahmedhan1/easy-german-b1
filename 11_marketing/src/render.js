// Renders every design listed in jobs.json to a PNG of its exact pixel size.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const HERE = __dirname, ROOT = path.dirname(HERE);
(async () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(HERE, 'jobs.json'), 'utf8'));
  const only = process.argv[2];
  const b = await chromium.launch();
  for (const j of jobs) {
    if (only && !j.name.includes(only)) continue;
    const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
    await p.goto('file://' + path.join(HERE, 'html', j.name + '.html'));
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const overflow = await p.evaluate(() => [...document.querySelectorAll('.wrap > *')].some((e) => e.getBoundingClientRect().bottom > innerHeight + 1));
    await p.screenshot({ path: path.join(ROOT, j.out, j.name + '.png') });
    console.log(j.out + '/' + j.name + '.png', j.w + 'x' + j.h, overflow ? 'OVERFLOW!' : 'ok');
    await p.close();
  }
  await b.close();
})();
