#!/usr/bin/env python3
"""The three C1 books (C1.1 = chapters 1–6, C1.2 = chapters 7–12, C1.3 = chapters 13–16) in the layout of the A1–B2 book series: chapter opener
with picture, vocabulary cards with article colours, vocabulary map, grammar frame, many exercise types, speaking
mission, quick quiz, summary page, answer key, transcripts, model texts, practice test and alphabetical word list.

  python3 tools/c1_book.py [1|2|3]

Sources: public/learn/lv/C1/*.json (tools/learn_split.py), content/learn/c1_book.txt and c1_ebook.txt (written for the books) and
c1_band3.txt (speaking, writing and practice test of the third book, whose chapters have no such lessons in the course).
Results: public/learn/lv/C1/book-c1-1.pdf, book-c1-2.pdf and book-c1-3.pdf (served only after the entitlement check)."""
import io, json, random, re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image
from pdf_books import LV, PUB, R, e, pdf
from c1_ebook import parse, whys
ROOT = R.parent; FT = ROOT / "04_design" / "fonts"; IC = ROOT / "03_assets" / "icons"
J = lambda f: json.loads((LV / "C1" / f"{f}.json").read_text(encoding="utf-8"))
AB = "abcdefg"
ff = lambda n, w, f, s="normal": f"@font-face{{font-family:'{n}';font-weight:{w};font-style:{s};src:url('{(FT / f).as_uri()}')}}"
ic = lambda n: f'<img class="ic" src="{(IC / (n + ".svg")).as_uri()}">'
TMP = Path(tempfile.mkdtemp())
PIC = Path(__file__).resolve().parents[1] / "content" / "pics" / "c1-book"   # the owner's pictures, only in the books
def img(p):   # JPEG copies: Chromium stores WebP pictures uncompressed in a PDF
    o = TMP / (p.replace("/", "_") + ".jpg")
    if not o.exists(): i = Image.open(PIC / p[2:] if p.startswith("b/") else PUB / "learn" / "img" / p).convert("RGB"); i.thumbnail((1200, 1200)); i.save(o, quality=82)
    return o.as_uri()
