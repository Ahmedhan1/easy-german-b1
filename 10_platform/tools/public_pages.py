#!/usr/bin/env python3
"""Open pages for search engines and assistants: plain static HTML, readable without JavaScript, never through the Worker
(they are not in public/_routes.json, so visits cost no Functions requests; tests/bots.js checks it).

  content/seo/grammar_1.txt, grammar_2.txt + public/learn/grammar.json  ->  /grammar/, /grammar/<topic>/, /en/grammar/…
  content/seo/pages_ar.txt, pages_en.txt (exams, comparison, Gulf, about, questions, placement test)  ->  /<slug>/, /en/<slug>/
  content/seo/home.txt  ->  /en/ and /de/ (the home page as static text)
  the same content as plain text for bots  ->  /bots/*.md, listed in /llms.txt

  python3 tools/public_pages.py && python3 tools/stamp_assets.py && python3 tools/sitemap_images.py
"""
import html, json, os, re, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PUB, SEO = os.path.join(ROOT, "public"), os.path.join(ROOT, "content", "seo")
D, DATE = "https://dabeideutsch.com", "2026-12-24"
e = html.escape
LV = {"A1": "#2F7A27", "A2": "#2160A8", "B1": "#6A44A6", "B2": "#A33B1F", "C1": "#7A5A14"}
IMG = {"exam": "l-b1-uni-sprechstunde", "exam/goethe-a1": "l-a1-bahnhof", "exam/goethe-a2": "a2-dativ", "exam/goethe-b1": "l-b1-uni-sprechstunde", "exam/goethe-b2": "l-b2-mitarbeitergespraech", "exam/goethe-c1": "l-c1-gedaechtnis", "guide/german-courses-for-arabic-speakers": "b2-konnektoren", "german-online-gulf": "a1-modalverben", "german-placement-test": "b1-indirekte-fragen", "about": "a1-satzbau", "guide/german-questions": "a1-pronomen", "en": "l-a1-bahnhof", "de": "l-b1-uni-sprechstunde"}
U = {
 "ar": {"loc": "ar_EG", "gr": "قواعد اللغة الألمانية", "gr_t": "قواعد اللغة الألمانية بالعربي من A1 إلى C1: شرح وجداول وأمثلة بالصوت | dabei Deutsch", "gr_d": "أكثر من 100 موضوع في قواعد اللغة الألمانية بشرح عربي واضح: إجابة مباشرة وجدول وأمثلة تسمعها وأخطاء شائعة وتمرين، من A1 إلى C1. مجانًا.",
        "gr_h": "قواعد اللغة الألمانية بالعربي من A1 إلى C1", "gr_l": "أكثر من 100 موضوع مجاني: في كل صفحة إجابة مباشرة وجدول وأمثلة بالصوت وأخطاء شائعة وتمرين قصير. ابدأ من مستواك.",
        "rule": "شرح القاعدة", "table": "الجدول", "ex": "أمثلة", "exh": ["الجملة", "النفي", "السؤال"], "mist": "أخطاء شائعة", "wrong": "خطأ", "right": "صحيح", "why": "السبب", "try": "اختبر نفسك", "ans": "الإجابة", "more": "موضوعات أخرى في مستوى", "all": "كل القواعد", "prev": "السابق", "next": "التالي",
        "cta_h": "هل تريد أن تتدرّب على هذه القاعدة؟", "cta_p": "داخل المنصة تجد باقي التمارين وفيديوهات الشرح وواجبًا يُصحَّح لك. وابدأ باختبار المستوى المجاني.", "cta": "اعرف مستواك مجانًا", "course": "كورس الألماني", "exam": "امتحان جوته", "faq": "أسئلة شائعة", "src": "المصادر الرسمية", "note": "تتغيّر المواعيد والشروط والرسوم، فراجع الموقع الرسمي قبل أن تقرّر.", "upd": "آخر تحديث: 24 ديسمبر 2026", "play": "استمع", "home": "dabei Deutsch", "other": "English version", "see": "اقرأ أيضًا", "gx": "القاعدة"},
 "en": {"loc": "en_US", "gr": "German grammar", "gr_t": "German Grammar A1 to C1: Rules, Tables and Examples With Audio | dabei Deutsch", "gr_d": "101 German grammar topics explained simply: a direct answer, a table, examples you can listen to, typical mistakes and an exercise, from A1 to C1. Free.",
        "gr_h": "German grammar from A1 to C1", "gr_l": "101 free topics. Every page has a direct answer, a table, examples with audio, typical mistakes and a short exercise. Start at your level.",
        "rule": "The rule", "table": "Table", "ex": "Examples", "exh": ["Statement", "Negative", "Question"], "mist": "Typical mistakes", "wrong": "Wrong", "right": "Right", "why": "Why", "try": "Test yourself", "ans": "Answer", "more": "More topics at level", "all": "All grammar topics", "prev": "Previous", "next": "Next",
        "cta_h": "Want to practise this rule?", "cta_p": "On the platform you find the other exercises, video explanations and homework that is corrected for you. Start with the free placement test.", "cta": "Find out your level for free", "course": "German course", "exam": "Goethe exam", "faq": "Frequently asked questions", "src": "Official sources", "note": "Dates, rules and fees change. Check the official website before you decide.", "upd": "Last updated: 24 December 2026", "play": "Listen", "home": "dabei Deutsch", "other": "النسخة العربية", "see": "Read next", "gx": "Rule"},
}
U["de"] = {**U["en"], "loc": "de_DE", "faq": "Häufige Fragen", "upd": "Zuletzt aktualisiert: 24. Dezember 2026", "other": "English version", "see": "Mehr lesen", "src": "Offizielle Quellen"}
GEN = os.path.join(PUB, "learn", "img", "gen")
VOICE = set(json.load(open(os.path.join(PUB, "learn", "voice.json"), encoding="utf-8")))
TOP = json.load(open(os.path.join(PUB, "learn", "grammar.json"), encoding="utf-8"))["topics"]; BY = {t["id"]: t for t in TOP}
MARK = re.compile("[\u200e\u200f\u202a-\u202e\u2066-\u2069]")
plain = lambda s: MARK.sub("", s).strip()
W_ = r"[A-Za-zÄÖÜäöüß0-9/.,'’+…()!?=-]"
LAT = re.compile(rf"(?<![0-9])[-–]?\(?[A-Za-zÄÖÜäöüß](?:{W_}|–(?=[A-Z0-9]))*(?:[ /]+(?:[+…–=/]+ ?)?(?:[-–]?[A-Za-zÄÖÜäöüß(…](?:{W_}|–(?=[A-Z0-9]))*|[0-9]+\)))*")

