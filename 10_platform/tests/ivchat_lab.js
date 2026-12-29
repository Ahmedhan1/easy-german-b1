// Live-interview lab (/lab/interview/, staff prototype): proves the seven steps of the barge-in prototype in a real
// browser (Chromium, Pixel 7 + desktop) against the local site with AI_MOCK:
//  1. Frau Schulz speaks German (Piper voice synthesised in the browser, played through Web Audio)
//  2. the student interrupts her (a recorded German question played into a stand-in microphone while she talks)
//  3. she stops at once (measured: voice onset → stop, and the output level falling to silence)
//  4. the question is recorded (0.5 s pre-roll) and uploaded as 16 kHz WAV to /api/me/ivchat/stt
//  5. the server streams her contextual answer (the request carries the history with the cut turn)
//  6. the answer is spoken (Piper, sentence by sentence)
//  7. the interview goes on with a follow-up question; then the report.
// What is a stand-in here (labelled): the microphone (recorded Piper «ramona» clips, not a person), the transcript
// (the test tells the mock server what the clip says: X-Mock-Transcript – real Whisper is measured separately), and
// the interviewer's words (AI_MOCK scripted reply that still uses the conversation). Needs public/lab/piper/
// (tools/piper_web.sh); without it the voice of the device speaks, here a silent stand-in that takes as long as a person,
// and only the measurements of her sound are left out. The desktop still asks for Piper and has to go on without it. Run from 10_platform with the site on :8788. SHOTS=dir for screenshots, WAV=dir for her audio.
const { chromium, devices } = require('playwright'); const fs = require('fs'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', SH = process.env.SHOTS, WAV = process.env.WAV;
const FX = __P.join(__dirname, 'fixtures/ivchat'), ANS = JSON.parse(fs.readFileSync(__P.join(FX, 'answers.json'), 'utf8')), CLIP = {};
for (const k of Object.keys(ANS)) CLIP[k] = fs.readFileSync(__P.join(FX, k + '.mp3')).toString('base64');
const PIPER = fs.existsSync(__P.join(__dirname, '../public/lab/piper/kerstin.onnx.json'));
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };

// stand-in microphone: a quiet room (low noise) plus whatever clip the test plays
const MIC = () => {
  let ac = null, dest = null;
  const setup = () => { if (ac) return; ac = new AudioContext(); dest = ac.createMediaStreamDestination();
    const n = ac.createBufferSource(), nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.004;
    n.buffer = nb; n.loop = true; n.connect(dest); n.start(); };
  navigator.mediaDevices.getUserMedia = async () => { setup(); await ac.resume(); return new MediaStream(dest.stream.getAudioTracks().map((t) => t.clone())); };
  window.__play = async (b64) => { const bin = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0)), buf = await ac.decodeAudioData(bin.buffer); const s = ac.createBufferSource(); s.buffer = buf; s.connect(dest);
    window.__playAt = performance.now(); s.start(); return buf.duration; };
};
const DEVICE_VOICE = () => {
  let timer = 0; window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [{ lang: 'de-DE', name: 'Anna' }], cancel: () => clearTimeout(timer), speak: (u) => { timer = setTimeout(() => u.onend(), 400 + u.text.length * 55); } } });
};
const wavFile = (pcm, rate) => { const n = pcm.length, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(pcm[i] * 32767))), 44 + i * 2); return b; };

