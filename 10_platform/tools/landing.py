"""Generate static Arabic SEO landing pages (levels, exams, goals) into public/<slug>/index.html.
Each page: unique title/description, H1, real content, FAQ, CTAs, Course/FAQPage/BreadcrumbList JSON-LD.
Run: python3 tools/landing.py  (then tools/seo.py is NOT needed for these pages – they carry their own head)."""
import html, json, os

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
D = "https://dabeideutsch.com"
LV = {"A1": ("#2F7A27", "#0E3909"), "A2": ("#2160A8", "#0B2545"), "B1": ("#6A44A6", "#2E1A4D"), "B2": ("#A63232", "#3E0D10")}

PAGES = [
  {"slug": "courses/a1", "level": "A1", "title": "كورس ألماني A1 أونلاين للمبتدئين – من الصفر مع ترينر | dabei Deutsch",
   "desc": "اتعلّم ألماني A1 من الصفر أونلاين: 5 كتب تفاعلية بفيديوهات حقيقية، ترينرز، واجبات بتصحيح فوري، وتحضير امتحان Goethe Start Deutsch 1 وtelc A1، وشهادة.",
   "h1": "كورس ألماني A1 للمبتدئين – ابدأ من الصفر صح", "lead": "مستوى A1 هو أول خطوة في الألماني: هتتعلم تعرّف بنفسك، تسأل وتجاوب في المواقف اليومية، وتفهم جمل بسيطة. وده المستوى المطلوب لتأشيرة لمّ الشمل.",
   "learn": ["تعرّف بنفسك وبعيلتك وبشغلك", "الأرقام والساعة والأيام والمواعيد", "التسوق والأكل والشرب في المطعم", "الاتجاهات والمواصلات والسكن", "الأفعال في المضارع، والأسئلة، وأدوات التعريف والنفي (kein)", "النطق الصحيح للحروف الألمانية (ä, ö, ü, ch, r)"],
   "exam": "في آخر المستوى بتمتحن امتحان A1 بنفس شكل Goethe-Zertifikat A1: Start Deutsch 1 وtelc Deutsch A1: استماع، قراءة، كتابة، وكلام. ولما تنجح بتاخد شهادة إتمام من dabei Deutsch برقم تحقق.",
   "who": ["مبتدئ تمامًا ومش عارف ولا كلمة", "مسافر لمّ شمل ومحتاج A1", "عايز أساس قوي قبل ما تكمّل لـ B1"], "dur": "حوالي شهرين (3–5 ساعات في الأسبوع)",
   "faq": [("قد إيه وقت أخلّص A1؟", "مع مذاكرة 3–5 ساعات في الأسبوع، حوالي شهرين. ولو بتذاكر أكتر ممكن أسرع."), ("محتاج أعرف حاجة قبل ما أبدأ؟", "لا خالص. الشرح بالعربي، والدروس بتبدأ من الحروف والنطق."), ("الكورس بيجهزني لامتحان جوته A1؟", "أيوه، الامتحان النهائي معمول بنفس أجزاء Start Deutsch 1، ومعاه امتحانات تجريبية.")]},
  {"slug": "courses/a2", "level": "A2", "title": "كورس ألماني A2 أونلاين – الحياة اليومية بثقة | dabei Deutsch",
   "desc": "كورس ألماني A2 أونلاين: 6 كتب تفاعلية، فيديوهات حقيقية من ألمانيا، تصحيح فوري، ترينر، وتحضير Goethe A2 وtelc A2 وشهادة.",
   "h1": "كورس ألماني A2 – اتكلم عن نفسك وحياتك بثقة", "lead": "في A2 بتبدأ تحكي عن الماضي، وتتعامل مع الدكتور والشغل والسكن، وتكتب رسايل قصيرة. ده المستوى اللي بيخليك تعيش يومك في ألمانيا من غير ما تتوه.",
   "learn": ["الماضي (Perfekt و Präteritum للأفعال المهمة)", "الجمل الجانبية مع weil و dass و wenn", "الدكتور والصحة والمواعيد", "الشغل والسكن والإجازات", "حروف الجر والـ Dativ والأفعال مع حروف جر", "كتابة إيميل وسؤال ورد في المواقف اليومية"],
   "exam": "امتحان نهاية A2 بنفس شكل Goethe-Zertifikat A2 وtelc Deutsch A2: Hören, Lesen, Schreiben, Sprechen، مع تصحيح فوري للكتابة والكلام ومراجعة الترينر، وشهادة برقم تحقق.",
   "who": ["خلّصت A1 وعايز تكمّل", "عايش في ألمانيا ومحتاج تتعامل في يومك", "محتاج A2 لشغل أو تأشيرة"], "dur": "حوالي 12 أسبوع",
   "faq": [("ينفع أبدأ A2 مباشرة؟", "لو عندك أساس A1، اعمل اختبار تحديد المستوى المجاني وهيقولك تبدأ من أنهي كتاب بالظبط."), ("فيه كلام مع حد؟", "أيوه، في الباقات اللي فيها ترينر في سيشن كلام كل أسبوع، وفي استوديو شادوينج تتمرن فيه لوحدك.")]},
  {"slug": "courses/b1", "level": "B1", "title": "كورس ألماني B1 أونلاين – للسفر والشغل والتأشيرة | dabei Deutsch",
   "desc": "كورس ألماني B1 أونلاين بمستوى احترافي: 7 كتب تفاعلية، ترينر خاص، سيشن كلام أسبوعية، محاكاة مقابلات، تصحيح فوري، وتحضير Goethe B1 وtelc B1 وÖSD B1 للسفر والشغل.",
   "h1": "كورس ألماني B1 – المستوى اللي بيفتحلك ألمانيا", "lead": "B1 هو المستوى المطلوب لأغلب تأشيرات الشغل والتدريب المهني (Ausbildung) والإقامة. هتقدر تتناقش، تعبّر عن رأيك، تكتب رسايل رسمية، وتفهم الألماني الحقيقي في الشارع والشغل.",
   "learn": ["التعبير عن الرأي والنقاش والإقناع", "Konjunktiv II، الـ Passiv، والجمل الموصولة", "كتابة رسايل رسمية وشكاوى وطلبات", "مفردات الشغل والمقابلات والحياة في ألمانيا", "فهم المذيعين والناس في الشارع (فيديوهات حقيقية)", "استراتيجيات كل جزء في امتحان B1"],
   "exam": "امتحان B1 بنفس شكل Goethe-Zertifikat B1 وtelc Deutsch B1 وÖSD B1: قراءة واستماع وكتابة وكلام بوقت، والنجاح من 60%. ومعاه امتحانات تجريبية كاملة وتحضير للامتحان الشفهي.",
   "who": ["مسافر شغل أو Ausbildung", "محتاج B1 للإقامة أو الجنسية", "عايز تتكلم بطلاقة مش بس تحفظ قواعد"], "dur": "حوالي 3 شهور",
   "faq": [("B1 كفاية للشغل في ألمانيا؟", "لأغلب الوظائف والتدريب المهني أيوه، وبعض المهن (زي التمريض والطب) بتطلب B2."), ("بتجهزوني لامتحان جوته B1 الرسمي؟", "أيوه، الامتحانات عندنا بنفس الشكل والوقت، ومعاها باقة Prüfungstraining متخصصة."), ("الشهادة بتاعتكم معتمدة؟", "شهادتنا بتثبت إنك خلصت المستوى ونجحت، ولها رقم تحقق. الامتحان الرسمي بيتعمل في مراكز جوته/telc/ÖSD.")]},
  {"slug": "courses/b2", "level": "B2", "title": "كورس ألماني B2 أونلاين – للجامعة والمهن الطبية | dabei Deutsch",
   "desc": "كورس ألماني B2 أونلاين: نقاشات متقدمة، كتابة رسمية، تصحيح فوري متقدم، ترينر، وتحضير Goethe B2 وtelc B2 للجامعة والتمريض والطب.",
   "h1": "كورس ألماني B2 – احتراف اللغة للجامعة والمهن", "lead": "B2 هو المستوى اللي بيطلبه أغلب الجامعات والمهن الطبية والتمريض. هتتعامل مع مواضيع معقدة، تكتب نصوص رسمية متماسكة، وتتكلم بطلاقة وتلقائية.",
   "learn": ["النقاش والتحليل والمقارنة في مواضيع معقدة", "Konjunktiv I والكلام غير المباشر", "التراكيب المتقدمة: Partizipialattribute، Nominalisierung", "كتابة مقالات وآراء وإيميلات رسمية", "فهم المحاضرات والأخبار والنقاشات", "تحضير امتحان B2 الرسمي بكل أجزائه"],
   "exam": "امتحان B2 بنفس شكل Goethe-Zertifikat B2 وtelc Deutsch B2، مع تصحيح مفصل للكتابة والكلام، وشهادة برقم تحقق.",
   "who": ["طالب جامعة في ألمانيا", "تمريض أو طب أو مهن تحتاج B2", "عايز توصل لمستوى احترافي"], "dur": "حوالي 3 شهور",
   "faq": [("فيه C1؟", "C1 جاي قريب. سجّل اهتمامك على واتساب ونبلغك أول ما ينزل."), ("ينفع أحضّر B2 بس للامتحان؟", "أيوه، باقة Prüfungstraining فيها 4 امتحانات تجريبية كاملة وتصحيح.")]},
  {"slug": "goethe-telc", "level": "B1", "title": "تحضير امتحان جوته وtelc وÖSD أونلاين (A1–B2) | dabei Deutsch",
   "desc": "تحضير امتحان Goethe-Zertifikat وtelc وÖSD أونلاين: امتحانات تجريبية بنفس الشكل والوقت، تصحيح فوري للكتابة والكلام وترينر، واستراتيجيات كل جزء.",
   "h1": "تحضير امتحان جوته وtelc وÖSD – ادخل الامتحان وإنت جاهز", "lead": "الامتحان الرسمي مش بس لغة، ده كمان وقت واستراتيجية. عندنا امتحانات تجريبية بنفس أجزاء Goethe وtelc وÖSD: Lesen, Hören, Schreiben, Sprechen، وبنصححلك الكتابة والكلام بالتفصيل.",
   "learn": ["شكل كل جزء في الامتحان والوقت المسموح", "استراتيجيات القراءة والاستماع (مسموح تسمع مرتين بس)", "كتابة الرسايل والمقالات بالشكل اللي المصحح عايزه", "محاكاة الامتحان الشفهي مع ترينر", "تصحيح فوري + ملاحظات الترينر", "شهادة نتيجة بتفاصيل كل مهارة"],
   "exam": "باقة Prüfungstraining: 4 امتحانات تجريبية كاملة بوقت، تصحيح الكتابة والكلام، ومحاكاة الامتحان الشفهي، لمستويات A1 وA2 وB1 وB2.",
   "who": ["عندك ميعاد امتحان رسمي قريب", "سقطت في جزء ومحتاج تقويه", "عايز تعرف مستواك الحقيقي قبل ما تدفع رسوم الامتحان"], "dur": "6 أسابيع",
   "faq": [("الامتحانات عندكم زي الرسمي بالظبط؟", "نفس الأجزاء والوقت ونوع الأسئلة، بس الأسئلة أصلية من عندنا مش منقولة من الامتحانات الرسمية."), ("بتسجلوني في الامتحان الرسمي؟", "بنساعدك تختار المركز والميعاد، والتسجيل بيكون في مراكز جوته/telc/ÖSD.")]},
  {"slug": "german-for-work", "level": "B1", "title": "ألماني للسفر والشغل في ألمانيا – من الصفر لـ B1 | dabei Deutsch",
   "desc": "برنامج Ziel Deutschland: ألماني من الصفر لـ B1 للسفر والشغل والتدريب المهني، مع ترينر، تحضير امتحان، CV بالألماني، تدريب مقابلات، ومساعدة في خطوات السفر.",
   "h1": "ألماني للسفر والشغل في ألمانيا – خطة كاملة لحد ما توصل", "lead": "لو هدفك تشتغل أو تعمل Ausbildung في ألمانيا، اللغة هي المفتاح. برنامج Ziel Deutschland بياخدك من الصفر لحد B1 مع ترينر، وبيجهزك للامتحان والمقابلة والسفر نفسه.",
   "learn": ["A1 → A2 → B1 بخطة واضحة ومواعيد", "ألماني الشغل: المقابلات، الإيميلات، الحديث مع الزملاء", "CV وخطاب دافع (Anschreiben) بالألماني", "تدريب على مقابلات الشغل بالألماني", "خطوات التأشيرة والأوراق والوصول (Anmeldung، بنك، تأمين)", "التواصل مع الجالية العربية في ألمانيا"],
   "exam": "في آخر كل مستوى امتحان بنظام جوته وtelc، وفي الآخر تحضير مكثف لامتحان B1 الرسمي المطلوب للتأشيرة.",
   "who": ["عايز Ausbildung أو شغل في ألمانيا", "تمريض ومهن صحية (بتكمّل لـ B2)", "عايز تسافر وإنت فاهم كل خطوة"], "dur": "6–9 شهور",
   "faq": [("بتوفروا شغل؟", "بنساعدك تجهز ملفك وتتدرب على المقابلات، وبنبعتلك فرص من شركائنا لما توصل للمستوى المطلوب."), ("أبدأ إزاي؟", "اعمل اختبار تحديد المستوى المجاني، وكلمنا على واتساب نعملك خطة.")]},
  {"slug": "german-online-egypt", "level": "A1", "title": "أفضل كورس ألماني أونلاين في مصر – بالجنيه المصري | dabei Deutsch",
   "desc": "كورس ألماني أونلاين في مصر من A1 لـ B2 بأسعار بالجنيه: كتب تفاعلية، ترينرز مصريين، سيشن كلام أسبوعية، محاكاة مقابلات، امتحانات بنظام جوته، وشهادة. اختبار مستوى مجاني.",
   "h1": "كورس ألماني أونلاين في مصر – من بيتك وبالجنيه المصري", "lead": "مش محتاج تروح معهد ولا تضيّع وقت في المواصلات. dabei Deutsch منصة كاملة لتعلم الألماني أونلاين من أي مكان في مصر، بأسعار بالجنيه، ودفع سهل، ومتابعة حقيقية من ترينر.",
   "learn": ["كل المستويات من A1 لـ B2 (23 كتاب و217 درس)", "شرح بالعربي وأمثلة من الحياة الحقيقية", "واجب بعد كل درس بيتصحح فورًا", "سيشن كلام أسبوعية مع ترينر", "متابعة على واتساب ودعم فني", "امتحانات وشهادة لكل مستوى"],
   "exam": "كل مستوى بيخلص بامتحان بنظام جوته وtelc، وشهادة برقم تحقق تقدر تحطها في الـ CV.",
   "who": ["طالب أو خريج عايز يسافر", "موظف محتاج الألماني للشغل", "أي حد عايز يتعلم بمرونة من البيت"], "dur": "مرن حسب الباقة",
   "faq": [("الدفع إزاي؟", "بالجنيه المصري، بتختار الباقة وبنكمل معاك على واتساب بطرق الدفع المتاحة."), ("فيه تجربة مجانية؟", "أيوه، بعد اختبار تحديد المستوى تقدر تجرّب أول وحدة A1.1 ببلاش.")]},
]