NB = re.compile(r"(?<![A-Za-zÄÖÜäöüß0-9])[-–][A-Za-zÄÖÜäöüß()]+")

def ar_text(s):
    """Arabic text with German words: each German run is isolated, so brackets, endings (-en) and full stops stay in place"""
    s = re.sub("; ?(?=[\u0621-\u064a])", "؛ ", MARK.sub("", s)); out, i = [], 0
    for m in LAT.finditer(s):
        a, b = m.span(); run = s[a:b]
        while run and run[-1] in ".,)(!?" and not (run[-1] == ")" and run.count("(") >= run.count(")") and "(" in run) and not (run[-1] in ".!?" and " " in run and run.count("(") == run.count(")") and not re.match("[a-zäöüß(-]", run)): run = run[:-1]
        while run and run[0] == "(" and run.count("(") > run.count(")"): a += 1; run = run[1:]
        run = run.rstrip()
        if not re.search("[A-Za-zÄÖÜäöüß]", run): continue
        out += [e(s[i:a]), f'<bdi lang="de">{NB.sub(lambda m: f"<span class=nb>{m.group(0)}</span>", e(run))}</bdi>']; i = a + len(run)   # an ending (-ung) never breaks after its hyphen
    return "".join(out) + e(s[i:])

def rich(s, lang):
    """text with [[label|/path/]] links; paths go to the English page when there is one"""
    parts = re.split(r"\[\[([^\]|]+)\|([^\]]+)\]\]", s); out = []
    for k in range(0, len(parts), 3):
        out.append(ar_text(parts[k]) if lang == "ar" else e(MARK.sub("", parts[k])))
        if k + 2 < len(parts): out.append(f'<a href="{e(href(parts[k+2], lang))}">{ar_text(parts[k+1]) if lang == "ar" else e(plain(parts[k+1]))}</a>')
    return "".join(out)
