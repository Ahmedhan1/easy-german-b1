// window.DDPiper – German speech made in the browser: Piper VITS voice (de_DE-kerstin-medium, 8-bit weights) run by
// onnxruntime-web (WebAssembly, one thread), phonemes from espeak-ng compiled to WebAssembly (piper-phonemize).
// The work happens in a Web Worker (piper-worker.js), so the page keeps listening while a sentence is synthesised.
// Every file comes from this site (/lab/piper/, assembled by tools/piper_web.sh); nothing is sent anywhere.
// API: DDPiper.load(onProgress) -> Promise<{ms}>; DDPiper.synth(text, {speed}) -> Promise<{pcm: Float32Array, rate, ms, sec}>
(function () {
  "use strict";
  let w = null, seq = 0, loaded = false, loading = null, prog = null;
  const wait = new Map();
  function worker() {
    if (w) return w;
    w = new Worker("/lab/piper-worker.js");
    w.onmessage = (e) => { const d = e.data; if (d.progress) { if (prog) prog(...d.progress); return; } const f = wait.get(d.id); if (!f) return; wait.delete(d.id); d.ok ? f[0](d) : f[1](new Error(d.error)); };
    w.onerror = (e) => { for (const f of wait.values()) f[1](new Error(e.message || "worker")); wait.clear(); };
    return w;
  }
  const call = (msg) => new Promise((ok, no) => { const id = ++seq; wait.set(id, [ok, no]); worker().postMessage({ id, ...msg }); });
  function load(onProgress) {
    if (onProgress) prog = onProgress;
    if (!loading) { loading = call({ op: "load" }).then((r) => { loaded = true; return { ms: r.ms }; }); loading.catch(() => { loading = null; }); }
    return loading;
  }
  async function synth(text, o = {}) { await load(); const r = await call({ op: "synth", text, speed: o.speed || 1 }); return { pcm: r.pcm, rate: r.rate, ms: r.ms, phon_ms: r.phon_ms, sec: r.sec }; }
  window.DDPiper = { load, synth, loaded: () => loaded };
})();
