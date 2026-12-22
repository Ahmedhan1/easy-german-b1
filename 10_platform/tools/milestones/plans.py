#!/usr/bin/env python3
"""Milestone plan books per package, in four editions (ar, mix = Arabic + English, en, de), each as PDF and Word.
Everything comes from the platform's own content: the course weeks (courseMap in _worker.js, exported by course_dump.mjs),
the texts, books, kids' units and Train to Hire units, the live package descriptions (/api/config).
  node tools/milestones/course_dump.mjs && python3 tools/milestones/plans.py OUT [only-this-id …] [--lang ar]"""
import json, math, re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import render as RD
D = Path(__file__).parent; L = D.parents[1] / "public" / "learn"
J = lambda p: json.loads(Path(p).read_text(encoding="utf-8"))
COURSE, TOC = J(D / "course.json"), J(D / "books_toc.json")
KIDS, HIRE = J(L / "lv/paid/kids.json")["units"], J(L / "lv/paid/hire.json"); IV = J(L / "lv/paid/interview.json")
CFG = {p["id"]: p for p in J(D / "packages.json")}
GOAL = {(a, int(b)): (c, d, e) for a, b, c, d, e in (x.rstrip("\n").split("|") for x in open(D / "goals.txt", encoding="utf-8") if x[0] != "#" and x.strip())}
IDX = {}
for f, k, n in (("grammar", "topics", "gram"), ("reading", "texts", "read"), ("listening", "items", "hear"), ("speaking", "units", "speak"), ("writing", "tasks", "write"), ("fun", "items", "fun")):
    for x in J(L / f"{f}.json")[k]: IDX[n, x["lv"], x["id"]] = x
APP = "https://dabeideutsch.com/app/"; BK = "https://books.dabeideutsch.com"
LV = ["A1", "A2", "B1", "B2", "C1"]

class Lang:
    def __init__(s, l): s.l = l
    def __call__(s, ar, en, de):   # a block of text
        return {"ar": ar, "en": en, "de": de, "mix": f"{ar}\n{en}"}[s.l]
    def j(s, ar, en, de):          # a short label inside a line
        return {"ar": ar, "en": en, "de": de, "mix": f"{ar} / {en}" if ar != en else ar}[s.l]
    def g(s, ar, en):              # gloss of a German title; the German edition has none
        a = {"ar": [ar], "en": [en], "de": [], "mix": [ar, en]}[s.l]; a = [f"⟦{x}⟧" for x in a if x]
        return " – " + " / ".join(a) if a else ""

MIN = lambda T: {"ar": "د", "mix": "د", "en": "min", "de": "Min."}[T.l]
def ap(t, x): a, *b = t.split("\n"); return "\n".join([a + " " + x, *b])
def url(go): return APP + "#" + "/".join(go)
SEC = {"gram": ("قواعد", "Grammar", "Grammatik", 20), "voc": ("مفردات", "Words", "Wortschatz", 10), "read": ("قراءة", "Reading", "Lesen", 20), "hear": ("استماع", "Listening", "Hören", 15),
       "fun": ("فيديو", "Video", "Video", 10), "dict": ("إملاء", "Dictation", "Diktat", 10), "speak": ("محادثة", "Speaking", "Sprechen", 25), "write": ("كتابة", "Writing", "Schreiben", 30),
       "test": ("اختبار دوري", "Progress test", "Zwischentest", 25), "mock": ("امتحان تجريبي كامل", "Full mock exam", "Komplette Probeprüfung", 90), "exam": ("امتحان المستوى + الشهادة", "Level exam + certificate", "Niveauprüfung + Zertifikat", 90)}
def first(s):
    return re.split(r"(?<=[.؟?!:])\s", s or "", maxsplit=1)[0].rstrip(".:")
def task(T, lv, i):
    k = i["k"]; x = IDX.get((k if k not in ("voc", "dict") else "read", lv, i["id"]), {}); a = SEC[k]; t = i["t"]; g = ""
    if k == "gram": g = T.g(x.get("ar", ""), x.get("en", ""))
    elif k == "dict": return f"**{T.j(*a[:3])}** · [[{T.j('إملاء من نفس النص', 'dictation of the same text', 'Diktat zum selben Text')}|{url(i['go'])}]] · {a[3]} {MIN(T)}"
    elif k in ("read", "voc"): g = T.g(x.get("ar", ""), x.get("en", ""))
    elif k == "hear": s = x.get("sit") or {}; g = T.g(first(s.get("ar", "")), first(s.get("en", "")))
    elif k == "write": t = first(x.get("t", t)); g = T.g(first(x.get("ar", "")), "")
    if k == "mock": t = f"Modelltest {lv}"
    if k == "exam": t = f"Prüfung {lv}"
    return f"**{T.j(*a[:3])}** · [[{t}|{url(i['go'])}]]{g} · {a[3]} {MIN(T)}"
def book_task(T, c):
    n, code, kap, de, ar, en, mins = c
    return f"**{T.j('الكتاب التفاعلي', 'Interactive book', 'Interaktives Buch')} {code}** · [[Kapitel {kap}: {de}|{BK}/band{n}/#k{kap}]]{T.g(ar, en)} · 45 {MIN(T)}"
def c1_task(T, w):
    return f"**{T.j('كتاب', 'Book', 'Buch')} C1.{1 if w <= 6 else 2} (PDF)** · [[Kapitel {w}|{APP}#mybooks]] · 45 {MIN(T)}"

OFF = set('21/13 24/24 24/28 26/5 12/8 12/14 13/7 14/1 14/3 14/6 14/13 15/1 15/2 15/7 16/2 16/3 16/6'.split())   # chapters left out of the daily plan (private life, politics)
def study_days(T, lv):
    """the course of a level as study days: 5 per course week"""
    n = len(COURSE[lv]); toc = [c for c in TOC.get(lv, []) if f"{c[0]}/{c[2]}" not in OFF]; slots = n * 3
    picks = [toc[int(j * len(toc) / slots)] for j in range(slots)] if toc else []
    out = []
    for wk in COURSE[lv]:
        w, it = wk["w"], wk["items"]; of = lambda k, opt=False: [i for i in it if i["k"] == k and bool(i.get("opt")) == opt]
        g = of("gram"); d = [[], [], [], [], []]; bk = (lambda s: book_task(T, picks[(w - 1) * 3 + s])) if picks else (lambda s: c1_task(T, w))
        add = lambda n, *x: d[n].extend(task(T, lv, i) for i in x)
        add(0, *g[:1]); d[0].append(bk(0))
        add(1, *of("voc"), *of("read")); add(1, *[i for i in of("dict", True) if i["id"] in {r["id"] for r in of("read")}][:1])
        add(2, *of("hear"), *of("fun")); d[2].append(bk(1)) if picks else None
        add(3, *g[1:2], *of("speak"))
        if not of("speak"): d[3].append(f"**{T.j('محادثة', 'Speaking', 'Sprechen')}** · [[{T.j('كرّر موقفًا سابقًا وسجّل صوتك من جديد', 'repeat an earlier situation and record it again', 'eine frühere Situation wiederholen und neu aufnehmen')}|{url(['speak', lv])}]] · 20 {MIN(T)}")
        add(4, *g[2:], *of("write")); d[4].append(bk(2)) if picks else None
        ck = of("test"); ex = of("mock", True) + of("exam"); extra = of("read", True) + of("hear", True) + of("write", True)
        out += [{"lv": lv, "w": w, "n": m, "t": d[m], "test": [], "extra": extra if m == 4 else [], "start": m == 0} for m in range(5)]
        if ck or ex: out[-1]["test"] = [task(T, lv, i) for i in ck + ex]; out[-1]["ck"] = [i["k"] for i in ck + ex]
    return out

DN = [("اليوم 1", "Day 1", "Tag 1"), ("اليوم 2", "Day 2", "Tag 2"), ("اليوم 3", "Day 3", "Tag 3"), ("اليوم 4", "Day 4", "Tag 4"), ("اليوم 5", "Day 5", "Tag 5"), ("اليوم 6", "Day 6", "Tag 6"), ("اليوم 7", "Day 7", "Tag 7")]
FOC = [("القواعد + الكتاب", "Grammar + book", "Grammatik + Buch"), ("الكلمات + القراءة", "Words + reading", "Wörter + Lesen"), ("الاستماع + الفيديو", "Listening + video", "Hören + Video"), ("المحادثة والنطق", "Speaking", "Sprechen"), ("الكتابة والمراجعة", "Writing + review", "Schreiben + Wiederholung")]
def warm(T): return f"**{T.j('تسخين', 'Warm-up', 'Aufwärmen')}** · [[{T.j('بطاقات كلماتي', 'my word cards', 'meine Wortkarten')}|{APP}#words]] · 10 {MIN(T)}"
def rest(T): return {"d": T(*DN[6]), "m": T("راحة", "Rest", "Pause"), "t": [T("راحة كاملة، أو شاهد فيديو ألمانيًا للمتعة.", "A full rest, or watch a German video for fun.", "Ganz frei – oder ein deutsches Video zum Spaß.").replace("\n", f" [[{T.j('الفيديوهات', 'Videos', 'Videos')}|{APP}#watch]]\n") + ("" if T.l == "mix" else f" [[{T.j('الفيديوهات', 'Videos', 'Videos')}|{APP}#watch]]")]}

def live(T, s, total, txt, dn=5):
    return {"d": T(*DN[dn]), "m": T(f"جلسة مباشرة {s} من {total}", f"Live session {s} of {total}", f"Live-Termin {s} von {total}"), "c": "live", "t": [f"**{T.j('احجز موعدك من المنصة', 'Book your time on the platform', 'Termin auf der Plattform buchen')}** · [[{T.j('الجلسات', 'Sessions', 'Termine')}|{APP}#sess]]", txt]}

def img_of(day, c=[0]):
    lv, w = day["lv"], day["w"]
    for i in COURSE[lv][w - 1]["items"]:
        if i["k"] in ("speak", "write", "read") and not i.get("opt"):
            x = IDX.get((i["k"], lv, i["id"]), {})
            if x.get("img"): return "learn/img/" + x["img"]
    return "assets/photo/home.webp"

