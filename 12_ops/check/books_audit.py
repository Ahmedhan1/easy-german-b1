#!/usr/bin/env python3
"""Book-by-book audit of every interactive book, read-only, from the live books KV (book data via the download cache).

  CLOUDFLARE_API_TOKEN=… python3 12_ops/check/books_audit.py [OUT_DIR]
  -> OUT_DIR/BOOK_BY_BOOK_TEST_REPORT.csv  (one row per book)
     OUT_DIR/book_exercise_issues.csv      (one row per exercise whose answer key cannot give correct feedback)

Per exercise the answer key is checked so that the book's feedback can work:
  match – the shuffled columns hold exactly the words of the pairs; mc – answer index points to an option;
  tf – answer is true/false; gap – as many gaps (___) as answers, none empty; order – the words make the answer sentence;
  open – there are questions (free writing, saved by the book, no key).
Per chapter: a YouTube id, a non-empty transcript, timestamps inside the video, vocabulary with German and English.
Per book: course-book layer (dabei:kb:/bandN) with its pages and recordings, and the reader's topic videos (dabei:/bandN).
Nothing is changed; findings are reported for the content owner (no educational content is edited here).
"""
import csv, json, os, re, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kvread

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(kvread.ROOT, "docs", "audit")
BK = os.path.join(kvread.CACHE, "bk")


def book_data(n):
    f = os.path.join(BK, f"band{n}.js")
    d = open(f, encoding="utf-8").read() if os.path.exists(f) else kvread.band_files(n, {f"/band{n}/book-data.js"})[f"/band{n}/book-data.js"].decode()
    return json.loads(d[d.index("{"):d.rstrip().rstrip(";").rindex("}") + 1])


norm = lambda s: re.sub(r"[^\wäöüß]+", " ", str(s).lower()).split()


def check(e):
    t, it = e.get("type"), e.get("items") or []
    if t == "match":
        pr, lr = e.get("pairs") or [], e.get("left_right") or []
        if len(pr) < 2: return "fewer than 2 pairs"
        if lr and (sorted(x[0] for x in pr) != sorted(x[0] for x in lr) or sorted(x[1] for x in pr) != sorted(x[1] for x in lr)): return "shuffled columns differ from the pairs"
        return ""
    if not it: return "no items"
    for i, x in enumerate(it, 1):
        if t == "mc":
            o, a = x.get("options") or [], x.get("answer")
            if len(o) < 2: return f"item {i}: fewer than 2 options"
            if not isinstance(a, int) or not 0 <= a < len(o): return f"item {i}: answer {a!r} is not one of the {len(o)} options"
        elif t == "tf":
            if not isinstance(x.get("answer"), bool): return f"item {i}: answer is not true/false"
        elif t == "gap":
            g, a = str(x.get("q", "")).count("___"), x.get("answers") or []
            if not a or any(not str(y).strip() for y in a): return f"item {i}: no answer"
            if g and g != len(a) and not (g == 1 and len(a) >= 1): return f"item {i}: {g} gaps but {len(a)} answers"
            if not g: return f"item {i}: no gap (___) in the sentence"
        elif t == "order":
            w, a = x.get("words") or [], x.get("answer") or ""
            if sorted(norm(" ".join(w))) != sorted(norm(a)): return f"item {i}: the words do not make the answer"
        elif t == "open":
            if not str(x.get("q", "")).strip(): return f"item {i}: empty question"
    return ""


