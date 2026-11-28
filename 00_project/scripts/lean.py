"""Lean chapter assembly (from chapter 125 on): the editor writes the transcript, vocabulary, grammar choice,
viewing questions, true/false items, dialogues, writing task and culture note; the standard exercise set
(match, meaning-mc, gaps, word order, word choice), review quiz, vocabulary map, table of contents and
speaking checklist are generated deterministically from that verified content. Nothing is invented from the video:
every gap and order item is taken from the edited transcript or the editor's own example sentences."""
import re, random
PRON = {
 "kompositum": ("Wortakzent in Komposita", "In compound nouns the first part carries the main stress, the article comes from the last part: der KOFFERraum, die BAHNfahrt."),
 "ue": ("ü und u", "ü is an i with rounded lips (Tür, Müll, über); u is made at the back of the mouth (Zug, Fuß). Don't replace ü with u or i."),
 "ch": ("ich-Laut und ach-Laut", "After a, o, u, au: back sound [x] (acht, Buch, auch). After e, i, ä, ö, ü, ei, eu and consonants: soft [ç] (ich, Milch, -ig)."),
 "vokallaenge": ("Lange und kurze Vokale", "A vowel before one consonant is often long (Ofen, Tag), before double or several consonants short (offen, Stadt). Length can change meaning."),
 "r": ("Das R am Wortende", "At the end of a word and in -er the r is vocalised to a short [ɐ]: Lehrer [ˈleːrɐ], besser, mehr. A consonantal r is in the throat: Reise, Straße."),
 "melodie": ("Satzmelodie", "Statements and W-questions fall at the end ↘; yes/no questions rise ↗. Lists rise before each comma and fall at the end."),
 "reduktion": ("Reduktionen im Alltag", "In fast speech endings are shortened: haben → ham, ich habe → ich hab, gibt es → gibt's, ein → 'n. Recognise them, but write the full forms."),
 "z": ("z und tz = [ts]", "German z is always [ts]: Zeit, Zug, zehn, tz in Platz, Katze. Practise: zwanzig Zitronen."),
 "st": ("st und sp am Wortanfang", "At the start of a word or stem, st and sp are [ʃt] and [ʃp]: Stadt, Straße, spielen, verstehen. In the middle or at the end: [st] (fast, Fest)."),
 "h": ("Das h", "At the beginning of a word or syllable h is breathed (Haus, wohin). After a vowel it is silent and makes the vowel long (gehen, Bahn, Uhr)."),
 "umlaut": ("ö und ä", "ö: say e with rounded lips (schön, hören); ä is an open e (Käse, Männer). Long ä [ɛː] and short ä [ɛ] (Äpfel)."),
 "fremd": ("Fremdwörter betonen", "Many foreign words are stressed at the end: -tion (Situation), -ität (Qualität), -ieren (studieren), -ur (Kultur), -ie (Energie)."),
 "zahlen": ("Zahlen und Jahreszahlen", "Units before tens: 21 = einundzwanzig. Years before 2000 in hundreds: 1989 = neunzehnhundertneunundachtzig. Prices: 12,50 € = zwölf Euro fünfzig."),
 "eu": ("eu, äu und ei", "eu and äu sound like 'oi' [ɔʏ] (heute, Häuser); ei and ai like 'eye' [aɪ] (Zeit, Mai); ie is a long i (Liebe)."),
}
def _kw(parts):
    m = {"a": "article", "p": "plural", "l": "level", "g": "group", "f": "forms", "n": "note"}
    return {m[x.split("=", 1)[0].strip()]: x.split("=", 1)[1].strip() for x in parts if "=" in x}
def vocab(c, block):
    for line in block.strip().splitlines():
        p = [x.strip() for x in line.split("|")]
        if len(p) < 5: raise SystemExit(f"vocab line: {line}")
        c.vocab(p[0], p[1], p[2], p[3], p[4], **_kw(p[5:]))
def _head(de):
    w = re.sub(r"^(sich |der |die |das |ein |eine )", "", de.split("/")[0].strip()).split(" ")
    return w[0] if w else de
