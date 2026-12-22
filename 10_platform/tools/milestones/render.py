"""One document model, two editions: PDF (HTML printed with Chromium) and an editable Word file (python-docx).
A document is a list of blocks (tuples), text uses a small markup: **bold**, {{German}}, [[label|url]], "\\n" = the
second language under the first one (Arabic + English edition)."""
import html, os, re, subprocess, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; PUB = R / "public"; F = PUB / "assets" / "fonts"
NAVY, GOLD, RED, INK = "1E2A44", "F2B705", "D7263D", "22304A"
TOK = re.compile(r"\*\*(.+?)\*\*|\{\{(.+?)\}\}|\[\[(.+?)\|(\S+?)\]\]|⟦(.+?)⟧")
def toks(t):
    out, p = [], 0
    for m in TOK.finditer(t):
        if m.start() > p: out.append((t[p:m.start()], "", ""))
        out.append((m[1], "b", "") if m[1] else (m[2], "de", "") if m[2] else (m[3], "a", m[4]) if m[3] else (m[5], "i", "")); p = m.end()
    if p < len(t): out.append((t[p:], "", ""))
    return out
E = lambda s: html.escape(str(s), quote=True)
def inl(t):
    r = []
    for x, k, u in toks(str(t)):
        r.append(f"<b>{E(x)}</b>" if k == "b" else f'<bdi lang="de" dir="ltr">{E(x)}</bdi>' if k == "de" else f"<bdi>{E(x)}</bdi>" if k == "i" else f'<a href="{E(u)}"><bdi>{E(x)}</bdi></a>' if k == "a" else E(x))
    return "".join(r)
def H(t):
    a, *b = str(t).split("\n"); return inl(a) + "".join(f'<span class="l2" dir="ltr">{inl(x)}</span>' for x in b)

font = lambda fam, w, f: "".join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('{(F / (f + s + '.woff2')).as_uri()}');unicode-range:{u}}}"
    for s, u in (("-latin", "U+0000-00FF,U+2000-206F,U+20AC,U+2190-21FF"), ("-latin-ext", "U+0100-02FF"), ("-arabic", "U+0600-06FF,U+FE70-FEFF")) if (F / (f + s + ".woff2")).exists())
