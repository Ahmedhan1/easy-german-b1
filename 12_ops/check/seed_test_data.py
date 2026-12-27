"""Test data for the full check (12_ops/check/full_check.sh). READ-ONLY on the live KV: it only downloads.
Writes into WORK (a temp folder that full_check.sh deletes at the end, book content never goes into git):
  WORK/kv_books.json   bulk file for the LOCAL books KV: pack:/_meta/books.json, band 2 (index.html, book-data.js),
                       and every dabei:* key (Arabic/German explanations, Grammar Compass, videos) built from i18n/
  WORK/dist/           public static files of band 2 and band 21 (app.js, app.css, images) + /_dabei/reader.*
  WORK/static/band21/  a full unlicensed copy of band 21 for tests/synctest.js (served on :8799, local only)
Needs CLOUDFLARE_API_TOKEN with Workers KV read."""
import hashlib, json, os, re, shutil, subprocess, sys, time, urllib.parse
import requests

A = os.environ.get("CLOUDFLARE_ACCOUNT_ID", "4679bb21f13d7a85e83c68ea96972c34")
NS = "300c649da8424f6e86522549cb0b89f4"
BASE = f"https://api.cloudflare.com/client/v4/accounts/{A}/storage/kv/namespaces/{NS}"
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SCALE = os.path.join(ROOT, "05_digital", "scale")
WORK = sys.argv[1] if len(sys.argv) > 1 else sys.exit("usage: seed_test_data.py WORK_DIR")
S = requests.Session(); S.headers["Authorization"] = "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"]
sys.path.insert(0, SCALE)
from patch_app import patch, patch_css


# optional local cache of what was read from the live KV (DABEI_KV_CACHE=dir, kept DABEI_KV_CACHE_HOURS, default 20):
# a second full check on the same day does not download the books again. Only downloads are cached; everything built
# from the repository (patched app.js, reader files, i18n) is made fresh each time. The folder holds book content:
# it is created for the owner only and must stay outside the repository.
CACHE = os.environ.get("DABEI_KV_CACHE") or ""
HOURS = float(os.environ.get("DABEI_KV_CACHE_HOURS") or 20)
if CACHE:
    os.makedirs(CACHE, mode=0o700, exist_ok=True); os.chmod(CACHE, 0o700)
    if os.path.commonpath([os.path.abspath(CACHE), ROOT]) == ROOT: sys.exit("DABEI_KV_CACHE must be outside the repository")


def fresh(path):
    return os.path.exists(path) and time.time() - os.path.getmtime(path) < HOURS * 3600


def cached(name, fn):
    if not CACHE: return fn()
    f = os.path.join(CACHE, hashlib.sha1(name.encode()).hexdigest())
    if fresh(f): return open(f, "rb").read()
    if fresh(f + ".none"): return None
    v = fn()
    if v is None: open(f + ".none", "wb").close()
    else: open(f, "wb").write(v)
    return v


def get(k):
    return cached("v:" + k, lambda: _get(k))


def keys(prefix):
    return json.loads(cached("k:" + prefix, lambda: json.dumps(_keys(prefix)).encode()))


def _get(k):
    for i in range(5):
        r = S.get(BASE + "/values/" + urllib.parse.quote(k, safe=""), timeout=60)
        if r.status_code == 200: return r.content
        if r.status_code == 404: return None
        time.sleep(2 ** i)
    r.raise_for_status()


def _keys(prefix):
    out, cur = [], None
    while True:
        for i in range(6):   # the list call can fail for a moment (rate limit, API error): retry with back-off
            r = S.get(BASE + "/keys", params={"prefix": prefix, "limit": 1000, **({"cursor": cur} if cur else {})}, timeout=60)
            try: j = r.json()
            except ValueError: j = {}
            if r.status_code == 200 and j.get("success") and j.get("result") is not None: break
            if 10048 in [e.get("code") for e in (j.get("errors") or [])]:   # KV list quota used up: retrying only spends more
                sys.exit(f"KV key list failed for {prefix!r}: HTTP {r.status_code}, errors [10048] (Cloudflare KV list limit reached; it resets at 00:00 UTC)")
            time.sleep(2 ** i)
        else:   # status and Cloudflare error codes only; never the token
            sys.exit(f"KV key list failed for {prefix!r}: HTTP {r.status_code}, errors {[e.get('code') for e in (j.get('errors') or [])]}")
        out += [k["name"] for k in j["result"]]
        cur = (j.get("result_info") or {}).get("cursor")
        if not cur: return out


def band_files(n):
    """every file of a band as {path: bytes}, A1 style (one key per file) or packed"""
    ks = keys(f"asset:/band{n}/")
    if ks: return {k[len("asset:"):]: get(k) for k in ks}
    idx = json.loads(get(f"pack:/band{n}/index")); v = idx.pop("__v"); files, chunks = {}, {}
    for p, (c, o, l) in idx.items():
        if c not in chunks: chunks[c] = get(f"pack:/band{n}/{v}/{c}")
        files[p] = chunks[c][o:o + l]
    return files


