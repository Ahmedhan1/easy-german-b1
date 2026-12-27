"""SEO pass (idempotent): head tags, JSON-LD and static Arabic text for crawlers.

- Replaces everything between <!--seo--> and <!--/seo--> (or inserts it after <meta charset>) on public pages.
- Fills empty data-i18n elements with the Arabic text from assets/i18n.js, so the HTML has real content
  before JavaScript runs (the i18n script still swaps it for English/German).
RETIRED, see below: the pages carry newer heads than this file.
"""
import json, os, re, subprocess, sys

# 27 Dec 2026: the texts below are older than the pages (level B2 instead of C1, no /en/ and /de/). A run put them back on the live home page once.
if "--old-texts" not in sys.argv: sys.exit("seo.py is retired: the heads of these pages are edited in the pages themselves. Public pages: tools/public_pages.py")

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
D = "https://dabeideutsch.com"

dict_js = open(os.path.join(ROOT, "assets", "i18n.js"), encoding="utf-8").read()
m = re.search(r"const D = (\{[\s\S]*?\n  \});", dict_js)
AR = json.loads(subprocess.run(["node", "-e", f"const D={m.group(1)};const o={{}};for(const k in D)o[k]=D[k][0];process.stdout.write(JSON.stringify(o))"], capture_output=True, text=True, check=True).stdout)

PAGES = {
    "index.html": ("/", "dabei Deutsch | كورسات ألماني أونلاين من A1 لـ B2 مع ترينر",
                   "اتعلّم الألماني أونلاين من A1 إلى B2 مع مدرّب. جرّب الاستماع واختبار المستوى مجانًا، وتدرّب على المحادثة ومقابلات العمل وامتحانات Goethe وtelc.", True),
    "test/index.html": ("/test/", "اختبار تحديد مستوى الألماني مجانًا (A1–B2) بنظام جوته وtelc | dabei Deutsch",
                        "اختبار ألماني مجاني أونلاين: قواعد، قراءة، استماع، كتابة وكلام. تقرير تفصيلي وشهادة من ترينر معتمد، وتجربة مجانية لأول وحدة A1.1.", True),
    "contact.html": ("/contact", "تواصل معانا – dabei Deutsch | واتساب ومكالمة تعارف مجانية",
                     "كلم فريق dabei Deutsch على واتساب، ابعت سؤالك، أو احجز مكالمة تعارف مجانية عشان نختارلك الكورس المناسب.", True),
    "account/index.html": ("/account/", "دخول الطلاب – dabei Deutsch", "سجّل دخول أو اعمل حسابك في منصة dabei Deutsch لتعلم الألماني.", True),
    "verify/index.html": ("/verify/", "التحقق من شهادة – dabei Deutsch", "اتأكد من صحة شهادة صادرة من dabei Deutsch برقم التحقق المكتوب عليها: الاسم والمستوى والدرجة وتاريخ الإصدار.", True),
    "privacy.html": ("/privacy", "سياسة الخصوصية – dabei Deutsch", "سياسة الخصوصية وحماية البيانات في منصة dabei Deutsch.", True),
    "app/index.html": ("/app/", "منطقة الطالب – dabei Deutsch", "", False),
    "admin/index.html": ("/admin/", "لوحة التحكم – dabei Deutsch", "", False),
}

FAQ = [("أبدأ منين لو مش عارف مستوايا؟", "اعمل اختبار تحديد المستوى المجاني، وهيطلعلك مستواك في كل مهارة ومنين تبدأ، وتقدر تجرّب أول وحدة A1.1 ببلاش."),
       ("الشهادة معتمدة؟", "الشهادة صادرة من dabei Deutsch برقم تحقق أونلاين. الامتحانات الرسمية (جوته / telc / ÖSD) بتتعمل في مراكزها، وإحنا بنجهزك ليها بنفس الشكل."),
       ("مين بيصحح الواجبات؟", "الواجب بيتصحح فورًا مع شرح كل غلطة، والترينر بيراجع ويتابع معاك."),
       ("الدفع إزاي؟", "اختار الباقة واضغط اشترك، هيفتح واتساب مع فريق المبيعات ونكمل معاك طرق الدفع.")]

