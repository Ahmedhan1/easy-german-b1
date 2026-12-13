# THE LAST 60 SECONDS – Chapter 7 «Raum Null» (season 2 «Stadt in Gefahr», A2.1)
# Jonas lets them into Room Zero for ten minutes: an old studio, walls of sound panels, a shelf of empty sockets, a
# ledger and an empty cassette case labelled «E. F. – letzte Durchsage». Everyone who leaves signs the exit log.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 7
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Raum Null", "أوضة صفر", "Room Zero"),
    T("Zehn Minuten in einem Raum, den es offiziell nicht gibt.", "عشر دقايق في أوضة رسميًا مش موجودة.", "Ten minutes in a room that officially doesn't exist."),
    T("dürfen/müssen, Perfekt mit sein, Partizipien", "dürfen/müssen، الماضي التام بـ sein، التصريفات", "dürfen/müssen, perfect with sein, participles"),
    "A2.1", "23:00",
    [T("Die alte Tür", "الباب القديم", "The old door"), T("Der Raum", "الأوضة", "The room"), T("Das Regal", "الرف", "The shelf"),
     T("Das Buch", "الدفتر", "The ledger"), T("Das Ausgangsbuch", "دفتر الخروج", "The exit log")],
    [
        shot("door", 0, I(1, "A"), [
            L("N", "Elf Uhr. Jonas steht vor der Tür ohne Schild. Er hat einen Ordner unter dem Arm.", "الساعة حداشر. يوناس واقف قدام الباب اللي من غير يافطة. تحت دراعه ملف.", "Eleven o'clock. Jonas stands at the door without a sign. He has a folder under his arm."),
        ]),
        shot("jonas", 0, I(1, "B"), [
            L("JONAS", "Ich habe die Genehmigung. Aber nur für heute Nacht. Und ihr müsst alles aufschreiben.", "معايا التصريح. بس لليلة دي بس. ولازم تكتبوا كل حاجة.", "I have the permission. But only for tonight. And you have to write everything down."),
        ], hot=spot("plate", 56, 28, 16, 20, T("Das Schild", "اليافطة", "The plate"), I(1, "C"), [
            L("N", "Vier Schraubenlöcher. Der Umriss von einem Schild. Hier stand einmal: «Studio null».", "أربع خرامات مسامير. حدود يافطة. هنا كان مكتوب زمان: «ستوديو صفر».", "Four screw holes. The outline of a sign. Once it said here: «Studio zero»."),
        ], fx={"clues": ["studio_zero"]}), fx={"rel": {"jonas": 1}}),
        quiz("q_may", 0, I(1, "D"), [
            L("JONAS", "Ihr dürft zehn Minuten rein. Nicht länger. Ihr dürft nichts mitnehmen. Und ihr müsst beim Rausgehen unterschreiben.", "مسموح لكم عشر دقايق جوه. مش أكتر. مش مسموح تاخدوا حاجة. ولازم تمضوا وإنتو خارجين.", "You may go in for ten minutes. No longer. You may not take anything. And you must sign when you leave."),
        ], T("Was ist erlaubt?", "إيه المسموح؟", "What is allowed?"), [
            A("ten", "zehn Minuten im Raum bleiben", "تفضلوا عشر دقايق في الأوضة", "stay in the room for ten minutes", True, T("Richtig: «Ihr dürft zehn Minuten rein.» dürfen = es ist erlaubt.", "صح: «Ihr dürft zehn Minuten rein.» dürfen = مسموح.", "Right: «Ihr dürft zehn Minuten rein.» dürfen = it's allowed.")),
            A("take", "etwas mitnehmen", "تاخدوا حاجة معاكم", "take something with you", False, T("«Ihr dürft nichts mitnehmen.» Das ist verboten.", "«Ihr dürft nichts mitnehmen.» ده ممنوع.", "«Ihr dürft nichts mitnehmen.» That's forbidden.")),
            A("nosign", "ohne Unterschrift gehen", "تخرجوا من غير ما تمضوا", "leave without signing", False, T("«Ihr müsst unterschreiben.» müssen = Pflicht.", "«Ihr müsst unterschreiben.» müssen = لازم.", "«Ihr müsst unterschreiben.» müssen = obligation.")),
        ], T("dürfen = erlaubt, nicht dürfen = verboten.", "dürfen = مسموح، nicht dürfen = ممنوع.", "dürfen = allowed, nicht dürfen = forbidden."),
            T("Modalverben: dürfen, müssen", "الأفعال المساعدة: dürfen، müssen", "Modal verbs: dürfen, müssen"), "modal_duerfen",
            fx={"learn": learn(("Ihr dürft …", "مسموح لكم …", "You may …"), ("Ihr müsst …", "لازم …", "You must …"))}),
        explore("room0", 1, I(2, "A"), L("N", "Raum Null. Ein altes Studio. Die Wände sind voll mit grauen Platten. Sieh dich um.", "أوضة صفر. ستوديو قديم. الحيطان مليانة ألواح رمادي. بص حواليك.", "Room Zero. An old studio. The walls are covered with grey panels. Look around."), [
            spot("wall", 34, 22, 26, 36, T("Die Wand", "الحيطة", "The wall"), I(2, "B"), [
                L("NIKA", "Schallplatten. Die schlucken jeden Ton. Hier drin hört dich niemand – und du hörst niemanden.", "ألواح عزل صوت. بتبلع أي صوت. هنا جوه محدش بيسمعك – وإنت مش بتسمع حد.", "Sound panels. They swallow every sound. In here nobody hears you – and you hear nobody."),
            ], fx={"learn": learn(("der Ton, -¨e", "الصوت (النغمة)", "sound"),)}),
            spot("bracket", 8, 56, 16, 18, T("Die Halterung", "الحامل", "The bracket"), I(2, "C"), [
                L("N", "Eine leere Halterung. Staub überall – nur hier nicht. Hier hing vor kurzem noch etwas.", "حامل فاضي. تراب في كل حتة – إلا هنا. هنا كان فيه حاجة متعلّقة من قريب.", "An empty bracket. Dust everywhere – except here. Something hung here until recently."),
            ], fx={"clues": ["bracket_no_dust"], "check": {"room": "done"}}),
            spot("nika", 86, 55, 14, 40, T("Nika", "نيكا", "Nika"), I(2, "D"), [
                L("NIKA", "Ich war noch nie hier. Aber ich kenne diesen Raum. Aus Mamas Geschichten.", "عمري ما جيت هنا. بس أنا عارفة الأوضة دي. من حواديت ماما.", "I've never been here. But I know this room. From Mum's stories."),
            ], fx={"rel": {"nika": 1}}),
        ]),
        shot("shelf", 2, I(3, "A"), [
            L("N", "An der Wand ein Regal mit alten Monitoren und vielen Buchsen. Keine einzige hat eine Nummer.", "على الحيطة رف عليه شاشات قديمة وفتحات كتير. ولا فتحة عليها رقم.", "On the wall a shelf with old monitors and many sockets. Not a single one has a number."),
        ]),
        talk("miratalk", 2, I(3, "B"), "mira", [
            L("MIRA", "Hier war das Aufnahmegerät angeschlossen. Hier wurde jede Durchsage gespeichert.", "هنا كان جهاز التسجيل متوصّل. هنا كان كل نداء بيتسجّل.", "The recorder was connected here. Every announcement was stored here."),
        ], [
            O("light", "Mach bitte hier Licht.", "نوّري هنا لو سمحتي.", "Please shine some light here.", [
                L("MIRA", "Siehst du? Die Kabel sind nicht kaputt. Sie sind sauber abgeschnitten.", "شايف؟ الكابلات مش بايظة. دي متقطّعة بنضافة.", "See? The cables aren't broken. They've been cut cleanly."),
            ], fx={"clues": ["cables_cut"]}),
            O("who", "Wer hatte einen Schlüssel?", "مين كان معاه مفتاح؟", "Who had a key?", [
                L("MIRA", "Das steht im Ausgangsbuch. Jeder, der hier war, hat unterschrieben.", "ده مكتوب في دفتر الخروج. كل واحد كان هنا مضى.", "That's in the exit log. Everyone who was here signed."),
            ], fx={"rel": {"mira": 1}}),
            O("slow", "Was heißt «gespeichert»?", "يعني إيه «gespeichert»؟", "What does «gespeichert» mean?", [
                L("MIRA", "Gespeichert heißt: aufgenommen und aufbewahrt. Wie ein Foto auf deinem Handy.", "gespeichert يعني: اتسجّل واتحفظ. زي صورة على موبايلك.", "Gespeichert means: recorded and kept. Like a photo on your phone."),
            ], fx={"learn": learn(("speichern", "يحفظ (ملف)", "to save, store"),)}, keep=True),
        ]),
        typ("q_cut", 2, I(3, "C"), [
            L("NIKA", "Jemand hat die Kabel aus dem Gerät gezogen und dann abgeschnitten.", "حد شدّ الكابلات من الجهاز وبعدين قطعها.", "Someone pulled the cables out of the device and then cut them."),
        ], T("Ergänze das Partizip: «Jemand hat die Kabel …» (ziehen)", "كمّل التصريف: «Jemand hat die Kabel …» (ziehen)", "Complete the participle: «Jemand hat die Kabel …» (ziehen)"),
            ["gezogen"],
            T("Richtig: ziehen → gezogen. Ein unregelmäßiges Verb: «-en» am Ende.", "صح: ziehen ← gezogen. فعل شاذ: بينتهي بـ «-en».", "Right: ziehen → gezogen. An irregular verb: «-en» at the end."),
            T("Nika hat das Wort gerade gesagt.", "نيكا لسه قايلة الكلمة.", "Nika has just said the word."),
            T("ge…en: ge-zog-en", "ge…en: ge-zog-en", "ge…en: ge-zog-en"),
            T("Partizip: ziehen → gezogen", "التصريف: ziehen ← gezogen", "Participle: ziehen → gezogen"), "participle_irregular",
            fx={"learn": learn(("gezogen", "اتشد", "pulled"), ("abgeschnitten", "اتقطع", "cut off"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Wer das gemacht hat, wusste genau, was er tut. Das war kein Einbrecher.", "اللي عمل كده كان عارف بالظبط هو بيعمل إيه. ده ماكانش حرامي.", "Whoever did this knew exactly what they were doing. That was no burglar."),
        ]),
        shot("ledger", 3, I(4, "A"), [
            L("N", "Auf dem Tisch in der Mitte: ein dickes Buch und eine leere Kassettenhülle.", "على الترابيزة اللي في النص: دفتر تخين وعلبة كاسيت فاضية.", "On the table in the middle: a thick book and an empty cassette case."),
        ], hot=spot("case", 46, 52, 22, 24, T("Die Hülle", "العلبة", "The case"), I(4, "C"), [
            L("N", "Auf der Hülle ist ein kleiner Aufkleber. Mit Bleistift: «E. F. – letzte Durchsage». Die Kassette fehlt.", "على العلبة ستيكر صغير. بالرصاص: «E. F. – آخر نداء». الكاسيت مش موجود.", "There's a small sticker on the case. In pencil: «E. F. – last announcement». The cassette is missing."),
        ], fx={"clues": ["case_last_announcement"]})),
        quiz("q_sein", 3, I(4, "B"), [
            L("NIKA", "Im Buch steht: «Band siebzehn, ausgeliehen.» Und dann nichts mehr. Das Band ist nie zurückgekommen.", "في الدفتر مكتوب: «شريط سبعتاشر، اتسلف.» وبعدين ولا حاجة. الشريط عمره ما رجع.", "The book says: «Tape seventeen, borrowed.» And then nothing. The tape never came back."),
        ], T("Welcher Satz ist richtig?", "أنهي جملة صح؟", "Which sentence is right?"), [
            A("ist", "Das Band ist nie zurückgekommen.", "الشريط عمره ما رجع.", "The tape never came back.", True, T("Richtig: Bei Bewegung (kommen, gehen, fahren) bildet man das Perfekt mit «sein».", "صح: مع الحركة (kommen، gehen، fahren) الماضي التام بيتعمل بـ «sein».", "Right: verbs of movement (kommen, gehen, fahren) form the perfect with «sein».")),
            A("hat", "Das Band hat nie zurückgekommen.", "نفس المعنى – بس بالفعل المساعد hat", "same meaning – but with the helper verb hat", False, T("«kommen» geht nicht mit «haben». Es ist eine Bewegung → «sein».", "«kommen» مايمشيش مع «haben». ده حركة ← «sein».", "«kommen» doesn't go with «haben». It's movement → «sein».")),
            A("wird", "Das Band wird nie zurückgekommen.", "نفس المعنى – بس بـ wird", "same meaning – but with wird", False, T("«wird» ist Zukunft oder Passiv. Hier ist es Vergangenheit: «ist … gekommen».", "«wird» للمستقبل أو المبني للمجهول. هنا ماضي: «ist … gekommen».", "«wird» is future or passive. Here it's past: «ist … gekommen».")),
        ], T("kommen, gehen, fahren → Perfekt mit …?", "kommen، gehen، fahren ← الماضي التام بـ …؟", "kommen, gehen, fahren → perfect with …?"),
            T("Perfekt mit sein: ist gekommen", "الماضي التام بـ sein: ist gekommen", "Perfect with sein: ist gekommen"), "perfect_sein",
            fx={"check": {"book": "done"}, "learn": learn(("Es ist zurückgekommen.", "رجع.", "It came back."),)}),
        shot("nika4", 3, I(4, "D"), [
            L("NIKA", "Mamas letzte Durchsage. Jemand hat sie aus diesem Raum geholt. Und keiner hat es aufgeschrieben.", "آخر نداء لماما. حد خده من الأوضة دي. ومحدش كتب ده.", "Mum's last announcement. Someone took it out of this room. And nobody wrote it down."),
        ]),
        shot("exit", 4, I(5, "A"), [
            L("N", "Die zehn Minuten sind um. Jonas wartet an der schweren Tür. Mira setzt sich an das Ausgangsbuch.", "العشر دقايق خلصوا. يوناس مستني عند الباب التقيل. ميرا بتقعد قدام دفتر الخروج.", "The ten minutes are up. Jonas waits at the heavy door. Mira sits down at the exit log."),
        ]),
        order("q_log", 4, I(5, "B"), [
            L("JONAS", "Schreibt, wann ihr gekommen seid. Ganzer Satz, bitte. Das ist ein offizielles Buch.", "اكتبوا جيتوا إمتى. جملة كاملة لو سمحتوا. ده دفتر رسمي.", "Write when you came. A full sentence, please. This is an official book."),
        ], T("Bau den Satz für das Ausgangsbuch.", "ركّب الجملة لدفتر الخروج.", "Build the sentence for the exit log."),
            [("came", "gekommen."), ("at", "um elf Uhr"), ("we", "Wir"), ("are", "sind")], ["we", "are", "at", "came"],
            T("Richtig: «Wir sind um elf Uhr gekommen.» sein + Partizip am Ende.", "صح: «Wir sind um elf Uhr gekommen.» sein + التصريف في الآخر.", "Right: «Wir sind um elf Uhr gekommen.» sein + participle at the end."),
            T("Verb an Position zwei, Partizip am Ende, die Zeit in der Mitte.", "الفعل في المكان التاني، التصريف في الآخر، والوقت في النص.", "Verb in second place, participle at the end, the time in the middle."),
            T("Wir sind … gekommen.", "Wir sind … gekommen.", "Wir sind … gekommen."),
            T("Perfekt mit sein: Satzbau", "الماضي التام بـ sein: ترتيب الجملة", "Perfect with sein: word order"), "perfect_sein_order",
            fx={"check": {"log": "done"}}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Mira blättert eine Seite zurück. Dieselbe Nacht vor zwanzig Jahren: Ein Eintrag um dreiundzwanzig Uhr einundvierzig. Die Unterschrift ist ausradiert. Jonas schaut auf die Uhr.", "ميرا بتقلب صفحة لورا. نفس الليلة من عشرين سنة: تسجيل الساعة إحداشر وواحد وأربعين. التوقيع متمسوح بالأستيكة. يوناس بيبص في الساعة.", "Mira turns back a page. The same night twenty years ago: an entry at 23:41. The signature has been erased. Jonas looks at his watch."),
        ], [
            {"id": "photo", "de": "Die alte Seite fotografieren", "ar": "أصوّر الصفحة القديمة", "en": "Photograph the old page", "fx": {"flags": {"c07_photo": True}, "clues": ["log_2341_erased"]}},
            {"id": "ask", "de": "Jonas nach dem Eintrag fragen", "ar": "أسأل يوناس عن التسجيل ده", "en": "Ask Jonas about the entry", "fx": {"flags": {"c07_ask": True}, "rel": {"jonas": 1}}},
            {"id": "sign", "de": "Nur unterschreiben und gehen", "ar": "أمضي وأمشي بس", "en": "Just sign and leave", "fx": {"flags": {"c07_sign": True}}},
        ], "sign"),
        shot("end", 4, I(5, "D"), [
            L("N", "Auf dem Foto sieht man es im Gegenlicht: Unter dem Radiergummi stehen zwei Buchstaben. Ein A. Und ein V.", "في الصورة باين عكس النور: تحت الأستيكة فيه حرفين. A. وV.", "In the photo, against the light, you can see it: under the eraser there are two letters. An A. And a V.", when={"c07_photo": True}),
            L("JONAS", "Dreiundzwanzig Uhr einundvierzig? Da war ich noch nicht hier. Aber ich weiß, wer damals Dienst hatte.", "إحداشر وواحد وأربعين؟ ساعتها أنا ماكنتش هنا لسه. بس أنا عارف مين كان شغال ساعتها.", "23:41? I wasn't here yet then. But I know who was on duty back then.", when={"c07_ask": True}),
            L("N", "Mira unterschreibt. Ihre Hand zittert ein bisschen.", "ميرا بتمضي. إيدها بتترعش شوية.", "Mira signs. Her hand trembles a little.", when={"c07_sign": True}),
            L("MIRA", "Dreiundzwanzig Uhr einundvierzig. Immer wieder diese Minute. Was ist in dieser Minute passiert?", "إحداشر وواحد وأربعين. كل مرة الدقيقة دي. إيه اللي حصل في الدقيقة دي؟", "23:41. That minute again and again. What happened in that minute?"),
        ], fx={"flags": {"hook_c07": True}, "journal": T("Raum Null war das alte Studio. Die Kabel vom Aufnahmegerät wurden abgeschnitten. Eine leere Hülle: «E. F. – letzte Durchsage». Band siebzehn ist nie zurückgekommen. Im Ausgangsbuch: 23:41, die Unterschrift ausradiert.", "أوضة صفر كانت الستوديو القديم. كابلات جهاز التسجيل اتقطعت. علبة فاضية: «E. F. – آخر نداء». شريط سبعتاشر عمره ما رجع. في دفتر الخروج: 23:41، والتوقيع متمسوح.", "Room Zero was the old studio. The recorder's cables were cut. An empty case: «E. F. – last announcement». Tape seventeen never came back. In the exit log: 23:41, the signature erased.")}),
    ],
    [("jonas", I(1, "B")), ("nika", I(2, "D")), ("mira", I(3, "D"))],
    [T("Den Raum ansehen", "تشوف الأوضة", "Look at the room") | {"id": "room"}, T("Das Buch lesen", "تقرا الدفتر", "Read the ledger") | {"id": "book"},
     T("Im Ausgangsbuch unterschreiben", "تمضي في دفتر الخروج", "Sign the exit log") | {"id": "log"}],
    [{"id": "door", "x": 25, "y": 50, **T("Tür ohne Schild", "باب من غير يافطة", "Door without a sign")}, {"id": "room0", "x": 60, "y": 45, **T("Raum Null", "أوضة صفر", "Room Zero")}],
    I(2, "A"), I(5, "C"),
    nxt=T("Der Umschlag", "الظرف", "The Envelope"),
)
