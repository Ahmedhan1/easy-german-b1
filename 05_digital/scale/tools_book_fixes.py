#!/usr/bin/env python3
"""Corrections of single book questions, found by reading each question against the transcript of its film (December 2026).

  python3 05_digital/scale/tools_book_fixes.py          writes the corrections into 02_content/B1 and into src/book-fixes.js
  python3 05_digital/scale/tools_book_fixes.py --check  fails when one of the two is out of date

The books in KV stay as they are: the Worker puts the corrections in when it hands a book out (src/book-fixes.js, cleanBook).
Each correction names the film, the place in the chapter, the old value and the new one; where the old value is not found nothing changes.
"""
import json, os, re, sys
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
    (81, (*ex(7), 2, "words"), ["seit klein auf.", "Ich", "das Lied", "kenne"], ["von klein auf.", "Ich", "das Lied", "kenne"]),
    (81, (*ex(7), 2, "answer"), "Ich kenne das Lied seit klein auf.", "Ich kenne das Lied von klein auf."),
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
    ("D91icSuPYQ4", (*W2, 2, "q"), "Welcher Tee ist im Angebot?", "Was ist mit dem Tee im Angebot?"),   # volume 1, chapter 6: the answers name the discount, not a tea
    ("ICLSrYVSYzs", (*W2, 1, "q"), "Was steht immer nach einem langen Vokal?", "Was zeigt immer: Der Vokal davor ist lang?"),   # volume 11, chapter 10: long vowels also stand before other letters
    # a second answer that is right as well
    ("vb7QLpew5Bo", (*ex(5), 1, "answers"), ["dass"], ["dass", "wenn"]),             # "Es ist höflicher, wenn man klopft."
    ("vb7QLpew5Bo", (*ex(5), 1, "explain"), "Information nach „Es ist höflicher“ → dass.", "Nach „Es ist höflicher“ steht dass. Auch wenn ist richtig: Es ist höflicher, wenn man klopft."),
    ("2uFBU_gQGxk", (*ex(5), 1, "answers"), ["im"], ["im", "am"]),
    ("2uFBU_gQGxk", (*ex(5), 1, "explain"), "der Kiosk → in + dem = im", "der Kiosk → in + dem = im. Auch am Kiosk ist richtig."),
    ("cythVHoNxbA", (*ex(4), 1, "answers"), ["das"], ["das", "was"]),
    ("cythVHoNxbA", (*ex(4), 1, "explain"), "etwas", "Nach etwas steht was oder das."),
    ("FR-9-KIeG_U", (*ex(4), 0, "answers"), ["was"], ["was", "das"]),
    ("FR-9-KIeG_U", (*ex(4), 0, "explain"), "nach etwas", "Nach etwas steht was; das hört und liest man auch."),
    ("FR-9-KIeG_U", (*ex(4), 2, "answers"), ["was"], ["was", "das"]),
    ("FR-9-KIeG_U", (*ex(4), 2, "explain"), "nach nichts", "Nach nichts steht was; das hört und liest man auch."),
    ("CgLlfSpCJJE", (*ex(5), 2, "answers"), ["das"], ["das", "was"]),
    ("CgLlfSpCJJE", (*ex(5), 2, "explain"), "Relativ", "Relativsatz: Nach etwas steht das oder was."),
    ("ytmr2aU5HNY", (*ex(5), 1, "answers"), ["Deutschen"], ["Deutschen", "Deutsche"]),
    ("ytmr2aU5HNY", (*ex(5), 1, "explain"), "wir Deutschen", "wir Deutschen; auch wir Deutsche ist richtig."),
    # sentences that made no sense
    ("paIiikWpnok", (*ex(4), 1, "q"), "Ich ___ 50 Gebühren zahlen. (müssen)", "Ich ___ viele Gebühren zahlen. (müssen)"),
    ("_mS0EV3laEk", (*ex(8), 2, "q"), "___ der", "___ Bekannte (ein Mann)"),
    ("hVH0waLVCyY", (*ex(8), 0, "q"), "___ mentale", "___ mentale Gesundheit"),
    ("koU6EDBGSQQ", (*ex(8), 0, "q"), "___ der", "___ Zugezogene (ein Mann)"),
    ("qh9g-cIRo2o", (*ex(8), 0, "q"), "___ der", "___ Obdachlose (ein Mann)"),
    ("PkuuMLiItWQ", (*ex(8), 3, "q"), "___ der", "___ Vorgesetzte (ein Mann)"),
    # choices where a second answer was right as well, or the wording was wrong
    ("jUOvnHOsvXM", (*ex(5), 1, "options", 1), "Ich nehme Tee.", "Ich will Tee!"),
    ("qYtsk5yH_nw", (*ex(4), 1, "q"), "Das Business Lunch kostet nur 9 Euro. Das ist …", "Der Business Lunch kostet nur 9 Euro. Das ist …"),
    ("5LsSHezUUKQ", (*ex(3), 0, "options", 1), "die Kleider.", "die Schuhe."),
    ("kRq3WzSwUw0", (*ex(7), 0, "options", 1), "halte", "zeige"),
    ("kRq3WzSwUw0", (*ex(7), 0, "explain"), "jemandem die Daumen drücken.", "jemandem die Daumen drücken. Man sagt auch: jemandem die Daumen halten."),
    ("kRq3WzSwUw0", (*ex(2), 2, "options", 0), "Er lädt sein Elektroauto.", "Sie lädt ihr Elektroauto."),
    ("kRq3WzSwUw0", (*ex(2), 2, "options", 1), "Er kauft T-Shirts.", "Sie kauft T-Shirts."),
    ("kRq3WzSwUw0", (*ex(2), 2, "options", 2), "Er geht zum Sport.", "Sie geht zum Sport."),
    ("13ooIC52fZM", (*ex(2), 0, "options", 1), "fast seit zwei Jahren", "seit fast zwei Jahren"),
    ("oCsZnfIaiwY", (*ex(2), 0, "q"), "Wie hat Anna Freunde?", "Wie viele Freunde hat Anna?"),
    ("KX6PH0rHKJI", (*ex(2), 3, "q"), "Was ist laut vieler in Berlin populär?", "Was ist laut vielen Leuten in Berlin populär?"),
    ("fB12-T5jC30", (*ex(3), 1, "options", 1), "aß …", "bin … gegessen"),
    ("fB12-T5jC30", (*ex(3), 2, "q"), "Wir ___ nicht kommen.", "Gestern ___ wir nicht kommen."),
    ("-RSOZjWU42I", (*ex(3), 0, "options", 0), "einen Termin bei einer Behörde", "um einen Termin bei einer Behörde"),
    ("-RSOZjWU42I", (*ex(3), 0, "options", 1), "eine Party", "um eine Party"),
    ("-RSOZjWU42I", (*ex(3), 0, "options", 2), "einen Arztbesuch", "um einen Arztbesuch"),
    ("eEpnEJ7yi_o", (*ex(3), 0, "options", 0), "Der Klassenvorstand hat der Mutter geraten.", "Der Klassenvorstand hat ihrer Mutter gesagt, was gut wäre."),
    ("nCNEJoqm8Dk", (*ex(3), 1, "q"), "Wann bekommt man kein BAföG?", "Wann bekommt man laut dem Studenten im Video kein BAföG?"),
    ("nCNEJoqm8Dk", (*ex(3), 1, "explain"), "t 435", "„Wenn du irgendwie über 5000 Euro Ersparnisse hast, dann bekommst du es auch nicht.“ Heute ist die Grenze höher: 15.000 Euro, ab 30 Jahren 45.000 Euro."),
    ("XmFh5v6s2y4", (*ex(3), 3, "explain"), "t 723", "„Jeder, der sich in Berlin anmeldet, kriegt eine Steuernummer.“ Genau heißt sie: Steuer-Identifikationsnummer."),
    ("tIF5LzEuKuI", (*ex(3), 0, "options", 0), "Die einen verdienen viel, die anderen machen dicke Hose.", "Die einen wollen nicht sagen, dass sie viel verdienen, die anderen geben nur an."),
    ("Jw7m0L_8WNA", (*ex(3), 1, "q"), "Was machen die Leute laut einer Frau statt Autofahren weniger?", "Was machen die Leute laut einer Frau weniger, weil sie lieber Scooter fahren?"),
    ("Jw7m0L_8WNA", (*ex(3), 1, "options", 0), "Fahrradfahren", "Fahrrad fahren"),
    ("oATMiN4sNuk", (*ex(3), 0, "q"), "Wie sagt Mathias, sagen Deutsche oft ab?", "Mathias erzählt, wie Cari eine Einladung absagen würde. Was würde sie sagen?"),
    ("cOYJ4BniZnY", (*ex(3), 1, "explain"), "t 340", "„Wer den Taler nicht ehrt, wird nie ein Dagobert.“ Das ist ein Witz über das Sprichwort: Wer den Pfennig nicht ehrt, ist des Talers nicht wert."),
    ("YSqm1fumkNQ", (*ex(3), 2, "q"), "Warum wäre Atomkraft teurer?", "Wann wäre Atomkraft laut einem Mann teurer?"),
    ("sljM2IlDmFY", (*ex(1)[:-1], "pairs", 1, 1), "speed camera", "to catch speeding on camera"),
    ("_mS0EV3laEk", (*ex(1)[:-1], "pairs", 1, 1), "Bayern", "Bayern / Österreich"),
    ("vb7QLpew5Bo", ("viewing_tasks", "first_watch", "items", 2, "q"), "How is the gesture for ‘good luck’ called in German?", "What is the gesture for ‘good luck’ called in German?"),
    ("tj_YhY2RMxs", ("grammar", "g2", "pitfall"), "Not „Ich bin hungrig“ in everyday speech – Germans normally say „Ich habe Hunger“. And not „du habst“ / „er habt“: correct is du hast, er hat.", "Germans usually say „Ich habe Hunger“ („Ich bin hungrig“ is correct too, but less common). And not „du habst“ / „er habt“: correct is du hast, er hat."),
    # word cards: the noun must fit the article that stands in front of it
    ("wqw336j-F3E", ("vocabulary", "v28", "plural"), "die Steinmetze", "die Steinmetze(n)"),
    ("X09NKF5Suq0", ("vocabulary", "v11", "de"), "schlechtes Gewissen", "schlechte Gewissen"),
    ("X09NKF5Suq0", ("vocabulary", "v24", "plural"), "die Frechdächse", "die Frechdachse"),
    ("b0C_BOXmKt4", ("vocabulary", "v17", "article"), "der", None),
    ("hTvyNDDhG2M", ("vocabulary", "v03", "article"), "der", None),
    ("_mS0EV3laEk", ("vocabulary", "v09", "article"), "der", None),
    ("BlIFNuEoOME", ("vocabulary", "v03", "article"), "der", None),
    ("OzBKWe7AGw8", ("vocabulary", "v08", "article"), "der", None),
    ("qh9g-cIRo2o", ("vocabulary", "v05", "article"), "der", None),
    ("jFv-YsDi-7A", ("vocabulary", "v22", "article"), "der", None),
    ("p6An29Pmln0", ("vocabulary", "v01", "article"), "der", None),
    ("PkuuMLiItWQ", ("vocabulary", "v08", "article"), "der", None),
    ("nOAg4xyScmI", ("vocabulary", "v14", "de"), "unbestimmter Artikel", "unbestimmte Artikel"),
    ("iyoptTjDtz0", ("vocabulary", "v25", "de"), "Polizeibeamter", "Polizeibeamte"),
    ("V9HQJ9hKZQk", ("vocabulary", "v24", "de"), "Äußeres", "Äußere"),
    ("ZqObBG-NYPI", ("vocabulary", "v01", "de"), "Polyglott", "Polyglotte"),
    ("qBdc_xMNRuE", ("vocabulary", "v12", "de"), "trennbares Verb", "trennbare Verb"),
]