def write(base, path, data):
    f = os.path.join(base, path.lstrip("/")); os.makedirs(os.path.dirname(f), exist_ok=True); open(f, "wb").write(data)


os.makedirs(WORK, exist_ok=True)
bulk = [{"key": "pack:/_meta/books.json", "value": get("pack:/_meta/books.json").decode("utf-8")}]
SECRET = {"index.html", "book-data.js"}
for n in (2, 21):
    for p, data in band_files(n).items():
        name = p.rsplit("/", 1)[1]
        if name == "app.js": data = patch(data.decode("utf-8")).encode("utf-8")
        if name == "app.css": data = patch_css(data.decode("utf-8")).encode("utf-8")
        if n == 21: write(os.path.join(WORK, "static"), p, data)      # full copy for the sync test
        if name in SECRET:
            if n == 2: bulk.append({"key": "asset:" + p, "value": data.decode("utf-8")})
        else: write(os.path.join(WORK, "dist"), p, data)
    tim = os.path.join(SCALE, "timing", f"band{n}.json")
    if os.path.exists(tim): shutil.copy(tim, os.path.join(WORK, "dist", f"band{n}", "timing.json"))
    print("band", n, "ok", flush=True)
# every other book, without its pictures and fonts (tests/bookwriting.js opens every book): index.html and book-data.js
# into the local KV, app.js (patched as on the live books) and app.css into the local dist. DABEI_ALL_BOOKS=0 switches it off.
if os.environ.get("DABEI_ALL_BOOKS", "1") != "0":
    CORE = ("index.html", "book-data.js", "app.js", "app.css")
    for b in json.loads(get("pack:/_meta/books.json")):
        n = b["no"]
        if n == 2: continue   # band 21 too: its full copy above is for the static test server (:8799), not the Worker
        ks = keys(f"asset:/band{n}/")
        if ks: files = {k[len("asset:"):]: get(k) for k in ks if k.rsplit("/", 1)[1] in CORE}
        else:
            idx = json.loads(get(f"pack:/band{n}/index")); v = idx.pop("__v"); files, chunks = {}, {}
            for pth, (c, o, l) in idx.items():
                if pth.rsplit("/", 1)[1] not in CORE: continue
                if c not in chunks: chunks[c] = get(f"pack:/band{n}/{v}/{c}")
                files[pth] = chunks[c][o:o + l]
        # the Worker reads bands 1-5 from the KV (asset:...) and bands 6+ as static files, falling back to a KV pack
        # (staticAsset in src/worker.js). Everything goes into the LOCAL KV, which full_check.sh deletes afterwards:
        # never into dist/, which is the folder the books site is published from.
        pk, blob = {"__v": "local"}, b""
        for pth, data in files.items():
            name = pth.rsplit("/", 1)[1]
            if name == "app.js": data = patch(data.decode("utf-8")).encode("utf-8")
            if n < 6: bulk.append({"key": "asset:" + pth, "value": data.decode("utf-8")})
            else: pk[pth] = [0, len(blob), len(data)]; blob += data
        if n >= 6:
            import base64
            bulk.append({"key": f"pack:/band{n}/index", "value": json.dumps(pk)})
            bulk.append({"key": f"pack:/band{n}/local/0", "value": base64.b64encode(blob).decode(), "base64": True})
        print("band", n, "core files ok", flush=True)
# the same reader files that stage_from_kv.py publishes; without day.js the books have no bar of the day (book_day, booklink, student_progress)
for f in ("reader.js", "reader.css", "kursbuch.js", "kursbuch.css", "day.js", *sorted(x for x in os.listdir(os.path.join(SCALE, "reader")) if x.startswith("kbq-"))):
    write(os.path.join(WORK, "dist"), "/_dabei/" + f, open(os.path.join(SCALE, "reader", f), "rb").read())
shutil.copy(os.path.join(SCALE, "_headers"), os.path.join(WORK, "dist", "_headers"))
# dabei:* keys exactly as build_i18n.py builds them (it also checks every overlay file)
bk, out = os.path.join(WORK, "bk"), os.path.join(WORK, "i18n")
if CACHE:   # build_i18n.py --fetch skips a book whose data file is there: the downloaded book data is reused for HOURS
    bk = os.path.join(CACHE, "bk")
    if os.path.isdir(bk) and not fresh(os.path.join(bk, ".stamp")): shutil.rmtree(bk)
    if not os.path.isdir(bk): os.makedirs(bk, mode=0o700); open(os.path.join(bk, ".stamp"), "w").close()
r = subprocess.run([sys.executable, os.path.join(SCALE, "i18n", "build_i18n.py"), "--books", bk, "--fetch", "--out", out], capture_output=True, text=True)
print(r.stdout[-3000:], r.stderr[-2000:])
if r.returncode: sys.exit("build_i18n.py failed")
open(os.path.join(WORK, "i18n_build.log"), "w").write(r.stdout + r.stderr)
for f in sorted(os.listdir(out)):
    stem = f[:-5]
    m = re.fullmatch(r"dabei_band(\d+)", stem)
    key = f"dabei:/band{m.group(1)}" if m else "dabei:" + stem[len("dabei_"):].replace("_", ":")
    bulk.append({"key": key, "value": open(os.path.join(out, f), encoding="utf-8").read()})
