const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.BASE || 'http://127.0.0.1:8788';
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    // the audio element is not in the page: remember what is played
    await p.addInitScript(() => { const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.playedAudio = this; return play.call(this); }; });
    await p.goto(base+'/aussprache/');
    const slow = 'summary + .xpb [data-slow]', part = slow.replace('slow', 'say');
    await p.click(slow);
    await p.waitForFunction(() => window.playedAudio?.currentTime > 0);
    assert.equal(await p.evaluate(() => playedAudio.playbackRate), .7);   // recordings are never slower than 0.7×
    const before = await p.evaluate(() => playedAudio.src);
    await p.click(part);   // another one stops it
    await p.waitForFunction((src) => playedAudio.src !== src && playedAudio.currentTime > 0, before);
    assert.equal(await p.evaluate(() => playedAudio.playbackRate), .9);
    console.log('PASS mobile Chromium plays a slow recording and replaces it by the next one');
  } finally { await b.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
