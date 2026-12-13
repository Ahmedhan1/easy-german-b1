# THE LAST 60 SECONDS – Chapter 25 «Die Unterschrift» (season 5 «Die Reise», B1.2 – season finale)
# Overnight someone wiped the glass board in the workshop – only smears remain, but Lena photographed everything.
# Mira and Elias compare the night roster: the stand-by row for operations management is highlighted, the name
# missing. In the report office Adrian Voss, today's operations manager, stands at the window. The approval box of the
# maintenance order is signed "i. A. – A. V.": he signed on behalf of his boss back then, as deputy. The voice on the
# tape, he says, is not his – and that can be checked. A sealed envelope from his office: the staff list of the night,
# fully blacked out. Lena opens an official file.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 25
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Unterschrift", "الإمضا", "The Signature"),
    T("Zwei Buchstaben in einem Kasten. Und ein Mann am Fenster, der sagt: Ja, die sind von mir.", "حرفين في مربع. وراجل واقف عند الشباك بيقول: أيوه، دول بتوعي.", "Two letters in a box. And a man at the window who says: yes, they're mine."),
    T("Wiederholung B1.2: Konjunktiv II Vergangenheit, Relativsatz mit Präposition, Passiv mit Modalverb, Nominalisierung", "مراجعة B1.2: الـ Konjunktiv II في الماضي، جملة صلة بحرف جر، المبني للمجهول مع Modal، تحويل لاسم", "B1.2 review: past Konjunktiv II, relative clause with preposition, passive with modal, nominalisation"),
    "B1.2", "08:15",
    [T("Die leere Wand", "الحيطة الفاضية", "The wiped board"), T("Der Dienstplan", "جدول الورديات", "The roster"), T("Der Mann am Fenster", "الراجل اللي عند الشباك", "The man at the window"),
     T("Der Umschlag", "الظرف", "The envelope"), T("Die Akte", "الملف", "The file")],
    [
        shot("wiped", 0, I(1, "A"), [
            L("N", "Am Morgen in Elias' Werkstatt. Die Glaswand ist leer. Jemand hat in der Nacht alles abgewischt. Fotos, Fäden, Pfeile – weg.", "الصبح في ورشة إلياس. اللوح الإزاز فاضي. حد مسح كل حاجة بالليل. الصور، والخيوط، والأسهم – راحوا.", "Morning in Elias's workshop. The glass board is empty. Someone wiped everything off in the night. Photos, threads, arrows – gone."),
        ]),
        shot("torch", 0, I(1, "B"), [
            L("LENA", "Halten Sie die Lampe schräg. So. Wer hier gewischt hat, hatte es eilig. Man sieht noch die Spuren vom Stift.", "ميّلي الكشاف. كده. اللي مسح هنا كان مستعجل. لسه آثار القلم باينة.", "Hold the torch at an angle. Like that. Whoever wiped this was in a hurry. You can still see the marks of the pen."),
        ], hot=spot("glass", 62, 10, 32, 70, T("Das Glas", "الإزاز", "The glass"), I(1, "C"), [
            L("N", "Im schrägen Licht: Schlieren, halbe Zahlen, ein Kreis um «23:41». Und ein frischer Fingerabdruck in der Ecke.", "في النور المايل: آثار مسح، ونص أرقام، ودايرة حوالين «23:41». وبصمة صباع جديدة في الركن.", "In the slanted light: smears, half numbers, a circle round «23:41». And a fresh fingerprint in the corner."),
        ], fx={"clues": ["board_wiped", "fresh_print"], "check": {"board": "done"}, "learn": learn(("abwischen", "يمسح", "to wipe off"),)})),
        quiz("q_haetten", 0, I(1, "D"), [
            L("LENA", "Wenn wir gestern keine Fotos gemacht hätten, wäre jetzt alles weg. Aber ich fotografiere alles. Beruflich.", "لو ماكناش صوّرنا امبارح، كان كل حاجة راحت دلوقتي. بس أنا بصوّر كل حاجة. بحكم شغلي.", "If we hadn't taken photos yesterday, everything would be gone now. But I photograph everything. Professionally."),
        ], T("Gibt es Fotos von der Wand?", "فيه صور للوح؟", "Are there photos of the board?"), [
            A("yes", "Ja. Lena hat gestern Fotos gemacht.", "أيوه. لينا صوّرت امبارح.", "Yes. Lena took photos yesterday.", True, T("Richtig: «Wenn wir keine Fotos gemacht hätten» ist irreal – in Wirklichkeit gibt es Fotos.", "صح: «Wenn wir keine Fotos gemacht hätten» مش حقيقي – في الحقيقة فيه صور.", "Right: «Wenn wir keine Fotos gemacht hätten» is unreal – in reality there are photos.")),
            A("no", "Nein, alles ist weg.", "لأ، كل حاجة راحت.", "No, everything is gone.", False, T("«wäre … weg» ist nur gedacht – es ist nicht passiert.", "«wäre … weg» مجرد تخيّل – ماحصلش.", "«wäre … weg» is only imagined – it didn't happen.")),
            A("later", "Sie machen jetzt erst Fotos.", "هيصوّروا دلوقتي بس.", "They're only taking photos now.", False, T("«gestern» – die Fotos gibt es schon.", "«gestern» – الصور موجودة خلاص.", "«gestern» – the photos already exist.")),
        ], T("hätte … gemacht = ist nicht passiert", "hätte … gemacht = ماحصلش", "hätte … gemacht = didn't happen"),
            T("Konjunktiv II Vergangenheit (Wiederholung)", "الـ Konjunktiv II في الماضي (مراجعة)", "Past Konjunktiv II (review)"), "konj2_review",
            fx={"rel": {"lena": 1}}),
        explore("roster", 1, I(2, "A"), L("N", "Im Archiv: Elias und Mira mit dem Dienstplan der Nacht. Kopfhörer, ein Aufnahmegerät, eine Lupe. Sieh dich um.", "في الأرشيف: إلياس وميرا مع جدول ورديات الليلة. سماعات، وجهاز تسجيل، وعدسة مكبّرة. بص حواليك.", "In the archive: Elias and Mira with the night's roster. Headphones, a recorder, a magnifying glass. Look around."), [
            spot("mira", 38, 40, 12, 24, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Wir vergleichen jede Zeile mit der Stimme vom Band. Wer war in dieser Nacht im Dienst und konnte die Kabine anrufen?", "بنقارن كل سطر بالصوت اللي على الشريط. مين كان في الوردية الليلة دي وكان يقدر يتصل بالكابينة؟", "We compare every line with the voice on the tape. Who was on duty that night and could call the booth?"),
            ], fx={"check": {"roster": "done"}}),
            spot("list", 40, 62, 22, 12, T("Der Dienstplan", "الجدول", "The roster"), I(2, "C"), [
                L("N", "Eine Zeile ist gelb markiert: «Bereitschaft Betriebsleitung». In der Spalte für den Namen: nichts. Nur ein Strich.", "سطر متعلّم عليه بالأصفر: «احتياطي إدارة التشغيل». وفي خانة الاسم: ولا حاجة. شَرطة بس.", "One line is highlighted in yellow: «Stand-by, operations management». In the name column: nothing. Just a dash."),
            ], fx={"clues": ["standby_blank"]}),
            spot("elias", 52, 38, 12, 26, T("Elias", "إلياس", "Elias"), I(2, "D"), [
                L("ELIAS", "Die Bereitschaft hatte ein eigenes Telefon. Direkt in die Kabine. Wer an dem Abend Bereitschaft hatte, hat angerufen.", "الاحتياطي كان ليه تليفون مخصوص. على الكابينة على طول. اللي كان احتياطي الليلة دي هو اللي اتصل.", "The stand-by had its own phone. Straight to the booth. Whoever was on stand-by that evening made the call."),
            ], fx={"clues": ["standby_phone"], "rel": {"elias": 1}}),
        ]),
        shot("office", 2, I(3, "A"), [
            L("N", "Im Berichtsbüro. Auf dem Tisch: Ordner, Mappen, der Wartungsauftrag. Am Fenster steht ein Mann im dunklen Mantel und sieht auf die Gleise.", "في مكتب التقارير. على الترابيزة: ملفات، وحوافظ، وأمر الصيانة. وعند الشباك واقف راجل لابس بالطو غامق وبيبص على القضبان.", "In the report office. On the table: binders, folders, the maintenance order. At the window a man in a dark coat stands looking at the tracks."),
        ]),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Siehst du den Mann am Fenster? Adrian Voss. Der Betriebsleiter. Er wartet seit zehn Minuten.", "شايفة الراجل اللي عند الشباك؟ أدريان فوس. مدير التشغيل. مستني من عشر دقايق.", "Do you see the man at the window? Adrian Voss. The operations manager. He's been waiting for ten minutes."),
        ], [
            O("why", "Was will er hier?", "هو عايز إيه هنا؟", "What does he want here?", [
                L("JONAS", "Er hat gehört, dass jemand im Archiv sucht. Er wollte selbst sehen, was. Er hat nicht gesagt, warum.", "سمع إن فيه حد بيدوّر في الأرشيف. وكان عايز يشوف بنفسه بيدوّروا على إيه. ماقالش ليه.", "He heard that someone is searching the archive. He wanted to see for himself what. He didn't say why."),
            ]),
            O("sig", "Wessen Unterschrift steht auf dem Auftrag?", "الإمضا اللي على الأمر بتاعة مين؟", "Whose signature is on the order?", [
                L("JONAS", "Im Kasten «genehmigt»: A. V. Und davor zwei kleine Buchstaben: «i. A.». Im Auftrag. Er hat für jemand anderen unterschrieben.", "في خانة «موافَق عليه»: A. V. وقبلها حرفين صغيرين: «i. A.». يعني بالنيابة. مضى عن حد تاني.", "In the «approved» box: A. V. And in front two small letters: «i. A.». On behalf of. He signed for someone else."),
            ], fx={"clues": ["ia_signature"], "check": {"sig": "done"}}),
            O("word", "Was heißt «i. A.»?", "يعني إيه «i. A.»؟", "What does «i. A.» mean?", [
                L("JONAS", "«Im Auftrag». Man unterschreibt nicht für sich selbst, sondern für einen Chef oder eine Stelle.", "«بالنيابة». مش بتمضي عن نفسك، بتمضي عن مديرك أو عن جهة.", "«On behalf of». You don't sign for yourself, but for a boss or an office."),
            ], keep=True),
        ]),
        typ("q_fuerden", 2, I(3, "C"), [
            L("ADRIAN", "Ja, das ist meine Unterschrift. Ich war damals Stellvertreter. Das ist der Auftrag, für den mein Chef keine Zeit hatte.", "أيوه، دي إمضتي. كنت نايب ساعتها. ده الأمر اللي مديري ماكانش عنده وقت له.", "Yes, that's my signature. I was deputy back then. That's the order for which my boss had no time."),
        ], T("Ergänze: «Das ist der Auftrag, für … mein Chef keine Zeit hatte.»", "كمّل: «Das ist der Auftrag, für … mein Chef keine Zeit hatte.»", "Complete: «Das ist der Auftrag, für … mein Chef keine Zeit hatte.»"),
            ["den"],
            T("Richtig: «der Auftrag» + «für» (Akkusativ) → «für den».", "صح: «der Auftrag» + «für» (Akkusativ) ← «für den».", "Right: «der Auftrag» + «für» (accusative) → «für den»."),
            T("für + Akkusativ, maskulin.", "für + Akkusativ، مذكّر.", "für + accusative, masculine."),
            T("für d _ _", "für d _ _", "für d _ _"),
            T("Relativsatz mit Präposition: für den", "جملة صلة بحرف جر: für den", "Relative clause with preposition: für den"), "relativ_praep_fuer",
            fx={"learn": learn(("der Auftrag, für den …", "الأمر اللي … عشانه", "the order for which …"),)}),
        shot("adrian", 2, I(3, "D"), [
            L("ADRIAN", "Ich habe unterschrieben, was man mir gegeben hat. Das war ein Fehler. Aber die Stimme auf Ihrem Band ist nicht meine. Das können Sie prüfen lassen.", "مضيت على اللي إدّوهولي. وده كان غلط. بس الصوت اللي على الشريط بتاعك مش صوتي. وده تقدري تخلّيهم يتأكدوا منه.", "I signed what I was given. That was a mistake. But the voice on your tape isn't mine. You can have that checked."),
        ], fx={"clues": ["adrian_deputy"], "rel": {"adrian": 1}}),
        shot("envelope", 3, I(4, "A"), [
            L("N", "Eine Stunde später, im Archiv. Auf dem langen Tisch liegt ein versiegelter Umschlag. Absender: das Büro der Betriebsleitung.", "بعد ساعة، في الأرشيف. على الترابيزة الطويلة ظرف مختوم. الراسل: مكتب إدارة التشغيل.", "An hour later, in the archive. A sealed envelope lies on the long table. Sender: the operations management office."),
        ], hot=spot("env", 38, 54, 18, 12, T("Der Umschlag", "الظرف", "The envelope"), I(4, "C"), [
            L("N", "Darin: die Personalliste der Nacht. Jeder Name ist schwarz übermalt. Jede Zeile. Ganz ordentlich, mit Lineal.", "جواه: كشف الموظفين بتاع الليلة دي. كل اسم متغطّي بالأسود. كل سطر. بنظام، بالمسطرة.", "Inside: the staff list for the night. Every name is blacked out. Every line. Very neatly, with a ruler."),
        ], fx={"clues": ["staff_list_redacted"], "check": {"envelope": "done"}})),
        quiz("q_duerfen", 3, I(4, "B"), [
            L("LENA", "Das reicht nicht. Bei einer offiziellen Prüfung dürfen die Namen nicht geschwärzt werden. Das steht im Gesetz.", "ده مش كفاية. في المراجعة الرسمية الأسامي ماينفعش تتغطّى. ده مكتوب في القانون.", "That's not enough. In an official review the names must not be blacked out. That's in the law."),
        ], T("Was bedeutet «Die Namen dürfen nicht geschwärzt werden»?", "يعني إيه «Die Namen dürfen nicht geschwärzt werden»؟", "What does «Die Namen dürfen nicht geschwärzt werden» mean?"), [
            A("forbidden", "Niemand darf die Namen schwärzen.", "ممنوع حد يغطّي الأسامي.", "Nobody is allowed to black out the names.", True, T("Richtig: Passiv mit Modalverb – «dürfen nicht … werden» = es ist verboten, das zu tun.", "صح: المبني للمجهول مع Modal – «dürfen nicht … werden» = ممنوع يتعمل كده.", "Right: passive with a modal – «dürfen nicht … werden» = it is forbidden to do that.")),
            A("must", "Die Namen müssen geschwärzt werden.", "الأسامي لازم تتغطّى.", "The names must be blacked out.", False, T("Das Gegenteil. «dürfen nicht» ist ein Verbot.", "العكس. «dürfen nicht» منع.", "The opposite. «dürfen nicht» is a prohibition.")),
            A("can", "Man kann die Namen nicht lesen.", "مش قادرين نقرا الأسامي.", "You can't read the names.", False, T("Das stimmt gerade – aber der Satz sagt, was erlaubt ist.", "ده صحيح دلوقتي – بس الجملة بتقول إيه المسموح.", "That's true right now – but the sentence says what is allowed.")),
        ], T("dürfen nicht + Partizip + werden = verboten", "dürfen nicht + التصريف التالت + werden = ممنوع", "dürfen nicht + participle + werden = forbidden"),
            T("Passiv mit Modalverb (Wiederholung)", "المبني للمجهول مع Modal (مراجعة)", "Passive with modal (review)"), "passiv_modal_review",
            fx={"learn": learn(("schwärzen", "يغطّي بالأسود", "to black out, redact"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Er sagt, es ist nicht seine Stimme. Und schickt uns eine Liste ohne Namen. Entweder hilft er uns – oder er schützt jemanden.", "بيقول إن ده مش صوته. وبيبعتلنا كشف من غير أسامي. يا إما بيساعدنا – يا إما بيحمي حد.", "He says it isn't his voice. And sends us a list without names. Either he's helping us – or he's protecting someone."),
        ]),
        shot("trays", 4, I(5, "A"), [
            L("N", "Das Prüfbüro der Stadt. Lange Tische, leere Ablagen, Stühle in Reihen. Lena trägt einen schwarzen Ordner.", "مكتب المراجعة بتاع المدينة. ترابيزات طويلة، وأدراج فاضية، وكراسي في صفوف. لينا شايلة ملف أسود.", "The city's review office. Long tables, empty trays, chairs in rows. Lena carries a black binder."),
        ]),
        order("q_pruefung", 4, I(5, "B"), [
            L("LENA", "Ab heute ist das kein privates Projekt mehr. Ich lege die Akte offiziell an. Morgen wird sie geprüft.", "من النهارده ده مابقاش مشروع شخصي. هفتح الملف رسمي. وبكرة هيتراجع.", "From today this is no longer a private project. I'm opening the file officially. Tomorrow it will be reviewed."),
        ], T("Bau den Satz mit dem Nomen «die Prüfung».", "ركّب الجملة بالاسم «die Prüfung».", "Build the sentence with the noun «die Prüfung»."),
            [("tomorrow", "beginnt morgen."), ("file", "der Akte"), ("review", "Die Prüfung")], ["review", "file", "tomorrow"],
            T("Richtig: «Die Prüfung der Akte beginnt morgen.» Aus «die Akte prüfen» wird «die Prüfung der Akte».", "صح: «Die Prüfung der Akte beginnt morgen.» من «die Akte prüfen» بتبقى «die Prüfung der Akte».", "Right: «Die Prüfung der Akte beginnt morgen.» «die Akte prüfen» becomes «die Prüfung der Akte»."),
            T("Nomen + Genitiv, dann das Verb.", "الاسم + الـ Genitiv، وبعدين الفعل.", "Noun + genitive, then the verb."),
            T("Die Prüfung der …", "Die Prüfung der …", "Die Prüfung der …"),
            T("Nominalisierung: prüfen → die Prüfung", "تحويل لاسم: prüfen ← die Prüfung", "Nominalisation: prüfen → die Prüfung"), "nominal_review",
            fx={"clues": ["file_official"], "check": {"file": "done"}, "rel": {"lena": 1}}),
        timed("tray", 4, I(5, "C"), [
            L("N", "In der Ablage: der Ordner, der versiegelte Umschlag, die geschwärzten Seiten, Lenas Stempel. Fehlt noch das Wichtigste: das Band. Lena wartet auf Miras Entscheidung.", "في الدرج: الملف، والظرف المختوم، والصفحات المتغطّية، وختم لينا. ناقص أهم حاجة: الشريط. ولينا مستنية قرار ميرا.", "In the tray: the binder, the sealed envelope, the blacked-out pages, Lena's stamp. The most important thing is still missing: the tape. Lena waits for Mira's decision."),
        ], [
            {"id": "copy", "de": "Nur die Kopie abgeben, das Original bleibt im Tresor", "ar": "أسلّم النسخة بس، والأصل يفضل في الخزنة", "en": "Hand in only the copy, the original stays in the safe", "fx": {"flags": {"c25_copy": True}, "confidence": 1}},
            {"id": "original", "de": "Das Original in die Akte legen", "ar": "أحط الأصل في الملف", "en": "Put the original in the file", "fx": {"flags": {"c25_original": True}, "rel": {"lena": 1}, "stress": 1}},
            {"id": "adrian", "de": "Adrian Voss eine Kopie schicken", "ar": "أبعت لأدريان فوس نسخة", "en": "Send Adrian Voss a copy", "fx": {"flags": {"c25_adrian": True}, "rel": {"adrian": 1}}},
        ], "copy"),
        shot("end", 4, I(5, "D"), [
            L("LENA", "Kluge Entscheidung. Eine Kopie mit Prüfsumme reicht für die Akte. Das Original zeigen wir erst, wenn jemand es bezweifelt.", "قرار ذكي. نسخة عليها رقم تحقق كفاية للملف. والأصل نوريه بس لما حد يشكّك.", "A wise decision. A copy with a checksum is enough for the file. We'll only show the original if someone doubts it.", when={"c25_copy": True}),
            L("LENA", "Dann ist es jetzt offiziell geschützt. Aber auch offiziell sichtbar – für jeden, der Akteneinsicht beantragt.", "يبقى كده محمي رسميًا. بس كمان باين رسميًا – لأي حد يطلب يطّلع على الملف.", "Then it's officially protected now. But also officially visible – to anyone who requests access to the file.", when={"c25_original": True}),
            L("LENA", "Mutig. Wenn es nicht seine Stimme ist, wird er helfen. Wenn doch, wissen wir es bald.", "جريئة. لو مش صوته، هيساعد. ولو صوته، هنعرف قريب.", "Brave. If it isn't his voice, he'll help. If it is, we'll know soon.", when={"c25_adrian": True}),
            L("LENA", "Aktenzeichen L sechzig. Ab heute gibt es diese Nacht offiziell. Und eine offizielle Nacht kann man nicht mehr abwischen.", "رقم الملف L ستين. من النهارده الليلة دي موجودة رسمي. والليلة الرسمية مابقاش حد يقدر يمسحها.", "File number L sixty. From today this night officially exists. And an official night can't be wiped off any more."),
        ], fx={"flags": {"hook_c25": True, "season5_done": True}, "journal": T("Jemand hat die Glaswand abgewischt – Lenas Fotos haben alles gerettet. Im Dienstplan ist die Zeile «Bereitschaft Betriebsleitung» ohne Namen; die Bereitschaft hatte ein direktes Telefon zur Kabine. Adrian Voss hat den Testauftrag als Stellvertreter «i. A.» unterschrieben; die Stimme auf dem Band sei nicht seine. Die Personalliste kam geschwärzt. Lena hat die Akte L60 offiziell angelegt.", "حد مسح اللوح الإزاز – صور لينا أنقذت كل حاجة. في جدول الورديات سطر «احتياطي إدارة التشغيل» من غير اسم؛ والاحتياطي كان عنده تليفون مباشر للكابينة. أدريان فوس مضى على أمر الاختبار كنايب «i. A.»؛ وبيقول إن الصوت اللي على الشريط مش صوته. كشف الموظفين جه متغطّي. ولينا فتحت الملف L60 رسمي.", "Someone wiped the glass board – Lena's photos saved everything. In the roster the line «stand-by, operations management» has no name; the stand-by had a direct phone to the booth. Adrian Voss signed the test order as deputy «i. A.»; he says the voice on the tape isn't his. The staff list came blacked out. Lena has officially opened file L60.")}),
    ],
    [("adrian", I(3, "D")), ("lena", I(5, "D")), ("mira", I(4, "D"))],
    [T("Die Wand lesen", "تقرا اللوح", "Read the board") | {"id": "board"}, T("Den Dienstplan vergleichen", "تقارن جدول الورديات", "Compare the roster") | {"id": "roster"},
     T("Die Unterschrift klären", "توضّح الإمضا", "Clarify the signature") | {"id": "sig"}, T("Den Umschlag öffnen", "تفتح الظرف", "Open the envelope") | {"id": "envelope"}, T("Die Akte anlegen", "تفتح الملف", "Open the file") | {"id": "file"}],
    [{"id": "workshop", "x": 25, "y": 50, **T("Werkstatt", "الورشة", "Workshop")}, {"id": "office", "x": 60, "y": 40, **T("Berichtsbüro", "مكتب التقارير", "Report office")}, {"id": "review", "x": 80, "y": 65, **T("Prüfbüro", "مكتب المراجعة", "Review office")}],
    I(3, "A"), I(3, "C"),
    nxt=T("Die Anhörung", "جلسة الاستماع", "The Hearing"),
)