AR = {"der": "der", "die": "die", "das": "das"}
CSS = ff("Bowl", 400, "BowlbyOneSC-Regular.ttf") + ff("Osw", 500, "Oswald-Medium.ttf") + ff("Osw", 700, "Oswald-Bold.ttf") + "".join(ff("Src", w, f"SourceSans3-{n}.ttf") for w, n in ((400, "Regular"), (600, "SemiBold"), (700, "Bold"))) + ff("Src", 400, "SourceSans3-Italic.ttf", "italic") + """
:root{--p:#0F5C6E;--d:#0B2E3A;--m:#4F97A6;--l:#C5DFE5;--t:#EDF6F8;--a:#E6AD55;--der:#1D5FA8;--die:#B3261E;--das:#2E7D32}
@page{size:A4;margin:19mm 17mm 17mm}
body{font:400 10.6pt/1.45 Src,Plex,sans-serif;color:#17131B}
.ar{font-family:Plex;font-size:9.6pt;line-height:1.6}p{margin:0 0 2mm}b{font-weight:700}a{color:inherit;text-decoration:none}
h2{font:700 17pt/1.1 Osw;text-transform:uppercase;color:var(--d);border-bottom:.7mm solid var(--p);padding:0 0 1.6mm;margin:8mm 0 4mm;display:flex;align-items:center;gap:3mm;break-after:avoid}
h2 .l{background:var(--p);color:#fff;font:700 11pt/7mm Osw;width:7mm;text-align:center}h2 small{margin-left:auto;font:500 7.5pt Osw;letter-spacing:.5mm;color:var(--m)}h2 .ic{height:6mm}
h3{font:700 11.5pt/1.2 Osw;text-transform:uppercase;letter-spacing:.2mm;color:var(--p);margin:4mm 0 2mm;break-after:avoid}
.tag{font:500 6.6pt Osw;letter-spacing:.3mm;border:.3mm solid var(--p);border-radius:9mm;padding:.4mm 2mm;color:var(--p);vertical-align:1mm;margin-left:2mm}
.pb{break-before:page}.k{break-inside:avoid}
.op{break-before:page;break-after:page;height:297mm;position:relative;overflow:hidden}
.op .bg{background:var(--d);height:118mm;color:#fff;padding:20mm 17mm 0}.op .lv{position:absolute;right:0;top:0;background:var(--p);color:#fff;font:400 24pt/1 Bowl;padding:9mm 11mm 6mm}.op .lv small{display:block;font:500 9pt Osw;text-align:right}
.op .kp{font:500 9pt Osw;letter-spacing:1mm;opacity:.8}.op .no{font:400 58pt/1 Bowl;margin:2mm 0}.op h1{font:400 25pt/1.1 Bowl;width:150mm}.op .sub{color:var(--l);font-size:12pt}
.op .im{margin:-22mm 17mm 0;height:104mm;border:2mm solid #fff;box-shadow:0 2mm 6mm #0004;background-size:cover;background-position:center;position:relative}
.op .rw{display:grid;grid-template-columns:1fr 62mm;gap:8mm;margin:6mm 17mm 0}.op .qr{border:.4mm solid var(--p);background:var(--t);padding:3mm;display:flex;gap:3mm;font-size:8.4pt;align-items:center;align-self:start}.op .qr svg{width:22mm;height:22mm;flex:none}
.op .kn{margin:4mm 17mm 0;border-top:.5mm solid var(--p);padding-top:3mm;display:grid;grid-template-columns:1fr 1fr;gap:2.6mm 8mm;font-size:9.6pt}.kn div{padding-left:6mm;position:relative}.kn div:before{content:"";position:absolute;left:0;top:.8mm;width:3mm;height:3mm;border:.5mm solid var(--p)}.kn i{display:block;color:#6b6b6b;font-size:8.6pt}
.op .ft{position:absolute;bottom:0;left:0;right:0;background:var(--p);color:#fff;font:500 7.5pt Osw;letter-spacing:.8mm;padding:4mm 17mm;display:flex;justify-content:space-between}
.tx{columns:1}.tx p{position:relative;padding-left:9mm;text-align:justify;hyphens:auto;margin-bottom:3mm;font-size:11pt;line-height:1.55}.tx p>u{position:absolute;left:0;top:.6mm;background:var(--p);color:#fff;text-decoration:none;font:700 8.5pt/5mm Osw;width:5.6mm;text-align:center}.tx mark{background:var(--t);border-bottom:.4mm solid var(--m);color:inherit}
.wd{display:grid;grid-template-columns:1fr 1fr;gap:3.4mm}.wd>div{border:.3mm solid var(--l);border-top:1mm solid var(--p);padding:2mm 3mm;break-inside:avoid}.wd .w{font:700 11.5pt Src}.wd .f{font-size:8.4pt;color:#6b6b6b}.wd .tr{display:flex;justify-content:space-between;gap:4mm;margin:.6mm 0}.wd .tr i{color:#44506a}.wd .x{font-size:9pt;border-top:.2mm dashed var(--m);padding-top:1mm;margin-top:1mm}
.g{font:700 8pt Osw;color:#fff;border-radius:1mm;padding:.3mm 1.6mm;margin-right:1.6mm;vertical-align:.4mm}.g.der{background:var(--der)}.g.die{background:var(--die)}.g.das{background:var(--das)}
.mp{background:var(--t);border:.4mm solid var(--l);border-radius:3mm;padding:5mm;text-align:center;break-inside:avoid}.mp>b{display:inline-block;background:var(--d);color:#fff;font:400 13pt Bowl;border-radius:9mm;padding:3mm 8mm;margin-bottom:4mm}.mp>div{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;text-align:left}.mp section{background:#fff;border:.3mm solid var(--l);border-radius:2mm;padding:2.5mm 3.5mm}.mp h4{margin:0 0 1mm;font:700 9pt Osw;text-transform:uppercase;color:var(--p)}
.gr{border:.6mm solid var(--p)}.gr>h3{background:var(--p);color:#fff;margin:0;padding:2.4mm 4mm;font-size:13pt;display:flex;justify-content:space-between}.gr>h3 i{font:italic 400 9pt Src;text-transform:none}.gr>div{padding:3mm 4mm}
table{border-collapse:collapse;width:100%;font-size:9.8pt;margin:1mm 0 3mm}th{background:var(--d);color:#fff;font:500 8pt Osw;text-transform:uppercase;text-align:left;padding:1.2mm 2.5mm}td{border-bottom:.25mm solid var(--l);padding:1.4mm 2.5mm;vertical-align:top}tr{break-inside:avoid}
.ac{border-left:1.2mm solid #B3261E;background:#FDF3EF;padding:2.4mm 4mm;margin:2mm 0;break-inside:avoid}.ac h4{margin:0 0 1mm;font:700 9pt Osw;color:#B3261E}.wr{color:#B3261E;text-decoration:line-through}.ok{color:#1F6B2A;font-weight:700}
.ue{break-inside:auto;margin:5mm 0}.ue>h3{color:#17131B}.ue>h3 u{background:var(--p);color:#fff;text-decoration:none;display:inline-block;min-width:7mm;text-align:center;padding:1mm;margin-right:3mm}
.q{break-inside:avoid;margin:0 0 2.4mm 10mm}.q>span{display:block;margin-left:5mm}.op3{display:flex;flex-wrap:wrap;gap:.6mm 7mm;margin-left:5mm}.op3 span:before,.cb:before{content:"";display:inline-block;width:3mm;height:3mm;border:.35mm solid var(--p);margin-right:1.6mm;vertical-align:-.3mm}
.mt{display:grid;grid-template-columns:1fr 1.7fr;gap:1.6mm 16mm;margin-left:10mm}.mt div{border-bottom:.25mm dotted var(--m);padding-bottom:.6mm}
.ch{display:flex;flex-wrap:wrap;gap:1.4mm}.ch span{border:.3mm solid var(--m);border-radius:9mm;padding:.3mm 3mm;background:var(--t)}.ln{border-bottom:.3mm solid #8aa0a8;height:8.4mm}.gp{display:inline-block;border-bottom:.3mm solid #17131B;width:27mm;height:3.6mm}
.lk{background:#14181b;color:#fff;padding:4.5mm 6mm;margin:5mm 0;break-inside:avoid;border-radius:2mm}.lk h4{margin:0 0 1.5mm;font:700 11pt Osw;color:var(--a);text-transform:uppercase}.lk p{margin:0}
.ph{height:46mm;background-size:cover;background-position:center;margin:0 0 3mm;border-radius:2mm}.bx{background:var(--t);border-left:1.2mm solid var(--p);padding:3mm 4mm;margin:2mm 0 3mm;break-inside:avoid}
.ms{background:var(--d);color:#fff;border-radius:3mm;padding:5mm 6mm;break-inside:avoid}.ms h3{font:400 15pt Bowl;color:#fff;margin:0 0 2mm}.ms h4{font:700 8pt Osw;color:var(--a);letter-spacing:.4mm;margin:3mm 0 1mm}.ms .c2{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.ms .ch span{background:#ffffff1c;border-color:#ffffff55}
.c2{display:grid;grid-template-columns:1fr 1fr;gap:9mm}.memo{border:.6mm dashed var(--p);border-radius:3mm;padding:3mm 4mm;break-inside:avoid}
.cv{break-after:page;height:297mm;background:#fff;position:relative;overflow:hidden}.cv .tp{padding:15mm 16mm 0}.cv h1{font:400 47pt/1 Bowl;color:var(--p);margin:0}.cv h1 em{font-style:normal;color:var(--d)}.cv .st{font:700 11pt Osw;letter-spacing:1.4mm;border:solid var(--d);border-width:.5mm 0;padding:2mm 0;margin:5mm 0;text-align:center}
.cv .cp{height:122mm;background-size:cover;background-position:center 40%;border-radius:3mm}.cv .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.cv .gd div{height:43mm;background-size:cover;background-position:center;border:1.2mm solid var(--p);border-radius:3mm;position:relative}.cv .gd span{position:absolute;left:0;right:0;bottom:0;background:#0B2E3AE8;color:#fff;font:500 8pt/1.25 Osw;padding:1.4mm 2mm;border-radius:0 0 1.6mm 1.6mm}
.cv .bt{position:absolute;bottom:0;left:0;right:0;height:112mm;background:var(--d);color:#fff;padding:13mm 16mm}.cv .bt b{background:#fff;color:var(--d);border-radius:1.5mm;padding:1.4mm 4mm;font:700 13pt Osw}.cv .bt h2{border:0;color:#fff;font-size:26pt;margin:7mm 0 2mm;padding:0}.cv .bt img{position:absolute;right:16mm;bottom:11mm;height:12mm}
.tc{break-inside:avoid;margin-bottom:3.6mm;border-bottom:.3mm solid var(--l);display:grid;grid-template-columns:1fr 24mm;gap:0 5mm;padding-bottom:2mm}.tc>a{grid-column:1/3;background:var(--p);color:#fff;font:700 11pt Osw;padding:1.2mm 3mm;display:flex;gap:4mm}.tc>a span:last-child{margin-left:auto}.tc dl{margin:1.4mm 0 0;display:grid;grid-template-columns:25mm 1fr;font-size:9pt;line-height:1.35}.tc dt{font-weight:700}.tc dd{margin:0}.tc i{width:22mm;height:22mm;border-radius:50%;background-size:cover;background-position:center;margin-top:1.6mm;border:.6mm solid var(--p)}
.big{font:400 26pt Bowl;color:var(--d);border-bottom:1mm solid var(--p);margin:0 0 6mm;padding-bottom:2mm;break-before:page}.wl{columns:3;column-gap:6mm;font-size:8.6pt;line-height:1.35}.wl div{break-inside:avoid;margin-bottom:1.2mm}.wl h4{font:400 13pt Bowl;color:var(--p);margin:2mm 0 1mm;break-after:avoid}.sm{font-size:9.3pt}.sm p{margin:0 0 1mm}
"""


