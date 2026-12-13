# THE LAST 60 SECONDS – Chapter 32 «Der Stecker» (season 7 «Die Wahrheit», B2.2)
# The lab confirms the checksums: Nika's copy is identical to the original. Armin Keller sends a case he sealed twenty
# years ago: inside, the vendor test device's connector with a red ring – he pulled it at 23:41, which stopped the test.
# He and Eva come together with his photos of the signal panel: the stand-by line «Leitung B» was lit when the test
# started. Hagen's company training film arrives for the voice comparison. On the board, the last thread is pinned.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 32
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Stecker", "الفيشة", "The Connector"),
    T("Ein Koffer, der zwanzig Jahre zu war. Eine Filmrolle mit einer Stimme. Und zwei alte Kollegen, die endlich am selben Tisch sitzen.", "شنطة فضلت مقفولة عشرين سنة. وبكرة فيلم عليها صوت. واتنين زمايل قدام أخيرًا قاعدين على نفس الترابيزة.", "A case that was shut for twenty years. A film reel with a voice. And two old colleagues who finally sit at the same table."),
    T("es sei denn, übereinstimmen, als ob + Konjunktiv II, weder … noch", "es sei denn، übereinstimmen، als ob + Konjunktiv II، weder … noch", "es sei denn, übereinstimmen, als ob + Konjunktiv II, weder … noch"),
    "B2.2", "09:00",
    [T("Der Koffer", "الشنطة", "The case"), T("Der Film", "الفيلم", "The film"), T("Die Prüfsumme", "رقم التحقق", "The checksum"),
     T("Zwei Kollegen", "زميلين", "Two colleagues"), T("Die Wand", "اللوحة", "The board")],
    [
        shot("vault", 0, I(1, "A"), [
            L("N", "Das Archiv der Kommission, neun Uhr morgens. Ein Kurier hat einen Metallkoffer gebracht. Auf dem Schloss ein rotes Siegel aus Wachs, sehr alt.", "أرشيف اللجنة، الساعة تسعة الصبح. مندوب جاب شنطة معدن. وعلى القفل ختم شمع أحمر، قديم جدًا.", "The commission's archive, nine in the morning. A courier has brought a metal case. On the lock a red wax seal, very old."),
        ]),
        shot("photo", 0, I(1, "B"), [
            L("MIRA", "Bevor jemand ihn öffnet: Fotos. Von allen Seiten. Das Siegel, das Schloss, der Zettel. «Für die Kommission. A. K.»", "قبل ما حد يفتحها: صور. من كل ناحية. الختم، والقفل، والورقة. «للجنة. A. K.»", "Before anyone opens it: photos. From every side. The seal, the lock, the note. «For the commission. A. K.»"),
        ], hot=spot("latch", 34, 50, 36, 30, T("Das Schloss", "القفل", "The lock"), I(1, "C"), [
            L("N", "Unter dem Verschluss schaut ein Kabelende heraus. Ein schwarzer Stecker mit einem roten Ring. Jemand hat ihn so eingepackt, dass man ihn sieht, ohne den Koffer zu öffnen.", "تحت القفل باين طرف كابل. فيشة سودا عليها حلقة حمرا. حد حطّها بطريقة إنك تشوفها من غير ما تفتح الشنطة.", "Under the catch a cable end sticks out. A black connector with a red ring. Someone packed it so you can see it without opening the case."),
        ], fx={"clues": ["red_ring_connector"], "check": {"case": "done"}, "learn": learn(("das Siegel, -", "الختم", "seal"),)})),
        quiz("q_seidenn", 0, I(1, "D"), [
            L("LENA", "Das Siegel ist unbeschädigt. Der Koffer ist seit zwanzig Jahren zu – es sei denn, jemand hat das Siegel nachgemacht.", "الختم سليم. الشنطة مقفولة من عشرين سنة – إلا لو حد قلّد الختم.", "The seal is undamaged. The case has been shut for twenty years – unless someone forged the seal."),
        ], T("Was bedeutet «es sei denn» in Lenas Satz?", "«es sei denn» في جملة لينا معناها إيه؟", "What does «es sei denn» mean in Lena's sentence?"), [
            A("unless", "außer wenn – die einzige Ausnahme", "إلا لو – الاستثناء الوحيد", "unless – the only exception", True, T("Richtig: «es sei denn» = außer wenn. Der Hauptsatz gilt – nur in diesem einen Fall nicht. Ein fester Konjunktiv-I-Ausdruck.", "صح: «es sei denn» = إلا لو. الجملة الأساسية صح – إلا في الحالة دي بس. تعبير ثابت بالـ Konjunktiv I.", "Right: «es sei denn» = unless. The main clause holds – except in this one case. A fixed Konjunktiv I expression.")),
            A("because", "weil", "عشان", "because", False, T("Es ist kein Grund, sondern eine Ausnahme.", "ده مش سبب، ده استثناء.", "It's not a reason but an exception.")),
            A("so", "deshalb", "عشان كده", "therefore", False, T("Keine Folge – eine Ausnahme: «außer wenn».", "مش نتيجة – استثناء: «إلا لو».", "Not a result – an exception: «unless».")),
        ], T("es sei denn = außer wenn", "es sei denn = إلا لو", "es sei denn = unless"),
            T("es sei denn", "es sei denn", "es sei denn"), "es_sei_denn",
            fx={"rel": {"lena": 1}, "learn": learn(("es sei denn", "إلا لو", "unless"),)}),
        explore("film", 1, I(2, "A"), L("N", "Auf dem zweiten Tisch: eine flache Dose von der Bahngesellschaft. «Schulungsfilm Sicherheit, 16 Millimeter». Mira zieht Handschuhe an. Sieh dir an, was darin ist.", "على الترابيزة التانية: علبة مسطحة من شركة السكة الحديد. «فيلم تدريب عن الأمان، 16 مللي». ميرا بتلبس جوانتي. بص فيها إيه.", "On the second table: a flat can from the railway company. «Safety training film, 16 millimetres». Mira puts on gloves. Look at what's inside."), [
            spot("gloves", 30, 40, 40, 40, T("Die Rolle", "البكرة", "The reel"), I(2, "B"), [
                L("MIRA", "Ein Schulungsfilm von Werner Hagen. Zwanzig Minuten über Sicherheit auf dem Bahnsteig. Seine Stimme, ganz deutlich.", "فيلم تدريب لفيرنر هاجن. عشرين دقيقة عن الأمان على الرصيف. صوته، واضح خالص.", "A training film by Werner Hagen. Twenty minutes on platform safety. His voice, very clear."),
            ], fx={"clues": ["hagen_training_film"], "check": {"film": "done"}}),
            spot("reel", 20, 30, 50, 50, T("Der Filmstreifen", "شريط الفيلم", "The film strip"), I(2, "C"), [
                L("N", "Am Rand des Films die Tonspur, eine schmale Welle. Im Titel ein Satz in Großbuchstaben: «Sicherheit geht vor.»", "على طرف الفيلم شريط الصوت، موجة رفيعة. وفي العنوان جملة بحروف كبيرة: «الأمان أولًا.»", "At the edge of the film the soundtrack, a narrow wave. In the title a sentence in capitals: «Safety first.»"),
            ]),
            spot("mira", 60, 10, 34, 50, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "«Sicherheit geht vor.» Und in derselben Nacht: «Schalten Sie die Kabine ab.» Dieselbe Stimme? Morgen wissen wir es.", "«الأمان أولًا.» وفي نفس الليلة: «اقفلي الكابينة.» نفس الصوت؟ بكرة هنعرف.", "«Safety first.» And in that same night: «Switch off the booth.» The same voice? Tomorrow we'll know."),
            ]),
        ]),
        shot("screen", 2, I(3, "A"), [
            L("N", "Auf Miras Bildschirm erscheinen zwei Blöcke aus Zeichen, nebeneinander. Dazwischen ein grüner Haken.", "على شاشة ميرا بيظهر بلوكين حروف جنب بعض. وبينهم علامة صح خضرا.", "On Mira's screen two blocks of characters appear side by side. Between them a green tick."),
        ]),
        talk("ntalk", 2, I(3, "B"), "nika", [
            L("NIKA", "Hast du es gesehen? Das Labor hat mir die Nummern auch geschickt. Frag mich, ich erkläre es dir.", "شفتيها؟ المعمل بعتلي الأرقام أنا كمان. اسأليني وأنا أشرحلك.", "Have you seen it? The lab sent me the numbers too. Ask me, I'll explain."),
        ], [
            O("hash", "Was bedeutet der grüne Haken?", "علامة الصح الخضرا معناها إيه؟", "What does the green tick mean?", [
                L("NIKA", "Die Prüfsumme meiner Kopie und die Prüfsumme des Originals sind gleich. Keine Sekunde ist anders. Niemand kann mehr sagen, wir hätten etwas verändert.", "رقم التحقق بتاع نسختي ورقم التحقق بتاع الأصل زي بعض. ولا ثانية مختلفة. محدش يقدر يقول تاني إننا غيّرنا حاجة.", "The checksum of my copy and the checksum of the original are the same. Not one second is different. Nobody can say any more that we changed anything."),
            ], fx={"clues": ["checksums_match"], "check": {"hash": "done"}}),
            O("voice", "Und die Stimme?", "والصوت؟", "And the voice?", [
                L("NIKA", "Der Gutachter vergleicht noch, mit dem Film und den zwei Reden. Das Ergebnis zeigt er morgen bei der Vorführung. Vorher sagt er nichts, nicht mal mir.", "الخبير لسه بيقارن، بالفيلم والخطبتين. والنتيجة هيوريها بكرة في العرض. ومش هيقول حاجة قبلها، ولا حتى ليّا.", "The expert is still comparing, with the film and the two speeches. He'll show the result tomorrow at the demonstration. He won't say anything before that, not even to me."),
            ], fx={"rel": {"nika": 1}}),
            O("word", "Was ist eine «Prüfsumme»?", "يعني إيه «Prüfsumme»؟", "What is a «Prüfsumme»?", [
                L("NIKA", "Eine lange Zahl, die aus einer Datei berechnet wird. Ändert man ein einziges Bit, ist die Zahl ganz anders. Wie ein Fingerabdruck.", "رقم طويل بيتحسب من ملف. لو غيّرت بت واحد بس، الرقم بيتغير خالص. زي البصمة.", "A long number calculated from a file. Change a single bit and the number is completely different. Like a fingerprint."),
            ], keep=True),
        ]),
        typ("q_ueberein", 2, I(3, "C"), [
            L("NIKA", "Im Bericht des Labors steht: «Die Prüfsummen stimmen überein.» Das ist der wichtigste Satz der ganzen Woche.", "في تقرير المعمل مكتوب: «أرقام التحقق متطابقة.» دي أهم جملة في الأسبوع كله.", "The lab report says: «The checksums match.» That's the most important sentence of the whole week."),
        ], T("Ergänze den Satz aus dem Bericht: «Die Prüfsummen stimmen … .»", "كمّل الجملة من التقرير: «Die Prüfsummen stimmen … .»", "Complete the sentence from the report: «Die Prüfsummen stimmen … .»"),
            ["überein", "ueberein"],
            T("Richtig: «übereinstimmen» ist trennbar: Die Prüfsummen stimmen überein. Nomen: die Übereinstimmung.", "صح: «übereinstimmen» فعل بينفصل: Die Prüfsummen stimmen überein. والاسم: die Übereinstimmung.", "Right: «übereinstimmen» is separable: Die Prüfsummen stimmen überein. Noun: die Übereinstimmung."),
            T("Trennbares Verb: über-ein-stimmen. Der erste Teil geht ans Ende.", "فعل بينفصل: über-ein-stimmen. الجزء الأول بيروح للآخر.", "Separable verb: über-ein-stimmen. The first part goes to the end."),
            T("ü _ _ _ _ _ _", "ü _ _ _ _ _ _", "ü _ _ _ _ _ _"),
            T("übereinstimmen (trennbar)", "übereinstimmen (بينفصل)", "übereinstimmen (separable)"), "uebereinstimmen",
            fx={"learn": learn(("übereinstimmen", "يتطابق", "to match"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Ein grüner Haken. Zwanzig Jahre lang war das Band «nicht auffindbar». Heute ist es echt. Amtlich echt.", "علامة صح خضرا. عشرين سنة الشريط كان «مش موجود». النهارده هو أصلي. أصلي رسميًا.", "A green tick. For twenty years the tape was «not to be found». Today it's genuine. Officially genuine."),
        ]),
        shot("table", 3, I(4, "A"), [
            L("N", "Mittags. Eva und Armin sitzen nebeneinander an Miras Tisch. Sie haben sich seit jener Nacht nicht gesehen. Armin hat ein altes Fotoalbum mitgebracht.", "الضهر. إيفا وأرمين قاعدين جنب بعض على ترابيزة ميرا. ماشافوش بعض من الليلة دي. أرمين جايب ألبوم صور قديم.", "Midday. Eva and Armin sit side by side at Mira's table. They haven't seen each other since that night. Armin has brought an old photo album."),
        ], hot=spot("album", 30, 60, 44, 26, T("Das Album", "الألبوم", "The album"), I(4, "C"), [
            L("N", "Schwarz-weiße Fotos vom Stellwerk, mit Datum am Rand: 2. März, 23:41. Auf dem Schaltpult leuchten zwei Lampen: «Test Gleis 0» und «Leitung B – Bereitschaft».", "صور أبيض وإسود من كابينة الإشارات، والتاريخ على الطرف: 2 مارس، 23:41. وعلى لوحة التحكم منوّرين لمبتين: «تجربة رصيف 0» و«الخط B – الاحتياطي».", "Black-and-white photos from the signal box, with the date in the margin: 2 March, 23:41. On the control panel two lamps are lit: «Test Gleis 0» and «Leitung B – Bereitschaft»."),
        ], fx={"clues": ["line_b_lit"], "check": {"photos": "done"}})),
        quiz("q_alsob", 3, I(4, "B"), [
            L("ARMIN", "Ich habe den Stecker um einundvierzig gezogen. Der Test war tot, der Zug blieb stehen. Und am nächsten Morgen tat Hagen, als ob nichts gewesen wäre. Er hat mir sogar einen Kaffee gebracht.", "أنا شدّيت الفيشة الساعة واحد وأربعين. التجربة وقفت، والقطر فضل واقف. وتاني يوم الصبح هاجن عمل كأن مافيش حاجة حصلت. ده حتى جابلي قهوة.", "I pulled the connector at forty-one. The test was dead, the train stood still. And the next morning Hagen acted as if nothing had happened. He even brought me a coffee."),
        ], T("«Er tat, als ob nichts gewesen wäre.» Was heißt das?", "«Er tat, als ob nichts gewesen wäre.» معناها إيه؟", "«Er tat, als ob nichts gewesen wäre.» What does it mean?"), [
            A("pretend", "Er hat so getan, als wäre nichts passiert – aber es war etwas passiert.", "عمل نفسه إن مافيش حاجة حصلت – بس كان فيه حاجة حصلت.", "He pretended nothing had happened – but something had happened.", True, T("Richtig: «als ob» + Konjunktiv II beschreibt einen Vergleich mit etwas, das nicht stimmt. «gewesen wäre» = Vergangenheit.", "صح: «als ob» + Konjunktiv II بتوصف مقارنة بحاجة مش حقيقية. «gewesen wäre» = ماضي.", "Right: «als ob» + Konjunktiv II describes a comparison with something untrue. «gewesen wäre» = past.")),
            A("nothing", "Es ist wirklich nichts passiert.", "فعلًا ماحصلش حاجة.", "Nothing really happened.", False, T("«als ob» zeigt: Es sieht nur so aus. In Wahrheit war es anders.", "«als ob» بتوضّح: ده شكله كده بس. الحقيقة كانت غير كده.", "«als ob» shows: it only looks that way. In reality it was different.")),
            A("forgot", "Hagen hatte alles vergessen.", "هاجن نسي كل حاجة.", "Hagen had forgotten everything.", False, T("Von Vergessen sagt Armin nichts. Hagen hat gespielt.", "أرمين ماقالش إنه نسي. هاجن كان بيمثّل.", "Armin says nothing about forgetting. Hagen was acting.")),
        ], T("als ob + Konjunktiv II = nur scheinbar", "als ob + Konjunktiv II = كأن (مش حقيقي)", "als ob + Konjunktiv II = only seemingly"),
            T("als ob + Konjunktiv II", "als ob + Konjunktiv II", "als ob + Konjunktiv II"), "als_ob",
            fx={"clues": ["armin_pulled_plug"], "rel": {"armin": 1}, "learn": learn(("Er tat, als ob …", "عمل نفسه كأن …", "He acted as if …"),)}),
        shot("two", 3, I(4, "D"), [
            L("EVAL", "Du warst das, Armin? Ich habe zwanzig Jahre geglaubt, der Zug sei von allein stehen geblieben.", "إنت اللي عملتها يا أرمين؟ أنا عشرين سنة كنت فاكرة إن القطر وقف لوحده.", "That was you, Armin? For twenty years I believed the train had stopped by itself."),
            L("ARMIN", "Du hast nicht aufgehört zu sprechen. Ich habe nicht aufgehört zu ziehen. Wir waren ein gutes Team. Wir wussten es nur nicht.", "إنتي ماسكتّيش. وأنا ماسبتش الفيشة. كنا فريق كويس. بس ماكناش نعرف.", "You didn't stop talking. I didn't stop pulling. We were a good team. We just didn't know it."),
        ], fx={"rel": {"eva": 1}}),
        shot("board", 4, I(5, "A"), [
            L("N", "Nachmittags. An der Wand: Miras Tafel. Zettel, Fotos, rote Fäden. Seit Wochen fehlt eine Verbindung in der Mitte.", "بعد الضهر. على الحيطة: لوحة ميرا. ورق، وصور، وخيوط حمرا. من أسابيع فيه وصلة ناقصة في النص.", "Afternoon. On the wall: Mira's board. Notes, photos, red threads. For weeks a connection in the middle has been missing."),
        ]),
        order("q_wedernoch", 4, I(5, "B"), [
            L("MIRA", "Die Lampe «Leitung B» heißt: Der Test kam über das Telefon der Bereitschaft. Nicht aus der Kabine. Nicht aus dem Stellwerk.", "لمبة «الخط B» معناها: التجربة جت من تليفون الاحتياطي. مش من الكابينة. ومش من كابينة الإشارات.", "The lamp «Leitung B» means: the test came via the stand-by phone. Not from the booth. Not from the signal box."),
        ], T("Bau den Satz: «Weder Eva noch Armin hat den Test gestartet.»", "ركّب الجملة: «Weder Eva noch Armin hat den Test gestartet.»", "Build the sentence: «Neither Eva nor Armin started the test.»"),
            [("armin", "noch Armin"), ("test", "den Test gestartet."), ("weder", "Weder Eva"), ("hat", "hat")], ["weder", "armin", "hat", "test"],
            T("Richtig: «Weder Eva noch Armin hat den Test gestartet.» «weder … noch» verneint beide Teile: nicht Eva und auch nicht Armin.", "صح: «Weder Eva noch Armin hat den Test gestartet.» «weder … noch» بتنفي الاتنين: لا إيفا ولا أرمين.", "Right: «Weder Eva noch Armin hat den Test gestartet.» «weder … noch» negates both parts: not Eva and not Armin either."),
            T("«Weder Eva noch Armin» ist zusammen Position 1, dann das Verb.", "«Weder Eva noch Armin» مع بعض في المكان الأول، وبعدها الفعل.", "«Weder Eva noch Armin» together is position 1, then the verb."),
            T("Weder … noch … hat …", "Weder … noch … hat …", "Weder … noch … hat …"),
            T("weder … noch", "weder … noch", "weder … noch"), "weder_noch",
            fx={"clues": ["test_via_standby"]}),
        timed("show", 4, I(5, "C"), [
            L("GUT", "Für die Vorführung morgen: Was wollen Sie zuerst zeigen? Wir haben nur eine Stunde.", "عشان العرض بكرة: عايزة توري إيه الأول؟ معانا ساعة بس.", "For tomorrow's demonstration: what do you want to show first? We only have one hour."),
        ], [
            {"id": "plug", "de": "Den Stecker – live am Simulator", "ar": "الفيشة – على المحاكي مباشر", "en": "The connector – live at the simulator", "fx": {"flags": {"c32_plug": True}, "rel": {"armin": 1}}},
            {"id": "photos", "de": "Armins Fotos mit der Lampe «Leitung B»", "ar": "صور أرمين مع لمبة «الخط B»", "en": "Armin's photos with the «Leitung B» lamp", "fx": {"flags": {"c32_photos": True}, "confidence": 1}},
            {"id": "film", "de": "Den Film – Hagens Stimme neben dem Band", "ar": "الفيلم – صوت هاجن جنب الشريط", "en": "The film – Hagen's voice next to the tape", "fx": {"flags": {"c32_film": True}, "stress": 1}},
        ], "photos"),
        shot("end", 4, I(5, "D"), [
            L("ARMIN", "Ich stecke ihn ein, und Sie ziehen ihn. Dann sehen alle, was eine Hand in einer Sekunde kann.", "أنا هدخّلها، وإنتي تشدّيها. وساعتها الكل هيشوف إيد واحدة تقدر تعمل إيه في ثانية.", "I'll plug it in, and you pull it out. Then everyone will see what one hand can do in one second.", when={"c32_plug": True}),
            L("GUT", "Fotos mit Datum, ein Siegel, ein Zeuge. Damit fängt man an. Gute Wahl.", "صور بتاريخ، وختم، وشاهد. بكده بنبدأ. اختيار كويس.", "Dated photos, a seal, a witness. That's how you start. Good choice.", when={"c32_photos": True}),
            L("GUT", "Dann zuerst die Stimmen. Aber seien Sie vorbereitet: Wenn sie übereinstimmen, wird es im Saal sehr still.", "يبقى الأصوات الأول. بس خلّي بالك: لو اتطابقوا، القاعة هتسكت خالص.", "Then the voices first. But be prepared: if they match, the room will go very quiet.", when={"c32_film": True}),
            L("N", "Mira spannt den letzten roten Faden: von «Leitung B – Bereitschaft» zu «Test Gleis 0». Dazwischen ein Zettel mit einem Namen, den sie nicht mehr mit Bleistift schreibt.", "ميرا بتشد آخر خيط أحمر: من «الخط B – الاحتياطي» لـ«تجربة رصيف 0». وفي النص ورقة عليها اسم بقت تكتبه بالقلم الحبر، مش الرصاص.", "Mira pins the last red thread: from «Leitung B – stand-by» to «Test Gleis 0». In between, a note with a name she no longer writes in pencil."),
        ], fx={"flags": {"hook_c32": True}, "check": {"board": "done"}, "journal": T("Die Prüfsummen stimmen überein: Nikas Kopie ist identisch mit dem Original. Armin hat den Stecker des Testgeräts mit dem roten Ring um 23:41 gezogen und den Test gestoppt; seinen versiegelten Koffer hat er der Kommission geschickt. Seine Fotos vom Stellwerk zeigen um 23:41 die Lampe «Leitung B – Bereitschaft»: Der Test kam über das Telefon der Bereitschaft. Weder Eva noch Armin hat ihn gestartet. Hagens Schulungsfilm liegt beim Gutachter.", "أرقام التحقق متطابقة: نسخة نيكا هي هي الأصل. أرمين شدّ فيشة جهاز التجربة أم حلقة حمرا الساعة 23:41 ووقّف التجربة؛ وبعت شنطته المختومة للجنة. صوره من كابينة الإشارات بتوري الساعة 23:41 لمبة «الخط B – الاحتياطي»: التجربة جت من تليفون الاحتياطي. لا إيفا ولا أرمين بدأوها. وفيلم تدريب هاجن عند الخبير.", "The checksums match: Nika's copy is identical to the original. Armin pulled the test device's red-ring connector at 23:41 and stopped the test; he sent his sealed case to the commission. His photos of the signal box show the lamp «Leitung B – stand-by» lit at 23:41: the test came via the stand-by phone. Neither Eva nor Armin started it. Hagen's training film is with the expert.")}),
    ],
    [("armin", I(4, "D")), ("eva", I(4, "D")), ("mira", I(1, "D"))],
    [T("Den Koffer dokumentieren", "توثّق الشنطة", "Document the case") | {"id": "case"}, T("Den Film ansehen", "تبص على الفيلم", "Look at the film") | {"id": "film"},
     T("Die Prüfsummen verstehen", "تفهم أرقام التحقق", "Understand the checksums") | {"id": "hash"}, T("Armins Fotos ansehen", "تبص على صور أرمين", "Look at Armin's photos") | {"id": "photos"},
     T("Den letzten Faden spannen", "تشد آخر خيط", "Pin the last thread") | {"id": "board"}],
    [{"id": "vault", "x": 30, "y": 45, **T("Archiv", "الأرشيف", "Archive")}, {"id": "desk", "x": 65, "y": 55, **T("Miras Tisch", "ترابيزة ميرا", "Mira's desk")}],
    I(2, "A"), I(1, "C"),
    nxt=T("Die Vorführung", "العرض", "The Demonstration"),
)
