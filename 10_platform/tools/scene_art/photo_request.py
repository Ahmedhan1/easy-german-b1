#!/usr/bin/env python3
"""Writes docs/photos/IMAGES_NEEDED_3.xlsx: every picture still wanted from the owner, one row each, with a prompt ready to paste.
Run from 10_platform: python3 tools/scene_art/photo_request.py   (needs openpyxl). File names = the names the import expects."""
import json, re
import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
P = "public/learn/"
KS = "Cute 3D animated children's picture book style, soft light, bright happy colours, friendly faces, modest clothes with long sleeves and long trousers, no text, no letters, no watermark, "
PH = "Realistic professional photo in Germany, natural daylight, sharp, modest business or work clothes, relaxed natural expressions, correct hands, no readable text, no logos, no alcohol, no watermark, horizontal 3:2. Scene: "
WHO = {"L": "Lina (7-year-old girl, short brown bob hair, yellow sweater, blue trousers)", "O": "Omar (8-year-old boy, black curly hair, green sweater, brown trousers)",
       "M": "the mother (long blue dress, light grey hijab)", "F": "the father (short black hair, blue shirt)", "T": "the teacher (woman, brown hair, long blue cardigan)"}
kids = json.load(open(P + "lv/paid/kids.json"))["units"]; U = {u["id"]: u for u in kids}
rows = {"kids": [], "comic": [], "c1": [], "c1book": [], "beruf": []}
for l in open("content/learn/kids_pics.txt", encoding="utf-8"):
    if l.strip() and l[0] != "#":
        i, s = [x.strip() for x in l.split(" | ", 1)]; m = re.fullmatch(r"(k\d-[a-z]+)(?:-(.+))?", i); u = U[m[1]]; w = m[2]
        what = "غلاف الوحدة وصورة القصة" if not w else "صورة جملة" if re.fullmatch(r"s\d", w) else "بطاقة كلمة"
        sent = u["s"][int(w[1]) - 1][:2] if w and re.fullmatch(r"s\d", w) else [u["t"]["de"], u["t"]["ar"]]
        r = "4:3 (1600×1200)" if not w else "5:4 (1500×1200)" if what == "صورة جملة" else "1:1 (1024×1024)"
        s = s.replace(", nobody", ", no people")
        s = "one single object centred on a plain light blue background: " + s[4:] if s.startswith("OBJ") else re.sub(r"\{(\w)\}", lambda k: WHO[k[1]], s)
        rows["kids"].append([i, "kids", u["lv"], what, sent[0], sent[1], KS + s + ". Aspect ratio " + r.split(" ")[0], r])
for u in kids:
    for n in range(3):
        ls = u["d"][2 * n:2 * n + 2]
        if not ls: continue
        cov = next(r for r in rows["kids"] if r[0] == u["id"])
        rows["comic"].append([f"{u['id']}-c{n + 1}", "kids", u["lv"], f"قصة مصوّرة – لقطة {n + 1}", " / ".join(x[1] for x in ls), " / ".join(x[2] for x in ls),
            KS + f"story panel {n + 1} of 3, same two children in every panel: {WHO['L']} and {WHO['O']}, two separate children. Topic: {u['t']['en']}. They act out this moment with clear gestures: \"" + " – ".join(x[3] for x in ls) + "\" Leave some empty space at the top for speech bubbles. Aspect ratio 4:3", "4:3 (1600×1200)"])
old = openpyxl.load_workbook("../docs/photos/IMAGES_NEEDED_2026-12-21.xlsx")["C1 (32)"]
EN = {}
for l in open("../docs/photos/C1_PHOTOS_NEEDED.md", encoding="utf-8"):
    m = re.match(r"\| ([\w-]+)(?:\.webp)? \| (.+?) \|", l)
    if m: EN[m[1]] = m[2]
for r in old.iter_rows(min_row=2, values_only=True):
    if r[0]: rows["c1"].append([r[0], "c1", "C1", r[2], r[3], r[4], PH + EN[r[0]].replace('"', "'"), "3:2 (1536×1024)"])
for x in json.load(open(P + "lv/C1/listening.json"))["items"]:
    if x["id"] in set(json.load(open("../docs/photos/temporary_pictures.json"))): rows["c1"].append([x["id"], "c1", "C1", "استماع", x["t"], x["sit"]["ar"], PH + x["sit"]["en"], "3:2 (1536×1024)"])
