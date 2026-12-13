# THE LAST 60 SECONDS – Chapter 8 «Der Umschlag» (season 2 «Stadt in Gefahr», A2.1)
# A sealed envelope without a sender at the information desk: a transparent overlay. Laid over the old plan, its
# border is shifted – the building line was moved. Jonas's register stamp prints nothing. In the card index the
# drawer for 1990–2006 is empty except for one blank card.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 8
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Umschlag", "الظرف", "The Envelope"),
    T("Jemand schickt Mira eine Folie – ohne Absender.", "حد بيبعت لميرا شفافية – من غير اسم الراسل.", "Someone sends Mira a transparent sheet – with no sender."),
    T("weil, Komparativ, Post-Wörter", "weil، المقارنة، كلمات البريد", "weil, comparatives, post words"),
    "A2.1", "21:35",
    [T("Die Information", "الاستعلامات", "The information desk"), T("Die Folie", "الشفافية", "The overlay"), T("Die Legende", "مفتاح الخريطة", "The legend"),
     T("Der Stempel", "الختم", "The stamp"), T("Die leere Schublade", "الدرج الفاضي", "The empty drawer")],
    [
        shot("desk", 0, I(1, "A"), [
            L("N", "Fünf nach halb zehn, an der Information. Auf Miras Platz liegt ein dicker Umschlag. Zugeklebt.", "تسعة وخمسة وتلاتين، في الاستعلامات. على مكان ميرا فيه ظرف تخين. مقفول بالصمغ.", "Twenty-five to ten, at the information desk. A thick envelope lies at Mira's place. Sealed."),
        ]),
        shot("open", 0, I(1, "B"), [
            L("MIRA", "Für mich? Hier steht nur «Mira». Keine Adresse, keine Briefmarke.", "ليا أنا؟ مكتوب بس «ميرا». مفيش عنوان، مفيش طابع.", "For me? It only says «Mira». No address, no stamp."),
        ], hot=spot("seal", 40, 56, 24, 26, T("Der Umschlag", "الظرف", "The envelope"), I(1, "C"), [
            L("N", "Auf der Rückseite ist ein Stempelfeld – aber der Stempel ist leer. Jemand hat den Umschlag selbst gebracht.", "على الضهر فيه مكان للختم – بس الختم فاضي. حد جاب الظرف بنفسه.", "On the back there's a stamp field – but the stamp is blank. Someone brought the envelope in person."),
        ], fx={"clues": ["hand_delivered"]})),
        quiz("q_sender", 0, I(1, "D"), [
            L("MIRA", "Ich weiß nicht, von wem das ist. Das macht mir Angst.", "معرفش ده من مين. ده بيخوّفني.", "I don't know who it's from. That scares me."),
        ], T("Was fehlt auf dem Umschlag?", "إيه الناقص على الظرف؟", "What is missing on the envelope?"), [
            A("sender", "der Absender", "اسم الراسل", "the sender", True, T("Richtig: Der Absender ist die Person, die den Brief schickt. Er fehlt.", "صح: الراسل هو اللي بيبعت الجواب. ومش مكتوب.", "Right: the sender is the person who sends the letter. It's missing.")),
            A("receiver", "der Empfänger", "اسم المستلم", "the recipient", False, T("Der Empfänger ist da: «Mira».", "المستلم موجود: «ميرا».", "The recipient is there: «Mira».")),
            A("content", "der Inhalt", "اللي جوه", "the contents", False, T("Im Umschlag ist etwas – er ist dick.", "الظرف جواه حاجة – ده تخين.", "There's something in the envelope – it's thick.")),
        ], T("Wer hat den Brief geschickt?", "مين بعت الجواب؟", "Who sent the letter?"),
            T("Post: Absender, Empfänger, Briefmarke", "البريد: الراسل، المستلم، الطابع", "Post: sender, recipient, stamp"), "post_words",
            fx={"learn": learn(("der Absender", "الراسل", "sender"), ("der Empfänger", "المستلم", "recipient"))}),
        explore("light", 1, I(2, "A"), L("N", "Im Umschlag: eine durchsichtige Folie mit Linien. Ihr legt sie im Planarchiv über den alten Plan. Sieh dich um.", "في الظرف: شفافية عليها خطوط. بتحطوها في أرشيف الخرايط فوق الخريطة القديمة. بص حواليك.", "In the envelope: a transparent sheet with lines. In the plan archive you lay it over the old plan. Look around."), [
            spot("overlay", 42, 58, 26, 18, T("Die Folie", "الشفافية", "The overlay"), I(2, "C"), [
                L("N", "Die Linien der Folie passen fast – aber die Grenze liegt zwei Meter weiter links. Genau über der Treppe.", "خطوط الشفافية راكبة تقريبًا – بس الحد متزحزح مترين لشمال. بالظبط فوق السلم.", "The overlay's lines almost fit – but the boundary is two metres further left. Exactly over the stairs."),
            ], fx={"clues": ["boundary_moved"], "check": {"overlay": "done"}, "learn": learn(("die Grenze, -n", "الحد", "boundary"), ("weiter links", "على شمال أكتر", "further left"))}),
            spot("pair", 46, 20, 12, 36, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Schieb sie ein bisschen nach rechts, Nika. Stopp. Siehst du? Jetzt passt alles.", "زقّيها شوية لليمين يا نيكا. خلاص. شايفة؟ دلوقتي كله راكب.", "Push it a little to the right, Nika. Stop. See? Now everything fits."),
            ], fx={"learn": learn(("nach rechts", "لليمين", "to the right"),)}),
            spot("nika", 34, 20, 10, 36, T("Nika", "نيكا", "Nika"), I(2, "D"), [
                L("NIKA", "Jemand hat die Grenze verschoben. Auf dem Papier gehört die Treppe jetzt zum Nachbarhaus.", "حد زحزح الحد. على الورق السلم دلوقتي تبع البيت اللي جنبنا.", "Someone moved the boundary. On paper the stairs now belong to the building next door."),
            ], fx={"clues": ["stairs_neighbour"]}),
        ]),
        shot("legend", 2, I(3, "A"), [
            L("N", "Am Rand vom Plan gibt es eine Legende. Farbige Felder erklären, was die Flächen bedeuten.", "على طرف الخريطة فيه مفتاح. مربعات ملوّنة بتشرح معنى المساحات.", "At the edge of the plan there's a legend. Coloured boxes explain what the areas mean."),
        ]),
        talk("miratalk", 2, I(3, "B"), "mira", [
            L("MIRA", "Mit der Lupe sieht man es besser. Zwei Farben. Eine für «Bahnhof», eine für «gesperrt».", "بالعدسة باين أحسن. لونين. واحد لـ «المحطة»، وواحد لـ «مقفول».", "With the magnifier you can see it better. Two colours. One for «station», one for «closed»."),
        ], [
            O("closed", "Welche Fläche ist gesperrt?", "أنهي مساحة مقفولة؟", "Which area is closed?", [
                L("MIRA", "Auf dem neuen Plan: Gleis Null. Auf dem alten Plan: nichts. Es war offen.", "في الخريطة الجديدة: رصيف صفر. في القديمة: ولا حاجة. كان مفتوح.", "On the new plan: platform zero. On the old plan: nothing. It was open."),
            ], fx={"clues": ["closed_on_new_plan"]}),
            O("since", "Seit wann ist es gesperrt?", "مقفول من إمتى؟", "Since when has it been closed?", [
                L("MIRA", "Seit dem neuen Plan. Seit zweitausendsechs. Ein Jahr nach der Nacht mit Zug siebzehn.", "من ساعة الخريطة الجديدة. من ألفين وستة. بعد ليلة قطر سبعتاشر بسنة.", "Since the new plan. Since 2006. One year after the night of train seventeen."),
            ], fx={"clues": ["closed_2006"], "learn": learn(("Seit wann?", "من إمتى؟", "Since when?"),)}),
            O("word", "Was heißt «gesperrt»?", "يعني إيه «gesperrt»؟", "What does «gesperrt» mean?", [
                L("MIRA", "Gesperrt heißt: Man darf nicht hinein. Zu. Verboten.", "gesperrt يعني: ممنوع الدخول. مقفول. ممنوع.", "Gesperrt means: you're not allowed in. Closed. Forbidden."),
            ], fx={"learn": learn(("gesperrt", "مقفول / ممنوع الدخول", "closed off"),)}, keep=True),
        ]),
        typ("q_smaller", 2, I(3, "C"), [
            L("MIRA", "Auf dem alten Plan ist der Raum bei der Treppe zwanzig Meter lang. Auf dem neuen nur zwölf.", "في الخريطة القديمة الأوضة اللي جنب السلم طولها عشرين متر. في الجديدة اتناشر بس.", "On the old plan the room by the stairs is twenty metres long. On the new one only twelve."),
        ], T("Ergänze: «Auf dem neuen Plan ist der Raum … als auf dem alten.»", "كمّل: «Auf dem neuen Plan ist der Raum … als auf dem alten.»", "Complete: «Auf dem neuen Plan ist der Raum … als auf dem alten.»"),
            ["kleiner", "kürzer", "kuerzer"],
            T("Richtig: klein → kleiner (oder kurz → kürzer). Zwölf ist weniger als zwanzig.", "صح: klein ← kleiner (أو kurz ← kürzer). اتناشر أقل من عشرين.", "Right: klein → kleiner (or kurz → kürzer). Twelve is less than twenty."),
            T("Zwölf Meter oder zwanzig Meter: Was ist kleiner?", "اتناشر متر ولا عشرين متر: أنهي أصغر؟", "Twelve metres or twenty metres: which is smaller?"),
            T("klein + er", "klein + er", "klein + er"),
            T("Komparativ: klein → kleiner", "المقارنة: klein ← kleiner", "Comparative: klein → kleiner"), "comparative",
            fx={"learn": learn(("kleiner als", "أصغر من", "smaller than"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Acht Meter. Acht Meter sind vom Plan verschwunden. Genau dort, wo die Treppe zu Gleis Null war.", "تمن متر. تمن متر اختفوا من الخريطة. بالظبط مكان السلم اللي بينزل لرصيف صفر.", "Eight metres. Eight metres have disappeared from the plan. Exactly where the stairs to platform zero were."),
        ]),
        shot("stamp", 3, I(4, "A"), [
            L("N", "Jonas holt das Register vom Planarchiv. Jeder neue Plan bekommt dort einen Stempel.", "يوناس بيجيب سجل أرشيف الخرايط. كل خريطة جديدة بتاخد ختم هناك.", "Jonas fetches the plan archive's register. Every new plan gets a stamp there."),
        ], hot=spot("ink", 44, 58, 22, 24, T("Der Abdruck", "البصمة", "The print"), I(4, "C"), [
            L("N", "Jonas stempelt zur Probe. Auf dem Papier: ein leeres Rechteck. Keine Schrift, kein Datum.", "يوناس بيختم كتجربة. على الورقة: مستطيل فاضي. مفيش كتابة، مفيش تاريخ.", "Jonas stamps as a test. On the paper: an empty rectangle. No writing, no date."),
        ], fx={"clues": ["blank_stamp"]})),
        quiz("q_weil", 3, I(4, "B"), [
            L("JONAS", "Der Stempel druckt nichts, weil die Gummiplatte fehlt. Jemand hat sie herausgenommen.", "الختم مش بيطبع حاجة، عشان لوح الكاوتش ناقص. حد شاله.", "The stamp prints nothing because the rubber plate is missing. Someone took it out."),
        ], T("Warum druckt der Stempel nichts?", "ليه الختم مش بيطبع حاجة؟", "Why does the stamp print nothing?"), [
            A("plate", "Weil die Gummiplatte fehlt.", "عشان لوح الكاوتش ناقص.", "Because the rubber plate is missing.", True, T("Richtig. Nach «weil» steht das Verb am Ende: «weil die Gummiplatte fehlt».", "صح. بعد «weil» الفعل بييجي في الآخر: «weil die Gummiplatte fehlt».", "Right. After «weil» the verb goes at the end: «weil die Gummiplatte fehlt».")),
            A("ink", "Weil die Farbe alt ist.", "عشان الحبر قديم.", "Because the ink is old.", False, T("Das sagt Jonas nicht. Hör auf das Wort nach «weil».", "يوناس ماقالش كده. ركّز على الكلام اللي بعد «weil».", "Jonas doesn't say that. Listen to what comes after «weil».")),
            A("broken", "Weil der Stempel kaputt ist.", "عشان الختم بايظ.", "Because the stamp is broken.", False, T("Er ist nicht kaputt – ein Teil wurde herausgenommen.", "مش بايظ – فيه جزء اتشال منه.", "It's not broken – a part was taken out.")),
        ], T("Jonas sagt den Grund mit «weil».", "يوناس بيقول السبب بـ «weil».", "Jonas gives the reason with «weil»."),
            T("weil: Verb am Ende", "weil: الفعل في الآخر", "weil: verb at the end"), "weil",
            fx={"check": {"stamp": "done"}, "learn": learn(("weil …", "عشان …", "because …"),)}),
        shot("jonas4", 3, I(4, "D"), [
            L("JONAS", "Ohne Gummiplatte kann niemand prüfen, wer den neuen Plan freigegeben hat. Clever. Und traurig.", "من غير لوح الكاوتش محدش يقدر يعرف مين وافق على الخريطة الجديدة. ذكي. وحزين.", "Without the rubber plate nobody can check who approved the new plan. Clever. And sad."),
        ], fx={"rel": {"jonas": 1}}),
        shot("drawer", 4, I(5, "A"), [
            L("N", "Mira öffnet die Schublade für die Jahre neunzehnhundertneunzig bis zweitausendsechs. Sie ist leer. Fast.", "ميرا بتفتح الدرج بتاع سنين تسعين لألفين وستة. فاضي. تقريبًا.", "Mira opens the drawer for the years 1990 to 2006. It's empty. Almost."),
        ]),
        order("q_why", 4, I(5, "B"), [
            L("MIRA", "Nur eine Karte. Ohne Text. Die anderen sind weg.", "كارت واحد بس. من غير كلام. الباقي اختفى.", "Only one card. No text. The others are gone."),
        ], T("Erkläre Nika, warum die Karten fehlen. Bau den Nebensatz.", "اشرح لنيكا ليه الكروت ناقصة. ركّب الجملة.", "Explain to Nika why the cards are missing. Build the clause."),
            [("taken", "genommen"), ("has", "hat."), ("someone", "jemand"), ("because", "…, weil"), ("them", "sie")], ["because", "someone", "them", "taken", "has"],
            T("Richtig: «…, weil jemand sie genommen hat.» Im weil-Satz: Partizip, dann das Verb ganz am Ende.", "صح: «…, weil jemand sie genommen hat.» في جملة weil: التصريف، وبعدين الفعل في الآخر خالص.", "Right: «…, weil jemand sie genommen hat.» In a weil clause: participle, then the verb right at the end."),
            T("Nach «weil»: Subjekt, Objekt … Verb am Ende.", "بعد «weil»: الفاعل، المفعول … الفعل في الآخر.", "After «weil»: subject, object … verb at the end."),
            T("Das letzte Wort ist «hat».", "آخر كلمة «hat».", "The last word is «hat»."),
            T("weil + Perfekt: … genommen hat", "weil + الماضي التام: … genommen hat", "weil + perfect: … genommen hat"), "weil_perfect",
            fx={"clues": ["cards_taken"]}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Unter der leeren Karte: ein Staubrand. Hier lag lange ein kleiner, rechteckiger Gegenstand. Am Ende vom Gang geht das Licht aus.", "تحت الكارت الفاضي: علامة تراب. هنا كان فيه حاجة صغيرة مستطيلة من زمان. في آخر الممر النور بيطفي.", "Under the blank card: a dust outline. A small rectangular object lay here for a long time. At the end of the corridor the light goes out."),
        ], [
            {"id": "measure", "de": "Den Staubrand messen", "ar": "أقيس علامة التراب", "en": "Measure the dust outline", "fx": {"flags": {"c08_measure": True}, "clues": ["cassette_size"]}},
            {"id": "light", "de": "Zum Licht laufen", "ar": "أجري ناحية النور", "en": "Run to the light", "fx": {"flags": {"c08_light": True}, "stress": 2}},
            {"id": "stay", "de": "Bei Mira bleiben", "ar": "أفضل جنب ميرا", "en": "Stay with Mira", "fx": {"flags": {"c08_stay": True}, "rel": {"mira": 1}}},
        ], "stay"),
        shot("end", 4, I(5, "D"), [
            L("N", "Zehn mal sieben Zentimeter. Genau so groß wie eine Kassette.", "عشرة في سبعة سنتي. نفس مقاس الكاسيت بالظبط.", "Ten by seven centimetres. Exactly the size of a cassette.", when={"c08_measure": True}),
            L("N", "Am Schalter ist niemand. Aber die Tür zum Treppenhaus schwingt noch.", "عند مفتاح النور مفيش حد. بس باب السلم لسه بيتهز.", "There's nobody at the switch. But the stairwell door is still swinging.", when={"c08_light": True}),
            L("N", "Im Dunkeln hörst du Miras Atem. Ruhig. Sie hat keine Angst mehr. Sie ist wütend.", "في الضلمة سامع نفَس ميرا. هادي. مبقتش خايفة. هي متضايقة.", "In the dark you hear Mira breathing. Calm. She isn't scared any more. She's angry.", when={"c08_stay": True}),
            L("MIRA", "Hier lag Mamas Kassette. Und wer sie genommen hat, schickt mir jetzt Briefe.", "هنا كان كاسيت ماما. واللي خده بيبعتلي جوابات دلوقتي.", "Mum's cassette lay here. And whoever took it is now sending me letters."),
        ], fx={"flags": {"hook_c08": True}, "journal": T("Ein Umschlag ohne Absender: eine Folie. Die Grenze im neuen Plan wurde um acht Meter verschoben – über der Treppe zu Gleis Null. Der Register-Stempel hat keine Gummiplatte mehr. In der Kartei lag eine Kassette.", "ظرف من غير راسل: شفافية. الحد في الخريطة الجديدة اتزحزح تمن متر – فوق سلم رصيف صفر. ختم السجل مفيهوش لوح الكاوتش. في الفهرس كان فيه كاسيت.", "An envelope without a sender: an overlay. The boundary in the new plan was moved by eight metres – over the stairs to platform zero. The register stamp has no rubber plate any more. A cassette lay in the card index.")}),
    ],
    [("mira", I(1, "D")), ("nika", I(2, "D")), ("jonas", I(4, "D"))],
    [T("Die Folie auflegen", "تحط الشفافية", "Lay down the overlay") | {"id": "overlay"}, T("Den Stempel prüfen", "تشوف الختم", "Check the stamp") | {"id": "stamp"}],
    [{"id": "info", "x": 25, "y": 45, **T("Information", "الاستعلامات", "Information desk")}, {"id": "archive", "x": 60, "y": 40, **T("Planarchiv", "أرشيف الخرايط", "Plan archive")}],
    I(2, "A"), I(3, "C"),
    nxt=T("Wasser", "ميّه", "Water"),
)