CSS = "".join(font("Plex", w, f"IBMPlexSansArabic-{w}") for w in (400, 500, 600, 700)) + """
@page{size:A4;margin:15mm 14mm 16mm}@page:first{margin:0}*{box-sizing:border-box}
body{margin:0;font:400 10.4pt/1.55 Plex,'Noto Color Emoji',sans-serif;color:#22304A;-webkit-print-color-adjust:exact}a{color:#0B5CAD;text-decoration:none;font-weight:500}
.l2{display:block;color:#5A667C;font-size:.86em;text-align:left;line-height:1.4}[dir=ltr] .l2{text-align:left}
.cv{width:210mm;height:297mm;position:relative;color:#fff;background:#1E2A44;overflow:hidden;break-after:page}.cv .ph{position:absolute;inset:0 0 118mm 0;background-size:cover;background-position:center 30%}.cv .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,42,68,.15) 40%,#1E2A44)}
.cv .lg{position:absolute;top:13mm;inset-inline-start:14mm;background:#fff;border-radius:5mm;padding:3mm 5mm;height:20mm}.cv .lg img{height:14mm;display:block}.cv .tx{position:absolute;bottom:20mm;left:16mm;right:16mm}
.cv .bd{display:inline-block;background:#F2B705;color:#1E2A44;font-weight:700;border-radius:99px;padding:1mm 5mm;font-size:11pt}.cv h1{font-size:33pt;line-height:1.22;margin:5mm 0 2mm;font-weight:700}.cv .s{font-size:13.5pt;opacity:.94}.cv .l2{color:#C9D3E6}
.fa{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-top:7mm}.fa div{border:.4mm solid #4B5B7E;border-radius:4mm;padding:2.5mm 3mm}.fa b{display:block;font-size:17pt;color:#F2B705;line-height:1.25}.fa .l2{text-align:start}.cv .ft{position:absolute;bottom:9mm;left:16mm;right:16mm;font-size:9.5pt;color:#B9C4DA}
[dir=rtl] b::after,[dir=rtl] bdi::after,[dir=rtl] a::after{content:"\\200f"}table{break-inside:avoid}table.lg{break-inside:auto}tr{break-inside:avoid}h2,h3{break-inside:avoid;break-after:avoid}h2{font-size:19pt;line-height:1.3;margin:9mm 0 4mm;color:#1E2A44;break-after:avoid;border-inline-start:2mm solid #F2B705;padding-inline-start:4mm}h2.br{break-before:page;margin-top:0}h3{font-size:13pt;margin:6mm 0 2mm;color:#1E2A44;break-after:avoid}p{margin:0 0 3mm}
ul{margin:0 0 4mm;padding-inline-start:6mm}li{margin:1mm 0}li::marker{color:#D9A300}
table{border-collapse:separate;border-spacing:0;width:100%;margin:0 0 5mm;font-size:9.6pt;line-height:1.45}th{background:#1E2A44;color:#fff;text-align:start;padding:2mm 2.6mm;font-weight:600}th .l2{color:#C9D3E6}td{padding:1.8mm 2.6mm;border-bottom:.25mm solid #D9E0EB;vertical-align:top}tr{break-inside:avoid}tr:nth-child(even) td{background:#F7F9FC}
.nt{background:#FFF8E1;border:.4mm solid #F2D67A;border-radius:3mm;padding:3mm 4mm;margin:0 0 5mm;break-inside:avoid}
.st{display:flex;gap:4mm;margin:0 0 3mm;break-inside:avoid}.st>i{font-style:normal;flex:0 0 9mm;height:9mm;border-radius:50%;background:#1E2A44;color:#F2B705;font-weight:700;display:grid;place-items:center}.st b{display:block}
.im{margin:0 0 5mm;text-align:center;break-inside:avoid}.im img{max-width:100%;max-height:205mm;border-radius:2.5mm;border:.3mm solid #D5DDE9}.im figcaption{font-size:9pt;color:#5A667C;margin-top:1.5mm}
.sh{break-inside:avoid;margin:0 0 7mm}.sh p{margin:0 0 2.5mm}.sh>img{display:block;margin:0 auto 2.5mm;max-width:100%;max-height:88mm;border-radius:2.5mm;border:.3mm solid #B9C5D8}.nn{display:grid;grid-template-columns:1fr 1fr;gap:1.2mm 6mm;font-size:9.6pt;line-height:1.4}.nn>div{display:flex;gap:2mm}.nn i{font-style:normal;flex:0 0 5.4mm;height:5.4mm;border-radius:50%;background:#D7263D;color:#fff;font-weight:700;font-size:8.6pt;display:grid;place-items:center}
.ph3{display:grid;gap:3mm;margin:0 0 5mm;break-inside:avoid}.ph3 i{display:block;height:42mm;border-radius:3mm;background-size:cover;background-position:center}
.wk{break-before:page;margin-bottom:5mm}.wk .hd{display:grid;grid-template-columns:1fr 46mm;border-radius:4mm;overflow:hidden;background:#1E2A44;color:#fff;margin-bottom:3mm;break-inside:avoid;break-after:avoid}.wk .hd>div{padding:4mm 5mm}.wk .hd i{background-size:cover;background-position:center;min-height:36mm}.wk .no{color:#F2B705;font-weight:700;font-size:16pt;line-height:1.3}.wk .hd .l2{color:#C9D3E6}.wk .lv{font-size:9.5pt;color:#C9D3E6}.wk .go{font-size:11pt;margin-top:1mm}
.d{display:grid;grid-template-columns:27mm 1fr;border:.3mm solid #D9E0EB;border-radius:3mm;margin-bottom:2.2mm;break-inside:avoid;overflow:hidden}.d>div:first-child{background:#F1F4F9;padding:2.2mm 3mm;font-weight:600;color:#1E2A44}.d small{display:block;font-weight:400;color:#5A667C;font-size:8.6pt}.d>div:last-child{padding:1.6mm 3mm}
.t{padding:.7mm 0;padding-inline-start:6mm;position:relative}.t:before{content:"";position:absolute;inset-inline-start:0;top:1.9mm;width:3.2mm;height:3.2mm;border:.35mm solid #7C8AA0;border-radius:.8mm}.t .l2{display:inline;margin:0 1.5mm}.d.live>div:first-child{background:#FFF1C4}.d.test{border-color:#D7263D}.d.test>div:first-child{background:#FCE9EC;color:#A3172B}
.ms{border:.5mm solid #F2B705;background:#FFFBEE;border-radius:3mm;padding:2.6mm 4mm;break-inside:avoid;font-weight:500}.dn{display:flex;justify-content:space-between;margin-top:2mm;font-size:9pt;color:#5A667C}
.gd{break-before:page}"""
JS = """const {chromium}=require('playwright'),fs=require('fs');(async()=>{const J=JSON.parse(fs.readFileSync(process.argv[2])),b=await chromium.launch();
const one=async j=>{const p=await b.newPage();await p.goto(j.src);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>{const mm=document.createElement('div');mm.style.cssText='position:absolute;height:265mm';document.body.append(mm);const H=mm.offsetHeight;mm.remove();document.body.style.width='182mm';for(const w of document.querySelectorAll('.wk')){let h=w.offsetHeight,z=1;while(h>H&&z>.8){z-=.02;w.style.zoom=z;h=w.getBoundingClientRect().height}if(h>H)w.style.zoom=h>H*1.12?1:z}document.body.style.width=''});const bad=await p.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).length);if(bad)console.log('MISSING IMG',bad,j.out);
await p.pdf({path:j.out,preferCSSPageSize:true,printBackground:true,outline:true,tagged:true,displayHeaderFooter:true,headerTemplate:'<i></i>',footerTemplate:j.foot});await p.close()};
let i=0;await Promise.all([0,1,2].map(async()=>{while(i<J.length)await one(J[i++])}));await b.close()})().catch(e=>{console.error(e);process.exit(1)})"""
IM = lambda p: Path(p) if Path(p).is_absolute() and Path(p).exists() else PUB / str(p).lstrip("/")