L = [("c1-ki-arbeit", "Mitbestimmung im Betrieb", "مجلس العاملين يناقش الإدارة", "works council members and a manager around a meeting table discussing a new software, laptop open", "hand of an engineer adjusting a robot arm in a clean factory"),
 ("c1-anerkennung", "Reglementierte Berufe", "طبيب أجنبي مع زملائه في المستشفى", "foreign doctor in a white coat with two German colleagues in a hospital corridor", "certificates in a folder with stamps, passport and pen on a wooden desk, unreadable"),
 ("c1-schwammstadt", "Kleingärten", "حدائق صغيرة خاصة في المدينة", "German allotment garden colony with small huts, vegetable beds, an older couple watering plants", "green roof with plants on a modern apartment building"),
 ("c1-mehrsprachig", "Sprachen in Deutschland", "لوحات بلغتين وأشخاص من خلفيات مختلفة", "people of different backgrounds talking at a street café table with tea and coffee", "father reading a picture book to his small daughter on a sofa"),
 ("c1-desinformation", "Presserat", "غرفة أخبار صحفية", "newsroom with journalists checking sources on screens", "hand holding a phone with blurred headlines next to printed newspapers"),
 ("c1-ehrenamt", "Freiwillige Feuerwehr", "رجال إطفاء متطوعون يتدربون", "volunteer firefighters, men and women, training with a hose in front of a red fire engine in a village", "volunteer helping an older man with shopping bags"),
 ("c1-lebensmittel", "Mindestens haltbar?", "امرأة تفحص تاريخ منتج أمام الثلاجة", "woman checking a yoghurt cup in front of an open fridge", "wooden crates with crooked vegetables on a market stall"),
 ("c1-schlaf", "Ruhezeiten", "شارع سكني هادئ ليلًا", "quiet residential street in Germany at night with few lit windows", "alarm clock, glass of water and book on a bedside table in the morning"),
 ("c1-reparatur", "Repair-Cafés", "أدوات تصليح على طاولة", "older man teaching a teenager to repair a bicycle in a workshop", "open radio with tools on a workbench, close-up"),
 ("c1-land", "Das Deutschlandticket", "ركاب في قطار إقليمي", "passengers in a red German regional train looking at green hills through the window", "small village with church-free market square, bicycles and a bus stop"),
 ("c1-antibiotika", "Arzt und Apotheke", "صيدلانية تشرح الدواء", "pharmacist with hijab explaining medicine to a customer in a bright pharmacy", "petri dish in a gloved hand in a laboratory"),
 ("c1-lernen", "Volkshochschule", "كورس مسائي للكبار", "evening class for adults in a community college, teacher at the board, mixed ages", "notebook, headphones and laptop on a desk by the window, evening light")]
for i, de, ar, a, b in L:
    rows["c1book"].append(["b-" + i + "-1", "c1-book", "C1", "كتاب C1 – معلومات عن ألمانيا", de, ar, PH + a, "3:2 (1536×1024)"])
    rows["c1book"].append(["b-" + i + "-2", "c1-book", "C1", "كتاب C1 – صورة المفردات", de, "صورة تفصيلية للموضوع", PH + b, "3:2 (1536×1024)"])
for v, a in ((1, "group of four adult learners of different backgrounds, one woman with hijab, working together at a table in a modern library in Berlin"), (2, "confident young professional woman with hijab presenting to colleagues in a bright office, city view of Frankfurt")):
    rows["c1book"].append([f"b-c1-cover{v}", "c1-book", "C1", f"غلاف كتاب C1.{v}", f"dabei Deutsch C1.{v}", "صورة الغلاف", PH.replace("horizontal 3:2", "vertical 3:4, calm area at the bottom") + a, "3:4 (1536×2048)"])
FC = {"azubi": "young apprentices of different backgrounds with their trainer in a modern training workshop", "visum": "young man with a document folder and passport in front of a bright official building", "bewerbung": "job interview in a bright office, candidate and two interviewers", "callcenter": "smiling customer service agent with a headset in a modern office", "pflege": "nurse with hijab in blue scrubs talking kindly to an older patient", "mfa": "medical assistant at the reception of a doctor's practice", "it": "IT trainee at two monitors in an office, colleague beside him", "hotel": "hotel receptionist handing over a key card in a bright lobby", "koch": "cook trainee in white jacket cutting vegetables in a professional kitchen", "handel": "shop assistant advising a customer in a clothing shop", "logistik": "warehouse worker with safety vest scanning a parcel", "kfz": "car mechanic trainee working on an engine with the bonnet open", "elektro": "electrician trainee with helmet and safety glasses measuring at a fuse box", "erzieher": "nursery teacher sitting on the carpet with small children and wooden blocks"}
T0 = set(json.load(open("../docs/photos/temporary_pictures.json")))   # copies of other photos, shown until the owner's arrive
for f in json.load(open(P + "beruf.json"))["fields"]:
    if "bf-" + f["id"] in T0: rows["beruf"].append(["bf-" + f["id"], "beruf", f["lv"], "غلاف القسم", f["de"], f["t"]["ar"], PH + FC[f["id"]], "3:2 (1536×1024)"])
    for u in f["units"]:
        if u["id"] in T0: rows["beruf"].append([u["id"], "beruf", u["lv"], "صورة محادثة", u["t"], u["sit"]["ar"], PH + u["sit"]["en"].rstrip(".") + f". Two people: {u['who']['A']} and {u['who']['B']}", "3:2 (1536×1024)"])
