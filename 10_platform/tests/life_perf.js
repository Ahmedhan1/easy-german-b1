// Run from 10_platform: node tests/life_perf.js   (local site on :8788 or BASE=… – NEVER point this at production)
// BUILD YOUR GERMAN LIFE – measured latency of the server and the media for one player:
// life load, each kind of action (save), episode file, pictures (desktop/phone) and voice files. Many players at
// once need staging and k6 (not run here: one preview account locally), so a burst is measured as parallel
// reads of the life and the media. Writes p50/p95/max to stdout (and JSON to OUT if given).
const fs = require('fs'), path = require('path');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
if (/dabeideutsch\.com/.test(B)) { console.error('life_perf: not against production'); process.exit(2); }
const EP = JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', 's01e01', 'episode.json'), 'utf8'));
const jar = {}; const ck = () => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
async function call(p, body) { const t = performance.now();
  const r = await fetch(B + p, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', cookie: ck(), origin: B }, body: body ? JSON.stringify(body) : undefined });
  for (const h of r.headers.getSetCookie()) { const [kv] = h.split(';'); const i = kv.indexOf('='); if (i > 0) jar[kv.slice(0, i).trim()] = kv.slice(i + 1); }
  const buf = await r.arrayBuffer(); const ms = performance.now() - t; let j = null; try { j = JSON.parse(Buffer.from(buf).toString()); } catch {}
  return { status: r.status, ms, bytes: buf.byteLength, j }; }
const day = new Date().toISOString().slice(0, 10).replace(/^(\d+)-(\d+)-(\d+)$/, (m) => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; });
const id = () => 'p' + Math.random().toString(36).slice(2) + Date.now().toString(36);
const M = {}; const rec = (k, r) => { (M[k] = M[k] || []).push(r.ms); if (r.status >= 400) (M[k + ' errors'] = M[k + ' errors'] || []).push(r.status); };
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p / 100 * s.length))]; };
(async () => {
  if ((await call('/api/admin/login', { password: process.env.ADMIN_PASS || 'local-test-pass-123' })).status !== 200) throw new Error('login');
  await call('/api/admin/preview', {});
  const ROUNDS = +(process.env.ROUNDS || 5);
  for (let n = 0; n < ROUNDS; n++) {
    await call('/api/me/arcade/life/reset', {});
    rec('life load', await call('/api/me/arcade/life?day=' + day));
    rec('session start', await call('/api/me/arcade/start', { game: 'germanlife', chapter: 's01e01', idem: id(), day }));
    let st = null;
    for (let g = 0; g < 60; g++) {
      const b = st ? EP.beats[st.ep.s01e01.i] : EP.beats[0]; let r;
      if (b.kind === 'shot') rec('act next', r = await call('/api/me/arcade/life/act', { ep: 's01e01', act: 'next', idem: id(), at: b.id }));
      else if (b.kind === 'explore') { for (const s of ['mail', 'keys', 'door']) rec('act inspect', await call('/api/me/arcade/life/act', { ep: 's01e01', act: 'inspect', id: s, idem: id(), at: b.id }));
        rec('act next', r = await call('/api/me/arcade/life/act', { ep: 's01e01', act: 'next', idem: id(), at: b.id })); }
      else if (b.kind === 'talk') rec('act say', r = await call('/api/me/arcade/life/act', { ep: 's01e01', act: 'say', id: b.opts.find((o) => !o.keep).id, idem: id(), at: b.id }));
      else if (b.kind === 'decide') rec('act decide', r = await call('/api/me/arcade/life/act', { ep: 's01e01', act: 'decide', id: ['call', 'yard', 'kiosk', 'locksmith'][n % 4], idem: id(), at: b.id }));
      else { rec('act finish', r = await call('/api/me/arcade/life/act', { ep: 's01e01', act: 'finish', idem: id(), at: b.id })); break; }
      if (!r.j || !r.j.ok) throw new Error(b.id + ' ' + JSON.stringify(r.j));
      st = r.j.state;
    }
  }
  rec('episode.json', await call('/arcade/media/germanlife/s01e01/episode.json'));
  const pics = Object.keys(EP.assets), voices = [...new Set(JSON.stringify(EP.beats).match(/v_[0-9a-f]{12}\.mp3/g))];
  let bytes = { desk: 0, phone: 0, voice: 0 };
  for (const a of pics) { const r1 = await call(`/arcade/media/germanlife/s01e01/${a}.webp`); rec('picture 1600px', r1); bytes.desk += r1.bytes;
    const r2 = await call(`/arcade/media/germanlife/s01e01/${a}_s.webp`); rec('picture 800px', r2); bytes.phone += r2.bytes; }
  for (const v of voices) { const r = await call(`/arcade/media/germanlife/s01e01/${v}`); rec('voice mp3', r); bytes.voice += r.bytes; }
  // concurrency: 20 parallel life reads, then 20 parallel picture reads (one browser opening many tabs / a burst)
  for (let k = 0; k < 3; k++) {
    (await Promise.all(Array.from({ length: 20 }, () => call('/api/me/arcade/life?day=' + day)))).forEach((r) => rec('life load ×20 parallel', r));
    (await Promise.all(pics.map((a) => call(`/arcade/media/germanlife/s01e01/${a}_s.webp`)))).forEach((r) => rec('picture 800px ×20 parallel', r));
  }
  const out = {}; console.log(`BASE ${B}  rounds ${ROUNDS}\n${'what'.padEnd(28)} n     p50     p95     max  (ms)`);
  for (const [k, a] of Object.entries(M)) { if (k.endsWith('errors')) continue; out[k] = { n: a.length, p50: +pct(a, 50).toFixed(1), p95: +pct(a, 95).toFixed(1), max: +Math.max(...a).toFixed(1), errors: (M[k + ' errors'] || []).length };
    console.log(`${k.padEnd(28)}${String(a.length).padStart(3)} ${out[k].p50.toFixed(1).padStart(7)} ${out[k].p95.toFixed(1).padStart(7)} ${out[k].max.toFixed(1).padStart(7)}  errors ${out[k].errors}`); }
  console.log(`episode bytes: pictures desktop ${(bytes.desk / 1024).toFixed(0)} KB, phone ${(bytes.phone / 1024).toFixed(0)} KB, voices ${(bytes.voice / 1024).toFixed(0)} KB (${voices.length} files)`);
  // the burst above fills the local rate-limit table; empty it so the next local test is not refused
  try { require('child_process').execSync('npx wrangler@4.176.0 d1 execute dabei --local --command "DELETE FROM hits"', { cwd: ROOT, stdio: 'ignore' }); } catch {}
  if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify({ base: B, rounds: ROUNDS, at: new Date().toISOString(), latency_ms: out, bytes }, null, 1));
})().catch((e) => { console.error('life_perf failed:', e.message); process.exit(1); });
