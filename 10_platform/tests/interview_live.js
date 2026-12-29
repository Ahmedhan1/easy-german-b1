// Run from 10_platform: node tests/interview_live.js  (site on :8788, AI_MOCK=1)   SHOTS=dir for screenshots
// The live interview (recovery phase 3): a whole conversation in a real browser, played by a «student» whose voice is
// real German speech (tests/fixtures/iv/*.mp3, made with a free Piper voice) sent into a stand-in microphone. The
// microphone level, the end-of-turn detection, the recorder and the upload are the real ones.
//  A. visa interview, phone, with a speech-recognition STAND-IN (labelled below: headless Chromium has no working one;
//     the stand-in only types the known text of the clip while it plays):
//     live words while speaking, end of turn by a pause (no button), a short answer gets a follow-up question,
//     a spoken «bitte wiederholen» repeats the question (slower the second time), silence gets «Ich höre Sie nicht»,
//     one upload per question even with a follow-up, report with competencies, transcript and print view
//  B. call-centre interview, no speech recognition at all (browser without it): turns by pauses only, short answers get
//     follow-ups up to the limit, the student who struggles is not given the hard question and hears slower questions,
//     the button still ends a turn, the report takes the words from the feedback transcript
//  C. the rules on their own (follow-up kinds, «no follow-up» questions, the limit)
//  D. interrupting the interviewer (a real recording playing): it stops at once, a cut question starts the answer right
//     away; the phase chip (interviewer speaking / your turn) and the waveform of the student's voice
const { chromium, devices } = require('playwright'); const { appReady, openTab } = require('./_nav');
const { execSync } = require('child_process'); const fs = require('fs'), __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..'), FX = __P.join(__dirname, 'fixtures', 'iv');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || ''])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '', method) => { const r = await fetch(L + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const reg = async (tag) => { const ts = String(Date.now()).slice(-7) + tag; const x = await call('/api/auth/register', { first_name: 'Live', last_name: tag, phone: '0107' + ts.slice(-7), email: `ivl${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }); if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { c: x.c, email: `ivl${ts}@example.com` }; };
const SH = process.env.SHOTS, shot = (p, n, o) => SH ? p.screenshot({ path: SH + '/ivl_' + n + '.png', ...(o || {}) }) : null;
const cookies = (c) => c.split('; ').filter(Boolean).map((p) => { const [k, ...v] = p.split('='); return { name: k, value: v.join('='), url: L }; });
const ANS = JSON.parse(fs.readFileSync(__P.join(FX, 'answers.json'), 'utf8')), CLIP = {};
for (const k of Object.keys(ANS)) CLIP[k] = fs.readFileSync(__P.join(FX, k + '.mp3')).toString('base64');

