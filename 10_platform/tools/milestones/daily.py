#!/usr/bin/env python3
"""The student's daily plan: one page per day for every package, in ar / en / de, from the platform's own content.
Every day: the goal, the tasks in the right order (each with its link, the minutes and how to do it well), words, the rule,
a speaking task, what the student can do in the evening, two quick questions; with the trainer's sessions on their days.
  python3 tools/milestones/daily.py json [vol …]          → public/learn/daily/<vol>.<lang>.json (the page «My daily plan»)
  python3 tools/milestones/daily.py pdf OUT [vol …] [--lang ar]   → OUT/<vol>.<lang>.pdf (R2 staff-only upload: daily_pdf.py)
Volumes: <level>-<days>-<sessions>, e.g. a1-60-0; exam-b1, exam-b2, career, club-a1 … club-c1, kids, kids-pro."""
import itertools, json, random, re, sys, zlib
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import plans as P
from plans import COURSE, GOAL, IDX, TOC, KIDS, HIRE, OFF, LV, L as LEARN, J
ROOT = Path(__file__).resolve().parents[2]
CB = json.loads((Path(__file__).parent / "coursebooks.json").read_text(encoding="utf-8"))
# course book pages with our own questions (05_digital/scale/kbq/build.py): {band: {"9-11", …}}; the step counts when the pages are ticked and the questions reach 80 %
KBQ = {int(f.stem[4:]): set(re.findall(r'"(\d+-\d+)":\[', f.read_text(encoding="utf-8"))) for f in (ROOT.parent / "05_digital/scale/reader").glob("kbq-*.js")}
VOLS = ["a1-60-0", "a2-90-0", "b1-90-0", "b2-90-0", "c1-90-0", "a1-60-8", "a1-90-12", "a2-90-12", "b1-90-12", "b2-90-12", "c1-90-12", "a2-75-10", "b1-75-10", "b2-75-10", "c1-75-10",
        "a1-90-10p", "a2-90-10p", "b1-90-10p", "b2-90-10p", "c1-90-10p", "exam-b1", "exam-b2", "career", "club-a1", "club-a2", "club-b1", "club-b2", "club-c1", "kids", "kids-pro"]
# package (+ level) → volume; the same table is in _worker.js (dailyVol)
SECN = {"words": ("كلمات", "Words", "Wörter"), "gram": ("قواعد", "Grammar", "Grammatik"), "voc": ("مفردات", "Vocabulary", "Wortschatz"), "read": ("قراءة", "Reading", "Lesen"), "hear": ("استماع", "Listening", "Hören"), "fun": ("فيديو", "Video", "Video"), "dict": ("إملاء", "Dictation", "Diktat"),
        "speak": ("محادثة", "Speaking", "Sprechen"), "write": ("كتابة", "Writing", "Schreiben"), "test": ("اختبار دوري", "Progress test", "Zwischentest"), "mock": ("امتحان تجريبي", "Mock exam", "Probeprüfung"), "exam": ("امتحان المستوى", "Level exam", "Niveauprüfung"),
        "book": ("الكتاب التفاعلي", "Interactive book", "Interaktives Buch"), "kb": ("كتاب الدورة", "Course book", "Kursbuch"), "fix": ("تصحيحات مدرّبك", "Your corrections", "Deine Korrekturen"), "rep": ("مراجعة", "Revision", "Wiederholung"), "mis": ("تحدّي اليوم", "Today's challenge", "Aufgabe des Tages"), "mag": ("مقال اليوم", "Today's article", "Artikel des Tages"),
        "hw": ("الواجب", "Homework", "Hausaufgabe"), "sess": ("حصة مباشرة", "Live session", "Live-Termin"), "beruf": ("ألماني للعمل", "German for work", "Deutsch im Beruf"), "interview": ("مقابلة", "Interview", "Gespräch"), "hire": ("مسار العمل", "Career track", "Berufsweg"), "kids": ("مع لينا وعمر", "With Lina and Omar", "Mit Lina und Omar"), "fam": ("مهمة العائلة", "Family task", "Familienaufgabe"), "cert": ("شهادتك", "Your certificate", "Dein Zertifikat")}
MINS = {"words": 10, "gram": 20, "voc": 10, "read": 20, "hear": 15, "fun": 10, "dict": 10, "speak": 25, "write": 30, "test": 25, "exam": 60, "book": 45, "kb": 35, "fix": 10, "rep": 20, "mis": 15, "mag": 10, "hw": 20, "sess": 45, "beruf": 20, "interview": 25, "hire": 30, "kids": 15, "fam": 10, "cert": 5}
# the minutes of a mock exam are those of its own timers (mockMin in learn.js): A1 53 … C1 120, never one number for all levels
_mk = (P.D.parents[1] / "public/app/learn.js").read_text(encoding="utf-8").split("const mockMin = (lv) =>")[1].split(";")[0]
MOCKM = {l: sum(int(x) for x in re.findall(l + r": (\d+)", _mk)) for l in ("A1", "A2", "B1", "B2", "C1")}; assert min(MOCKM.values()) >= 40, MOCKM
# the right way to do each kind of task: three ways, used in turn
HOW = {
 "words": [("اقرأ الكلمة الألمانية بصوت عالٍ أولًا، ثم اقلب البطاقة وتأكد.", "Say the German word out loud first, then flip the card to check.", "Sprich das deutsche Wort zuerst laut, dann dreh die Karte um."),
           ("الكلمة التي تنساها مرتين: اكتبها في جملة عن حياتك.", "Forgot a word twice? Write it in a sentence about your own life.", "Zweimal vergessen? Schreib das Wort in einen Satz über dein Leben."),
           ("قل كل اسم مع der أو die أو das، ولا تحفظ الاسم وحده أبدًا.", "Always say the noun with der, die or das, never on its own.", "Sprich jedes Nomen mit der, die oder das – nie allein.")],
 "gram": [("شاهد الشرح، اقرأ الأمثلة بصوت عالٍ، ثم حل. أقل من 80%؟ اقرأ شرح أخطائك وأعد.", "Watch the explanation, read the examples aloud, then do the questions. Below 80 %? Read why and repeat.", "Erklärung ansehen, Beispiele laut lesen, dann üben. Unter 80 %? Erklärungen lesen und wiederholen."),
          ("قبل الأسئلة: غطِّ الأمثلة وحاول أن تكوّن مثالًا من عندك.", "Before the questions: cover the examples and build one of your own.", "Vor den Fragen: Beispiele abdecken und selbst eins bilden."),
          ("ركّز على جدول «غلط ← صح»؛ هذه أكثر أخطاء يقع فيها الطلاب.", "Look closely at “wrong → right”: these are the mistakes most learners make.", "Achte auf „falsch → richtig“: Das sind die häufigsten Fehler.")],
 "voc": [("اسمع كل كلمة وكرّرها مرتين قبل أن تقرأ النص.", "Listen to every word and repeat it twice before you read the text.", "Jedes Wort anhören und zweimal nachsprechen, bevor du den Text liest.")],
 "read": [("اقرأ الأسئلة أولًا، ثم النص كله مرة واحدة بدون ترجمة، ثم أجب.", "Read the questions first, then the whole text once without translating, then answer.", "Zuerst die Fragen lesen, dann den ganzen Text einmal ohne Übersetzung, dann antworten."),
          ("خمّن معنى الكلمة من الجملة قبل أن تضغط عليها.", "Guess a word from its sentence before you tap it.", "Rate ein Wort aus dem Satz, bevor du es antippst."),
          ("بعد الإجابة شغّل صوت النص واقرأ معه بصوت عالٍ.", "After answering, play the audio and read along out loud.", "Nach den Antworten den Ton anmachen und laut mitlesen.")],
 "hear": [("اسمع أول مرة بدون نص لتعرف الموضوع، ثم مرة ثانية للتفاصيل، ثم افتح النص.", "First time without the text for the topic, second time for details, then open the text.", "Beim ersten Mal ohne Text (Thema), beim zweiten Mal Details, danach den Text öffnen."),
          ("أوقف الصوت بعد كل جملة وكرّرها بنفس النغمة.", "Pause after each sentence and repeat it with the same melody.", "Nach jedem Satz stoppen und mit derselben Melodie nachsprechen."),
          ("لا توقف الصوت عند كلمة لا تعرفها. أكمل، فالمعنى يظهر من الباقي.", "Do not stop at an unknown word; keep going, the rest explains it.", "Nicht beim unbekannten Wort stoppen – der Rest erklärt es.")],
 "fun": [("شاهد مرة للمتعة، ثم مرة وأنت تكرّر الجمل القصيرة.", "Watch once for fun, then once repeating the short sentences.", "Einmal zum Spaß ansehen, dann kurze Sätze nachsprechen.")],
 "dict": [("اسمع الجملة كاملة قبل أن تكتب، وانتبه للحروف الكبيرة في الأسماء.", "Hear the whole sentence before writing, and mind the capital letters of nouns.", "Erst den ganzen Satz hören, dann schreiben; Nomen groß."),
          ("قارن كل حرف بالحل، وأعد كتابة الكلمة الخطأ ثلاث مرات.", "Compare letter by letter and write each wrong word three times.", "Buchstabe für Buchstabe vergleichen, falsche Wörter dreimal schreiben.")],
 "speak": [("اسمع الحوار، كرّره جملة جملة، ثم سجّل نفسك بدون قراءة وسلّم.", "Listen to the dialogue, repeat it line by line, then record without reading and hand in.", "Dialog hören, Satz für Satz nachsprechen, dann ohne Ablesen aufnehmen und abgeben."),
           ("تكلّم ببطء وبجمل كاملة. الجملة القصيرة الصحيحة أفضل من الطويلة الغلط.", "Speak slowly in full sentences. A short correct sentence beats a long wrong one.", "Langsam und in ganzen Sätzen. Kurz und richtig ist besser als lang und falsch."),
           ("سجّل مرتين، واسمع الفرق بين الأولى والثانية، وسلّم الأفضل.", "Record twice, hear the difference, hand in the better one.", "Zweimal aufnehmen, den Unterschied hören, die bessere Aufnahme abgeben.")],
 "write": [("اكتب جملة لكل نقطة مطلوبة أولًا، ثم اربطها، ثم راجع مكان الفعل.", "Write one sentence per point first, then link them, then check the verb position.", "Zuerst einen Satz pro Punkt, dann verbinden, dann die Verbposition prüfen."),
           ("اكتب بنفسك بدون مترجم. التصحيح الفوري يشرح لك كل خطأ.", "Write on your own without a translator; the instant correction explains each mistake.", "Schreib selbst ohne Übersetzer; die Sofortkorrektur erklärt jeden Fehler."),
           ("استخدم جملتين من «التعبيرات الجاهزة»، ثم سلّم واقرأ التصحيح كاملًا.", "Use two of the ready phrases, hand in and read the whole correction.", "Zwei Redemittel verwenden, abgeben und die ganze Korrektur lesen.")],
 "test": [("في مكان هادئ، مرة واحدة وبدون مساعدة. اكتب درجتك هنا وقارنها بالسابقة.", "In a quiet place, once and without help. Note your score and compare it with the last one.", "In Ruhe, einmal und ohne Hilfe. Ergebnis notieren und mit dem letzten vergleichen.")],
 "mock": [("اضبط الوقت مثل الامتحان الحقيقي: لا هاتف ولا قاموس.", "Time it like the real exam: no phone, no dictionary.", "Mit Zeit wie in der echten Prüfung: kein Handy, kein Wörterbuch.")],
 "exam": [("ادخل بعد نوم جيد. اقرأ كل سؤال مرتين، ولا تترك إجابة فارغة.", "Start well rested. Read each question twice and leave nothing blank.", "Ausgeschlafen starten. Jede Frage zweimal lesen, nichts leer lassen.")],
 "kb": [("افتح الصفحات، حل التمارين في الكتاب نفسه، واضغط «تم» تحت كل صفحة. إجاباتك تُحفظ ويراها مدرّبك.", "Open the pages, do the exercises right in the book and tick each page. Your answers are saved and your trainer sees them.", "Öffne die Seiten, löse die Übungen direkt im Buch und hake jede Seite ab. Deine Antworten sind gespeichert, dein Trainer sieht sie."),
        ("ابدأ بالصفحات التي شرحها مدرّبك، ثم أكمل الباقي وحدك.", "Start with the pages your trainer explained, then do the rest on your own.", "Beginne mit den Seiten, die ihr besprochen habt, und mach den Rest allein."),
        ("اكتب بجانب كل تمرين صعب علامة، واسأل عنه في الحصة.", "Mark every exercise that was hard and ask about it in your session.", "Markiere jede schwere Übung und frag im Termin danach.")],
 "book": [("شاهد فيديو الفصل، اقرأ النص مع الصوت، ثم حل التمارين بالترتيب.", "Watch the chapter's video, read the text with the audio, then do the exercises in order.", "Video des Kapitels ansehen, Text mit Ton lesen, dann die Übungen der Reihe nach."),
          ("اضغط على أي كلمة جديدة لتحفظها في بطاقاتك.", "Tap any new word to save it to your cards.", "Tippe neue Wörter an, um sie in deinen Karten zu speichern.")],
 "fix": [("افتح كل تصحيح: اقرأ الغلط والصح، اسمع مدرّبك، وقل الجملة الصحيحة ثلاث مرات.", "Open each correction: compare wrong and right, listen, and say the correct sentence three times.", "Jede Korrektur öffnen: falsch und richtig vergleichen, anhören, den richtigen Satz dreimal sagen.")],
 "rep": [("ارجع إلى أقل درجة عندك هذا الأسبوع وأعد الدرس حتى 80% أو أكثر.", "Go back to this week's lowest score and repeat that lesson to 80 % or more.", "Zum schwächsten Ergebnis der Woche zurück und die Lektion bis 80 % wiederholen.")],
 "mag": [("اقرأ المقال القصير واشرح فكرته في جملة واحدة.", "Read the short article and give its idea in one sentence.", "Den kurzen Artikel lesen und die Idee in einem Satz sagen.")],
 "beruf": [("كرّر الجمل المهمة بصوت عالٍ كأنك في العمل.", "Say the key sentences out loud as if you were at work.", "Die wichtigen Sätze laut sprechen, als wärst du bei der Arbeit.")],
 "interview": [("اجلس مستقيمًا وتكلّم بصوت واضح. جملتان أو ثلاث لكل إجابة، ثم مثال.", "Sit up and speak clearly: two or three sentences per answer, then an example.", "Aufrecht sitzen, klar sprechen: zwei bis drei Sätze pro Antwort, dann ein Beispiel.")],
 "hire": [("اسمع المكالمة، تدرّب على الدور، ثم سجّل نفسك.", "Listen to the call, practise the role, then record yourself.", "Das Gespräch anhören, die Rolle üben, dann aufnehmen.")],
}
MISS = [("غيّر لغة هاتفك إلى الألمانية لمدة ساعة واكتب 5 كلمات فهمتها.", "Switch your phone to German for an hour and note 5 words you understood.", "Stell dein Handy eine Stunde auf Deutsch und notiere 5 verstandene Wörter."),
 ("ضع أوراقًا بأسماء 10 أشياء في بيتك مع der أو die أو das.", "Label 10 things at home with der, die or das.", "Beschrifte 10 Dinge zu Hause mit der, die oder das."),
 ("اكتب قائمة مشترياتك القادمة بالألمانية.", "Write your next shopping list in German.", "Schreib deinen nächsten Einkaufszettel auf Deutsch."),
 ("احكِ لأحد في البيت 3 جمل ألمانية واشرح له معناها.", "Teach someone at home 3 German sentences.", "Bring jemandem zu Hause 3 deutsche Sätze bei."),
 ("صف ما تراه من النافذة في 5 جمل بصوت عالٍ.", "Describe the view from your window in 5 spoken sentences.", "Beschreib laut in 5 Sätzen, was du aus dem Fenster siehst."),
 ("اقرأ مكوّنات أي منتج بالألمانية من الإنترنت واكتب 4 كلمات جديدة.", "Read a German product label online and note 4 new words.", "Lies online ein deutsches Etikett und notiere 4 neue Wörter."),
 ("تكلّم مع نفسك بالألمانية دقيقتين وأنت تجهّز الطعام: ماذا تفعل الآن؟", "Talk to yourself in German for two minutes while cooking: what are you doing?", "Sprich beim Kochen zwei Minuten mit dir: Was machst du gerade?"),
 ("ابحث على الخريطة عن مدينة ألمانية تعجبك واكتب عنها 4 جمل.", "Pick a German city on the map and write 4 sentences about it.", "Such auf der Karte eine deutsche Stadt aus und schreib 4 Sätze über sie."),
 ("اكتب يومياتك اليوم في 5 جمل ألمانية قصيرة.", "Write today's diary in 5 short German sentences.", "Schreib dein heutiges Tagebuch in 5 kurzen Sätzen."),
 ("سجّل رسالة صوتية مدتها دقيقة لصديق ألماني متخيّل: كيف كان أسبوعك؟", "Record a one-minute voice message to an imaginary German friend: how was your week?", "Nimm eine Sprachnachricht von einer Minute auf: Wie war deine Woche?"),
 ("عدّ درجات السلم أو خطواتك بالألمانية حتى 100.", "Count your steps in German up to 100.", "Zähl deine Schritte auf Deutsch bis 100."),
 ("ابحث عن طقس برلين اليوم واقرأه بصوت عالٍ بالألمانية.", "Look up today's weather in Berlin and say it in German.", "Such das heutige Wetter in Berlin und sag es auf Deutsch."),
 ("اكتب 5 أسئلة تحب أن تسألها لشخص يعيش في ألمانيا.", "Write 5 questions for someone who lives in Germany.", "Schreib 5 Fragen an jemanden, der in Deutschland lebt."),
 ("شاهد إعلانًا ألمانيًا قصيرًا مرتين واكتب الجملة التي فهمتها.", "Watch a short German advert twice and write down the sentence you understood.", "Sieh eine kurze deutsche Werbung zweimal und notiere den verstandenen Satz."),
 ("رتّب غرفتك وقل اسم كل شيء تلمسه بالألمانية.", "Tidy your room and name everything you touch in German.", "Räum auf und nenn alles, was du anfasst, auf Deutsch."),
 ("اختر صورة من هاتفك وصفها: من، أين، ماذا يفعل؟", "Pick a photo on your phone and describe it: who, where, doing what?", "Wähl ein Foto auf deinem Handy und beschreib es: wer, wo, was?"),
 ("أعد أفضل تسجيل صوتي لك من هذا الأسبوع، ولكن أسرع قليلًا.", "Redo your best recording of the week, a little faster.", "Wiederhole deine beste Aufnahme der Woche, etwas schneller."),
 ("اكتب خطتك للأسبوع القادم في 5 جمل فيها يوم وساعة.", "Write next week's plan in 5 sentences with days and times.", "Schreib deinen Plan für nächste Woche in 5 Sätzen mit Tag und Uhrzeit.")]
