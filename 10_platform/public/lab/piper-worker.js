// Web Worker for DDPiper: phonemes (espeak-ng WebAssembly) and the Piper voice (onnxruntime-web) run here, so the page
// stays free for the microphone, the voice-activity detector and barge-in while the next sentence is synthesised.
/* global ort, createPiperPhonemize */
"use strict";
const BASE = "/lab/piper/";
let cfg = null, sess = null, dataBuf = null, wasmBuf = null, loading = null;
async function get(url, part) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status);
  const total = +(r.headers.get("Content-Length") || 0), rd = r.body.getReader(), chunks = []; let got = 0, last = 0;
  for (;;) { const { value, done } = await rd.read(); if (done) break; chunks.push(value); got += value.length; if (part && got - last > 1 << 20) { last = got; postMessage({ progress: [part, got, total] }); } }
  const out = new Uint8Array(got); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; }
  return out.buffer;
}
function load() {
  if (loading) return loading;
  loading = (async () => {
    importScripts(BASE + "ort.wasm.min.js", BASE + "piper_phonemize.js");
    ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = BASE;
    const [c, model, data, wasm] = await Promise.all([fetch(BASE + "kerstin.onnx.json").then((r) => r.json()), get(BASE + "kerstin.onnx", "model"), get(BASE + "piper_phonemize.data", "data"), get(BASE + "piper_phonemize.wasm")]);
    cfg = c; dataBuf = data; wasmBuf = wasm;
    sess = await ort.InferenceSession.create(model, { executionProviders: ["wasm"], graphOptimizationLevel: "all" });
  })();
  loading.catch(() => { loading = null; });
  return loading;
}
function phonemes(text) {
  return new Promise((resolve, reject) => {
    let ids = null;
    createPiperPhonemize({
      print: (line) => { try { ids = JSON.parse(line).phoneme_ids; } catch (e) { /* not the result line */ } },
      printErr: () => {}, wasmBinary: wasmBuf, getPreloadedPackage: () => dataBuf, locateFile: (f) => BASE + f, noInitialRun: true,
    }).then((m) => { m.callMain(["-l", cfg.espeak.voice, "--input", JSON.stringify([{ text }]), "--espeak_data", "/espeak-ng-data"]); ids && ids.length ? resolve(ids) : reject(new Error("no phonemes")); }, reject);
  });
}
async function synth(text, speed) {
  await load();
  const t0 = performance.now(), ids = await phonemes(String(text).trim()), t1 = performance.now(), inf = cfg.inference;
  const feeds = {
    input: new ort.Tensor("int64", BigInt64Array.from(ids.map((x) => BigInt(x))), [1, ids.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor("float32", Float32Array.from([inf.noise_scale, inf.length_scale / (speed || 1), inf.noise_w]), [3]),
  };
  if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor("int64", BigInt64Array.from([0n]), [1]);
  const { output } = await sess.run(feeds), pcm = new Float32Array(output.data), rate = cfg.audio.sample_rate;
  return { pcm, rate, ms: Math.round(performance.now() - t0), phon_ms: Math.round(t1 - t0), sec: pcm.length / rate };
}
onmessage = async (e) => {
  const { id, op, text, speed } = e.data;
  try {
    if (op === "load") { const t0 = performance.now(); await load(); postMessage({ id, ok: true, ms: Math.round(performance.now() - t0) }); }
    else { const r = await synth(text, speed); postMessage({ id, ok: true, ...r }, [r.pcm.buffer]); }
  } catch (err) { postMessage({ id, ok: false, error: String(err && err.message || err) }); }
};
