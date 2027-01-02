#!/usr/bin/env python3
"""Records every German sentence and word the platform reads aloud, once, with natural German voices.

Voices (all cleared for commercial use; run offline – nothing is generated while a student uses the site):
  f = Piper de_DE-kerstin-medium   (woman, speaker "A" in dialogues)            – CC0 data, base hifi_tts_92 (CC BY 4.0)
  h = Piper de_DE-thorsten-medium  (man, speaker "B", the narrator "N", words)   – CC0 data, base rdh (CC0)
  s = Supertonic 3, preset F2      (a second woman, "C")                        – OpenRAIL-M (commercial use allowed)
  n = Supertonic 3, preset M3      (a second man, "D")                          – OpenRAIL-M
  The earlier m/r/k voices (thorsten-high, ramona-low, karlsson-low) were fine-tuned from English bases whose licence does not
  cover commercial use, and ramona-low was misheard in 13 % of its sentences (docs/qa/AUDIO_DEFECT_REPORT.md, AU-02): replaced 2026-12.

  python3 tools/voice_build.py            record what is missing, delete what is no longer used, write public/learn/voice.json (the list of recordings)
  python3 tools/voice_build.py --list     only count and name what would be recorded
  python3 tools/voice_build.py --tidy     without recording: keep a recording whose text only got other quotation marks, delete the unused ones, list only what exists
  python3 tools/voice_build.py --qa       also let Whisper write down every recorded sentence and list the ones that differ
  python3 tools/voice_build.py --fix      listen again to the flagged ones with a larger model, record the unclear ones again

Needs:  python3 -m venv /opt/tts && /opt/tts/bin/pip install piper-tts faster-whisper supertonic ; ffmpeg ;
        the two Piper voices (.onnx + .onnx.json) from huggingface.co/rhasspy/piper-voices in $VOICES (default /opt/voices);
        Supertonic downloads its model (huggingface.co/Supertone/supertonic-3) on first use.
The player is public/test/speak.js (DSpeak); split() and key() there must stay the same as here.
"""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pronounce   # words and numbers the voices read wrongly

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB, OUT = os.path.join(ROOT, "public"), os.path.join(ROOT, "public", "voice")
FAR = os.path.join(ROOT, "..", "05_digital", "scale", "voice")   # w, m, g, b (kids, C1) and s, n (the second woman and man): served by the books host, one site may only have 20,000 files
mp3_of = lambda k: os.path.join(FAR if k[0] in "wmgbsn" else OUT, k + ".mp3")
SRC = os.path.join(ROOT, "content", "learn")
VOICES = os.environ.get("VOICES", "/opt/voices")
MODEL = {"f": "de_DE-kerstin-medium", "h": "de_DE-thorsten-medium", "s": "supertonic:F2", "n": "supertonic:M3",
         "w": "supertonic:F1", "m": "supertonic:M1",   # C1: woman, man
         "g": "supertonic:F2|1.12|280", "b": "supertonic:F5|1.08|245"}   # kids' course: a girl and a boy – formants × factor, median pitch in Hz (Praat «Change gender»)
SPK = {}          # one speaker per voice (the multi-speaker MLS voice was dropped: Whisper understood under half of its sentences)
VO = {"A": "f", "B": "h", "N": "h", "C": "s", "D": "n", "W": "w", "M": "m", "G": "g", "O": "b"}   # the same table is in public/test/speak.js; a new voice gets a new letter: file names change, so no browser keeps an old cached recording

AB = re.compile(r"^(?:[A-Za-zÄÖÜäöü]|\d+|usw|bzw|ca|Dr|Nr|Str|Hr|Fr|Prof|etc|ggf|evtl|inkl|vgl|Tel|Mio|Mrd|St|Std|Min|Jh|Abs|bspw|zzgl|Mo|Di|Mi|Do|Sa)$")
END = re.compile(r"[.!?…]+[\"“”»«)']*(?= |$)")
WORD = re.compile(r"[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*")


