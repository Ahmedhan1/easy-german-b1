#!/usr/bin/env python3
"""EASY GERMAN (level from env LEVEL, default B1) — build pipeline (single source of truth → print PDF, screen PDF, interactive web edition).

Usage:
  python3 build.py                 # all books, all outputs
  python3 build.py --books 1 2     # selected books
  python3 build.py --only html     # html | print | screen | web (repeatable)
"""
import argparse, datetime, html, json, math, os, random, re, shutil, sys, unicodedata
from pathlib import Path
import jinja2, qrcode, qrcode.image.svg

ROOT = Path(__file__).resolve().parents[2]
LEVEL = os.environ.get("LEVEL", "B1")
CONTENT = ROOT / "02_content" / LEVEL
ASSETS = ROOT / "03_assets"
TPL = ROOT / "04_design" / "templates"
BUILD = ROOT / "04_design" / "build"
EXPORT = ROOT / "06_exports"
WEB_SRC = ROOT / "05_digital" / "source"
ICON_DIR = os.environ.get("ICON_DIR", "tabler_b1")

def mmss(s):
    s = int(s or 0); return f"{s//60:02d}:{s%60:02d}"

def gaps(text):
    return html.escape(text).replace("___", '<span class="gapline"></span>')

def load_books():
    return json.loads((ROOT / "00_project" / "books.json").read_text())

def qr_svg(video_id):
    out = ASSETS / "qr" / f"{video_id}.svg"
    if not out.exists():
        img = qrcode.make(f"https://www.youtube.com/watch?v={video_id}", image_factory=qrcode.image.svg.SvgPathImage,
                          box_size=10, border=1, error_correction=qrcode.constants.ERROR_CORRECT_M)
        img.save(str(out))
    return out

def vocab_terms(ch):
    """Surface forms to highlight in the transcript (single words and short phrases from headwords)."""
    terms = set()
    for v in ch["vocabulary"]:
        head = re.sub(r"\(.*?\)", "", v["de"]).strip()
        for part in re.split(r"[/,;]", head):
            part = part.strip()
            part = re.sub(r"^(sich|etwas|jdm\.|jdn\.|etw\.)\s+", "", part)
            if 2 < len(part) < 30: terms.add(part)
    return sorted(terms, key=len, reverse=True)

def highlight(text, terms):
    t = html.escape(text)
    if not terms: return t
    pat = re.compile(r"(?<![\wäöüÄÖÜß])(" + "|".join(re.escape(html.escape(x)) for x in terms) + r")(?![\wäöüÄÖÜß])", re.I)
    return pat.sub(r'<mark class="hl">\1</mark>', t)

def letters(i): return "abcdefghijklmnopqrstuvwxyz"[i]

KEEP_SYM = set("✓✗➡°↗↘→←↑↓")
def _noemoji(x):
    if isinstance(x, str):
        t = "".join(c for c in x if c in KEEP_SYM or not (ord(c) >= 0x1F000 or 0x2600 <= ord(c) <= 0x27BF or 0x2B00 <= ord(c) <= 0x2BFF or c in "\ufe0f\u200d"))
        return re.sub(r"  +", " ", t).strip() if t != x else x
    if isinstance(x, list): return [_noemoji(i) for i in x]
    if isinstance(x, dict): return {k: _noemoji(v) for k, v in x.items()}
    return x

