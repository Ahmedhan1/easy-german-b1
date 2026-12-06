#!/usr/bin/env python3
"""LIE OR DIE – build one stage (or all) from its script.

  content/arcade/lieordie/sXXYY.lod   (hand-written script, format below)
    -> arcade_media/lieordie/sXXYY/stage.json   what the player gets (no answers)
    -> arcade_media/lieordie/sXXYY/key.json     answers + explanations (never served; read by the Worker only)
    -> arcade_media/lieordie/sXXYY/v_<hash>.mp3 one file per voiced line (Piper, offline; file name = hash of voice+text)
  plus arcade_media/lieordie/index.json (list of stages for the level map)

Run:  /opt/tts/bin/python -I tools/lod_build.py s0101 [s0102 …] | all   [--no-qa]
Needs: /opt/tts (piper-tts, faster-whisper), voices in /opt/voices2 (kerstin, thorsten) and /opt/voices (mls), ffmpeg, sox.

Script format (one statement per line, '#' = comment):
  @meta key=value …            level, cefr, n (stage number in level), title / title_ar / title_en, case / case_ar / case_en
  @cine                        cinematic: 'shot <img> [cam=push|pull|left|right|rise|orbit] [fx=rain,dust,flicker,night,pulse]' + lines
  @inspect <img>               'ask: de || ar || en', 'card <id> <img> | Title || ar || en' + '> doc line' …, 'answer <id>', 'why: …', 'hint: …'
  @interview <who> <img> [bg]  'q <id>: de || ar || en' + answer lines; 'note <id>: de || ar || en' (goes to the notebook); 'need <n>'
  @order <img>                 'ask:', 'item <id>: …', 'answer a,b,c', 'why:'
  @match <img>                 'ask:', 'left <id>: …', 'right <id>: …', 'answer a=x,b=y', 'why:'
  @compare <img>               'ask:', 'doc A | Title || ar || en' / 'doc B | …' + '> [id] line' …, 'answer <id>', 'why:'
  @choice <img>                'ask:', 'opt <id>: …', 'answer <id>', 'why:', 'hint:'
  @rhythm <img> [sec=14] [bpm=96]  'stmt <id> WHO: de || ar || en', 'answer <id>=WAHR|LUEGE|IRRTUM', 'why <id>: …'
  @debrief                     'phrase: de || ar || en', 'word: de || ar || en', 'reveal: de || ar || en'
  Dialogue line anywhere:      'WHO: de || ar || en'   (WHO = cast key below; N = narrator, ME = Mara)
"""
import random, hashlib, json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, "content", "arcade", "lieordie"), os.path.join(ROOT, "arcade_media", "lieordie")
V1, V2 = "/opt/voices", "/opt/voices2"
# cast.json: key -> name, Piper model, speed (length scale), pitch (cents, sox), eq (sox args), fx (room|radio)
# MLS speakers were tested and rejected (best 0.88 of the words understood); every voice is kerstin or thorsten (CC0) shaped per character
CAST = json.load(open(os.path.join(SRC, "cast.json"), encoding="utf-8"))
PTS = {"inspect": 10, "order": 15, "match": 15, "compare": 10, "choice": 10, "interview": 5}
RHYTHM_PTS = 4


def tri(s):
    p = [x.strip() for x in s.split("||")]
    return {"de": p[0], "ar": p[1] if len(p) > 1 else "", "en": p[2] if len(p) > 2 else ""}