def clean(t): return re.sub(r"\s+", " ", str(t or "")).strip()


def split(t):
    t = clean(t); out, s = [], 0
    for m in END.finditer(t):
        if m.group(0) == "." and AB.match(t[s:m.start()].split(" ")[-1]): continue
        out.append(t[s:m.end()].strip()); s = m.end()
    if t[s:].strip(): out.append(t[s:].strip())
    return [x for x in out if re.search(r"[A-Za-zÄÖÜäöüß0-9]", x)]


def key(v, t):
    h = 0x811C9DC5
    for c in v + "|" + clean(t): h = ((h ^ ord(c)) * 16777619) & 0xFFFFFFFF
    return f"{v}{h:08x}"


_D = "null eins zwei drei vier fünf sechs sieben acht neun".split()
def _num(n):
    if n < 10: return _D[n]
    if n < 20: return "zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split()[n - 10]
    z = " zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split(" ")[n // 10 - 1]
    return z if n % 10 == 0 else ("ein" if n % 10 == 1 else _D[n % 10]) + "und" + z
def _tel(m): return " ".join(_D[int(c)] for c in m[1]) + ", " + ", ".join(("null " + _D[int(p[1])] if len(p) == 2 and p[0] == "0" else _num(int(p))) for p in m[2].split())


def spoken(t, plain=False):
    """What the voice reads (the key stays the written text): abbreviations and times written out."""
    # After a sentence split an entire part may consist of parenthesised alternatives.
    if re.fullmatch(r"\([^()]+\)", t):
        t = t[1:-1].replace(" / ", " oder ")
    t = re.sub(r"\b(0\d{2,3})((?: \d{1,2}){3,6})\b", _tel, t)   # a phone number: the code digit by digit, then pair by pair
    r = [(r"\s*\+ ?Akk(?:usativ|\.)?", " mit Akkusativ"), (r"\s*\+ ?Dat(?:iv|\.)?", ", mit Daatief"), (r"\s*\+ ?Gen(?:itiv|\.)?", " mit Genitiv"), (r"^/\s*", ""), (r"\bTel\.", "Telefon"), (r"\bRückr\.", "Rückruf"),
         (r",\s*[-⸚][a-zäöüß]*(?=\s|$|,)", ""), (r",\s*-(?=\s|$)", ""), (r"\s*\([^)]*\)", ""), (r"\s+/\s+", ", "), (r"\b([A-Za-zÄÖÜäöüß]+)/([A-Za-zÄÖÜäöüß]+)\b", r"\1 oder \2"),   # word lists: "die Mücke, -n", "stechen (sticht, …)", "Teilzeit / Vollzeit"
         (r"\bz\. ?B\.", "zum Beispiel"), (r"\bd\. ?h\.", "das heißt"), (r"\bu\. ?a\.", "unter anderem"), (r"\busw\.", "und so weiter"), (r"\bbzw\.", "beziehungsweise"),
         (r"\bca\.", "circa"), (r"\bNr\.", "Nummer"), (r"\bDr\.", "Doktor"), (r"\bStr\.", "Straße"), (r"\bevtl\.", "eventuell"), (r"\bggf\.", "gegebenenfalls"),
         (r"\b(\d{1,2}):(\d{2}) Uhr", lambda m: f"{int(m[1])} Uhr {int(m[2])}" if int(m[2]) else f"{int(m[1])} Uhr"), (r"\b(\d{1,2}):(\d{2})\b", lambda m: f"{int(m[1])} Uhr {int(m[2])}" if int(m[2]) else f"{int(m[1])} Uhr"),
         (r"(\d)\s?€", r"\1 Euro"), (r"€\s?(\d+)", r"\1 Euro"), (r"(\d)\s?%", r"\1 Prozent"), (r"„|“|”|»|«", ""), (r"–", ","), (r"\s+", " ")]
    for a, b in r: t = re.sub(a, b, t)
    return t.strip() if plain else pronounce.numbers(t.strip())


