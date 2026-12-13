# THE LAST 60 SECONDS – Chapter 13 «Das Band» (season 3 «Der falsche Name», A2.2)
# Tape 17 on the bench: a blank leader, a clapper slate without writing. In the booth Mira hears twenty of the sixty
# seconds: Eva warns the passengers – platform zero is flooded – and a man orders her to stop. The catalogue card
# says a copy went to the dispatcher: A. Keller.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 13
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Das Band", "الشريط", "The Tape"),
    T("Zwanzig von sechzig Sekunden. Genug, um alles zu verändern.", "عشرين ثانية من ستين. كفاية عشان تغيّر كل حاجة.", "Twenty of sixty seconds. Enough to change everything."),
    T("als (Vergangenheit), Imperativ mit Sie, Relativsatz im Akkusativ", "als (للماضي)، الأمر بـ Sie، جملة الصلة في حالة المفعول", "als (past), Sie imperative, accusative relative clauses"),
    "A2.2", "22:40",
    [T("Der Umschlag", "الظرف", "The envelope"), T("Die Werkbank", "ترابيزة الشغل", "The workbench"), T("Die Klappe", "الكلاكيت", "The slate"),
     T("Die Kabine", "الكابينة", "The booth"), T("Die Karteikarte", "كارت الفهرس", "The index card")],
    [
        shot("entry", 0, I(1, "A"), [
            L("N", "Zwanzig vor elf. Nika steht im Eingang vom Archiv. Draußen regnet es. Sie hält den Umschlag mit dem Band.", "إحداشر إلا تلت. نيكا واقفة في مدخل الأرشيف. برّه بتمطر. ماسكة الظرف اللي فيه الشريط.", "Twenty to eleven. Nika stands in the archive entrance. Outside it's raining. She's holding the envelope with the tape."),
        ]),
        shot("nika", 0, I(1, "B"), [
            L("NIKA", "Ich habe es niemandem gesagt. Nur euch. Als ich die Tür aufgemacht habe, lag der Umschlag schon da.", "ماقولتش لحد. ليكم بس. لما فتحت الباب، كان الظرف موجود.", "I haven't told anyone. Only you. When I opened the door, the envelope was already there."),
        ], hot=spot("env", 46, 56, 24, 26, T("Der Umschlag", "الظرف", "The envelope"), I(1, "C"), [
            L("N", "Der Umschlag ist trocken. Nur außen ein paar Tropfen. Er lag nicht lange im Regen.", "الظرف ناشف. بس شوية نقط من برّه. ماقعدش كتير في المطر.", "The envelope is dry. Just a few drops on the outside. It didn't lie in the rain for long."),
        ], fx={"clues": ["envelope_dry"]})),
        quiz("q_als", 0, I(1, "D"), [
            L("NIKA", "Als ich klein war, hat Mama mir jeden Abend eine Durchsage vorgelesen. Statt einer Geschichte.", "لما كنت صغيرة، ماما كانت كل ليلة تقرالي نداء. بدل الحدوتة.", "When I was little, Mum read me an announcement every evening. Instead of a story."),
        ], T("Warum benutzt Nika «als», nicht «wenn»?", "ليه نيكا قالت «als» مش «wenn»؟", "Why does Nika use «als», not «wenn»?"), [
            A("once", "Es geht um eine Zeit in der Vergangenheit (ihre Kindheit).", "عشان بتتكلم عن فترة في الماضي (طفولتها).", "It's about one period in the past (her childhood).", True, T("Richtig: «als» für eine einmalige Zeit oder Situation in der Vergangenheit.", "صح: «als» لوقت أو موقف مرة واحدة في الماضي.", "Right: «als» for a single time or situation in the past.")),
            A("future", "Es geht um die Zukunft.", "عشان بتتكلم عن المستقبل.", "It's about the future.", False, T("«war» ist Vergangenheit.", "«war» ماضي.", "«war» is past.")),
            A("if", "Es ist eine Bedingung, wie «falls».", "عشان ده شرط، زي «لو».", "It's a condition, like «falls».", False, T("Eine Bedingung wäre «wenn». Hier ist es Zeit.", "الشرط يبقى «wenn». هنا وقت.", "A condition would be «wenn». This is time.")),
        ], T("Kindheit = einmal, vorbei.", "الطفولة = مرة، وخلصت.", "Childhood = once, over."),
            T("als vs. wenn", "als مقابل wenn", "als vs. wenn"), "als_wenn",
            fx={"learn": learn(("Als ich klein war, …", "لما كنت صغير، …", "When I was little, …"),)}),
        explore("bench", 1, I(2, "A"), L("N", "Auf der Werkbank legt Mira das Band auf das alte Gerät. Sieh dich um.", "على ترابيزة الشغل ميرا بتحط الشريط على الجهاز القديم. بص حواليك.", "On the workbench Mira puts the tape on the old machine. Look around."), [
            spot("spool", 70, 38, 14, 24, T("Die Spule", "البكرة", "The spool"), I(2, "C"), [
                L("N", "Am Anfang vom Band: weißes Vorlaufband. Leer. Jemand hat das Band neu aufgewickelt.", "في أول الشريط: شريط أبيض فاضي. حد لفّ الشريط من جديد.", "At the start of the tape: white leader tape. Blank. Someone rewound the tape anew."),
            ], fx={"clues": ["new_leader"], "check": {"tape": "done"}, "learn": learn(("die Spule, -n", "البكرة", "spool"),)}),
            spot("mira", 84, 25, 12, 60, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Das Band ist alt, aber der Anfang ist neu. Jemand hat es vorbereitet. Für uns.", "الشريط قديم، بس أوله جديد. حد جهّزه. لينا.", "The tape is old, but the start is new. Someone prepared it. For us."),
            ]),
            spot("scope", 58, 55, 14, 20, T("Das Messgerät", "جهاز القياس", "The meter"), I(2, "D"), [
                L("MIRA", "Das Messgerät zeigt Signal. Da ist etwas drauf. Mehr als zwölf Sekunden.", "جهاز القياس بيوري إشارة. فيه حاجة متسجّلة. أكتر من اتناشر ثانية.", "The meter shows a signal. There's something on it. More than twelve seconds."),
            ]),
        ]),
        shot("slate", 2, I(3, "A"), [
            L("N", "In der Dose liegt noch etwas: eine alte Filmklappe. Nika hält sie unter die Lampe.", "في العلبة فيه حاجة كمان: كلاكيت قديم. نيكا بترفعه تحت اللمبة.", "There's something else in the can: an old clapper slate. Nika holds it under the lamp."),
        ]),
        talk("nikatalk", 2, I(3, "B"), "nika", [
            L("NIKA", "Mit so einer Klappe markiert man den Anfang einer Aufnahme. Man schreibt Datum, Raum, Nummer drauf.", "بالكلاكيت ده بيعلّموا بداية التسجيل. بيكتبوا عليه التاريخ، والأوضة، والرقم.", "With a slate like this you mark the start of a recording. You write the date, room, number on it."),
        ], [
            O("what", "Was steht darauf?", "مكتوب عليه إيه؟", "What does it say?", [
                L("NIKA", "Nichts. Alle Felder sind leer. Aber in der Ecke hat jemand mit dem Fingernagel eine Linie gekratzt: einen Pfeil nach unten.", "ولا حاجة. كل الخانات فاضية. بس في الركن حد خربش بضفره خط: سهم لتحت.", "Nothing. All the fields are blank. But in the corner someone scratched a line with a fingernail: an arrow pointing down."),
            ], fx={"clues": ["arrow_down"]}),
            O("who", "Wer benutzt so etwas heute noch?", "مين لسه بيستخدم حاجة زي دي النهارده؟", "Who still uses something like that today?", [
                L("NIKA", "Niemand. Nur jemand, der damals im Studio gearbeitet hat. Ein Techniker.", "ولا حد. بس حد كان شغال في الستوديو ساعتها. فني.", "Nobody. Only someone who worked in the studio back then. A technician."),
            ], fx={"clues": ["sender_technician"]}),
            O("word", "Was ist eine Klappe?", "يعني إيه كلاكيت؟", "What's a clapper slate?", [
                L("NIKA", "Klapp! Das Geräusch hört man auf dem Band. So weiß man später, wo die Aufnahme beginnt.", "تاك! الصوت ده بيتسمع على الشريط. كده بنعرف بعدين التسجيل بيبدأ منين.", "Clap! You hear the sound on the tape. That way you know later where the recording starts."),
            ], keep=True),
        ]),
        typ("q_rel_acc", 2, I(3, "C"), [
            L("NIKA", "Das ist der Pfeil, den jemand in die Klappe gekratzt hat.", "ده السهم اللي حد خربشه في الكلاكيت.", "That's the arrow that someone scratched into the slate."),
        ], T("Ergänze: «Das ist der Pfeil, … jemand gekratzt hat.»", "كمّل: «Das ist der Pfeil, … jemand gekratzt hat.»", "Complete: «Das ist der Pfeil, … jemand gekratzt hat.»"),
            ["den"],
            T("Richtig: «der Pfeil» ist im Relativsatz Akkusativ (jemand hat ihn gekratzt) → «den».", "صح: «der Pfeil» في جملة الصلة مفعول به (حد خربشه) ← «den».", "Right: «der Pfeil» is accusative in the clause (someone scratched it) → «den»."),
            T("Wer hat gekratzt? «jemand». Der Pfeil ist das Objekt.", "مين خربش؟ «jemand». السهم هو المفعول.", "Who scratched? «jemand». The arrow is the object."),
            T("der → den", "der ← den", "der → den"),
            T("Relativsatz im Akkusativ: den", "جملة الصلة في حالة المفعول: den", "Accusative relative clause: den"), "relative_acc",
            fx={"learn": learn(("der Pfeil, den …", "السهم اللي …", "the arrow that …"),)}),
        shot("nika3", 2, I(3, "D"), [
            L("NIKA", "Ein Pfeil nach unten. Unter der Halle. Gleis Null. Wer das geschickt hat, will, dass wir dorthin gehen.", "سهم لتحت. تحت الصالة. رصيف صفر. اللي بعت ده عايزنا نروح هناك.", "An arrow pointing down. Under the hall. Platform zero. Whoever sent this wants us to go there."),
        ]),
        shot("booth", 3, I(4, "A"), [
            L("N", "In der Kabine setzt Mira die Kopfhörer auf. Nika startet das Band. Die Spulen drehen sich.", "في الكابينة ميرا بتلبس السماعات. نيكا بتشغّل الشريط. البكر بتلف.", "In the booth Mira puts on the headphones. Nika starts the tape. The spools turn."),
        ], hot=spot("meter", 64, 30, 22, 26, T("Die Anzeige", "المؤشر", "The meter"), I(4, "C"), [
            L("N", "Die Nadel springt. Ein Klapp. Dann eine Stimme – klar, nah, ohne Maschine dazwischen.", "الإبرة بتنط. تاك. بعدين صوت – واضح، قريب، من غير ماكينة في النص.", "The needle jumps. A clap. Then a voice – clear, close, no machine in between."),
        ], fx={"clues": ["tape_plays"]})),
        quiz("q_eva", 3, I(4, "B"), [
            L("EVA", "Achtung, Achtung! Bitte nicht einsteigen! Gleis Null ist überflutet. Gehen Sie sofort zurück in die Halle! Ich wiederhole: nicht einsteigen!", "انتباه، انتباه! من فضلكم ماتركبوش! رصيف صفر غرقان. ارجعوا الصالة فورًا! بكرر: ماتركبوش!", "Attention, attention! Please do not board! Platform zero is flooded. Go back to the hall at once! I repeat: do not board!"),
            L("TEL", "Frau Falk! Aufhören! Das ist eine Anweisung!", "يا مدام فالك! بطّلي! ده أمر!", "Mrs Falk! Stop! That's an order!"),
        ], T("Was sagt Eva den Fahrgästen?", "إيفا بتقول إيه للركاب؟", "What does Eva tell the passengers?"), [
            A("back", "Sie sollen nicht einsteigen und in die Halle zurückgehen.", "مايركبوش ويرجعوا الصالة.", "They should not board and go back to the hall.", True, T("Richtig: «Bitte nicht einsteigen! Gehen Sie zurück in die Halle!» – Imperativ mit «Sie».", "صح: «Bitte nicht einsteigen! Gehen Sie zurück in die Halle!» – أمر بـ «Sie».", "Right: «Bitte nicht einsteigen! Gehen Sie zurück in die Halle!» – imperative with «Sie».")),
            A("hurry", "Sie sollen schnell einsteigen, der Zug fährt gleich.", "يركبوا بسرعة، القطر هيقوم دلوقتي.", "They should board quickly, the train is about to leave.", False, T("Das Gegenteil. Eva sagt zweimal «nicht einsteigen».", "العكس. إيفا قالت مرتين «ماتركبوش».", "The opposite. Eva says «nicht einsteigen» twice.")),
            A("wait", "Sie sollen auf Gleis Null warten.", "يستنوا على رصيف صفر.", "They should wait on platform zero.", False, T("Gleis Null ist überflutet. Sie sollen weg.", "رصيف صفر غرقان. لازم يمشوا.", "Platform zero is flooded. They should leave.")),
        ], T("Hör auf «nicht» und «zurück».", "ركّز على «nicht» و«zurück».", "Listen for «nicht» and «zurück»."),
            T("Imperativ mit Sie: Gehen Sie …!", "الأمر بـ Sie: Gehen Sie …!", "Sie imperative: Gehen Sie …!"), "imperative_sie",
            fx={"flags": {"heard_warning": True}, "check": {"listen": "done"}, "learn": learn(("Gehen Sie zurück!", "ارجعوا!", "Go back!"), ("überflutet", "غرقان", "flooded"))}),
        shot("mira4", 3, I(4, "D"), [
            L("N", "Dann ein Schnitt. Stille. Zwanzig Sekunden. Vierzig fehlen noch.", "بعدين قطع. سكوت. عشرين ثانية. لسه ناقص أربعين.", "Then a cut. Silence. Twenty seconds. Forty are still missing."),
            L("MIRA", "Sie hat sie gerettet. Sie hat die Leute gerettet – und jemand hat ihr befohlen, still zu sein.", "هي أنقذتهم. أنقذت الناس – وحد أمرها تسكت.", "She saved them. She saved the people – and someone ordered her to be quiet."),
        ], fx={"rel": {"mira": 2}, "clues": ["twenty_of_sixty"]}),
        shot("archive", 4, I(5, "A"), [
            L("N", "Im Archiv gibt es zu jedem Band eine Karteikarte. Mira sucht die Karte für Band siebzehn.", "في الأرشيف لكل شريط كارت فهرس. ميرا بتدوّر على كارت شريط سبعتاشر.", "In the archive there's an index card for every tape. Mira looks for the card for tape seventeen."),
        ]),
        order("q_copy", 4, I(5, "B"), [
            L("MIRA", "Auf der Karte ist fast alles leer. Nur ganz unten: «Kopie an: Fahrdienstleitung, A. Keller».", "الكارت فاضي تقريبًا. بس تحت خالص: «نسخة إلى: إدارة الحركة، A. Keller».", "Almost everything on the card is blank. Only at the bottom: «Copy to: dispatch, A. Keller»."),
        ], T("Was heißt das? Bau den Satz.", "ده معناه إيه؟ ركّب الجملة.", "What does that mean? Build the sentence."),
            [("copy", "eine Kopie"), ("keller", "Herr Keller"), ("got", "bekam"), ("then", "Damals")], ["then", "got", "keller", "copy"],
            T("Richtig: «Damals bekam Herr Keller eine Kopie.» Präteritum von «bekommen»: bekam.", "صح: «Damals bekam Herr Keller eine Kopie.» الماضي البسيط من «bekommen»: bekam.", "Right: «Damals bekam Herr Keller eine Kopie.» Simple past of «bekommen»: bekam."),
            T("Zeit vorne, dann das Verb, dann das Subjekt.", "الوقت في الأول، بعدين الفعل، بعدين الفاعل.", "Time first, then the verb, then the subject."),
            T("Damals bekam …", "Damals bekam …", "Damals bekam …"),
            T("Präteritum: bekommen → bekam", "الماضي البسيط: bekommen ← bekam", "Simple past: bekommen → bekam"), "bekam",
            fx={"clues": ["copy_keller"]}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Neben der Karte liegt ein roter, leerer Stempelrahmen. Und eine Telefonnummer, mit Bleistift. Vielleicht noch gültig. Vielleicht nicht.", "جنب الكارت فيه إطار ختم أحمر فاضي. ونمرة تليفون بالرصاص. يمكن لسه شغالة. يمكن لأ.", "Next to the card is a red, empty stamp frame. And a phone number in pencil. Maybe still valid. Maybe not."),
        ], [
            {"id": "call", "de": "Die Nummer sofort anrufen", "ar": "أتصل بالنمرة فورًا", "en": "Call the number at once", "fx": {"flags": {"c13_call": True}, "confidence": 2}},
            {"id": "jonas", "de": "Jonas fragen, wer Keller ist", "ar": "أسأل يوناس مين كيلر", "en": "Ask Jonas who Keller is", "fx": {"flags": {"c13_jonas": True}, "rel": {"jonas": 1}}},
            {"id": "copy", "de": "Erst eine Kopie vom Band machen", "ar": "أعمل نسخة من الشريط الأول", "en": "Make a copy of the tape first", "fx": {"flags": {"c13_copy": True}, "clues": ["tape_backup"]}},
        ], "copy"),
        shot("end", 4, I(5, "D"), [
            L("TEL", "Keller. … Wer? … Die Tochter von Eva? … Kommen Sie morgen. Ich bin alt, aber ich erinnere mich an alles.", "كيلر. … مين؟ … بنت إيفا؟ … تعالوا بكرة. أنا عجوز، بس فاكر كل حاجة.", "Keller. … Who? … Eva's daughter? … Come tomorrow. I'm old, but I remember everything.", when={"c13_call": True}),
            L("JONAS", "Armin Keller. Fahrdienstleiter. Seit zehn Jahren in Rente. Er baut Modelleisenbahnen, sagt man.", "أرمين كيلر. مسؤول حركة القطارات. على المعاش من عشر سنين. بيقولوا بيعمل موديلات قطارات.", "Armin Keller. Train dispatcher. Retired for ten years. They say he builds model railways.", when={"c13_jonas": True}),
            L("N", "Die Kopie läuft. Zwanzig Sekunden, jetzt doppelt. Nika steckt sie in ihre Jacke.", "النسخة بتشتغل. عشرين ثانية، دلوقتي متنسخين. نيكا بتحطها في جاكتتها.", "The copy runs. Twenty seconds, now twice. Nika puts it in her jacket.", when={"c13_copy": True}),
            L("MIRA", "A. Keller hat eine Kopie bekommen. Vielleicht hat er die anderen vierzig Sekunden.", "A. Keller أخد نسخة. يمكن معاه الأربعين ثانية التانيين.", "A. Keller got a copy. Maybe he has the other forty seconds."),
        ], fx={"flags": {"hook_c13": True}, "journal": T("Auf Band 17: zwanzig Sekunden. Eva warnt: «Bitte nicht einsteigen! Gleis Null ist überflutet.» Ein Mann befiehlt ihr aufzuhören. Vierzig Sekunden fehlen noch. Eine Kopie ging an den Fahrdienstleiter A. Keller.", "على شريط 17: عشرين ثانية. إيفا بتحذّر: «ماتركبوش! رصيف صفر غرقان.» راجل بيأمرها تبطّل. لسه ناقص أربعين ثانية. نسخة راحت لمسؤول الحركة A. Keller.", "On tape 17: twenty seconds. Eva warns: «Do not board! Platform zero is flooded.» A man orders her to stop. Forty seconds are still missing. A copy went to the dispatcher A. Keller.")}),
    ],
    [("nika", I(1, "D")), ("mira", I(4, "D"))],
    [T("Das Band prüfen", "تفحص الشريط", "Check the tape") | {"id": "tape"}, T("Das Band hören", "تسمع الشريط", "Listen to the tape") | {"id": "listen"}],
    [{"id": "entry", "x": 25, "y": 60, **T("Eingang Archiv", "مدخل الأرشيف", "Archive entrance")}, {"id": "booth", "x": 60, "y": 35, **T("Kabine", "الكابينة", "Booth")}],
    I(5, "A"), I(3, "C"),
    nxt=T("Armin", "أرمين", "Armin"),
)
