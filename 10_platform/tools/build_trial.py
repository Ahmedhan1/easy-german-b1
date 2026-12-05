"""Build the free trial chapter (A1.2, chapter 1) from the live BOOKS KV.

public/trial/      -> index.html, app.js, app.css, fonts, images (public)
private/trial-book-data.js -> the chapter text; uploaded to R2 and served only with a valid 24 h trial pass.
Usage: CLOUDFLARE_API_TOKEN=... python3 tools/build_trial.py [--upload]
"""
import json, os, sys, urllib.parse, requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "trial")
PRIV = os.path.join(ROOT, "private")
sys.path.insert(0, os.path.join(ROOT, "..", "05_digital", "scale"))
from patch_app import patch, patch_css

A = "4679bb21f13d7a85e83c68ea96972c34"
NS = "300c649da8424f6e86522549cb0b89f4"
BAND = 2  # A1.2
S = requests.Session(); S.headers["Authorization"] = "Bearer " + os.environ.get("CLOUDFLARE_API_TOKEN", "proxy-injected")
KV = f"https://api.cloudflare.com/client/v4/accounts/{A}/storage/kv/namespaces/{NS}/values/"


def get(path):
    r = S.get(KV + urllib.parse.quote(f"asset:/band{BAND}/{path}", safe="")); r.raise_for_status(); return r.content


s = get("book-data.js").decode("utf-8")
data = json.loads(s[s.index("{"): s.rindex("}") + 1])
ch = data["chapters"][0]
data["chapters"] = [ch]
data["series"] = "dabei Deutsch A1"
data["edition"] = "Kostenloses Probekapitel"
data["book"].update({"label": "Probekapitel", "subtitle": "24 Stunden kostenlos", "episodes": [ch["episode"]]})

imgs = {f"{ch['video_id']}.jpg", "cover.jpg"}
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in ("file", "frame") and isinstance(v, str): imgs.add(v)
            walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
walk(ch)

os.makedirs(PRIV, exist_ok=True)
for sub in ("img", "fonts"):
    os.makedirs(os.path.join(OUT, sub), exist_ok=True)
for f in os.listdir(os.path.join(OUT, "img")) if os.path.isdir(os.path.join(OUT, "img")) else []:
    p = os.path.join(OUT, "img", f)
    if os.path.isfile(p): os.remove(p)
for f in ["BowlbyOneSC-Regular.ttf", "Oswald-Bold.ttf", "SourceSans3-Bold.ttf", "SourceSans3-Regular.ttf", "SourceSans3-SemiBold.ttf"]:
    open(os.path.join(OUT, "fonts", f), "wb").write(get("fonts/" + f))
missing = []
for f in sorted(imgs):
    try:
        b = get("img/" + f)
        os.makedirs(os.path.dirname(os.path.join(OUT, "img", f)), exist_ok=True); open(os.path.join(OUT, "img", f), "wb").write(b)
    except Exception: missing.append(f)

# precise line timings aligned to the caption words (see 05_digital/scale/align_timing.py)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "05_digital", "scale"))
from align_timing import align_chapter, caption_file, caption_words
for ch in data["chapters"]:
    f = ch.get("video_id") and ch.get("transcript") and caption_file(ch["video_id"])
    if f:
        t, e, filled, cov = align_chapter(ch, caption_words(f))
        for s, a, b in zip(ch["transcript"], t, e): s["t"], s["e"] = a, b
        print(f"timing kap{ch['kap']}: {len(t)} lines, word coverage {cov:.0%}, interpolated {filled}")
open(os.path.join(PRIV, "trial-book-data.js"), "w", encoding="utf-8").write("window.BOOK = " + json.dumps(data, ensure_ascii=False) + ";\n")
for f in ("book-data.js",):
    p = os.path.join(OUT, f)
    if os.path.exists(p): os.remove(p)

