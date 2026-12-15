// Recorded demo of the live-interview lab (/lab/interview/) against a local site that talks to the real Groq API
// (GROQ_DEV_RELAY, see tools/groq_dev_relay.py). Not a test: the conversation is not scripted on her side, so the
// script reacts to what happens. A stand-in microphone plays recorded "student" lines (CLIPS=dir with <name>.mp3, a
// free Piper voice, labelled as such), two of them WHILE Frau Schulz is speaking (barge-in). Saves to OUT=dir:
//   demo.webm (screen of the phone, Playwright), audio.webm (her voice + the microphone, mixed in the page),
//   demo.json (events, timings per turn, history, report), shots/*.png
// Run from 10_platform with the site on :8788:  CLIPS=… OUT=… [MODEL=openai/gpt-oss-20b] node tools/ivchat_demo.js
const { chromium, devices } = require('playwright'); const fs = require('fs'); const path = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT, CL = process.env.CLIPS, MODEL = process.env.MODEL || '';
const TRACK = process.env.TRACK || 'callcenter', LEVEL = process.env.LEVEL || 'B1';
if (!OUT || !CL) { console.error('set OUT and CLIPS'); process.exit(2); }
fs.mkdirSync(path.join(OUT, 'shots'), { recursive: true });
const clip = (k) => fs.readFileSync(path.join(CL, k + '.mp3')).toString('base64');
const log = (...a) => console.log(new Date().toISOString().slice(11, 23), ...a);