SLOG = []   # which session belongs to which course week (session, level, course week, 2nd in the week, plan week, tests); read by trainers.py
def weeks(T, days, k, sessions=0, hire=False, stot=0, total=None):
    """calendar weeks of k study days; sessions: number of live sessions, spread over the weeks (extra ones fall on test weeks)"""
    N = math.ceil(len(days) / k); total = total or N; out = []; sno = 0
    per = [1 if n < sessions else 0 for n in range(N)]
    left = sessions - sum(per)
    for n in range(N):                                     # more sessions than weeks: a second one in the weeks with a test, then the last weeks
        if left > 0 and any(d["test"] for d in days[n * k:(n + 1) * k]): per[n] += 1; left -= 1
    for n in range(N - 2, -1, -1):
        if left > 0 and per[n] == 1: per[n] += 1; left -= 1
    cert = []; hn = 0
    for n in range(N):
        ds = days[n * k:(n + 1) * k]; keys = []; rows = []; ms = []
        for m, d in enumerate(ds):
            if (d["lv"], d["w"]) not in keys: keys.append((d["lv"], d["w"]))
            t = ([] if T.l == "mix" else [warm(T)]) + d["t"]
            mins = sum(int(re.findall(r"· (\d+) ", x)[-1]) for x in t)
            rows.append({"d": T(*DN[m]), "m": T(FOC[d["n"]][0] + f" · {mins + 10 * (T.l == 'mix')} د", FOC[d["n"]][1] + (f" · {mins} min" if T.l != "mix" else ""), FOC[d["n"]][2] + f" · {mins} Min."), "t": t})
            if hire and d["n"] == 3 and d["lv"] in ("B2", "C1") and hn < 24:
                u = HIRE["units"][hn]; hn += 1
                rows[-1]["t"].append(f"**Train to Hire {hn}/24 ({T.j('مسار العمل، اختياري', 'career track, optional', 'Berufsweg, freiwillig')})** · [[{u['t']['de']}|{url(['hire', u['id']])}]]{T.g(u['t']['ar'], u['t']['en'])}")
            if d["test"]:
                rows.append({"d": T("محطة تقييم", "Checkpoint", "Meilenstein"), "m": T("النجاح من 80%" if "exam" not in d["ck"] else "امتحان وشهادة", "pass mark 80 %" if "exam" not in d["ck"] else "exam + certificate", "bestanden ab 80 %" if "exam" not in d["ck"] else "Prüfung + Zertifikat"), "c": "test", "t": d["test"]})
                if "exam" in d["ck"]: ms.append(T(f"🏆 **أنهيت مستوى {d['lv']}** وحصلت على شهادتك.", f"🏆 **Level {d['lv']} done** and your certificate is yours.", f"🏆 **Niveau {d['lv']} geschafft** – dein Zertifikat ist da."))
                else: ms.append(T(f"📈 اجتزت محطة تقييم في {d['lv']}: قارن درجتك بالمرة السابقة.", f"📈 Checkpoint in {d['lv']} passed: compare your score with last time.", f"📈 Meilenstein in {d['lv']} geschafft: Vergleiche dein Ergebnis mit dem letzten Mal."))
        lvn, wn = keys[0]
        for q in range(per[n]):
            sno += 1; g = GOAL[keys[min(q, len(keys) - 1)]]; SLOG.append((sno, *keys[min(q, len(keys) - 1)], q, n + 1, [i for d in ds for i in d.get("ck", [])]))
            tx = T(f"نتدرّب مباشرة على هدف الأسبوع: «{g[0].rstrip('.')}»، ثم يصحّح المدرّب أخطاء الأسبوع." if not q else "جلسة مراجعة: محاكاة شفهية للاختبار، ثم العمل على نقاط الضعف.",
                f"Live practice of the week's goal “{g[1].rstrip('.')}”, then the trainer corrects this week's mistakes." if not q else "Review session: a spoken test simulation, then work on weak points.",
                f"Wir üben das Wochenziel live: „{g[2].rstrip('.')}“. Danach korrigiert die Betreuung die Fehler der Woche." if not q else "Wiederholung: mündliche Prüfungssimulation, danach Arbeit an Schwächen.")
            rows.append(live(T, sno, stot or sessions, tx, min(5, k) if not q else min(6, k)))
        ex = [i for d in ds for i in d["extra"]][:3]
        if ex: rows.append({"d": T("تدريب إضافي", "Extra practice", "Extra-Übung"), "m": T("اختياري", "optional", "freiwillig"), "t": [task(T, lvn, i) if (i["k"], lvn, i["id"]) in IDX else task(T, keys[-1][0], i) for i in ex]})
        if per[n] < 2: rows.append(rest(T))
        go = [T(f"🎯 {g[0]}", f"🎯 I can {g[1]}", f"🎯 Ich kann {g[2]}") for g in (GOAL[x] for x in keys)]
        no = n + 1
        msx = ms[-1] if ms else T("✅ أنهيت كل دروس الأسبوع بنسبة 80% أو أكثر، وسلّمت الواجب.", "✅ All lessons of the week at 80 % or more and the homework handed in.", "✅ Alle Lektionen der Woche mit mindestens 80 % und die Hausaufgabe abgegeben.")
        out.append(("week", {"no": T(f"الأسبوع {no} من {total}", f"Week {no} of {total}", f"Woche {no} von {total}"), "lv": " + ".join(T.j(f"كورس {a} · الأسبوع {b}", f"{a} course · week {b}", f"Kurs {a} · Woche {b}") for a, b in keys), "goals": go, "img": img_of(ds[0]), "days": rows, "ms": T("محطة الأسبوع: ", "Milestone: ", "Meilenstein: ").split("\n")[0] + msx if T.l != "mix" else msx,
                    "done": (T("أنهيته يوم: ____ / ____", "Finished on: ____ / ____", "Fertig am: ____ / ____"), T("تقييمي لنفسي من 10: ____", "My score out of 10: ____", "Meine Note (1–10): ____"))}))
    return out
custom_week = lambda T, no, total, title, goal, img, rows, ms: ("week", {"no": T(f"الأسبوع {no} من {total}", f"Week {no} of {total}", f"Woche {no} von {total}"), "lv": title, "goals": [goal], "img": img, "days": rows, "ms": ms, "done": (T("أنهيته يوم: ____ / ____", "Finished on: ____ / ____", "Fertig am: ____ / ____"), T("تقييمي لنفسي من 10: ____", "My score out of 10: ____", "Meine Note (1–10): ____"))})
def R(T, n, m, *t, c=""): return {"d": T(*DN[n]) if isinstance(n, int) else T(*n), "m": T(*m), "t": [T(*x) if isinstance(x, tuple) else x for x in t], "c": c}
A = lambda T, ar, en, de, go: f"[[{T.j(ar, en, de)}|{APP}#{go}]]"

# ------------------------------------------------------------------ the books
CAN = {"A1": ("تعرّف بنفسك وتتصرف في المواقف اليومية البسيطة: مقهى، سوق، موعد، طريق.", "You introduce yourself and manage simple everyday situations: café, market, appointments, directions.", "Du stellst dich vor und meisterst einfache Alltagssituationen: Café, Markt, Termine, Wege."),
       "A2": ("تعيش يومك بالألمانية: السكن والطبيب والتسوق والعمل، وتحكي عن الماضي.", "You run your day in German: housing, doctor, shopping, work, and you can talk about the past.", "Du bewältigst deinen Alltag auf Deutsch: Wohnen, Arzt, Einkaufen, Arbeit – und erzählst von früher."),
       "B1": ("تعبّر عن رأيك وتشرح السبب، وتتعامل بنفسك في السفر والعمل. هذا هو المستوى المطلوب غالبًا للأوسبيلدونج.", "You give your opinion with reasons and handle travel and work on your own. This is the level most apprenticeships ask for.", "Du begründest deine Meinung und kommst auf Reisen und bei der Arbeit allein zurecht. Dieses Niveau verlangen die meisten Ausbildungsbetriebe."),
       "B2": ("تناقش مواضيع معقدة بطلاقة وتكتب رسائل رسمية. مستوى الدراسة والعمل الاحترافي.", "You discuss complex topics fluently and write formal letters: the level for study and professional work.", "Du diskutierst komplexe Themen flüssig und schreibst formelle Briefe: das Niveau für Studium und Beruf."),
       "C1": ("تفهم المحاضرات والنصوص المتخصصة، وتقدّم وتتفاوض وتكتب بأسلوب أكاديمي.", "You follow lectures and specialist texts, present, negotiate and write in an academic style.", "Du verstehst Vorträge und Fachtexte, präsentierst, verhandelst und schreibst akademisch.")}