def parse(path):
    meta, steps, cur, last = {}, [], None, None
    for ln, raw in enumerate(open(path, encoding="utf-8"), 1):
        line = raw.rstrip("\n").strip()
        if not line or line.startswith("#"): continue
        try:
            if line.startswith("@"):
                head, *rest = line[1:].split(None, 1); args = rest[0].split() if rest else []
                kv = {a.split("=", 1)[0]: a.split("=", 1)[1] for a in args if "=" in a}; pos = [a for a in args if "=" not in a]
                if head == "meta":
                    for k, v in re.findall(r'(\w+)=("[^"]*"|\S+)', rest[0]): meta[k] = v.strip('"')
                    cur = None; continue
                cur = {"type": head, **kv}; last = None
                if head in ("inspect", "order", "match", "compare", "choice", "rhythm"): cur["img"] = pos[0] if pos else None
                if head == "interview": cur.update(who=pos[0], img=pos[1], bg=pos[2] if len(pos) > 2 else None, qs=[], notes=[], intro=[])
                if head == "cine": cur["shots"] = []
                if head == "inspect": cur["cards"] = []
                if head == "order": cur["items"] = []
                if head == "match": cur.update(left=[], right=[])
                if head == "compare": cur["docs"] = []
                if head == "choice": cur["opts"] = []
                if head == "rhythm": cur.update(stmts=[], answers={}, whys={})
                if head == "debrief": cur.update(phrases=[], words=[], reveal=[])
                cur.setdefault("hints", []); steps.append(cur); continue
            t = cur["type"]
            m = re.match(r"^(ask|why|hint|reveal|phrase|word):\s*(.*)$", line)
            if m:
                k, v = m.groups()
                if k == "hint": cur["hints"].append(tri(v))
                elif k in ("phrase", "word"): cur[k + "s"].append(tri(v))
                elif k == "reveal": cur["reveal"].append(tri(v))
                else: cur[k] = tri(v)
                continue
            if t == "cine" and line.startswith("shot "):
                a = line.split()[1:]; s = {"img": a[0], "lines": []}
                for x in a[1:]:
                    if "=" in x: k, v = x.split("=", 1); s[k] = v
                cur["shots"].append(s); last = s["lines"]; continue
            if line.startswith("answer "):
                v = line[7:].strip()
                if t == "rhythm":
                    for part in v.split(","): i, a = part.split("="); cur["answers"][i.strip()] = a.strip().upper()
                else: cur["answer"] = v
                continue
            if t == "rhythm" and line.startswith("why "):
                i, v = line[4:].split(":", 1); cur["whys"][i.strip()] = tri(v); continue
            if t == "rhythm" and line.startswith("stmt "):
                i, rest = line[5:].split(None, 1); who, v = rest.split(":", 1)
                cur["stmts"].append({"id": i, "who": who.strip(), **tri(v)}); continue
            if t == "inspect" and line.startswith("card "):
                h, title = line[5:].split("|", 1); i, img = h.split()
                cur["cards"].append({"id": i, "img": img, "title": tri(title), "doc": []}); last = None; continue
            if t == "compare" and line.startswith("doc "):
                h, title = line[4:].split("|", 1); cur["docs"].append({"id": h.strip(), "title": tri(title), "lines": []}); continue
            if line.startswith(">"):
                body = line[1:].strip()
                if t == "inspect": cur["cards"][-1]["doc"].append(tri(body))
                elif t == "compare":
                    mm = re.match(r"^\[(\w+)\]\s*(.*)$", body); i, b = (mm.group(1), mm.group(2)) if mm else (None, body)
                    cur["docs"][-1]["lines"].append({"id": i, **tri(b)})
                continue
            if t in ("order", "match", "choice"):
                mm = re.match(r"^(item|left|right|opt)\s+(\w+):\s*(.*)$", line)
                if mm:
                    k, i, v = mm.groups(); key = {"item": "items", "left": "left", "right": "right", "opt": "opts"}[k]
                    cur[key].append({"id": i, **tri(v)}); continue
            if t == "interview":
                mm = re.match(r"^q\s+(\w+):\s*(.*)$", line)
                if mm: q = {"id": mm.group(1), "q": tri(mm.group(2)), "lines": []}; cur["qs"].append(q); last = q["lines"]; continue
                mm = re.match(r"^note\s+(\w+):\s*(.*)$", line)
                if mm: cur["notes"].append({"id": mm.group(1), "after": cur["qs"][-1]["id"] if cur["qs"] else None, **tri(mm.group(2))}); continue
                if line.startswith("need "): cur["need"] = int(line[5:]); continue
                if not cur["qs"]: last = cur["intro"]
            mm = re.match(r"^([A-Z]{1,8}):\s*(.*)$", line)
            if mm:
                who, v = mm.groups()
                if who not in CAST: raise ValueError(f"unknown speaker {who}")
                tgt = last if last is not None else cur.setdefault("lines", [])
                tgt.append({"who": who, **tri(v)}); continue
            raise ValueError("cannot read this line")
        except Exception as e:
            sys.exit(f"{os.path.basename(path)}:{ln}: {e}\n  {line}")
    return meta, steps


