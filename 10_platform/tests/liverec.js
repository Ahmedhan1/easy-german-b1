// Run from 10_platform: node tests/liverec.js  (site on :8788). The trainer's lesson recording: the browser sends it piece by
// piece to Google Drive (Google is played by this test, the shared tab by a drawn picture and a tone), our server only gets
// the link; a broken connection loses nothing; without Drive the file lands on the computer.
const { chromium } = require('playwright'); const { sql } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const T = Date.now(), r0 = await fetch(L + '/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: PW }) }), ck = r0.headers.get('set-cookie').split(';')[0];
  const post = (b) => fetch(L + '/api/admin/sessions', { method: 'POST', headers: { 'content-type': 'application/json', Cookie: ck }, body: JSON.stringify(b) }).then((r) => r.json());
  await post({ starts: [new Date(T + 60 * 6e4).toISOString()], level: 'A1', title: 'Rec ' + T, capacity: 4, minutes: 45, link: 'https://meet.google.com/abc-defg-hij' });
  const id = sql(`SELECT id FROM slots WHERE title = 'Rec ${T}'`)[0].id; sql(`UPDATE slots SET starts_at = '${new Date(T + 6e4).toISOString()}' WHERE id = ${id}`);
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] }), errs = [];
  const page = async () => { const c = await b.newContext({ viewport: { width: 1366, height: 900 }, locale: 'ar', acceptDownloads: true }), i = ck.indexOf('='); await c.addCookies([{ name: ck.slice(0, i), value: ck.slice(i + 1), url: L }]);
    await c.addInitScript(() => { const mk = () => { const v = document.createElement('canvas'); v.width = 640; v.height = 360; const g = v.getContext('2d'); setInterval(() => { for (let k = 0; k < 300; k++) { g.fillStyle = `hsl(${Math.random() * 360},80%,50%)`; g.fillRect(Math.random() * 640, Math.random() * 360, 40, 40); } }, 60); const a = new AudioContext(), o = a.createOscillator(), d = a.createMediaStreamDestination(); o.connect(d); o.start(); return new MediaStream([...v.captureStream(15).getTracks(), ...d.stream.getTracks()]); };
      navigator.mediaDevices.getDisplayMedia = async () => mk(); delete window.showSaveFilePicker; });
    const G = { total: 0, put: 0, perm: 0, fin: 0, order: true, ours: 0, drop: 0 };
    await c.route('https://accounts.google.com/gsi/client', (r) => r.fulfill({ contentType: 'text/javascript', body: 'window.google={accounts:{oauth2:{hasGrantedAllScopes:()=>true,initTokenClient:(o)=>({requestAccessToken:()=>{window.__scope=o.scope;setTimeout(()=>o.callback({access_token:"t",expires_in:3600}),50)}})}}}' }));
    const H = { 'Access-Control-Allow-Origin': L, 'Access-Control-Expose-Headers': 'Location, Range', 'Access-Control-Allow-Headers': '*, authorization, content-type, content-range, x-upload-content-type', 'Access-Control-Allow-Methods': 'POST, PUT' };
    await c.route('https://www.googleapis.com/**', async (r) => { const q = r.request(), u = q.url(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: H });
      if (/permissions/.test(u)) { G.perm++; G.share = q.postData(); return r.fulfill({ status: 200, headers: H, json: {} }); }
      if (q.method() === 'POST') return r.fulfill({ status: 200, headers: { ...H, Location: 'https://www.googleapis.com/upload/x' }, body: '' });
      const m = /bytes (?:(\d+)-(\d+)|\*)\/(\d+|\*)/.exec(q.headers()['content-range'] || '') || []; if (m[1] !== undefined) { if (G.put === 1 && !G.drop) { G.drop = 1; return r.abort('connectionreset'); } if (+m[1] !== G.total) G.order = false; G.total = +m[2] + 1; G.put++; if (m[3] === '*' && G.total % 262144) G.order = false; }
      if (m[3] !== '*' && +m[3] === G.total) { G.fin++; return r.fulfill({ status: 200, headers: H, json: { id: 'F1', webViewLink: 'https://drive.google.com/file/d/F1/view' } }); }
      return r.fulfill({ status: 308, headers: { ...H, ...(G.total ? { Range: `bytes=0-${G.total - 1}` } : {}) }, body: '' }); });
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.on('request', (q) => { if (q.url().startsWith(L) && q.method() === 'POST') G.ours = Math.max(G.ours, (q.postDataBuffer() || '').length); });
    await p.route('**/api/config', async (r) => { const q = await r.fetch(), j = await q.json(); j.google = 'test-client'; await r.fulfill({ response: q, json: j }); });
    await p.goto(L + '/admin/'); await p.waitForSelector('.side button[data-v="groups"]', { state: 'attached' }); await p.click('.side button[data-v="groups"]'); await p.waitForSelector(`[data-recbox="${id}"]`); await p.click(`[data-recbox="${id}"] summary`); return { p, c, G }; };
  { const { p, c, G } = await page(); await p.click(`[data-rec="${id}"]`);
    await p.waitForSelector('#recBar button', { timeout: 15000 }); if (!await p.$('#recT')) await p.click('#recBar button'); await p.waitForSelector('#recT');
    ok('recording runs; only files made here are asked for', (await p.evaluate(() => window.__scope)) === 'https://www.googleapis.com/auth/drive.file');
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/liverec.png' });
    await p.waitForTimeout(+process.env.REC_MS || 32000); const mid = G.put; await p.click('#recBar button'); await p.waitForFunction(() => /✅|❌|⚠️/.test(document.querySelector('#recBar').textContent) && !document.querySelector('#recT'), null, { timeout: 60000 });
    const t = await p.textContent('#recBar'); ok('saved in Drive', /✅/.test(t), t); ok('pieces already left during the lesson', mid >= 1, `${mid} while running, ${G.put} in all, ${G.total} bytes`); ok('every byte once and in order, also after a lost connection', G.order && G.fin === 1 && G.drop === 1);
    ok('watching needs the link only', /anyone/.test(G.share) && /reader/.test(G.share)); ok('the video never reaches our server', G.ours < 2000, G.ours + ' bytes at most');
    ok('the link is stored with the lesson', sql(`SELECT rec_url FROM live_rooms WHERE slot_id = ${id}`)[0].rec_url === 'https://drive.google.com/file/d/F1/view'); await c.close(); }
  { const { p, c } = await page(), d = p.waitForEvent('download', { timeout: 40000 }); await p.click(`[data-recf="${id}"]`); await p.waitForSelector('#recT'); await p.waitForTimeout(6000); await p.click('#recBar button'); const f = await d; const fs = require('fs'), n = fs.statSync(await f.path()).size; ok('on the computer: a real webm file', /\.webm$/.test(f.suggestedFilename()) && n > 1e4, n + ' bytes'); await c.close(); }
  sql(`DELETE FROM live_rooms WHERE slot_id = ${id}`); sql(`DELETE FROM slots WHERE id = ${id}`); ok('no page errors', !errs.length, errs.join(' | ').slice(0, 300)); await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
