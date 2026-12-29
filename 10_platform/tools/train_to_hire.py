"""Train to Hire (call-centre German) public page: /train-to-hire/ (Arabic) and /en/train-to-hire/ (English).

The page sells the programme and collects two kinds of requests, both into the existing questions inbox (admin «الأسئلة»),
so sales sees every field without a new table: candidates (topic "Train to Hire · متقدم") and companies that want
trained candidates (topic "Train to Hire · شركة"). Market facts are our own summary of the published ads already used
in the app's call-centre guide (content/learn/interview.json), with their sources linked. No price is printed here:
prices are set in the admin and need the owner's approval. We promise training and recommendation, never a job.

usage: python3 tools/train_to_hire.py   (then tools/stamp_assets.py and tools/sitemap_images.py)
"""
import html, json, os, re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
D = "https://dabeideutsch.com"; SLUG = "train-to-hire"; DATE = "2026-12-15"
PRE = {"ar": "", "en": "/en"}
SRC = [("Concentrix · Indeed", "https://eg.indeed.com/q-call-center-german-%D9%88%D8%B8%D8%A7%D8%A6%D9%81.html"),
       ("Teleperformance / Majorel · Wuzzuf", "https://wuzzuf.net/jobs/p/CLo1f4b8z87R-German-Customer-Service-Representative-Teleperformance---Egypt-Cairo-Egypt"),
       ("Foundever · Careers Egypt", "https://jobs.foundever.com/go/Jobs-in-Egypt/9235700/")]

