"""Generates the HTML for every marketing image (posts, ads, offers, Facebook logo/cover).
render.js turns each HTML file into a PNG of the exact size.
Run: python3 build.py && node render.js"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "html")
os.makedirs(OUT, exist_ok=True)
SITE = "dabeideutsch.com"
WA = "01011876425"

CSS = """
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;600;700;800;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:"IBM Plex Sans Arabic","Inter",sans-serif;direction:rtl;color:#fff;background:#0B1222;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(900px 600px at 85% -10%,rgba(242,183,5,.28),transparent 60%),radial-gradient(800px 700px at -10% 110%,rgba(75,63,181,.45),transparent 60%),linear-gradient(160deg,#16213A,#0B1222 70%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:54px 54px;mask-image:linear-gradient(180deg,#000,transparent 85%)}
.wrap{position:absolute;inset:0;padding:64px 64px 56px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.logo{height:62px}
.num{font:800 30px "Inter";color:#0B1222;background:#F2B705;border-radius:16px;padding:8px 18px;direction:ltr}
.pill{display:inline-flex;gap:10px;align-items:center;background:rgba(242,183,5,.14);border:1.5px solid rgba(242,183,5,.5);color:#FFD34D;border-radius:999px;padding:10px 22px;font-weight:600;font-size:28px;margin-top:44px;align-self:flex-start}
h1{font-weight:700;font-size:76px;line-height:1.22;margin-top:26px;letter-spacing:-.5px}
h1 em{font-style:normal;color:#F2B705}
.sub{font-size:34px;line-height:1.6;color:#C9D2E6;margin-top:20px;font-weight:500}
.de{font-family:"Inter";direction:ltr;unicode-bidi:isolate}
.shot{margin-top:auto;border-radius:26px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.55);border:2px solid rgba(255,255,255,.14);background:#fff}
.shot .bar{height:44px;background:#EEF1F7;display:flex;gap:9px;align-items:center;padding:0 18px;direction:ltr}
.shot .bar i{width:13px;height:13px;border-radius:50%;background:#D5DAE5}.shot .bar i:first-child{background:#FF6159}.shot .bar i:nth-child(2){background:#FFBD2E}.shot .bar i:nth-child(3){background:#28C840}
.shot .bar span{margin-inline-start:14px;font:600 18px "Inter";color:#5D6678;background:#fff;border-radius:8px;padding:4px 14px}
.shot{flex:1 1 auto;display:flex;flex-direction:column;min-height:300px}.shot .ph{flex:1;background-repeat:no-repeat;background-color:#fff}
.cta{display:flex;justify-content:space-between;align-items:center;margin-top:34px;gap:20px}
.btn{background:#F2B705;color:#0B1222;font-weight:700;font-size:36px;border-radius:20px;padding:20px 34px;box-shadow:0 14px 36px rgba(242,183,5,.35)}
.url{font:700 32px "Inter";color:#fff;direction:ltr}
.url small{display:block;font:500 22px "IBM Plex Sans Arabic";color:#9AA6C4;direction:rtl;text-align:left}
.list{list-style:none;margin-top:30px;display:grid;gap:18px}
.list li{display:flex;gap:16px;align-items:flex-start;font-size:40px;line-height:1.45;font-weight:500}
.list li b{flex:none;width:46px;height:46px;border-radius:14px;background:#F2B705;color:#0B1222;display:grid;place-items:center;font:800 26px "Inter";margin-top:2px}
.ribbon{position:absolute;top:0;left:0;right:0;background:linear-gradient(90deg,#B3122A,#D7263D);color:#fff;text-align:center;font-weight:700;font-size:30px;padding:14px}
.price{display:flex;align-items:baseline;gap:16px;direction:rtl}
.price .n{font:900 120px/1 "Inter";color:#F2B705;letter-spacing:-3px}
.price .c{font-size:40px;font-weight:700}
.price .o{font:600 44px "Inter";color:#8C97B3;text-decoration:line-through}
.off{background:#D7263D;color:#fff;font:800 40px "Inter";border-radius:18px;padding:8px 20px;direction:ltr}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:36px}
.card{background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.14);border-radius:24px;padding:26px 28px}
.card.hot{border-color:#F2B705;background:rgba(242,183,5,.1)}
.card h3{font:800 34px "Inter";direction:ltr;text-align:right}
.card p{color:#C9D2E6;font-size:24px;margin-top:4px}
.card .p{display:flex;gap:12px;align-items:baseline;margin-top:14px}
.card .p b{font:900 52px "Inter";color:#F2B705}
.card .p s{font:600 28px "Inter";color:#8C97B3}
.card .p span{font-size:24px;font-weight:600}
.tag{display:inline-block;background:#F2B705;color:#0B1222;font-weight:700;font-size:20px;border-radius:10px;padding:3px 12px;margin-bottom:10px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:28px;color:#9AA6C4;font-size:24px}
"""

LOGO = '<img class="logo" src="../img/logo-dark.svg" alt="">'


def page(name, w, h, body, extra=""):
    html = f"""<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>:root{{--w:{w}px;--h:{h}px}}{CSS}{PHONE_CSS}{extra}</style></head>
<body><div class="bg"></div><div class="grid"></div>{body}</body></html>"""
    open(os.path.join(OUT, name + ".html"), "w", encoding="utf-8").write(html)
    return {"name": name, "w": w, "h": h}


# zoom (x times the width) and focus point (x%, y%) for each screenshot, so details stay readable on a phone
CROP = {"dashboard.webp": (1.75, 22, 0), "test.webp": (1.8, 55, 18), "book.webp": (1.55, 62, 28), "video.webp": (1.9, 100, 30),
        "homework.webp": (1.7, 45, 25), "shadow.webp": (1.6, 20, 30), "cert.webp": (1.25, 50, 0)}


def shot(img, url=SITE):
    z, x, y = CROP.get(img, (1, 50, 0))
    return (f'<div class="shot"><div class="bar"><i></i><i></i><i></i><span>{url}</span></div>'
            f'<div class="ph" style="background-image:url(../img/{img});background-size:{z * 100:.0f}% auto;background-position:{x}% {y}%"></div></div>')


def cta(text="ابدأ مجانًا"):
    return f'<div class="cta"><div class="btn">{text} ←</div><div class="url">{SITE}<small>واتساب: {WA}</small></div></div>'



PHONE_CSS = """
.stage{flex:1;display:flex;gap:34px;align-items:flex-end;margin-top:26px;min-height:0}
.phone{flex:none;width:440px;height:100%;max-height:700px;background:#0A0F1C;border-radius:62px;padding:14px;box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.12);position:relative;overflow:hidden}
.phone .scr{width:100%;height:100%;border-radius:50px;overflow:hidden;background:#fff;position:relative}
.phone .scr img{width:100%;display:block}
.phone .scr::after{content:"";position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(transparent,rgba(255,255,255,.95))}
.phone .notch{position:absolute;top:22px;left:50%;transform:translateX(-50%);width:120px;height:30px;border-radius:20px;background:#0A0F1C;z-index:2}
.phone.b{position:absolute;width:330px;height:560px;left:-10px;bottom:-30px;transform:rotate(-6deg)}
.feats{flex:1;display:grid;gap:18px;align-self:center}
.feat{background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.14);border-radius:24px;padding:22px 24px;font-size:30px;font-weight:600;line-height:1.4;display:flex;gap:14px;align-items:flex-start}
.feat i{font-style:normal;font-size:34px;line-height:1}
.paper{flex:none;width:470px;transform:rotate(-3deg);border-radius:10px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6);align-self:center}
.paper img{width:100%;display:block}
"""


def phone(img, offset=0, cls=""):
    return f'<div class="phone {cls}"><div class="notch"></div><div class="scr"><img src="../img/{img}" style="margin-top:-{offset}px"></div></div>'


def stage(visual, feats):
    f = "".join(f'<div class="feat"><i>{e}</i><span>{t}</span></div>' for e, t in feats)
    return f'<div class="stage">{visual}<div class="feats">{f}</div></div>'

JOBS = []

# ---------------- 10 posts, 1080x1350 (4:5, best for Facebook/Instagram feed) ----------------
POSTS = [
    ("🚀 أطلقنا dabei Deutsch", "اتعلّم ألماني بجد… <em>وكمّل لحد ما توصل</em>", "من A1 لـ B2: كتب تفاعلية، ترينرز حقيقيين، سيشنز كلام ومحاكاة مقابلات — كله في مكان واحد.", phone("m_home.png", 60),
     [("🎬", "فيديوهات حقيقية من ألمانيا"), ("⚡", "تصحيح فوري للواجبات"), ("👩‍🏫", "ترينر + سيشن كلام أسبوعية")], "ابدأ مجانًا"),
    ("🎯 اختبار مستوى مجاني", "اعرف مستواك <em>الحقيقي</em> في 40 دقيقة", "بنفس أجزاء امتحان جوته وtelc، وترينر معتمد بيراجع تسجيلك وكتابتك.", phone("m_test.png", 90),
     [("📘", "قواعد ومفردات"), ("🎧", "قراءة واستماع"), ("✍️", "كتابة وكلام + تقرير مفصّل")], "اختبر مستواك"),
    ("🎁 فصل كامل مجانًا", "جرّب قبل ما تدفع: <em>24 ساعة مجانًا</em>", "فصل A1.2 كامل لأي حساب جديد. من غير كارت ولا دفع.", phone("m_video.png", 120),
     [("🎬", "فيديو + تفريغ متزامن"), ("🎙️", "شادوينج بصوتك"), ("📝", "واجب بيتصحح فورًا")], "جرّب الفصل المجاني"),
    ("🎬 من شوارع ألمانيا", "تفريغ <em>بيمشي مع الكلام</em>… سطر بسطر", "كل جملة بتنوّر وهي بتتقال بالظبط. دوس على أي سطر والفيديو يروح له.", phone("m_transcript.png", 20),
     [("⏱️", "توقيت دقيق لكل جملة"), ("🔁", "سرعة 0.75× لحد 1.5×"), ("⭐", "احفظ الكلمات لفلاش كاردز")], "شوف بنفسك"),
    ("👩‍🏫 ترينرز 24 ساعة للمشتركين", "اسأل في أي وقت… <em>والشرح على طول</em>", "إجابات فورية لأسئلتك بالعربي، والترينرز بيتابعوك ويراجعوا كل حاجة.", phone("m_coach.png", 60),
     [("💬", "بالعربي والألماني"), ("✅", "يصحح ويشرح السبب"), ("🕐", "ترينرز للمشتركين 24 ساعة")], "اسأل دلوقتي"),
    ("🎙️ استوديو الشادوينج", "اتكلم <em>زي الألمان</em>", "اسمع الجملة، سجّل صوتك، وقارن نطقك كلمة بكلمة.", phone("m_shadow.png", 40),
     [("👂", "اسمع النطق الأصلي"), ("🎤", "سجّل وقارن"), ("📈", "تابع تقدّمك")], "ابدأ التمرين"),
    ("📝 واجب بيتصحح فورًا", "اكتب… <em>وشوف غلطك اتصلّح</em>", "درجة لكل مهارة، والغلط بالأحمر والصح بالأخضر، ونسخة محسّنة من كلامك — والترينر بيراجع.", phone("m_homework.png", 150),
     [("🎯", "درجة لكل مهارة"), ("🟢", "التصحيح مع السبب"), ("👩‍🏫", "مراجعة من الترينر")], "اعرف أكتر"),
    ("🏅 امتحانات وشهادة", "امتحن بنظام <em>جوته وtelc</em>… وخد شهادتك", "امتحان لكل مستوى بنفس الأجزاء والتوقيت، وشهادة برقم تحقق أونلاين تحطها في الـ CV.", '<div class="paper"><img src="../img/cert.webp"></div>',
     [("📋", "4 أجزاء زي الامتحان الرسمي"), ("🔎", "رقم تحقق أونلاين"), ("💼", "تنفعك في الشغل والسفر")], "اعرف أكتر"),
]


def post(i, pill, h1, sub, visual, feats, btn):
    body = f'<div class="wrap"><div class="top">{LOGO}<div class="num">{i:02d}/10</div></div><div class="pill" style="margin-top:34px">{pill}</div><h1 style="font-size:70px;margin-top:20px">{h1}</h1><p class="sub" style="font-size:31px;margin-top:14px">{sub}</p>{stage(visual, feats)}{cta(btn)}</div>'
    return page(f"post_{i:02d}", 1080, 1350, body)


for k, p in enumerate(POSTS, 1):
    JOBS.append(dict(post(k, *p), out="posts"))

# post 9: packages & prices
PK = [("A1 · Start", "من الصفر لأول جملة", 999, 1500, ""), ("B1 · Selbstständig", "الأكثر طلبًا للسفر والشغل", 1599, 2400, "للسفر"),
      ("Pro + Trainer", "ترينر خاص + سيشنز كلام", 2999, 4500, "الأكثر طلبًا"), ("Komplett A1 → B2", "الرحلة كلها لحد B2", 9999, 16000, "أوفر سعر")]
cards = "".join(f'<div class="card{" hot" if t else ""}">{f"<span class=tag>{t}</span>" if t else ""}<h3>{n}</h3><p>{d}</p><div class="p"><b>{a:,}</b><span>ج.م</span><s>{o:,}</s></div></div>' for n, d, a, o, t in PK)
JOBS.append(dict(page("post_09", 1080, 1350, f'<div class="ribbon">🔥 عرض الافتتاح – الأسعار دي لأول 100 مشترك</div><div class="wrap" style="padding-top:110px"><div class="top">{LOGO}<div class="num">09/10</div></div><h1 style="font-size:66px">باقات تناسب <em>هدفك</em></h1><p class="sub">ادفع على مستواك، أو خد الرحلة كلها بأوفر سعر. وتقدر تفصّل باقتك بنفسك.</p><div class="cards">{cards}</div><div style="margin-top:auto">{cta("اختار باقتك")}</div></div>'), out="posts"))

# post 10: last chance
JOBS.append(dict(page("post_10", 1080, 1350, f'''<div class="wrap"><div class="top">{LOGO}<div class="num">10/10</div></div>
<div class="pill" style="background:rgba(215,38,61,.18);border-color:#D7263D;color:#FF8A99">⏳ آخر فرصة</div>
<h1 style="font-size:88px">الأسعار دي <em>لأول 100</em> مشترك بس</h1>
<p class="sub">بعدها الأسعار هترجع لطبيعتها. ابدأ النهارده بالاختبار المجاني أو الفصل المجاني، واحجز مكانك.</p>
<ul class="list"><li><b>1</b>اعمل اختبار المستوى المجاني</li><li><b>2</b>جرّب فصل كامل 24 ساعة</li><li><b>3</b>كلمنا على واتساب ونفعّلك في نفس اليوم</li></ul>
<div style="margin-top:auto;display:flex;gap:20px;align-items:center"><div class="off">-33%</div><div class="sub" style="margin:0">على كل الباقات · خصم حقيقي من السعر الأصلي</div></div>
{cta("احجز مكانك")}</div>'''), out="posts"))

# ---------------- ads: feed 1080x1080 + story 1080x1920 ----------------
ADS = [
    ("ad_test", "🎯 مجانًا · 40 دقيقة", "اعرف مستواك في الألماني <em>بنظام جوته</em>", "تقرير تفصيلي لكل مهارة + فصل مجاني 24 ساعة.", ("m_test.png", 90), [("📘", "قواعد وقراءة"), ("🎧", "استماع"), ("✍️", "كتابة وكلام")], "ابدأ الاختبار"),
    ("ad_trial", "🎁 من غير دفع", "فصل ألماني كامل <em>مجانًا 24 ساعة</em>", "فيديوهات حقيقية، تفريغ متزامن، شادوينج وتصحيح فوري.", ("m_video.png", 120), [("🎬", "فيديو + تفريغ"), ("🎙️", "شادوينج"), ("⚡", "تصحيح فوري")], "جرّب الآن"),
    ("ad_offer", "🔥 عرض الافتتاح", 'كورسات ألماني A1→B2 <em>بخصم <span class="de">33%</span></em>', "لأول 100 مشترك فقط · ترينرز + سيشنز كلام + شهادة.", ("m_dashboard.png", 150), [("👩‍🏫", "ترينر خاص"), ("🗣️", "سيشن كلام أسبوعية"), ("🏅", "شهادة برقم تحقق")], "احجز مكانك"),
]
for name, pill, h1, sub, (img, off), feats, btn in ADS:
    JOBS.append(dict(page(name + "_feed", 1080, 1080, f'<div class="wrap" style="padding:52px"><div class="top">{LOGO}</div><div class="pill" style="margin-top:24px">{pill}</div><h1 style="font-size:60px;margin-top:14px">{h1}</h1><p class="sub" style="font-size:28px;margin-top:8px">{sub}</p>{stage(phone(img, off), feats)}{cta(btn)}</div>', ".phone{width:330px;max-height:470px}.feat{font-size:26px;padding:16px 20px}"), out="ads"))
    JOBS.append(dict(page(name + "_story", 1080, 1920, f'<div class="wrap" style="padding:150px 70px 230px"><div class="top">{LOGO}</div><div class="pill">{pill}</div><h1 style="font-size:84px">{h1}</h1><p class="sub" style="font-size:38px">{sub}</p>{stage(phone(img, off), feats)}{cta(btn)}</div>', ".phone{width:500px;max-height:900px}"), out="ads"))

# ---------------- offers ----------------
OFFERS = [
    ("offer_launch", "🔥 عرض الافتتاح", 'خصم <em><span class="de">33%</span></em> على كل الباقات', "لأول 100 مشترك. السعر ثابت طول مدة باقتك.",
     [("A1 · Start", 999, 1500), ("B1 · Selbstständig", 1599, 2400), ("Pro + Trainer", 2999, 4500)], None, None),
    ("offer_friend", "🤝 هات صاحبك", 'اشترك مع صاحبك… <em>وخدوا <span class="de">10%</span> زيادة</em>', 'خصم إضافي <span class="de">10%</span> ليك ولصاحبك لما تشتركوا مع بعض.',
     [], ("m_dashboard.png", 150), [("1️⃣", "اختاروا الباقة"), ("2️⃣", "ابعتوا الاسمين على واتساب"), ("3️⃣", "كل واحد ياخد خصم إضافي")]),
    ("offer_komplett", "💎 الرحلة كلها", 'Komplett A1 → B2 <em>+ شهر Speaking Club هدية</em>', "من الصفر لـ B2 بأوفر سعر، ومعاه شهر سيشنز كلام مجانًا.",
     [("Komplett A1 → B2", 9999, 16000)], ("m_packages.png", 40), [("📚", "23 كتاب A1 → B2"), ("👩‍🏫", "ترينر + سيشنز"), ("🎁", "شهر Speaking Club هدية")]),
]
for name, pill, h1, sub, items, ph, feats in OFFERS:
    rows = "".join(f'<div class="card" style="display:flex;justify-content:space-between;align-items:center"><h3>{n}</h3><div class="p" style="margin:0"><b>{a:,}</b><span>ج.م</span><s>{o:,}</s></div></div>' for n, a, o in items)
    vis = f'<div style="display:grid;gap:18px;margin-top:30px">{rows}</div>' if rows else ""
    if ph:
        vis += stage(phone(*ph), feats)
    else:
        vis += '<div class="stage" style="align-items:center"><div class="feats"><div class="feat"><i>✅</i><span>السعر ثابت طول مدة باقتك</span></div><div class="feat"><i>⚡</i><span>تفعيل في نفس اليوم</span></div><div class="feat"><i>🎁</i><span>اختبار مستوى + فصل مجاني قبل ما تدفع</span></div></div></div>'
    JOBS.append(dict(page(name, 1080, 1350, f'<div class="wrap"><div class="top">{LOGO}</div><div class="pill">{pill}</div><h1>{h1}</h1><p class="sub">{sub}</p>{vis}{cta("كلمنا على واتساب")}</div>'), out="offers"))

# ---------------- Facebook profile picture + cover ----------------
JOBS.append(dict(page("fb_profile", 1080, 1080, '<div style="position:absolute;inset:0;display:grid;place-items:center"><img src="../img/icon.svg" style="width:760px;height:760px;border-radius:0"></div>', "body{background:#1E2A44}.bg,.grid{display:none}"), out="logo"))
JOBS.append(dict(page("fb_cover", 1640, 624, f'''<div class="wrap" style="padding:0;display:grid;place-items:center">
<div style="width:1100px;display:flex;align-items:center;justify-content:space-between;gap:40px">
<div><div class="pill" style="margin:0;font-size:24px">A1 → B2 · ترينرز + سيشنز كلام</div><h1 style="font-size:64px;margin-top:18px">اتعلّم ألماني بجد… <em>وكمّل لحد ما توصل</em></h1>
<p class="sub" style="font-size:28px;margin-top:10px">اختبار مستوى مجاني · فصل مجاني 24 ساعة · شهادة برقم تحقق</p>
<div class="url" style="margin-top:18px;font-size:30px;text-align:right">{SITE}</div></div>
<img src="../img/logo-dark.svg" style="width:340px;flex:none"></div></div>'''), out="logo"))
JOBS.append(dict(page("logo_light_bg", 2000, 520, '<div style="position:absolute;inset:0;display:grid;place-items:center"><img src="../img/logo.svg" style="width:1800px"></div>', "body{background:#fff}.bg,.grid{display:none}"), out="logo"))
JOBS.append(dict(page("logo_dark_bg", 2000, 520, '<div style="position:absolute;inset:0;display:grid;place-items:center"><img src="../img/logo-dark.svg" style="width:1800px"></div>', "body{background:#0B1222}.bg,.grid{display:none}"), out="logo"))

json.dump(JOBS, open(os.path.join(HERE, "jobs.json"), "w"), ensure_ascii=False, indent=1)
print(len(JOBS), "designs")