# ---------------------------------------------------------------- what the platform reads aloud
def items():
    want = {}   # key -> (voice, written text)
    def add(who, txt):
        for s in split(txt): want.setdefault(key(VO[who], s), (VO[who], s))
    def word(w):
        w = clean(w)
        if w: want.setdefault(key(VO["N"], w), (VO["N"], w))
    R = json.load(open(os.path.join(PUB, "learn", "reading.json"), encoding="utf-8"))
    for t in R["texts"]:
        for p in t["paras"]: add("N", p)
        for p in t["paras"]:
            for w in WORD.findall(p): word(w)
    for lemma, gram, *_ in R["lex"]:
        word(lemma); a = re.match(r"(der|die|das) ", gram)
        if a: word(a[1] + " " + lemma)
    F = json.load(open(os.path.join(SRC, "fun.json"), encoding="utf-8"))
    for it in F["items"]:
        for de, *_ in it["words"]: word(de)
    L = os.path.join(PUB, "learn", "listening.json")   # built by learn_build.py (listening.json + listening_*.txt)
    if os.path.exists(L):
        for d in json.load(open(L, encoding="utf-8"))["items"]:
            for who, txt in d["lines"]: add(C1.get(who, who) if d.get("lv") == "C1" else who, txt)
            for de, *_ in d.get("words", []): word(de)
    S = os.path.join(PUB, "learn", "speaking.json")   # speaking curriculum: model answers and phrases
    if os.path.exists(S):
        for u in json.load(open(S, encoding="utf-8"))["units"]:
            for who, txt in u["lines"]: add(C1.get(who, who) if u.get("lv") == "C1" else who, txt)
            for de, *_ in u["phr"]: add("N", de)
    B = os.path.join(PUB, "learn", "beruf.json")   # Ausbildung centre: work dialogues, key words, phrases
    if os.path.exists(B):
        B = json.load(open(B, encoding="utf-8"))
        for u in B["way"]["units"]:   # the way to an Ausbildung: words, phrases, dialogue, model answer, interview questions
            for de, *_ in u["w"]: word(de)
            for de, *_ in u["p"]: add("N", de)
            for x in (u.get("talk"), u.get("say")):
                for who, txt in (x or {}).get("lines", []): add(who, txt)
            for t in u["tools"]:
                for r in t["rows"] if t["k"] == "ask" else []: add("C", r["t"]["de"]); add("D", r["model"])
        for f in B["fields"]:
            for de, *_ in f["w"] + [w for u in f["units"] for w in u["words"]]: word(de)
            for de, *_ in f["p"]: add("N", de)
            for u in f["units"]:
                for who, txt in u["lines"]: add(who, txt)
    H = os.path.join(PUB, "learn", "lv", "paid", "hire.json")   # Train to Hire (hire_build.py): dialogues (A–D), key phrases, words + examples, grammar examples
    if os.path.exists(H):
        for u in json.load(open(H, encoding="utf-8"))["units"]:
            for who, txt, *_ in u["lines"]: add(who, txt)
            for _, de, *_ in u["r"]: add("N", de)
            for w in u["w"]: word(w[0]); add("N", w[3])
            for de, *_ in u["gx"]: add("N", de)
    I = os.path.join(SRC, "interview.json")   # interview simulator: the interviewer (voice of the track) and the model answers
    if os.path.exists(I):
        iv = json.load(open(I, encoding="utf-8"))
        for who, xs in iv["fillers"].items():
            for x in xs: add(who, x)
        for who, x in iv["nudge"].items(): add(who, x)
        for who, xs in iv.get("live", {}).get("follow", {}).items():   # the live conversation: follow-up questions and reactions
            for x in xs.values(): add(who, x)
        for t in iv["tracks"]:
            who = t["iv"]["voice"]; add(who, t["open"]); add(who, t["close"])
            for q in t["q"]: add(who, q["de"]); add("N", q["model"])
        for g in iv.get("guides", []):
            for x in g["sections"]:
                for r in x.get("rp", []): add("N", r["de"])
    G = os.path.join(PUB, "learn", "grammar.json")   # grammar: the example table (statement, negation, question) and the corrected sentences
    if os.path.exists(G):
        for t in json.load(open(G, encoding="utf-8"))["topics"]:
            for row in t.get("f") or []:
                for x in row: add("N", x)
            for x in t.get("x") or []:
                if len(x) > 1: add("N", x[1])
    PH = os.path.join(SRC, "phonetik.json")   # free pronunciation course (phon_build.py): words, minimal pairs, sentences, quiz words
    if os.path.exists(PH):
        for l in json.load(open(PH, encoding="utf-8"))["lessons"]:
            for w in l["w"]: add("N", w[0]) if " " in w[0] else word(w[0])
            for a in l["mp"]: word(a[0]); word(a[1])
            for x in l["s"]: add("N", x)
            for say, _ in l["q"]: add("N", say) if " " in say else word(say)
    K = os.path.join(PUB, "learn", "lv", "paid", "kids.json")   # kids course (kids_build.py): words, sentences, stories
    if os.path.exists(K):
        for u in json.load(open(K, encoding="utf-8"))["units"]:
            for w in u["w"]: add("G", w[0])
            for x in u["s"]: add("G", x[0])
            for x in u.get("r") or []: add("W", x)   # riddles
            if u.get("rh"): add("G", " ".join(u["rh"]))
            for x in (u.get("more") or {}).get("e") or []: add("W", x[0])   # the second story
            for who, txt, *_ in u["d"]: add(KID[who], txt)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import c1_ebook   # the interactive C1 book
    for x in c1_ebook.spoken(): add("N", x)
    for who, x in c1_ebook.spoken_lines(): add(who, x)
    X = os.path.join(SRC, "voice_extra.txt")   # single phrases the app reads that are not in the files above (found by the click-every-speaker audit)
    if os.path.exists(X):
        for line in open(X, encoding="utf-8"):
            if line.strip() and not line.startswith("#"): add("N", line.strip())
    # listening parts of the placement test and the level exams: ["A", "…"] / ["B", "…"] in the code
    for f in ("_worker.js", "test/bank.js"):
        for who, txt in re.findall(r'\["([AB])", "((?:[^"\\]|\\.)*)"\]', open(os.path.join(PUB, f), encoding="utf-8").read()):
            add(who, json.loads('"' + txt + '"'))
    return want


