#!/usr/bin/env python3
"""The kids' activity books (A1, A2), each in three editions: German–Arabic, German–English and German only.
The C1 books are made by tools/c1_book.py.

  python3 tools/pdf_books.py               all six
  python3 tools/pdf_books.py kids-a1-de    one book

Sources: public/learn/lv/paid/kids.json (tools/kids_build.py) and content/learn/kids_de.txt (riddles, German texts).
Results: public/learn/lv/paid/kids-a1.pdf (Arabic), kids-a1-en.pdf, kids-a1-de.pdf and the same for a2. The /learn/lv/ folder is served
only after the entitlement check in _worker.js. Printing needs Chromium with Playwright for Node."""
import html, json, os, random, re, subprocess, sys, tempfile
import segno   # pip install segno: the QR codes of the video pages
from pathlib import Path
R = Path(__file__).resolve().parents[1]; PUB = R / "public"; LV = PUB / "learn" / "lv"
e = lambda s: html.escape(str(s if s is not None else ""), quote=False)
F = PUB / "assets" / "fonts"
font = lambda fam, w, f: "".join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('{(F / (f + s + '.woff2')).as_uri()}');unicode-range:{u}}}"
    for s, u in (("-latin", "U+0000-00FF,U+2000-206F,U+20AC"), ("-latin-ext", "U+0100-02FF"), ("-arabic", "U+0600-06FF,U+FE70-FEFF")) if (F / (f + s + ".woff2")).exists())
BASE = "".join(font("Plex", w, f"IBMPlexSansArabic-{w}") for w in (400, 500, 600)) + """
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:400 12.5pt/1.55 Plex,Inter,'Noto Color Emoji',sans-serif;color:#0B1F3A;-webkit-print-color-adjust:exact}
.ar{direction:rtl;text-align:right;unicode-bidi:isolate}h1,h2,h3,p{margin:0}b{font-weight:600}.logo{height:34px}"""


def pdf(name, title, css, body, out, footer=""):
    with tempfile.TemporaryDirectory() as t:
        h, js = Path(t) / "b.html", Path(t) / "p.js"
        h.write_text(f'<!doctype html><html lang="de"><head><meta charset="utf-8"><title>{e(title)}</title><style>{BASE}{css}</style></head><body>{body}</body></html>', encoding="utf-8")
        js.write_text("""const {chromium}=require('playwright');(async()=>{const [,,src,out,foot]=process.argv,b=await chromium.launch(),p=await b.newPage();
await p.goto(src);await p.evaluate(()=>document.fonts.ready);
const bad=await p.evaluate(()=>[...document.querySelectorAll('.pg')].map((x,i)=>x.scrollHeight>x.clientHeight+2?i+1:0).filter(Boolean));if(bad.length)console.log('OVERFLOW pages',bad.join(','));
await p.pdf({path:out,preferCSSPageSize:true,printBackground:true,outline:true,tagged:true,displayHeaderFooter:!!foot,headerTemplate:'<i></i>',footerTemplate:foot||'<i></i>'});await b.close()})().catch(e=>{console.error(e);process.exit(1)})""")
        env = {**os.environ, "NODE_PATH": subprocess.check_output(["npm", "root", "-g"], text=True).strip()}
        subprocess.run(["node", str(js), h.as_uri(), str(out), footer], check=True, env=env)
    print(f"{name}: {out.stat().st_size / 1e6:.1f} MB")