U = lambda p, w: Path(jpg(p, w)).as_uri()
def to_html(doc, lang, title):
    rtl = lang in ("ar", "mix"); o = []
    for b in doc:
        k = b[0]
        if k == "cover":
            c = b[1]; o.append(f'<section class="cv"><div class="ph" style="background-image:url({U(c["img"], 1400)})"></div><div class="lg"><img src="{(PUB / "assets/logo.svg").as_uri()}"></div><div class="tx"><span class="bd">{inl(c["badge"].replace(chr(10), " · "))}</span><h1>{H(c["title"])}</h1><div class="s">{H(c["sub"])}</div><div class="fa">' + "".join(f"<div><b><bdi>{E(x)}</bdi></b>{H(y)}</div>" for x, y in c["facts"]) + '</div></div><div class="ft" dir="ltr">dabeideutsch.com · books.dabeideutsch.com</div></section>')
        elif k == "h1": o.append(f'<h2 class="{"br" if len(b) > 2 and b[2] else ""}">{H(b[1])}</h2>')
        elif k == "h2": o.append(f"<h3>{H(b[1])}</h3>")
        elif k == "p": o.append(f"<p>{H(b[1])}</p>")
        elif k == "note": o.append(f'<div class="nt">{H(b[1])}</div>')
        elif k == "ul": o.append("<ul>" + "".join(f"<li>{H(x)}</li>" for x in b[1]) + "</ul>")
        elif k == "steps": o.append("".join(f'<div class="st"><i>{n}</i><div><b>{H(x)}</b>{H(y)}</div></div>' for n, (x, y) in enumerate(b[1], 1)))
        elif k == "table":
            w = b[3] if len(b) > 3 else None
            o.append(f'<table{" class=lg" if len(b[2]) > 9 else ""}>' + (f"<colgroup>{''.join(f'<col style=width:{x}%>' for x in w)}</colgroup>" if w else "") + "<thead><tr>" + "".join(f"<th>{H(x)}</th>" for x in b[1]) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{H(x)}</td>" for x in r) + "</tr>" for r in b[2]) + "</tbody></table>")
        elif k == "img": o.append(f'<figure class="im"><img src="{U(b[1], 1500)}"{f" style=max-height:{b[3]}mm" if len(b) > 3 else ""}>' + (f"<figcaption>{H(b[2])}</figcaption>" if len(b) > 2 and b[2] else "") + "</figure>")
        elif k == "shot":   # one screen: title, purpose, numbered picture, what each number is
            x = b[1]; o.append(f'<section class="sh"><h3>{H(x["t"])}</h3><p>{H(x["p"])}</p><img src="{U(x["img"], 1500)}">' + (f'<div class="nn">' + "".join(f"<div><i>{n}</i><span>{H(y)}</span></div>" for n, y in enumerate(x["n"], 1)) + "</div>" if x["n"] else "") + "</section>")
        elif k == "photos": o.append(f'<div class="ph3" style="grid-template-columns:repeat({len(b[1])},1fr)">' + "".join(f'<i style="background-image:url({U(x, 700)})"></i>' for x in b[1]) + "</div>")
        elif k == "pb": o.append('<div class="gd"></div>')
        elif k == "week":
            w = b[1]; o.append(f'<section class="wk"><div class="hd"><div><div class="no">{H(w["no"])}</div><div class="lv">{H(w["lv"])}</div>' + "".join(f'<div class="go">{H(g)}</div>' for g in w["goals"]) + f'</div><i style="background-image:url({U(w["img"], 520)})"></i></div>')
            for d in w["days"]:
                o.append(f'<div class="d {d.get("c", "")}"><div>{H(d["d"])}<small>{H(d["m"])}</small></div><div>' + "".join(f'<div class="t">{H(t)}</div>' for t in d["t"]) + "</div></div>")
            o.append(f'<div class="ms">{H(w["ms"])}<div class="dn"><span>{H(w["done"][0])}</span><span>{H(w["done"][1])}</span></div></div></section>')
    return f'<!doctype html><html lang="{"ar" if rtl else lang}" dir="{"rtl" if rtl else "ltr"}"><head><meta charset="utf-8"><title>{E(title)}</title><style>{CSS}</style></head><body>{"".join(o)}</body></html>'

def pdfs(jobs):
    """jobs: (doc, lang, title, out)"""
    import json
    with tempfile.TemporaryDirectory() as t:
        J = []
        for n, (doc, lang, title, out) in enumerate(jobs):
            h = Path(t) / f"{n}.html"; h.write_text(to_html(doc, lang, title), encoding="utf-8")
            J.append({"src": h.as_uri(), "out": str(out), "foot": f'<div style="width:100%;font-size:7.5px;color:#7C8AA0;padding:0 14mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>dabei Deutsch · dabeideutsch.com</span><span dir="ltr"><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'})
        (Path(t) / "j.json").write_text(json.dumps(J)); (Path(t) / "p.js").write_text(JS)
        subprocess.run(["node", str(Path(t) / "p.js"), str(Path(t) / "j.json")], check=True, env={**os.environ, "NODE_PATH": subprocess.check_output(["npm", "root", "-g"], text=True).strip()})

# ------------------------------------------------------------------ Word
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor
from PIL import Image
ARB = re.compile(r"[\u0600-\u06ff]"); EMO = re.compile("([\U0001F300-\U0001FAFF\u2705\u2B50\u2611\u2610\uFE0F]+)"); SPL = re.compile(r"([\u0600-\u06ff][\u0600-\u06ff\s\u200e\u200f،؛؟.:!()«»٪\-–0-9]*)")
CACHE = Path(tempfile.gettempdir()) / "ms_img"; CACHE.mkdir(exist_ok=True)
def jpg(p, w=1100, crop=None):
    p = IM(p); out = CACHE / (re.sub(r"\W+", "_", str(p)) + f"_{w}_{crop}_{int(p.stat().st_mtime)}.jpg")
    if not out.exists():
        im = Image.open(p).convert("RGBA"); bg = Image.new("RGBA", im.size, "white"); bg.alpha_composite(im); im = bg.convert("RGB")
        if crop:
            h = int(im.width / crop)
            if h < im.height: y = int((im.height - h) * .3); im = im.crop((0, y, im.width, y + h))
        if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        tmp = str(out) + f".{os.getpid()}"; im.save(tmp, "JPEG", quality=84); os.replace(tmp, out)
    return str(out)
_logo = None
def logo():
    global _logo
    if not _logo:
        _logo = CACHE / "logo.png"
        if not _logo.exists():
            js = CACHE / "l.js"; js.write_text(f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch(),p=await b.newPage({{viewport:{{width:540,height:140}},deviceScaleFactor:3}});await p.goto('{(PUB / 'assets/logo.svg').as_uri()}');await p.screenshot({{path:'{_logo}'}});await b.close()}})()")
            subprocess.run(["node", str(js)], check=True, env={**os.environ, "NODE_PATH": subprocess.check_output(["npm", "root", "-g"], text=True).strip()})
    return str(_logo)

