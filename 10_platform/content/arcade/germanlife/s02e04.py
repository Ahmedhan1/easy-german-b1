# BUILD YOUR GERMAN LIFE – Season 2, Episode 4 "The Lost Package" (Das verlorene Paket)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s02e04/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Trace a delivery through messages and conversations"; focus "describing objects, locations";
# hook "The package contains an old community photo". Characters as in CHARACTER_BIBLE.csv: Jonas Richter (learns
# reliability), Lina Weber, Sofia Keller (café owner, protects her work-life boundaries), Herr Becker; the Unknown Sender
# is never shown, only the parcel / key-tag motif. The Room 0 door stays closed (season canon).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, nobody coming to the
# door on Friday at three, Jonas's amplifier cable for his gig that evening, the tracking message «zugestellt, 11:42»,
# Sofia's café as a parcel pickup point, the white van, the lost-and-found shelf in the hallway and the parcel without an
# address at your door.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S02_E04_"
EP = {
    "id": "s02e04", "season": 2, "episode": 4, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Das verlorene Paket", "ar": "الطرد الضايع", "en": "The Lost Package"},
    "season_title": {"de": "Die Stadt hat einen Rhythmus", "ar": "المدينة ليها إيقاع", "en": "The City Has a Rhythm"},
    "premise": {"de": "Ein Paket ist „zugestellt“ – aber nicht da. Beschreiben, fragen, suchen.", "ar": "طرد مكتوب إنه „اتسلّم“ – بس مش موجود. توصف، وتسأل، وتدوّر.", "en": "A parcel is “delivered” – but not there. Describe, ask, search."},
    "focus": {"de": "Gegenstände beschreiben, Orte angeben", "ar": "وصف الحاجات، وتحديد الأماكن", "en": "describing objects, locations"},
    "next": {"id": "s02e05", "de": "Sonntag am Fluss", "ar": "الحد على النهر", "en": "Sunday at the Riverside"},
    # used only if the player has no saved life yet (normally the life of S02E03 continues)
    "start": {"day": 19, "block": 2, "money": 34000, "energy": 60, "stress": 36, "confidence": 46, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the notification card turns up behind the letterboxes
    "events": [{"id": "card_found", "p": 0.5}],
    "focal": {"ACT_01": (25, 40), "ACT_02": (45, 35), "ACT_03": (30, 40), "CHAR_01": (70, 35), "CHAR_02": (30, 35), "CHAR_03": (75, 30),
              "CHAR_04": (30, 40), "CINE_01": (75, 55), "CINE_02": (40, 70), "ENV_01": (60, 55), "ENV_02": (70, 50), "ENV_03": (80, 60),
              "ENV_04": (40, 55), "ENV_05": (75, 50), "PROP_01": (50, 55), "PROP_02": (55, 60), "PROP_03": (35, 75), "PROP_04": (45, 70)},
    "items": {
        "jonas_parcel": {"de": "Jonas’ Paket (Kabel)", "ar": "طرد يوناس (كابل)", "en": "Jonas's parcel (cable)", "img": A + "PROP_04"},
        "photo": {"de": "Altes Gruppenfoto", "ar": "صورة جماعية قديمة", "en": "Old group photo", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "jonas", "img": A + "CHAR_01", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "sofia", "img": A + "CHAR_03", "name": "Sofia Keller", "de": "Café am Markt, auch Paketstation", "ar": "كافيه السوق، وكمان نقطة استلام طرود", "en": "Market café, also a parcel point"},
        {"id": "becker", "img": A + "CHAR_04", "name": "Herr Becker", "de": "Nachbar, Berufsberater", "ar": "جار، مستشار مهني", "en": "Neighbour, careers adviser"},
    ],
    "checklist": [
        {"id": "describe", "de": "Das Paket beschreiben können", "ar": "تعرف توصف الطرد", "en": "Be able to describe the parcel"},
        {"id": "find", "de": "Jonas’ Paket finden – vor acht Uhr", "ar": "تلاقي طرد يوناس – قبل الساعة تمانية", "en": "Find Jonas's parcel – before eight"},
        {"id": "mystery", "de": "Das Paket ohne Adresse öffnen", "ar": "تفتح الطرد اللي من غير عنوان", "en": "Open the parcel without an address"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "house", "x": 30, "y": 70, "de": "Haus Morgen, Briefkästen", "ar": "بيت مورجن، صناديق البريد", "en": "House Morgen, letterboxes"},
        {"id": "cafe", "x": 55, "y": 40, "de": "Café Keller (Paketstation)", "ar": "كافيه كيلر (نقطة استلام)", "en": "Café Keller (parcel point)"},
        {"id": "street", "x": 78, "y": 25, "de": "Uferstraße", "ar": "شارع الكورنيش", "en": "Riverside street"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S02E04_SC01", "de": "Zugestellt?", "ar": "اتسلّم؟", "en": "Delivered?"},
        {"id": "S02E04_SC02", "de": "Bei den Briefkästen", "ar": "عند صناديق البريد", "en": "At the letterboxes"},
        {"id": "S02E04_SC03", "de": "Wie sieht es aus?", "ar": "شكله إيه؟", "en": "What does it look like?"},
        {"id": "S02E04_SC04", "de": "Wo zuerst suchen?", "ar": "ندوّر فين الأول؟", "en": "Where to search first?"},
        {"id": "S02E04_SC05", "de": "Ein Paket ohne Adresse", "ar": "طرد من غير عنوان", "en": "A parcel without an address"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "friday", "scene": 0, "kind": "shot", "img": A + "ENV_02", "cam": "push", "amb": "hall", "lines": [
            L("N", "Freitag, drei Uhr. Vor der alten Kellertür wartet ihr zwanzig Minuten. Niemand kommt. Die Tür bleibt zu.", "الجمعة، الساعة تلاتة. قدام باب البدروم القديم بتستنوا عشرين دقيقة. محدش بييجي. والباب بيفضل مقفول.", "Friday, three o'clock. You wait twenty minutes at the old cellar door. Nobody comes. The door stays shut."),
            L("N", "Oben im Flur, bei den Briefkästen, läuft Jonas hin und her. Draußen regnet es.", "فوق في الطرقة، عند صناديق البريد، يوناس رايح جاي. وبرّه الدنيا بتمطر.", "Upstairs in the hallway, by the letterboxes, Jonas is pacing up and down. Outside it's raining."),
        ], "fx": {"learn": [{"de": "der Briefkasten, -¨", "ar": "صندوق البريد", "en": "letterbox"}, {"de": "hin und her", "ar": "رايح جاي", "en": "up and down, to and fro"}]}},
        {"id": "tracking", "scene": 0, "kind": "shot", "img": A + "UI_01", "cam": "still", "amb": "hall", "lines": [
            L("JONAS", "Schau! In der App steht: Zugestellt, elf Uhr zweiundvierzig. Aber hier ist kein Paket!", "بص! في الأبلكيشن مكتوب: اتسلّم، الساعة حداشر واتنين وأربعين. بس مفيش أي طرد هنا!", "Look! The app says: Delivered, eleven forty-two. But there's no parcel here!"),
        ], "fx": {"check": {"describe": "open", "find": "open"}, "learn": [{"de": "zugestellt", "ar": "اتسلّم (اتوصّل)", "en": "delivered"}, {"de": "die Sendungsverfolgung", "ar": "تتبّع الشحنة", "en": "parcel tracking"}]}},
        {"id": "jonastalk", "scene": 0, "kind": "talk", "img": A + "ACT_01", "who": "jonas", "amb": "hall", "lines": [
            L("JONAS", "Da ist das Kabel für meinen Verstärker drin. Ich brauche es heute Abend um acht, für den Auftritt!", "جواه الكابل بتاع الأمبليفاير. محتاجه النهارده الساعة تمانية، عشان الحفلة!", "The cable for my amplifier is in it. I need it tonight at eight, for the gig!"),
        ], "opts": [
            O("describe", "Wie sieht das Paket aus?", "Okay, ganz ruhig. Wie sieht das Paket denn aus – groß, klein, welche Farbe?",
              "الطرد شكله إيه؟", "What does the parcel look like?",
              reply=[L("JONAS", "Braun, ungefähr so groß wie ein Schuhkarton. Und oben ein weißer Aufkleber.", "بني، حجمه تقريبًا قد علبة جزمة. وعليه من فوق ستيكر أبيض.", "Brown, about as big as a shoebox. And a white label on top.")],
              fx={"rel": {"jonas": 1}, "flags": {"knows_look": True}, "check": {"describe": "done"},
                  "learn": [{"de": "Wie sieht … aus?", "ar": "… شكله إيه؟", "en": "What does … look like?"}, {"de": "so groß wie", "ar": "قد … (في الحجم)", "en": "as big as"}, {"de": "der Aufkleber, -", "ar": "الستيكر / اللزقة", "en": "label, sticker"}]}),
            O("calm", "Keine Panik. Wir suchen es zusammen.", "Keine Panik, Jonas. Wir suchen es zusammen – wir haben noch fünf Stunden.",
              "ما تقلقش. هندوّر عليه سوا.", "Don't panic. We'll look for it together.",
              reply=[L("JONAS", "Okay. Zusammen. Du bist viel ruhiger als ich.", "ماشي. سوا. إنت أهدى مني بكتير.", "Okay. Together. You're much calmer than me.")],
              fx={"rel": {"jonas": 2}, "learn": [{"de": "Keine Panik!", "ar": "ما تقلقش! / من غير ذعر!", "en": "Don't panic!"}]}),
            O("where", "Wo spielst du heute?", "Und wo spielst du heute Abend eigentlich?", "هتعزف فين النهارده؟", "Where are you playing tonight?", keep=True,
              reply=[L("JONAS", "Im kleinen Café am Fluss. Bitte komm – wenn ich ein Kabel habe.", "في الكافيه الصغير اللي على النهر. تعالى لو سمحت – لو لقيت كابل.", "In the little café by the river. Please come – if I have a cable.")],
              fx={"learn": [{"de": "am Fluss", "ar": "على النهر", "en": "by the river"}]}),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "boxes", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "hall", "need": 3, "lines": [
            L("N", "Wo kann ein Paket im Flur sein? Schau überall nach: auf, unter, hinter, neben.", "الطرد ممكن يكون فين في الطرقة؟ دوّر في كل حتة: فوق، تحت، ورا، جنب.", "Where can a parcel be in the hallway? Look everywhere: on, under, behind, next to."),
        ], "spots": [
            {"id": "letterboxes", "x": 52, "y": 2, "w": 46, "h": 72, "de": "Die Briefkästen", "ar": "صناديق البريد", "en": "The letterboxes",
             "lines": [L("N", "Kein Zettel im Briefkasten. Keine Karte vom Paketdienst.", "مفيش ورقة في صندوق البريد. ولا كارت من شركة الشحن.", "No note in the letterbox. No card from the delivery service.")],
             "fx": {"clues": ["k_letterboxes"], "learn": [{"de": "im Briefkasten", "ar": "في صندوق البريد", "en": "in the letterbox"}, {"de": "der Paketdienst", "ar": "شركة توصيل الطرود", "en": "parcel service"}]}},
            {"id": "behind", "x": 46, "y": 60, "w": 10, "h": 30, "de": "Hinter den Briefkästen", "ar": "ورا صناديق البريد", "en": "Behind the letterboxes",
             "lines": [L("N", "Hinter den Briefkästen ist ein schmaler Spalt. Staub, eine alte Werbung – und vielleicht noch mehr?", "ورا صناديق البريد فيه فتحة ضيقة. تراب، وإعلان قديم – ويمكن حاجة كمان؟", "Behind the letterboxes there's a narrow gap. Dust, an old advert – and maybe something more?")],
             "fx": {"clues": ["k_behind"], "learn": [{"de": "hinter", "ar": "ورا", "en": "behind"}, {"de": "der Paketshop", "ar": "نقطة استلام الطرود", "en": "parcel shop"}]}},
            {"id": "umbrellas", "x": 2, "y": 50, "w": 14, "h": 28, "de": "Neben der Tür", "ar": "جنب الباب", "en": "Next to the door",
             "lines": [L("N", "Neben der Tür steht ein Schirmständer. Drei nasse Schirme, kein Paket.", "جنب الباب فيه حامل شماسي. تلات شماسي مبلولة، ومفيش طرد.", "Next to the door there's an umbrella stand. Three wet umbrellas, no parcel.")],
             "fx": {"clues": ["k_umbrellas"], "learn": [{"de": "neben", "ar": "جنب", "en": "next to"}, {"de": "der Schirm, -e", "ar": "الشمسية", "en": "umbrella"}]}},
            {"id": "under", "x": 60, "y": 82, "w": 26, "h": 16, "de": "Unter der Bank", "ar": "تحت الدكة", "en": "Under the bench",
             "lines": [L("N", "Unter der Bank liegt ein Karton. Leer und nass. Nicht Jonas’ Paket.", "تحت الدكة فيه كرتونة. فاضية ومبلولة. مش طرد يوناس.", "Under the bench there's a box. Empty and wet. Not Jonas's parcel.")],
             "fx": {"clues": ["k_under"], "learn": [{"de": "unter", "ar": "تحت", "en": "under"}, {"de": "der Karton, -s", "ar": "الكرتونة", "en": "cardboard box"}]}},
        ]},
        {"id": "cardline", "scene": 1, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "hall", "when": {"ev": "card_found"}, "lines": [
            L("N", "Jonas zieht eine kleine gelbe Karte aus dem Spalt. Darauf: Ihr Paket liegt im Paketshop – Café am Markt.", "يوناس بيطلّع كارت أصفر صغير من الفتحة. مكتوب عليه: طردك موجود في نقطة الاستلام – الكافيه اللي في السوق.", "Jonas pulls a small yellow card out of the gap. On it: Your parcel is at the parcel shop – the café at the market."),
            L("JONAS", "Eine Karte vom Paketdienst – hinter den Briefkästen? Wer steckt sie denn dahin!", "كارت من شركة الشحن – ورا صناديق البريد؟ مين اللي يحطه هناك!", "A card from the parcel service – behind the letterboxes? Who puts it there!"),
        ], "fx": {"flags": {"saw_card": True}, "learn": [{"de": "die Benachrichtigung", "ar": "الإشعار", "en": "notification"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "beckertalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "becker", "amb": "street", "lines": [
            L("BECKER", "Suchen Sie etwas? Heute Mittag stand ein weißer Lieferwagen vor dem Haus. Der Fahrer hatte es sehr eilig.", "بتدوّر على حاجة؟ النهارده الضهر كانت فيه عربية نقل بيضا قدام البيت. والسواق كان مستعجل أوي.", "Looking for something? At midday a white van stood in front of the house. The driver was in a big hurry."),
        ], "opts": [
            O("which", "Wissen Sie noch, wohin er gefahren ist?", "Wissen Sie vielleicht noch, in welche Richtung er gefahren ist?",
              "فاكر راح ناحية فين؟", "Do you remember where he drove to?",
              reply=[L("BECKER", "Richtung Fluss, die Uferstraße runter. Er kommt jeden Tag gegen sechs noch einmal vorbei.", "ناحية النهر، نازل شارع الكورنيش. وبيعدّي تاني كل يوم حوالي الساعة ستة.", "Towards the river, down the riverside street. He comes past again every day around six.")],
              fx={"rel": {"becker": 1}, "flags": {"knows_van": True}, "learn": [{"de": "in welche Richtung", "ar": "في أنهي اتجاه", "en": "in which direction"}, {"de": "gegen sechs", "ar": "حوالي الساعة ستة", "en": "around six"}]}),
            O("shelf", "Gibt es im Haus einen Platz für Fundsachen?", "Gibt es hier im Haus eigentlich einen Platz für Fundsachen?",
              "فيه مكان في البيت للحاجات اللي بتتلاقى؟", "Is there a place for lost property in the house?",
              reply=[L("BECKER", "Ja, das Regal unten neben der Waschküche. Ich räume es jeden Freitag auf.", "أيوه، الرف اللي تحت جنب أوضة الغسيل. أنا بروّقه كل جمعة.", "Yes, the shelf downstairs next to the laundry room. I tidy it every Friday.")],
              fx={"rel": {"becker": 1}, "flags": {"knows_shelf": True}, "learn": [{"de": "die Fundsachen (Pl.)", "ar": "الحاجات اللي بتتلاقى", "en": "lost property"}, {"de": "das Regal, -e", "ar": "الرف", "en": "shelf"}]}),
        ]},
        {"id": "lina", "scene": 2, "kind": "shot", "img": A + "CHAR_02", "cam": "push", "amb": "hall", "lines": [
            L("LINA", "Sofias Café ist doch auch eine Paketstation. Vielleicht hat der Fahrer es dort abgegeben?", "كافيه صوفيا كمان نقطة استلام طرود. يمكن السواق سابه هناك؟", "Sofia's café is a parcel point too. Maybe the driver left it there?"),
        ], "fx": {"learn": [{"de": "abgeben", "ar": "يسلّم / يسيب", "en": "to hand in, drop off"}, {"de": "vielleicht", "ar": "يمكن", "en": "maybe"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "UI_01", "amb": "hall", "lines": [
            L("N", "Fünf Uhr. Noch drei Stunden bis zum Auftritt. Wo suchst du zuerst?", "الساعة خمسة. فاضل تلات ساعات على الحفلة. هتدوّر فين الأول؟", "Five o'clock. Three hours until the gig. Where do you look first?"),
        ], "opts": [
            {"id": "cafe", "img": A + "ENV_01", "de": "Im Café fragen", "ar": "تسأل في الكافيه", "en": "Ask at the café",
             "x": {"de": "Zehn Minuten zu Fuß. Aber Sofia macht um sechs zu – und du musst das Paket genau beschreiben.", "ar": "عشر دقايق مشي. بس صوفيا بتقفل الساعة ستة – ولازم توصف الطرد بالظبط.", "en": "Ten minutes on foot. But Sofia closes at six – and you have to describe the parcel exactly."},
             "fx": {"flags": {"go_cafe": True}, "learn": [{"de": "zu Fuß", "ar": "مشي", "en": "on foot"}]}},
            {"id": "van", "img": A + "CINE_01", "de": "Auf den Lieferwagen warten", "ar": "تستنى عربية التوصيل", "en": "Wait for the van",
             "x": {"de": "Um sechs kommt der Fahrer vielleicht noch einmal. Draußen im Regen warten kostet Kraft.", "ar": "الساعة ستة يمكن السواق يعدّي تاني. الانتظار برّه في المطر بيتعب.", "en": "At six the driver might come by again. Waiting outside in the rain takes energy."},
             "fx": {"energy": -8, "time": 1, "flags": {"go_van": True}, "learn": [{"de": "warten auf", "ar": "يستنى", "en": "to wait for"}]},
             "show": {"energy": "−8"}},
            {"id": "shelf", "img": A + "ENV_05", "de": "Im Fundsachen-Regal nachsehen", "ar": "تدوّر في رف الحاجات اللي بتتلاقى", "en": "Check the lost-property shelf",
             "x": {"de": "Gleich hier im Haus, ohne Regen. Aber liegt das Paket wirklich dort?", "ar": "هنا في البيت، من غير مطر. بس الطرد فعلًا موجود هناك؟", "en": "Right here in the house, no rain. But is the parcel really there?"},
             "fx": {"flags": {"go_shelf": True}, "learn": [{"de": "nachsehen", "ar": "يبص / يتأكد", "en": "to check, look"}]}},
        ]},
        {"id": "counter", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "room", "when": {"go_cafe": True}, "lines": [
            L("LINA", "Sofia, hast du ein Paket für Jonas Richter? Der Fahrer war heute Mittag bei uns.", "صوفيا، عندك طرد باسم يوناس ريشتر؟ السواق كان عندنا النهارده الضهر.", "Sofia, do you have a parcel for Jonas Richter? The driver was at ours at midday."),
        ], "fx": {"learn": [{"de": "die Paketstation", "ar": "نقطة استلام الطرود", "en": "parcel point"}]}},
        {"id": "sofiatalk", "scene": 3, "kind": "talk", "img": A + "CHAR_03", "who": "sofia", "amb": "room", "when": {"go_cafe": True}, "lines": [
            L("SOFIA", "Heute kamen zwanzig Pakete. In zehn Minuten mache ich zu. Wie sieht es aus?", "النهارده جالي عشرين طرد. وكمان عشر دقايق هقفل. شكله إيه؟", "Twenty parcels came today. I'm closing in ten minutes. What does it look like?"),
        ], "opts": [
            O("exact", "Braun, so groß wie ein Schuhkarton, mit weißem Aufkleber.", "Es ist braun, ungefähr so groß wie ein Schuhkarton, und oben ist ein weißer Aufkleber.",
              "بني، قد علبة الجزمة، وعليه ستيكر أبيض.", "Brown, as big as a shoebox, with a white label.", when={"knows_look": True},
              reply=[L("SOFIA", "Braun, Schuhkarton, weißer Aufkleber … hier! Jonas Richter. Und jetzt: Feierabend!", "بني، علبة جزمة، ستيكر أبيض … أهو! يوناس ريشتر. ودلوقتي: خلصت شغل!", "Brown, shoebox, white label … here! Jonas Richter. And now: home time!")],
              fx={"rel": {"sofia": 2}, "confidence": 3, "flags": {"found_cafe": True}, "check": {"find": "done"}, "inv": ["+jonas_parcel"],
                  "learn": [{"de": "ungefähr", "ar": "تقريبًا", "en": "about, roughly"}, {"de": "der Feierabend", "ar": "خلاص الشغل (آخر اليوم)", "en": "end of the working day"}]}),
            O("vague", "Ein Paket … mittelgroß, glaube ich?", "Ehrlich gesagt weiß ich es nicht genau. Mittelgroß, glaube ich?",
              "طرد … متوسط الحجم، أعتقد؟", "A parcel … medium-sized, I think?",
              reply=[L("SOFIA", "Mittelgroß? Davon habe ich fünfzehn. Rufen Sie Jonas an – ich warte fünf Minuten, nicht länger.", "متوسط؟ عندي منهم خمستاشر. كلّم يوناس – هستنى خمس دقايق، مش أكتر.", "Medium-sized? I've got fifteen of those. Call Jonas – I'll wait five minutes, no longer."),
                     L("N", "Jonas beschreibt es am Telefon. Sofia findet es – drei Minuten vor sechs.", "يوناس بيوصفه في التليفون. وصوفيا بتلاقيه – قبل الساعة ستة بتلات دقايق.", "Jonas describes it on the phone. Sofia finds it – three minutes to six.")],
              fx={"stress": 3, "rel": {"sofia": -1}, "flags": {"found_cafe": True}, "check": {"find": "done", "describe": "done"}, "inv": ["+jonas_parcel"],
                  "learn": [{"de": "mittelgroß", "ar": "متوسط الحجم", "en": "medium-sized"}, {"de": "nicht länger", "ar": "مش أكتر", "en": "no longer"}]}),
        ]},
        {"id": "street", "scene": 3, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "when": {"go_van": True}, "lines": [
            L("N", "Sechs Uhr zehn. Die Sonne kommt heraus. Da: der weiße Lieferwagen, die Tür hinten offen.", "الساعة ستة وعشرة. الشمس بتطلع. أهي: عربية النقل البيضا، وبابها الورّاني مفتوح.", "Ten past six. The sun comes out. There: the white van, the back door open."),
            L("N", "Du beschreibst das Paket. Der Fahrer nickt: Liegt im Café am Markt. Er ruft Sofia an – sie wartet auf dich.", "بتوصف الطرد. السواق بيهز راسه: موجود في الكافيه اللي في السوق. بيكلّم صوفيا – وهي بتستناك.", "You describe the parcel. The driver nods: It's at the café at the market. He calls Sofia – she waits for you.", when={"knows_look": True}),
            L("N", "Der Fahrer fragt: Wie sieht es aus? Du weißt es nicht. Du rufst Jonas an, dann geht es: Café am Markt.", "السواق بيسأل: شكله إيه؟ إنت مش عارف. بتكلّم يوناس، وبعدين تمام: الكافيه اللي في السوق.", "The driver asks: What does it look like? You don't know. You call Jonas, then it works: the café at the market.", when={"nflag": "knows_look"}),
        ], "fx": {"check": {"find": "done", "describe": "done"}, "inv": ["+jonas_parcel"], "rel": {"sofia": -1},
                  "learn": [{"de": "der Lieferwagen, -", "ar": "عربية النقل / التوصيل", "en": "delivery van"}, {"de": "nicken", "ar": "يهز راسه (موافقة)", "en": "to nod"}],
                  "journal": {"de": "Auf den Lieferwagen gewartet. Das Paket lag im Café am Markt – Sofia musste länger bleiben.", "ar": "استنيت عربية التوصيل. الطرد كان في كافيه السوق – وصوفيا اضطرت تتأخر.", "en": "Waited for the van. The parcel was at the market café – Sofia had to stay late."}}},
        {"id": "shelfscene", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "hall", "when": {"go_shelf": True}, "lines": [
            L("N", "Am Fundsachen-Regal steht Herr Becker. Er legt gerade ein Paket ins Fach.", "عند رف الحاجات اللي بتتلاقى واقف هير بيكر. بيحط طرد في الرف.", "Herr Becker is at the lost-property shelf. He's just putting a parcel on it."),
            L("BECKER", "Braun, aber ohne Adresse. Das lag heute Morgen vor der Haustür. Für Jonas ist es leider nicht.", "بني، بس من غير عنوان. ده كان قدام باب العمارة النهارده الصبح. بس للأسف مش بتاع يوناس.", "Brown, but no address. It was outside the front door this morning. It isn't Jonas's, unfortunately."),
            L("N", "Ihr lauft doch noch zum Café. Sofia gibt dir das Paket – mit einem müden Blick auf die Uhr.", "بتجروا برضه على الكافيه. صوفيا بتديك الطرد – وبتبص للساعة وهي تعبانة.", "You run to the café after all. Sofia gives you the parcel – with a tired look at the clock."),
        ], "fx": {"time": 1, "stress": 3, "check": {"find": "done", "describe": "done"}, "inv": ["+jonas_parcel"], "flags": {"saw_unaddressed": True}, "rel": {"sofia": -1},
                  "learn": [{"de": "ohne Adresse", "ar": "من غير عنوان", "en": "without an address"}, {"de": "die Haustür", "ar": "باب العمارة", "en": "front door"}]}},
        {"id": "handover", "scene": 3, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "hall", "lines": [
            L("N", "Endlich: braun, so groß wie ein Schuhkarton, oben ein weißer Aufkleber. Du bringst es zu den Briefkästen. Dort wartet Jonas.", "أخيرًا: بني، قد علبة الجزمة، وعليه ستيكر أبيض من فوق. بتوديه عند صناديق البريد. يوناس مستني هناك.", "At last: brown, as big as a shoebox, a white label on top. You take it to the letterboxes. Jonas is waiting there."),
        ], "fx": {"learn": [{"de": "endlich", "ar": "أخيرًا", "en": "at last"}, {"de": "bringen", "ar": "يجيب / يودّي", "en": "to bring, take"}]}},
        {"id": "gotit", "scene": 3, "kind": "shot", "img": A + "CHAR_01", "cam": "push", "amb": "hall", "lines": [
            L("JONAS", "Mein Kabel! Du bist ein Held. Heute Abend spiele ich das erste Lied für dich.", "الكابل بتاعي! إنت بطل. النهارده بالليل أول أغنية هعزفها عشانك.", "My cable! You're a hero. Tonight I'll play the first song for you."),
            L("JONAS", "Und nächstes Mal lasse ich das Paket gleich ins Café liefern. Versprochen.", "والمرة الجاية هخلي الطرد يتبعت للكافيه على طول. وعد.", "And next time I'll have the parcel delivered straight to the café. Promise."),
        ], "fx": {"rel": {"jonas": 2}, "learn": [{"de": "der Held, -en", "ar": "البطل", "en": "hero"}, {"de": "liefern", "ar": "يوصّل", "en": "to deliver"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "night", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "hall", "lines": [
            L("N", "Spät am Abend kommst du vom Konzert zurück. Im Flur ist es still. Vor deiner Tür steht ein Paket.", "متأخر بالليل بترجع من الحفلة. الطرقة هادية. وقدام بابك فيه طرد.", "Late in the evening you come back from the concert. The hallway is quiet. In front of your door there's a parcel."),
        ], "fx": {"check": {"mystery": "open"}, "learn": [{"de": "spät in der Nacht", "ar": "متأخر بالليل", "en": "late at night"}, {"de": "still", "ar": "هادي", "en": "quiet"}]}},
        {"id": "parcel", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "hall", "lines": [
            L("N", "Braun, ohne Adresse. Am Band hängt ein runder Anhänger.", "بني، من غير عنوان. ومتعلقة في الشريط ميدالية مدورة.", "Brown, no address. A round tag hangs from the string."),
            L("N", "Das Paket aus dem Fundsachen-Regal. Jemand hat es zu dir gebracht.", "ده الطرد اللي كان على رف الحاجات اللي بتتلاقى. حد جابه لحد عندك.", "The parcel from the lost-property shelf. Someone has brought it to you.", when={"saw_unaddressed": True}),
        ], "fx": {"learn": [{"de": "rund", "ar": "مدوّر", "en": "round"}, {"de": "das Band", "ar": "الشريط / الدوبارة", "en": "string, ribbon"}]}},
        {"id": "open", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Du öffnest es auf der Treppe vor dem Haus. Drinnen liegt kein Kabel. Drinnen liegt ein Foto.", "بتفتحه على السلم اللي قدام البيت. جواه مفيش كابل. جواه صورة.", "You open it on the steps outside the house. There's no cable inside. There's a photo inside."),
        ], "fx": {"learn": [{"de": "öffnen", "ar": "يفتح", "en": "to open"}, {"de": "drinnen", "ar": "جوه", "en": "inside"}]}},
        {"id": "photo", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Ein altes Gruppenfoto, schwarz-weiß. Viele Menschen stehen nebeneinander und lachen. Ein Fest.", "صورة جماعية قديمة، أبيض وإسود. ناس كتير واقفين جنب بعض وبيضحكوا. حفلة.", "An old group photo, black and white. Lots of people stand side by side and laugh. A celebration."),
            L("N", "Ganz rechts eine Frau mit hellem Haar. Kennst du sie? Sie sieht ein bisschen aus wie Frau Neumann.", "على اليمين خالص ست شعرها فاتح. تعرفها؟ شبه فراو نويمان شوية.", "Far right, a woman with light hair. Do you know her? She looks a bit like Frau Neumann."),
        ], "fx": {"inv": ["+photo"], "clues": ["community_photo"], "flags": {"hook_s02e04": True}, "check": {"mystery": "done"},
                  "learn": [{"de": "nebeneinander", "ar": "جنب بعض", "en": "side by side"}, {"de": "aussehen wie", "ar": "شبه", "en": "to look like"}]}},
        {"id": "back", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "room", "lines": [
            L("N", "In deinem Zimmer legst du das Foto auf den Tisch, neben den leeren Umschlag vom Bahnhof.", "في أوضتك بتحط الصورة على الترابيزة، جنب الظرف الفاضي بتاع المحطة.", "In your room you put the photo on the table, next to the empty envelope from the station."),
            L("N", "Hinten auf dem Foto, ganz klein: der Kreis mit dem Strich. Und ein Wort: Sonntag.", "ورا الصورة، صغير خالص: الدايرة اللي فيها خط. وكلمة واحدة: الحد.", "On the back of the photo, very small: the circle with the line. And one word: Sunday."),
        ], "fx": {"clues": ["photo_sunday"],
                  "journal": {"de": "Paket ohne Adresse vor meiner Tür: ein altes Gruppenfoto von einem Fest. Hinten: Kreis mit Strich und „Sonntag“.", "ar": "طرد من غير عنوان قدام بابي: صورة جماعية قديمة من حفلة. من ورا: دايرة فيها خط و„الحد“.", "en": "Parcel without an address at my door: an old group photo from a celebration. On the back: circle with a line and “Sunday”."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