T = {
 "ar": {
  "title": "Train to Hire: ألماني للكول سنتر في مصر – تدرّب حتى تصبح جاهزًا للتعيين | dabei Deutsch",
  "desc": "برنامج dabei Deutsch لتجهيزك لوظائف خدمة العملاء بالألماني في القاهرة: لغة من B1 حتى C1، مكالمات حقيقية، أنواع الحسابات، محاكي مقابلة بالذكاء الاصطناعي، وترشيح أفضل المتدربين للشركات.",
  "crumb": "Train to Hire", "other": "English", "eyebrow": "برنامج Train to Hire · كول سنتر ألماني",
  "h1": "تدرّب على الألماني الذي يطلبونه في الكول سنتر… حتى تصبح جاهزًا للتعيين",
  "lead": "ليس كورس لغة فقط: نعمل معك على الألماني من B1 حتى C1، وعلى المكالمة نفسها، وعلى اختبارات التعيين والمقابلة. وأفضل المتدربين نرشحهم لشركات تبحث عن متحدثين بالألمانية.",
  "cta1": "قدّم في البرنامج", "cta2": "نحن شركة ونبحث عن مرشحين",
  "kpi": [("B2", "المستوى الذي تطلبه أغلب الإعلانات"), ("6", "مراحل تدريب حتى الجاهزية"), ("24/7", "محاكي مقابلة ومكالمات بالألماني"), ("1:1", "متابعة ترينر وتقييم جاهزية")],
  "mod_h": "البرنامج: 6 مراحل",
  "mods": [
   ("clipboard-check", "1 · تحديد المستوى والخطة", ["اختبار مستوى مجاني (قراءة واستماع وقواعد وكتابة وكلام)", "خطة بالأسابيع حتى B2 وبعدها C1 حسب وقتك", "هدف واضح: أي حساب يناسبك"]),
   ("book", "2 · الألماني من B1 إلى B2 ثم C1", ["كتب تفاعلية بفيديو ونص وتمارين", "جلسة محادثة أسبوعية مع ترينر", "تصحيح فوري للكتابة والكلام"]),
   ("headset", "3 · ألماني المكالمة (Kundenservice)", ["الترحيب والتعريف وأسلوب «Sie»", "فهم المشكلة وطرح أسئلة توضيحية وتلخيص الحل", "تهجئة الأسماء والإيميلات والأرقام والعناوين والتواريخ", "العميل المتضايق: تهدئة وتعاطف وتصعيد بأدب"]),
   ("layers", "4 · أنواع الحسابات", ["طلبات أونلاين ومرتجعات واسترداد المال", "اتصالات وإنترنت: فواتير وأعطال", "IT Service Desk: كلمة مرور وحسابات ودعم فني بسيط", "سفر وطيران: حجز وتغيير وإلغاء"]),
   ("keyboard", "5 · مهارات العمل", ["كتابة رسائل بريد وشات بالألماني بسرعة وبلا أخطاء", "تذاكر الـ CRM ومؤشرات الأداء (مدة المكالمة، الحل من أول مرة، رضا العميل)", "سرعة الكتابة على الكيبورد والعمل بالورديات"]),
   ("user-check", "6 · جاهزية التعيين", ["CV بالألماني والإنجليزي", "تمرين على اختبارات اللغة والكمبيوتر الأونلاين", "مقابلات ومكالمات تجريبية بالمحاكي ومع الترينر", "تقييم جاهزية نهائي وشهادة برقم تحقق"])],
  "how_h": "كيف يسير البرنامج؟",
  "how": [("1", "قدّم من النموذج في الأسفل"), ("2", "اختبار مستوى مجاني ومكالمة تعارف"), ("3", "تدريب على اللغة والمكالمة"), ("4", "تقييم جاهزية"), ("5", "ترشيح الجاهزين للشركات")],
  "mkt_h": "ماذا يقول السوق؟",
  "mkt": ["في القاهرة شركات خدمة عملاء عالمية تعلن باستمرار عن وظائف لمن يتكلّمون ألماني (هاتف، دردشة، بريد إلكتروني) لعملاء في ألمانيا والنمسا وسويسرا.",
          "إعلان منشور لوظيفة خدمة عملاء بالألماني في القاهرة الجديدة طلب B2 وذكر راتب ثابت 43,000 جنيه لوردية صباحية.",
          "إعلانات أقدم لوظيفة ألماني C1 ذكرت من 19,500 إلى 29,500 جنيه + عمولات.",
          "التعيين غالبًا فيه اختبار لغة أونلاين واختبار كمبيوتر وكتابة، وبعدها مقابلة."],
  "mkt_note": "هذا ملخص بأسلوبنا من إعلانات منشورة (ديسمبر 2026). الرواتب والشروط تتغيّر وتختلف حسب الحساب والوردية، فافتح المصدر وتأكد. نحن لسنا وكالة توظيف ولا نضمن وظيفة: نضمن تدريبًا جادًا وتقييمًا صريحًا، ونرشّح من هو جاهز فعلًا.",
  "src_h": "المصادر",
  "ap_h": "قدّم في البرنامج", "ap_x": "املأ البيانات وسنتواصل معك على واتساب خلال يوم عمل، ونرسل لك اختبار المستوى المجاني.",
  "f": {"name": "الاسم بالكامل", "phone": "رقم الهاتف (واتساب)", "email": "البريد الإلكتروني", "city": "المدينة", "level": "مستواك في الألماني الآن",
        "levels": ["مبتدئ", "A1", "A2", "B1", "B2", "C1 أو أعلى", "لا أعرف"], "when": "متى يمكنك أن تبدأ العمل؟", "whens": ["فورًا بعد التدريب", "خلال 3 شهور", "خلال 6 شهور", "ليس الآن"],
        "shift": "الشيفت المناسب", "shifts": ["أي شيفت", "صباحي", "مسائي"], "exp": "هل عملت في كول سنتر من قبل؟", "exps": ["لا", "نعم، بالإنجليزي", "نعم، بالألماني", "نعم، لغة أخرى"],
        "edu": "المؤهل (اختياري)", "note": "هل تريد أن تضيف شيئًا؟ (اختياري)", "consent": "أوافق على التواصل معي، وأوافق على مشاركة ملفي مع شركات توظيف شريكة بعد أن أصبح جاهزًا.", "send": "أرسل طلبي",
        "ok": "وصلنا طلبك ✓ سنتواصل معك على واتساب قريبًا.", "co": "اسم الشركة", "cname": "اسمك", "role": "وظيفتك", "need": "الوظائف المطلوبة (عدد، مستوى اللغة، المكان، موعد البدء)", "send2": "أرسل الطلب",
        "ok2": "وصلنا طلبكم ✓ سنتواصل معكم خلال يوم عمل."},
  "hr_h": "للشركات: هل تحتاجون إلى متحدثين بالألمانية؟", "hr_x": "ندرّب مرشحين على ألماني خدمة العملاء ونقيّمهم قبل أن نرشحهم. أخبرونا باحتياجكم (المستوى، العدد، الحساب، المكان، موعد البدء) ونجهّز لكم دفعة مناسبة. تفاصيل الشراكة تُحدَّد مع كل شركة.",
  "hr_pts": ["ملف لكل مرشح: مستوى اللغة بتقييم مستقل، تسجيل صوتي، وتقرير الترينر", "تدريب مخصص على مصطلحات حسابكم قبل البدء", "دفعات منتظمة حسب احتياجكم"],
  "faq_h": "أسئلة شائعة",
  "faq": [("كم سعر البرنامج؟", "السعر يُحدَّد حسب مستواك ونقطة البداية. راسلنا على واتساب أو قدّم من النموذج، وسنرسل لك الخطة والسعر بعد اختبار المستوى المجاني."),
          ("هل الوظيفة مضمونة؟", "لا. نحن لسنا وكالة توظيف. نضمن تدريبًا جادًا وتقييمًا صريحًا، ومن يصل إلى الجاهزية نرشّحه لفرص عند الشركات التي نتواصل معها."),
          ("هل يجب أن أعرف الألمانية قبل أن أبدأ؟", "لا، يمكنك أن تبدأ من الصفر. لكن الطريق أطول: من الصفر إلى B2 غالبًا سنة تقريبًا، ومن B1 إلى B2 حوالي 3–4 شهور حسب مذاكرتك."),
          ("لماذا B2 بالذات؟", "أغلب إعلانات الكول سنتر الألماني تطلب B2، وبعضها يقبل B1 لحسابات أسهل أو يطلب C1 لحسابات أصعب."),
          ("لمن ستذهب بياناتي؟", "لن نشارك ملفك مع أي شركة إلا بموافقتك، وبعد أن تصبح جاهزًا.")],
  "rel": [("/german-for-work/", "ألماني للسفر والعمل"), ("/goethe-telc/", "تحضير جوته وtelc"), ("/test/", "اختبار المستوى المجاني")],
 },
 "en": {
  "title": "Train to Hire: German for Call-Centre Jobs in Egypt – Train Until You Are Hire-Ready | dabei Deutsch",
  "desc": "dabei Deutsch prepares you for German-language customer-service jobs in Cairo: German from B1 up to C1, real call practice, account types, an interview and call simulator, and recommendation of the best trainees to companies.",
  "crumb": "Train to Hire", "other": "العربية", "eyebrow": "Train to Hire · German call-centre track",
  "h1": "Learn the German call centres ask for… until you are ready to be hired",
  "lead": "Not just a language course: we work on your German from B1 up to C1, on the call itself, and on the hiring tests and interview. Our best trainees are recommended to companies looking for German speakers.",
  "cta1": "Apply to the programme", "cta2": "We are a company and need candidates",
  "kpi": [("B2", "the level most job ads ask for"), ("6", "training stages to hire-readiness"), ("24/7", "interview and call simulator in German"), ("1:1", "trainer follow-up and readiness check")],
  "mod_h": "The programme: 6 stages",
  "mods": [
   ("clipboard-check", "1 · Level and plan", ["Free placement test (reading, listening, grammar, writing, speaking)", "A week-by-week plan to B2 and on to C1 that fits your time", "A clear target: which account suits you"]),
   ("book", "2 · German from B1 to B2, then C1", ["Interactive books with video, transcript and exercises", "Weekly speaking sessions with a trainer", "Instant feedback on writing and speaking"]),
   ("headset", "3 · Call German (Kundenservice)", ["Greeting, introducing yourself and the formal «Sie»", "Understanding the problem, asking follow-up questions, summarising the solution", "Spelling names, e-mails, numbers, addresses and dates", "Upset customers: calming, empathy, polite escalation"]),
   ("layers", "4 · Account types", ["Online orders, returns and refunds", "Telecom and internet: bills and faults", "IT service desk: passwords, accounts, first-level support", "Travel and airlines: booking, changes, cancellations"]),
   ("keyboard", "5 · Job skills", ["Writing e-mails and chats in German quickly and correctly", "CRM tickets and KPIs (call length, first-contact resolution, satisfaction)", "Typing speed and shift work"]),
   ("user-check", "6 · Hire-readiness", ["CV in German and English", "Practice for online language and computer tests", "Mock interviews and calls with the simulator and your trainer", "Final readiness check and a verifiable certificate"])],
  "how_h": "How it works",
  "how": [("1", "Apply with the form below"), ("2", "Free placement test and intro call"), ("3", "Language and call training"), ("4", "Readiness check"), ("5", "Ready trainees are recommended to companies")],
  "mkt_h": "What the market says",
  "mkt": ["Global customer-service companies in Cairo regularly advertise German-speaking jobs (phone, chat, e-mail) for customers in Germany, Austria and Switzerland.",
          "One published ad for a German customer-service role in New Cairo asked for B2 and named a fixed 43,000 EGP for a morning shift.",
          "Older ads for a German C1 agent named 19,500–29,500 EGP plus commission.",
          "Hiring usually includes an online language test, computer and typing tests, then an interview."],
  "mkt_note": "Our own summary of published ads (December 2026). Pay and conditions change and depend on the account and shift: open the source and check. We are not a recruitment agency and do not guarantee a job: we guarantee serious training and an honest assessment, and we recommend those who are truly ready.",
  "src_h": "Sources",
  "ap_h": "Apply to the programme", "ap_x": "Fill in your details and we will contact you on WhatsApp within one working day and send you the free placement test.",
  "f": {"name": "Full name", "phone": "Mobile number (WhatsApp)", "email": "E-mail", "city": "City", "level": "Your German level now",
        "levels": ["Beginner", "A1", "A2", "B1", "B2", "C1 or higher", "Not sure"], "when": "When could you start working?", "whens": ["Right after the training", "Within 3 months", "Within 6 months", "Not yet"],
        "shift": "Preferred shift", "shifts": ["Any", "Morning", "Evening"], "exp": "Call-centre experience?", "exps": ["No", "Yes, in English", "Yes, in German", "Yes, another language"],
        "edu": "Education (optional)", "note": "Anything else (optional)", "consent": "You may contact me, and share my profile with partner employers once I am ready.", "send": "Send my application",
        "ok": "Application received ✓ We will contact you on WhatsApp soon.", "co": "Company", "cname": "Your name", "role": "Your role", "need": "Roles needed (number, language level, location, start date)", "send2": "Send request",
        "ok2": "Request received ✓ We will get back to you within one working day."},
  "hr_h": "For companies: need German speakers?", "hr_x": "We train candidates in customer-service German and assess them before we recommend them. Tell us what you need (level, number, account, location, start date) and we will prepare a matching group. Partnership terms are agreed with each company.",
  "hr_pts": ["A profile for every candidate: independently assessed level, a voice recording and the trainer's report", "Training on your account's vocabulary before day one", "Regular groups to match your hiring plan"],
  "faq_h": "Frequently asked questions",
  "faq": [("How much does it cost?", "The price depends on your level and starting point. Message us on WhatsApp or apply with the form, and we will send the plan and price after the free placement test."),
          ("Is a job guaranteed?", "No. We are not a recruitment agency. We guarantee serious training and an honest assessment, and we recommend those who reach readiness to the companies we work with."),
          ("Do I need German before I start?", "No, you can start from zero, but the road is longer: zero to B2 usually takes about a year, B1 to B2 about 3–4 months depending on your study time."),
          ("Why B2?", "Most German call-centre ads ask for B2; some accept B1 for easier accounts or ask for C1 for harder ones."),
          ("Who gets my data?", "We never share your profile with a company without your consent, and only once you are ready.")],
  "rel": [("/en/german-for-work/", "German for work and moving"), ("/en/goethe-telc/", "Goethe and telc preparation"), ("/test/", "Free placement test")],
 },
}

