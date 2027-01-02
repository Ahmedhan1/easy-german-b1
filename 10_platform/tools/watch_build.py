"""«Watch and learn»: writes the items (words, task, timed questions) of tools/watch_a.py and watch_b.py into content/learn/fun.json.
Then: python3 tools/learn_build.py && python3 tools/learn_split.py.
at = the seconds at which the video stops, one per question. Items that were in the course before stay required; the new ones are
optional steps (opt), so that no student who passed a week finds it closed again."""
import json, os, re, sys
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from watch_a import A
from watch_b import B
FUN = os.path.join(HERE, "..", "content", "learn", "fun.json")
SEC = {"nico-a1-1": 97, "nico-a1-2": 111, "nico-a1-3": 88, "nico-a1-4": 109, "nico-a1-5": 84, "nico-a1-6": 62, "nico-a1-7": 114, "nico-a1-8": 104, "nico-a1-9": 110, "nico-a1-10": 106, "nico-a1-11": 119, "nico-a1-12": 136, "nico-a2-1": 76, "nico-a2-2": 104,
       "dlab-schule": 313, "dlab-wohnen": 287, "dlab-muell": 293, "maus-muecke": 302, "maus-hund": 361, "nico-b1-1": 114, "job-lebenslauf": 149, "job-gespraech": 127, "job-erster-tag": 195, "job-anschreiben": 202, "job-smalltalk": 188,
       "maus-iss": 757, "nico-b1-geld": 127, "easy-arbeit": 838, "dw-viertagewoche": 235, "dw-homeoffice": 219, "dw-nahverkehr": 189, "dw-berufsabschluss": 179, "dw-plastik": 143, "dw-rhein": 267, "dw-stress": 242,
       "dw-algorithmen": 96, "dw-filterblase": 100, "dw-ethik": 134, "dw-faul": 135, "dw-reisen": 141, "dw-lifi": 254, "dw-fischerei": 303, "dw-permafrost": 239}
T = {"nico-a1-1": "Folge 1: Hallo!", "nico-a1-2": "Folge 2: Kein Problem!", "nico-a1-3": "Folge 3: Tschüss!", "nico-a1-4": "Folge 4: Von A bis Z", "nico-a1-5": "Folge 5: Ich heiße Emma", "nico-a1-6": "Folge 6: Das ist Nico",
     "nico-a1-7": "Folge 7: Woher kommst du?", "nico-a1-8": "Folge 8: Nico hat ein Problem", "nico-a1-9": "Folge 9: Zahlen von 1 bis 100", "nico-a1-10": "Folge 10: Wichtige Nummern", "nico-a1-11": "Folge 11: Adressen", "nico-a1-12": "Folge 12: Auf dem Amt",
     "nico-a2-1": "Folge 1: Lebenslinien", "nico-a2-2": "Folge 2: Angekommen", "nico-b1-1": "Folge 1: Berufsberatung", "nico-b1-geld": "Geldprobleme"}
