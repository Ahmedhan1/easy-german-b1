#!/usr/bin/env python3
"""PDF books made from the platform's own content: the kids' activity books (A1, A2) and the C1 course book.

  python3 tools/pdf_books.py            all three
  python3 tools/pdf_books.py kids-a1    one book

Sources: public/learn/lv/paid/kids.json (tools/kids_build.py) and public/learn/lv/C1/*.json (tools/learn_split.py).
Results: public/learn/lv/paid/kids-a1.pdf, kids-a2.pdf and public/learn/lv/C1/book-c1.pdf. The /learn/lv/ folder is served
only after the entitlement check in _worker.js. Printing needs Chromium with Playwright for Node."""
import html, json, os, random, re, subprocess, sys, tempfile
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
.dl{display:flex;gap:4mm;margin:2.2mm 0;align-items:flex-start}.dl em{flex:none;width:10mm;height:10mm;border-radius:50%;background:var(--c);font-style:normal;font-weight:600;text-align:center;line-height:10mm}.dl.B{flex-direction:row-reverse;text-align:right}.dl p{background:#F1F5FB;border-radius:4mm;padding:2mm 4mm}.dl small{display:block;color:#44506a;font-size:10pt}
.m{display:grid;grid-template-columns:1fr 1fr;gap:3mm 40mm}.m div{display:flex;align-items:center;gap:4mm;border:.4mm solid #CBD5E3;border-radius:4mm;padding:1mm 4mm;min-height:13.5mm}.m div:nth-child(odd){justify-content:space-between;font-size:23pt;line-height:1.2}.m u{width:3mm;height:3mm;border-radius:50%;background:var(--c);display:inline-block}
.tr{display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm}.tr div{border-bottom:.4mm solid #9AA8BC;font-size:20pt;color:#B3BECD;letter-spacing:.5mm;padding-bottom:0;line-height:1.4;white-space:nowrap}.tr .bl{color:transparent}
.ws{border-collapse:collapse;margin:0 auto}.ws td{width:12mm;height:10.4mm;text-align:center;border:.3mm solid #CBD5E3;font-size:14pt;font-weight:500}
.gl{display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm}.gl div{display:flex;align-items:center;gap:4mm;font-size:15pt;letter-spacing:.8mm}.gl i{font-style:normal;font-size:23pt;letter-spacing:0;line-height:1.2}
.ln{border-bottom:.4mm solid #7C8AA0;height:9.5mm}.q{margin:2mm 0 4mm}.q span{display:inline-block;margin:1.4mm 9mm 0 0}.q span:before{content:"";display:inline-block;width:4mm;height:4mm;border:.5mm solid #0B1F3A;border-radius:50%;margin-right:2mm;vertical-align:-.5mm}
.draw{border:.6mm dashed var(--c);border-radius:6mm;height:72mm}.st{font-size:30pt;letter-spacing:4mm;color:#C3CCD9;text-align:center;line-height:1.3}
.cv{padding:20mm;background:linear-gradient(160deg,#FFF3D8,#DDF1FF);border:0;text-align:center}.cv h1{font-size:42pt;margin:8mm 0 3mm}.cv .e{font-size:54pt;line-height:1.5;margin:12mm 0}
.toc{display:grid;gap:2.6mm}.toc div{display:flex;gap:5mm;align-items:center;border-bottom:.3mm dashed #CBD5E3;padding-bottom:2mm}.toc i{font-style:normal;font-size:20pt;line-height:1.2}.toc span{margin-inline-start:auto}
.an{columns:2;column-gap:9mm;font-size:9.6pt;line-height:1.5}.an div{break-inside:avoid;margin-bottom:3.2mm}"""
core = lambda w: re.sub(r"^(der|die|das|ein|eine|einen) ", "", w).strip(" !?.…")
def ph(w, big=1): return f'<img src="{(PUB / w[4].lstrip("/")).as_uri()}" style="height:{17 * big}mm">' if w[4] else f"<i>{w[3]}</i>"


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


def kids(lv):
    global KCSS
    if lv == "A2": KCSS += ".dl{margin:1.2mm 0;font-size:11.4pt;line-height:1.4}.dl p{padding:1.3mm 4mm}.box{padding:3mm 5mm;margin-bottom:3.5mm}.q{margin:1mm 0 2.4mm}.q span{margin-top:.6mm}.draw{height:62mm}"
    U = [u for u in json.loads((LV / "paid" / "kids.json").read_text())["units"] if u["lv"] == lv]; no = 3; P, key = [], []
    def page(c, inner, cls=""):
        nonlocal no; no += 1; P.append(f'<section class="pg {cls}" style="--c:{c}">{inner}<div class="no">dabeideutsch.com · {no}</div></section>')
    for i, u in enumerate(U):
        rnd = random.Random(u["id"]); c = COL[i % len(COL)]; W = u["w"]; k = [f"<b>{i + 1}. {e(u['t']['de'])}</b>"]
        page(c, f'<div class="hd"><span class="e">{u["e"]}</span><div><span class="tag">Einheit {i + 1}</span><h1>{e(u["t"]["de"])}</h1><div class="ar" style="text-align:left;font-size:15pt">{e(u["t"]["ar"])}</div></div></div>'
            + '<h2>Wörter <span class="ar">الكلمات: انظر واسمعها في التطبيق وكرّرها</span></h2><div class="w">' + "".join(f'<div>{ph(w)}<b>{e(w[0])}</b><small class="ar">{e(w[1])}</small></div>' for w in W) + "</div>"
            + '<h2>Sätze <span class="ar">جمل مهمة</span></h2><div class="box">' + "".join(f'<div class="s"><b>{e(s[0])}</b><span class="ar">{e(s[1])}</span></div>' for s in u["s"]) + "</div>")
        page(c, f'<h2>Geschichte <span class="ar">القصة: اسمعها ثم مثّلها مع شخص من العائلة</span></h2><div class="box">' + "".join(f'<div class="dl {"B" if d[0] == "B" else ""}"><em>{e(d[0])}</em><p>{e(d[1])}<small class="ar" style="text-align:inherit">{e(d[2])}</small></p></div>' for d in u["d"]) + "</div>"
            + f'<h2>Die leichte Regel <span class="ar">القاعدة السهلة</span></h2><div class="box f ar">{e(u["g"]["ar"])}</div>'
            + '<h2>Was ist richtig? <span class="ar">اختر الإجابة الصحيحة</span></h2>' + "".join((lambda o: f'<div class="q"><b>{n + 1}. {e(q[0])}</b><br>' + "".join(f"<span>{e(x)}</span>" for x in o) + "</div>")(rnd.sample(q[1:], len(q) - 1)) for n, q in enumerate(u["q"])))
        k.append("Was ist richtig? " + " · ".join(f"{n + 1} {e(q[1])}" for n, q in enumerate(u["q"])))
        A = rnd.sample(W, 6); B = A[:]
        while any(a is b for a, b in zip(A, B)): rnd.shuffle(B)
        T = sorted(W, key=lambda w: len(w[0]))[:6]
        page(c, '<h2>Verbinde! <span class="ar">صِل كل صورة بكلمتها</span></h2><div class="m">' + "".join(f"<div><span>{ph(a, .6)}</span><u></u></div><div><u></u><b>{e(b[0])}</b></div>" for a, b in zip(A, B)) + '</div><div style="height:6mm"></div>'
            + '<h2>Schreib nach! <span class="ar">اكتب فوق الكلمة ثم اكتبها وحدك</span></h2><div class="tr">' + "".join(f'<div>{e(w[0])}</div><div class="bl">x</div>' for w in T) + "</div>")
        one = [core(w[0]) for w in W if re.fullmatch(r"[A-Za-zÄÖÜäöüß]{3,11}", core(w[0]))][:7]; one = list(dict.fromkeys(one))
        g, fw = search(one, rnd)
        gw = [w for w in W if len(core(w[0])) > 3][:6]
        page(c, f'<h2>Finde {len(fw)} Wörter! <span class="ar">ابحث عن الكلمات ← و ↓</span></h2><table class="ws">' + "".join("<tr>" + "".join(f"<td>{x}</td>" for x in r) + "</tr>" for r in g) + f'</table><p style="text-align:center;margin:3mm 0 6mm"><b>{" · ".join(fw)}</b></p>'
            + '<h2>Welche Buchstaben fehlen? <span class="ar">أكمل الحروف الناقصة</span></h2><div class="gl">' + "".join(f"<div>{ph(w, .6)}{e(gap(w[0], rnd))}</div>" for w in gw) + "</div>")
        k.append("Buchstaben: " + " · ".join(e(w[0]) for w in gw))
        S = []
        for s in u["s"]:
            t = s[0].rstrip(".!?").split(); m = t[:]
            for _ in range(20):
                rnd.shuffle(m)
                if m != t: break
            S.append(f'<b>{" / ".join(e(x) for x in m)} {s[0][-1]}</b><div class="ln"></div>')
        k.append("Sätze: " + " ".join(e(s[0]) for s in u["s"]))
        page(c, '<h2>Bau die Sätze! <span class="ar">رتّب الكلمات واكتب الجملة</span></h2><div class="box">' + '<div style="height:3mm"></div>'.join(S) + "</div>"
            + f'<h2>Male und schreib! <span class="ar">ارسم موضوع الوحدة واكتب عنه جملة</span></h2><div class="draw"></div><div class="ln" style="margin:3mm 0 5mm"></div>'
            + f'<h2>Familienaufgabe <span class="ar">مهمة البيت</span></h2><div class="box f ar">{e(u["m"]["ar"])}</div><div class="st">☆☆☆☆☆</div><p class="ar" style="font-size:10.5pt">لوّن نجمة لكل نشاط أنجزته. توقيع ولي الأمر: ……………………………</p>')
        key.append("<div>" + "<br>".join(k) + "</div>")
    logo = (PUB / "assets" / "logo.svg").as_uri(); part = 1 if lv == "A1" else 2
    cover = f'<section class="pg cv" style="--c:#F2A33A"><img class="logo" style="height:16mm" src="{logo}"><h1>Deutsch für Kinder {part}</h1><p class="ar" style="text-align:center;font-size:21pt;font-weight:600">الألمانية للأطفال · الجزء {"الأول" if part == 1 else "الثاني"}</p><div class="e">{"".join(u["e"] for u in U[:6])}<br>{"".join(u["e"] for u in U[6:])}</div><p style="font-size:17pt">Kurs- und Übungsbuch · {lv}</p><p class="ar" style="text-align:center;font-size:14pt">كلمات مصوّرة · قصص · ألعاب · تمارين مع الحلول<br>من 5 إلى 15 سنة</p><div class="box" style="margin:16mm 12mm 0;background:#fff;text-align:left;font-size:15pt">Mein Name: ……………………………………<br>Ich bin ………… Jahre alt.</div></section>'
    how = f'<section class="pg" style="--c:#2E9E6B"><h1 class="ar">كيف تستخدمون هذا الكتاب؟</h1><div class="box ar" style="margin-top:6mm;font-size:14pt;line-height:2">١. افتحوا الوحدة نفسها في التطبيق واسمعوا الكلمات والقصة بصوت ألماني.<br>٢. يكرّر الطفل كل كلمة بصوت عالٍ مع أداتها (der أو die أو das).<br>٣. يحلّ صفحات الألعاب والتمارين بالقلم الرصاص.<br>٤. ينجز مهمة البيت مع العائلة، ثم يلوّن النجوم ويوقّع ولي الأمر.<br>٥. وحدة واحدة في الأسبوع تكفي: عشر دقائق كل يوم أفضل من ساعة في نهاية الأسبوع.</div><div class="box f ar" style="font-size:13pt"><b>من 5 إلى 8 سنوات:</b> الكلمات والقصة والتوصيل والرسم، ويقرأ الكبير التعليمات.<br><b>من 9 إلى 15 سنة:</b> كل الصفحات، مع كتابة الجمل من الذاكرة.</div><p class="ar">الحلول في آخر الكتاب. الأصوات والألعاب والنطق في: <b>dabeideutsch.com/app</b></p><div class="no">dabeideutsch.com · 2</div></section>'
    toc = '<section class="pg" style="--c:#3B82C4"><h1 style="margin-bottom:6mm">Inhalt</h1><div class="toc">' + "".join(f'<div><i>{u["e"]}</i><b>{i + 1}. {e(u["t"]["de"])}</b><span class="ar">{e(u["t"]["ar"])}</span><b>{4 + 5 * i}</b></div>' for i, u in enumerate(U)) + f'<div><i>🔑</i><b>Lösungen</b><span class="ar">الحلول</span><b>{4 + 5 * len(U)}</b></div></div><div class="no">dabeideutsch.com · 3</div></section>'
    page("#7A5CC2", '<h1 style="margin-bottom:5mm">Lösungen</h1><div class="an">' + "".join(key[:6]) + "</div>"); page("#7A5CC2", '<h1 style="margin-bottom:5mm">Lösungen</h1><div class="an">' + "".join(key[6:]) + "</div>")
    P.append(f'<section class="pg cv" style="--c:#F2A33A;padding-top:45mm"><div class="e" style="margin:0">🏆</div><h1>Super gemacht!</h1><p style="font-size:17pt;line-height:2.3">……………………………………………<br>hat das Buch „Deutsch für Kinder {part}“ ({lv}) geschafft.</p><p class="ar" style="text-align:center;font-size:17pt;margin-top:6mm">أحسنت! أنهيت كتاب المستوى {lv} كاملًا.</p><p style="margin-top:24mm;font-size:13pt">Datum: ………………… &nbsp;&nbsp; Unterschrift: …………………………</p><img class="logo" style="margin-top:20mm" src="{logo}"></section>')
    pdf(f"kids-{lv.lower()}", f"Deutsch für Kinder {part} ({lv}) · dabei Deutsch", KCSS, cover + how + toc + "".join(P), LV / "paid" / f"kids-{lv.lower()}.pdf")


# ---------------------------------------------------------------- C1 course book
CCSS = """@page{size:A4;margin:17mm 17mm 18mm}@page c{margin:0}body{font-size:10.6pt;line-height:1.62}
.cover{page:c;width:210mm;height:297mm;background:linear-gradient(160deg,#0B1F3A,#173d68);color:#fff;padding:34mm 24mm;break-after:page}.cover h1{font-size:64pt;line-height:1;margin:44mm 0 6mm;color:#F2C879}.cover h2{color:#fff;font-size:25pt;margin:0 0 8mm}.cover p{font-size:14pt;line-height:1.9}
h2{font-size:16pt;margin:9mm 0 3mm;color:#0B1F3A;break-after:avoid;border-bottom:.5mm solid #E0A94A;padding-bottom:1mm}h3{font-size:12pt;margin:5mm 0 2mm;break-after:avoid}
.op{break-before:page;background:#0B1F3A;color:#fff;border-radius:5mm;padding:8mm;margin-bottom:5mm}.op h1{font-size:23pt;line-height:1.25;color:#fff}.op small{color:#F2C879;font-size:11pt;font-weight:600}.op ul{margin:4mm 0 0;padding-left:5mm}
p{margin:0 0 2.6mm}.tx p{text-align:justify;hyphens:auto}.tx p span{color:#8a5a00;font-weight:600;margin-right:2mm}table{width:100%;border-collapse:collapse;margin:2mm 0 4mm}td,th{border-bottom:.25mm solid #CBD5E3;padding:1.5mm 2mm;vertical-align:top;text-align:left}td.ar{text-align:right}tr{break-inside:avoid}
.bx{background:#F4F7FC;border-radius:3mm;padding:3.5mm 4.5mm;margin:2mm 0 4mm;break-inside:avoid}.bx.y{background:#FFF7E6}.q{break-inside:avoid;margin:0 0 3.2mm}.q div{margin-left:6mm}.no{color:#B42318;text-decoration:line-through}.ok{color:#11663b;font-weight:600}
.ln{border-bottom:.25mm solid #9AA8BC;height:8.2mm}.toc td{font-size:11pt;padding:1.7mm 2mm}.ck{list-style:none;padding:0}ul{margin:0 0 3mm;padding-left:5mm}a{color:inherit}"""


def c1():
    J = lambda f: json.loads((LV / "C1" / f"{f}.json").read_text())
    rd = J("reading"); lex = json.loads((LV / "common" / "reading.json").read_text())["lex"]; T, G, H, W, S = rd["texts"], J("grammar")["topics"], J("listening")["items"], J("writing")["tasks"], J("speaking")["units"]
    assert len(T) == len(G) == len(H) == len(W) == len(S) == 12, "the C1 book needs 12 of each"
    ab = "abcdefg"; B, sol = [], []; mc = lambda n, q, o: f'<div class="q"><b>{n}.</b> {e(q)}<div>' + "<br>".join(f"☐ {ab[i]}) {e(x)}" for i, x in enumerate(o)) + "</div></div>"
    def shuf(o, a, rnd):   # the platform mixes the options on screen, print has to do it here
        ix = list(range(len(o))); rnd.shuffle(ix); return [o[i] for i in ix], ix.index(a)
    for n, (t, g, h, w, s) in enumerate(zip(T, G, H, W, S), 1):
        rnd = random.Random(t["id"]); K = [f'<h3 id="s{n}">Kapitel {n}</h3>']; ls = lambda name, L: K.append(f"<p><b>{name}:</b> " + " · ".join(L) + "</p>")
        o = f'<div class="op" id="k{n}"><small>KAPITEL {n}</small><h1>{e(t["title"])}</h1><div class="ar" style="font-size:13pt;text-align:left">{e(t["ar"])}</div><ul><li>Grammatik: {e(g["de"])}</li><li>Hören: {e(h["t"])}</li><li>Sprechen: {e(s["title"])}</li><li>Schreiben: {e(w["exam"].split("·")[-1].strip())}</li></ul></div>'
        o += f'<h2>Lesen</h2><div class="tx">' + "".join(f"<p><span>{i}</span>{e(p)}</p>" for i, p in enumerate(t["paras"], 1)) + "</div>"
        voc = [[x[0] if re.match("(Adjektiv|Adverb|Verb|Partizip|Präposition|Konjunktion|Pronomen|Partikel|Ausdruck|Phrase)", x[1]) else x[1], *x[2:4]] for x in (lex[k] for k in t.get("voc") or [])]
        rows = [(x[0], x[1], x[2]) for x in t.get("ex") or []]
        o += "<h3>Wichtige Wendungen aus dem Text</h3><table>" + "".join(f'<tr><td><b>{e(a)}</b></td><td>{e(c)}</td><td class="ar">{e(b)}</td></tr>' for a, b, c in rows) + "</table>" + (vocab(voc) if voc else "")
        o += "<h3>Fragen zum Text</h3>"; A = []
        for i, q in enumerate(t["q"], 1):
            if q["t"] == "mc": op, a = shuf(q["o"], q["a"], rnd); o += mc(i, q["q"], op); A.append(f"{i} {ab[a]}")
            elif q["t"] == "rf": o += mc(i, q["q"], ["richtig", "falsch"]); A.append(f"{i} {'richtig' if q['a'] == 0 else 'falsch'}")
            else:
                op = q["o"][:]; rnd.shuffle(op); o += mc(i, "Ordnen Sie die Überschriften in der Reihenfolge des Textes.", op); A.append(f"{i} " + "–".join(ab[op.index(x)] for x in q["o"]))
        ls("Lesen", A)
        o += f'<h2>Grammatik: {e(g["de"])}</h2><div class="bx y ar">{e(g["r"]["ar"])}</div><p>{e(g["r"]["en"])}</p><table>' + "".join("<tr>" + "".join(f"<td>{e(x)}</td>" for x in f) + "</tr>" for f in g["f"]) + "</table><h3>Häufige Fehler</h3><table>" + "".join(f'<tr><td><span class="no">{e(x[0])}</span><br><span class="ok">{e(x[1])}</span></td><td class="ar">{e(x[2])}</td></tr>' for x in g["x"]) + "</table><h3>Übungen</h3>"
        A = []
        for i, q in enumerate(g["q"], 1): op, a = shuf(q["o"], q["a"], rnd); o += mc(i, q["q"], op); A.append(f"{i} {ab[a]}")
        ls("Grammatik", A)
        o += f'<h2>Hören: {e(h["t"])}</h2><div class="bx"><p>{e(h["sit"]["de"])}</p><div class="ar">{e(h["pre"]["ar"])}</div><p style="margin:2mm 0 0">🎧 Den Ton hören Sie in der App: Lernen › C1 › Hören. Der Text steht im Anhang.</p></div><table>' + "".join(f'<tr><td><b>{e(x[0])}</b></td><td>{e(x[2])}</td><td class="ar">{e(x[1])}</td></tr>' for x in h["words"]) + "</table>"
        A = []
        for i, q in enumerate(h["q"], 1): op, a = shuf(q[1], q[2], rnd); o += mc(i, q[0], op); A.append(f"{i} {ab[a]}")
        ls("Hören", A)
        o += f'<h2>Sprechen: {e(s["title"])}</h2><p><b>{e(s["exam"])}</b></p><p>{e(s["t"]["de"])}</p><div class="bx ar">{e(s["t"]["ar"])}</div><p><b>So bereiten Sie sich vor:</b> {" → ".join(e(x) for x in s["prep"])}</p><table>' + "".join(f'<tr><td><b>{e(x[0])}</b></td><td>{e(x[2])}</td><td class="ar">{e(x[1])}</td></tr>' for x in s["phr"]) + "</table><ul class=ck>" + "".join(f"<li>☐ {e(x)}</li>" for x in s["check"]) + "</ul>"
        o += f'<h2>Schreiben</h2><p><b>{e(w["exam"])}</b> · {w["min"]} Minuten · {w["words"][0]}–{w["words"][1]} Wörter</p><p>{e(w["t"])}</p><ul>' + "".join(f"<li>{e(x)}</li>" for x in w["points"]) + f'</ul><div class="bx ar">{e(w["ar"])}</div><h3>Redemittel</h3><ul>' + "".join(f"<li>{e(x)}</li>" for x in w["red"]) + "</ul>" + '<div class="ln"></div>' * 14 + "<h3>Kontrollieren Sie Ihren Text</h3><ul class=ck>" + "".join(f"<li>☐ {e(x)}</li>" for x in w["check"]) + "</ul>"
        B.append(o); sol.append("".join(K))
    app = '<div class="op" id="loes"><small>ANHANG 1</small><h1>Lösungen</h1></div>' + "".join(sol)
    app += '<div class="op" id="hoer"><small>ANHANG 2</small><h1>Hörtexte</h1></div>' + "".join(f"<h3>{i}. {e(h['t'])}</h3>" + "".join(f"<p><b>{e(h['who'].get(l[0], l[0]))}:</b> {e(l[1])}</p>" for l in h["lines"]) for i, h in enumerate(H, 1))
    app += '<div class="op" id="mst"><small>ANHANG 3</small><h1>Mustertexte zum Schreiben</h1></div>' + "".join(f"<h3>{i}. {e(w['exam'].split('·')[-1].strip())}</h3>" + "".join(f"<p>{e(x)}</p>" for x in w["model"].split("\n") if x) for i, w in enumerate(W, 1))
    app += '<div class="op" id="mus"><small>ANHANG 4</small><h1>Musterdialoge zum Sprechen</h1></div>' + "".join(f"<h3>{i}. {e(s['title'])}</h3>" + "".join(f"<p><b>{e(s['who'].get(l[0], l[0]))}:</b> {e(l[1])}</p>" for l in s["lines"]) for i, s in enumerate(S, 1))
    toc = '<h1 style="font-size:24pt">Inhalt</h1><table class="toc">' + "".join(f'<tr><td><a href="#k{i}"><b>{i}</b></a></td><td><a href="#k{i}"><b>{e(t["title"])}</b><br>{e(g["de"])}</a></td><td class="ar">{e(t["ar"])}</td></tr>' for i, (t, g) in enumerate(zip(T, G), 1)) + "".join(f'<tr><td></td><td><a href="#{a}"><b>{b}</b></a></td><td class="ar">{c}</td></tr>' for a, b, c in (("loes", "Lösungen", "الحلول"), ("hoer", "Hörtexte", "نصوص الاستماع"), ("mst", "Mustertexte", "نماذج الكتابة"), ("mus", "Musterdialoge", "نماذج المحادثة"))) + "</table>"
    cover = f'<div class="cover"><img src="{(PUB / "assets" / "logo-dark.svg").as_uri()}" style="height:15mm"><h1>C1</h1><h2>Kurs- und Übungsbuch</h2><p>12 Kapitel · Lesen, Hören, Schreiben, Sprechen, Grammatik<br>Aufgaben im Format Goethe und telc C1<br>Mit Lösungen, Hörtexten und Mustertexten</p><p class="ar" style="text-align:left">كتاب المستوى C1 كاملًا: 12 وحدة مع الشرح بالعربية والحلول</p></div>'
    pdf("book-c1", "C1 Kurs- und Übungsbuch · dabei Deutsch", CCSS, cover + toc + "".join(B) + app, LV / "C1" / "book-c1.pdf", '<div style="width:100%;text-align:center;font-size:8px;color:#4b5568">dabeideutsch.com · <span class="pageNumber"></span></div>')


def vocab(voc):
    r = lambda v: (v if isinstance(v, (list, tuple)) else [v.get("de") or v.get("w"), v.get("ar"), v.get("en")])
    return "<h3>Wortschatz</h3><table>" + "".join(f'<tr><td><b>{e(x[0])}</b></td><td>{e(x[2])}</td><td class="ar">{e(x[1])}</td></tr>' for x in map(r, voc)) + "</table>"


for n in sys.argv[1:] or ["kids-a1", "kids-a2", "c1"]:
    {"kids-a1": lambda: kids("A1"), "kids-a2": lambda: kids("A2"), "c1": c1}[n]()