def third():
    """({chapter: (speaking unit, writing task)}, practice test) from c1_band3.txt, in the form of the lessons."""
    out, test, c = {}, [], None
    for n, l in enumerate((R / "content" / "learn" / "c1_band3.txt").read_text(encoding="utf-8").splitlines(), 1):
        if l.startswith("@ "):
            c = l[2:].strip()
            if c != "test": out[c] = ({"phr": [], "who": {}, "lines": [], "check": []}, {"points": [], "red": [], "check": [], "model": ""}); s, w = out[c]
            continue
        if not l.strip() or l[0] == "#": continue
        k, v = l[0], l[2:].strip(); at = f"c1_band3.txt:{n}"
        if k == "?": q, o = v.split(" = "); o = [x.strip() for x in o.split("|")]; assert len(set(o)) == 3, at; test.append([q, o, 0])
        elif k == "S": s["title"], s["exam"] = (x.strip() for x in v.split("|"))
        elif k == "T": de, ar = v.split(" ¦ "); s["t"] = {"de": de, "ar": ar}
        elif k == "V": s["prep"] = v.split(" / ")
        elif k == "R": p = v.split(" ¦ "); assert len(p) == 3, at; s["phr"].append(p)
        elif k == "N": a, b = v.split(" = "); s["who"][a] = b
        elif k == "H": a, b = v.split(" = ", 1); assert a in s["who"], at; s["lines"].append([a, b])
        elif k == "C": s["check"].append(v)
        elif k == "W": w["exam"], w["min"], x = (x.strip() for x in v.split("|")); w["words"] = [int(y) for y in x.split("–")]
        elif k == "A": w["ar"] = v
        elif k == "M": w["model"] += v + "\n"
        elif k in "PFK": w[{"P": "points", "F": "red", "K": "check"}[k]].append(v)
        else: raise AssertionError(at)
    for i, (_, w) in out.items():
        n = len(w["model"].split()); assert w["words"][0] <= n <= w["words"][1], f"{i}: the model text has {n} words"
    return out, {"t": "Übungstest C1 · Kapitel 13–16", "items": test}