CSS = """.th{background:linear-gradient(150deg,#0B1222,#1E2A44 60%,#3B2A6E);color:#fff;padding:60px 0 66px}.th .crumb{font-size:14px;opacity:.85}.th .crumb a{color:#fff}
.th .eb{display:inline-block;margin-top:14px;font-weight:700;color:#0B1222;background:#F2B705;border-radius:30px;padding:5px 14px;font-size:14px}
.th h1{font-size:clamp(28px,3.8vw,46px);margin:14px 0 12px;max-width:900px}.th p{font-size:19px;opacity:.92;max-width:780px}.th .cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-top:-34px}.kp .card{text-align:center}.kp b{display:block;font:900 30px var(--fl,Inter);color:#1E2A44}
.md{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px}.md h3{display:flex;gap:10px;align-items:center;font-size:19px;margin:0 0 8px}.md h3 .ic{color:#5B3A8E}
.md ul{margin:0;padding-inline-start:18px;line-height:1.8}.st{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;counter-reset:s}
.st>div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px}.st b{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#F2B705;color:#0B1222;font-weight:900;margin-bottom:6px}
.mk li{margin-bottom:8px}.mk .src a{display:inline-block;margin:4px 0 0;margin-inline-end:14px;font-weight:600}
.fg{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.fg .w{grid-column:1/-1}@media(max-width:640px){.fg{grid-template-columns:1fr}}
.ck2{display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:14px}.ck2 input{margin-top:4px;width:18px;height:18px;flex:none}"""


