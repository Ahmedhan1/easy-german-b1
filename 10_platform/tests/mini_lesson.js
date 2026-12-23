// Local Pages only. Exercise the public listening sample in three languages.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.BASE || 'http://127.0.0.1:8788';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
(async () => {
  const b = await chromium.launch();
  try {
    const errors = [];
    for (const [lang, width] of [['ar',390],['de',360],['en',1366]]) {
      const p = await b.newPage({ viewport: { width, height: 854 }, locale: lang });
      p.on('pageerror', e => errors.push(e.message));
      const voices = [];
      p.on('request', r => { if (r.url().includes('/voice/')) voices.push(r.url()); });
      await p.goto(base + '/?lang=' + lang);
      assert.equal(voices.length, 0);
      const seen = new Set();
      for (let n=0; n<3; n++) {
        seen.add(await p.innerText('#sampleText'));
        await p.click('#samplePlay');
        await p.waitForFunction(() => parseFloat(document.querySelector('#sampleProgress').style.width) > 0);
        await p.click('#sampleNext');
        assert.equal(await p.getAttribute('#samplePlay','aria-pressed'), 'false');
      }
      assert.equal(seen.size, 3);
      assert.equal(new Set(voices).size, 3);
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      if (process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+'/home-'+lang+'-'+width+'.png'});
      await p.close();
      console.log('PASS', lang, 'three recordings, deferred loads, playback, stop and screen width');
    }
    assert.deepEqual(errors,[]);
  } finally { await b.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
