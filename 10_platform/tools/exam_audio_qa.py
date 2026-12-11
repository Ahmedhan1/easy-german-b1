#!/usr/bin/env python3
"""Listens to every recording an exam or listening task plays and checks it says the written sentence (QA phase 3).

  DUMP=/tmp/exam_sents.json node --no-warnings tests/audio_refs.mjs     # the sentence list, with source and file name
  python3 tools/exam_audio_qa.py /tmp/exam_sents.json OUT.csv            # Whisper (faster-whisper) writes down each file

Needs faster-whisper + num2words + ffmpeg (as tools/voice_build.py --qa). Compares letters only, with numbers written out
and the same spoken() rewrites as the recorder, so "14 Uhr" / "vierzehn Uhr" is not a mismatch. Resumable: rows already in
OUT.csv are skipped. Prints the sentences heard below QA_MIN (default 0.85) for a human to listen to."""
import csv, difflib, json, os, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
from num2words import num2words
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice_build import spoken, OUT as VOICE

src, out = sys.argv[1], sys.argv[2]
rows = json.load(open(src, encoding="utf-8"))
done = {r["file"] for r in csv.DictReader(open(out, encoding="utf-8"))} if os.path.exists(out) else set()
M = WhisperModel(os.environ.get("QA_MODEL", "small"), device="cpu", compute_type="int8")


def norm(s):
    s = re.sub(r"(\d+)[.,](\d+)", r"\1 \2", spoken(s).lower().replace("m²", " quadratmeter"))
    s = re.sub(r"\d+", lambda m: num2words(int(m[0]), lang="de"), s)
    return re.sub(r"[^a-zäöü]", "", s.replace("ß", "ss"))


new = not os.path.exists(out)
with open(out, "a", encoding="utf-8", newline="") as f:
    w = csv.writer(f)
    if new: w.writerow(["source", "speaker", "file", "text", "heard", "duration_s", "match"])
    seen = set(done)
    for r in rows:
        if r["k"] in seen: continue
        seen.add(r["k"]); mp3 = os.path.join(VOICE, r["k"] + ".mp3")
        a = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", mp3, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
        x = np.frombuffer(a, np.int16).astype(np.float32) / 32768
        seg, _ = M.transcribe(x, language="de", beam_size=1)
        heard = " ".join(s.text for s in seg).strip()
        w.writerow([r["src"], r["who"], r["k"], r["t"], heard, round(len(x) / 16000, 2), round(difflib.SequenceMatcher(None, norm(r["t"]), norm(heard)).ratio(), 3)]); f.flush()
res = list(csv.DictReader(open(out, encoding="utf-8")))
lim = float(os.environ.get("QA_MIN", "0.85")); bad = [r for r in res if float(r["match"]) < lim]
for r in sorted(bad, key=lambda r: float(r["match"])): print(f'{r["match"]}  {r["source"]} [{r["speaker"]}] {r["file"]}\n   text:  {r["text"]}\n   heard: {r["heard"]}')
print(f"{len(res) - len(bad)}/{len(res)} recordings heard as written (threshold {lim})")