async function account(b) {
  const c = await b.newContext(), p = await c.newPage(); await p.goto(L + '/account/');
  const ts = String(Date.now()).slice(-7);
  const r = await p.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Lab', last_name: 'Test', phone: '0107' + ts, email: `ivlab${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((x) => x.json()), ts);
  const student = await c.cookies(); await c.close(); return { ok: r.ok, student };
}

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  try {
    const acc = await account(b); ok('setup: student account', acc.ok);
    // a student without a staff session: the lab stays closed
    { const c = await b.newContext(devices['Pixel 7']); await c.addCookies(acc.student); const p = await c.newPage(); await p.goto(L + '/lab/interview/'); await p.waitForFunction(() => !document.getElementById('lerr').hidden, null, { timeout: 15000 });
      ok('a student alone: team-only message, start disabled', await p.evaluate(() => document.getElementById('lstart').disabled && /للفريق/.test(document.getElementById('lerr').textContent)));
      ok('the API refuses the student (403)', await p.evaluate(() => fetch('/api/me/ivchat/turn', { method: 'POST', body: '{}' }).then((r) => r.status === 403)));
      await c.close(); }

    for (const dev of ['Pixel 7', 'Desktop']) {
      const c = await b.newContext(dev === 'Desktop' ? { viewport: { width: 1280, height: 860 } } : devices['Pixel 7']); await c.addCookies(acc.student);
      const p = await c.newPage(), errs = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !(!PIPER && /404/.test(m.text()))) errs.push(m.text()); });
      await p.addInitScript(MIC); if (!PIPER) await p.addInitScript(DEVICE_VOICE);
      await p.goto(L + '/admin/'); await p.evaluate(() => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'local-test-pass-123' }) }));
      // labelled stand-in: the mock server is told what the clip says (URL-encoded); the WAV upload itself is real
      let said = '', uploads = []; const turns = [], stts = [];
      await p.route('**/api/me/ivchat/stt?*', (rt) => { stts.push(rt.request().url()); uploads.push(rt.request().postDataBuffer() ? rt.request().postDataBuffer().length : 0); rt.continue({ headers: { ...rt.request().headers(), 'x-mock-transcript': encodeURIComponent(said) } }); });
      p.on('request', (r) => { if (r.url().includes('/api/me/ivchat/turn')) { try { turns.push(JSON.parse(r.postData())); } catch {} } });
      await p.goto(L + '/lab/interview/'); await p.waitForFunction(() => document.getElementById('ltrack').options.length > 0);
      if (!PIPER) await p.route('**/lab/piper/**', (r) => r.fulfill({ status: 404 }));
      errs.length = 0;   // only errors of the lab itself (the admin page above answers 401 before the login)
      await p.selectOption('#ltrack', 'callcenter'); await p.selectOption('#llevel', 'B1'); if (!PIPER && dev === 'Pixel 7') { await p.click('.ladv summary'); await p.selectOption('#lvoice', 'browser'); }
      if (dev === 'Pixel 7') {
        const lay = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - document.documentElement.clientWidth, small: [...document.querySelectorAll('button,select,a')].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.id || e.textContent.trim().slice(0, 20)) }));
        ok(`${dev}: setup fits the screen, controls ≥ 44 px`, lay.over <= 0 && !lay.small.length, JSON.stringify(lay));
        if (SH) await p.screenshot({ path: `${SH}/lab_setup_phone.png` });
      }
      await p.click('#lstart');
      // 1. she speaks German, with the Piper voice made in this browser
      await p.waitForFunction(() => window.__lab.state === 'speaking', null, { timeout: 90000 });
      // her output level, sampled over 1 s (speech has pauses between words)
      const peak = (ms) => p.evaluate((ms) => new Promise((ok) => { let m = 0; const t = setInterval(() => { m = Math.max(m, window.__lab.outRms || 0); }, 20); setTimeout(() => { clearInterval(t); ok(m); }, ms); }), ms);
      let st = await p.evaluate(() => ({ voice: window.__lab.voice, load: window.__lab.voiceLoad, sub: document.getElementById('lsub').textContent }));
      st.out = await peak(1000);
      const gap = await p.evaluate(() => new Promise((ok) => { let last = performance.now(), worst = 0; const t = setInterval(() => { const n = performance.now(); worst = Math.max(worst, n - last); last = n; }, 20); setTimeout(() => { clearInterval(t); ok(Math.round(worst)); }, 2500); }));
      ok(`${dev}: the page keeps listening while her next sentences are synthesised (longest main-thread gap ${gap} ms)`, gap < 150, String(gap));
      ok(`${dev} 1: Frau Schulz speaks German (${st.voice})`, st.voice === (PIPER ? 'piper' : 'browser') && /Frau Schulz|Guten Tag/.test(st.sub) && (!PIPER || st.out > 0.01), JSON.stringify(st));
      if (SH) await p.screenshot({ path: `${SH}/lab_speaking_${dev === 'Desktop' ? 'desktop' : 'phone'}.png` });
      await p.waitForFunction(() => window.__lab.state === 'listening' && window.__lab.hist.length === 1, null, { timeout: 60000 });
      // the student answers; she reacts with the next question
      said = ANS.a1; await p.evaluate((x) => window.__play(x), CLIP.a1);
      // 2. she is talking (sound is coming out): the student interrupts her with a question
      // her level is read in the same moment as the condition (a second read can fall into the gap between two words)
      const before = await (await p.waitForFunction(() => { const L = window.__lab; return L.state === 'speaking' && L.hist.length === 2 && (L.outRms > 0.02 || L.voice === 'browser') && { out: L.outRms, sub: document.getElementById('lsub').textContent }; }, null, { timeout: 60000, polling: 10 })).jsonValue();
      said = ANS.q1; await p.evaluate((x) => window.__play(x), CLIP.q1);
      await p.waitForFunction(() => window.__lab.events.some((e) => e.k === 'interrupt'), null, { timeout: 5000 });
      const it = await p.evaluate(() => { const e = window.__lab.events.find((x) => x.k === 'interrupt'); return { stopMs: e.stopMs, wasPlaying: e.wasPlaying, afterPlay: Math.round(e.t - window.__playAt), state: window.__lab.state }; });
      await p.waitForTimeout(150);
      const outAfter = await p.evaluate(() => window.__lab.outRms);
      // 3. she stops at once
      ok(`${dev} 2–3: interrupted while speaking, her voice stops (onset→stop ${it.stopMs} ms, clip start→stop ${it.afterPlay} ms)`, (!PIPER || before.out > 0.01) && it.wasPlaying && it.stopMs <= 450 && outAfter < 0.003 && it.state === 'listening', JSON.stringify({ ...it, before, outAfter }));
      // 4. the question is recorded and transcribed; 5. her answer uses the conversation
      await p.waitForFunction(() => window.__lab.hist.length >= 5, null, { timeout: 60000 });   // her answer enters the history once it has been spoken
      const h = await p.evaluate(() => window.__lab.hist.map((x) => ({ r: x.r, t: x.t, cut: !!x.cut })));
      const cutTurn = h.find((x) => x.cut), q = h[3], ans = h[4], last = turns[turns.length - 1];
      ok(`${dev} 4: the upload names the interview (for the Whisper prompt)`, stts.length >= 2 && stts.every((u) => /[?&]track=callcenter\b/.test(u)), stts[0]);
      ok(`${dev} 4: the question was uploaded as audio (16 kHz WAV, ${uploads.join(' / ')} bytes) and became the next student turn`, uploads.length >= 2 && uploads.every((n) => n > 16000) && q && q.r === 'me' && /Arbeitszeiten/.test(q.t), JSON.stringify(q));
      ok(`${dev} 4: the history keeps what she said before the interruption, marked as cut`, cutTurn && cutTurn.r === 'iv' && cutTurn.t.length > 3 && h.indexOf(cutTurn) === 2, JSON.stringify(cutTurn));
      ok(`${dev} 5: the request for her answer carried the full history, cut turn included`, last && last.history.length === 4 && last.history[2].cut === true && /Alexandria/.test(last.history[1].t) && last.track === 'callcenter' && last.level === 'B1', JSON.stringify(last && last.history.map((x) => x.r + (x.cut ? '*' : ''))));
      ok(`${dev} 5: her answer answers the question and uses earlier facts (mock interviewer)`, ans && ans.r === 'iv' && /Schichten/.test(ans.t) && /Alexandria/.test(ans.t), ans && ans.t);
      // 6. the answer is spoken (Piper), sentence by sentence
      const plays = await p.evaluate(() => window.__lab.events.filter((e) => e.k === 'play').map((e) => e.text));
      ok(`${dev} 6: the answer is spoken in German, piece by piece`, plays.filter((x) => /Gute Frage|Schichten|Alexandria|Kunden/.test(x)).length >= 3, JSON.stringify(plays.slice(-4)));
      // 7. the interview continues with a relevant follow-up question
      ok(`${dev} 7: she continues with a follow-up question`, /\?$/.test(ans.t) && /Kunden/.test(ans.t), ans.t.split('. ').pop());
      await p.waitForFunction(() => window.__lab.state === 'listening', null, { timeout: 60000 });
      said = ANS.a2; await p.evaluate((x) => window.__play(x), CLIP.a2);
      await p.waitForFunction(() => window.__lab.hist.length >= 7, null, { timeout: 60000 });
      if (SH) await p.screenshot({ path: `${SH}/lab_room_${dev === 'Desktop' ? 'desktop' : 'phone'}.png`, fullPage: true });
      const m = await p.evaluate(() => window.__lab.turns.map((t) => ({ n: t.n, vad: Math.round(t.vad), stt: Math.round(t.stt), llm: t.llm && Math.round(t.llm), tts: t.tts && Math.round(t.tts), m2e: t.m2e && Math.round(t.m2e), barge: t.barge && Math.round(t.barge) })));
      console.log('TIMES ' + dev + ' ' + JSON.stringify(m));
      ok(`${dev}: every turn measured (VAD end, STT, first text, first voice, mouth→ear)`, m.length >= 3 && m.slice(0, 3).every((t) => t.vad > 0 && t.stt >= 0 && t.llm > 0 && (PIPER ? t.tts > 0 : t.tts >= 0) && t.m2e > 0), JSON.stringify(m));
      await p.click('#lend');
      await p.waitForFunction(() => window.__lab.report, null, { timeout: 30000 });
      const rep = await p.evaluate(() => ({ ok: window.__lab.report.ok, html: document.getElementById('lreport').innerText, over: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
      ok(`${dev}: report with scores and the measured times, nothing sideways`, rep.ok && /interaction/.test(rep.html) && /mouth→ear \d+ ms/.test(rep.html) && rep.over <= 0, rep.html.slice(0, 160).replace(/\n/g, ' '));
      if (SH) await p.screenshot({ path: `${SH}/lab_report_${dev === 'Desktop' ? 'desktop' : 'phone'}.png`, fullPage: true });
      // her voice, saved for listening (WAV=dir)
      if (WAV && dev === 'Desktop') {
        const lines = ['Guten Tag, ich bin Frau Schulz. Schön, dass Sie da sind. Bitte stellen Sie sich kurz vor.', 'Gute Frage. Bei uns arbeiten Sie in Schichten zwischen acht und zweiundzwanzig Uhr, fünf Tage pro Woche.', 'Sie haben erzählt, dass Sie aus Alexandria kommen. Wie würden Sie mit einem unzufriedenen Kunden am Telefon sprechen?'];
        for (let i = 0; i < lines.length; i++) { const x = await p.evaluate(async (t) => { const r = await DDPiper.synth(t); return { pcm: Array.from(r.pcm), rate: r.rate, ms: r.ms, sec: r.sec }; }, lines[i]); fs.writeFileSync(`${WAV}/schulz_${i + 1}.wav`, wavFile(x.pcm, x.rate)); console.log(`WAV schulz_${i + 1}.wav ${x.sec.toFixed(1)} s audio, made in ${x.ms} ms`); }
      }
      ok(`${dev}: no script errors`, !errs.length, errs.join(' | '));
      await c.close();
    }
  } catch (e) { ok('ERROR ' + e.message.split('\n')[0], false);
    for (const c of b.contexts()) for (const pg of c.pages()) console.log('STATE ' + await pg.evaluate(() => window.__lab && JSON.stringify({ state: window.__lab.state, hist: window.__lab.hist.map((x) => x.r + (x.cut ? '*' : '') + ': ' + x.t), ev: window.__lab.events.slice(-14).map((x) => x.k + ' ' + (x.s || x.text || x.stopMs || '')) })).catch(() => '')); }
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