from guides import GUIDES
PAGES += GUIDES
from landing_en import EN, UI

def loc(p, lang):
    """the page in one language: English replaces the texts it has; source links keep their URL (None = keep the original label)"""
    if lang == "ar": return p
    q = dict(p); en = EN[p["slug"]]
    q.update({k: v for k, v in en.items() if k != "links"})
    if p.get("links"): q["links"] = [((en.get("links") or [None] * len(p["links"]))[i] or l, u) for i, (l, u) in enumerate(p["links"])]
    return q

PRE = {"ar": "", "en": "/en"}

def body(p, u):
    """optional article body (sections: [(heading, paragraph or [items])]) and official sources (links: [(label, url)])"""
    e = html.escape; out = ""
    if p.get("sections"):
        parts = []
        for h, t in p["sections"]:
            inner = (f'<ul class="ck">' + "".join(f'<li><svg class="ic"><use href="/assets/icons.svg#i-check"/></svg><span>{e(x)}</span></li>' for x in t) + "</ul>") if isinstance(t, list) else f"<p>{e(t)}</p>"
            parts.append(f'<h2 style="font-size:24px">{e(h)}</h2>{inner}')
        out += f'<section class="lc" style="padding-top:0"><div class="wrap"><article class="card" style="max-width:860px;margin:0 auto;line-height:1.9">{"".join(parts)}</article></div></section>\n'
    if p.get("links"):
        out += ('<section style="padding-top:0"><div class="wrap"><div class="card rel" style="max-width:860px;margin:0 auto"><h3>{e(u["src_h"])}</h3>'
                + "".join(f'<a href="{e(u)}" target="_blank" rel="noopener">{e(l)} ↗</a>' for l, u in p["links"])
                + '<p class="muted" style="margin-top:12px">{e(u["src_note"])}</p></div></div></section>\n')
    return out