# the rules of the grammar pages (every chapter that has the same text gets the same correction), and the pronunciation,
# dialogues, quizzes and culture notes
for name in ("book_grammar.json", "book_texts.json"):
    more = json.load(open(os.path.join(HERE, name), encoding="utf-8"))
    B1 += [(k, tuple(p), old, new) for k, p, old, new in more["B1"]]
    KV_ONLY += [(k, tuple(p), old, new) for k, p, old, new in more["KV_ONLY"]]

# the second viewing of the A2 and B2 books had no moment in the film: book_views.json says where the answer is heard
# ({film or episode: {question: second}}); tellScenes then shows that sentence as the explanation
views = json.load(open(os.path.join(HERE, "book_views.json"), encoding="utf-8"))
B1 += [(int(ep), (*W2, int(i), "t"), None, t) for ep, when in views["B1"].items() for i, t in when.items()]
KV_ONLY += [(film, (*W2, int(i), "t"), None, t) for film, when in views["KV_ONLY"].items() for i, t in when.items()]
# the first viewing asks what the film is about. Where one line proves the answer, it is shown as the explanation; "at" and not "t", so that
# no button leads to it before the answer
KV_ONLY += [(film, ("viewing_tasks", "first_watch", "items", int(i), "at"), None, t) for film, when in views["FIRST"].items() for i, t in when.items()]

