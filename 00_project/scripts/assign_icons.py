"""Assign a Tabler line icon (MIT licence) to every vocabulary item and vocab-map group that has none.
Matching: curated A1 dictionary (German headword / English meaning) → exact icon names → English-word lookup.
Usage: python3 assign_icons.py 02_content/B1/*.json   (writes files in place; never overwrites an existing "icon")"""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
NAMES = set((ROOT / "00_project" / "icon_names.txt").read_text().split())
BAD = re.compile(r"-(off|x|plus|minus|bitcoin|dollar|code|cog|share|search|question|exclamation|check|cancel|pause|pin|star|bolt|heart|down|up|edit|shield|lock|filled|ai|dots|spark|exclamation-mark)$")
BASE = {n for n in NAMES if not BAD.search(n)}

# curated: key = German word (lowercase, without article) OR English meaning word → icon
D = {
 # people, family, greetings
 "hallo": "hand-stop", "tschüss": "hand-stop", "guten morgen": "sunrise", "guten tag": "sun", "guten abend": "sunset-2", "gute nacht": "moon-stars",
 "name": "id-badge-2", "heißen": "id-badge-2", "alter": "cake", "jahr": "calendar", "kommen": "map-pin", "wohnen": "home", "herkunft": "world",
 "familie": "users-group", "mutter": "woman", "vater": "man", "kind": "baby-carriage", "bruder": "user", "schwester": "user", "freund": "friends", "freundin": "friends",
 "mann": "man", "frau": "woman", "mensch": "user", "leute": "users-group", "hobby": "palette", "beruf": "briefcase", "arbeit": "briefcase", "arbeiten": "briefcase",
 "sprache": "language", "deutsch": "language", "englisch": "language", "lernen": "school", "studieren": "school", "student": "school", "schule": "school", "kurs": "school",
 # emotions
 "glücklich": "mood-happy", "froh": "mood-smile", "zufrieden": "mood-smile-beam", "traurig": "mood-sad", "nervös": "mood-nervous", "angst": "mood-nervous",
 "ängstlich": "mood-nervous", "wütend": "mood-angry", "sauer": "mood-angry", "genervt": "mood-annoyed", "gelangweilt": "mood-empty", "müde": "zzz", "erschöpft": "battery-1",
 "stolz": "trophy", "peinlich": "mood-wink-2", "enttäuscht": "mood-sad-2", "mutig": "shield", "gefühl": "heart", "liebe": "heart", "lieben": "heart", "überrascht": "mood-surprised",
 "krank": "thermometer", "gesund": "heartbeat", "hunger": "tools-kitchen-2", "durst": "glass-full", "spaß": "confetti", "lust": "mood-smile", "laune": "mood-smile", "zeit": "clock",
 "geld": "coin-euro", "problem": "alert-triangle", "idee": "bulb", "glück": "clover", "geburtstag": "cake", "party": "confetti", "geburtstagskarte": "mail",
 # food & drink
 "kaffee": "coffee", "tee": "mug", "milch": "milk", "wasser": "glass-full", "saft": "glass-full", "bier": "beer", "wein": "glass", "brot": "bread", "brötchen": "bread",
 "käse": "cheese", "apfel": "apple", "birne": "pear", "banane": "banana", "obst": "apple", "gemüse": "carrot", "karotte": "carrot", "möhre": "carrot", "salat": "salad",
 "ei": "egg", "eier": "egg", "fleisch": "meat", "wurst": "sausage", "fisch": "fish", "pizza": "pizza", "kuchen": "cake", "torte": "cake", "eis": "ice-cream", "zucker": "cube",
 "salz": "salt", "suppe": "soup", "nudeln": "bowl", "reis": "bowl-chopsticks", "frühstück": "egg-fried", "mittagessen": "tools-kitchen-2", "abendessen": "tools-kitchen-2",
 "essen": "tools-kitchen-2", "trinken": "cup", "kochen": "chef-hat", "restaurant": "tools-kitchen-2", "café": "coffee", "kellner": "user", "rechnung": "receipt", "bestellen": "clipboard-list",
 "speisekarte": "menu-2", "getränk": "cup", "supermarkt": "shopping-cart", "einkaufen": "shopping-cart", "kaufen": "shopping-cart", "kasse": "cash-register", "tüte": "shopping-bag",
 "preis": "tag", "teuer": "coin-euro", "billig": "discount", "bezahlen": "credit-card", "karte": "credit-card", "pfand": "bottle", "flasche": "bottle", "marmelade": "jar",
 "butter": "cheese", "müsli": "bowl-spoon", "joghurt": "bowl-spoon", "schokolade": "candy", "honig": "jar",
 # house & objects
 "haus": "home", "wohnung": "building", "zimmer": "door", "küche": "tools-kitchen", "bad": "bath", "badezimmer": "bath", "schlafzimmer": "bed", "wohnzimmer": "sofa",
 "bett": "bed", "tisch": "table", "stuhl": "armchair", "sofa": "sofa", "lampe": "bulb", "fenster": "window", "tür": "door", "schlüssel": "key", "uhr": "clock",
 "handy": "device-mobile", "telefon": "phone", "computer": "device-laptop", "laptop": "device-laptop", "fernseher": "device-tv", "buch": "book", "heft": "notebook",
 "stift": "pencil", "kuli": "ballpen", "brille": "eyeglass", "tasche": "shopping-bag", "rucksack": "backpack", "portemonnaie": "wallet", "geldbeutel": "wallet",
 "zahnbürste": "brush", "seife": "droplet", "handtuch": "texture", "spiegel": "square-rounded", "dusche": "bath", "duschen": "bath", "kühlschrank": "fridge",
 "tasse": "cup", "glas": "glass", "teller": "circle", "messer": "tools-kitchen", "gabel": "tools-kitchen", "löffel": "tools-kitchen", "pflanze": "plant", "blume": "flower",
 "putzen": "wash", "waschen": "wash", "staubsaugen": "wind", "aufräumen": "box", "müll": "trash", "spülen": "wash-dry", "wäsche": "wash-machine", "bügeln": "ironing",
 # routine & time
 "aufstehen": "alarm", "wecker": "alarm", "schlafen": "zzz", "morgen": "sunrise", "abend": "sunset-2", "nacht": "moon", "mittag": "sun", "heute": "calendar-event",
 "uhrzeit": "clock", "stunde": "hourglass", "minute": "clock-hour-3", "woche": "calendar-week", "montag": "calendar", "wochenende": "calendar", "monat": "calendar-month",
 "viertel": "clock-hour-3", "halb": "clock-hour-6", "termin": "calendar-event", "pause": "player-pause",
 # numbers / letters
 "zahl": "123", "zählen": "123", "nummer": "hash", "buchstabe": "alphabet-latin", "alphabet": "alphabet-latin", "aussprache": "speakerphone", "wort": "abc",
 # weather & seasons
 "wetter": "cloud", "sonne": "sun", "sonnig": "sun", "regen": "cloud-rain", "regnen": "cloud-rain", "schnee": "snowflake", "schneien": "snowflake", "wind": "wind",
 "kalt": "temperature-minus", "warm": "temperature-plus", "heiß": "flame", "winter": "snowman", "sommer": "beach", "frühling": "plant-2", "herbst": "leaf", "grad": "temperature",
 # clothes & body
 "kleidung": "shirt", "hemd": "shirt", "t-shirt": "shirt", "pullover": "shirt", "jacke": "jacket", "mantel": "jacket", "hose": "shirt", "schuh": "shoe", "schuhe": "shoe",
 "mütze": "hat", "hut": "hat", "schal": "ribbon-health", "kleid": "hanger", "rock": "hanger", "socke": "sock", "anziehen": "hanger", "tragen": "hanger", "größe": "ruler",
 "körper": "body-scan", "kopf": "mood-empty", "auge": "eye", "ohr": "ear", "nase": "mood-neutral", "mund": "mood-smile", "zahn": "dental", "hand": "hand-stop",
 "arm": "hand-move", "bein": "walk", "fuß": "shoe", "haar": "user", "bauch": "body-scan", "herz": "heart", "rücken": "body-scan",
 # travel & city
 "bahnhof": "train", "zug": "train", "bahn": "train", "u-bahn": "train", "s-bahn": "train", "bus": "bus", "auto": "car", "fahrrad": "bike", "taxi": "car",
 "flugzeug": "plane", "fliegen": "plane", "fahren": "car", "gehen": "walk", "laufen": "run", "ticket": "ticket", "fahrkarte": "ticket", "gleis": "road", "abfahrt": "clock-play",
 "ankunft": "flag", "verspätung": "clock-exclamation", "urlaub": "beach", "reise": "luggage", "reisen": "luggage", "koffer": "luggage", "hotel": "building-skyscraper",
 "stadt": "building-community", "straße": "road", "nachbarschaft": "building-community", "park": "trees", "markt": "building-store", "laden": "building-store",
 "geschäft": "building-store", "einkaufszentrum": "building-store", "apotheke": "first-aid-kit", "arzt": "stethoscope", "bank": "building-bank", "post": "mail",
 "kirche": "building-church", "museum": "building-arch", "kino": "movie", "büro": "briefcase", "chef": "user-star", "kollege": "users", "meeting": "presentation",
 "e-mail": "mail", "weihnachten": "christmas-tree", "weihnachtsmarkt": "christmas-tree", "glühwein": "mug", "geschenk": "gift", "berlin": "building-monument",
 "kalender": "calendar", "haustier": "paw", "tier": "paw", "katze": "cat", "hund": "dog", "eltern": "users-group", "geschwister": "users", "verheiratet": "heart-handshake", "beziehung": "heart", "lieblingsessen": "tools-kitchen-2", "gern": "thumb-up", "gerne": "thumb-up", "einzelkind": "user", "foto": "camera", "musik": "music", "gitarre": "guitar-pick", "sport": "ball-football", "fußball": "ball-football", "schwimmen": "swimming",
 "lesen": "book", "schreiben": "pencil", "hören": "headphones", "sprechen": "message-circle", "sagen": "message-circle", "fragen": "help-circle", "antworten": "message-reply",
 "sehen": "eye", "machen": "hammer", "haben": "hand-grab", "sein": "equal", "wissen": "brain", "können": "barbell", "mögen": "thumb-up", "wollen": "target-arrow",
 "möchten": "hand-finger", "geben": "gift", "nehmen": "hand-grab", "helfen": "lifebuoy", "warten": "hourglass", "suchen": "search", "finden": "zoom-check",
 "brauchen": "list-check", "danke": "heart-handshake", "bitte": "pray", "entschuldigung": "mood-wink", "ja": "check", "nein": "x", "gut": "thumb-up", "schlecht": "thumb-down",
 "groß": "arrows-maximize", "klein": "arrows-minimize", "neu": "sparkles", "alt": "hourglass-low", "schön": "flower", "schnell": "bolt", "langsam": "walk",
 "kein": "ban", "nicht": "ban", "mit": "link", "ohne": "unlink", "bei": "map-pin", "hoch": "trending-up", "höher": "trending-up", "am höchsten": "trophy",
}
GROUP = [("freizeit|hobby", "palette"), ("gefühl|emotion|stimmung|positiv", "mood-happy"), ("negativ", "mood-sad"), ("essen|lebensmittel|frühstück|mittag|abendessen|küche|restaurant", "tools-kitchen-2"),
 ("getränk|kaffee|trinken", "coffee"), ("obst|gemüse", "apple"), ("kleid|mode|anzieh", "shirt"), ("körper", "body-scan"), ("wetter|jahreszeit", "cloud"),
 ("zeit|uhr|tag|woche|routine|morgen", "clock"), ("zahl|nummer|zählen", "123"), ("verb|tun|aktion", "run"), ("adjektiv|beschreib", "adjustments"), ("famili|person|leute|mensch", "users"),
 ("gruß|begrüß|abschied|hallo", "hand-stop"), ("ort|stadt|platz|nachbar", "map-pin"), ("verkehr|reise|bahn|zug|unterweg", "train"), ("haus|wohnung|zimmer|möbel|haushalt", "home"),
 ("einkauf|supermarkt|geschäft|laden|kaufen", "shopping-cart"), ("arbeit|büro|beruf", "briefcase"), ("ausdr|wendung|redemittel|phrase|frage", "message-circle"),
 ("alphabet|buchstab|laut|ausspr", "alphabet-latin"), ("artikel|nomen|plural|fall|kasus|akkusativ|dativ|nominativ|grammatik|pronomen|präposition", "bulb"),
 ("freizeit|hobby", "palette"), ("gegenst|ding|objekt|sache", "box"), ("winter|weihnacht|dezember", "snowflake"), ("geld|bezahl|preis", "coin-euro")]