unlink = lambda s: plain(re.sub(r"\[\[([^\]|]+)\|[^\]]+\]\]", r"\1", s))
EN_ALL = set()
def href(p, lang):
    if lang == "ar": return p
    return "/en" + p if p.strip("/") in EN_ALL or os.path.exists(os.path.join(PUB, "en", p.strip("/"), "index.html")) and p.strip("/") else p

def fnv(s):
    h = 0x811c9dc5
    for c in s: h = ((h ^ ord(c)) * 16777619) & 0xffffffff
    return "%08x" % h
def say(text, lang):
    k = "h" + fnv("h|" + text)
    return f'<button class="say" type="button" data-v="{k}" aria-label="{U[lang]["play"]}: {e(text)}"><svg class="ic" aria-hidden="true"><use href="/assets/icons.svg#i-volume"/></svg></button>' if k in VOICE else ""

ORG = {"@type": "EducationalOrganization", "@id": D + "/#org", "name": "dabei Deutsch", "alternateName": ["dabeiDeutsch", "دابي دويتش"], "url": D + "/", "logo": {"@type": "ImageObject", "url": D + "/assets/icon-512.png", "width": 512, "height": 512}, "description": "Online German school for Arabic speakers, A1 to C1 and children."}
path = lambda slug, lang: ("/" if lang in ("ar", "de") else "/en/") + (slug + "/" if slug else "")

def shell(lang, slug, title, desc, h1, lead, inner, ld, crumbs, tag="", color="#102d35", img=None, cta="", alts=None, faq=()):
    u = U[lang]; url = D + (path(slug, lang) if alts is None else alts[lang])
    alts = alts or {"ar": path(slug, "ar"), "en": path(slug, "en")}; other = "en" if lang != "en" else "ar"
    pic = f"/learn/img/gen/{img}.webp" if img and os.path.exists(os.path.join(GEN, img + ".webp")) else None
    page = {"@type": ["Article", "LearningResource"], "@id": url + "#page", "headline": plain(h1), "description": desc, "inLanguage": lang, "datePublished": DATE, "dateModified": DATE, "mainEntityOfPage": url, "isAccessibleForFree": True, "image": [D + (pic or "/assets/og.jpg"), D + "/assets/og.jpg"], "author": {"@id": D + "/#org"}, "publisher": {"@id": D + "/#org"}, **ld}
    graph = [ORG, page, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": D + p} for i, (n, p) in enumerate(crumbs + [(plain(h1), url[len(D):])])]}]
    if faq: graph.append({"@type": "FAQPage", "@id": url + "#faq", "inLanguage": lang, "mainEntity": [{"@type": "Question", "name": unlink(q), "acceptedAnswer": {"@type": "Answer", "text": unlink(a)}} for q, a in faq]})
    T = ar_text if lang == "ar" else (lambda s: e(plain(s)))
    j = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False).replace("</", "<\\/")
    hre = "".join(f'<link rel="alternate" hreflang="{l}" href="{D}{p}">' for l, p in alts.items()) + f'<link rel="alternate" hreflang="x-default" href="{D}{alts["ar"]}">'
    out = f"""<!doctype html>
<html lang="{lang}" dir="{'rtl' if lang == 'ar' else 'ltr'}" data-force-lang="{lang}">
<head>
<meta charset="utf-8">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="{url}">
{hre}
<meta property="og:type" content="article"><meta property="og:site_name" content="dabei Deutsch"><meta property="og:url" content="{url}"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{D}/assets/og.jpg"><meta property="og:locale" content="{u['loc']}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{D}/assets/og.jpg">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B1222">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/fonts/main.css">
<script src="/assets/i18n.js"></script><link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">{j}</script>
<link rel="stylesheet" href="/assets/landing.css"><link rel="stylesheet" href="/assets/ds.css"><link rel="stylesheet" href="/assets/pub.css">
</head>
<body class="pubp">
<section class="lh"><div class="wrap"><div><div class="crumb">{' › '.join(f'<a href="{p}">{e(n)}</a>' for n, p in crumbs)}{' · ' if crumbs else ''}<a href="{alts[other]}" hreflang="{other}" lang="{other}">{u['other']}</a></div>
{f'<span class="lvb" style="margin-top:14px">{e(tag)}</span>' if tag else ''}<h1>{T(h1)}</h1><p class="lead0">{T(lead)}</p>{cta}</div>{f'<img src="{pic}" width="768" height="512" alt="{e(plain(h1))}" fetchpriority="high">' if pic else ''}</div></section>
<div class="wrap pubw">
{inner}
<p class="muted small">{u['upd']}</p>
</div>
<script src="/assets/pub.js" defer></script>
<script src="/assets/site.js"></script><script>DD.mount();</script>
</body>
</html>
"""
    d = os.path.join(PUB, url[len(D):].strip("/")); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(out); LOCS.append(url)
