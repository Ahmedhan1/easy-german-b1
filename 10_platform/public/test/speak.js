// Shared German audio for the whole platform (app, placement test, level exams, trial, books).
// Every sentence and word of our content is recorded once with natural German voices (tools/voice_build.py,
// files in /voice/). A sentence without a recording falls back to the browser voice.
// The voices of the kids' course and of C1 (w, m, g, b) live on the books host: one site may only have 20,000 files.
//   DSpeak.speak([[who, text], ...], rate, {onPart(i, text), onEnd()})   who: "A" woman, "B" man, "N" narrator
//   DSpeak.stop()   DSpeak.split(text) -> sentences   DSpeak.has(text, who)
window.DSpeak = (() => {
  const base = (document.currentScript && /^https?:/.test(document.currentScript.src) ? new URL("/voice/", document.currentScript.src).href : "/voice/");
  const far = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) ? `http://${location.hostname}:8797/_dabei/voice/` : "https://books.dabeideutsch.com/_dabei/voice/";
  const file = (k) => ("wmgbsn".includes(k[0]) ? far : base) + k + ".mp3";
  const VO = { A: "f", B: "h", N: "h", C: "s", D: "n", W: "w", M: "m", G: "g", O: "b" };   // W, M: C1 woman and man; G, O: girl and boy (kids' course)
  // sentence split — the same rules as tools/voice_build.py (keep both in step)
  const AB = /^(?:[A-Za-zÄÖÜäöü]|\d+|usw|bzw|ca|Dr|Nr|Str|Hr|Fr|Prof|etc|ggf|evtl|inkl|vgl|Tel|Mio|Mrd|St|Std|Min|Jh|Abs|bspw|zzgl|Mo|Di|Mi|Do|Sa)$/;
  const clean = (t) => String(t || "").replace(/\s+/g, " ").trim();
  function split(t) {
    t = clean(t); const out = [], re = /[.!?…]+["“”»«)']*(?= |$)/g; let s = 0, m;
    while ((m = re.exec(t))) {
      const end = m.index + m[0].length;
      if (m[0] === "." && AB.test(t.slice(s, m.index).split(" ").pop())) continue;
      out.push(t.slice(s, end).trim()); s = end;
    }
    if (t.slice(s).trim()) out.push(t.slice(s).trim());
    return out.filter((x) => /[A-Za-zÄÖÜäöüß0-9]/.test(x));
  }
  const key = (v, t) => { let h = 0x811c9dc5; for (const c of v + "|" + clean(t)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return v + h.toString(16).padStart(8, "0"); };
  let have = null;
  let q0 = null; const load = () => q0 || (q0 = fetch(base.replace(/voice\/$/, "learn/voice.json")).then((r) => (r.ok ? r.json() : [])).then((a) => { have = new Set(a); }).catch(() => { have = new Set(); }));
  // the list (90 KB) never holds up the page itself: it comes after the page is there, or at once when a voice is asked for
  if (!document.readyState || document.readyState === "complete") load(); else window.addEventListener("load", () => setTimeout(load, 700), { once: true });
  const has = (t, who = "N") => (have || load(), !!have) && have.has(key(VO[who] || "h", t));
  // browser voice (fallback)
  const tts = "speechSynthesis" in window;
  const voices = () => (tts ? speechSynthesis.getVoices() || [] : []).filter((v) => /^de/i.test(v.lang));
  if (tts) speechSynthesis.getVoices();
  const sayTTS = (who, txt, rate, done) => {
    if (!tts) return done();
    const vs = voices(), fem = vs.find((v) => /female|anna|petra|katja|helena|hedda|google deutsch/i.test(v.name)) || vs[0], mal = vs.find((v) => v !== fem && /male|markus|yannick|stefan|conrad|killian/i.test(v.name)) || vs.find((v) => v !== fem) || fem;
    const u = new SpeechSynthesisUtterance(txt); u.lang = "de-DE"; u.rate = rate; u.voice = "BDM".includes(who) ? mal : "ACWGO".includes(who) ? fem : mal || fem; u.pitch = who === "G" ? 1.5 : who === "O" ? 1.35 : (who === "B" || who === "D") && mal === fem ? 0.8 : who === "C" || who === "D" ? 0.92 : 1;
    u.onend = u.onerror = () => done(); speechSynthesis.speak(u);
  };
  const au = new Audio(); au.preload = "auto"; let run = 0;
  function stop() { run++; au.onended = au.onerror = null; try { au.pause(); au.removeAttribute("src"); au.load(); } catch (e) {} try { tts && speechSynthesis.cancel(); } catch (e) {} }
  function speak(lines, rate = 1, o = {}) {
    stop(); const my = run;
    const go = () => {
      const parts = []; (Array.isArray(lines) ? lines : [["N", lines]]).forEach(([who, txt]) => (/…/.test(txt) && has(txt, who) ? [clean(txt)] : split(txt)).forEach((t) => parts.push([who, t])));   // «um … zu» is one recording, not two sentences
      const pr = Math.max(0.7, Math.min(1, rate));   // recordings are at natural speed: slow mode = slower playback, same pitch
      let i = 0;
      const next = () => {
        if (my !== run) return;
        if (i >= parts.length) { o.onEnd && o.onEnd(); return; }
        const [who, t] = parts[i], k = key(VO[who] || "h", t); o.onPart && o.onPart(i, t); i++;
        if (have && have.has(k)) {
          au.src = file(k); au.playbackRate = pr; au.preservesPitch = au.webkitPreservesPitch = true;
          // A failed file may fire both an error event and a rejected play() promise.
          let settled = false;
          const finishPart = (failed) => {
            if (settled || my !== run) return;
            settled = true;
            au.onended = au.onerror = null;
            if (failed) sayTTS(who, t, rate, next);
            else setTimeout(next, who === (parts[i] || [])[0] ? 180 : 320);
          };
          au.onended = () => finishPart(false);
          au.onerror = () => finishPart(true);
          const p = au.play(); if (p && p.catch) p.catch(au.onerror);
          const n = parts[i]; if (n) { const nk = key(VO[n[0]] || "h", n[1]); if (have.has(nk)) fetch(file(nk)).catch(() => {}); }
        } else sayTTS(who, t, rate, next);
      };
      next();
    };
    if (have) go(); else load().then(() => my === run && go());
  }
  return { speak, stop, split, has, key, file, get ready() { return load(); }, el: au, VO, ok: true };   // el: the playing recording (the interview simulator moves the interviewer's lips with it)
})();
// Small recorder helper: returns {toggle(), upload(), blob}. One recorder runs at a time. When the page inside the app changes,
// DRec.leave() ends it: the microphone goes off, the recording stays in R.blob, and the page that is gone is not written to.
// With a key the finished recording is also kept on this device (IndexedDB, at most 3 days, wiped at sign-out) until it is handed in: a
// reload, a closed browser or a lost connection does not lose it. restore() brings it back, forget() removes it after the hand-in.
window.DRec = (onState, key) => {
  let rec = null, chunks = [], t = 0, iv = null; const R = { blob: null, gone: false }, D = window.DRec, tell = (...a) => { if (!R.gone) onState(...a); };
  R.stop = () => { if (rec && rec.state === "recording") rec.stop(); };
  R.toggle = async () => {
    if (rec && rec.state === "recording") return rec.stop();
    if (D.cur && D.cur !== R) D.cur.stop();
    const page = D.page || 0, st = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (page !== (D.page || 0)) { st.getTracks().forEach((x) => x.stop()); return; }   // left while the browser was asking for the microphone
    rec = new MediaRecorder(st, MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? { mimeType: "audio/webm;codecs=opus", audioBitsPerSecond: 32000 } : {}); chunks = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = () => { clearInterval(iv); if (D.cur === R) D.cur = null; st.getTracks().forEach((x) => x.stop()); R.sec = t; R.blob = new Blob(chunks, { type: (rec.mimeType || "audio/webm").split(";")[0] }); R.url = URL.createObjectURL(R.blob); if (key) R.saved = D.store("put", key, { at: Date.now(), sec: t, blob: R.blob }).then(() => true, () => false); tell("done", t, R.url); };
    R.gone = false; D.cur = R; rec.start(); t = 0; tell("rec", 0); iv = setInterval(() => { t++; tell("rec", t); if (t >= 150) R.stop(); }, 1000);
  };
  R.upload = async (kind = "hw") => { if (!R.blob || R.blob.size < 1000) return null; const u = await fetch("/api/upload?kind=" + kind, { method: "POST", headers: { "Content-Type": R.blob.type || "audio/webm" }, body: R.blob }).then((r) => r.json()).catch(() => ({})); if (!u.key) throw new Error(u.error || "upload failed"); return u.key; };
  R.restore = async () => { if (!key || R.blob) return false; const v = await D.store("get", key).catch(() => null); if (!v || !v.blob || R.blob || Date.now() - v.at > 3 * 864e5) return false; R.blob = v.blob; R.sec = v.sec; R.url = URL.createObjectURL(v.blob); return true; };
  R.forget = () => (key ? D.store("delete", key).catch(() => {}) : Promise.resolve());
  return R;
};
window.DRec.store = (op, key, val) => new Promise((ok, no) => {
  const o = indexedDB.open("dd_rec", 1); o.onupgradeneeded = () => o.result.createObjectStore("r"); o.onerror = () => no(o.error); o.onblocked = () => no(new Error("blocked"));
  o.onsuccess = () => { const db = o.result, t = db.transaction("r", op === "get" || op === "keys" ? "readonly" : "readwrite"), s = t.objectStore("r"), q = op === "put" ? s.put(val, key) : op === "clear" ? s.clear() : op === "keys" ? s.getAllKeys() : s[op](key);
    t.oncomplete = () => { db.close(); ok(q.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; };
});
window.DRec.leave = () => { const D = window.DRec, r = D.cur; D.page = (D.page || 0) + 1; if (D.sr) { try { D.sr.abort(); } catch (e) {} D.sr = null; } if (!r) return null; r.gone = true; r.stop(); D.cur = null; return r; };
