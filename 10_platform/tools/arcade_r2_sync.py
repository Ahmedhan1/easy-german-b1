#!/usr/bin/env python3
"""Arcade chapter media (arcade_media/**) <-> the PRIVATE production bucket dabei-uploads under arcade/.

The truth is what is in the bucket, not a progress file: every run first reads the remote objects (key, size, MD5)
and compares them with the local files. Nothing is ever deleted. An existing remote object whose content differs from
the local file is NOT overwritten unless --overwrite-changed is given (and is reported as "changed").

  python3 tools/arcade_r2_sync.py verify                      # read-only: counts, missing/changed lists; exit 0 only if all match
  python3 tools/arcade_r2_sync.py upload --limit 20           # small test: at most 20 missing files, one batch
  python3 tools/arcade_r2_sync.py upload                      # every missing file, batches of 300
  python3 tools/arcade_r2_sync.py upload --only '^last60/'    # a part (regex on the path below arcade_media/)

Upload: batches of 300 (--batch), 16 parallel PUTs, each PUT retried 4 times. After a batch the bucket is read again
and every file of the batch must be there with the local size and MD5. A batch with any failed or unverified file is
NOT counted as complete: its failures go to <out>/failed.tsv, the run stops (exit 1), and the next run starts with
what is really missing. After every complete batch <out>/progress.json and arcade/manifest.json (the verified files)
are written. Report files in <out> (default arcade_sync_report/): summary.md, progress.json, failed.tsv, missing.txt,
changed.tsv. Needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID (never printed).
"""
import argparse, concurrent.futures as cf, hashlib, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

BUCKET, PREFIX, ROOT = "dabei-uploads", "arcade/", "arcade_media"
TYPES = {".mp3": "audio/mpeg", ".webp": "image/webp", ".json": "application/json"}


def api_base():
    acc, tok = os.environ.get("CLOUDFLARE_ACCOUNT_ID"), os.environ.get("CLOUDFLARE_API_TOKEN")
    if not acc or not tok: sys.exit("CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are needed")
    # ARCADE_R2_TEST_API: a local stand-in of the API for tests/arcade_r2_sync_test.py only (refused for any other host)
    t = os.environ.get("ARCADE_R2_TEST_API", "")
    if t:
        if not re.match(r"^http://127\.0\.0\.1:\d+/", t): sys.exit("ARCADE_R2_TEST_API must be a local address")
        return t.rstrip("/"), {"Authorization": "Bearer " + tok}
    return f"https://api.cloudflare.com/client/v4/accounts/{acc}/r2/buckets/{BUCKET}/objects", {"Authorization": "Bearer " + tok}


def req(method, url, hdr, data=None, extra=None, timeout=120):
    r = urllib.request.Request(url, data=data, method=method, headers={**hdr, **(extra or {})})
    try:
        with urllib.request.urlopen(r, timeout=timeout) as x: return x.status, x.read()
    except urllib.error.HTTPError as e: return e.code, e.read()
    except Exception as e: return 0, str(e).encode()


def local_files(only):
    out = {}
    for d, _, fs in os.walk(ROOT):
        for f in sorted(fs):
            if f.startswith(".") or os.path.splitext(f)[1] not in TYPES: continue
            p = os.path.join(d, f); k = os.path.relpath(p, ROOT).replace(os.sep, "/")
            if only and not re.search(only, k): continue
            b = open(p, "rb").read()
            out[k] = {"size": len(b), "md5": hashlib.md5(b).hexdigest()}
    return out