SAY = [(r"\bK\. ?E\.", "Ka Eh"), (r"\bKataloge", "Kata-loge"), (r"\bTresor", "Tre-sor"), (r"„|“", ""), (r"\bDr\.", "Doktor"), (r"€", " Euro"), (r"…", ", "), (r"\bOverride", "Ower-reid"), (r"\bKontoänderung", "Konto-Änderung"), (r"\bFeb\.", "Februar"), (r"\bSiegelprotokoll", "Siegel-Protokoll"), (r"\bK\. Eber", "Konrad Eber")]   # how Piper should say it; the caption keeps the text


ONES = "null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split()
TENS = {2: "zwanzig", 3: "dreißig", 4: "vierzig", 5: "fünfzig", 6: "sechzig", 7: "siebzig", 8: "achtzig", 9: "neunzig"}
def de_num(n):
    n = int(n)
    if n < 20: return ONES[n]
    if n < 100:
        t, o = divmod(n, 10)
        return TENS[t] if not o else ("ein" if o == 1 else ONES[o]) + "und" + TENS[t]
    big, unit = (1000, "tausend") if n >= 1000 else (100, "hundert")
    h, r = divmod(n, big)
    return ("ein" if h == 1 else de_num(h)) + unit + (de_num(r) if r else "")
def de_time(m):   # 19:36 Uhr -> neunzehn Uhr sechsunddreißig; 06:12:05 -> sechs Uhr zwölf und fünf Sekunden
    h, mi, sec = int(m.group(1)), int(m.group(2)), m.group(3)
    s = de_num(h) + " Uhr" + ("" if mi == 0 else " " + de_num(mi))
    if sec and int(sec[1:]): s += " und " + de_num(sec[1:]) + " Sekunden"
    return s


MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]


def de_date(m):   # "28.02." -> "achtundzwanzigsten Februar"
    d, mo = int(m.group(1)), int(m.group(2))
    if not (1 <= d <= 31 and 1 <= mo <= 12): return m.group(0)
    o = {1: "ersten", 3: "dritten", 7: "siebten", 8: "achten"}.get(d) or de_num(d) + ("ten" if d < 20 else "sten")
    return f"{o} {MONTHS[mo - 1]}"


def speak(text):
    text = re.sub(r"\b(\d{1,2}):(\d{2})(:\d{2})?(?: Uhr)?", de_time, text)
    text = re.sub(r"\b(\d{1,2})\.(\d{2})\.(?!\d)", de_date, text)
    text = re.sub(r"\b(\d{1,2})\. (" + "|".join(MONTHS) + r")\b", lambda m: de_date(re.match(r"(\d+)\.(\d+)", f"{m.group(1)}.{MONTHS.index(m.group(2)) + 1}")), text)
    for a, b in SAY: text = re.sub(a, b, text)
    return text


