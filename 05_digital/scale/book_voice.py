#!/usr/bin/env python3
"""Natural German voices for the books (replaces the robotic browser voice on every 🔊 button of the books).

Everything the books read aloud (word list, word map, pronunciation, dialogue lines) is recorded ONCE, offline, with the
same Piper voices as the main platform (tools/voice_build.py). Nothing is generated while a student uses the site.

To stay far below the static-file limit, one chapter = one MP3 ("sprite") + one map per band:
  <out>/band<N>/<chapter>.mp3      the sentences of that chapter one after the other, with short silences between
  <out>/band<N>.json               {"v": 1, "f": [file, ...], "k": {key: [file index, start s, length s]}}
key = FNV-1a of the written sentence (same cleaning and sentence split as /test/speak.js). reader.js plays the slice.

Chapters whose text did not change are taken from --cache (CI keeps it between runs), so only new text is recorded.
--minutes stops recording after that time (what is finished is kept; the rest falls back to the platform voice).

  python3 book_voice.py --books /tmp/bk --cache ~/.cache/bookvoice --out dist/_dabei/v [--voices /opt/voices] [--minutes 150]
Needs: piper-tts (python), ffmpeg, the voices de_DE-thorsten-medium and de_DE-kerstin-medium (both cleared for commercial use: CC0 data and CC0 / CC BY 4.0 base models) (.onnx + .onnx.json).
"""
import argparse, hashlib, io, json, os, re, shutil, subprocess, sys, time, wave

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "10_platform", "tools"))
from voice_build import clean, split, spoken  # noqa: E402  (one set of rules for the whole platform)

MODEL = {"f": "de_DE-kerstin-medium", "m": "de_DE-thorsten-medium"}
VERSION = "1"            # change to re-record everything
SR, GAP, LEAD = 22050, 0.45, 0.25


def key(t):
    h = 0x811C9DC5
    for c in clean(t): h = ((h ^ ord(c)) * 16777619) & 0xFFFFFFFF
    return f"{h:08x}"


def load(path):
    s = open(path, encoding="utf-8").read()
    s = s[s.index("=") + 1:].strip().rstrip(";")
    return json.loads(s)