class W:
    def __init__(s, lang, title):
        s.rtl = lang in ("ar", "mix"); d = s.d = Document(); sec = d.sections[0]
        sec.page_width, sec.page_height = Mm(210), Mm(297); sec.left_margin = sec.right_margin = Mm(16); sec.top_margin = Mm(18); sec.bottom_margin = Mm(16)
        d.core_properties.title = title; d.core_properties.author = "dabei Deutsch"
        for n, sz, col in (("Normal", 10.5, INK), ("Heading 1", 20, NAVY), ("Heading 2", 15, NAVY), ("Heading 3", 12.5, NAVY)):
            st = d.styles[n]; st.font.size = Pt(sz); st.font.color.rgb = RGBColor.from_string(col); st.font.name = "Arial"; st.font.bold = n != "Normal"
            f = st.element.get_or_add_rPr().get_or_add_rFonts()
            for a in ("ascii", "hAnsi", "cs", "eastAsia"): f.set(qn("w:" + a), "Arial")
            for a in ("asciiTheme", "hAnsiTheme", "cstheme", "eastAsiaTheme"): f.attrib.pop(qn("w:" + a), None)
            c = OxmlElement("w:szCs"); c.set(qn("w:val"), str(int(sz * 2))); st.element.rPr.append(c)
            st.paragraph_format.space_after = Pt(5); st.paragraph_format.space_before = Pt(0 if n == "Normal" else 10)
        h = sec.header.paragraphs[0]; s.fmt(h); h.add_run().add_picture(logo(), height=Mm(9))
        f = sec.footer.paragraphs[0]; f.alignment = WD_ALIGN_PARAGRAPH.CENTER; r = f.add_run("dabeideutsch.com · "); s.sz(r, 8); s.field(f, "PAGE")
    def sz(s, r, pt):
        r.font.size = Pt(pt); c = OxmlElement("w:szCs"); c.set(qn("w:val"), str(int(pt * 2))); r._r.get_or_add_rPr().append(c)
    def field(s, p, code):
        r = p.add_run(); s.sz(r, 8)
        for t, x in (("begin", None), (None, code), ("end", None)):
            if t: e = OxmlElement("w:fldChar"); e.set(qn("w:fldCharType"), t)
            else: e = OxmlElement("w:instrText"); e.set(qn("xml:space"), "preserve"); e.text = x
            r._r.append(e)
    def fmt(s, p, rtl=None):
        if s.rtl if rtl is None else rtl:
            pr = p._p.get_or_add_pPr(); e = OxmlElement("w:bidi"); pr.append(e)
        return p
    def run(s, p, text, size=None, color=None, bold=None, url=None):
        for part in [y for x in EMO.split(text) for y in ([x] if EMO.match(x) else SPL.split(x))]:
            if not part: continue
            r = p.add_run(part); rp = r._r.get_or_add_rPr()
            if bold: r.font.bold = True; rp.append(OxmlElement("w:bCs"))
            if color or url: r.font.color.rgb = RGBColor.from_string("0B5CAD" if url else color)
            if size: s.sz(r, size)
            if EMO.match(part): r.font.name = "Segoe UI Emoji"; continue
            if ARB.search(part): rp.append(OxmlElement("w:rtl"))
            if url:
                r.font.underline = True; h = OxmlElement("w:hyperlink"); h.set(qn("r:id"), p.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)); p._p.append(h); h.append(r._r)
    def iso(s, x, k, latin=False):   # keeps "?" and "." of a German or English part on its own side in a right-to-left line
        if not s.rtl: return x
        if (latin or k in ("i", "a", "de")) and not ARB.search(x): x = f"\u200e{x}\u200e"
        return x + ("\u200f" if k in ("i", "a", "de", "b") and not latin else "")
    def rich(s, p, t, size=None, color=None, bold=False):
        s.fmt(p); a, *b = str(t).replace("🎯", "◆").split("\n")
        for x, k, u in toks(a): s.run(p, s.iso(x, k), size, color, bold or k == "b", u or None)
        for ln in b:
            p.add_run().add_break()
            for x, k, u in toks(ln): s.run(p, s.iso(x, k, not ARB.search(ln)), (size or 10.5) * .86, color if color == "FFFFFF" else "5A667C", k == "b", u or None)
        return p
    def shade(s, c, col):
        e = OxmlElement("w:shd"); e.set(qn("w:val"), "clear"); e.set(qn("w:color"), "auto"); e.set(qn("w:fill"), col); c._tc.get_or_add_tcPr().append(e)
    def table(s, cols, widths, border="D9E0EB"):
        t = s.d.add_table(rows=0, cols=cols); t.autofit = False; pr = t._tbl.tblPr
        if s.rtl: pr.append(OxmlElement("w:bidiVisual"))
        b = OxmlElement("w:tblBorders")
        for n in ("top", "left", "bottom", "right", "insideH", "insideV"):
            e = OxmlElement("w:" + n); e.set(qn("w:val"), "single"); e.set(qn("w:sz"), "4"); e.set(qn("w:color"), border); b.append(e)
        pr.append(b); t._w = [178 * x / sum(widths) for x in widths]; 
        for c, w in zip(t.columns, t._w): c.width = Mm(w)
        return t
    def row(s, t, head=False):
        r = t.add_row(); tp = r._tr.get_or_add_trPr(); tp.append(OxmlElement("w:cantSplit"))
        if head: tp.append(OxmlElement("w:tblHeader"))
        for c, w in zip(r.cells, t._w): c.width = Mm(w); c.paragraphs[0].paragraph_format.space_after = Pt(2)
        return r.cells
    def gap(s): p = s.d.add_paragraph(); p.paragraph_format.space_after = Pt(2); p.paragraph_format.line_spacing = Pt(6)
    def save(s, out): s.d.save(out)

