# BUILD YOUR GERMAN LIFE – Season 2, Episode 2 "The Market List" (Die Einkaufsliste)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s02e02/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Shop within a simulated budget"; focus "quantities, prices, substitutions"; hook "A receipt
# has an unusual timestamp". Characters as in CHARACTER_BIBLE.csv: Lina Weber, Amira Haddad (asking for help is not
# failure), Sofia Keller (café owner; learns to protect work-life boundaries, first appearance), Jonas Richter.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the Saturday market,
# the shared dinner for six, the 20 Taler from the flat-share kitty and every price (all fictional), Sofia's free
# afternoon, the two breads, the cheese that costs more than planned and the receipt time 3:00 a.m.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S02_E02_"
EP = {
    "id": "s02e02", "season": 2, "episode": 2, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Die Einkaufsliste", "ar": "ليستة السوق", "en": "The Market List"},
    "season_title": {"de": "Die Stadt hat einen Rhythmus", "ar": "المدينة ليها إيقاع", "en": "The City Has a Rhythm"},
    "premise": {"de": "Einkaufen für sechs Personen – mit genau zwanzig Talern aus der WG-Kasse.", "ar": "تشتري أكل لستة أشخاص – بعشرين تالر بالظبط من فلوس الشقة.", "en": "Shopping for six people – with exactly twenty Taler from the flat-share kitty."},
    "focus": {"de": "Mengen, Preise, etwas ersetzen", "ar": "الكميات، الأسعار، البدائل", "en": "quantities, prices, substitutions"},
    "next": {"id": "s02e03", "de": "Ein Termin, der zählt", "ar": "ميعاد لازم تلحقه", "en": "An Appointment to Keep"},
    # used only if the player has no saved life yet (normally the life of S02E01 continues)
    "start": {"day": 13, "block": 0, "money": 35000, "energy": 64, "stress": 34, "confidence": 42, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the tomato seller adds a free bunch of basil
    "events": [{"id": "basil", "p": 0.5}],
    "focal": {"ACT_01": (65, 35), "ACT_02": (40, 35), "ACT_03": (45, 35), "CHAR_01": (55, 25), "CHAR_02": (40, 35), "CHAR_03": (25, 30),
              "CHAR_04": (65, 35), "CINE_01": (40, 50), "CINE_02": (40, 40), "ENV_01": (50, 55), "ENV_02": (50, 65), "ENV_03": (55, 55),
              "ENV_04": (40, 55), "ENV_05": (45, 55), "PROP_01": (50, 50), "PROP_02": (50, 70), "PROP_03": (30, 60), "PROP_04": (55, 65)},
    "items": {
        "groceries": {"de": "Einkauf für sechs", "ar": "طلبات لستة أشخاص", "en": "Shopping for six", "img": A + "PROP_03"},
        "receipt": {"de": "Bon mit seltsamer Uhrzeit", "ar": "إيصال عليه ساعة غريبة", "en": "Receipt with a strange time", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "amira", "img": A + "CHAR_02", "name": "Amira Haddad", "de": "Aus deinem Deutschkurs", "ar": "معاك في كورس الألماني", "en": "From your German course"},
        {"id": "sofia", "img": A + "CHAR_03", "name": "Sofia Keller", "de": "Hat ein kleines Café am Markt", "ar": "عندها كافيه صغير جنب السوق", "en": "Runs a small café by the market"},
        {"id": "jonas", "img": A + "CHAR_04", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
    ],
    "checklist": [
        {"id": "list", "de": "Alles von der Liste einkaufen", "ar": "تشتري كل اللي في الليستة", "en": "Buy everything on the list"},
        {"id": "budget", "de": "Im Budget bleiben: 20 Taler", "ar": "ما تعدّيش الميزانية: ٢٠ تالر", "en": "Stay within budget: 20 Taler"},
        {"id": "bon", "de": "Den Bon prüfen", "ar": "تراجع الإيصال", "en": "Check the receipt"},
    ],
    "map": {"img": A + "ENV_04", "places": [
        {"id": "veg", "x": 30, "y": 60, "de": "Gemüsestände", "ar": "فرش الخضار", "en": "Vegetable stalls"},
        {"id": "cafe", "x": 70, "y": 45, "de": "Café Keller", "ar": "كافيه كيلر", "en": "Café Keller"},
        {"id": "cheese", "x": 52, "y": 70, "de": "Käsestand", "ar": "فرشة الجبنة", "en": "Cheese stall"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Beträge und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S02E02_SC01", "de": "Samstagsmarkt", "ar": "سوق السبت", "en": "Saturday market"},
        {"id": "S02E02_SC02", "de": "Zwischen den Ständen", "ar": "بين الفرش", "en": "Between the stalls"},
        {"id": "S02E02_SC03", "de": "Wie viel, bitte?", "ar": "بكام لو سمحت؟", "en": "How much, please?"},
        {"id": "S02E02_SC04", "de": "Der teure Käse", "ar": "الجبنة الغالية", "en": "The expensive cheese"},
        {"id": "S02E02_SC05", "de": "Drei Uhr nachts", "ar": "تلاتة الفجر", "en": "Three in the morning"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "early", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Samstag, sieben Uhr. Auf dem Marktplatz werden die Stände aufgebaut. Kisten, Planen, der Geruch von Kaffee.", "السبت، الساعة سبعة. في ميدان السوق الفرش بتتجهز. صناديق، ومشمعات، وريحة قهوة.", "Saturday, seven o'clock. On the market square the stalls are being set up. Crates, tarpaulins, the smell of coffee."),
        ], "hot": {"id": "crates", "x": 70, "y": 66, "w": 26, "h": 26, "de": "Die Kisten", "ar": "الصناديق", "en": "The crates",
                   "lines": [L("N", "Holzkisten voller Kartoffeln. Ein Mann stapelt sie schnell und pfeift dabei.", "صناديق خشب مليانة بطاطس. راجل بيرصّها بسرعة وهو بيصفّر.", "Wooden crates full of potatoes. A man stacks them quickly, whistling.")],
                   "fx": {"learn": [{"de": "die Kiste, -n", "ar": "الصندوق", "en": "crate, box"}, {"de": "die Kartoffel, -n", "ar": "البطاطس", "en": "potato"}]}},
         "fx": {"learn": [{"de": "der Wochenmarkt", "ar": "السوق الأسبوعي", "en": "weekly market"}, {"de": "der Stand, -¨e", "ar": "الفرشة / الكشك", "en": "stall"}]}},
        {"id": "arrive", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Zwei Stunden später ist der Platz voll. Lina geht vor, mit ihrer Stofftasche.", "بعد ساعتين الميدان اتملى. لينا ماشية قدام، بشنطتها القماش.", "Two hours later the square is full. Lina walks ahead with her cloth bag."),
            L("LINA", "Heute Abend kochen wir alle zusammen. Und wir haben genau zwanzig Taler aus der WG-Kasse.", "النهارده بالليل هنطبخ كلنا سوا. ومعانا عشرين تالر بالظبط من فلوس الشقة.", "Tonight we're all cooking together. And we have exactly twenty Taler from the flat-share kitty."),
        ], "fx": {"check": {"list": "open", "budget": "open"}, "learn": [{"de": "die WG-Kasse", "ar": "فلوس الشقة المشتركة", "en": "flat-share kitty"}, {"de": "genau", "ar": "بالظبط", "en": "exactly"}]}},
        {"id": "kitty", "scene": 0, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Umschlag: zwanzig Taler, viele Münzen. Daneben ein Zettel für die Bons. Mehr Geld gibt es nicht.", "في الظرف: عشرين تالر، فكة كتير. وجنبه ورقة للإيصالات. مفيش فلوس تانية.", "In the envelope: twenty Taler, lots of coins. Next to it a sheet for the receipts. There's no more money."),
        ], "fx": {"learn": [{"de": "die Münze, -n", "ar": "العملة المعدنية", "en": "coin"}, {"de": "der Bon, -s", "ar": "الإيصال", "en": "receipt"}]}},
        {"id": "linatalk", "scene": 0, "kind": "talk", "img": A + "CHAR_01", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Auf der Liste: Tomaten, Zucchini, Zwiebeln, Brot und Käse. Für sechs Personen. Wie viel brauchen wir?", "في الليستة: طماطم، وكوسة، وبصل، وعيش، وجبنة. لستة أشخاص. محتاجين قد إيه؟", "On the list: tomatoes, courgettes, onions, bread and cheese. For six people. How much do we need?"),
        ], "opts": [
            O("kilo", "Ein Kilo Tomaten und drei Zucchini?", "Ich denke, ein Kilo Tomaten und drei Zucchini reichen für sechs Personen.",
              "كيلو طماطم وتلات كوسايات؟", "A kilo of tomatoes and three courgettes?",
              reply=[L("LINA", "Klingt gut. Du rechnest schneller als ich!", "كلام حلو. إنت بتحسب أسرع مني!", "Sounds good. You calculate faster than me!")],
              fx={"rel": {"lina": 1}, "confidence": 2, "flags": {"planned": True}, "learn": [{"de": "ein Kilo", "ar": "كيلو", "en": "a kilo"}, {"de": "reichen für", "ar": "يكفي لـ", "en": "to be enough for"}]}),
            O("price", "Wie viel kostet hier ein Kilo Tomaten?", "Weißt du, wie viel ein Kilo Tomaten hier ungefähr kostet?",
              "كيلو الطماطم هنا بكام؟", "How much does a kilo of tomatoes cost here?",
              reply=[L("LINA", "Meistens um die drei Taler. Frag lieber am Stand. Samstags ist alles ein bisschen teurer.", "غالبًا حوالي تلاتة تالر. الأحسن تسأل في الفرشة. يوم السبت كل حاجة بتبقى أغلى شوية.", "Usually around three Taler. Better ask at the stall. On Saturdays everything is a bit dearer.")],
              fx={"rel": {"lina": 1}, "flags": {"planned": True}, "learn": [{"de": "Wie viel kostet …?", "ar": "… بكام؟", "en": "How much does … cost?"}, {"de": "teurer", "ar": "أغلى", "en": "more expensive"}]}),
            O("who", "Wer kommt denn heute Abend?", "Sag mal, wer kommt denn heute Abend alles?", "مين جاي النهارده بالليل؟", "Who's coming tonight?", keep=True,
              reply=[L("LINA", "Wir drei, Amira, Sofia aus dem Café – und vielleicht Herr Becker.", "إحنا التلاتة، وأميرة، وصوفيا بتاعة الكافيه – ويمكن هير بيكر.", "The three of us, Amira, Sofia from the café – and maybe Herr Becker.")],
              fx={"learn": [{"de": "Wer kommt?", "ar": "مين جاي؟", "en": "Who's coming?"}]}),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "stalls", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Ein Stand neben dem anderen. Schau dir die Preise an, bevor du kaufst.", "فرشة جنب فرشة. بص على الأسعار قبل ما تشتري.", "One stall after another. Look at the prices before you buy."),
        ], "spots": [
            {"id": "tomatoes", "x": 0, "y": 72, "w": 26, "h": 26, "de": "Tomaten", "ar": "الطماطم", "en": "Tomatoes",
             "lines": [L("N", "Rote Tomaten, das Kilo drei Taler zwanzig. Die kleinen gelben kosten mehr.", "طماطم حمرا، الكيلو بتلاتة تالر وعشرين. الصفرا الصغيرة أغلى.", "Red tomatoes, three Taler twenty a kilo. The small yellow ones cost more.")],
             "fx": {"clues": ["k_tomatoes"], "learn": [{"de": "das Kilo", "ar": "الكيلو", "en": "the kilo"}, {"de": "die Tomate, -n", "ar": "الطماطم", "en": "tomato"}]}},
            {"id": "tags", "x": 40, "y": 52, "w": 22, "h": 22, "de": "Die Preisschilder", "ar": "يافطات الأسعار", "en": "The price tags", "insert": A + "PROP_02",
             "lines": [L("N", "Bei Möhren und Lauch sind die Schilder leer. Hier musst du fragen.", "عند الجزر والكرات اليافطات فاضية. هنا لازم تسأل.", "For the carrots and leeks the tags are blank. Here you have to ask.")],
             "fx": {"clues": ["k_tags"], "learn": [{"de": "das Preisschild, -er", "ar": "يافطة السعر", "en": "price tag"}, {"de": "die Möhre, -n", "ar": "الجزرة", "en": "carrot"}]}},
            {"id": "zucchini", "x": 28, "y": 66, "w": 22, "h": 26, "de": "Zucchini", "ar": "الكوسة", "en": "Courgettes",
             "lines": [L("N", "Zucchini, das Stück achtzig Cent. Oder drei Stück für zwei Taler.", "الكوسة، الواحدة بتمانين سنت. أو تلاتة بتالرين.", "Courgettes, eighty cents each. Or three for two Taler.")],
             "fx": {"clues": ["k_zucchini"], "learn": [{"de": "das Stück", "ar": "الواحدة / القطعة", "en": "piece, each"}, {"de": "drei Stück für …", "ar": "تلاتة بـ …", "en": "three for …"}]}},
            {"id": "onions", "x": 56, "y": 58, "w": 22, "h": 24, "de": "Paprika und Zwiebeln", "ar": "فلفل وبصل", "en": "Peppers and onions",
             "lines": [L("N", "Ein Netz Zwiebeln: ein Taler fünfzig. Das ist billig.", "شبكة بصل: تالر ونص. ده رخيص.", "A net of onions: one Taler fifty. That's cheap.")],
             "fx": {"clues": ["k_onions"], "learn": [{"de": "die Zwiebel, -n", "ar": "البصلة", "en": "onion"}, {"de": "billig", "ar": "رخيص", "en": "cheap"}]}},
        ]},
        {"id": "buyveg", "scene": 1, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Ein Kilo Tomaten, drei Zucchini und ein Netz Zwiebeln, bitte.", "كيلو طماطم، وتلات كوسايات، وشبكة بصل، لو سمحت.", "A kilo of tomatoes, three courgettes and a net of onions, please."),
            L("N", "Der Verkäufer legt noch ein Bund Basilikum dazu. Geschenkt, weil ihr so früh da seid.", "البياع بيزوّد حزمة ريحان. هدية، عشان إنتوا جيتوا بدري.", "The seller adds a bunch of basil. Free, because you're here so early.", when={"ev": "basil"}),
            L("N", "Sechs Taler siebzig. In der Kasse bleiben dreizehn Taler dreißig.", "ستة تالر وسبعين. فاضل في الفلوس تلاتاشر تالر وتلاتين.", "Six Taler seventy. Thirteen Taler thirty left in the kitty."),
        ], "fx": {"learn": [{"de": "dazulegen", "ar": "يزوّد", "en": "to add (to it)"}, {"de": "Es bleiben …", "ar": "فاضل …", "en": "There remain …"}]}},
        {"id": "list", "scene": 1, "kind": "shot", "img": A + "UI_01", "cam": "still", "amb": "street", "lines": [
            L("N", "Drei Haken auf der Liste. Es fehlen noch Brot und Käse.", "تلات علامات صح على الليستة. لسه ناقص العيش والجبنة.", "Three ticks on the list. Bread and cheese are still missing."),
        ], "fx": {"learn": [{"de": "abhaken", "ar": "يعلّم صح", "en": "to tick off"}, {"de": "Es fehlt noch …", "ar": "لسه ناقص …", "en": "… is still missing"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "scale", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "An der Waage steht Amira. Sie hält zwei Zucchini in der Hand und runzelt die Stirn.", "عند الميزان واقفة أميرة. ماسكة كوستين في إيدها ومكشّرة.", "Amira is standing at the scales. She holds two courgettes and frowns."),
        ], "fx": {"learn": [{"de": "die Waage, -n", "ar": "الميزان", "en": "scales"}]}},
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Ich will nur ein bisschen kaufen, für mich allein. Aber wie sagt man: halb so viel?", "أنا عايزة أشتري حاجة بسيطة، ليّا لوحدي. بس إزاي يتقال: نص الكمية؟", "I only want to buy a little, just for me. But how do you say: half as much?"),
        ], "opts": [
            O("half", "Ein halbes Kilo, bitte. Oder: die Hälfte.", "Man sagt: ein halbes Kilo, bitte – oder einfach: die Hälfte, bitte.",
              "نص كيلو لو سمحت. أو: النص.", "Half a kilo, please. Or: half.",
              reply=[L("AMIRA", "Ein halbes Kilo. Die Hälfte. Danke! Das schreibe ich mir auf.", "نص كيلو. النص. شكرًا! هكتبها عندي.", "Half a kilo. Half. Thanks! I'll write that down.")],
              fx={"rel": {"amira": 2}, "learn": [{"de": "ein halbes Kilo", "ar": "نص كيلو", "en": "half a kilo"}, {"de": "die Hälfte", "ar": "النص", "en": "half"}]}),
            O("together", "Komm, wir fragen zusammen.", "Komm, wir gehen zusammen hin und fragen den Verkäufer.",
              "تعالي نسأل سوا.", "Come on, let's ask together.",
              reply=[L("AMIRA", "Ja! Zu zweit ist es nicht so peinlich. Und du hörst, wie ich frage.", "أيوه! اتنين مع بعض مش محرج أوي. وإنت تسمعني وأنا بسأل.", "Yes! With two of us it's not so embarrassing. And you'll hear how I ask.")],
              fx={"rel": {"amira": 2}, "confidence": 1, "flags": {"asked_with_amira": True}, "learn": [{"de": "peinlich", "ar": "محرج", "en": "embarrassing"}, {"de": "zu zweit", "ar": "اتنين مع بعض", "en": "as a pair"}]}),
        ]},
        {"id": "cafe", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "room", "lines": [
            L("N", "Am Rand vom Markt liegt das kleine Café von Sofia Keller. Es riecht nach frischem Brot.", "على طرف السوق فيه الكافيه الصغير بتاع صوفيا كيلر. ريحته عيش طازة.", "At the edge of the market is Sofia Keller's little café. It smells of fresh bread."),
        ], "hot": {"id": "counter", "x": 24, "y": 52, "w": 40, "h": 28, "de": "Die Theke", "ar": "الفاترينة", "en": "The counter",
                   "lines": [L("N", "Brötchen, Brezeln, zwei große Brote. Hinter dem Glas ist alles von heute.", "عيش صغير، وبريتسل، ورغيفين كبار. كل اللي ورا الإزاز من النهارده.", "Rolls, pretzels, two big loaves. Everything behind the glass is from today.")],
                   "fx": {"learn": [{"de": "die Theke, -n", "ar": "الفاترينة / الكاونتر", "en": "counter"}, {"de": "frisch", "ar": "طازة", "en": "fresh"}]}},
         "fx": {"learn": [{"de": "das Brot, -e", "ar": "العيش (الرغيف)", "en": "bread, loaf"}]}},
        {"id": "breads", "scene": 2, "kind": "shot", "img": A + "ACT_03", "cam": "left", "amb": "room", "lines": [
            L("JONAS", "Da bist du ja! Ich kann mich nicht entscheiden: Bauernbrot oder Dinkelbrot?", "إنت هنا أهو! مش عارف أختار: عيش فلاحي ولا عيش سبلت؟", "There you are! I can't decide: farmhouse bread or spelt bread?"),
            L("SOFIA", "Das Bauernbrot kostet vier Taler, das Dinkelbrot fünf Taler zwanzig. Beide sind von heute Morgen.", "العيش الفلاحي بأربعة تالر، والسبلت بخمسة وعشرين. الاتنين من الصبح.", "The farmhouse bread is four Taler, the spelt bread five Taler twenty. Both are from this morning."),
        ], "fx": {"learn": [{"de": "sich entscheiden", "ar": "يختار / يقرر", "en": "to decide"}, {"de": "oder", "ar": "ولا / أو", "en": "or"}]}},
        {"id": "sofiatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "sofia", "amb": "room", "lines": [
            L("SOFIA", "Und dann mache ich zu. Heute Nachmittag habe ich frei – den nehme ich mir wirklich.", "وبعدين هقفل. النهارده بعد الضهر أجازة – وهاخدها بجد.", "And then I'm closing. This afternoon I'm off – and I'm really taking it."),
        ], "opts": [
            O("farmer", "Wir nehmen das Bauernbrot, bitte.", "Wir nehmen das Bauernbrot, bitte. Das reicht für sechs Personen.",
              "هناخد العيش الفلاحي لو سمحتي.", "We'll take the farmhouse bread, please.",
              reply=[L("SOFIA", "Gute Wahl. Bis heute Abend – aber ich komme erst um acht!", "اختيار حلو. أشوفكم بالليل – بس أنا جاية الساعة تمانية!", "Good choice. See you tonight – but I'm not coming till eight!")],
              fx={"rel": {"sofia": 1}, "flags": {"bread_cheap": True}, "learn": [{"de": "Wir nehmen …", "ar": "هناخد …", "en": "We'll take …"}]}),
            O("spelt", "Das Dinkelbrot, bitte. Heute ist ein besonderer Abend.", "Das Dinkelbrot, bitte. Heute Abend ist etwas Besonderes.",
              "عيش السبلت لو سمحتي. النهارده ليلة مميزة.", "The spelt bread, please. Tonight is a special evening.",
              reply=[L("SOFIA", "Schöne Idee. Das Dinkelbrot ist mein Lieblingsbrot.", "فكرة حلوة. السبلت ده العيش المفضل بتاعي.", "Lovely idea. The spelt bread is my favourite.")],
              fx={"rel": {"sofia": 1}, "flags": {"bread_dear": True}, "learn": [{"de": "besonders", "ar": "مميز", "en": "special"}, {"de": "das Lieblingsbrot", "ar": "العيش المفضل", "en": "favourite bread"}]}),
            O("rest", "Genießen Sie Ihren freien Nachmittag!", "Ich wünsche Ihnen einen schönen freien Nachmittag!", "استمتعي بأجازتك بعد الضهر!", "Enjoy your afternoon off!", keep=True,
              reply=[L("SOFIA", "Danke! Das sagt mir sonst niemand. Alle wollen nur noch schnell einen Kaffee.", "شكرًا! محدش بيقولي كده عادةً. الكل عايز بس قهوة بسرعة.", "Thank you! Nobody usually says that to me. Everyone just wants a quick coffee.")],
              fx={"rel": {"sofia": 2}, "learn": [{"de": "frei haben", "ar": "يكون أجازة", "en": "to be off (work)"}, {"de": "genießen", "ar": "يستمتع", "en": "to enjoy"}]}),
        ]},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Ich trage die Tüten. Aber sag mal: Gibt es auch Käse? Ohne Käse ist es kein Abend.", "أنا هشيل الأكياس. بس قولي: فيه جبنة؟ من غير جبنة مفيش سهرة.", "I'll carry the bags. But tell me: is there cheese too? Without cheese it's not an evening."),
        ], "opts": [
            O("ifmoney", "Ja, aber nur, wenn das Geld reicht.", "Ja, Käse steht auf der Liste – aber nur, wenn das Geld noch reicht.",
              "أيوه، بس لو الفلوس كفّت.", "Yes, but only if the money is enough.",
              reply=[L("JONAS", "Fair. Heute bist du unser Finanzminister.", "ماشي. النهارده إنت وزير المالية بتاعنا.", "Fair. Today you're our finance minister.")],
              fx={"rel": {"jonas": 1}, "confidence": 1, "learn": [{"de": "wenn das Geld reicht", "ar": "لو الفلوس كفّت", "en": "if the money is enough"}]}),
            O("carry", "Klar. Und danke fürs Tragen!", "Natürlich gibt es Käse. Und danke, dass du die Tüten trägst!",
              "أكيد. وشكرًا إنك شايل الأكياس!", "Sure. And thanks for carrying!",
              reply=[L("JONAS", "Dafür bin ich da. Starke Arme, schwache Planung.", "أنا موجود عشان كده. دراعات قوية، وتخطيط ضعيف.", "That's what I'm here for. Strong arms, weak planning.")],
              fx={"rel": {"jonas": 2}, "flags": {"promised_cheese": True}, "learn": [{"de": "die Tüte, -n", "ar": "الكيس", "en": "bag"}, {"de": "tragen", "ar": "يشيل", "en": "to carry"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "UI_02", "amb": "street", "lines": [
            L("N", "Am Käsestand: Ein halbes Kilo Bergkäse kostet heute zwölf Taler dreißig. In der Kasse sind nur noch neun Taler dreißig. Was machst du?", "عند فرشة الجبنة: نص كيلو جبنة جبلي النهارده بـ اتناشر تالر وتلاتين. والفلوس اللي فاضلة تسعة تالر وتلاتين بس. هتعمل إيه؟", "At the cheese stall: half a kilo of mountain cheese costs twelve Taler thirty today. Only nine Taler thirty are left in the kitty. What do you do?"),
            L("N", "Nach dem Dinkelbrot sind es sogar nur acht Taler zehn.", "وبعد عيش السبلت فاضل بس تمانية تالر وعشرة.", "After the spelt bread there's only eight Taler ten.", when={"bread_dear": True}),
        ], "opts": [
            {"id": "swap", "img": A + "PROP_02", "de": "Einen anderen Käse nehmen", "ar": "تاخد نوع جبنة تاني", "en": "Take a different cheese",
             "x": {"de": "Junger Gouda statt Bergkäse: sieben Taler dreißig. Anders, aber lecker – und das Budget stimmt.", "ar": "جودة صغيرة بدل الجبنة الجبلي: سبعة تالر وتلاتين. مختلفة، بس حلوة – والميزانية مظبوطة.", "en": "Young Gouda instead of mountain cheese: seven Taler thirty. Different, but tasty – and the budget works."},
             "fx": {"confidence": 3, "flags": {"cheese_swap": True}, "check": {"list": "done", "budget": "done"}, "inv": ["+groceries"],
                    "learn": [{"de": "statt", "ar": "بدل", "en": "instead of"}, {"de": "etwas ersetzen", "ar": "يستبدل حاجة", "en": "to substitute something"}]},
             "show": {"confidence": "+3"}},
            {"id": "pay", "img": A + "PROP_04", "de": "Den Rest selbst bezahlen", "ar": "تدفع الباقي من جيبك", "en": "Pay the rest yourself",
             "x": {"de": "Jonas bekommt seinen Bergkäse. Was in der Kasse fehlt, zahlst du aus deinem Geld.", "ar": "يوناس ياخد الجبنة الجبلي بتاعته. واللي ناقص من الفلوس تدفعه إنت من فلوسك.", "en": "Jonas gets his mountain cheese. What's missing in the kitty you pay from your own money."},
             "fx": {"money": -300, "rel": {"jonas": 2}, "flags": {"cheese_paid": True}, "check": {"list": "done"}, "inv": ["+groceries"],
                    "learn": [{"de": "selbst bezahlen", "ar": "يدفع بنفسه", "en": "to pay oneself"}, {"de": "Es fehlen drei Taler.", "ar": "ناقص تلاتة تالر.", "en": "Three Taler are missing."}]},
             "need": {"money": 420}, "show": {"money": "−3,00"}},
            {"id": "skip", "img": A + "PROP_03", "de": "Ohne Käse kochen", "ar": "تطبخوا من غير جبنة", "en": "Cook without cheese",
             "x": {"de": "Das Geld bleibt in der Kasse. Aber Jonas wird enttäuscht sein.", "ar": "الفلوس تفضل في الظرف. بس يوناس هيزعل.", "en": "The money stays in the kitty. But Jonas will be disappointed."},
             "fx": {"stress": 2, "rel": {"jonas": -1}, "flags": {"cheese_none": True}, "check": {"budget": "done"}, "inv": ["+groceries"],
                    "learn": [{"de": "ohne", "ar": "من غير", "en": "without"}, {"de": "enttäuscht", "ar": "زعلان / محبط", "en": "disappointed"}]},
             "show": {"stress": "+2"}},
        ]},
        {"id": "afternoon", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Gouda statt Bergkäse – und wir haben sogar noch etwas Geld übrig. Du bist gut!", "جودة بدل الجبلي – وكمان فاضل معانا شوية فلوس. إنت شاطر!", "Gouda instead of mountain cheese – and we even have some money left. You're good!", when={"cheese_swap": True}),
            L("JONAS", "Bergkäse! Danke dir. Ich zahle dir das nächste Mal einen Kaffee.", "جبنة جبلي! شكرًا ليك. المرة الجاية القهوة عليّا.", "Mountain cheese! Thanks. Next time the coffee's on me.", when={"cheese_paid": True}),
            L("JONAS", "Ohne Käse … okay. Dann bringe ich eben meine Gitarre mit. Das ist auch was.", "من غير جبنة … ماشي. يبقى هجيب الجيتار. حتى دي حاجة.", "No cheese … okay. Then I'll bring my guitar instead. That's something too.", when={"cheese_none": True}),
            L("LINA", "Unser Einkauf für heute Abend ist komplett.", "طلباتنا للسهرة كملت.", "Our shopping for tonight is complete.", when={"nflag": "cheese_none"}),
        ], "fx_if": [
            {"when": {"cheese_paid": True, "bread_dear": True}, "fx": {"money": -120}},
            {"when": {"cheese_none": True}, "fx": {"check": {"list": "open"},
                                                  "journal": {"de": "Ohne Käse eingekauft: Budget gehalten, aber die Liste ist nicht ganz fertig.", "ar": "اشترينا من غير جبنة: الميزانية مظبوطة، بس الليستة مش كاملة.", "en": "Shopped without cheese: budget kept, but the list isn't quite done."}}},
            {"when": {"cheese_paid": True}, "fx": {"journal": {"de": "Bergkäse gekauft und den Rest selbst bezahlt. Die WG-Kasse war zu klein.", "ar": "اشتريت الجبنة الجبلي ودفعت الباقي من جيبي. فلوس الشقة ماكفتش.", "en": "Bought the mountain cheese and paid the rest myself. The kitty was too small."}}},
            {"when": {"cheese_swap": True}, "fx": {"journal": {"de": "Gouda statt Bergkäse: alles gekauft, im Budget geblieben.", "ar": "جودة بدل الجبلي: اشترينا كل حاجة، وفضلنا في الميزانية.", "en": "Gouda instead of mountain cheese: bought everything, stayed within budget."}}},
        ], "fx": {"learn": [{"de": "übrig haben", "ar": "يفضل معاه", "en": "to have left over"}, {"de": "komplett", "ar": "كامل", "en": "complete"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "closing", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Kurz vor Schluss fängt es an zu regnen. Die Händler packen ein. Lina zählt die Bons.", "قبل ما السوق يقفل بشوية الدنيا بتمطر. البياعين بيلمّوا حاجتهم. لينا بتعد الإيصالات.", "Just before closing it starts to rain. The traders pack up. Lina counts the receipts."),
        ], "fx": {"check": {"bon": "open"}, "learn": [{"de": "kurz vor Schluss", "ar": "قبل القفل بشوية", "en": "just before closing"}, {"de": "zählen", "ar": "يعد", "en": "to count"}]}},
        {"id": "puzzled", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Komisch. Auf diesem Bon steht eine Uhrzeit: drei Uhr nachts.", "غريبة. على الإيصال ده فيه ساعة: تلاتة الفجر.", "Strange. There's a time on this receipt: three in the morning."),
            L("LINA", "Aber der Markt fängt doch erst um sieben an. Um drei war hier noch niemand.", "بس السوق بيبدأ الساعة سبعة. الساعة تلاتة مكانش فيه حد هنا.", "But the market only starts at seven. At three nobody was here yet."),
        ], "fx": {"learn": [{"de": "die Uhrzeit, -en", "ar": "الساعة (الوقت)", "en": "time (of day)"}, {"de": "nachts", "ar": "بالليل / الفجر", "en": "at night"}]}},
        {"id": "receipt", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Du schaust genau hin. Datum: heute. Uhrzeit: drei Uhr null null.", "بتبص كويس. التاريخ: النهارده. الساعة: تلاتة بالظبط.", "You look closely. Date: today. Time: three o'clock exactly."),
            L("N", "Drei Uhr. Genau dann endet auch jede Tageskarte. Ein Zufall?", "الساعة تلاتة. ده بالظبط الوقت اللي أي تذكرة يوم بتخلص فيه. صدفة؟", "Three o'clock. That's exactly when every day ticket ends too. A coincidence?"),
        ], "fx": {"clues": ["receipt_3am"], "flags": {"hook_s02e02": True}, "check": {"bon": "done"}, "inv": ["+receipt"],
                  "learn": [{"de": "genau hinschauen", "ar": "يبص كويس", "en": "to look closely"}, {"de": "der Zufall, -¨e", "ar": "الصدفة", "en": "coincidence"}],
                  "journal": {"de": "Ein Bon vom Markt mit der Uhrzeit 3:00 nachts – aber der Markt beginnt um sieben. Um drei endet auch die Tageskarte.", "ar": "إيصال من السوق مكتوب عليه الساعة ٣:٠٠ الفجر – بس السوق بيبدأ الساعة سبعة. والساعة تلاتة كمان تذكرة اليوم بتخلص.", "en": "A market receipt timed 3:00 a.m. – but the market starts at seven. Day tickets also end at three."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