# ---------------------------------------------------------------- kids
COL = ["#F2A33A", "#2E9E6B", "#3B82C4", "#D9577A", "#7A5CC2", "#1D9AA8"]
KCSS = """
.pg{width:210mm;height:297mm;padding:14mm 14mm 16mm;position:relative;overflow:hidden;break-after:page;border-top:7mm solid var(--c)}
.pg>.no{position:absolute;bottom:6mm;left:0;right:0;text-align:center;font-size:10pt;color:#4b5568}
h1{font-size:27pt;line-height:1.2}h2{font-size:16pt;margin:0 0 2mm;color:var(--c);filter:brightness(.72)}h2 span{color:#0B1F3A;font-size:11.5pt;font-weight:500;float:right;filter:none}
.hd{display:flex;align-items:center;gap:7mm;margin-bottom:6mm}.hd .e{font-size:50pt;line-height:1}.tag{display:inline-block;background:var(--c);color:#0B1F3A;border-radius:99px;padding:1mm 5mm;font-weight:600;font-size:11pt}
.w{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-bottom:6mm}.w div{border:.6mm solid var(--c);border-radius:5mm;text-align:center;padding:3mm 2mm;line-height:1.35}.w i{font-style:normal;font-size:33pt;display:block;line-height:1.25}.w b{font-size:12pt;display:block}.w small{font-size:10pt}
.box{border:.5mm solid #D5DDE9;border-radius:5mm;padding:4mm 5mm;margin-bottom:5mm}.box.f{background:#FFF8EA;border-color:#F2D9A8}
.s{display:flex;justify-content:space-between;gap:6mm;border-bottom:.3mm dashed #CBD5E3;padding:1.6mm 0}.s:last-child{border:0}
.cm{display:grid;grid-template-columns:88mm 1fr;gap:5mm;align-items:center;margin:0 0 5mm;break-inside:avoid}.cm i{height:66mm;border-radius:4mm;background-size:cover;background-position:center;border:1mm solid var(--c)}.cm .dl{margin:2mm 0}.rt{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-bottom:5mm}.rt i{display:block;height:43mm;border-radius:3mm;background-size:cover;background-position:center}.rt u{display:block;width:12mm;height:12mm;margin:-6mm auto 0;background:#fff;border:.8mm solid var(--c);border-radius:50%;position:relative}.dl{display:flex;gap:4mm;margin:2.2mm 0;align-items:flex-start}.dl em{flex:none;width:10mm;height:10mm;border-radius:50%;background:var(--c);font-style:normal;font-weight:600;text-align:center;line-height:10mm}.dl.B{flex-direction:row-reverse;text-align:right}.dl p{background:#F1F5FB;border-radius:4mm;padding:2mm 4mm}.dl small{display:block;color:#44506a;font-size:10pt}
.m{display:grid;grid-template-columns:1fr 1fr;gap:3mm 40mm}.m div{display:flex;align-items:center;gap:4mm;border:.4mm solid #CBD5E3;border-radius:4mm;padding:1mm 4mm;min-height:13.5mm}.m div:nth-child(odd){justify-content:space-between;font-size:23pt;line-height:1.2}.m u{width:3mm;height:3mm;border-radius:50%;background:var(--c);display:inline-block}
.tr{display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm}.tr div{border-bottom:.4mm solid #9AA8BC;font-size:20pt;color:#B3BECD;letter-spacing:.5mm;padding-bottom:0;line-height:1.4;white-space:nowrap}.tr .bl{color:transparent}
.ws{border-collapse:collapse;margin:0 auto}.ws td{width:12mm;height:10.4mm;text-align:center;border:.3mm solid #CBD5E3;font-size:14pt;font-weight:500}
.gl{display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm}.gl div{display:flex;align-items:center;gap:4mm;font-size:15pt;letter-spacing:.8mm}.gl i{font-style:normal;font-size:23pt;letter-spacing:0;line-height:1.2}
.ln{border-bottom:.4mm solid #7C8AA0;height:9.5mm}.q{margin:2mm 0 4mm}.q span{display:inline-block;margin:1.4mm 9mm 0 0}.q span:before{content:"";display:inline-block;width:4mm;height:4mm;border:.5mm solid #0B1F3A;border-radius:50%;margin-right:2mm;vertical-align:-.5mm}
.draw{border:.6mm dashed var(--c);border-radius:6mm;height:72mm}.st{font-size:30pt;letter-spacing:4mm;color:#C3CCD9;text-align:center;line-height:1.3}
.cv{padding:20mm;background:linear-gradient(160deg,#FFF3D8,#DDF1FF);border:0;text-align:center}.cv h1{font-size:42pt;margin:8mm 0 3mm}.cv .e{font-size:54pt;line-height:1.5;margin:12mm 0}
.toc{display:grid;gap:1.7mm}.toc div{display:flex;gap:5mm;align-items:center;border-bottom:.3mm dashed #CBD5E3;padding-bottom:1.7mm}.toc i{font-style:normal;font-size:20pt;line-height:1.2}.toc span{margin-left:auto}
.big{width:100%;height:84mm;border-radius:7mm;background-size:cover;background-position:center 22%;margin-bottom:5mm;border:1mm solid var(--c)}
.pp{display:grid;grid-template-columns:1fr 1fr;gap:6mm 7mm;margin-bottom:6mm}.pp>div{border:.6mm solid var(--c);border-radius:6mm;overflow:hidden;background:#fff}.pp i{display:block;height:66mm;background-size:cover;background-position:center}.pp i.my{background:#FBFCFE;border-bottom:.6mm dashed var(--c);font-style:normal;color:#8492A8;font-size:11pt;padding:3mm;text-align:center}.pp p{padding:2.5mm 4mm 0;margin:0;font-size:14pt;font-weight:600;line-height:1.35}.pp small{display:block;font-size:11pt;font-weight:400;padding:0 0 1mm}.pp .ln{margin:0 4mm 4mm;height:9mm}
.mos{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:9mm 0}.mos div{height:30mm;border-radius:4mm;background-size:cover;background-position:center;border:.8mm solid #fff}
.toc em{width:15mm;height:11mm;border-radius:2mm;background-size:cover;background-position:center}
.an{columns:2;column-gap:9mm;font-size:9.6pt;line-height:1.5}.an div{break-inside:avoid;margin-bottom:3.2mm}"""
core = lambda w: re.sub(r"^(der|die|das|ein|eine|einen) ", "", w).strip(" !?.…")
def pic(src, px=0):   # PDF copies: WebP would be stored uncompressed, so photos become JPEG and cut-outs small PNG files
    from PIL import Image
    f = PUB / src.lstrip("/"); d = Path(tempfile.gettempdir()) / "kidspics"; d.mkdir(exist_ok=True); im = Image.open(f); cut = im.mode == "RGBA"; o = d / f"{f.stem}-{int(f.stat().st_mtime)}.{'png' if cut else 'jpg'}"
    if not o.exists():
        t = o.with_suffix(f".{os.getpid()}.tmp"); im = im.resize((200, 200)).quantize(128, method=Image.Quantize.FASTOCTREE) if cut else im.convert("RGB"); im.save(t, "PNG" if cut else "JPEG", **({"optimize": True} if cut else {"quality": 72, "optimize": True})); t.rename(o)
    return o.as_uri()
