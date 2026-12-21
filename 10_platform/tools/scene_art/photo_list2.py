#!/usr/bin/env python3
"""Second photo list (owner, 2026-12): every picture outside the lesson pictures of PHOTO_LIST_AR.md, with its own
name prefix so the two lists never collide:
  r-<id>          reading stories (learn/reading.json): own photo per story
  rd-practice-*   the daily practice article (rotates through 7 places, today one drawing for all)
  rd-<category>   fallback photo per daily-news category, for an article without its own picture
  web-*           public pages (home hero, sign-in, shop, Arcade backgrounds)
Writes docs/photos/PHOTO_LIST_2_AR.md and photo_list_2.csv. Run from 10_platform."""
import collections, csv, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PUB = os.path.join(ROOT, "public")
OUT = os.path.join(os.path.dirname(ROOT), "docs", "photos")
rows = []
def add(cat, prio, name, lv, title, photo): rows.append([cat, prio, name, lv, title, photo])

# 1. reading stories
d = json.load(open(os.path.join(PUB, "learn", "reading.json"), encoding="utf-8"))
texts = d.get("texts") or d.get("items") or []
used = collections.Counter(t.get("img") for t in texts)
for t in texts:
    img = str(t.get("img") or "")
    if img.startswith("gen/" + t["id"]): continue                      # already has its own lesson picture (list 1)
    drawn, shared = img.endswith(".svg"), used[t.get("img")] > 1 or not img.startswith(("gen/", t["id"]))
    prio = "1" if drawn else "2"
    why = "الصورة الحالية رسمة بسيطة" if drawn and not shared else "الصورة الحالية رسمة لقصة تانية" if drawn else "الصورة الحالية صورة عامة للمكان مش للقصة"
    add("قصص القراءة", prio, "r-" + t["id"], t.get("lv", ""), f'{t.get("title", "")} · {t.get("ar", "")}',
        f'صورة لموضوع القصة: {t.get("ar", "")}. ({why})')

# 2. daily practice: the 7 places of practiceOfDay in _worker.js
w = open(os.path.join(PUB, "_worker.js"), encoding="utf-8").read()
for de, ar_, en, service in re.findall(r'\["(\w+)","([^"]+)","([^"]+)","([^"]+)","[^"]+","[^"]+"\]', w[w.index("async function practiceOfDay"):][:2500]):
    slug = re.sub(r"[^a-z]", "", de.lower().replace("ü", "ue").replace("ä", "ae").replace("ö", "oe"))
    act = {"Bücher tauschen": "بيبدّلوا كتب", "Deutsch üben": "بيتمرّنوا على الألماني", "Fahrräder reparieren": "بيصلّحوا عجل",
           "zusammen singen": "بيغنّوا مع بعض (كورال)", "Tischtennis spielen": "بيلعبوا بينج بونج", "Bilder malen": "بيرسموا لوحات", "Suppe kochen": "بيطبخوا شوربة"}.get(service, service)
    add("القراءة اليومية: تمرين اليوم", "1", "rd-practice-" + slug, "A1", f"{de} · {ar_}", f"{ar_} في ألمانيا وناس {act} ({service}).")

# 3. daily news: one fallback per category
CAT_AR = {"Wissenschaft": "علوم: معمل أو باحثين", "Technologie": "تكنولوجيا: أجهزة وشاشات وناس بتستخدمها", "KI": "ذكاء اصطناعي: شخص بيشتغل مع كمبيوتر/روبوت",
          "Gesundheit": "صحة: دكتور/ة أو رياضة وأكل صحي", "Psychologie": "علم نفس: جلسة كلام هادية أو شخص بيفكر", "Wirtschaft": "اقتصاد: سوق، فلوس، أو مكتب",
          "Karriere": "شغل ومستقبل مهني: مقابلة شغل أو مكتب", "Bildung": "تعليم: فصل أو مكتبة وطلاب", "Umwelt": "بيئة: طاقة شمسية، رياح، أو إعادة تدوير",
          "Geschichte": "تاريخ: مبنى أو أثر تاريخي في ألمانيا", "Kultur": "ثقافة: مسرح، متحف، أو حفلة", "Reisen": "سفر: قطر، مطار، أو مسافرين في مدينة",
          "Lifestyle": "أسلوب حياة: كافيه أو ناس في المدينة", "Sport": "رياضة: كورة، جري، أو جيم", "Gesellschaft": "مجتمع: ناس مختلفة في شارع أو ميدان",
          "Politik": "سياسة: البرلمان أو انتخابات", "Unterhaltung": "ترفيه: سينما، تلفزيون، أو مهرجان", "Ernährung": "أكل وتغذية: أكل صحي أو مطبخ",
          "Natur": "طبيعة: غابة، جبال، أو بحيرة في ألمانيا", "Persönliche Entwicklung": "تطوير الذات: شخص بيتعلم أو بيكتب أهدافه"}