def bare(s): return re.sub(r"\s+", " ", re.sub(r"""[.!?,;:„“"'’]""", "", s.lower())).strip()

def step(o, k):
    if isinstance(o, dict): return o.get(k)
    if isinstance(k, int): return o[k] if k < len(o) else None
    return next((x for x in o if str(x.get("id")).lstrip("e") == k or x.get("id") == k), None)

def main(check):
    bad, fixes = [], []
    for ep, path, old, new in B1:
        f = os.path.join(ROOT, "02_content", "B1", f"ep{ep:03}.json"); raw = open(f, encoding="utf-8").read(); d = json.loads(raw); o = d
        for k in path[:-1]: o = step(o, k)
        now = o.get(path[-1]) if isinstance(o, dict) else o[path[-1]]
        fixes.append([d["video_id"], *path_out(path), old, new])
        if now == new: continue
        if now != old: sys.exit(f"ep{ep:03} {path}: found {now!r}, expected {old!r}")
        if check: bad.append(f"ep{ep:03} {path}"); continue
        o[path[-1]] = new
        ind = len(raw.split("\n")[1]) - len(raw.split("\n")[1].lstrip()) if "\n" in raw.strip() else None
        open(f, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=ind) + ("\n" if raw.endswith("\n") else ""))
    orders = {}
    for l in open(os.path.join(HERE, "book_orders.txt"), encoding="utf-8"):
        if " = " in l and not l.startswith("#"): a, b = l.strip().split(" = "); orders[bare(a)] = b.split(" | ")
    fixes += [[v, *path_out(p), old, new] for v, p, old, new in KV_ONLY]
    js = "// written by tools_book_fixes.py – do not edit by hand. [film, path in the chapter, old value, new value]\nexport const BOOK_FIXES = [\n" + "".join("  " + json.dumps(x, ensure_ascii=False) + ",\n" for x in fixes) + "];\n// other correct orders of the word cards (book_orders.txt)\nexport const BOOK_ORDERS = {\n" + "".join("  " + json.dumps(k, ensure_ascii=False) + ": " + json.dumps(v, ensure_ascii=False) + ",\n" for k, v in orders.items()) + "};\n" + APPLY
    if check:
        if not os.path.exists(OUT) or open(OUT, encoding="utf-8").read() != js: bad.append("src/book-fixes.js")
        if bad: sys.exit("out of date, run tools_book_fixes.py: " + ", ".join(bad))
    else: open(OUT, "w", encoding="utf-8").write(js)
    print(f"{len(fixes)} corrections" + (" in place" if check else " written"))