def ld_home():
    org = {"@type": "EducationalOrganization", "@id": D + "/#org", "name": "dabei Deutsch", "alternateName": ["dabeiDeutsch", "Dabei Deutsch", "dabeideutsch.com", "دابي دويتش", "دباي دويتش"], "url": D + "/", "logo": {"@type": "ImageObject", "url": D + "/assets/icon-512.png", "width": 512, "height": 512}, "image": D + "/assets/og.jpg",
           "description": "Online German courses A1–B2 for Arabic speakers with personal trainers, speaking sessions and interview simulations.", "slogan": "Ich bin dabei",
           "contactPoint": [{"@type": "ContactPoint", "telephone": "+201011876425", "contactType": "sales", "availableLanguage": ["ar", "en", "de"]},
                            {"@type": "ContactPoint", "telephone": "+201228275295", "contactType": "technical support", "availableLanguage": ["ar", "en", "de"]}]}
    site = {"@type": "WebSite", "@id": D + "/#site", "url": D + "/", "name": "dabei Deutsch", "alternateName": ["dabeiDeutsch", "Dabei Deutsch"], "inLanguage": ["ar", "en", "de"], "publisher": {"@id": D + "/#org"}}
    courses = [{"@type": "Course", "@id": f"{D}/courses/{lv.lower()}/#course", "url": f"{D}/courses/{lv.lower()}/", "courseCode": lv, "name": f"Deutsch {lv} – dabei Deutsch", "description": desc, "educationalLevel": lv, "inLanguage": "de",
                "provider": {"@id": D + "/#org"}, "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "inLanguage": "ar",
                                                            "courseSchedule": {"@type": "Schedule", "duration": "PT4H", "repeatFrequency": "P1W", "repeatCount": {"A1": 8, "A2": 12, "B1": 12, "B2": 12}[lv]}},
                "offers": {"@type": "Offer", "category": "Paid", "priceCurrency": "EGP", "url": D + "/#packages"}}
               for lv, desc in (("A1", "German for beginners with interactive video lessons, homework and A1 exam."), ("A2", "Everyday German with interactive books, instant homework feedback and A2 exam."),
                                ("B1", "Independent German for work and visa with trainer, speaking sessions and B1 exam."), ("B2", "Professional German for university and work with B2 exam preparation."))]
    faq = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
    index = {"@type": "ItemList", "name": "كورسات اللغة الألمانية", "itemListElement": [
        {"@type": "ListItem", "position": i, "url": course["url"], "item": {"@id": course["@id"]}}
        for i, course in enumerate(courses, 1)]}
    return {"@context": "https://schema.org", "@graph": [org, site, *courses, index, faq]}

def head(path, title, desc, index):
    url = D + path
    parts = [f"<title>{title}</title>", f'<meta name="description" content="{desc}">' if desc else "",
             f'<meta name="robots" content="{"index, follow, max-image-preview:large" if index else "noindex, nofollow"}">',
             '<meta name="theme-color" content="#0B1222"><link rel="manifest" href="/manifest.webmanifest">',
             '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/apple-touch-icon.png">']
    if index:
        parts += [f'<link rel="canonical" href="{url}">',
                  f'<link rel="alternate" hreflang="ar" href="{url}"><link rel="alternate" hreflang="en" href="{url}?lang=en"><link rel="alternate" hreflang="de" href="{url}?lang=de"><link rel="alternate" hreflang="x-default" href="{url}">',
                  f'<meta property="og:type" content="website"><meta property="og:site_name" content="dabei Deutsch"><meta property="og:url" content="{url}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">',
                  f'<meta property="og:image" content="{D}/assets/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="ar_EG"><meta property="og:locale:alternate" content="en_US"><meta property="og:locale:alternate" content="de_DE">',
                  f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="{D}/assets/og.jpg">']
    if path == "/":
        parts.append('<script type="application/ld+json">' + json.dumps(ld_home(), ensure_ascii=False) + "</script>")
    return "<!--seo-->\n" + "\n".join(p for p in parts if p) + "\n<!--/seo-->"

for rel, (path, title, desc, index) in PAGES.items():
    f = os.path.join(ROOT, rel)
    if not os.path.exists(f): continue
    s = open(f, encoding="utf-8").read()
    s = re.sub(r"<!--seo-->[\s\S]*?<!--/seo-->\n?", "", s)
    s = re.sub(r"<title>[\s\S]*?</title>", "", s, count=1)
    s = re.sub(r'<meta name="(description|robots|theme-color)"[^>]*>', "", s)
    s = re.sub(r'<meta property="og:[^"]+" content="[^"]*">', "", s)
    s = re.sub(r'<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96">', "", s)
    s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + head(path, title, desc, index), 1)
    # static Arabic text for empty data-i18n elements
    s = re.sub(r'(<([a-z0-9]+)([^>]*?)data-i18n="([a-z0-9_]+)"([^>]*)>)(</\2>)', lambda mm: mm.group(1) + (AR.get(mm.group(4), "") if isinstance(AR.get(mm.group(4)), str) else "") + mm.group(6), s)
    open(f, "w", encoding="utf-8").write(s)
    print("seo:", rel)