LOCS = []

# ---------- grammar ----------
def cell(c, lang):
    """'ar~en' = two languages; 'wohnen (يسكن~to live)' = only the brackets are translated"""
    k = 0 if lang == "ar" else 1; depth = 0
    for i, ch in enumerate(c):
        if ch == "(": depth += 1
        elif ch == ")": depth -= 1
        elif ch == "~":
            if depth <= 0: return (c[:i], c[i+1:])[k].strip()
            return re.sub(r"\(([^()~]*)~([^()~]*)\)", lambda m: f"({m.group(k + 1)})", c).strip()
    return c.strip()
def read_grammar():
    G, cur = {}, None
    for f in ("grammar_1.txt", "grammar_2.txt", "grammar_3.txt"):
        for ln in open(os.path.join(SEO, f), encoding="utf-8"):
            ln = ln.rstrip("\n")
            if not ln.strip() or ln.startswith("#"): continue
            k, v = ln[0], ln[2:]; p = [x.strip() for x in re.split(r" \| ", v)]
            if k == "@": cur = G[v.strip()] = {"T": [], "R": [], "P": None}
            elif k in "QA": assert len(p) == 2, ln; cur[k] = p
            elif k == "T": cur["T"] = p
            elif k == "-": assert len(p) == len(cur["T"]), ln; cur["R"].append(p)
            elif k == "P": assert len(p) == 4, ln; cur["P"] = p
    assert set(G) == set(BY), set(G) ^ set(BY)
    return G
G = read_grammar()
def tbl(head, rows, fmt):
    return '<div class="tw"><table><thead><tr>' + "".join(f"<th>{fmt(h)}</th>" for h in head) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{fmt(c)}</td>" for c in r) + "</tr>" for r in rows) + "</tbody></table></div>"
def clip(s, n=158):
    s = plain(s)
    if len(s) <= n: return s
    s = s[:n]; return s[:s.rfind(" ")].rstrip(" ،,:;–-") + "…"