# the Kursbuch of band 2 (licensed course book pages, tests/kursbuch.js): its unit list and the page images it uses,
# copied from the live KV (dabei:kb* keys written by 05_digital/scale/kursbuch/build_kursbuch.py --upload)
kb = get("dabei:kb:/band2")
if kb:
    import base64
    bulk.append({"key": "dabei:kb:/band2", "value": kb.decode("utf-8")})
    for book in sorted({u["book"] for u in json.loads(kb)["units"]}):
        ix = get(f"dabei:kbimg:{book}:index")
        bulk.append({"key": f"dabei:kbimg:{book}:index", "value": ix.decode()})
        v = json.loads(ix)["__v"]
        for c in sorted({e[0] for k, e in json.loads(ix).items() if k != "__v"}):
            bulk.append({"key": f"dabei:kbimg:{book}:{v}:{c}", "value": base64.b64encode(get(f"dabei:kbimg:{book}:{v}:{c}")).decode(), "base64": True})
    tracks = set()     # the publisher's recordings used in band 2 (dabei:kbaud:<BOOK>:<track>, MP3)
    for u in json.loads(kb)["units"]:
        tracks |= {(u["book"], a["tr"]) for a in u.get("aud", [])}
        tracks |= {(u["book"], e["aud"]) for pg in u["pages"] for e in pg["els"] if e.get("aud")}
    for book, tr in sorted(tracks):
        d = get(f"dabei:kbaud:{book}:{tr}")
        if d: bulk.append({"key": f"dabei:kbaud:{book}:{tr}", "value": base64.b64encode(d).decode(), "base64": True})
    print("kursbuch band 2 ok", flush=True)
else: print("no Kursbuch in the live KV yet – tests/kursbuch.js will fail", flush=True)
json.dump(bulk, open(os.path.join(WORK, "kv_books.json"), "w"), ensure_ascii=False)
# a local test licence for books 1–5 (tests/bookvideos.js), only in the LOCAL licence store
json.dump([{"key": "lic:TEST-READ-ERAA-BCDE", "value": json.dumps({"key": "TEST-READ-ERAA-BCDE", "name": "dabei: local test", "email": "", "note": "dabei: local test licence",
           "books": [1, 2, 3, 4, 5], "maxDevices": 10, "expires": None, "active": True, "created": "2026-01-01T00:00:00Z", "devices": []})},
           # every book (tests/bookwriting.js), local only
           {"key": "lic:TEST-READ-ALLB-OOKS", "value": json.dumps({"key": "TEST-READ-ALLB-OOKS", "name": "dabei: local test (all books)", "email": "", "note": "dabei: local test licence, every book",
           "books": [b["no"] for b in json.loads(get("pack:/_meta/books.json"))], "maxDevices": 40, "expires": None, "active": True, "created": "2026-01-01T00:00:00Z", "devices": []})}],
          open(os.path.join(WORK, "kv_lic.json"), "w"))
# coverage: every grammar point needs an Arabic and a German explanation (own text, or the Grammar Compass text of
# its topic; B2 books are explained in German in the book itself)
lines, gaps = [], 0
for f in sorted(os.listdir(bk)):
    m = re.fullmatch(r"band(\d+)\.js", f)
    if not m: continue
    n = int(m.group(1)); txt = open(os.path.join(bk, f), encoding="utf-8").read(); B = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    jf = os.path.join(out, f"dabei_band{n}.json"); ov = json.load(open(jf, encoding="utf-8")) if os.path.exists(jf) else {}
    k, kx = ov.get("k", {}), ov.get("kx", {})
    pts = [f"{c['kap']}:{g['id']}" for c in B["chapters"] for g in (c.get("grammar") or [])]
    has = lambda lg, p: p in ov.get(lg, {}).get("g", {}) or (p in k and kx.get(k[p], {}).get(lg))
    no_ar = [p for p in pts if not has("ar", p)]
    no_de = [] if B["book"]["code"].startswith("B2") else [p for p in pts if not has("de", p)]
    gaps += len(no_ar) + len(no_de)
    lines.append(f"| {B['book']['code']} | {len(pts)} | {len(no_ar) or '✓'} | {len(no_de) or '✓'} |" + (f" {(no_ar + no_de)[:5]}" if no_ar or no_de else ""))
lines.sort(key=lambda l: l.split("|")[1])
open(os.path.join(WORK, "coverage.md"), "w").write("| Book | Grammar points | without Arabic | without German |\n|---|---|---|---|\n" + "\n".join(lines) + "\n")
print("explanation gaps:", gaps)
if gaps: sys.exit("some grammar points have no Arabic or German explanation (see coverage.md)")
print(len(bulk), "local KV keys ready")
