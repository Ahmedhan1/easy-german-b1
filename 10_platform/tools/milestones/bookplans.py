#!/usr/bin/env python3
"""Milestone plans for the books alone: one file for the adults' books (A1–C1), one for the children's books – 4 editions, PDF and Word.
  python3 tools/milestones/bookplans.py OUT [adults kids] [--lang ar] [--no-word]"""
import json, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import plans as P, render as RD
Lang, BK, APP, D = P.Lang, P.BK, P.APP, P.D; ROOT = D.parents[2]; PUB = D.parents[1] / "public"
SRC = (PUB / "_worker.js").read_text(encoding="utf-8"); SHOP = {int(a): (b, c) for a, b, c in re.findall(r'\[(\d+), "([ABC]\d\.\d)", "([^"]+)", \d+\]', SRC[SRC.index("const SHOP_BOOKS"):][:2600])}
COVER = lambda n: ROOT / f"05_digital/scale/dist/band{n}/img/cover.jpg"
def c1():   # chapter titles, first pages and focus from the table of contents of the three C1 books
    o = []
    for b in (1, 2, 3):
        t = subprocess.run(["pdftotext", "-layout", "-f", "2", "-l", "3", str(PUB / f"learn/lv/C1/book-c1-{b}.pdf"), "-"], capture_output=True, text=True).stdout; c = None
        for l in t.split("\n"):
            m = re.match(r"\s*(\d+)\s{2,}(\S.*?)\s{3,}(\d+)\s*$", l); g = re.match(r"\s*Grammatik\s+(.+)", l)
            if m: c = [b, int(m[1]), m[2], int(m[3]), ""]; o.append(c)
            elif g and c: c[4] = g[1].strip()
    assert [x[1] for x in o] == list(range(1, 17)), o
    return o
DAY = lambda T, i: T(f"أسبوع {i // 5 + 1} · يوم {i % 5 + 1}", f"Week {i // 5 + 1} · day {i % 5 + 1}", f"Woche {i // 5 + 1} · Tag {i % 5 + 1}")
def cover(T, title, sub, img, facts): return ("cover", {"badge": T("خطة طريق الكتب", "Book milestone plan", "Meilensteinplan für die Bücher"), "title": title, "sub": T(*sub), "img": img, "facts": [(a, T(*b)) for a, b in facts]})

