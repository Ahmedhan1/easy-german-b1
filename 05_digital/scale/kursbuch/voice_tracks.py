#!/usr/bin/env python3
"""Record listening tracks a book prints but that we have no recording for, from the book's own listening text, and note
when every sentence is spoken (exact: every sentence is recorded on its own and placed on the time line).

  /opt/tts/bin/python voice_tracks.py SCRIPTS.json OUT_DIR [--only BOOK__TRACK,…] [--part k/n]
SCRIPTS.json   {"<BOOK>": {"<track>": [[voice, text], …]}}     voice F1–F5 / M1–M5 (Supertonic 3), text "~5" = 5 s silence; voice "#" = shown, not spoken; "en:F1" = another language
OUT_DIR        <BOOK>__<track>.mp3 and <BOOK>__<track>.json {"c": [[start, end, sentence], …], "p": 1, "o": 1}
The texts belong to the publishers: scripts and recordings never go into git (like all of kursbuch/).
Needs: supertonic, num2words, ffmpeg.
"""
import json, os, re, subprocess, sys
import numpy as np
from num2words import num2words

SR, STEPS = 44100, 8
MON = "Januar Februar März April Mai Juni Juli August September Oktober November Dezember".split()
n2 = lambda x: num2words(int(x), lang="de")
digits = lambda s: " ".join(n2(c) for c in re.sub(r"\D", "", s))


def ordinal(n, before):
    w = num2words(int(n), lang="de", to="ordinal")
    b = before.lower().split()
    nom = b and (b[-1] in ("das", "die", "heute", "ist") or b[-1] == "der" and not (len(b) > 1 and b[-2] in ("in", "an", "auf", "aus", "von", "mit", "nach", "zu", "seit", "bei")))
    return re.sub(r"e[rsn]?$", "", w) + ("e" if nom else "en")


ART = "am im vom zum zur beim den dem der die das des ab jeden jeder jedes seinen ihren meinen unser mein ihr heute".split()
ORDN = "|".join(MON) + "|Stock|Etage|Platz|Klasse|Obergeschoss|OG|Mal|Lektion|Jahrhundert|Jahrestag|Geburtstag"


def is_ord(before, after):
    """'der 2. Stock', 'am 5. Mai' are ordinals; 'Nummer 2. Was …', 'Gleis 4. Bitte …' end a sentence"""
    b = re.findall(r"\w+", before.lower())
    return bool(re.match(r"(?:%s)\b" % ORDN, after) or b and b[-1] in ART and re.match(r"\w", after) or re.match(r"(?:bis|und|oder) (?:zum )?\d{1,2}\. ", after))


