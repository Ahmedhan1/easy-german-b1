#!/usr/bin/env python3
# Run from 10_platform: python3 tests/arcade_r2_sync_test.py
# tools/arcade_r2_sync.py against a local stand-in of the R2 REST API (list with pages, PUT, GET; ETag = MD5):
# resume from what is really in the bucket, batches, failed files kept apart, a batch with a failure is not complete,
# a file stored wrong is caught by the check after the upload, a different existing object is not overwritten
# (unless --overwrite-changed), nothing is deleted. No network, no production.
import hashlib, http.server, json, os, subprocess, sys, tempfile, threading, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__)); PLAT = os.path.dirname(HERE)
ONLY = "^last60/c02/"
STORE, FAIL, CORRUPT, LOG = {}, set(), set(), []
media = lambda: [k for k in LOG if k != "arcade/manifest.json" and not k.startswith("arcade/_sync/")]   # media PUTs only

class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def _key(self): return urllib.parse.unquote(urllib.parse.urlparse(self.path).path[len("/objects/"):])
    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        if u.path == "/objects":
            q = urllib.parse.parse_qs(u.query); pre = q.get("prefix", [""])[0]; cur = int(q.get("cursor", ["0"])[0] or 0)
            keys = sorted(k for k in STORE if k.startswith(pre)); page = keys[cur:cur + 7]   # small pages: the paging is tested
            nxt = cur + 7 if cur + 7 < len(keys) else None
            body = {"success": True, "result": [{"key": k, "size": len(STORE[k]), "etag": '"' + hashlib.md5(STORE[k]).hexdigest() + '"'} for k in page],
                    "result_info": {"cursor": str(nxt) if nxt else "", "is_truncated": bool(nxt)}}
            b = json.dumps(body).encode(); self.send_response(200); self.end_headers(); self.wfile.write(b); return
        k = self._key()
        if k in STORE: self.send_response(200); self.end_headers(); self.wfile.write(STORE[k])
        else: self.send_response(404); self.end_headers()
    def do_PUT(self):
        k = self._key(); b = self.rfile.read(int(self.headers["Content-Length"])); LOG.append(k)
        if self.headers.get("Authorization") != "Bearer test-token": self.send_response(403); self.end_headers(); return
        if k in FAIL: self.send_response(500); self.end_headers(); self.wfile.write(b'{"success":false}'); return
        STORE[k] = b[:-1] if k in CORRUPT else b
        self.send_response(200); self.end_headers(); self.wfile.write(b'{"success":true}')
    def do_DELETE(self): LOG.append("DELETE " + self._key()); self.send_response(405); self.end_headers()

srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
API = f"http://127.0.0.1:{srv.server_address[1]}/objects"
out = tempfile.mkdtemp(prefix="arcsync-")
env = {**os.environ, "CLOUDFLARE_API_TOKEN": "test-token", "CLOUDFLARE_ACCOUNT_ID": "test", "ARCADE_R2_TEST_API": API}
env.pop("GITHUB_STEP_SUMMARY", None)
def run(*a):
    r = subprocess.run([sys.executable, os.path.join(PLAT, "tools/arcade_r2_sync.py"), *a, "--only", ONLY, "--out", out, "--parallel", "4"], env=env, capture_output=True, text=True, cwd=PLAT)
    return r.returncode, r.stdout + r.stderr
p = f = 0
def ok(n, c, x=""):
    global p, f
    p, f = p + bool(c), f + (not c); print(("PASS " if c else "FAIL ") + n + (f" — {x}" if x and not c else ""))

files = sorted(os.path.relpath(os.path.join(d, x), os.path.join(PLAT, "arcade_media")).replace(os.sep, "/")
               for d, _, fs in os.walk(os.path.join(PLAT, "arcade_media/last60/c02")) for x in fs if not x.startswith(".") and x.endswith((".mp3", ".webp", ".json")))