def remote_list(base, hdr):
    """{key: {size, etag}} for everything under arcade/ (the list call of the R2 REST API, 1,000 per page)."""
    out, cursor = {}, ""
    while True:
        q = {"prefix": PREFIX, "per_page": "1000"}
        if cursor: q["cursor"] = cursor
        s, b = req("GET", base + "?" + urllib.parse.urlencode(q), hdr)
        if s != 200: raise RuntimeError(f"listing the bucket failed: HTTP {s} {b[:200]!r}")
        j = json.loads(b)
        if not j.get("success", True): raise RuntimeError(f"listing the bucket failed: {str(j.get('errors'))[:200]}")
        for o in j.get("result") or []:
            out[o["key"][len(PREFIX):]] = {"size": int(o.get("size", -1)), "etag": str(o.get("etag") or "").strip('"').lower()}
        ri = j.get("result_info") or {}
        cursor = ri.get("cursor") or ""
        if not cursor or not ri.get("is_truncated", bool(cursor)): break
    return out


def remote_md5(base, hdr, k):
    s, b = req("GET", base + "/" + urllib.parse.quote(PREFIX + k), hdr)
    return (len(b), hashlib.md5(b).hexdigest()) if s == 200 else (None, None)


def same(base, hdr, k, loc, rem, deep):
    """does the remote object equal the local file? size first, then MD5 (the ETag of a single-part upload is its
    MD5; when the ETag is not an MD5 the object is downloaded and hashed)."""
    if rem is None: return False
    if rem["size"] != loc["size"]: return False
    if re.fullmatch(r"[0-9a-f]{32}", rem["etag"] or ""): return rem["etag"] == loc["md5"]
    if not deep: return True
    size, md5 = remote_md5(base, hdr, k)
    return size == loc["size"] and md5 == loc["md5"]


def compare(base, hdr, loc, rem, deep):
    ok, missing, changed = [], [], []
    for k, v in loc.items():
        if k not in rem: missing.append(k)
        elif same(base, hdr, k, v, rem[k], deep): ok.append(k)
        else: changed.append(k)
    extra = sorted(k for k in set(rem) - set(loc) if k != "manifest.json" and not k.startswith("_sync/"))
    return ok, missing, changed, extra


def put(base, hdr, k):
    data = open(os.path.join(ROOT, k), "rb").read(); last = ""
    for i in range(4):
        s, b = req("PUT", base + "/" + urllib.parse.quote(PREFIX + k), hdr, data, {"Content-Type": TYPES[os.path.splitext(k)[1]]})
        if s == 200: return k, True, ""
        last = f"HTTP {s} {b[:120].decode('utf-8', 'replace')}"; time.sleep(3 * (i + 1))
    return k, False, last


def write(out, name, text):
    os.makedirs(out, exist_ok=True); open(os.path.join(out, name), "w").write(text)


