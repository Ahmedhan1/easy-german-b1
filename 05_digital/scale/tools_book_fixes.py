#!/usr/bin/env python3
"""Corrections of single book questions, found by reading each question against the transcript of its film (December 2026).

  python3 05_digital/scale/tools_book_fixes.py          writes the corrections into 02_content/B1 and into src/book-fixes.js
  python3 05_digital/scale/tools_book_fixes.py --check  fails when one of the two is out of date

The books in KV stay as they are: the Worker puts the corrections in when it hands a book out (src/book-fixes.js, cleanBook).
Each correction names the film, the place in the chapter, the old value and the new one; where the old value is not found nothing changes.
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(HERE, "src", "book-fixes.js")
W2 = ("viewing_tasks", "second_watch", "items")
ex = lambda n: ("exercises", str(n), "items")

# timestamps of true/false questions (exercise 3) that led to a wrong place in the film: episode, item, old, new
TIMES = [(16, 3, 709, 745), (122, 2, 174, 232), (141, 2, 151, 184), (148, 2, 112, 323), (148, 3, 0, 373), (156, 1, 0, 110), (157, 1, 429, 500),
         (159, 3, 305, 359), (161, 3, 163, 527), (167, 0, 0, 110), (167, 1, 184, 556), (184, 1, 240, 390), (185, 3, 896, 1060), (188, 2, 153, 531),
         (189, 1, 0, 836), (189, 2, 0, 953), (191, 1, 112, 607), (193, 3, 627, 810), (212, 0, 35, 71), (215, 2, 538, 663)]
# the same for the questions of the second viewing
TIMES_W2 = [(75, 4, 9, 418), (138, 3, 63, 445), (162, 4, 0, 745), (169, 4, 546, 700), (207, 3, 166, 687), (216, 2, 73, 671)]

B1 = [(ep, (*ex(3), i, "t"), old, new) for ep, i, old, new in TIMES] + [(ep, (*W2, i, "t"), old, new) for ep, i, old, new in TIMES_W2] + [
    # two women have flowers in this film, one of them did buy hers herself
    (52, (*ex(3), 2, "q"), "Die Frau mit den Blumen hat sie selbst gekauft.", "Die Frau mit den Valentinsblumen hat sie selbst gekauft."),
    (57, (*W2, 3, "q"), "What is more important for Person 31?", "Mattress or pillow: what is more important for Person 31?"),
    (57, (*W2, 3, "options"), ["A good pillow", "A good mattress", "Nice bed linen"], ["A good pillow", "A good mattress", "Both are equally important"]),
    (92, (*W2, 4, "q"), "Which sentence is a marriage proposal?", "Which sentence says that a man asks a woman to marry him?"),
    (119, (*W2, 4, "q"), "Why is extra residual bins a problem?", "Why are extra bins for residual waste a problem?"),
    (124, (*W2, 3, "q"), "How long did Robin/Emanuel drive to surprise someone?", "How long did someone drive to surprise Emanuel?"),
    (172, (*W2, 4, "q"), "What is the climate activist's special topic?", "What does one person call their special topic?"),
    (186, (*W2, 3, "q"), "What helps the woman from Russia?", "What does the woman from Russia sometimes do instead of phoning her family again?"),
    (186, (*W2, 3, "options"), ["(She sometimes prefers to deal with it alone)", "Her neighbours", "Her job"], ["She deals with it on her own", "She talks to her neighbours", "She goes to work"]),
    # more than one option was right
    (135, (*ex(2), 3, "options"), ["to keep, to observe", "to say of sb., to attribute", "to follow, to obey"], ["to keep, to observe", "to say of sb., to attribute", "to write down"]),
    (172, (*ex(2), 0, "options"), ["proverb", "saying", "to agree"], ["proverb", "question", "to agree"]),
    (185, (*ex(2), 2, "options"), ["stall", "queue", "snack bar"], ["supermarket", "queue", "snack bar"]),
    (27, (*ex(8), 2, "options"), ["… haben verschlafen", "… haben es vergessen", "… haben es kaputt gemacht"], ["… haben es verschlafen oder vergessen", "… haben es abgesagt", "… haben es kaputt gemacht"]),
    (27, (*ex(8), 2, "explain"), "verpennen (ugs.) = verschlafen.", "verpennen (ugs.) = verschlafen; etwas verpennen = es aus Unachtsamkeit vergessen."),
    (54, (*ex(8), 0, "options"), ["auf", "unter", "zwischen"], ["auf", "über", "zwischen"]),
    (53, (*ex(8), 1, "q"), "Präteritum von „wiegen“ (sie):", "Präteritum von „wiegen“ (Gewicht, sie):"),
    (53, (*ex(8), 1, "explain"), "wiegen – wog – gewogen.", "Gewicht: wiegen – wog – gewogen. (Ein Baby in den Schlaf wiegen: wiegte – gewiegt.)"),
    # the quotation did not contain the word that was asked
    (175, (*ex(2), 2, "q"), "Was bedeutet „aufteilen“ in diesem Satz? „dass wir da alle wohnen können“", "Was bedeutet „aufteilen“ in diesem Satz? „und teilt die Wohnung so auf“"),
    # explanations
    (50, (*ex(8), 0, "explain"), "von + Dativ = gesprochen.", "von + Dativ = gesprochen. Auch „der Schlüsselbund der Lehrerin“ (Genitiv) ist richtig; das schreibt man eher."),
    (50, (*ex(8), 1, "explain"), "von + Dativ.", "von + Dativ = gesprochen. Auch „das Training der Mannschaft“ (Genitiv) ist richtig; das schreibt man eher."),
    (50, (*ex(8), 2, "explain"), "von + Name = gesprochen.", "von + Name = gesprochen. Auch „Camillas Flasche“ ist richtig; das schreibt man eher."),
    (59, (*ex(8), 1, "explain"), "= sowohl als auch.", "= zum Teil ja, zum Teil nein."),
    (95, (*ex(8), 0, "explain"), "verlegen = an einen unbekannten Ort legen.", "etwas verlegen = es irgendwohin legen und dann nicht mehr finden."),
]
# books without a source file in the repository (A2, B2): film, place, old, new
KV_ONLY = [
    ("nwssCpXoe-4", (*W2, 2, "answer"), 1, 0),                                      # volume 6, chapter 23: the menu lists all allergens
    ("bc3UYGFE8DI", ("vocabulary", "v02", "example_video", "t"), 36, 23),            # volume 9, chapter 3: "Brötchen"
    ("FR-9-KIeG_U", ("grammar", "g1", "examples_video", 0, "t"), 322, 354),          # volume 12, chapter 15: the sentence with "das"
]

def step(o, k):
    if isinstance(o, dict): return o.get(k)
    if isinstance(k, int): return o[k] if k < len(o) else None
    return next((x for x in o if str(x.get("id")).lstrip("e") == k or x.get("id") == k), None)

def main(check):
    bad, fixes = [], []
    for ep, path, old, new in B1:
        f = os.path.join(ROOT, "02_content", "B1", f"ep{ep:03}.json"); raw = open(f, encoding="utf-8").read(); d = json.loads(raw); o = d
        for k in path[:-1]: o = step(o, k)
        now = o[path[-1]]
        fixes.append([d["video_id"], *path_out(path), old, new])
        if now == new: continue
        if now != old: sys.exit(f"ep{ep:03} {path}: found {now!r}, expected {old!r}")
        if check: bad.append(f"ep{ep:03} {path}"); continue
        o[path[-1]] = new
        ind = len(raw.split("\n")[1]) - len(raw.split("\n")[1].lstrip()) if "\n" in raw.strip() else None
        open(f, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=ind) + ("\n" if raw.endswith("\n") else ""))
    fixes += [[v, *path_out(p), old, new] for v, p, old, new in KV_ONLY]
    js = "// written by tools_book_fixes.py – do not edit by hand. [film, path in the chapter, old value, new value]\nexport const BOOK_FIXES = [\n" + "".join("  " + json.dumps(x, ensure_ascii=False) + ",\n" for x in fixes) + "];\n" + APPLY
    if check:
        if not os.path.exists(OUT) or open(OUT, encoding="utf-8").read() != js: bad.append("src/book-fixes.js")
        if bad: sys.exit("out of date, run tools_book_fixes.py: " + ", ".join(bad))
    else: open(OUT, "w", encoding="utf-8").write(js)
    print(f"{len(fixes)} corrections" + (" in place" if check else " written"))

path_out = lambda p: [list(p)]
APPLY = """
const step = (o, k) => (o == null ? undefined : Array.isArray(o) && typeof k === "string" ? o.find((x) => x && (String(x.id) === k || String(x.id) === "e" + k)) : o[k]);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// puts the corrections into the chapters of one book; a value that is not the expected old one stays as it is
export const fixChapters = (chapters, fixes = BOOK_FIXES) => {
  let n = 0;
  for (const c of chapters) {
    for (const [film, path, old, neu] of fixes) {
      if (!c || film !== c.video_id) continue;
      const o = path.slice(0, -1).reduce(step, c), last = path[path.length - 1];
      if (o && same(o[last], old)) { o[last] = neu; n++; }
    }
  }
  return n;
};
"""
if __name__ == "__main__": main("--check" in sys.argv[1:])