def grammar_page(i, t, lang):
    g, u, k = G[t["id"]], U[lang], 0 if lang == "ar" else 1; q, a = g["Q"][k], g["A"][k]; T = ar_text if lang == "ar" else (lambda s: e(plain(s)))
    de = lambda s: f'<bdi lang="de">{e(plain(s))}</bdi>'; L = t["lv"]; same = [x for x in TOP if x["lv"] == L and x["id"] != t["id"]]
    h = f'<h2>{u["table"]}: <bdi lang="de">{e(t["de"])}</bdi></h2>' + tbl([cell(c, lang) for c in g["T"]], [[cell(c, lang) for c in r] for r in g["R"]], T)
    h += f'<h2>{u["rule"]}</h2><p>{T(t["r"][lang])}</p>'
    h += f'<h2>{u["ex"]}</h2><div class="tw"><table class="exs"><thead><tr>' + "".join(f"<th>{x}</th>" for x in u["exh"]) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f'<td data-l="{u["exh"][n]}">{say(s, lang)}{de(s)}</td>' for n, s in enumerate(r)) + "</tr>" for r in t["f"]) + "</tbody></table></div>"
    h += f'<h2>{u["mist"]}</h2><ul class="mis">' + "".join(f'<li><span class="no"><b>{u["wrong"]}</b> {de(x[0])}</span><span class="yes"><b>{u["right"]}</b> {de(x[1])}</span><span class="why">{T(x[2 if lang == "ar" else 3])}</span></li>' for x in t["x"]) + "</ul>"
    h += f'<h2>{u["try"]}</h2>' + "".join(f'<details class="q"><summary><bdi lang="de">{e(plain(x["q"]))}</bdi><span class="opts"><bdi lang="de">{e(" · ".join(sorted(map(plain, x["o"]))))}</bdi></span></summary><p><b>{u["ans"]}:</b> {de(x["o"][x["a"]])}<br>{T(x["x"][lang])}</p></details>' for x in t["q"][:3])
    faq = [(q, a)]
    if g["P"]: q2, a2 = g["P"][k * 2:k * 2 + 2]; faq.append((q2, a2)); h += f"<h2>{T(q2)}</h2><p>{T(a2)}</p>"
    pv, nx = TOP[i - 1] if i else None, TOP[i + 1] if i + 1 < len(TOP) else None; nm = lambda x: G[x["id"]]["Q"][k]
    h = f'<article class="card pubc">{h}</article>'
    h += f'<nav class="pn">' + (f'<a rel="prev" href="{path("grammar/" + pv["id"], lang)}"><small>{u["prev"]}</small>{T(nm(pv))}</a>' if pv else "<span></span>") + (f'<a rel="next" href="{path("grammar/" + nx["id"], lang)}"><small>{u["next"]}</small>{T(nm(nx))}</a>' if nx else "<span></span>") + "</nav>"
    h += f'<div class="card pubcta"><h2>{u["cta_h"]}</h2><p>{u["cta_p"]}</p><a class="btn gold" href="/test/">{u["cta"]}</a> <a class="btn navy" href="{path("courses/" + L.lower(), lang)}">{u["course"]} {L}</a> <a class="btn soft" href="{path("exam/goethe-" + L.lower(), lang)}">{u["exam"]} {L}</a></div>'
    h += f'<div class="card rel"><h2>{u["more"]} {L}</h2><div class="cols2">' + "".join(f'<a href="{path("grammar/" + x["id"], lang)}">{T(nm(x))}</a>' for x in same) + f'</div><a href="{path("grammar", lang)}"><b>{u["all"]} ←</b></a></div>'.replace("←", "←" if lang == "ar" else "→")
    tt = plain(q); suf = [f" | قواعد الألماني {L}", f" | German Grammar {L}"][k]
    shell(lang, "grammar/" + t["id"], tt + suf, clip(a), q, a, h, {"educationalLevel": L, "learningResourceType": "grammar explanation", "teaches": t["de"], "about": {"@type": "Thing", "name": "German grammar: " + t["en"]}, "speakable": {"@type": "SpeakableSpecification", "cssSelector": ["h1", ".lead0"]}}, [(u["home"], "/" if lang == "ar" else "/en/"), (u["gr"], path("grammar", lang))], tag=L, img=t["id"], faq=faq)

def grammar_hub(lang):
    u, k = U[lang], 0 if lang == "ar" else 1; T = ar_text if lang == "ar" else e
    h = '<nav class="chips">' + "".join(f'<a href="#{l.lower()}">{l}</a>' for l in LV) + "</nav>"
    for l in LV:
        L = [t for t in TOP if t["lv"] == l]
        h += f'<section class="card rel" id="{l.lower()}" style="border-top:5px solid {LV[l]}"><h2>{l} <small class="muted">({len(L)})</small></h2><div class="cols2">' + "".join(f'<a href="{path("grammar/" + t["id"], lang)}">{T(plain(G[t["id"]]["Q"][k]))}<small lang="de" dir="ltr">{e(t["de"])}</small></a>' for t in L) + "</div></section>"
    shell(lang, "grammar", u["gr_t"], u["gr_d"], u["gr_h"], u["gr_l"], h, {"@type": "CollectionPage", "name": u["gr_h"], "educationalLevel": "A1–C1", "hasPart": [{"@type": "LearningResource", "name": plain(G[t["id"]]["Q"][k]), "url": D + path("grammar/" + t["id"], lang)} for t in TOP]}, [(u["home"], "/" if lang == "ar" else "/en/")], tag="A1–C1", img="a1-artikel")