TOPIC = [("التعارف وحياتي", "Getting to know each other", "Kennenlernen und mein Leben"), ("الأكل والتسوق والخدمة", "Food, shopping and service", "Essen, Einkaufen, Service"), ("العمل والدراسة", "Work and study", "Arbeit und Studium"), ("الرأي والمستقبل", "Opinions and the future", "Meinungen und Zukunft")]

# the playlists of each level, and the fields of work by the level they start at
PLAY, JOBS = {}, {}
for _p in json.loads((P.D.parents[1] / "public/learn/fun.json").read_text())["playlists"]: PLAY.setdefault(_p["lv"], []).append(_p)
_work = json.loads((P.D.parents[1] / "public/learn/beruf.json").read_text())
for _b in _work["fields"]: JOBS.setdefault(_b["lv"][:2], []).append(_b)
# the course "Your way to an Ausbildung": its units in order, those of level A2 with the plan of A2, the others with B1
WAY = {lv: [(n, u) for n, u in enumerate(_work["way"]["units"], 1) if (u["lv"] == "A2") == (lv == "A2")] for lv in ("A2", "B1")}
WAY_N = len(_work["way"]["units"])
SOUNDS = [dict(x["t"], id=x["id"]) for x in json.loads((P.D.parents[1] / "content/learn/phonetik.json").read_text(encoding="utf-8"))["lessons"]]
def pages(vol, lang):
    """the days of one volume, ready for the page and for the PDF"""
    T = P.Lang(lang); t3 = lambda x: T(*x); tr = lambda ar, en: {"ar": ar, "en": en, "de": ""}[lang]
    out, turn, WK = [], {}, {}
    def how(k):
        v = HOW.get(k)
        if not v: return ""
        n = turn[k] = turn.get(k, -1) + 1; return t3(v[n % len(v)])
    WHY = {"fun": ("شاهد أولًا دون أن توقف الفيديو، ثم مرة ثانية واكتب 3 تعبيرات جديدة. هكذا تسمع الألمانية كما يتكلمها الناس.", "Watch once without stopping, then again and write down 3 new phrases. This is how you hear German the way people speak it.", "Sieh zuerst ohne Pause, dann noch einmal und schreib 3 neue Wendungen auf. So hörst du Deutsch, wie man es wirklich spricht."),
           "book": ("اختر فصلًا واحدًا، الأصعب عليك. إعادة القاعدة في جمل جديدة تثبّتها.", "Choose one chapter, the one you find hardest. Meeting a rule again in new sentences makes it stay.", "Wähl ein Kapitel, und zwar das schwerste. Wer eine Regel in neuen Sätzen wiedersieht, behält sie."),
           "beruf": ("افتح هذا القسم إذا كان مجالك: اسمع الحوار الأول، واحفظ 5 كلمات تحتاجها في عملك. ليس مجالك؟ اتركه.", "Open this if it is your field: listen to the first dialogue and learn 5 words you need at work. Not your field? Skip it.", "Öffne das, wenn es dein Beruf ist: Hör den ersten Dialog und lern 5 Wörter für deine Arbeit. Nicht dein Beruf? Dann lass es aus.")}
    def tk(k, title, go=None, url=None, sub="", mins=None, hw=None, opt=0):
        d = {"k": k, "s": t3(SECN[k]), "t": title, "m": mins or (MOCKM[go[1]] if k == "mock" else MINS[k]), "h": how(k) if hw is None else hw}
        if opt and not d["h"] and k in WHY: d["h"] = t3(WHY[k])   # every step for learning says how and what for
        if sub: d["x"] = sub
        if go: d["go"] = go
        if url: d["u"] = url
        if opt: d["o"] = 1
        return d
    warm = lambda: tk("words", T("بطاقات كلماتي", "My word cards", "Meine Wortkarten"), ["words"])
    def item(lv, i, opt=0, e=0):
        k = i["k"]; x = IDX.get(("read" if k in ("voc", "dict") else k, lv, i["id"]), {}); t = i["t"]; sub = ""
        if k in ("gram", "read", "voc", "dict"): sub = tr(x.get("ar", ""), x.get("en", ""))
        elif k == "hear": s = x.get("sit") or {}; sub = tr(P.first(s.get("ar", "")), P.first(s.get("en", "")))
        elif k == "write": t = P.first(x.get("t", t)); sub = tr(P.first(x.get("ar", "")), "")
        elif k == "speak": s = x.get("t") or {}; sub = tr(P.first(s.get("ar", "")), P.first(s.get("en", ""))) if isinstance(s, dict) else ""
        elif k == "mock": t = f"Modelltest {lv}"
        elif k == "exam": t = f"Prüfung {lv}"
        d = tk(k, t, i["go"], sub=sub, opt=opt); d["p"] = [lv, k, i["id"]]; d.update({"e": 1} if e else {}); return d   # p: ticked by itself once the lesson is done on the platform
    ask = lambda q: re.sub(r"\?\s*[–-].*$", "?", q)   # C1 examples carry the answer too
    def words(lv, its):
        o, seen = [], set()
        for i in its:
            x = IDX.get(("read" if i["k"] in ("voc", "dict") else i["k"], lv, i["id"]), {})
            for w in (x.get("vw") or []) + (x.get("words") if isinstance(x.get("words"), list) else []) + (x.get("phr") or []):
                if isinstance(w, list) and len(w) > 2 and isinstance(w[1], str) and w[0] not in seen and len(w[0]) < 46: seen.add(w[0]); o.append([w[0], w[1] if lang == "ar" else w[2] if lang == "en" else ""])
        return o
    def rule(lv, g, n=0):
        x = IDX.get(("gram", lv, g["id"])); 
        if not x: return None
        m = x["x"][n % len(x["x"])]; return {"t": x["de"] if lang == "de" else (x["ar"] if lang == "ar" else x["en"]), "de": x["de"], "ok": [r[0] for r in x["f"]], "x": [m[0], m[1], tr(m[2], m[3])]}
    bank = lambda lv, id_: [y for y in (IDX.get(("gram", lv, id_)) or {}).get("q") or [] if not y.get("t") and len(y["o"]) == 3]
    def quiz(lv, g, a, n=2):
        o = []
        for q in bank(lv, g["id"])[a:a + n]:
            # the bank keeps the right answer first; here it takes each place in turn (page and PDF print the options in this order)
            r = q["o"][q["a"]]; l = [y for y in q["o"] if y != r]
            if len(l) > 1: random.Random(q["q"]).shuffle(l); m = turn["quiz", len(l)] = turn.get(("quiz", len(l)), -1) + 1; per = random.Random(f"{vol}|{len(l)}|{m // (len(l) + 1)}").sample(range(len(l) + 1), len(l) + 1); l.insert(per[m % (len(l) + 1)], r)
            else: l = q["o"]
            o.append({"q": q["q"], "o": l, "a": r})
        return o
    def recall(lv, before):
        """spaced retrieval: every grammar topic comes back in the quick checks about 2, 7, 21 and 45 days after its lesson, and the topics of the
        level before in the first weeks (the last ones first). One question each time, two old topics a day, never one that was not taught yet."""
        of_ = {}   # question -> its topics (a few sentences stand in two topics)
        for l, i in before + [(lv, i) for w in COURSE[lv] for i in w["items"] if i["k"] == "gram"]:
            for q in bank(l, i["id"]): of_.setdefault(q["q"], []).append((l, i["id"]))
        taught = {(l, i["id"]) for l, i in before}
        used, due_, start = {}, [], min(4, len(out))   # due_: [day, topic, the pauses that follow]
        for n_, (l, i) in enumerate(reversed(before)): due_.append([start + n_, (l, i["id"]), [30]])
        for d in out:
            now = {(x["p"][0], x["p"][2]) for x in d["tasks"] if x.get("p") and x["p"][1] == "gram"}
            taught |= now if d["kind"] == "study" else set()
            for q in d.get("quiz") or []:
                for g_ in of_[q["q"]]:
                    used.setdefault(g_, []).append(q["q"])
                    if g_ in taught: now.add(g_)
            for x in due_:   # asked already in the days after its lesson: the next time is a week after it
                if x[1] in now and len(x[2]) == 3 and d["n"] > x[0] - 2: x[0], x[2] = x[0] + 5, x[2][1:]
            if d["kind"] in ("study", "rev"):
                for x in sorted((x for x in due_ if x[0] <= d["n"] and x[1] not in now), key=lambda x: x[0])[:2]:
                    (l, id_), B = x[1], [q["q"] for q in bank(*x[1])]; U = used.setdefault(x[1], []); a = min(range(len(B)), key=lambda j: (U.count(B[j]), -j))   # a question of this topic that was asked least, from the end of its list
                    d.setdefault("quiz", []).extend(quiz(l, {"id": id_}, a, 1)); U.append(B[a])
                    if x[2]: x[0], x[2] = d["n"] + x[2][0], x[2][1:]
                    else: due_.remove(x)
            for x in d["tasks"]:
                if d["kind"] == "study" and x.get("p") and x["p"][1] == "gram" and not any(y[1] == (x["p"][0], x["p"][2]) for y in due_): due_.append([d["n"] + 2, (x["p"][0], x["p"][2]), [5, 14, 24]])
    def second(lv):
        """no week without speaking and writing: where the course has no new task of a kind, an earlier one comes back for a second round.
        A lesson that comes again is ticked by the student and holds nobody back (repetitionsOf in platform/src/plan/steps.ts)."""
        TIP = {"speak": (T("الجولة الثانية: بلا ورقة", "Second round: without notes", "Zweite Runde: ohne Zettel"), T("سجّل الموقف مرة أخرى من الذاكرة، ثم اسمع تسجيلك الأول وقارن: ما الذي أصبح أسهل؟", "Record the situation again from memory, then listen to your first recording and compare: what has become easier?", "Nimm die Situation noch einmal frei auf, hör dann deine erste Aufnahme und vergleiche: Was geht jetzt leichter?")),
               "hear": (T("الجولة الثانية: كرّر مع الصوت", "Second round: speak along", "Zweite Runde: mitsprechen"), T("شغّل التسجيل مرة أخرى دون النص وكرّر كل جملة بالنغمة نفسها. ثم أجب عن الأسئلة من جديد.", "Play the recording again without the text and repeat every sentence with the same melody. Then answer the questions once more.", "Hör die Aufnahme noch einmal ohne Text und sprich jeden Satz mit derselben Melodie nach. Beantworte dann die Fragen noch einmal.")),
               "write": (T("الجولة الثانية: نص جديد من الذاكرة", "Second round: a new text from memory", "Zweite Runde: ein neuer Text aus dem Kopf"), T("اكتب المهمة من جديد دون أن تنظر إلى نصك الأول، واستخدم قاعدتين تعلمتهما بعده. ثم قارن بين النصين.", "Write the task again without looking at your first text and use two rules you have learnt since. Then compare the two.", "Schreib die Aufgabe neu, ohne den ersten Text anzusehen, und verwende zwei Regeln, die du seitdem gelernt hast. Vergleiche dann beide Texte."))}
        for k in ("speak", "write", "hear"):
            had = []
            for a in range(0, len(out), 7):
                B = out[a:a + 7]; now = [[d["n"], x["p"][2]] for d in B for x in d["tasks"] if x["k"] == k and not x.get("o")]
                if now or len(B) < 7 or any(d["kind"] == "final" for d in B): had += now; continue
                back = next((h for h in had if a + 1 - h[0] >= (3 if vol.startswith("exam-") else 10)), None)   # the one that was longest ago; in the month before the exam all of them are known
                if not back: continue
                other = {"speak": "write", "write": "speak", "hear": "mock"}[k]; days = [d for d in B if d["kind"] == "study" and d["min"] + MINS[k] <= 120 and not any(x["k"] == other for x in d["tasks"])] or [d for d in B if d["kind"] == "free" and d["min"] + MINS[k] <= 120]
                if not days: continue
                d = min(days, key=lambda d: d["min"]); i = next(i for w in COURSE[lv] for i in w["items"] if i["k"] == k and i["id"] == back[1]); had.remove(back); had.append([d["n"], back[1]])
                x = item(lv, i); x["x"], x["h"] = TIP[k]; x["r"] = 1   # r: comes back on purpose
                at = next((j for j, y in enumerate(d["tasks"]) if y["k"] == "sess"), len(d["tasks"])); d["tasks"].insert(at, x); d["min"] += x["m"]
    XT = {"read": T("قراءة إضافية للمتعة: اقرأ مرة واحدة دون قاموس، ثم أجب. من يقرأ أكثر يتعلم كلمات أكثر.", "Extra reading for pleasure: read once without a dictionary, then answer. The more you read, the more words you learn.", "Extra-Text zum Vergnügen: Lies einmal ohne Wörterbuch und antworte dann. Wer mehr liest, lernt mehr Wörter."),
          "hear": T("استماع إضافي: اسمع مرتين دون النص، ثم أجب. الهدف أن تعتاد الأذن على السرعة الطبيعية.", "Extra listening: listen twice without the text, then answer. The aim is to get used to natural speed.", "Extra-Hörtext: Hör zweimal ohne Text und antworte dann. So gewöhnst du dich an das natürliche Tempo."),
          "write": T("نقل الرسالة: اقرأ الرسالة واكتب بالألمانية ما يحتاجه القارئ فقط، دون ترجمة كل جملة. هذا ما تفعله كل يوم لأهلك وأصدقائك.", "Passing on a message: read it and write in German only what the reader needs, without translating every sentence. You do this every day for family and friends.", "Sprachmittlung: Lies die Nachricht und schreib auf Deutsch nur, was der Leser braucht. Übersetze nicht jeden Satz. Das machst du im Alltag für Familie und Freunde.")}
    def beside(lv):
        """optional steps beside the lessons: in A1 the twelve lessons of the pronunciation course on the first twelve study days; the extra grammar
        topics, which stand in no week, on a light day at least five days after their main topic; and on a review day a topic of three weeks ago"""
        day_ = {}
        for d in out:
            for x in d["tasks"]:
                if x.get("p") and x["p"][1] == "gram": day_.setdefault(x["p"][2], d["n"])
        if lv == "A1":
            for n_, (d, x) in enumerate(zip([d for d in out if d["kind"] == "study"], SOUNDS)):
                d["tasks"].insert(1, dict(tk("mis", T(f"النطق {n_ + 1} من {len(SOUNDS)}: {x['ar']}", f"Pronunciation {n_ + 1} of {len(SOUNDS)}: {x['en']}", f"Aussprache {n_ + 1} von {len(SOUNDS)}: {x['de']}"), ["learn", "A1"], mins=10, opt=1, hw=T("اسمع كل كلمة وكرّرها بصوت عالٍ، ثم سجّل صوتك وقارنه بالأصل.", "Listen to every word, say it out loud, then record yourself and compare.", "Hör jedes Wort, sprich es laut nach, nimm dich auf und vergleiche.")), s=T("نطق", "Pronunciation", "Aussprache"), l=T("", "/en", "/en") + "/aussprache/#" + x["id"]))   # l: a page of the site outside the app
        more = [x for (k, l, _), x in IDX.items() if k == "gram" and l == lv and x.get("xt")]
        for kinds in (("free",), ("rev",)):
            for d in out:
                x = next((x for x in more if d["kind"] in kinds and day_[x["xt"]] + 5 <= d["n"]), None)
                if not x or any(y["k"] in ("test", "mock", "exam") for y in d["tasks"]): continue
                more.remove(x); m_ = IDX["gram", lv, x["xt"]]
                d["tasks"].append(dict(tk("mis", x["de"], ["gram", lv, x["id"]], sub=tr(x["ar"], x["en"]), mins=15, opt=1, hw=T(f"يكمّل موضوع «{m_['ar']}».", f"It goes with “{m_['en']}”.", f"Es gehört zu „{m_['de']}“.")), s=T("قواعد", "Grammar", "Grammatik")))
        # extra texts, recordings and mediation tasks (xt), which stand in no week: one a week from the third week on, on the lightest day,
        # never on the day of a test. They raise the amount read and heard without a day becoming longer.
        kinds = [[(k, x) for (k, l, _), x in IDX.items() if k == k_ and l == lv and x.get("xt")] for k_ in ("read", "hear", "write")]
        rest = [x for three in itertools.zip_longest(*kinds) for x in three if x]
        opt_ = lambda d: sum(1 for y in d["tasks"] if y.get("o")); weeks_ = {}
        for d in out:
            if d["n"] > 14 and d["kind"] in ("free", "rev", "study") and not any(y["k"] in ("test", "mock", "exam") for y in d["tasks"]): weeks_.setdefault((d["n"] - 1) // 7, []).append(d)
        weeks_ = list(weeks_.values())
        for j, (k, x) in enumerate(rest):   # one in a week: the light day with the fewest optional steps, else the shortest study day
            week = weeks_[j * len(weeks_) // len(rest)]; d = min(week, key=lambda d: (opt_(d) > 1, d["kind"] == "study", opt_(d), d["min"]))
            t = x.get("title") or x.get("t")
            d["tasks"].append(dict(item(lv, {"k": k, "id": x["id"], "t": t, "go": [k, lv, x["id"]]}, opt=1), h=XT[k]))
        for d in out:
            st = next((x for x in d["tasks"] if x["k"] == "rep" and d["kind"] == "rev"), None); old = [g_ for g_, n_ in day_.items() if 14 <= d["n"] - n_ <= 30]
            if st and old: x = IDX["gram", lv, min(old, key=lambda g_: abs(d["n"] - day_[g_] - 21))]; st["x"] = T(f"ثم أعد أسئلة موضوع من قبل ثلاثة أسابيع تقريبًا: {x['ar']}", f"Then repeat the questions of a topic from about three weeks ago: {x['en']}", f"Danach ein Thema, das du vor etwa drei Wochen gelernt hast: {x['de']}")
    def say(lv, its):
        """the speaking task of the day comes from the main lesson of the day"""
        by = {i["k"]: i for i in its}
        if "speak" in by:
            x = IDX["speak", lv, by["speak"]["id"]]; return {"t": T("تكلّم دقيقة واحدة عن الموقف. النقاط:", "Speak for one minute. Your points:", "Sprich eine Minute. Deine Punkte:"), "q": [x["title"]] + [p if isinstance(p, str) else p[0] for p in (x.get("prep") or [])[:5]], "st": [p[0] for p in (x.get("phr") or [])[:3]]}
        if "write" in by:
            x = IDX["write", lv, by["write"]["id"]]; return {"t": T("اقرأ النص الذي كتبته بصوت عالٍ، ثم احكِه بدون ورقة:", "Read your own text aloud, then tell it without the paper:", "Lies deinen Text laut vor und erzähl ihn dann ohne Zettel:"), "q": [P.first(p) for p in (x.get("points") or [])[:4]], "st": (x.get("red") or [])[1:4]}
        if "hear" in by:
            x = IDX["hear", lv, by["hear"]["id"]]; qs = [l[1] for l in x.get("lines") or [] if l[1].endswith("?")]; qs = [m for q in qs for m in re.findall(r"[^.!?]+\?", q)]; qs = [q.strip() for q in qs if 12 < len(q) < 90][:4]
            if len(qs) >= 2: return {"t": T("أنت الآن في الحوار. أجب بصوت عالٍ:", "You are in the dialogue now. Answer out loud:", "Jetzt bist du im Dialog. Antworte laut:"), "q": qs, "st": []}
        if "read" in by or "voc" in by:
            x = IDX["read", lv, (by.get("read") or by["voc"])["id"]]; qs = [q["q"] for q in x.get("q") or [] if str(q.get("q", "")).endswith("?")][:3]; return {"t": T("احكِ النص بكلماتك في 4 جمل، ثم أجب بدون النظر:", "Tell the text in 4 sentences, then answer without looking:", "Erzähl den Text in 4 Sätzen und antworte dann ohne Text:"), "q": qs, "st": ["Im Text geht es um …", "Zuerst …", "Am Ende …"]}
        if "gram" in by: x = IDX["gram", lv, by["gram"]["id"]]; return {"t": T("أجب بصوت عالٍ بجملة كاملة:", "Answer out loud in full sentences:", "Antworte laut in ganzen Sätzen:"), "q": [ask(r[2]) for r in x["f"]], "st": []}
        return None
    def can(lv, its, book=None):
        o = []
        for i in sorted(its, key=lambda i: ["speak", "write", "read", "hear", "gram", "voc", "fun", "dict"].index(i["k"]) if i["k"] in HOW and i["k"] not in ("test", "mock", "exam") else 9):   # the main result of the day first
            k = i["k"]; x = IDX.get((k, lv, i["id"]), {})
            if k == "gram": o.append(T(f"أفهم «{x['de']}» وأجيب عن أسئلته بنسبة 80% أو أكثر.", f"I understand “{x['de']}” and get 80 % or more of its questions right.", f"Ich verstehe „{x['de']}“ und beantworte mindestens 80 % der Fragen richtig."))
            elif k == "read": o.append(T(f"أفهم نص «{x['title']}» وأجيب عن أسئلته.", f"I understand “{x['title']}” and answer its questions.", f"Ich verstehe „{x['title']}“ und beantworte die Fragen dazu."))
            elif k == "voc" and not any(j["k"] == "read" for j in its): o.append(T("أعرف كلمات النص قبل أن أقرأه.", "I know the key words before I read the text.", "Ich kenne die Schlüsselwörter, bevor ich lese."))
            elif k == "hear": o.append(T(f"أفهم «{x['t']}» وأجيب عن أسئلته قبل أن أفتح النص.", f"I understand “{x['t']}” and answer the questions before I open the text.", f"Ich verstehe „{x['t']}“ und beantworte die Fragen, bevor ich den Text öffne."))
            elif k == "speak": o.append(T(f"أتكلم دقيقة في موقف «{x['title']}» بدون ورقة.", f"I speak for a minute on “{x['title']}” without notes.", f"Ich spreche eine Minute zu „{x['title']}“ ohne Zettel."))
            elif k == "write": o.append(T("كتبت النص بنفسي وفهمت كل خطأ في التصحيح.", "I wrote the text myself and understand every correction.", "Ich habe den Text selbst geschrieben und verstehe jede Korrektur."))
            elif k == "fun": o.append(T("ألتقط 3 جمل من الفيديو وأكررها.", "I catch 3 sentences from the video and repeat them.", "Ich erkenne 3 Sätze aus dem Video und spreche sie nach."))
            elif k == "dict": o.append(T("أكتب ما أسمعه بأقل من 3 أخطاء.", "I write what I hear with fewer than 3 mistakes.", "Ich schreibe das Gehörte mit weniger als 3 Fehlern."))
        if book: o.append(T(f"أنهيت فصل «{book}» بتمارينه.", f"I finished the chapter “{book}” with its exercises.", f"Ich habe das Kapitel „{book}“ mit Übungen geschafft."))
        return o[:3]
    def add(kind, w, title, goal, tasks, img=None, **kw):
        d = {"n": len(out) + 1, "w": w, "kind": kind, "title": title, "goal": goal, "tasks": [x for x in tasks if x], "img": img or "assets/photo/home.webp"}; d.update({k: v for k, v in kw.items() if v}); d["min"] = sum(x["m"] for x in d["tasks"] if not x.get("o")); out.append(d); return d
    def kbt(b, us, opt=0, mins=None, pg=None):
        """one step in a publisher's course book: us = its chapters, pg = only these pages. kb = [band, first page, last page] ticks the step by itself"""
        p0, p1 = pg or (us[0][3], us[-1][4]); ch = f"Kapitel {us[0][1]}" + (f"–{us[-1][1]}" if len(us) > 1 else f": {us[0][2]}") if us[0][1] and not us[0][2].startswith(("Modelltest", "Simulation")) else us[0][2]
        return dict(tk("kb", f"{b[1]} · {ch}", url=f"{P.BK}/band{b[0]}/#u={us[0][0]}&p={p0}", sub=(T(f"الصفحات {p0}–{p1} وأسئلتها في الكتاب التفاعلي", f"pages {p0}–{p1} and their questions in the interactive reader", f"Seite {p0}–{p1} mit Fragen im interaktiven Buch") if pg else T(f"صفحات {p0}–{p1} في الكتاب التفاعلي", f"pages {p0}–{p1} in the interactive reader", f"Seite {p0}–{p1} im interaktiven Buch")), mins=mins, opt=opt), kb=[b[0], p0, p1] + ([1] if pg and f"{p0}-{p1}" in KBQ.get(b[0], ()) else []))
    def segs(u):
        """a chapter of a course book in steps of three or four pages, so that every day has its own pages"""
        a, z = u[3], u[4]; k = max(1, round((z - a + 1) / 3.6)); e = [a + round(i * (z - a + 1) / k) for i in range(k + 1)]; return [(e[i], e[i + 1] - 1) for i in range(k)]
    def put(d, st):
        """a page of the course book stands after the grammar and the words of the day and after the chapter of our own book, before listening, reading, speaking and writing; never after the live session"""
        T_ = d["tasks"]; j = max([i for i, x in enumerate(T_) if x["k"] in ("words", "voc", "gram", "book", "kb", "test", "fix") and not x.get("o")] or [-1]) + 1; T_.insert(j, st); d["min"] = sum(x["m"] for x in T_ if not x.get("o"))
    def kbput(w, steps, kinds=("study", "free")):
        """the steps of one week in their order, spread over all its days"""
        days = [d for d in out if d["w"] == w and d["kind"] in kinds and not any(x["k"] in ("exam", "mock") for x in d["tasks"])]
        spread(days, steps)
    def spread(days, steps):
        """the steps keep their order; every day gets something from a book and no day becomes much longer than the others"""
        k, m = len(steps), len(days); c = [0]
        for x in steps: c.append(c[-1] + x["m"])
        base = [d["min"] + (0 if any(x["k"] in ("book", "kb") and not x.get("o") for x in d["tasks"]) else -1000) for d in days]
        cost = lambda j, a, z: 1e6 if base[j] < 0 and z == a else 4e3 * (z == a) + (base[j] + 1000 * (base[j] < 0) + c[z] - c[a]) ** 2 + 400 * max(0, z - a - 1)
        best = [[(0, 0)] + [(1e18, 0)] * k]
        for j in range(m): best.append([min((best[j][a][0] + cost(j, a, z), a) for a in range(z + 1)) for z in range(k + 1)])
        z = k; cut_ = []
        for j in range(m, 0, -1): a = best[j][z][1]; cut_.append((j - 1, a, z)); z = a
        for j, a, z in cut_:
            for x in steps[a:z]: put(days[j], x)
    def kbweeks(lv, N):
        c = CB.get(lv)
        if not c: return
        for w in range(1, N + 1):
            for j in range((w - 1) * 12 // N, w * 12 // N):
                # the course book first, its workbook right behind: pages of the same chapter belong together
                L = [[(b, b[2][j], g) for g in segs(b[2][j])] for b in c["b"]]; m = max(map(len, L)); mix = [x for i in range(m) for q_ in L for x in q_[i * len(q_) // m:(i + 1) * len(q_) // m]]
                WK.setdefault(w, []).extend(mix)
            kbput(w, [kbt(b, [u], mins=5 * (g[1] - g[0] + 1) + 5, pg=g) for b, u, g in WK[w]])
        b, u = c["x"][:2], c["x"][2]; st = kbt(b, [u], mins=60); parts = [kbt(b, [u], pg=g, mins=20) for g in segs(u)]; rep = next((d for d in out if d["kind"] == "final" and not any(x["k"] in ("mock", "exam") for x in d["tasks"]) and any(x["k"] in ("fix", "rep") for x in d["tasks"])), None)
        if rep: rep["tasks"].append(st); rep["min"] += 60
        else:   # no repair day in this plan: the practice test of the book in parts, each on the lightest day of the last weeks
            c_ = sorted(sorted([d for d in out if d["w"] >= N - 1 and d["kind"] in ("study", "free")], key=lambda d: (d["min"], d["n"]))[:len(parts)], key=lambda d: d["n"])
            for d, x in zip(c_, parts): put(d, x)
    def fill(lv, W, N, toc, rest):
        """nobody finishes a level with something left: every lesson of the course that has no day yet gets the lightest day of its week
        (e = extra round: a day that was finished before stays finished); the other chapters of our books stand on the light day of the week"""
        has = {tuple(x["p"]) for d in out for x in d["tasks"] if x.get("p")}
        for wk in W:
            for i in wk["items"]:
                key = (lv, i["k"], i["id"])
                if key in has or i["k"] in ("mock", "exam"): continue
                c = [d for d in out if d["kind"] in ("study", "free", "rev") and max(2, wk["w"]) <= d["w"] <= max(2, wk["w"]) + 1] or [d for d in out if d["kind"] in ("study", "free", "rev") and d["w"] >= N - 1]
                if i["k"] == "dict": c = [d for d in out if any(x.get("p", [0, 0, 0])[1:] == ["read", i["id"]] for x in d["tasks"]) and d["n"] > 7] or c   # the dictation of a text on the day of the text
                d = min(c, key=lambda d: (d["min"] + 25 * (d["kind"] == "free") + 60 * (d["kind"] == "free" and d["min"] + MINS[i["k"]] > 65) + 30 * any(x["k"] == i["k"] for x in d["tasks"]) + 40 * (d["kind"] == "rev") + 15 * (d["w"] != max(2, wk["w"])), d["n"])); has.add(key)
                x = item(lv, i, 0, 1); j = next((n for n, y in enumerate(d["tasks"]) if y["k"] == "sess"), len(d["tasks"])); d["tasks"].insert(j, x); d["min"] += x["m"]   # the session stays the last step
        light = [d for d in out if d["kind"] == "free"] or [d for d in out if d["kind"] == "rev"]; revs = [d for d in out if d["kind"] == "rev"]
        for j, p in enumerate(PLAY.get(lv, [])):   # the playlists of the level one after the other: the video of the light day, a second one on the weekly review
            t = dict(tk("fun", p["t"], ["fun", lv, p["id"]], sub=tr(P.first(p["x"]["ar"]), P.first(p["x"]["en"])), hw="", opt=1), p=[lv, "fun", p["id"]])
            slot = next((i for i, x in enumerate(light[j]["tasks"]) if x["k"] == "fun" and x["go"] == ["watch"]), None) if j < len(light) else None
            if slot is not None: light[j]["tasks"][slot] = t
            else: (light[j] if j < len(light) else revs[j % len(revs)])["tasks"].append(t)
        for j, b in enumerate(JOBS.get(lv, [])): revs[max(1, (j + 1) * len(revs) // (len(JOBS[lv]) + 1)) if len(revs) > 1 else 0]["tasks"].append(tk("beruf", b["de"], ["beruf", b["id"]], sub=T("اختر مجالك: ", "Choose your field: ", "") + tr(b["t"]["ar"], b["t"]["en"]), hw="", opt=1))
        for j, (n, u) in enumerate(WAY.get(lv, [])):   # for whoever wants an Ausbildung: one unit of the course on a weekly review (two in a short plan)
            t = tk("beruf", T(u["t"]["ar"], u["t"]["en"], u["t"]["de"]), ["beruf", "weg", u["id"]], sub=T(f"هدفك Ausbildung؟ الوحدة {n} من {WAY_N}", f"Is an Ausbildung your goal? Unit {n} of {WAY_N}", f"Dein Ziel ist eine Ausbildung? Einheit {n} von {WAY_N}"), mins=45,
                   hw=T("اقرأ الشرح، واعمل الحوار أو النص، ثم ضع علاماتك في آخر الوحدة. الكتابة والكلام في يوم آخر من الأسبوع. ليس هذا هدفك؟ اتركها.", "Read the explanation, do the dialogue or the text, then tick the list at the end. Leave writing and speaking for another day of the week. Not your goal? Skip it.", "Lies die Erklärung, mach den Dialog oder den Text und hak am Ende ab, was stimmt. Schreiben und Sprechen machst du an einem anderen Tag der Woche. Nicht dein Ziel? Lass es aus."), opt=1)
            revs[j * len(revs) // len(WAY[lv])]["tasks"].append(t)
        for d in out:   # a light day that carries a lesson says so
            if d["kind"] == "free" and any(x.get("e") for x in d["tasks"]): d["title"] = T("يوم تثبيت خفيف", "Light catch-up day", "Leichter Übungstag"); d["goal"] = T("أثبّت كلمات الأسبوع بدرس قصير، ثم أستمتع بشيء بالألمانية.", "Settle the week with a short lesson, then enjoy something in German.", "Die Woche mit einer kurzen Lektion festigen, dann etwas Schönes auf Deutsch.")
        for w in range(1, N + 1):
            ch = [c for d in out if d["w"] == w for x in d["tasks"] for c in x.get("xc", [])]; day = next((d for d in reversed(out) if d["w"] == w and d["kind"] == "free"), None) or next((d for d in reversed(out) if d["w"] == w and d["kind"] in ("rev", "study")), None)
            for b in dict.fromkeys(c[0] for c in ch):
                L_ = [c for c in toc if c[0] == b and [c[0], c[2]] in ch]; t = tk("book", f"{L_[0][1]} · Kapitel " + ", ".join(str(c[2]) for c in L_), url=f"{P.BK}/band{b}/#k{L_[0][2]}", sub=T("فصول إضافية من الكتاب، لمن عنده وقت", "extra chapters of the book, if you have time", "weitere Kapitel des Buchs, wenn du Zeit hast"), hw="", opt=1); day["tasks"].append(t)
    def pic(lv, its):
        for i in sorted(its, key=lambda i: {"speak": 0, "write": 1, "read": 2}.get(i["k"], 9)):
            x = IDX.get(("read" if i["k"] in ("voc", "dict") else i["k"], lv, i["id"]), {})
            if x.get("img"): return "learn/img/" + x["img"]
        return None
    FT = {"voc": ("كلمات النص", "Words of the text", "Wörter zum Text"), "test": ("اختبار", "Test", "Test"), "gram": ("قاعدة جديدة", "New grammar", "Neue Grammatik"), "read": ("كلمات وقراءة", "Words and reading", "Wörter und Lesen"), "hear": ("أذنك اليوم", "Train your ear", "Hörtraining"), "speak": ("يوم الكلام", "Speaking day", "Sprechtag"), "write": ("يوم الكتابة", "Writing day", "Schreibtag"), "book": ("يوم الكتاب", "Book day", "Buchtag"), "dict": ("اكتب ما تسمع", "Write what you hear", "Schreib, was du hörst"), "fun": ("شاهد وكرّر", "Watch and repeat", "Sehen und nachsprechen")}
    live_go = ["sess"]
    def live(n, of, goal, second=False):
        prep = [T("اكتب 3 أخطاء من تصحيحات هذا الأسبوع.", "Note 3 mistakes from this week's corrections.", "Notiere 3 Fehler aus den Korrekturen der Woche."), T("جهّز سؤالين لمدرّبك.", "Prepare two questions for your trainer.", "Bereite zwei Fragen vor."), T("كرّر موقف الكلام مرة قبل الحصة.", "Run through the speaking task once before the session.", "Übe die Sprechaufgabe einmal vor dem Termin.")]
        return {"n": n, "of": of, "t": T(f"ستتدرّب مع مدرّبك على: {goal[0]}", f"With your trainer you practise to: {goal[1]}", f"Mit deiner Betreuung übst du: {goal[2]}") if not second else T("محاكاة شفهية للامتحان، ثم علاج نقاط الضعف.", "A spoken exam simulation, then work on weak points.", "Mündliche Prüfungssimulation, dann Arbeit an Schwächen."), "p": prep}
    def rev(lv, w, grams, goal, s=None, ck=(), nw=0):
        g = grams[0] if grams else None; qs = [ask(r[2]) for i in grams for r in IDX["gram", lv, i["id"]]["f"]][:5]
        ts = [warm(), tk("fix", T("افتح التصحيحات الجديدة", "Open your new corrections", "Neue Korrekturen öffnen"), ["alerts"])] + [item(lv, i) for i in ck if i["k"] == "test"] + ([] if any(i["k"] == "test" for i in ck) else [tk("rep", T("أعد أضعف درس في الأسبوع", "Repeat the week's weakest lesson", "Die schwächste Lektion wiederholen"), ["learn", lv])])
        if s: ts.append(tk("sess", T(f"الحصة {s['n']} من {s['of']}", f"Session {s['n']} of {s['of']}", f"Termin {s['n']} von {s['of']}"), live_go, hw=T("ادخل قبل الموعد بخمس دقائق، والكاميرا والميكروفون جاهزان.", "Join five minutes early with camera and microphone ready.", "Fünf Minuten vorher da sein, Kamera und Mikrofon bereit.")))
        return add("rev", w, T("مراجعة الأسبوع", "Weekly review", "Wochenrückblick") if not s else T("مراجعة وحصة مباشرة", "Review and live session", "Rückblick und Live-Termin"), T(f"هدف الأسبوع: {goal[0]}", f"The week's goal: {goal[1]}", f"Wochenziel: {goal[2]}"), ts, live=s, say={"t": T("5 أسئلة سريعة، ثانيتان للتفكير ثم أجب:", "Five quick questions: think two seconds, then answer:", "Fünf schnelle Fragen: zwei Sekunden denken, dann antworten:"), "q": qs, "st": []} if qs else None,
            out=[T(f"{goal[0]}", f"I can {goal[1]}", f"Ich kann {goal[2]}"), T("أنهيت كل دروس الأسبوع بدرجة 80% أو أكثر.", "Every lesson of the week is at 80 % or more.", "Alle Lektionen der Woche liegen bei mindestens 80 %."), T("سلّمت واجب الكتابة وواجب الكلام.", "I handed in the writing and the speaking task.", "Schreib- und Sprechaufgabe sind abgegeben.")], quiz=quiz(lv, grams[-1], 2) if grams else None, img="assets/photo/home.webp")
    def free(lv, w, extra=()):
        m = MISS[(len(out) + zlib.crc32(vol.encode()) % 7) % len(MISS)]
        return add("free", w, T("يوم خفيف", "Light day", "Leichter Tag"), T("راحة مع قليل من الألمانية: عشر دقائق تكفي.", "Rest with a little German: ten minutes are enough.", "Pause mit etwas Deutsch: Zehn Minuten genügen."), [tk("mis", t3(m), hw=T("لا يوجد صح وغلط هنا. المهم أن تستخدم الألمانية خارج الدرس.", "No right or wrong here: just use German outside the lesson.", "Hier gibt es kein Richtig oder Falsch: Nutze Deutsch im Alltag.")), tk("fun", T("فيديو قصير للمتعة", "A short video for fun", "Ein kurzes Video zum Spaß"), ["watch"], hw="", opt=1)] + [item(lv, i, 0, 1) for i in extra], img="assets/photo/home.webp",
            out=[T("استخدمت الألمانية اليوم في شيء حقيقي.", "I used German for something real today.", "Ich habe Deutsch heute im Alltag benutzt.")])

    # ---------- a level course
    m = re.match(r"([abc][12])-(\d+)-(\d+)(p?)$", vol)
    if m:
        lv, D, S, priv = m[1].upper(), int(m[2]), int(m[3]), bool(m[4]); W = COURSE[lv]; N = len(W); fin = {60: 4, 75: 3, 90: 6 if N == 12 else 2}[D]; q = (D - fin) // N
        toc = [c for c in TOC.get(lv, []) if f"{c[0]}/{c[2]}" not in OFF]; nb = 5 if q < 8 else q - 2; slots = N * nb; pk = [int(j * len(toc) / slots) for j in range(slots)] if toc else []; picks = [toc[i] if j == 0 or pk[j - 1] != i else None for j, i in enumerate(pk)]   # one chapter for each study day; with fewer chapters than days some days have none
        pk = sorted(set(pk)); rest = {pk[j]: [[c[0], c[2]] for c in toc[pk[j] + 1:(pk[j + 1] if j + 1 < len(pk) else len(toc))]] for j in range(len(pk))}   # the chapters between two chapters of the plan open together with the first of them
        # the calendar: every seventh day is the weekly review, with the live session as long as the package has one (day 7, 14, 21, …), whatever
        # the number of course weeks; the light days that are left over stand on the sixth day, spread evenly
        M_ = D - fin; R_ = M_ // 7; seven = q == 7 and M_ == 7 * N; sn = 0; st8 = {"g": [], "w": 1, "it": [], "fr": 0}; F_ = max(0, M_ - R_ - N * nb)
        def session():
            nonlocal sn
            if sn >= S: return None
            sn += 1; goal = GOAL[lv, st8["w"]]; return live(sn, S, goal) if not priv else dict(live(sn, S, goal), t=T("حصة خاصة لهدفك أنت: عمل أو امتحان أو مقابلة.", "A private lesson for your own goal: work, exam or interview.", "Eine Einzelstunde für dein Ziel: Beruf, Prüfung oder Gespräch."))
        def due(end=False):
            """the review day and the light day in front of the next study day"""
            while len(out) < M_:
                n_, w = len(out) + 1, st8["w"]; sp = [i for i in st8["it"] if i["k"] == "speak"]
                if n_ % 7 == 0: rev(lv, w, st8["g"][-2:], GOAL[lv, w], session()); out[-1]["img"] = pic(lv, sp) or out[-1]["img"]; st8["g"] = []
                elif end or (n_ % 7 == 6 and (n_ // 7 + 1) * F_ // R_ > st8["fr"]): st8["fr"] += 1; free(lv, w); out[-1]["img"] = pic(lv, st8["it"]) or out[-1]["img"]
                else: return
        tg = []   # the grammar topics taught so far
        def btask(c): return dict(tk("book", f"{c[1]} · Kapitel {c[2]}: {c[3]}", url=f"{P.BK}/band{c[0]}/#k{c[2]}", sub=tr(c[4], c[5])), bk=c[3], **({"xc": rest[toc.index(c)]} if rest.get(toc.index(c)) else {}))
        for wk in W:
            w, it = wk["w"], wk["items"]; of = lambda k, opt=False: [i for i in it if i["k"] == k and bool(i.get("opt")) == opt]; g = of("gram"); goal = GOAL[lv, w]; rd = of("read"); di = [i for i in of("dict", True) if i["id"] in {r["id"] for r in rd}][:1]
            b = [btask(c) for c in picks[(w - 1) * nb:w * nb] if c] or [None] * 3
            ck = of("test"); ex = [i for i in of("read", True) + of("hear", True) + of("write", True)]
            # the lessons open one after the other on the platform: the days keep exactly that order
            core = [i for i in it if not i.get("opt") and i["k"] not in ("test", "mock", "exam")]; n = 5 if q < 8 else q - 2; k = min(n, len(core)); mi = [MINS[i["k"]] for i in core]
            def cut(c, k):
                """k consecutive groups with the smallest longest day (speaking and writing not on the same day if possible)"""
                if k == 1: return [c], sum(MINS[i["k"]] for i in c) + 25 * ({"speak", "write"} <= {i["k"] for i in c})
                best = None
                for x in range(1, len(c) - k + 2):
                    r, m0 = cut(c[x:], k - 1); m1 = max(m0, cut(c[:x], 1)[1])
                    if best is None or m1 < best[1]: best = ([c[:x]] + r, m1)
                return best
            G = [[x, None] for x in cut(core, k)[0]]; bks = [x for x in b if x]
            for x in G:   # dictation on the day of its text
                if di and any(i["k"] in ("read", "voc") and i["id"] == di[0]["id"] for i in x[0]): x[0] = x[0] + di; break
            gap = max(1, len(G) // max(1, len(bks)))
            for j, bk in enumerate(bks):
                if len(G) < n: G.insert(min(len(G), (j + 1) * gap + j), [[], bk]); continue
                free_ = [x for x in G if not x[1]]; x = min(free_ or G, key=lambda x: sum(MINS[i["k"]] for i in x[0]) + 30 * any(i["k"] in ("speak", "write") for i in x[0])); x[1] = bk
            have = [x for x in G if x[1]]   # the chapters of the week in their order, day after day
            for x, bk in zip(have, bks): x[1] = bk
            pool_ = iter(of("hear", True) + of("read", True))
            while len(G) < n:
                x = next(pool_, None)
                if not x: break
                G.insert(-1, [[x], None])
            ws = words(lv, rd + of("voc") + of("hear") + of("fun") + of("speak") + ex); used = 0
            for j, (its, bk) in enumerate(G):
                if not its and not bk: continue
                k0 = next((k for k in ("speak", "write", "read", "hear", "gram") if any(i["k"] == k for i in its)), its[0]["k"] if its else "book")
                own = words(lv, its) or ws[used:used + 6]; used += 0 if words(lv, its) else 6; gr = [i for i in its if i["k"] == "gram"]; tg += gr; gr = gr or tg[-1 - j % min(2, len(tg)):][:1] if tg else []   # a day without new grammar: one of the last two topics that were taught
                cn = can(lv, its, bk.get("bk") if bk else None); sy = say(lv, its) or (say(lv, gr) if gr else None)
                extra = []
                if lv in ("B2", "C1") and S == 10 and not priv and k0 == "speak":
                    hn = (w - 1) + (12 if lv == "C1" else 0)
                    if hn < 24: u = HIRE["units"][hn]; extra = [tk("hire", u["t"]["de"], ["hire", u["id"]], sub=tr(u["t"]["ar"], u["t"]["en"]), opt=1)]
                if not seven: due(); st8.update(w=w, it=it); st8["g"] += [i for i in its if i["k"] == "gram"]
                add("study", w, t3(FT[k0]), T("اليوم: ", "Today: ", "Heute: ") + (cn[0] if cn else ""), [warm()] + [item(lv, i) for i in its] + ([{k: v for k, v in bk.items() if k != "bk"}] if bk else []) + extra, pic(lv, its) or (("learn/img/" + IDX["read", lv, rd[0]["id"]]["img"]) if rd and IDX["read", lv, rd[0]["id"]].get("img") else None),
                    words=own[:6], rule=rule(lv, gr[0], j) if gr else None, say=sy, out=cn, quiz=quiz(lv, gr[0], (j * 2) % 4) if gr else None)
            if not seven:   # the weekly test closes the last study day of its week, so the lessons keep their order
                for i in ck: x = item(lv, i); out[-1]["tasks"].append(x); out[-1]["min"] += x["m"]
                continue
            st8.update(w=w, it=it); s = session()
            while len(out) < w * q - 1: free(lv, w, ex[:1] if len(out) + 2 == w * q else ex[1:2]); out[-1]["img"] = pic(lv, of("write")) or pic(lv, ex) or out[-1]["img"]
            rev(lv, w, g, goal, s, ck); out[-1]["img"] = pic(lv, of("speak")) or out[-1]["img"]   # the last day of the week: everything is done, then the trainer
        if not seven: due(True)
        assert sn == S, (vol, sn, S)
        last = [i for i in W[-1]["items"] if i["k"] in ("mock", "exam")]; mk = [i for i in last if i["k"] == "mock"]; xm = [i for i in last if i["k"] == "exam"]
        g3 = [i for w in W for i in w["items"] if i["k"] == "gram"]; g3 = [g3[0], g3[len(g3) // 2], g3[-1]]
        nx = {"A1": "A2", "A2": "B1", "B1": "B2", "B2": "C1", "C1": None}[lv]; w = N
        F = {"g": lambda: add("final", w, T("أصعب 3 قواعد", "Your 3 hardest topics", "Deine 3 schwersten Themen"), T("أقفل نقاط ضعفي قبل الامتحان.", "Close the gaps before the exam.", "Lücken vor der Prüfung schließen."), [warm()] + [item(lv, i) for i in g3], rule=rule(lv, g3[1], 1), quiz=quiz(lv, g3[1], 4), out=[T("أشرح كل قاعدة بمثال من عندي.", "I can explain each rule with my own example.", "Ich erkläre jede Regel mit einem eigenen Beispiel.")]),
             "m": lambda: add("final", w, T("امتحان تجريبي كامل", "Full mock exam", "Komplette Probeprüfung"), T("أعرف درجتي الآن في كل جزء.", "I know my score in every part.", "Ich kenne mein Ergebnis in jedem Teil."), [item(lv, i) for i in mk], out=[T("كتبت درجة كل جزء، وعرفت أضعف جزء.", "I noted every score and know my weakest part.", "Alle Ergebnisse sind notiert; ich kenne den schwächsten Teil.")]),
             "f": lambda: add("final", w, T("علاج الأخطاء", "Repair day", "Fehler beheben"), T("أفهم كل خطأ وقعت فيه في الامتحان التجريبي.", "I understand every mistake of the mock exam.", "Ich verstehe jeden Fehler der Probeprüfung."), [tk("fix", T("تصحيحات الكتابة والكلام", "Writing and speaking corrections", "Korrekturen zu Schreiben und Sprechen"), ["alerts"]), tk("rep", T("تدريبات أضعف جزء", "Practice for your weakest part", "Übungen zum schwächsten Teil"), ["prep", lv])], out=[T("أعرف كيف أتجنب أكثر 3 أخطاء تكررت.", "I know how to avoid my 3 most frequent mistakes.", "Ich weiß, wie ich meine 3 häufigsten Fehler vermeide.")]),
             "s": lambda: add("final", w, T("كلام وكتابة تحت الوقت", "Speaking and writing, timed", "Sprechen und Schreiben auf Zeit"), T("أنهي الجزأين في وقتهما.", "Finish both parts in time.", "Beide Teile in der Zeit schaffen."), [item(lv, next(i for x in reversed(W) for i in x["items"] if i["k"] == "write")), item(lv, next(i for x in reversed(W) for i in x["items"] if i["k"] == "speak"))], out=[T("أنهيت الجزأين قبل انتهاء الوقت.", "I finished both parts before the time was up.", "Beide Teile waren rechtzeitig fertig.")]),
             "x": lambda: add("final", w, T("يوم الامتحان", "Exam day", "Prüfungstag"), T(f"أنجح في امتحان {lv} وآخذ شهادتي.", f"Pass the {lv} exam and earn my certificate.", f"Die {lv}-Prüfung bestehen und das Zertifikat bekommen."), ([] if fin > 3 else [tk("fix", T("أخطاء الامتحان التجريبي", "The mistakes of the mock exam", "Die Fehler der Probeprüfung"), ["prep", lv], opt=1, hw=T("عشر دقائق قبل الامتحان: اقرأ أسئلتك الخاطئة من الأمس وقل الإجابة الصحيحة بصوت عالٍ.", "Ten minutes before the exam: read yesterday's wrong answers and say the right ones out loud.", "Zehn Minuten vor der Prüfung: Lies deine Fehler von gestern und sprich die richtigen Antworten laut."))]) + [item(lv, i) for i in xm], out=[T("سلّمت الامتحان كاملًا.", "I handed in the whole exam.", "Ich habe die ganze Prüfung abgegeben.")]),
             "c": lambda: add("final", w, T("احتفل، ثم الخطوة التالية", "Celebrate, then the next step", "Feiern – und weiter"), T("شهادتك معك، والطريق مفتوح.", "The certificate is yours and the road is open.", "Das Zertifikat ist da, der Weg ist frei."), [tk("cert", T("حمّل شهادتك وشاركها", "Download and share your certificate", "Zertifikat herunterladen und teilen"), ["certs"], hw=""), tk("rep", T(f"افتح أول درس في {nx}", f"Open the first {nx} lesson", f"Die erste {nx}-Lektion öffnen") if nx else T("اقرأ مقالًا كل يوم حتى تحافظ على مستواك", "Read one article a day to keep your level", "Lies jeden Tag einen Artikel, damit dein Niveau bleibt"), ["learn", nx] if nx else ["mag"], hw=T("قل لنفسك أمام المرآة ثلاث جمل عن رحلتك حتى اليوم.", "Tell yourself three sentences about your journey so far.", "Sag dir drei Sätze über deinen Weg bis heute."), mins=20)], out=[T(f"أنهيت {lv} بالكامل. مبروك!", f"I have completed {lv}. Congratulations!", f"{lv} ist geschafft. Herzlichen Glückwunsch!")])}
        for k in {2: "mx", 3: "mxc", 4: "mfxc", 6: "gsmfxc"}[fin]: F[k]()
        if fin == 2: F_last = out[-1]; F_last["tasks"].append(tk("cert", T("حمّل شهادتك", "Download your certificate", "Zertifikat herunterladen"), ["certs"], hw="", opt=1))
        if lv == "C1":   # the 16 chapters of the C1 book page by page: one or two pages on every day of the plan (bp = the pages that make the step done)
            PG_ = [(("start", "text"), "Lesen und Hören", 20), (("words",), "Wörter", 15), (("gram",), "Grammatik", 15), (("ex",), "Übungen", 20), (("speak",), "Sprechen und Schreiben", 20)]
            CH_ = [c["t"] for c in json.loads((P.D.parents[1] / "public/learn/lv/C1/book.json").read_text(encoding="utf-8"))["ch"]]; days_ = [d for d in out if d["kind"] in ("study", "free")]
            st_ = [dict(tk("book", f"C1-Buch · Kapitel {c + 1} · {nm}", ["book", str(c + 1), pg[0]], sub=CH_[c], mins=mi_), bp=list(pg)) for c in range(16) for pg, nm, mi_ in PG_]
            spread(days_, st_)
        kbweeks(lv, N); fill(lv, W, N, toc, rest)
        if lv == "C1":   # C1 takes about 150 hours (Goethe-Institut: 200 units on top of B2); the lessons alone are about 90. Optional work with the text of the day fills the rest: summarise, present, rewrite.
            DEEP = {
                "read": (25, T("لخّص نص اليوم في 120–150 كلمة", "Summarise today's text in 120–150 words", "Den Text von heute in 120–150 Wörtern zusammenfassen"), T("بكلماتك أنت: الفكرة الأساسية، حجّتان، والنتيجة. لا تنسخ أي جملة.", "In your own words: main idea, two arguments, conclusion. Do not copy a sentence.", "Mit eigenen Worten: Kernaussage, zwei Argumente, Fazit. Keinen Satz abschreiben.")),
                "hear": (20, T("خذ ملاحظات واعرض المضمون في 90 ثانية", "Take notes and report the content in 90 seconds", "Notizen machen und den Inhalt in 90 Sekunden wiedergeben"), T("اسمع مرة ثانية دون النص، واكتب كلمات مفتاحية فقط، ثم سجّل العرض لنفسك واسمعه.", "Listen again without the text, write key words only, then record your report and listen to it.", "Noch einmal ohne Text hören, nur Stichwörter notieren, dann den Bericht aufnehmen und anhören.")),
                "speak": (20, T("سجّل نسخة ثانية أدقّ", "Record a second, more precise version", "Eine zweite, genauere Fassung aufnehmen"), T("استبدل خمس كلمات عامة بكلمات أدق، وأضف مثالًا واعتراضًا وردًا عليه.", "Replace five general words with precise ones; add an example, an objection and your answer to it.", "Fünf allgemeine Wörter durch genaue ersetzen; ein Beispiel, einen Einwand und deine Antwort darauf ergänzen.")),
                "write": (20, T("حرّر نصك مرة ثانية", "Revise your text", "Den eigenen Text überarbeiten"), T("ثلاث قراءات: ترتيب الأفكار، ثم الروابط، ثم الأسلوب (جملتان بأسلوب اسمي).", "Three readings: order of ideas, then connectors, then style (two sentences in nominal style).", "Dreimal lesen: Aufbau, dann Konnektoren, dann Stil (zwei Sätze im Nominalstil).")),
                "gram": (20, T("استخدم قاعدة اليوم في موضوع تخصصك", "Use today's rule on a topic of your field", "Die Regel von heute in einem Thema deines Fachs anwenden"), T("اكتب ست جمل عن عملك أو دراستك، ثم قلها دون النظر إلى الورقة.", "Write six sentences about your work or studies, then say them without looking.", "Sechs Sätze über deine Arbeit oder dein Studium schreiben, dann frei sprechen.")),
                "mag": (20, T("اقرأ مقالًا واجمع خمس عبارات", "Read an article and collect five expressions", "Einen Artikel lesen und fünf Wendungen sammeln"), T("اختر تعبيرات تصلح للنقاش، واكتب جملة جديدة بكل واحد منها.", "Choose expressions that are useful in a discussion and write a new sentence with each.", "Wendungen wählen, die in einer Diskussion helfen, und mit jeder einen neuen Satz schreiben.")),
                "talk": (25, T("عرض من ثلاث دقائق عن موضوع الأسبوع", "A three-minute talk on the topic of the week", "Drei-Minuten-Vortrag zum Thema der Woche"), T("مقدمة، نقطتان بأمثلة، خاتمة وسؤال للجمهور. سجّله وقسه بالوقت.", "Introduction, two points with examples, a close and a question to the audience. Record it against the clock.", "Einleitung, zwei Punkte mit Beispielen, Schluss und eine Frage ans Publikum. Mit Uhr aufnehmen."))}
            for d in out:
                if d["kind"] not in ("study", "free", "rev"): continue
                ks_ = [k for k in ("read", "hear", "write", "speak", "gram") if any(x["k"] == k for x in d["tasks"])][:2]
                ks_ = (["talk", "mag"] if d["kind"] == "free" else ["mag"] if d["kind"] == "rev" else ks_ + ["mag"] * (2 - len(ks_)))
                for k in ks_: m_, ti_, hw_ = DEEP[k]; d["tasks"].append(dict(tk("mis", ti_, ["mag"] if k == "mag" else None, mins=m_, hw=hw_, opt=1), s=T("تعميق", "Go deeper", "Vertiefung")))
        LVS = ("A1", "A2", "B1", "B2", "C1"); second(lv); recall(lv, [(l, i) for l in LVS[:LVS.index(lv)][-1:] for w in COURSE[l] for i in w["items"] if i["k"] == "gram"]); beside(lv)
        for d in out:
            # no day asks for more than two hours, and the first week starts gently, so that the habit grows: what is over that stays in the plan, but the student may leave it out
            cap = 90 if d["n"] <= 3 else 105 if d["n"] <= 7 else 120
            for k_ in ("mis", "dict", "fun", "kb", "kb", "kb"):
                if d["min"] <= cap or any(x["k"] in ("mock", "exam") for x in d["tasks"]) and k_ != "kb": continue
                c_ = [x for x in d["tasks"] if x["k"] == k_ and not x.get("o")]
                if c_: c_[-1]["o"] = 1; d["min"] -= c_[-1]["m"]
            # a day with this much to do is not a light day
            if d["kind"] == "free" and d["min"] > 45: d["title"] = T("يوم الكتاب والتعويض", "Book and catch-up day", "Buch- und Nachholtag"); d["goal"] = T("لا درس جديد اليوم: أكمل صفحات الكتاب وما فاتك هذا الأسبوع.", "No new lesson today: finish the book pages and whatever is left of this week.", "Heute keine neue Lektion: Buchseiten und Offenes aus dieser Woche schaffen."); d["out"] = [T("أنهيت خطوات هذا الأسبوع، ولا شيء متأخر.", "I finished this week's steps; nothing is left behind.", "Ich habe die Schritte dieser Woche geschafft; nichts ist offen.")]
            assert d["min"] <= 120, (vol, d["n"], d["min"])
        if lv == "C1":   # said openly: the required steps alone stay a little below the guide value for C1 (docs/content/LEARNING_STRATEGY.md, section 3)
            out[0]["goal"] += " " + T("للعلم: الخطوات الأساسية نحو 90 ساعة، والاختيارية نحو 55 ساعة أخرى. من يريد امتحان C1 يحتاج إلى معظم الخطوات الاختيارية أيضًا.", "Good to know: the required steps take about 90 hours, the optional ones about 55 more. If you want to take a C1 exam, do most of the optional steps as well.", "Gut zu wissen: Die Pflichtschritte dauern etwa 90 Stunden, die freiwilligen noch einmal etwa 55. Für eine C1-Prüfung brauchst du auch die meisten freiwilligen Schritte.")
        assert len(out) == D, (vol, len(out), D); return out

    # ---------- exam training: eight weeks, each with one part of the exam in focus
    if vol.startswith("exam-"):
        lv = vol[5:].upper(); it = lambda k: [i for w in COURSE[lv] for i in w["items"] if i["k"] == k]; pool = {k: iter(it(k) * 4) for k in ("read", "hear", "write", "speak", "gram")}; ts = it("test"); nxt = lambda k: next(pool[k]); sno = 0
        TH = [(("تعرّف على الامتحان", "Know the exam", "Die Prüfung kennenlernen"), ("أعرف شكل كل جزء ونقاط ضعفي.", "I know every part and my weak points.", "Ich kenne jeden Teil und meine Schwächen."), ["prep", "read", "hear", "write", "speak"]), (("القراءة", "Reading", "Lesen"), ("أجد الإجابة بسرعة وأنهي الجزء في وقته.", "I find answers fast and finish on time.", "Ich finde Antworten schnell und werde rechtzeitig fertig."), ["read", "read", "gram", "read", "write"]),
              (("الاستماع", "Listening", "Hören"), ("أفهم الموضوع من أول مرة والتفاصيل من الثانية.", "Topic the first time, details the second.", "Beim ersten Hören das Thema, beim zweiten die Details."), ["hear", "hear", "gram", "hear", "speak"]), (("الكتابة", "Writing", "Schreiben"), ("أكتب كل النقاط بالترتيب وفي الوقت.", "I cover every point, in order and on time.", "Ich bearbeite alle Punkte geordnet und in der Zeit."), ["write", "gram", "write", "hear", "write"]),
              (("الكلام", "Speaking", "Sprechen"), ("أقدّم موضوعًا وأناقش وأتفق مع شريك.", "I present, discuss and agree with a partner.", "Ich präsentiere, diskutiere und einige mich."), ["speak", "read", "speak", "gram", "speak"]), (("كل الأجزاء بالوقت", "All parts, timed", "Alle Teile auf Zeit"), ("أحافظ على الوقت في كل جزء.", "I keep to the time in every part.", "Ich halte in jedem Teil die Zeit ein."), ["read", "hear", "write", "speak", "gram"]),
              (("نقاط الضعف", "Weak points", "Schwächen"), ("أرفع أضعف جزء عندي 10 درجات.", "I raise my weakest part by 10 points.", "Mein schwächster Teil wird 10 Punkte besser."), ["gram", "write", "hear", "read", "speak"]), (("محاكاة كاملة", "Full simulation", "Volle Simulation"), ("أدخل الامتحان وأنا أعرف كل خطوة.", "I walk in knowing every step.", "Ich gehe in die Prüfung und kenne jeden Schritt."), ["mock", "write", "speak", "read", "hear"])]
        for w, (tt, gg, ks) in enumerate(TH, 1):
            grs = []
            for j, k in enumerate(ks):
                its = []; first = []
                if k == "prep": first = [tk("rep", T("شكل الامتحان ونصائحه", "Exam format and tips", "Prüfungsformat und Tipps"), ["prep", lv], hw=T("اكتب وقت كل جزء على ورقة وعلّقها أمامك.", "Write the time of each part on a note in front of you.", "Schreib die Zeit jedes Teils auf einen Zettel."))]; its = [ts[0]] if ts else []
                elif k == "mock": first = [tk("mock", f"Modelltest {lv}", ["prep", lv, "mock"])]
                else: its = [nxt(k)] + ([nxt({"read": "gram", "hear": "gram", "gram": "read", "speak": "hear"}[k])] if k != "write" else [])
                gr = [i for i in its if i["k"] == "gram"] or [nxt("gram")]; grs += gr[:1]; ci = [i for i in its if (i["k"], lv, i["id"]) in IDX]
                add("study", w, t3(tt), t3(gg), [warm()] + first + [item(lv, i) for i in its], pic(lv, ci), words=words(lv, ci)[:6], rule=rule(lv, gr[0], j), say=say(lv, ci or gr), out=can(lv, ci) or [T("كتبت درجتي في كل جزء.", "I noted my score in every part.", "Ich habe mein Ergebnis pro Teil notiert.")], quiz=quiz(lv, gr[0], (j * 2) % 4))
            s = None
            if w % 2 == 0: sno += 1; s = live(sno, 4, gg)
            free(lv, w); rev(lv, w, grs[:3], gg, s, [ts[w // 2 - 1]] if w in (4, 6) and len(ts) > w // 2 - 1 else ()); out[-1]["out"][0] = t3(gg); out[-1]["goal"] = t3(gg)
        add("final", 8, T("مراجعة الجزء الأضعف", "Weakest part once more", "Der schwächste Teil"), T("آخر تدريب مركّز.", "The last focused practice.", "Die letzte gezielte Übung."), [warm(), item(lv, nxt("read")), item(lv, nxt("hear"))], out=[T("80% أو أكثر في الاثنين.", "80 % or more in both.", "Mindestens 80 % in beiden."), T("في آخر نموذج كامل وصلت إلى 60% أو أكثر في كل جزء. إذا لا، أتكلم مع مدرّبي عن موعد الامتحان.", "In my last full practice paper I reached 60 % or more in every part. If not, I talk to my trainer about the exam date.", "Im letzten kompletten Modelltest hatte ich in jedem Teil mindestens 60 %. Wenn nicht, spreche ich mit meiner Betreuung über den Prüfungstermin.")])
        add("final", 8, T("كتابة وكلام بالوقت", "Writing and speaking, timed", "Schreiben und Sprechen auf Zeit"), T("أنهي الجزأين في وقتهما.", "Finish both parts in time.", "Beide Teile in der Zeit schaffen."), [item(lv, nxt("write")), item(lv, nxt("speak"))], out=[T("سلّمت الاثنين قبل انتهاء الوقت.", "Both handed in before time was up.", "Beides rechtzeitig abgegeben.")])
        add("final", 8, T("الأوراق والهدوء", "Papers and calm", "Unterlagen und Ruhe"), T("كل شيء جاهز للغد.", "Everything is ready for tomorrow.", "Alles ist bereit für morgen."), [tk("rep", T("اقرأ نصائح كل جزء مرة أخيرة", "Read the tips once more", "Die Tipps noch einmal lesen"), ["prep", lv], hw=T("جهّز بطاقة الهوية وقلمين والعنوان، ونم مبكرًا.", "Get your ID, two pens and the address ready, and sleep early.", "Ausweis, zwei Stifte und Adresse bereitlegen, früh schlafen."))], out=[T("حقيبتي جاهزة وأعرف الطريق.", "My bag is packed and I know the way.", "Die Tasche ist gepackt und ich kenne den Weg.")])
        add("final", 8, T("يوم الامتحان", "Exam day", "Prüfungstag"), T("أتنفس، أقرأ كل سؤال مرتين، وأجيب عن كل شيء.", "Breathe, read each question twice, answer everything.", "Durchatmen, jede Frage zweimal lesen, alles beantworten."), [tk("mis", T("اكتب لنا كيف كان كل جزء، وأرسل نتيجتك الرسمية عندما تصل", "Tell us how each part went, and send your official result when it arrives", "Schreib uns, wie jeder Teil lief, und schick dein offizielles Ergebnis, wenn es da ist"), ["msgs"], hw="", mins=5)], out=[T("دخلت الامتحان. النتيجة التي تُحسب هي نتيجة مركز الامتحان، وما أكتبه هنا هو رأيي أنا.", "I took the exam. The result that counts is the one from the exam centre; what I write here is my own impression.", "Ich war in der Prüfung. Es zählt das Ergebnis des Prüfungszentrums; was ich hier schreibe, ist mein eigener Eindruck.")])
        has = {tuple(x["p"]) for d in out for x in d["tasks"] if x.get("p")}   # nobody goes to the exam with a lesson of the level left out
        for i in [i for k in ("gram", "read", "hear", "write", "speak") for i in it(k) if (lv, k, i["id"]) not in has]:
            d = min((d for d in out if d["kind"] == "study" and d["w"] > 1), key=lambda d: (d["min"] + 30 * any(x["k"] == i["k"] for x in d["tasks"]), d["n"])); x = item(lv, i); d["tasks"].append(x); d["min"] += x["m"]
        if lv in CB["tests"]:
            b = CB["tests"][lv]
            for w, u in enumerate(b[2], 1):   # the model test of the book gets the quiet day of its week, not a day with writing or speaking
                d = next((d for d in out if d["w"] == w and d["kind"] == "free"), None)
                if not d: kbput(w, [kbt(b, [u], mins=60)]); continue
                d.update(kind="study", title=T("نموذج امتحان من الكتاب", "Model test from the book", "Modelltest aus dem Buch"), goal=T("أحل نموذجًا كاملًا في ساعة وأعرف أين أفقد الدرجات.", "Do a whole model test in one hour and see where I lose points.", "Einen Modelltest in einer Stunde lösen und sehen, wo ich Punkte verliere."), tasks=[warm(), kbt(b, [u], mins=60)] + [x for x in d["tasks"] if x["k"] == "fun"],
                    out=[T("حللت النموذج في ساعة واحدة وبدون قاموس.", "I did the test in one hour without a dictionary.", "Ich habe den Test in einer Stunde ohne Wörterbuch gelöst."), T("كتبت أخطائي في ورقة، وعرفت الجزء الذي سأتدرب عليه.", "I wrote down my mistakes and know which part to practise.", "Ich habe meine Fehler notiert und weiß, welchen Teil ich übe.")]); d["min"] = sum(x["m"] for x in d["tasks"] if not x.get("o"))
        else:   # no book of model tests for this level: the exams 1 to 3 of the app get the quiet days of weeks 3, 5 and 7, number 4 is the one of the last week (the package promises four)
            for no, w in enumerate((3, 5, 7), 1):
                d = next(d for d in out if d["w"] == w and d["kind"] == "free")
                d.update(kind="study", title=T(f"الامتحان التجريبي {no} من 4", f"Mock exam {no} of 4", f"Probeprüfung {no} von 4"), goal=T("أحل امتحانًا كاملًا بالوقت وأعرف أين أفقد الدرجات.", "Do a whole exam against the clock and see where I lose points.", "Eine ganze Prüfung auf Zeit machen und sehen, wo ich Punkte verliere."), tasks=[warm(), tk("mock", f"Modelltest {lv} · {no}", ["prep", lv, f"mock{no}"])] + [x for x in d["tasks"] if x["k"] == "fun"],
                    out=[T("كتبت درجتي في كل جزء.", "I noted my score in every part.", "Ich habe mein Ergebnis pro Teil notiert."), T("عرفت الجزء الذي سأتدرب عليه هذا الأسبوع.", "I know which part to practise next.", "Ich weiß, welchen Teil ich als Nächstes übe.")]); d["min"] = sum(x["m"] for x in d["tasks"] if not x.get("o"))
            for d in out:
                for x in d["tasks"]:
                    if x["k"] == "mock" and x["go"][-1] == "mock": x["go"][-1] = "mock4"; x["t"] = f"Modelltest {lv} · 4"
        second(lv)
        assert len(out) == 60, len(out); return out

    # ---------- speaking club: four topics in thirty days
    if vol.startswith("club-"):
        lv = vol[5:].upper(); sp = [x for (k, l, _), x in IDX.items() if k == "speak" and l == lv]; he = [x for (k, l, _), x in IDX.items() if k == "hear" and l == lv]; I = lambda k, x: {"k": k, "id": x["id"], "t": x.get("title") or x.get("t"), "go": [k, lv, x["id"]]}
        for w, tp in enumerate(TOPIC, 1):
            a, b, h = sp[(2 * w - 2) % len(sp)], sp[(2 * w - 1) % len(sp)], he[(w * 3) % len(he)]; g5 = T(f"أتكلم 5 دقائق عن: {tp[0]}.", f"I speak for 5 minutes about: {tp[1].lower()}.", f"Ich spreche fünf Minuten über: {tp[2]}."); A, B, Hh = I("speak", a), I("speak", b), I("hear", h)
            line = lambda x: [l[1] for l in (x.get("lines") or [])][:4]
            add("study", w, t3(tp), g5, [warm(), item(lv, A)], pic(lv, [A]), words=words(lv, [A])[:6], say=say(lv, [A]), out=can(lv, [A]))
            add("study", w, T("كرّر مثل الأصل", "Shadow the original", "Nachsprechen wie im Original"), g5, [tk("speak", a["title"], A["go"], hw=T("شغّل كل جملة وكرّرها معها في نفس اللحظة، ثلاث مرات.", "Play each line and speak along with it, three times.", "Jeden Satz abspielen und gleichzeitig mitsprechen, dreimal."))], pic(lv, [A]), say={"t": T("جمل التدريب:", "Your lines:", "Deine Sätze:"), "q": line(a), "st": []}, out=[T("أقول الجمل الأربع بنفس السرعة والنغمة.", "I say the four lines with the same speed and melody.", "Ich spreche die vier Sätze mit gleichem Tempo und gleicher Melodie.")])
            add("study", w, t3(FT["hear"]), g5, [warm(), item(lv, Hh)], None, words=words(lv, [Hh])[:6], say=say(lv, [Hh]), out=can(lv, [Hh]))
            add("study", w, t3(FT["speak"]), g5, [item(lv, B)], pic(lv, [B]), words=words(lv, [B])[:6], say=say(lv, [B]), out=can(lv, [B]))
            s = {"n": w, "of": 4, "t": T(f"محادثة جماعية: {tp[0]}. هدفك أن تتكلم 5 دقائق على الأقل.", f"Group talk: {tp[1]}. Aim to speak for at least 5 minutes.", f"Gesprächsrunde: {tp[2]}. Ziel: mindestens 5 Minuten selbst sprechen."), "p": [T("اكتب 3 أسئلة ستسألها للآخرين.", "Write 3 questions for the others.", "Schreib 3 Fragen an die anderen."), T("جهّز جملة البداية: Ich möchte etwas über … sagen.", "Have your opener ready: Ich möchte etwas über … sagen.", "Leg dir den Anfang zurecht: Ich möchte etwas über … sagen.")]}
            add("rev", w, T("يوم الحصة", "Session day", "Gesprächsrunde"), g5, [warm(), tk("sess", T(f"الحصة {w} من 4", f"Session {w} of 4", f"Runde {w} von 4"), live_go, hw=T("تكلّم أول واحد. الخطأ في الحصة مكسب وليس مشكلة.", "Be the first to speak. A mistake in the session is a win.", "Sprich als Erstes. Ein Fehler in der Runde ist ein Gewinn."))], live=s, out=[g5])
            add("study", w, T("استخدم التصحيحات", "Use the corrections", "Korrekturen anwenden"), T("أستخدم أهم 3 تصحيحات في جمل من عندي.", "I use the 3 key corrections in my own sentences.", "Ich benutze die 3 wichtigsten Korrekturen in eigenen Sätzen."), [tk("fix", T("تصحيحات الحصة", "Corrections of the session", "Korrekturen der Runde"), ["alerts"]), tk("speak", T("سجّل نفس الموضوع من جديد", "Record the topic again", "Das Thema neu aufnehmen"), B["go"])], out=[T("تسجيلي الجديد أفضل من الأول.", "My new recording is better than the first.", "Meine neue Aufnahme ist besser als die erste.")]); free(lv, w)
        x = I("speak", sp[0]); add("final", 4, T("قارن نفسك بأول يوم", "Compare yourself with day 1", "Vergleich dich mit Tag 1"), T("أسمع الفرق بأذني.", "Hear the difference yourself.", "Den Unterschied selbst hören."), [item(lv, x)], out=[T("سمعت أول تسجيل وآخر تسجيل، وعرفت أين تحسّنت.", "I heard my first and last recording and know what improved.", "Ich habe die erste und letzte Aufnahme gehört und kenne den Fortschritt.")])
        add("final", 4, T("الخطوة التالية", "The next step", "Der nächste Schritt"), T("أحافظ على 10 دقائق كلام كل يوم.", "Keep speaking 10 minutes every day.", "Jeden Tag 10 Minuten sprechen – weiter so."), [tk("hw", T("اسأل مدرّبك: على ماذا أركّز الشهر القادم؟", "Ask your trainer what to focus on next month", "Frag nach, worauf du dich als Nächstes konzentrierst"), ["msgs"], hw="", mins=5)], out=[T("عندي هدف كلام واضح للشهر القادم.", "I have a clear speaking goal for next month.", "Ich habe ein klares Sprechziel für den nächsten Monat.")])
        assert len(out) == 30, len(out); return out

    # ---------- the last month of «Ziel Deutschland»: official exam, application, interview, papers
    if vol == "career":
        lv = "B1"; pw = lambda n: words(lv, [{"k": "hear", "id": x["id"]} for x in [v for (k, l, _), v in IDX.items() if k == "hear" and l == lv][n:n + 2]])[:6]
        X = [(("الامتحان الرسمي", "The official exam", "Die offizielle Prüfung"), ("أتدرّب على شكل امتحان B1 الرسمي بالوقت.", "Practise the official B1 format against the clock.", "Das offizielle B1-Format auf Zeit üben."), "learn/img/gen/b1-w8.webp", [("rep", ("شكل الامتحان", "Exam format", "Prüfungsformat"), ["prep", "B1"]), ("read", ("4 نصوص بالوقت", "4 timed texts", "4 Texte auf Zeit"), ["read", "B1"]), ("hear", ("5 تدريبات استماع", "5 listening tasks", "5 Hörübungen"), ["hear", "B1"]), ("write", ("رسالتان في 60 دقيقة", "2 texts in 60 minutes", "2 Texte in 60 Minuten"), ["write", "B1"]), ("mock", ("امتحان تجريبي كامل", "Full mock exam", "Komplette Probeprüfung"), ["prep", "B1", "mock"])], ["Erzählen Sie etwas über sich.", "Wie bereiten Sie sich auf die Prüfung vor?", "Was fällt Ihnen beim Deutschlernen schwer?"]),
             (("السيرة الذاتية والخطاب", "CV and cover letter", "Lebenslauf und Anschreiben"), ("أكتب سيرتي وخطاب الدافع بالألمانية.", "Write my CV and cover letter in German.", "Lebenslauf und Anschreiben auf Deutsch schreiben."), "learn/img/gen/bf-bewerbung.webp", [("beruf", ("كلمات التقديم", "Application words", "Bewerbungswörter"), ["beruf", "bewerbung"]), ("mis", ("سيرة ذاتية في صفحة واحدة: بياناتك، الدراسة، الخبرة، اللغات", "A one-page CV: details, education, experience, languages", "Eine Seite Lebenslauf: Daten, Ausbildung, Erfahrung, Sprachen"), ["beruf", "weg", "az-lebenslauf"]), ("mis", ("خطاب الدافع: لماذا هذه المهنة ولماذا أنت (150 كلمة)", "Cover letter: why this job, why you (150 words)", "Anschreiben: Warum dieser Beruf, warum du (150 Wörter)"), ["beruf", "weg", "az-anschreiben"]), ("fix", ("أرسل الملفين لمدرّبك وطبّق ملاحظاته", "Send both to your trainer and apply the comments", "Beides an die Betreuung schicken und Hinweise einarbeiten"), ["msgs"]), ("beruf", ("حوارات مجالك", "Dialogues of your field", "Dialoge deines Fachs"), ["beruf"])], ["Warum haben Sie sich für diesen Beruf entschieden?", "Was sind Ihre Stärken?", "Welche Erfahrung haben Sie schon?"]),
             (("المقابلة", "The interview", "Das Gespräch"), ("أجيب عن أسئلة المقابلة بثقة.", "Answer interview questions with confidence.", "Fragen im Gespräch sicher beantworten."), "learn/img/gen/b-bw-gespraech.webp", [("interview", ("مقابلة الأوسبيلدونج", "Ausbildung interview", "Ausbildungsgespräch"), ["interview", "ausbildung"]), ("interview", ("أعد المقابلة بعد قراءة التقييم", "Repeat it after reading the feedback", "Nach dem Feedback wiederholen"), ["interview", "ausbildung"]), ("interview", ("مقابلة السفارة", "Embassy interview", "Botschaftsgespräch"), ["interview", "visum"]), ("interview", ("مقابلة وظيفة", "Job interview", "Jobinterview"), ["interview", "callcenter"]), ("interview", ("بروفة كاملة بلا توقف", "Full rehearsal without a break", "Generalprobe ohne Pause"), ["interview"])], ["Warum möchten Sie nach Deutschland kommen?", "Wo sehen Sie sich in fünf Jahren?", "Haben Sie noch Fragen an uns?"]),
             (("الأوراق والسفر", "Papers and travel", "Unterlagen und Reise"), ("أعرف خطواتي وأوراقي القادمة.", "Know my next steps and papers.", "Die nächsten Schritte und Unterlagen kennen."), "learn/img/gen/bf-visum.webp", [("rep", ("خطوات السفر والأوراق", "Steps and paperwork", "Schritte und Unterlagen"), ["beruf", "weg", "az-visum"]), ("beruf", ("ألماني للمكاتب والفيزا", "German for offices and visa", "Deutsch für Ämter und Visum"), ["beruf", "visum"]), ("rep", ("أعد أضعف 3 قواعد", "Repeat your 3 weakest topics", "Die 3 schwächsten Themen wiederholen"), ["gram", "B1"]), ("speak", ("تكلّم 5 دقائق عن خطتك في ألمانيا", "Speak 5 minutes about your plan", "Fünf Minuten über deinen Plan sprechen"), ["speak", "B1"]), ("cert", ("حمّل شهاداتك الثلاث", "Download your three certificates", "Deine drei Zertifikate herunterladen"), ["certs"])], ["Welche Unterlagen brauchen Sie?", "Wann möchten Sie anfangen?", "Wo möchten Sie wohnen?"])]
        gs = [i for w in COURSE["B1"] for i in w["items"] if i["k"] == "gram"]
        for w, (tt, gg, im, rows, qs) in enumerate(X, 1):
            for j, (k, t, go) in enumerate(rows): add("study", w, t3(tt), t3(gg), [warm(), tk(k, t3(t), go, hw=None if k != "mis" else T("اكتب مسودة بسرعة، ثم صحّحها جملة جملة.", "Draft quickly, then correct it sentence by sentence.", "Schnell entwerfen, dann Satz für Satz verbessern."), mins=30 if k == "mis" else None)], im, words=pw(w * 5 + j * 2), rule=rule(lv, gs[(w * 5 + j) % len(gs)], j), say={"t": T("سؤال مقابلة. أجب بثلاث جمل:", "Interview question. Answer in three sentences:", "Interviewfrage. Antworte in drei Sätzen:"), "q": [qs[j % 3]], "st": ["Ich habe …", "Außerdem …", "Zum Beispiel …"]}, out=[t3(gg)], quiz=quiz(lv, gs[(w * 5 + j) % len(gs)], 0))
            rev(lv, w, [gs[(w * 5 + j) % len(gs)] for j in range(2)], gg, live(w, 4, gg)); out[-1]["out"][0] = t3(gg); free(lv, w)
        add("final", 4, T("اكتب خطتك", "Write your plan", "Schreib deinen Plan"), T("خطة واضحة لثلاثة أشهر.", "A clear three-month plan.", "Ein klarer Plan für drei Monate."), [tk("mis", T("اكتب 5 خطوات بتاريخ لكل خطوة", "Write 5 steps with a date each", "5 Schritte mit Datum aufschreiben"), hw=T("خطوة لكل أسبوعين تقريبًا، وكل خطوة شيء يمكن قياسه، مثل: «قدّمت على ثلاث وظائف».", "About one step every two weeks, each one something you can measure, such as “three applications sent”.", "Etwa alle zwei Wochen ein Schritt, jeder messbar, zum Beispiel: „drei Bewerbungen verschickt“."))], out=[T("عندي 5 خطوات بتواريخ.", "I have 5 steps with dates.", "Ich habe 5 Schritte mit Datum.")])
        add("final", 4, T("مبروك!", "Congratulations!", "Glückwunsch!"), T("من أول كلمة إلى B1.", "From the first word to B1.", "Vom ersten Wort bis B1."), [tk("mis", T("احكِ لمدرّبك أين وصلت", "Tell your trainer how far you got", "Erzähl deiner Betreuung, wie weit du bist"), ["msgs"], hw="", mins=5)], out=[T("أنا جاهز لألمانيا.", "I am ready for Germany.", "Ich bin bereit für Deutschland.")])
        assert len(out) == 30, len(out); return out

    # ---------- children: one unit in six days, 30 units, 180 days
    pro = vol == "kids-pro"; sno = 0; img = lambda x: x.lstrip("/")
    for w, u in enumerate(KIDS[:30], 1):
        go = ["kids", u["id"]]; W = [[x[0], x[1] if lang == "ar" else x[2] if lang == "en" else "", img(x[4]) if len(x) > 4 else ""] for x in u["w"]]; S = [[x[0], tr(x[1], x[2]), img(x[3]) if len(x) > 3 else ""] for x in u["s"]]; ut = u["t"]["de"] + (f" · {u['t'][lang]}" if lang != "de" else ""); im = img((u.get("c") or [u.get("img")])[0] if (u.get("c") or u.get("img")) else "learn/img/kids/k1-hallo-c2.webp"); im = im if isinstance(im, str) else "learn/img/kids/k1-hallo-c2.webp"
        K = lambda t, h, k="kids", g=go, mm=None: tk(k, T(*t), g, hw=T(*h), mins=mm)
        add("kids", w, ut, T("أتعلم 5 كلمات جديدة.", "I learn 5 new words.", "Ich lerne 5 neue Wörter."), [K(("اسمع الكلمات واضغط على الصور", "Listen to the words and tap the pictures", "Wörter hören und Bilder antippen"), ("كرّر كل كلمة ثلاث مرات: بصوت عالٍ، ثم همسًا، ثم وأنت تقفز!", "Say each word three times: loud, whispering, and jumping!", "Sag jedes Wort dreimal: laut, leise und beim Hüpfen!"))], im, pics=W[:5], out=[T("أشير إلى 5 أشياء وأسمّيها.", "I point at 5 things and name them.", "Ich zeige auf 5 Dinge und nenne sie.")])
        add("kids", w, ut, T("أشاهد وأغني، وأتعلم 5 كلمات أخرى.", "I watch, sing and learn 5 more words.", "Ich sehe, singe und lerne 5 weitere Wörter."), [K(("شاهد فيديو الوحدة", "Watch the unit's video", "Das Video ansehen"), ("ارفع يدك كلما سمعت كلمة تعرفها.", "Raise your hand when you hear a word you know.", "Heb die Hand, wenn du ein Wort kennst."), "kids", go)], im, pics=W[5:10], out=[T("أعرف 10 كلمات من الوحدة.", "I know 10 words of the unit.", "Ich kenne 10 Wörter der Einheit.")])
        add("kids", w, ut, T("أقول 4 جمل كاملة.", "I say 4 full sentences.", "Ich sage 4 ganze Sätze."), [K(("كرّر الجمل بالميكروفون", "Say the sentences into the microphone", "Die Sätze ins Mikrofon sprechen"), ("قل الجملة لدمية أو لأخيك قبل أن تسجّل.", "Tell the sentence to a toy or your brother or sister first.", "Sag den Satz zuerst einem Kuscheltier oder Geschwisterkind."))], S[0][2] or im, sents=S[:4], out=[T("أقول جملة عن نفسي بدون مساعدة.", "I say a sentence about myself without help.", "Ich sage ohne Hilfe einen Satz über mich.")])
        add("kids", w, ut, T("أقرأ القصة وأمثّلها.", "I read the story and act it.", "Ich lese die Geschichte und spiele sie nach."), [K(("اقرأ قصة لينا وعمر", "Read the story of Lina and Omar", "Die Geschichte von Lina und Omar lesen"), ("اختر دورًا وغيّر صوتك.", "Pick a role and change your voice.", "Wähl eine Rolle und verstell deine Stimme."))], (img(u["c"][1]) if len(u.get("c") or []) > 1 and isinstance(u["c"][1], str) else im), sents=[[d[1], tr(d[2], d[3]), ""] for d in u["d"][:4]], out=[T("أمثّل الحوار مع أحد في البيت.", "I act the dialogue with someone at home.", "Ich spiele den Dialog mit jemandem zu Hause.")])
        add("kids", w, ut, T("ألعب وأجمع كل النجوم.", "I play and collect all the stars.", "Ich spiele und sammle alle Sterne."), [K(("العب ألعاب الوحدة", "Play the unit's games", "Die Spiele der Einheit spielen"), ("نجمتان فقط؟ العب مرة ثانية!", "Only two stars? Play again!", "Nur zwei Sterne? Noch einmal!")), tk("book", T("لوّن صفحات الوحدة في كتابك", "Colour the unit's pages in your book", "Die Seiten der Einheit im Buch ausmalen"), ["mybooks"], hw="", mins=10)], im, pics=W[2:7], out=[T("معي كل نجوم الوحدة.", "I have all the stars of the unit.", "Ich habe alle Sterne der Einheit.")])
        s = None; n12 = [round(30 * (j + 1) / 12) for j in range(12)]
        if pro and w in n12: sno += 1; s = {"n": sno, "of": 12, "t": T("لعب ومحادثة قصيرة مع المدرّب عن آخر الوحدات.", "Games and a short chat with the trainer about the last units.", "Spiele und ein kurzes Gespräch über die letzten Einheiten."), "p": [T("اختر لعبة أو شيئًا تحبه لتعرضه.", "Choose a toy to show.", "Such ein Spielzeug zum Zeigen aus.")]}
        add("kids", w, ut, T("أستخدم الألمانية مع عائلتي.", "I use German with my family.", "Ich benutze Deutsch mit meiner Familie."), [tk("fam", T(u["m"]["ar"], u["m"]["en"], u["m"]["de"]), hw=T("للأهل: امدحوا المحاولة ولا تصحّحوا كل خطأ.", "Parents: praise the attempt, do not correct every mistake.", "Eltern: Lobt den Versuch, korrigiert nicht jeden Fehler."))] + ([tk("sess", T(f"الحصة {sno} من 12", f"Session {sno} of 12", f"Termin {sno} von 12"), live_go, hw="", mins=30)] if s else []), im, live=s, pics=W[:3], out=[T("علّمت شخصًا كلمة ألمانية.", "I taught someone a German word.", "Ich habe jemandem ein deutsches Wort beigebracht.")])
    assert len(out) == 180, len(out); return out

def cover(vol, lang):
    T = P.Lang(lang); m = re.match(r"([abc][12])-(\d+)-(\d+)(p?)$", vol)
    if m: lv = m[1].upper(); return {"t": T(f"خطتي اليومية · {lv}", f"My daily plan · {lv}", f"Mein Tagesplan · {lv}"), "s": T(*P.CAN[lv]), "img": P.PH[lv], "lv": lv, "days": int(m[2]), "sess": int(m[3])}
    k = vol.split("-")[0]; lv = vol[5:].upper()
    return {"exam": lambda: {"t": T(f"تدريب امتحان {lv}", f"{lv} exam training", f"Prüfungstraining {lv}"), "s": T("60 يومًا حتى تدخل الامتحان بثقة.", "60 days to walk in with confidence.", "60 Tage bis zur sicheren Prüfung."), "img": "learn/img/gen/b1-w8.webp", "lv": lv, "days": 60, "sess": 4},
            "club": lambda: {"t": T(f"نادي الكلام · {lv}", f"Speaking Club · {lv}", f"Speaking Club · {lv}"), "s": T("30 يومًا تكسر فيها حاجز الكلام.", "30 days to break the speaking barrier.", "30 Tage, die die Zunge lösen."), "img": "learn/img/gen/a2-freunde.webp", "lv": lv, "days": 30, "sess": 4},
            "career": lambda: {"t": T("الشهر الأخير: إلى ألمانيا", "The last month: to Germany", "Der letzte Monat: nach Deutschland"), "s": T("الامتحان الرسمي والسيرة الذاتية والمقابلة والأوراق.", "Official exam, CV, interview and papers.", "Offizielle Prüfung, Lebenslauf, Gespräch und Unterlagen."), "img": "learn/img/gen/bf-visum.webp", "lv": "B1", "days": 30, "sess": 4},
            "kids": lambda: {"t": T("مغامرتي مع لينا وعمر", "My adventure with Lina and Omar", "Mein Abenteuer mit Lina und Omar"), "s": T("180 يومًا من اللعب والألمانية، ربع ساعة كل يوم.", "180 days of play and German, a quarter of an hour a day.", "180 Tage Spielen und Deutsch, jeden Tag eine Viertelstunde."), "img": "learn/img/kids/k1-hallo-c2.webp", "lv": "A1–A2", "days": 180, "sess": 12 if vol == "kids-pro" else 0}}[k]()

if __name__ == "__main__":
    a = sys.argv[1:]; langs = [a[a.index("--lang") + 1]] if "--lang" in a else ["ar", "en", "de"]; a = [x for x in a if x not in ("--lang", *langs)]
    mode = a[0] if a else "json"; vs = [v for v in a[1:] if v in VOLS] or VOLS
    if mode == "json":
        o = ROOT / "public/learn/daily"; o.mkdir(exist_ok=True)
        for v in vs:
            for l in langs: (o / f"{v}.{l}.json").write_text(json.dumps({"v": 1, "vol": v, **cover(v, l), "d": pages(v, l)}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
            print(v, len(json.loads((o / f"{v}.{langs[0]}.json").read_text())["d"]), "days", round((o / f"{v}.{langs[0]}.json").stat().st_size / 1024), "KB")
    else:
        import daily_pdf; daily_pdf.build(Path(a[1]), vs, langs)