def chapter_items(ch):
    """[(voice, sentence)] in reading order: words with the man's voice, dialogues with a woman and a man."""
    out = []
    def add(vo, t):
        for x in split(t): out.append((vo, x))
    for v in ch.get("vocabulary") or []: add("m", ((v.get("article") + " ") if v.get("article") else "") + str(v.get("de") or ""))
    for g in (ch.get("vocab_map") or {}).get("groups") or []:
        for i in g.get("items") or []: add("m", i)
    for i in (ch.get("pronunciation") or {}).get("items") or []: add("m", i.get("de"))
    for d in ch.get("real_life") or []:
        who = []
        for l in d.get("lines") or []:
            sp = l.get("speaker") or ""
            if sp not in who: who.append(sp)
            add("f" if who.index(sp) % 2 == 0 else "m", l.get("text"))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--books", required=True); ap.add_argument("--cache", required=True); ap.add_argument("--out", required=True)
    ap.add_argument("--voices", default=os.environ.get("VOICES", "/opt/voices")); ap.add_argument("--minutes", type=float, default=150)
    ap.add_argument("--bands", nargs="*", type=int)
    ap.add_argument("--patch", action="store_true", help="keep the recordings that --out has, record only the sentences without one, into one more file per band")
    a = ap.parse_args(); t0 = time.time(); M = {}
    os.makedirs(a.out, exist_ok=True); stats = []
    files = sorted((f for f in os.listdir(a.books) if re.fullmatch(r"band\d+\.js", f)), key=lambda f: int(f[4:-3]))
    for f in files:
        n = int(f[4:-3])
        if a.bands and n not in a.bands: continue
        try: B = load(os.path.join(a.books, f))
        except Exception as e: print("band", n, "unreadable", e); continue
        chs = B.get("chapters") or []
        if not chs or not any(chapter_items(c) for c in chs): continue          # Kursbuch bands have the publisher's audio
        if a.patch:
            mp = os.path.join(a.out, f"band{n}.json"); J = json.load(open(mp)) if os.path.exists(mp) else {"v": 1, "f": [], "k": {}}; new = 0
            for ci, ch in enumerate(chs):
                it = {}
                for vo, t in chapter_items(ch):
                    if key(t) not in J["k"]: it.setdefault(key(t), (vo, t, key(t)))
                if not it: continue
                items = list(it.values()); h = hashlib.sha1(json.dumps([VERSION, MODEL, items], ensure_ascii=False).encode()).hexdigest()
                pub = f"c{ci + 1}-{h[:10]}.mp3"; os.makedirs(os.path.join(a.out, f"band{n}"), exist_ok=True)
                m = record(items, a.voices, M, os.path.join(a.out, f"band{n}", pub)); J["f"].append(pub)
                for k, (s, d) in m["k"].items(): J["k"][k] = [len(J["f"]) - 1, s, d]; new += 1
                json.dump(J, open(mp, "w"), separators=(",", ":"))   # after every chapter: a stopped run goes on where it was
            print(f"band {n}: {new} sentences recorded", flush=True); continue
        seen, fl, km, made, reused, skipped = set(), [], {}, 0, 0, 0
        cdir = os.path.join(a.cache, f"band{n}"); os.makedirs(cdir, exist_ok=True)
        odir = os.path.join(a.out, f"band{n}"); os.makedirs(odir, exist_ok=True)
        for ci, ch in enumerate(chs):
            items = []
            for vo, t in chapter_items(ch):
                k = key(t)
                if k in seen: continue
                seen.add(k); items.append((vo, t, k))
            if not items: continue
            name = f"c{ci + 1}"; h = hashlib.sha1(json.dumps([VERSION, MODEL, items], ensure_ascii=False).encode()).hexdigest()
            mp3, meta = os.path.join(cdir, name + ".mp3"), os.path.join(cdir, name + ".json")
            m = json.load(open(meta)) if os.path.exists(meta) and os.path.exists(mp3) else None
            if not m or m.get("h") != h:
                if time.time() - t0 > a.minutes * 60: skipped += 1; continue
                m = record(items, a.voices, M, mp3); m["h"] = h; json.dump(m, open(meta, "w")); made += 1
            else: reused += 1
            # the served file name carries the content hash: a chapter recorded again gets a new URL, so a browser or edge
            # cache can never pair the new sentence map with the old recording (wrong sentence played; QA BA-01)
            pub = f"{name}-{h[:10]}.mp3"
            shutil.copy(mp3, os.path.join(odir, pub)); fi = len(fl); fl.append(pub)
            for k, (s, d) in m["k"].items(): km[k] = [fi, s, d]
        json.dump({"v": 1, "f": fl, "k": km}, open(os.path.join(a.out, f"band{n}.json"), "w"), separators=(",", ":"))
        stats.append((n, len(km), made, reused, skipped)); print(f"band {n}: {len(km)} sentences, chapters recorded {made}, from cache {reused}, left for later {skipped}", flush=True)
    print("done in", round(time.time() - t0), "s; bands", len(stats), "sentences", sum(s[1] for s in stats), "chapters still missing", sum(s[4] for s in stats))


def record(items, voices, M, mp3):
    from piper import PiperVoice, SynthesisConfig
    cfg = {"f": SynthesisConfig(length_scale=1.05, noise_scale=0.6, noise_w_scale=0.7), "m": SynthesisConfig(length_scale=1.0, noise_scale=0.6, noise_w_scale=0.7)}
    pcm, pos, km = bytearray(b"\0\0" * int(SR * LEAD)), int(SR * LEAD), {}
    for vo, t, k in items:
        if vo not in M: M[vo] = PiperVoice.load(os.path.join(voices, MODEL[vo] + ".onnx"))
        # the audio comes in pieces; a sentence that gives no sound (only signs, no letters) is left out instead of stopping the run
        ch = list(M[vo].synthesize(spoken(t), syn_config=cfg[vo]))
        if not ch: continue
        assert all(c.sample_rate == SR and c.sample_width == 2 and c.sample_channels == 1 for c in ch)
        fr = b"".join(c.audio_int16_bytes for c in ch); n = len(fr) // 2
        if not n: continue
        km[k] = [round(pos / SR, 3), round(n / SR, 3)]
        pcm += fr; pos += n; gap = int(SR * GAP); pcm += b"\0\0" * gap; pos += gap
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "48k", mp3], input=bytes(pcm), check=True)
    return {"k": km}


if __name__ == "__main__":
    main()
