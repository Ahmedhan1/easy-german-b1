"""Kursbuch step 2 (library): page blocks -> ordered elements of the electronic page.
  ex   {"t":"ex","no":"A2","instr":"Hören und wiederholen Sie.","track":"1.03"}   start of an exercise
  row  {"t":"row","cells":[str,...]}                                              blocks side by side (table row)
  p    {"t":"p","lines":[str,...]}                                                a text block
Running heads, page numbers, the big chapter digit and vertical side labels are dropped (they stay in the page image)."""
import re

MARK = re.compile(r"^([A-D])\s?(\d{1,2})$")
INLINE = re.compile(r"^([A-D])\s?(\d{1,2})\s+(\S.*?)(?:\s+(\d)\s?[.,]\s?(\d{2}))?$")   # "A 12 Hören und ergänzen Sie. 1.15"
TRACK = re.compile(r"^(\d)\s?[.,]\s?(\d{2})$")
NUMWORD = re.compile(r"^\d{1,3}\s*\|\s*[a-zäöüß]+$|^[a-zäöüß]+\s*\|\s*\d{1,3}$", re.I)


LIG = re.compile(r"(?<=[A-Za-zÄÖÜäöüß])(ffi|ffl|ff|fi|fl) (?=[a-zäöüß])")   # "Auff orderung", "Infi nitiv" (split ligatures)


LIG0 = re.compile(r"(?<![A-Za-zÄÖÜäöüß])(fi|fl|ff) (?=[a-zäöüß]{2})")             # "fi ndet" at the start of a word


def fixlig(t):
    return LIG0.sub(r"\1", LIG.sub(r"\1", t))


def prose(lines):
    """a running text (several long lines): one paragraph, words broken at the line end joined again"""
    if len(lines) < 3 or sum(len(l) >= 30 for l in lines) < 0.6 * len(lines): return lines
    if sum(bool(re.match(r"^(\d{1,2}[.):]|[a-h]\)|[-–•])\s", l)) for l in lines) >= 2: return lines              # a numbered list
    if sum(bool(re.search(r"[)?]$", l)) for l in lines) >= 0.5 * len(lines): return lines                          # one task per line
    out = lines[0]
    for l in lines[1:]:
        if re.search(r"[a-zäöüß]-$", out) and re.match(r"[a-zäöüß]", l): out = out[:-1] + l          # Ma- ximilians
        elif out.endswith("-"): out = out + l                                                    # Au- tos / BMW-
        else: out = out + " " + l
    return [out]


def clean(pg):
    h, out = pg["h"], []
    if pg.get("src") == "pdf":
        pg = dict(pg, blocks=[dict(b, lines=[fixlig(l) for l in b["lines"]]) for b in pg["blocks"]])
    if pg.get("src") == "ocr":
        bl = []
        for b in pg["blocks"]:
            ls = [tidy(l) for l in b["lines"]]
            ls = [l for l in ls if l and not junk(l)]
            if ls: bl.append(dict(b, lines=ls))
        pg = dict(pg, blocks=bl)
    for b in pg["blocks"]:
        t = " ".join(b["lines"]).strip()
        if b["y"] < 50 and re.match(r"^(Kapitel|Teil [A-D]\b|\d{1,2}$)", t): continue      # running head
        if b["y2"] > h - 40 and NUMWORD.match(t): continue                                # page number
        if (b["y2"] - b["y"]) > 3 * (b["x2"] - b["x"]) and len(t) > 3: continue           # vertical side label
        if re.fullmatch(r"\d{1,2}", t) and b["y"] < 80: continue
        out.append(b)
    return out