def daily(T, live_):
    st = [(T("10 دقائق: كلمات", "10 min: words", "10 Min.: Wörter"), T("راجع بطاقات كلماتك قبل أي شيء.", "Go through your word cards first.", "Zuerst die Wortkarten wiederholen.")),
          (T("30–45 دقيقة: درس اليوم", "30–45 min: today's lesson", "30–45 Min.: Lektion des Tages"), T("اتبع مهام اليوم بالترتيب. الدرس التالي يُفتح عند 80%.", "Do today's tasks in order. The next lesson opens at 80 %.", "Die Aufgaben des Tages der Reihe nach. Die nächste Lektion öffnet sich ab 80 %.")),
          (T("15 دقيقة: تكلّم بصوت عالٍ", "15 min: speak out loud", "15 Min.: laut sprechen"), T("كرّر جمل الدرس وسجّل صوتك، حتى لو أخطأت.", "Repeat the sentences and record yourself, mistakes included.", "Sätze nachsprechen und dich aufnehmen – Fehler gehören dazu.")),
          (T("5 دقائق: علامة ✓", "5 min: tick ✓", "5 Min.: abhaken ✓"), T("علّم على ما أنهيته في هذا الملف واكتب كلمة جديدة أعجبتك.", "Tick what you finished in this file and write down one new word you liked.", "Erledigtes hier abhaken und ein neues Lieblingswort notieren."))]
    return [("h1", T("يومك في المنصة", "Your day on the platform", "Dein Tag auf der Plattform"), True), ("steps", st),
        ("h2", T("قواعد النجاح", "The rules that work", "Die Regeln, die wirken")), ("ul", [
            T("**الكتاب التفاعلي**: اخترنا لك أهم الفصول، وباقي الفصول تدريب إضافي متى شئت.", "**Interactive book**: we picked the key chapters; the others are extra practice whenever you like.", "**Interaktives Buch**: Die wichtigsten Kapitel sind ausgewählt; die übrigen sind Extra-Übung."),
            T("**80% في كل درس**: أقل من ذلك؟ أعد الدرس، ولا مشكلة في ذلك.", "**80 % in every lesson**: below that, simply repeat it.", "**80 % in jeder Lektion**: darunter wiederholst du sie einfach."),
            T("**سلّم واجب الكتابة والكلام كل أسبوع**: الأسبوع التالي يُفتح بعد تصحيحه.", "**Hand in writing and speaking every week**: the next week opens once they are marked.", "**Jede Woche Schreib- und Sprechaufgabe abgeben**: Nach der Bewertung öffnet sich die nächste Woche."),
            T("**فاتك يوم؟** عوّضه في اليوم السادس. لا تترك أسبوعًا كاملًا.", "**Missed a day?** Catch up on day 6. Never skip a whole week.", "**Einen Tag verpasst?** An Tag 6 nachholen. Nie eine ganze Woche auslassen."),
            *([T("**احجز جلستك في بداية الأسبوع**، وجهّز سؤالين للمدرّب.", "**Book your session at the start of the week** and bring two questions.", "**Den Termin am Wochenanfang buchen** und zwei Fragen mitbringen.")] if live_ else [])]),
        ("h2", T("روابطك المهمة", "Your key links", "Deine wichtigsten Links")), ("table", [T("المكان", "Place", "Bereich"), T("ماذا تجد فيه", "What it is for", "Wofür")], [
            [A(T, "الرئيسية", "Home", "Start", "home"), T("تقدّمك والخطوة التالية.", "Your progress and next step.", "Fortschritt und nächster Schritt.")],
            [A(T, "مسار التعلّم", "Learning path", "Lernpfad", "learn"), T("كورس مستواك أسبوعًا بأسبوع.", "Your course week by week.", "Dein Kurs Woche für Woche.")],
            [A(T, "كتبي", "My books", "Meine Bücher", "mybooks"), T("كل كتبك: تفاعلية وPDF.", "All your books: interactive and PDF.", "Alle deine Bücher: interaktiv und als PDF.")],
            [A(T, "الواجبات", "Homework", "Hausaufgaben", "hw"), T("المطلوب منك ودرجاتك.", "What is due and your marks.", "Offene Aufgaben und Noten.")],
            *([[A(T, "الجلسات", "Sessions", "Termine", "sess"), T("حجز الجلسات المباشرة.", "Book your live sessions.", "Live-Termine buchen.")], [A(T, "الرسائل", "Messages", "Nachrichten", "msgs"), T("اسأل مدرّبك في أي وقت.", "Ask your trainer any time.", "Frag deine Betreuung jederzeit.")]] if live_ else []),
            [A(T, "الشهادات", "Certificates", "Zertifikate", "certs"), T("شهاداتك برقم تحقق.", "Your certificates with verification number.", "Deine Zertifikate mit Prüfnummer.")]], [4, 9])]
def certs(T, lvs):
    c = lvs[-1].lower(); b = [("h1", T("شهادتك في نهاية الطريق", "The certificate waiting for you", "Dein Zertifikat am Ziel"), True),
        ("p", T(f"بعد كل مستوى تدخل امتحانًا كاملًا، وعندما تنجح تصلك شهادتان باسمك: شهادة امتحان بالدرجات، وشهادة إتمام الكورس. على كل شهادة رقم وكود QR يتأكد منه أي شخص في [[صفحة التحقق|https://dabeideutsch.com/verify/]].", "After each level you take a full exam. When you pass you get two certificates in your name: one with your scores and one for the course. Each has a number and QR code that anyone can check on the [[verification page|https://dabeideutsch.com/verify/]].", "Nach jedem Niveau machst du eine vollständige Prüfung. Wenn du bestehst, bekommst du zwei Zertifikate auf deinen Namen: eins mit Punkten und eins für den Kurs. Nummer und QR-Code kann jeder auf der [[Prüfseite|https://dabeideutsch.com/verify/]] kontrollieren.")),
        ("img", D / f"img/cert-{c}-course.webp", T("نموذج شهادة إتمام الكورس", "Sample course certificate", "Muster: Kurszertifikat"), 88), ("img", D / f"img/cert-{c}-exam.webp", T("نموذج شهادة الامتحان بالدرجات", "Sample exam certificate with scores", "Muster: Prüfungszertifikat mit Punkten"), 100),
        ("note", T("شهادة dabei Deutsch تثبت أنك أتممت الكورس ونجحت في امتحانه. للسفارة أو الجامعة تحتاج غالبًا شهادة رسمية من جوته أو telc أو ÖSD، ونحن نجهّزك لها بنماذج بنفس الشكل.", "The dabei Deutsch certificate proves that you completed the course and passed its exam. Embassies and universities usually ask for an official Goethe, telc or ÖSD certificate; our practice in the same format prepares you for it.", "Das Zertifikat von dabei Deutsch bestätigt den Kursabschluss und die bestandene Prüfung. Botschaften und Hochschulen verlangen meist ein offizielles Zertifikat von Goethe, telc oder ÖSD – darauf bereiten dich Übungen im gleichen Format vor."))]
    return b
def finish(T, live_):
    return [("h1", T("تابع نفسك", "Track yourself", "Behalte den Überblick"), True), ("table", [T("الشهر", "Month", "Monat"), T("أيام المذاكرة", "Study days", "Lerntage"), T("دروس أنهيتها", "Lessons done", "Fertige Lektionen"), T("أعلى درجة", "Best score", "Beste Note"), T("ما أريد تحسينه", "To improve", "Das übe ich noch")], [[str(n), "", "", "", ""] for n in range(1, 13 if live_ == 12 else 5)], [2, 3, 3, 3, 6]),
        ("note", T("**لا تنتظر أن تصبح جاهزًا لتبدأ الكلام. ابدأ الكلام حتى تصبح جاهزًا.** افتح الأسبوع الأول الآن، ونراك في الدرس.", "**Do not wait until you are ready to speak. Speak until you are ready.** Open week 1 now. See you in class.", "**Warte nicht, bis du bereit bist zu sprechen. Sprich, bis du bereit bist.** Öffne jetzt Woche 1. Bis gleich!") + f" [[dabeideutsch.com/app|{APP}#learn]]")]
def intro(T, pid, lvs, cover, why, path, live_, extra=()):
    p = CFG.get(pid); ft = p["features"] if p else None
    b = [("cover", cover), ("h1", T("هدفنا والنتيجة", "Our goal and your result", "Unser Ziel und dein Ergebnis")), ("p", why), ("h2", T("ماذا ستقدر أن تفعل", "What you will be able to do", "Was du danach kannst")), ("ul", [f"**{l}** · " + T(*CAN[l]) if T.l != "mix" else f"**{l}** · {CAN[l][0]}\n{CAN[l][1]}" for l in lvs])] if lvs else [("cover", cover), ("h1", T("هدفنا والنتيجة", "Our goal and your result", "Unser Ziel und dein Ergebnis")), ("p", why)]
    if ft:
        n = len(ft["ar"]); same = len({len(ft[l]) for l in ("ar", "en", "de")}) == 1
        b += [("h2", T("ما تشمله باقتك", "What your package includes", "Das ist in deinem Paket"))] + [("ul", [T(ft["ar"][i], ft["en"][i], ft["de"][i]) for i in range(n)] if same else ft["ar" if T.l in ("ar", "mix") else T.l])]
    b += [("h1", T("خريطة الطريق", "The road map", "Dein Fahrplan")), ("table", *path)] + list(extra)
    return b + (daily(T, live_) if live_ is not None else [])
def lvl_rows(T, plan):
    """road map rows: (weeks label, level, gate)"""
    H = [T("متى", "When", "Wann"), T("المرحلة", "Stage", "Etappe"), T("المطلوب للعبور", "What opens the next stage", "Das öffnet die nächste Etappe")]
    return H, [[T(*a), T(*b), T(*c)] for a, b, c in plan], [3, 7, 7]
def stage(lv, a, b): return ((f"الأسابيع {a}–{b}", f"Weeks {a}–{b}", f"Wochen {a}–{b}"), (f"**{lv}** · {CAN[lv][0]}", f"**{lv}** · {CAN[lv][1]}", f"**{lv}** · {CAN[lv][2]}"), ("3 اختبارات دورية + امتحان المستوى + شهادة", "3 progress tests + level exam + certificate", "3 Zwischentests + Niveauprüfung + Zertifikat"))
PH = {"A1": "learn/img/gen/s-a1-vorstellen.webp", "A2": "learn/img/gen/a2-freunde.webp", "B1": "learn/img/gen/b1-w1.webp", "B2": "learn/img/gen/s-b2-verhandlung.webp", "C1": "learn/img/gen/s-c1-vortrag.webp"}
NW = {"A1": 8, "A2": 12, "B1": 12, "B2": 12, "C1": 12}
cnt = lambda lvs, k: sum(1 for l in lvs for w in COURSE[l] for i in w["items"] if i["k"] == k)
def facts(T, lvs, wk, s): return [(str(wk), T("أسبوعًا" if wk > 10 else "أسابيع", "weeks", "Wochen")), (str(sum(1 for l in lvs for w in COURSE[l] for i in w["items"])), T("درسًا وتدريبًا", "lessons and tasks", "Lektionen und Übungen")), (str(sum(len(TOC.get(l, [])) or 12 for l in lvs)), T("فصل كتاب", "book chapters", "Buchkapitel")), ((str(s), T("جلسة مباشرة" if s > 10 else "جلسات مباشرة", "live sessions", "Live-Termine")) if s else (str(len(lvs) * 2), T("شهادة باسمك" if len(lvs) > 5 else "شهادتان باسمك" if len(lvs) == 1 else "شهادات باسمك", "certificates", "Zertifikate")))]
BADGE = lambda T: T("خطة الطريق الكاملة", "The complete milestone plan", "Der komplette Meilensteinplan")