def _blank(text, de):
    h = _head(de)
    if len(h) < 3: return None
    stem = h[:max(4, len(h) - 3)].lower()
    for m in re.finditer(r"[\wÄÖÜäöüß]+", text):
        tok = m.group(0)
        if tok.lower() == h.lower() or (len(tok) >= len(stem) and tok.lower().startswith(stem) and abs(len(tok) - len(h)) <= 4):
            return text[:m.start()] + "___" + text[m.end():], tok
    return None
def _dialogue(spec):
    title, ctx, lines = spec
    return {"title": title, "context": ctx, "lines": [{"speaker": l.split(":", 1)[0].strip(), "text": l.split(":", 1)[1].strip()} for l in lines.strip().splitlines()]}
def finish(c, *, title_de, title_en, hook, outcomes, komm, intro, speakers, fmt, before, viewing, tf, dialogues, open_task, model,
           mission, starters, memo, culture, pron="melodie", pron_items=None, pron_task=None, study=None, mission_prep=None):
    rnd = random.Random(c.ep)
    V = c._vocab; tr = c.transcript(); T = c.t
    groups = []
    for v in V:
        g = v.get("group") or "Wortschatz"
        if g not in [x["label"] for x in groups]: groups.append({"label": g, "items": []})
        art = (v.get("article") + " ") if v.get("article") and " / " not in (v.get("article") or "") and v.get("pos", "").startswith("Nomen") and not v["de"].startswith(("der ", "die ", "das ")) else ""
        next(x for x in groups if x["label"] == g)["items"].append(art + v["de"])
    big = sorted(groups, key=lambda x: -len(x["items"]))
    vt = [{"q": q, "options": [a, b, d], "answer": 0, **({"t": T(qt)} if qt else {})} for q, a, b, d, qt in viewing]
    # exercises
    ex = []
    pairs = [[v["de"], v["en"].split(";")[0].split(",")[0].strip()] for v in V if len(v["de"]) < 34][:8]
    ex.append({"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match the German and the English.", "pairs": pairs})
    pool = [v for v in V if v.get("level") != "extra"]
    mc = []
    for v in pool[8:12] if len(pool) >= 12 else pool[:4]:
        others = [o["en"].split(";")[0] for o in V if o is not v]; rnd.shuffle(others)
        opts = [v["en"].split(";")[0], others[0], others[1]]; order = [0, 1, 2]; rnd.shuffle(order)
        mc.append({"q": f"Was bedeutet „{v['de']}“ in diesem Satz? „{v['example_video']['text']}“", "options": [opts[i] for i in order], "answer": order.index(0), "explain": v["en"], "t": v["example_video"]["t"]})
    ex.append({"id": "2", "type": "mc", "skill": "Hören / Wortschatz", "title_de": "Wörter im Video", "instruction_de": "Hören Sie die Stelle und wählen Sie die Bedeutung.", "instruction_en": "Listen and choose the meaning.", "items": mc})
    ex.append({"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [{"q": q, "answer": a, "explain": e, "t": T(qt)} for q, a, e, qt in tf]})
    W = [v for v in V if v.get("level") != "expression" and len(v["de"].split()) <= 2]
    gaps = []
    for v in W:
        r = _blank(v["example_video"]["text"], v["de"])
        if r and len(r[0]) < 170: gaps.append({"q": r[0], "answers": [r[1]], "explain": f"{v['de']} – {v['en']}", "t": v["example_video"]["t"]})
    gaps2 = []
    for v in W[8:] + W[:8]:
        r = _blank(v["example_new"], v["de"])
        if r: gaps2.append({"q": r[0] + f" ({_head(v['de'])})", "answers": [r[1]], "explain": f"{v['de']} – {v['en']}"})
    allg = gaps + gaps2
    for i, (n, ttl, ins) in enumerate([("4", "Wörter aus dem Video", "Ergänzen Sie das Wort aus dem Video."), ("5", "Noch einmal: Wörter aus dem Video", "Ergänzen Sie das passende Wort."), ("6", "Wörter in neuen Sätzen", "Ergänzen Sie das Wort in der richtigen Form.")]):
        src = (gaps[0:4], gaps[4:8], gaps2[:4])[i]
        if len(src) < 3: src = allg[i * 4:i * 4 + 4] or allg[:4]
        ex.append({"id": n, "type": "gap", "skill": "Wortschatz", "title_de": ttl, "instruction_de": ins, "instruction_en": "Fill the gap.", "items": src})
    sents = []
    for s in tr:
        for sen in re.split(r"(?<=[.!?])\s+", s["text"]):
            w = sen.split()
            if 5 <= len(w) <= 9 and sen[-1] in ".!?" and "„" not in sen and "…" not in sen: sents.append(sen)
    rnd.shuffle(sents); oi = []
    for sen in sents[:4]:
        w = sen.split(); k = 3 if len(w) < 7 else 4; cut = [round(i * len(w) / k) for i in range(k + 1)]
        chunks = [" ".join(w[cut[i]:cut[i + 1]]) for i in range(k)]; sh = chunks[:]
        while sh == chunks: rnd.shuffle(sh)
        oi.append({"words": sh, "answer": sen, "alt": []})
    ex.append({"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze aus dem Video bauen", "instruction_de": "Bringen Sie die Teile in die richtige Reihenfolge.", "instruction_en": "Put the parts in order.", "items": oi})
    ch8 = []
    for v in W[::-1]:
        r = _blank(v["example_new"], v["de"])
        if not r or len(ch8) == 3: continue
        others = [_head(o["de"]) for o in V if o is not v and _head(o["de"]).lower() != r[1].lower()]; rnd.shuffle(others)
        order = [0, 1, 2]; rnd.shuffle(order); opts = [r[1], others[0], others[1]]
        ch8.append({"q": r[0], "options": [opts[i] for i in order], "answer": order.index(0), "explain": f"{v['de']} – {v['en']}"})
    ex.append({"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Welches Wort passt?", "instruction_de": "Wählen Sie das passende Wort.", "instruction_en": "Choose the word that fits.", "items": ch8 or mc[:3]})
    ex.append({"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Schreiben", "instruction_de": open_task, "instruction_en": "Writing task (about 60–80 words).", "items": [{"q": title_de}], "model": model})
    f, e = PRON[pron]
    pr = {"focus": f, "explanation": e, "items": [{"de": a, "note": b} for a, b in (pron_items or [])] or [{"de": v["de"], "note": "aus dem Kapitel"} for v in V[:4]],
          "task": pron_task or "Lesen Sie drei Sätze aus dem Transkript laut und achten Sie auf diesen Punkt."}
    oc = [{"de": a, "en": b} for a, b in outcomes]
    quiz = [{"q": f"Wie sagt man „{v['en'].split(';')[0]}“ auf Deutsch?", "a": v["de"]} for v in pool[:6]]
    c.write(title_de=title_de, title_en=title_en, hook=hook, study_time_min=study or (90 if c.duration < 400 else 120),
        outcomes=oc,
        toc={"kommunikation": komm, "wortschatz": [g["label"] for g in big[:3]], "grammatik": [g["title_de"] for g in c._grammar], "aussprache": [f], "landeskunde": culture[0], "film": c.video_title.split(" | ")[0]},
        meet_episode={"intro": intro, "speakers": [{"name": n, "role": r} for n, r in speakers], "format": fmt, "before_watch": before},
        viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": vt[:3]},
                       "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": vt[3:]}},
        vocab_map={"title": title_de, "groups": groups}, pronunciation=pr, real_life=[_dialogue(d) for d in dialogues], exercises=ex,
        speaking_mission={"goal": mission, "prep": mission_prep or ["Notizen machen", "Wörter aus dem Kapitel auswählen"], "starters": starters,
            "checklist": ["I used at least five words from this chapter.", "I used the grammar of this chapter at least twice.", "I gave reasons or examples.", "I spoke for the full time."], "duration": "3 Minuten"},
        review={"quiz": quiz, "can_do": [b for a, b in outcomes]}, sprachmemo={"prompts": memo},
        culture_note={"title": culture[0], "text": culture[1]})