# ---------------------------------------------------------------- what each recording was read from
# The name of a recording comes from the written text. When only the reading changes (a word in content/voice_words.json, a rule
# for numbers), the name stays: this list remembers how such a sentence was read, so main() records it again.
READ = os.path.join(SRC, "voice_read.txt")   # "key hash", one line per recording that is not read as espeak would
def mark(v, t):
    s = spoken(t); w = [pronounce.WORDS[x] for x in pronounce.words(s)] if v in "fh" else []
    return hashlib.sha1(json.dumps([s, w], ensure_ascii=False).encode()).hexdigest()[:8] if w or s != spoken(t, plain=True) else ""


def marks(): return dict(l.split(" ") for l in open(READ, encoding="utf-8").read().splitlines() if l) if os.path.exists(READ) else {}
def remember(k, v, t):
    with open(READ, "a", encoding="utf-8") as f: f.write(f"{k} {mark(v, t) or '-'}\n")
def write_marks(want):
    m = marks(); rows = sorted(f"{k} {h}" for k, h in m.items() if k in want and h != "-")
    open(READ, "w", encoding="utf-8").write("\n".join(rows) + "\n")


# ---------------------------------------------------------------- the two engines
_ST = {}
C1 = {"A": "W", "B": "M"}                              # the same swaps are made by learn.js (cast)
KID = {"A": "G", "B": "O", "C": "W", "D": "D"}        # and kids.js
def synth(v, text, wav, slow=1.0):
    """Writes `text` spoken by voice v to the WAV file `wav`. slow > 1 speaks more slowly (used by --fix)."""
    if MODEL[v].startswith("supertonic:"):
        import numpy as np, supertonic
        if "tts" not in _ST: _ST["tts"] = supertonic.TTS(model="supertonic-3", intra_op_num_threads=int(os.environ.get("TTS_THREADS", "0")) or None)
        name, *child = MODEL[v].split(":")[1].split("|")
        tts = _ST["tts"]; st = _ST.setdefault(v, tts.get_voice_style(name))
        a, _ = tts.synthesize(text, st, lang="de", speed=1.0 / slow, total_steps=8)
        tts.save_audio(np.asarray(a).squeeze(), wav)
        if child:   # pip install praat-parselmouth
            import parselmouth
            x = parselmouth.praat.call(parselmouth.Sound(wav), "Change gender", 75, 600, float(child[0]), float(child[1]), 1.1, 1.0)
            x.scale_peak(0.9); x.save(wav, "WAV")
        return
    from piper import PiperVoice, SynthesisConfig
    if MODEL[v] not in _ST: _ST[MODEL[v]] = PiperVoice.load(os.path.join(VOICES, MODEL[v] + ".onnx"))
    base = 1.05 if v == "f" else 1.0
    cfg = SynthesisConfig(length_scale=base * slow, noise_scale=0.6 if slow == 1.0 else 0.5, noise_w_scale=0.7 if slow == 1.0 else 0.6)
    with wave.open(wav, "wb") as w: _ST[MODEL[v]].synthesize_wav(pronounce.apply(_ST[MODEL[v]], text), w, syn_config=cfg)


