# THE LAST 60 SECONDS – Chapter 24 «Die Kabine» (season 5 «Die Reise», B1.2)
# Elias cleans the damp tape by drawing it slowly over cotton. In the booth above the harbour it is played once, while
# Nika records a digital copy. The forty unknown seconds: a man's voice – "the test continues, the company ordered it,
# switch off the booth" – Eva: "then switch me off, but only when the train is empty", doors, "everyone out!", and at
# the end "Train seventeen is empty. This is Eva Falk speaking." The loop recorder kept sound only – no date, no time.
# At the glass board one thread is still missing: from the man's voice to a name.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 24
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Kabine", "الكابينة", "The Booth"),
    T("Einmal abspielen. Nur einmal. Dann wissen sie, was in den vierzig Sekunden war.", "تشغيلة واحدة. مرة واحدة بس. وبعدها هيعرفوا إيه اللي كان في الأربعين ثانية.", "Play it once. Only once. Then they'll know what was in the forty seconds."),
    T("indem, Futur I als Vermutung, weder … noch, sodass", "indem، المستقبل للتخمين، weder … noch، sodass", "indem, future I as a guess, weder … noch, sodass"),
    "B1.2", "18:40",
    [T("Die Reinigung", "التنضيف", "The cleaning"), T("Die Kabine", "الكابينة", "The booth"), T("Die vierzig Sekunden", "الأربعين ثانية", "The forty seconds"),
     T("Der Ringspeicher", "مسجّل الحلقة", "The loop recorder"), T("Die Glaswand", "اللوح الإزاز", "The glass board")],
    [
        shot("bench", 0, I(1, "A"), [
            L("N", "Elias' Werkstatt im Hafen. Er trägt dünne Handschuhe. Auf dem Tisch: Wattestäbchen, Alkohol, weiße Tücher – und das alte Band.", "ورشة إلياس في الميناء. لابس جوانتيات خفيفة. على الترابيزة: أعواد قطن، وكحول، ومناديل بيضا – والشريط القديم.", "Elias's workshop at the harbour. He's wearing thin gloves. On the table: cotton buds, alcohol, white cloths – and the old tape."),
        ]),
        shot("clean", 0, I(1, "B"), [
            L("ELIAS", "Ein feuchtes Band klebt. Wenn man es so abspielt, reißt die Schicht ab, und der Ton ist weg. Man reinigt es, indem man es ganz langsam über ein Tuch zieht.", "الشريط المرطّب بيلزق. لو شغّلته كده، الطبقة بتتقلع والصوت بيروح. بتنضّفه إنك تسحبه ببطء قوي على منديل.", "A damp tape sticks. If you play it like that, the coating tears off and the sound is gone. You clean it by pulling it very slowly over a cloth."),
        ], hot=spot("reel", 56, 56, 32, 32, T("Die Spule", "البكرة", "The spool"), I(1, "C"), [
            L("N", "Weiße Baumwolltücher. Auf jedem ein brauner Streifen. Zwanzig Jahre Staub vom Hafen – Meter für Meter.", "مناديل قطن بيضا. على كل واحد خط بني. عشرين سنة تراب من الميناء – متر ورا متر.", "White cotton cloths. A brown streak on each. Twenty years of harbour dust – metre by metre."),
        ], fx={"clues": ["tape_cleaned"], "check": {"clean": "done"}, "learn": learn(("reinigen", "ينضّف", "to clean"),)})),
        quiz("q_indem", 0, I(1, "D"), [
            L("MIRA", "Also reinigt man das Band, indem man es langsam über ein Tuch zieht. Kein Wasser, kein Druck. Nur Geduld.", "يعني الشريط بيتنضّف إنك تسحبه ببطء على منديل. لا مية، ولا ضغط. صبر بس.", "So you clean the tape by pulling it slowly over a cloth. No water, no pressure. Just patience."),
        ], T("Was beschreibt «indem …»?", "«indem …» بتوصف إيه؟", "What does «indem …» describe?"), [
            A("how", "Wie man etwas macht – die Methode.", "إزاي بتعمل الحاجة – الطريقة.", "How you do something – the method.", True, T("Richtig: «indem» nennt das Mittel oder die Methode. Nebensatz, Verb am Ende: «… zieht».", "صح: «indem» بتقول الوسيلة أو الطريقة. جملة تابعة، والفعل في الآخر: «… zieht».", "Right: «indem» names the means or method. Clause, verb at the end: «… zieht».")),
            A("when", "Wann man etwas macht.", "إمتى بتعمل الحاجة.", "When you do something.", False, T("Für die Zeit nimmt man «wenn» oder «als».", "للوقت بنستخدم «wenn» أو «als».", "For time you use «wenn» or «als».")),
            A("why", "Warum man etwas macht.", "ليه بتعمل الحاجة.", "Why you do something.", False, T("Für den Grund nimmt man «weil».", "للسبب بنستخدم «weil».", "For a reason you use «weil».")),
        ], T("indem = auf diese Weise", "indem = بالطريقة دي", "indem = in this way"),
            T("indem: Mittel / Methode", "indem: الوسيلة / الطريقة", "indem: means / method"), "indem",
            fx={"learn": learn(("indem man …", "بإنك …", "by …ing"),)}),
        explore("booth", 1, I(2, "A"), L("N", "Die Tonkabine über dem Hafen. Ein Mischpult, Kopfhörer, ein Fenster voller Regen. Sieh dich um.", "كابينة الصوت اللي فوق الميناء. ميكسر، وسماعات، وشباك كله مطر. بص حواليك.", "The sound booth above the harbour. A mixing desk, headphones, a window full of rain. Look around."), [
            spot("desk", 0, 62, 16, 28, T("Das Pult", "الميكسر", "The desk"), I(2, "C"), [
                L("N", "Zwei Nadeln, ein Bildschirm, noch keine Welle. Das Band ist eingelegt. Ein Knopf trennt sie von zwanzig Jahren.", "إبرتين، وشاشة، ولسه مافيش موجة. الشريط متركّب. زرار واحد بيفصلهم عن عشرين سنة.", "Two needles, a screen, no wave yet. The tape is threaded. One button separates them from twenty years."),
            ], fx={"check": {"booth": "done"}}),
            spot("elias", 64, 24, 14, 70, T("Elias", "إلياس", "Elias"), I(2, "B"), [
                L("ELIAS", "Wir spielen es nur einmal ab. Nika nimmt gleichzeitig eine digitale Kopie auf. Danach kommt das Original in den Tresor.", "هنشغّله مرة واحدة بس. ونيكا في نفس الوقت هتسجّل نسخة ديجيتال. وبعدها الأصل يروح الخزنة.", "We play it only once. Nika records a digital copy at the same time. Afterwards the original goes into the safe."),
            ], fx={"clues": ["digital_copy"], "rel": {"elias": 1}}),
            spot("mira", 21, 24, 13, 70, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Kopfhörer auf. Mein Herz ist lauter als jedes Band.", "السماعات على وداني. قلبي صوته أعلى من أي شريط.", "Headphones on. My heart is louder than any tape."),
            ]),
        ]),
        shot("play", 2, I(3, "A"), [
            L("N", "Elias drückt Start. Die Welle läuft über den Bildschirm. Zuerst die zwanzig Sekunden, die Mira kennt: «Bitte nicht einsteigen! Gleis Null ist überflutet!»", "إلياس بيدوس تشغيل. الموجة بتجري على الشاشة. الأول العشرين ثانية اللي ميرا عارفاهم: «ماتركبوش! رصيف صفر غرقان!»", "Elias presses start. The wave runs across the screen. First the twenty seconds Mira knows: «Do not board! Platform zero is flooded!»"),
        ]),
        talk("eliastalk", 2, I(3, "B"), "elias", [
            L("ELIAS", "Jetzt kommt der Teil, den niemand kennt. Sag mir, wenn ich anhalten soll.", "دلوقتي جاي الجزء اللي محدش يعرفه. قوليلي لو عايزاني أوقّف.", "Now comes the part nobody knows. Tell me if I should stop."),
        ], [
            O("on", "Weiter. Lass es laufen.", "كمّل. سيبه يشتغل.", "Go on. Let it run.", [
                L("TEL", "Der Test läuft weiter! Die Firma hat es so bestellt. Schalten Sie die Kabine ab!", "الاختبار مكمّل! الشركة طالبة كده. اقفلي الكابينة!", "The test continues! The company ordered it. Switch off the booth!"),
                L("EVA", "Dann schalten Sie mich ab. Aber erst, wenn der Zug leer ist.", "يبقى اقفلني أنا. بس لما القطر يفضى.", "Then switch me off. But only when the train is empty."),
            ], fx={"clues": ["tape_order_test"], "check": {"listen": "done"}}),
            O("who", "Halt. Wer ist der Mann?", "استنى. مين الراجل ده؟", "Stop. Who is the man?", [
                L("ELIAS", "Ich weiß es nicht. Ich habe die Stimme damals nur durch die Tür gehört. Es war nicht Armin. Armin war unten im Stellwerk.", "مش عارف. سمعت الصوت ساعتها من ورا الباب بس. ماكانش أرمين. أرمين كان تحت في كابينة الإشارات.", "I don't know. Back then I only heard the voice through the door. It wasn't Armin. Armin was downstairs in the signal box."),
            ], fx={"clues": ["voice_not_armin"]}),
            O("word", "Was heißt «abschalten»?", "يعني إيه «abschalten»؟", "What does «abschalten» mean?", [
                L("ELIAS", "Ausmachen. Den Strom wegnehmen. Bei einem Mikrofon heißt das: Niemand hört dich mehr.", "تطفي. تقطع الكهربا. في الميكروفون معناها: محدش بقى سامعك.", "Turn off. Cut the power. With a microphone it means: nobody hears you any more."),
            ], keep=True),
        ]),
        typ("q_wird", 2, I(3, "C"), [
            L("N", "Im Hintergrund: Türen. Viele Schritte. Ein Mann ruft: «Alle raus! Schnell!»", "في الخلفية: أبواب. خطوات كتير. راجل بيزعّق: «الكل برّه! بسرعة!»", "In the background: doors. Lots of footsteps. A man shouts: «Everyone out! Quickly!»"),
            L("MIRA", "Das wird der Schaffner sein. Er holt die Leute aus dem Zug.", "ده أكيد الكمساري. بيطلّع الناس من القطر.", "That'll be the conductor. He's getting the people out of the train."),
        ], T("Mira vermutet: «Das … der Schaffner sein.»", "ميرا بتخمّن: «Das … der Schaffner sein.»", "Mira guesses: «Das … der Schaffner sein.»"),
            ["wird"],
            T("Richtig: Futur I (werden + Infinitiv) drückt hier keine Zukunft aus, sondern eine Vermutung über jetzt.", "صح: المستقبل (werden + المصدر) هنا مش معناه مستقبل، معناه تخمين عن دلوقتي.", "Right: future I (werden + infinitive) here doesn't express the future but a guess about now."),
            T("werden, 3. Person: er/es …", "werden، الشخص التالت: er/es …", "werden, 3rd person: er/es …"),
            T("w _ _ d", "w _ _ d", "w _ _ d"),
            T("Futur I als Vermutung: wird … sein", "المستقبل للتخمين: wird … sein", "Future I as a guess: wird … sein"), "futur_vermutung",
            fx={"learn": learn(("Das wird … sein.", "أكيد ده …", "That'll be …"),)}),
        shot("name", 2, I(3, "D"), [
            L("EVA", "Zug siebzehn ist leer. Alle Fahrgäste sind draußen. Hier spricht Eva Falk.", "قطر سبعتاشر فاضي. كل الركاب برّه. معاكم إيفا فالك.", "Train seventeen is empty. All passengers are out. This is Eva Falk speaking."),
            L("N", "Dann ein Klicken. Stille. Das Band ist zu Ende.", "وبعدين تكّة. سكوت. الشريط خلص.", "Then a click. Silence. The tape has ended."),
        ], fx={"clues": ["eva_says_name"], "flags": {"heard_sixty": True}, "rel": {"eva": 2}}),
        shot("dome", 3, I(4, "A"), [
            L("N", "Draußen leuchtet die alte Glaskuppel vom Hafenbahnhof im Regen. Elias zeigt auf ein rundes Gerät neben dem Pult.", "برّه القبة الإزاز القديمة بتاعة محطة الميناء منوّرة في المطر. إلياس بيشاور على جهاز مدوّر جنب الميكسر.", "Outside the old glass dome of the harbour station glows in the rain. Elias points at a round device next to the desk."),
        ], hot=spot("ring", 66, 56, 30, 18, T("Die Anzeige", "الشاشة", "The display"), I(4, "C"), [
            L("N", "Ein Kreis aus Lichtpunkten. Sechzig Punkte – einer für jede Sekunde. Ein Teil leuchtet orange: die Sekunden, die schon überschrieben werden.", "دايرة من نقط نور. ستين نقطة – واحدة لكل ثانية. جزء منها برتقاني: الثواني اللي بيتسجّل فوقها.", "A circle of points of light. Sixty points – one for every second. Part of it glows orange: the seconds that are already being overwritten."),
        ], fx={"clues": ["ring_sixty"], "check": {"ring": "done"}})),
        quiz("q_weder", 3, I(4, "B"), [
            L("ELIAS", "Der Ringspeicher hat damals weder Datum noch Uhrzeit gespeichert. Nur Ton. Darum konnte jeder sagen: Das war irgendein Test.", "مسجّل الحلقة ساعتها ماكانش بيحفظ لا تاريخ ولا ساعة. صوت بس. عشان كده أي حد كان يقدر يقول: ده كان أي اختبار.", "Back then the loop recorder stored neither date nor time. Only sound. That's why anyone could say: that was just some test."),
        ], T("Was hat der Ringspeicher gespeichert?", "مسجّل الحلقة كان بيحفظ إيه؟", "What did the loop recorder store?"), [
            A("sound", "Nur den Ton – kein Datum, keine Uhrzeit.", "الصوت بس – لا تاريخ ولا ساعة.", "Only the sound – no date, no time.", True, T("Richtig: «weder A noch B» = nicht A und auch nicht B.", "صح: «weder A noch B» = لا A ولا B.", "Right: «weder A noch B» = not A and not B either.")),
            A("date", "Das Datum, aber keine Uhrzeit.", "التاريخ، بس من غير الساعة.", "The date, but not the time.", False, T("«weder … noch» verneint beides.", "«weder … noch» بتنفي الاتنين.", "«weder … noch» negates both.")),
            A("both", "Datum und Uhrzeit.", "التاريخ والساعة.", "Date and time.", False, T("Das Gegenteil: Er hat beides nicht gespeichert.", "العكس: ماحفظش الاتنين.", "The opposite: it stored neither.")),
        ], T("weder … noch = keins von beiden", "weder … noch = ولا واحد من الاتنين", "weder … noch = neither of the two"),
            T("weder … noch", "weder … noch", "weder … noch"), "weder_noch",
            fx={"learn": learn(("weder … noch …", "لا … ولا …", "neither … nor …"),)}),
        shot("elias4", 3, I(4, "D"), [
            L("ELIAS", "Aber auf dem Band sagt sie ihren Namen. Kein Test der Welt sagt: «Hier spricht Eva Falk.» Und kein Hartwig.", "بس على الشريط هي بتقول اسمها. ولا اختبار في الدنيا بيقول: «معاكم إيفا فالك.» ولا هارتفيج.", "But on the tape she says her name. No test in the world says: «This is Eva Falk speaking.» And no Hartwig either."),
        ]),
        shot("board", 4, I(5, "A"), [
            L("N", "Am Abend stehen Lena, Elias und Mira vor der großen Glaswand. Fotos von Zug siebzehn, Fäden, Pfeile, die ganze Nacht.", "بالليل لينا وإلياس وميرا واقفين قدام اللوح الإزاز الكبير. صور قطر سبعتاشر، وخيوط، وأسهم، والليلة كلها.", "In the evening Lena, Elias and Mira stand in front of the big glass board. Photos of train seventeen, threads, arrows, the whole night."),
        ]),
        order("q_sodass", 4, I(5, "B"), [
            L("MIRA", "Hier. Die Maschine schickt den Zug nach unten. Mama spricht weiter. Und dann steigen alle aus.", "هنا. الماكينة بتبعت القطر لتحت. وماما بتكمّل كلام. وبعدين الكل بينزل.", "Here. The machine sends the train down. Mum keeps talking. And then everyone gets off."),
        ], T("Bau den Satz mit «sodass» (Folge).", "ركّب الجملة بـ «sodass» (نتيجة).", "Build the sentence with «sodass» (result)."),
            [("could", "aussteigen konnten."), ("all", "alle"), ("eva", "Eva sprach weiter,"), ("so", "sodass")], ["eva", "so", "all", "could"],
            T("Richtig: «Eva sprach weiter, sodass alle aussteigen konnten.» «sodass» nennt die Folge; Verb am Ende.", "صح: «Eva sprach weiter, sodass alle aussteigen konnten.» «sodass» بتقول النتيجة؛ والفعل في الآخر.", "Right: «Eva sprach weiter, sodass alle aussteigen konnten.» «sodass» states the result; verb at the end."),
            T("Erst was Eva tat, dann die Folge.", "الأول إيفا عملت إيه، وبعدين النتيجة.", "First what Eva did, then the result."),
            T("Eva sprach weiter, sodass …", "Eva sprach weiter, sodass …", "Eva sprach weiter, sodass …"),
            T("sodass: Folge", "sodass: نتيجة", "sodass: result"), "sodass",
            fx={"clues": ["cause_effect"], "rel": {"lena": 1}}),
        timed("thread", 4, I(5, "C"), [
            L("N", "Auf der Glaswand fehlt nur noch ein Faden: von der Männerstimme zu einem Namen. Lena hält einen roten Faden in der Hand. Nika schickt eine Nachricht: «Kopie ist sicher.»", "على اللوح الإزاز ناقص خيط واحد بس: من صوت الراجل لاسم. لينا ماسكة خيط أحمر. ونيكا باعتة رسالة: «النسخة في أمان.»", "On the glass board only one thread is missing: from the man's voice to a name. Lena holds a red thread. Nika sends a message: «Copy is safe.»"),
        ], [
            {"id": "lena", "de": "Lena bitten, alles offiziell zu melden", "ar": "أطلب من لينا تبلّغ عن كل حاجة رسمي", "en": "Ask Lena to report everything officially", "fx": {"flags": {"c24_lena": True}, "rel": {"lena": 1}}},
            {"id": "secret", "de": "Noch schweigen, bis die Stimme einen Namen hat", "ar": "أسكت لسه، لحد ما الصوت يبقى له اسم", "en": "Keep quiet until the voice has a name", "fx": {"flags": {"c24_secret": True}, "confidence": 1}},
            {"id": "eva", "de": "Die Kopie an Mama schicken", "ar": "أبعت النسخة لماما", "en": "Send the copy to Mum", "fx": {"flags": {"c24_eva": True}, "rel": {"eva": 1}}},
        ], "secret"),
        shot("end", 4, I(5, "D"), [
            L("LENA", "Gut. Ich lege morgen eine Akte an. Mit Datum, Uhrzeit und meinem Namen. Dann kann sie niemand mehr verschwinden lassen.", "تمام. بكرة هفتح ملف. بالتاريخ والساعة واسمي. وساعتها محدش يقدر يخفيه تاني.", "Good. Tomorrow I'll open a file. With date, time and my name. Then nobody can make it disappear again.", when={"c24_lena": True}),
            L("N", "Mira nimmt den roten Faden und legt ihn in ihre Tasche. Noch nicht. Erst, wenn sie sicher ist.", "ميرا بتاخد الخيط الأحمر وبتحطه في جيبها. لسه لأ. لما تتأكد بس.", "Mira takes the red thread and puts it in her pocket. Not yet. Only when she's sure.", when={"c24_secret": True}),
            L("N", "Eine Antwort kommt nach einer Minute. Nur drei Wörter: «Ich weiß. Danke.»", "الرد بييجي بعد دقيقة. تلات كلمات بس: «عارفة. شكرًا.»", "A reply comes after a minute. Just three words: «I know. Thank you.»", when={"c24_eva": True}),
            L("MIRA", "Sechzig Sekunden. Zwanzig gehörten der Maschine, vierzig meiner Mutter. Und eine Stimme hat befohlen, sie abzuschalten. Ich will wissen, wem diese Stimme gehört.", "ستين ثانية. عشرين كانوا للماكينة، وأربعين لماما. وصوت أمر إنها تتقفل. عايزة أعرف الصوت ده بتاع مين.", "Sixty seconds. Twenty belonged to the machine, forty to my mother. And a voice ordered her to be switched off. I want to know whose voice that is."),
        ], fx={"flags": {"hook_c24": True}, "journal": T("Das Band ist gereinigt und einmal abgespielt; Nika hat eine digitale Kopie. Die vierzig Sekunden: Ein Mann befiehlt, die Kabine abzuschalten – «die Firma hat es so bestellt». Eva antwortet: «Erst, wenn der Zug leer ist.» Am Ende: «Zug siebzehn ist leer. Hier spricht Eva Falk.» Wer der Mann ist, weiß noch niemand.", "الشريط اتنضّف واتشغّل مرة واحدة؛ ونيكا معاها نسخة ديجيتال. الأربعين ثانية: راجل بيأمر يقفلوا الكابينة – «الشركة طالبة كده». إيفا بترد: «لما القطر يفضى بس.» وفي الآخر: «قطر سبعتاشر فاضي. معاكم إيفا فالك.» مين الراجل، لسه محدش يعرف.", "The tape is cleaned and played once; Nika has a digital copy. The forty seconds: a man orders the booth to be switched off – «the company ordered it». Eva replies: «Only when the train is empty.» At the end: «Train seventeen is empty. This is Eva Falk speaking.» Nobody knows yet who the man is.")}),
    ],
    [("elias", I(4, "D")), ("mira", I(3, "D"))],
    [T("Das Band reinigen", "تنضّف الشريط", "Clean the tape") | {"id": "clean"}, T("Die Kabine vorbereiten", "تجهّز الكابينة", "Prepare the booth") | {"id": "booth"},
     T("Die vierzig Sekunden hören", "تسمع الأربعين ثانية", "Hear the forty seconds") | {"id": "listen"}, T("Den Ringspeicher verstehen", "تفهم مسجّل الحلقة", "Understand the loop recorder") | {"id": "ring"}],
    [{"id": "workshop", "x": 30, "y": 55, **T("Werkstatt", "الورشة", "Workshop")}, {"id": "booth", "x": 65, "y": 35, **T("Tonkabine", "كابينة الصوت", "Sound booth")}],
    I(2, "A"), I(4, "C"),
    nxt=T("Die Unterschrift", "الإمضا", "The Signature"),
)
