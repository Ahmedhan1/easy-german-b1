"""Split the learning content into one file per access level, so the server can hand each student only what they paid for.

public/learn/<name>.json + public/app/videos.json  ->  public/learn/lv/<bucket>/<name>.json
  common/  level-free parts (how-to texts, the reading dictionary, series list)  – anyone with access (trial or paid)
  A1/ A2/ B1/ B2/  the items of that level                                         – students enrolled in that level
  trial/   the A1.1 sample listed in content/learn/trial.json                       – free trial (and everyone paid)
  teaser/  titles only of the A1 items the trial does not open (shown blurred with a lock) – anyone signed in
  paid/    beruf.json (job German), a feature of every paid package                 – any paid enrolment
           interview.json (interview simulator)                                    – the packages that open «interview»
The worker (_worker.js, gate at the end) checks the bucket against the student's entitlements; the app merges the files
it may read (learn.js, data()). Run after tools/learn_build.py or any change of the content:  python3 tools/learn_split.py
"""
import json, os, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
OUT = os.path.join(PUB, "learn", "lv")
LEVELS = ["A1", "A2", "B1", "B2", "C1"]
OTHER = ["paid/hire.json", "teaser/hire.json", "paid/kids.json", "teaser/kids.json", *(f"paid/kids-{a}{b}.pdf" for a in ("a1", "a2") for b in ("", "-en", "-de")), "C1/book.json", "C1/book-c1-1.pdf", "C1/book-c1-2.pdf", "C1/book-c1-3.pdf"]   # written by tools/hire_build.py
NAMES = ["grammar", "reading", "listening", "writing", "speaking", "fun", "exams"]
TRIAL = json.load(open(os.path.join(ROOT, "content", "learn", "trial.json"), encoding="utf-8"))


def lv_of(x):
    v = str(x.get("lv") or x.get("level") or "")
    return v[:2] if v[:2] in LEVELS else None


def span(x):   # "B1–B2" covers both levels
    a, _, b = str(x.get("range") or x.get("lv")).partition("–")
    return LEVELS[LEVELS.index(a):LEVELS.index(b or a) + 1]


def split(name, d):
    out = {b: {} for b in ["common", "trial", "teaser"] + LEVELS}
    short = lambda x, ids: {k: x[k] for k in ("id", "lv", "level", "title", "t", "de", "exam") if isinstance(x.get(k), str) and len(x[k]) <= 140} if x.get("id") not in ids else None
    want = TRIAL.get(name, {})
    for k, v in d.items():
        if isinstance(v, list) and v and all(isinstance(x, dict) and lv_of(x) for x in v):
            for L in LEVELS:
                out[L][k] = [x for x in v if lv_of(x) == L or (k == "playlists" and L in span(x))]
            ids = want.get(k, [])
            out["trial"][k] = [x for x in v if x.get("id") in ids]
            out["teaser"][k] = [y for y in (short(x, ids) for x in v if lv_of(x) == "A1") if y]   # titles only: what the trial does not open
            missing = set(ids) - {x.get("id") for x in out["trial"][k]}
            assert not missing, f"trial.json: {name}.{k} has unknown ids {missing}"
        elif isinstance(v, dict) and v and set(v) <= set(LEVELS):
            for L in LEVELS:
                if L in v: out[L][k] = {L: v[L]}
            if "A1" in v:
                a1 = v["A1"]
                if isinstance(a1, list) and k in want:
                    out["trial"][k] = {"A1": [x for x in a1 if x.get("id") in want[k]]}
                    out["teaser"][k] = {"A1": [y for y in (short(x, want[k]) for x in a1 if isinstance(x, dict)) if y]}
                elif not isinstance(a1, list):
                    out["trial"][k] = {"A1": a1}
        else:
            out["common"][k] = v
    return out


def index():
    """public/learn/index.json: only what the course map of the server needs (ids, titles, order, optional), about 5 % of the full
    files. Every fresh server instance reads it for the first page of a student; the full 2 MB took most of its processor time."""
    F = ("id", "lv", "title", "t", "de", "exam", "xt", "opt", "optional"); D = {n: json.load(open(os.path.join(PUB, "learn", n + ".json"), encoding="utf-8")) for n in NAMES}
    def slim(x):
        o = {k: x[k] if isinstance(x[k], (str, bool, int)) else 1 for k in F if x.get(k)}
        if x.get("voc"): o["voc"] = [1]
        return o
    I = {n: {k: [slim(x) for x in D[n][k]]} for n, k in [("grammar", "topics"), ("reading", "texts"), ("listening", "items"), ("writing", "tasks"), ("speaking", "units"), ("fun", "items")]}
    I["exams"] = {"tests": {L: [slim(x) for x in v] for L, v in D["exams"]["tests"].items()}}
    s = json.dumps(I, ensure_ascii=False, separators=(",", ":")); open(os.path.join(PUB, "learn", "index.json"), "w", encoding="utf-8").write(s); return len(s.encode())


def main():
    print(f"learn_split: index.json {index() // 1024} KB")
    # files other builders write into lv/ (hire_build.py: the Train to Hire course) are kept, not deleted with the rest
    keep = {}
    for rel in OTHER:
        f = os.path.join(OUT, rel)
        if os.path.exists(f): keep[rel] = open(f, "rb").read()
    if os.path.isdir(OUT): shutil.rmtree(OUT)
    for rel, b in keep.items():
        os.makedirs(os.path.dirname(os.path.join(OUT, rel)), exist_ok=True); open(os.path.join(OUT, rel), "wb").write(b)
    sizes = {}
    def write(bucket, name, obj):
        os.makedirs(os.path.join(OUT, bucket), exist_ok=True)
        p = os.path.join(OUT, bucket, name + ".json")
        s = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
        open(p, "w", encoding="utf-8").write(s); sizes[f"{bucket}/{name}"] = len(s.encode())
    for n in NAMES:
        d = json.load(open(os.path.join(PUB, "learn", n + ".json"), encoding="utf-8"))
        for b, obj in split(n, d).items():
            write(b, n, obj)
    v = json.load(open(os.path.join(PUB, "app", "videos.json"), encoding="utf-8"))
    for b, obj in split("videos", {"topics": v["topics"]}).items():
        if b != "common": write(b, "videos", obj)
    write("common", "videos", {"v": v.get("v")})
    write("paid", "beruf", json.load(open(os.path.join(PUB, "learn", "beruf.json"), encoding="utf-8")))
    IV = os.path.join(ROOT, "content", "learn", "interview.json")
    if os.path.exists(IV):   # subscriber content: kept out of the repository while it is public (then the simulator says «not available»)
        iv = json.load(open(IV, encoding="utf-8")); iv.pop("_", None)
        write("paid", "interview", iv)
    else: print("learn_split: content/learn/interview.json missing - interview simulator bank not built")   # the interview simulator (section «interview»: the packages chosen in the admin)
    t = sum(1 for k in sizes if k.startswith("trial/"))
    print(f"learn_split: {len(sizes)} files ({t} trial) in public/learn/lv, largest {max(sizes.values()) // 1024} KB")


if __name__ == "__main__":
    main()
