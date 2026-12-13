# BUILD YOUR GERMAN LIFE – Season 2, Episode 5 "Sunday at the Riverside" (Sonntag am Fluss) – season finale
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s02e05/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Join a community event"; focus "small talk, invitations"; hook / season finale "The photo
# shows the room before closure". Canonical mystery: Room 0 is the old community learning room of Haus Morgen, never
# reopened; a former volunteer sends indirect messages (never shown, only the envelope / key-tag motif). Characters as
# in CHARACTER_BIBLE.csv: Lina Weber (community connector), Amira Haddad, Jonas Richter, Sofia Keller (protects her free
# time); Frau Neumann has no picture in this episode's set, so she is only heard.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the neighbourhood
# picnic by the river that Lina organises, the invitation cards, the small-talk lines, the three ways to invite Frau
# Neumann, the shower in the afternoon, the envelope next to your forgotten keys and the photo of the furnished room.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S02_E05_"
EP = {
    "id": "s02e05", "season": 2, "episode": 5, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Sonntag am Fluss", "ar": "الحد على النهر", "en": "Sunday at the Riverside"},
    "season_title": {"de": "Die Stadt hat einen Rhythmus", "ar": "المدينة ليها إيقاع", "en": "The City Has a Rhythm"},
    "premise": {"de": "Ein Nachbarschaftsfest am Fluss: einladen, plaudern, dazugehören.", "ar": "حفلة جيران على النهر: تعزم، وتدردش، وتبقى جزء من المكان.", "en": "A neighbourhood picnic by the river: inviting, chatting, belonging."},
    "focus": {"de": "Smalltalk, Einladungen", "ar": "الدردشة الخفيفة، العزومات", "en": "small talk, invitations"},
    "next": {"id": "s03e01", "de": "Aushilfe gesucht", "ar": "مطلوب مساعد", "en": "A Help Wanted Sign"},
    # used only if the player has no saved life yet (normally the life of S02E04 continues)
    "start": {"day": 21, "block": 0, "money": 33500, "energy": 64, "stress": 32, "confidence": 48, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Frau Neumann reads Lina's message in time
    "events": [{"id": "neumann_reads", "p": 0.5}],
    "focal": {"ACT_01": (45, 35), "ACT_02": (40, 40), "ACT_03": (35, 35), "CHAR_01": (35, 35), "CHAR_02": (25, 35), "CHAR_03": (55, 35),
              "CHAR_04": (40, 35), "CINE_01": (50, 55), "CINE_02": (40, 50), "ENV_01": (40, 55), "ENV_02": (40, 50), "ENV_03": (55, 60),
              "ENV_04": (35, 55), "ENV_05": (45, 50), "PROP_01": (35, 55), "PROP_02": (60, 50), "PROP_03": (30, 50), "PROP_04": (45, 70)},
    "items": {
        "invites": {"de": "Einladungskarten", "ar": "كروت عزومة", "en": "Invitation cards", "img": A + "PROP_02"},
        "room_photo": {"de": "Foto: der Raum vor der Schließung", "ar": "صورة: الأوضة قبل ما تتقفل", "en": "Photo: the room before it closed", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Nachbarin, organisiert das Fest", "ar": "جارة، بتنظّم الحفلة", "en": "Neighbour, organising the picnic"},
        {"id": "amira", "img": A + "CHAR_01", "name": "Amira Haddad", "de": "Aus deinem Deutschkurs", "ar": "معاك في كورس الألماني", "en": "From your German course"},
        {"id": "jonas", "img": A + "CHAR_03", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "sofia", "img": A + "CHAR_04", "name": "Sofia Keller", "de": "Hat ein Café", "ar": "عندها كافيه", "en": "Runs a café"},
    ],
    "checklist": [
        {"id": "invite", "de": "Einladungen verteilen", "ar": "توزّع العزومات", "en": "Hand out invitations"},
        {"id": "chat", "de": "Mit drei Leuten plaudern", "ar": "تدردش مع تلات أشخاص", "en": "Chat with three people"},
        {"id": "photo", "de": "Das Foto auf der Bank verstehen", "ar": "تفهم الصورة اللي على الدكة", "en": "Make sense of the photo on the bench"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "lawn", "x": 40, "y": 45, "de": "Wiese mit Musikpavillon", "ar": "النجيلة والكشك الموسيقي", "en": "Lawn with bandstand"},
        {"id": "bridge", "x": 55, "y": 55, "de": "Alte Steinbrücke", "ar": "الكوبري الحجر القديم", "en": "Old stone bridge"},
        {"id": "terrace", "x": 70, "y": 75, "de": "Café-Terrasse am Ufer", "ar": "تراس الكافيه على الشط", "en": "Café terrace by the river"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S02E05_SC01", "de": "Sonntagmorgen", "ar": "الحد الصبح", "en": "Sunday morning"},
        {"id": "S02E05_SC02", "de": "Auf der Wiese", "ar": "على النجيلة", "en": "On the lawn"},
        {"id": "S02E05_SC03", "de": "Plaudern", "ar": "دردشة", "en": "Chatting"},
        {"id": "S02E05_SC04", "de": "Wer fehlt noch?", "ar": "مين لسه ناقص؟", "en": "Who's still missing?"},
        {"id": "S02E05_SC05", "de": "Der Raum vor der Schließung", "ar": "الأوضة قبل ما تتقفل", "en": "The room before it closed"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "morning", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Sonntag. Über dem Fluss liegt noch Nebel. Auf dem Weg am Ufer ist es ganz still.", "الحد. لسه فيه شبورة فوق النهر. والطريق اللي على الشط هادي خالص.", "Sunday. There's still mist over the river. The path along the bank is completely quiet."),
            L("N", "Auf dem Foto stand: Sonntag. Und heute ist das Nachbarschaftsfest am Fluss.", "على الصورة كان مكتوب: الحد. والنهارده حفلة الجيران على النهر.", "The photo said: Sunday. And today is the neighbourhood picnic by the river."),
        ], "hot": {"id": "bridge", "x": 52, "y": 40, "w": 30, "h": 16, "de": "Die Brücke", "ar": "الكوبري", "en": "The bridge",
                   "lines": [L("N", "Eine alte Steinbrücke mit fünf Bögen. Darüber fährt keine Straßenbahn – nur Fahrräder.", "كوبري حجر قديم بخمس قواصر. مفيش ترام بيعدّي عليه – عجل بس.", "An old stone bridge with five arches. No tram crosses it – only bicycles.")],
                   "fx": {"learn": [{"de": "die Brücke, -n", "ar": "الكوبري", "en": "bridge"}, {"de": "das Ufer, -", "ar": "الشط", "en": "riverbank"}]}},
         "fx": {"learn": [{"de": "der Nebel", "ar": "الشبورة", "en": "mist, fog"}, {"de": "das Nachbarschaftsfest", "ar": "حفلة الجيران", "en": "neighbourhood party"}]}},
        {"id": "linatalk", "scene": 0, "kind": "talk", "img": A + "CHAR_02", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Da bist du ja! Ich habe noch zehn Einladungen übrig. Hilfst du mir? Du musst nur lächeln und fragen.", "أهو إنت! لسه معايا عشر عزومات. تساعدني؟ كل اللي عليك تبتسم وتسأل.", "There you are! I've still got ten invitations left. Will you help me? You just have to smile and ask."),
        ], "opts": [
            O("yes", "Klar! Was sage ich denn?", "Klar helfe ich dir! Was sage ich denn am besten?",
              "أكيد! أقول إيه؟", "Sure! What do I say?",
              reply=[L("LINA", "Ganz einfach: Hast du Lust, heute zu unserem Fest zu kommen? Und dann die Uhrzeit: ab zwölf.", "سهلة خالص: عندك مزاج تيجي حفلتنا النهارده؟ وبعدين الميعاد: من الساعة اتناشر.", "Really simple: Do you fancy coming to our party today? And then the time: from twelve.")],
              fx={"rel": {"lina": 2}, "flags": {"helps_lina": True}, "check": {"invite": "open", "chat": "open"}, "inv": ["+invites"],
                  "learn": [{"de": "Hast du Lust, … zu …?", "ar": "عندك مزاج …؟", "en": "Do you fancy …?"}, {"de": "ab zwölf", "ar": "من الساعة اتناشر", "en": "from twelve"}]}),
            O("shy", "Ich bin nicht so gut im Smalltalk …", "Ehrlich gesagt bin ich im Smalltalk auf Deutsch noch nicht so gut …",
              "أنا مش شاطر أوي في الدردشة …", "I'm not that good at small talk …",
              reply=[L("LINA", "Niemand ist gut am Anfang. Fang mit dem Wetter an. Das klappt in Deutschland immer.", "محدش شاطر في الأول. ابدأ بالجو. دي بتنفع في ألمانيا دايمًا.", "Nobody's good at the start. Begin with the weather. That always works in Germany.")],
              fx={"rel": {"lina": 1}, "flags": {"helps_lina": True}, "check": {"invite": "open", "chat": "open"}, "inv": ["+invites"],
                  "learn": [{"de": "der Smalltalk", "ar": "الدردشة الخفيفة", "en": "small talk"}, {"de": "am Anfang", "ar": "في الأول", "en": "at the beginning"}]}),
        ]},
        {"id": "cards", "scene": 0, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Zehn Karten aus dickem Papier, mit einem kleinen Blumenzweig. Lina hat jede selbst gemacht.", "عشر كروت من ورق تقيل، عليها غصن ورد صغير. لينا عاملة كل واحد بإيديها.", "Ten cards of thick paper, with a small sprig of flowers. Lina made each one herself."),
        ], "fx": {"learn": [{"de": "die Einladung, -en", "ar": "العزومة / الدعوة", "en": "invitation"}, {"de": "selbst gemacht", "ar": "معمول باليد", "en": "home-made"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "lawn", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Mittag. Auf der Wiese liegen Decken, Körbe, Kinder rennen herum. Wen lädst du ein?", "الضهر. على النجيلة فيه بطاطين، وسلال، وعيال بتجري. هتعزم مين؟", "Midday. Blankets and baskets lie on the lawn, children run about. Whom do you invite?"),
        ], "spots": [
            {"id": "bandstand", "x": 22, "y": 28, "w": 26, "h": 30, "de": "Der Musikpavillon", "ar": "الكشك الموسيقي", "en": "The bandstand",
             "lines": [L("N", "Im Pavillon stimmt jemand eine Gitarre. Später gibt es Musik.", "في الكشك فيه حد بيظبط جيتار. بعدين هيبقى فيه مزيكا.", "Someone in the bandstand is tuning a guitar. There'll be music later.")],
             "fx": {"clues": ["k_bandstand"], "learn": [{"de": "der Pavillon, -s", "ar": "الكشك", "en": "pavilion, bandstand"}, {"de": "später", "ar": "بعدين", "en": "later"}]}},
            {"id": "family", "x": 52, "y": 50, "w": 28, "h": 18, "de": "Eine Familie", "ar": "عيلة", "en": "A family",
             "lines": [L("N", "Du gibst einer Familie eine Karte. Schönes Wetter heute, oder? – Ja, endlich! Danke, wir kommen gern.", "بتدي عيلة كارت. الجو حلو النهارده، صح؟ – أيوه، أخيرًا! شكرًا، هنيجي بكل سرور.", "You give a family a card. Lovely weather today, isn't it? – Yes, at last! Thanks, we'd love to come.")],
             "fx": {"clues": ["k_family"], "learn": [{"de": "Schönes Wetter heute, oder?", "ar": "الجو حلو النهارده، صح؟", "en": "Lovely weather today, isn't it?"}, {"de": "Wir kommen gern.", "ar": "هنيجي بكل سرور.", "en": "We'd love to come."}]}},
            {"id": "basket", "x": 10, "y": 70, "w": 28, "h": 24, "de": "Der Picknickkorb", "ar": "سلة البيكنيك", "en": "The picnic basket",
             "lines": [L("N", "Im Korb: Brot, Obst, Käse – der junge Gouda vom Markt. Oder doch der Bergkäse?", "في السلة: عيش، وفاكهة، وجبنة – الجودة بتاعة السوق. ولا الجبلي؟", "In the basket: bread, fruit, cheese – the young Gouda from the market. Or the mountain cheese after all?")],
             "fx": {"clues": ["k_basket"], "learn": [{"de": "der Korb, -¨e", "ar": "السلة", "en": "basket"}, {"de": "das Obst", "ar": "الفاكهة", "en": "fruit"}]}},
            {"id": "river", "x": 66, "y": 22, "w": 32, "h": 18, "de": "Am Wasser", "ar": "عند المية", "en": "By the water",
             "lines": [L("N", "Zwei ältere Herren angeln. Du lädst sie ein. Vielleicht, sagen sie. Wenn die Fische schlafen.", "اتنين رجالة كبار بيصطادوا. بتعزمهم. يمكن، بيقولوا. لما السمك ينام.", "Two older men are fishing. You invite them. Maybe, they say. When the fish are asleep.")],
             "fx": {"clues": ["k_river"], "learn": [{"de": "angeln", "ar": "يصطاد بالسنارة", "en": "to fish (with a rod)"}, {"de": "vielleicht", "ar": "يمكن", "en": "maybe"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "amira", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Am Geländer steht Amira, ihr Skizzenbuch unter dem Arm. Lina gibt ihr gerade eine Karte.", "عند السور واقفة أميرة، وكراسة الرسم تحت دراعها. لينا لسه مدياها كارت.", "Amira is standing at the railing, her sketchbook under her arm. Lina is just giving her a card."),
        ], "fx": {"check": {"invite": "done"}, "learn": [{"de": "das Geländer", "ar": "السور (الدرابزين)", "en": "railing"}]}},
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Ich zeichne den Fluss. Aber sag mal – was machst du eigentlich so am Wochenende?", "أنا برسم النهر. بس قولي – إنت بتعمل إيه عادةً في الويك إند؟", "I'm drawing the river. But tell me – what do you usually do at the weekend?"),
        ], "opts": [
            O("weekend", "Meistens lerne ich Deutsch. Und du?", "Meistens lerne ich Deutsch – und am Sonntag gehe ich gern spazieren. Und du?",
              "غالبًا بذاكر ألماني. وإنتي؟", "Mostly I study German. And you?",
              reply=[L("AMIRA", "Ich zeichne. Und ich übe Smalltalk – so wie jetzt! Wir sind gar nicht so schlecht, oder?", "برسم. وبتمرن على الدردشة – زي دلوقتي كده! إحنا مش وحشين خالص، صح؟", "I draw. And I practise small talk – like right now! We're not bad at all, are we?")],
              fx={"rel": {"amira": 2}, "flags": {"chat_amira": True}, "learn": [{"de": "Und du?", "ar": "وإنت/وإنتي؟", "en": "And you?"}, {"de": "am Wochenende", "ar": "في الويك إند", "en": "at the weekend"}]}),
            O("show", "Darf ich deine Zeichnung sehen?", "Das klingt toll. Darf ich mal deine Zeichnung sehen?",
              "ممكن أشوف رسمتك؟", "May I see your drawing?",
              reply=[L("AMIRA", "Noch nicht fertig! Aber gut – nur kurz. Siehst du die Brücke? Die war am schwersten.", "لسه ما خلصتش! بس ماشي – بسرعة. شايف الكوبري؟ ده كان أصعب حاجة.", "Not finished yet! But okay – just quickly. See the bridge? That was the hardest.")],
              fx={"rel": {"amira": 2}, "flags": {"chat_amira": True}, "learn": [{"de": "Darf ich … sehen?", "ar": "ممكن أشوف …؟", "en": "May I see …?"}, {"de": "fertig", "ar": "خلصان", "en": "finished"}]}),
        ]},
        {"id": "jonas", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("JONAS", "Hallo, ihr zwei! Ich bin Jonas, aus Haus Morgen. Wohnt ihr auch hier im Viertel?", "أهلًا يا اتنين! أنا يوناس، من بيت مورجن. إنتوا كمان ساكنين هنا في الحي؟", "Hello, you two! I'm Jonas, from House Morgen. Do you live round here too?"),
        ], "fx": {"learn": [{"de": "das Viertel, -", "ar": "الحي", "en": "neighbourhood, quarter"}, {"de": "Wohnt ihr hier?", "ar": "إنتوا ساكنين هنا؟", "en": "Do you live here?"}]}},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Smalltalk ist wie Musik: erst zuhören, dann mitspielen. Wie fandest du das Konzert am Freitag?", "الدردشة زي المزيكا: اسمع الأول، وبعدين اعزف معاهم. إيه رأيك في الحفلة يوم الجمعة؟", "Small talk is like music: listen first, then join in. How did you like the gig on Friday?"),
        ], "opts": [
            O("great", "Es war super! Besonders das erste Lied.", "Es war wirklich super – besonders das erste Lied!",
              "كانت جامدة! خصوصًا أول أغنية.", "It was great! Especially the first song.",
              reply=[L("JONAS", "Das war deins. Und das Kabel hat gehalten – dank dir.", "دي كانت عشانك. والكابل استحمل – بفضلك.", "That one was yours. And the cable held – thanks to you.")],
              fx={"rel": {"jonas": 2}, "flags": {"chat_jonas": True}, "learn": [{"de": "Wie fandest du …?", "ar": "إيه رأيك في …؟ (عن حاجة فاتت)", "en": "How did you like …?"}, {"de": "besonders", "ar": "خصوصًا", "en": "especially"}]}),
            O("honest", "Laut! Aber die Stimmung war toll.", "Ehrlich? Ziemlich laut! Aber die Stimmung war toll.",
              "دوشة! بس الجو كان حلو.", "Loud! But the atmosphere was great.",
              reply=[L("JONAS", "Laut ist gut. Laut heißt: Es lebt! Danke, dass du da warst.", "الدوشة حلوة. الدوشة معناها: فيه حياة! شكرًا إنك جيت.", "Loud is good. Loud means: it's alive! Thanks for being there.")],
              fx={"rel": {"jonas": 1}, "flags": {"chat_jonas": True}, "learn": [{"de": "die Stimmung", "ar": "الجو / المود", "en": "atmosphere, mood"}, {"de": "laut", "ar": "عالي / دوشة", "en": "loud"}]}),
        ]},
        {"id": "terrace", "scene": 2, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Hier! Ein Stuhl für dich. Heute bin ich nur Gast – mein Café ist zu.", "تعالى هنا! كرسي ليك. النهارده أنا ضيفة وبس – الكافيه بتاعي مقفول.", "Here! A chair for you. Today I'm just a guest – my café is closed."),
        ], "fx": {"learn": [{"de": "der Gast, -¨e", "ar": "الضيف", "en": "guest"}]}},
        {"id": "sofiatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "sofia", "amb": "street", "lines": [
            L("SOFIA", "Weißt du, was ich am Sonntag am liebsten mache? Nichts. Gar nichts.", "عارف أكتر حاجة بحب أعملها يوم الحد؟ ولا حاجة. ولا أي حاجة خالص.", "Do you know what I like doing best on Sundays? Nothing. Nothing at all."),
        ], "opts": [
            O("good", "Das klingt gut. Sie arbeiten ja sonst so viel.", "Das klingt richtig gut. Sie arbeiten ja sonst die ganze Woche.",
              "دي حاجة حلوة. ما إنتي بتشتغلي كتير.", "That sounds good. You work so much otherwise.",
              reply=[L("SOFIA", "Genau. Und du darfst mich duzen. Ich bin Sofia.", "بالظبط. وتقدر تكلّمني من غير ألقاب. أنا صوفيا.", "Exactly. And you can call me du. I'm Sofia.")],
              fx={"rel": {"sofia": 2}, "flags": {"chat_sofia": True, "duzen_sofia": True}, "learn": [{"de": "duzen", "ar": "يكلّم حد بـ du (من غير رسميات)", "en": "to use the informal du"}, {"de": "am liebsten", "ar": "أكتر حاجة بحبها", "en": "most of all (liking)"}]}),
            O("plan", "Und morgen? Viel los im Café?", "Und morgen? Ist im Café wieder viel los?",
              "وبكرة؟ الكافيه هيبقى زحمة؟", "And tomorrow? Busy at the café?",
              reply=[L("SOFIA", "Sehr. Ich brauche bald Hilfe, ehrlich gesagt. Aber heute reden wir nicht über Arbeit!", "جدًا. بصراحة هحتاج حد يساعدني قريب. بس النهارده مش هنتكلم في الشغل!", "Very. I'll need help soon, to be honest. But today we're not talking about work!")],
              fx={"rel": {"sofia": 1}, "flags": {"chat_sofia": True, "heard_sofia_help": True}, "learn": [{"de": "Viel los?", "ar": "زحمة؟", "en": "Busy?"}, {"de": "Hilfe brauchen", "ar": "محتاج مساعدة", "en": "to need help"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "UI_02", "amb": "street", "lines": [
            L("LINA", "Eine Karte ist noch übrig. Für Frau Neumann. Sie ist nicht gekommen. Was machen wir?", "فاضل كارت واحد. لفراو نويمان. هي ما جاتش. نعمل إيه؟", "One card is left. For Frau Neumann. She hasn't come. What shall we do?"),
        ], "opts": [
            {"id": "personal", "img": A + "ENV_03", "de": "Selbst hingehen und sie einladen", "ar": "تروح بنفسك وتعزمها", "en": "Go yourself and invite her",
             "x": {"de": "Über die Brücke zurück nach Haus Morgen. Persönlich ist es am schönsten – aber es kostet Zeit und Kraft.", "ar": "ترجع على الكوبري لبيت مورجن. العزومة بنفسك أحلى حاجة – بس بتاخد وقت ومجهود.", "en": "Back over the bridge to House Morgen. In person is nicest – but it takes time and energy."},
             "fx": {"time": 1, "energy": -8, "rel": {"neumann": 2}, "flags": {"invite_personal": True, "neumann_comes": True}, "learn": [{"de": "persönlich", "ar": "بنفسه / شخصيًا", "en": "in person"}]},
             "show": {"energy": "−8"}},
            {"id": "message", "img": A + "PROP_02", "de": "Lina schreibt ihr eine Nachricht", "ar": "لينا تبعتلها رسالة", "en": "Lina sends her a message",
             "x": {"de": "Schnell und einfach. Aber liest Frau Neumann am Sonntag überhaupt Nachrichten?", "ar": "سريعة وسهلة. بس فراو نويمان أصلًا بتقرا رسايل يوم الحد؟", "en": "Quick and easy. But does Frau Neumann even read messages on Sundays?"},
             "fx": {"flags": {"invite_message": True}, "learn": [{"de": "eine Nachricht schreiben", "ar": "يبعت رسالة", "en": "to send a message"}]}},
            {"id": "stay", "img": A + "ENV_05", "de": "Bleiben und das Fest genießen", "ar": "تفضل وتستمتع بالحفلة", "en": "Stay and enjoy the picnic",
             "x": {"de": "Du bist endlich entspannt. Frau Neumann kommt bestimmt ein anderes Mal.", "ar": "إنت أخيرًا مرتاح. فراو نويمان أكيد هتيجي مرة تانية.", "en": "You're finally relaxed. Frau Neumann will surely come another time."},
             "fx": {"energy": 6, "stress": -4, "flags": {"invite_none": True}, "learn": [{"de": "entspannt", "ar": "مرتاح / رايق", "en": "relaxed"}]},
             "show": {"energy": "+6"}},
        ]},
        {"id": "walk", "scene": 3, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "street", "when": {"invite_personal": True}, "lines": [
            L("N", "Du gehst über die Brücke zurück. An Haus Morgen klingelst du bei Frau Neumann.", "بترجع على الكوبري. وعند بيت مورجن بترن جرس فراو نويمان.", "You walk back over the bridge. At House Morgen you ring Frau Neumann's bell."),
            L("NEUMANN", "Ein Fest am Fluss? Für mich? Dann backe ich schnell einen Kuchen. Ich komme um fünf.", "حفلة على النهر؟ عشاني؟ يبقى هعمل كيكة بسرعة. هاجي الساعة خمسة.", "A party by the river? For me? Then I'll quickly bake a cake. I'll come at five."),
        ], "fx": {"learn": [{"de": "klingeln", "ar": "يرن الجرس", "en": "to ring (the bell)"}, {"de": "der Kuchen, -", "ar": "الكيكة", "en": "cake"}]}},
        {"id": "shower", "scene": 3, "kind": "shot", "img": A + "ENV_05", "cam": "still", "amb": "street", "lines": [
            L("N", "Am Nachmittag kommt ein kurzer Regenschauer. Alle laufen unter den Pavillon und lachen.", "بعد الضهر بتيجي رخة مطر قصيرة. الكل بيجري تحت الكشك وبيضحكوا.", "In the afternoon there's a short shower. Everyone runs under the bandstand, laughing."),
            L("N", "Dann kommt die Sonne zurück. Die Wege glänzen.", "وبعدين الشمس بترجع. والطرق بتلمع.", "Then the sun comes back. The paths glisten."),
        ], "fx": {"learn": [{"de": "der Regenschauer, -", "ar": "رخة مطر", "en": "shower (of rain)"}, {"de": "glänzen", "ar": "يلمع", "en": "to shine, glisten"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "golden", "scene": 4, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Später Nachmittag. Das Licht wird golden. Auf dem Wasser glitzert die Sonne.", "آخر العصر. النور بيبقى دهبي. والشمس بتلمع على المية.", "Late afternoon. The light turns golden. The sun glitters on the water."),
            L("NEUMANN", "Guten Tag zusammen! Ich habe Apfelkuchen mitgebracht.", "مساء الخير عليكم! جبت معايا كيكة تفاح.", "Good afternoon, everyone! I've brought apple cake.", when={"neumann_comes": True}),
            L("LINA", "Sie hat geantwortet! Frau Neumann kommt gleich – mit Kuchen.", "ردت! فراو نويمان جاية حالًا – ومعاها كيكة.", "She replied! Frau Neumann is coming right away – with cake.", when={"invite_message": True, "ev": "neumann_reads"}),
            L("LINA", "Keine Antwort von Frau Neumann. Schade. Na ja, vielleicht beim nächsten Mal.", "مفيش رد من فراو نويمان. خسارة. خلاص، يمكن المرة الجاية.", "No answer from Frau Neumann. A pity. Oh well, maybe next time.", when={"invite_message": True, "nev": "neumann_reads"}),
        ], "fx_if": [
            {"when": {"invite_message": True, "ev": "neumann_reads"}, "fx": {"flags": {"neumann_comes": True}, "rel": {"neumann": 1}}},
            {"when": {"invite_message": True, "nev": "neumann_reads"}, "fx": {"journal": {"de": "Frau Neumann hat Linas Nachricht nicht gelesen. Persönlich einladen wäre besser gewesen?", "ar": "فراو نويمان ما قرتش رسالة لينا. يمكن كان أحسن أعزمها بنفسي؟", "en": "Frau Neumann didn't read Lina's message. Would inviting her in person have been better?"}}},
        ], "fx": {"check": {"chat": "done"}, "learn": [{"de": "golden", "ar": "دهبي", "en": "golden"}, {"de": "glitzern", "ar": "يلمع (لمعة صغيرة)", "en": "to glitter"}]}},
        {"id": "evening", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Am Abend gehen auf der Terrasse die Lichter an. Jemand spielt Gitarre. Du kennst inzwischen viele Namen.", "بالليل النور بيولع في التراس. حد بيعزف جيتار. إنت دلوقتي عارف أسامي كتير.", "In the evening the lights come on at the terrace. Someone plays guitar. By now you know lots of names."),
        ], "fx": {"learn": [{"de": "inzwischen", "ar": "دلوقتي / مع الوقت", "en": "by now, meanwhile"}]}},
        {"id": "bench", "scene": 4, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Auf der Bank liegt dein Schlüsselbund. Du hast ihn vergessen. Daneben: ein Umschlag, der vorher nicht da war.", "على الدكة سلسلة مفاتيحك. إنت نسيتها. وجنبها: ظرف ما كانش موجود قبل كده.", "Your bunch of keys is lying on the bench. You forgot it. Next to it: an envelope that wasn't there before."),
        ], "fx": {"check": {"photo": "open"}, "learn": [{"de": "der Schlüsselbund", "ar": "سلسلة المفاتيح", "en": "bunch of keys"}, {"de": "vergessen", "ar": "ينسى", "en": "to forget"}]}},
        {"id": "photo", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Umschlag: ein Farbfoto. Ein heller Raum mit langen Holztischen, Stühlen, Pflanzen und einer Pinnwand voller bunter Zettel.", "في الظرف: صورة ملونة. أوضة منورة فيها ترابيزات خشب طويلة، وكراسي، وزرع، ولوحة دبابيس مليانة ورق ملون.", "In the envelope: a colour photo. A bright room with long wooden tables, chairs, plants and a pinboard full of colourful notes."),
            L("N", "Das Fenster oben ist klein und halb unter der Erde. Ein Kellerfenster.", "الشباك اللي فوق صغير ونصه تحت الأرض. شباك بدروم.", "The window at the top is small and half below ground. A cellar window."),
        ], "fx": {"inv": ["+room_photo"], "learn": [{"de": "die Pinnwand, -¨e", "ar": "لوحة الدبابيس", "en": "pinboard"}, {"de": "hell", "ar": "منوّر", "en": "bright, light"}]}},
        {"id": "compare", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Das … das ist der Gemeinschaftsraum. Raum null. So sah er aus, bevor man ihn geschlossen hat.", "دي … دي أوضة المجتمع. أوضة صفر. كان شكلها كده قبل ما يقفلوها.", "That … that's the community room. Room zero. That's how it looked before it was closed.", when={"neumann_comes": True}),
            L("NEUMANN", "Hier haben Nachbarn zusammen gelernt. Das weiß ich nur aus Erzählungen.", "هنا الجيران كانوا بيتعلموا مع بعض. أنا عارفة ده من الحكايات بس.", "Neighbours learned together here. I only know that from stories.", when={"neumann_comes": True}),
            L("LINA", "Das Kellerfenster … das ist Haus Morgen! Das ist Raum null. Aber so voll und hell? Vor der Schließung?", "شباك البدروم … ده بيت مورجن! دي أوضة صفر. بس مليانة ومنورة كده؟ قبل ما تتقفل؟", "That cellar window … that's House Morgen! That's Room zero. But so full and bright? Before it was closed?", when={"nflag": "neumann_comes"}),
        ], "fx": {"clues": ["room_before_closure"], "flags": {"hook_s02e05": True}, "check": {"photo": "done"},
                  "learn": [{"de": "der Gemeinschaftsraum", "ar": "أوضة المجتمع / القاعة المشتركة", "en": "community room"}, {"de": "geschlossen", "ar": "مقفول", "en": "closed"}],
                  "journal": {"de": "Foto im Umschlag: Raum 0, früher ein heller Gemeinschaftsraum mit Tischen und Pinnwand – vor der Schließung. Wer schickt uns das alles?", "ar": "صورة في الظرف: أوضة 0، زمان كانت قاعة مجتمع منورة فيها ترابيزات ولوحة دبابيس – قبل ما تتقفل. مين اللي بيبعتلنا كل ده؟", "en": "Photo in the envelope: Room 0, once a bright community room with tables and a pinboard – before it was closed. Who is sending us all this?"}}},
        {"id": "lanterns", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Die Laternen am Ufer leuchten. Die Stühle werden gestapelt, das Fest ist vorbei.", "الفوانيس اللي على الشط منوّرة. الكراسي بتترص فوق بعض، والحفلة خلصت.", "The lanterns on the riverbank glow. The chairs are stacked, the party is over."),
            L("N", "Drei Wochen in Rheinstadt. Die Stadt hat einen Rhythmus – und du fängst an, ihn zu hören.", "تلات أسابيع في راينشتات. المدينة ليها إيقاع – وإنت بدأت تسمعه.", "Three weeks in Rheinstadt. The city has a rhythm – and you're starting to hear it."),
        ], "fx": {"learn": [{"de": "die Laterne, -n", "ar": "الفانوس", "en": "lantern"}, {"de": "vorbei", "ar": "خلص", "en": "over"}]}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
