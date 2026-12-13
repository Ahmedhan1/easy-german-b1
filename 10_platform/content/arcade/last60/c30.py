# THE LAST 60 SECONDS – Chapter 30 «Die drei Ordner» (season 6 finale «Die Entscheidung», B2.1)
# Mira splits the evidence into three folders with three keepers – Jonas (the night), Nika (the tape copy), Eva (her own
# statement) – so that nothing can disappear again. Eva sees Nika for the first time since she was three. The original
# tape is sealed for the expert. The commission's public notice asks for witnesses. In the evening a technician wheels
# an announcement simulator onto the concourse: the night will be reconstructed.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 30
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die drei Ordner", "التلات ملفات", "The Three Folders"),
    T("Was einmal verschwunden ist, kann wieder verschwinden. Darum teilt Mira die Wahrheit auf: drei Ordner, drei Menschen, ein Plan.", "اللي اختفى مرة، ممكن يختفي تاني. عشان كده ميرا بتقسّم الحقيقة: تلات ملفات، تلات أشخاص، خطة واحدة.", "What has disappeared once can disappear again. So Mira divides the truth: three folders, three people, one plan."),
    T("Relativsätze mit Präposition, sein + zu + Infinitiv, indem, aufgrund + Genitiv", "جمل الوصل مع حرف جر، sein + zu + مصدر، indem، aufgrund + Genitiv", "Relative clauses with prepositions, sein + zu + infinitive, indem, aufgrund + genitive"),
    "B2.1", "08:00",
    [T("Drei Ordner", "تلات ملفات", "Three folders"), T("Die Hüter", "الحرّاس", "The keepers"), T("Das Paket", "الطرد", "The package"),
     T("Die Bekanntmachung", "الإعلان", "The notice"), T("Der Simulator", "المحاكي", "The simulator")],
    [
        shot("table", 0, I(1, "A"), [
            L("N", "Acht Uhr morgens. Auf dem Tisch drei Ordner, alle gleich grau. An der Wand eine Uhr, die richtig geht. Mira hat sie selbst gestellt.", "الساعة تمانية الصبح. على الترابيزة تلات ملفات، كلهم رمادي زي بعض. وعلى الحيطة ساعة مظبوطة. ميرا ظبطتها بنفسها.", "Eight in the morning. On the table three folders, all the same grey. On the wall a clock that's right. Mira set it herself."),
        ]),
        shot("sort", 0, I(1, "B"), [
            L("MIRA", "Einer für die Nacht: Zeitleiste, Dienstplan, Brenners Seite. Einer für das Band: die Kopie, Elias' Notizen. Einer für Mama: ihr Protokoll – wenn es fertig ist.", "واحد لليلة: الخط الزمني، وجدول الورديات، وصفحة برينر. وواحد للشريط: النسخة، وملاحظات إلياس. وواحد لماما: محضرها – لما يخلص.", "One for the night: timeline, roster, Brenner's page. One for the tape: the copy, Elias's notes. One for Mum: her record – when it's finished."),
        ], hot=spot("three", 28, 56, 46, 26, T("Die Ordner", "الملفات", "The folders"), I(1, "C"), [
            L("N", "Schwarze Balken auf den Seiten, wo Namen standen. Auf jedem Ordner nur eine Zahl: eins, zwei, drei. Kein Titel, der jemanden neugierig macht.", "خطوط سودا على الصفحات مكان الأسامي. وعلى كل ملف رقم بس: واحد، اتنين، تلاتة. مافيش عنوان يخلّي حد فضولي.", "Black bars on the pages where names were. On each folder only a number: one, two, three. No title to make anyone curious."),
        ], fx={"check": {"sort": "done"}, "learn": learn(("aufteilen", "يقسّم", "to divide up"),)})),
        quiz("q_relprep", 0, I(1, "D"), [
            L("MIRA", "Jeder Ordner, in dem ein Teil der Wahrheit liegt, bekommt einen eigenen Hüter. Niemand hat alles. Niemand kann alles verlieren.", "كل ملف فيه جزء من الحقيقة هياخد حارس لوحده. محدش معاه كل حاجة. ومحدش يقدر يضيّع كل حاجة.", "Every folder in which a part of the truth lies gets its own keeper. Nobody has everything. Nobody can lose everything."),
        ], T("«Jeder Ordner, in dem ein Teil der Wahrheit liegt …» – worauf zeigt «in dem»?", "«Jeder Ordner, in dem ein Teil der Wahrheit liegt …» – «in dem» بتشاور على إيه؟", "«Jeder Ordner, in dem ein Teil der Wahrheit liegt …» – what does «in dem» refer to?"), [
            A("folder", "auf «Ordner»: Der Teil der Wahrheit liegt im Ordner.", "على «Ordner»: جزء الحقيقة جوّه الملف.", "to «Ordner»: the part of the truth lies in the folder.", True, T("Richtig: Relativsatz mit Präposition. «liegen in» + Dativ → «der Ordner, in dem …». Die Präposition steht vor dem Relativpronomen.", "صح: جملة وصل مع حرف جر. «liegen in» + Dativ → «der Ordner, in dem …». حرف الجر بييجي قبل اسم الوصل.", "Right: relative clause with a preposition. «liegen in» + dative → «der Ordner, in dem …». The preposition comes before the relative pronoun.")),
            A("truth", "auf «Wahrheit»", "على «Wahrheit»", "to «Wahrheit»", False, T("«Wahrheit» ist feminin – dann hieße es «in der». «dem» passt zu «der Ordner».", "«Wahrheit» مؤنثة – كان هيبقى «in der». و«dem» تمشي مع «der Ordner».", "«Wahrheit» is feminine – it would be «in der». «dem» fits «der Ordner».")),
            A("keeper", "auf «Hüter»", "على «Hüter»", "to «Hüter»", False, T("Der Hüter kommt erst danach. Ein Relativsatz steht direkt hinter seinem Nomen.", "الحارس بييجي بعدين. جملة الوصل بتيجي على طول بعد الاسم بتاعها.", "The keeper comes only afterwards. A relative clause stands right after its noun.")),
        ], T("Präposition + Relativpronomen: in dem", "حرف جر + اسم وصل: in dem", "preposition + relative pronoun: in dem"),
            T("Relativsatz mit Präposition: der Ordner, in dem …", "جملة وصل مع حرف جر: der Ordner, in dem …", "Relative clause with preposition: der Ordner, in dem …"), "relativ_praep",
            fx={"learn": learn(("der Ordner, in dem …", "الملف اللي فيه …", "the folder in which …"),)}),
        explore("meeting", 1, I(2, "A"), L("N", "Ein kleiner Raum im Rathaus. Jonas, Nika, Eva. Drei Stühle, drei Gläser Wasser, drei Ordner. Sieh dich um.", "أوضة صغيرة في البلدية. جوناس، ونيكا، وإيفا. تلات كراسي، وتلات كوبايات مية، وتلات ملفات. بص حواليك.", "A small room in the town hall. Jonas, Nika, Eva. Three chairs, three glasses of water, three folders. Look around."), [
            spot("jonas", 30, 30, 30, 40, T("Jonas", "جوناس", "Jonas"), I(2, "B"), [
                L("JONAS", "Ordner eins nehme ich. Die Nacht. Ich war da, ich habe zwanzig Jahre geschwiegen. Jetzt passe ich auf, dass sie nicht noch einmal verschwindet.", "الملف واحد أنا هاخده. الليلة. أنا كنت موجود، وسكتّ عشرين سنة. دلوقتي هاخد بالي إنها ماتختفيش تاني.", "I'll take folder one. The night. I was there, I stayed silent for twenty years. Now I'll make sure it doesn't disappear again."),
            ], fx={"check": {"keepers": "done"}}),
            spot("glasses", 36, 64, 30, 20, T("Der Tisch", "الترابيزة", "The table"), I(2, "C"), [
                L("N", "Drei Blätter. Drei Unterschriften darunter: Ich habe einen Ordner erhalten und verspreche, ihn nur der Kommission zu geben.", "تلات ورقات. وتحتهم تلات إمضات: استلمت ملف وبوعد إني مش هدّيه لحد غير اللجنة.", "Three sheets. Three signatures under them: I have received a folder and promise to give it only to the commission."),
            ]),
            spot("eva", 66, 20, 30, 50, T("Eva", "إيفا", "Eva"), I(2, "D"), [
                L("EVAL", "Nika. Du hattest damals eine gelbe Mütze. Du wolltest sie nie abnehmen, auch nicht im Bett.", "نيكا. كان عندك ساعتها طاقية صفرا. عمرك ما كنتي عايزة تقلعيها، ولا حتى في السرير.", "Nika. You had a yellow hat back then. You never wanted to take it off, not even in bed."),
                L("NIKA", "Ich habe sie noch. Sie ist im Schrank. Ich wusste nie, warum ich sie behalten habe.", "لسه معايا. في الدولاب. عمري ما عرفت ليه احتفظت بيها.", "I still have it. It's in the cupboard. I never knew why I kept it."),
            ], fx={"rel": {"eva": 1, "nika": 1}}),
        ]),
        shot("archive", 2, I(3, "A"), [
            L("N", "Später, im gesicherten Archiv der Kommission. Der Gutachter hat eine Kiste vorbereitet, Klebeband, Siegel, ein Formular. Mira hält das Original in beiden Händen.", "بعدها، في أرشيف اللجنة المؤمَّن. الخبير جهّز صندوق، وشريط لزق، وختم، واستمارة. وميرا ماسكة الأصل بإيديها الاتنين.", "Later, in the commission's secure archive. The expert has prepared a box, tape, a seal, a form. Mira holds the original in both hands."),
        ]),
        talk("gtalk", 2, I(3, "B"), "gut", [
            L("GUT", "Bevor wir versiegeln: Haben Sie Fragen? Danach öffnet nur noch das Labor das Paket.", "قبل ما نختم: عندك أسئلة؟ بعد كده المعمل بس اللي هيفتح الطرد.", "Before we seal it: do you have questions? After that only the lab opens the package."),
        ], [
            O("hagen", "Haben Sie die Aufnahmen von Werner Hagen?", "معاك تسجيلات فيرنر هاجن؟", "Do you have the recordings of Werner Hagen?", [
                L("GUT", "Die Gesellschaft hat drei geschickt: zwei Reden zu Weihnachten und eine Schulung. Genug für einen Vergleich. Das Ergebnis kommt mit dem des Bandes.", "الشركة بعتت تلاتة: خطبتين في الكريسماس وتدريب. كفاية للمقارنة. والنتيجة هتيجي مع نتيجة الشريط.", "The company sent three: two Christmas speeches and a training session. Enough for a comparison. The result will come with the tape's."),
            ], fx={"clues": ["hagen_samples"], "check": {"package": "done"}}),
            O("who", "Wer darf das Paket öffnen?", "مين مسموحله يفتح الطرد؟", "Who may open the package?", [
                L("GUT", "Nur das Labor, und nur in Anwesenheit von zwei Zeugen. Jede Öffnung wird protokolliert.", "المعمل بس، وبس في وجود شاهدين. وكل فتحة بتتسجل.", "Only the lab, and only in the presence of two witnesses. Every opening is logged."),
            ], fx={"confidence": 1}),
            O("word", "Was heißt «Beweiskette»?", "يعني إيه «Beweiskette»؟", "What does «Beweiskette» mean?", [
                L("GUT", "Man kann lückenlos zeigen, wer einen Beweis wann in der Hand hatte. Ein fehlendes Glied – und der Beweis ist schwach.", "تقدر تثبت من غير ولا فجوة مين مسك الدليل وإمتى. لو حلقة واحدة ناقصة – الدليل يضعف.", "You can show without gaps who had a piece of evidence in hand and when. One missing link – and the evidence is weak."),
            ], keep=True),
        ]),
        typ("q_zuinf", 2, I(3, "C"), [
            L("GUT", "Auf dem Etikett steht: «Das Paket ist bis zur Prüfung ungeöffnet aufzubewahren.» Unterschreiben Sie hier.", "على الليبل مكتوب: «الطرد لازم يتحفظ مقفول لحد المراجعة.» امضي هنا.", "The label says: «The package is to be kept unopened until the examination.» Sign here."),
        ], T("Ergänze: «Das Paket ist ungeöffnet …» (aufbewahren)", "كمّل: «Das Paket ist ungeöffnet …» (aufbewahren)", "Complete: «Das Paket ist ungeöffnet …» (aufbewahren)"),
            ["aufzubewahren"],
            T("Richtig: «sein + zu + Infinitiv» = muss / soll gemacht werden. Bei trennbaren Verben steht «zu» in der Mitte: auf-zu-bewahren.", "صح: «sein + zu + مصدر» = لازم يتعمل. وفي الأفعال اللي بتنفصل «zu» بتيجي في النص: auf-zu-bewahren.", "Right: «sein + zu + infinitive» = must / should be done. With separable verbs «zu» goes in the middle: auf-zu-bewahren."),
            T("Trennbares Verb: auf + zu + bewahren, ein Wort.", "فعل بينفصل: auf + zu + bewahren، كلمة واحدة.", "Separable verb: auf + zu + bewahren, one word."),
            T("auf _ _ _ _ _ _ _ _ _", "auf _ _ _ _ _ _ _ _ _", "auf _ _ _ _ _ _ _ _ _"),
            T("sein + zu + Infinitiv", "sein + zu + مصدر", "sein + zu + infinitive"), "sein_zu_inf",
            fx={"learn": learn(("Das ist aufzubewahren.", "ده لازم يتحفظ.", "This is to be kept."),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Zwanzig Jahre lag das Band in einem Koffer, in einem Fundbüro, unter Weihnachtsliedern. Jetzt hat es eine Nummer und eine Beweiskette.", "عشرين سنة الشريط كان في شنطة، في مكتب المفقودات، تحت أغاني الكريسماس. ودلوقتي ليه رقم وسلسلة أدلة.", "For twenty years the tape lay in a suitcase, in a lost-property office, under Christmas songs. Now it has a number and a chain of evidence."),
        ]),
        shot("square", 3, I(4, "A"), [
            L("N", "Am Abend, auf dem Platz vor dem Rathaus. Die Anschlagtafel ist nass vom Regen. Mira hat ein Blatt in der Hand: die Bekanntmachung der Kommission.", "بالليل، في الميدان قدام البلدية. لوحة الإعلانات مبلولة من المطر. وميرا ماسكة ورقة: إعلان اللجنة.", "In the evening, on the square in front of the town hall. The notice board is wet from the rain. Mira holds a sheet: the commission's notice."),
        ], hot=spot("notice", 34, 30, 30, 40, T("Das Blatt", "الورقة", "The sheet"), I(4, "C"), [
            L("N", "«Zeugen gesucht. Wer war in der Nacht vom zweiten auf den dritten März zwischen dreiundzwanzig Uhr dreißig und null Uhr fünfzehn am Hauptbahnhof Lindenhafen? Bitte melden Sie sich bei der Kommission.»", "«مطلوب شهود. مين كان ليلة اتنين على تلاتة مارس بين إحداشر ونص بالليل واتناشر وربع في محطة ليندنهافن الرئيسية؟ من فضلك تواصل مع اللجنة.»", "«Witnesses wanted. Who was at Lindenhafen central station on the night of the second to the third of March between twenty-three thirty and zero fifteen? Please contact the commission.»"),
        ], fx={"clues": ["witness_notice"], "check": {"notice": "done"}})),
        quiz("q_indem", 3, I(4, "B"), [
            L("LENA", "Dreiundvierzig Fahrgäste. Wir finden sie nicht, indem wir Namen suchen. Wir finden sie, indem sie uns finden.", "تلاتة وأربعين راكب. مش هنلاقيهم بإننا ندوّر على أسامي. هنلاقيهم بإنهم هما يلاقونا.", "Forty-three passengers. We won't find them by searching for names. We'll find them by letting them find us."),
        ], T("Was beschreibt «indem» in Lenas Satz?", "«indem» في جملة لينا بتوصف إيه؟", "What does «indem» describe in Lena's sentence?"), [
            A("how", "die Art und Weise: wie man etwas erreicht", "الطريقة: إزاي توصل لحاجة", "the way: how you achieve something", True, T("Richtig: «indem» antwortet auf «Wie?». Man erreicht etwas, indem man etwas tut. Hier: durch die öffentliche Bekanntmachung.", "صح: «indem» بترد على «إزاي؟». بتوصل لحاجة بإنك تعمل حاجة. هنا: عن طريق الإعلان العام.", "Right: «indem» answers «How?». You achieve something by doing something. Here: through the public notice.")),
            A("when", "die Zeit: wann man etwas macht", "الوقت: إمتى تعمل حاجة", "the time: when you do something", False, T("Für die Zeit nimmt man «während» oder «als». «indem» = auf diese Weise.", "للوقت بنستخدم «während» أو «als». و«indem» = بالطريقة دي.", "For time you use «während» or «als». «indem» = in this way.")),
            A("why", "den Grund: warum man etwas macht", "السبب: ليه تعمل حاجة", "the reason: why you do something", False, T("Für den Grund nimmt man «weil». «indem» beschreibt den Weg.", "للسبب بنستخدم «weil». و«indem» بتوصف الطريقة.", "For the reason you use «weil». «indem» describes the way.")),
        ], T("indem = auf diese Weise, dadurch dass", "indem = بالطريقة دي، عن طريق إن", "indem = by (doing)"),
            T("indem: Wie?", "indem: إزاي؟", "indem: How?"), "indem",
            fx={"rel": {"lena": 1}, "learn": learn(("indem", "عن طريق إن", "by (doing)"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Dreiundvierzig. Einer von ihnen wird diese Tafel sehen. Er wird stehen bleiben. Und vielleicht wird er sich erinnern, wer die Ansage gemacht hat.", "تلاتة وأربعين. واحد فيهم هيشوف اللوحة دي. هيقف. ويمكن يفتكر مين اللي عمل النداء.", "Forty-three. One of them will see this board. He'll stop. And maybe he'll remember who made the announcement."),
        ]),
        shot("concourse", 4, I(5, "A"), [
            L("N", "Später am Abend in der Bahnhofshalle. Ein Techniker schiebt einen Wagen herein: ein alter Ansagesimulator, ein Bildschirm, Knöpfe, ein Mikrofon. Die Kommission will die Nacht nachstellen.", "بعدها بالليل في صالة المحطة. فني بيزق عربية جوّه: محاكي نداءات قديم، وشاشة، وزراير، وميكروفون. اللجنة عايزة تعيد تمثيل الليلة.", "Later in the evening in the station concourse. A technician pushes in a cart: an old announcement simulator, a screen, buttons, a microphone. The commission wants to reconstruct the night."),
        ]),
        order("q_aufgrund", 4, I(5, "B"), [
            L("GUT", "Für das Protokoll, ein Satz im Amtsdeutsch, bitte. Mit «aufgrund».", "عشان المحضر، جملة بلغة رسمية لو سمحت. بـ«aufgrund».", "For the minutes, one sentence in official German, please. With «aufgrund»."),
        ], T("Bau den Satz: «Aufgrund der neuen Beweise wird die Nacht rekonstruiert.»", "ركّب الجملة: «Aufgrund der neuen Beweise wird die Nacht rekonstruiert.»", "Build the sentence: «On the basis of the new evidence, the night is being reconstructed.»"),
            [("night", "die Nacht"), ("wird", "wird"), ("rek", "rekonstruiert."), ("auf", "Aufgrund der neuen Beweise")], ["auf", "wird", "night", "rek"],
            T("Richtig: «Aufgrund der neuen Beweise wird die Nacht rekonstruiert.» aufgrund + Genitiv auf Position 1, dann «wird», das Partizip am Ende.", "صح: «Aufgrund der neuen Beweise wird die Nacht rekonstruiert.» aufgrund + Genitiv في الأول، وبعدها «wird»، واسم المفعول في الآخر.", "Right: «Aufgrund der neuen Beweise wird die Nacht rekonstruiert.» aufgrund + genitive in position 1, then «wird», the participle at the end."),
            T("Passiv: «wird» auf Position 2, Partizip am Ende.", "المبني للمجهول: «wird» في المكان التاني، واسم المفعول في الآخر.", "Passive: «wird» in position 2, participle at the end."),
            T("Aufgrund … wird … rekonstruiert.", "Aufgrund … wird … rekonstruiert.", "Aufgrund … wird … rekonstruiert."),
            T("aufgrund + Genitiv", "aufgrund + Genitiv", "aufgrund + genitive"), "aufgrund_genitiv"),
        timed("voice", 4, I(5, "C"), [
            L("GUT", "Bei der Rekonstruktion braucht der Simulator eine Stimme für die Ansage von dreiundzwanzig Uhr zweiundvierzig. Wer spricht?", "في إعادة التمثيل المحاكي محتاج صوت لنداء إحداشر واتنين وأربعين. مين هيتكلم؟", "For the reconstruction the simulator needs a voice for the announcement at twenty-three forty-two. Who will speak?"),
        ], [
            {"id": "eva", "de": "Eva spricht ihre Ansage noch einmal", "ar": "إيفا تقول النداء بتاعها تاني", "en": "Eva speaks her announcement once more", "fx": {"flags": {"c30_eva": True}, "rel": {"eva": 1}, "stress": 1}},
            {"id": "mira", "de": "Mira spricht – sie hat dieselbe Stimme", "ar": "ميرا تتكلم – صوتها زي صوتها", "en": "Mira speaks – she has the same voice", "fx": {"flags": {"c30_mira": True}, "confidence": 1}},
            {"id": "tape", "de": "Nur das Band – keine neue Stimme", "ar": "الشريط بس – من غير صوت جديد", "en": "Only the tape – no new voice", "fx": {"flags": {"c30_tape": True}, "rel": {"nika": 1}}},
        ], "tape"),
        shot("end", 4, I(5, "D"), [
            L("EVAL", "Ich spreche sie. Ein letztes Mal. Diesmal hört jemand zu, der aufschreibt.", "أنا هقوله. آخر مرة. المرة دي فيه حد سامع وبيكتب.", "I'll speak it. One last time. This time someone is listening who writes it down.", when={"c30_eva": True}),
            L("MIRA", "Ich spreche sie. Nicht als Mama. Als die, die sie heute ist: die Tochter, die nachfragt.", "أنا هقوله. مش كماما. كاللي أنا عليه النهارده: البنت اللي بتسأل.", "I'll speak it. Not as Mum. As who I am today: the daughter who asks.", when={"c30_mira": True}),
            L("NIKA", "Nur das Band. Niemand soll sagen können, wir hätten etwas nachgesprochen.", "الشريط بس. محدش يقدر يقول إننا قلدنا حاجة.", "Only the tape. Nobody should be able to say we re-recorded anything.", when={"c30_tape": True}),
            L("N", "Über der Halle hängt die große Anzeigetafel. Leer. Die Uhr daneben zeigt dreiundzwanzig Uhr achtundzwanzig. Die richtige Zeit ist dreiundzwanzig Uhr zweiunddreißig.", "فوق الصالة لوحة المواعيد الكبيرة. فاضية. والساعة اللي جنبها بتقول إحداشر وتمانية وعشرين. والوقت الصح إحداشر واتنين وتلاتين.", "Above the concourse hangs the big departure board. Empty. The clock next to it shows twenty-three twenty-eight. The real time is twenty-three thirty-two."),
            L("MIRA", "Vier Minuten. Immer noch. Ende dieser Woche gehen alle Uhren hier richtig. Oder wir wissen endlich, wer sie falsch gestellt hat.", "أربع دقايق. لسه برضه. آخر الأسبوع ده كل الساعات هنا هتبقى مظبوطة. أو هنعرف أخيرًا مين اللي غلّطها.", "Four minutes. Still. By the end of this week all the clocks here will be right. Or we'll finally know who set them wrong."),
        ], fx={"flags": {"hook_c30": True, "season6_done": True}, "check": {"plan": "done"}, "journal": T("Die Beweise sind auf drei Ordner verteilt: die Nacht bei Jonas, das Band bei Nika, Evas Protokoll bei Eva. Eva und Nika haben sich wiedergesehen. Das Original ist für das Labor versiegelt; die Gesellschaft hat drei Aufnahmen von Werner Hagen geschickt. Die Kommission sucht öffentlich Zeugen. In der Bahnhofshalle steht ein Ansagesimulator: Die Nacht wird nachgestellt. Die Uhren gehen immer noch vier Minuten falsch.", "الأدلة اتقسمت على تلات ملفات: الليلة مع جوناس، والشريط مع نيكا، ومحضر إيفا مع إيفا. إيفا ونيكا اتقابلوا تاني. الأصل اتختم للمعمل؛ والشركة بعتت تلات تسجيلات لفيرنر هاجن. اللجنة بتدوّر على شهود علني. وفي صالة المحطة فيه محاكي نداءات: الليلة هتتعاد. والساعات لسه متأخرة أربع دقايق.", "The evidence is split into three folders: the night with Jonas, the tape with Nika, Eva's record with Eva. Eva and Nika have seen each other again. The original is sealed for the lab; the company has sent three recordings of Werner Hagen. The commission is publicly looking for witnesses. An announcement simulator stands in the concourse: the night will be reconstructed. The clocks are still four minutes off.")}),
    ],
    [("jonas", I(2, "B")), ("eva", I(2, "D")), ("mira", I(1, "D"))],
    [T("Die Beweise aufteilen", "تقسّم الأدلة", "Divide the evidence") | {"id": "sort"}, T("Die Hüter treffen", "تقابل الحرّاس", "Meet the keepers") | {"id": "keepers"},
     T("Das Original versiegeln", "تختم الأصل", "Seal the original") | {"id": "package"}, T("Die Bekanntmachung aufhängen", "تعلّق الإعلان", "Put up the notice") | {"id": "notice"},
     T("Die Rekonstruktion planen", "تخطّط لإعادة التمثيل", "Plan the reconstruction") | {"id": "plan"}],
    [{"id": "office", "x": 25, "y": 45, **T("Büro", "المكتب", "Office")}, {"id": "townhall", "x": 50, "y": 35, **T("Rathaus", "البلدية", "Town hall")}, {"id": "square", "x": 55, "y": 65, **T("Platz", "الميدان", "Square")}, {"id": "concourse", "x": 80, "y": 50, **T("Bahnhofshalle", "صالة المحطة", "Concourse")}],
    I(2, "A"), I(1, "C"),
    nxt=T("Vier Minuten", "أربع دقايق", "Four Minutes"),
)