cats = re.search(r"RD_CATS = \[([^\]]+)\]", w).group(1)
for c in re.findall(r'"([^"]+)"', cats):
    slug = re.sub(r"[^a-z]+", "-", c.lower().replace("ü", "ue").replace("ä", "ae").replace("ö", "oe").replace("ß", "ss")).strip("-")
    add("القراءة اليومية: أقسام الأخبار", "2", "rd-" + slug, "", c, CAT_AR.get(c, c) + ". (بتظهر لو الخبر ملوش صورة)")

# 4. public pages
add("صفحات الموقع", "1", "web-home-hero", "", "الصفحة الرئيسية", "صورة واجهة أفقية واسعة: برلين أو مدينة ألمانية جميلة (نهر/ترام/مباني)، فيها مساحة فاضية على جنب للكلام. بتتستخدم كمان كخلفية في صفحة الدخول والمتجر والألعاب.")
add("صفحات الموقع", "2", "web-signin", "", "صفحة الدخول والتسجيل", "صورة طولية: طالب/ة بيذاكر ألماني على لابتوب أو كتاب في جو مريح.")
add("صفحات الموقع", "2", "web-shop", "", "متجر الكتب", "كتب ألماني على مكتب مع كوباية قهوة ولابتوب، إضاءة طبيعية.")

rows.sort(key=lambda r: (r[0] != "صفحات الموقع", r[0], r[1], r[3], r[2]))
os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "photo_list_2.csv"), "w", encoding="utf-8-sig", newline="") as fh:
    cw = csv.writer(fh); cw.writerow(["القسم", "الأولوية", "اسم الملف", "المستوى", "الموضوع", "الصورة لازم توضّح", "المصدر (رابط)", "الرخصة / التصريح"])
    for r in rows: cw.writerow(r + ["", ""])
md = ["# قائمة الصور الحقيقية – الجزء التاني", "",
      f"العدد: **{len(rows)} صورة**، منفصلة تمامًا عن القائمة الأولى. كل الأسامي هنا بتبدأ بـ `r-` أو `rd-` أو `web-`، فمفيش اسم بيتكرر مع القائمة الأولى.", "",
      "**نفس المواصفات:** صورة حقيقية أفقية (3:2، ويفضّل 1536×1024 أو أكبر)، من غير كلام مكتوب ومن غير علامة مائية، وتتسمّى باسم الملف بالظبط (jpg أو png أو webp).", "",
      "**الأولوية:** 1 = مهمة دلوقتي، 2 = تحسين (الصورة الحالية مقبولة بس مش مخصوصة للموضوع).", "",
      "**على الدرايف:** فولدر منفصل اسمه `photos-2`.", ""]
cur = None
for cat, prio, name, lv, title, photo in rows:
    if cat != cur:
        cur = cat; n = sum(1 for r in rows if r[0] == cat)
        md += ["", f"## {cat} ({n})", "", "| اسم الملف | الأولوية | المستوى | الموضوع | الصورة لازم توضّح |", "|---|---|---|---|---|"]
    md.append(f"| `{name}` | {prio} | {lv} | {title.replace('|', '/')} | {photo.replace('|', '/')} |")
open(os.path.join(OUT, "PHOTO_LIST_2_AR.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
print(len(rows), "rows;", collections.Counter(r[0] for r in rows))