def elements(pg):
    bs = sorted(clean(pg), key=lambda b: (round(b["y"] / 6), b["x"]))
    els, used = [], set()
    marks = [i for i, b in enumerate(bs) if len(b["lines"]) == 1 and MARK.match(b["lines"][0])]
    tracks = {i for i, b in enumerate(bs) if len(b["lines"]) == 1 and TRACK.match(b["lines"][0])}
    # rows: blocks whose top lines are on the same height
    rows, cur = [], []
    for i, b in enumerate(bs):
        if cur and abs(b["y"] - bs[cur[0]]["y"]) > 5: rows.append(cur); cur = []
        cur.append(i)
    if cur: rows.append(cur)
    for r in rows:
        r = sorted(r, key=lambda i: bs[i]["x"])
        mk = [i for i in r if i in marks]
        if mk:
            m = MARK.match(bs[mk[0]]["lines"][0]); ex = {"t": "ex", "no": m.group(1) + m.group(2), "instr": "", "track": ""}
            for i in r:
                if i == mk[0]: continue
                t = " ".join(bs[i]["lines"])
                if i in tracks: tm = TRACK.match(t); ex["track"] = tm.group(1) + "." + tm.group(2)
                else: ex["instr"] = (ex["instr"] + " " + t).strip()
            els.append(ex); continue
        il = [i for i in r if INLINE.match(bs[i]["lines"][0]) and not MARK.match(bs[i]["lines"][0])]
        if il:
            i0 = il[0]; m = INLINE.match(bs[i0]["lines"][0])
            ex = {"t": "ex", "no": m.group(1) + m.group(2), "instr": m.group(3).strip(), "track": (m.group(4) + "." + m.group(5)) if m.group(4) else ""}
            for i in r:
                if i == i0: continue
                t = " ".join(bs[i]["lines"])
                if i in tracks: tm = TRACK.match(t); ex["track"] = tm.group(1) + "." + tm.group(2)
                elif len(bs[i]["lines"]) == 1 and abs(bs[i]["y"] - bs[i0]["y"]) < 4: ex["instr"] = (ex["instr"] + " " + t).strip()
            els.append(ex)
            if len(bs[i0]["lines"]) > 1: els.append({"t": "p", "lines": bs[i0]["lines"][1:]})
            rest = [i for i in r if i != i0 and i not in tracks and not (len(bs[i]["lines"]) == 1 and abs(bs[i]["y"] - bs[i0]["y"]) < 4)]
            for i in rest: els.append({"t": "p", "lines": bs[i]["lines"]})
            continue
        r2 = [i for i in r if i not in tracks]
        for i in r:
            if i in tracks and els and els[-1]["t"] == "ex" and not els[-1]["track"]:
                tm = TRACK.match(bs[i]["lines"][0]); els[-1]["track"] = tm.group(1) + "." + tm.group(2)
        if not r2: continue
        # instruction continues on the line right under the marker ("Fragen und antworten Sie.")
        if len(r2) > 1 and all(len(bs[i]["lines"]) <= 2 for i in r2):
            els.append({"t": "row", "cells": [" / ".join(bs[i]["lines"]) for i in r2]})
        else:
            for i in r2: els.append({"t": "p", "lines": prose(bs[i]["lines"])})
    return els


# ---------- scanned pages: exercise numbers found as coloured circles (marks.py) ----------
TRACK2 = re.compile(r"(?:^|\s)(\d)\s?[.,:]\s?(\d{2})$")


SHORT = {"er", "es", "du", "da", "wo", "zu", "in", "im", "am", "an", "um", "ob", "so", "ja", "ab", "ei", "oh", "na", "je", "wir", "ihr", "ich", "z", "b", "u", "a", "d", "h"}


def junk(t):
    """OCR noise around photos and drawings: few letters, or a lone character"""
    s = t.strip()
    if len(s) < 2: return True
    letters = sum(c.isalpha() for c in s)
    if all(len(w) <= 3 for w in re.findall(r"\w+", s)) and letters < 6 and not re.search(r"\d", s): return True
    toks = [w for w in s.split() if re.search(r"[A-Za-zÄÖÜäöüß]", w)]
    if len(toks) >= 4 and sum(len(re.sub(r"\W", "", w)) <= 2 and re.sub(r"\W", "", w).lower() not in SHORT for w in toks) > 0.35 * len(toks) and not re.search(r"\d", s): return True   # broken words (text printed at an angle)
    if len(s) < 14 and not any(len(w) >= 4 for w in re.findall(r"[A-Za-zÄÖÜäöüß]+", s)): return True      # "us aan 1 \\", "SL 7"
    return letters < 2 or letters < 0.5 * len(s.replace(" ", ""))


