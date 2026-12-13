# BUILD YOUR GERMAN LIFE – Season 1, Episode 3 "The First Morning" (Der erste Morgen)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s01e03/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag).
#
# Canon (package): premise "Navigate the bakery and language-school orientation"; focus "time, transport, ordering";
# hook "A timetable has a handwritten correction". Characters as in CHARACTER_BIBLE.csv: Sofia Keller (café owner,
# warm and brisk, protects her work-life boundaries), Amira Haddad (language-school classmate, lively, self-correcting,
# learns that asking for help is not failure; first appearance), Jonas Richter (learns reliability), Lina Weber.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, Sofia selling rolls
# at the café in the morning, tram line 4 to "Marktplatz", the orientation at 8:00, the fictional prices in Taler, the
# three ways to school, the corrected departure time 7:58 written in the same hand as the hallway note with the key
# (keeps the season canon: whoever writes the notes is never shown).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S01_E03_"
EP = {
    "id": "s01e03", "season": 1, "episode": 3, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Der erste Morgen", "ar": "أول صباح", "en": "The First Morning"},
    "season_title": {"de": "Ein Ort zum Anfangen", "ar": "مكان للبداية", "en": "A Place to Begin"},
    "premise": {"de": "Frühstück beim Bäcker, dann zur Orientierung in der Sprachschule.", "ar": "فطار من عند الفرّان، وبعدها يوم التعريف في مدرسة اللغة.", "en": "Breakfast at the bakery, then the orientation at the language school."},
    "focus": {"de": "Uhrzeit, Verkehrsmittel, bestellen", "ar": "الساعة، المواصلات، الطلب", "en": "time, transport, ordering"},
    "next": {"id": "s01e04", "de": "Der Brief unter der Tür", "ar": "الجواب اللي تحت الباب", "en": "The Letter Under the Door"},
    # used only if the player has no saved life yet (normally the life of episode 2 continues)
    "start": {"day": 3, "block": 0, "money": 40000, "energy": 60, "stress": 35, "confidence": 34, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Sofia adds a pretzel for free
    "events": [{"id": "free_pretzel", "p": 0.5}],
    "focal": {"ACT_01": (35, 40), "ACT_02": (35, 35), "ACT_03": (60, 40), "CHAR_01": (52, 30), "CHAR_02": (58, 35), "CHAR_03": (58, 30),
              "CHAR_04": (40, 35), "CINE_01": (55, 55), "CINE_02": (45, 55), "ENV_01": (55, 50), "ENV_02": (60, 55), "ENV_03": (75, 50),
              "ENV_04": (55, 55), "ENV_05": (45, 60), "PROP_01": (55, 50), "PROP_02": (65, 50), "PROP_03": (35, 50), "PROP_04": (50, 55)},
    "items": {
        "rolls": {"de": "Tüte mit Brötchen", "ar": "كيس عيش فينو", "en": "Bag of rolls", "img": A + "PROP_02"},
        "ticket": {"de": "Fahrkarte (Einzelfahrt)", "ar": "تذكرة (رحلة واحدة)", "en": "Ticket (single journey)", "img": A + "PROP_03"},
        "schedule": {"de": "Kursplan", "ar": "جدول الكورس", "en": "Course timetable", "img": A + "UI_01"},
    },
    "people": [
        {"id": "sofia", "img": A + "CHAR_01", "name": "Sofia Keller", "de": "Café an der Ecke", "ar": "صاحبة الكافيه اللي على الناصية", "en": "Café on the corner"},
        {"id": "amira", "img": A + "CHAR_02", "name": "Amira Haddad", "de": "Neu im Deutschkurs", "ar": "جديدة في كورس الألماني", "en": "New in the German course"},
        {"id": "jonas", "img": A + "CHAR_03", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "lina", "img": A + "CHAR_04", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
    ],
    "checklist": [
        {"id": "breakfast", "de": "Frühstück kaufen", "ar": "تشتري فطار", "en": "Buy breakfast"},
        {"id": "ticket", "de": "Eine Fahrkarte haben", "ar": "يبقى معاك تذكرة", "en": "Have a ticket"},
        {"id": "school", "de": "Um acht Uhr in der Sprachschule sein", "ar": "تكون في مدرسة اللغة الساعة تمانية", "en": "Be at the language school at eight"},
        {"id": "schedule", "de": "Den Kursplan bekommen", "ar": "تاخد جدول الكورس", "en": "Get the course timetable"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 40, "y": 40, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "Haus Morgen"},
        {"id": "cafe", "x": 58, "y": 30, "de": "Café an der Ecke", "ar": "الكافيه اللي على الناصية", "en": "Café on the corner"},
        {"id": "stop", "x": 30, "y": 62, "de": "Haltestelle Lindenstraße", "ar": "محطة ليندن شتراسه", "en": "Lindenstraße stop"},
        {"id": "market", "x": 58, "y": 62, "de": "Marktplatz", "ar": "ميدان السوق", "en": "Market square"},
        {"id": "school", "x": 72, "y": 74, "de": "Sprachschule", "ar": "مدرسة اللغة", "en": "Language school"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Beträge und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S01E03_SC01", "de": "Frühstück", "ar": "الفطار", "en": "Breakfast"},
        {"id": "S01E03_SC02", "de": "An der Haltestelle", "ar": "في المحطة", "en": "At the stop"},
        {"id": "S01E03_SC03", "de": "Amira", "ar": "أميرة", "en": "Amira"},
        {"id": "S01E03_SC04", "de": "Wie kommst du hin?", "ar": "هتروح إزاي؟", "en": "How do you get there?"},
        {"id": "S01E03_SC05", "de": "7:58", "ar": "7:58", "en": "7:58"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "dawn", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Dienstag, halb sieben. Über Rheinstadt geht die Sonne auf.", "يوم التلات، الساعة ستة ونص. الشمس بتطلع على راينشتات.", "Tuesday, half past six. The sun is rising over Rheinstadt."),
            L("N", "Heute ist dein erster Tag in der Sprachschule. Um acht Uhr beginnt die Orientierung.", "النهارده أول يوم ليك في مدرسة اللغة. الساعة تمانية يوم التعريف بيبدأ.", "Today is your first day at the language school. The orientation starts at eight o'clock."),
        ], "fx": {"check": {"breakfast": "open", "school": "open"}, "learn": [{"de": "halb sieben", "ar": "ستة ونص", "en": "half past six"}, {"de": "um acht Uhr", "ar": "الساعة تمانية", "en": "at eight o'clock"}]}},
        {"id": "jonasup", "scene": 0, "kind": "talk", "img": A + "CHAR_03", "who": "jonas", "amb": "room", "lines": [
            L("JONAS", "Du bist schon wach? Respekt. Ich bin auch wach – heute habe ich um neun eine Probe.", "إنت صاحي بدري كده؟ برافو. أنا كمان صاحي – النهارده عندي بروفة الساعة تسعة.", "You're up already? Respect. I'm awake too – I have a rehearsal at nine today."),
        ], "opts": [
            O("how", "Wie komme ich zur Sprachschule?", "Kannst du mir sagen, wie ich am besten zur Sprachschule komme?", "أروح مدرسة اللغة إزاي؟", "How do I get to the language school?",
              reply=[L("JONAS", "Mit der Linie vier, bis Marktplatz. Die fährt alle zehn Minuten. Aber kauf die Fahrkarte vorher!", "بخط أربعة، لحد ميدان السوق. بيعدي كل عشر دقايق. بس اشتري التذكرة قبلها!", "Line four, to Marktplatz. It runs every ten minutes. But buy the ticket beforehand!")],
              fx={"rel": {"jonas": 1}, "flags": {"knows_line4": True}, "learn": [{"de": "Wie komme ich zu …?", "ar": "أروح … إزاي؟", "en": "How do I get to …?"}, {"de": "alle zehn Minuten", "ar": "كل عشر دقايق", "en": "every ten minutes"}, {"de": "die Fahrkarte", "ar": "التذكرة", "en": "ticket"}]}),
            O("time", "Wie lange dauert die Fahrt?", "Weißt du, wie lange man mit der Bahn bis zum Marktplatz braucht?", "المشوار بياخد قد إيه؟", "How long does the journey take?", keep=True,
              reply=[L("JONAS", "Zwanzig Minuten. Zu Fuß über den Markt sind es fünfundzwanzig.", "عشرين دقيقة. ومشي من السوق خمسة وعشرين.", "Twenty minutes. On foot across the market it's twenty-five.")],
              fx={"flags": {"knows_walk": True}, "learn": [{"de": "Wie lange dauert …?", "ar": "… بياخد قد إيه؟", "en": "How long does … take?"}, {"de": "zu Fuß", "ar": "مشي", "en": "on foot"}]}),
            O("bye", "Viel Glück bei der Probe!", "Ich wünsche dir viel Glück bei der Probe!", "بالتوفيق في البروفة!", "Good luck at the rehearsal!",
              reply=[L("JONAS", "Danke! Und dir einen guten ersten Tag. Du schaffst das.", "شكرًا! وإنت يومك الأول يبقى حلو. هتعرف تعملها.", "Thanks! And have a good first day. You can do it.")],
              fx={"rel": {"jonas": 1}, "confidence": 1, "learn": [{"de": "Viel Glück!", "ar": "بالتوفيق!", "en": "Good luck!"}]}),
        ]},
        {"id": "bakery", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "room", "lines": [
            L("N", "Erst Frühstück. Das Café an der Ecke hat schon offen. Morgens gibt es hier frische Brötchen.", "الأول الفطار. الكافيه اللي على الناصية فاتح خلاص. الصبح بيبيعوا هنا عيش فينو طازة.", "Breakfast first. The café on the corner is already open. In the mornings they sell fresh rolls here."),
        ], "hot": {"id": "shelves", "x": 35, "y": 10, "w": 45, "h": 45, "de": "Das Regal", "ar": "الرف", "en": "The shelf",
                   "lines": [L("N", "Brötchen, Brezeln, dunkles Brot. Es riecht warm und süß.", "عيش فينو، وبريتسل، وعيش أسمر. الريحة دافية وحلوة.", "Rolls, pretzels, dark bread. It smells warm and sweet.")],
                   "fx": {"learn": [{"de": "das Brötchen, -", "ar": "العيش الفينو (الصامولي)", "en": "bread roll"}, {"de": "die Brezel, -n", "ar": "البريتسل", "en": "pretzel"}]}}},
        {"id": "order", "scene": 0, "kind": "talk", "img": A + "CHAR_01", "who": "sofia", "amb": "room", "lines": [
            L("SOFIA", "Guten Morgen! Na, schon so früh unterwegs? Was darf’s sein?", "صباح الخير! إيه، نازل بدري كده؟ تحب تاخد إيه؟", "Good morning! Out so early? What can I get you?"),
        ], "opts": [
            O("rolls", "Ich hätte gern zwei Brötchen, bitte.", "Guten Morgen! Ich hätte gern zwei Brötchen und einen Kaffee zum Mitnehmen, bitte.",
              "عايز رغيفين فينو لو سمحتي.", "I'd like two rolls, please.",
              reply=[L("SOFIA", "Gern. Zwei Brötchen, das macht neunzig Cent.", "حاضر. رغيفين، يبقوا تسعين سنت.", "Sure. Two rolls, that's ninety cents."),
                     L("SOFIA", "Und hier, eine Brezel dazu – geschenkt. Für den ersten Schultag!", "وخد كمان بريتسل – هدية. عشان أول يوم مدرسة!", "And here, a pretzel as well – on the house. For the first day of school!", when={"ev": "free_pretzel"})],
              fx={"inv": ["+rolls"], "flags": {"bought_rolls": True}, "energy": 10, "rel": {"sofia": 1}, "check": {"breakfast": "done"}, "price": {"base": 90},
                  "learn": [{"de": "Ich hätte gern …", "ar": "عايز … (بأدب)", "en": "I'd like …"}, {"de": "Das macht …", "ar": "الحساب …", "en": "That comes to …"}]}),
            O("price", "Was kostet ein Brötchen?", "Entschuldigung, was kostet ein Brötchen?", "الرغيف الفينو بكام؟", "How much is a roll?", keep=True,
              reply=[L("SOFIA", "Fünfundvierzig Cent. Die Brezel kostet einen Taler zehn.", "خمسة وأربعين سنت. والبريتسل بتالر وعشرة.", "Forty-five cents. The pretzel costs one thaler ten.")],
              fx={"learn": [{"de": "Was kostet …?", "ar": "… بكام؟", "en": "How much is …?"}, {"de": "der Cent", "ar": "السنت", "en": "cent"}]}),
            O("tram", "Wissen Sie, wann die Linie vier fährt?", "Darf ich noch etwas fragen? Wann fährt die Linie vier zum Marktplatz?", "حضرتك تعرفي خط أربعة بيعدي إمتى؟", "Do you know when line four runs?", keep=True,
              reply=[L("SOFIA", "Um sieben Uhr fünfzig ist eine gute Bahn. Aber ich muss gleich weiter – um acht kommen die Lieferungen.", "الساعة تمانية إلا عشرة (٧:٥٠) فيه ترام كويس. بس لازم أكمّل شغلي دلوقتي – الساعة تمانية الطلبيات بتيجي.", "At seven fifty there's a good tram. But I have to move on in a moment – the deliveries come at eight.")],
              fx={"flags": {"knows_750": True}, "learn": [{"de": "Wann fährt …?", "ar": "… بيعدي إمتى؟", "en": "When does … run?"}, {"de": "sieben Uhr fünfzig", "ar": "تمانية إلا عشرة (٧:٥٠)", "en": "seven fifty (7:50)"}]}),
        ]},
        {"id": "handover", "scene": 0, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "room", "when": {"bought_rolls": True}, "lines": [
            L("N", "Sofia gibt dir die Tüte über die Theke. Die Brötchen sind noch warm.", "صوفيا بتديك الكيس من على الترابيزة. العيش لسه سخن.", "Sofia hands you the bag across the counter. The rolls are still warm."),
        ], "fx": {"learn": [{"de": "die Tüte, -n", "ar": "الكيس", "en": "bag"}, {"de": "warm", "ar": "سخن / دافي", "en": "warm"}]}},
        {"id": "eat", "scene": 0, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "when": {"bought_rolls": True}, "lines": [
            L("N", "Du isst ein Brötchen im Gehen. Frühstück auf Deutsch: schnell, warm und ein bisschen krümelig.", "بتاكل رغيف وإنت ماشي. فطار على الطريقة الألماني: سريع، وسخن، وبيفتفت شوية.", "You eat a roll on the go. Breakfast German style: quick, warm and a bit crumbly."),
        ], "fx": {"learn": [{"de": "im Gehen", "ar": "وإنت ماشي", "en": "on the go, while walking"}, {"de": "das Frühstück", "ar": "الفطار", "en": "breakfast"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "stop", "scene": 1, "kind": "explore", "img": A + "ENV_03", "amb": "street", "need": 3, "lines": [
            L("N", "Haltestelle Lindenstraße. Nebel. Noch niemand da. Schau dich um.", "محطة ليندن شتراسه. شبورة. لسه محدش هنا. بص حواليك.", "Lindenstraße stop. Fog. Nobody here yet. Look around."),
        ], "spots": [
            {"id": "timetable", "x": 66, "y": 22, "w": 22, "h": 38, "de": "Fahrplan", "ar": "جدول المواعيد", "en": "Timetable", "insert": A + "PROP_01",
             "lines": [L("N", "Der Fahrplan: Linie vier, alle zehn Minuten. Bei sieben Uhr fünfzig hat jemand mit Kuli etwas korrigiert.", "جدول المواعيد: خط أربعة، كل عشر دقايق. عند ٧:٥٠ حد صلّح حاجة بالقلم الجاف.", "The timetable: line four, every ten minutes. At seven fifty someone has corrected something with a pen.")],
             "fx": {"clues": ["timetable_correction"], "learn": [{"de": "der Fahrplan", "ar": "جدول المواعيد", "en": "timetable"}, {"de": "korrigieren", "ar": "يصلّح / يصحّح", "en": "to correct"}],
                    "journal": {"de": "Fahrplan Lindenstraße: Bei 7:50 hat jemand von Hand etwas korrigiert.", "ar": "جدول محطة ليندن شتراسه: عند ٧:٥٠ حد صلّح حاجة بخط إيده.", "en": "Lindenstraße timetable: someone has corrected something by hand at 7:50."}}},
            {"id": "machine", "x": 80, "y": 45, "w": 18, "h": 30, "de": "Fahrkartenautomat", "ar": "مكنة التذاكر", "en": "Ticket machine", "insert": A + "PROP_03",
             "lines": [L("N", "Am Automaten kaufst du eine Einzelfahrt. Drei Taler zwanzig. Die Karte ist eine Stunde gültig.", "من المكنة بتشتري تذكرة رحلة واحدة. تلاتة تالر وعشرين. التذكرة صالحة ساعة.", "At the machine you buy a single ticket. Three thalers twenty. The ticket is valid for one hour.")],
             "fx": {"inv": ["+ticket"], "check": {"ticket": "done"}, "price": {"base": 320},
                    "learn": [{"de": "die Einzelfahrt", "ar": "رحلة واحدة", "en": "single journey"}, {"de": "gültig", "ar": "صالح", "en": "valid"}]}},
            {"id": "tracks", "x": 30, "y": 60, "w": 36, "h": 38, "de": "Schienen", "ar": "القضبان", "en": "Tracks",
             "lines": [L("N", "Die Schienen glänzen nass. Von links kommt die Bahn – irgendwann.", "القضبان بتلمع من المية. الترام هييجي من الشمال – في وقت ما.", "The tracks shine wet. The tram comes from the left – at some point.")],
             "fx": {"learn": [{"de": "die Straßenbahn / die Bahn", "ar": "الترام", "en": "tram"}, {"de": "von links", "ar": "من الشمال", "en": "from the left"}]}},
            {"id": "bench", "x": 70, "y": 58, "w": 26, "h": 18, "de": "Bank", "ar": "الدكة", "en": "Bench",
             "lines": [L("N", "Auf der Bank liegt eine Zeitung von gestern. Seite drei: „Baustelle am Marktplatz“.", "على الدكة جرنال من امبارح. صفحة تلاتة: „شغل في ميدان السوق“.", "On the bench there's yesterday's newspaper. Page three: “Roadworks at Marktplatz”.")],
             "fx": {"clues": ["roadworks"], "learn": [{"de": "die Baustelle, -n", "ar": "مكان فيه شغل / تكسير", "en": "roadworks, building site"}, {"de": "gestern", "ar": "امبارح", "en": "yesterday"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "amiraarrives", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Eine junge Frau mit Locken steht vor dem Fahrplan. Sie liest, runzelt die Stirn, liest noch einmal.", "بنت شعرها كيرلي واقفة قدام جدول المواعيد. بتقرا، وبتكشّر، وبتقرا تاني.", "A young woman with curls is standing in front of the timetable. She reads, frowns, reads again."),
        ]},
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Entschuldigung – fährt diese Bahn zur Sprachschule? Ich bin seit … nein: Ich wohne seit drei Wochen hier. Aber heute ist mein erster Kurstag.", "لو سمحت – الترام ده رايح مدرسة اللغة؟ أنا من … لأ: أنا ساكنة هنا من تلات أسابيع. بس النهارده أول يوم ليا في الكورس.", "Excuse me – does this tram go to the language school? I've been … no: I've lived here for three weeks. But today is my first course day."),
        ], "opts": [
            O("same", "Ich auch! Linie vier, bis Marktplatz.", "Ich auch! Wir nehmen die Linie vier und steigen am Marktplatz aus.", "وأنا كمان! خط أربعة، لحد ميدان السوق.", "Me too! Line four, to Marktplatz.",
              reply=[L("AMIRA", "Oh, zum Glück! Dann fahren wir zusammen. Ich bin Amira.", "يا سلام، الحمد لله! يبقى نروح سوا. أنا أميرة.", "Oh, thank goodness! Then we'll go together. I'm Amira.")],
              when={"knows_line4": True},
              fx={"rel": {"amira": 2}, "confidence": 2, "flags": {"met_amira": True}, "learn": [{"de": "aussteigen", "ar": "ينزل (من المواصلة)", "en": "to get off"}, {"de": "zum Glück", "ar": "الحمد لله / لحسن الحظ", "en": "luckily"}]}),
            O("together", "Ich weiß es nicht genau. Lesen wir zusammen?", "Ich bin mir nicht sicher. Sollen wir zusammen auf den Fahrplan schauen?", "مش متأكد. نقرا سوا؟", "I'm not sure. Shall we read it together?",
              reply=[L("AMIRA", "Gute Idee. Ich frage nicht gern – ich denke immer, das ist peinlich. Ich bin Amira.", "فكرة حلوة. أنا مش بحب أسأل – دايمًا بحس إن ده محرج. أنا أميرة.", "Good idea. I don't like asking – I always think it's embarrassing. I'm Amira.")],
              fx={"rel": {"amira": 3}, "flags": {"met_amira": True, "amira_opened": True}, "learn": [{"de": "Sollen wir …?", "ar": "نـ… سوا؟", "en": "Shall we …?"}, {"de": "peinlich", "ar": "محرج", "en": "embarrassing"}]}),
            O("slow", "Wie bitte? Langsamer, bitte.", "Entschuldigung, können Sie bitte etwas langsamer sprechen?", "نعم؟ براحة شوية لو سمحتي.", "Sorry? Slower, please.", keep=True,
              reply=[L("AMIRA", "Ah, ja, klar. Diese Bahn. Zur Sprachschule?", "آه، أكيد. الترام ده. رايح مدرسة اللغة؟", "Ah, yes, sure. This tram. To the language school?")],
              fx={"confidence": 1, "learn": [{"de": "Langsamer, bitte.", "ar": "براحة لو سمحت.", "en": "Slower, please."}]}),
        ]},
        {"id": "amiraworry", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Und ich habe noch keinen Kursplan. Die Schule hat ihn geschickt, aber die E-Mail ist weg. Was mache ich jetzt?", "وكمان لسه معييش جدول الكورس. المدرسة بعتته، بس الإيميل راح. أعمل إيه دلوقتي؟", "And I don't have a course timetable yet. The school sent it, but the e-mail is gone. What do I do now?"),
        ], "opts": [
            O("ask", "Wir fragen heute im Büro. Das ist normal.", "Wir können heute einfach im Büro nachfragen. Fragen ist ganz normal.", "هنسأل النهارده في المكتب. ده عادي.", "We'll ask at the office today. That's normal.",
              reply=[L("AMIRA", "Du hast recht. Fragen ist kein Fehler. Danke.", "عندك حق. السؤال مش غلط. شكرًا.", "You're right. Asking isn't a mistake. Thanks.")],
              fx={"rel": {"amira": 2}, "flags": {"amira_ask": True}, "check": {"schedule": "open"}, "learn": [{"de": "nachfragen", "ar": "يسأل / يستفسر", "en": "to ask, enquire"}, {"de": "Du hast recht.", "ar": "عندك حق.", "en": "You're right."}]}),
            O("photo", "Du kannst ein Foto von meinem Plan machen.", "Wenn ich meinen Plan bekomme, kannst du gern ein Foto davon machen.", "ممكن تصوّري جدولي.", "You can take a photo of my timetable.",
              reply=[L("AMIRA", "Wirklich? Das ist lieb. Ich zeichne dir dafür einen Stadtplan. Ich zeichne immer.", "بجد؟ ده لطف منك. وأنا هرسملك خريطة للبلد. أنا دايمًا برسم.", "Really? That's kind. In return I'll draw you a map of the town. I'm always drawing.")],
              fx={"rel": {"amira": 2}, "flags": {"share_plan": True}, "check": {"schedule": "open"}, "learn": [{"de": "ein Foto machen", "ar": "يصوّر", "en": "to take a photo"}, {"de": "zeichnen", "ar": "يرسم", "en": "to draw"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "late", "scene": 3, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Sieben Uhr fünfzig. Keine Bahn. Auf der Anzeige steht: „Verspätung“.", "الساعة ٧:٥٠. مفيش ترام. على الشاشة مكتوب: „تأخير“.", "Seven fifty. No tram. The display says: “Delay”."),
            L("AMIRA", "Oh nein. Um acht beginnt die Orientierung!", "يا خبر. الساعة تمانية يوم التعريف بيبدأ!", "Oh no. The orientation starts at eight!"),
        ], "fx": {"stress": 5, "learn": [{"de": "die Verspätung", "ar": "التأخير", "en": "delay"}]}},
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_03", "amb": "street", "lines": [
            L("N", "Wie kommt ihr zur Sprachschule?", "هتروحوا مدرسة اللغة إزاي؟", "How do you get to the language school?"),
        ], "opts": [
            {"id": "wait", "img": A + "CINE_02", "de": "Auf die Bahn warten", "ar": "تستنوا الترام", "en": "Wait for the tram",
             "x": {"de": "Die Fahrkarte hast du schon. Keine Kraft nötig – aber wann kommt die Bahn wirklich?", "ar": "التذكرة معاك خلاص. مش محتاج مجهود – بس الترام هييجي إمتى بجد؟", "en": "You already have the ticket. No effort needed – but when will the tram really come?"},
             "fx": {"flags": {"took_tram": True}, "stress": 3}},
            {"id": "walk", "img": A + "ENV_05", "de": "Zu Fuß über den Markt", "ar": "مشي من السوق", "en": "Walk across the market",
             "x": {"de": "Fünfundzwanzig Minuten. Das kostet Kraft, aber du bist sicher pünktlich – fast.", "ar": "خمسة وعشرين دقيقة. ده بياخد مجهود، بس أكيد هتوصل في الميعاد – تقريبًا.", "en": "Twenty-five minutes. That takes energy, but you'll surely be on time – almost."},
             "fx": {"energy": -10, "confidence": 2, "flags": {"walked": True}},
             "show": {"energy": "−10"}},
            {"id": "write", "img": A + "PROP_04", "de": "Der Schule schreiben und warten", "ar": "تبعتوا للمدرسة وتستنوا", "en": "Write to the school and wait",
             "x": {"de": "Eine kurze, höfliche Nachricht: Ihr kommt später. Ihr seid spät – aber die Schule weiß Bescheid.", "ar": "رسالة قصيرة ومؤدبة: إنكم هتتأخروا. هتتأخروا فعلًا – بس المدرسة عارفة.", "en": "A short, polite message: you're coming later. You'll be late – but the school knows."},
             "fx": {"flags": {"took_tram": True, "wrote_school": True}, "confidence": 1, "rel": {"amira": 1}}},
        ]},
        # wait: the tram comes at 7:58 – exactly the corrected time
        {"id": "tram", "scene": 3, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "when": {"took_tram": True}, "lines": [
            L("N", "Um sieben Uhr achtundfünfzig kommt die Bahn. Ihr steigt ein. Zwanzig Minuten bis Marktplatz.", "الساعة ٧:٥٨ الترام بييجي. بتركبوا. عشرين دقيقة لحد ميدان السوق.", "At seven fifty-eight the tram comes. You get on. Twenty minutes to Marktplatz."),
        ], "fx": {"time": 1, "learn": [{"de": "einsteigen", "ar": "يركب", "en": "to get on"}, {"de": "sieben Uhr achtundfünfzig", "ar": "تمانية إلا دقيقتين (٧:٥٨)", "en": "seven fifty-eight"}]}},
        {"id": "message", "scene": 3, "kind": "talk", "img": A + "PROP_04", "who": "amira", "amb": "street", "when": {"wrote_school": True}, "lines": [
            L("AMIRA", "Was schreiben wir? Ich will nicht unhöflich sein.", "نكتب إيه؟ مش عايزة أبقى قليلة الذوق.", "What do we write? I don't want to be rude."),
        ], "opts": [
            O("polite", "Guten Morgen, die Bahn hat Verspätung. Wir kommen etwa zwanzig Minuten später.", "Guten Morgen, leider hat die Linie vier Verspätung. Wir kommen etwa zwanzig Minuten später. Entschuldigung!",
              "صباح الخير، الترام متأخر. هنيجي متأخرين حوالي عشرين دقيقة.", "Good morning, the tram is delayed. We'll be about twenty minutes late.",
              reply=[L("AMIRA", "Perfekt. Kurz und klar. Und schon eine Antwort: „Kein Problem, danke für die Info!“", "تمام. قصيرة وواضحة. وجالنا رد كمان: „مفيش مشكلة، شكرًا على المعلومة!“", "Perfect. Short and clear. And already an answer: “No problem, thanks for letting us know!”")],
              fx={"confidence": 2, "flags": {"school_informed": True}, "learn": [{"de": "Wir kommen später.", "ar": "هنيجي متأخرين.", "en": "We'll come later."}, {"de": "etwa", "ar": "حوالي", "en": "about, roughly"}]}),
            O("short", "Bahn kaputt. Später.", "Bahn kaputt, wir kommen später.", "الترام بايظ. بعدين.", "Tram broken. Later.", keep=True, model=False,
              reply=[L("AMIRA", "Hm, das ist ein bisschen kurz, oder? Mit „Guten Morgen“ und „leider“ klingt es freundlicher.", "همم، دي قصيرة شوية، مش كده؟ بـ„صباح الخير“ و„للأسف“ هتبان ألطف.", "Hm, that's a bit short, isn't it? With “Good morning” and “unfortunately” it sounds friendlier.")],
              fx={"learn": [{"de": "leider", "ar": "للأسف", "en": "unfortunately"}]}),
        ]},
        # walk: across the market, Lina is buying for the courtyard party
        {"id": "market", "scene": 3, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "when": {"walked": True}, "lines": [
            L("N", "Der Markt baut gerade auf. Obst, Gemüse, Blumen. Ihr geht schnell.", "السوق لسه بيتفرش. فاكهة، وخضار، وورد. بتمشوا بسرعة.", "The market is just setting up. Fruit, vegetables, flowers. You walk fast."),
        ], "fx": {"time": 1, "check": {"school": "done"}, "learn": [{"de": "das Obst", "ar": "الفاكهة", "en": "fruit"}, {"de": "das Gemüse", "ar": "الخضار", "en": "vegetables"}]}},
        {"id": "linamarket", "scene": 3, "kind": "talk", "img": A + "CHAR_04", "who": "lina", "amb": "street", "when": {"walked": True}, "lines": [
            L("LINA", "Hey! Du hier? Ich kaufe Blumen für Samstag. Ihr seid aber schnell unterwegs!", "هاي! إنت هنا؟ أنا بشتري ورد عشان السبت. بس إنتو ماشيين بسرعة!", "Hey! You here? I'm buying flowers for Saturday. You're in a hurry, though!"),
            L("LINA", "Denk an Samstag, ja? Um drei Uhr im Hof!", "متنساش السبت، ماشي؟ الساعة تلاتة في الحوش!", "Remember Saturday, okay? Three o'clock in the courtyard!", when={"helps_hoffest": True}),
        ], "opts": [
            O("hurry", "Wir sind spät dran! Bis später!", "Tut mir leid, wir sind spät dran. Bis später!", "إحنا متأخرين! أشوفك بعدين!", "We're running late! See you later!",
              reply=[L("LINA", "Dann los! Rechts an der Apotheke vorbei, das ist kürzer.", "يلا بسرعة! يمين جنب الصيدلية، ده أقصر.", "Off you go then! Right past the pharmacy, that's shorter.")],
              fx={"rel": {"lina": 1}, "learn": [{"de": "spät dran sein", "ar": "يكون متأخر", "en": "to be running late"}, {"de": "rechts", "ar": "يمين", "en": "right"}]}),
            O("intro", "Das ist Amira, aus meinem Kurs.", "Darf ich vorstellen? Das ist Amira, sie ist in meinem Kurs.", "دي أميرة، معايا في الكورس.", "This is Amira, from my course.",
              reply=[L("LINA", "Hallo Amira! Komm doch am Samstag auch zum Hoffest.", "أهلًا يا أميرة! تعالي إنتي كمان حفلة الحوش يوم السبت.", "Hi Amira! Why don't you come to the courtyard party on Saturday too?")],
              fx={"rel": {"lina": 1, "amira": 1}, "flags": {"amira_invited": True}, "learn": [{"de": "Darf ich vorstellen?", "ar": "أعرّفك؟", "en": "May I introduce …?"}]}),
        ]},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "school", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "room", "lines": [
            L("N", "Die Sprachschule. Jacken an der Garderobe, ein leerer Raum, ein Whiteboard.", "مدرسة اللغة. جواكت على الشماعة، فصل فاضي، وسبورة بيضا.", "The language school. Jackets on the coat rack, an empty room, a whiteboard."),
            L("N", "Ihr kommt um acht Uhr fünf. Die Orientierung hat gerade angefangen.", "بتوصلوا الساعة تمانية وخمسة. يوم التعريف لسه بادئ.", "You arrive at five past eight. The orientation has just started.", when={"walked": True}),
            L("N", "Ihr kommt um acht Uhr zwanzig. Die anderen sitzen schon.", "بتوصلوا الساعة تمانية وتلت. الباقيين قاعدين خلاص.", "You arrive at twenty past eight. The others are already sitting down.", when={"took_tram": True}),
        ], "fx": {"learn": [{"de": "acht Uhr fünf", "ar": "تمانية وخمسة", "en": "five past eight"}, {"de": "acht Uhr zwanzig", "ar": "تمانية وتلت", "en": "twenty past eight"}]}},
        {"id": "orientation", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "room", "lines": [
            L("N", "Die Lehrerin lächelt: „Kein Problem. Die Linie vier – das kennen wir.“", "المدرسة بتبتسم: „مفيش مشكلة. خط أربعة – عارفينه.“", "The teacher smiles: “No problem. Line four – we know all about that.”", when={"school_informed": True}),
            L("N", "Die Lehrerin schaut kurz auf die Uhr. Ihr setzt euch leise nach hinten.", "المدرسة بتبص على الساعة بسرعة. بتقعدوا ورا بهدوء.", "The teacher glances at the clock. You quietly sit down at the back.", when={"took_tram": True, "nflag": "school_informed"}),
            L("N", "Jede Person bekommt einen Kursplan: Montag bis Freitag, neun bis zwölf Uhr.", "كل واحد بياخد جدول الكورس: من الاتنين للجمعة، من تسعة لاتناشر.", "Everyone gets a course timetable: Monday to Friday, nine to twelve."),
        ], "fx": {"inv": ["+schedule"], "check": {"schedule": "done"}, "confidence": 2,
                  "learn": [{"de": "der Kursplan", "ar": "جدول الكورس", "en": "course timetable"}, {"de": "von Montag bis Freitag", "ar": "من الاتنين للجمعة", "en": "from Monday to Friday"}],
                  "journal": {"de": "Kurs: Montag bis Freitag, 9–12 Uhr. Amira ist in meinem Kurs.", "ar": "الكورس: من الاتنين للجمعة، ٩–١٢. أميرة معايا في الكورس.", "en": "Course: Monday to Friday, 9–12. Amira is in my course."}}},
        {"id": "amiraplan", "scene": 4, "kind": "shot", "img": A + "UI_01", "cam": "still", "amb": "room", "lines": [
            L("AMIRA", "Ich habe im Büro gefragt. Hier ist mein Plan! War gar nicht schlimm.", "سألت في المكتب. ده جدولي! مكانش صعب خالص.", "I asked at the office. Here's my timetable! It wasn't bad at all.", when={"amira_ask": True}),
            L("AMIRA", "Darf ich ein Foto von deinem Plan machen? Dann zeichne ich dir den Stadtplan.", "ممكن أصوّر جدولك؟ وأنا أرسملك الخريطة.", "May I take a photo of your timetable? Then I'll draw you the map.", when={"share_plan": True}),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "Das war gar nicht schlimm.", "ar": "مكانش وحش خالص.", "en": "That wasn't bad at all."}]}},
        {"id": "sketch", "scene": 4, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "room", "lines": [
            L("AMIRA", "Weißt du, was komisch ist? Am Fahrplan hat jemand sieben Uhr fünfzig durchgestrichen. Daneben steht: sieben Uhr achtundfünfzig.", "عارف إيه الغريب؟ في جدول المواعيد حد شطب ٧:٥٠. وجنبها مكتوب: ٧:٥٨.", "You know what's strange? On the timetable someone crossed out seven fifty. Next to it it says: seven fifty-eight."),
            L("AMIRA", "Und die Bahn kam wirklich um sieben Uhr achtundfünfzig. Wer weiß so etwas vorher?", "والترام جه فعلًا الساعة ٧:٥٨. مين يعرف حاجة زي دي قبلها؟", "And the tram really came at seven fifty-eight. Who knows something like that in advance?"),
        ], "fx": {"learn": [{"de": "durchstreichen", "ar": "يشطب", "en": "to cross out"}, {"de": "vorher", "ar": "قبلها", "en": "beforehand"}]}},
        {"id": "correction", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "overlay": {"x": 66, "y": 74, "t": "7:58", "rot": -8}, "lines": [
            L("N", "Auf dem Heimweg siehst du den Fahrplan noch einmal an. „7:58“, mit Kuli. Daneben ein kleiner Schlüssel.", "وإنت راجع بتبص على جدول المواعيد تاني. „٧:٥٨“ بالقلم الجاف. وجنبها مفتاح صغير مرسوم.", "On the way home you look at the timetable again. “7:58”, in pen. Next to it, a small key."),
            L("N", "Die Schrift kennst du. Dieselbe Schrift wie auf dem Zettel im Flur.", "الخط ده إنت عارفه. نفس الخط اللي على الورقة في الطرقة.", "You know this handwriting. The same handwriting as on the note in the hallway."),
        ], "fx": {"clues": ["same_handwriting"], "flags": {"hook_s01e03": True},
                  "journal": {"de": "Fahrplan: 7:50 durchgestrichen, „7:58“ und ein kleiner Schlüssel. Die Bahn kam um 7:58. Gleiche Schrift wie auf dem Zettel im Flur.", "ar": "جدول المواعيد: ٧:٥٠ متشطبة، و„٧:٥٨“ ومفتاح صغير. الترام جه ٧:٥٨. نفس الخط اللي على الورقة في الطرقة.", "en": "Timetable: 7:50 crossed out, “7:58” and a small key. The tram came at 7:58. Same handwriting as on the note in the hallway."},
                  "learn": [{"de": "die Schrift", "ar": "الخط (خط الإيد)", "en": "handwriting"}, {"de": "dieselbe", "ar": "نفس الـ", "en": "the same"}]}},
        {"id": "evening", "scene": 4, "kind": "talk", "img": A + "ENV_02", "who": "sofia", "amb": "room", "lines": [
            L("SOFIA", "Na, wie war der erste Tag? Ich mache gleich zu – um sechs ist bei mir Feierabend. Wirklich.", "ها، أول يوم كان عامل إيه؟ أنا هقفل دلوقتي – الساعة ستة بخلص شغل. بجد.", "So, how was the first day? I'm closing soon – at six I finish work. Really."),
        ], "opts": [
            O("good", "Gut! Ich habe eine Freundin aus dem Kurs.", "Richtig gut! Ich habe schon jemanden aus meinem Kurs kennengelernt.", "حلو! بقى عندي صاحبة من الكورس.", "Good! I've got a friend from the course.", when={"met_amira": True},
              reply=[L("SOFIA", "Schön! Bring sie mal mit. Aber vor sechs, ja?", "حلو! هاتها معاك مرة. بس قبل الستة، ماشي؟", "Nice! Bring her along some time. But before six, okay?")],
              fx={"rel": {"sofia": 1}, "learn": [{"de": "kennenlernen", "ar": "يتعرّف على", "en": "to get to know"}, {"de": "der Feierabend", "ar": "خلصان الشغل (آخر اليوم)", "en": "end of the working day"}]}),
            O("timetable", "Wer schreibt am Fahrplan Zeiten dazu?", "Darf ich etwas fragen? Wissen Sie, wer am Fahrplan in der Lindenstraße Zeiten korrigiert?", "مين بيكتب مواعيد على جدول المحطة؟", "Who writes times on the timetable?", when={"hook_s01e03": True},
              reply=[L("SOFIA", "Am Fahrplan? Hm. Manche Leute hier wissen Dinge früher als andere. Aber heute ist Feierabend – frag mich morgen.", "على جدول المواعيد؟ همم. فيه ناس هنا بتعرف الحاجات قبل غيرها. بس النهارده خلصت شغل – اسألني بكرة.", "On the timetable? Hm. Some people here know things earlier than others. But I'm done for today – ask me tomorrow.")],
              fx={"rel": {"sofia": 1}, "flags": {"asked_sofia_timetable": True}, "clues": ["sofia_knows_more"],
                  "journal": {"de": "Sofia: „Manche Leute hier wissen Dinge früher als andere.“ Morgen fragen.", "ar": "صوفيا: „فيه ناس هنا بتعرف الحاجات قبل غيرها.“ أسألها بكرة.", "en": "Sofia: “Some people here know things earlier than others.” Ask tomorrow."},
                  "learn": [{"de": "früher als …", "ar": "قبل … (أبدر من)", "en": "earlier than …"}, {"de": "morgen", "ar": "بكرة", "en": "tomorrow"}]}),
            O("bye", "Dann schönen Feierabend!", "Dann wünsche ich Ihnen einen schönen Feierabend!", "طب يومك حلو بعد الشغل!", "Then enjoy your evening off!",
              reply=[L("SOFIA", "Danke! Das hört man selten. Bis morgen!", "شكرًا! دي حاجة نادرًا ما بسمعها. أشوفك بكرة!", "Thanks! You don't hear that often. See you tomorrow!")],
              fx={"rel": {"sofia": 2}, "flags": {"respected_sofia": True}, "learn": [{"de": "Schönen Feierabend!", "ar": "يومك حلو بعد الشغل!", "en": "Enjoy your evening off!"}]}),
        ]},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "CINE_01"},
    ],
}