def voice_file(out, who, text):
    text = speak(text)
    c = CAST[who]; h = hashlib.sha1(json.dumps([c, text], ensure_ascii=False).encode()).hexdigest()[:12]
    f = f"v_{h}.mp3"; p = os.path.join(out, f)
    if not os.path.exists(p):
        model = os.path.join(V1 if "mls" in c["model"] else V2, c["model"] + ".onnx")
        with tempfile.TemporaryDirectory() as td:
            raw = os.path.join(td, "a.wav"); fx = os.path.join(td, "b.wav")
            cmd = ["/opt/tts/bin/piper", "-m", model, "-f", raw, "--length-scale", str(c.get("speed", 1.0)), "--sentence-silence", "0.15"]
            if c.get("spk") is not None: cmd += ["-s", str(c["spk"])]
            r = subprocess.run(cmd, input=text.encode(), capture_output=True)
            if r.returncode or not os.path.exists(raw): sys.exit(f"piper failed for {who}: {r.stderr.decode()[-300:]}")
            chain = ["sox", raw, fx, "gain", "-4", "highpass", "70"]
            if c.get("pitch"): chain += ["pitch", str(c["pitch"])]
            chain += c.get("eq", [])
            if c.get("fx") == "room": chain += ["reverb", "14", "50", "30"]
            if c.get("fx") == "radio": chain += ["sinc", "300-3400", "overdrive", "4", "norm", "-3"]
            chain += ["norm", "-2", "pad", "0.05", "0.12"]
            subprocess.run(chain, check=True, capture_output=True)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", fx, "-ac", "1", "-ar", "24000", "-b:a", "48k", p], check=True)
    return f


def lines_of(steps):
    for s in steps:
        for sh in s.get("shots", []): yield from sh["lines"]
        yield from s.get("lines", []); yield from s.get("intro", [])
        for q in s.get("qs", []): yield from q["lines"]
        for st in s.get("stmts", []): yield st