def p_level(T, lv, pro=False):
    n = NW[lv]; s = 12 if pro else 0; days = study_days(T, lv)
    why = T(f"في {n} أسبوعًا تنتقل إلى مستوى {lv} خطوة بخطوة: خمسة أيام في الأسبوع، من ساعة إلى ساعة ونصف في اليوم، وكل يوم مهامه وروابطه جاهزة." if n > 10 else f"في {n} أسابيع تبدأ من الصفر وتصل إلى A1 خطوة بخطوة: خمسة أيام في الأسبوع، من ساعة إلى ساعة ونصف في اليوم، وكل يوم مهامه وروابطه جاهزة.", f"In {n} weeks you reach {lv} step by step: five days a week, 60 to 90 minutes a day, with every day's tasks and links ready.", f"In {n} Wochen erreichst du {lv} Schritt für Schritt: fünf Tage pro Woche, 60 bis 90 Minuten am Tag, mit fertigen Aufgaben und Links für jeden Tag.")
    if pro: why = T(why.split("\n")[0] + " ومعك مدرّبك الخاص في كل خطوة." if T.l in ("ar", "mix") else "", "%s Your personal trainer is with you all the way." % why.split("\n")[-1], why + " Deine persönliche Betreuung begleitet dich.")
    third = [round(n / 3), round(2 * n / 3), n]
    path = lvl_rows(T, [((f"الأسابيع {a}–{b}",) + (f"Weeks {a}–{b}", f"Wochen {a}–{b}"), tuple(" ".join(GOAL[lv, w][j].rstrip(".") + (("؛" if j == 0 else ";") if w != ws[-1] else ".") for w in ws) for j in range(3)), g) for (a, b, g) in ((1, third[0], ("الاختبار الدوري 1", "Progress test 1", "Zwischentest 1")), (third[0] + 1, third[1], ("الاختبار الدوري 2", "Progress test 2", "Zwischentest 2")), (third[1] + 1, n, (f"الاختبار الدوري 3 + امتحان {lv} + شهادتك", f"Progress test 3 + {lv} exam + certificate", f"Zwischentest 3 + Prüfung {lv} + Zertifikat"))) for ws in [list(range(a, b + 1))]])
    nm = f"Pro + Trainer · {lv}" if pro else CFG[lv.lower()]["name"]
    if isinstance(nm, dict): nm = nm["ar"]
    acc = 60 if lv == "A1" and not pro else 90; left = acc // 7 - n
    end = [("h2", T("بعد الأسبوع الأخير", "After the last week", "Nach der letzten Woche")), ("p", T(f"مدة الوصول {acc} يومًا، فالخطة تترك لك وقتًا للمراجعة: أعد الدروس التي حصلت فيها على أقل من 90%، ثم خذ الامتحان التجريبي مرة ثانية.", f"Your access lasts {acc} days, so there is time to review: repeat every lesson below 90 %, then take the mock exam again.", f"Dein Zugang gilt {acc} Tage – Zeit zum Wiederholen: Lektionen unter 90 % noch einmal machen, dann die Probeprüfung erneut."))]
    return intro(T, "pro" if pro else lv.lower(), [lv], {"img": PH[lv], "badge": BADGE(T), "title": nm, "sub": T(*CAN[lv]), "facts": facts(T, [lv], n, s)}, why, path, 4 if pro else 0, end) + weeks(T, days, 5, s) + certs(T, [lv]) + finish(T, 0)

def career(T, total, nos, s0, stot):
    out = []; X = [
      (("تدريب الامتحان الرسمي", "Official exam training", "Training für die offizielle Prüfung"), ("🎯 أعرف شكل امتحان B1 الرسمي وأتدرّب عليه بالوقت.", "🎯 I know the official B1 exam and practise it against the clock.", "🎯 Ich kenne die offizielle B1-Prüfung und übe sie auf Zeit."), "learn/img/gen/b1-w8.webp",
        [R(T, 0, ("شكل الامتحان", "Exam format", "Prüfungsformat"), A(T, "تدريبات الامتحان B1", "B1 exam practice", "Prüfungstraining B1", "prep/B1")), R(T, 1, ("قراءة بالوقت", "Timed reading", "Lesen auf Zeit"), A(T, "4 نصوص قراءة", "4 reading texts", "4 Lesetexte", "read/B1")), R(T, 2, ("استماع بالوقت", "Timed listening", "Hören auf Zeit"), A(T, "5 تدريبات استماع", "5 listening tasks", "5 Hörübungen", "hear/B1")), R(T, 3, ("كتابة", "Writing", "Schreiben"), A(T, "رسالتان في 60 دقيقة", "2 texts in 60 minutes", "2 Texte in 60 Minuten", "write/B1")), R(T, 4, ("محاكاة كاملة", "Full simulation", "Komplette Simulation"), A(T, "الامتحان التجريبي الكامل", "Full mock exam", "Komplette Probeprüfung", "prep/B1/mock"))], ("📈 60% أو أكثر في كل جزء من الامتحان التجريبي.", "📈 60 % or more in every part of the mock exam.", "📈 Mindestens 60 % in jedem Teil der Probeprüfung.")),
      (("السيرة الذاتية وخطاب الدافع", "CV and cover letter", "Lebenslauf und Anschreiben"), ("🎯 أكتب سيرتي الذاتية وخطاب الدافع بالألمانية.", "🎯 I write my CV and cover letter in German.", "🎯 Ich schreibe Lebenslauf und Anschreiben auf Deutsch."), "learn/img/gen/bf-bewerbung.webp",
        [R(T, 0, ("كلمات التقديم", "Application words", "Bewerbungswörter"), A(T, "ألماني للعمل: التقديم", "Workplace German: applying", "Deutsch im Beruf: Bewerbung", "beruf/bewerbung")), R(T, 1, ("السيرة الذاتية", "CV", "Lebenslauf"), ("اكتب سيرتك في صفحة واحدة: بياناتك، الدراسة، الخبرة، اللغات.", "Write a one-page CV: details, education, experience, languages.", "Eine Seite Lebenslauf: Daten, Ausbildung, Erfahrung, Sprachen.")), R(T, 2, ("خطاب الدافع", "Cover letter", "Anschreiben"), ("اكتب لماذا هذه المهنة ولماذا أنت، في 150 إلى 200 كلمة.", "Why this job and why you, in 150 to 200 words.", "Warum dieser Beruf und warum du, in 150 bis 200 Wörtern.")), R(T, 3, ("مراجعة", "Review", "Korrektur"), ("أرسل الملفين لمدرّبك وصحّح ملاحظاته.", "Send both to your trainer and apply the corrections.", "Beides an die Betreuung schicken und Korrekturen einarbeiten.")), R(T, 4, ("مجالك", "Your field", "Dein Berufsfeld"), A(T, "حوارات وكلمات مجالك", "Dialogues and words of your field", "Dialoge und Wörter deines Fachs", "beruf"))], ("✅ سيرة ذاتية وخطاب جاهزان للإرسال.", "✅ CV and letter ready to send.", "✅ Lebenslauf und Anschreiben sind versandfertig.")),
      (("مقابلة العمل والسفارة", "Job and embassy interview", "Vorstellungsgespräch und Botschaft"), ("🎯 أجيب عن أسئلة المقابلة بثقة وبصوتي.", "🎯 I answer interview questions with confidence, out loud.", "🎯 Ich beantworte Fragen im Gespräch sicher und laut."), "learn/img/gen/b-bw-gespraech.webp",
        [R(T, n, m, A(T, *t)) for n, m, t in ((0, ("مقابلة الأوسبيلدونج", "Ausbildung interview", "Ausbildungsgespräch"), ("ابدأ المحاكي", "Start the simulator", "Simulator starten", "interview/ausbildung")), (1, ("تحسين الإجابات", "Better answers", "Antworten verbessern"), ("راجع التقييم وأعد المقابلة", "Read the feedback and repeat", "Feedback lesen und wiederholen", "interview/ausbildung")), (2, ("مقابلة السفارة", "Embassy interview", "Botschaftsgespräch"), ("محاكي الفيزا", "Visa simulator", "Visum-Simulator", "interview/visum")), (3, ("خدمة العملاء", "Customer service", "Kundenservice"), ("مقابلة وظيفة", "Job interview", "Jobinterview", "interview/callcenter")), (4, ("بروفة أخيرة", "Final rehearsal", "Generalprobe"), ("مقابلة كاملة بلا توقف", "A full interview without a break", "Ein ganzes Gespräch ohne Pause", "interview")))], ("✅ ثلاث مقابلات كاملة في المحاكي.", "✅ Three full interviews in the simulator.", "✅ Drei vollständige Gespräche im Simulator.")),
      (("الأوراق والخطوة التالية", "Papers and next step", "Unterlagen und nächster Schritt"), ("🎯 أعرف خطواتي وأوراقي القادمة.", "🎯 I know my next steps and papers.", "🎯 Ich kenne meine nächsten Schritte und Unterlagen."), "learn/img/gen/bf-visum.webp",
        [R(T, 0, ("دليل ألمانيا", "Germany guide", "Deutschland-Guide"), A(T, "خطوات السفر والأوراق", "Steps and paperwork", "Schritte und Unterlagen", "germany")), R(T, 1, ("في المكاتب", "At offices", "Auf dem Amt"), A(T, "ألماني للفيزا والمكاتب", "German for visa and offices", "Deutsch für Visum und Ämter", "beruf/visum")), R(T, 2, ("مراجعة", "Review", "Wiederholung"), A(T, "أعد أضعف 3 قواعد عندك", "Repeat your 3 weakest grammar topics", "Die 3 schwächsten Grammatikthemen wiederholen", "gram/B1")), R(T, 3, ("كلام حر", "Free talk", "Freies Sprechen"), ("تكلّم 5 دقائق عن خطتك في ألمانيا وسجّل صوتك.", "Talk for 5 minutes about your plan for Germany and record it.", "Fünf Minuten über deinen Plan für Deutschland sprechen und aufnehmen.")), R(T, 4, ("احتفال", "Celebrate", "Feiern"), A(T, "حمّل شهاداتك", "Download your certificates", "Zertifikate herunterladen", "certs"))], ("🏆 شهاداتك وأوراقك جاهزة.", "🏆 Certificates and papers are ready.", "🏆 Zertifikate und Unterlagen sind bereit."))]
    for n, i in enumerate(nos):
        t, g, im, rows, ms = X[n]; rows = list(rows)
        if s0 + n <= stot: rows.append(live(T, s0 + n, stot, T("مع المدرّب: مراجعة عمل الأسبوع والتدريب بصوت عالٍ.", "With the trainer: review of the week and practice out loud.", "Mit der Betreuung: Wochenarbeit besprechen und laut üben.")))
        out.append(custom_week(T, i, total, T(*t), T(*g), im, rows + [rest(T)], T(*ms)))
    return out

