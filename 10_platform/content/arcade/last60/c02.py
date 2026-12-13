# THE LAST 60 SECONDS – Chapter 2 «Die Durchsage» (season 1 «Ankunft», A1.2)
# Story (authored here, flagged for review in docs/arcade/last60/STORY.md): the night after chapter 1, an announcement
# names a train that does not exist: «Zug 17 nach Gleis Null». A half-dark board, a staff card under a cleaning cart,
# a gap in the camera binder, an expired archive card, and Nika finds an old symbol on the map wall.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 2
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Durchsage", "النداء", "The Announcement"),
    T("Eine Durchsage nennt einen Zug, den es nicht gibt.", "نداء في السماعات بيقول اسم قطر مش موجود.", "An announcement names a train that does not exist."),
    T("Zahlen, Uhrzeiten, Gleise; um Hilfe bitten", "الأرقام، المواعيد، الأرصفة؛ تطلب مساعدة", "numbers, times, platforms; asking for help"),
    "A1.2", "23:52",
    [T("Die Tafel", "اللوحة", "The board"), T("Gleis 3", "رصيف 3", "Platform 3"), T("Der Sicherheitsraum", "أوضة الأمن", "The security room"),
     T("Die alte Karte", "الكارت القديم", "The old card"), T("Das Zeichen", "العلامة", "The symbol")],
    [
        # ---------- SC01 the board ----------
        shot("board", 0, I(1, "A"), [
            L("N", "Lindenhafen, Hauptbahnhof. Zweiundzwanzig Stunden nach Emil. Es regnet wieder.", "ليندنهافن، المحطة الرئيسية. بعد إميل باتنين وعشرين ساعة. المطر نازل تاني.", "Lindenhafen central station. Twenty-two hours after Emil. It's raining again."),
            L("N", "Du arbeitest heute Nacht wieder mit Mira an der Information.", "إنت شغال الليلة دي تاني مع ميرا في الاستعلامات.", "Tonight you're working with Mira at the information desk again."),
        ], fx={"flags": {"met_mira": True}, "learn": learn(("der Hauptbahnhof", "المحطة الرئيسية", "central station"), ("Es regnet.", "المطر نازل.", "It's raining."))}),
        shot("pa", 0, I(1, "B"), [
            L("N", "Acht Minuten vor Mitternacht. Plötzlich knackt der Lautsprecher.", "قبل نص الليل بتمن دقايق. فجأة السماعة بتطقطق.", "Eight minutes to midnight. Suddenly the loudspeaker crackles."),
            L("PA", "Achtung an Gleis Null. Zug siebzehn fährt um dreiundzwanzig Uhr achtundfünfzig ab.", "انتباه على رصيف صفر. قطر سبعتاشر هيتحرك الساعة إحداشر وتمانية وخمسين.", "Attention at platform zero. Train seventeen departs at eleven fifty-eight p.m."),
            L("MIRA", "Zug siebzehn? Gleis Null? So einen Zug gibt es nicht. Und Gleis Null auch nicht.", "قطر سبعتاشر؟ رصيف صفر؟ مفيش قطر كده. ولا فيه رصيف صفر.", "Train seventeen? Platform zero? There's no such train. And no platform zero either."),
        ], hot=spot("modules", 30, 20, 30, 30, T("Die Tafel", "اللوحة", "The board"), I(1, "C"), [
            L("N", "Ein Teil der Tafel ist hell, ein Teil ist dunkel. Im dunklen Teil stand früher eine Zeile mehr.", "جزء من اللوحة منوّر، وجزء ضلمة. في الجزء الضلمة كان فيه زمان سطر زيادة.", "Part of the board is lit, part is dark. The dark part once had one more line."),
        ], fx={"clues": ["dark_board"]}), fx={"check": {"pa": "done"}, "clues": ["announcement_17"], "learn": learn(("die Durchsage, -n", "النداء في السماعات", "announcement"), ("Achtung!", "انتباه!", "Attention!"), ("abfahren", "يتحرك / يقوم", "to depart"))}),
        quiz("q_pa", 0, I(1, "D"), [
            L("MIRA", "Hast du das gehört? Welches Gleis hat die Stimme gesagt?", "سمعت؟ الصوت قال أنهي رصيف؟", "Did you hear that? Which platform did the voice say?"),
        ], T("Welches Gleis nennt die Durchsage?", "النداء قال أنهي رصيف؟", "Which platform does the announcement name?"), [
            A("g17", "Gleis siebzehn", "رصيف سبعتاشر", "platform seventeen", False, T("Siebzehn ist der Zug, nicht das Gleis: «Zug siebzehn».", "سبعتاشر ده رقم القطر مش الرصيف: «Zug siebzehn».", "Seventeen is the train, not the platform: «Zug siebzehn».")),
            A("g0", "Gleis Null", "رصيف صفر", "platform zero", True, T("Richtig: «Achtung an Gleis Null.» Null = 0.", "صح: «Achtung an Gleis Null.» Null يعني صفر.", "Right: «Achtung an Gleis Null.» Null = 0.")),
            A("g5", "Gleis fünf", "رصيف خمسة", "platform five", False, T("Gleis fünf war gestern, bei Emils Zug. Heute sagt die Stimme «Null».", "رصيف خمسة كان امبارح في قطر إميل. النهارده الصوت قال «Null».", "Platform five was yesterday, with Emil's train. Today the voice says «Null».")),
        ], T("Hör noch einmal: «Achtung an Gleis …»", "اسمع تاني: «Achtung an Gleis …»", "Listen again: «Achtung an Gleis …»"),
            T("Zahlen hören: null, fünf, siebzehn", "سماع الأرقام: صفر، خمسة، سبعتاشر", "Hearing numbers: zero, five, seventeen"), "numbers_listen"),
        # ---------- SC02 platform 3 ----------
        explore("platform", 1, I(2, "A"), L("N", "Ihr lauft zu Gleis drei. Niemand ist da. Nur ein Putzwagen. Sieh dich um.", "بتجروا على رصيف تلاتة. مفيش حد. بس عربية نضافة. بص حواليك.", "You run to platform three. Nobody's there. Just a cleaning cart. Look around."), [
            spot("cart", 2, 58, 20, 28, T("Der Putzwagen", "عربية النضافة", "The cleaning cart"), I(2, "C"), [
                L("N", "Am Wagen hängt ein Schild: «Reinigung, Gleis drei, bis Mitternacht». Aber niemand ist hier.", "على العربية فيه يافطة: «نضافة، رصيف تلاتة، لحد نص الليل». بس مفيش حد هنا.", "A sign hangs on the cart: «Cleaning, platform three, until midnight». But nobody is here."),
            ], fx={"clues": ["empty_cart"], "learn": learn(("die Reinigung", "النضافة", "cleaning"), ("bis Mitternacht", "لحد نص الليل", "until midnight"))}),
            spot("card", 14, 86, 22, 14, T("Unter dem Wagen", "تحت العربية", "Under the cart"), I(2, "D"), [
                L("N", "Mira hebt eine weiße Karte auf. Kein Name. Nur ein Magnetstreifen.", "ميرا بتشيل كارت أبيض من على الأرض. مفيش اسم. بس شريط ممغنط.", "Mira picks up a white card. No name. Just a magnetic strip."),
                L("MIRA", "Eine Dienstkarte. Aber so eine alte habe ich noch nie gesehen.", "كارت شغل. بس عمري ما شفت واحد قديم كده.", "A staff card. But I've never seen such an old one."),
            ], fx={"inv": ["+white_card"], "check": {"card": "done"}, "clues": ["staff_card"], "learn": learn(("die Karte, -n", "الكارت", "card"), ("noch nie", "عمره ما", "never (yet)"))}),
            spot("mira", 22, 28, 16, 50, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Hier war vor fünf Minuten noch jemand. Der Wagen ist noch nass.", "كان فيه حد هنا من خمس دقايق. العربية لسه مبلولة.", "Someone was here five minutes ago. The cart is still wet."),
            ], fx={"learn": learn(("vor fünf Minuten", "من خمس دقايق", "five minutes ago"),)}),
        ]),
        # ---------- SC03 security room ----------
        shot("security", 2, I(3, "A"), [
            L("N", "Im Sicherheitsraum sitzt Jonas Reuter. Er kennt jede Kamera im Bahnhof.", "في أوضة الأمن قاعد يوناس رويتر. هو عارف كل كاميرا في المحطة.", "Jonas Reuter sits in the security room. He knows every camera in the station."),
        ], fx={"flags": {"met_jonas": True}, "learn": learn(("die Kamera, -s", "الكاميرا", "camera"),)}),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Mira. Und der Neue. Was gibt es so spät noch?", "ميرا. والجديد. فيه إيه متأخر كده؟", "Mira. And the new one. What's up so late?"),
        ], [
            O("help", "Entschuldigung, können Sie uns helfen?", "معلش، ممكن تساعدنا؟", "Excuse me, can you help us?", [
                L("JONAS", "Natürlich. Worum geht es?", "طبعًا. الموضوع إيه؟", "Of course. What's it about?"),
                L("MIRA", "Um die Durchsage. Zug siebzehn, Gleis Null. Wir wollen die Kamera von Gleis drei sehen.", "النداء. قطر سبعتاشر، رصيف صفر. عايزين نشوف كاميرا رصيف تلاتة.", "The announcement. Train seventeen, platform zero. We want to see the camera on platform three."),
            ], fx={"rel": {"jonas": 1}, "flags": {"polite_jonas": True}, "check": {"jonas": "done"}, "learn": learn(("Können Sie uns helfen?", "ممكن تساعدنا؟", "Can you help us?"),)}),
            O("order", "Zeigen Sie uns sofort die Kamera!", "ورّينا الكاميرا حالًا!", "Show us the camera right now!", [
                L("JONAS", "Sofort? Ein «bitte» kostet nichts. Na gut. Gleis drei.", "حالًا؟ «لو سمحت» مش هتكلّفك حاجة. ماشي. رصيف تلاتة.", "Right now? A «please» costs nothing. All right. Platform three."),
            ], fx={"rel": {"jonas": -1}, "stress": 1, "check": {"jonas": "done"}, "learn": learn(("bitte", "لو سمحت / من فضلك", "please"),)}),
            O("slow", "Langsamer, bitte. Ich verstehe nicht alles.", "أبطأ شوية لو سمحت. مش فاهم كل حاجة.", "Slower, please. I don't understand everything.", [
                L("JONAS", "Kein Problem. Was. Gibt. Es? Was ist los?", "مفيش مشكلة. فيه. إيه؟ إيه اللي حصل؟", "No problem. What. Is. Up? What's going on?"),
            ], fx={"learn": learn(("Langsamer, bitte.", "أبطأ لو سمحت.", "Slower, please."), ("Was ist los?", "إيه اللي حصل؟", "What's going on?"))}, keep=True),
        ]),
        typ("gap", 2, I(3, "C"), [
            L("JONAS", "Hier sind die Bilder von Gleis drei. Eins pro Minute. Aber schau mal: Ein Bild fehlt.", "دي صور رصيف تلاتة. صورة كل دقيقة. بس بص: فيه صورة ناقصة.", "Here are the pictures from platform three. One per minute. But look: one picture is missing."),
            L("JONAS", "Dreiundzwanzig Uhr vierzig ist da. Dreiundzwanzig Uhr zweiundvierzig ist da. Dazwischen nichts.", "إحداشر وأربعين موجودة. إحداشر واتنين وأربعين موجودة. اللي في النص مفيش.", "Eleven forty is there. Eleven forty-two is there. Nothing in between."),
        ], T("Welche Uhrzeit fehlt? Schreib sie mit Ziffern, zum Beispiel 23:40.", "أنهي ساعة ناقصة؟ اكتبها بالأرقام، زي 23:40.", "Which time is missing? Write it in digits, for example 23:40."),
            ["23:41", "23.41", "2341", "23 41"],
            T("Richtig: 23:40, dann 23:41 – fehlt –, dann 23:42.", "صح: 23:40، بعدين 23:41 – ناقصة –، بعدين 23:42.", "Right: 23:40, then 23:41 – missing –, then 23:42."),
            T("Zähl weiter: vierzig, einundvierzig, zweiundvierzig.", "كمّل عد: أربعين، واحد وأربعين، اتنين وأربعين.", "Keep counting: forty, forty-one, forty-two."),
            T("Die Minute zwischen 23:40 und 23:42.", "الدقيقة اللي بين 23:40 و23:42.", "The minute between 23:40 and 23:42."),
            T("Uhrzeiten: einundvierzig = 41", "المواعيد: einundvierzig = 41", "Times: einundvierzig = 41"), "times_digits",
            fx={"clues": ["camera_gap"], "learn": learn(("fehlen", "يكون ناقص", "to be missing"), ("dazwischen", "في النص / بين الاتنين", "in between"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Eine Minute fehlt. Und genau in dieser Minute war jemand am Putzwagen.", "دقيقة ناقصة. وبالظبط في الدقيقة دي كان فيه حد عند عربية النضافة.", "One minute is missing. And exactly in that minute someone was at the cleaning cart."),
        ]),
        # ---------- SC04 the old card ----------
        shot("reader", 3, I(4, "A"), [
            L("N", "Jonas nimmt die weiße Karte und geht zum Lesegerät an der Archivtür.", "يوناس بياخد الكارت الأبيض ويروح لجهاز القراية اللي على باب الأرشيف.", "Jonas takes the white card and goes to the reader at the archive door."),
        ], hot=spot("slot", 8, 38, 16, 24, T("Das Lesegerät", "جهاز القراية", "The card reader"), I(4, "C"), [
            L("N", "Das Gerät piept zweimal. Auf dem Display: «Karte abgelaufen. Archiv, Ebene minus eins.»", "الجهاز بيصفّر مرتين. على الشاشة: «الكارت منتهي. الأرشيف، الدور تحت الأرض.»", "The reader beeps twice. On the display: «Card expired. Archive, level minus one.»"),
        ], fx={"clues": ["archive_minus1"]})),
        quiz("q_card", 3, I(4, "B"), [
            L("MIRA", "«Karte abgelaufen.» Was heißt das genau?", "«Karte abgelaufen.» يعني إيه بالظبط؟", "«Karte abgelaufen.» What exactly does that mean?"),
        ], T("«Die Karte ist abgelaufen» bedeutet …", "«Die Karte ist abgelaufen» معناها …", "«Die Karte ist abgelaufen» means …"), [
            A("old", "Die Karte gilt nicht mehr.", "الكارت مبقاش شغال.", "The card is no longer valid.", True, T("Richtig: abgelaufen = nicht mehr gültig, wie ein altes Ticket.", "صح: abgelaufen يعني مبقاش ساري، زي تذكرة قديمة.", "Right: abgelaufen = no longer valid, like an old ticket.")),
            A("lost", "Die Karte ist verloren.", "الكارت ضاع.", "The card is lost.", False, T("Verloren heißt «weg». Die Karte ist hier – sie gilt nur nicht mehr.", "Verloren يعني ضاع. الكارت موجود – بس مبقاش ساري.", "Verloren means «gone». The card is here – it just isn't valid any more.")),
            A("run", "Jemand ist mit der Karte gelaufen.", "حد جري بالكارت.", "Someone ran with the card.", False, T("«Laufen» steckt im Wort, aber «ablaufen» bei Karten heißt: Die Zeit ist vorbei.", "الكلمة فيها «laufen»، بس «ablaufen» مع الكروت معناها: المدة خلصت.", "«Laufen» is in the word, but «ablaufen» for cards means: its time is over.")),
        ], T("Denk an ein Ticket von letztem Jahr.", "فكّر في تذكرة من السنة اللي فاتت.", "Think of a ticket from last year."),
            T("abgelaufen = nicht mehr gültig", "abgelaufen = مبقاش ساري", "abgelaufen = no longer valid"), "word_abgelaufen",
            fx={"learn": learn(("abgelaufen", "منتهي / مبقاش ساري", "expired"), ("gültig", "ساري", "valid"))}),
        shot("jonas4", 3, I(4, "D"), [
            L("JONAS", "Ebene minus eins. Da unten war früher das alte Tonarchiv. Diese Karten gibt es seit zwanzig Jahren nicht mehr.", "الدور تحت الأرض. هناك كان زمان أرشيف الصوت القديم. الكروت دي مبقتش موجودة من عشرين سنة.", "Level minus one. The old sound archive used to be down there. These cards haven't existed for twenty years."),
        ], fx={"learn": learn(("seit zwanzig Jahren", "من عشرين سنة", "for twenty years"),)}),
        # ---------- SC05 the symbol ----------
        shot("mapwall", 4, I(5, "A"), [
            L("N", "In der Halle wartet Nika, Miras Schwester. Sie macht den Ton für die Durchsagen.", "في الصالة مستنية نيكا، أخت ميرا. هي اللي بتظبط الصوت بتاع النداءات.", "Nika, Mira's sister, is waiting in the hall. She does the sound for the announcements."),
            L("NIKA", "Die Durchsage kam nicht von meinem Pult. Ich schwöre es.", "النداء ماجاش من الجهاز بتاعي. أحلف لك.", "The announcement didn't come from my desk. I swear."),
        ], fx={"flags": {"met_nika": True}, "rel": {"nika": 1}}),
        order("q_sign", 4, I(5, "B"), [
            L("NIKA", "Schau mal hier, auf dem alten Plan. Dieses Zeichen kenne ich nicht.", "بص هنا، على الخريطة القديمة. العلامة دي مش عارفاها.", "Look here, on the old map. I don't know this symbol."),
        ], T("Frag Nika, ob sie das Zeichen kennt. Bau die Frage.", "اسأل نيكا إذا كانت تعرف العلامة. ركّب السؤال.", "Ask Nika whether she knows the symbol. Build the question."),
            [("z", "Zeichen?"), ("k", "Kennst"), ("d", "dieses"), ("du", "du")], ["k", "du", "d", "z"],
            T("Richtig: «Kennst du dieses Zeichen?» Bei Ja-Nein-Fragen steht das Verb vorne.", "صح: «Kennst du dieses Zeichen?» في أسئلة أيوه/لأ الفعل بييجي الأول.", "Right: «Kennst du dieses Zeichen?» In yes/no questions the verb comes first."),
            T("Bei einer Ja-Nein-Frage beginnt der Satz mit dem Verb.", "في سؤال أيوه/لأ الجملة بتبدأ بالفعل.", "A yes/no question starts with the verb."),
            T("Das Verb ist «kennst».", "الفعل هو «kennst».", "The verb is «kennst»."),
            T("Ja-Nein-Frage: Verb zuerst", "سؤال أيوه/لأ: الفعل الأول", "Yes/no question: verb first"), "question_verb_first",
            fx={"clues": ["old_symbol"], "check": {"sign": "done"}, "learn": learn(("Kennst du …?", "تعرف …؟", "Do you know …?"), ("das Zeichen, -", "العلامة", "symbol, sign"))}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Da knackt der Lautsprecher wieder. Dieselbe Stimme. Du hast sechzig Sekunden.", "السماعة بتطقطق تاني. نفس الصوت. قدامك ستين ثانية.", "The loudspeaker crackles again. The same voice. You have sixty seconds."),
            L("PA", "Achtung an Gleis Null. Zug siebzehn. Bitte nicht …", "انتباه على رصيف صفر. قطر سبعتاشر. من فضلكم متـ …", "Attention at platform zero. Train seventeen. Please do not …"),
        ], [
            {"id": "map", "de": "Zum Zeichen auf dem Plan laufen", "ar": "أجري للعلامة اللي على الخريطة", "en": "Run to the symbol on the map", "fx": {"flags": {"c02_map": True}, "clues": ["speaker_behind_map"]}},
            {"id": "camera", "de": "Jonas anrufen: Er soll die Kamera beobachten", "ar": "أكلّم يوناس: يراقب الكاميرا", "en": "Call Jonas: he should watch the camera", "fx": {"flags": {"c02_camera": True}, "rel": {"jonas": 1}}},
            {"id": "record", "de": "Nika nimmt die Stimme mit dem Handy auf", "ar": "نيكا تسجّل الصوت بالموبايل", "en": "Nika records the voice on her phone", "fx": {"flags": {"c02_record": True}, "rel": {"nika": 1}, "clues": ["recording"]}},
        ], "record"),
        shot("end", 4, I(5, "D"), [
            L("N", "Hinter dem alten Plan ist ein kleines Gitter. Die Stimme kommt aus der Wand.", "ورا الخريطة القديمة فيه شبكة صغيرة. الصوت جاي من الحيطة.", "Behind the old map there's a small grille. The voice comes from the wall.", when={"c02_map": True}),
            L("N", "Jonas sieht Gleis drei auf dem Bildschirm. Niemand ist da. Gar niemand.", "يوناس شايف رصيف تلاتة على الشاشة. مفيش حد. ولا حد خالص.", "Jonas watches platform three on the screen. Nobody's there. Nobody at all.", when={"c02_camera": True}),
            L("N", "Nika hält das Handy hoch. Die Aufnahme läuft. Zwölf Sekunden, dann Stille.", "نيكا رافعة الموبايل. التسجيل شغال. اتناشر ثانية، وبعدين سكوت.", "Nika holds up her phone. The recording runs. Twelve seconds, then silence.", when={"c02_record": True}),
            L("NIKA", "Das ist keine Stimme von heute. Das ist ein altes Band. Und der Satz hört mitten im Wort auf.", "ده مش صوت من النهارده. ده شريط قديم. والجملة بتقف في نص الكلمة.", "That's not a voice from today. That's an old tape. And the sentence stops in the middle of a word."),
        ], fx={"flags": {"hook_c02": True}, "journal": T("Zug 17, Gleis Null: eine alte Aufnahme spielt nachts im Bahnhof. Eine Minute fehlt auf der Kamera, eine alte Archivkarte lag unter dem Putzwagen.", "قطر 17، رصيف صفر: تسجيل قديم بيشتغل بالليل في المحطة. دقيقة ناقصة في الكاميرا، وكارت أرشيف قديم كان تحت عربية النضافة.", "Train 17, platform zero: an old recording plays at night in the station. One minute is missing on the camera; an old archive card lay under the cleaning cart.")}),
    ],
    [("mira", I(1, "D")), ("jonas", I(4, "D")), ("nika", I(5, "D"))],
    [T("Die Durchsage hören", "تسمع النداء", "Hear the announcement") | {"id": "pa"}, T("Die Karte finden", "تلاقي الكارت", "Find the card") | {"id": "card"},
     T("Jonas fragen", "تسأل يوناس", "Ask Jonas") | {"id": "jonas"}, T("Das Zeichen finden", "تلاقي العلامة", "Find the symbol") | {"id": "sign"}],
    [{"id": "info", "x": 30, "y": 40, **T("Information", "الاستعلامات", "Information desk")}, {"id": "g3", "x": 60, "y": 55, **T("Gleis 3", "رصيف 3", "Platform 3")},
     {"id": "house", "x": 45, "y": 70, **T("Halle mit Plan", "الصالة والخريطة", "Hall with map")}],
    I(5, "A"), I(1, "C"),
    items={"white_card": T("Eine alte weiße Dienstkarte, ohne Namen", "كارت شغل أبيض قديم، من غير اسم", "An old white staff card, no name") | {"img": I(4, "C")}},
    nxt=T("Die Stimme", "الصوت", "The Voice"),
)
