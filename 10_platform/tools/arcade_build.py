#!/usr/bin/env python3
"""DABEI ARCADE – builds one chapter's media from its authored source (content/arcade/<game>/<chapter>.json).

Offline, once; nothing is generated while somebody plays.
  * every dialogue line in both language variants (a = A1/A2, b = B1/B2) is recorded with Piper and given the
    character's sound (phone, loudspeaker, room); the exact text is kept as the caption
  * each recording is checked with Whisper; lines that differ too much from the script are listed
  * ambience/effects are cut and levelled from the licensed sources (see docs/arcade/ASSETS.md)
  * output: arcade_media/<game>/<chapter>/  (NOT in public/: uploaded to the private bucket by tools/arcade_r2.sh, served only to accounts that may open the chapter)
            chapter.json = the authored content + the audio map (line → file, duration)

Voices (commercial use checked, docs/arcade/evidence/licences): mira = de_DE-kerstin-medium (CC0, base hifi_tts_92
CC BY 4.0), emil = de_DE-thorsten-medium (CC0, base rdh CC0), pa = de_DE-thorsten-medium, lowered (CC0).

  python3 tools/arcade_build.py last60 c1 [--qa]
Needs: /opt/tts (piper-tts, faster-whisper), voices in $VOICES2 (default /opt/voices2) and /opt/voices (mls), sox, ffmpeg.
"""
import hashlib, json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V2, V1 = os.environ.get("VOICES2", "/opt/voices2"), os.environ.get("VOICES", "/opt/voices")
SFX = os.environ.get("ARCADE_SFX", "/opt/arcade_src/sfx")
ART = os.environ.get("ARCADE_ART", "/opt/arcade_src/art")   # key art made locally (FLUX.1 schnell, Apache-2.0 weights) – see docs/arcade/ASSETS.md
VOICE = {"kerstin": (f"{V2}/de_DE-kerstin-medium.onnx", None), "thorsten": (f"{V2}/de_DE-thorsten-medium.onnx", None), "mls12": (f"{V1}/de_DE-mls-medium.onnx", 12)}
CAST_VOICE = {}   # pa: thorsten-medium, lowered and through the loudspeaker (MLS speakers scored 0.30-0.39 in the Whisper test, see docs/arcade/evidence/tts)
# sound of each character (sox effects after the voice)
FX = {
    "room": ["gain", "-6", "highpass", "80", "reverb", "18", "50", "40", "gain", "-n", "-1"],
    "phone": ["gain", "-6", "highpass", "320", "lowpass", "3300", "compand", "0.02,0.2", "-60,-60,-30,-15,-20,-10,0,-6", "-3", "overdrive", "4", "gain", "-n", "-2"],
    "pa": ["pitch", "-180", "tempo", "0.96", "gain", "-9", "highpass", "250", "lowpass", "6000", "compand", "0.01,0.3", "-60,-60,-30,-12,0,-4", "-2", "reverb", "30", "50", "60", "10", "gain", "-n", "-2"],
}


def sh(*a, **k): return subprocess.run(list(a), check=True, **k)


def render(text, voice, fx, out_mp3):
    model, spk = VOICE[voice]
    with tempfile.TemporaryDirectory() as t:
        raw, wet = os.path.join(t, "raw.wav"), os.path.join(t, "wet.wav")
        cmd = ["/opt/tts/bin/piper", "-m", model, "-f", raw] + (["-s", str(spk)] if spk is not None else [])
        subprocess.run(cmd, input=text.encode(), check=True, capture_output=True)
        sh("sox", raw, wet, *FX.get(fx, ["gain", "-n", "-1"]), "pad", "0.08", "0.25")
        sh("ffmpeg", "-loglevel", "error", "-y", "-i", wet, "-ac", "1", "-ar", "22050", "-b:a", "48k", out_mp3)
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out_mp3], capture_output=True, text=True).stdout.strip())