def say(t):
    """written -> spoken German"""
    t = t.replace("\u00ad", "").replace("ﬁ", "fi").replace("ﬂ", "fl")
    for a, b in [(r"\bz\. ?B\.", "zum Beispiel"), (r"\bd\. ?h\.", "das heißt"), (r"\bu\. ?a\.", "unter anderem"), (r"\busw\.", "und so weiter"), (r"\bbzw\.", "beziehungsweise"), (r"\bca\.", "circa"),
                 (r"\bNr\.", "Nummer"), (r"\bDr\.", "Doktor"), (r"\bTel\.", "Telefon"), (r"\bSt\. ", "Sankt "), (r"(\w)str\.", r"\1straße"), (r"\binkl\.", "inklusive"), (r"\bzzgl\.", "zuzüglich"), (r"\bMio\.", "Millionen"),
                 (r"˚ ?C\b|° ?C\b", " Grad"), (r"[˚°]", " Grad"), (r"\bkm/h\b", "Stundenkilometer"), (r"(\d) ?km\b", r"\1 Kilometer"), (r"(\d) ?cm\b", r"\1 Zentimeter"), (r"(\d) ?m\b(?!²)", r"\1 Meter"), (r"(\d) ?kg\b", r"\1 Kilo"),
                 (r"(\d) ?%", r"\1 Prozent"), (r"(\d) ?€", r"\1 Euro"), (r"€ ?(\d[\d.,]*)", r"\1 Euro"), (r"\bCHF\b", "Franken"), (r"\s\+\s", " plus "), (r"\s&\s", " und ")]: t = re.sub(a, b, t)
    # web and mail addresses
    def web(m):
        s = m[0].rstrip(".,;")
        s = re.sub(r"\s", "", s).replace("www.", "w w w Punkt ").replace("@", " ät ").replace("/", " Schrägstrich ").replace("-", " minus ").replace(".", " Punkt ")
        return re.sub(r"Punkt de\b", "Punkt D E", re.sub(r"Punkt ch\b", "Punkt C H", re.sub(r"Punkt at\b", "Punkt A T", s))) + m[0][len(m[0].rstrip(".,;")):]
    t = re.sub(r"www\. ?[\w.\-]+(?:/[\w\-./]+)?|[\w.\-]+@[\w.\-]+\.\w+|\b[\w\-]+\.(?:de|at|ch|com)\b(?:/[\w\-]+)?", web, t)
    # times
    def clock(m): h, mi = int(m[1]), int(m[2]); return n2(h if h != 1 else 1).replace("eins", "ein") + " Uhr" + (" " + n2(mi) if mi else "")
    t = re.sub(r"\b(\d{1,2})[.:](\d{2})(?= ?(?:bis|und|–|-) ?\d{1,2}[.:]\d{2} Uhr)", clock, t)
    t = re.sub(r"\b(\d{1,2})[.:](\d{2}) ?Uhr\b", clock, t)
    t = re.sub(r"\b(\d{1,2}) Uhr\b", lambda m: ("ein" if m[1].lstrip("0") == "1" else n2(m[1])) + " Uhr", t)
    # dates
    t = re.sub(r"\b(\d{1,2})\.(\d{1,2})\.(?:(\d{4})\b)?", lambda m: ordinal(m[1], t[:m.start()]) + " " + (MON[int(m[2]) - 1] if 0 < int(m[2]) < 13 else n2(m[2])) + (" " + year(m[3]) if m[3] else "") if 0 < int(m[2]) < 13 else m[0], t)
    t = re.sub(r"\b(\d{1,3})\. (?=\w)", lambda m: ordinal(m[1], t[:m.start()]) + " " if is_ord(t[:m.start()], t[m.end():]) else m[0], t)
    t = re.sub(r"\b([A-Z])(\d{1,3})\b", r"\1 \2", t); t = re.sub(r"\b1 (?=Meter|Kilo)", "ein ", t); t = re.sub(r"\bCDs\b", "Ze-Dehs", t)
    # phone numbers (blocks with a leading zero, slashes, or long groups)
    t = re.sub(r"(?<![\d,.])0\d[\d /\-–]{3,}\d", lambda m: digits(m[0]), t)
    t = re.sub(r"\b\d{2}(?: \d{2}){1,3} \d{2,3}\b", lambda m: " ".join(n2(x) if len(x) == 2 else digits(x) for x in m[0].split()), t)
    t = re.sub(r"(?<=nummer )\d[\d ]{3,}\d|(?<=unter )\d[\d /\-]{4,}\d|\b\d{3} \d{2,4}\b(?! (?:Franken|Euro|Menschen|Besucher|Personen|Meter|Kilometer|Einwohner|000))(?<!\d 000)", lambda m: digits(m[0]) if not re.search(r" 000", m[0]) else m[0], t)
    # money and decimals
    t = re.sub(r"\b(\d+),(\d{2}) ?Euro", lambda m: ("ein" if m[1] == "1" else n2(m[1])) + " Euro" + (" " + n2(m[2]) if int(m[2]) else ""), t)
    t = re.sub(r"\b1 Euro", "ein Euro", t)
    t = re.sub(r"\b(\d+)\.(\d)\b", r"\1,\2", t)
    t = re.sub(r"\b(\d+),(\d+)\b", lambda m: n2(m[1]) + " Komma " + " ".join(n2(c) for c in m[2]), t)
    t = re.sub(r"\b(\d{1,3})(?:[. ](\d{3}))+\b", lambda m: n2(re.sub(r"\D", "", m[0])), t)
    t = re.sub(r"(\d+)-(jähr|mal|köpf|stünd|täg|sitzer)", lambda m: n2(m[1]) + m[2].lower(), t, flags=re.I)
    t = re.sub(r"(\d+)er\b", lambda m: n2(m[1]) + "er", t)
    t = re.sub(r"(?<!\d)(1[1-9]\d\d)(?!\d)", lambda m: year(m[1]), t)
    t = re.sub(r"(?<=\d) ?[–\-] ?(?=\d)", " bis ", t)
    t = re.sub(r"\d+", lambda m: digits(m[0]) if len(m[0]) > 6 or m[0][0] == "0" and len(m[0]) > 1 else n2(m[0]), t)
    t = re.sub(r"([a-zäöüß])([A-ZÄÖÜ]?)(?<=[a-z])(?=zero)", r"\1 ", t)
    # letters
    t = re.sub(r"\b(ICE|EN|LH|EAM|OECD|BAB|BMW|TU|AGB|DVD|CD|EDV|USB|WG|TV|SMS|PC|LKW|PKW|EU|USA|IC|VHS|ARD|ZDF)(s?)\b", lambda m: " ".join(m[1]) + m[2], t)
    t = re.sub(r"[„“”»«\"]", "", t).replace("…", ",").replace("...", ",").replace(" – ", ", ").replace("–", " ")
    t = re.sub(r"[‘’]", "'", t); t = re.sub(r"\s*\([^)]*\)", "", t)
    t = re.sub(r"\s+([,.!?])", r"\1", t); t = re.sub(r"([,.!?]),+", r"\1", t); t = re.sub(r"^[ ,]+", "", t)
    return re.sub(r"\s+", " ", t).strip()


