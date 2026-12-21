// Live interview engine (recovery phase 3): turn-taking from the microphone, live words, adaptive follow-up questions and
// the numbers of the final report. Free browser features only – nothing here calls a paid service:
//   - turns():  Web Audio level of the student's own microphone → «started speaking» / «finished» (end of turn after a pause)
//   - words():  the browser's speech recognition where it exists (Chrome/Android, Safari); null elsewhere – the interview
//               then works on the pauses alone and the words arrive after each answer from the existing transcription
//   - measure() / next(): what the answer contained and what the interviewer does next (rules, no AI)
// Used by app/interview.js (the room). The engine is separate so tests can check the rules without a microphone.
window.DDIvLive = (() => {
  const RE = {
    reason: /\b(weil|denn|deshalb|deswegen|darum|daher|da ich|aus diesem grund|damit)\b/i,
    example: /\b(zum beispiel|z\.?\s?b\.?|beispielsweise|einmal|letztes jahr|letzten monat|als ich|damals|in meinem praktikum|in meiner arbeit)\b/i,
    link: /\b(weil|denn|deshalb|dass|wenn|obwohl|damit|außerdem|trotzdem|zuerst|danach|dann|zum beispiel|aber|sondern|also)\b/gi,
    filler: /(?<!\p{L})(äh+m*|öhm+|m?hm+)(?!\p{L})/giu,   // \b does not see ä as a letter: Unicode letter boundaries
    repeat: /\b(wiederholen|wie bitte|noch ?(ein)?mal|nicht verstanden|langsamer)\b/i,
    exampleQ: /\b(situation|stärke|schwäche|schwierigkeit|team|stress|erfahrung|beispiel)\b/i,
  };
  const words = (t) => (String(t || "").match(/[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*/g) || []).length;

  // ---------------------------------------------------------------- what an answer contained
  function measure(text, q, m) {
    const t = String(text || ""), w = words(t), kw = (q && q.kw) || [];
    const hits = kw.filter((k) => t.toLowerCase().includes(String(k).toLowerCase()));
    const speech = Math.max(0, (m && m.speechMs) || 0) / 1000;
    return {
      words: w, speechSec: Math.round(speech * 10) / 10, wpm: speech >= 3 && w ? Math.round((w / speech) * 60) : null,
      latencyMs: m && m.latencyMs != null ? Math.round(m.latencyMs) : null,
      links: (t.match(RE.link) || []).length, fillers: (t.match(RE.filler) || []).length,
      reason: RE.reason.test(t), example: RE.example.test(t), kw: hits, kwShare: kw.length ? hits.length / kw.length : null,
      repeatAsk: w <= 12 && RE.repeat.test(t), heard: w > 0 || speech >= 0.3,
    };
  }
  // 0..1: how full the answer was (words or speaking time when there are no words yet), linking words, key points
  function quality(x) {
    const amount = x.words ? Math.min(1, x.words / 45) : Math.min(1, x.speechSec / 25);
    const link = Math.min(1, x.links / 3), kw = x.kwShare == null ? amount : x.kwShare;
    return Math.round((0.5 * amount + 0.25 * link + 0.25 * kw) * 100) / 100;
  }

  // ---------------------------------------------------------------- what the interviewer does next
  // state: { fu: follow-ups asked so far, maxFu, asked: Set of question ids with a follow-up, scores: [quality, ...] }
  // returns { act: "noinput" | "repeat" | "follow", kind } or { act: "go" }
  function next(x, q, state, o = {}) {
    if (!x.heard) return { act: "noinput" };
    if (x.repeatAsk) return { act: "repeat" };
    if (o.followUp === false || q.nofu || state.asked.has(q.id) || state.fu >= state.maxFu) return { act: "go" };
    const isWhy = /^\s*(warum|wieso|weshalb)\b/i.test(q.de), words = x.words, hasWords = words > 0;
    const short = hasWords ? words < 14 : x.speechSec < 7;
    // Short factual answers need no extra filler. Ask for missing evidence before more detail.
    if (hasWords && words >= 5 && isWhy && !x.reason) return { act: "follow", kind: "why" };
    if (hasWords && words >= 5 && RE.exampleQ.test(q.de) && !x.example) return { act: "follow", kind: "example" };
    if (short && hasWords && x.kwShare === 1 && !isWhy && words >= 5) return { act: "go" };
    if (short) return { act: "follow", kind: "elab" };
    if (quality(x) >= 0.75 && RE.exampleQ.test(q.de)) return { act: "follow", kind: "challenge" };
    return { act: "go" };
  }
  // after a few answers: a student who struggles is not given the «hard» questions; their questions are read slower
  function level(state) {
    const s = state.scores; if (s.length < 2) return { skipHard: false, rate: 1 };
    const avg = s.reduce((a, b) => a + b, 0) / s.length;
    return { skipHard: avg < 0.35, rate: avg < 0.35 ? 0.9 : 1, avg: Math.round(avg * 100) / 100 };
  }

  // ---------------------------------------------------------------- turn-taking from the microphone level
  // calls o.onStart() when the student starts speaking, o.onEnd() after o.endSilence ms of quiet following at least
  // o.minSpeech ms of speech (0.9 s longer after a very short answer), o.onLevel(0..1) all the time. The noise floor adapts while nobody speaks.
  function turns(stream, o = {}) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC || !stream || !stream.getAudioTracks().length) return null;
    const cfg = { endSilence: 1700, minSpeech: 900, ...o };
    const ac = new AC(), src = ac.createMediaStreamSource(new MediaStream(stream.getAudioTracks())), an = ac.createAnalyser();
    an.fftSize = 1024; src.connect(an); if (ac.state === "suspended") ac.resume().catch(() => {});
    const buf = new Float32Array(an.fftSize); let floor = 0.004, speechMs = 0, quietMs = 0, first = null, lastVoice = 0, last = performance.now(), ended = false;
    const t0 = performance.now();
    const iv = setInterval(() => {
      const now = performance.now(), dt = now - last; last = now; an.getFloatTimeDomainData(buf);
      let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; const rms = Math.sqrt(s / buf.length);
      const voiced = rms > Math.max(0.012, floor * 3.2);
      if (!voiced) floor = Math.max(0.002, floor * 0.97 + rms * 0.03);
      cfg.onLevel && cfg.onLevel(Math.min(1, rms / 0.12));
      if (voiced) { speechMs += dt; quietMs = 0; lastVoice = now; if (first == null && speechMs >= 150) { first = now - speechMs; cfg.onStart && cfg.onStart(first - t0); } }
      else if (first != null) { quietMs += dt; const need = speechMs >= cfg.minSpeech ? cfg.endSilence : cfg.endSilence + 900;   // a short «Ja.» ends too, after a longer pause
        if (!ended && speechMs >= 250 && quietMs >= need) { ended = true; cfg.onEnd && cfg.onEnd(); } }
    }, 50);
    return {
      stop() { clearInterval(iv); try { src.disconnect(); ac.close(); } catch (e) {} },
      get speechMs() { return first == null ? 0 : Math.max(speechMs, lastVoice - first); },   // speaking time: first word to last word, the short pauses between words included (for words per minute)
      get voicedMs() { return speechMs; }, get latencyMs() { return first == null ? null : first - t0; }, get started() { return first != null; },
    };
  }

  // ---------------------------------------------------------------- live words (browser speech recognition)
  // null when the browser has none. o.onText(finalText, interimText) while the student speaks; stop() resolves the text.
  function recognizer(o = {}) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
    let r; try { r = new SR(); } catch (e) { return null; }
    r.lang = o.lang || "de-DE"; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
    let fin = "", alive = true, failed = null, resolveEnd; const done = new Promise((res) => (resolveEnd = res));
    r.onresult = (e) => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += (fin ? " " : "") + t.trim(); else interim += t; } o.onText && o.onText(fin, interim.trim()); };
    r.onerror = (e) => { failed = e.error || "error"; o.onError && o.onError(failed); };
    r.onend = () => { if (alive && !failed) { try { r.start(); return; } catch (e) {} } resolveEnd(fin); };   // Chrome ends after a pause: keep listening until stop()
    try { r.start(); } catch (e) { return null; }
    return { stop() { alive = false; try { r.stop(); } catch (e) { resolveEnd(fin); } setTimeout(() => resolveEnd(fin), 1200); return done; }, get failed() { return failed; }, get text() { return fin; } };
  }

  // ---------------------------------------------------------------- report numbers over the whole interview
  function summary(turnsDone) {
    const a = turnsDone.filter((x) => x.m), transcribed = a.filter((x) => x.m.words > 0), n = a.length || 1, sum = (f) => a.reduce((s, x) => s + (f(x) || 0), 0);
    const lat = a.map((x) => x.m.latencyMs).filter((v) => v != null), wpm = a.map((x) => x.m.wpm).filter((v) => v != null);
    return {
      answers: a.length, transcribed: transcribed.length, talkSec: Math.round(sum((x) => x.m.speechSec)), words: sum((x) => x.m.words),
      latencySec: lat.length ? Math.round((lat.reduce((s, v) => s + v, 0) / lat.length) / 100) / 10 : null,
      wpm: wpm.length ? Math.round(wpm.reduce((s, v) => s + v, 0) / wpm.length) : null,
      links: sum((x) => x.m.links), fillers: sum((x) => x.m.fillers), reasons: a.filter((x) => x.m.reason).length,
      kwShare: (() => { const k = transcribed.map((x) => x.m.kwShare).filter((v) => v != null); return k.length ? Math.round((k.reduce((s, v) => s + v, 0) / k.length) * 100) : null; })(),
      quality: Math.round((sum((x) => quality(x.m)) / n) * 100),
    };
  }
  return { measure, quality, next, level, turns, recognizer, summary, words, RE };
})();
