#!/usr/bin/env python3
"""Video audit: every YouTube video the platform shows, checked one by one against YouTube's public oEmbed endpoint
(no key, no account): does the video still exist and may it be embedded, and does its real title match the title we show?

Sources:
  books      chapter video of every book chapter (video_id / video_title in book-data.js, read-only download cache)
  grammar    10_platform/public/app/videos.json  (Grammar Compass videos per topic, site + books)
  fun        10_platform/public/learn/fun.json   (series episodes "yt", playlists "pl" counted only)
  beruf      10_platform/public/learn/beruf.json (official videos per job field "vids")
Also counts what the trial opens (learn/lv/trial/videos.json) against the trial text in app/app.js ("3 videos").

  python3 12_ops/check/video_audit.py [--books DIR] [--out DIR] [--offline]
DIR of books defaults to the seed's cache ($DABEI_KV_CACHE or ~/.cache/dabei-kv)/bk. Writes OUT/video_audit.tsv and
prints a summary. --offline skips the oEmbed calls (counts only). Exit 1 when a video is gone or not embeddable.
"""
import argparse, glob, json, os, re, sys, time, urllib.parse, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.join(HERE, "..", "..", "10_platform", "public")
CACHE = os.environ.get("DABEI_KV_CACHE", os.path.expanduser("~/.cache/dabei-kv"))


def norm(t): return re.sub(r"[^a-z0-9äöüß]+", " ", (t or "").lower()).strip()


def oembed(vid):
    u = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(f"https://www.youtube.com/watch?v={vid}", safe="")
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "video-audit"}), timeout=20) as r:
                return "ok", json.loads(r.read().decode()).get("title", "")
        except urllib.error.HTTPError as e:
            if e.code in (400, 404): return "gone", ""
            if e.code == 401: return "not embeddable", ""
            if e.code == 429: time.sleep(3 * (i + 1)); continue
            return f"http {e.code}", ""
        except Exception as e:
            time.sleep(1 + i); last = str(e)[:60]
    return "error " + last, ""


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--books", default=os.path.join(CACHE, "bk")); ap.add_argument("--out", default=os.path.join(HERE, "..", "..", "docs", "audit", "evidence"))
    ap.add_argument("--offline", action="store_true"); a = ap.parse_args()
    items = []   # (source, where, id, our title)
    for f in sorted(glob.glob(os.path.join(a.books, "band*.js")), key=lambda x: int(re.findall(r"\d+", os.path.basename(x))[0])):
        s = open(f, encoding="utf-8").read(); B = json.loads(s[s.find("{"):s.rfind("}") + 1])
        for c in B["chapters"]: items.append(("books", f"{B['book'].get('code')} Kap {c['kap']}", c.get("video_id") or "", c.get("video_title") or ""))
    V = json.load(open(os.path.join(PUB, "app", "videos.json"), encoding="utf-8"))["topics"]
    for t in V:
        for v in t["vids"]: items.append(("grammar", f"{t['level']} {t['id']}", v["id"], v.get("t", "")))
    F = json.load(open(os.path.join(PUB, "learn", "fun.json"), encoding="utf-8"))
    for x in F["items"]: items.append(("fun", f"{x.get('lv')} {x['id']}", x.get("yt", ""), x.get("t", "")))
    for fld in json.load(open(os.path.join(PUB, "learn", "beruf.json"), encoding="utf-8"))["fields"]:
        for v in fld.get("vids", []): items.append(("beruf", fld.get("id", "?"), v[0], v[1]))
    bad_id = [x for x in items if not re.fullmatch(r"[A-Za-z0-9_-]{11}", x[2] or "")]
    uniq = sorted({x[2] for x in items if x not in bad_id})
    print(f"{len(items)} video places, {len(uniq)} distinct videos, {len(bad_id)} without a valid id; playlists in fun.json: {len(F.get('playlists', []))}")
    res = {}
    if not a.offline:
        with ThreadPoolExecutor(6) as ex:
            for vid, r in zip(uniq, ex.map(oembed, uniq)): res[vid] = r
    rows, gone = [("source", "where", "video_id", "our_title", "status", "youtube_title", "title_match")], 0
    for src, where, vid, ours in items:
        st, yt = res.get(vid, ("not checked", "")) if vid in uniq else ("invalid id", "")
        if st in ("gone", "not embeddable", "invalid id"): gone += 1
        m = "" if st != "ok" else ("yes" if norm(ours) and (norm(ours) in norm(yt) or norm(yt) in norm(ours)) else "differs")
        rows.append((src, where, vid, ours, st, yt, m))
    os.makedirs(a.out, exist_ok=True); p = os.path.join(a.out, "video_audit.tsv")
    open(p, "w", encoding="utf-8").write("\n".join("\t".join(str(c).replace("\t", " ") for c in r) for r in rows) + "\n")
    by = {}
    for r in rows[1:]: by.setdefault(r[0], {}).setdefault(r[4], 0); by[r[0]][r[4]] += 1
    for s_, d in by.items(): print(f"  {s_}: " + ", ".join(f"{k} {v}" for k, v in sorted(d.items())))
    diff = [r for r in rows[1:] if r[6] == "differs"]; print(f"  titles that differ from YouTube: {len(diff)}")
    T = json.load(open(os.path.join(PUB, "learn", "lv", "trial", "videos.json"), encoding="utf-8"))["topics"]
    print(f"trial opens {len(T)} video topics with {sum(len(t['vids']) for t in T)} videos; app.js trial text says: "
          + ("'3 videos'" if "3 videos" in open(os.path.join(PUB, "app", "app.js"), encoding="utf-8").read() else "no number"))
    print("→", p); sys.exit(1 if gone else 0)


if __name__ == "__main__": main()
