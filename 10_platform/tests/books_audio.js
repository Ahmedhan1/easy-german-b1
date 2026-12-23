// Recordings in the course books: text in step with the voice, tap a sentence, repeat, back 5 s, play buttons on the page, one voice at a time.
// Own synthetic book (tone + invented sentences, all in memory): no server and no paid content needed.  node tests/books_audio.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const RD = path.join(__dirname, '../../05_digital/scale/reader/');
let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' - ' + x)); };
function tone(sec) {   // mono 8 kHz 16-bit WAV
  const n = sec * 8000, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(6000 * Math.sin(i * 0.23)), 44 + i * 2);
  return b;
}
(async () => {
  const buf = tone(12), svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="1550"><rect width="1100" height="1550" fill="#eee"/></svg>';
  const cu = [[0.5, 2, 'Guten Tag.'], [2.4, 4, 'Wie heißen Sie?'], [4.5, 7, 'Ich heiße Maria.'], [8, 11, 'Auf Wiedersehen.']];
  const D = { lib: 'a1', units: [
    { id: 'X-001', book: 'X', bt: 'Testbuch', k: 1, teil: '-', title: 'Start', cu: { '1.01': cu, '1.02': cu }, cup: ['1.02'], own: ['1.02'], pages: [
      { n: 1, p: 1, els: [], aud: ['1.01', '1.02'], at: { '1.01': [10, 30], '1.02': [10, 31] } }, { n: 2, p: 2, els: [], aud: ['1.04', '1.05'], at: { '1.01': [50, 50], '1.04': [60, 60], '1.05': [60, 60] } }] },
    { id: 'X-002', book: 'X', bt: 'Testbuch', k: 2, teil: '-', title: 'Weiter', pages: [{ n: 3, p: 3, els: [], aud: ['1.03'] }] }] };
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
  for (const [tag, vp, lang] of [['desktop', { width: 1280, height: 900 }, 'de'], ['phone', { width: 360, height: 740 }, 'ar']]) {
    const c = await b.newContext({ viewport: vp, hasTouch: tag === 'phone' }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    p.setDefaultTimeout(8000);
    await c.addInitScript((l) => localStorage.setItem('dabei-explain', l), lang);
    await p.route('**/*', (r) => {
      const u = new URL(r.request().url()).pathname;
      if (u === '/band101/kursbuch') return r.fulfill({ contentType: 'text/html', body: '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><link rel=stylesheet href=/kb.css><body data-band=101><div id=kb></div><script src=/kb.js></script>' });
      if (u === '/kb.css' || u === '/kb.js') return r.fulfill({ body: fs.readFileSync(RD + 'kursbuch' + u.slice(3)), contentType: u.endsWith('css') ? 'text/css' : 'text/javascript' });
      if (u.endsWith('kursbuch.json')) return r.fulfill({ json: D });
      if (u.endsWith('.webp')) return r.fulfill({ body: svg, contentType: 'image/svg+xml' });
      if (u.endsWith('.mp3')) {
        const m = (r.request().headers().range || 'bytes=0-').match(/=(\d+)-(\d*)/), a = +m[1], z = m[2] ? +m[2] : buf.length - 1;
        return r.fulfill({ status: 206, body: buf.subarray(a, z + 1), headers: { 'Content-Type': 'audio/wav', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${z}/${buf.length}` } });
      }
      return r.fulfill({ status: 404, body: '' });
    });
    await p.goto('http://books.test/band101/kursbuch'); await p.waitForSelector('.kb-aud');
    const cur = (i = 0) => p.$$eval('.kb-aud audio', (a, i) => [a[i].currentTime, a[i].paused], i), line = () => p.$eval('.kb-cues', (x) => (x.querySelector('.on span') || {}).textContent);
    ok(`${tag}: the text is closed until the learner opens it`, !(await p.$eval('.kb-tx', (d) => d.open)));
    ok(`${tag}: play buttons on the page, also where the track is printed again`, (await p.$$('.kb-pin')).length === 4);
ok(`${tag}: a printed range is one button`, (await p.$$eval('.kb-pin', (x) => x.filter((e) => /1\.04–1\.05/.test(e.title)).length)) === 1);
    ok(`${tag}: neighbouring buttons do not cover each other`, await p.evaluate(() => { const r = [...document.querySelectorAll('.kb-pin')].slice(0, 2).map((e) => e.getBoundingClientRect()).sort((a, b) => a.top - b.top); return r[1].top >= r[0].bottom - 0.5; }));
    await p.click('.kb-tx summary');
    ok(`${tag}: recognised text is marked, the publisher's is not`, await p.$$eval('.kb-cue-h', (x) => /erkannt|آليًا/.test(x[0].textContent) && !/erkannt|آليًا/.test(x[1].textContent)));
    ok(`${tag}: our own recording is named as such, the publisher's is not`, await p.$$eval('.kb-cue-h', (x) => !/dabei Deutsch/.test(x[0].textContent) && /dabei Deutsch/.test(x[1].textContent)));
    await p.click('.kb-cue >> nth=2'); await p.waitForTimeout(500); let [t, z] = await cur();
    ok(`${tag}: tap a sentence and it plays from its second`, !z && t > 4.4 && t < 6 && (await line()) === 'Ich heiße Maria.', [t, z, await line()]);
    const seen = await p.evaluate(async () => {
      const a = document.querySelector('.kb-aud audio'), out = []; a.currentTime = 0; let last; const T = performance.now();
      while (performance.now() - T < 5200) { const l = (document.querySelector('.kb-cues .on span') || {}).textContent; if (l !== last) { out.push([l, a.currentTime]); last = l; } await new Promise((r) => requestAnimationFrame(r)); }
      return out;
    });
    const at = (s) => (seen.find((x) => x[0] === s && x[1] > 0.3) || [0, -9])[1];
    ok(`${tag}: the marked sentence changes within 0.15 s of its time`, Math.abs(at('Guten Tag.') - 0.45) < 0.15 && Math.abs(at('Wie heißen Sie?') - 2.35) < 0.15 && Math.abs(at('Ich heiße Maria.') - 4.45) < 0.15, JSON.stringify(seen));
    await p.click('.kb-rep'); await p.click('.kb-cue >> nth=1'); await p.waitForTimeout(2600); [t, z] = await cur();
    ok(`${tag}: repeat keeps playing the same sentence`, !z && t > 2.2 && t < 4.3, t); await p.click('.kb-rep');
    ok(`${tag}: bar with pause while a recording plays`, await p.isVisible('.kb-now'));
    await p.locator('.kb-pin').nth(1).evaluate((x) => x.scrollIntoView({ block: 'center' }));
    await p.locator('.kb-pin').nth(1).click(); await p.waitForTimeout(400);
    ok(`${tag}: a button on the page plays its track and stops the other one`, (await cur(0))[1] === true && (await cur(1))[1] === false);
    await p.click('.kb-now-p'); await p.waitForTimeout(150); ok(`${tag}: pause in the bar`, (await cur(1))[1] === true);
    ok(`${tag}: no sideways scrolling`, await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    const rg = p.locator('.kb-pin[title*="1.04–1.05"]'); await rg.click(); await p.waitForTimeout(300);
    await p.$$eval('.kb-aud audio', (a) => { a[2].currentTime = 11.7; }); await p.waitForTimeout(1200);
    ok(`${tag}: a range plays one track after the other`, (await cur(2))[1] === true && (await cur(3))[1] === false, [await cur(2), await cur(3)]);
    await p.evaluate(() => { location.hash = 'u=X-002'; }); await p.waitForTimeout(300);
    ok(`${tag}: next unit: bar gone, a track without text still has its player`, !(await p.isVisible('.kb-now')) && (await p.$$('.kb-aud audio')).length === 1);
    ok(`${tag}: no JS errors`, !errs.length, errs.join()); await c.close();
  }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