def tidy(t):
    t = re.sub(r"^[|\\/ı!»«*•■u@#]\s+(?=\S)", "", t.strip())   # bullet, column rule or a circle read as a sign
    t = re.sub(r"^(?:[»«%•*>+]\s+(?=[a-zäöüßA-ZÄÖÜ(])|[9®©]\)?\s+(?=[a-zäöüß]))", "", t)                 # bullets read as » % 9      # bullet, column rule or a circle read as a sign
    t = re.sub(r"\s+[|\\]\s+", " ", t)
    t = re.sub(r"\s+[|\\/A-Z_]{1,2}$", "", t) if re.search(r"[a-zäöüß.,!?-]\s+[|\\/A-Z_]{1,2}$", t) else t
    return t.strip()


LEAD = re.compile(r"^(?:[(\[]?[A-D@&©€®§]{0,2}\s?\d{0,2}[)\]]|[(\[][A-D@&©€®§]{1,2}\d{0,2}|[@&©€®§]\S?|\d{1,2}\))\s+(?=[A-ZÄÖÜ])")   # rest of the circle read as text: "(A3) ", "@) ", "&B "


def flat_lines(bs):
    """blocks -> lines with an approximate height (the OCR keeps the box of the block, not of each line)"""
    out = []
    for bi, b in enumerate(bs):
        n = max(1, len(b["lines"])); hh = (b["y2"] - b["y"]) / n
        for li, l in enumerate(b["lines"]):
            out.append({"b": bi, "x": b["x"], "x2": b["x2"], "y": b["y"] + li * hh, "y2": b["y"] + (li + 1) * hh, "t": l})
    return out


def elements_marked(pg, marks):
    bs = clean(pg)
    ocr = pg.get("src") == "ocr"
    L = []
    for l in flat_lines(bs):
        t = tidy(l["t"]) if ocr else l["t"]
        if MARK.match(t): continue                                   # the number of the circle itself
        if ocr and junk(t): continue
        L.append(dict(l, t=t))
    ms = sorted(marks, key=lambda m: m["y"])
    # instruction: the lines right of the circle, on its height (+ the line just under it, printed in colour)
    taken, exs = set(), []
    for m in ms:
        ex = {"t": "ex", "no": (m["teil"] or "") + (str(m["num"]) if m["num"] else ""), "instr": "", "track": "", "_y": m["y"], "_m": m}
        cy = (m["y"] + m["y2"]) / 2
        row = [i for i, l in enumerate(L) if i not in taken and l["x"] >= m["x"] - 4 and l["y"] - 6 <= cy <= l["y2"] + 6]
        row.sort(key=lambda i: L[i]["x"])
        for i in row[:2]:
            t = L[i]["t"]; tm = TRACK2.search(t)
            if tm: ex["track"] = tm.group(1) + "." + tm.group(2); t = t[:tm.start()].strip()
            t = re.sub(r"^[A-D]\s?\d{1,2}\s+", "", t)
            t = LEAD.sub("", t)
            if t: ex["instr"] = (ex["instr"] + " " + t).strip()
            taken.add(i)
        # the line just under the title, printed in colour too: "Ordnen Sie die Begriffe zu."
        if row:
            x0 = L[row[0]]["x"]
            und = [i for i, l in enumerate(L) if i not in taken and abs(l["x"] - x0) < 25 and m["y2"] - 4 <= l["y"] <= m["y2"] + 14]
            if und and len(L[und[0]]["t"]) < 140 and re.search(r"\b(Sie|Ihr\w*)\b", L[und[0]]["t"]) and re.search(r"[.!?]$", L[und[0]]["t"]):
                ex["instr"] = (ex["instr"] + " – " + L[und[0]]["t"]).strip(" –"); taken.add(und[0])
        exs.append(ex)
    # each remaining line belongs to the last circle above it (or to the top of the page)
    groups = {}
    for i, l in enumerate(L):
        if i in taken: continue
        k = -1
        for j, ex in enumerate(exs):
            if l["y"] >= ex["_y"] - 3: k = j
        groups.setdefault(k, []).append(l)
    els = []

    def emit(lines):
        # back into blocks: same source block and following each other
        cur, prev = [], None
        for l in sorted(lines, key=lambda l: (l["b"], l["y"])):
            if prev is not None and l["b"] != prev: els.append({"t": "p", "lines": prose([x["t"] for x in cur])}); cur = []
            cur.append(l); prev = l["b"]
        if cur: els.append({"t": "p", "lines": prose([x["t"] for x in cur])})

    def ordered(lines):
        # reading order of the blocks: by the top of their first line, left before right on the same height
        firsts = {}
        for l in lines: firsts.setdefault(l["b"], (round(l["y"] / 8), l["x"]))
        return sorted(lines, key=lambda l: (firsts[l["b"]], l["y"]))

    # no line found right of the circle (line heights of the OCR are estimates): the first line just under it
    for j, ex in enumerate(exs):
        if ex["instr"] or j not in groups: continue
        m = ex["_m"]; g = sorted(groups[j], key=lambda l: l["y"])
        if g and g[0]["y"] <= m["y2"] + 22 and re.search(r"\b(Sie|Ihr\w*)\b", g[0]["t"]):
            ex["instr"] = LEAD.sub("", g[0]["t"]); groups[j].remove(g[0])
    if -1 in groups: emit(ordered(groups[-1]))
    for j, ex in enumerate(exs):
        e = {k: v for k, v in ex.items() if not k.startswith("_")}
        # a track number printed on its own line near the circle
        for l in groups.get(j, [])[:3]:
            tm = TRACK.match(l["t"].replace(":", "."))
            if tm and not e["track"]: e["track"] = tm.group(1) + "." + tm.group(2); groups[j].remove(l)
        els.append(e)
        if j in groups: emit(ordered(groups[j]))
    els = [e for e in els if e["t"] != "p" or any(len(x) > 2 for x in e["lines"])]
    # a sentence the OCR cut into two blocks (speech bubbles, text around a photo): join it again
    out = []
    for e in els:
        if out and e["t"] == "p" and out[-1]["t"] == "p" and ocr:
            a, b = out[-1]["lines"][-1], e["lines"][0]
            if not re.search(r"[.!?:;\"“”)]$", a) and (re.match(r"[a-zäöüß]", b) and len(a) >= 25 or re.match(r"[A-ZÄÖÜ][a-zäöüß]", b) and len(a) >= 45):
                out[-1]["lines"][-1] = (a[:-1] + b if re.search(r"[a-zäöüß]-$", a) else a + " " + b)
                out[-1]["lines"] += e["lines"][1:]
                out[-1]["lines"] = prose(out[-1]["lines"]); continue
        out.append(e)
    return out