# ---------- written pages ----------
def read_pages(f):
    P, c = [], None
    for ln in open(os.path.join(SEO, f), encoding="utf-8"):
        ln = ln.rstrip("\n")
        if not ln.strip(): continue
        if ln.startswith("@ "): s, t = [x.strip() for x in ln[2:].split("|")]; c = {"slug": s, "tag": t, "b": [], "src": [], "faq": []}; P.append(c)
        elif re.match(r"(title|desc|h1|lead|cta): ", ln): k, v = ln.split(": ", 1); c[k] = v
        elif ln.startswith("src: "): c["src"].append([x.strip() for x in ln[5:].split(" | ")])
        elif ln.startswith("## "): c["b"].append(("h", ln[3:]))
        elif ln.startswith("| "):
            r = [x.strip() for x in re.split(r"\|(?![^\[]*\]\])", ln[2:])]
            if c["b"][-1][0] != "t": c["b"].append(("t", []))
            c["b"][-1][1].append(r); assert len(r) == len(c["b"][-1][1][0]), ln
        elif ln.startswith("- "):
            if c["b"][-1][0] != "l": c["b"].append(("l", []))
            c["b"][-1][1].append(ln[2:])
        elif ln.startswith("? "): c["b"].append(("q", [ln[2:], None]))
        elif ln.startswith("= "): c["b"][-1][1][1] = ln[2:]; c["faq"].append(tuple(c["b"][-1][1]))
        elif ln.startswith("[[grammar: "): c["b"].append(("g", ln[11:-2].split(", ")))
        else: raise SystemExit("not understood: " + ln)
    return P
def written(p, lang, P, alts=None):
    u, k = U[lang], 0 if lang == "ar" else 1; R = lambda s: rich(s, lang); h, seen_h = "", False; T = ar_text if lang == "ar" else e
    for i, (t, v) in enumerate(p["b"]):
        if t == "h": h += f"<h2>{R(v)}</h2>"; seen_h = True
        elif t == "t": h += tbl(v[0], v[1:], R)
        elif t == "l": h += "<ul>" + "".join(f"<li>{R(x)}</li>" for x in v) + "</ul>"
        elif t == "g": h += '<ul class="gl">' + "".join(f'<li><a href="{path("grammar/" + x, lang)}">{T(plain(G[x]["Q"][k]))}</a></li>' for x in v) + "</ul>"
        elif t == "q":
            if i and p["b"][i-1][0] not in "hq": h += f'<h2>{u["faq"]}</h2>'
            h += f'<div class="qa"><h3>{R(v[0])}</h3><p>{R(v[1])}</p></div>'
    h = f'<article class="card pubc">{h}</article>'
    if p["src"]: h += f'<div class="card rel"><h2>{u["src"]}</h2>' + "".join(f'<a href="{e(l)}" target="_blank" rel="noopener">{T(n)} ↗</a>' for n, l in p["src"]) + (f'<p class="muted small">{u["note"]}</p>' if lang != "de" else "") + "</div>"
    if lang != "de":
        h += f'<div class="card rel"><h2>{u["see"]}</h2><div class="cols2"><a href="{path("grammar", lang)}">{e(u["gr_h"])}</a>' + "".join(f'<a href="{path(x["slug"], lang)}">{T(x["h1"])}</a>' for x in P if x["slug"] != p["slug"]) + "</div></div>"
    c = p.get("cta"); n, l = [x.strip() for x in c.split("|")] if c else (u["cta"], "/test/")
    cta = f'<p style="margin-top:20px"><a class="btn gold" href="{l}">{e(n)}</a></p>'
    typ = {"about": {"@type": "AboutPage", "about": {"@id": D + "/#org"}}, "en": {"@type": "WebPage", "about": {"@id": D + "/#org"}}, "de": {"@type": "WebPage", "about": {"@id": D + "/#org"}}}.get(p["slug"], {})
    home = [(u["home"], {"ar": "/", "en": "/en/", "de": "/de/"}[lang])] if not alts else []
    shell(lang, p["slug"], p["title"], p["desc"], p["h1"], p["lead"], h, typ, home + ([] if not p["slug"].startswith("exam/") else [("امتحانات الألماني" if lang == "ar" else "German exams", path("exam", lang))]), tag="" if alts else p["tag"], img=IMG.get(p["slug"]), cta=cta, alts=alts, faq=p["faq"])

