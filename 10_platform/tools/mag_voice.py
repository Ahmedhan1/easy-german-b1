#!/usr/bin/env python3
"""Voices for content/magazine/bank.json: one recording per paragraph (the reader highlights the paragraph being read).
Supertonic (a natural German voice, no browser voice); woman and man alternate by topic, slower for A1 and A2. Files go to
$OUT/<key>-<lv>-<i>-<hash>.mp3 (never into git) and then to R2 under mag/. Writes the names back into bank.json.
Run: HF_HUB_OFFLINE=1 OUT=… /opt/tts/bin/python tools/mag_voice.py [part/parts]"""
import hashlib, json, os, subprocess, sys, tempfile, wave
import numpy as np
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "content", "magazine", "bank.json"); OUT = os.environ["OUT"]; os.makedirs(OUT, exist_ok=True)
B = json.load(open(R, encoding="utf-8")); keys = list(dict.fromkeys(a["key"] for a in B)); SLOW = {"A1": 1.2, "A2": 1.1, "B1": 1.02, "B2": 0.97, "C1": 0.95}
FIX = {"112": "eins eins zwei", "116117": "eins eins sechs, eins eins sieben", "10:20 Uhr": "zehn Uhr zwanzig", "ICE": "I C E", "KI": "K I", "8b": "acht b", "38,9": "achtunddreißig Komma neun", "–": ",", "„": "", "“": "", "‚": "", "‘": "", "…": "."}
def spoken(t):
    for a, b in FIX.items(): t = t.replace(a, b)
    return t
def name(a, i, t): return "%s-%s-%d-%s.mp3" % (a["key"], a["lv"], i, hashlib.sha1((a["lv"] + "|" + spoken(t)).encode()).hexdigest()[:8])
def word(g): return ((g["g"] + " ") if g["g"] else "") + g["l"] + "."
if "write" in sys.argv:
    miss = 0
    for a in B:
        a["audio"] = [name(a, i, t) for i, t in enumerate([a["title"] + "."] + a["paras"])]
        for i, g in enumerate(a["gloss"]): g["au"] = name(a, 50 + i, word(g))
        miss += sum(not os.path.exists(OUT + "/" + n) for n in a["audio"] + [g["au"] for g in a["gloss"]])
    print("missing", miss); json.dump(B, open(R, "w", encoding="utf-8"), ensure_ascii=False, indent=0); sys.exit(bool(miss))
import supertonic
p, n = map(int, (sys.argv[1] if len(sys.argv) > 1 else "0/1").split("/")); tts = supertonic.TTS(model="supertonic-3", intra_op_num_threads=1); st = {}
for j, a in enumerate(B):
    if j % n != p: continue
    v = ["F1", "M1", "F2", "M3"][keys.index(a["key"]) % 4]; st.setdefault(v, tts.get_voice_style(v))
    for i, t in list(enumerate([a["title"] + "."] + a["paras"])) + [(50 + i, word(g)) for i, g in enumerate(a["gloss"])]:
        f = OUT + "/" + name(a, i, t)
        if os.path.exists(f): continue
        w, _ = tts.synthesize(spoken(t), st[v], lang="de", speed=1.0 / SLOW[a["lv"]], total_steps=8); w = np.asarray(w).reshape(-1)
        with tempfile.NamedTemporaryFile(suffix=".wav") as T:
            with wave.open(T.name, "wb") as W: W.setnchannels(1); W.setsampwidth(2); W.setframerate(tts.sample_rate); W.writeframes((np.clip(w, -1, 1) * 32767).astype("<i2").tobytes())
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", T.name, "-af", "adelay=80,apad=pad_dur=0.25", "-ac", "1", "-ar", "24000", "-b:a", "48k", f + ".tmp.mp3"], check=True); os.replace(f + ".tmp.mp3", f)
    print(a["key"], a["lv"], flush=True)