def enrich(ch, kap):
    ch.update(_noemoji(ch))          # no emojis anywhere in the books (house style: real photos only)
    ch["kap"] = kap
    for v in ch["vocabulary"]:   # normalise: article lives only in "article"
        a = v.get("article")
        if a in ("der", "die", "das") and v["de"].startswith(a + " "): v["de"] = v["de"][len(a) + 1:]
    # authentic video frames (03_assets/video_frames/frames.json, located by OCR of the burned-in subtitles)
    fdb = json.loads((ASSETS / "video_frames" / "frames.json").read_text()) if (ASSETS / "video_frames" / "frames.json").exists() else {}
    seg_by_id = {s["id"]: s for s in ch["transcript"]}
    frames = []
    for fr in sorted(fdb.get(ch["video_id"], []), key=lambda r: r["t"]):
        seg = seg_by_id.get(fr["seg"])
        cap = (seg["text"] if seg else fr.get("ocr_de", ""))
        cap = cap if len(cap) <= 64 else cap[:62].rsplit(" ", 1)[0] + " …"
        f = {"file": f"video_frames/{ch['video_id']}_{fr['n']}.jpg", "clean": f"video_frames/{ch['video_id']}_{fr['n']}_clean.jpg", "t": fr["t"], "approx": fr["approx"], "caption": cap, "seg": fr["seg"]}
        frames.append(f)
        if seg is not None and not seg.get("frame"): seg["frame"] = f
    # extra scene frames extracted from supplied video files (frames_from_videos.py)
    sdb = json.loads((ASSETS / "scene_frames" / "scenes.json").read_text()) if (ASSETS / "scene_frames" / "scenes.json").exists() else {}
    order = {s["id"]: i for i, s in enumerate(ch["transcript"])}
    taken = [order[f["seg"]] for f in frames if f["seg"] in order]
    for sc in sdb.get(ch["video_id"], []):
        i = order.get(sc["seg"])
        if i is None or any(abs(i - j) < 5 for j in taken): continue
        seg = ch["transcript"][i]; taken.append(i)
        seg["frame"] = {"file": f"scene_frames/{sc['file']}", "t": sc["t"], "approx": False, "caption": "", "seg": sc["seg"]}
    ch["frames"] = frames
    ch["banner"] = frames[len(frames) // 2]["clean"] if frames else None
    per_seg = {f["seg"]: f for f in frames if not f["approx"]}
    for v in ch["vocabulary"]:
        ex = v.get("example_video") or {}
        hit = next((f for f in frames if not f["approx"] and ex.get("t") is not None and abs(f["t"] - ex["t"]) <= 2), None)
        local = ASSETS / "vocab_frames" / f"ep{ch['episode']:03d}_{v['id']}.jpg"
        v["frame"] = f"vocab_frames/{local.name}" if local.exists() else (hit['file'] if hit else None)
    # real stock photos imported from the photo kit (03_assets/photos/epNN_<id>.jpg)
    P = ASSETS / "photos"; ep2 = f"ep{ch['episode']:03d}"
    for v in ch["vocabulary"]:
        if (P / f"{ep2}_{v['id']}.jpg").exists(): v["frame"] = f"photos/{ep2}_{v['id']}.jpg"
    for i, d in enumerate(ch.get("real_life", [])):
        d["photo"] = f"photos/{ep2}_dlg{i}.jpg" if (P / f"{ep2}_dlg{i}.jpg").exists() else None
    if ch.get("culture_note"):
        ch["culture_note"]["photo"] = f"photos/{ep2}_culture.jpg" if (P / f"{ep2}_culture.jpg").exists() else None
    core = [v for v in ch["vocabulary"] if v["level"] == "core"]
    ch["preview"] = ([v for v in core if v.get("icon")] + [v for v in core if not v.get("icon")])[:8]
    n = 1
    ch["exnum"] = {"first": n, "second": n + 1}; n += 2
    terms = vocab_terms(ch)
    prev = None
    for s in ch["transcript"]:
        s.setdefault("kind", "speech"); s.setdefault("speaker", None); s.setdefault("flag", None)
        s["html"] = highlight(s["text"], terms) if s["kind"] != "keyword" else html.escape(s["text"])
        s["cont"] = bool(s["speaker"] and s["speaker"] == prev and s["kind"] != "keyword")
        prev = s["speaker"] if s["kind"] != "keyword" else None
    flags = sum(1 for s in ch["transcript"] if s.get("flag"))
    whisper = "whisper" in json.dumps(ch.get("editorial_log", [])[:2]).lower()
    ch["verif_label"] = (("transcribed from the original audio with Whisper large-v3 and edited" if whisper else "caption-based, editorially corrected")
                         + "; not yet checked against the audio by a human reviewer"
                         + (f"; {flags} passage(s) marked unclear" if flags else ""))
    key = []
    def mc_line(items):
        return [f"{i+1} {letters(it['answer'])}) {html.escape(str(it['options'][it['answer']]))}" for i, it in enumerate(items)]
    key.append({"label": f"Übung {ch['exnum']['first']} (Erstes Sehen)", "lines": ["; ".join(mc_line(ch["viewing_tasks"]["first_watch"]["items"]))]})
    key.append({"label": f"Übung {ch['exnum']['second']} (Zweites Sehen)", "lines": ["; ".join(mc_line(ch["viewing_tasks"]["second_watch"]["items"]))]})
    rnd = random.Random(ch["episode"])
    for ex in ch["exercises"]:
        ex["num"] = n; n += 1
        lab = f"Übung {ex['num']}" + (f" ({ex.get('title_de')})" if ex.get("title_de") else "")
        t = ex["type"]; lines = []
        if t == "match":
            pairs = ex["pairs"]; right = [p[1] for p in pairs]; order = list(range(len(pairs)))
            while len(order) > 1 and order == list(range(len(pairs))): rnd.shuffle(order)
            ex["left_right"] = [(pairs[i][0], right[order[i]]) for i in range(len(pairs))]
            pos = {order[i]: i for i in range(len(pairs))}  # right item j displayed at row pos[j]
            lines.append(", ".join(f"{i+1}{letters(pos[i])}" for i in range(len(pairs))))
        elif t == "mc":
            for i, it in enumerate(ex["items"]):
                e = f" <span class='ex'>– {html.escape(it['explain'])}</span>" if it.get("explain") else ""
                lines.append(f"{i+1} {letters(it['answer'])}) {html.escape(str(it['options'][it['answer']]))}{e}")
        elif t == "tf":
            for i, it in enumerate(ex["items"]):
                e = f" <span class='ex'>– {html.escape(it['explain'])}</span>" if it.get("explain") else ""
                lines.append(f"{i+1} {'richtig' if it['answer'] else 'falsch'}{e}")
        elif t == "gap":
            for i, it in enumerate(ex["items"]):
                a = it.get("answers", [])
                parts = [" / ".join(x) if isinstance(x, list) else str(x) for x in a] if it["q"].count("___") > 1 else \
                        [" / ".join(a[0]) if a and isinstance(a[0], list) else " / ".join(str(x) for x in a)]
                e = f" <span class='ex'>– {html.escape(it['explain'])}</span>" if it.get("explain") else ""
                lines.append(f"{i+1} {html.escape(' … '.join(parts))}{e}")
        elif t == "order":
            for i, it in enumerate(ex["items"]):
                alt = f" <span class='ex'>(auch: {html.escape(' / '.join(it['alt']))})</span>" if it.get("alt") else ""
                lines.append(f"{i+1} {html.escape(it['answer'])}{alt}")
        else:
            lines.append(f"<span class='ex'>Model answer (one possible solution):</span> {html.escape(ex.get('model') or 'Individual answers.')}")
        key.append({"label": lab, "lines": lines})
    for g in ch["grammar"]:
        if g.get("quick_check"):
            key.append({"label": f"Kurz-Check: {g['title_de']}", "lines": ["; ".join(f"{i+1} {html.escape(str(q['a']))}" for i, q in enumerate(g["quick_check"]))]})
    key.append({"label": "Schnell-Quiz", "lines": ["; ".join(f"{i+1} {html.escape(str(q['a']))}" for i, q in enumerate(ch["review"]["quiz"]))]})
    ch["key"] = key
    for ex in ch["exercises"]:
        if ex["type"] == "gap" and ex.get("wordbank") is None:
            ex["wordbank"] = None
    return ch

def sort_key(w):
    s = unicodedata.normalize("NFD", w.lower()); s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return s.replace("ß", "ss")

def build_wordlist(chapters):
    seen = {}
    for ch in chapters:
        for v in ch["vocabulary"]:
            head = (v["article"] + " " if v.get("article") in ("der", "die", "das") else "") + v["de"]
            k = (v["de"].lower(), v.get("article"))
            if k in seen: seen[k]["kaps"].append(str(ch["kap"])); continue
            pl = v.get("plural"); pl = pl.replace("die ", "") if pl and pl not in ("–", "-") else ("–" if pl else None)
            seen[k] = {"head": head, "sort": sort_key(v["de"]), "plural": pl, "en": v["en"], "kaps": [str(ch["kap"])]}
    words = sorted(seen.values(), key=lambda w: w["sort"])
    groups = {}
    for w in words:
        w["kaps"] = ",".join(dict.fromkeys(w["kaps"]))
        L = w["sort"][:1].upper() if w["sort"][:1].isalpha() else "#"
        groups.setdefault(L, []).append(w)
    return list(groups.items())

def load_chapters(book):
    chs = []
    for kap, ep in enumerate(book["episodes"], 1):
        f = CONTENT / f"ep{ep:03d}.json"
        if not f.exists():
            print(f"  ! missing content for episode {ep} – skipped"); continue
        chs.append(enrich(json.loads(f.read_text()), kap))
    for ch in chs: qr_svg(ch["video_id"])
    return chs

def photo_credits(chapters):
    meta = ASSETS / "photos" / "photos_meta.tsv"
    if not meta.exists(): return []
    eps = {f"ep{c['episode']:03d}": c["kap"] for c in chapters}; out = []
    for line in meta.read_text(encoding="utf-8-sig").splitlines():
        p = line.split("\t")
        if len(p) >= 5 and Path(p[0]).name[:4] in eps:
            out.append({"kap": eps[Path(p[0]).name[:4]], "src": p[1], "by": p[2], "lic": p[3], "url": p[4]})
    return sorted(out, key=lambda r: r["kap"])

def render_html(book, chapters, cfg, variant):
    env = jinja2.Environment(loader=jinja2.FileSystemLoader(str(TPL)), autoescape=True, trim_blocks=True, lstrip_blocks=True)
    env.filters["mmss"] = mmss; env.filters["gaps"] = gaps
    css = (TPL / "book.css").as_uri()
    page = env.get_template("book.html.j2").render(
        book={**book, "title": f"{cfg['series_title']} · {book['label']} ({book['code']}) – {book['subtitle']}"},
        chapters=chapters, A=ASSETS.as_uri(), CSS=css, wordlist=build_wordlist(chapters),
        playlist_url=cfg["playlist_url"], edition=cfg["edition"], build_date=datetime.date.today().isoformat(),
        verif_note="caption-based and editorially corrected; human audio verification pending (see QA report).",
        photo_credits=photo_credits(chapters))
    if variant == "print":
        page = page.replace("</head>", f'<link rel="stylesheet" href="{(TPL / "print.css").as_uri()}"></head>')
    BUILD.mkdir(parents=True, exist_ok=True)
    out = BUILD / f"book{book['no']}_{variant}.html"; out.write_text(page)
    return out

def write_pdf(html_path, pdf_path, screen):
    import weasyprint
    doc = weasyprint.HTML(filename=str(html_path)).render()
    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    opts = dict(optimize_images=True, jpeg_quality=78, dpi=150) if screen else dict(pdf_variant=None)
    doc.write_pdf(str(pdf_path), **{k: v for k, v in opts.items() if v is not None})
    return len(doc.pages)

def build_web(book, chapters, cfg):
    out = EXPORT / "interactive" / f"EasyGerman_{LEVEL}_Band{book['no']}"
    if out.exists(): shutil.rmtree(out)
    shutil.copytree(WEB_SRC, out)
    (out / "img").mkdir(exist_ok=True)
    cov = EXPORT / "interactive" / f"cover_band{book['no']}.jpg"
    if cov.exists(): shutil.copy(cov, out / "img" / "cover.jpg")
    for ch in chapters:
        shutil.copy(ASSETS / "authentic_stills" / f"{ch['video_id']}.jpg", out / "img" / f"{ch['video_id']}.jpg")
        for f in ch.get("frames", []) + [s["frame"] for s in ch["transcript"] if s.get("frame")]:
            dst = out / "img" / f["file"]; dst.parent.mkdir(parents=True, exist_ok=True)
            if not dst.exists(): shutil.copy(ASSETS / f["file"], dst)
        for v in ch["vocabulary"]:
            if v.get("frame"):
                dst = out / "img" / v["frame"]; dst.parent.mkdir(parents=True, exist_ok=True); shutil.copy(ASSETS / v["frame"], dst)
    keep = ["episode", "kap", "video_id", "video_title", "duration_s", "title_de", "title_en", "hook", "study_time_min",
            "outcomes", "toc", "meet_episode", "viewing_tasks", "transcript", "vocabulary", "vocab_map", "grammar",
            "pronunciation", "real_life", "exercises", "speaking_mission", "review", "sprachmemo", "culture_note", "exnum", "frames"]
    data = {"book": book, "series": cfg["series_title"], "edition": cfg["edition"],
            "chapters": [{k: ch.get(k) for k in keep} for ch in chapters]}
    for c in data["chapters"]:
        for s in c["transcript"]: s.pop("html", None)
    (out / "book-data.js").write_text("window.BOOK = " + json.dumps(data, ensure_ascii=False) + ";\n")
    return out

def write_hub(cfg):
    """Library start page for all interactive editions."""
    cards = []
    for b in cfg["books"]:
        d = EXPORT / "interactive" / f"EasyGerman_{LEVEL}_Band{b['no']}"
        cov = f"cover_band{b['no']}.jpg"
        ready = (d / "index.html").exists()
        cards.append(f'<a class="bk{"" if ready else " off"}" href="{d.name}/index.html"><img src="{cov}" alt="Cover {b["code"]}" onerror="this.style.visibility=\'hidden\'"><b>{b["label"]} · {b["code"]}</b><span>{html.escape(b["subtitle"])}</span></a>')
    (EXPORT / "interactive" / "index.html").write_text(f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Easy German {LEVEL} – Bibliothek</title><style>
body{{margin:0;font:17px/1.5 system-ui,sans-serif;background:#F7F7F2;color:#111}}header{{background:#0E3909;color:#fff;padding:28px 20px}}
h1{{margin:0;font:900 clamp(28px,5vw,46px)/1 Impact,sans-serif;letter-spacing:.02em}}header p{{margin:8px 0 0;color:#A8C2A4}}
main{{max-width:1200px;margin:0 auto;padding:24px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:22px}}
.bk{{text-decoration:none;color:inherit;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,.12);transition:transform .15s}}
.bk:hover{{transform:translateY(-4px)}}.bk img{{width:100%;aspect-ratio:210/297;object-fit:cover;display:block;background:#E6EEE4}}
.bk b{{display:block;padding:10px 12px 0;font-size:16px}}.bk span{{display:block;padding:0 12px 12px;color:#555;font-size:14px}}.off{{opacity:.45;pointer-events:none}}
footer{{max-width:1200px;margin:0 auto;padding:0 16px 30px;color:#666;font-size:13px}}
@media (max-width:560px){{main{{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:16px}}.bk b{{font-size:14px;padding:8px 8px 0}}.bk span{{font-size:12px;padding:0 8px 10px}}header{{padding:20px 16px}}}}
@media (prefers-color-scheme:dark){{body{{background:#0F140E;color:#eee}}.bk{{background:#161D15}}.bk span{{color:#aaa}}}}
</style></head><body><header><h1>EASY GERMAN {LEVEL}</h1><p>Interaktive Ausgabe · {len(cfg["books"])} Bände · {sum(1 for b in cfg['books'] for e in b['episodes'] if (CONTENT / f'ep{e:03d}.json').exists())} Kapitel</p></header>
<main>{''.join(cards)}</main><footer>Progress is stored only in your browser. Videos play from YouTube.</footer></body></html>""")

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--books", nargs="*", type=int); ap.add_argument("--only", action="append")
    a = ap.parse_args(); cfg = load_books()
    import subprocess
    subprocess.run([sys.executable, str(ROOT / "00_project" / "scripts" / "assign_icons.py"), *map(str, sorted(CONTENT.glob("ep*.json")))], check=True, capture_output=True)
    only = set(a.only or ["print", "screen", "web", "package"])
    for book in cfg["books"]:
        if a.books and book["no"] not in a.books: continue
        print(f"== {book['label']} ({book['code']})")
        chapters = load_chapters(book)
        if not chapters: continue
        name = f"EasyGerman_{LEVEL}_Band{book['no']}_{book['code']}"
        if "screen" in only or "html" in only:
            h = render_html(book, chapters, cfg, "screen")
            if "screen" in only:
                sp = EXPORT / "screen_pdf" / f"{name}_screen.pdf"
                print("  screen PDF pages:", write_pdf(h, sp, True)); compress_pdf(sp); print("  screen PDF MB:", round(sp.stat().st_size / 1e6, 1))
        if "print" in only:
            h = render_html(book, chapters, cfg, "print")
            pages = write_pdf(h, EXPORT / "print_pdf" / f"{name}_print.pdf", False)
            print("  print PDF pages:", pages)
            print("  cover:", build_cover(book, chapters, cfg, pages).name)
        if "cover" in only:
            print("  cover:", build_cover(book, chapters, cfg, 200).name)
        if "package" in only:
            print("  editable:", build_package(book, chapters).name)
        if "web" in only:
            print("  web:", build_web(book, chapters, cfg))


# ------------------------------------------------------------------ COVERS
BLURBS = {
 1: "Your first steps in German – with real people instead of textbook actors. Introduce yourself, greet and say goodbye, name everyday objects, describe your morning, spell your name, shop in the supermarket and master your first verbs. Each chapter turns one Easy German video into a complete lesson: watch, read along, understand, practise and speak.",
 2: "Build your everyday German: haben and sein in hundreds of real sentences, plurals, numbers, the time, possessives, ordering food and coffee, the weather, winter in Berlin and how to talk about feelings. Every chapter is one Easy German video turned into a complete lesson.",
 3: "Food, home and people: compare things, order drinks, take a lunch break, have breakfast and dinner the German way, do the shopping and the chores, give instructions, make small talk, walk through the neighbourhood, describe your body and your clothes – and meet the nominative case.",
 4: "On the move: the accusative, verbs you need every day, holidays, wissen, mögen, wollen and möchten, at the train station, können, verbs with prepositions, the perfect tense, a day at the office, wie vs. als and the prepositions mit, ohne and bei.",
 5: "Complete A1: kein vs. nicht, Berlin in December, clothing, the mall, a 10-minute conversation, case drills, accusative and dative, dative verbs and prepositions – and why Germans love coffee and cake. The last step before A2.",
 6: "Real Germans, real opinions: street interviews and stories about mistakes, school and studying, childhood, money, dating, neighbours, punctuality, authorities and free time. Each chapter turns one Easy German video into a complete B1 lesson with transcript, vocabulary, grammar, exercises and speaking tasks.",
 7: "From Berlin to Cologne, Dresden, Frankfurt and Münster: where people come from, weather, rent, recycling, friendship, politeness, living abroad and what is 'typically German' – plus relative clauses, prefix verbs, the genitive and two-way prepositions.",
 8: "Opinions and habits: dreams, happiness, Christmas, tipping, gifts and how Germans see other countries – plus the language behind it: slang, du and Sie, hin and her, typical learner mistakes and the differences between spoken and written German.",
 9: "Everyday language in action: getting around, eating and cooking, phone calls, excuses, rules and moods – plus um … zu, je … desto, two-part conjunctions, TeKaMoLo and the many meanings of 'so'. Real conversations, explained step by step.",
 10: "Relationships and values: family, character, small talk, rent, holidays, names and plans for the future – plus obwohl and trotzdem, temporal conjunctions, verbs with prepositions and a travel vlog from Namibia.",
 11: "On the road in Germany: by bike from Berlin to Münster, the Autobahn, Düsseldorf, Basel's three-country corner and the pharmacy – plus first love, retirement, work and happiness, noun–verb combinations and when to leave out the article.",
 12: "German as it really is: Europe's longest train to Istanbul, plans and dreams, saying no, money, music and friendship, the Konjunktiv II explained, learning methods, apprenticeships and the German driving licence. The final step of B1.",
}
def rough_path(w, h, seed, mode):
    r = random.Random(seed); pts = []
    if mode == "corner":   # irregular blob anchored top-right
        pts = [(w, 0), (w, h)]
        for i in range(31):
            a = i / 30; x = w - (w * 0.95) * (a ** 0.8) * (1 if i else 0); y = h * (1 - a) ** 0.9
            pts.append((max(0, x + r.uniform(-2.5, 2.5)), max(0, y + r.uniform(-2.5, 2.5))))
        pts.append((0, 0))
    else:                  # hill / ground band
        pts = [(0, h)]
        for i in range(41):
            x = w * i / 40; y = h * 0.45 + 6 * math.sin(i / 6) + r.uniform(-1.6, 1.6)
            pts.append((x, y))
        pts.append((w, h))
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z"

def build_cover(book, chapters, cfg, pages):
    import weasyprint
    B, S = 3, max(6.0, round(pages * 0.1 + 1.0, 1))      # 90 g/m² paper ≈ 0.1 mm per page + 1 mm for the cover board
    W, H = 2 * B + 420 + S, 297 + 2 * B
    pq = ASSETS / "qr" / "playlist.svg"
    if not pq.exists():
        qrcode.make(cfg["playlist_url"], image_factory=qrcode.image.svg.SvgPathImage, box_size=10, border=1).save(str(pq))
    env = jinja2.Environment(loader=jinja2.FileSystemLoader(str(TPL)), autoescape=True)
    html_s = env.get_template("cover.html.j2").render(book=book, chapters=chapters, A=ASSETS.as_uri(), F=(ROOT / "04_design" / "fonts").as_uri(),
        W=W, H=H, B=B, S=S, blurb=BLURBS.get(book["no"], ""), series=cfg["series_title"], marks=False,
        corner=rough_path(100, 80, book["no"], "corner"), hill=rough_path(216, 70, book["no"] + 10, "hill"))
    out = BUILD / f"cover{book['no']}.html"; out.write_text(html_s)
    pdf = EXPORT / "print_pdf" / f"EasyGerman_{LEVEL}_Band{book['no']}_{book['code']}_COVER_{W:.1f}x{H:.0f}mm_spine{S}mm.pdf"
    for old in (EXPORT / "print_pdf").glob(f"EasyGerman_{LEVEL}_Band{book['no']}_*_COVER_*.pdf"): old.unlink()
    weasyprint.HTML(filename=str(out)).write_pdf(str(pdf))
    # front-cover image (web hub, shops): crop the front panel from a raster of the full wrap
    import subprocess
    from PIL import Image
    png = BUILD / f"cover{book['no']}"
    subprocess.run(["pdftoppm", "-r", "110", "-png", "-singlefile", str(pdf), str(png)], check=True)
    im = Image.open(str(png) + ".png"); px = im.width / W
    front = im.crop((int((B + 210 + S) * px), int(B * px), int((B + 420 + S) * px), int((B + 297) * px)))
    (EXPORT / "interactive").mkdir(parents=True, exist_ok=True)
    front.convert("RGB").save(EXPORT / "interactive" / f"cover_band{book['no']}.jpg", quality=86)
    return pdf

def build_package(book, chapters):
    """Editable source package for one book: content + templates + styles + fonts + used assets + scripts + docs."""
    import zipfile
    out = EXPORT / "editable" / f"EasyGerman_{LEVEL}_Band{book['no']}_{book['code']}_EDITABLE.zip"
    out.parent.mkdir(parents=True, exist_ok=True)
    icons = {v.get("icon") for ch in chapters for v in ch["vocabulary"]} | {g.get("icon") for ch in chapters for g in ch["vocab_map"]["groups"]}
    files = []
    for ch in chapters:
        files += [CONTENT / "src" / f"ep{ch['episode']:03d}.py"] + list((ASSETS / "photos").glob(f"ep{ch['episode']:03d}_*.jpg"))
        files += [CONTENT / f"ep{ch['episode']:03d}.json", ASSETS / "authentic_stills" / f"{ch['video_id']}.jpg", ASSETS / "qr" / f"{ch['video_id']}.svg"]
        files += [ASSETS / f[k] for f in ch.get("frames", []) for k in ("file", "clean")]
        files += [ASSETS / s["frame"]["file"] for s in ch["transcript"] if s.get("frame")]
        files += [ASSETS / v["frame"] for v in ch["vocabulary"] if v.get("frame")]
    files += [ASSETS / "icons" / ICON_DIR / f"{i}.svg" for i in icons if i]
    files += [f for f in (ASSETS / "icons").glob("*.svg")] + list((ASSETS / "original_illustrations").glob("*.svg")) + [ASSETS / "qr" / "playlist.svg", ASSETS / "icons" / "tabler" / "LICENSE.txt"]
    for d in ["04_design/templates", "04_design/fonts", "00_project/scripts", "05_digital/source", "05_digital/tests"]:
        files += [f for f in (ROOT / d).rglob("*") if f.is_file() and "variable" not in f.parts and "__pycache__" not in f.parts and f.name != "book-data.js"]
    files += [ASSETS / "video_frames" / "frames.json"] + [ROOT / "00_project" / "grammar_library.json"]
    files += [ROOT / "00_project" / n for n in ("books.json", "CONTENT_SCHEMA.md", "icon_names.txt", "AGENT_BRIEF.md")]
    files += [ROOT / "08_documentation" / "README_EDITABLE.md"]
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for f in files:
            if f.exists(): z.write(f, f.relative_to(ROOT))
        z.writestr("README.md", (ROOT / "08_documentation" / "README_EDITABLE.md").read_text())
    return out

def compress_pdf(path):
    import pikepdf
    tmp = path.with_suffix(".tmp.pdf")
    with pikepdf.open(path) as pdf:
        pdf.save(tmp, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True, recompress_flate=True)
    tmp.replace(path)

def build_server_bundle(cfg):
    """Protected online edition: licence server + all built books (book data only reachable after activation)."""
    out = EXPORT / "server_bundle"
    if out.exists(): shutil.rmtree(out)
    srv = ROOT / "05_digital" / "server_b1"
    shutil.copytree(srv, out, ignore=shutil.ignore_patterns("data", "books", "node_modules", "kv", "kv_pack"))
    cf = ROOT / "05_digital" / "cloudflare" / "public"
    if cf.exists(): shutil.rmtree(cf)
    for b in cfg["books"]:
        web = EXPORT / "interactive" / f"EasyGerman_{LEVEL}_Band{b['no']}"
        if web.exists():
            shutil.copytree(web, out / "books" / f"band{b['no']}")
            shutil.copytree(web, cf / f"band{b['no']}")          # Cloudflare Workers assets
    cfz = EXPORT / f"EasyGerman_{LEVEL}_CLOUDFLARE.zip"
    import zipfile
    with zipfile.ZipFile(cfz, "w", zipfile.ZIP_DEFLATED) as z:
        base = ROOT / "05_digital" / "cloudflare"
        for f in base.rglob("*"):
            if f.is_file() and "node_modules" not in f.parts and ".wrangler" not in f.parts and f.name != ".dev.vars":
                z.write(f, Path("cloudflare") / f.relative_to(base))
    return out

if __name__ == "__main__":
    main()
    write_hub(load_books())
    if (ROOT / "05_digital" / "server_b1").exists(): print("server bundle:", build_server_bundle(load_books()))