def summary(out, lines):
    text = "\n".join(lines) + "\n"; write(out, "summary.md", text); print(text)
    if os.environ.get("GITHUB_STEP_SUMMARY"): open(os.environ["GITHUB_STEP_SUMMARY"], "a").write(text)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["verify", "upload"])
    ap.add_argument("--only", default=""); ap.add_argument("--limit", type=int, default=0); ap.add_argument("--batch", type=int, default=300)
    ap.add_argument("--parallel", type=int, default=16); ap.add_argument("--overwrite-changed", action="store_true")
    ap.add_argument("--deep", action="store_true", help="download and hash objects whose ETag is not an MD5")
    ap.add_argument("--out", default="arcade_sync_report")
    a = ap.parse_args()
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    base, hdr = api_base()
    loc = local_files(a.only)
    rem = remote_list(base, hdr)
    ok, missing, changed, extra = compare(base, hdr, loc, rem, a.deep)
    write(a.out, "missing.txt", "\n".join(missing) + "\n"); write(a.out, "changed.tsv", "".join(f"{k}\t{loc[k]['size']}\t{rem[k]['size']}\n" for k in changed))
    head = [f"### Arcade media in the bucket ({a.mode}{', only ' + a.only if a.only else ''})",
            f"- local files: {len(loc)} · remote objects under arcade/: {len(rem)}",
            f"- before: {len(ok)} present and identical (size + MD5) · {len(missing)} missing · {len(changed)} different (not overwritten) · {len(extra)} remote only (kept)"]
    if a.mode == "verify":
        summary(a.out, head + ["- result: " + ("ALL VERIFIED" if not missing and not changed else "INCOMPLETE")])
        sys.exit(0 if not missing and not changed else 1)

    # files THIS tool uploaded earlier that failed the check afterwards (arcade/_sync/failed.json, written by this tool):
    # their remote copy is our own bad upload, so they are sent again; other different objects stay untouched
    s_, b_ = req("GET", base + "/" + urllib.parse.quote(PREFIX + "_sync/failed.json"), hdr)
    ours = set(json.loads(b_)) if s_ == 200 else set()
    repair = [k for k in changed if k in ours]
    todo = missing + (changed if a.overwrite_changed else repair)
    print(f"{len(missing)} missing, {len(repair)} earlier bad uploads to repair, {len(changed) - len(repair)} different objects {'to overwrite' if a.overwrite_changed else 'left untouched'}")
    if a.limit: todo = todo[: a.limit]
    batches = [todo[i:i + a.batch] for i in range(0, len(todo), a.batch)]
    done, failed_all, prog = [], [], {"started": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "batches": []}
    for n, bt in enumerate(batches, 1):
        t0 = time.time()
        with cf.ThreadPoolExecutor(a.parallel) as ex: res = list(ex.map(lambda k: put(base, hdr, k), bt))
        failed = [(k, e) for k, good, e in res if not good]
        # read the bucket again: every file of the batch must be there with the local size and MD5
        rem = remote_list(base, hdr)
        for k, good, _ in res:
            if good and not same(base, hdr, k, loc[k], rem.get(k), True): failed.append((k, "after upload: size/MD5 differ or object missing"))
        complete = not failed
        prog["batches"].append({"n": n, "files": len(bt), "failed": len(failed), "complete": complete, "seconds": round(time.time() - t0, 1)})
        new_ours = (ours | {k for k, _ in failed}) - {k for k, good, _ in res if good and k not in {x for x, _ in failed}}
        if new_ours != ours: ours = new_ours; req("PUT", base + "/" + urllib.parse.quote(PREFIX + "_sync/failed.json"), hdr, json.dumps(sorted(ours)).encode(), {"Content-Type": "application/json"})
        if failed:
            failed_all += failed
            write(a.out, "failed.tsv", "".join(f"{k}\t{e}\n" for k, e in failed_all))
            write(a.out, "progress.json", json.dumps(prog, indent=1))
            print(f"batch {n}/{len(batches)}: {len(failed)} of {len(bt)} failed — batch NOT complete, stopping"); break
        done += bt
        verified = {k: loc[k]["md5"] for k in loc if same(base, hdr, k, loc[k], rem.get(k), False)}
        prog["verified_total"] = len(verified)
        write(a.out, "progress.json", json.dumps(prog, indent=1))
        mf = json.dumps(verified, indent=0, sort_keys=True).encode()
        s, _ = req("PUT", base + "/" + urllib.parse.quote(PREFIX + "manifest.json"), hdr, mf, {"Content-Type": "application/json"})
        print(f"batch {n}/{len(batches)}: {len(bt)} uploaded and verified ({round(time.time() - t0)} s); {len(verified)} of {len(loc)} verified in the bucket; manifest HTTP {s}")
    # the final state, read from the bucket again
    rem = remote_list(base, hdr)
    ok2, missing2, changed2, extra2 = compare(base, hdr, loc, rem, a.deep)
    write(a.out, "missing.txt", "\n".join(missing2) + "\n")
    summary(a.out, head + [f"- this run: {len(todo)} to send in {len(batches)} batch(es) · {len(done)} uploaded and verified · {len(failed_all)} failed",
                           f"- after: {len(ok2)} present and identical · {len(missing2)} missing · {len(changed2)} different · {len(extra2)} remote only",
                           "- result: " + ("ALL VERIFIED" if not missing2 and not changed2 else "INCOMPLETE (run again: only what is missing is sent)")])
    sys.exit(1 if failed_all else 0)


if __name__ == "__main__":
    main()
