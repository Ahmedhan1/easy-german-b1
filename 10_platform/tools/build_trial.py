"""Build the free trial chapter (B1.1, chapter 1) into public/trial/ from the B1 interactive build."""
import json, os, re, shutil, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "..", "05_digital", "cloudflare", "public", "band6")
OUT = os.path.join(ROOT, "public", "trial")
sys.path.insert(0, os.path.join(ROOT, "..", "05_digital", "scale"))
from patch_app import patch, patch_css

s = open(os.path.join(SRC, "book-data.js"), encoding="utf-8").read()
data = json.loads(s[s.index("{"): s.rindex("}") + 1])
ch = data["chapters"][0]
data["chapters"] = [ch]
data["series"] = "dabei Deutsch B1"
data["edition"] = "Kostenloses Probekapitel"
data["book"].update({"code": "B1.1", "label": "Probekapitel", "subtitle": "Kostenlos testen", "episodes": [ch["episode"]]})

imgs = {f"{ch['video_id']}.jpg", "cover.jpg"}
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in ("file", "frame") and isinstance(v, str): imgs.add(v)
            walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
walk(ch)

for d in ("img", "fonts"):
    if os.path.isdir(os.path.join(OUT, d)): shutil.rmtree(os.path.join(OUT, d))
os.makedirs(os.path.join(OUT, "img"))
shutil.copytree(os.path.join(SRC, "fonts"), os.path.join(OUT, "fonts"))
missing = []
for f in sorted(imgs):
    src = os.path.join(SRC, "img", f)
    if os.path.exists(src):
        os.makedirs(os.path.dirname(os.path.join(OUT, "img", f)), exist_ok=True); shutil.copy(src, os.path.join(OUT, "img", f))
    else: missing.append(f)
open(os.path.join(OUT, "book-data.js"), "w", encoding="utf-8").write("window.BOOK = " + json.dumps(data, ensure_ascii=False) + ";\n")
app = open(os.path.join(ROOT, "..", "05_digital", "source", "app.js"), encoding="utf-8").read()
open(os.path.join(OUT, "app.js"), "w", encoding="utf-8").write(patch(app) if "_egUntil" not in app else app)
css = open(os.path.join(SRC, "app.css"), encoding="utf-8").read()
css = patch_css(css) + """
.trialbar{position:sticky;top:0;z-index:100;background:#1E2A44;color:#fff;display:flex;gap:10px;align-items:center;justify-content:space-between;padding:8px 14px;font:600 14px 'IBM Plex Sans Arabic',system-ui,sans-serif;direction:rtl;flex-wrap:wrap}
.trialbar img{height:30px;display:block}.trialbar nav{display:flex;gap:6px;flex-wrap:wrap}.trialbar a{color:#fff;text-decoration:none;background:rgba(255,255,255,.1);border-radius:8px;padding:5px 10px}.trialbar a.cta{background:#F2B705;color:#0F1626;font-weight:700}
.topbar{top:46px}
"""
open(os.path.join(OUT, "app.css"), "w", encoding="utf-8").write(css)
html = open(os.path.join(SRC, "index.html"), encoding="utf-8").read()
html = html.replace("<title>Easy German B1 – Interaktiv</title>", "<title>Probekapitel B1 – dabei Deutsch</title>")
html = html.replace('<link rel="stylesheet" href="app.css">', '<link rel="icon" href="/assets/icon.svg"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="app.css">')
html = html.replace('<a class="skip" href="#main">', '''<div class="trialbar"><a href="/" style="background:none;padding:0"><img src="/assets/logo-dark.svg" alt="dabei Deutsch"></a><span>🎁 فصل تجريبي مجاني · ده درس واحد من 217</span>
<nav><a href="/trial/shadowing">🎙️ شادوينج</a><a href="/trial/homework">📝 واجب تجريبي</a><a href="/test/">🎯 اختبار المستوى</a><a class="cta" href="/#packages">اشترك وافتح كل الدروس</a></nav></div>
<a class="skip" href="#main">''')
html = html.replace('<span class="logo">EASY<br>GERMAN</span>', '<span class="logo">DABEI<br>DEUTSCH</span>')
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(html)
print("trial built:", len(imgs) - len(missing), "images", "missing:", missing)
