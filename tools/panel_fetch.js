// Run on a GitHub Actions runner: node tools/panel_fetch.js [limit]
// Same method as the Cloudflare route: a normal browser opens each watch page and reads the public transcript panel.
// Sequential, one browser, pauses between videos, resumable (skips videos that already have <id>.panel.json). No cookies.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'); const OUT = path.join(ROOT, '01_sources/captions_raw');
const vids = JSON.parse(fs.readFileSync(path.join(ROOT, '01_sources/playlist_metadata/playlist.json'))).videos;
const limit = +(process.argv[2] || 999);
const FETCH = async ({ page }) => {
  const IDS = __IDS__;
  await page.route('**/*', r => ['image','media','font'].includes(r.request().resourceType()) ? r.abort() : r.continue());
  let cur = null;
  page.on('response', async r => { if (r.url().includes('get_transcript')) { try { cur = await r.json(); } catch (e) {} } });
  const out = [];
  for (const id of IDS) {
    const t0 = Date.now(); cur = null;
    try {
      await page.goto('https://www.youtube.com/watch?v=' + id + '&hl=en', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('#description-inline-expander', { timeout: 15000 });
      const meta = await page.evaluate(() => {
        const pr = window.ytInitialPlayerResponse || {};
        const tr = (((pr.captions || {}).playerCaptionsTracklistRenderer || {}).captionTracks || []).map(t => ({ lang: t.languageCode, kind: t.kind || 'manual' }));
        const sb = (((pr.storyboards || {}).playerStoryboardSpecRenderer) || {}).spec || null;
        return { tracks: tr, len: +((pr.videoDetails || {}).lengthSeconds || 0), sb };
      });
      let ok = false;
      for (let a = 0; a < 3 && !ok; a++) {
        await page.evaluate(() => { const e = document.querySelector('#description-inline-expander #expand'); if (e) e.click(); });
        await page.waitForTimeout(500 + a * 1500);
        ok = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /Show transcript/i.test(x.innerText || x.getAttribute('aria-label') || '')); if (b) { b.click(); return true; } return false; });
      }
      if (!ok) { out.push({ id, ...meta, status: 'no_transcript_button', ms: Date.now() - t0 }); continue; }
      for (let i = 0; i < 40 && !cur; i++) await page.waitForTimeout(150);
      let segs = [];
      if (cur) {
        const s = JSON.stringify(cur), re = /"transcriptSegmentRenderer":\{"startMs":"(\d+)","endMs":"(\d+)","snippet":\{"runs":\[(.*?)\]\}/g; let x;
        while ((x = re.exec(s))) { const txt = [...x[3].matchAll(/"text":"((?:[^"\\]|\\.)*)"/g)].map(m => JSON.parse('"' + m[1] + '"')).join(''); segs.push([Math.floor(+x[1] / 1000), txt]); }
      }
      if (!segs.length) { // fallback: panel text
        await page.waitForTimeout(2500);
        const txt = await page.evaluate(() => { const p = document.querySelector('ytd-engagement-panel-section-list-renderer[visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]'); return p ? p.innerText : ''; });
        const L = txt.split('\n').map(s => s.trim()).filter(Boolean), ts = /^(\d+:)?\d{1,2}:\d{2}$/, acc = /^\d+ (second|minute|hour)s?\b/i;
        for (let i = 0; i < L.length; i++) if (ts.test(L[i])) { let j = i + 1; while (j < L.length && acc.test(L[j])) j++; if (j < L.length && !ts.test(L[j])) { segs.push([L[i].split(':').map(Number).reduce((a, b) => a * 60 + b, 0), L[j]]); i = j; } }
      }
      out.push({ id, ...meta, status: segs.length ? 'ok' : 'empty', n: segs.length, segs, via: cur ? 'network' : 'panel', ms: Date.now() - t0 });
    } catch (e) { out.push({ id, status: 'error', err: String(e).slice(0, 200), ms: Date.now() - t0 }); }
  }
  return out;
};
(async () => {
  const todo = vids.filter(v => !fs.existsSync(path.join(OUT, v.video_id + '.panel.json'))).slice(0, limit).map(v => v.video_id);
  console.log('todo', todo.length);
  const browser = await chromium.launch(); const page = await (await browser.newContext({ locale: 'en-US' })).newPage();
  let fails = 0;
  for (let i = 0; i < todo.length; i += 5) {
    const ids = todo.slice(i, i + 5);
    const src = FETCH.toString().replace('__IDS__', JSON.stringify(ids));
    const res = await eval(src)({ page });
    for (const v of res) {
      console.log(v.id, v.status, v.n || '', v.via || '', v.ms);
      if (v.status === 'ok') { fails = 0;
        fs.writeFileSync(path.join(OUT, v.id + '.panel.json'), JSON.stringify({ video_id: v.id, source: 'YouTube transcript panel (GitHub runner, hl=en UI)', tracks: v.tracks, duration_s: v.len, storyboard_spec: v.sb, segments: v.segs.map(([s, t]) => ({ start: s, text: t })) }, null, 0));
      } else if (v.status !== 'no_transcript_button') fails++;
    }
    if (fails >= 6) { console.log('STOP: repeated failures'); break; }
    await new Promise(r => setTimeout(r, 8000));
  }
  await browser.close();
})();
