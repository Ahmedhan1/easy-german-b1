# THE LAST 60 SECONDS – Chapter 16 «Die Uhren» (season 4 «Nachtschicht», B1.1)
# Night shift in the operations room. A printout: every night at 23:41 the announcement system runs a self-test –
# platform zero included. The system clock runs four minutes behind the station clock. The audit terminal says the
# time was changed in the night of 3 March at 00:12, by the shared account "system". An old printout has the user
# field crossed out in red.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 16
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Uhren", "الساعات", "The Clocks"),
    T("Vier Minuten. So wenig. Und doch genug, um eine Nacht zu verstecken.", "أربع دقايق. حاجة صغيرة. بس كفاية تخبّي ليلة كاملة.", "Four minutes. So little. And yet enough to hide a night."),
    T("Passiv (wird/wurde + Partizip), Plusquamperfekt", "المبني للمجهول (wird/wurde + التصريف التالت)، الماضي التام", "Passive (wird/wurde + participle), past perfect"),
    "B1.1", "21:15",
    [T("Der Betriebsraum", "أوضة التشغيل", "The operations room"), T("Die Uhrenwand", "حيطة الساعات", "The clock wall"), T("Das Prüfterminal", "جهاز المراجعة", "The audit terminal"),
     T("Zwei Ausdrucke", "ورقتين مطبوعين", "Two printouts"), T("Das Änderungsbuch", "دفتر التغييرات", "The change log")],
    [
        shot("ops", 0, I(1, "A"), [
            L("N", "Nachtschicht. Viertel nach neun. Mira ist zurück im Betriebsraum hinter der Information. Draußen regnet es auf die Gleise. Drinnen ticken die Uhren.", "وردية الليل. تسعة وربع. ميرا رجعت أوضة التشغيل اللي ورا الاستعلامات. برّه المطر نازل على القضبان. وجوه الساعات بتتكتك.", "Night shift. Quarter past nine. Mira is back in the operations room behind the information desk. Outside it's raining on the tracks. Inside the clocks are ticking."),
        ]),
        shot("printout", 0, I(1, "B"), [
            L("MIRA", "Ein Ausdruck aus dem Drucker. Niemand hat ihn abgeholt. Er wird jede Nacht gedruckt – und jeden Morgen weggeworfen.", "ورقة مطبوعة من الطابعة. محدش خدها. بتتطبع كل ليلة – وبتترمي كل صبح.", "A printout from the printer. Nobody collected it. It's printed every night – and thrown away every morning."),
        ], hot=spot("sheet", 30, 18, 20, 24, T("Der Ausdruck", "الورقة المطبوعة", "The printout"), I(1, "C"), [
            L("N", "«Nachttest, 23:41. Lautsprecher Gleis Null bis Gleis zwölf.» Gleis Null wird immer noch getestet. Jede Nacht. Seit zwanzig Jahren.", "«اختبار الليل، 23:41. سماعات رصيف صفر لحد رصيف اتناشر.» رصيف صفر لسه بيتعمله اختبار. كل ليلة. من عشرين سنة.", "«Night test, 23:41. Speakers platform zero to platform twelve.» Platform zero is still being tested. Every night. For twenty years."),
        ], fx={"clues": ["nightly_test_2341"], "learn": learn(("der Ausdruck, -e", "الورقة المطبوعة", "printout"),)})),
        quiz("q_passiv", 0, I(1, "D"), [
            L("MIRA", "Gleis Null wird jede Nacht getestet. Aber es wird nie benutzt. Warum testet man ein Gleis, das es nicht gibt?", "رصيف صفر بيتعمله اختبار كل ليلة. بس عمره ما بيتستخدم. ليه حد يختبر رصيف مش موجود؟", "Platform zero is tested every night. But it's never used. Why test a platform that doesn't exist?"),
        ], T("Was bedeutet «Gleis Null wird getestet»?", "يعني إيه «Gleis Null wird getestet»؟", "What does «Gleis Null wird getestet» mean?"), [
            A("passive", "Jemand testet Gleis Null. Wer, ist nicht wichtig.", "حد بيختبر رصيف صفر. مين، مش مهم.", "Someone tests platform zero. Who, doesn't matter.", True, T("Richtig: Passiv = werden + Partizip II. Die Handlung ist wichtig, nicht die Person.", "صح: المبني للمجهول = werden + التصريف التالت. الفعل نفسه هو المهم، مش الشخص.", "Right: passive = werden + past participle. The action matters, not the person.")),
            A("active", "Gleis Null testet etwas.", "رصيف صفر بيختبر حاجة.", "Platform zero tests something.", False, T("Nein. Gleis Null tut nichts – mit Gleis Null wird etwas gemacht.", "لأ. رصيف صفر مابيعملش حاجة – حاجة بتتعمل فيه.", "No. Platform zero does nothing – something is done to it.")),
            A("future", "Gleis Null wird morgen getestet, nicht heute.", "رصيف صفر هيتختبر بكرة، مش النهارده.", "Platform zero will be tested tomorrow, not today.", False, T("«jede Nacht» – es passiert regelmäßig. «werden» + Partizip ist hier Passiv, nicht Zukunft.", "«jede Nacht» – بتحصل كل مرة. «werden» + التصريف التالت هنا مبني للمجهول، مش مستقبل.", "«jede Nacht» – it happens regularly. «werden» + participle is passive here, not future.")),
        ], T("werden + Partizip II", "werden + التصريف التالت", "werden + past participle"),
            T("Passiv Präsens: wird getestet", "المبني للمجهول في المضارع: wird getestet", "Present passive: wird getestet"), "passiv_praesens",
            fx={"learn": learn(("Es wird getestet.", "بيتعمله اختبار.", "It is tested."),)}),
        explore("clocks", 1, I(2, "A"), L("N", "An der Wand hängen zwei Uhren. Darunter die Bildschirme der Leitstelle. Sieh dich um.", "على الحيطة فيه ساعتين. وتحتهم شاشات غرفة التحكم. بص حواليك.", "Two clocks hang on the wall. Below them the control room screens. Look around."), [
            spot("wall", 63, 12, 20, 22, T("Die Uhren", "الساعات", "The clocks"), I(2, "C"), [
                L("N", "Die Digitaluhr zeigt 21:17. Die alte Bahnhofsuhr daneben geht vier Minuten vor. Jede Nacht. Immer genau vier Minuten.", "الساعة الديجيتال بتقول 21:17. وساعة المحطة القديمة اللي جنبها مقدّمة أربع دقايق. كل ليلة. دايمًا أربع دقايق بالظبط.", "The digital clock shows 21:17. The old station clock next to it is four minutes fast. Every night. Always exactly four minutes."),
            ], fx={"clues": ["four_minutes"], "check": {"clocks": "done"}, "learn": learn(("vorgehen / nachgehen", "مقدّمة / متأخرة (الساعة)", "to run fast / slow"),)}),
            spot("screens", 10, 48, 26, 22, T("Die Bildschirme", "الشاشات", "The screens"), I(2, "B"), [
                L("MIRA", "Alle Bildschirme nehmen die Zeit vom System. Nur die Bahnhofsuhr hat ihre eigene. Sie wird von einem Funksignal gestellt.", "كل الشاشات بتاخد الوقت من السيستم. ساعة المحطة بس ليها وقتها الخاص. بتتظبط بإشارة راديو.", "All the screens take the time from the system. Only the station clock has its own. It's set by a radio signal."),
            ], fx={"clues": ["radio_clock"]}),
            spot("mira", 79, 32, 12, 42, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Mama hat gesagt: Trau keiner Uhr am Bahnhof. Die Frage ist nicht, welche Uhr lügt. Die Frage ist: seit wann?", "ماما قالت: ماتثقيش في أي ساعة في المحطة. السؤال مش أنهي ساعة بتكدب. السؤال: من إمتى؟", "Mum said: don't trust any clock at the station. The question isn't which clock is lying. The question is: since when?"),
            ]),
        ]),
        shot("terminal", 2, I(3, "A"), [
            L("N", "Im Nebenraum steht das Prüfterminal. Hier wird jede Änderung am Ansagesystem gespeichert. Mira meldet sich mit ihrer Dienstnummer an.", "في الأوضة اللي جنبها فيه جهاز المراجعة. هنا كل تغيير في سيستم النداءات بيتسجّل. ميرا بتدخل برقمها الوظيفي.", "In the next room is the audit terminal. Every change to the announcement system is stored here. Mira logs in with her staff number."),
        ]),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Du bist am Prüfterminal? Sei vorsichtig. Jede Anmeldung wird protokolliert. Auch deine.", "إنتي عند جهاز المراجعة؟ خلي بالك. كل دخول بيتسجّل. حتى دخولك.", "You're at the audit terminal? Be careful. Every login is logged. Yours too."),
        ], [
            O("who", "Wer hat die Systemzeit geändert?", "مين غيّر وقت السيستم؟", "Who changed the system time?", [
                L("JONAS", "Das Terminal sagt: Die Zeit wurde am dritten März geändert. Um 00:12. Zwanzig Minuten nach der Durchsage.", "الجهاز بيقول: الوقت اتغيّر يوم تلاتة مارس. الساعة 00:12. بعد النداء بعشرين دقيقة.", "The terminal says: the time was changed on the third of March. At 00:12. Twenty minutes after the announcement."),
            ], fx={"clues": ["time_changed_0012"], "check": {"audit": "done"}}),
            O("list", "Kann ich alle Änderungen sehen?", "أقدر أشوف كل التغييرات؟", "Can I see all the changes?", [
                L("JONAS", "Nicht hier. Damals wurde alles noch von Hand eingetragen. In ein Buch. Es steht im Archiv, im Regal hinten links.", "مش هنا. زمان كل حاجة كانت بتتكتب بالإيد. في دفتر. موجود في الأرشيف، في الرف اللي ورا على الشمال.", "Not here. Back then everything was still entered by hand. In a book. It's in the archive, on the shelf at the back on the left."),
            ], fx={"rel": {"jonas": 1}}),
            O("word", "Was heißt «protokolliert»?", "يعني إيه «protokolliert»؟", "What does «protokolliert» mean?", [
                L("JONAS", "Aufgeschrieben. Das System merkt sich: wer, wann, was. Man kann es nicht vergessen lassen. Nur löschen – und das sieht man dann auch.", "متسجّل. السيستم بيفتكر: مين، إمتى، إيه. ماتقدرش تخليه ينسى. تقدر تمسح بس – وده كمان بيبان.", "Written down. The system remembers: who, when, what. You can't make it forget. Only delete – and that shows too."),
            ], keep=True),
        ]),
        typ("q_wurde", 2, I(3, "C"), [
            L("JONAS", "Die Uhrzeit wurde um vier Minuten verschoben. Nicht von einem Fehler. Von einer Person.", "الوقت اتأخّر أربع دقايق. مش بسبب غلطة. بسبب شخص.", "The time was shifted by four minutes. Not by an error. By a person."),
        ], T("Ergänze im Passiv Präteritum: «Die Uhrzeit … um vier Minuten verschoben.»", "كمّل بالمبني للمجهول في الماضي: «Die Uhrzeit … um vier Minuten verschoben.»", "Complete in the simple past passive: «Die Uhrzeit … um vier Minuten verschoben.»"),
            ["wurde"],
            T("Richtig: Passiv Präteritum = wurde + Partizip II: «wurde verschoben».", "صح: المبني للمجهول في الماضي = wurde + التصريف التالت: «wurde verschoben».", "Right: simple past passive = wurde + past participle: «wurde verschoben»."),
            T("Es ist vorbei (Präteritum) und Passiv: werden → wurde.", "حصل وخلص (ماضي) ومبني للمجهول: werden ← wurde.", "It's over (past) and passive: werden → wurde."),
            T("w _ _ _ e", "w _ _ _ e", "w _ _ _ e"),
            T("Passiv Präteritum: wurde + Partizip", "المبني للمجهول في الماضي: wurde + التصريف التالت", "Past passive: wurde + participle"), "passiv_wurde",
            fx={"learn": learn(("Es wurde verschoben.", "اتأخّر / اتنقل.", "It was shifted."),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Wenn das System vier Minuten nachgeht, dann war «23:41» in Wirklichkeit 23:45. Die Zeiten im Bericht passen zu keiner echten Uhr.", "لو السيستم متأخر أربع دقايق، يبقى «23:41» كانت في الحقيقة 23:45. الأوقات اللي في التقرير مش ماشية مع أي ساعة حقيقية.", "If the system runs four minutes slow, then «23:41» was really 23:45. The times in the report don't match any real clock."),
        ], fx={"clues": ["report_times_shifted"]}),
        shot("archive", 3, I(4, "A"), [
            L("N", "Im Archiv findet Mira einen alten Ausdruck vom Prüfterminal. Von damals. Sie legt ihn neben den Ausdruck von heute Nacht.", "في الأرشيف ميرا بتلاقي ورقة مطبوعة قديمة من جهاز المراجعة. من زمان. بتحطها جنب ورقة النهارده بالليل.", "In the archive Mira finds an old printout from the audit terminal. From back then. She puts it next to tonight's printout."),
        ], hot=spot("old", 60, 34, 14, 18, T("Der alte Ausdruck", "الورقة القديمة", "The old printout"), I(4, "C"), [
            L("N", "Auf dem alten Ausdruck ist ein Feld mit rotem Stift durchgestrichen. Das Feld für den Benutzer. Jemand wollte nicht, dass man den Namen liest.", "في الورقة القديمة فيه خانة متشطّبة بقلم أحمر. خانة اسم المستخدم. حد ماكانش عايز حد يقرا الاسم.", "On the old printout one field is crossed out in red pen. The user field. Someone didn't want the name to be read."),
        ], fx={"clues": ["user_crossed_out"], "check": {"compare": "done"}})),
        quiz("q_plusquam", 3, I(4, "B"), [
            L("MIRA", "Als der Bericht geschrieben wurde, hatte jemand die Uhr schon verstellt. Deshalb stimmen die Zeiten nicht.", "لما التقرير اتكتب، كان حد غيّر الساعة قبلها. عشان كده الأوقات مش مظبوطة.", "When the report was written, someone had already changed the clock. That's why the times are wrong."),
        ], T("Was ist zuerst passiert?", "إيه اللي حصل الأول؟", "What happened first?"), [
            A("clock", "Die Uhr wurde verstellt – danach wurde der Bericht geschrieben.", "الساعة اتغيّرت – وبعدين التقرير اتكتب.", "The clock was changed – then the report was written.", True, T("Richtig: Plusquamperfekt (hatte … verstellt) = die Handlung davor. Präteritum (wurde geschrieben) = danach.", "صح: الماضي التام (hatte … verstellt) = اللي حصل قبل. الماضي البسيط (wurde geschrieben) = بعد.", "Right: past perfect (hatte … verstellt) = the earlier action. Simple past (wurde geschrieben) = after.")),
            A("report", "Zuerst der Bericht, dann die Uhr.", "التقرير الأول، وبعدين الساعة.", "First the report, then the clock.", False, T("«hatte schon verstellt» zeigt: Die Uhr war vorher.", "«hatte schon verstellt» بتوضّح: الساعة كانت قبل.", "«hatte schon verstellt» shows: the clock came before.")),
            A("same", "Beides passierte genau gleichzeitig.", "الاتنين حصلوا في نفس اللحظة.", "Both happened at exactly the same time.", False, T("Nein, «schon» und das Plusquamperfekt zeigen eine Reihenfolge.", "لأ، «schon» والماضي التام بيوضّحوا ترتيب.", "No, «schon» and the past perfect show an order.")),
        ], T("hatte + Partizip = noch früher", "hatte + التصريف التالت = قبلها كمان", "hatte + participle = even earlier"),
            T("Plusquamperfekt: hatte … verstellt", "الماضي التام: hatte … verstellt", "Past perfect: hatte … verstellt"), "plusquamperfekt",
            fx={"learn": learn(("Er hatte die Uhr verstellt.", "كان غيّر الساعة (قبلها).", "He had changed the clock."),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Auf dem alten Ausdruck fehlt der Name. Auf dem neuen steht als Benutzer nur ein Wort: «system». Ein Konto für alle. Also für niemanden.", "في الورقة القديمة الاسم ناقص. وفي الجديدة مكتوب كمستخدم كلمة واحدة بس: «system». حساب للكل. يعني لحد.", "On the old printout the name is missing. On the new one the user is just one word: «system». An account for everyone. So for no one."),
        ], fx={"clues": ["account_system"]}),
        shot("logroom", 4, I(5, "A"), [
            L("N", "Hinten links im Regal: das Änderungsbuch. Jede Änderung am Ansagesystem wurde hier von Hand eingetragen. Mit Datum, Uhrzeit und Unterschrift.", "ورا على الشمال في الرف: دفتر التغييرات. كل تغيير في سيستم النداءات اتكتب هنا بالإيد. بالتاريخ والساعة والإمضا.", "At the back on the left of the shelf: the change log. Every change to the announcement system was entered here by hand. With date, time and signature."),
        ]),
        order("q_log", 4, I(5, "B"), [
            L("MIRA", "Hier. Dritter März, 00:12: «Systemzeit korrigiert». Keine Unterschrift. Nur ein Strich.", "هنا. تلاتة مارس، 00:12: «تصحيح وقت السيستم». مافيش إمضا. بس شَرطة.", "Here. Third of March, 00:12: «System time corrected». No signature. Just a line."),
        ], T("Was steht im Buch? Bau den Satz im Passiv.", "إيه المكتوب في الدفتر؟ ركّب الجملة بالمبني للمجهول.", "What does the book say? Build the sentence in the passive."),
            [("changed", "geändert"), ("time", "die Systemzeit"), ("date", "Am dritten März"), ("was", "wurde")], ["date", "was", "time", "changed"],
            T("Richtig: «Am dritten März wurde die Systemzeit geändert.» wurde an Position zwei, Partizip am Ende.", "صح: «Am dritten März wurde die Systemzeit geändert.» wurde في المكان التاني، والتصريف التالت في الآخر.", "Right: «Am dritten März wurde die Systemzeit geändert.» wurde in position two, participle at the end."),
            T("Zeit – wurde – Subjekt – Partizip.", "الوقت – wurde – الفاعل – التصريف التالت.", "Time – wurde – subject – participle."),
            T("Am dritten März wurde …", "Am dritten März wurde …", "Am dritten März wurde …"),
            T("Passiv: Satzklammer wurde … geändert", "المبني للمجهول: wurde … geändert", "Passive: wurde … geändert"), "passiv_order",
            fx={"clues": ["log_0012_unsigned"], "check": {"log": "done"}}),
        timed("box", 4, I(5, "C"), [
            L("N", "Neben dem Buch: ein nasser Schaltkasten mit einem Symbol – ein Zahnrad und eine Person. Das Konto «system». Gleich kommt die Kontrolle durch das Archiv.", "جنب الدفتر: علبة كهربا مبلولة عليها رمز – ترس وشخص. حساب «system». وبعد شوية جاية دورية التفتيش على الأرشيف.", "Next to the book: a wet control box with a symbol – a gear and a person. The «system» account. The archive patrol is coming soon."),
        ], [
            {"id": "photo", "de": "Die Seite fotografieren", "ar": "أصوّر الصفحة", "en": "Photograph the page", "fx": {"flags": {"c16_photo": True}, "clues": ["log_photo"]}},
            {"id": "jonas", "de": "Jonas rufen", "ar": "أنادي يوناس", "en": "Call Jonas", "fx": {"flags": {"c16_jonas": True}, "rel": {"jonas": 1}}},
            {"id": "fix", "de": "Die Systemzeit sofort richtig stellen", "ar": "أظبط وقت السيستم على طول", "en": "Set the system time right at once", "fx": {"flags": {"c16_fix": True}, "stress": 2}},
        ], "photo"),
        shot("end", 4, I(5, "D"), [
            L("N", "Klick. Die Seite ist auf dem Handy. Das Buch steht wieder im Regal, genau wie vorher.", "كليك. الصفحة على الموبايل. والدفتر رجع الرف، زي ما كان بالظبط.", "Click. The page is on the phone. The book is back on the shelf, exactly as before.", when={"c16_photo": True}),
            L("JONAS", "Gut, dass du mich gerufen hast. Die Kontrolle bin heute ich. Wir haben zehn Minuten.", "كويس إنك ناديتيني. التفتيش النهارده أنا. معانا عشر دقايق.", "Good that you called me. Tonight the patrol is me. We have ten minutes.", when={"c16_jonas": True}),
            L("JONAS", "Halt! Wenn du die Zeit jetzt änderst, wird es protokolliert – mit deinem Namen. Dann bist du die Person im Buch.", "استني! لو غيّرتي الوقت دلوقتي، هيتسجّل – باسمك. وساعتها إنتي اللي هتبقي في الدفتر.", "Stop! If you change the time now, it gets logged – with your name. Then you're the person in the book.", when={"c16_fix": True}),
            L("MIRA", "Die Uhr wurde in derselben Nacht verstellt. Um 00:12. Mit einem Konto, das niemandem gehört. Ich brauche den Dienstplan von damals. Die echten Namen.", "الساعة اتغيّرت في نفس الليلة. الساعة 00:12. بحساب مش بتاع حد. محتاجة جدول الورديات بتاع زمان. الأسامي الحقيقية.", "The clock was changed the same night. At 00:12. With an account that belongs to no one. I need the roster from back then. The real names."),
        ], fx={"flags": {"hook_c16": True}, "journal": T("Das Ansagesystem testet jede Nacht um 23:41 auch Gleis Null. Die Systemzeit geht vier Minuten nach – sie wurde am 3. März um 00:12 verstellt, mit dem Konto «system», ohne Unterschrift im Änderungsbuch. Auf dem alten Ausdruck ist der Benutzer rot durchgestrichen.", "سيستم النداءات بيختبر رصيف صفر كمان كل ليلة الساعة 23:41. وقت السيستم متأخر أربع دقايق – اتغيّر يوم 3 مارس الساعة 00:12، بحساب «system»، ومن غير إمضا في دفتر التغييرات. في الورقة القديمة اسم المستخدم متشطّب بالأحمر.", "The announcement system also tests platform zero every night at 23:41. The system time runs four minutes slow – it was changed on 3 March at 00:12, with the «system» account, unsigned in the change log. On the old printout the user is crossed out in red.")}),
    ],
    [("mira", I(1, "D"))],
    [T("Die Uhren vergleichen", "تقارن الساعات", "Compare the clocks") | {"id": "clocks"}, T("Das Prüfterminal fragen", "تسأل جهاز المراجعة", "Query the audit terminal") | {"id": "audit"},
     T("Die Ausdrucke vergleichen", "تقارن الورق المطبوع", "Compare the printouts") | {"id": "compare"}, T("Das Änderungsbuch finden", "تلاقي دفتر التغييرات", "Find the change log") | {"id": "log"}],
    [{"id": "ops", "x": 30, "y": 55, **T("Betriebsraum", "أوضة التشغيل", "Operations room")}, {"id": "archive", "x": 70, "y": 45, **T("Archiv", "الأرشيف", "Archive")}],
    I(2, "A"), I(2, "C"),
    nxt=T("Der Ausweis", "الكارنيه", "The Badge"),
)