def p_ziel(T):
    lvs = LV[:3]; days = [d for l in lvs for d in study_days(T, l)]
    path = lvl_rows(T, [stage("A1", 1, 8), stage("A2", 9, 20), stage("B1", 21, 32), (("الأسابيع 33–36", "Weeks 33–36", "Wochen 33–36"), ("**امتحان ومقابلة وأوراق**", "**Exam, interview, papers**", "**Prüfung, Gespräch, Unterlagen**"), ("سيرة ذاتية + 3 مقابلات في المحاكي", "CV + 3 simulator interviews", "Lebenslauf + 3 Simulator-Gespräche"))])
    why = T("من الصفر إلى B1 ثم إلى باب ألمانيا: 32 أسبوعًا للغة، ثم 4 أسابيع للامتحان الرسمي والسيرة الذاتية والمقابلات والأوراق، مع مدرّبك وجلسة كل أسبوع.", "From zero to B1 and on to Germany's door: 32 weeks of language, then 4 weeks for the official exam, CV, interviews and papers, with your trainer and a session every week.", "Von null bis B1 und weiter bis vor Deutschlands Tür: 32 Wochen Sprache, dann 4 Wochen für offizielle Prüfung, Lebenslauf, Gespräche und Unterlagen – mit Betreuung und einem Termin pro Woche.")
    return intro(T, "ziel", lvs, {"img": "learn/img/gen/bf-visum.webp", "badge": BADGE(T), "title": "Ziel Deutschland · A1 → B1", "sub": T("9 أشهر من أول كلمة إلى مقابلة العمل", "9 months from the first word to the job interview", "9 Monate vom ersten Wort bis zum Vorstellungsgespräch"), "facts": facts(T, lvs, 36, 36)}, why, path, 12) + weeks(T, days, 5, 32, stot=36, total=36) + career(T, 36, [33, 34, 35, 36], 33, 36) + certs(T, lvs) + finish(T, 12)

def p_komplett(T):
    days = [d for l in LV for d in study_days(T, l)]; k = 6; n = math.ceil(len(days) / k); tot = n + 4
    b, c = [], 0
    for l in LV: a = c // k + 1; c += NW[l] * 5; b.append(stage(l, a, math.ceil(c / k)))
    path = lvl_rows(T, b + [((f"الأسابيع {n + 1}–{tot}", f"Weeks {n + 1}–{tot}", f"Wochen {n + 1}–{tot}"), ("**الجاهزية الكاملة**: امتحان رسمي ومقابلات وأوراق", "**Full readiness**: official exam, interviews, papers", "**Startklar**: offizielle Prüfung, Gespräche, Unterlagen"), ("مقابلات المحاكي + سيرة ذاتية", "Simulator interviews + CV", "Simulator-Gespräche + Lebenslauf"))])
    why = T("هذه هي الرحلة كلها في سنة واحدة: خمسة مستويات من A1 إلى C1. الإيقاع هنا أسرع: 6 أيام في الأسبوع، ومن بداية B2 يسير معك مسار Train to Hire للعمل. الخطة طموحة وتحتاج التزامًا يوميًا من ساعة ونصف إلى ساعتين. إذا احتجت وقتًا أطول لمستوى، خذه ثم أكمل من حيث توقفت.", "The whole journey in one year: five levels from A1 to C1. The pace is faster here: 6 days a week, and from B2 the Train to Hire career track runs alongside. It is ambitious and takes 90 to 120 minutes every study day. If a level needs more time, take it and carry on from there.", "Die ganze Reise in einem Jahr: fünf Niveaus von A1 bis C1. Das Tempo ist höher: 6 Tage pro Woche, ab B2 läuft der Berufsweg Train to Hire mit. Der Plan ist ehrgeizig und braucht 90 bis 120 Minuten an jedem Lerntag. Wenn ein Niveau mehr Zeit braucht, nimm sie dir und mach dort weiter.")
    extra = [("h2", T("مع باقتك أيضًا", "Also in your package", "Auch in deinem Paket")), ("ul", [T("**Train to Hire**: 24 وحدة خدمة عملاء من B1 إلى C1.", "**Train to Hire**: 24 customer-service units from B1 to C1.", "**Train to Hire**: 24 Einheiten Kundenservice von B1 bis C1.") + f" [[{T.j('افتح', 'Open', 'Öffnen')}|{APP}#hire]]", T("**كورس الأطفال** لعائلتك: 24 وحدة.", "**The kids' course** for your family: 24 units.", "**Der Kinderkurs** für deine Familie: 24 Einheiten.") + f" [[{T.j('افتح', 'Open', 'Öffnen')}|{APP}#kids]]", T("**الألعاب**: بعد مهمة اليوم، مكافأة تتعلم بها.", "**The games**: after today's task, a reward that teaches.", "**Die Spiele**: nach der Tagesaufgabe eine Belohnung, die lehrt.") + f" [[{T.j('افتح', 'Open', 'Öffnen')}|https://dabeideutsch.com/arcade/]]"])]
    return intro(T, "komplett", LV, {"img": "learn/img/gen/s-c1-vortrag.webp", "badge": BADGE(T), "title": "Komplett · A1 → C1", "sub": T("12 شهرًا من الصفر إلى الاحتراف", "12 months from zero to professional German", "12 Monate von null bis zum professionellen Deutsch"), "facts": facts(T, LV, tot, 48)}, why, path, 12, extra) + weeks(T, days, k, n, hire=True, stot=48, total=tot) + career(T, tot, list(range(n + 1, tot + 1)), n + 1, 48) + certs(T, LV) + finish(T, 12)

def p_exam(T, lv):
    E = J(L / "exams.json")["levels"][lv]; it = lambda k: [i for w in COURSE[lv] for i in w["items"] if i["k"] == k]
    rd, hr, wr, sp, gr = it("read"), it("hear"), it("write"), it("speak"), it("gram"); tk = lambda *x: [task(T, lv, i) for i in x]
    F = [(("التشخيص وشكل الامتحان", "Diagnosis and exam format", "Diagnose und Prüfungsformat"), ("🎯 أعرف نقاط قوتي وضعفي في كل جزء.", "🎯 I know my strengths and gaps in every part.", "🎯 Ich kenne meine Stärken und Lücken in jedem Teil."), [[A(T, "اقرأ شكل الامتحان والنصائح", "Read the exam format and tips", "Prüfungsformat und Tipps lesen", f"prep/{lv}")] + tk(it("test")[0]), tk(gr[0], rd[0]), tk(hr[0], hr[1]), tk(wr[0]), tk(sp[0], gr[1])], ("📈 درجة أول اختبار مكتوبة عندي.", "📈 My first test score is written down.", "📈 Mein erstes Testergebnis ist notiert.")),
         (("القراءة", "Reading", "Lesen"), ("🎯 أجد الإجابة بسرعة وأنهي الجزء في وقته.", "🎯 I find answers fast and finish on time.", "🎯 Ich finde Antworten schnell und werde rechtzeitig fertig."), [tk(rd[1], rd[2]), tk(rd[3], gr[2]), tk(rd[4], rd[5]), tk(rd[6], gr[3]), tk(rd[7], wr[1])], ("✅ 6 نصوص بدرجة 80% أو أكثر.", "✅ 6 texts at 80 % or more.", "✅ 6 Texte mit mindestens 80 %.")),
         (("الاستماع", "Listening", "Hören"), ("🎯 أفهم الفكرة من أول مرة والتفاصيل من الثانية.", "🎯 I get the idea the first time and the details the second.", "🎯 Ich verstehe beim ersten Hören das Thema, beim zweiten die Details."), [tk(hr[2], hr[3]), tk(hr[4], gr[4]), tk(hr[5], hr[6]), tk(hr[7], gr[5]), tk(it("test")[1])], ("📈 الاختبار الثاني أعلى من الأول.", "📈 Test 2 better than test 1.", "📈 Test 2 besser als Test 1.")),
         (("الكتابة", "Writing", "Schreiben"), ("🎯 أكتب كل النقاط بالترتيب وفي الوقت.", "🎯 I cover every point, in order and on time.", "🎯 Ich bearbeite alle Punkte geordnet und in der Zeit."), [tk(wr[2]), tk(wr[3]), tk(wr[4], gr[6]), tk(wr[5]), tk(wr[6], gr[7])], ("✅ 5 نصوص مصححة وأخطائي مكتوبة في قائمة.", "✅ 5 marked texts and a list of my mistakes.", "✅ 5 korrigierte Texte und eine Liste meiner Fehler.")),
         (("الكلام", "Speaking", "Sprechen"), ("🎯 أقدّم موضوعًا وأناقش وأتفق مع شريك.", "🎯 I present, discuss and agree with a partner.", "🎯 Ich präsentiere, diskutiere und einige mich mit jemandem."), [tk(sp[1]), tk(sp[2], sp[3]), tk(sp[4]), tk(sp[5], sp[6]), tk(it("test")[2])], ("✅ 6 تسجيلات صوتية مصححة.", "✅ 6 recordings with feedback.", "✅ 6 Aufnahmen mit Feedback.")),
         (("الأسبوع الأخير: محاكاة كاملة", "Final week: full simulation", "Letzte Woche: volle Simulation"), ("🎯 أدخل الامتحان وأنا أعرف كل خطوة.", "🎯 I walk into the exam knowing every step.", "🎯 Ich gehe in die Prüfung und kenne jeden Schritt."), [[f"**{T.j('امتحان تجريبي كامل', 'Full mock exam', 'Komplette Probeprüfung')}** · " + A(T, "ابدأ بالوقت", "Start, timed", "Auf Zeit starten", f"prep/{lv}/mock")], [T("راجع كل خطأ من الامتحان التجريبي.", "Go through every mistake of the mock.", "Jeden Fehler der Probeprüfung durchgehen.")], tk(rd[8], hr[8]), tk(wr[7]), [T("راحة ونوم مبكر. جهّز بطاقة الهوية وقلمين.", "Rest and sleep early. Prepare your ID and two pens.", "Ausruhen und früh schlafen. Ausweis und zwei Stifte bereitlegen.")]], ("🏆 جاهز للامتحان الرسمي.", "🏆 Ready for the official exam.", "🏆 Bereit für die offizielle Prüfung."))]
    ws = []; sess = {2: 1, 4: 2, 5: 3, 6: 4}; im = ["b1-w8", "b1-w10", "l-b1-nachrichten", "b1-w6", "s-b2-verhandlung", "b1-w1"]
    for n, (t, g, d, m) in enumerate(F, 1):
        rows = [{"d": T(*DN[i]), "m": T("60–75 د", "60–75 min", "60–75 Min."), "t": x} for i, x in enumerate(d)]
        if n in sess: rows.append(live(T, sess[n], 4, T("محاكاة شفهية وتصحيح مع المدرّب حسب نقاط ضعفك.", "Oral simulation and correction with the trainer, on your weak points.", "Mündliche Simulation und Korrektur mit der Betreuung zu deinen Schwächen.")))
        ws.append(custom_week(T, n, 6, T(*t), T(*g), f"learn/img/gen/{im[n - 1]}.webp", rows + [rest(T)], T(*m)))
    parts = [("h1", T("شكل الامتحان ونصيحة لكل جزء", "Exam format with a tip for each part", "Prüfungsformat mit Tipps"), True), ("p", f"{{{{{E['exam']}}}}}"), ("table", [T("الجزء", "Part", "Teil"), T("الوقت", "Time", "Zeit"), T("النصيحة", "Tip", "Tipp")], [["{{" + x["m"] + "}}", f"{x['min']} {MIN(T)}", T(x["tip"]["ar"], x["tip"]["en"], x["tip"].get("de", x["tip"]["en"]))] for x in E["parts"]], [3, 2, 10]), ("ul", [f"[[{o['t']}|{o['u']}]]" for o in E["official"]])]
    path = lvl_rows(T, [((f"الأسبوع {n}", f"Week {n}", f"Woche {n}"), f[0], f[3]) for n, f in enumerate(F, 1)])
    why = T(f"ستة أسابيع مركّزة تجهّزك لامتحان {lv} الرسمي: نتعرف على نقاط ضعفك، نتدرّب على كل جزء وحده، ثم نحاكي الامتحان كاملًا. رسوم الامتحان الرسمي غير مشمولة.", f"Six focused weeks for the official {lv} exam: we find your gaps, train each part on its own and then simulate the whole exam. Official exam fees are not included.", f"Sechs konzentrierte Wochen für die offizielle {lv}-Prüfung: Lücken finden, jeden Teil einzeln trainieren, dann die ganze Prüfung simulieren. Die Gebühren der offiziellen Prüfung sind nicht enthalten.")
    return intro(T, "exam", [lv], {"img": "learn/img/gen/b1-w8.webp", "badge": BADGE(T), "title": f"Prüfungstraining {lv}", "sub": T("6 أسابيع حتى تدخل الامتحان بثقة", "6 weeks to walk in with confidence", "6 Wochen bis zur sicheren Prüfung"), "facts": [("6", T("أسابيع", "weeks", "Wochen")), ("4", T("جلسات مباشرة", "live sessions", "Live-Termine")), ("4", T("اختبارات بالوقت", "timed tests", "Tests auf Zeit")), ("60%", T("المطلوب للنجاح", "pass mark", "zum Bestehen"))]}, why, path, 4, parts) + ws + finish(T, 0)