for i, de, ar, a in (("c1-pflege", "Pflege mit Zukunft", "مستقبل التمريض والرعاية", "a caring nurse talking with an elderly woman in a bright living room"), ("c1-ankommen", "Zwischen zwei Heimaten", "بين وطنين", "an Egyptian engineer playing chess with German friends in a club room"), ("c1-verkehr", "Die Straße neu verteilen", "إعادة توزيع الشارع", "a German city street with a wide bicycle lane, trees, a tram and people on a café terrace")):
    rows["c1"].append([i, "c1", "C1", "نص قراءة", de, ar, PH + a, "3:2 (1536×1024)"])
rows = {k: [r for r in v if r[0] in T0] for k, v in rows.items()}   # only what is still missing
SH = [("1- C1 المستوى", "c1"), ("2- كتاب C1", "c1book"), ("3- أطفال - صور", "kids"), ("4- أطفال - قصص", "comic"), ("5- أوسبيلدونج وفيزا", "beruf")]
ids = [r[0] for v in rows.values() for r in v]; assert len(ids) == len(set(ids))
wb = openpyxl.Workbook(); s = wb.active; s.title = "اقرأني أولًا"; s.sheet_view.rightToLeft = True
T = ["الصور المطلوبة لمنصة dabei Deutsch", "", f"العدد الكلي: {len(ids)} صورة", *[f"• {n}: {len(rows[k])} صورة، داخل مجلد باسم {rows[k][0][1]}" for n, k in SH if rows[k]], "",
 "طريقة العمل:", "1) كل صف صورة واحدة. انسخ خانة «البرومبت» كما هي في أداة الصور.", "2) احفظ الصورة بالاسم الموجود في أول خانة حرفيًا، مثل k1-hallo.png (والامتداد jpg أو png أو webp).",
 "3) ضع الصور في مجلدات Google Drive بالأسماء المكتوبة، ثم أرسل الرابط بعد ضبطه على «أي شخص لديه الرابط».", "4) الأولوية بترتيب الصفحات من 1 إلى 5. يمكنك إرسال كل مجلد فور انتهائه.", "",
 "قواعد مهمة:", "• لا كحول، ولا عنف، ولا ملابس غير محتشمة، ولا رموز، ولا كتابة أو علامة مائية داخل الصورة.", "• لينا وعمر يجب أن يظهرا بالشكل نفسه في كل الصور. ولّد أولًا صورة مرجعية لكل منهما واستخدمها مرجعًا (Character reference).",
 "• لينا: " + WHO["L"], "• عمر: " + WHO["O"], "• راجع الأصابع والوجوه قبل الإرسال.", "• اكتب اسم الأداة في خانة «الأداة» لأن بعض الأدوات المجانية تمنع الاستخدام التجاري.", "", "عندك صور كثيرة جاهزة؟ أرسلها كلها كما هي في مجلد باسم extra، وسأختار منها ما يناسب كل درس."]
for t in T: s.append([t])
s.column_dimensions["A"].width = 120
for r in s["A"]: r.alignment = Alignment(wrap_text=True, horizontal="right", readingOrder=2); r.font = Font(name="Arial", size=12, bold=r.row == 1 or str(r.value or "").endswith(":"))
s["A1"].font = Font(name="Arial", size=16, bold=True, color="1F4E79"); th = Side(style="thin", color="D9D9D9")
for n, k in SH:
    if not rows[k]: continue
    w = wb.create_sheet(n); w.sheet_view.rightToLeft = True; w.append(["اسم الملف", "المجلد", "المستوى", "النوع", "النص بالألماني", "المعنى / الوصف", "البرومبت (انسخه كما هو)", "المقاس", "الأداة", "تم ✓"])
    for r in rows[k]: w.append(r)
    for c, x in zip("ABCDEFGHIJ", (28, 10, 9, 20, 34, 38, 95, 18, 14, 7)): w.column_dimensions[c].width = x
    for row in w.iter_rows():
        for c in row: c.alignment = Alignment(wrap_text=True, vertical="top", readingOrder=1 if c.column in (1, 5, 7) else 2); c.font = Font(name="Arial", size=10, bold=c.row == 1, color="FFFFFF" if c.row == 1 else "000000"); c.border = Border(th, th, th, th)
        if row[0].row == 1:
            for c in row: c.fill = PatternFill("solid", fgColor="1F4E79")
    w.freeze_panes = "B2"; w.auto_filter.ref = w.dimensions
wb.save("../docs/photos/IMAGES_NEEDED_4.xlsx"); print(len(ids), {k: len(v) for k, v in rows.items()})
