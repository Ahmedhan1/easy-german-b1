"""Free pronunciation starter course: content/learn/phonetik.json -> public/aussprache/index.html (Arabic) and
public/en/aussprache/index.html (English). Open to everyone, no account. Every German word is played from the recorded
voices (/voice/, tools/voice_build.py) through /test/speak.js; the browser voice is only a fallback.
Run: python3 tools/phon_build.py   (then tools/voice_build.py for new words, and tools/stamp_assets.py)"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
D = "https://dabeideutsch.com"
C = json.load(open(os.path.join(ROOT, "content", "learn", "phonetik.json"), encoding="utf-8"))
e = html.escape

UI = {
 "ar": {"title": "دورة النطق الألماني المجانية – 12 درسًا بأصوات حقيقية | dabei Deutsch",
        "desc": "تعلّم النطق الألماني الصحيح قبل المستوى A1: الحروف، والحروف المتحركة الطويلة والقصيرة، وä وö وü، وصوتا ch وR، والأرقام. 12 درسًا مجانيًا بصوت ألماني طبيعي مع تمارين استماع وشرح بالعربية.",
        "h1": "دورة النطق الألماني – مجانًا", "lead": "قبل أن تبدأ المستوى A1: درّب أذنك ولسانك على الأصوات الألمانية في 12 درسًا قصيرًا، دون الحاجة إلى تسجيل.",
        "rule": "القاعدة", "words": "استمع وكرّر", "pairs": "ميّز بين الكلمتين", "pairsX": "اضغط على كل كلمة واستمع إلى الفرق.", "sents": "انطق الجمل",
        "quiz": "اختبر سمعك", "quizX": "اضغط 🔊 واختر الكلمة التي سمعتها.", "play": "استمع", "slow": "ببطء", "talk": "🎤 انطق", "listening": "جارٍ الاستماع…",
        "heard": "سمعتُك تقول", "good": "ممتاز!", "again": "اقتربت، حاول مرة أخرى.", "right": "صحيح ✓", "wrong": "لا، استمع مرة أخرى", "score": lambda: "صحيحة",
        "done": "أنهيت الدرس ✓", "next": "الدرس التالي", "of": "من", "noSR": "متصفحك لا يدعم التعرّف على الكلام؛ كرّر بصوت مرتفع وقارن بنفسك.",
        "cta_h": "أتقنت الأساسيات؟ تابع إلى A1", "cta": "خذ اختبار تحديد المستوى المجاني، أو جرّب A1.1 مجانًا.", "test": "اختبار المستوى المجاني", "trial": "جرّب A1.1",
        "voices": "الأصوات: Piper ‏(de_DE kerstin وthorsten، برخصة حرة).", "lessons": "الدروس", "other": "English", "prog": "أنهيت", "lang_note": "الشرح بالعربية، والكلمات بالألمانية."},
 "en": {"title": "Free German Pronunciation Course – 12 lessons with real voices | dabei Deutsch",
        "desc": "Learn to pronounce German before A1: the alphabet, long and short vowels, ä ö ü, the ch and R sounds, numbers. 12 free lessons with natural German voices and listening exercises.",
        "h1": "German pronunciation – free course", "lead": "Before you start A1: train your ear and tongue for German sounds in 12 short lessons. No sign-up.",
        "rule": "The rule", "words": "Listen and repeat", "pairs": "Hear the difference", "pairsX": "Tap each word and listen to the difference.", "sents": "Say the sentences",
        "quiz": "Test your ear", "quizX": "Tap 🔊 and choose the word you heard.", "play": "Listen", "slow": "Slower", "talk": "🎤 Say it", "listening": "Listening…",
        "heard": "I heard", "good": "Great!", "again": "Close – try again.", "right": "Right ✓", "wrong": "No – listen again", "score": lambda: "right",
        "done": "Lesson done ✓", "next": "Next lesson", "of": "of", "noSR": "Your browser has no speech recognition; repeat out loud and compare yourself.",
        "cta_h": "Basics done? Go on to A1", "cta": "Take the free placement test, or try A1.1 for free.", "test": "Free placement test", "trial": "Try A1.1",
        "voices": "Voices: Piper (de_DE kerstin and thorsten, open licence).", "lessons": "Lessons", "other": "العربية", "prog": "done", "lang_note": "Notes in English, words in German."}}
PRE = {"ar": "", "en": "/en"}


def lesson(i, L, lang, u):
    n = len(C["lessons"])
    say = lambda t, cls="": f'<button type="button" class="btn soft sm say{cls}" data-say="{e(t)}" lang="de">🔊 <span class="de">{e(t)}</span></button>'
    words = "".join(f'<li>{say(w[0])}<small class="muted">{e(w[1] if lang == "ar" else w[2])}</small></li>' for w in L["w"])
    pairs = "".join(f'<li>{say(a)}<span aria-hidden="true">↔</span>{say(b)}</li>' for a, b in L["mp"])
    sents = "".join(f'<li><p class="de" lang="de">{e(s)}</p><span class="xrow"><button type="button" class="btn soft sm" data-say="{e(s)}">🔊 {u["play"]}</button><button type="button" class="btn soft sm" data-slow="{e(s)}">🐢 {u["slow"]}</button><button type="button" class="btn gold sm" data-talk="{e(s)}">{u["talk"]}</button></span><span class="xfb" aria-live="polite"></span></li>' for s in L["s"])
    quiz = "".join(f'<li data-q="{e(q)}"><button type="button" class="btn navy sm" data-say="{e(q)}" aria-label="{u["play"]}">🔊 {u["play"]}</button><span class="xopts">' + "".join(f'<button type="button" class="btn soft sm opt" data-ok="{1 if k == 0 else 0}" lang="de">{e(o)}</button>' for k, o in enumerate(opts)) + '</span><span class="xfb" aria-live="polite"></span></li>' for q, opts in L["q"])
    t = L["t"]
    return f"""<section class="card ph" id="{L['id']}" data-i="{i}"><details{' open' if i == 0 else ''}><summary><span class="xno">{i + 1}</span><span><b class="de" lang="de">{e(t['de'])}</b><br><small class="muted">{e(t[lang])}</small></span><span class="xok" aria-hidden="true"></span></summary>