def p_club(T):
    TOP = [("التعارف وحياتي", "Getting to know each other", "Kennenlernen und mein Leben"), ("الأكل والتسوق والخدمة", "Food, shopping and service", "Essen, Einkaufen, Service"), ("العمل والدراسة", "Work and study", "Arbeit und Studium"), ("الرأي والمستقبل", "Opinions and the future", "Meinungen und Zukunft")]
    ws = []
    for n, t in enumerate(TOP, 1):
        sp = lambda lv, m: next((f"**{lv}** · [[{x['title']}|{url(['speak', lv, x['id']])}]]" for q, x in enumerate([v for (k, l, _), v in IDX.items() if k == "speak" and l == lv]) if q == m), "")
        rows = [R(T, 0, ("جهّز الكلمات", "Prepare words", "Wörter vorbereiten"), warm(T), (f"اكتب 10 كلمات عن موضوع «{t[0]}».", f"Write 10 words about “{t[1]}”.", f"Zehn Wörter zum Thema „{t[2]}“ notieren.")),
            R(T, 1, ("شاهد واسمع", "Watch and listen", "Sehen und hören"), A(T, "فيديو في مستواك", "A video at your level", "Ein Video auf deinem Niveau", "watch")), R(T, 2, ("موقف حسب مستواك", "A situation at your level", "Situation auf deinem Niveau"), *[sp(l, n - 1) for l in LV]),
            R(T, 3, ("سجّل صوتك", "Record yourself", "Aufnehmen"), ("كرّر نفس الموقف بدون قراءة، وسجّل دقيقة واحدة.", "Repeat the situation without reading and record one minute.", "Die Situation ohne Ablesen wiederholen und eine Minute aufnehmen.")), R(T, 4, ("جهّز أسئلتك", "Your questions", "Deine Fragen"), ("اكتب 3 أسئلة ستسألها في الجلسة.", "Write 3 questions to ask in the session.", "Drei Fragen für die Runde aufschreiben.")),
            live(T, n, 4, T(f"محادثة جماعية: {t[0]}. الهدف أن تتكلم 5 دقائق على الأقل.", f"Group talk: {t[1]}. Aim to speak for at least 5 minutes.", f"Gesprächsrunde: {t[2]}. Ziel: mindestens 5 Minuten selbst sprechen.")), rest(T)]
        ws.append(custom_week(T, n, 4, T.j(*t), T(f"🎯 أتكلم 5 دقائق عن «{t[0]}».", f"🎯 I speak for 5 minutes about “{t[1]}”.", f"🎯 Ich spreche fünf Minuten über „{t[2]}“."), "learn/img/gen/" + ["a2-freunde", "l-a1-markt", "l-b1-teambesprechung", "h-b2-homeoffice"][n - 1] + ".webp", rows, T("✅ كتبت أهم 3 تصحيحات من الجلسة واستخدمتها في جملة.", "✅ I wrote down the 3 key corrections and used each in a sentence.", "✅ Ich habe die 3 wichtigsten Korrekturen notiert und in Sätzen benutzt.")))
    path = lvl_rows(T, [((f"الأسبوع {n}", f"Week {n}", f"Woche {n}"), t, ("جلسة + 3 تصحيحات", "Session + 3 corrections", "Runde + 3 Korrekturen")) for n, t in enumerate(TOP, 1)])
    return intro(T, "club", [], {"img": "learn/img/gen/a2-freunde.webp", "badge": BADGE(T), "title": "Speaking Club", "sub": T("شهر واحد تكسر فيه حاجز الكلام", "One month to break the speaking barrier", "Ein Monat, der die Zunge löst"), "facts": [("4", T("جلسات جماعية", "group sessions", "Gesprächsrunden")), ("20", T("دقيقة تحضير يوميًا", "min prep a day", "Min. Vorbereitung täglich")), ("4", T("مواضيع", "topics", "Themen")), ("30", T("يومًا", "days", "Tage"))]}, T("هدف واحد: أن تتكلم. كل أسبوع موضوع، تحضير قصير كل يوم، ثم جلسة جماعية تتكلم فيها وتأخذ تصحيحًا واضحًا.", "One goal: to speak. Every week has a topic, short daily preparation and a group session with clear corrections.", "Ein Ziel: sprechen. Jede Woche ein Thema, täglich kurze Vorbereitung und eine Gesprächsrunde mit klaren Korrekturen."), path, 4) + ws + finish(T, 0)

def p_private(T):
    LS = [("التشخيص والخطة", "Diagnosis and plan", "Diagnose und Plan"), ("أساس قوي: القواعد التي تعطلك", "Foundation: the grammar that slows you down", "Basis: Grammatik, die dich bremst"), ("النطق والطلاقة", "Pronunciation and fluency", "Aussprache und Flüssigkeit"), ("موقف حقيقي 1", "Real situation 1", "Echte Situation 1"), ("مراجعة منتصف الطريق", "Halfway review", "Halbzeit-Check"), ("الكتابة لهدفك", "Writing for your goal", "Schreiben für dein Ziel"), ("موقف حقيقي 2", "Real situation 2", "Echte Situation 2"), ("تحت الضغط: أسئلة سريعة", "Under pressure: quick questions", "Unter Druck: schnelle Fragen"), ("بروفة كاملة", "Full rehearsal", "Generalprobe"), ("التقييم والخطوة التالية", "Assessment and next step", "Auswertung und nächster Schritt")]
    G = [(("العمل", "Work", "Beruf"), "beruf"), (("المقابلة", "Interview", "Vorstellungsgespräch"), "interview"), (("الامتحان", "Exam", "Prüfung"), "prep"), (("الدراسة", "Study", "Studium"), "read"), (("الحياة اليومية", "Daily life", "Alltag"), "speak")]
    ws = [custom_week(T, n, 10, T.j(f"الحصة {n}", f"Lesson {n}", f"Stunde {n}"), T(*("🎯 " + x for x in t)), "learn/img/gen/" + ["b-bw-gespraech", "b1-w8", "s-a1-vorstellen", "l-b1-vorstellung", "l-b2-mitarbeitergespraech", "b2-w6", "s-b2-verhandlung", "l-b1-teambesprechung", "s-c1-vortrag", "b1-w1"][n - 1] + ".webp",
        [R(T, 0, ("قبل الحصة", "Before", "Vorher"), warm(T), ("راجع تصحيحات الحصة السابقة." if n > 1 else "اكتب هدفك في جملتين وأرسله للمدرّب.", "Review the last corrections." if n > 1 else "Write your goal in two sentences and send it to your trainer.", "Korrekturen der letzten Stunde ansehen." if n > 1 else "Dein Ziel in zwei Sätzen an die Betreuung schicken.")), R(T, 1, ("تحضير الموضوع", "Prepare", "Vorbereiten"), *[A(T, *g, h) for g, h in G]), live(T, n, 10, T(f"45 دقيقة: {t[0]}.", f"45 minutes: {t[1]}.", f"45 Minuten: {t[2]}."), 2), R(T, 3, ("بعد الحصة", "After", "Danach"), ("اكتب ملخصًا من 5 جمل بما تعلمته.", "Write a 5-sentence summary of what you learned.", "Fünf Sätze Zusammenfassung schreiben.")), R(T, 4, ("الواجب", "Homework", "Hausaufgabe"), A(T, "نفّذ واجب المدرّب", "Do the trainer's homework", "Hausaufgabe erledigen", "hw")), R(T, 5, ("تطبيق", "Use it", "Anwenden"), ("سجّل دقيقتين تستخدم فيهما جمل الحصة.", "Record two minutes using the lesson's phrases.", "Zwei Minuten mit den Sätzen der Stunde aufnehmen.")), rest(T)],
        T("✅ أستخدم 5 جمل جديدة من الحصة بدون ورقة.", "✅ I use 5 new phrases without notes.", "✅ Ich benutze 5 neue Sätze ohne Zettel.")) for n, t in enumerate(LS, 1)]
    path = lvl_rows(T, [((f"الحصة {n}", f"Lesson {n}", f"Stunde {n}"), t, ("واجب مصحح", "Marked homework", "Korrigierte Hausaufgabe") if n not in (1, 5, 10) else ("تقييم مكتوب من المدرّب", "Written feedback from the trainer", "Schriftliches Feedback")) for n, t in enumerate(LS, 1)])
    return intro(T, "private", [], {"img": "learn/img/gen/b-bw-gespraech.webp", "badge": BADGE(T), "title": "1:1 Privat", "sub": T("10 حصص، وكل دقيقة لهدفك أنت", "10 lessons, every minute for your goal", "10 Stunden, jede Minute für dein Ziel"), "facts": [("10", T("حصص فردية", "private lessons", "Einzelstunden")), ("45", T("دقيقة للحصة", "minutes each", "Minuten")), ("1", T("هدف واضح", "clear goal", "klares Ziel")), ("90", T("يومًا", "days", "Tage"))]}, T("هذه خطة قياسية لعشر حصص. في الحصة الأولى يغيّرها مدرّبك حسب هدفك: عمل أو دراسة أو امتحان أو مقابلة.", "This is the standard plan for ten lessons. In lesson 1 your trainer adapts it to your goal: work, study, exam or interview.", "Das ist der Standardplan für zehn Stunden. In Stunde 1 passt ihn deine Betreuung an dein Ziel an: Beruf, Studium, Prüfung oder Gespräch."), path, 4) + ws + finish(T, 0)

