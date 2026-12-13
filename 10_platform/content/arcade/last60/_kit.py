# THE LAST 60 SECONDS – helpers for the chapter scripts c02 … c35 (built by tools/life_build.py on the story engine).
# Every chapter has five scenes (SC01 … SC05) with four pictures each from the Drive folder "THE LAST 60 SECONDS":
# A establishing, B action, C evidence close-up, D reaction. All twenty are used.
# Language tasks (checked by the server): quiz (choose, every answer explains why), order (put parts in order),
# type (write a word/number). The 60-second decision is a "timed" beat: when time runs out, the default option happens.

SUF = {"A": "ESTABLISHING", "B": "ACTION", "C": "EVIDENCE_INSERT", "D": "REACTION_TRANSITION"}
CREDITS = ("Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · "
           "Geschichte, Rätsel, Texte: Dabei Deutsch · Lindenhafen, der Bahnhof und alle Personen sind erfunden")
SEASONS = {
    1: {"de": "Ankunft", "ar": "الوصول", "en": "Arrival"},
    2: {"de": "Stadt in Gefahr", "ar": "مدينة في خطر", "en": "City in Danger"},
    3: {"de": "Der falsche Name", "ar": "الاسم الغلط", "en": "The Wrong Name"},
    4: {"de": "Nachtschicht", "ar": "وردية الليل", "en": "Night Shift"},
    5: {"de": "Die Reise", "ar": "الرحلة", "en": "The Journey"},
    6: {"de": "Die Entscheidung", "ar": "القرار", "en": "The Decision"},
    7: {"de": "Die letzten Sekunden", "ar": "آخر ثواني", "en": "The Last Seconds"},
}
PEOPLE = {
    "mira": ("Mira Weiss", {"de": "Information, Nachtschicht", "ar": "الاستعلامات، وردية الليل", "en": "Information desk, night shift"}),
    "nika": ("Nika Weiss", {"de": "Tontechnikerin, Miras Schwester", "ar": "مهندسة صوت، أخت ميرا", "en": "Sound technician, Mira's sister"}),
    "jonas": ("Jonas Reuter", {"de": "Sicherheit und Archiv", "ar": "الأمن والأرشيف", "en": "Security and archive"}),
    "eva": ("Eva Falk", {"de": "Miras Mutter, früher Sprecherin am Bahnhof", "ar": "مامة ميرا، كانت بتعمل النداءات في المحطة", "en": "Mira's mother, once the station's announcer"}),
    "elias": ("Elias Kern", {"de": "Früher Tontechniker am Bahnhof", "ar": "كان مهندس صوت في المحطة", "en": "Former sound engineer at the station"}),
    "lena": ("Lena Vogt", {"de": "Bauamt, Genehmigungen", "ar": "مكتب البناء، التصاريح", "en": "Building office, permits"}),
    "adrian": ("Adrian Voss", {"de": "Betriebsleiter des Bahnhofs", "ar": "مدير تشغيل المحطة", "en": "Station operations manager"}),
    "armin": ("Armin Keller", {"de": "Fahrdienstleiter im Ruhestand", "ar": "مسؤول حركة قطارات على المعاش", "en": "Retired train dispatcher"}),
}


def T(de, ar, en): return {"de": de, "ar": ar, "en": en}


def L(who, de, ar, en, **k): return {"who": who, "de": de, "ar": ar, "en": en, **k}


def img(n, sc, x):
    s, e = (n - 1) // 5 + 1, (n - 1) % 5 + 1
    return f"S{s:02d}-{e:02d}-SC{sc:02d}-{x}_{SUF[x]}"


def learn(*pairs): return [{"de": d, "ar": a, "en": e} for d, a, e in pairs]


def shot(id, sc, im, lines, fx=None, hot=None, cam="push", when=None, fx_if=None):
    b = {"id": id, "scene": sc, "kind": "shot", "img": im, "cam": cam, "amb": "night", "lines": lines, "fx": fx or {}}
    if hot: b["hot"] = hot
    if when: b["when"] = when
    if fx_if: b["fx_if"] = fx_if
    return b