// the stand-in microphone: a quiet room (low noise) plus whatever clip the test plays; camera: a drawn picture
const MIC = (withSR) => {
  window.__S = []; window.__said = []; window.__up = []; let ac = null, dest = null;
  const f0 = window.fetch; window.fetch = (u, o) => { if (String(u).includes('/api/upload') && o && o.body) window.__up.push([(o.headers || {})['Content-Type'], o.body.size]); return f0(u, o); };
  const setup = () => { if (ac) return; ac = new AudioContext(); dest = ac.createMediaStreamDestination();
    const n = ac.createBufferSource(), nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.004;
    n.buffer = nb; n.loop = true; n.connect(dest); n.start(); };
  navigator.mediaDevices.getUserMedia = async (c) => { setup(); await ac.resume(); const s = new MediaStream(dest.stream.getAudioTracks().map((t) => t.clone()));
    if (c.video) { const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120; const x = cv.getContext('2d'); setInterval(() => { x.fillStyle = '#' + Math.floor(Math.random() * 4095).toString(16).padStart(3, '0'); x.fillRect(0, 0, 160, 120); }, 200); s.addTrack(cv.captureStream(5).getVideoTracks()[0]); }
    window.__S.push(s); return s; };
  window.__play = async (b64, text) => { const bin = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0)), buf = await ac.decodeAudioData(bin.buffer); const s = ac.createBufferSource(); s.buffer = buf; s.connect(dest); s.start();
    (window.__srs || []).forEach((r) => r._hear(text, buf.duration * 1000)); return buf.duration; };
  // the interviewer's recorded lines take seconds each: the test keeps who said what and at which speed, and ends at once
  const w = setInterval(() => { if (window.DSpeak) { clearInterval(w); DSpeak.speak = (lines, r, o = {}) => { window.__said.push([lines[0][1], r]);
    // D: a line that keeps playing a real recording until the student interrupts it (DSpeak.stop pauses DSpeak.el)
    if (window.__long) { const a = DSpeak.el; a.onended = null; a.loop = true; a.src = '/voice/f00318dec.mp3'; a.play().catch(() => {}); return; }
    setTimeout(() => o.onEnd && o.onEnd(), 60); }; } }, 5);
  if (!withSR) { delete window.SpeechRecognition; delete window.webkitSpeechRecognition; window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined; return; }
  // TEST STAND-IN for the browser's speech recognition (headless Chromium has no working one). While a clip plays it
  // reports the clip's known text word by word as «interim», then the whole sentence as «final», like Chrome does.
  window.__srs = [];
  class StandInRecognition { constructor() { this.fin = []; this.on = false; window.__srs.push(this); } start() { this.on = true; } stop() { this.on = false; setTimeout(() => this.onend && this.onend(), 30); } abort() { this.stop(); }
    _res(list) { return list.map((t, i) => Object.assign([{ transcript: t.text }], { isFinal: t.fin })); }
    _hear(text, ms) { if (!this.on || !text) return; const w = text.split(' '); let i = 0;
      const iv = setInterval(() => { if (!this.on) return clearInterval(iv); i++; const done = i >= w.length;
        const list = this.fin.map((t) => ({ text: t, fin: true })); if (done) { this.fin.push(text); list.push({ text, fin: true }); clearInterval(iv); } else list.push({ text: w.slice(0, i).join(' '), fin: false });
        this.onresult && this.onresult({ resultIndex: this.fin.length - (done ? 1 : 0), results: this._res(list) }); }, Math.max(40, ms / w.length)); } }
  window.SpeechRecognition = StandInRecognition;
};

// the student: every time the room starts listening, answers what the interviewer said last, from a script:
// script[line the interviewer said last] = list of clips (or 'silent' / 'done:<clip>' = speak, then press the button)
async function student(p, script, log) {
  for (let k = 0; k < 80; k++) {
    await p.waitForFunction(() => document.getElementById('ivSum') || document.querySelector('#ivDone:not([data-t])'), null, { timeout: 60000 });
    if (await p.$('#ivSum')) return;
    const de = await p.evaluate(() => { const b = document.getElementById('ivDone'); b.dataset.t = '1'; return document.getElementById('ivDe').textContent; });
    const q = script[de] || []; const step = q.length > 1 ? q.shift() : q[0]; log.push([de, step]);
    if (!step || step === 'silent') continue;
    const [how, clip] = step.includes(':') ? step.split(':') : ['', step];
    const sec = await p.evaluate(([b, t]) => window.__play(b, t), [CLIP[clip], ANS[clip]]);
    if (how === 'done') { await p.waitForTimeout(sec * 1000 + 300); await p.click('#ivDone').catch(() => {}); }
    if (how === 'shot' && SH) { await p.waitForTimeout(sec * 600); await shot(p, 'live_words'); }
  }
}