def p_kids(T, pro=False):
    ws = []; s = 0; tot = 26
    for n, u in enumerate(KIDS, 1):
        o = lambda st, ar, en, de: f"[[{T.j(ar, en, de)}|{APP}#kids/{u['id']}]]"; m = T.j("15–20 د", "15–20 min", "15–20 Min."); W = [x[0] for x in u["w"]]
        words = "{{" + ", ".join(W[:5]) + "}}"; words2 = "{{" + ", ".join(W[5:]) + "}}"; se = u["s"][0]
        mm = (T.j("15–20 د", "15–20 min", "15–20 Min."),) * 3
        rows = [{"d": T(*DN[0]), "m": T("كلمات بالصور", "Picture words", "Bildwörter"), "t": [o(0, "افتح الوحدة واسمع الكلمات", "Open the unit and listen to the words", "Einheit öffnen und Wörter hören") + f" · {m}", words]},
            {"d": T(*DN[1]), "m": T("فيديو + كلمات", "Video + words", "Video + Wörter"), "t": [T.j("شاهد فيديو الوحدة وغنِّ معه", "Watch the unit's video and sing along", "Video der Einheit ansehen und mitsingen"), words2]},
            {"d": T(*DN[2]), "m": T("جمل ونطق", "Sentences", "Sätze"), "t": ["{{" + se[0] + "}}" + T.g(se[1], se[2]), T.j("كرّر كل جملة بالميكروفون 3 مرات", "Say each sentence 3 times into the microphone", "Jeden Satz dreimal ins Mikrofon sprechen")]},
            {"d": T(*DN[3]), "m": T("القصة", "Story", "Geschichte"), "t": [T.j("اقرأ قصة لينا وعمر، ومثّلها مع أحد في البيت", "Read the story of Lina and Omar and act it out at home", "Die Geschichte von Lina und Omar lesen und nachspielen")]},
            {"d": T(*DN[4]), "m": T("ألعاب + كتاب", "Games + book", "Spiele + Buch"), "t": [T.j("العب ألعاب الوحدة واجمع النجوم", "Play the unit's games and collect the stars", "Spiele der Einheit spielen und Sterne sammeln"), f"**{T.j('كتاب PDF', 'PDF book', 'PDF-Buch')} {u['lv']}** · " + T.j(f"صفحات وحدة {u['t']['ar']}", f"pages of “{u['t']['en']}”", f"Seiten „{u['t']['de']}“")]}]
        rows.append({"d": T("مهمة العائلة", "Family task", "Familienaufgabe"), "m": T("مع الأهل", "with parents", "mit den Eltern"), "t": [T(u["m"]["ar"], u["m"]["en"], u["m"]["de"])]})
        if pro and n % 2 == 0: s += 1; rows.append(live(T, s, 12, T("لعب ومحادثة قصيرة مع المدرّب عن الوحدتين الأخيرتين.", "Games and a short chat with the trainer about the last two units.", "Spiele und ein kurzes Gespräch über die letzten zwei Einheiten."), 5))
        ws.append(custom_week(T, n, tot, f"{u['lv']} · {{{{{u['t']['de']}}}}}" if False else f"{u['lv']} · {u['t']['de']}" + T.g(u["t"]["ar"], u["t"]["en"]), T("🎯 أعرف 10 كلمات جديدة وأقول 3 جمل.", "🎯 I know 10 new words and say 3 sentences.", "🎯 Ich kann 10 neue Wörter und 3 Sätze sagen."), (u.get("img") or (u.get("c") or [""])[0]).lstrip("/"), rows, T("⭐ كل نجوم الوحدة معي.", "⭐ I have all the stars of the unit.", "⭐ Ich habe alle Sterne der Einheit.")))
    for n, (a, b, c, d) in enumerate((("مراجعة A1 الكبيرة", "The big A1 review", "Die große A1-Wiederholung", "A1"), ("الاحتفال: مراجعة A2 وكتاب الشهادة", "The party: A2 review and certificate page", "Das Fest: A2-Wiederholung und Urkunde", "A2")), 25):
        ws.append(custom_week(T, n, tot, d, T(f"🎯 {a}", f"🎯 {b}", f"🎯 {c}"), "learn/img/kids/k1-geburtstag.webp", [R(T, i, ("مراجعة", "Review", "Wiederholung"), T.j(f"أعد لعبة من الوحدات {q}", f"Replay a game from units {q}", f"Ein Spiel aus den Einheiten {q} wiederholen") + f" · [[{T.j('كورس الأطفال', 'Kids course', 'Kinderkurs')}|{APP}#kids]]") for i, q in enumerate(("1–3", "4–6", "7–9", "10–12") if d == "A1" else ("13–15", "16–18", "19–21", "22–24"))] + [R(T, 4, ("احتفال", "Party", "Fest"), ("اطبع صفحة الشهادة من آخر الكتاب واكتب اسمك عليها.", "Print the certificate page at the end of the book and write your name on it.", "Die Urkunde am Ende des Buches ausdrucken und deinen Namen eintragen."))], T("🏆 أحسنت! أنهيت الكتاب.", "🏆 Well done! You finished the book.", "🏆 Super gemacht! Das Buch ist geschafft.")))
    path = lvl_rows(T, [((f"الأسابيع {a}–{b}", f"Weeks {a}–{b}", f"Wochen {a}–{b}"), tuple("، ".join(x["t"]["ar"] for x in KIDS[a - 1:b]) if l == "ar" else ", ".join(x["t"][l] for x in KIDS[a - 1:b]) for l in ("ar", "en", "de")), (f"{(b - a + 1) * 10} كلمة ونجوم كل وحدة", f"{(b - a + 1) * 10} words and all stars", f"{(b - a + 1) * 10} Wörter und alle Sterne")) for a, b in ((1, 6), (7, 12), (13, 18), (19, 24))])
    par = [("h1", T("دليل ولي الأمر", "For parents", "Für Eltern"), True), ("ul", [T("**15 إلى 20 دقيقة تكفي**، خمس مرات في الأسبوع، في نفس الموعد.", "**15 to 20 minutes are enough**, five times a week, at the same time.", "**15 bis 20 Minuten genügen**, fünfmal pro Woche, zur gleichen Zeit."), T("**امدح المحاولة** ولا تصحّح كل خطأ. المنصة تعيد النطق الصحيح.", "**Praise the attempt**, do not correct every mistake. The platform repeats the right sound.", "**Lobe den Versuch**, korrigiere nicht jeden Fehler. Die Plattform spricht es richtig vor."), T("**اطبع صفحة الوحدة** من كتاب PDF كل أسبوع وعلّقها في البيت.", "**Print the unit's page** from the PDF book each week and put it up at home.", "**Drucke die Seite der Einheit** aus dem PDF-Buch und hänge sie auf."), T("**تقرير أسبوعي على بريدك**: ما أنهاه طفلك وما ينتظره.", "**A weekly report by e-mail**: what your child finished and what comes next.", "**Wochenbericht per E-Mail**: was geschafft ist und was folgt."), *([T("**المدرّب معك**: راسله من داخل المنصة في أي وقت.", "**The trainer is there**: write any time on the platform.", "**Die Betreuung ist da**: Schreib jederzeit auf der Plattform.")] if pro else [])]),
        ("table", [T("اللينك", "Link", "Link"), T("الاستخدام", "Use", "Wofür")], [[A(T, "كورس الأطفال", "Kids' course", "Kinderkurs", "kids"), T("كل الوحدات والألعاب.", "All units and games.", "Alle Einheiten und Spiele.")], [A(T, "كتبي", "My books", "Meine Bücher", "mybooks"), T("كتب PDF للتلوين والتمارين بثلاث لغات شرح.", "PDF activity books in three editions.", "PDF-Übungsbücher in drei Ausgaben.")]], [4, 9])]
    return intro(T, "kids_pro" if pro else "kids", [], {"img": "learn/img/kids/k1-hallo-c2.webp", "badge": BADGE(T), "title": "Kinder + Trainer" if pro else "Kinder A1 + A2", "sub": T("6 أشهر من اللعب والألمانية مع لينا وعمر", "6 months of play and German with Lina and Omar", "6 Monate Spielen und Deutsch mit Lina und Omar"), "facts": [("24", T("وحدة", "units", "Einheiten")), ("240", T("كلمة مصوّرة", "picture words", "Bildwörter")), ("12" if pro else "6", T("جلسة مباشرة", "live sessions", "Live-Termine") if pro else T("كتب PDF", "PDF books", "PDF-Bücher")), ("5–15", T("سنة", "years old", "Jahre"))]}, T("هدفنا أن يحب طفلك الألمانية ويستخدمها: كل أسبوع وحدة واحدة بكلمات مصوّرة وقصة وألعاب ومهمة صغيرة مع العائلة.", "We want your child to love German and use it: one unit a week with picture words, a story, games and a little family task.", "Dein Kind soll Deutsch mögen und benutzen: jede Woche eine Einheit mit Bildwörtern, Geschichte, Spielen und einer kleinen Familienaufgabe."), path, None, par) + ws

