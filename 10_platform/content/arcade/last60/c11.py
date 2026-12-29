# THE LAST 60 SECONDS – Chapter 11 «Der falsche Name» (season 3 «Der falsche Name», A2.2)
# Lena brings the duty roster of that night: the announcer on duty is «M. Hartwig», not Eva Falk. In Jonas's office
# nobody of that name ever worked at the station. Camera stills show Eva at the microphone at 23:40. «Hartwig» turns
# out to be the nickname of the old automatic announcement machine.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 11
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der falsche Name", "الاسم الغلط", "The Wrong Name"),
    T("Auf dem Dienstplan steht ein Name, den es nie gab.", "في جدول الورديات اسم عمره ما كان موجود.", "The duty roster shows a name that never existed."),
    T("Präteritum, Relativsatz, ob", "الماضي البسيط، جملة الصلة، ob", "simple past, relative clauses, ob"),
    "A2.2", "18:30",
    [T("Das Café", "الكافيه", "The café"), T("Das Büro", "المكتب", "The office"), T("Die Personalakte", "ملف الموظفين", "The staff file"),
     T("Die Bilder", "الصور", "The stills"), T("Der Kopierer", "ماكينة التصوير", "The copier")],
    [
        shot("cafe", 0, I(1, "A"), [
            L("N", "Halb sieben am Abend, im Bahnhofscafé. Lena Vogt kommt direkt vom Amt. Sie legt einen dicken Ordner auf den Tisch.", "ستة ونص بالليل، في كافيه المحطة. لينا فوجت جاية من المكتب على طول. بتحط ملف تخين على الترابيزة.", "Half past six in the evening, in the station café. Lena Vogt comes straight from the office. She puts a thick binder on the table."),
            L("LENA", "Ich habe nachgedacht. Sie haben ein Recht darauf, die Wahrheit zu kennen. Das hier ist der Dienstplan von damals.", "أنا فكّرت. من حقكم تعرفوا الحقيقة. ده جدول الورديات بتاع زمان.", "I've been thinking. You have a right to know the truth. This is the duty roster from back then."),
        ], fx={"rel": {"lena": 1}}),
        shot("talk", 0, I(1, "B"), [
            L("MIRA", "Der Dienstplan von der Nacht mit Zug siebzehn? Wie haben Sie den bekommen?", "جدول ورديات ليلة قطر سبعتاشر؟ جبتيه إزاي؟", "The roster from the night of train seventeen? How did you get it?"),
            L("LENA", "Das Bauamt bekam damals von jeder Abteilung eine Kopie. Niemand erinnerte sich daran. Außer mir.", "مكتب البناء كان بياخد نسخة من كل قسم ساعتها. محدش افتكر ده. غيري.", "Back then the building office received a copy from every department. Nobody remembered that. Except me."),
        ], hot=spot("binder", 50, 62, 30, 24, T("Der Ordner", "الملف", "The binder"), I(1, "C"), [
            L("N", "Ein Ordner mit Gummiband. Hunderte Seiten. Auf dem Rücken nur ein Jahr.", "ملف بأستك. مئات الصفحات. على ضهره سنة بس.", "A binder with an elastic band. Hundreds of pages. Only a year on the spine."),
        ], fx={"clues": ["roster_copy"]})),
        quiz("q_prat", 0, I(1, "D"), [
            L("LENA", "In dieser Nacht arbeiteten fünf Leute im Bahnhof. Die Sprecherin hieß laut Plan … M. Hartwig.", "في الليلة دي كان فيه خمس أشخاص شغالين في المحطة. المذيعة حسب الجدول كان اسمها … M. Hartwig.", "That night five people worked in the station. According to the roster the announcer was called … M. Hartwig."),
        ], T("Wie hieß die Sprecherin laut Dienstplan?", "المذيعة كان اسمها إيه حسب الجدول؟", "What was the announcer called according to the roster?"), [
            A("hart", "M. Hartwig", "M. Hartwig", "M. Hartwig", True, T("Richtig: «hieß» ist das Präteritum von «heißen».", "صح: «hieß» الماضي البسيط من «heißen».", "Right: «hieß» is the simple past of «heißen».")),
            A("eva", "Eva Falk", "إيفا فالك", "Eva Falk", False, T("Das wäre richtig – aber auf dem Plan steht ein anderer Name.", "ده المفروض الصح – بس في الجدول اسم تاني.", "That would be right – but the roster shows another name.")),
            A("lena", "Lena Vogt", "لينا فوجت", "Lena Vogt", False, T("Lena arbeitet beim Bauamt, nicht als Sprecherin.", "لينا شغالة في مكتب البناء، مش مذيعة.", "Lena works at the building office, not as an announcer.")),
        ], T("Hör auf «hieß».", "ركّز على «hieß».", "Listen for «hieß»."),
            T("Präteritum: heißen → hieß, arbeiten → arbeitete", "الماضي البسيط: heißen ← hieß، arbeiten ← arbeitete", "Simple past: heißen → hieß, arbeiten → arbeitete"), "prateritum",
            fx={"clues": ["name_hartwig"], "learn": learn(("Sie hieß …", "كان اسمها …", "She was called …"), ("laut Plan", "حسب الجدول", "according to the plan"))}),
        explore("office", 1, I(2, "A"), L("N", "Mit dem Ordner geht ihr zu Jonas ins Sicherheitsbüro. Er sucht den Namen im Computer. Sieh dich um.", "بالملف بتروحوا ليوناس في مكتب الأمن. بيدوّر على الاسم في الكمبيوتر. بص حواليك.", "You take the binder to Jonas in the security office. He looks for the name on the computer. Look around."), [
            spot("binder", 30, 62, 20, 14, T("Der Ordner", "الملف", "The binder"), I(2, "C"), [
                L("N", "Auf dem Tisch liegt der Ordner. Neben dem Namen «M. Hartwig» steht keine Personalnummer.", "الملف على الترابيزة. جنب اسم «M. Hartwig» مفيش رقم موظف.", "The binder lies on the table. There's no staff number next to the name «M. Hartwig»."),
            ], fx={"clues": ["no_staff_number"], "check": {"roster": "done"}, "learn": learn(("die Personalnummer", "رقم الموظف", "staff number"),)}),
            spot("jonas", 6, 25, 18, 45, T("Jonas", "يوناس", "Jonas"), I(2, "B"), [
                L("JONAS", "Ich habe alle Listen seit neunzehnhundertachtzig. Eine Person mit diesem Namen hat hier nie gearbeitet.", "معايا كل القوايم من سنة تمانين. ماحدش بالاسم ده اشتغل هنا خالص.", "I have all the lists since 1980. Nobody with that name ever worked here."),
            ], fx={"clues": ["hartwig_never_worked"]}),
            spot("mira", 50, 25, 14, 45, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Ein Name ohne Mensch. Und meine Mutter, ein Mensch ohne Namen auf dem Plan.", "اسم من غير بني آدم. وأمي، بني آدمة من غير اسم في الجدول.", "A name without a person. And my mother, a person without a name on the roster."),
            ]),
        ]),
        shot("file", 2, I(3, "A"), [
            L("N", "Jonas holt die alte Personalakte aus dem Schrank. Mira setzt sich zu ihm.", "يوناس بيطلّع ملف الموظفين القديم من الدولاب. ميرا بتقعد جنبه.", "Jonas takes the old staff file out of the cabinet. Mira sits down next to him."),
        ]),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Hier. Eva Falk. Sprecherin. Dienst in der Nacht vom zweiten auf den dritten März. Steht in ihrer Akte – aber nicht im Dienstplan.", "أهو. إيفا فالك. مذيعة. وردية ليلة اتنين على تلاتة مارس. مكتوب في ملفها – بس مش في جدول الورديات.", "Here. Eva Falk. Announcer. On duty the night of the second to the third of March. It's in her file – but not in the roster."),
        ], [
            O("ask", "Können Sie prüfen, ob noch jemand Zugang hatte?", "ممكن تشوف إذا كان فيه حد تاني كان عنده دخول؟", "Could you check whether anyone else had access?", [
                L("JONAS", "Ich prüfe es. Aber das dauert. Die Ausweislisten liegen in einem anderen Archiv.", "هشوف. بس ده هياخد وقت. قوايم الكروت في أرشيف تاني.", "I'll check. But it'll take time. The badge lists are in another archive."),
            ], fx={"rel": {"jonas": 1}, "learn": learn(("prüfen, ob …", "يشوف إذا كان …", "check whether …"),)}),
            O("why", "Warum hat jemand den Namen geändert?", "ليه حد غيّر الاسم؟", "Why did someone change the name?", [
                L("JONAS", "Wenn sie nicht im Plan steht, war sie offiziell nicht da. Und wer nicht da war, hat auch nichts gesagt.", "لو هي مش في الجدول، يبقى رسميًا ماكانتش موجودة. واللي ماكانش موجود ماقالش حاجة.", "If she's not on the roster, she wasn't officially there. And whoever wasn't there didn't say anything either."),
            ], fx={"clues": ["officially_absent"]}),
            O("slow", "Entschuldigung, vom zweiten auf den dritten?", "معلش، من اتنين لتلاتة؟", "Sorry, from the second to the third?", [
                L("JONAS", "Ja. Die Nacht beginnt am zweiten März und endet am dritten März. Eine Nachtschicht.", "أيوه. الليلة بتبدأ يوم اتنين مارس وبتخلص يوم تلاتة مارس. وردية ليل.", "Yes. The night starts on the second of March and ends on the third of March. A night shift."),
            ], keep=True),
        ]),
        typ("q_relative", 2, I(3, "C"), [
            L("JONAS", "Das ist die Akte, die beweist, dass deine Mutter Dienst hatte.", "ده الملف اللي بيثبت إن أمك كانت في الوردية.", "This is the file that proves your mother was on duty."),
        ], T("Ergänze das Relativpronomen: «Das ist die Akte, … beweist, dass Eva Dienst hatte.»", "كمّل ضمير الصلة: «Das ist die Akte, … beweist, dass Eva Dienst hatte.»", "Complete the relative pronoun: «Das ist die Akte, … beweist, dass Eva Dienst hatte.»"),
            ["die"],
            T("Richtig: «die Akte» → «die». Das Relativpronomen hat das Genus vom Nomen.", "صح: «die Akte» ← «die». ضمير الصلة بياخد نوع الاسم.", "Right: «die Akte» → «die». The relative pronoun takes the noun's gender."),
            T("Welcher Artikel hat «Akte»?", "«Akte» أداتها إيه؟", "Which article does «Akte» have?"),
            T("die Akte, …", "die Akte, …", "die Akte, …"),
            T("Relativsatz: der/die/das", "جملة الصلة: der/die/das", "Relative clause: der/die/das"), "relative",
            fx={"check": {"file": "done"}, "learn": learn(("die Akte, die …", "الملف اللي …", "the file that …"), ("beweisen", "يثبت", "to prove"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Die Akte sagt die Wahrheit. Der Plan lügt. Und der Bericht stützt sich auf den Plan.", "الملف بيقول الحقيقة. الجدول بيكدب. والتقرير مبني على الجدول.", "The file tells the truth. The roster lies. And the report is based on the roster."),
        ]),
        shot("stills", 3, I(4, "A"), [
            L("N", "An der Wand im Büro hängen Standbilder von den Kameras. Jonas hat die Bilder von jener Nacht ausgedruckt.", "على حيطة المكتب متعلّق صور ثابتة من الكاميرات. يوناس طبع صور الليلة دي.", "Camera stills hang on the office wall. Jonas has printed the pictures from that night."),
        ], hot=spot("wall", 44, 30, 22, 30, T("Die Standbilder", "الصور الثابتة", "The stills"), I(4, "C"), [
            L("N", "Ein Bild ist mit Bleistift markiert: «Studio, 23:40». Eine Frau am Mikrofon. Ein Schal über der Stuhllehne.", "صورة متعلّمة بالرصاص: «الستوديو، 23:40». ست قدام الميكروفون. كوفية على ضهر الكرسي.", "One picture is marked in pencil: «Studio, 23:40». A woman at the microphone. A scarf over the back of the chair."),
        ], fx={"clues": ["still_studio_2340"]})),
        quiz("q_ob", 3, I(4, "B"), [
            L("MIRA", "Das ist Mamas Schal. Ich will wissen, ob sie um dreiundzwanzig Uhr einundvierzig noch im Studio war.", "دي كوفية ماما. عايزة أعرف إذا كانت لسه في الستوديو الساعة إحداشر وواحد وأربعين.", "That's Mum's scarf. I want to know whether she was still in the studio at 23:41."),
        ], T("Was will Mira wissen?", "ميرا عايزة تعرف إيه؟", "What does Mira want to know?"), [
            A("ob", "ob Eva um 23:41 noch im Studio war", "إذا كانت إيفا لسه في الستوديو 23:41", "whether Eva was still in the studio at 23:41", True, T("Richtig: «ob» leitet eine Ja/Nein-Frage im Nebensatz ein.", "صح: «ob» بتبدأ سؤال أيوه/لأ جوه جملة فرعية.", "Right: «ob» introduces a yes/no question inside a clause.")),
            A("who", "wer den Schal gekauft hat", "مين اشترى الكوفية", "who bought the scarf", False, T("Um den Kauf geht es nicht.", "الموضوع مش مين اشتراها.", "It's not about buying it.")),
            A("when", "wann Eva nach Hause gegangen ist", "إيفا روّحت إمتى", "when Eva went home", False, T("Mira fragt nach 23:41, nicht nach dem Heimweg.", "ميرا بتسأل عن 23:41، مش عن الروحة.", "Mira asks about 23:41, not about going home.")),
        ], T("Hör auf «ob».", "ركّز على «ob».", "Listen for «ob»."),
            T("indirekte Frage: ob", "السؤال غير المباشر: ob", "Indirect question: ob"), "ob",
            fx={"learn": learn(("Ich will wissen, ob …", "عايز أعرف إذا كان …", "I want to know whether …"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("JONAS", "Die nächste Aufnahme ist von dreiundzwanzig Uhr zweiundvierzig. Dazwischen: nichts. Wie auf dem Band.", "الصورة اللي بعدها من إحداشر واتنين وأربعين. اللي في النص: ولا حاجة. زي الشريط.", "The next picture is from 23:42. In between: nothing. Like on the tape."),
        ]),
        shot("copier", 4, I(5, "A"), [
            L("N", "Am Kopierer. Jonas macht Kopien von allem – für Lena, für das Protokoll, für Mira.", "عند ماكينة التصوير. يوناس بيعمل نسخ من كل حاجة – للينا، للمحضر، لميرا.", "At the copier. Jonas makes copies of everything – for Lena, for the record, for Mira."),
        ]),
        order("q_hartwig", 4, I(5, "B"), [
            L("JONAS", "Hartwig … Moment. Hartwig. So nannten wir früher die automatische Ansage. Die Maschine.", "هارتفيج … استنى. هارتفيج. ده كان اسم الدلع بتاع النداء الأوتوماتيك زمان. الماكينة.", "Hartwig … wait. Hartwig. That's what we used to call the automatic announcement. The machine."),
        ], T("Erkläre es Mira. Bau den Satz im Präteritum.", "اشرح لميرا. ركّب الجملة في الماضي البسيط.", "Explain it to Mira. Build the sentence in the simple past."),
            [("machine", "die Maschine."), ("hartwig", "«Hartwig»"), ("was", "war"), ("before", "Früher")], ["before", "was", "hartwig", "machine"],
            T("Richtig: «Früher war «Hartwig» die Maschine.» Zeitangabe vorne, dann das Verb an Position zwei.", "صح: «Früher war «Hartwig» die Maschine.» الوقت في الأول، وبعدين الفعل في المكان التاني.", "Right: «Früher war «Hartwig» die Maschine.» Time first, then the verb in second place."),
            T("Wenn «Früher» vorne steht, kommt direkt danach das Verb.", "لو «Früher» في الأول، الفعل بييجي بعدها على طول.", "If «Früher» comes first, the verb follows right after."),
            T("Früher war …", "Früher war …", "Früher war …"),
            T("Verb an Position zwei (Inversion)", "الفعل في المكان التاني", "Verb in second position (inversion)"), "verb_second",
            fx={"clues": ["hartwig_machine"], "learn": learn(("früher", "زمان", "in the past"),)}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Der Kopierer stoppt: Papierstau. Die Originale liegen offen auf dem Glas. Draußen im Gang telefoniert jemand – laut, gereizt, er sagt «Voss».", "ماكينة التصوير بتقف: ورق متزنّق. الأصول مفتوحة على الإزاز. برّه في الممر حد بيتكلم في التليفون – بصوت عالي ومتعصب، بيقول «فوس».", "The copier stops: paper jam. The originals lie open on the glass. Out in the corridor someone is on the phone – loud, irritated, he says «Voss»."),
        ], [
            {"id": "originals", "de": "Die Originale sofort einpacken", "ar": "ألم الأصول فورًا", "en": "Pack up the originals at once", "fx": {"flags": {"c11_originals": True}, "inv": ["+roster_original"]}},
            {"id": "listen", "de": "An die Tür gehen und zuhören", "ar": "أروح عند الباب وأسمع", "en": "Go to the door and listen", "fx": {"flags": {"c11_listen": True}, "clues": ["voss_on_phone"], "stress": 2}},
            {"id": "fix", "de": "Den Papierstau lösen", "ar": "أصلّح الورق المتزنّق", "en": "Clear the paper jam", "fx": {"flags": {"c11_fix": True}, "rel": {"jonas": 1}}},
        ], "fix"),
        shot("end", 4, I(5, "D"), [
            L("N", "Die Originale sind in Miras Tasche. Jonas nickt nur.", "الأصول في شنطة ميرا. يوناس بيهز راسه بس.", "The originals are in Mira's bag. Jonas only nods.", when={"c11_originals": True}),
            L("N", "Durch die Tür hörst du: «… ja, die Tochter von Falk. Nein, sie weiß noch nichts.» Dann Schritte, die weggehen.", "من ورا الباب سامع: «… أيوه، بنت فالك. لأ، هي لسه ماتعرفش حاجة.» وبعدين خطوات بتبعد.", "Through the door you hear: «… yes, Falk's daughter. No, she doesn't know anything yet.» Then footsteps walking away.", when={"c11_listen": True}),
            L("N", "Das Papier ist frei. Die Kopien kommen warm aus dem Gerät.", "الورق اتفك. النسخ طالعة سخنة من الماكينة.", "The paper is free. The copies come out of the machine warm.", when={"c11_fix": True}),
            L("MIRA", "Sie haben meiner Mutter eine Maschine als Namen gegeben. Damit niemand fragt, wer wirklich gesprochen hat.", "إدّوا أمي اسم ماكينة. عشان محدش يسأل مين اللي اتكلم بجد.", "They gave my mother a machine's name. So nobody would ask who really spoke."),
        ], fx={"flags": {"hook_c11": True}, "journal": T("Laut Dienstplan war «M. Hartwig» die Sprecherin – so hieß die automatische Ansage. Evas Personalakte beweist, dass sie Dienst hatte. Ein Standbild zeigt sie um 23:40 im Studio; danach fehlt eine Minute.", "حسب جدول الورديات المذيعة كانت «M. Hartwig» – وده كان اسم النداء الأوتوماتيك. ملف إيفا بيثبت إنها كانت في الوردية. صورة ثابتة بتوريها 23:40 في الستوديو؛ بعدها دقيقة ناقصة.", "According to the roster «M. Hartwig» was the announcer – the name of the automatic announcement. Eva's staff file proves she was on duty. A still shows her in the studio at 23:40; after that a minute is missing.")}),
    ],
    [("lena", I(1, "B")), ("jonas", I(3, "B")), ("mira", I(4, "D"))],
    [T("Den Dienstplan lesen", "تقرا جدول الورديات", "Read the roster") | {"id": "roster"}, T("Die Akte finden", "تلاقي الملف", "Find the file") | {"id": "file"}],
    [{"id": "cafe", "x": 30, "y": 55, **T("Bahnhofscafé", "كافيه المحطة", "Station café")}, {"id": "office", "x": 65, "y": 40, **T("Sicherheitsbüro", "مكتب الأمن", "Security office")}],
    I(2, "A"), I(4, "C"),
    items={"roster_original": T("Der originale Dienstplan der Nacht", "جدول الورديات الأصلي لليلة", "The original roster of that night") | {"img": I(1, "C")}},
    nxt=T("Zwei Stimmen", "صوتين", "Two Voices"),
)