def adults(T):
    CH = [c for v in P.TOC.values() for c in v if f"{c[0]}/{c[2]}" not in P.OFF]; C1 = c1(); o = []; lvl = None
    per = {l: len([c for c in CH if c[1].startswith(l)]) for l in ("A1", "A2", "B1", "B2")}; per["C1"] = 16
    wk = lambda n, k: str(-(-n // k))
    o += [cover(T, T("كتب الكبار\nA1 → C1", "Books for adults\nA1 → C1", "Bücher für Erwachsene\nA1 → C1"), ("26 كتابًا: ماذا تقرأ كل يوم، ومتى تنتهي", "26 books: what to read each day and when you finish", "26 Bücher: was du jeden Tag machst und wann du fertig bist"), "learn/img/gen/s-b1-planen.webp", [("25", ("كتابًا", "books", "Bücher")), (str(sum(per.values())), ("فصلًا في الخطة", "chapters in the plan", "Kapitel im Plan")), ("45", ("دقيقة لكل فصل", "minutes a chapter", "Minuten pro Kapitel")), ("5", ("أيام في الأسبوع", "days a week", "Tage pro Woche"))]),
        ("h1", T("كيف تذاكر من الكتاب؟", "How to study with the book", "So lernst du mit dem Buch")), ("p", T("الفصل الواحد فيديو حقيقي من ألمانيا مع نصه وكلماته وقواعده وتمارينه. من A1 إلى B2 الكتاب موجود بنسختين: تفاعلي على الموقع، وPDF للطباعة. كتب C1 الثلاثة نسخة PDF.", "Each chapter is a real video from Germany with its text, words, grammar and exercises. From A1 to B2 every book is interactive on the site and also a PDF. The three C1 books are PDFs.", "Jedes Kapitel ist ein echtes Video aus Deutschland mit Text, Wörtern, Grammatik und Übungen. Von A1 bis B2 gibt es jedes Buch interaktiv und als PDF. Die drei C1-Bücher sind PDFs.")),
        ("table", [T("الدقائق", "Minutes", "Minuten"), T("الخطوة", "Step", "Schritt")], [["{{" + m + "}}", T(*x)] for m, *x in (("0–10", "شاهد الفيديو بدون نص. ماذا فهمت؟", "Watch without the text. What did you understand?", "Video ohne Text ansehen. Was hast du verstanden?"), ("10–20", "شاهده مع النص، واضغط على الكلمات الجديدة.", "Watch with the text and tap new words.", "Mit Text ansehen und neue Wörter antippen."), ("20–30", "اقرأ القاعدة، وحل أول تمرينين.", "Read the grammar and do two exercises.", "Grammatik lesen und zwei Übungen machen."), ("30–40", "أكمل التمارين، وراجع الحلول.", "Finish the exercises and check the answers.", "Übungen fertig machen, Lösungen prüfen."), ("40–45", "تكلّم دقيقة عن موضوع الفصل وسجّل صوتك.", "Speak for one minute about the topic and record it.", "Eine Minute zum Thema sprechen und aufnehmen."))], [2, 12]),
        ("photos", [COVER(1), COVER(6), COVER(21), COVER(12)]),
        ("h1", T("متى أنتهي؟", "When will I finish?", "Wann bin ich fertig?")), ("table", [T("المستوى", "Level", "Niveau"), T("الفصول", "Chapters", "Kapitel"), T("هادئ: 3 في الأسبوع", "Easy: 3 a week", "Ruhig: 3 pro Woche"), T("عادي: 5 في الأسبوع", "Normal: 5 a week", "Normal: 5 pro Woche"), T("سريع: 7 في الأسبوع", "Fast: 7 a week", "Schnell: 7 pro Woche")], [[l, str(n)] + ([T.j(f"{wk(n, k)} أسبوعًا" if int(wk(n, k)) > 10 else f"{wk(n, k)} أسابيع", f"{wk(n, k)} weeks", f"{wk(n, k)} Wochen") for k in (3, 5, 7)] if l != "C1" else [T.j("12 أسبوعًا (فصل كل أسبوع)", "12 weeks (one a week)", "12 Wochen (eins pro Woche)"), "–", "–"]) for l, n in per.items()], [3, 3, 5, 5, 5]),
        ("note", T("الخطة هنا على السرعة العادية: **5 فصول في الأسبوع**، واليوم السادس مراجعة، والسابع راحة. لو معك كورس المنصة أيضًا فاتبع خطة الباقة: فيها أهم الفصول فقط. اضغط على اسم أي فصل ليفتح.", "This plan uses the normal pace: **5 chapters a week**, day 6 for review, day 7 off. If you also follow the course, use your package plan: it only needs the key chapters. Click any chapter to open it.", "Der Plan nutzt das normale Tempo: **5 Kapitel pro Woche**, Tag 6 Wiederholung, Tag 7 Pause. Mit dem Kurs zusammen gilt der Paketplan, er braucht nur die wichtigsten Kapitel. Kapitelnamen sind anklickbar."))]
    for n in sorted(SHOP, key=lambda k: SHOP[k][0]):
        code, title = SHOP[n]; rows = [c for c in CH if c[0] == n]; lv = code[:2]
        if lv != lvl: lvl = lv; o += [("h1", T.j(f"المستوى {lv}", f"Level {lv}", f"Niveau {lv}"), True), ("p", "🎯 " + T(*P.CAN[lv]))]
        else: o.append(("h1", f"{code} · {{{{{title}}}}}", True))
        if lvl == lv and rows[0][2] and code.endswith(".1"): o.append(("h1", f"{code} · {{{{{title}}}}}"))
        R = [[DAY(T, i), f"[[{c[2]}. {c[3]}|{BK}/band{n}/#k{c[2]}]]" + T.g(c[4], c[5]), "☐"] for i, c in enumerate(rows)]; HD = [T("الموعد", "When", "Wann"), T("الفصل", "Chapter", "Kapitel"), T("تم", "Done", "Fertig")]
        o += [("img", COVER(n), "", 42), ("table", HD, R, [4, 12, 2]),
            ("note", "🏁 " + T(f"**محطة {code}:** أنهيت {len(rows)} فصلًا. راجع كلماتك من البطاقات، ثم تكلّم دقيقتين عن أحب فصل إليك." if len(rows) > 10 else f"**محطة {code}:** أنهيت {len(rows)} فصول. راجع كلماتك من البطاقات، ثم تكلّم دقيقتين عن أحب فصل إليك.", f"**Milestone {code}:** {len(rows)} chapters done. Review your word cards, then speak for two minutes about your favourite chapter.", f"**Meilenstein {code}:** {len(rows)} Kapitel geschafft. Wortkarten wiederholen, dann zwei Minuten über dein Lieblingskapitel sprechen."))]
    o += [("h1", T.j("المستوى C1", "Level C1", "Niveau C1"), True), ("p", "🎯 " + T(*P.CAN["C1"])), ("p", T("فصول C1 أطول: خصّص أسبوعًا لكل فصل. يوم للنص، ويوم للكلمات والقواعد، ويوم للاستماع، ويوم للكلام، ويوم للكتابة.", "C1 chapters are longer: one week each. One day each for the text, words and grammar, listening, speaking and writing.", "C1-Kapitel sind länger: eine Woche pro Kapitel. Je ein Tag für Text, Wörter und Grammatik, Hören, Sprechen und Schreiben."))]
    for b, t in ((1, "Arbeit, Stadt & Gesellschaft"), (2, "Umwelt, Gesundheit & Bildung"), (3, "Zusammenleben, Mobilität & Lernen")):
        o += [("h2", f"C1.{b} · {{{{{t}}}}} · PDF"), ("table", [T("الأسبوع", "Week", "Woche"), T("الفصل والقواعد", "Chapter and grammar", "Kapitel und Grammatik"), T("صفحة", "Page", "Seite"), T("تم", "Done", "Fertig")], [[str(c[1]), f"[[{c[2]}|{APP}#mybooks]]\n{{{{{c[4]}}}}}", str(c[3]), "☐"] for c in C1 if c[0] == b], [2, 12, 2, 2])]
    o += [("photos", [f"learn/img/gen/c1-w{i}.webp" for i in (1, 3, 8)])] + P.certs(T, ["C1"])
    return o

STEP = [((4,), ("كلمات بالصور", "Picture words", "Bildwörter"), ("انظر إلى الصورة، واسمع الكلمة في التطبيق، وكرّرها 3 مرات.", "Look at the picture, hear the word in the app, say it 3 times.", "Bild ansehen, Wort in der App hören, dreimal nachsprechen.")), ((5, 6), ("جمل وقصة", "Sentences and story", "Sätze und Geschichte"), ("اقرأ الجمل، ثم مثّل قصة لينا وعمر مع أحد في البيت.", "Read the sentences, then act out the story of Lina and Omar.", "Sätze lesen, dann die Geschichte von Lina und Omar nachspielen.")), ((7, 8), ("رتّب وشاهد", "Order and watch", "Ordnen und ansehen"), ("رتّب الصور واحكِ القصة، ثم شاهد فيديو الوحدة وارسم.", "Put the pictures in order, tell the story, watch the unit's video and draw.", "Bilder ordnen, Geschichte erzählen, Video ansehen und malen.")), ((9, 10), ("ألعاب الورق", "Paper games", "Papierspiele"), ("وصّل، واكتب فوق الكلمات، وابحث عن 7 كلمات.", "Match, trace the words and find 7 words.", "Verbinden, nachschreiben und 7 Wörter finden.")), ((11, 12), ("ألغاز ومهمة العائلة", "Riddles and family task", "Rätsel und Familienaufgabe"), ("حل الألغاز، وقل القافية بسرعة، وابنِ الجمل، ثم لوّن النجوم.", "Solve the riddles, say the rhyme, build the sentences and colour the stars.", "Rätsel lösen, Reim sprechen, Sätze bauen und Sterne ausmalen."))]
def kids(T):
    M = T.j("10–15 دقيقة", "10–15 min", "10–15 Min."); o = [cover(T, T("كتب الأطفال\nمع لينا وعمر", "Children's books\nwith Lina and Omar", "Kinderbücher\nmit Lina und Omar"), ("كتابان، 30 وحدة، ونجوم كل أسبوع", "2 books, 30 units and stars every week", "2 Bücher, 30 Einheiten und Sterne jede Woche"), "learn/img/kids/k1-hallo-c2.webp", [("2", ("كتابان: A1 وA2", "books: A1 and A2", "Bücher: A1 und A2")), ("228", ("صفحة", "pages", "Seiten")), ("240", ("كلمة مصوّرة", "picture words", "Bildwörter")), ("5–15", ("سنة", "years old", "Jahre"))]),
        ("h1", T("قبل أن نبدأ: لولي الأمر", "Before we start: for parents", "Bevor es losgeht: für Eltern")), ("p", T("لكل كتاب 3 نسخ بنفس الصفحات: شرح بالعربية، أو بالإنجليزية، أو بالألمانية. حمّل نسختك من «كتبي»، واطبعها أو استخدم القلم على التابلت.", "Each book has 3 editions with the same pages: explained in Arabic, English or German. Download yours from “My books”, then print it or write on a tablet.", "Jedes Buch gibt es in 3 Ausgaben mit denselben Seiten: auf Arabisch, Englisch oder Deutsch erklärt. Unter „Meine Bücher“ laden, drucken oder auf dem Tablet schreiben.") + f" [[dabeideutsch.com/app|{APP}#mybooks]]"),
        ("table", [T("العمر", "Age", "Alter"), T("كيف نستخدم الكتاب", "How to use the book", "So nutzt ihr das Buch")], [["{{5–8}}", T("الكلمات والقصة والتوصيل والرسم. الكبير يقرأ التعليمات.", "Words, story, matching and drawing. An adult reads the instructions.", "Wörter, Geschichte, Verbinden und Malen. Eine erwachsene Person liest vor.")], ["{{9–15}}", T("كل الصفحات، مع كتابة الجمل من الذاكرة.", "All pages, writing the sentences from memory.", "Alle Seiten, Sätze auswendig schreiben.")]], [2, 12]),
        ("h2", T("أسبوع كل وحدة: 9 صفحات في 5 أيام", "One unit a week: 9 pages in 5 days", "Eine Einheit pro Woche: 9 Seiten in 5 Tagen")), ("steps", [(T(*a) , T(*b)) for _, a, b in STEP]), ("note", T("**10 دقائق كل يوم أفضل من ساعة في نهاية الأسبوع.** امدح المحاولة، ولا تصحّح كل خطأ.", "**10 minutes a day beat one hour at the weekend.** Praise the attempt, don't correct every mistake.", "**10 Minuten am Tag sind besser als eine Stunde am Wochenende.** Den Versuch loben, nicht jeden Fehler korrigieren."))]
    for n, u in enumerate(P.KIDS, 1):
        base = 9 * ((n - 1) % 12); rows = []
        if n in (1, 13): i = n // 13; o += [("h1", T.j(f"الكتاب {i + 1} · {'A2' if i else 'A1'}", f"Book {i + 1} · {'A2' if i else 'A1'}", f"Buch {i + 1} · {'A2' if i else 'A1'}"), True), ("photos", [x["c"][0] if x.get("c") else x["img"] for x in P.KIDS[12 * i:12 * i + 3]]), ("table", [T("الأسابيع", "Weeks", "Wochen"), T("الوحدات", "Units", "Einheiten"), T("المحطة", "Milestone", "Meilenstein")], [[f"{{{{{a}–{a + 2}}}}}", ("، " if T.l == "ar" else ", ").join(x["t"]["ar" if T.l == "mix" else T.l] for x in P.KIDS[a - 1:a + 2]), T("⭐ 30 كلمة جديدة وقصة يحكيها الطفل", "⭐ 30 new words and one story to tell", "⭐ 30 neue Wörter und eine Geschichte zum Erzählen")] for a in range(12 * i + 1, 12 * i + 13, 3)], [2, 8, 6])]
        for k, (pg, a, b) in enumerate(STEP):
            pp = "–".join(str(base + x) for x in pg); rows.append({"d": T(*P.DN[k]), "m": M, "t": [f"**{T.j('صفحة' if len(pg) < 2 else 'صفحات', 'page' if len(pg) < 2 else 'pages', 'Seite' if len(pg) < 2 else 'Seiten')} ** {{{{{pp}}}}} · {T.j(*a)}", T(*b)]})
        rows[0]["t"].append("{{" + ", ".join(x[0] for x in u["w"]) + "}}"); rows[1]["t"].append("{{" + u["s"][0][0] + "}}" + T.g(u["s"][0][1], u["s"][0][2])); rows[4]["t"].append("🏠 " + T(u["m"]["ar"], u["m"]["en"], u["m"]["de"]))
        o.append(P.custom_week(T, n, 24, f"{u['lv']} · {u['t']['de']}" + T.g(u["t"]["ar"], u["t"]["en"]), T("🎯 أعرف 10 كلمات جديدة وأقول 3 جمل.", "🎯 I know 10 new words and say 3 sentences.", "🎯 Ich kann 10 neue Wörter und 3 Sätze sagen."), (u.get("img") or u["c"][0]).lstrip("/"), rows, T("⭐ لوّنت كل نجوم الوحدة، ووقّع ولي الأمر.", "⭐ All stars coloured and signed by a parent.", "⭐ Alle Sterne ausgemalt, Unterschrift der Eltern.")))
        W = [x[4] for x in u["w"] if len(x) > 4 and str(x[4]).endswith(".webp")][:4]
        if len(W) > 2 and T.l != "mix": o.append(("photos", W))
        if n in (12, 24): o += [("h1", T.j(f"حفلة نهاية الكتاب {n // 12}", f"End-of-book party {n // 12}", f"Fest zum Ende von Buch {n // 12}"), True), ("ul", [T(*x) for x in (("اختر 20 كلمة من الكتاب وقلها بدون النظر.", "Say 20 words from the book without looking.", "20 Wörter aus dem Buch ohne Nachsehen sagen."), ("احكِ قصة واحدة بالألمانية أمام العائلة.", "Tell one story in German to the family.", "Der Familie eine Geschichte auf Deutsch erzählen."), ("راجع الحلول من صفحة 112، ولوّن آخر نجمة.", "Check the answers from page 112 and colour the last star.", "Lösungen ab Seite 112 prüfen und den letzten Stern ausmalen."), ("التقط صورة مع الكتاب، واحتفلوا معًا.", "Take a photo with the book and celebrate.", "Ein Foto mit dem Buch machen und feiern."))]), ("photos", ["learn/img/kids/k1-geburtstag.webp", "learn/img/kids/k1-hallo.webp"])]
    return o
SET = {"adults": ("Buecher_Erwachsene", adults), "kids": ("Buecher_Kinder", kids)}
def word(a): k, l, out = a; f, fn = SET[k]; RD.docx(fn(Lang(l)), l, f"dabei Deutsch · {f}", out)
if __name__ == "__main__":
    a = sys.argv[1:]; ls = [a[a.index("--lang") + 1]] if "--lang" in a else ["ar", "mix", "en", "de"]; out = Path(a[0]); out.mkdir(parents=True, exist_ok=True); jobs, wj = [], []
    for k in [x for x in a[1:] if x in SET] or list(SET):
        for l in ls: f, fn = SET[k]; jobs.append((fn(Lang(l)), l, f"dabei Deutsch · {f}", out / f"Plan_{f}_{l}.pdf")); wj.append((k, l, str(out / f"Plan_{f}_{l}.docx")))
    RD.pdfs(jobs)
    if "--no-word" not in a:
        RD.logo()
        with ProcessPoolExecutor(4) as x: list(x.map(word, wj))
    print(len(jobs), "book plans")
