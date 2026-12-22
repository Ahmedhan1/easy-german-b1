#!/usr/bin/env python3
"""Vets every YouTube video the platform embeds, against the owner's content rules (2026-12):
no alcohol, no LGBT topics, no swearing, no violence, nothing sexual, no pork.

  YT_API_KEY=... python3 tools/yt_vet.py          check, then write the clean list of each playlist into content/learn/fun.json
                                                    ("vids": the player embeds only these, in order) and the report docs/qa/VIDEO_VETTING.md
  YT_API_KEY=... python3 tools/yt_vet.py --check  only report, change nothing

What is checked: title, description and tags of every video (YouTube Data API v3), and that it is public and embeddable.
What is NOT checked: what is said or shown inside a video. A keyword check cannot see that, so news and open-topic playlists
are only used when the videos were chosen by hand by their titles ("pick"); otherwise learner series, job series and cartoons. A video that a viewer reports goes into BLOCK below.
The key is read from the environment only and never written to a file.
"""
import json, os, re, sys, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FUN = os.path.join(ROOT, "content", "learn", "fun.json")
GV = os.path.join(ROOT, "content", "learn", "grammar_videos.txt")
REPORT = os.path.join(os.path.dirname(ROOT), "docs", "qa", "VIDEO_VETTING.md")

RULES = {
    "alcohol": r"\b(bier\w*|\w*biers?\b|\w*wein(?!\w*(?:berg|trauben|rebe))|sekt\b|schnaps|alkohol\w*|prost\b|kneipe\w*|bars?\b|betrunken|besoffen|"
               r"oktoberfest|glühwein|cocktail\w*|whisky|wodka|vodka|rum\b|brauerei\w*|beer|wine|alcohol|drunk|pub\b|brewery|aperol|champagner|zapfhahn|winzer\w*)",
    "lgbt": r"(queer|schwul|lesb|lgbt|homosex|\bgay\b|\bcsd\b|pride|regenbogen|transgender|\btrans\b|nonbinär|non-binary|ehe für alle|\bdrag\b|travestie|gender)",
    "swear": r"\b(scheiße|scheisse|verdammt|arsch\w*|fuck\w*|shit|bitch|wichser|hure|schlampe|fick\w*)",
    "violence": r"(gewalt|\bmord\b|morde|ermord|töten|getötet|waffe|terror|amok|\bkrieg\b|schieß|attentat|vergewalt|\bkill)",
    "sexual": r"(dating|tinder|\bsex|erotik|nackt)",
    "pork": r"(schwein|pork|\bspeck\b|salami)",
    "nightlife": r"(techno|\bclubs?\b|karneval|fasching|volksfest|\bparty\b|disco)",
}
BLOCK = set()   # video ids removed by hand after a report (reason in the report)


def scan(text):
    t = (text or "").lower()
    return sorted({k for k, v in RULES.items() if re.search(v, t)})


def api(ep, **q):
    key = os.environ.get("YT_API_KEY")
    if not key: sys.exit("set YT_API_KEY")
    req = urllib.request.Request("https://www.googleapis.com/youtube/v3/" + ep + "?" + urllib.parse.urlencode(q), headers={"X-Goog-Api-Key": key})
    return json.load(urllib.request.urlopen(req, timeout=30))


def playlist_ids(pid):
    out, tok = [], None
    while True:
        q = {"part": "contentDetails", "playlistId": pid, "maxResults": 50}
        if tok: q["pageToken"] = tok
        d = api("playlistItems", **q)
        out += [i["contentDetails"]["videoId"] for i in d.get("items", [])]
        tok = d.get("nextPageToken")
        if not tok: return out


def details(ids):
    got = {}
    for i in range(0, len(ids), 50):
        for v in api("videos", part="snippet,status", id=",".join(ids[i:i + 50]))["items"]:
            got[v["id"]] = v
    return got


def verdict(vid, v):
    if vid in BLOCK: return "blocked by hand"
    if not v: return "private or deleted"
    if v["status"].get("privacyStatus") != "public" or not v["status"].get("embeddable"): return "not embeddable"
    s = v["snippet"]; bad = scan(s["title"] + "\n" + s.get("description", "") + "\n" + " ".join(s.get("tags", [])))
    return ", ".join(bad)


def main():
    check = "--check" in sys.argv
    F = json.load(open(FUN, encoding="utf-8"))
    rep = ["# Video vetting (tools/yt_vet.py)", "",
           "Rules: no alcohol, LGBT topics, swearing, violence, sexual content or pork, checked in title, description and tags;",
           "public and embeddable only. Speech inside the videos is not checked: only learner series, job series and cartoons are used.", ""]
    total = kept = 0
    for p in F["playlists"]:
        src = p.get("src") or p.get("pl")
        ids = p["pick"] if p.get("pick") else playlist_ids(src) if src else [p["yt"]]   # "pick": chosen by hand from longer playlists
        D = details(ids); ok = []
        out = []
        for vid in ids:
            why = verdict(vid, D.get(vid))
            if why: out.append(f"| {vid} | {(D.get(vid) or {}).get('snippet', {}).get('title', '-')[:70]} | {why} |")
            else: ok.append(vid)
        total += len(ids); kept += len(ok)
        rep += [f"## {p['id']} – {p['t']} ({len(ok)} of {len(ids)} kept)", ""]
        rep += (["| video | title | reason |", "|---|---|---|"] + out + [""]) if out else ["all videos pass", ""]
        if p.get("pick"):
            p["vids"] = ok
            if ok and p.get("img") not in ok: p["img"] = ok[0]
        elif src:
            p["src"] = src; p.pop("pl", None); p["vids"] = ok
            if ok and p.get("img") not in ok: p["img"] = ok[0]
        elif not ok: print("SINGLE VIDEO FAILS:", p["id"], out)
    single = [(t["id"], t["yt"]) for t in F["items"]]
    G = [ln.split("¦") for ln in open(GV, encoding="utf-8") if ln.count("¦") == 4]
    single += [(g[0].strip(), g[1].strip()) for g in G]
    D = details([y for _, y in single]); bad = []
    for name, y in single:
        why = verdict(y, D.get(y))
        if why: bad.append(f"| {name} | {y} | {(D.get(y) or {}).get('snippet', {}).get('title', '-')[:70]} | {why} |")
    rep += [f"## Single videos (episodes and grammar videos): {len(single) - len(bad)} of {len(single)} pass", ""]
    rep += (["| where | video | title | reason |", "|---|---|---|---|"] + bad + [""]) if bad else [""]
    print(f"playlists: {kept} of {total} videos kept; single videos failing: {len(bad)}")
    for b in bad: print(" ", b)
    if not check:
        os.makedirs(os.path.dirname(REPORT), exist_ok=True)
        open(REPORT, "w", encoding="utf-8").write("\n".join(rep) + "\n")
        lines = open(FUN, encoding="utf-8").read().split("\n")   # keep the file's one-object-per-line layout
        i = next(n for n, l in enumerate(lines) if l.strip() == '"playlists": [')
        j = next(n for n in range(i + 1, len(lines)) if lines[n].strip().startswith("]"))
        body = [" " * 3 + json.dumps(p, ensure_ascii=False) + ("," if k < len(F["playlists"]) - 1 else "") for k, p in enumerate(F["playlists"])]
        open(FUN, "w", encoding="utf-8").write("\n".join(lines[:i + 1] + body + lines[j:]))
        print("wrote", FUN, "and", REPORT)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
