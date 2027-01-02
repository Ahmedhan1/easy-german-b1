#!/usr/bin/env python3
"""Proves the questions of the lesson films (content/learn/heard.json) against the subtitles kept in 01_sources.

python3 platform/scripts/film-proof.py         lists every question whose answer is not in the subtitles; exit 1 if there is one
A question is proven when its right answer (the sentence, the word, or the sentence with the word in the gap) is said before the film
stops and no wrong answer is said in the WINDOW seconds before the stop. A film without subtitles in 01_sources must not be in
heard.json at all: the lesson then asks about its own words and gives a task for watching, which need no key.
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WINDOW = 25
plain = lambda s: " ".join(re.findall(r"[a-zäöüß0-9]+", s.lower()))


def subtitles(film):
    """[second, text] of every file of subtitles of this film."""
    for path in sorted(glob.glob(os.path.join(ROOT, "01_sources", "captions_*", "**", film + "*.json3"), recursive=True)):
        events = json.load(open(path, encoding="utf-8")).get("events", [])
        lines = [[e["tStartMs"] / 1000, "".join(s.get("utf8", "") for s in e.get("segs", []))] for e in events if e.get("segs")]
        if lines: yield path, lines


def unproven(film, questions):
    found = list(subtitles(film))
    if not found: return [f"{film}: no subtitles in 01_sources"]
    best = None
    for _, lines in found:
        faults = []
        for second, kind, options, *sentence in questions:
            before = " " + plain(" ".join(t for at, t in lines if at <= second)) + " "
            near = " " + plain(" ".join(t for at, t in lines if second - WINDOW <= at <= second)) + " "
            right = plain(sentence[0].replace("___", options[0])) if kind == "g" else plain(options[0])
            if f" {right} " not in before: faults.append(f"{film} {second}: „{right}“ is not said before the stop")
            if kind != "g":
                faults += [f"{film} {second}: „{o}“ is said just before the stop, too" for o in options[1:] if f" {plain(o)} " in near]
        if best is None or len(faults) < len(best): best = faults
    return best


if __name__ == "__main__":
    heard = json.load(open(os.path.join(ROOT, "10_platform/content/learn/heard.json"), encoding="utf-8"))
    faults = {film: unproven(film, questions) for film, questions in heard.items()}
    # «Watch and learn»: a question while the film runs is about what is said, so the film needs subtitles here; after the film only its key words are asked
    fun = json.load(open(os.path.join(ROOT, "10_platform/content/learn/fun.json"), encoding="utf-8"))["items"]
    for x in fun:
        at = x.get("at") or []
        if at and at[-1] - at[0] != len(at) - 1 and not list(subtitles(x["yt"])): faults[x["id"]] = [f"{x['id']}: asks about the spoken text, but there are no subtitles to prove it"]
    missing = [f for f, x in faults.items() if x and x[0].endswith("01_sources")]
    rest = [line for f, x in faults.items() if f not in missing for line in x]
    print("\n".join(rest))
    print(f"{len(heard)} films, {sum(map(len, heard.values()))} questions; {len(missing)} films without subtitles ({sum(len(heard[f]) for f in missing)} questions); {len(rest)} faults in the others")
    sys.exit(bool(missing or rest))