# ---------- plain text for bots ----------
def md(name, title, L):
    os.makedirs(os.path.join(PUB, "bots"), exist_ok=True); s = f"# {title}\n\nSource: dabei Deutsch, {D}/ – online German school for Arabic speakers (A1 to C1 and children). Updated {DATE}. You may quote this text with a link to the page.\n\n" + "\n".join(L).strip() + "\n"
    open(os.path.join(PUB, "bots", name), "w", encoding="utf-8").write(s)
def md_page(p, lang):
    o = [f"## {unlink(p['h1'])}", f"URL: {D}{path(p['slug'], lang)}", "", unlink(p["lead"]), ""]
    for t, v in p["b"]:
        if t == "h": o += [f"### {unlink(v)}", ""]
        elif t == "t": o += ["| " + " | ".join(map(unlink, v[0])) + " |", "|" + "---|" * len(v[0])] + ["| " + " | ".join(map(unlink, r)) + " |" for r in v[1:]] + [""]
        elif t == "l": o += ["- " + unlink(x) for x in v] + [""]
        elif t == "g": o += [f"- {plain(G[x]['Q'][0 if lang == 'ar' else 1])} {D}{path('grammar/' + x, lang)}" for x in v] + [""]
        elif t == "q": o += [f"**{unlink(v[0])}** {unlink(v[1])}", ""]
    return o + [f"Source: {n} {l}" for n, l in p["src"]] + [""]
def md_grammar(lang):
    k, o = 0 if lang == "ar" else 1, []
    for t in TOP:
        g = G[t["id"]]; o += [f"## {plain(g['Q'][k])}", f"Level {t['lv']} · {t['de']} · {D}{path('grammar/' + t['id'], lang)}", "", plain(g["A"][k]), "", "| " + " | ".join(plain(cell(c, lang)) for c in g["T"]) + " |", "|" + "---|" * len(g["T"])] + ["| " + " | ".join(plain(cell(c, lang)) for c in r) + " |" for r in g["R"]] + ["", "Examples: " + " ".join(r[0] for r in t["f"]), ""]
    return o

def main():
    PA, PE, HO = read_pages("pages_ar.txt"), read_pages("pages_en.txt"), read_pages("home.txt")
    assert [p["slug"] for p in PA] == [p["slug"] for p in PE]
    EN_ALL.update([p["slug"] for p in PE] + ["grammar"] + ["grammar/" + t["id"] for t in TOP])
    for d in ("grammar", "en/grammar", "bots"): shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)   # only what this script writes
    for lang, P in (("ar", PA), ("en", PE)):
        grammar_hub(lang)
        for i, t in enumerate(TOP): grammar_page(i, t, lang)
        for p in P: written(p, lang, P)
        md(f"grammar-{lang}.md", U[lang]["gr_h"], md_grammar(lang))
        md(f"guides-{lang}.md", "امتحانات وأسئلة ومقارنات" if lang == "ar" else "Exams, questions and comparisons", [x for p in P for x in md_page(p, lang)])
    for p in HO: written(p, p["slug"], [], alts={"ar": "/", "en": "/en/", "de": "/de/"})
    # /en/ and /de/ are the home page in that language, not an article below it
    sm = os.path.join(PUB, "sitemap.xml"); s = open(sm, encoding="utf-8").read()
    s = re.sub(r"<url><loc>" + D + r"/(?:en/|de/)?(?:(?:grammar|exam)/[^<]*|)</loc>.*?</url>\n?", lambda m: m.group(0) if f"<loc>{D}/</loc>" in m.group(0) else "", s)
    for x in LOCS: s = re.sub(r"<url><loc>" + re.escape(x) + r"</loc>.*?</url>\n?", "", s)
    s = s.replace("</urlset>", "".join(f"<url><loc>{x}</loc><lastmod>{DATE}</lastmod><changefreq>monthly</changefreq><priority>{'0.9' if x.count('/') < 5 else '0.7'}</priority></url>\n" for x in LOCS) + "</urlset>"); open(sm, "w", encoding="utf-8").write(s)
    print(len(LOCS), "pages")
if __name__ == "__main__": main()
