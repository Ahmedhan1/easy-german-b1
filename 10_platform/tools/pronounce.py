"""The right pronunciation of words that the rules of the voices (espeak) read wrongly: "Hotline" as "Hottlihne", "Bleistift" as
"Bleis-tift", "Blume" with a short u. The table is content/voice_words.json: written word → sounds (espeak IPA, as Piper takes them).

  apply(voice, text) → the text for PiperVoice.synthesize: unchanged, or as a [[ … ]] block of sounds when a word of the table occurs.
"""
import json, os, re

TABLE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "voice_words.json")
WORDS = json.load(open(TABLE, encoding="utf-8")) if os.path.exists(TABLE) else {}
_L = "A-Za-zÄÖÜäöüß0-9"
_RX = re.compile(rf"(?<![{_L}])(?:" + "|".join(sorted(map(re.escape, WORDS), key=len, reverse=True)) + rf")(?![{_L}])") if WORDS else None
STRESS = "ˈˌ"


def words(text):
    """The words of the table in the text, in their order."""
    return _RX.findall(text) if _RX else []


def _sounds(voice, text): return ["".join(s) for s in voice.phonemize(text)]


def apply(voice, text):
    found = words(text)
    if not found: return text
    # the whole sentence is turned into sounds first, so melody and the joining of the words stay as they are
    whole = " ".join(_sounds(voice, text)); at = 0
    for w in found:
        wrong = re.sub(f"[{STRESS}]", "", "".join(_sounds(voice, w)))
        rx = re.compile(r"(?<![^\s])" + "".join(f"[{STRESS}]*" + re.escape(c) for c in wrong) + r"(?=[\s.,;:!?]|$)")
        m = rx.search(whole, at)
        if not m:   # in the sentence espeak reads the word another way: write the word as a block of its own
            return _RX.sub(lambda x: f"[[ {WORDS[x[0]]} ]]", text)
        whole = whole[:m.start()] + WORDS[w] + whole[m.end():]; at = m.start() + len(WORDS[w])
    return f"[[ {whole} ]]"


# ---------------------------------------------------------------- numbers: espeak reads "am 31. Dezember" as "am einunddreißig. Dezember",
# "3,90 Euro" as "drei Komma neun null Euro" and the year 1989 as "eintausendneunhundert…"
ONES = "null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split()
TENS = " zehn zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split(" ")
MONTHS = "Januar Februar März April Mai Juni Juli August September Oktober November Dezember".split()


def number(n):
    n = int(n)
    if n < 20: return ONES[n]
    if n < 100:
        t, o = divmod(n, 10)
        return (("ein" if o == 1 else ONES[o]) + "und" if o else "") + TENS[t]
    big, unit = (1000, "tausend") if n >= 1000 else (100, "hundert")
    h, r = divmod(n, big)
    return ("ein" if h == 1 else number(h)) + unit + (number(r) if r else "")


def ordinal(n, end):
    n = int(n)
    return ({1: "erst", 3: "dritt", 7: "siebt", 8: "acht"}.get(n) or number(n) + ("t" if n < 20 else "st")) + end


def digits(s): return " ".join(ONES[int(c)] for c in s)


_DAT = r"am|zum|vom|im|beim|ab|bis|seit|dem|den|des"
_NOM = r"der|die|das"
def _end(before):
    w = (re.findall(r"([A-Za-zäöüß]+) $", before) or [""])[0].lower()
    return "en" if re.fullmatch(_DAT, w) else "e" if re.fullmatch(_NOM, w) else "er"


def _price(m):
    a, b, unit = int(m[1].replace(".", "")), int(m[2]), m[3]
    return ("ein" if a == 1 else number(a)) + " " + unit + (" " + number(b) if b else "")


def numbers(t):
    """Dates, ordinals, prices, years, telephone and ticket numbers as words."""
    mon = "|".join(MONTHS)
    t = re.sub(r"\b(\d{1,2})\. ?(\d{1,2})\.(?!\d)", lambda m: ordinal(m[1], _end(t[:m.start()])) + " " + (MONTHS[int(m[2]) - 1] if " " not in m[0] else ordinal(m[2], _end(t[:m.start()]))) if 1 <= int(m[1]) <= 31 and 1 <= int(m[2]) <= 12 else m[0], t)
    t = re.sub(rf"\b(\d{{1,2}})\. (?={mon}|Stock\b|Haltestelle\b)", lambda m: ordinal(m[1], "e" if t[m.end():].startswith("Halt") else _end(t[:m.start()])) + " ", t)
    t = re.sub(r"\b((?:am|zum|vom|dem|den) )(\d{1,2})\.(?=[ ,]|$)", lambda m: m[1] + ordinal(m[2], "en") + ("." if re.match(r"$| [A-ZÄÖÜ](?!ag\b|al\b)", t[m.end():]) else ""), t)   # "am 12. Danke!" ends a sentence, "am 3. Tag" does not
    t = re.sub(r"\b(\d{1,3}(?:\.\d{3})*),(\d\d) (Euro|Taler)\b", _price, t)
    t = re.sub(r"\b(\d{1,3}),(\d\d)(?= statt\b)", lambda m: number(m[1]) + " " + number(m[2]), t)
    t = re.sub(r"(?<![\d.,])1(?= (?:Uhr|Euro)\b)", "ein", t)
    t = re.sub(r"(?<![\d.,])1([1-9])(\d\d)(?![\d]|[.,]\d| (?:Euro|Taler|Prozent|Kilometer|Meter|Teil))", lambda m: number(10 + int(m[1])) + "hundert" + (number(m[2]) if int(m[2]) else ""), t)
    t = re.sub(r"\b(116) (117)\b|(?<=\bdie )(11[02])\b", lambda m: digits(m[1]) + ", " + digits(m[2]) if m[1] else digits(m[3]), t)
    t = re.sub(r"(?<![\d.,-])(0\d+|\d{5})(?![\d]|[.,]\d)", lambda m: digits(m[1]), t)
    t = re.sub(r"\bR-(\d{4})(?![\d-])", lambda m: "R, " + digits(m[1]), t)
    t = re.sub(r"\b(\d+)-(\d+)-(\d+)\b", lambda m: ", ".join(number(x) for x in m.groups()), t)
    for a, b in ((r" ?m²", " Quadratmeter"), (r"(?<=\d) km\b", " Kilometer"), (r"(?<=\d) kg\b", " Kilo"), (r"(?<=\d) ?°C?", " Grad"), (r"(?<=\w)@(?=\w)", " ät "), (r"(?<=[a-z0-9])\.(de|com|example)\b", r" Punkt \1")): t = re.sub(a, b, t)
    return t