PIC3 = {"c1-pflege": ("l-b2-pflege-angehoerige", "b2-w8"), "c1-ankommen": ("s-b1-erfahrung", "b1-verein"),
        "c1-verkehr": ("l-b2-diskussion-auto", "s-b2-stellungnahme"), "c1-handschrift": ("l-c1-studienberatung", "c1-w9")}   # speaking, writing


def qr(url):
    import qrcode, qrcode.image.svg
    b = io.BytesIO(); qrcode.make(url, image_factory=qrcode.image.svg.SvgPathImage, box_size=10, border=0).save(b)
    return re.sub(r"<\?xml.*?\?>\s*", "", b.getvalue().decode()).replace('width="', 'data-w="', 1).replace('height="', 'data-h="', 1)


def head(l, name, en, icon, cls=""): return f'<h2 class="{cls}"><span class="l">{l}</span><img class="ic" src="{(IC / (icon + ".svg")).as_uri()}">{name}<small>{en}</small></h2>'


def art(w):
    m = re.match(r"(der|die|das)( |/)", w)
    return (f'<span class="g {m[1]}">{m[1]}</span>' + e(w[4:])) if m and m[2] == " " else e(w)


POS = r"(Adjektiv|Adverb|Verb|Partizip|Präposition|Konjunktion|Pronomen|Partikel|Ausdruck|Phrase|Artikelwort|trennbar)"
def book(vol):
    T, G, H, W, S = J("reading")["texts"], J("grammar")["topics"], J("listening")["items"], J("writing")["tasks"], J("speaking")["units"]
    LEX = json.loads((LV / "common" / "reading.json").read_text(encoding="utf-8"))["lex"]; X = parse(); WHY = whys()
    new, test3 = third(); T, G, H = (L[:16] for L in (T, G, H))   # later texts, recordings and mediation tasks are extra practice in the app
    S = S[:12] + [new[t["id"]][0] for t in T[12:]]; W = W[:12] + [new[t["id"]][1] | {"t": X[t["id"]]["V"]} for t in T[12:]]
    assert len(T) == len(G) == len(H) == len(W) == len(S) == 16 and all(t["id"] in X for t in T)
    test = test3 if vol == 3 else J("exams")["tests"]["C1"][vol - 1]; ch = {1: range(1, 7), 2: range(7, 13), 3: range(13, 17)}[vol]
    B, KEY, words, pages, toc = [], [], {}, [], []
    lic = "https://dabeideutsch.com/app/?lang=ar#learn="
    for n in ch:
        t, g, h, w, s = (L[n - 1] for L in (T, G, H, W, S)); x = X[t["id"]]; rnd = random.Random(t["id"]); num = [0]; K = []
        def shuf(o, a): ix = list(range(len(o))); rnd.shuffle(ix); return [o[i] for i in ix], ix.index(a)
        def ue(title, kind, de, en, inner, key=None):
            num[0] += 1
            if key: K.append(f"<p><b>{num[0]}</b> {key}</p>")
            return f'<div class="ue"><h3 class="k"><u>{num[0]}</u>{title}<span class="tag">{kind}</span></h3><p style="margin-left:10mm;break-after:avoid"><b>{de}</b> <i style="color:#6b6b6b">{en}</i></p>{inner}</div>'
        def mc(i, q, o): inline = sum(map(len, o)) < 95; return f'<div class="q">{i}. {e(q)}<div class="{"op3" if inline else "op3 v"}"{"" if inline else " style=display:block"}>' + "".join(f"<span{'' if inline else ' style=display:block'}><b>{AB[j]}</b> {e(y)}</span>" for j, y in enumerate(o)) + "</div></div>"
        pages.append(f'@page c{n}{{@top-left{{content:"KAPITEL {n} · {t["title"].upper()}";font:500 7.5pt Osw;letter-spacing:.3mm;color:#0F5C6E}}@top-right{{content:"C1.{vol}";font:700 9pt Osw;color:#0F5C6E}}@bottom-center{{content:"DABEI DEUTSCH · C1.{vol}";font:500 6.6pt Osw;color:#6b6b6b;letter-spacing:.3mm}}@bottom-right{{content:counter(page);font:700 10pt Osw;color:#0F5C6E}}@right-middle{{content:"{n}";background:#0B2E3A;color:#fff;font:700 11pt/12mm Osw;height:12mm;width:9mm;text-align:center;margin-left:8mm}}}}')
        im = img(t["img"]) if t.get("img") else ""; lim = img(f"gen/{h['id']}.webp"); sim, wim = (img(f"gen/{p}.webp") for p in PIC3[t["id"]]) if vol == 3 else (img(f"b/b-{t['id']}-{i}.webp") for i in (1, 2))
        voc = []
        for k in t["voc"]:
            v = LEX[k]; a, f = v[0], v[1]
            if re.match(POS, f) or not f: wd, fm = a, (re.search(r"er .*", f) or [f])[0] if "er " in f else ""
            elif f.startswith(("der", "die", "das")): wd, fm = f.split(",")[0], f if "," in f else ""
            else: wd, fm = a, f
            words.setdefault(re.sub(r"^(der/die|der|die|das) ", "", wd), (wd, v[3], v[2], n)); voc.append((wd, fm, v[2], v[3], k, a))
        txt = [e(p) for p in t["paras"]]; ctx = []; sents = [q for p in t["paras"] for q in re.split(r"(?<=[.!?“]) (?=[A-ZÄÖÜ„])", p)]
        cards = []
        for wd, fm, ar, en, k, a in voc:
            forms = {y for y in re.findall(r"[A-Za-zÄÖÜäöüß]{5,}", re.sub(r"Adjektiv.*|Verb: er|Adverb|Artikelwort|trennbar:?|staatlich geregelt", "", fm)) if y not in ("haben", "Beruf", "einen", "Familie")} | {a}
            stems = sorted({y[:-2] if wd[0].islower() and y.endswith("en") else y for y in forms}, key=len, reverse=True)
            hit = next(((q, m[0]) for st in stems for q in sents for m in [re.search(rf"\b{re.escape(st)}\w{{0,3}}\b", q)] if m), None)
            if hit: ctx.append(hit); txt = [re.sub(rf"\b{re.escape(e(hit[1]))}\b", f"<mark>{e(hit[1])}</mark>", p, count=1) for p in txt]
            cards.append(f'<div><div class="w">{art(wd)}</div>' + (f'<div class="f">{e(fm)}</div>' if fm else "") + f'<div class="tr"><i>{e(en)}</i><span class="ar">{e(ar)}</span></div>' + (f'<div class="x">{e(hit[0])}</div>' if hit and len(hit[0]) < 190 else "") + "</div>")
        o = f'<section class="op" id="k{n}"><div class="bg"><div class="kp">KAPITEL</div><div class="no">{n:02d}</div><h1>{e(t["title"])}</h1></div><div class="lv">C1<small>C1.{vol}</small></div><div class="im" style="background-image:url({im})"></div>'
        o += f'<div class="rw"><div><p style="font-size:11.4pt">{e(x["I"])}</p><p class="ar">{e(t["ar"])}</p></div><div class="qr">{qr(lic + "C1")}<div><b style="font:700 9pt Osw;color:var(--p)">AUDIO &amp; ÜBUNGEN</b><br>Scannen: Hörtexte, Aufgaben und Korrektur in der App<br>Lernzeit: ca. 6 Stunden</div></div></div>'
        o += '<div class="kn">' + "".join(f"<div>{e(a)}<i>{e(b)}</i></div>" for a, b in x["K"]) + f'</div><div class="ft"><span>LESEN</span><span>WORTSCHATZ</span><span>GRAMMATIK</span><span>HÖREN</span><span>SPRECHEN</span><span>SCHREIBEN</span><span>C1.{vol}</span></div></section>'
        o += f'<section style="page:c{n}">' + head("A", "Lesen", "READ &amp; UNDERSTAND", "book")
        o += '<div class="bx"><b>Vor dem Lesen:</b> ' + " ".join(e(q) for q in x["T"]) + '</div><div class="tx">' + "".join(f"<p><u>{i}</u>{p}</p>" for i, p in enumerate(txt, 1)) + "</div>"
        if t.get("ex"): o += "<h3>Wichtige Wendungen</h3><table>" + "".join(f'<tr><td><b>{e(a)}</b></td><td>{e(c)}</td><td class="ar">{e(b)}</td></tr>' for a, b, c in t["ex"]) + "</table>"
        inner, A = "", []
        for i, q in enumerate(t["q"], 1):
            if q["t"] == "mc": op, a = shuf(q["o"], q["a"]); inner += mc(i, q["q"], op); A.append(f"{i}{AB[a]}")
            elif q["t"] == "rf": inner += mc(i, q["q"], ["richtig", "falsch"]); A.append(f"{i} {'richtig' if q['a'] == 0 else 'falsch'}")
            else: op = q["o"][:]; rnd.shuffle(op); inner += mc(i, "Ordnen Sie die Überschriften in der Reihenfolge des Textes.", op); A.append(f"{i} " + "–".join(AB[op.index(y)] for y in q["o"]))
        o += ue("Textverständnis", "LESEN", "Wählen Sie die richtige Antwort.", "Choose the right answer.", inner, " · ".join(A))
        o += head("B", "Wortschatz", "VOCABULARY", "cards") + '<p style="font-size:8.6pt"><span class="g der">der</span>maskulin &nbsp; <span class="g die">die</span>feminin &nbsp; <span class="g das">das</span>neutral &nbsp;·&nbsp; Beispielsätze aus dem Text</p><div class="wd">' + "".join(cards) + "</div>"
        o += f'<h3>Wortschatz-Karte</h3><div class="mp"><b>{e(t["title"].split("?")[0] if len(t["title"]) > 34 else t["title"])}</b><div>' + "".join(f"<section><h4>{e(a)}</h4>" + "".join(f"› {e(y)}<br>" for y in b.split(", ")) + "</section>" for a, b in x["M"]) + "</div></div>"
        dl = [b for _, b in x["D"]]; rnd.shuffle(dl)
        o += ue("Wörter und Definitionen", "WORTSCHATZ", "Was passt zusammen?", "Match.", '<div class="mt">' + "".join(f"<div>{i}. <b>{e(a)}</b></div><div><b>{AB[i - 1]}</b> {e(dl[i - 1])}</div>" for i, (a, _) in enumerate(x["D"], 1)) + "</div>", " · ".join(f"{i}{AB[dl.index(b)]}" for i, (_, b) in enumerate(x["D"], 1)))
        seen, use = set(), []
        for q, m in ctx:
            if q not in seen and len(q) < 210 and len(use) < 7: seen.add(q); use.append((q, m))
        box = [m for _, m in use]; rnd.shuffle(box)
        o += ue("Wörter im Kontext", "WORTSCHATZ", "Ergänzen Sie die Wörter aus dem Kasten.", "Fill in the words.", '<div class="ch" style="margin:0 0 2mm 10mm">' + "".join(f"<span>{e(m)}</span>" for m in box) + "</div>" + "".join(f'<div class="q">{i}. {re.sub(rf"\b{re.escape(e(m))}\b", "<span class=gp style=display:inline-block></span>", e(q), count=1)}</div>' for i, (q, m) in enumerate(use, 1)), " · ".join(f"{i} {e(m)}" for i, (_, m) in enumerate(use, 1)))
        nouns = [v[0] for v in voc if v[0][:4] in ("der ", "die ", "das ")][:8]
        if len(nouns) > 3: o += ue("Der, die oder das?", "WORTSCHATZ", "Ergänzen Sie den Artikel.", "Fill in the article.", '<div class="q" style="columns:2">' + "".join(f'{i}. <span class="gp" style="display:inline-block;width:14mm"></span> {e(y[4:])}<br>' for i, y in enumerate(nouns, 1)) + "</div>", " · ".join(f"{i} {y[:3]}" for i, y in enumerate(nouns, 1)))
        o += head("C", "Grammatik", "GRAMMAR LAB", "bulb") + f'<div class="gr"><h3>{e(g["de"])}<i>{e(g["en"])}</i></h3><div><p class="ar">{e(g["r"]["ar"])}</p><p><i>{e(g["r"]["en"])}</i></p><table>' + "".join("<tr>" + "".join(f"<td>{'<b>' if j == 1 else ''}{e(y)}{'</b>' if j == 1 else ''}</td>" for j, y in enumerate(f)) + "</tr>" for f in g["f"]) + '</table><div class="ac"><h4>ACHTUNG! HÄUFIGE FEHLER</h4>' + "".join(f'<p><span class="wr">{e(y[0])}</span><br><span class="ok">{e(y[1])}</span><br><span class="ar" style="display:block">{e(y[2])}</span></p>' for y in g["x"]) + "</div></div></div>"
        inner, A = "", []
        for i, q in enumerate([x for x in g["q"] if x.get("t", "mc") == "mc"], 1): op, a = shuf(q["o"], q["a"]); inner += mc(i, q["q"], op); A.append(f"{i}{AB[a]}")
        o += ue("Formen und Bedeutung", "GRAMMATIK", "Was ist richtig?", "Choose.", inner, " · ".join(A))
        o += ue("Umformen", "GRAMMATIK", "Formen Sie die Sätze um.", "Rewrite the sentences with the word in brackets.", "".join(f'<div class="q">{i}. {e(a)} <b>({e(b)})</b><div class="ln"></div></div>' for i, (a, b, _) in enumerate(x["U"], 1)), "".join(f'<div>{i} {e(c)} <span class="ar" dir="rtl" style="display:block;color:#555">{e(y[0])}</span></div>' for i, ((_, _, c), y) in enumerate(zip(x["U"], WHY[t["id"]]["W"]), 1)))
        inner = ""
        for i, y in enumerate(x["S"], 1): z = y[:]; rnd.shuffle(z); inner += f'<div class="q">{i}. <div class="ch">' + "".join(f"<span>{e(q)}</span>" for q in z) + '</div><div class="ln"></div></div>'
        o += ue("Sätze bauen", "SATZBAU", "Bilden Sie Sätze.", "Build sentences.", inner, " · ".join(f"{i} {e(' '.join(y))}{'' if y[-1][-1] in '.!?' else '.'}" for i, y in enumerate(x["S"], 1)))
        a, b = x["L"][0]; o += f'<div class="lk"><h4>Landeskunde · {e(a)}</h4><p>{e(b)}</p></div>'
        o += head("D", "Hören", "LISTEN", "headphones") + f'<div class="k"><div class="ph" style="background-image:url({lim})"></div><h3>{e(h["t"])}</h3><p>{e(h["sit"]["de"])}</p></div><div class="bx"><p class="ar">{e(h["pre"]["ar"])}</p>Ton: App › Lernen › C1 › Hören. Den Text finden Sie im Anhang.</div><table>' + "".join(f'<tr><td><b>{e(y[0])}</b></td><td>{e(y[2])}</td><td class="ar">{e(y[1])}</td></tr>' for y in h["words"]) + "</table>"
        inner, A = "", []
        for i, q in enumerate(h["q"], 1): op, a = shuf(q[1], q[2]); inner += mc(i, q[0], op); A.append(f"{i}{AB[a]}")
        o += ue("Hörverständnis", "HÖREN", "Hören Sie zweimal und wählen Sie.", "Listen twice and choose.", inner, " · ".join(A)) + '<h3>Meine Notizen beim Hören</h3>' + '<div class="ln"></div>' * 4
        o += head("E", "Sprechen", "SPEAK", "mic") + f'<div class="k"><div class="ph" style="background-image:url({sim})"></div><h3>{e(s["title"])}<span class="tag">{e(s["exam"].split("·")[0].strip())}</span></h3><p>{e(s["t"]["de"])}</p></div><p class="ar">{e(s["t"]["ar"])}</p><p><b>Vorbereitung:</b> {" → ".join(e(y) for y in s["prep"])}</p><table><tr><th>Redemittel</th><th>English</th><th style="text-align:right">بالعربية</th></tr>' + "".join(f'<tr><td><b>{e(y[0])}</b></td><td>{e(y[2])}</td><td class="ar">{e(y[1])}</td></tr>' for y in s["phr"]) + "</table>"
        a, b = x["P"][0]; o += f'<div class="ms"><h3>Sprech-Mission</h3><p><b>{e(a)}:</b> {e(b)}</p><div class="c2"><div><h4>SATZANFÄNGE</h4><div class="ch">' + "".join(f"<span>{e(y)}</span>" for y in x["A"]) + '</div></div><div><h4>CHECKLISTE</h4>' + "".join(f'<div class="cb">{e(y)}</div>' for y in x["C"] + s["check"][:2]) + "</div></div></div>"
        o += head("F", "Schreiben", "WRITE", "pencil", "pb") + f'<div class="k"><div class="ph" style="background-image:url({wim})"></div><p><b>{e(w["exam"])}</b> · {w["min"]} Minuten · {w["words"][0]}–{w["words"][1]} Wörter</p><p>{e(w["t"])}</p></div><ul>' + "".join(f"<li>{e(y)}</li>" for y in w["points"]) + f'</ul><p class="ar">{e(w["ar"])}</p><div class="bx"><b>Redemittel:</b> ' + " · ".join(e(y) for y in w["red"]) + "</div>" + '<h3 class="pb">Mein Text</h3>' + '<div class="ln"></div>' * 23 + '<h3>Kontrollieren Sie Ihren Text</h3><div style="columns:2">' + "".join(f'<div class="cb">{e(y)}</div>' for y in w["check"]) + "</div>"
        o += head("★", "Auf einen Blick", "CHAPTER SUMMARY", "star", "pb") + '<div class="c2"><div><h3>Kernwortschatz</h3><table>' + "".join(f'<tr><td>{art(v[0])}</td><td class="ar">{e(v[2])}</td></tr>' for v in voc) + f'</table></div><div><h3>Grammatik</h3><p><b>{e(g["de"])}</b><br>{e(g["f"][0][0])} → {e(g["f"][0][1])}</p><h3>Schnell-Quiz</h3>' + "".join(f'<p>{i}. {e(q)}<br><span class="gp" style="display:inline-block;width:60mm"></span></p>' for i, (q, _) in enumerate(x["Q"], 1)) + '<h3>Das kann ich jetzt</h3>' + "".join(f'<p>☺ ○ &nbsp; ◔ ○ &nbsp; ☹ ○ &nbsp; {e(a)}</p>' for a, _ in x["K"]) + '<div class="memo"><b style="font:400 12pt Bowl">Sprachmemo</b><br>Nehmen Sie 2 Minuten auf und hören Sie sich an:' + "".join(f"<br>{i}. {e(y)}" for i, y in enumerate(x["T"], 1)) + "</div></div></div></section>"
        K.append("<p><b>Schnell-Quiz</b> " + " · ".join(f"{i} {e(a)}" for i, (_, a) in enumerate(x["Q"], 1)) + "</p>")
        B.append(o); KEY.append(f'<h3>Kapitel {n} · {e(t["title"])}</h3><div class="sm">' + "".join(K) + "</div>")
        toc.append(f'<div class="tc"><a href="#k{n}"><span>{n}</span><span>{e(t["title"])}</span><span>§k{n}§</span></a><dl><dt>Wortschatz</dt><dd>{e(", ".join(a for a, _ in x["M"]))}</dd><dt>Grammatik</dt><dd>{e(g["de"])}</dd><dt>Hören</dt><dd>{e(h["t"])}</dd><dt>Sprechen</dt><dd>{e(s["title"])}</dd><dt>Schreiben</dt><dd>{e(w["exam"].split("·")[-1].strip())}</dd><dt>Landeskunde</dt><dd>{e(x["L"][0][0])}</dd></dl><i style="background-image:url({im})"></i></div>')
    sl = [(i, L[i - 1]) for L in (H,) for i in ch]
    rnd = random.Random(vol); inner, A = "", []
    for i, q in enumerate(test["items"], 1):
        qq, op, a = TQ(q); ix = list(range(len(op))); rnd.shuffle(ix); inner += f'<div class="q">{i}. {e(qq)}<div class="op3">' + "".join(f"<span><b>{AB[j]}</b> {e(op[y])}</span>" for j, y in enumerate(ix)) + "</div></div>"; A.append(f"{i}{AB[ix.index(a)]}")
    app = f'<h1 class="big" id="test">Übungstest</h1><p><b>{e(test["t"])}</b> · ohne Hilfsmittel, ca. 15 Minuten. Weitere Modellprüfungen mit Hören finden Sie in der App.</p>{inner}'
    app += '<h1 class="big" id="loes">Lösungen</h1>' + "".join(KEY) + f'<h3>Übungstest</h3><p>{" · ".join(A)}</p>'
    app += '<h1 class="big" id="hoer">Hörtexte</h1>' + "".join(f'<h3>{i} · {e(h["t"])}</h3><div class="sm">' + "".join(f"<p><b>{e(h['who'].get(l[0], l[0]))}:</b> {e(l[1])}</p>" for l in h["lines"]) + "</div>" for i, h in sl)
    app += '<h1 class="big" id="must">Mustertexte</h1>' + "".join(f"<h3>{i} · {e(W[i - 1]['exam'].split('·')[-1].strip())}</h3>" + "".join(f"<p>{e(y)}</p>" for y in W[i - 1]["model"].split("\n") if y) for i in ch)
    app += '<h1 class="big" id="mudi">Musterdialoge</h1>' + "".join(f"<h3>{i} · {e(S[i - 1]['title'])}</h3><div class=sm>" + "".join(f"<p><b>{e(S[i - 1]['who'].get(l[0], l[0]))}:</b> {e(l[1])}</p>" for l in S[i - 1]["lines"]) + "</div>" for i in ch)
    ab, cur = "", ""
    fold = lambda k: k.lower().translate(str.maketrans("äöü", "aou")).replace("sich ", "")
    for k in sorted(words, key=fold):
        wd, en, ar, n = words[k]; c = fold(k)[0].upper()
        if c != cur: ab += f"<h4>{c}</h4>"; cur = c
        ab += f'<div><b>{e(wd)}</b> – {e(en)} <span class="ar" style="font-size:8pt">{e(ar)}</span> <span style="color:#4F97A6">{n}</span></div>'
    app += f'<h1 class="big" id="wort">Wortliste</h1><p>{len(words)} Wörter · die Zahl nennt das Kapitel.</p><div class="wl">{ab}</div>'
    app += '<h1 class="big" id="hinw">Hinweise</h1><p><b>So arbeiten Sie mit dem Buch.</b> Planen Sie pro Kapitel eine bis zwei Wochen: Tag 1 Lesen, Tag 2 Wortschatz, Tag 3 Grammatik, Tag 4 Hören, Tag 5 Sprechen, Tag 6 Schreiben, Tag 7 „Auf einen Blick“ und Wiederholung. Den Text aus Teil F geben Sie in der App ab und erhalten eine Korrektur.</p><p>Die Aufgaben orientieren sich am Aufbau der Prüfungen Goethe-Zertifikat C1 und telc C1. Es sind eigene Übungen, keine Originalprüfungen; dabei Deutsch ist unabhängig von den Prüfungsanbietern.</p><p>Texte, Dialoge und Aufgaben: dabei Deutsch. Illustrationen: dabei Deutsch.</p><p class="ar">خصّص لكل وحدة أسبوعًا أو أسبوعين، وسلّم نص الكتابة داخل المنصة لتحصل على التصحيح. التمارين من إعداد dabei Deutsch على غرار بنية امتحانات C1، وليست امتحانات أصلية.</p>'
    extra_toc = "".join(f'<div class="tc" style="margin-bottom:1.5mm;padding:0;border:0"><a style="background:var(--t);color:var(--d)" href="#{a}"><span>{b}</span><span>§{a}§</span></a></div>' for a, b in (("test", "Übungstest"), ("loes", "Lösungen"), ("hoer", "Hörtexte"), ("must", "Mustertexte zum Schreiben"), ("mudi", "Musterdialoge zum Sprechen"), ("wort", "Alphabetische Wortliste"), ("hinw", "Hinweise")))
    cov = f'<section class="cv"><div class="tp"><h1><em>dabei</em> Deutsch C1</h1><div class="st">KURS- &amp; ÜBUNGSBUCH</div><div class="cp" style="background-image:url({img("gen/s-b2-diskussion.webp" if vol == 3 else f"b/b-c1-cover{vol}.webp")})"></div></div><div class="bt"><b>C1 · C1.{vol}</b><h2>{TIT[vol]}</h2><p style="font-size:12pt">Band {vol} · Kapitel {ch[0]}–{ch[-1]}<br>Lesen, Wortschatz, Grammatik, Hören, Sprechen, Schreiben<br>Mit Lösungen, Hörtexten, Mustertexten, Übungstest und Wortliste</p><p class="ar" style="text-align:left;font-size:12pt">كتاب المستوى C1، الجزء {("الأول", "الثاني", "الثالث")[vol - 1]}: شرح بالعربية والإنجليزية مع كل الحلول</p><img src="{(PUB / "assets" / "logo-dark.svg").as_uri()}"></div></section>'
    body = cov + '<h1 class="big" style="break-before:auto">Inhalt</h1>' + "".join(toc) + extra_toc + "".join(B) + app
    css = CSS + "@page:first{margin:0}.op{page:op}@page op{margin:0;@top-left{content:none}@bottom-right{content:none}}@page{@bottom-right{content:counter(page);font:700 10pt Osw;color:#0F5C6E}}" + "".join(pages)
    out = LV / "C1" / f"book-c1-{vol}.pdf"; nums = {}
    for step in (1, 2):   # second pass: real page numbers in the contents
        pdf(f"book-c1-{vol}", f"C1.{vol} {TIT[vol]} · dabei Deutsch", css, re.sub(r"§(\w+)§", lambda m: str(nums.get(m[1], "")), body), out)
        for l in subprocess.check_output(["pdfinfo", "-dests", str(out)], text=True).splitlines():
            m = re.match(r'\s*(\d+) \[.*"(\w+)"', l)
            if m: nums[m[2]] = m[1]
    assert all(f"k{n}" in nums for n in ch), nums


def TQ(q):   # one item of the practice test: {q,o,a} or [q,o,a]
    return (q["q"], q["o"], q["a"]) if isinstance(q, dict) else (q[0], q[1], q[2])


TIT = {1: "Arbeit, Stadt &amp; Gesellschaft", 2: "Umwelt, Gesundheit &amp; Bildung", 3: "Zusammenleben, Mobilität &amp; Lernen"}
if __name__ == "__main__":
    for v in map(int, sys.argv[1:] or ["1", "2", "3"]): book(v)