def fix_numbers(seq, teil_hint=None):
    """seq: the exercise elements of one Kapitel in page order. Repairs numbers the circle reading got wrong from the
    order (A1, A2 … A13, then B1 …): a reading that is off by one digit becomes the expected number, a missing number is
    filled in only where the numbers read before and after it prove it. Otherwise the number stays empty (the badge
    shows the Teil only) rather than a guess that would not match the printed page."""
    items = []
    for e in seq:
        m = re.match(r"^([A-D]?)(\d*)$", e.get("no", ""))
        teil = (teil_hint(e) if teil_hint else None) or (m.group(1) if m else "") or "A"
        items.append([e, teil, int(m.group(2)) if m and m.group(2) else None])
    for teil in {t for _, t, _ in items}:
        its = [it for it in items if it[1] == teil]
        last, unread = 0, 0
        for k, it in enumerate(its):      # pass 1: readings that are close to the expected number
            exp = last + 1 + unread; num = it[2]
            if num is not None and not (last < num <= exp + 3):
                s1, se = str(num), str(exp)
                if len(se) == 2 and (se.startswith(s1) or se.endswith(s1) or (len(s1) == 2 and sum(a != b for a, b in zip(s1, se)) == 1)): num = exp
                else: num = None
            it[2] = num
            if num is not None: last, unread = num, 0
            else: unread += 1
        prev = (-1, 0)                    # pass 2: gaps proven by the numbers around them
        for k, it in enumerate(its + [[None, teil, None]]):
            if it[2] is not None or it[0] is None:
                nxt = it[2] if it[0] is not None else None
                gap = range(prev[0] + 1, k)
                if gap and nxt is not None and nxt - prev[1] - 1 == len(gap):
                    for j, kk in enumerate(gap): its[kk][2] = prev[1] + 1 + j
                if it[2] is not None: prev = (k, it[2])
    for e, teil, num in items: e["no"] = teil + (str(num) if num else "")
    return seq
