"""Generate 02_content/B1/photo_plan/epNNN.json for chapters without a plan.
Vocabulary queries come from the English gloss (first meaning); dialogue queries from the English scene context;
culture queries from a hand-written map. Every candidate is still reviewed visually before use (choose_photos.py)."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
CULT = {2: "apprentice workshop vocational training", 3: "kindergarten children playing teacher", 4: "university students lecture hall", 6: "paying cash cafe waiter tip",
 7: "therapy session psychologist talking", 8: "germany village market people", 9: "singer guitar stage concert", 10: "youth hostel backpackers", 11: "volunteers helping community",
 12: "fairy tale book castle", 13: "university clock lecture", 14: "office team meeting desk", 15: "berlin apartment building courtyard", 18: "apartment building quiet night windows",
 19: "berlin street kiosk", 20: "high school students exam", 21: "town hall office registration", 22: "ice train germany station", 23: "data privacy laptop lock",
 24: "evening relaxing sofa reading", 25: "graduation students celebration"}
GH = {"Bahn": "train", "Reisen": "travel", "Daten": "internet", "Geld": "money", "Freizeit": "evening", "Familie": "family", "Arbeit": "work", "Haushalt": "home", "Gesundheit": "health", "Natur": "nature"}
def gloss(en):
    g = re.sub(r"\(.*?\)", "", en).split(";")[0].split(",")[0].strip()
    g = re.sub(r"^(to |the |a |an )", "", g)
    return g
for f in sorted((ROOT / "02_content/B1").glob("ep*.json")):
    ep = json.load(open(f)); n = ep["episode"]; out = ROOT / f"02_content/B1/photo_plan/ep{n:03d}.json"
    if out.exists(): continue
    plan = {"vocab": [{"id": v["id"], "query": (gloss(v["en"]) + " " + GH.get(v.get("group", ""), "")).strip() if len(gloss(v["en"]).split()) < 3 and v.get("pos","").startswith(("Verb","Adj","Adv","Ausdruck")) else gloss(v["en"])} for v in ep["vocabulary"]],
            "dialogues": [{"index": i, "query": re.sub(r"[.'’]", "", r["context"].split("/")[-1]).strip()} for i, r in enumerate(ep["real_life"])],
            "culture": CULT.get(n, "")}
    out.write_text(json.dumps(plan, indent=1, ensure_ascii=False)); print("plan", out.name)