def to_mp3(wav, mp3):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", "adelay=60,apad=pad_dur=0.08", "-ac", "1", "-ar", "22050", "-b:a", "40k", mp3], check=True)


# ---------------------------------------------------------------- recording
def record(todo):
    os.makedirs(OUT, exist_ok=True)
    tmp = tempfile.mkdtemp()
    for n, (k, (v, t)) in enumerate(sorted(todo.items()), 1):
        wav = os.path.join(tmp, k + ".wav")
        synth(v, spoken(t), wav); to_mp3(wav, mp3_of(k)); os.remove(wav); remember(k, v, t)
        if n % 100 == 0: print(f"  {n}/{len(todo)}", flush=True)


def checked(todo):
    """Records like record(), but Whisper listens at once: up to 4 takes, the clearest one is kept. SHARD=0/4 … 3/4 share the work.
    The unclear ones are written to QA_OUT."""
    import difflib, numpy as np
    from faster_whisper import WhisperModel
    M = WhisperModel(os.environ.get("QA_MODEL", "small"), device="cpu", compute_type="int8", cpu_threads=1); a, b = map(int, os.environ.get("SHARD", "0/1").split("/"))
    norm = lambda s: re.sub(r"[^a-zäöü]", "", spoken(s).lower().replace("ß", "ss")); os.makedirs(OUT, exist_ok=True); tmp = tempfile.mkdtemp()
    for n, (k, (v, t)) in enumerate(sorted(todo.items())[a::b], 1):
        best = (-1, "", "")
        for i in range(4):
            wav, cand = os.path.join(tmp, f"{k}{i}.wav"), os.path.join(tmp, f"{k}{i}.mp3")
            synth(v, spoken(t), wav, slow=[1.05, 1.1, 1.15, 1.2][i]); to_mp3(wav, cand)
            x = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", cand, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
            seg, _ = M.transcribe(np.frombuffer(x, np.int16).astype(np.float32) / 32768, language="de", beam_size=1); h = " ".join(y.text for y in seg).strip()
            r = difflib.SequenceMatcher(None, norm(t), norm(h)).ratio()
            if r > best[0]: best = (r, h, cand)
            if r >= 0.93: break
        shutil.copy(best[2], mp3_of(k)); remember(k, v, t)
        if best[0] < 0.85: open(os.environ.get("QA_OUT", os.path.join(ROOT, "voice_qa.jsonl")), "a", encoding="utf-8").write(json.dumps({"k": k, "v": v, "t": t, "h": best[1], "r": round(best[0], 3)}, ensure_ascii=False) + "\n")
        if n % 25 == 0: print(f"  {n}", flush=True)


