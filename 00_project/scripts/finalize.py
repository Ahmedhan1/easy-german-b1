"""Assemble the final delivery: one folder per book with its 3 editions (print / screen+interactive / editable),
plus project-wide QA documents, and one ZIP per book. Output: 06_exports/DELIVERY/"""
import json, shutil, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
EX = ROOT / "06_exports"; D = EX / "DELIVERY"
cfg = json.load(open(ROOT / "00_project/books.json"))
if D.exists(): shutil.rmtree(D)
D.mkdir(parents=True)
for b in cfg["books"]:
    tag = f"Band{b['no']}_{b['code']}"
    bd = D / f"EasyGerman_B1_{tag}"
    p1, p2, p3, p4 = (bd / "1_PRINT_Druckversion", bd / "2_SCREEN_Bildschirm-PDF", bd / "3_EDITABLE_Bearbeitbar", bd / "4_INTERACTIVE_Interaktiv")
    for p in (p1, p2, p3, p4): p.mkdir(parents=True)
    for f in (EX / "print_pdf").glob(f"EasyGerman_B1_{tag}_*.pdf"): shutil.copy(f, p1 / f.name)
    shutil.copy(EX / "screen_pdf" / f"EasyGerman_B1_{tag}_screen.pdf", p2)
    shutil.copy(EX / "editable" / f"EasyGerman_B1_{tag}_EDITABLE.zip", p3)
    (p4 / "README.txt").write_text("The interactive edition of this book is part of the protected online server (folder ONLINE_SERVER_all_books\n"
        "at the top level of the delivery). Buyers get a licence key and use it on max. 3 devices. See README_DEPLOY.md there.\n")
    (bd / "README.txt").write_text(f"""EASY GERMAN B1 · {b['label']} ({b['code']}) – {b['subtitle']}

1_PRINT_Druckversion   Print-ready interior PDF (A4, 3 mm bleed, crop marks, fonts embedded) + full cover wrap
                       (front + spine + back, spine width calculated from the page count).
2_SCREEN_Bildschirm-PDF  Optimised PDF for tablets/computers: clickable contents, bookmarks, video + timestamp links.
3_EDITABLE_Bearbeitbar   Complete editable source (content JSON, templates, styles, fonts, assets, build scripts,
                       handbook README). Edit text in 02_content, run one command, all editions are rebuilt.
4_INTERACTIVE_Interaktiv Interactive edition – runs on the protected licence server (see ONLINE_SERVER_all_books):
                       video inside the book, synced transcript, flashcards, self-checking exercises, recorder, progress.
""")
    with zipfile.ZipFile(D / f"EasyGerman_B1_{tag}_COMPLETE.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for f in bd.rglob("*"):
            if f.is_file(): z.write(f, f.relative_to(D))
qa = D / "QA_and_Review"; qa.mkdir()
for f in (ROOT / "07_qa").glob("*"):
    if f.is_file(): shutil.copy(f, qa / f.name)
for f in ("README_EDITABLE.md",): shutil.copy(ROOT / "08_documentation" / f, qa / f)
shutil.copy(ROOT / "00_project/PROGRESS.md", qa / "PROJECT_STATUS.md")
# protected online edition (licence server + all 5 interactive books)
shutil.copytree(EX / "server_bundle", D / "ONLINE_SERVER_all_books")
with zipfile.ZipFile(D / "EasyGerman_B1_ONLINE_SERVER.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for f in (D / "ONLINE_SERVER_all_books").rglob("*"):
        if f.is_file(): z.write(f, f.relative_to(D))
shutil.copytree(ROOT / "00_project" / "scripts", D / "TOOLS_scripts")
shutil.copy(ROOT / "08_documentation/HANDOVER_AR.md", D / "00_START_HIER_HANDOVER_AR.md")
cf = EX / "EasyGerman_B1_CLOUDFLARE.zip"
if cf.exists(): shutil.copy(cf, D / cf.name)
print("delivery:", D); [print(" ", f.name, round(f.stat().st_size / 1e6, 1), "MB") for f in sorted(D.glob("*.zip"))]
