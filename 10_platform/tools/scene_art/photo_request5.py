#!/usr/bin/env python3
"""docs/photos/IMAGES_NEEDED_5.xlsx: the pictures still wanted (temporary ones first, then lessons that have no picture yet), each with a prompt to paste.
Run from 10_platform: python3 tools/scene_art/photo_request5.py"""
import json, openpyxl
from openpyxl.styles import Alignment, Font, PatternFill
PH = "Realistic professional photo in Germany, natural daylight, sharp, modest clothes, relaxed natural expressions, correct hands, no readable text, no logos, no alcohol, no watermark. "
J = lambda n: json.load(open(f"public/learn/{n}.json", encoding="utf-8"))
tmp = [k for k in json.load(open("../docs/photos/temporary_pictures.json", encoding="utf-8"))]; tmp = [x["id"] if isinstance(x, dict) else x for x in tmp]
R, L, S, W = {t["id"]: t for t in J("reading")["texts"]}, {t["id"]: t for t in J("listening")["items"]}, J("speaking")["units"], J("writing")["tasks"]
WANT = ["c1-ankommen", "c1-pflege", "c1-verkehr", "l-c1-bahn-chaos", "l-c1-bildung-podcast", "l-c1-dolmetscherin", "l-c1-geld-verhalten", "l-c1-mietkonflikt", "l-c1-projekt-krise", "l-c1-schichtplan", "l-c1-wasser-feature"]
rows = []
for i in WANT:
    x = R.get(i) or L[i]; t = x.get("title") or x["t"]; rows.append(["1 – مؤقتة الآن", i, "C1", t, x.get("ar") or x.get("sit", {}).get("ar", ""), PH + f"Scene for a lesson called “{t}”. " + (x.get("en") or x.get("sit", {}).get("en", "")), "3:2 (1536×1024)"])
rows.append(["1 – فيها خطأ", "k1-hallo-c2", "A1", "Ich bin acht Jahre alt.", "عمر يقول إن عمره 8 سنوات: يجب أن تظهر 8 أصابع بالضبط (الصورة الحالية 7)", "Cute 3D animated children's picture book style, soft light: Omar (8-year-old boy, black curly hair, green sweater, blue backpack) holds up exactly eight fingers (five on one hand, three on the other), Lina (7-year-old girl, brown bob hair, yellow sweater) smiles, school yard, no text", "4:3 (1600×1200)"])
for u in S:
    if not u.get("img"): rows.append(["2 – درس كلام بدون صورة", u["id"], u["lv"], u["title"], u["t"].get("ar", ""), PH + "People in this situation: " + u["t"].get("en", ""), "3:2 (1536×1024)"])
for t in W: rows.append(["3 – مهمة كتابة بدون صورة", t["id"], t["lv"], t["t"], t["ar"], PH + "One clear scene that shows the situation of this task (nobody looks at the camera): " + t["t"], "3:2 (1536×1024)"])
wb = openpyxl.Workbook(); ws = wb.active; ws.title = "الصور"; ws.sheet_view.rightToLeft = True
ws.append(["الأولوية", "اسم الملف (بدون تغيير)", "المستوى", "بالألماني", "بالعربي", "البرومبت – انسخه كما هو", "المقاس"])
for r in rows: ws.append(r)
for c, w in zip("ABCDEFG", (22, 26, 9, 44, 50, 90, 18)): ws.column_dimensions[c].width = w
for c in ws[1]: c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1267B1")
for r in ws.iter_rows(min_row=2):
    for c in r: c.alignment = Alignment(wrap_text=True, vertical="top")
ws.freeze_panes = "A2"; ws.auto_filter.ref = ws.dimensions; wb.save("../docs/photos/IMAGES_NEEDED_5.xlsx"); print(len(rows), "pictures")