def norm(s): return re.sub(r"^(der|die|das|sich)\s+", "", re.sub(r"\(.*?\)", "", s).strip().lower())
def lookup(word):
    w = norm(word)
    if w in D: return D[w]
    for part in re.split(r"[\s/,;–-]+", w):
        if part in D: return D[part]
    return None
def by_english(en):
    words = [x for x in re.split(r"[^a-z]+", en.lower().replace("to ", "")) if len(x) > 2 and x not in ("the", "and", "something", "someone", "one", "have")]
    for w in words:
        for cand in (w, w.rstrip("s"), w[:-2] if w.endswith("es") else None):
            if cand and cand in BASE: return cand
    return None
def group_icon(label):
    l = label.lower()
    for pat, ic in GROUP:
        if re.search(pat, l): return ic
    return None

for fn in sys.argv[1:]:
    d = json.load(open(fn)); n = 0; tot = 0
    gmap = {}
    for g in d["vocab_map"]["groups"]:
        if not g.get("icon"): g["icon"] = group_icon(g["label"]) or lookup(g["items"][0] if g["items"] else "") or "point"
        for it in g["items"]: gmap[norm(it)] = g["icon"]
    for v in d["vocabulary"]:
        tot += 1
        if v.get("icon") in NAMES and not v.get("icon_auto"): n += 1; continue
        GENERIC = {"bulb", "run", "adjustments", "point", "message-circle", "box", "users"}
        if v.get("icon_auto"): v.pop("icon", None)
        ic = lookup(v["de"]) or by_english(v["en"]) or (gmap.get(norm(v["de"])) if gmap.get(norm(v["de"])) not in GENERIC else None)
        if ic and ic in NAMES: v["icon"] = ic; v["icon_auto"] = True; n += 1
        else: v.pop("icon", None)
    for g in d["vocab_map"]["groups"]:
        if g["icon"] not in NAMES: g["icon"] = "point"
    json.dump(d, open(fn, "w"), ensure_ascii=False, indent=1)
    print(f"{Path(fn).name}: {n}/{tot} vocab with icon")
