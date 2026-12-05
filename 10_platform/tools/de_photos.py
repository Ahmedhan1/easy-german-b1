#!/usr/bin/env python3
"""Photos for the Germany guide, from Wikimedia Commons, free licences only (CC0, public domain, CC BY, CC BY-SA).

  python3 tools/de_photos.py            fetch the photos listed in PICK that are not there yet
  python3 tools/de_photos.py --search Q list candidates for a search (title, licence, size) to choose a file

Writes public/learn/img/de/<key>.webp (960 px wide) and public/learn/img/de/credits.json
({key: {file, author, licence, licence_url, page}}); the app shows the credit under every photo.
PICK names the exact Commons file for each key, chosen by hand after looking at the candidates."""
import html, io, json, os, re, sys, urllib.error, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "learn", "img", "de")
UA = {"User-Agent": "Mozilla/5.0 (compatible; dabei-deutsch-photo-credits/1.0)"}
API = "https://commons.wikimedia.org/w/api.php?"
OK = re.compile(r"^(CC0|Public domain|CC BY(-SA)? [0-9.]+( de| DE)?|CC BY(-SA)? [0-9.]+ [a-z]{2}|PD.*)$", re.I)

PICK = {   # key -> Commons file name (without "File:")
    "berlin": "Berlin, Brandenburger Tor -- 2008 -- 0153.jpg",
    "frankfurt": "20230103 Skylines of Frankfurt am Main 01.jpg",
    "hamburg": "Hamburg, Speicherstadt, Wasserschloss -- 2016 -- 2890.jpg",
    "muenchen": "November 2007, Marienplatz 2.jpg",
    "airport": "Flughafen Frankfurt, Terminal 1, Abflug.jpg",
    "train": "Berlin 20260627 Hauptbahnhof ICE 542.jpg",
    "tram": "Straßenbahn Leipzig 11 1338 Hauptbahnhof 2002181100.jpg",
    "rathaus": "20150421 xl 3706-Bezirksamt von Mitte Rathausstandort Tiergarten Mathilde-Jacob-Platz 1 an der Turmstrasse 10551-Berlin.JPG",
    "lea": "Berlin Landesamt für Einwanderung 01.jpg",
    "wohnung": "D-5-64-000-2360 Tuchergartenstraße 3 Nürnberg 20241027 0264.jpg",
    "markt": "Münster, Domplatz, Wochenmarkt -- 2019 -- 2659.jpg",
    "uni": "GER Wuppertal Universität 021 2016 - Hörsaal 33.jpg",
    "klinik": "Charite 2008 01.JPG",
    "pflege": "Nurse administering medicine using a spoon in a healthcare setting during the day.jpg",
    "schule": "Berufsschule am Hermelinweg in Hamburg-Farmsen (1).JPG",
    "reichstag": "Berlin, Reichstag 2012 05.jpg",
}


def get(params):
    import time
    for i in range(6):   # Commons answers 429 when asked too fast: wait and try again
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(API + urllib.parse.urlencode(params), headers=UA), timeout=60).read())
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 5: raise
            time.sleep(5 * (i + 1))


def fetch(url):
    import time
    for i in range(8):
        try:
            d = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read(); time.sleep(3); return d
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 7: raise
            time.sleep(10 * (i + 1))


def info(titles):
    d = get({"action": "query", "titles": "|".join(titles), "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 960, "format": "json"})
    out = {}
    for p in d["query"]["pages"].values():
        if "imageinfo" not in p: continue
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        g = lambda k: html.unescape(re.sub(r"<[^>]+>", "", (m.get(k) or {}).get("value", ""))).strip()
        out[p["title"]] = {"thumb": ii.get("thumburl"), "w": ii["width"], "h": ii["height"], "licence": g("LicenseShortName"), "licence_url": g("LicenseUrl"),
                           "author": g("Artist") or g("Credit"), "page": ii.get("descriptionurl")}
    return out


def search(q):
    d = get({"action": "query", "list": "search", "srsearch": q + " filetype:bitmap", "srnamespace": 6, "srlimit": 20, "format": "json"})
    titles = [x["title"] for x in d["query"]["search"]]
    for t, i in info(titles).items():
        if OK.match(i["licence"]) and i["w"] >= 1200 and i["w"] > i["h"]: print(f'{t[5:]} | {i["licence"]} | {i["w"]}x{i["h"]} | {i["author"][:40]}')


# photos of the reading/listening lessons: key -> Commons file, kept in content/learn/photos.json (chosen the same way)
_PF = os.path.join(ROOT, "content", "learn", "photos.json")
if os.path.exists(_PF): PICK.update(json.load(open(_PF, encoding="utf-8")))


def main():
    if "--search" in sys.argv: return search(sys.argv[sys.argv.index("--search") + 1])
    os.makedirs(OUT, exist_ok=True); cf = os.path.join(OUT, "credits.json")
    cred = json.load(open(cf, encoding="utf-8")) if os.path.exists(cf) else {}
    todo = {k: f for k, f in PICK.items() if not (os.path.exists(os.path.join(OUT, k + ".webp")) and cred.get(k, {}).get("file") == f)}
    if todo:
        I = {}
        for i in range(0, len(todo), 20): I.update(info(["File:" + f for f in list(todo.values())[i:i + 20]]))
        for k, f in todo.items():
            i = I.get("File:" + f.replace("_", " ")) or I.get("File:" + f)
            if not i: sys.exit("not found on Commons: " + f)
            if not OK.match(i["licence"]): sys.exit(f"licence not allowed for {f}: {i['licence']}")
            im = Image.open(io.BytesIO(fetch(i["thumb"]))).convert("RGB")
            if im.width > 960: im = im.resize((960, round(im.height * 960 / im.width)))
            im.save(os.path.join(OUT, k + ".webp"), "WEBP", quality=74, method=6)
            cred[k] = {"file": f, "author": i["author"][:120] or "unknown", "licence": i["licence"], "licence_url": i["licence_url"], "page": i["page"]}
            print("ok", k, i["licence"], "-", cred[k]["author"][:50], flush=True)
            json.dump(cred, open(cf, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for k in list(cred):
        if k not in PICK: cred.pop(k); os.path.exists(os.path.join(OUT, k + ".webp")) and os.remove(os.path.join(OUT, k + ".webp"))
    json.dump(cred, open(cf, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(cred), "photos")


if __name__ == "__main__":
    main()