bg = lambda src: f'background-image:url({pic(src)})'
def ph(w, big=1): return f'<img src="{pic(w[4])}" style="height:{17 * big}mm;border-radius:2mm">' if w[4] else f"<i>{w[3]}</i>"


def search(words, rnd):
    n = 12; words = [re.sub(r"ß", "ẞ", w).upper().replace("ẞ", "ß") for w in words]
    for _ in range(300):
        g = [[""] * n for _ in range(n)]; ok = True
        for w in sorted(words, key=len, reverse=True):
            for _ in range(200):
                dx, dy = rnd.choice(((1, 0), (0, 1))); x, y = rnd.randrange(n - dx * (len(w) - 1)), rnd.randrange(n - dy * (len(w) - 1))
                if all(g[y + dy * i][x + dx * i] in ("", c) for i, c in enumerate(w)):
                    for i, c in enumerate(w): g[y + dy * i][x + dx * i] = c
                    break
            else: ok = False; break
        if ok: return [[c or rnd.choice("ABDEFGHIKLMNOPRSTUWZ") for c in r] for r in g], words
    raise SystemExit("word search failed: " + ", ".join(words))


def gap(w, rnd):
    c = [i for i, ch in enumerate(w) if ch.isalpha() and i]; hide = set(rnd.sample(c, max(1, min(3, len(c) // 3))))
    return "".join("_" if i in hide else ch for i, ch in enumerate(w))


def de_texts():   # content/learn/kids_de.txt: riddles, German rule and mission, rhyme, fact about Germany
    out = {}
    for l in (R / "content" / "learn" / "kids_de.txt").read_text(encoding="utf-8").splitlines():
        if l.startswith("@ "): c = out[l[2:].strip()] = {}
        elif l and l[0] != "#": c[l[0]] = l[2:].split(" | ") if l[0] in "CL" else l[2:]
    return out


def kids(lv, ed="ar"):
    """ed: ar = German with Arabic, en = German with English, de = German only"""
    N = {"ar": 1, "en": 2, "de": 0}[ed]; X = de_texts()
    css = KCSS + ".va{display:grid;grid-template-columns:1fr 36mm;gap:6mm;align-items:center;margin-bottom:5mm}.va ol{margin:0;padding-inline-start:8mm;font-size:13.5pt;line-height:1.9}.va u{display:inline-block;width:5.5mm;height:5.5mm;border:.5mm solid #7C8AA0;border-radius:1.5mm;margin-inline-start:4mm;vertical-align:middle;text-decoration:none}.va img{width:36mm;height:36mm;display:block}.va small{display:block;text-align:center;color:#51647A}.vq,.vw{margin-bottom:5mm}.vq{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.vq>div{border:.5mm solid #DCE5EF;border-radius:4mm;padding:2.5mm;text-align:center;min-width:0}.vq img{width:27mm;height:27mm;display:block;margin:0 auto 1mm}.vq b{display:block;font-size:9.4pt;line-height:1.25;height:2.5em;overflow:hidden}.vq small{font-size:8pt;color:#51647A;display:block;line-height:1.3}.vw{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm}.vw>div{border:.4mm solid #DCE5EF;border-radius:3mm;padding:2mm;text-align:center;font-size:10pt;position:relative}.vw u{position:absolute;top:1.5mm;left:1.5mm;width:5mm;height:5mm;border:.5mm solid #0B1F3A;border-radius:1mm;background:#fff}.vw b{display:block;line-height:1.2}" + (".dl{margin:1.2mm 0;font-size:11.4pt;line-height:1.4}.dl p{padding:1.3mm 4mm}.box{padding:3mm 5mm;margin-bottom:3.5mm}.q{margin:1mm 0 2.4mm}.q span{margin-top:.6mm}.draw{height:62mm}.big{height:74mm}.pp i{height:58mm}.cm i{height:62mm}" if lv == "A2" else "")
    def tr(ar, en, de="", tag="span", st=""):   # one helper text in the language of the edition
        t = {"ar": ar, "en": en, "de": de}[ed]
        return f'<{tag}{" class=ar" if ed == "ar" else ""}{f" style={chr(34)}{st}{chr(34)}" if st else ""}>{t}</{tag}>' if t else ""
    of = lambda row, tag="span", st="": tr(e(row[1]), e(row[2]), "", tag, st)
    U = [u for u in json.loads((LV / "paid" / "kids.json").read_text())["units"] if u["lv"] == lv]; no = 3; P, key, first = [], [], []
    def page(c, inner, cls=""):
        nonlocal no; no += 1; P.append(f'<section class="pg {cls}" style="--c:{c}">{inner}<div class="no">dabeideutsch.com · {no}</div></section>')
    for i, u in enumerate(U):
        rnd = random.Random(u["id"]); c = COL[i % len(COL)]; W = u["w"]; D = X[u["id"]]; k = [f"<b>{i + 1}. {e(u['t']['de'])}</b>"]
        first.append(no + 1); im = u.get("img"); face = ph(W[0], 1.1)
        page(c, f'<div class="hd">{"" if im else face}<div><span class="tag">Einheit {i + 1}</span><h1>{e(u["t"]["de"])}</h1>{tr(e(u["t"]["ar"]), e(u["t"]["en"]), "", "div", "text-align:left;font-size:15pt")}</div></div>' + (f'<div class="big" style="{bg(im)}"></div>' if im else "")
            + f'<h2>Wörter {tr("الكلمات: انظر واسمعها في التطبيق وكرّرها", "Look, listen in the app, repeat", "Schau, hör in der App und sprich nach")}</h2><div class="w">' + "".join(f'<div>{ph(w)}<b>{e(w[0])}</b>{of(w, "small")}</div>' for w in W) + "</div>")
        hs = all(len(s) > 3 and s[3] for s in u["s"])   # a drawn scene for every sentence, otherwise the child draws the four pictures
        page(c, (f'<h2>Sätze mit Bildern {tr("انظر واقرأ ثم اكتب الجملة", "Look, read, then write the sentence", "Schau, lies und schreib den Satz")}</h2>' if hs else f'<h2>Sätze: Mal ein Bild dazu! {tr("اقرأ الجملة وارسم صورتها ثم اكتبها", "Read, draw a picture, write it", "Lies, male und schreib")}</h2>') + '<div class="pp">' + "".join(f'<div>{f"<i style={chr(34)}{bg(s[3])}{chr(34)}></i>" if hs else "<i class=my></i>"}<p>{e(s[0])}{of(s, "small")}</p><div class="ln"></div></div>' for s in u["s"]) + "</div>"
            + f'<h2>Sprich! {tr("غطِّ الجمل وقلها من الذاكرة", "Cover the sentences and say them", "Deck die Sätze zu und erzähl")}</h2><div class="box f">{" · ".join("<b>" + e(w[0]) + "</b>" for w in W)}</div>')
        dl = lambda ds: "".join(f'<div class="dl {"B" if d[0] == "B" else ""}"><em>{e(d[0])}</em><p>{e(d[1])}{tr(e(d[2]), e(d[3]), "", "small", "text-align:inherit")}</p></div>' for d in ds)
        gh = f'<h2>Geschichte {tr("القصة: اسمعها ثم مثّلها مع شخص من العائلة", "Listen, then act it out with your family", "Hör zu und spielt die Geschichte zu Hause")}</h2>'
        if u.get("c"):   # the story as a comic page; the next page retells it
            page(c, gh + "".join(f'<div class="cm"><i style="{bg(x)}"></i><div>{dl(u["d"][2 * j:2 * j + 2 if j < 2 else None])}</div></div>' for j, x in enumerate(u["c"])))
            sh = rnd.sample(range(3), 3)
            while sh == [0, 1, 2]: sh = rnd.sample(range(3), 3)
            gh = f'<h2>Erzähl die Geschichte! {tr("رتّب الصور 1–2–3 واحكِ القصة", "Number the pictures 1–2–3 and tell the story", "Welches Bild ist 1, 2, 3?")}</h2><div class="rt">' + "".join(f'<div><i style="{bg(u["c"][j])}"></i><u></u></div>' for j in sh) + "</div>"
            k.append("Bilder: " + " – ".join(str(j + 1) for j in sh))
        else: gh += f'<div class="box">{dl(u["d"])}</div>'
        page(c, gh
            + f'<h2>Die leichte Regel {tr("القاعدة السهلة", "The easy rule", "Merk dir das")}</h2>{tr(e(u["g"]["ar"]), e(u["g"]["en"]), e(D["G"]), "div").replace("class=ar", "class=" + chr(34) + "box f ar" + chr(34)) if ed == "ar" else "<div class=" + chr(34) + "box f" + chr(34) + ">" + e(u["g"]["en"] if ed == "en" else D["G"]) + "</div>"}'
            + f'<h2>Was ist richtig? {tr("اختر الإجابة الصحيحة", "Choose the right answer", "Kreuze an")}</h2>' + "".join((lambda o: f'<div class="q"><b>{n + 1}. {e(q[0])}</b><br>' + "".join(f"<span>{e(x)}</span>" for x in o) + "</div>")(rnd.sample(q[1:], len(q) - 1)) for n, q in enumerate(u["q"])))
        k.append("Was ist richtig? " + " · ".join(f"{n + 1} {e(q[1])}" for n, q in enumerate(u["q"])))
        if u.get("v"):   # the video page: one code opens this unit's videos inside the platform; nothing of the videos is copied
            t = [re.sub(r"[^\w\s.,:;!?&()’„“/+–-]", "", v[2]).strip()[:44] for v in u["v"][:6]]
            page(c, f'<h2>Film ab! {tr("شاهد الفيديوهات داخل المنصة ثم أجب", "Watch the videos on the platform, then answer", "Schau die Videos auf der Plattform")}</h2><div class="va"><ol>' + "".join(f"<li><b>{e(x)}</b><u></u></li>" for x in t) + f'</ol><div><img src="{segno.make("https://dabeideutsch.com/app/#kids/" + u["id"] + "/video", error="m").svg_data_uri(scale=4, border=1)}"><small>dabeideutsch.com</small></div></div>'
                + f'<h2>Was hörst du? {tr("ضع علامة على كل كلمة تسمعها أو تراها", "Tick every word you hear or see", "Kreuze jedes Wort an")}</h2><div class="vw">' + "".join(f"<div><u></u>{ph(w, .55)}<b>{e(w[0])}</b></div>" for w in W) + "</div>"
                + f'<h2>Meine Lieblingsszene {tr("ارسم أجمل مشهد واكتب عنه جملة", "Draw the best scene and write a sentence", "Male die beste Szene und schreib einen Satz")}</h2><div class="draw" style="height:62mm"></div><div class="ln" style="margin-top:3mm"></div>')
        A = rnd.sample(W, 6); B = A[:]
        while any(a is b for a, b in zip(A, B)): rnd.shuffle(B)
        T = sorted(W, key=lambda w: len(w[0]))[:6]
        page(c, f'<h2>Verbinde! {tr("صِل كل صورة بكلمتها", "Match the pictures and the words", "Bild und Wort")}</h2><div class="m">' + "".join(f"<div><span>{ph(a, .6)}</span><u></u></div><div><u></u><b>{e(b[0])}</b></div>" for a, b in zip(A, B)) + '</div><div style="height:6mm"></div>'
            + f'<h2>Schreib nach! {tr("اكتب فوق الكلمة ثم اكتبها وحدك", "Trace the word, then write it alone", "Erst nachspuren, dann allein schreiben")}</h2><div class="tr">' + "".join(f'<div>{e(w[0])}</div><div class="bl">x</div>' for w in T) + "</div>")
        one = [core(w[0]) for w in W if re.fullmatch(r"[A-Za-zÄÖÜäöüß]{3,11}", core(w[0]))][:7]; one = list(dict.fromkeys(one))
        g, fw = search(one, rnd)
        gw = [w for w in W if len(core(w[0])) > 3][:6]
        page(c, f'<h2>Finde {len(fw)} Wörter! {tr("ابحث عن الكلمات ← و ↓", "Search across and down", "Such nach rechts und nach unten")}</h2><table class="ws">' + "".join("<tr>" + "".join(f"<td>{x}</td>" for x in r) + "</tr>" for r in g) + f'</table><p style="text-align:center;margin:3mm 0 6mm"><b>{" · ".join(fw)}</b></p>'
            + f'<h2>Welche Buchstaben fehlen? {tr("أكمل الحروف الناقصة", "Fill in the missing letters", "Schreib sie auf")}</h2><div class="gl">' + "".join(f"<div>{ph(w, .6)}{e(gap(w[0], rnd))}</div>" for w in gw) + "</div>")
        k.append("Buchstaben: " + " · ".join(e(w[0]) for w in gw))
        pick = rnd.sample(range(10), 7)
        page(c, f'<h2>Rätsel: Was ist das? {tr("ألغاز: ما هذا؟ اكتب الكلمة", "Riddles: write the word", "Schreib das Wort")}</h2><div class="box">' + "".join(f'<div class="s" style="align-items:flex-end;padding:2.4mm 0"><span><b>{n + 1}.</b> {e(D["C"][j])}</span><span style="flex:none;width:50mm;border-bottom:.4mm solid #7C8AA0">&nbsp;</span></div>' for n, j in enumerate(pick)) + "</div>"
            + f'<h2>Reim {tr("قافية: قلها بسرعة", "Rhyme: say it aloud", "Sprich laut und klatsch mit")}</h2><div class="box f" style="text-align:center;font-size:15pt;line-height:1.7">{"<br>".join(e(x) for x in D["R"].split(" / "))}</div>'
            + f'<h2>So ist es in Deutschland {tr("هكذا في ألمانيا", "What it is like in Germany", "Weißt du das?")}</h2><div class="box"><b>{e(D["L"][0])}</b>{tr(e(D["L"][1]), e(D["L"][2]), "", "p", "margin-top:2mm")}</div>')
        k.append("Rätsel: " + " · ".join(f"{n + 1} {e(W[j][0])}" for n, j in enumerate(pick)))
        S = []
        for s in u["s"]:
            t = s[0].rstrip(".!?").split(); m = t[:]
            for _ in range(20):
                rnd.shuffle(m)
                if m != t: break
            S.append(f'<b>{" / ".join(e(x) for x in m)} {s[0][-1]}</b><div class="ln"></div>')
        k.append("Sätze: " + " ".join(e(s[0]) for s in u["s"]))
        page(c, f'<h2>Bau die Sätze! {tr("رتّب الكلمات واكتب الجملة", "Put the words in order", "Schreib die Sätze richtig")}</h2><div class="box">' + '<div style="height:3mm"></div>'.join(S) + "</div>"
            + f'<h2>Male und schreib! {tr("ارسم موضوع الوحدة واكتب عنه جملة", "Draw and write a sentence", "Ein Bild und ein Satz")}</h2><div class="draw"></div><div class="ln" style="margin:3mm 0 5mm"></div>'
            + f'<h2>Familienaufgabe {tr("مهمة البيت", "Family mission", "Für zu Hause")}</h2><div class="box f{" ar" if ed == "ar" else ""}">{e({"ar": u["m"]["ar"], "en": u["m"]["en"], "de": D["M"]}[ed])}</div><div class="st">☆☆☆☆☆</div>{tr("لوّن نجمة لكل نشاط أنجزته. توقيع ولي الأمر: ……………………………", "Colour a star for every activity. Parent’s signature: ……………………………", "Male für jede Übung einen Stern aus. Unterschrift der Eltern: ……………………………", "p", "font-size:10.5pt")}')
        key.append("<div>" + "<br>".join(k) + "</div>")
    logo = (PUB / "assets" / "logo.svg").as_uri(); part = 1 if lv == "A1" else 2; big = "text-align:center;"
    edn = {"ar": "Deutsch – Arabisch", "en": "Deutsch – Englisch", "de": "Deutsch – Deutsch"}[ed]
    pics = [u["img"] for u in U if u.get("img")]; pics = pics[:len(pics) // 4 * 4]; mos = '<div class="mos">' + "".join(f'<div style="{bg(x)}"></div>' for x in pics) + "</div>" if len(pics) > 7 else '<div class="e">' + " ".join(ph(u["w"][2]) for u in U) + "</div>"
    cover = f'<section class="pg cv" style="--c:#F2A33A"><img class="logo" style="height:16mm" src="{logo}"><h1>Deutsch für Kinder {part}</h1>{tr("الألمانية للأطفال · الجزء " + ("الأول" if part == 1 else "الثاني"), f"German for Kids · Book {part}", f"Band {part}", "p", big + "font-size:21pt;font-weight:600")}{mos}<p style="font-size:17pt">Kurs- und Übungsbuch · {lv} · {edn}</p>{tr("كلمات مصوّرة · قصص · ألعاب · ألغاز · تمارين مع الحلول<br>من 5 إلى 15 سنة", "Picture words · stories · games · riddles · answers<br>Ages 5 to 15", "Bilder · Geschichten · Spiele · Rätsel · Lösungen<br>Für Kinder von 5 bis 15 Jahren", "p", big + "font-size:14pt")}<div class="box" style="margin:14mm 12mm 0;background:#fff;text-align:left;font-size:15pt">Mein Name: ……………………………………<br>Ich bin ………… Jahre alt.</div></section>'
    steps = {"ar": ("كيف تستخدمون هذا الكتاب؟", "١. افتحوا الوحدة نفسها في التطبيق واسمعوا الكلمات والقصة بصوت ألماني.<br>٢. يكرّر الطفل كل كلمة بصوت عالٍ مع أداتها (der أو die أو das).<br>٣. يحلّ صفحات الألعاب والألغاز والتمارين بالقلم الرصاص.<br>٤. ينجز مهمة البيت مع العائلة، ثم يلوّن النجوم ويوقّع ولي الأمر.<br>٥. وحدة واحدة في الأسبوع تكفي: عشر دقائق كل يوم أفضل من ساعة في نهاية الأسبوع.", "<b>من 5 إلى 8 سنوات:</b> الكلمات والقصة والتوصيل والرسم، ويقرأ الكبير التعليمات.<br><b>من 9 إلى 15 سنة:</b> كل الصفحات، مع كتابة الجمل من الذاكرة.", "الحلول في آخر الكتاب. الأصوات والألعاب والنطق في: <b>dabeideutsch.com/app</b>"),
        "en": ("How to use this book", "1. Open the same unit in the app and listen to the words and the story in German.<br>2. Your child repeats every word aloud with its article (der, die or das).<br>3. Do the games, riddles and exercises with a pencil.<br>4. Do the family mission together, colour the stars and sign the page.<br>5. One unit a week is enough: ten minutes a day beat one hour at the weekend.", "<b>Ages 5 to 8:</b> words, story, matching and drawing; an adult reads the instructions.<br><b>Ages 9 to 15:</b> every page, and write the sentences from memory.", "Answers are at the back. Audio, games and pronunciation: <b>dabeideutsch.com/app</b>"),
        "de": ("So geht es", "1. Öffne die Einheit in der App. Hör die Wörter und die Geschichte.<br>2. Sprich jedes Wort laut nach, immer mit der, die oder das.<br>3. Löse die Spiele, Rätsel und Übungen mit dem Bleistift.<br>4. Mach die Familienaufgabe. Male die Sterne aus.<br>5. Eine Einheit pro Woche ist genug: jeden Tag zehn Minuten.", "<b>5 bis 8 Jahre:</b> Wörter, Geschichte, Verbinden und Malen. Ein Erwachsener liest vor.<br><b>9 bis 15 Jahre:</b> alle Seiten. Schreib die Sätze auch aus dem Kopf.", "Die Lösungen stehen hinten. Ton und Spiele: <b>dabeideutsch.com/app</b>")}[ed]; ca = " ar" if ed == "ar" else ""
    how = f'<section class="pg" style="--c:#2E9E6B"><h1 class="{ca}">{steps[0]}</h1><div class="box{ca}" style="margin-top:6mm;font-size:14pt;line-height:2">{steps[1]}</div><div class="box f{ca}" style="font-size:13pt">{steps[2]}</div><p class="{ca}">{steps[3]}</p><div class="no">dabeideutsch.com · 2</div></section>'
    toc = '<section class="pg" style="--c:#3B82C4"><h1 style="margin-bottom:6mm">Inhalt</h1><div class="toc">' + "".join(f'<div>{f"<em style={chr(34)}{bg(u['img'])}{chr(34)}></em>" if u.get("img") else ph(u["w"][0], .6)}<b>{i + 1}. {e(u["t"]["de"])}</b>{tr(e(u["t"]["ar"]), e(u["t"]["en"]), " ")}<b>{first[i]}</b></div>' for i, u in enumerate(U)) + f'<div><b>Lösungen</b>{tr("الحلول", "Answers", " ")}<b>{first[-1] + 9}</b></div></div><div class="no">dabeideutsch.com · 3</div></section>'
    page("#7A5CC2", '<h1 style="margin-bottom:5mm">Lösungen</h1><div class="an">' + "".join(key[:8]) + "</div>"); page("#7A5CC2", '<h1 style="margin-bottom:5mm">Lösungen</h1><div class="an">' + "".join(key[8:]) + "</div>")
    P.append(f'<section class="pg cv" style="--c:#F2A33A;padding-top:45mm"><img src="{pic("/learn/img/kids/e/1f3c6.webp")}" style="height:60mm"><h1>Super gemacht!</h1><p style="font-size:17pt;line-height:2.3">……………………………………………<br>hat das Buch „Deutsch für Kinder {part}“ ({lv}) geschafft.</p>{tr(f"أحسنت! أنهيت كتاب المستوى {lv} كاملًا.", f"Well done! You finished the whole {lv} book.", "", "p", big + "font-size:17pt;margin-top:6mm")}<p style="margin-top:24mm;font-size:13pt">Datum: ………………… &nbsp;&nbsp; Unterschrift: …………………………</p><img class="logo" style="margin-top:20mm" src="{logo}"></section>')
    name = f"kids-{lv.lower()}" + ("" if ed == "ar" else "-" + ed)
    pdf(name, f"Deutsch für Kinder {part} ({lv}) · {edn} · dabei Deutsch", css, cover + how + toc + "".join(P), LV / "paid" / f"{name}.pdf")


if __name__ == "__main__":
    for n in sys.argv[1:] or [f"kids-{a}{b}" for a in ("a1", "a2") for b in ("", "-en", "-de")]: f = n.split("-"); kids(f[1].upper(), f[2] if len(f) > 2 else "ar")