def spot(id, x, y, w, h, t, insert, lines, fx=None):
    return {"id": id, "x": x, "y": y, "w": w, "h": h, **t, "insert": insert, "lines": lines, "fx": fx or {}}


def explore(id, sc, im, line, spots, need=3):
    return {"id": id, "scene": sc, "kind": "explore", "img": im, "amb": "night", "need": need, "lines": [line], "spots": spots}


def O(id, de, ar, en, reply=(), fx=None, keep=False, de_b=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b or de, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if not model: o["model"] = False
    return o


def talk(id, sc, im, who, lines, opts):
    return {"id": id, "scene": sc, "kind": "talk", "img": im, "who": who, "amb": "night", "lines": lines, "opts": opts}


def A(id, de, ar, en, ok, why):
    """one answer of a quiz: why = T(...) explains it (shown after the click)"""
    return {"id": id, "de": de, "ar": ar, "en": en, "ok": ok, "why": why}


def quiz(id, sc, im, lines, q, opts, hint, review, tag, fx=None):
    return {"id": id, "scene": sc, "kind": "quiz", "img": im, "amb": "night", "lines": lines, "q": q, "opts": opts, "hint": hint, "review": review, "tag": tag, "fx": fx or {}}


def order(id, sc, im, lines, q, items, answer, why, wrong_why, hint, review, tag, fx=None):
    """items in the order they are shown (not the answer); answer = item ids in the right order"""
    return {"id": id, "scene": sc, "kind": "order", "img": im, "amb": "night", "lines": lines, "q": q, "items": [{"id": k, "de": d} for k, d in items],
            "answer": answer, "why": why, "wrong_why": wrong_why, "hint": hint, "review": review, "tag": tag, "fx": fx or {}}


def typ(id, sc, im, lines, q, accept, why, wrong_why, hint, review, tag, fx=None):
    return {"id": id, "scene": sc, "kind": "type", "img": im, "amb": "night", "lines": lines, "q": q, "accept": accept, "why": why, "wrong_why": wrong_why,
            "hint": hint, "review": review, "tag": tag, "fx": fx or {}}


def timed(id, sc, im, lines, opts, timeout, seconds=60):
    """opts: dicts with id, de, ar, en, fx (and optional img)"""
    return {"id": id, "scene": sc, "kind": "timed", "img": im, "amb": "night", "lines": lines, "opts": opts, "timeout": timeout, "seconds": seconds}


def chapter(n, title, premise, focus, cefr, clock, scenes, beats, people, checklist, map_places, map_img, checkimg, items=None, events=None, nxt=None, minutes=12):
    s, e = (n - 1) // 5 + 1, (n - 1) % 5 + 1
    beats = beats + [{"id": "recap", "scene": len(scenes) - 1, "kind": "recap", "img": img(n, 1, "A")}]
    return {
        "id": f"c{n:02d}", "season": s, "episode": e, "chapter": n, "cefr": cefr, "minutes": minutes, "clock": clock,
        "title": title, "season_title": SEASONS[s], "premise": premise, "focus": focus,
        "start": {"day": 1, "block": 3, "money": 0, "energy": 70, "stress": 30, "confidence": 40, "inv": [], "expenses": []},
        "events": events or [], "items": items or {},
        "people": [{"id": k, "img": im, "name": PEOPLE[k][0], **PEOPLE[k][1]} for k, im in people],
        "checklist": checklist, "map": {"img": map_img, "places": map_places}, "checkimg": checkimg, "credits": CREDITS,
        "scenes": [{"id": f"C{n:02d}_SC{i + 1:02d}", **t} for i, t in enumerate(scenes)],
        "beats": beats, **({"next": nxt} if nxt else {}),
    }