def build(sid, qa=True):
    meta, steps = parse(os.path.join(SRC, sid + ".lod"))
    out = os.path.join(OUT, sid); os.makedirs(out, exist_ok=True)
    imgs = {f[:-5] for f in os.listdir(out) if f.endswith(".webp") and not f.endswith("_d.webp")}
    key, used, audio = {}, set(), {}
    for i, s in enumerate(steps):
        for im in [s.get("img"), s.get("bg")] + [sh["img"] for sh in s.get("shots", [])] + [c["img"] for c in s.get("cards", [])]:
            if im and im not in imgs: sys.exit(f"{sid}: picture {im} does not exist")
        t = s["type"]
        if t in PTS or t == "rhythm":
            k = {"type": t, "why": s.pop("why", None)}; s["judged"] = True
            if t == "rhythm":
                ids = [x["id"] for x in s["stmts"]]
                if set(ids) != set(s["answers"]): sys.exit(f"{sid} step {i}: every statement needs an answer")
                k.update(answers=s.pop("answers"), whys=s.pop("whys"), pts=RHYTHM_PTS * len(ids))
            elif t == "interview":
                k.update(need=s.get("need", len(s["qs"])), pts=PTS[t])
            else:
                if "answer" not in s: sys.exit(f"{sid} step {i} ({t}): no answer")
                k.update(answer=s.pop("answer"), pts=PTS[t])
                # authors write items/right cards in solution order: show them in a fixed shuffled order instead
                rnd = random.Random(f"{sid}:{i}")
                if t == "order" and len(s["items"]) > 1:
                    want = [x.strip() for x in k["answer"].split(",")]
                    while [x["id"] for x in s["items"]] == want: rnd.shuffle(s["items"])
                if t == "match" and len(s["right"]) > 1:
                    pairs = dict(x.split("=") for x in k["answer"].replace(" ", "").split(","))
                    want = [pairs.get(x["id"]) for x in s["left"]]
                    while [x["id"] for x in s["right"]][:len(want)] == want: rnd.shuffle(s["right"])
            key[str(i)] = k
    for k2 in ("level", "n"): meta[k2] = int(meta.get(k2, 0))
    seen = {im for s in steps for im in [s.get("img"), s.get("bg")] + [sh["img"] for sh in s.get("shots", [])] + [c["img"] for c in s.get("cards", [])] if im}
    if imgs - seen: print(f"   {sid}: pictures not used yet: {' '.join(sorted(imgs - seen))}")
    for ln in lines_of(steps):
        f = voice_file(out, ln["who"], ln["de"]); ln["audio"] = f; used.add(f); audio[f] = ln
    total = sum(v["pts"] for v in key.values())
    stage = {"id": sid, "meta": meta, "steps": steps, "cast": {k: {"name": v["name"]} for k, v in CAST.items()}, "total": total}
    json.dump(stage, open(os.path.join(out, "stage.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump({"id": sid, "total": total, "steps": key}, open(os.path.join(out, "key.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for f in os.listdir(out):                                           # voice files no longer in the script
        if f.startswith("v_") and f not in used: os.remove(os.path.join(out, f))
    bad = qa_check(out, audio) if qa else []
    print(f"{sid}: {len(steps)} steps, {len(audio)} voice lines, {total} points" + (f", QA below 0.8: {len(bad)}" if qa else ""))
    for k, sc, heard in bad: print(f"   {sc:.2f} {audio[k]['who']}: {audio[k]['de']}\n        heard: {heard}")
    return meta


_W = None
def qa_check(out, audio):
    global _W
    import numpy as np
    from faster_whisper import WhisperModel
    _W = _W or WhisperModel("small", device="cpu", compute_type="int8")
    def norm(s):   # both sides as words: digits -> German number words, so "19.36 Uhr" and "neunzehn Uhr sechsunddreißig" agree
        s = re.sub(r"(\d),(\d)", r"\1 komma \2", s.lower())
        s = re.sub(r"\d+", lambda m: " " + de_num(m.group()) + " " if len(m.group()) < 5 else m.group(), re.sub(r"(\d)[.:](\d)", r"\1 \2", s))
        out = [w.replace("ß", "ss") for w in re.sub(r"[^a-zäöüß0-9 ]", " ", s).split() if w not in ("e", "eh", "uhr", "und")]
        return [{"k": "ka"}.get(w, w) for w in out]
    cache_p = os.path.join(out, ".qa.json"); cache = json.load(open(cache_p)) if os.path.exists(cache_p) else {}
    cache = {k: v[1] if isinstance(v, list) else v for k, v in cache.items()}   # file -> what Whisper heard
    bad = []
    for f, ln in audio.items():
        if f not in cache:
            a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(out, f), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
            cache[f] = " ".join(x.text for x in _W.transcribe(a, language="de", beam_size=5)[0])
        want, got = norm(re.sub(r"\b(\d{1,2})\.(\d{2})\.(?!\d)", lambda m: f"{int(m.group(1))} {MONTHS[int(m.group(2)) - 1]}" if 1 <= int(m.group(2)) <= 12 else m.group(0), re.sub(r"\b(\d{1,2}):(\d{2})(:\d{2})?(?: Uhr)?", de_time, ln["de"]))), set(norm(cache[f])); miss = [w for w in want if w not in got]
        sc = round(1 - len(miss) / max(1, len(want)), 2)
        if sc < 0.8: bad.append((f, sc, cache[f]))
    json.dump({k: v for k, v in cache.items() if k in audio}, open(cache_p, "w"), ensure_ascii=False)
    return bad


def index():
    st = []
    for sid in sorted(d for d in os.listdir(OUT) if re.match(r"^s\d{4}$", d)):
        p = os.path.join(OUT, sid, "stage.json")
        if os.path.exists(p): m = json.load(open(p, encoding="utf-8"))["meta"]; st.append({"id": sid, **m})
    json.dump({"stages": st}, open(os.path.join(OUT, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    ids = sorted(f[:-4] for f in os.listdir(SRC) if f.endswith(".lod")) if args == ["all"] else args
    for sid in ids: build(sid, qa="--no-qa" not in sys.argv)
    index()
