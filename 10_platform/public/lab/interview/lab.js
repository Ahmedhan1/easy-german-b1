// Live-interview lab (staff prototype). Frau Schulz speaks German (Piper in the browser, or the device voice), the
// student can interrupt her at any moment: a voice-activity detector on the microphone stops her playback at once,
// the student's words are recorded (with 0.5 s before the detected start), sent to our server for Groq Whisper, and
// Groq's streamed reply is spoken sentence by sentence while it is still being written. Nothing is stored.
// Timeline per turn (performance.now): voice onset, VAD end, STT done, first LLM text, first sentence synthesised,
// first audio playing. window.__lab exposes the state for the automated test (read only).
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const now = () => performance.now();
  const S = { track: "", level: "B1", voice: "piper", model: "", av: null, hist: [], gen: 0, state: "idle", ended: false, turns: [], events: [], live: null, cur: null, abort: null, mock: false };
  window.__lab = S;
  const ev = (k, x) => S.events.push(Object.assign({ k, t: Math.round(now()) }, x || {}));
  const STATE = { idle: "", speaking: "Frau Schulz spricht · Sie können jederzeit unterbrechen", listening: "Ich höre Ihnen zu …", thinking: "Einen Moment …", done: "Gespräch beendet" };
  function setState(s) {
    S.state = s; $("lstate").textContent = STATE[s] || "";
    const st = $("lstage"); st.classList.toggle("talk", s === "speaking"); st.classList.toggle("hear", s === "listening");
    if (S.av) { S.av.talk(s === "speaking"); S.av.listen(s === "listening"); }
    ev("state", { s });
  }
  const err = (t) => { const e = $("lerr"); e.textContent = t; e.hidden = !t; };
  // Frau Schulz is a woman: the tracks whose interviewer portrait is a man use the call-centre portrait
  const face = (id) => (["callcenter", "visum", "studium"].includes(id) ? id : "callcenter");

  // ---------- setup ----------
  async function init() {
    const r = await fetch("/api/me/ivchat", { credentials: "same-origin" }).catch(() => null);
    if (r && r.status === 401) { location.href = "/account/?next=/lab/interview/"; return; }
    const j = r ? await r.json().catch(() => ({})) : {};
    if (!r || !r.ok || !j.ok) { err(j.error === "preview" ? "الصفحة دي للفريق بس: ادخل بحساب المعاينة أو سجّل دخول الأدمن في نفس المتصفح." : "مش قادر أفتح النموذج دلوقتي."); $("lstart").disabled = true; return; }
    S.mock = !!j.mock;
    $("ltrack").innerHTML = j.tracks.map((t) => `<option value="${t.id}">${t.de} (${t.lv})</option>`).join("");
    S.tracks = j.tracks; const pre = () => { $("lpre").style.backgroundImage = `url(/app/avatar/${face($("ltrack").value)}.webp)`; };
    $("ltrack").addEventListener("change", pre); pre();
    if (!j.ai) { err("الذكاء الاصطناعي مش متاح دلوقتي (مفيش مفتاح Groq شغّال)."); $("lstart").disabled = true; }
  }

  // ---------- audio in: microphone, level, 0.5 s ring buffer, capture ----------
  let ac = null, mic = null, an = null, outAn = null, outGain = null, ring = [], ringLen = 0, cap = null, loop = 0;
  const V = { floor: 0.004, on: 0, off: 0, last: 0, onset: 0 };
  async function audioStart() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    await ac.resume();
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    const src = ac.createMediaStreamSource(mic);
    an = ac.createAnalyser(); an.fftSize = 1024; src.connect(an);
    const proc = ac.createScriptProcessor(2048, 1, 1), mute = ac.createGain(); mute.gain.value = 0;
    src.connect(proc); proc.connect(mute); mute.connect(ac.destination);
    proc.onaudioprocess = (e) => {
      const x = new Float32Array(e.inputBuffer.getChannelData(0));
      ring.push(x); ringLen += x.length;
      while (ringLen - ring[0].length > ac.sampleRate) { ringLen -= ring[0].length; ring.shift(); }
      if (cap) { cap.frames.push(x); cap.n += x.length; }
    };
    outGain = ac.createGain(); outAn = ac.createAnalyser(); outAn.fftSize = 1024; outGain.connect(outAn); outAn.connect(ac.destination);
    // automated demo only (tools/ivchat_demo.js sets window.__labRecord before the call): her voice and the microphone
    // mixed into one recording that the demo script saves. A person using the lab is never recorded.
    if (window.__labRecord && window.MediaRecorder) {
      const d = ac.createMediaStreamDestination(); outGain.connect(d); src.connect(d);
      const r = new MediaRecorder(d.stream); S.rec = { chunks: [], t0: Date.now(), r };
      r.ondataavailable = (e) => { if (e.data.size) S.rec.chunks.push(e.data); }; r.start(1000);
    }
  }
  const rms = (a) => { const d = new Float32Array(a.fftSize); a.getFloatTimeDomainData(d); let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * d[i]; return Math.sqrt(s / d.length); };
  function tick() {
    const t = now(), dt = V.last ? t - V.last : 20; V.last = t;
    const r = rms(an), o = rms(outAn), playing = S.state === "speaking";
    S.outRms = o; S.micRms = r;
    // while she speaks the bar is higher and the voice must last longer: the browser's echo cancellation removes most of
    // her voice from the microphone, what is left must not count as the student (to be checked on real phones/speakers)
    const thr = playing ? Math.max(0.03, V.floor * 5) : Math.max(0.012, V.floor * 3.2);
    const voiced = r > thr;
    $("lmeter").style.width = Math.min(100, Math.round(r * 400)) + "%";
    if (!voiced && r < V.floor * 3) V.floor = Math.max(0.001, V.floor * 0.98 + r * 0.02);
    if (voiced) { if (!V.on) V.onset = t; V.on += dt; V.off = 0; } else { V.off += dt; if (V.off > 150) V.on = 0; }
    if (!cap && S.state !== "done" && S.state !== "idle" && V.on >= (playing ? 220 : 150)) {
      if (playing || S.state === "thinking") interrupt(t);
      startCapture(V.onset);
    }
    if (cap) {
      if (voiced) cap.voiced += dt;
      const endSil = cap.voiced < 600 ? 1300 : 900, len = (t - cap.t0) / 1000;
      if ((V.off >= endSil && cap.voiced >= 250) || len > 30) endCapture(t);
      else if (V.off >= 2500 && cap.voiced < 250) { cap = null; ev("noise"); if (S.state === "listening") setState("listening"); }
    }
  }
  function startCapture(t0) {
    const pre = Math.round(ac.sampleRate * 0.5), all = new Float32Array(ringLen); let o = 0;
    for (const x of ring) { all.set(x, o); o += x.length; }
    cap = { frames: [all.subarray(Math.max(0, all.length - pre))], n: Math.min(pre, all.length), t0, voiced: 0, merge: S.state === "thinking" };   // the student went on talking before she answered: same answer
    if (S.state !== "listening") setState("listening");
    ev("capture", { t0: Math.round(t0) });
  }
  function endCapture(t) {
    const c = cap; cap = null;
    const pcm = new Float32Array(c.n); let o = 0; for (const x of c.frames) { pcm.set(x.subarray(0, Math.min(x.length, c.n - o)), o); o += x.length; if (o >= c.n) break; }
    ev("vadEnd", { sil: Math.round(V.off) });
    utterance(wav16(pcm, ac.sampleRate), { lastVoice: t - V.off, vadEnd: t, merge: c.merge, onset: c.t0, barge: !!c.barge });
  }
  function wav16(pcm, sr) {
    const k = sr / 16000, n = Math.floor(pcm.length / k), b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { let s = 0, a = Math.floor(i * k), e = Math.min(pcm.length, Math.floor((i + 1) * k)); for (let j = a; j < e; j++) s += pcm[j]; s /= Math.max(1, e - a); v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true); }
    return new Blob([b], { type: "audio/wav" });
  }

  // ---------- audio out: Piper or the device voice; stop() is immediate ----------
  function stopAudio() {
    const c = S.cur; S.cur = null;
    if (c) { try { c.stop(); } catch (e) { /* already ended */ } }
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* none */ }
  }
  const speed = () => ({ A1: 0.85, A2: 0.92 }[S.level] || 1);
  async function synth(text) {
    if (S.voice === "piper" && window.DDPiper) {
      const x = await DDPiper.synth(text, { speed: speed() });
      const b = ac.createBuffer(1, x.pcm.length, x.rate); b.copyToChannel(x.pcm, 0);
      return { buf: b, ms: x.ms };
    }
    return { text, ms: 0 };
  }
  function play(a, it) {
    return new Promise((done) => {
      if (a.buf) {
        const s = ac.createBufferSource(); s.buffer = a.buf; s.connect(outGain);
        s.onended = () => done(); S.cur = { stop: () => { s.onended = null; s.stop(); done(); } }; s.start();
      } else {
        const u = new SpeechSynthesisUtterance(a.text), vs = speechSynthesis.getVoices().filter((v) => /^de/i.test(v.lang));
        u.lang = "de-DE"; if (vs.length) u.voice = vs.find((v) => /female|anna|petra|helena|katja/i.test(v.name)) || vs[0]; u.rate = speed();
        u.onend = u.onerror = () => done(); S.cur = { stop: () => { u.onend = u.onerror = null; speechSynthesis.cancel(); done(); } }; speechSynthesis.speak(u);
      }
      it.started = now(); $("lsub").textContent = it.text; setState("speaking"); ev("play", { text: it.text });
    });
  }

  // ---------- the conversation ----------
  function log(entry) {
    const li = document.createElement("li"); li.className = entry.r === "iv" ? "iv" : "me"; li.textContent = entry.t; entry.li = li;
    if (entry.cut) li.classList.add("cut");
    $("llog").appendChild(li); li.scrollIntoView({ block: "nearest" });
  }
  const turnRow = (m) => {
    let tr = m.tr; if (!tr) { tr = m.tr = document.createElement("tr"); $("ltimes").tBodies[0].appendChild(tr); }
    const f = (x) => (x == null ? "–" : Math.round(x) + " ms");
    tr.innerHTML = `<td>${m.n}</td><td>${f(m.vad)}</td><td>${f(m.stt)}</td><td>${f(m.llm)}</td><td>${f(m.tts)}</td><td>${f(m.m2e)}</td><td>${f(m.barge)}</td><td>${m.server && m.server.usage ? m.server.usage.in + "+" + m.server.usage.out : "–"}</td>`;
  };
  // she was interrupted: stop at once, cancel her text stream, keep in the history what the student actually heard
  function interrupt(t) {
    const L = S.live, wasPlaying = S.state === "speaking";
    S.gen++; if (S.abort) S.abort.abort(); stopAudio();
    const stopAt = now();
    if (L) {
      const heard = L.items.filter((i) => i.started).map((i) => i.text).join(" ").trim();
      if (heard) { L.entry.t = heard; L.entry.cut = true; S.hist.push(L.entry); log(L.entry); }   // nothing heard yet: she simply did not answer
      S.live = null;
      if (wasPlaying) { L.m.barge = stopAt - V.onset; turnRow(L.m); }
    }
    if (cap) cap.barge = true;
    ev("interrupt", { stopMs: Math.round(stopAt - V.onset), wasPlaying });
    $("lsub").textContent = "";
  }
  async function utterance(wav, meta) {
    const g = ++S.gen, m = { n: S.turns.length + 1, vad: meta.vadEnd - meta.lastVoice, t: meta };
    S.turns.push(m); turnRow(m); setState("thinking");
    const t0 = now();
    const r = await fetch("/api/me/ivchat/stt?track=" + encodeURIComponent(S.track), { method: "POST", headers: { "Content-Type": "audio/wav" }, body: wav }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    m.stt = now() - t0; m.sttServer = j.ms; turnRow(m); ev("stt", { text: j.text, ms: Math.round(m.stt) });
    if (S.state === "done") return;
    const text = String(j.text || "").trim();
    if (!r || !r.ok) { if (g === S.gen) { err("مش قادر أفهم الصوت دلوقتي (STT)."); setState("listening"); } return; }
    if (!text || /^(untertitel|vielen dank\.?)$/i.test(text)) { if (g === S.gen) setState("listening"); ev("empty"); return; }   // silence that Whisper filled in
    // the words are kept even when the student already went on talking (a newer turn): they are part of the answer
    const last = S.hist[S.hist.length - 1];
    if (meta.merge && last && last.r === "me") { last.t += " " + text; last.li.textContent = last.t; }
    else { const e = { r: "me", t: text }; S.hist.push(e); log(e); }
    if (g !== S.gen) return;
    await speak(g, m);
  }
  // Frau Schulz's next turn: Groq streams text, every finished sentence is synthesised and queued at once
  async function speak(g, m) {
    const ctl = new AbortController(); S.abort = ctl;
    const entry = { r: "iv", t: "" }, items = [], L = (S.live = { entry, items, m });
    let synthChain = Promise.resolve(), playChain = Promise.resolve(), full = "", pend = "", t0 = now();
    const add = (sentence) => {
      const s = sentence.replace(/\[ENDE\]/g, "").trim(); if (!s) return;
      const it = { text: s, started: 0 }; items.push(it);
      const a = (synthChain = synthChain.then(() => (g === S.gen ? synth(s).then((x) => { if (m.tts == null) { m.tts = now() - t0 - (m.llm || 0); turnRow(m); } return x; }) : null)).catch((e) => { ev("ttsErr", { e: String(e) }); return null; }));
      playChain = playChain.then(async () => { const x = await a; if (!x || g !== S.gen) return; if (m.m2e == null && m.t) { m.firstAudio = now(); m.m2e = m.firstAudio - m.t.lastVoice; turnRow(m); } await play(x, it); });
    };
    const cut = () => { // a sentence end, or a long clause at a comma, makes a piece to speak
      for (;;) {
        const k = pend.search(/[.!?…](\s|$)/);
        if (k >= 0 && (k < pend.length - 1 || /\s$/.test(pend))) { add(pend.slice(0, k + 1)); pend = pend.slice(k + 1).replace(/^\s+/, ""); continue; }
        const c = pend.indexOf(", "); if (c > (items.length ? 70 : 18)) { add(pend.slice(0, c + 1)); pend = pend.slice(c + 2); continue; }   // the first piece may end at an early comma: she starts sooner
        break;
      }
    };
    try {
      const r = await fetch("/api/me/ivchat/turn", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ track: S.track, level: S.level, model: S.model || undefined, history: S.hist.map((h) => ({ r: h.r, t: h.t, cut: !!h.cut })) }) });
      if (!r.ok || !r.body) throw new Error("turn " + r.status);
      const rd = r.body.pipeThrough(new TextDecoderStream()).getReader(); let buf = "";
      for (;;) {
        const { value, done } = await rd.read(); if (done) break;
        buf += value; let i;
        while ((i = buf.indexOf("\n\n")) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 2);
          if (!line.startsWith("data:")) continue;
          const d = JSON.parse(line.slice(5));
          if (d.t) { if (m.llm == null) { m.llm = now() - t0; turnRow(m); } full += d.t; pend += d.t; cut(); }
          if (d.error) throw new Error("ai");
          if (d.done) { m.model = d.model; m.server = { first: d.first_ms, total: d.total_ms, usage: d.usage }; turnRow(m); }
        }
      }
      if (pend.trim()) add(pend); pend = "";
    } catch (e) {
      if (g !== S.gen) return;   // interrupted: interrupt() already kept what she said
      err("Frau Schulz مش قادرة ترد دلوقتي (Groq)."); S.live = null; setState("listening"); return;
    }
    await playChain;
    if (g !== S.gen || S.live !== L) return;
    if (/\[ENDE\]/.test(full)) S.ended = true;
    entry.t = full.replace(/\[ENDE\]/g, "").trim(); S.hist.push(entry); log(entry); S.live = null; S.cur = null;
    $("lsub").textContent = "";
    if (S.ended) finish(); else setState("listening");
  }

  // ---------- report ----------
  const med = (a) => { const x = a.filter((v) => v != null).sort((p, q) => p - q); return x.length ? Math.round(x[Math.floor(x.length / 2)]) : null; };
  async function finish() {
    S.gen++; if (S.abort) S.abort.abort(); stopAudio(); cap = null; clearInterval(loop); clearInterval(S.clock); setState("done");
    if (S.av) { S.av.talk(false); S.av.listen(false); }
    if (mic) mic.getTracks().forEach((t) => t.stop());
    const R = $("lreport"); R.hidden = false; R.innerHTML = "<h2>التقرير</h2><p role='status'>بنجهّز التقرير …</p>";
    const r = await fetch("/api/me/ivchat/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ track: S.track, level: S.level, lang: "ar", history: S.hist.map((h) => ({ r: h.r, t: h.t, cut: !!h.cut })) }) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    const T = S.turns, lat = { vad: med(T.map((m) => m.vad)), stt: med(T.map((m) => m.stt)), llm: med(T.map((m) => m.llm)), tts: med(T.map((m) => m.tts)), m2e: med(T.map((m) => m.m2e)), barge: med(T.map((m) => m.barge)) };
    S.report = { ok: !!j.ok, rep: j.report, lat };
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const p = j.report || {}, sc = p.scores || {};
    R.innerHTML = `<h2>التقرير</h2>` + (j.ok ? `<p><b>${esc(p.cefr)}</b> · ${esc(p.score)}/100</p>
      <div class="lsc">${Object.entries(sc).map(([k, v]) => `<div><b>${esc(v)}</b>${esc(k)}</div>`).join("")}</div>
      <p>${esc(p.summary)}</p><h3>نقط قوة</h3><ul>${(p.strengths || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <h3>تشتغل على</h3><ul>${(p.improve || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      ${(p.corrections || []).length ? `<h3>تصحيحات</h3><ul dir="ltr">${p.corrections.map((c) => `<li><s>${esc(c.original)}</s> → <b>${esc(c.corrected)}</b> <small>${esc(c.explanation)}</small></li>`).join("")}</ul>` : ""}
      ${(p.questions_asked || []).length ? `<h3>أسئلتك</h3><ul dir="ltr">${p.questions_asked.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <p><b>الخطوة الجاية:</b> ${esc(p.next_step)}</p>` : `<p>مش قادر أعمل التقرير دلوقتي.</p>`) +
      `<h3>التوقيتات (الوسيط)</h3><p dir="ltr">VAD end ${lat.vad ?? "–"} ms · STT ${lat.stt ?? "–"} ms · LLM first ${lat.llm ?? "–"} ms · TTS first ${lat.tts ?? "–"} ms · mouth→ear ${lat.m2e ?? "–"} ms · barge-in stop ${lat.barge ?? "–"} ms</p>`;
    R.scrollIntoView({ block: "start" });
  }

  $("lstart").addEventListener("click", async () => {
    err(""); S.track = $("ltrack").value; S.level = $("llevel").value; S.voice = $("lvoice").value; S.model = $("lmodel").value;
    $("lstart").disabled = true;
    try { await audioStart(); }
    catch (e) { err(e && e.name === "NotAllowedError" ? "محتاجين إذن الميكروفون: اسمح بيه من إعدادات المتصفح وجرّب تاني." : "مفيش ميكروفون شغّال على الجهاز ده."); $("lstart").disabled = false; return; }
    if (S.voice === "piper") {
      const st = $("lload"), seen = {};
      try { const x = await DDPiper.load((part, got, total) => { seen[part] = [got, total]; const g = Object.values(seen).reduce((a, v) => a + v[0], 0), tt = Object.values(seen).reduce((a, v) => a + (v[1] || 0), 0); st.textContent = `بنحمّل صوت Frau Schulz … ${Math.round(g / 1048576)} / ${Math.round(tt / 1048576) || "?"} MB`; }); S.voiceLoad = x.ms; st.textContent = ""; }
      catch (e) { S.voice = "browser"; st.textContent = "صوت Piper ما اتحمّلش، هنستخدم صوت الجهاز."; ev("piperFail", { e: String(e) }); }
    }
    $("lsetup").hidden = true; $("lroom").hidden = false;
    $("ltname").textContent = "· " + ((S.tracks || []).find((t) => t.id === S.track) || {}).de;
    // her face: the jaw follows the loudness of her voice as it is played (the output analyser), the eyes blink
    try { S.av = await DDPhotoAvatar($("lstage"), "A", face(S.track), { level: () => (outAn && S.state === "speaking" ? Math.min(1, rms(outAn) * 7) : 0) }); }
    catch (e) { ev("avatarFail", { e: String(e) }); }
    const c0 = Date.now(); S.clock = setInterval(() => { const s = Math.floor((Date.now() - c0) / 1000); $("lclock").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 1000);
    loop = setInterval(tick, 20);
    setState("thinking");
    speak(S.gen, { n: 0 });
  });
  $("lend").addEventListener("click", () => finish());
  for (const [b, panel] of [["ltog", "lside"], ["lmtog", "lmside"]]) $(b).addEventListener("click", () => { const open = $(panel).hidden; $(panel).hidden = !open; $(b).setAttribute("aria-expanded", String(open)); });
  init();
})();
