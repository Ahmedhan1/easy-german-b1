#!/usr/bin/env python3
"""List every learning picture with the file name a real photo must have and a short Arabic description of what it
should show, taken from the lesson that uses it (title + situation). Writes docs/photos/PHOTO_LIST_AR.md and
docs/photos/photo_list.csv. Run from 10_platform: python3 tools/scene_art/photo_list.py"""
import csv, glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PUB = os.path.join(ROOT, "public")
OUT = os.path.join(os.path.dirname(ROOT), "docs", "photos")

idx = {}
def walk(o, f):
    if isinstance(o, dict):
        if isinstance(o.get("id"), str): idx.setdefault(o["id"], (f, o))
        for v in o.values(): walk(v, f)
    elif isinstance(o, list):
        for v in o: walk(v, f)
for f in glob.glob(os.path.join(PUB, "learn", "*.json")):
    try: walk(json.load(open(f, encoding="utf-8")), os.path.basename(f))
    except Exception: pass

# the model sentence of each grammar picture (speech bubble in tools/scene_art/topics.mjs)
bub = dict(re.findall(r'"([\w-]+)":\s*\(\)\s*=>.*?bub:\s*"([^"]+)"', open(os.path.join(os.path.dirname(__file__), "topics.mjs"), encoding="utf-8").read()))

# exercises that name their picture directly (picture description: the photo must show what the model answer says)
IMGUSE = {}
for f in glob.glob(os.path.join(PUB, "learn", "*.json")):
    try: d = json.load(open(f, encoding="utf-8"))
    except Exception: continue
    for u in (d.get("units") or []) if isinstance(d, dict) else []:
        if isinstance(u.get("img"), str): IMGUSE[u["img"].rsplit(".", 1)[0]] = (os.path.basename(f), u)
def ar(v):
    if isinstance(v, dict): return v.get("ar") or v.get("en") or v.get("de") or ""
    return v or ""
def short(s, n=170):
    s = re.sub(r"\s+", " ", str(s)).strip()
    return s if len(s) <= n else s[: n - 1].rsplit(" ", 1)[0] + "…"

MANUAL = {
    "w-course": "رف فيديوهات «كورسات»: طالب/ة قدّام لابتوب بيتابع درس ألماني أونلاين.",
    "w-kids": "رف فيديوهات «أطفال»: أطفال بيتفرجوا على برنامج تعليمي ملوّن.",
    "w-news": "رف «أخبار»: مذيعة أخبار ألمانية في استوديو.",
    "w-podcast": "رف «بودكاست»: اتنين قدّام ميكروفونات في استوديو بودكاست.",
    "w-series": "رف «مسلسلات»: ناس قاعدين على كنبة بيتفرجوا على مسلسل.",
    "airport": "مطار في ألمانيا: صالة سفر، شاشات مواعيد الرحلات، مسافرين بشنط.",
    "schule": "مدرسة ألمانية: فصل فيه سبورة وطلاب ومدرّسة.",
    "tram": "ترام (Straßenbahn) في شارع مدينة ألمانية وناس بتركب.",
    "klinik": "مستشفى/عيادة: ممرضة ودكتور مع مريض في أوضة كشف.",
    "markt": "سوق خضار وفاكهة في ميدان مدينة ألمانية.",
    "pflege": "رعاية مسنين: ممرض/ة بيساعد راجل أو ست كبار في السن.",
    "uni": "جامعة ألمانية: طلاب في قاعة محاضرات أو حرم جامعي.",
    "wohnung": "شقة في ألمانيا: أوضة معيشة بسيطة أو معاينة شقة.",
}
SECTION = {"speaking.json": ("1", "الكلام (Sprechen)"), "listening.json": ("1", "الاستماع (Hören)"), "beruf.json": ("2", "ألماني الشغل"),
           "reading.json": ("3", "القراءة"), "grammar.json": ("3", "القواعد"), "writing.json": ("3", "الكتابة"), "": ("4", "صور عامة")}

