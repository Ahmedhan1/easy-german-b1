const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.BASE || 'http://127.0.0.1:8794';
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await p.goto(base+'/test/');
    await p.evaluate(async () => {
      await DSpeak.ready;
      const button = document.createElement('button');
      button.type = 'button'; button.id = 'speech-fixture'; button.textContent = 'Play German at 0.8×';
      button.onclick = () => DSpeak.speak('Ich bin nach Berlin gefahren.', .8);
      document.querySelector('main').prepend(button);
    });
    await p.click('#speech-fixture');
    await p.waitForFunction(() => DSpeak.el.currentTime > 0);
    assert.equal(await p.evaluate(() => DSpeak.el.playbackRate), .8);
    await p.evaluate(() => DSpeak.stop());
    assert(await p.evaluate(() => DSpeak.el.paused && !DSpeak.el.getAttribute('src')));
    console.log('PASS mobile Chromium plays the local recording at 0.8× and releases it on stop');
  } finally { await b.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
