#!/usr/bin/env python3
"""The publisher's free online exercises and worksheets (aufgaben.schubert-verlag.de), listed per book and Kapitel, so
every Kursbuch unit links to the extra practice of its Kapitel (u.web = [{"t","d","u","f"}], f = "ex" | "pdf").

  python3 kb_online.py fetch        read the publisher's index pages -> online/<BOOK>.json (titles + links only)
build_kursbuch.py and `python3 kb_online.py patch-live` attach them."""
import html, json, os, re, sys, urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = "https://www.schubert-verlag.de/aufgaben/"
PAGES = {"A1": ["uebungen_a1/a1_uebungen_index.htm", "arbeitsblaetter_a1/a1_arbeitsblaetter_index.htm"],
         "A2": ["uebungen_a2/a2_uebungen_index.htm", "arbeitsblaetter_a2/a2_arbeitsblaetter_index.htm"],
         "B1": ["uebungen_b1/b1_uebungen_index.htm", "arbeitsblaetter_b1/b1_arbeitsblaetter_index.htm"],
         "B2": ["uebungen_b2/b2_erkund_uebungen_index.htm", "arbeitsblaetter_b2/b2_erkund_arbeitsblaetter_index.htm"]}
BOOKS = {"A1": "A1", "A2": "A2", "B1-1": "B1", "B1-2": "B1", "B2": "B2"}   # our book id -> list


class P(HTMLParser):
    def __init__(self, base):
        super().__init__(); self.base, self.k, self.items, self.a, self.after, self.pre = base, None, [], None, None, ""
    def handle_starttag(self, tag, at):
        at = dict(at)
        h = at.get("href", "").split("/")[-1]
        if tag == "a" and "internetaufgaben" not in h and (h.startswith(("a1_", "a2_", "b1_", "b2_", "xman")) or re.search(r"kap\d", h)):
            pdf = at["href"].endswith(".pdf")    # worksheets: the kind ("Arbeitsblatt 2*", "Kreuzworträtsel") stands before the link
            self.a = {"u": urljoin(self.base, at["href"]), "t": "", "d": re.sub(r"[*\s]+", " ", self.pre).strip() if pdf else "", "k": self.k, "f": "pdf" if pdf else "ex"}
    def handle_endtag(self, tag):
        if tag == "a" and self.a:
            self.a["t"] = re.sub(r"\s+", " ", self.a["t"]).strip()
            if self.a["k"] and self.a["t"]: self.items.append(self.a); self.after = self.a if self.a["f"] == "ex" else None
            self.a = None
    def handle_data(self, d):
        d = html.unescape(d).replace("\xa0", " ")
        m = re.search(r"Kapitel\s+(\d+)", d)
        if m and not self.a: self.k = int(m.group(1)); self.after = None; d = d[m.end():]
        if not self.a and d.strip(): self.pre = d
        if self.a: self.a["t"] += d
        elif self.after is not None and d.strip() and not m and len(self.after["d"]) < 160:
            self.after["d"] = (self.after["d"] + " " + d.strip()).strip()


def fetch():
    os.makedirs(os.path.join(HERE, "online"), exist_ok=True)
    for s, pages in PAGES.items():
        out = []
        for pg in pages:
            raw = urllib.request.urlopen(urllib.request.Request(BASE + pg, headers={"User-Agent": "Mozilla/5.0"})).read().decode("latin-1")
            p = P(BASE + pg.rsplit("/", 1)[0] + "/"); p.feed(raw); out += p.items
        for it in out:
            it["t"] = re.sub(r"^Arbeitsblatt\s*", "Arbeitsblatt ", it["t"]).strip()
            it["d"] = re.sub(r"\s+", " ", it["d"]).strip()[:140]
        json.dump(out, open(os.path.join(HERE, "online", s + ".json"), "w"), ensure_ascii=False, indent=0)
        print(s, len(out), "links,", len({i["k"] for i in out}), "Kapitel")


def attach(units):
    lists, n = {}, 0
    for u in units:
        u.pop("web", None)
        s = BOOKS.get(u["book"]); f = os.path.join(HERE, "online", f"{s}.json")
        if not u.get("k") or not s or not os.path.exists(f): continue
        if s not in lists: lists[s] = json.load(open(f))
        w = [{"t": i["t"], "d": i["d"], "u": i["u"], "f": i["f"]} for i in lists[s] if i["k"] == u["k"]]
        if w: u["web"] = w; n += 1
    return n


def patch_live():
    sys.path.insert(0, HERE)
    import kb_keys
    bands = kb_keys.live_bands()
    print("units with online exercises:", attach([u for b in bands.values() for u in b["units"]]))
    if "--dry" not in sys.argv: kb_keys.put_bands(bands)


if __name__ == "__main__":
    {"fetch": fetch, "patch-live": patch_live}[sys.argv[1]]()