(async () => {
  sql("DELETE FROM hits"); sql("DELETE FROM settings WHERE key = 'plan_access'");
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  await call('/api/admin/settings', { plan_access: { sections: {} } }, A, 'PUT').catch(() => {});
  const enrol = async (email, levels, pkg) => { const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels, package: pkg, months: 1, sessions: 0, trainer_id: '' }, A); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); return uid; };
  const b = await chromium.launch();
  try {
    const P = await reg('lv'); await enrol(P.email, ['B1'], 'pro');
    const bank = (await call('/learn/lv/paid/interview.json', null, P.c)).j, FU = bank.live.follow;
    ok('bank: live follow-up lines for both interviewers', !!(FU && FU.A && FU.B && FU.A.elab && FU.B.noinput));

    // ---------------------------------------------------------------- C. the rules
    const c0 = await b.newContext(); await c0.addCookies(cookies(P.c)); const p0 = await c0.newPage(); await p0.goto(L + '/app/'); await appReady(p0);
    // the new app keeps its rules to itself; the same answers are measured in platform/tests/unit/interview.test.ts
    if (await p0.evaluate(() => !!window.DDIvLive)) {
    const R = await p0.evaluate(() => { const V = window.DDIvLive, S = () => ({ fu: 0, maxFu: 3, asked: new Set(), scores: [] });
      const q = (de, x) => ({ id: 'x', de, kw: ['Vertrag'], ...(x || {}) }), m = (t, sec) => V.measure(t, q(''), { speechMs: sec * 1000, latencyMs: 900 });
      const long = 'Ich arbeite seit zwei Jahren im Team und das macht mir viel Spaß, weil die Kollegen nett sind und ich viel lerne, deshalb bleibe ich gern dort und möchte weiter wachsen, zum Beispiel mit einer Schulung.';
      const st = S(); st.fu = 3;
      const hard = S(); hard.scores = [0.2, 0.25];
      return {
        silent: V.next(m('', 0.2), q('Wo wohnen Sie?'), S()).act,
        rep: V.next(m('Können Sie das bitte wiederholen?', 2), q('Wo wohnen Sie?'), S()).act,
        short: V.next(m('In Köln.', 1.5), q('Wo wohnen Sie?'), S()).kind,
        shortNoWords: V.next(m('', 4), q('Wo wohnen Sie?'), S()).kind,
        why: V.next(m('Ich möchte gern in Deutschland arbeiten und dort eine neue Stelle mit guten Kollegen finden, das ist mein Ziel.', 9), q('Warum möchten Sie in Deutschland arbeiten?'), S()).kind,
        example: V.next(m('Ich bin sehr geduldig und freundlich und ich arbeite gern mit Menschen zusammen, das ist eine Stärke von mir.', 9), q('Was ist Ihre größte Stärke?'), S()).kind,
        challenge: V.next(V.measure(long, q('', { kw: ['Team', 'Kollegen'] }), { speechMs: 30000 }), q('Erzählen Sie von Ihrer Erfahrung im Team.'), S()).kind,
        nofu: V.next(m('In Köln.', 1.5), q('Wo wohnen Sie?', { nofu: true }), S()).act,
        limit: V.next(m('In Köln.', 1.5), q('Wo wohnen Sie?'), st).act,
        good: V.next(m(long, 30), q('Wo wohnen Sie?'), S()).act,
        weak: V.level(hard), early: V.level({ scores: [0.1] }),
        stats2: V.measure('Ich hämmere, ähnlich wie Thomas, mhmm nicht.', q(''), {}),
        stats: V.measure('Äh, ich komme, ähm, aus Kairo, weil ich dort wohne. Mein Vertrag ist fertig.', q(''), { speechMs: 6000, latencyMs: 1200 }),
      }; });
    const V2 = R.stats2; ok('rules: «äh» inside words (hämmere, ähnlich, Thomas) is not a hesitation; «mhmm» is', V2.fillers === 1, String(V2.fillers));
    ok('rules: nothing heard → «I can\'t hear you»', R.silent === 'noinput', R.silent);
    ok('rules: «können Sie das wiederholen» → repeat', R.rep === 'repeat', R.rep);
    ok('rules: short answer → «please explain in more detail» (with words and from speaking time alone)', R.short === 'elab' && R.shortNoWords === 'elab', R.short + '/' + R.shortNoWords);
    ok('rules: «Warum…?» without a reason → «why exactly?»', R.why === 'why', R.why);
    ok('rules: strengths question without an example → «give me an example»', R.example === 'example', R.example);
    ok('rules: full answer on experience → «what was the biggest challenge?»', R.challenge === 'challenge', R.challenge);
    ok('rules: no follow-up on «nofu» questions, none past the limit, none after a complete answer', R.nofu === 'go' && R.limit === 'go' && R.good === 'go', [R.nofu, R.limit, R.good].join());
    ok('rules: two weak answers → hard questions left out, slower questions; not after one answer', R.weak.skipHard && R.weak.rate < 1 && !R.early.skipHard, JSON.stringify(R.weak));
    ok('rules: measures words, linking words, reasons, hesitation words, key points, response time', R.stats.words === 14 && R.stats.links === 1 && R.stats.reason && R.stats.fillers === 2 && R.stats.kwShare === 1 && R.stats.latencyMs === 1200 && R.stats.wpm === 140, JSON.stringify(R.stats));
    }
    await c0.close();

    // ---------------------------------------------------------------- A. visa interview with live words
    const open = async (withSR, track, dev, long) => {
      const c = await b.newContext({ ...devices[dev || 'Pixel 7'] }); await c.addCookies(cookies(P.c)); if (long) await c.addInitScript(() => { window.__long = true; });
      await c.addInitScript(() => { try { localStorage.setItem('dd_lang', 'en'); localStorage.setItem('dd_welcome_seen', '1'); } catch {} });
      await c.addInitScript(MIC, withSR);
      const p = await c.newPage(), errs = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
      // the recorded student knows the answers to the first questions of the bank (visa 1-6, call centre 1-8): the page gets only those
      await p.route('**/learn/lv/paid/interview.json*', async (r) => { const x = await r.fetch(); if (!x.ok()) return r.fulfill({ response: x }); const d = await x.json(); d.tracks.forEach((t) => { t.q = t.q.filter((q) => +q.id.replace(/\D/g, '') <= (t.id === 'visum' ? 6 : 8)); }); await r.fulfill({ response: x, json: d }); });
      await p.goto(L + '/app/'); await appReady(p); await openTab(p, 'interview'); await p.waitForSelector(`[data-ivgo='["interview","${track}"]']`);
      await p.click(`[data-ivgo='["interview","${track}"]']`); await p.waitForSelector('#ivGo');
      const fit = await p.evaluate(() => ({ w: innerWidth, vv: Math.round(visualViewport.width), sw: document.documentElement.scrollWidth, nocam: !!document.getElementById('ivNoCam').getClientRects().length }));
      ok(`${dev || 'Pixel 7'}: briefing fits the screen (no wider layout), «no camera?» only after a failure`, fit.w === fit.vv && fit.sw <= fit.vv && !fit.nocam, JSON.stringify(fit));
      const lw = await p.$('#ivLW'); ok(`${dev || 'Pixel 7'}: «show my words» offered only where the browser has speech recognition, off by default, says where the voice goes`, withSR ? !!lw && !(await lw.isChecked()) && /Google/.test(await p.$eval('#ivLW', (x) => x.closest('label').textContent)) : !lw);
      if (withSR) await p.check('#ivLW');
      await p.check('#ivDress'); await p.click('#ivCam'); await p.waitForSelector('#ivPrev video');
      { const ai = await p.$('#ivSendAudio'); ok(`${dev || 'Pixel 7'}: «upload my recordings for feedback» is offered, off by default, names the outside services`, !!ai && !(await ai.isChecked()) && /Groq/.test(await p.$eval('#ivSendAudio', (x) => x.closest('.ivCk').textContent))); }
      await p.check('#ivSendAudio');
      await p.click('#ivGo'); if (long) return { c, p, errs }; await p.waitForSelector('#ivHear');
      const room = await p.evaluate(() => { const r = document.getElementById('ivRoom').getBoundingClientRect(), h = document.getElementById('ivHear').getBoundingClientRect(), vw = visualViewport.width; return { w: Math.round(r.width), vw: Math.round(vw), btns: [...document.querySelectorAll('#ivRoom button')].every((b) => { const q = b.getBoundingClientRect(); return q.left >= 0 && q.right <= vw + 1; }), hear: h.bottom <= innerHeight }; });
      ok(`${dev || 'Pixel 7'}: the room fills the screen, every button inside it`, room.w === room.vw && room.btns && room.hear, JSON.stringify(room));
      await p.click('#ivHear');
      return { c, p, errs, ups: () => p.evaluate(() => window.__up) };
    };
    const V1 = bank.tracks.find((t) => t.id === 'visum'), Q = Object.fromEntries(V1.q.map((q) => [q.id, q.de])), F = FU[V1.iv.voice];
    const A1 = await open(true, 'visum'), pA = A1.p, logA = [];
    // watch the caption line of the student while they speak
    await pA.evaluate(() => { window.__me = []; new MutationObserver(() => { const t = document.querySelector('#ivMe .de'); if (t && t.textContent) window.__me.push(t.textContent); }).observe(document.body, { subtree: true, childList: true, characterData: true }); });
    const t0 = Date.now();
    await student(pA, { [Q.vi1]: ['shot:vi1'], [Q.vi2]: ['vi2a'], [F.elab]: ['vi2b'], [Q.vi3]: ['rep', 'rep2', 'vi3'], [Q.vi4]: ['vi4'], [Q.vi5]: ['vi5'], [Q.vi6]: ['silent'], [F.noinput]: ['vi6'] }, logA);
    await pA.waitForSelector('#ivSum:not([aria-busy])', { timeout: 30000 });
    const said = await pA.evaluate(() => window.__said), lines = said.map((s) => s[0]), me = await pA.evaluate(() => window.__me);
    const after = (a, b2) => { const i = lines.indexOf(a); return i >= 0 && lines[i + 1] === b2; };
    ok('A: the student\'s words appear while they speak (word by word)', me.some((t) => /^Ich möchte nach$/.test(t)) && me.some((t) => /Visum\.$/.test(t)), me.slice(0, 3).join(' | '));
    ok('A: every turn ended by itself after a pause: the Done button was never pressed', logA.every(([, s]) => !/^done:/.test(s || '')) && logA.length >= 9, String(logA.length));
    ok('A: short answer on the money question → follow-up «etwas genauer erklären»', after(Q.vi2, F.elab), lines.slice(lines.indexOf(Q.vi2), lines.indexOf(Q.vi2) + 2).join(' → '));
    ok('A: no follow-up after the full answers (questions 1, 4, 5)', !after(Q.vi1, F.elab) && !after(Q.vi4, F.elab) && !after(Q.vi5, F.elab) && said.filter(([t]) => Object.values(F).includes(t) && t !== F.repeat && t !== F.slow && t !== F.noinput).length === 1);
    const r1 = lines.indexOf(F.repeat), r2 = lines.indexOf(F.slow);
    ok('A: «bitte wiederholen» → «Natürlich. Ich wiederhole die Frage.» and the question again', r1 > 0 && lines[r1 + 1] === Q.vi3 && said[r1 + 1][1] === 1);
    ok('A: asked again → «etwas langsamer» and the question read slower', r2 > r1 && lines[r2 + 1] === Q.vi3 && said[r2 + 1][1] < 1, JSON.stringify(said[r2 + 1]));
    ok('A: silence → «Ich höre Sie leider nicht…», then the answer is taken', after(Q.vi6, F.noinput));
    const upA = await A1.ups(); ok('A: one upload per question (the follow-up reply is in the same recording), all real audio', upA.length === 6 && upA.every(([t, n]) => /^audio\//.test(t) && n > 3000), JSON.stringify(upA));
    const repA = await pA.evaluate(() => ({ sum: document.getElementById('ivSum').innerText, rows: [...document.querySelectorAll('.ivT .r')].map((r) => r.innerText.replace(/\s+/g, ' ')), log: [...document.querySelectorAll('.ivLog li')].map((l) => l.className + ': ' + l.innerText.replace(/\s+/g, ' ')), cards: document.querySelectorAll('#ivList .card').length, print: !!document.getElementById('ivPrint'), sx: document.documentElement.scrollWidth <= document.documentElement.clientWidth }));
    ok('A: report header: interview, interviewer, date, duration, questions, follow-ups', /Visa|Visum/.test(repA.sum) && /Frau Schulz/.test(repA.sum) && /\d\d:\d\d/.test(repA.sum) && /6\/6/.test(repA.sum) && /1 follow-up/.test(repA.sum), repA.sum.replace(/\s+/g, ' ').slice(0, 200));
    ok('A: competency table with the AI scores and our own measures (response time, speaking time, speed, linking words, reasons, key points)', repA.rows.length >= 9 && ['Content', 'German', 'Time to answer', 'Speaking time', 'Speech rate', 'Linking words', 'Answers with a reason', 'Key points'].every((k) => repA.rows.some((r) => r.startsWith(k))), repA.rows.map((r) => r.split(' ')[0]).join());
    ok('A: full transcript: interviewer lines and the student\'s own words in order', repA.log.some((l) => /^iv/.test(l) && l.includes(F.elab)) && repA.log.some((l) => /^me/.test(l) && l.includes('Sperrkonto')) && repA.log.some((l) => /^me/.test(l) && /wiederholen/.test(l)) && repA.log.length >= 25, String(repA.log.length));
    ok('A: one card per question, printable, fits the phone', repA.cards === 6 && repA.print && repA.sx);
    { const tp = await pA.evaluate(() => ({ y: Math.round(scrollY), top: Math.round(document.getElementById('ivSum').getBoundingClientRect().top), h: innerHeight, se: document.scrollingElement.scrollTop, ae: document.activeElement && (document.activeElement.id || document.activeElement.tagName) })); ok('A: the report opens at its top', tp.y === 0 && tp.top < tp.h / 2, JSON.stringify(tp)); }
    const wpm = repA.rows.find((r) => r.startsWith('Speech rate')); ok('A: words per minute in a human range (pauses between words count as speaking)', wpm && +wpm.match(/(\d+)/)[1] >= 70 && +wpm.match(/(\d+)/)[1] <= 190, wpm);
    await shot(pA, 'report_full', { fullPage: true });
    await pA.emulateMedia({ media: 'print' });
    const pr = await pA.evaluate(() => ({ rep: getComputedStyle(document.getElementById('ivReport')).visibility, nav: [...document.querySelectorAll('header, #nav, .tabs')].every((x) => getComputedStyle(x).visibility === 'hidden'), btn: document.getElementById('ivPrint').getClientRects().length, audio: [...document.querySelectorAll('#ivReport audio')].every((a) => !a.getClientRects().length), text: getComputedStyle(document.querySelector('#ivList .card h3')).visibility }));
    ok('A: print view shows only the report, without buttons and players', pr.rep === 'visible' && pr.text === 'visible' && pr.nav && pr.btn === 0 && pr.audio, JSON.stringify(pr));
    await pA.emulateMedia({ media: 'screen' });
    ok('A: camera and microphone off after the interview', await pA.evaluate(() => window.__S.length > 0 && window.__S.every((s) => s.getTracks().every((t) => t.readyState === 'ended'))));
    ok('A: no script errors', A1.errs.length === 0, A1.errs.slice(0, 2).join(' | '));
    console.log(`   (A took ${Math.round((Date.now() - t0) / 1000)} s)`);
    await A1.c.close();

    // ---------------------------------------------------------------- B. call-centre interview, no speech recognition
    const C1 = bank.tracks.find((t) => t.id === 'callcenter'), QC = Object.fromEntries(C1.q.map((q) => [q.id, q.de])), FC = FU[C1.iv.voice];
    const B1 = await open(false, 'callcenter', 'Galaxy S9+'), pB = B1.p, logB = [];
    ok('B: this browser has no speech recognition', await pB.evaluate(() => !window.SpeechRecognition && !window.webkitSpeechRecognition));
    await student(pB, { [QC.cc1]: ['s1'], [FC.elab]: ['s3'], [QC.cc2]: ['s2'], [QC.cc3]: ['done:s4'], [QC.cc4]: ['s4'], [QC.cc5]: ['s3'], [QC.cc6]: ['s1'], [QC.cc7]: ['s2'], [QC.cc8]: ['s4'] }, logB);
    await pB.waitForSelector('#ivSum:not([aria-busy])', { timeout: 30000 });
    const saidB = await pB.evaluate(() => window.__said), linesB = saidB.map((s) => s[0]);
    ok('B: short answers get «etwas genauer erklären», at most 3 per interview', linesB.filter((t) => t === FC.elab).length === 3 && linesB.indexOf(FC.elab) === linesB.indexOf(QC.cc1) + 1, String(linesB.filter((t) => t === FC.elab).length));
    ok('B: after two weak answers the hard question (strengths and weaknesses) is left out', !linesB.includes(QC.cc6) && logB.every(([d]) => d !== QC.cc6));
    const rate = (q) => (saidB.find(([t]) => t === q) || [])[1];
    ok('B: the first questions at normal speed, later ones slower', rate(QC.cc1) === 1 && rate(QC.cc2) === 1 && rate(QC.cc4) < 1 && rate(QC.cc8) < 1, [QC.cc1, QC.cc4, QC.cc8].map(rate).join());
    ok('B: the button still ends a turn (question 3), the others ended by a pause', logB.some(([d, s]) => d === QC.cc3 && s === 'done:s4'));
    const upB = await B1.ups(); ok('B: one upload per question asked (7 of 8)', upB.length === 7, JSON.stringify(upB));
    const repB = await pB.evaluate(() => ({ comp: document.getElementById('ivComp').innerText, log: [...document.querySelectorAll('.ivLog li.me')].map((l) => l.innerText.replace(/\s+/g, ' ')), sx: document.documentElement.scrollWidth <= document.documentElement.clientWidth }));
    ok('B: report says the hardest question was left out, and why', /left out 1 of the hardest/.test(repB.comp), repB.comp.slice(-200));
    ok('B: transcript takes the student\'s words from the feedback transcript', repB.log.some((l) => /Ich heiße Sara/.test(l)), repB.log.slice(1, 3).join(' | '));
    ok('B: report fits the phone, no script errors', repB.sx && B1.errs.length === 0, B1.errs.slice(0, 2).join(' | '));
    await shot(pB, 'report_weak_full', { fullPage: true });
    await B1.c.close();

    // ---------------------------------------------------------------- D. interrupting the interviewer, phases, waveform
    {
      const D1 = await open(false, 'visum', 'Pixel 7', true), pD = D1.p;
      // the opening line keeps playing (a real recording on loop) until the student interrupts it
      await pD.waitForFunction(() => window.DSpeak && !DSpeak.el.paused && DSpeak.el.currentTime > 0.2 && document.getElementById('ivSkip'), null, { timeout: 20000 });
      const ph0 = await pD.evaluate(() => ({ ph: document.getElementById('ivRoom').dataset.ph, chip: document.getElementById('ivPh').textContent, btn: document.getElementById('ivSkip').getAttribute('aria-label') }));
      ok('D: while the interviewer speaks: phase chip «Interviewer speaking», interrupt button with a label', ph0.ph === 'iv' && /Interviewer speaking/.test(ph0.chip) && !!ph0.btn, JSON.stringify(ph0));
      const cut = (sel) => pD.evaluate((sel) => { const t = performance.now(); document.getElementById('ivSkip').click(); return { paused: DSpeak.el.paused, ms: +(performance.now() - t).toFixed(1) }; });
      const c0 = await cut();
      ok('D: interrupting the greeting stops the recording at once (same task, under 50 ms)', c0.paused && c0.ms < 50, JSON.stringify(c0));
      await pD.waitForSelector('#ivHear', { timeout: 3000 }); ok('D: after the interrupted greeting the room goes on (the «I can hear you» button)', true);
      await pD.click('#ivHear');
      await pD.waitForFunction(() => !DSpeak.el.paused && DSpeak.el.currentTime > 0.2 && document.getElementById('ivSkip') && document.getElementById('ivRoom').dataset.ph === 'iv', null, { timeout: 20000 });
      const c1 = await cut(); const tq = Date.now();
      await pD.waitForSelector('#ivDone', { timeout: 3000 }); const wait = Date.now() - tq;
      const ph1 = await pD.evaluate(() => ({ ph: document.getElementById('ivRoom').dataset.ph, chip: document.getElementById('ivPh').textContent, skip: !!document.getElementById('ivSkip'), paused: DSpeak.el.paused }));
      ok('D: interrupting a question: audio stopped, the answer starts right away (no 0.7 s pause), phase «Your turn»', c1.paused && ph1.paused && wait < 600 && ph1.ph === 'you' && /Your turn/.test(ph1.chip) && !ph1.skip, JSON.stringify({ c1, wait, ph1 }));
      // the student speaks: the waveform shows the voice (bars drawn on the canvas)
      await pD.evaluate(([b, t]) => window.__play(b, t), [CLIP.vi1, ANS.vi1]); await pD.waitForTimeout(900);
      const wv = await pD.evaluate(() => { const c = document.getElementById('ivWave'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
        return { shown: !document.getElementById('ivMt').hidden, px: n, all: c.width * c.height }; });
      ok('D: the waveform is visible and drawn while the student speaks', wv.shown && wv.px > wv.all * 0.04, JSON.stringify(wv));
      ok('D: waveform has its own space between the timer and controls', await pD.evaluate(() => {
        const box=id=>document.getElementById(id).getBoundingClientRect();
        return box('ivSt').bottom <= box('ivWave').top && box('ivWave').bottom <= box('ivDone').top;
      }));
      await shot(pD, 'barge_turn');
      pD.on('dialog', (d) => d.accept()); await pD.click('#ivEnd'); await pD.waitForFunction(() => !document.getElementById('ivRoom'), null, { timeout: 10000 });
      ok('D: interview ended: no audio left playing, camera and microphone off', await pD.evaluate(() => DSpeak.el.paused && window.__S.every((s) => s.getTracks().every((t) => t.readyState === 'ended'))));
      ok('D: no script errors', D1.errs.length === 0, D1.errs.slice(0, 2).join(' | '));
      await D1.c.close();
    }
  } finally { await call('/api/admin/settings', { plan_access: { sections: {} } }, A, 'PUT').catch(() => {}); sql("DELETE FROM settings WHERE key = 'plan_access'"); await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); try { sql("DELETE FROM settings WHERE key = 'plan_access'"); } catch {} process.exit(1); });