def year(y):
    y = int(y)
    return n2(y // 100) + "hundert" + (n2(y % 100) if y % 100 else "") if 1100 <= y < 2000 else n2(y)


NOEND = re.compile(r"(?:\b[A-Za-z]|\b(?:Dr|Nr|Str|str|St|usw|bzw|ca|Tel|inkl|zzgl|Mio|www))\.$")


def sentences(t):
    """sentences as the learner sees them; very short ones stay with their neighbour"""
    out, cur = [], ""
    W = t.split()
    for i, w in enumerate(W):
        num = re.fullmatch(r"\d{1,2}\.", w) and (not cur or is_ord(cur, " ".join(W[i + 1:i + 4])))
        cur += (" " if cur else "") + w
        if re.search(r"[.!?…:]+[\"“”»)]*$", w) and not num and not (NOEND.search(cur) and not re.search(r"[!?…]$", cur)): out.append(cur); cur = ""
    if cur: out.append(cur)
    r = []
    for s in out:
        if r and (len(r[-1]) < 14 or len(s) < 9) and len(r[-1]) + len(s) < 110: r[-1] += " " + s
        else: r.append(s)
    f = []
    for s in r:                                      # long sentences: also a break at a comma or dash
        while len(s) > 210:
            k = max((m.end() for m in re.finditer(r"[,;–:] ", s[:170]) if m.end() > 60), default=0)
            if not k: break
            f.append(s[:k].strip()); s = s[k:]
        f.append(s)
    return f


LETTER = dict(zip("A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß".split(),
                  "Ah Beh Zeh Deh Eeh Eff Geh Hah Ih Jott Kah Ell Emm Enn Oh Peh Kuh Err Ess Teh Uh Vau Weh Ix Ypsilon Zett Äh Öh Üh Eszett".split()))
SPELL = re.compile(r"\b[A-ZÄÖÜß](?:, [A-ZÄÖÜß]){2,}\b")


def speak(tts, text, style, lang, speed):
    for x in (0, .01, -.01, .02):                        # the model's own rounding can miss by one frame: then a hair faster or slower
        try: return tts.synthesize(text, style, lang=lang, speed=speed + x, total_steps=STEPS)[0]
        except ValueError: pass
    raise SystemExit("cannot speak: " + text)


def build(tts, styles, turns, mp3):
    A, C, t, memo = [], [], 0.0, {}
    def quiet(s):
        nonlocal t
        A.append(np.zeros(int(s * SR), np.float32)); t += int(s * SR) / SR
    quiet(0.35); last = None
    for v, text in turns:
        m = re.fullmatch(r"~([\d.]+)", text.strip())
        if m: quiet(float(m[1])); continue
        if v == "#": C.append([round(t, 2), round(t + 1.2, 2), text]); quiet(1.2); continue      # a line to read, not spoken
        if last is not None: quiet(0.55 if v != last else 0.4)
        for i, s in enumerate(sentences(text)):
            sp = say(SPELL.sub(lambda m: ", ".join(LETTER[c] for c in m[0].split(", ")), s)); slow = .8 if SPELL.search(s) else 1.0   # spelling: letter by letter
            if not re.search(r"\w", sp): quiet(1.2); continue
            if not re.search(r"[.!?,]$", sp): sp += "."
            lang, vo = v.split(":") if ":" in v else ("de", v)
            if lang != "de": sp = s
            if (v, sp) not in memo: memo[v, sp] = speak(tts, sp, styles[vo], lang, slow)
            w = memo[v, sp]                              # a text heard twice (as in the exam) is the same recording
            w = np.asarray(w, np.float32).squeeze(); e = np.abs(w); k = np.where(e > max(0.012, e.max() * 0.02))[0]
            if len(k): w = w[max(0, k[0] - int(.03 * SR)):k[-1] + int(.09 * SR)]
            w = w * (0.12 / max(1e-4, float(np.sqrt((w ** 2).mean())))); p = np.abs(w).max(); w = w * min(1, .92 / p)
            if i: quiet(0.32)
            C.append([round(t, 2), round(t + len(w) / SR, 2), s]); A.append(w); t += len(w) / SR
        last = v
    quiet(0.4)
    x = np.concatenate(A)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ar", "24000", "-b:a", "48k", mp3], input=x.astype(np.float32).tobytes(), check=True)
    return C, t


if __name__ == "__main__":
    import supertonic
    S, out = json.load(open(sys.argv[1], encoding="utf-8")), sys.argv[2]; os.makedirs(out, exist_ok=True)
    only = set(sys.argv[sys.argv.index("--only") + 1].split(",")) if "--only" in sys.argv else None
    k, n = map(int, sys.argv[sys.argv.index("--part") + 1].split("/")) if "--part" in sys.argv else (0, 1)
    todo = [(b, tr) for b in S for tr in S[b]][k::n]
    if "--rev" in sys.argv: todo.reverse()                # a second worker comes from the other end
    tts = supertonic.TTS(model="supertonic-3", intra_op_num_threads=int(os.environ.get("TTS_THREADS", "2")))
    styles = {v: tts.get_voice_style(v) for v in tts.voice_style_names}
    for b, tr in todo:
        f = os.path.join(out, f"{b}__{tr}")
        if only and f"{b}__{tr}" not in only or os.path.exists(f + ".json"): continue
        C, d = build(tts, styles, S[b][tr], f + ".mp3")
        json.dump({"c": C, "p": 1, "o": 1}, open(f + ".json", "w", encoding="utf-8"), ensure_ascii=False)
        print(b, tr, round(d), "s", len(C), "sentences", flush=True)