def page(lang):
    t, e = T[lang], html.escape
    other = "en" if lang == "ar" else "ar"
    url, alt = f"{D}{PRE[lang]}/{SLUG}/", f"{D}{PRE[other]}/{SLUG}/"
    f = t["f"]
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "Course", "name": t["h1"], "description": t["desc"], "inLanguage": "de", "educationalLevel": "B1–C1",
         "provider": {"@type": "EducationalOrganization", "name": "dabei Deutsch", "url": D + "/"},
         "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "inLanguage": lang}, "offers": {"@type": "Offer", "category": "Paid", "priceCurrency": "EGP", "url": url}},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in t["faq"]]},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": D + "/"}, {"@type": "ListItem", "position": 2, "name": t["crumb"], "item": url}]}]}
    sel = lambda name, label, opts, i: f'<div><label class="f" for="{i}">{e(label)}</label><select class="f" id="{i}" name="{name}">' + "".join(f"<option>{e(o)}</option>" for o in opts) + "</select></div>"
    inp = lambda name, label, i, extra="", w=False: f'<div{" class=\"w\"" if w else ""}><label class="f" for="{i}">{e(label)}</label><input class="f" id="{i}" name="{name}" {extra}></div>'
    ic = lambda n: f'<svg class="ic"><use href="/assets/icons.svg#i-{n}"/></svg>'
    mods = "".join(f'<div class="card"><h3>{ic(i)} {e(h)}</h3><ul>' + "".join(f"<li>{e(x)}</li>" for x in li) + "</ul></div>" for i, h, li in t["mods"])
    labels = json.dumps({"ok": f["ok"], "ok2": f["ok2"], "k": {"email": f["email"], "city": f["city"], "level": f["level"], "when": f["when"], "shift": f["shift"], "exp": f["exp"], "edu": f["edu"], "note": f["note"],
                         "co": f["co"], "role": f["role"], "need": f["need"]}}, ensure_ascii=False)
    return f"""<!doctype html>
<html lang="{lang}" dir="{'rtl' if lang == 'ar' else 'ltr'}" data-force-lang="{lang}">
<head>
<meta charset="utf-8">
<title>{e(t['title'])}</title>
<meta name="description" content="{e(t['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="{lang}" href="{url}"><link rel="alternate" hreflang="{other}" href="{alt}"><link rel="alternate" hreflang="x-default" href="{D}/{SLUG}/">
<meta property="og:type" content="website"><meta property="og:site_name" content="dabei Deutsch"><meta property="og:url" content="{url}"><meta property="og:title" content="{e(t['title'])}"><meta property="og:description" content="{e(t['desc'])}"><meta property="og:image" content="{D}/assets/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="{'ar_EG' if lang == 'ar' else 'en_US'}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{D}/assets/og.jpg">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B1222">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/fonts/main.css">
<script src="/assets/i18n.js"></script><link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
<link rel="stylesheet" href="/assets/ds.css">
</head>
<body data-live-config>
<section class="th"><div class="wrap"><div class="crumb"><a href="/">dabei Deutsch</a> › {e(t['crumb'])} · <a href="{PRE[other]}/{SLUG}/" hreflang="{other}" lang="{other}">{e(t['other'])}</a></div>
<span class="eb">{e(t['eyebrow'])}</span><h1>{e(t['h1'])}</h1><p>{e(t['lead'])}</p>
<div class="cta"><a class="btn gold" href="#apply">{e(t['cta1'])}</a><a class="btn ghost" style="color:#fff;border-color:rgba(255,255,255,.5)" href="#hr">{e(t['cta2'])}</a></div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="kp">{''.join(f'<div class="card"><b>{e(a)}</b><span class="muted">{e(b)}</span></div>' for a, b in t['kpi'])}</div></div></section>
<section style="padding-top:20px"><div class="wrap"><h2 style="font-size:28px">{e(t['mod_h'])}</h2><div class="md">{mods}</div></div></section>
<section style="padding-top:0"><div class="wrap"><h2 style="font-size:26px">{e(t['how_h'])}</h2><div class="st">{''.join(f'<div><b>{n}</b><div>{e(x)}</div></div>' for n, x in t['how'])}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="card mk"><h2 style="font-size:26px;margin-top:0">{e(t['mkt_h'])}</h2><ul>{''.join(f'<li>{e(x)}</li>' for x in t['mkt'])}</ul>
<p class="muted small">{e(t['mkt_note'])}</p><div class="src"><b>{e(t['src_h'])}:</b> {''.join(f'<a href="{e(u)}" target="_blank" rel="noopener nofollow">{e(l)} ↗</a>' for l, u in SRC)}</div></div></div></section>
<section style="padding-top:0" id="apply"><div class="wrap grid g2" style="align-items:start">
<div class="card"><h2 style="font-size:26px;margin-top:0">{e(t['ap_h'])}</h2><p class="muted">{e(t['ap_x'])}</p>
<form method="post" action="#" id="tf"><div class="fg">
{inp('name', f['name'], 'tf_name', 'required maxlength="80" autocomplete="name"', True)}
{inp('phone', f['phone'], 'tf_phone', 'required inputmode="tel" maxlength="30" autocomplete="tel" placeholder="01xxxxxxxxx"')}
{inp('email', f['email'], 'tf_mail', 'type="email" maxlength="120" autocomplete="email"')}
{inp('city', f['city'], 'tf_city', 'maxlength="60" autocomplete="address-level2"')}
{sel('level', f['level'], f['levels'], 'tf_level')}
{sel('when', f['when'], f['whens'], 'tf_when')}
{sel('shift', f['shift'], f['shifts'], 'tf_shift')}
{sel('exp', f['exp'], f['exps'], 'tf_exp')}
{inp('edu', f['edu'], 'tf_edu', 'maxlength="100"')}
<div class="w"><label class="f" for="tf_note">{e(f['note'])}</label><textarea class="f" id="tf_note" name="note" rows="3" maxlength="800"></textarea></div></div>
<label class="ck2"><input type="checkbox" name="consent" required> <span>{e(f['consent'])}</span></label>
<div id="ts1" style="margin-top:10px"></div><button class="btn gold block" style="margin-top:12px">{e(f['send'])}</button><div class="msg" id="tm" role="status"></div></form></div>
<div class="card" id="hr"><h2 style="font-size:26px;margin-top:0">{e(t['hr_h'])}</h2><p class="muted">{e(t['hr_x'])}</p><ul class="ck" style="list-style:none;padding:0">{''.join(f'<li style="display:flex;gap:8px;padding:6px 0">{ic("check")}<span>{e(x)}</span></li>' for x in t['hr_pts'])}</ul>
<form method="post" action="#" id="hf"><div class="fg">
{inp('co', f['co'], 'hf_co', 'required maxlength="100" autocomplete="organization"', True)}
{inp('name', f['cname'], 'hf_name', 'required maxlength="80" autocomplete="name"')}
{inp('role', f['role'], 'hf_role', 'maxlength="80" autocomplete="organization-title"')}
{inp('phone', f['phone'], 'hf_phone', 'required inputmode="tel" maxlength="30" autocomplete="tel"')}
{inp('email', f['email'], 'hf_mail', 'type="email" maxlength="120" autocomplete="email"')}
<div class="w"><label class="f" for="hf_need">{e(f['need'])}</label><textarea class="f" id="hf_need" name="need" rows="3" maxlength="1200" required></textarea></div></div>
<div id="ts2" style="margin-top:10px"></div><button class="btn navy block" style="margin-top:12px">{e(f['send2'])}</button><div class="msg" id="hm" role="status"></div></form></div>
</div></section>
<section style="padding-top:0"><div class="wrap grid g2" style="align-items:start"><div><h2 style="font-size:26px">{e(t['faq_h'])}</h2>{''.join(f'<details class="q"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in t['faq'])}</div>
<div class="card rel">{''.join(f'<a href="{h}" style="display:block;padding:10px 0;border-bottom:1px solid var(--line);font-weight:600;text-decoration:none">{e(l)}</a>' for h, l in t['rel'])}</div></div></section>
<script src="/assets/site.js"></script>
<script>
(async () => {{
  const {{ $, post }} = DD, X = {labels};
  await DD.mount();
  const t1 = await DD.turnstile($("#ts1")), t2 = await DD.turnstile($("#ts2"));
  // every field goes into the questions inbox as labelled lines, so sales can answer without opening anything else
  const lines = (d, keys) => keys.filter((k) => d[k]).map((k) => `${{X.k[k]}}: ${{d[k]}}`).join("\\n");
  const send = (form, msgEl, topic, keys, ts, ok) => form.addEventListener("submit", async (ev) => {{
    ev.preventDefault(); const d = Object.fromEntries(new FormData(form)), m = $(msgEl); m.className = "msg"; m.textContent = "…";
    const body = (d.co ? `${{X.k.co}}: ${{d.co}}\\n` : "") + lines(d, keys) + `\\n${{location.origin + location.pathname}}`;
    const r = await post("/api/question", {{ name: d.name, phone: d.phone, topic, message: body, ts: ts() }});
    m.className = "msg " + (r.ok ? "ok" : "err"); m.textContent = r.ok ? ok : (r.error || "✗"); if (r.ok) form.reset();
  }});
  send($("#tf"), "#tm", "Train to Hire · متقدم", ["level", "when", "shift", "exp", "city", "email", "edu", "note"], t1, X.ok);
  send($("#hf"), "#hm", "Train to Hire · شركة", ["role", "email", "need"], t2, X.ok2);
}})();
</script>
</body>
</html>
"""


for lang in ("ar", "en"):
    d = os.path.join(ROOT, PRE[lang].strip("/"), SLUG); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(page(lang))
sm = os.path.join(ROOT, "sitemap.xml"); s = open(sm, encoding="utf-8").read()
for pre in PRE.values(): s = re.sub(r"<url><loc>" + re.escape(f"{D}{pre}/{SLUG}/") + r"</loc>.*?</url>\n?", "", s)
s = s.replace("</urlset>", "".join(f'<url><loc>{D}{pre}/{SLUG}/</loc><lastmod>{DATE}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n' for pre in PRE.values()) + "</urlset>")
open(sm, "w", encoding="utf-8").write(s)
print("train-to-hire: ar, en")