OLD = {"nico-a1-1", "nico-a1-2", "nico-a1-3", "nico-a2-1", "nico-a2-2", "nico-b1-1", "maus-muecke", "maus-hund", "maus-iss", "easy-arbeit"}   # required steps of the course before
SERIES = [
 {"id": "dlab", "name": "Das Deutschlandlabor", "by": "Deutsche Welle", "kind": {"ar": "تقارير قصيرة عن الحياة في ألمانيا", "en": "short reports about life in Germany", "de": "kurze Reportagen über das Leben in Deutschland"}, "x": {"ar": "نينا وديفيد يسألان: كيف يعيش الألمان؟ ألمانية واضحة لمستوى A2.", "en": "Nina and David ask how people live in Germany. Clear German for A2.", "de": "Nina und David fragen: Wie leben die Deutschen? Klares Deutsch für A2."}, "more": "https://learngerman.dw.com/"},
 {"id": "job", "name": "Deutsch im Job", "by": "Deutsche Welle", "kind": {"ar": "مواقف من العمل", "en": "scenes from work", "de": "Szenen aus dem Berufsleben"}, "x": {"ar": "من السيرة الذاتية إلى أول يوم عمل: مواقف حقيقية بمستوى B1.", "en": "From the CV to the first day at work: real situations at B1.", "de": "Vom Lebenslauf bis zum ersten Arbeitstag: echte Situationen auf B1."}, "more": "https://learngerman.dw.com/"},
 {"id": "dw", "name": "Deutsch lernen mit Videos", "by": "Deutsche Welle", "kind": {"ar": "تقارير إخبارية بمستوى B2", "en": "news reports at B2", "de": "Reportagen auf B2"}, "x": {"ar": "العمل والبيئة والمجتمع: تقارير حقيقية من 3 إلى 5 دقائق.", "en": "Work, environment and society: real reports of 3 to 5 minutes.", "de": "Arbeit, Umwelt und Gesellschaft: echte Reportagen von 3 bis 5 Minuten."}, "more": "https://learngerman.dw.com/"},
 {"id": "dwc", "name": "Wissen und Gesellschaft", "by": "Deutsche Welle", "kind": {"ar": "علوم ومجتمع بمستوى C1", "en": "science and society at C1", "de": "Wissenschaft und Gesellschaft auf C1"}, "x": {"ar": "تقارير علمية قصيرة بألمانية طبيعية وسريعة، كما في امتحان C1.", "en": "Short science reports in natural, fast German, as in the C1 exam.", "de": "Kurze Wissenschaftsbeiträge in natürlichem Deutsch, wie in der C1-Prüfung."}, "more": "https://www.dw.com/de/"},
]
AR = re.compile("[\u0600-\u06ff]")


def why(ar, en):
    """a reason that is only a sentence of the video says so in the student's language"""
    q = lambda s: re.sub(r"[.!]+$", "", s.strip())
    return {"ar": ar if AR.search(ar) else f"قيل في الفيديو: «{q(ar)}».", "en": en if en != ar else f"In the video: “{q(en)}”."}


def word_questions():
    """content/learn/film_questions.txt -> {film: [(question, [right, wrong, wrong], Arabic, English)]}: about the key words, right without the film"""
    Q = {}
    for n, ln in enumerate(open(os.path.join(HERE, "..", "content", "learn", "film_questions.txt"), encoding="utf-8"), 1):
        ln = ln.strip()
        if ln.startswith("@film "): cur = Q.setdefault(ln[6:], [])
        elif ln.startswith("Q "):
            f = [p.strip() for p in ln[2:].split(" | ")]; o = f[1].split(" ; "); assert len(f) == 4 and len(o) == 3 and all(f), f"film_questions.txt:{n}"; cur.append((f[0], o, f[2], f[3]))
        else: assert not ln or ln.startswith("#"), f"film_questions.txt:{n}"
    return Q


WORDS = word_questions()


def item(x):
    s = SEC[x["id"]]
    if not x.get("q"): w = WORDS.pop(x["id"]); x = dict(x, q=[(s - 3 - len(w) + j, *q) for j, q in enumerate(w)])   # asked when the film is over: nothing about the film itself
    at = [q[0] for q in x["q"]]
    assert at == sorted(at) and at[-1] <= s and all(len(q[2]) == 3 and len(set(q[2])) == 3 for q in x["q"]), x["id"]
    return {"id": x["id"], "s": x["s"], "lv": x["lv"], "yt": x["yt"], "t": x.get("t") or T[x["id"]], "len": (f"{s // 3600}:{s % 3600 // 60:02d}" if s >= 3600 else f"{s // 60}") + f":{s % 60:02d}", **({} if x["id"] in OLD else {"opt": 1}),
            "words": [list(w) for w in x["words"]], "task": dict(zip(("ar", "en", "de"), x["task"])), "at": at, "q": [[q[1], q[2], 0, why(q[3], q[4])] for q in x["q"]]}


if __name__ == "__main__":
    F = json.load(open(FUN, encoding="utf-8"))
    F["series"] = [s for s in F["series"] if s["id"] not in {n["id"] for n in SERIES}] + SERIES
    F["items"] = [item(x) for x in A + B]
    assert not WORDS, f"film_questions.txt: no such film {list(WORDS)}"
    json.dump(F, open(FUN, "w", encoding="utf-8"), ensure_ascii=False, indent=1); open(FUN, "a").write("\n")
    print(len(F["items"]), "videos,", sum(len(x["q"]) for x in F["items"]), "questions")