N = len(files); ok("test chapter has files", N >= 12, N)
data = lambda k: open(os.path.join(PLAT, "arcade_media", k), "rb").read()
for k in files[:3]: STORE["arcade/" + k] = data(k)                     # already uploaded earlier
STORE["arcade/" + files[3]] = b"older content"                          # same name, other content
STORE["arcade/last60/c02/old_extra.webp"] = b"kept"                    # remote only
before_changed, before_extra = STORE["arcade/" + files[3]], STORE["arcade/last60/c02/old_extra.webp"]

rc, o = run("verify"); ok("verify: incomplete → exit 1", rc == 1, o[-300:])
ok("verify: counts from the bucket (3 identical, missing, 1 different, 1 remote only)", f"3 present and identical (size + MD5) · {N - 4} missing · 1 different (not overwritten) · 1 remote only" in o, o)
ok("verify sends nothing", not LOG, LOG[:3])

rc, o = run("upload", "--limit", "5", "--batch", "2"); ok("small test upload (5 files, batches of 2) → exit 0", rc == 0, o[-400:])
ok("3 batches, each verified", sum(1 for l in o.splitlines() if l.startswith("batch ") and "uploaded and verified" in l) == 3, o)
ok("exactly 5 files sent", len(media()) == 5, media())
ok("already uploaded files are not sent again", not any(("arcade/" + k) in LOG for k in files[:3]))
ok("progress.json lists 3 complete batches", [b["complete"] for b in json.load(open(os.path.join(out, "progress.json")))["batches"]] == [True] * 3)
m = json.loads(STORE["arcade/manifest.json"]); ok("manifest = the verified files (3 earlier + 5 new)", len(m) == 8, len(m))

LOG.clear(); bad = [k for k in files[3:] if ("arcade/" + k) not in STORE][2]; FAIL.add("arcade/" + bad)
rc, o = run("upload", "--batch", "4"); ok("a failing file → exit 1", rc == 1, o[-300:])
ok("its batch is NOT complete and the run stops", "batch NOT complete, stopping" in o, o)
ft = open(os.path.join(out, "failed.tsv")).read(); ok("failed.tsv names the file", bad in ft and ft.count("\n") == 1, ft)
pr = json.load(open(os.path.join(out, "progress.json"))); ok("progress: last batch complete=false", pr["batches"][-1]["complete"] is False, pr)
ok("the failing file was tried 4 times", LOG.count("arcade/" + bad) == 4, LOG.count("arcade/" + bad))

FAIL.clear(); LOG.clear(); sent_before = {k for k in STORE}
corrupt = [k for k in files if ("arcade/" + k) not in STORE][0]; CORRUPT.add("arcade/" + corrupt)
rc, o = run("upload", "--batch", "300"); ok("a file stored wrong is caught after the upload → exit 1", rc == 1 and corrupt in open(os.path.join(out, "failed.tsv")).read(), o[-300:])
ok("resume: files already verified are not sent again", not any(k in media() for k in sent_before), [k for k in media() if k in sent_before][:3])

CORRUPT.clear(); LOG.clear()
rc, o = run("upload"); ok("next run completes the missing files → exit 0", rc == 0, o[-300:])
ok("only our bad upload is sent again (1 file)", media() == ["arcade/" + corrupt], media())
ok("after: 0 missing, the other different object is kept (not overwritten)", "· 0 missing · 1 different" in o and STORE["arcade/" + files[3]] == before_changed, o[-300:])
rc, o = run("verify"); ok("verify still incomplete because of the different object", rc == 1)
rc, o = run("upload", "--overwrite-changed"); ok("--overwrite-changed replaces it → exit 0", rc == 0 and STORE["arcade/" + files[3]] == data(files[3]), o[-300:])
rc, o = run("verify"); ok("verify: ALL VERIFIED → exit 0", rc == 0 and "ALL VERIFIED" in o, o[-300:])
ok("nothing was deleted (remote-only object kept, no DELETE call)", STORE.get("arcade/last60/c02/old_extra.webp") == before_extra and not any(x.startswith("DELETE") for x in LOG))
srv.shutdown()
print(f"\n{p} passed, {f} failed"); sys.exit(1 if f else 0)