def qa(want):
    """Whisper writes down every recorded sentence (not single words) and compares the letters with the text (numbers written out,
    spaces and punctuation ignored, so "30 m²" / "dreißig Quadratmeter" or "weiter empfehlen" are not counted as errors).
    Results go to QA_OUT (one JSON line per sentence, resumable); the sentences below the threshold are printed."""
    import difflib, numpy as np
    from faster_whisper import WhisperModel
    from num2words import num2words
    M = WhisperModel(os.environ.get("QA_MODEL", "small"), device="cpu", compute_type="int8")
    out = os.environ.get("QA_OUT", os.path.join(ROOT, "voice_qa.jsonl"))
    done = {json.loads(l)["k"] for l in open(out, encoding="utf-8")} if os.path.exists(out) else set()
    def norm(s):
        s = re.sub(r"(\d+)[.,](\d+)", r"\1 \2", spoken(s).lower().replace("m²", " quadratmeter"))
        s = re.sub(r"\d+", lambda m: num2words(int(m[0]), lang="de"), s)
        return re.sub(r"[^a-zäöü]", "", s.replace("ß", "ss"))
    sents = [(k, v, t) for k, (v, t) in sorted(want.items()) if len(t.split()) >= 3 and k not in done]
    with open(out, "a", encoding="utf-8") as f:
        for k, v, t in sents:
            a = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", mp3_of(k), "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
            seg, _ = M.transcribe(np.frombuffer(a, np.int16).astype(np.float32) / 32768, language="de", beam_size=1)
            heard = " ".join(s.text for s in seg).strip()
            r = difflib.SequenceMatcher(None, norm(t), norm(heard)).ratio()
            f.write(json.dumps({"k": k, "t": t, "h": heard, "r": round(r, 3)}, ensure_ascii=False) + "\n"); f.flush()
    rows = [json.loads(l) for l in open(out, encoding="utf-8")]
    bad = [x for x in rows if x.get("r", 1) < float(os.environ.get("QA_MIN", "0.85"))]
    for x in sorted(bad, key=lambda x: x["r"]): print(f'{x["k"]} {x["r"]}  {x["t"]}\n           heard: {x["h"]}')
    print(f"QA: {len(rows) - len(bad)}/{len(rows)} sentences heard as written")