<div class="xpb"><h3>{u['rule']}</h3><p>{e(L['r'][lang])}</p>
<h3>{u['words']}</h3><ul class="xwl">{words}</ul>
{f'<h3>{u["pairs"]}</h3><p class="muted small">{u["pairsX"]}</p><ul class="xmp">{pairs}</ul>' if L['mp'] else ''}
<h3>{u['sents']}</h3><ul class="xsl">{sents}</ul>
<h3>{u['quiz']}</h3><p class="muted small">{u['quizX']}</p><ol class="xqz">{quiz}</ol>
<p class="xend"><b class="xres" aria-live="polite"></b> {f'<a class="btn gold sm" href="#{C["lessons"][i + 1]["id"]}" data-open="{C["lessons"][i + 1]["id"]}">{u["next"]} →</a>' if i + 1 < n else ''}</p></div></details></section>"""


def page(lang):
    u = UI[lang]; other = "en" if lang == "ar" else "ar"
    url = f"{D}{PRE[lang]}/aussprache/"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "Course", "@id": url + "#course", "name": u["h1"], "description": u["desc"], "inLanguage": "de", "educationalLevel": "A1", "url": url, "isAccessibleForFree": True,
         "provider": {"@type": "EducationalOrganization", "name": "dabei Deutsch", "url": D + "/"},
         "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "inLanguage": lang, "courseWorkload": "PT2H"},
         "offers": {"@type": "Offer", "category": "Free", "price": 0, "priceCurrency": "EGP", "url": url},
         "syllabusSections": [{"@type": "Syllabus", "name": L["t"]["de"], "description": L["t"][lang]} for L in C["lessons"]]},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": D + "/"}, {"@type": "ListItem", "position": 2, "name": u["h1"], "item": url}]}]}
    toc = "".join(f'<a href="#{L["id"]}" data-open="{L["id"]}"><span class="xno">{i + 1}</span> <span class="de" lang="de">{e(L["t"]["de"])}</span><span class="xok" aria-hidden="true"></span></a>' for i, L in enumerate(C["lessons"]))
    js = json.dumps({k: v for k, v in u.items() if k in ("heard", "good", "again", "right", "wrong", "done", "listening", "talk", "noSR", "of", "prog")}, ensure_ascii=False)
    return f"""<!doctype html>