app = get("app.js").decode("utf-8")
app = patch(app)
# trial only: no crash when the chapter data did not load (book-data.js then sends the visitor back to the dashboard)
GUARD_FROM = '  const B = window.BOOK, CH = B.chapters,'
assert app.count(GUARD_FROM) == 1, "trial guard: app.js changed, update GUARD_FROM"
app = app.replace(GUARD_FROM, '  if (!window.BOOK || !window.BOOK.chapters) return;   // chapter data not loaded (expired, missing): book-data.js already sends the visitor on\n' + GUARD_FROM)
open(os.path.join(OUT, "app.js"), "w", encoding="utf-8").write(app)
css = patch_css(get("app.css").decode("utf-8")) + """
.trialbar{position:sticky;top:0;z-index:100;background:#1E2A44;color:#fff;display:flex;gap:10px;align-items:center;justify-content:space-between;padding:8px 14px;font:600 14px 'IBM Plex Sans Arabic','Inter',system-ui,sans-serif;flex-wrap:wrap}
.trialbar img{height:30px;display:block}.trialbar nav{display:flex;gap:6px;flex-wrap:wrap}.trialbar a{color:#fff;text-decoration:none;background:rgba(255,255,255,.1);border-radius:8px;padding:5px 10px}.trialbar a.cta{background:#F2B705;color:#0F1626;font-weight:700}
.trialbar .left{font-family:Inter,sans-serif;background:#F2B705;color:#0F1626;border-radius:8px;padding:3px 8px}
.topbar{top:46px}
"""
# the sticky trial bar sits above the lesson header: offset header, tabs, side menu and player by its real height
for x, y in [(".topbar { position: sticky; top: 0; z-index: 20;", ".topbar { position: sticky; top: var(--tbh, 0px); z-index: 20;"),
             ("position: sticky; top: 52px; height: calc(100vh - 52px); overflow: auto; }", "position: sticky; top: calc(var(--tbh, 0px) + var(--tph, 52px)); height: calc(100vh - var(--tbh, 0px) - var(--tph, 52px)); overflow: auto; }"),
             (".tabs { position: sticky; top: 52px; z-index: 10;", ".tabs { position: sticky; top: calc(var(--tbh, 0px) + var(--tph, 52px)); z-index: 10;"),
             (".player { position: sticky; top: 110px; }", ".player { position: sticky; top: calc(var(--tbh, 0px) + var(--tph, 52px) + 58px); }")]:
    css = css.replace(x, y)
open(os.path.join(OUT, "app.css"), "w", encoding="utf-8").write(css)
html = get("index.html").decode("utf-8")
html = html.replace("<title>Easy German A1 – Interaktiv</title>", "<title>Probekapitel A1.2 – dabei Deutsch</title>")
html = html.replace('<span class="logo">EASY<br>GERMAN</span>', '<span class="logo">DABEI<br>DEUTSCH</span>')
html = html.replace('<link rel="stylesheet" href="app.css">', '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@600;700&family=Inter:wght@600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="app.css">')
html = html.replace('<script src="book-data.js"></script>', '<script src="/trial/book-data.js"></script>')
html = html.replace('<a class="skip" href="#main">', '<div class="trialbar" id="trialbar"></div><script src="/assets/i18n.js"></script><script src="/assets/trialbar.js"></script><link rel="stylesheet" href="/assets/coach.css"><script src="/assets/site.js"></script><script>addEventListener("load",()=>DD.config().then(c=>{if(c.ai)DD.coach()}))</script>\n<a class="skip" href="#main">')
html = html.replace('<html lang="de">', '<html lang="de" data-keep-dir>')
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(html)
print("trial A1.2 built:", ch.get("title_de"), "|", len(imgs) - len(missing), "images | missing:", missing)

if "--upload" in sys.argv:
    body = open(os.path.join(PRIV, "trial-book-data.js"), "rb").read()
    r = S.put(f"https://api.cloudflare.com/client/v4/accounts/{A}/r2/buckets/dabei-uploads/objects/private/trial-book-data.js", data=body, headers={"Content-Type": "application/javascript"})
    print("uploaded to R2:", r.status_code, r.text[:200])