def fix(want):
    """Second look at the sentences the first check flagged: a larger Whisper model listens again; if the recording is
    still unclear it is recorded again (3 tries, a little slower) and the clearest version is kept. Log: QA_OUT + ".fix"."""
    import difflib, numpy as np
    from faster_whisper import WhisperModel
    from num2words import num2words
    out = os.environ.get("QA_OUT", os.path.join(ROOT, "voice_qa.jsonl")); log = out + ".fix"
    done = {json.loads(l)["k"] for l in open(log, encoding="utf-8")} if os.path.exists(log) else set()
    bad = [json.loads(l) for l in open(out, encoding="utf-8")]
    bad = [x for x in bad if x.get("r", 1) < float(os.environ.get("QA_MIN", "0.85")) and x["k"] in want and x["k"] not in done]
    M = WhisperModel(os.environ.get("FIX_MODEL", "medium"), device="cpu", compute_type="int8")
    def norm(s):
        s = re.sub(r"(\d+)[.,](\d+)", r"\1 \2", spoken(s).lower().replace("m²", " quadratmeter"))
        s = re.sub(r"\d+", lambda m: num2words(int(m[0]), lang="de"), s)
        return re.sub(r"[^a-zäöü]", "", s.replace("ß", "ss"))
    def score(mp3, t):
        a = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", mp3, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
        seg, _ = M.transcribe(np.frombuffer(a, np.int16).astype(np.float32) / 32768, language="de", beam_size=5)
        h = " ".join(x.text for x in seg).strip(); return difflib.SequenceMatcher(None, norm(t), norm(h)).ratio(), h
    tmp = tempfile.mkdtemp(); fixed = kept = 0
    with open(log, "a", encoding="utf-8") as f:
        for x in bad:
            k = x["k"]; v, t = want[k]; mp3 = mp3_of(k)
            r0, h0 = score(mp3, t); best = (r0, h0, None)
            if r0 < 0.85:
                for i, ls in enumerate([1.1, 1.15, 1.2]):
                    wav, cand = os.path.join(tmp, f"{k}{i}.wav"), os.path.join(tmp, f"{k}{i}.mp3")
                    synth(v, spoken(t), wav, slow=ls); to_mp3(wav, cand)
                    r, h = score(cand, t)
                    if r > best[0]: best = (r, h, cand)
                    if r >= 0.95: break
                if best[2]: shutil.copy(best[2], mp3); fixed += 1
            else: kept += 1
            f.write(json.dumps({"k": k, "t": t, "r0": round(r0, 3), "r": round(best[0], 3), "h": best[1], "new": bool(best[2])}, ensure_ascii=False) + "\n"); f.flush()
    rows = [json.loads(l) for l in open(log, encoding="utf-8")]
    print(f"fix: {len(rows)} checked again, {sum(1 for x in rows if x['r0'] >= 0.85)} were fine (first check misheard), {sum(1 for x in rows if x['new'])} recorded again, {sum(1 for x in rows if x['r'] < 0.85)} still unclear")
    for x in sorted(rows, key=lambda x: x["r"]):
        if x["r"] < 0.85: print(f'  {x["k"]} {x["r"]}  {x["t"]}\n           heard: {x["h"]}')


def tidy(want, have, todo):
    for k, (v, t) in [x for x in todo.items() if x[0] not in have]:   # the same words with another closing mark: the recording stays right
        old = next((o for o in (key(v, t.replace("“", '"')), key(v, t.replace("“", "”"))) if o in have and o not in want), None)
        if old: os.rename(mp3_of(old), mp3_of(k)); have.discard(old); have.add(k); print("   kept", k, t)
    for k in have - set(want): os.remove(mp3_of(k))
    here = sorted(k for k in want if k in have); write_marks(want)
    json.dump(here, open(os.path.join(PUB, "learn", "voice.json"), "w"), separators=(",", ":"))
    print(f"voices: {len(here)} of {len(want)} recorded")


def main():
    want = items(); have = {f[:-4] for d in (OUT, FAR) if os.path.isdir(d) for f in os.listdir(d) if f.endswith(".mp3")}
    was = marks(); old = {k for k, (v, t) in want.items() if k in have and mark(v, t) != was.get(k, "-").strip("-")}   # read differently since then
    todo = {k: v for k, v in want.items() if k not in have or k in old}
    print(f"{len(want)} recordings (" + ", ".join(f"{sum(1 for x, _ in want.values() if x == v)} {MODEL[v]}" for v in MODEL) + f"), {len(todo)} to record ({len(old)} of them again), {len(have - set(want))} unused")
    if "--list" in sys.argv: return [print("  ", k, t) for k, (_, t) in sorted(todo.items(), key=lambda x: x[1])]
    if "--tidy" in sys.argv: return tidy(want, have, todo)
    if "--checked" in sys.argv: return checked(todo)   # several at once with SHARD; then run once more without it
    if todo: record(todo)
    write_marks(want)
    for k in have - set(want): os.remove(mp3_of(k))
    json.dump(sorted(want), open(os.path.join(PUB, "learn", "voice.json"), "w"), separators=(",", ":"))
    size = sum(os.path.getsize(mp3_of(k)) for k in want)
    print(f"voices: {len(want)} files, {size / 1e6:.1f} MB")
    if "--qa" in sys.argv: qa(want)
    if "--fix" in sys.argv: fix(want)


if __name__ == "__main__":
    main()