def ambience(out):
    """loops and one-shots, levelled to one loudness; sources and licences in docs/arcade/ASSETS.md"""
    M = os.path.join(SFX, "mixkit")
    jobs = {
        "amb_rain": (f"{M}/1253.wav", ["trim", "2", "30", "fade", "t", "1.5", "-0", "1.5", "gain", "-n", "-20"]),           # Mixkit 1253 Rain long loop
        "amb_roof": (f"{M}/2401.wav", ["trim", "1", "22", "fade", "t", "1.5", "-0", "1.5", "gain", "-n", "-22"]),           # Mixkit 2401 Heavy rain over metal roof
        "amb_station": (f"{M}/1639.wav", ["trim", "1", "25", "fade", "t", "1.5", "-0", "1.5", "gain", "-n", "-24"]),        # Mixkit 1639 Train waiting at station
        "sfx_thunder": (f"{M}/2415.wav", ["trim", "3", "9", "fade", "t", "0.05", "-0", "2.5", "gain", "-n", "-8"]),          # Mixkit 2415 Thunder rumble
        "sfx_depart": (f"{M}/1632.wav", ["reverse", "trim", "0", "12", "reverse", "fade", "t", "0.5", "-0", "3", "gain", "-n", "-10"]),  # Mixkit 1632 (reversed arrival = pulling away)
        "sfx_doors": (f"{M}/182.wav", ["gain", "-n", "-10"]),                                                             # Mixkit 182 Train door close
        "sfx_chime": (f"{M}/1631.wav", ["gain", "-n", "-12"]),                                                            # Mixkit 1631 Train station depart ambience
    }
    res = {}
    with tempfile.TemporaryDirectory() as t:
        for k, (src, fx) in jobs.items():
            if not os.path.exists(src): print("missing source", src); continue
            w = os.path.join(t, k + ".wav"); sh("sox", src, "-c", "1", "-r", "32000", w, *fx)
            f = f"{k}.mp3"; sh("ffmpeg", "-loglevel", "error", "-y", "-i", w, "-b:a", "64k", os.path.join(out, f)); res[k] = f
    # original: fluorescent hum + low drone (made here with sox, no source material)
    with tempfile.TemporaryDirectory() as t:
        w = os.path.join(t, "hum.wav")
        sh("sox", "-n", "-c", "1", "-r", "32000", w, "synth", "12", "sine", "100", "sine", "200", "pinknoise", "remix", "-", "lowpass", "900", "tremolo", "0.3", "15", "fade", "t", "1", "-0", "1", "gain", "-n", "-32")
        sh("ffmpeg", "-loglevel", "error", "-y", "-i", w, "-b:a", "48k", os.path.join(out, "amb_hum.mp3")); res["amb_hum"] = "amb_hum.mp3"
        w2 = os.path.join(t, "pulse.wav")   # tension pulse for the 60-second decision (original)
        sh("sox", "-n", "-c", "1", "-r", "32000", w2, "synth", "2", "sine", "55", "sine", "110", "remix", "-", "fade", "t", "0.02", "-0", "1.6", "gain", "-n", "-14", "repeat", "29")
        sh("ffmpeg", "-loglevel", "error", "-y", "-i", w2, "-b:a", "48k", os.path.join(out, "mus_pulse.mp3")); res["mus_pulse"] = "mus_pulse.mp3"
    return res


def artwork(out, game, ch, C):
    """backgrounds (2x, WebP) and round portraits from the chapter's art list {key: source file in $ARCADE_ART/<game>/<ch>/}"""
    res, src = {}, os.path.join(ART, game, ch)
    for k, f in (C.get("art_src") or {}).items():
        i = os.path.join(src, f)
        if not os.path.exists(i): print("missing art", i); continue
        o = f"{k}.webp"
        if k.startswith("av_"): sh("convert", i, "-gravity", "north", "-crop", "100%x80%+0+0", "+repage", "-resize", "192x192^", "-gravity", "center", "-extent", "192x192", "-quality", "82", os.path.join(out, o))
        else: sh("convert", i, "-filter", "Lanczos", "-resize", "1600x", "-unsharp", "0x0.8+0.6+0.02", "-quality", "78", os.path.join(out, o))
        res[k] = o
    return res


def qa(out, audio, C):
    from faster_whisper import WhisperModel
    import numpy as np
    m = WhisperModel("small", device="cpu", compute_type="int8"); bad = []
    norm = lambda s: re.sub(r"[^a-zäöüß0-9 ]", "", s.lower().replace("ß", "ss")).split()
    for k, v in audio.items():
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(out, v["file"]), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
        heard = " ".join(s.text for s in m.transcribe(a, language="de", beam_size=5)[0])
        want, got = norm(v["text"]), set(norm(heard))
        miss = [w for w in want if w not in got and not w.isdigit()]
        score = 1 - len(miss) / max(1, len(want)); v["qa"] = round(score, 2)
        if score < 0.8: bad.append((k, score, heard))
    return bad


def main():
    game, ch = sys.argv[1], sys.argv[2]
    src = os.path.join(ROOT, "content", "arcade", game, ch + ".json")
    C = json.load(open(src, encoding="utf-8"))
    out = os.path.join(ROOT, "arcade_media", game, ch); os.makedirs(out, exist_ok=True)
    audio, keep = {}, set()
    for lid, L in C["lines"].items():
        who = L["who"]
        if who == "you": continue          # the player's own lines are read, not voiced
        cast = C["cast"][who]; voice = CAST_VOICE.get(who, cast["voice"]); fx = cast.get("fx", "room")
        for v in ("a", "b"):
            text = L[v]["de"]; h = hashlib.sha1(f"{voice}|{FX.get(fx)}|{text}".encode()).hexdigest()[:8]
            f = f"{lid}_{v}-{h}.mp3"; keep.add(f)
            if not os.path.exists(os.path.join(out, f)): dur = render(text.replace("…", ","), voice, fx, os.path.join(out, f)); print("recorded", f, round(dur, 1), "s")
            else: dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(out, f)], capture_output=True, text=True).stdout.strip())
            audio[f"{lid}:{v}"] = {"file": f, "dur": round(dur, 2), "text": text, "voice": voice}
    sfx = ambience(out); keep |= set(sfx.values())
    art = artwork(out, game, ch, C); keep |= set(art.values())
    if "--qa" in sys.argv:
        bad = qa(out, audio, C)
        print("QA:", len(audio) - len(bad), "of", len(audio), "lines understood (>= 80% of the words)")
        for k, s, h in bad: print("  CHECK", k, s, "|", h)
    for f in os.listdir(out):
        if (f.endswith(".mp3") or f.endswith(".webp")) and f not in keep: os.remove(os.path.join(out, f))
    C["audio"] = audio; C["sfx"] = sfx; C["art"] = art; C.pop("art_src", None)
    json.dump(C, open(os.path.join(out, "chapter.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("chapter.json:", len(audio), "voice lines,", len(sfx), "sounds ->", os.path.relpath(out, ROOT))


if __name__ == "__main__":
    main()
