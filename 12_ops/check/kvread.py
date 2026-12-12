"""Read-only access to the live books KV for audits (same download cache as seed_test_data.py: DABEI_KV_CACHE,
default ~/.cache/dabei-kv, outside the repository). Never writes to Cloudflare. Needs CLOUDFLARE_API_TOKEN (KV read)."""
import hashlib, json, os, time, urllib.parse
import requests

A = os.environ.get("CLOUDFLARE_ACCOUNT_ID", "4679bb21f13d7a85e83c68ea96972c34")
NS = "300c649da8424f6e86522549cb0b89f4"
BASE = f"https://api.cloudflare.com/client/v4/accounts/{A}/storage/kv/namespaces/{NS}"
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CACHE = os.environ.get("DABEI_KV_CACHE", os.path.expanduser("~/.cache/dabei-kv"))
HOURS = float(os.environ.get("DABEI_KV_CACHE_HOURS") or 20)
if CACHE:
    os.makedirs(CACHE, mode=0o700, exist_ok=True)
    if os.path.commonpath([os.path.abspath(CACHE), ROOT]) == ROOT: raise SystemExit("DABEI_KV_CACHE must be outside the repository")
S = requests.Session(); S.headers["Authorization"] = "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"]


def cached(name, fn):
    if not CACHE: return fn()
    f = os.path.join(CACHE, hashlib.sha1(name.encode()).hexdigest())
    if os.path.exists(f) and time.time() - os.path.getmtime(f) < HOURS * 3600: return open(f, "rb").read()
    if os.path.exists(f + ".none") and time.time() - os.path.getmtime(f + ".none") < HOURS * 3600: return None
    v = fn()
    if v is None: open(f + ".none", "w").close()
    else: open(f, "wb").write(v)
    return v


def _get(k):
    for _ in range(5):
        r = S.get(BASE + "/values/" + urllib.parse.quote(k, safe=""), timeout=60)
        if r.status_code == 200: return r.content
        if r.status_code == 404: return None
    r.raise_for_status()


def _keys(prefix):
    out, cur = [], None
    while True:
        j = S.get(BASE + "/keys", params={"prefix": prefix, "limit": 1000, **({"cursor": cur} if cur else {})}, timeout=60).json()
        out += [k["name"] for k in j["result"]]
        cur = j["result_info"].get("cursor")
        if not cur: return out


def get(k): return cached("v:" + k, lambda: _get(k))
def keys(prefix): return json.loads(cached("k:" + prefix, lambda: json.dumps(_keys(prefix)).encode()))


def band_files(n, only=None):
    """files of a band as {path: bytes} (one key per file, or packed); only = set of paths to keep"""
    ks = keys(f"asset:/band{n}/")
    if ks: return {k[len("asset:"):]: get(k) for k in ks if not only or k[len("asset:"):] in only}
    raw = get(f"pack:/band{n}/index")
    if not raw: return {}
    idx = json.loads(raw); v = idx.pop("__v"); files, chunks = {}, {}
    for p, (c, o, l) in idx.items():
        if only and p not in only: continue
        if c not in chunks: chunks[c] = get(f"pack:/band{n}/{v}/{c}")
        files[p] = chunks[c][o:o + l]
    return files


def band_paths(n):
    ks = keys(f"asset:/band{n}/")
    if ks: return [k[len("asset:"):] for k in ks]
    raw = get(f"pack:/band{n}/index")
    if not raw: return []
    idx = json.loads(raw); idx.pop("__v"); return list(idx)
