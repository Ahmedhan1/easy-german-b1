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
 24: "evening relaxing sofa reading", 25: "graduation students celebration",
 26: "berlin moving boxes new apartment", 27: "cologne cathedral rhine", 28: "rain umbrella autumn street", 29: "sports club running group park", 30: "dresden frauenkirche winter",
 31: "apartment keys landlord", 32: "rhine river promenade city", 33: "berlin street art graffiti", 35: "cash coins wallet payment", 36: "students writing notebook",
 37: "frankfurt skyline business", 38: "recycling bins waste sorting", 39: "phone call office smartphone", 40: "friends laughing cafe", 41: "handshake polite greeting",
 42: "conversation people talking", 43: "home office laptop window", 44: "supermarket shelf food packages", 45: "bicycle repair workshop", 46: "exchange students travel backpack",
 48: "shared flat kitchen roommates", 49: "night out bar friends", 50: "old books library", 51: "bratwurst grill", 52: "farmers market vegetables stall",
 53: "dictionary learning language", 54: "city map directions street", 55: "bucket list notebook dreams", 56: "club members community event", 57: "minimalist room simple",
 58: "bread bakery loaves", 59: "travel suitcase holiday", 60: "craftsman painter work", 61: "german flag crowd", 62: "doner kebab shop",
 63: "kiel harbour sailing boats", 64: "london big ben", 65: "comedy theatre audience", 66: "christmas market lights", 67: "school classroom pupils", 68: "berlin kreuzberg street cafe", 69: "marathon runners city", 70: "angry man shouting", 71: "diverse people group", 72: "bicycles parked city", 73: "christmas family dinner", 74: "hospital doctor patient", 75: "language class students", 76: "university campus students", 77: "new york skyline", 78: "friends hiking group", 79: "pub beer bar counter", 80: "carnival parade costumes", 81: "lantern children evening", 82: "hotel reception", 83: "teacher whiteboard lesson", 84: "queue people waiting", 85: "teenagers smartphones", 86: "business handshake meeting", 87: "adult education evening class", 88: "warsaw old town", 89: "museum art gallery", 90: "social media smartphone", 91: "train ticket machine", 92: "sick in bed thermometer", 93: "election posters street", 94: "traffic signs road", 95: "clock meeting appointment", 96: "friends beer toast", 97: "parent baby father", 98: "office paperwork forms", 99: "english german dictionary", 100: "gift wrapping presents", 101: "people talking conversation", 102: "lost wallet street", 103: "job interview", 104: "craftsman workshop apprentice", 105: "waiter restaurant bill",
 106: "bicycle touring berlin", 107: "language school classroom", 108: "high school students", 109: "berlin street people", 110: "currywurst snack stand", 111: "berlin wall memorial", 112: "spreewald boat canal", 113: "phone call", 114: "germany travel tourist", 115: "birthday cake candles", 116: "cooking kitchen family", 117: "relaxing hammock", 118: "torn paper", 119: "recycling bins", 120: "friends talking cafe", 121: "student studying notes", 122: "laptop desk home office", 123: "car dashboard driving", 124: "friends laughing", 125: "advice conversation bridge", 126: "chocolate sweets", 127: "handshake greeting", 128: "annoyed man traffic", 129: "cyclist street", 130: "german flag stereotypes", 131: "late office clock", 132: "teenager parents argument", 133: "couple park", 134: "salary money wallet", 135: "pedestrian traffic light", 136: "sunny park people", 137: "supermarket shelves worker", 138: "backpacker travel", 139: "proud family", 140: "old apartment interior", 141: "thumbs up", 142: "social media phone", 143: "dog walking", 144: "kitchen tiktok video", 145: "conversation friends", 146: "toast beer glasses"}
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