def main():
    books = json.loads(kvread.get("pack:/_meta/books.json"))
    rows, issues = [], []
    for b in books:
        n = b["no"]; B = book_data(n); ch = B["chapters"]
        ex = [(c, e) for c in ch for e in c.get("exercises", [])]
        types = collections.Counter(e.get("type") for _, e in ex)
        bad = []
        for c, e in ex:
            r = check(e)
            if r: bad.append((c, e, r))
        for c, e, r in bad: issues.append([n, b["code"], c.get("kap"), c.get("title_de"), e.get("id"), e.get("type"), e.get("title_de"), r])
        vid = sum(1 for c in ch if re.fullmatch(r"[\w-]{11}", str(c.get("video_id", ""))))
        trn = sum(1 for c in ch if c.get("transcript"))
        late = sum(1 for c in ch for s in (c.get("transcript") or []) if isinstance(s.get("t"), (int, float)) and c.get("duration_s") and s["t"] > c["duration_s"] + 5)
        voc = sum(len(c.get("vocabulary") or []) for c in ch)
        vbad = sum(1 for c in ch for v in (c.get("vocabulary") or []) if not v.get("de") or not v.get("en"))
        writing = types.get("open", 0) + types.get("gap", 0)
        kb = kvread.get(f"dabei:kb:/band{n}")
        kbu = json.loads(kb)["units"] if kb else []
        kbtr = len({(u["book"], a["tr"]) for u in kbu for a in u.get("aud", [])})
        topics = kvread.get(f"dabei:/band{n}")
        try: tv = sum(len(t.get("videos") or []) for t in (json.loads(topics).get("topics") or [])) if topics else 0
        except Exception: tv = "?"
        rows.append([n, b["code"], b.get("level"), B.get("series"), len(ch), len(ex), types.get("open", 0), types.get("gap", 0), writing,
                     types.get("mc", 0) + types.get("tf", 0) + types.get("match", 0) + types.get("order", 0), len(bad), vid, trn, late, voc, vbad,
                     len(kbu), kbtr, tv, "PASS" if not bad and vid == len(ch) and trn == len(ch) and not late and not vbad else "ISSUES"])
        print(n, b["code"], len(ch), "chapters", len(ex), "exercises", len(bad), "key issues", flush=True)
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "BOOK_BY_BOOK_TEST_REPORT.csv"), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["band", "code", "level", "series", "chapters", "exercises", "open (free writing)", "gap (typed answers)", "writing fields total",
                    "auto-checked (mc/tf/match/order)", "exercises whose key cannot give feedback", "chapters with a video", "chapters with a transcript",
                    "transcript lines after the video end", "vocabulary entries", "vocabulary without de/en", "course-book units", "course-book recordings",
                    "topic videos (reader)", "static result",
                    "browser: chapter tabs render", "browser: writing kept (reload / server / 2nd device)", "browser: other student sees nothing",
                    "browser: gap key graded", "browser result", "defects / notes"])
        # browser results of tests/bookwriting.js (docs/audit/evidence/bookwriting.tsv), joined per book when present
        bw = {}; fp = os.path.join(kvread.ROOT, "docs", "audit", "evidence", "bookwriting.tsv")
        if os.path.exists(fp):
            for r in csv.DictReader(open(fp, encoding="utf-8"), delimiter="\t"): bw[int(r["band"])] = r
        NOTES = {1: "CNT-01 (Kap 2 Ü7 numbered order: fixed in the app)", 11: "CNT-02 (Kap 31 Ü6, owner); BOOK-03 (Start tab, fixed)",
                 12: "BOOK-03 (Start tab, fixed)", 13: "BOOK-03", 14: "BOOK-03", 15: "BOOK-03", 16: "BOOK-03",
                 22: "Kap 25 Ü5 item 3: answer '–' = no ending (not a defect)", 24: "CNT-03 (Kap 11 Ü7, owner)"}
        for r in rows:
            b = bw.get(r[0])
            if b:
                keep = "ok" if b["reload_restore"] == b["server_copy"] == b["second_device"] == "ok" else f'{b["reload_restore"]}/{b["server_copy"]}/{b["second_device"]}'
                res = "PASS" if keep == "ok" and b["other_student"] == "ok" and b["chapter_tabs"].endswith("ok") and b["gap_graded_and_kept"] in ("ok", "no gap exercise") else "FAIL"
                r += [b["chapter_tabs"], keep, b["other_student"], b["gap_graded_and_kept"], res, NOTES.get(r[0], "")]
            else: r += ["not run", "not run", "not run", "not run", "not run", NOTES.get(r[0], "")]
        w.writerows(rows)
    with open(os.path.join(OUT, "book_exercise_issues.csv"), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n"); w.writerow(["band", "code", "kap", "chapter", "exercise", "type", "title", "issue"]); w.writerows(issues)
    print("books", len(rows), "issues", len(issues))


if __name__ == "__main__":
    main()