path_out = lambda p: [list(p)]
APPLY = """
const step = (o, k) => (o == null ? undefined : Array.isArray(o) && typeof k === "string" ? o.find((x) => x && (String(x.id) === k || String(x.id) === "e" + k)) : o[k]);
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null); // a field that is missing counts as null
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
// the sentence of the film at that moment as the explanation: for the questions of the two viewings, which have none, and
// for the statements whose explanation is only a time ("t 76")
const SCENE = 210, mmss = (t) => Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
export const tellScenes = (chapters) => {
  let n = 0;
  for (const c of chapters) {
    const T = (c && Array.isArray(c.transcript) ? c.transcript : []).filter((x) => x && x.t != null);
    if (!T.length) continue;
    const scene = (t) => {
      let i = 0, s = "";
      while (i + 1 < T.length && +T[i + 1].t <= t) i++; while (i && +T[i - 1].t === +T[i].t) i--; // several lines may share one time
      for (; i < T.length && (s.length < 90 || s.length + String(T[i].de || T[i].text || "").length <= SCENE); i++) s += (s && " ") + String(T[i].de || T[i].text || "").trim();
      return s && "Im Film bei " + mmss(t) + ": „" + (s.length > 2 * SCENE ? s.slice(0, 2 * SCENE).replace(/\\s+\\S*$/, "") + " …" : s) + "“";
    };
    const tell = (x, t) => { const s = scene(+t); if (s) { x.explain = s; n++; } };
    for (const k of ["first_watch", "second_watch"]) for (const x of (c.viewing_tasks && c.viewing_tasks[k] && c.viewing_tasks[k].items) || []) if (!x.explain && (x.t ?? x.at) != null) tell(x, x.t ?? x.at);
    for (const e of c.exercises || []) for (const x of e.items || []) { const m = /^t (\\d+)$/.exec(x.explain || ""); if (m) tell(x, m[1]); }
  }
  return n;
};
// Word cards: a sign on the wrong card ("du?" in "Wofür interessierst du dich?") moves to where the answer has it. The places
// of the cards stay, because the notebook keeps them. Then the other correct orders, and nouns with two genders.
// "Wörter in neuen Sätzen": the word stood in brackets behind the sentence, so the answer could be copied. Now the words stand
// together above the exercise, in the order of the alphabet, and the student finds the sentence for each. The answers stay.
export const wordBanks = (chapters) => {
  let n = 0;
  for (const c of chapters) for (const e of (c && c.exercises) || []) {
    if (e.type !== "gap" || e.wordbank || !String(e.title_de || "").startsWith("Wörter in neuen")) continue;
    const bank = [], items = (e.items || []).map((x) => {
      const m = / *\\(([^():;]+)\\)$/.exec(x.q || ""); // "(Mann; zu: die Architektin)" is a real hint and stays
      if (!m) return x;
      bank.push(m[1].trim());
      return { ...x, q: x.q.slice(0, m.index) };
    });
    if (bank.length < 3) continue;
    e.items = items;
    e.wordbank = bank.sort((a, b) => a.localeCompare(b, "de"));
    e.instruction_de = "Welches Wort passt in welchen Satz? Ergänzen Sie es in der richtigen Form.";
    e.instruction_en = "Which word fits which sentence? Put it in the right form."; // the Arabic line is in reader.js (INS)
    n++;
  }
  return n;
};
// "Wörter aus dem Video" of the B1 books: a piece such as "22 ___" cannot be solved. The gap now stands in its whole sentence of the
// film, and the words of the exercise stand above it.
export const filmGaps = (chapters) => {
  let n = 0;
  for (const c of chapters) {
    const S = (Array.isArray(c && c.transcript) ? c.transcript : []).flatMap((x) => (String(x.text || "").match(/[^.!?…]+[.!?…]*[“"']?/g) || []).map((s) => [+x.t || 0, s.trim()]));
    for (const e of (c && c.exercises) || []) {
      if (e.type !== "gap" || e.wordbank || !/^(Noch einmal: )?Wörter aus dem Video$/.test(e.title_de || "")) continue;
      const word = (x) => String([].concat((x.answers || [])[0])[0] || "");
      if ((e.items || []).length < 3 || !e.items.every((x) => word(x) && String(x.q).split("___").length === 2)) continue;
      e.items = e.items.map((x) => {
        const piece = x.q.replace("___", word(x)).replace(/[.!?…]+$/, "").trim(), at = x.q.indexOf("___");
        const near = S.filter(([, s]) => s.includes(piece) && s.length <= 170).sort((a, b) => Math.abs(a[0] - (x.t || 0)) - Math.abs(b[0] - (x.t || 0)))[0];
        if (!near) return x;
        const i = near[1].indexOf(piece) + at, q = near[1].slice(0, i) + "___" + near[1].slice(i + word(x).length);
        return q.replace("___", word(x)) === near[1] && q.length > x.q.length ? { ...x, q } : x;
      });
      e.wordbank = [...new Set(e.items.map(word))].sort((a, b) => a.localeCompare(b, "de"));
      e.instruction_de = "Welches Wort fehlt? Alle Sätze sind aus dem Film.";
      e.instruction_en = "Which word is missing? All sentences are from the film."; // the Arabic line is in reader.js (INS)
      n++;
    }
  }
  return n;
};
const bare = (s) => String(s).toLowerCase().replace(/[.!?,;:„“"'’]/g, "").replace(/\\s+/g, " ").trim();
const TWO = { Paprika: "die", Joghurt: "das", Sakko: "der", Tattoo: "der", Keks: "das", Smalltalk: "das", Fremde: "die", Freiwillige: "die" };
export const openAnswers = (chapters, orders = BOOK_ORDERS) => {
  let n = 0;
  for (const c of chapters) for (const e of (c && c.exercises) || []) for (const x of e.items || []) {
    if (e.type === "order" && Array.isArray(x.words)) {
      const ans = " " + String(x.answer) + " ", low = ans.toLowerCase();
      if (x.words.some((w) => bare(w) && /[.!?,;:]$/.test(w) && !low.includes(" " + w.toLowerCase() + " "))) {
        const used = [], neu = x.words.map((w) => {
          const b = w.replace(/[.!?,;:]+$/, ""), k = b.toLowerCase();
          for (let i = low.indexOf(" " + k); i >= 0; i = low.indexOf(" " + k, i + 1)) {
            const m = /^[.!?,;:]*(?= )/.exec(ans.slice(i + 1 + k.length));
            if (m && !used.includes(i)) { used.push(i); return b + m[0]; }
          }
          return null;
        });
        if (!neu.includes(null)) { x.words = neu; n++; }
      }
      const more = orders[bare(x.answer)];
      if (more) { const have = [x.answer, ...(x.alt || [])].map(bare), add = more.filter((a) => !have.includes(bare(a))); if (add.length) { x.alt = [...(x.alt || []), ...add]; n++; } }
    } else if (e.type === "gap") {
      const m = /^___ (\\S+)$/.exec(x.q || ""), o = m && TWO[m[1]], a = o && [].concat(...x.answers);
      if (o && !a.includes(o)) { x.explain = (x.explain ? x.explain + ". " : "") + "Richtig ist " + a[0] + " oder " + o + " " + m[1] + "."; x.answers = [a[0], o]; n++; }
    }
  }
  return n;
};
"""
if __name__ == "__main__": main("--check" in sys.argv[1:])
