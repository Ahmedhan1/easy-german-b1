#!/usr/bin/env python3
"""Records what the dragon games and Kiez-Kurier say, once, with natural voices (Supertonic 3, commercial use allowed; runs offline).
Whisper listens to every recording: up to 6 takes, the clearest is kept and unclear ones are listed.

  node tools/arcade_lines.mjs > lines.json          the sentences, read from the games themselves
  /opt/tts/bin/python tools/arcade_voices.py lines.json [SHARD i/n]
"""
import difflib, json, os, re, shutil, subprocess, sys, tempfile
import numpy as np, supertonic
from faster_whisper import WhisperModel
ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "arcade")
rows = json.load(open(sys.argv[1], encoding="utf-8")); i, n = map(int, (sys.argv[2] if len(sys.argv) > 2 else "0/1").split("/"))
tts = supertonic.TTS(model="supertonic-3", intra_op_num_threads=1); st = {}
W = WhisperModel(os.environ.get("QA_MODEL", "small"), device="cpu", compute_type="int8", cpu_threads=1)
norm = lambda s: re.sub(r"[^a-zäöü]", "", s.lower().replace("ß", "ss"))
tmp = tempfile.mkdtemp(); bad = 0
for r in rows[i::n]:
    v = st.setdefault(r["voice"], tts.get_voice_style(r["voice"])); best = (-1, "", "")
    for k, sp in enumerate([0.95, 0.9, 1.0, 0.86, 0.92, 0.82]):
        wav, mp3 = os.path.join(tmp, "a.wav"), os.path.join(tmp, f"{k}.mp3")
        a, _ = tts.synthesize(r["text"], v, lang="de", speed=sp, total_steps=12); tts.save_audio(np.asarray(a).squeeze(), wav)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", "loudnorm=I=-17:TP=-1.5,adelay=50,apad=pad_dur=0.1", "-ac", "1", "-ar", "24000", "-b:a", "56k", mp3], check=True)
        x = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", mp3, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
        seg, _ = W.transcribe(np.frombuffer(x, np.int16).astype(np.float32) / 32768, language="de", beam_size=1); h = " ".join(s.text for s in seg).strip()
        q = difflib.SequenceMatcher(None, norm(r["text"]), norm(h)).ratio()
        if q > best[0]: best = (q, h, mp3)
        if q >= 0.96: break
    out = os.path.join(ROOT, r["file"]); os.makedirs(os.path.dirname(out), exist_ok=True); shutil.copy(best[2], out)
    if best[0] < 0.9: bad += 1; print(f'{best[0]:.2f} {r["file"]} {r["text"]}  ->  {best[1]}', flush=True)
print(f"{len(rows[i::n])} recorded, {bad} to check")