def docx(doc, lang, title, out):
    w = W(lang, title); d = w.d
    for b in doc:
        k = b[0]
        if k == "cover":
            c = b[1]; d.add_picture(jpg(c["img"], 1400, 1.55), width=Mm(178)); w.rich(d.add_paragraph(), c["badge"].split("\n")[0], 12, "A77C00", True); w.rich(d.add_paragraph(style="Heading 1"), c["title"], 28); w.rich(d.add_paragraph(), c["sub"], 13)
            t = w.table(4, [1] * 4, GOLD); cs = w.row(t)
            for x, (n, y) in zip(cs, c["facts"]): w.rich(x.paragraphs[0], n, 17, NAVY, True); w.rich(x.add_paragraph(), y, 9.5)
            d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
        elif k in ("h1", "h2"):
            p = w.rich(d.add_paragraph(style="Heading 1" if k == "h1" else "Heading 3"), b[1], 18 if k == "h1" else 12.5); p.paragraph_format.page_break_before = bool(len(b) > 2 and b[2])
        elif k == "p": w.rich(d.add_paragraph(), b[1])
        elif k == "note":
            t = w.table(1, [1], "F2D67A"); c = w.row(t)[0]; w.shade(c, "FFF8E1"); w.rich(c.paragraphs[0], b[1]); w.gap()
        elif k == "ul":
            for x in b[1]: w.rich(d.add_paragraph(style="List Bullet"), x)
        elif k == "steps":
            t = w.table(2, [1, 13])
            for n, (x, y) in enumerate(b[1], 1):
                c = w.row(t); w.shade(c[0], NAVY); w.rich(c[0].paragraphs[0], str(n), 13, GOLD, True); w.rich(c[1].paragraphs[0], x, None, None, True); w.rich(c[1].add_paragraph(), y)
            w.gap()
        elif k == "table":
            t = w.table(len(b[1]), b[3] if len(b) > 3 else [1] * len(b[1])); 
            for c, x in zip(w.row(t, True), b[1]): w.shade(c, NAVY); w.rich(c.paragraphs[0], x, 9.5, "FFFFFF", True)
            for r in b[2]:
                for c, x in zip(w.row(t), r): w.rich(c.paragraphs[0], x, 9.5)
            w.gap()
        elif k == "img":
            f = jpg(b[1], 1500); im = Image.open(f); mh = min(b[3], 190) if len(b) > 3 else 190; wd = min(178, mh * im.width / im.height); d.add_picture(f, width=Mm(wd)); d.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
            if len(b) > 2 and b[2]: p = w.rich(d.add_paragraph(), b[2], 9, "5A667C"); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        elif k == "shot":
            x = b[1]; q = [w.rich(d.add_paragraph(style="Heading 3"), x["t"], 12.5), w.rich(d.add_paragraph(), x["p"])]; d.add_picture(jpg(x["img"], 1500), width=Mm(132)); d.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER; q.append(d.paragraphs[-1])
            for z in q: z.paragraph_format.keep_with_next = bool(x["n"]) or z is not q[-1]
            if x["n"]:
                t = w.table(2, [1, 17], "FFFFFF")
                for n, y in enumerate(x["n"], 1): c = w.row(t); w.rich(c[0].paragraphs[0], str(n), 11, "D7263D", True); w.rich(c[1].paragraphs[0], y, 9.8)
            w.gap()
        elif k == "photos":
            t = w.table(len(b[1]), [1] * len(b[1]), "FFFFFF")
            for c, x in zip(w.row(t), b[1]): c.paragraphs[0].add_run().add_picture(jpg(x, 700, 1.4), width=Mm(178 / len(b[1]) - 5))
        elif k == "pb": d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
        elif k == "week":
            x = b[1]; p = w.rich(d.add_paragraph(style="Heading 2"), x["no"], 16); p.paragraph_format.page_break_before = True
            t = w.table(2, [13, 5], NAVY); c = w.row(t); w.shade(c[0], NAVY); w.rich(c[0].paragraphs[0], x["lv"], 9.5, "FFFFFF")
            for g in x["goals"]: w.rich(c[0].add_paragraph(), g, 11, "FFFFFF", True)
            c[1].paragraphs[0].add_run().add_picture(jpg(x["img"], 520, 1.4), width=Mm(44)); w.gap()
            t = w.table(2, [3, 15])
            for y in x["days"]:
                c = w.row(t); w.shade(c[0], {"live": "FFF1C4", "test": "FCE9EC"}.get(y.get("c"), "F1F4F9")); w.rich(c[0].paragraphs[0], y["d"], 10, NAVY, True); w.rich(c[0].add_paragraph(), y["m"], 8.5, "5A667C")
                for n, q in enumerate(y["t"]):
                    p = c[1].paragraphs[0] if not n else c[1].add_paragraph(); p.paragraph_format.space_after = Pt(1); w.rich(p, "☐ " + q, 9.8)
            w.gap(); t = w.table(1, [1], GOLD); c = w.row(t)[0]; w.shade(c, "FFFBEE"); w.rich(c.paragraphs[0], x["ms"], 10.5, None, True); w.rich(c.add_paragraph(), "   ·   ".join(z.split("\n")[0] for z in x["done"]), 9, "5A667C")
    w.save(out)
