# THE LAST 60 SECONDS – Chapter 23 «Der Koffer» (season 5 «Die Reise», B1.2)
# The suitcase from locker 17 stands in the archive office above the harbour. Before opening it Mira pins up the
# whole night, minute by minute, and sets two clocks four minutes apart. On top of the reel case: a second clapper
# slate – Elias sent the first one, he has been guiding her all along. Jonas lays page three of the official report
# beside the maintenance order: same fresh paper, same red margin line – the same office. With Nika the seal is checked
# and the reel taken out.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 23
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Koffer", "الشنطة", "The Suitcase"),
    T("Zehn Jahre im Fundbüro. Niemand hat ihn vermisst. Außer einem Mann, der nie danach fragen durfte.", "عشر سنين في مكتب المفقودات. محدش افتقدها. غير راجل ماكانش مسموحله يسأل عليها.", "Ten years in the lost property office. Nobody missed it. Except a man who was never allowed to ask for it."),
    T("Nominalisierung (nach der Ausgabe …), Relativsatz mit Präposition, Konjunktiv II irreal, Passiv mit Modalverb im Präteritum", "تحويل الفعل لاسم (nach der Ausgabe …)، جملة صلة بحرف جر، الـ Konjunktiv II لغير الواقع، المبني للمجهول مع Modal في الماضي", "nominalisation (nach der Ausgabe …), relative clause with preposition, unreal Konjunktiv II, past passive with modal"),
    "B1.2", "09:10",
    [T("Die Zeitleiste", "الخط الزمني", "The timeline"), T("Zwei Uhren", "ساعتين", "Two clocks"), T("Die zweite Klappe", "الكلاكيت التاني", "The second slate"),
     T("Seite drei", "الصفحة التالتة", "Page three"), T("Das Siegel", "الختم", "The seal")],
    [
        shot("wall", 0, I(1, "A"), [
            L("N", "Um acht hat Nika den Koffer aus dem Fundbüro geholt. Jetzt steht er im Archivbüro über dem Hafen. An der Wand daneben hängt Miras Zeitleiste.", "الساعة تمانية نيكا جابت الشنطة من مكتب المفقودات. دلوقتي هي في مكتب الأرشيف اللي فوق الميناء. وعلى الحيطة جنبها الخط الزمني بتاع ميرا.", "At eight Nika collected the suitcase from the lost property office. Now it stands in the archive office above the harbour. On the wall next to it hangs Mira's timeline."),
        ]),
        shot("timeline", 0, I(1, "B"), [
            L("MIRA", "Bevor wir ihn öffnen, will ich die ganze Nacht sehen. Minute für Minute. Damit wir hören, was wir hören wollen – und nichts anderes.", "قبل ما نفتحها، عايزة أشوف الليلة كلها. دقيقة بدقيقة. عشان نسمع اللي عايزين نسمعه – ومش حاجة تانية.", "Before we open it, I want to see the whole night. Minute by minute. So that we hear what we want to hear – and nothing else."),
        ], hot=spot("sheets", 60, 20, 30, 40, T("Die Zeitleiste", "الخط الزمني", "The timeline"), I(1, "C"), [
            L("N", "23:30 Ausgabe von Ausweis siebzehn. 23:36 Wasseralarm. 23:39 Export. 23:40 Start des Tests. 23:41 Evas Durchsage. 23:42 alle ausgestiegen. 00:12 Änderung der Uhrzeit.", "23:30 تسليم كارنيه سبعتاشر. 23:36 إنذار المية. 23:39 التصدير. 23:40 بداية الاختبار. 23:41 نداء إيفا. 23:42 الكل نزل. 00:12 تغيير الساعة.", "23:30 issue of badge seventeen. 23:36 water alarm. 23:39 export. 23:40 start of the test. 23:41 Eva's announcement. 23:42 everyone off. 00:12 change of the time."),
        ], fx={"clues": ["timeline_complete"], "check": {"timeline": "done"}, "learn": learn(("die Zeitleiste", "الخط الزمني", "timeline"),)})),
        quiz("q_nominal", 0, I(1, "D"), [
            L("MIRA", "Nach der Ausgabe des Ausweises kam der Alarm. Vor dem Start des Tests wurde der Export gespeichert. Alles passt zusammen.", "بعد تسليم الكارنيه جه الإنذار. وقبل بداية الاختبار التصدير اتحفظ. كل حاجة راكبة على بعض.", "After the issue of the badge came the alarm. Before the start of the test the export was saved. Everything fits together."),
        ], T("«Nach der Ausgabe des Ausweises» bedeutet …", "«Nach der Ausgabe des Ausweises» معناها …", "«Nach der Ausgabe des Ausweises» means …"), [
            A("after", "Nachdem der Ausweis ausgegeben worden war.", "بعد ما الكارنيه اتسلّم.", "After the badge had been issued.", True, T("Richtig: Nominalstil. Aus dem Verb «ausgeben» wird das Nomen «die Ausgabe» + Genitiv «des Ausweises».", "صح: أسلوب الأسماء. الفعل «ausgeben» بيبقى اسم «die Ausgabe» + Genitiv «des Ausweises».", "Right: nominal style. The verb «ausgeben» becomes the noun «die Ausgabe» + genitive «des Ausweises».")),
            A("before", "Bevor der Ausweis ausgegeben wurde.", "قبل ما الكارنيه يتسلّم.", "Before the badge was issued.", False, T("«nach» = danach, nicht davor.", "«nach» = بعد، مش قبل.", "«nach» = after, not before.")),
            A("lost", "Nachdem der Ausweis verloren war.", "بعد ما الكارنيه ضاع.", "After the badge was lost.", False, T("«Ausgabe» kommt von «ausgeben» (geben), nicht von «verlieren».", "«Ausgabe» جاية من «ausgeben» (يدّي)، مش من «verlieren».", "«Ausgabe» comes from «ausgeben» (to give out), not «verlieren».")),
        ], T("die Ausgabe = das Ausgeben", "die Ausgabe = التسليم", "die Ausgabe = the issuing"),
            T("Nominalisierung: nach + Nomen + Genitiv", "تحويل لاسم: nach + اسم + Genitiv", "Nominalisation: nach + noun + genitive"), "nominal_nach",
            fx={"learn": learn(("die Ausgabe des Ausweises", "تسليم الكارنيه", "the issue of the badge"), ("der Start des Tests", "بداية الاختبار", "the start of the test"))}),
        explore("clocks", 1, I(2, "A"), L("N", "Auf dem langen Tisch am Fenster stehen zwei alte Uhren. Daneben ein Bildschirm und ein Notizbuch. Sieh dich um.", "على الترابيزة الطويلة جنب الشباك فيه ساعتين قدام. وجنبهم شاشة ونوتة. بص حواليك.", "On the long table by the window stand two old clocks. Next to them a screen and a notebook. Look around."), [
            spot("pair", 48, 40, 24, 22, T("Die Uhren", "الساعات", "The clocks"), I(2, "C"), [
                L("N", "Zwei Uhren: links die Systemzeit, rechts die echte Zeit. Mira stellt sie genau vier Minuten auseinander.", "ساعتين: الشمال وقت السيستم، واليمين الوقت الحقيقي. ميرا بتظبطهم بفرق أربع دقايق بالظبط.", "Two clocks: on the left the system time, on the right the real time. Mira sets them exactly four minutes apart."),
            ], fx={"check": {"clocks": "done"}}),
            spot("screen", 34, 28, 16, 20, T("Der Bildschirm", "الشاشة", "The screen"), I(2, "B"), [
                L("MIRA", "Ich stelle die Nacht nach. Links Hartwig, rechts der Bahnhof. Dann sehe ich, welche Uhrzeit im Bericht gelogen hat.", "هعيد تمثيل الليلة. الشمال هارتفيج، واليمين المحطة. وساعتها هشوف أنهي وقت في التقرير كان بيكدب.", "I'm reconstructing the night. Left Hartwig, right the station. Then I'll see which time in the report lied."),
            ]),
            spot("notes", 30, 60, 30, 14, T("Das Notizbuch", "النوتة", "The notebook"), I(2, "D"), [
                L("MIRA", "Der Schnitt im Band liegt bei 23:41 Systemzeit. Wer die Uhr danach verstellt hat, wollte, dass die Lücke im Band genau zur Zeit im Bericht passt.", "القطع في الشريط عند 23:41 بوقت السيستم. اللي غيّر الساعة بعدها كان عايز الفراغ اللي في الشريط يركب بالظبط على الوقت اللي في التقرير.", "The cut in the tape is at 23:41 system time. Whoever changed the clock afterwards wanted the gap in the tape to match the time in the report exactly."),
            ], fx={"clues": ["gap_matches_report"]}),
        ]),
        shot("open", 2, I(3, "A"), [
            L("N", "Mira öffnet den Koffer. Oben drauf liegt eine zweite Filmklappe. Darunter eine flache Banddose mit Klebeband.", "ميرا بتفتح الشنطة. فوق خالص كلاكيت تاني. وتحته علبة شريط مسطّحة متقفلة بلزق.", "Mira opens the suitcase. On top lies a second clapper slate. Underneath a flat tape can with tape around it."),
        ]),
        talk("eliastalk", 2, I(3, "B"), "elias", [
            L("ELIAS", "Hast du ihn? Gut. Lass die Dose zu, bis Nika da ist. Und frag ruhig.", "لقيتيها؟ كويس. سيبي العلبة مقفولة لحد ما نيكا تيجي. واسألي براحتك.", "Have you got it? Good. Keep the can closed until Nika is there. And go ahead and ask."),
        ], [
            O("slate", "Warum liegt hier wieder eine Klappe?", "ليه فيه كلاكيت تاني هنا؟", "Why is there another slate here?", [
                L("ELIAS", "Damit du weißt, dass der Koffer von mir ist. Die erste Klappe habe ich dir geschickt. Mit dem Band und dem Pfeil.", "عشان تعرفي إن الشنطة مني. الكلاكيت الأول أنا اللي بعتهولك. مع الشريط والسهم.", "So that you know the suitcase is from me. I sent you the first slate. With the tape and the arrow."),
            ], fx={"clues": ["elias_sent_slate"], "check": {"elias": "done"}, "rel": {"elias": 1}}),
            O("tape", "Was ist auf dem Band?", "إيه اللي على الشريط؟", "What's on the tape?", [
                L("ELIAS", "Alle sechzig Sekunden. Ich habe sie nur einmal gehört, in jener Nacht. Das hat für zwanzig Jahre gereicht.", "الستين ثانية كلهم. سمعتهم مرة واحدة بس، الليلة دي. وده كفّاني عشرين سنة.", "All sixty seconds. I only heard them once, that night. That was enough for twenty years."),
            ]),
            O("word", "Was ist eine Banddose?", "يعني إيه علبة شريط؟", "What's a tape can?", [
                L("ELIAS", "Eine flache Metalldose für eine Spule. Sie schützt das Band vor Licht, Staub und Feuchtigkeit.", "علبة معدن مسطّحة للبكرة. بتحمي الشريط من النور والتراب والرطوبة.", "A flat metal can for a spool. It protects the tape from light, dust and damp."),
            ], keep=True),
        ]),
        typ("q_mitder", 2, I(3, "C"), [
            L("ELIAS", "Das ist die Klappe, mit der ich damals jede Aufnahme markiert habe. Jede. Auch die letzte.", "ده الكلاكيت اللي كنت بعلّم بيه كل تسجيل زمان. كل واحد. حتى الأخير.", "That's the slate with which I marked every recording back then. Every one. The last one too."),
        ], T("Ergänze: «Das ist die Klappe, mit … ich jede Aufnahme markiert habe.»", "كمّل: «Das ist die Klappe, mit … ich jede Aufnahme markiert habe.»", "Complete: «Das ist die Klappe, mit … ich jede Aufnahme markiert habe.»"),
            ["der"],
            T("Richtig: «die Klappe» + «mit» (Dativ) → «mit der».", "صح: «die Klappe» + «mit» (Dativ) ← «mit der».", "Right: «die Klappe» + «mit» (dative) → «mit der»."),
            T("die Klappe → Dativ feminin.", "die Klappe ← Dativ مؤنث.", "die Klappe → dative feminine."),
            T("mit d _ _", "mit d _ _", "mit d _ _"),
            T("Relativsatz mit Präposition: mit der", "جملة صلة بحرف جر: mit der", "Relative clause with preposition: mit der"), "relativ_praep_der",
            fx={"learn": learn(("die Klappe, mit der …", "الكلاكيت اللي … بيه", "the slate with which …"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Elias hat mir das erste Band geschickt. Und den Pfeil. Er hat mich die ganze Zeit geführt – von weitem.", "إلياس هو اللي بعتلي أول شريط. والسهم. كان بيوجّهني طول الوقت – من بعيد.", "Elias sent me the first tape. And the arrow. He was guiding me the whole time – from a distance."),
        ]),
        shot("report", 3, I(4, "A"), [
            L("N", "Jonas kommt mit einer Kopie des offiziellen Berichts aus dem Archiv. Er legt Seite drei neben den Wartungsauftrag vom zweiten März.", "يوناس جاي بنسخة من التقرير الرسمي من الأرشيف. بيحط الصفحة التالتة جنب أمر الصيانة بتاع تانين مارس.", "Jonas arrives with a copy of the official report from the archive. He lays page three next to the maintenance order of the second of March."),
        ], hot=spot("pages", 6, 60, 36, 28, T("Die Seiten", "الصفحات", "The pages"), I(4, "C"), [
            L("N", "Dasselbe helle, glatte Papier. Dieselbe rote Linie am Rand. Daneben Armins echte Seiten: gelb und weich.", "نفس الورق الفاتح الناعم. نفس الخط الأحمر على الطرف. وجنبهم صفحات أرمين الحقيقية: صفرا وطرية.", "The same light, smooth paper. The same red line in the margin. Next to them Armin's real pages: yellow and soft."),
        ], fx={"clues": ["same_paper_order"], "check": {"report": "done"}})),
        quiz("q_irreal", 3, I(4, "B"), [
            L("JONAS", "Wenn Armin die Seite selbst geschrieben hätte, wäre das Papier genauso alt wie die anderen. Ist es aber nicht.", "لو كان أرمين كتب الصفحة دي بنفسه، كان الورق هيبقى قديم زي الباقي. بس هو مش كده.", "If Armin had written the page himself, the paper would be just as old as the others. But it isn't."),
        ], T("Hat Armin Seite drei geschrieben?", "أرمين كتب الصفحة التالتة؟", "Did Armin write page three?"), [
            A("no", "Nein. Das Papier ist zu neu.", "لأ. الورق جديد زيادة.", "No. The paper is too new.", True, T("Richtig: «Wenn … hätte, wäre …» = irreal. Es ist nicht so passiert. Die Wirklichkeit: Das Papier ist neu.", "صح: «Wenn … hätte, wäre …» = مش حقيقي. ماحصلش كده. الحقيقة: الورق جديد.", "Right: «Wenn … hätte, wäre …» = unreal. It didn't happen like that. Reality: the paper is new.")),
            A("yes", "Ja, ganz sicher.", "أيوه، أكيد.", "Yes, definitely.", False, T("Der Konjunktiv zeigt: Das ist nur eine Annahme, die nicht stimmt.", "الـ Konjunktiv بيوضّح: ده مجرد افتراض مش صحيح.", "The Konjunktiv shows: it's only an assumption that isn't true.")),
            A("later", "Ja, aber später.", "أيوه، بس بعدين.", "Yes, but later.", False, T("Dann wäre es trotzdem seine Schrift. Jonas sagt: Er hat sie nicht geschrieben.", "ساعتها برضه كان هيبقى خطه. يوناس بيقول: هو ماكتبهاش.", "Then it would still be his writing. Jonas says: he didn't write it.")),
        ], T("hätte … wäre = nicht wirklich", "hätte … wäre = مش حقيقي", "hätte … wäre = not real"),
            T("Konjunktiv II irreal (Vergangenheit)", "الـ Konjunktiv II لغير الواقع (ماضي)", "Unreal Konjunktiv II (past)"), "konj2_irreal",
            fx={"learn": learn(("Wenn er … hätte, wäre …", "لو كان …، كان …", "If he had …, … would be …"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Seite drei kommt aus demselben Büro wie der Auftrag für den Test. Wer den Test bestellt hat, hat auch den Bericht umgeschrieben.", "الصفحة التالتة جاية من نفس المكتب اللي طلع منه أمر الاختبار. اللي طلب الاختبار هو اللي كتب التقرير من جديد.", "Page three comes from the same office as the order for the test. Whoever ordered the test also rewrote the report."),
        ], fx={"clues": ["same_office"]}),
        shot("hall", 4, I(5, "A"), [
            L("N", "Nika ist da. Im großen Lagersaal, unter einer einzigen Lampe, legen sie die Dose auf den Tisch. Niemand spricht.", "نيكا وصلت. في صالة التخزين الكبيرة، تحت لمبة واحدة، بيحطوا العلبة على الترابيزة. محدش بيتكلم.", "Nika is there. In the big storage hall, under a single lamp, they put the can on the table. Nobody speaks."),
        ]),
        order("q_durfte", 4, I(5, "B"), [
            L("NIKA", "Das Klebeband ist heil. Niemand hat die Dose geöffnet. Elias hat es so gewollt.", "اللزق سليم. محدش فتح العلبة. إلياس كان عايزها كده.", "The tape is intact. Nobody has opened the can. Elias wanted it that way."),
        ], T("Bau den Satz im Passiv mit Modalverb.", "ركّب الجملة بالمبني للمجهول مع Modal.", "Build the sentence in the passive with a modal verb."),
            [("opened", "geöffnet werden."), ("not", "nicht"), ("allowed", "durfte"), ("can", "Die Dose")], ["can", "allowed", "not", "opened"],
            T("Richtig: «Die Dose durfte nicht geöffnet werden.» Modalverb im Präteritum + Partizip + werden am Ende.", "صح: «Die Dose durfte nicht geöffnet werden.» الـ Modal في الماضي + التصريف التالت + werden في الآخر.", "Right: «Die Dose durfte nicht geöffnet werden.» Modal in the past + participle + werden at the end."),
            T("Subjekt – durfte – nicht – Partizip + werden.", "الفاعل – durfte – nicht – التصريف التالت + werden.", "Subject – durfte – nicht – participle + werden."),
            T("Die Dose durfte …", "Die Dose durfte …", "Die Dose durfte …"),
            T("Passiv mit Modalverb (Präteritum)", "المبني للمجهول مع Modal (ماضي)", "Passive with modal (past)"), "passiv_modal_prat",
            fx={"rel": {"nika": 1}}),
        timed("seal", 4, I(5, "C"), [
            L("N", "Das Klebeband über dem Verschluss ist gelb und brüchig. Ein falscher Griff, und es reißt. Nika hält schon die Taschenlampe.", "اللزق اللي فوق القفل أصفر وبيتقطّع. مسكة غلط وهيتقطع. ونيكا ماسكة الكشاف خلاص.", "The tape over the latch is yellow and brittle. One wrong move and it tears. Nika is already holding the torch."),
        ], [
            {"id": "open", "de": "Die Dose jetzt öffnen", "ar": "أفتح العلبة دلوقتي", "en": "Open the can now", "fx": {"flags": {"c23_open": True}, "confidence": 1}},
            {"id": "elias", "de": "Auf Elias warten", "ar": "أستنى إلياس", "en": "Wait for Elias", "fx": {"flags": {"c23_elias": True}, "rel": {"elias": 1}}},
            {"id": "film", "de": "Erst das Siegel filmen, dann öffnen", "ar": "أصوّر الختم فيديو الأول، وبعدين أفتح", "en": "Film the seal first, then open", "fx": {"flags": {"c23_film": True}, "clues": ["seal_filmed"]}},
        ], "film"),
        shot("end", 4, I(5, "D"), [
            L("N", "Das Klebeband reißt quer. Der Deckel klemmt, dann gibt er nach. Drinnen: eine Spule, eng gewickelt, glänzend.", "اللزق بيتقطع بالعرض. الغطا بيعلّق، وبعدين بيتفتح. جوه: بكرة، ملفوفة جامد، ولامعة.", "The tape tears across. The lid sticks, then gives. Inside: a spool, tightly wound, shiny.", when={"c23_open": True}),
            L("ELIAS", "Danke, dass ihr gewartet habt. Seht ihr die Feuchtigkeit am Rand? Das Band muss erst gereinigt werden. Sonst ist es beim ersten Abspielen weg.", "شكرًا إنكم استنيتوا. شايفين الرطوبة على الطرف؟ الشريط لازم يتنضّف الأول. وإلا هيضيع من أول تشغيلة.", "Thank you for waiting. Do you see the damp at the edge? The tape has to be cleaned first. Otherwise it's gone the first time it's played.", when={"c23_elias": True}),
            L("NIKA", "Siegel, Datum, Uhrzeit – alles auf Video. Jetzt kann niemand sagen, wir hätten etwas verändert. Jetzt öffnen.", "الختم، والتاريخ، والساعة – كله متصوّر فيديو. دلوقتي محدش يقدر يقول إننا غيّرنا حاجة. افتحي.", "Seal, date, time – all on video. Now nobody can say we changed anything. Open it now.", when={"c23_film": True}),
            L("MIRA", "Sechzig Sekunden. Zwanzig Jahre. Und jetzt halte ich sie in der Hand. Aber das Band ist alt. Wenn wir es falsch abspielen, ist es für immer weg.", "ستين ثانية. عشرين سنة. ودلوقتي ماسكاهم في إيدي. بس الشريط قديم. لو شغّلناه غلط، هيضيع على طول.", "Sixty seconds. Twenty years. And now I'm holding them in my hand. But the tape is old. If we play it wrong, it's gone for ever."),
        ], fx={"flags": {"hook_c23": True}, "journal": T("Die Zeitleiste der Nacht ist vollständig. Elias hat Mira das erste Band und die Klappe geschickt. Seite drei des offiziellen Berichts ist auf demselben Papier wie der Wartungsauftrag für den Test – aus demselben Büro. Die versiegelte Banddose aus Fach 17 ist geöffnet. Das Band ist alt und feucht.", "الخط الزمني لليلة كامل. إلياس هو اللي بعت لميرا أول شريط والكلاكيت. الصفحة التالتة من التقرير الرسمي على نفس ورق أمر الصيانة للاختبار – من نفس المكتب. علبة الشريط المختومة من خانة 17 اتفتحت. الشريط قديم ومرطّب.", "The timeline of the night is complete. Elias sent Mira the first tape and the slate. Page three of the official report is on the same paper as the maintenance order for the test – from the same office. The sealed tape can from locker 17 is open. The tape is old and damp.")}),
    ],
    [("nika", I(5, "B")), ("jonas", I(4, "B")), ("mira", I(5, "D"))],
    [T("Die Zeitleiste bauen", "تعمل الخط الزمني", "Build the timeline") | {"id": "timeline"}, T("Die Uhren stellen", "تظبط الساعات", "Set the clocks") | {"id": "clocks"},
     T("Elias fragen", "تسأل إلياس", "Ask Elias") | {"id": "elias"}, T("Seite drei prüfen", "تفحص الصفحة التالتة", "Check page three") | {"id": "report"}],
    [{"id": "office", "x": 40, "y": 40, **T("Archivbüro", "مكتب الأرشيف", "Archive office")}, {"id": "hall", "x": 70, "y": 65, **T("Lagersaal", "صالة التخزين", "Storage hall")}],
    I(2, "A"), I(4, "C"),
    nxt=T("Die Kabine", "الكابينة", "The Booth"),
)