# real photos that already carry a credit (learn/img/de/credits.json) stay as they are
REAL = set(json.load(open(os.path.join(PUB, "learn", "img", "de", "credits.json"), encoding="utf-8")))
rows = []
files = sorted(glob.glob(os.path.join(PUB, "learn", "img", "gen", "*.webp")) + glob.glob(os.path.join(PUB, "learn", "img", "de", "*.webp")) + glob.glob(os.path.join(PUB, "learn", "img", "scene", "*.webp")))
for path in files:
    stem = os.path.basename(path)[:-5]; folder = os.path.relpath(os.path.dirname(path), os.path.join(PUB, "learn", "img"))
    if folder == "de" and stem in REAL: continue
    hit = idx.get(stem) or idx.get(re.sub(r"^bf-", "", stem)) if stem.startswith("bf-") else idx.get(stem)
    f, o = hit if hit else ("", {})
    lv = o.get("lv", "") if isinstance(o.get("lv", ""), str) else ""
    use = IMGUSE.get(folder + "/" + stem)
    if use and use[1].get("kind") == "bild":
        u = use[1]; f = use[0]; lv = u.get("lv", "")
        title = u.get("title", "")
        desc = "تمرين وصف صورة: الصورة لازم يبان فيها بالظبط اللي في الإجابة النموذجية: " + " ".join(l[1] for l in u.get("lines", []))
    elif stem in MANUAL: title, desc = stem, MANUAL[stem]
    elif f == "grammar.json":
        title = f'{o.get("de", "")} · {ar(o.get("ar"))}'
        desc = "موقف يومي حقيقي يوضّح القاعدة" + (f' (الجملة: «{bub[stem]}»)' if stem in bub else "") + "."
    elif f == "reading.json":
        title = f'{o.get("title", "")} · {o.get("ar", "")}'; desc = f'صورة لموضوع النص: {o.get("ar") or o.get("title")}.'
    elif f == "writing.json":
        title = f'مهمة كتابة {stem}'; desc = "الموقف اللي الطالب بيكتب عنه: " + short(ar(o.get("ar") or o.get("t")), 150)
    elif f == "beruf.json" and stem.startswith("bf-"):
        title = f'{o.get("de", "")} · {ar(o.get("t"))}'; desc = f'شخص بيشتغل في المجال ده في ألمانيا ({ar(o.get("t"))}) في مكان شغله الحقيقي.'
    elif f:
        who = " و".join(str(v) for v in (o.get("who") or {}).values()) if isinstance(o.get("who"), dict) else ""
        title = o.get("title") or o.get("t") if isinstance(o.get("t"), str) else o.get("title", "")
        title = ar(title) if isinstance(title, dict) else title
        desc = short(ar(o.get("sit")) or ar(o.get("t")), 160) + (f" (الأشخاص: {who})" if who else "")
    else:
        title, desc = stem, "مكان الصورة غير معروف: راجعها قبل الاستبدال."
    sec = SECTION.get(f, SECTION[""])
    rows.append({"priority": sec[0], "section": sec[1], "file": stem, "folder": folder, "level": lv, "title": title, "photo": desc})

rows.sort(key=lambda r: (r["priority"], r["section"], r["level"], r["file"]))
os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "photo_list.csv"), "w", encoding="utf-8-sig", newline="") as fh:
    w = csv.writer(fh); w.writerow(["اسم الملف", "الفولدر", "القسم", "المستوى", "الدرس", "الصورة لازم توضّح", "المصدر (رابط)", "الرخصة / التصريح"])
    for r in rows: w.writerow([r["file"], r["folder"], r["section"], r["level"], r["title"], r["photo"], "", ""])
md = ["# قائمة الصور الحقيقية المطلوبة", "",
      f"العدد: **{len(rows)} صورة**. سمّي كل صورة **باسم الملف بالظبط** (من غير تغيير)، وأي امتداد ينفع: jpg أو png أو webp. مثال: `s-a1-bitten.jpg`.", "",
      "**المواصفات:**", "- صورة حقيقية بالعرض (أفقية)، ويفضّل بنسبة 3:2 ومقاس 1536×1024 أو أكبر.",
      "- من غير كلام مكتوب على الصورة، ومن غير علامات مائية.",
      "- الأشخاص والمكان يناسبوا الموقف المكتوب، ويفضّل أماكن في ألمانيا أو أوروبا.",
      "- اكتب مصدر كل صورة ورخصتها في عمودي «المصدر» و«الرخصة» في ملف `photo_list.csv`، أو حطّ ملف بالمصادر جنب الصور في الدرايف.", "",
      "**على الدرايف:** فولدر واحد للصور كلها، أو نفس الفولدرات اللي في عمود «الفولدر» (gen و de و scene).", "",
      "**الأولوية:** 1 = الكلام والاستماع (أول حاجة)، 2 = ألماني الشغل، 3 = القراءة والقواعد والكتابة، 4 = صور عامة.", ""]
cur = None
for r in rows:
    if r["section"] != cur:
        cur = r["section"]; n = sum(1 for x in rows if x["section"] == cur)
        md += ["", f"## {r['priority']}. {cur} ({n})", "", "| اسم الملف | المستوى | الدرس | الصورة لازم توضّح |", "|---|---|---|---|"]
    md.append(f"| `{r['file']}` | {r['level']} | {str(r['title']).replace('|', '/')} | {str(r['photo']).replace('|', '/')} |")
open(os.path.join(OUT, "PHOTO_LIST_AR.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
print(len(rows), "rows;", sum(1 for r in rows if "غير معروف" in r["photo"]), "unknown")
