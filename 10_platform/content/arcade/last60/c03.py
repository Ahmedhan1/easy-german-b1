# THE LAST 60 SECONDS – Chapter 3 «Die Stimme» (season 1 «Ankunft», A1.2)
# Nika's sound booth; the speaker in the pillar; the old tape has a gap of exactly sixty seconds; the archive search
# shows a speaker whose name was deleted; a locked door and a drawing of a key tag.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 3
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Stimme", "الصوت", "The Voice"),
    T("Wessen Stimme spricht nachts aus der Wand?", "صوت مين اللي بيتكلم بالليل من الحيطة؟", "Whose voice speaks from the wall at night?"),
    T("mein/dein, W-Fragen, Zahlen bis 60", "بتاعي/بتاعك، أسئلة W، الأرقام لحد 60", "my/your, W-questions, numbers up to 60"),
    "A1.2", "00:14",
    [T("Nikas Kabine", "كابينة نيكا", "Nika's booth"), T("Die Säule", "العمود", "The pillar"), T("Die Lücke", "الفراغ", "The gap"),
     T("Die Suche", "البحث", "The search"), T("Die Tür", "الباب", "The door")],
    [
        shot("booth", 0, I(1, "A"), [
            L("N", "Vierzehn Minuten nach Mitternacht. Nikas Kabine liegt über der Halle. Überall Kabel und Bildschirme.", "بعد نص الليل بأربعتاشر دقيقة. كابينة نيكا فوق الصالة. كابلات وشاشات في كل حتة.", "Fourteen minutes past midnight. Nika's booth is above the hall. Cables and screens everywhere."),
            L("NIKA", "Komm rein. Hier mache ich jeden Abend die Durchsagen.", "ادخل. هنا بعمل النداءات كل ليلة.", "Come in. This is where I do the announcements every evening."),
        ], fx={"learn": learn(("jeden Abend", "كل ليلة", "every evening"), ("Komm rein!", "ادخل!", "Come in!"))}),
        shot("desk", 0, I(1, "B"), [
            L("NIKA", "Hör mal. Die Aufnahme von vorhin. Zwölf Sekunden, dann nichts.", "اسمع. التسجيل بتاع من شوية. اتناشر ثانية، وبعدين مفيش.", "Listen. The recording from earlier. Twelve seconds, then nothing."),
        ], hot=spot("knob", 40, 55, 24, 30, T("Das Pult", "الجهاز", "The desk"), I(1, "C"), [
            L("N", "Alle Regler stehen auf null. Das Pult war aus. Die Durchsage kam nicht von hier.", "كل المفاتيح على صفر. الجهاز كان مقفول. النداء ماجاش من هنا.", "All the faders are at zero. The desk was off. The announcement didn't come from here."),
        ], fx={"clues": ["desk_was_off"], "check": {"desk": "done"}}), fx={"flags": {"in_booth": True}}),
        quiz("q_mine", 0, I(1, "D"), [
            L("MIRA", "Sind das deine Kopfhörer, Nika?", "دي سماعاتك يا نيكا؟", "Are those your headphones, Nika?"),
        ], T("Was antwortet Nika?", "نيكا هترد تقول إيه؟", "What does Nika answer?"), [
            A("meine", "Ja, das sind meine Kopfhörer.", "أيوه، دي سماعاتي.", "Yes, those are my headphones.", True, T("Richtig: Mira fragt «deine», Nika antwortet «meine».", "صح: ميرا بتسأل «deine»، ونيكا بترد «meine».", "Right: Mira asks «deine», Nika answers «meine».")),
            A("deine", "Ja, das sind deine Kopfhörer.", "أيوه، دي سماعاتك.", "Yes, those are your headphones.", False, T("«deine» gehört Mira. Nika spricht über sich: «meine».", "«deine» يعني بتوع ميرا. نيكا بتتكلم عن نفسها: «meine».", "«deine» would be Mira's. Nika talks about herself: «meine».")),
            A("ihre", "Ja, das sind ihre Kopfhörer.", "أيوه، دي سماعاتها.", "Yes, those are her headphones.", False, T("«ihre» = von einer anderen Frau. Nika meint sich selbst.", "«ihre» يعني بتوع ست تانية. نيكا تقصد نفسها.", "«ihre» = another woman's. Nika means herself.")),
        ], T("Wer spricht? Nika. Also: mein…", "مين بيتكلم؟ نيكا. يبقى: mein…", "Who speaks? Nika. So: mein…"),
            T("mein / dein: ich → meine, du → deine", "mein / dein: أنا ← meine، إنت ← deine", "mein / dein: ich → meine, du → deine"), "possessive",
            fx={"learn": learn(("Das sind meine …", "دول بتوعي …", "Those are my …"), ("die Kopfhörer", "السماعات", "headphones"))}),
        explore("pillar", 1, I(2, "A"), L("N", "In der Halle steht eine alte Säule. Oben ist ein Lautsprecher. Sieh dich um.", "في الصالة فيه عمود قديم. فوق فيه سماعة. بص حواليك.", "An old pillar stands in the hall. There's a loudspeaker at the top. Look around."), [
            spot("grille", 64, 18, 12, 30, T("Das Gitter", "الشبكة", "The grille"), I(2, "C"), [
                L("N", "Das Metall ist nass und kalt. Aber hinter dem Gitter brummt etwas. Leise. Immer.", "المعدن مبلول وساقع. بس ورا الشبكة فيه حاجة بتزن. بالراحة. على طول.", "The metal is wet and cold. But behind the grille something hums. Quietly. Always."),
            ], fx={"clues": ["pillar_speaker"], "learn": learn(("der Lautsprecher, -", "السماعة (الكبيرة)", "loudspeaker"), ("leise", "بالراحة / واطي", "quiet"))}),
            spot("recorder", 82, 55, 18, 40, T("Nikas Gerät", "جهاز نيكا", "Nika's recorder"), I(2, "B"), [
                L("NIKA", "Mein Aufnahmegerät. Wenn die Stimme noch einmal kommt, habe ich sie.", "جهاز التسجيل بتاعي. لو الصوت جه تاني، هيبقى معايا.", "My recorder. If the voice comes again, I'll have it."),
            ], fx={"learn": learn(("das Aufnahmegerät", "جهاز التسجيل", "recorder"),)}),
            spot("mira", 58, 60, 14, 38, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Diese Säule ist älter als der ganze Bahnhof. Mama hat das immer gesagt.", "العمود ده أقدم من المحطة كلها. ماما كانت دايمًا بتقول كده.", "This pillar is older than the whole station. Mum always said that."),
            ], fx={"flags": {"mira_mum": True}}),
        ]),
        shot("wave", 2, I(3, "A"), [
            L("N", "Zurück in der Kabine. Nika legt das alte Band auf den Bildschirm. Man sieht die Stimme als Welle.", "رجعنا الكابينة. نيكا بتحط الشريط القديم على الشاشة. الصوت باين كموجة.", "Back in the booth. Nika puts the old tape on the screen. You can see the voice as a wave."),
        ], fx={"learn": learn(("die Welle, -n", "الموجة", "wave"),)}),
        talk("nikatalk", 2, I(3, "B"), "nika", [
            L("NIKA", "Siehst du das? Die Welle läuft – und dann ist sie flach.", "شايف؟ الموجة ماشية – وبعدين بتبقى مسطحة.", "Do you see that? The wave runs – and then it's flat."),
        ], [
            O("what", "Was ist da passiert?", "إيه اللي حصل هنا؟", "What happened there?", [
                L("NIKA", "Jemand hat geschnitten. Mit Absicht. Ein Stück fehlt.", "حد قطع الشريط. بقصد. فيه حتة ناقصة.", "Someone cut it. On purpose. A piece is missing."),
            ], fx={"rel": {"nika": 1}, "learn": learn(("Was ist passiert?", "إيه اللي حصل؟", "What happened?"),)}),
            O("who", "Wer hat das gemacht?", "مين عمل كده؟", "Who did that?", [
                L("NIKA", "Das weiß ich nicht. Aber es war kein Fehler. Das war Arbeit.", "معرفش. بس ماكانش غلطة. ده كان شغل.", "I don't know. But it wasn't a mistake. That was work."),
            ], fx={"learn": learn(("Wer?", "مين؟", "Who?"),)}),
            O("again", "Noch einmal, bitte.", "مرة كمان، لو سمحتي.", "Once more, please.", [
                L("NIKA", "Klar. Schau: Welle, Welle, Welle – und dann: nichts.", "طبعًا. بص: موجة، موجة، موجة – وبعدين: ولا حاجة.", "Sure. Look: wave, wave, wave – and then: nothing."),
            ], fx={"learn": learn(("Noch einmal, bitte.", "مرة كمان لو سمحت.", "Once more, please."),)}, keep=True),
        ]),
        typ("q_gap", 2, I(3, "C"), [
            L("NIKA", "Der Schnitt beginnt bei null Uhr zweiundvierzig und null Sekunden. Er endet bei null Uhr dreiundvierzig und null Sekunden.", "القطع بيبدأ الساعة اتناشر واتنين وأربعين دقيقة وصفر ثانية. وبيخلص الساعة اتناشر وتلاتة وأربعين وصفر ثانية.", "The cut starts at 00:42 and zero seconds. It ends at 00:43 and zero seconds."),
        ], T("Wie viele Sekunden fehlen? Schreib die Zahl.", "كام ثانية ناقصة؟ اكتب الرقم.", "How many seconds are missing? Write the number."),
            ["60", "sechzig", "60 Sekunden", "sechzig Sekunden"],
            T("Richtig: eine Minute = sechzig Sekunden.", "صح: دقيقة واحدة = ستين ثانية.", "Right: one minute = sixty seconds."),
            T("Von :42 bis :43 ist eine Minute. Wie viele Sekunden hat eine Minute?", "من :42 لـ :43 دقيقة. الدقيقة فيها كام ثانية؟", "From :42 to :43 is one minute. How many seconds are in a minute?"),
            T("Eine Minute hat … Sekunden.", "الدقيقة فيها … ثانية.", "A minute has … seconds."),
            T("Zahlen: sechzig = 60", "الأرقام: sechzig = 60", "Numbers: sechzig = 60"), "numbers_60",
            fx={"clues": ["sixty_cut"], "check": {"gap": "done"}, "learn": learn(("sechzig", "ستين", "sixty"), ("die Sekunde, -n", "الثانية", "second"))}),
        shot("nika3", 2, I(3, "D"), [
            L("NIKA", "Genau sechzig Sekunden. Die letzten sechzig Sekunden der Durchsage. Jemand wollte nicht, dass man sie hört.", "ستين ثانية بالظبط. آخر ستين ثانية في النداء. حد ماكانش عايز حد يسمعهم.", "Exactly sixty seconds. The last sixty seconds of the announcement. Someone didn't want anyone to hear them."),
        ]),
        shot("search", 3, I(4, "A"), [
            L("N", "Im Archivraum gibt es einen alten Computer. Mira sucht: «Durchsage, Zug siebzehn».", "في أوضة الأرشيف فيه كمبيوتر قديم. ميرا بتدوّر: «نداء، قطر سبعتاشر».", "There's an old computer in the archive room. Mira searches: «announcement, train seventeen»."),
        ], hot=spot("keys", 20, 62, 30, 30, T("Die Tastatur", "الكيبورد", "The keyboard"), I(4, "C"), [
            L("N", "Ein Treffer. Ein Bild ohne Gesicht. Und daneben: «Sprecherin: gelöscht».", "نتيجة واحدة. صورة من غير وش. وجنبها: «المذيعة: اتمسحت».", "One result. A picture without a face. And next to it: «Speaker: deleted»."),
        ], fx={"clues": ["speaker_deleted"], "learn": learn(("gelöscht", "اتمسح", "deleted"),)})),
        quiz("q_name", 3, I(4, "B"), [
            L("MIRA", "Der Name ist weg. Ich will wissen, wer sie ist.", "الاسم اتشال. عايزة أعرف هي مين.", "The name is gone. I want to know who she is."),
        ], T("Welche Frage passt?", "أنهي سؤال مناسب؟", "Which question fits?"), [
            A("wie", "Wie heißt sie?", "اسمها إيه؟", "What's her name?", True, T("Richtig: Nach dem Namen fragt man mit «Wie heißt …?».", "صح: بنسأل عن الاسم بـ «Wie heißt …؟».", "Right: you ask for a name with «Wie heißt …?».")),
            A("wo", "Wo wohnt sie?", "ساكنة فين؟", "Where does she live?", False, T("«Wo» fragt nach dem Ort, nicht nach dem Namen.", "«Wo» بتسأل عن المكان، مش عن الاسم.", "«Wo» asks about a place, not a name.")),
            A("wann", "Wann kommt sie?", "هتيجي إمتى؟", "When is she coming?", False, T("«Wann» fragt nach der Zeit.", "«Wann» بتسأل عن الوقت.", "«Wann» asks about time.")),
        ], T("Mira will den Namen wissen.", "ميرا عايزة تعرف الاسم.", "Mira wants to know the name."),
            T("W-Fragen: wie, wo, wann", "أسئلة W: إزاي، فين، إمتى", "W-questions: how, where, when"), "w_questions",
            fx={"learn": learn(("Wie heißt sie?", "اسمها إيه؟", "What's her name?"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Gelöscht. Nicht verloren – gelöscht. Das macht ein Mensch, kein Computer.", "اتمسح. مش ضاع – اتمسح. ده يعمله بني آدم، مش كمبيوتر.", "Deleted. Not lost – deleted. A person does that, not a computer."),
        ]),
        shot("corridor", 4, I(5, "A"), [
            L("N", "Am Ende vom Archivgang ist eine Tür ohne Nummer. Sie ist zu.", "في آخر ممر الأرشيف فيه باب من غير رقم. مقفول.", "At the end of the archive corridor is a door without a number. It's locked."),
        ], fx={"learn": learn(("Die Tür ist zu.", "الباب مقفول.", "The door is locked."),)}),
        order("q_key", 4, I(5, "B"), [
            L("NIKA", "Hier hängt ein Blatt. Ein Schlüssel ist darauf gezeichnet. Aber kein Schlüssel ist da.", "هنا فيه ورقة متعلقة. عليها رسمة مفتاح. بس مفيش مفتاح.", "There's a sheet hanging here. A key is drawn on it. But there's no key."),
        ], T("Frag nach dem Schlüssel. Bau die Frage.", "اسأل عن المفتاح. ركّب السؤال.", "Ask about the key. Build the question."),
            [("s", "Schlüssel?"), ("ist", "ist"), ("der", "der"), ("wo", "Wo")], ["wo", "ist", "der", "s"],
            T("Richtig: «Wo ist der Schlüssel?» W-Wort, dann das Verb.", "صح: «Wo ist der Schlüssel?» كلمة W وبعدها الفعل.", "Right: «Wo ist der Schlüssel?» W-word, then the verb."),
            T("Bei W-Fragen steht das W-Wort vorne, das Verb an zweiter Stelle.", "في أسئلة W، كلمة W بتيجي الأول والفعل تاني.", "In W-questions the W-word comes first, the verb second."),
            T("Das erste Wort ist «Wo».", "أول كلمة «Wo».", "The first word is «Wo»."),
            T("W-Frage: W-Wort + Verb", "سؤال W: كلمة W + فعل", "W-question: W-word + verb"), "w_word_order",
            fx={"check": {"key": "done"}, "learn": learn(("Wo ist …?", "فين …؟", "Where is …?"), ("der Schlüssel, -", "المفتاح", "key"))}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Unten auf dem Blatt ist ein Anhänger gezeichnet. Darauf: eine Eins und eine Sieben. Schritte im Gang. Jemand kommt.", "تحت في الورقة مرسوم ميدالية. عليها: واحد وسبعة. صوت خطوات في الممر. حد جاي.", "At the bottom of the sheet a tag is drawn. On it: a one and a seven. Footsteps in the corridor. Someone is coming."),
        ], [
            {"id": "sheet", "de": "Das Blatt schnell mitnehmen", "ar": "آخد الورقة بسرعة", "en": "Quickly take the sheet", "fx": {"flags": {"c03_sheet": True}, "inv": ["+key_sheet"], "stress": 2}},
            {"id": "photo", "de": "Ein Foto machen und das Blatt hängen lassen", "ar": "أصوّر الورقة وأسيبها مكانها", "en": "Take a photo and leave the sheet", "fx": {"flags": {"c03_photo": True}, "confidence": 2}},
            {"id": "wait", "de": "Stehen bleiben und warten, wer kommt", "ar": "أفضل واقف وأستنى مين جاي", "en": "Stay and wait to see who comes", "fx": {"flags": {"c03_wait": True}, "rel": {"jonas": 1}}},
        ], "wait"),
        shot("end", 4, I(5, "D"), [
            L("N", "Das Blatt ist in deiner Tasche. Niemand hat es gesehen.", "الورقة في شنطتك. محدش شافها.", "The sheet is in your bag. Nobody saw it.", when={"c03_sheet": True}),
            L("N", "Das Foto ist scharf. Man sieht die Zahl ganz klar: siebzehn.", "الصورة واضحة. الرقم باين خالص: سبعتاشر.", "The photo is sharp. You can see the number clearly: seventeen.", when={"c03_photo": True}),
            L("JONAS", "Ihr zwei? Hier unten? … Dieser Schlüssel. Den kenne ich.", "إنتو الاتنين؟ هنا تحت؟ … المفتاح ده. أنا عارفه.", "You two? Down here? … That key. I know it.", when={"c03_wait": True}),
            L("MIRA", "Schlüssel siebzehn. Wie der Zug. Das ist kein Zufall.", "مفتاح سبعتاشر. زي القطر. دي مش صدفة.", "Key seventeen. Like the train. That's no coincidence."),
        ], fx={"flags": {"hook_c03": True}, "journal": T("Die Durchsage kam nicht von Nikas Pult. Auf dem alten Band fehlen genau sechzig Sekunden. Der Name der Sprecherin wurde gelöscht. Eine Zeichnung zeigt Schlüssel 17.", "النداء ماجاش من جهاز نيكا. الشريط القديم ناقص منه ستين ثانية بالظبط. اسم المذيعة اتمسح. رسمة بتوري مفتاح 17.", "The announcement didn't come from Nika's desk. Exactly sixty seconds are missing from the old tape. The speaker's name was deleted. A drawing shows key 17.")}),
    ],
    [("nika", I(1, "D")), ("mira", I(2, "D"))],
    [T("Nikas Pult prüfen", "تشوف جهاز نيكا", "Check Nika's desk") | {"id": "desk"}, T("Die Lücke finden", "تلاقي الفراغ", "Find the gap") | {"id": "gap"},
     T("Nach dem Schlüssel fragen", "تسأل عن المفتاح", "Ask about the key") | {"id": "key"}],
    [{"id": "booth", "x": 40, "y": 25, **T("Nikas Kabine", "كابينة نيكا", "Nika's booth")}, {"id": "pillar", "x": 55, "y": 55, **T("Die Säule", "العمود", "The pillar")},
     {"id": "archive", "x": 30, "y": 75, **T("Archivgang", "ممر الأرشيف", "Archive corridor")}],
    I(5, "A"), I(1, "C"),
    items={"key_sheet": T("Eine Zeichnung: Schlüssel mit Anhänger 17", "رسمة: مفتاح بميدالية 17", "A drawing: key with tag 17") | {"img": I(5, "C")}},
    nxt=T("Schlüssel 17", "مفتاح 17", "Key 17"),
)
