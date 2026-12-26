#!/usr/bin/env python3
"""Does every YouTube video of the platform really open inside a page? Asks the embedded player itself (no API key): status OK and
playableInEmbed. Sources: kids_videos.txt, fun.json (single videos and playlists), grammar, hire and lesson files, books' video list.
Run from 10_platform: python3 tools/yt_embed_check.py   -> prints the videos that do not open; exit 1 when there are any"""
import concurrent.futures as cf, glob, re, subprocess, sys
src = {}
def add(where, ids):
    for i in ids: src.setdefault(i, set()).add(where)
for l in open("content/learn/kids_videos.txt", encoding="utf-8"):
    if l[0] == "k": add("kids", [l.split(" ¦ ")[1]])
for f in glob.glob("public/learn/lv/**/*.json", recursive=True) + glob.glob("content/learn/*.json"):
    s = open(f, encoding="utf-8").read(); n = f.split("/")[-1]
    add(n, re.findall(r'"(?:yt|id|video|vid|v)":\s?"([\w-]{11})"(?=[^{}]{0,200}?"(?:t|len|a|ch|c|title)")', s))
    if n == "lesson_videos.json": add(n, re.findall(r'\[\s*"([\w-]{11})"\s*,', s))
    for v in re.findall(r'"vids":\s?\[([^\]]*)\]', s): add(n, re.findall(r'"([\w-]{11})"', v))
names = set(re.findall(r'"id":\s?"([a-z0-9]{1,5}-[a-z0-9-]+)"', "".join(open(f, encoding="utf-8").read() for f in glob.glob("content/learn/*.json")))) | set(re.findall(r"^@u (\S+)", open("content/learn/kids.txt", encoding="utf-8").read(), re.M)) | {"DeutschLera"}
src = {i: w for i, w in src.items() if i not in names and not re.fullmatch(r"(b|easy|maus|s|l|k\d|[abc][12])-[a-z0-9-]+", i)}   # our own lesson ids can be 11 letters too
def one(i):
    for _ in range(3):
        h = subprocess.run(["curl", "-s", "--max-time", "20", "-H", "Referer: https://dabeideutsch.com/", f"https://www.youtube-nocookie.com/embed/{i}?hl=de"], capture_output=True, text=True).stdout
        m = re.search(r'reviewPlayabilityStatus\\?":\{\\?"status\\?":\\?"(\w+)', h)
        if m: return i, m[1] + ("" if re.search(r'playableInEmbed\\?":true', h) or m[1] != "OK" else " not embeddable")
    return i, "no answer"
if __name__ == "__main__":
    only = sys.argv[1:]; ids = [i for i, w in src.items() if not only or w & set(only)]
    with cf.ThreadPoolExecutor(12) as ex: R = list(ex.map(one, ids))
    bad = [(i, r) for i, r in R if r != "OK"]
    for i, r in bad: print(i, r, ",".join(sorted(src[i])))
    print(f"{len(ids)} videos asked, {len(ids) - len(bad)} open inside a page"); sys.exit(1 if bad else 0)