WEEKS = {"A1": 8, "A2": 12, "B1": 12, "B2": 12}  # typical weeks per level at about 4 hours a week (llms.txt)

ART = {"A1": "l-a1-bahnhof", "A2": "a2-fahrrad", "B1": "l-b1-uni-sprechstunde", "B2": "l-b2-mitarbeitergespraech"}

def page(p0, lang="ar"):
    p, u = loc(p0, lang), UI[lang]; other = "en" if lang == "ar" else "ar"
    url = f"{D}{PRE[lang]}/{p['slug']}/"; alt = f"{D}{PRE[other]}/{p['slug']}/"
    c1, c2 = LV[p["level"]]
    faq_ld = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]}
    course = {"@type": "Course", "name": p["h1"], "description": p["desc"], "inLanguage": "de", "educationalLevel": p["level"],
              "provider": {"@type": "EducationalOrganization", "name": "dabei Deutsch", "url": D + "/"},
              "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "inLanguage": lang,
                                    "courseSchedule": {"@type": "Schedule", "duration": "PT4H", "repeatFrequency": "P1W", "repeatCount": WEEKS[p["level"]]}},
              "offers": {"@type": "Offer", "category": "Paid", "priceCurrency": "EGP", "url": D + "/#packages"}}
    crumbs = {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": D + "/"}, {"@type": "ListItem", "position": 2, "name": p["h1"], "item": url}]}
    org = {"@type": "EducationalOrganization", "@id": D + "/#org", "name": "dabei Deutsch", "url": D + "/", "logo": {"@type": "ImageObject", "url": D + "/assets/icon-512.png", "width": 512, "height": 512}}
    is_level = p["slug"].startswith("courses/")
    if is_level:
        course.update({"@id": url+"#course", "url": url, "courseCode": p["level"], "image": D + "/learn/img/gen/" + ART[p["level"]] + ".webp"})
    if p.get("kind") == "guide":
        main = {"@type": "Article", "headline": p["h1"], "description": p["desc"], "inLanguage": lang, "about": u["about"],
                "author": {"@id": D + "/#org"}, "publisher": {"@id": D + "/#org"}, "datePublished": p.get("date", "2026-12-02"), "dateModified": p.get("date", "2026-12-02"), "mainEntityOfPage": url, "image": D + "/assets/og.jpg"}
        graph = [org, main, faq_ld, crumbs]
    else:
        graph = [course, faq_ld, crumbs]
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    e = html.escape
    others = [loc(x, lang) for x in PAGES if x["slug"] != p["slug"]]
    photo = f'<img src="/learn/img/gen/{ART[p["level"]]}.webp" width="520" height="360" fetchpriority="high" alt="">' if is_level else ""
    return f"""<!doctype html>
<html lang="{lang}" dir="{'rtl' if lang == 'ar' else 'ltr'}" data-force-lang="{lang}">
<head>
<meta charset="utf-8">
<title>{e(p['title'])}</title>
<meta name="description" content="{e(p['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="{lang}" href="{url}"><link rel="alternate" hreflang="{other}" href="{alt}"><link rel="alternate" hreflang="x-default" href="{D}/{p['slug']}/">
<meta property="og:type" content="website"><meta property="og:site_name" content="dabei Deutsch"><meta property="og:url" content="{url}"><meta property="og:title" content="{e(p['title'])}"><meta property="og:description" content="{e(p['desc'])}"><meta property="og:image" content="{D}/assets/og.jpg"><meta property="og:locale" content="{u['locale']}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{D}/assets/og.jpg">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B1222">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/fonts/main.css">
<script src="/assets/i18n.js"></script><link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">{ld}</script>
<style>.lh{{background:linear-gradient(150deg,{c1},{c2});color:#fff;padding:64px 0 70px}}.lh .crumb{{font-size:14px;opacity:.85}}.lh .crumb a{{color:#fff}}.lh h1{{font-size:clamp(30px,4vw,48px);margin:14px 0 12px}}.lh p{{font-size:19px;opacity:.92;max-width:760px}}.lh .lvb{{display:inline-block;font:900 20px var(--fl);background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);border-radius:10px;padding:4px 12px}}
.lc ul.ck{{list-style:none;padding:0;margin:0}}.lc ul.ck li{{display:flex;gap:10px;padding:8px 0;border-bottom:1px dashed var(--line)}}.lc ul.ck li .ic{{color:var(--ok);margin-top:3px}}.rel a{{display:block;padding:10px 0;border-bottom:1px solid var(--line);text-decoration:none;font-weight:600}}.rel a:hover{{color:var(--red)}}</style>
<link rel="stylesheet" href="/assets/landing.css">
<link rel="stylesheet" href="/assets/ds.css">
</head>
<body>
<section class="lh"><div class="wrap"><div><div class="crumb"><a href="/">dabei Deutsch</a> › {e(p['h1'].split('–')[0].strip())} · <a href="{PRE[other]}/{p['slug']}/" hreflang="{other}" lang="{other}">{u['other_note']}</a></div>
<span class="lvb" style="margin-top:14px">{p['level']}</span><h1>{e(p['h1'])}</h1><p>{e(p['lead'])}</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px"><a class="btn gold" href="/test/">{e(u['test'])}</a><a class="btn ghost" style="color:#fff" href="/#packages">{e(u['packages'])}</a></div></div>{photo}</div></section>
<section class="lc" style="padding-top:56px"><div class="wrap grid g2" style="align-items:start">
<div class="card"><h2 style="font-size:26px">{e(p.get('learn_h', u['learn_h']))}</h2><ul class="ck">{''.join(f'<li><svg class="ic"><use href="/assets/icons.svg#i-check"/></svg><span>{e(x)}</span></li>' for x in p['learn'])}</ul></div>
<div><div class="card"><h2 style="font-size:26px">{e(p.get('exam_h', u['exam_h']))}</h2><p class="muted">{e(p['exam'])}</p><p><b>{u['dur']}</b> {e(p['dur'])}</p></div>
<div class="card" style="margin-top:16px"><h2 style="font-size:22px">{e(p.get('who_h', u['who_h']))}</h2><ul class="ck">{''.join(f'<li><svg class="ic"><use href="/assets/icons.svg#i-user-check"/></svg><span>{e(x)}</span></li>' for x in p['who'])}</ul></div></div>
</div></section>
{body(p, u)}<section style="padding-top:0"><div class="wrap"><div class="card" style="text-align:center;background:linear-gradient(135deg,#FFF4CC,#fff)"><h2 style="font-size:26px">{e(u['how_h'])}</h2><p class="muted" style="max-width:760px;margin:0 auto 16px">{e(u['how'])}</p><a class="btn navy" href="/#tour">{e(u['tour'])}</a> <a class="btn gold" href="/test/">{e(u['start'])}</a></div></div></section>
<section style="padding-top:0"><div class="wrap grid g2" style="align-items:start"><div><h2 style="font-size:26px">{e(u['faq_h'])}</h2>{''.join(f'<details class="q"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in p['faq'])}</div>
<div class="card rel"><h3>{e(u['rel_h'])}</h3>{''.join(f'<a href="{PRE[lang]}/{o["slug"]}/">{e(o["h1"].split("–")[0].strip())}</a>' for o in others)}<a href="/test/">{e(u['rel_test'])}</a></div></div></section>
<script src="/assets/site.js"></script><script>DD.mount();</script>
</body>
</html>
"""

for p in PAGES:
    for lang in ("ar", "en"):
        d = os.path.join(ROOT, PRE[lang].strip("/"), p["slug"]); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(page(p, lang))
    print("landing:", p["slug"], "(ar, en)")
# sitemap
import re
sm = os.path.join(ROOT, "sitemap.xml"); s = open(sm, encoding="utf-8").read()
for p in PAGES:
    for pre in PRE.values(): s = re.sub(r"<url><loc>" + re.escape(f"{D}{pre}/{p['slug']}/") + r"</loc>.*?</url>\n?", "", s)
add = "".join(f'<url><loc>{D}{pre}/{p["slug"]}/</loc><lastmod>2026-12-16</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n' for p in PAGES for pre in PRE.values())
s = s.replace("</urlset>", add + "</urlset>"); open(sm, "w", encoding="utf-8").write(s)