const MIC = () => {   // a quiet room plus whatever line the script plays
  let ac = null, dest = null;
  const setup = () => { if (ac) return; ac = new AudioContext(); dest = ac.createMediaStreamDestination();
    const n = ac.createBufferSource(), nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.004;
    n.buffer = nb; n.loop = true; n.connect(dest); n.start(); };
  navigator.mediaDevices.getUserMedia = async () => { setup(); await ac.resume(); return new MediaStream(dest.stream.getAudioTracks().map((t) => t.clone())); };
  window.__labRecord = true;
  window.__play = async (b64) => { const bin = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0)), buf = await ac.decodeAudioData(bin.buffer); const s = ac.createBufferSource(); s.buffer = buf; s.connect(dest);
    window.__playAt = performance.now(); s.start(); return buf.duration; };
};

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const out = { started: new Date().toISOString(), model: MODEL || 'site default', track: TRACK, level: LEVEL, steps: [] };
  try {
    // a local student account (local database only) + the admin session: the lab is for staff
    const c0 = await b.newContext(), p0 = await c0.newPage(); await p0.goto(L + '/account/');
    const ts = String(Date.now()).slice(-7);
    await p0.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Ahmed', last_name: 'Samir', phone: '0109' + ts, email: `ivdemo${ts}@example.com`, password: 'Demo-' + ts + 'x' }) }), ts);
    const cookies = await c0.cookies(); await c0.close();
    const c = await b.newContext({ ...devices['Pixel 7'], recordVideo: { dir: OUT, size: { width: 412, height: 839 } } }); await c.addCookies(cookies);
    const p = await c.newPage(); const videoT0 = Date.now(); await p.addInitScript(MIC);
    p.on('pageerror', (e) => log('PAGE ERROR', e.message));
    await p.goto(L + '/admin/'); await p.evaluate(() => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'local-test-pass-123' }) }));
    await p.goto(L + '/lab/interview/'); await p.waitForFunction(() => document.getElementById('ltrack').options.length > 0);
    await p.selectOption('#ltrack', TRACK); await p.selectOption('#llevel', LEVEL);
    if (MODEL) { await p.evaluate(() => { document.querySelector('.ladv').open = true; }); await p.selectOption('#lmodel', MODEL); await p.evaluate(() => { document.querySelector('.ladv').open = false; }); }
    await p.waitForTimeout(600); await p.screenshot({ path: path.join(OUT, 'shots/0_setup.png') });
    await p.click('#lstart');

    const S = () => p.evaluate(() => ({ state: __lab.state, plays: __lab.events.filter((e) => e.k === 'play').length, hist: __lab.hist.length, ended: __lab.ended, rep: !!__lab.report }));
    const until = async (fn, what, ms = 90000) => { const t = Date.now(); for (;;) { const s = await S(); if (fn(s)) return s; if (Date.now() - t > ms) throw new Error('timeout: ' + what + ' ' + JSON.stringify(s)); await p.waitForTimeout(100); } };
    // she finished her turn: listening again after at least one more sentence was played
    const herTurn = async (what) => { const s0 = await S(); await until((s) => s.plays > s0.plays, what + ': she starts'); return until((s) => (s.state === 'listening' || s.state === 'done') && s.plays > s0.plays, what + ': she ends'); };   // done: she closed the interview ([ENDE])
    const say = async (k, label) => { const d = await p.evaluate((b64) => __play(b64), clip(k)); log('student:', label, d.toFixed(1) + ' s'); out.steps.push({ t: Date.now(), student: k, label }); return d; };
    const shot = (n) => p.screenshot({ path: path.join(OUT, 'shots/' + n + '.png') });

    await herTurn('greeting'); await shot('1_greeting');
    await say('intro', 'introduces himself');
    // her next turn: as soon as she has spoken for 1.5 s, the student interrupts with a question of his own
    { const s0 = await S(); await until((s) => s.state === 'speaking' && s.plays > s0.plays, 'reply to intro'); await p.waitForTimeout(1500); await shot('2_speaking');
      await say('q_hours', 'INTERRUPTS: asks about working hours'); await until((s) => s.state !== 'speaking', 'she stops', 5000); await shot('3_interrupted'); }
    await herTurn('answer about working hours'); await shot('4_answer');
    await say('exp', 'answers about his experience');
    { const s0 = await S(); await until((s) => s.state === 'speaking' && s.plays > s0.plays, 'follow-up'); await p.waitForTimeout(1800);
      await say('q_office', 'INTERRUPTS: Cairo or Germany?'); await until((s) => s.state !== 'speaking', 'she stops', 5000); }
    await herTurn('answer about the office');
    await say('angry', 'tells the angry-customer story');
    await herTurn('follow-up'); await shot('5_followup');
    await say('bye', 'closes');
    await herTurn('closing');
    const s = await S(); if (!s.ended) { await p.waitForTimeout(800); await p.click('#lend'); }
    await until((x) => x.rep, 'report', 120000); await p.waitForTimeout(800);
    await p.evaluate(() => { document.getElementById('ltog').click(); document.getElementById('lmtog').click(); });
    await p.evaluate(() => document.getElementById('lroom').scrollIntoView()); await p.waitForTimeout(400); await shot('6_transcript');
    await p.evaluate(() => document.getElementById('lreport').scrollIntoView()); await p.waitForTimeout(400); await shot('7_report');
    // the page's own recording (her voice + microphone) and everything measured
    const lab = await p.evaluate(async () => {
      const R = __lab.rec; let audio = null, recT0 = null;
      if (R) { await new Promise((res) => { R.r.onstop = res; R.r.stop(); }); const blob = new Blob(R.chunks, { type: R.r.mimeType || 'audio/webm' });
        audio = await new Promise((res) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(',')[1]); f.readAsDataURL(blob); }); recT0 = R.t0; }
      const strip = (m) => ({ n: m.n, vad: m.vad, stt: m.stt, sttServer: m.sttServer, llm: m.llm, tts: m.tts, m2e: m.m2e, barge: m.barge, model: m.model, server: m.server });
      return { audio, recT0, turns: __lab.turns.map(strip), hist: __lab.hist.map((h) => ({ r: h.r, t: h.t, cut: !!h.cut })), events: __lab.events.filter((e) => e.k !== 'state'), report: __lab.report, voiceLoad: __lab.voiceLoad };
    });
    if (lab.audio) fs.writeFileSync(path.join(OUT, 'audio.webm'), Buffer.from(lab.audio, 'base64'));
    delete lab.audio; Object.assign(out, lab, { videoT0 });
    const v = p.video(); await c.close(); if (v) fs.renameSync(await v.path(), path.join(OUT, 'demo.webm'));
    log('done:', lab.hist.length, 'turns in the history');
  } catch (e) { out.error = String(e && e.message || e); log('ERROR', out.error); }
  fs.writeFileSync(path.join(OUT, 'demo.json'), JSON.stringify(out, null, 1));
  await b.close();
})();
