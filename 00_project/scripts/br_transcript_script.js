// v2 (faster): Cloudflare Browser Rendering /script, library "playwright". Replace __IDS__ with a JSON array of video ids.
// Opens each watch page like a normal viewer, clicks "Show transcript" and captures the transcript response the
// page itself receives (no scrolling/waiting). Falls back to reading the panel text. Also returns the storyboard spec
// (preview thumbnails) for extra video stills. Sequential, one browser, no cookies.
async ({ page }) => {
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
}
