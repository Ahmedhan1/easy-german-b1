#!/usr/bin/env bash
# Assembles the in-browser German voice for the live-interview lab (public/lab/piper/, not committed: ~48 MB of
# open-source binaries). Sources: npm (onnxruntime-web 1.18.0 MIT; @diffusionstudio/piper-wasm 1.0.0 = piper-phonemize
# + espeak-ng, GPL-3.0 for espeak-ng) and the Piper voice de_DE-kerstin-medium, quantised to 8-bit weights so it fits
# the 25 MB per-file limit of Cloudflare Pages. Needs node/npm, python3 with onnxruntime + onnx, and the voice in
# $VOICES (default /opt/voices; download de_DE-kerstin-medium.onnx + .onnx.json from the rhasspy/piper-voices repo).
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/lab/piper; VOICES=${VOICES:-/opt/voices}; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
mkdir -p "$OUT"
( cd "$T" && npm pack --silent onnxruntime-web@1.18.0 @diffusionstudio/piper-wasm@1.0.0 >/dev/null && for f in *.tgz; do mkdir -p "${f%.tgz}" && tar xzf "$f" -C "${f%.tgz}"; done )
cp "$T"/onnxruntime-web-1.18.0/package/dist/ort.wasm.min.js "$T"/onnxruntime-web-1.18.0/package/dist/ort-wasm-simd.wasm "$OUT"/
cp "$T"/diffusionstudio-piper-wasm-1.0.0/package/build/piper_phonemize.{js,wasm,data} "$OUT"/
${PY:-python3} - "$VOICES/de_DE-kerstin-medium.onnx" "$OUT/kerstin.onnx" <<'PY'
import sys
from onnxruntime.quantization import quantize_dynamic, QuantType
quantize_dynamic(sys.argv[1], sys.argv[2], weight_type=QuantType.QUInt8)
PY
cp "$VOICES/de_DE-kerstin-medium.onnx.json" "$OUT/kerstin.onnx.json"
( cd "$OUT" && sha256sum ort.wasm.min.js ort-wasm-simd.wasm piper_phonemize.js piper_phonemize.wasm piper_phonemize.data kerstin.onnx kerstin.onnx.json > SHA256SUMS && ls -la )
