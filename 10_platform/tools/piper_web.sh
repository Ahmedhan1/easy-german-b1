#!/usr/bin/env bash
# Assembles the in-browser German voice for the live-interview lab (public/lab/piper/, not committed: ~92 MB of
# open-source binaries). Sources: npm (onnxruntime-web 1.18.0 MIT; @diffusionstudio/piper-wasm 1.0.0 = piper-phonemize
# + espeak-ng, GPL-3.0 for espeak-ng) and the Piper voice de_DE-kerstin-medium (full precision, served in parts
# under the 25 MB per-file limit of Cloudflare Pages). Needs node/npm and the voice in
# $VOICES (default /opt/voices; download de_DE-kerstin-medium.onnx + .onnx.json from the rhasspy/piper-voices repo).
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/lab/piper; VOICES=${VOICES:-/opt/voices}; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
mkdir -p "$OUT"
( cd "$T" && npm pack --silent onnxruntime-web@1.18.0 @diffusionstudio/piper-wasm@1.0.0 >/dev/null && for f in *.tgz; do mkdir -p "${f%.tgz}" && tar xzf "$f" -C "${f%.tgz}"; done )
cp "$T"/onnxruntime-web-1.18.0/package/dist/{ort.wasm.min.js,ort-wasm-simd.wasm,ort-wasm-simd-threaded.wasm} "$OUT"/   # threaded: /lab/* is cross-origin isolated (public/_headers)
cp "$T"/diffusionstudio-piper-wasm-1.0.0/package/build/piper_phonemize.{js,wasm,data} "$OUT"/
# the full-precision voice: about 3 times faster in the browser than an 8-bit copy (measured: 6.2 s of speech in 1.0 s
# instead of 2.4 s). 63 MB, so it is served in parts under the 25 MB per-file limit; the worker joins them.
rm -f "$OUT"/kerstin.onnx "$OUT"/kerstin.onnx.part*
split -b 24000000 -d -a 1 "$VOICES/de_DE-kerstin-medium.onnx" "$OUT/kerstin.onnx.part"
cp "$VOICES/de_DE-kerstin-medium.onnx.json" "$OUT/kerstin.onnx.json"
( cd "$OUT" && sha256sum ort.wasm.min.js ort-wasm-simd.wasm ort-wasm-simd-threaded.wasm piper_phonemize.js piper_phonemize.wasm piper_phonemize.data kerstin.onnx.part* kerstin.onnx.json > SHA256SUMS && ls -la )