def p_hire(T):
    ws = []; U = HIRE["units"]
    ga = lambda x: (x["ar"], x.get("en") or x["de"], x["de"])
    for n, u in enumerate(U, 1):
        o = lambda st, ar, en, de: f"[[{T.j(ar, en, de)}|{APP}#hire/{u['id']}]]"; G = u["g"]
        rows = [R(T, 0, ("موقف وفيديو", "Situation + video", "Situation + Video"), o(0, "افتح الوحدة وشاهد الفيديو", "Open the unit and watch the video", "Einheit öffnen, Video ansehen") + " · 45 " + MIN(T), "{{" + ", ".join(x[0] for x in u["w"][:6]) + "}}"),
            R(T, 1, ("القواعد", "Grammar", "Grammatik"), "{{" + G["de"] + "}}" + T.g(G["ar"], G["en"]) + " · 40 " + MIN(T)), R(T, 2, ("الحوار والشادوينج", "Dialogue + shadowing", "Dialog + Shadowing"), ("اسمع المكالمة، ثم كررها جملة بجملة وسجّل صوتك.", "Listen to the call, then repeat it line by line and record yourself.", "Den Anruf hören, Satz für Satz nachsprechen und aufnehmen.")),
            R(T, 3, ("كتابة: إيميل أو تيكت", "Writing: e-mail or ticket", "Schreiben: E-Mail oder Ticket"), u["write"]["ar"] if T.l == "ar" else u["write"]["de"] if T.l != "mix" else f"{u['write']['ar']}"), R(T, 4, ("كلام + اختبار الوحدة", "Speaking + unit test", "Sprechen + Test"), u["speak"]["ar"] if T.l in ("ar", "mix") else u["speak"]["de"], ("اختبار الوحدة: 80% أو أكثر.", "Unit test: 80 % or more.", "Test der Einheit: mindestens 80 %."), )]
        gs = [x["ar"] if T.l in ("ar", "mix") else x["de"] for x in u["goal"]]
        ws.append(("week", {"no": T(f"الأسبوع {n} من 24", f"Week {n} of 24", f"Woche {n} von 24"), "lv": f"{u['lv']} · {u['t']['de']}" + T.g(u["t"]["ar"], u["t"]["en"]), "goals": ["🎯 " + x for x in gs[:3]], "img": "learn/img/gen/" + ["bf-callcenter", "b-cc-rechnung", "b-cc-kuendigung", "b-cc-stoerung", "l-b1-teambesprechung", "s-b2-verhandlung"][n % 6] + ".webp", "days": rows + [rest(T)],
            "ms": T("🏆 اختبار المرحلة: مكالمة + كتابة.", "🏆 Phase test: a call + writing.", "🏆 Phasentest: Anruf + Schreiben.") if n % 8 == 0 else T("✅ أجريت المكالمة كاملة بصوتي بدون قراءة.", "✅ I did the whole call out loud without reading.", "✅ Ich habe den ganzen Anruf frei gesprochen."), "done": (T("أنهيته يوم: ____ / ____", "Finished on: ____ / ____", "Fertig am: ____ / ____"), T("تقييمي لنفسي من 10: ____", "My score out of 10: ____", "Meine Note (1–10): ____"))}))
    P = HIRE["course"]["phases"]; EN = ("Confident on the phone: take calls, record data, orders, returns, polite requests, notes.", "Professional customer service: complaints, contracts, technical support, e-mails, applying for a job.", "Phone expert: de-escalation, sales, data protection, meetings, presenting, negotiating pay, final assessment.")
    path = lvl_rows(T, [((f"الأسابيع {i * 8 + 1}–{i * 8 + 8}", f"Weeks {i * 8 + 1}–{i * 8 + 8}", f"Wochen {i * 8 + 1}–{i * 8 + 8}"), (f"**{x['lv']}** · {['ثقة على الهاتف: استقبال المكالمات، البيانات، الطلبات، المرتجعات، الملاحظات.', 'خدمة عملاء باحتراف: الشكاوى، العقود، الدعم الفني، الإيميلات، التقديم على وظيفة.', 'خبير على الهاتف: تهدئة العميل، البيع، حماية البيانات، الاجتماعات، التفاوض، التقييم النهائي.'][i]}", f"**{x['lv']}** · {EN[i]}", f"**{x['lv']}** · {x['de']}: {x['goal']['de']}"), ("اختبار المرحلة", "Phase test", "Phasentest") if i < 2 else ("التقييم النهائي: 28 من 35 نقطة على الأقل", "Final assessment: at least 28 of 35 points", "Abschluss-Assessment: mindestens 28 von 35 Punkten")) for i, x in enumerate(P)])
    asses = [("h1", T("كيف تُقيَّم المكالمة (5 نقاط لكل بند)", "How a call is scored (5 points each)", "So wird ein Anruf bewertet (je 5 Punkte)"), True), ("table", [T("البند", "Criterion", "Kriterium"), T("5 نقاط تعني", "5 points mean", "5 Punkte heißt")], [["{{" + a + "}}" + T.g(b, ""), "{{" + c[4:] + "}}"] for a, b, c in HIRE["course"]["assess"]], [5, 11])]
    ivs = [("h2", T("محاكي المقابلات", "Interview simulator", "Bewerbungssimulator")), ("ul", [f"[[{t['de']}|{APP}#interview/{t['id']}]]" + T.g(t["t"]["ar"], t["t"]["en"]) for t in IV["tracks"]])]
    return intro(T, None, [], {"img": "learn/img/gen/bf-callcenter.webp", "badge": BADGE(T), "title": "Train to Hire", "sub": T("من B1 إلى وظيفة خدمة عملاء بالألمانية", "From B1 to a German customer-service job", "Von B1 in den deutschsprachigen Kundenservice"), "facts": [("24", T("أسبوعًا", "weeks", "Wochen")), ("3", T("مراحل", "phases", "Phasen")), ("5", T("مقابلات محاكاة", "interview tracks", "Interview-Typen")), ("28/35", T("للنجاح النهائي", "to pass", "zum Bestehen"))]}, T("مسار عملي لمن وصل إلى B1 ويريد أن يعمل بالألمانية: كل أسبوع موقف حقيقي من خدمة العملاء، بفيديو ومكالمة وكتابة وتسجيل صوتي. المسار جزء من الباقة الكبيرة Komplett. نجهّزك للتقديم والمقابلة، أما قرار التوظيف فهو للشركة.", "A practical track for learners at B1 who want to work in German: every week a real customer-service situation with video, call, writing and recording. It is part of the Komplett package. We prepare you for applications and interviews; the hiring decision is the company's.", "Ein praktischer Weg ab B1 für die Arbeit auf Deutsch: jede Woche eine echte Situation aus dem Kundenservice mit Video, Anruf, Schreiben und Aufnahme. Er gehört zum Paket Komplett. Wir bereiten dich auf Bewerbung und Gespräch vor; über die Einstellung entscheidet die Firma."), path, 0, asses + ivs) + ws + finish(T, 0)

BOOKS = {**{l.lower(): (f"{n:02d}_{l}", lambda T, l=l: p_level(T, l)) for n, l in enumerate(LV, 1)}, **{f"pro-{l.lower()}": (f"{5 + n:02d}_Pro_{l}", lambda T, l=l: p_level(T, l, True)) for n, l in enumerate(LV[:4], 1)},
    "ziel": ("10_Ziel_Deutschland", p_ziel), "komplett": ("11_Komplett_A1-C1", p_komplett), "exam-b1": ("12_Pruefungstraining_B1", lambda T: p_exam(T, "B1")), "exam-b2": ("13_Pruefungstraining_B2", lambda T: p_exam(T, "B2")),
    "club": ("14_Speaking_Club", p_club), "private": ("15_Privat_1zu1", p_private), "kids": ("16_Kinder", p_kids), "kids-pro": ("17_Kinder_Trainer", lambda T: p_kids(T, True)), "hire": ("18_Train_to_Hire", p_hire)}
LN = {"ar": "عربي", "mix": "عربي-English", "en": "English", "de": "Deutsch"}
def word(a):
    pid, l, out = a; f, fn = BOOKS[pid]; RD.docx(fn(Lang(l)), l, f"dabei Deutsch · {f}", out); return out
if __name__ == "__main__":
    a = sys.argv[1:]; ls = [a[a.index("--lang") + 1]] if "--lang" in a else list(LN); out = Path(a[0]); ids = [x for x in a[1:] if x in BOOKS] or list(BOOKS)
    jobs, wj = [], []
    for i in ids:
        for l in ls:
            f, fn = BOOKS[i]; d = out / LN[l]; (d / "PDF").mkdir(parents=True, exist_ok=True); (d / "Word").mkdir(exist_ok=True)
            jobs.append((fn(Lang(l)), l, f"dabei Deutsch · {f}", d / "PDF" / f"dabei_{f}_{l}.pdf")); wj.append((i, l, str(d / "Word" / f"dabei_{f}_{l}.docx")))
    if "--no-pdf" not in a: RD.pdfs(jobs)
    if "--no-word" not in a:
        RD.logo()
        with ProcessPoolExecutor(4) as x: list(x.map(word, wj))
    print(len(jobs), "books")