<html lang="{lang}" dir="{'rtl' if lang == 'ar' else 'ltr'}" data-force-lang="{lang}">
<head>
<meta charset="utf-8">
<title>{e(u['title'])}</title>
<meta name="description" content="{e(u['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="{lang}" href="{url}"><link rel="alternate" hreflang="{other}" href="{D}{PRE[other]}/aussprache/"><link rel="alternate" hreflang="x-default" href="{D}/aussprache/">
<meta property="og:type" content="website"><meta property="og:site_name" content="dabei Deutsch"><meta property="og:url" content="{url}"><meta property="og:title" content="{e(u['title'])}"><meta property="og:description" content="{e(u['desc'])}"><meta property="og:image" content="{D}/assets/og.jpg">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B1222">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/fonts/main.css">
<script src="/assets/i18n.js"></script><link rel="stylesheet" href="/assets/site.css">
<link rel="stylesheet" href="/assets/landing.css"><link rel="stylesheet" href="/assets/ds.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>.lh{{background:linear-gradient(150deg,#2F7A27,#0E3909);color:#fff;padding:56px 0 60px}}.lh h1{{font-size:clamp(28px,4vw,44px);margin:12px 0}}.lh p{{font-size:18px;opacity:.92;max-width:760px}}.lh .crumb a{{color:#fff}}.lh .xfree{{display:inline-block;background:#FFD54A;color:#0B1222;font-weight:800;border-radius:999px;padding:4px 14px}}
.pw{{min-width:0;display:grid;grid-template-columns:260px 1fr;gap:20px;align-items:start}}@media(max-width:860px){{.pw{{grid-template-columns:minmax(0,1fr)}}.xtoc{{position:static!important}}}}
.xtoc{{position:sticky;top:12px;padding:12px}}.xtoc a{{display:flex;gap:8px;align-items:center;padding:7px 6px;border-radius:8px;text-decoration:none;color:inherit}}.xtoc a:hover{{background:#F1F4FA}}.xtoc .xbar{{height:8px;background:#E8ECF4;border-radius:9px;overflow:hidden;margin:6px 0 10px}}.xtoc .xbar i{{display:block;height:100%;background:#2F7A27;width:0}}
.xno{{display:inline-grid;place-items:center;min-width:28px;height:28px;border-radius:50%;background:#EEF2F8;font-weight:800}}.done .xno{{background:#2F7A27;color:#fff}}.xok{{margin-inline-start:auto;color:#2F7A27;font-weight:800}}.done .xok::after,.xtoc a.done .xok::after{{content:"✓"}}
.ph{{margin-bottom:14px;padding:0}}.ph summary,.xtoc a{{overflow-wrap:anywhere}}.ph summary{{display:flex;gap:12px;align-items:center;padding:16px 18px;cursor:pointer;list-style:none}}.ph summary::-webkit-details-marker{{display:none}}.ph .xpb{{padding:0 18px 18px}}.ph h3{{font-size:18px;margin:18px 0 8px}}
.xwl,.xmp,.xsl,.xqz{{list-style:none;padding:0;margin:0;display:grid;gap:8px}}.xwl{{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}}.xwl li{{display:flex;flex-direction:column;gap:2px;background:#F7F9FC;border-radius:10px;padding:8px}}
.xmp li{{display:flex;gap:8px;align-items:center;flex-wrap:wrap}}.xsl li{{background:#F7F9FC;border-radius:10px;padding:10px}}.xsl p{{margin:0 0 8px;font-size:18px}}.xrow{{display:flex;gap:6px;flex-wrap:wrap}}
.xqz li{{display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#F7F9FC;border-radius:10px;padding:8px}}.xopts{{display:flex;gap:6px;flex-wrap:wrap}}.opt.r{{background:#E2F5E6;border-color:#2F7A27}}.opt.w{{background:#FBE4E4;border-color:#B23A3A}}.xfb{{font-weight:700}}.say{{direction:ltr}}
</style>
</head>
<body>
<section class="lh"><div class="wrap"><div class="crumb"><a href="/">dabei Deutsch</a> › {e(u['h1'])} · <a href="{PRE[other]}/aussprache/" hreflang="{other}" lang="{other}">{u['other']}</a></div>
<span class="xfree" style="margin-top:12px">{('مجانًا · ' + str(len(C['lessons'])) + ' درسًا') if lang == 'ar' else ('FREE · ' + str(len(C['lessons'])) + ' lessons')}</span><h1>{e(u['h1'])}</h1><p>{e(u['lead'])}</p><p style="font-size:16px">{e(C['intro'][lang])}</p></div></section>
<section style="padding-top:28px"><div class="wrap pw">
<nav class="card xtoc" aria-label="{u['lessons']}"><b>{u['lessons']}</b><div class="xbar"><i id="pBar"></i></div><small class="muted" id="pTxt"></small>{toc}</nav>
<div>{''.join(lesson(i, L, lang, u) for i, L in enumerate(C['lessons']))}
<div class="card" style="text-align:center;background:linear-gradient(135deg,#FFF4CC,#fff)"><h2>{u['cta_h']}</h2><p class="muted">{u['cta']}</p><a class="btn gold" href="/test/">{u['test']}</a> <a class="btn navy" href="/trial/">{u['trial']}</a></div>
<p class="muted small">{u['voices']}</p></div></div></section>
<script src="/assets/site.js"></script><script>DD.mount();</script>
<script src="/test/speak.js"></script>
<script>(() => {{
  const U = {js}, K = "dd_phon", N = {len(C['lessons'])}, SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let S = {{}}; try {{ S = JSON.parse(localStorage.getItem(K) || "{{}}"); }} catch (e) {{}}
  const say = (t, r) => window.DSpeak ? DSpeak.speak([["N", t]], r || 0.9) : null;
  const norm = (t) => String(t).toLowerCase().replace(/[^a-zäöüß0-9 ]/g, " ").replace(/\\s+/g, " ").trim();
  const paint = () => {{ let d = 0; document.querySelectorAll(".ph").forEach((s) => {{ const ok = !!S[s.id]; s.classList.toggle("done", ok); const a = document.querySelector('.xtoc a[href="#' + s.id + '"]'); if (a) a.classList.toggle("done", ok); if (ok) d++; }});
    document.getElementById("pBar").style.width = Math.round(d / N * 100) + "%"; document.getElementById("pTxt").textContent = d + " " + U.of + " " + N + " " + U.prog; }};
  const check = (sec) => {{ const q = sec.querySelectorAll(".xqz li"), r = sec.querySelectorAll(".xqz li.r").length; const res = sec.querySelector(".xres");
    if ([...q].every((x) => x.classList.contains("a"))) {{ res.textContent = r + "/" + q.length + " · " + (r >= q.length - 1 ? U.done : U.again); if (r >= q.length - 1) {{ S[sec.id] = 1; localStorage.setItem(K, JSON.stringify(S)); paint(); }} }} }};
  document.addEventListener("click", (ev) => {{
    const b = ev.target.closest("button, a[data-open]"); if (!b) return;
    if (b.dataset.say) return say(b.dataset.say);
    if (b.dataset.slow) return say(b.dataset.slow, 0.6);
    if (b.dataset.open) {{ const d = document.getElementById(b.dataset.open); if (d) d.querySelector("details").open = true; return; }}
    if (b.classList.contains("opt")) {{ const li = b.closest("li"), fb = li.querySelector(".xfb");
      if (li.classList.contains("a")) return;
      if (b.dataset.ok === "1") {{ b.classList.add("r"); li.classList.add("a"); if (!li.classList.contains("x")) li.classList.add("r"); fb.textContent = U.right; check(b.closest(".ph")); }}
      else {{ b.classList.add("w"); li.classList.add("x"); fb.textContent = U.wrong; say(li.dataset.q); }} return; }}
    if (b.dataset.talk) {{ const fb = b.closest("li").querySelector(".xfb"), want = b.dataset.talk;
      if (!SR) {{ fb.textContent = U.noSR; return say(want); }}
      const r = new SR(); r.lang = "de-DE"; r.interimResults = false; b.disabled = true; b.textContent = U.listening;
      r.onresult = (e) => {{ const got = ((e.results[0] || [])[0] || {{}}).transcript || ""; const a = norm(want).split(" "), g = new Set(norm(got).split(" ")); const p = Math.round(a.filter((w) => g.has(w)).length / a.length * 100);
        fb.textContent = U.heard + ": „" + got + "“ · " + p + "% · " + (p >= 80 ? U.good : U.again); }};
      r.onend = () => {{ b.disabled = false; b.textContent = U.talk; }}; r.onerror = () => {{}};
      try {{ r.start(); }} catch (e) {{ b.disabled = false; b.textContent = U.talk; }} }}
  }});
  document.querySelectorAll(".xopts").forEach((o) => {{ const a = [...o.children]; for (let i = a.length - 1; i > 0; i--) {{ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }} a.forEach((x) => o.appendChild(x)); }});
  if (location.hash) {{ const d = document.getElementById(location.hash.slice(1)); if (d && d.querySelector("details")) d.querySelector("details").open = true; }}
  paint();
}})();</script>
</body>
</html>
"""


for lang in ("ar", "en"):
    d = os.path.join(PUB, PRE[lang].strip("/"), "aussprache"); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(page(lang))
    print("aussprache:", lang, len(C["lessons"]), "lessons")
sm = os.path.join(PUB, "sitemap.xml"); s = open(sm, encoding="utf-8").read()
for pre in PRE.values(): s = re.sub(r"<url><loc>" + re.escape(f"{D}{pre}/aussprache/") + r"</loc>.*?</url>\n?", "", s)
s = s.replace("</urlset>", "".join(f'<url><loc>{D}{pre}/aussprache/</loc><lastmod>2026-12-21</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n' for pre in PRE.values()) + "</urlset>")
open(sm, "w", encoding="utf-8").write(s)
