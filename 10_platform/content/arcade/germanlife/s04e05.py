# BUILD YOUR GERMAN LIFE – Season 4, Episode 5 "A Voice for the Project" (Eine Stimme für das Projekt) – season finale
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s04e05/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 4 «Learning to Belong», finale; premise "Present an idea at the community center"; focus
# "presentation, explaining"; season hook "An archive points to a missing signature" (leads into S5 «The Paper Trail»).
# Earlier canon kept: the course project «Lernort im Viertel» with Amira (S04E01), Lina, Jonas, Frau Neumann, Herr
# Becker, the learning corner (S04E04), § 7 of the old house rules and «der Lernkreis» (S04E04), the man who knew the tag.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the presentation
# evening at the centre with Lina welcoming the guests; who opens; presentation phrases; a question from Frau Neumann
# («Was ist ein Lernort?»); seeded: the laptop does not start; three closing requests (reopen Room 0 / keep the corner /
# ask for old documents); in the centre's archive, an agreement on the use of Room 0 with one empty signature line.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S04_E05_"
EP = {
    "id": "s04e05", "season": 4, "episode": 5, "cefr": "A2.2", "minutes": 15,
    "title": {"de": "Eine Stimme für das Projekt", "ar": "صوت للمشروع", "en": "A Voice for the Project"},
    "season_title": {"de": "Dazugehören lernen", "ar": "تتعلم تبقى جزء من المكان", "en": "Learning to Belong"},
    "premise": {"de": "Das Projekt im Gemeinschaftszentrum vorstellen.", "ar": "تقدّم المشروع في مركز الحي.", "en": "Presenting the project at the community centre."},
    "focus": {"de": "Präsentieren, erklären", "ar": "التقديم، والشرح", "en": "presenting, explaining"},
    "next": {"id": "s05e01", "de": "Das Formular mit zwei Daten", "ar": "الاستمارة اللي فيها تاريخين", "en": "The Form with Two Dates"},
    # used only if the player has no saved life yet (normally the life of S04E04 continues)
    "start": {"day": 75, "block": 0, "money": 62000, "energy": 62, "stress": 32, "confidence": 64, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the laptop does not start
    "events": [{"id": "laptop_fails", "p": 0.5}],
    "focal": {"ENV_01": (50, 50)},
    "items": {
        "agreement": {"de": "Kopie der Vereinbarung über Raum 0", "ar": "نسخة من الاتفاقية بتاعة أوضة 0", "en": "Copy of the agreement on Room 0", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "amira", "img": A + "CHAR_02", "name": "Amira Haddad", "de": "Präsentiert mit dir", "ar": "بتقدّم معاك", "en": "Presents with you"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Begrüßt die Gäste", "ar": "بترحّب بالضيوف", "en": "Welcomes the guests"},
        {"id": "jonas", "img": A + "CHAR_03", "name": "Jonas Richter", "de": "Macht die Technik", "ar": "مسؤول عن الأجهزة", "en": "Does the tech"},
        {"id": "neumann", "img": A + "CHAR_04", "name": "Frau Neumann", "de": "Sitzt in der ersten Reihe", "ar": "قاعدة في الصف الأول", "en": "Sits in the front row"},
    ],
    "checklist": [
        {"id": "roles", "de": "Klären, wer anfängt", "ar": "تتفقوا مين يبدأ", "en": "Agree who starts"},
        {"id": "structure", "de": "Die Präsentation gliedern", "ar": "ترتّب العرض", "en": "Structure the presentation"},
        {"id": "request", "de": "Am Ende um etwas bitten", "ar": "تطلب حاجة في الآخر", "en": "Ask for something at the end"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "centre", "x": 40, "y": 45, "de": "Gemeinschaftszentrum", "ar": "مركز الحي", "en": "Community centre"},
        {"id": "hall", "x": 62, "y": 38, "de": "Saal", "ar": "القاعة", "en": "Hall"},
        {"id": "archive", "x": 70, "y": 70, "de": "Archiv", "ar": "الأرشيف", "en": "Archive"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S04E05_SC01", "de": "Der große Tag", "ar": "اليوم الكبير", "en": "The big day"},
        {"id": "S04E05_SC02", "de": "Vorbereitung", "ar": "التحضير", "en": "Getting ready"},
        {"id": "S04E05_SC03", "de": "Eure Stimme", "ar": "صوتكم", "en": "Your voice"},
        {"id": "S04E05_SC04", "de": "Zum Schluss", "ar": "في الآخر", "en": "To finish"},
        {"id": "S04E05_SC05", "de": "Eine Unterschrift fehlt", "ar": "إمضا ناقص", "en": "A signature is missing"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "centre", "scene": 0, "kind": "shot", "img": A + "ENV_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Drei Wochen sind vorbei. Das Gemeinschaftszentrum im goldenen Abendlicht. Heute präsentiert ihr: «Lernorte in unserem Viertel».", "التلات أسابيع خلصوا. مركز الحي في نور المغرب الدهبي. النهارده هتقدّموا: «أماكن التعليم في حيّنا».", "Three weeks are over. The community centre in the golden evening light. Today you present: «Places of learning in our neighbourhood»."),
        ], "fx": {"learn": [{"de": "vorbei sein", "ar": "يخلص / يعدّي", "en": "to be over"}, {"de": "präsentieren", "ar": "يقدّم", "en": "to present"}]}},
        {"id": "hall", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Im Saal stehen Stuhlreihen. Die Lehrerin kommt, die Klasse, Nachbarn aus Haus Morgen. Vorne: eine leere Wand für die Bilder.", "في القاعة صفوف كراسي. المدرّسة جاية، والفصل، وجيران من بيت مورجن. قدام: حيطة فاضية للصور.", "In the hall there are rows of chairs. The teacher is coming, the class, neighbours from House Morgen. At the front: an empty wall for the pictures."),
        ], "fx": {"learn": [{"de": "die Reihe, -n", "ar": "الصف", "en": "row"}, {"de": "vorne", "ar": "قدام", "en": "at the front"}]}},
        {"id": "practice", "scene": 0, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("AMIRA", "Jonas, hier – erst das Foto vom Keller, dann meine Zeichnung, dann die Interviews. Okay?", "يوناس، بص – الأول صورة البدروم، بعدين رسمتي، بعدين الإنترفيوهات. ماشي؟", "Jonas, here – first the photo of the cellar, then my drawing, then the interviews. Okay?"),
            L("JONAS", "Alles auf dem Laptop. Ich mache die Technik, ihr macht das Reden.", "كله على اللابتوب. أنا عليا الأجهزة، وإنتوا عليكم الكلام.", "It's all on the laptop. I'll do the tech, you do the talking."),
        ], "fx": {"learn": [{"de": "erst … dann …", "ar": "الأول … بعدين …", "en": "first … then …"}, {"de": "die Technik", "ar": "الأجهزة / التقنية", "en": "the tech"}]}},
        {"id": "amiratalk", "scene": 0, "kind": "talk", "img": A + "CHAR_02", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Ich bin so nervös. Wer fängt an – du oder ich?", "أنا متوترة قوي. مين يبدأ – إنت ولا أنا؟", "I'm so nervous. Who starts – you or me?"),
        ], "opts": [
            O("open", "Ich fange an und erkläre das Thema. Du zeigst dann die Zeichnungen.", "Ich fange an und erkläre kurz das Thema. Danach zeigst du deine Zeichnungen.",
              "أنا هبدأ وأشرح الموضوع. وإنتي بعدين توري الرسومات.", "I'll start and explain the topic. Then you show the drawings.",
              reply=[L("AMIRA", "Danke. Mit den Bildern fühle ich mich sicher.", "شكرًا. مع الصور بحس إني واثقة.", "Thanks. With the pictures I feel confident.")],
              fx={"rel": {"amira": 1}, "confidence": 2, "flags": {"you_open": True}, "check": {"roles": "done"},
                  "learn": [{"de": "anfangen", "ar": "يبدأ", "en": "to start"}, {"de": "erklären", "ar": "يشرح", "en": "to explain"}]}),
            O("amira", "Fang du an – du kannst das. Ich mache den Schluss.", "Fang du an – du kannst das wirklich gut. Ich mache dann den Schluss.",
              "ابدأي إنتي – إنتي تقدري. وأنا هقفل في الآخر.", "You start – you can do it. I'll do the ending.",
              reply=[L("AMIRA", "Okay … wenn du meinst. Dann übe ich den ersten Satz noch zehnmal.", "ماشي … لو إنت شايف كده. يبقى هتمرّن على أول جملة عشر مرات كمان.", "Okay … if you think so. Then I'll practise the first sentence ten more times.")],
              fx={"stress": -2, "flags": {"amira_opens": True}, "check": {"roles": "done"},
                  "learn": [{"de": "der Schluss", "ar": "الختام / النهاية", "en": "ending, conclusion"}, {"de": "üben", "ar": "يتمرّن", "en": "to practise"}]}),
            O("ask", "Wovor hast du Angst?", "Wovor genau hast du Angst?",
              "خايفة من إيه؟", "What are you afraid of?",
              reply=[L("AMIRA", "Dass ich ein Wort vergesse – und dann stehe ich da und alle schauen.", "إني أنسى كلمة – وبعدين أفضل واقفة والكل بيبص عليا.", "That I forget a word – and then I'm standing there and everyone is looking.")],
              fx={"learn": [{"de": "Angst haben vor", "ar": "يخاف من", "en": "to be afraid of"}]}, keep=True),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "corner", "scene": 1, "kind": "explore", "img": A + "ENV_03", "amb": "street", "need": 3, "lines": [
            L("N", "Noch zehn Minuten. Die Ecke vorne: ein Pult, eine Tafel, der Laptop, Wassergläser. Ist alles bereit?", "فاضل عشر دقايق. الركن اللي قدام: منصة، وسبورة، واللابتوب، وكوبايات مية. كله جاهز؟", "Ten more minutes. The corner at the front: a lectern, a board, the laptop, glasses of water. Is everything ready?"),
        ], "spots": [
            {"id": "lectern", "x": 40, "y": 40, "w": 20, "h": 44, "de": "Das Pult", "ar": "المنصة", "en": "The lectern",
             "lines": [L("N", "Deine Karteikarten: «Zuerst möchte ich … Dann zeigen wir … Zum Schluss bitten wir Sie …» Drei Teile, klar und kurz.", "الكروت بتاعتك: «في الأول حابب … بعدين هنوريكم … وفي الآخر بنطلب منكم …» تلات أجزاء، واضحة وقصيرة.", "Your index cards: «First I'd like to … Then we'll show … Finally we ask you …» Three parts, clear and short.")],
             "fx": {"clues": ["k_lectern"], "check": {"structure": "done"}, "learn": [{"de": "Zuerst möchte ich …", "ar": "في الأول حابب …", "en": "First I'd like to …"}, {"de": "Zum Schluss …", "ar": "وفي الآخر …", "en": "Finally …"}, {"de": "die Karteikarte, -n", "ar": "الكارت (للنوتات)", "en": "index card"}]}},
            {"id": "laptop", "x": 64, "y": 50, "w": 18, "h": 20, "de": "Der Laptop", "ar": "اللابتوب", "en": "The laptop", "insert": A + "PROP_02",
             "lines": [L("N", "Der Laptop ist zu. Jonas hat die Bilder gespeichert – hoffentlich startet er schnell.", "اللابتوب مقفول. يوناس حفظ الصور – يارب يفتح بسرعة.", "The laptop is closed. Jonas has saved the pictures – hopefully it starts quickly.")],
             "fx": {"clues": ["k_laptop"], "learn": [{"de": "speichern", "ar": "يحفظ (على الجهاز)", "en": "to save (a file)"}, {"de": "hoffentlich", "ar": "يارب / إن شاء الله", "en": "hopefully"}]}},
            {"id": "glasses", "x": 18, "y": 58, "w": 18, "h": 22, "de": "Die Wassergläser", "ar": "كوبايات المية", "en": "The glasses of water",
             "lines": [L("N", "Ein Schluck Wasser. Tief atmen. Langsam sprechen – lieber zu langsam als zu schnell.", "بُق مية. نفس عميق. اتكلم ببطء – بطيء زيادة أحسن من سريع زيادة.", "A sip of water. Breathe deeply. Speak slowly – better too slow than too fast.")],
             "fx": {"clues": ["k_glasses"], "stress": -2, "learn": [{"de": "langsam", "ar": "ببطء", "en": "slowly"}, {"de": "lieber … als …", "ar": "أحسن … من …", "en": "rather … than …"}]}},
            {"id": "board", "x": 70, "y": 8, "w": 26, "h": 40, "de": "Die Tafel", "ar": "السبورة", "en": "The board",
             "lines": [L("N", "Amira hat ihre Zeichnung von Raum null an die Tafel gehängt. Lange Tische, das kleine Fenster oben.", "أميرة علّقت رسمتها لأوضة صفر على السبورة. ترابيزات طويلة، والشباك الصغير فوق.", "Amira has hung her drawing of Room 0 on the board. Long tables, the small window at the top.")],
             "fx": {"clues": ["k_board"], "learn": [{"de": "aufhängen", "ar": "يعلّق", "en": "to hang up"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "welcome", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Liebe Gäste, herzlich willkommen im Gemeinschaftszentrum! Heute stellen zwei Kursteilnehmer ihr Projekt vor. Bitte schalten Sie die Handys leise.", "ضيوفنا الأعزاء، أهلًا بيكم في مركز الحي! النهارده اتنين من الكورس هيقدّموا مشروعهم. من فضلكم وطّوا صوت الموبايلات.", "Dear guests, a warm welcome to the community centre! Today two course participants present their project. Please put your phones on silent."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "vorstellen", "ar": "يقدّم / يعرض", "en": "to present, introduce"}, {"de": "Herzlich willkommen!", "ar": "أهلًا وسهلًا!", "en": "A warm welcome!"}]}},
        {"id": "talk", "scene": 2, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Du stehst am Pult. Warmes Licht durch die hohen Fenster. «Zuerst möchte ich Ihnen unser Thema vorstellen …»", "إنت واقف عند المنصة. نور دافي داخل من الشبابيك العالية. «في الأول حابب أعرّفكم على موضوعنا …»", "You're standing at the lectern. Warm light through the tall windows. «First I'd like to introduce our topic to you …»", when={"you_open": True}),
            L("N", "Amira steht am Pult. Ihr erster Satz kommt leise, dann sicherer. «Zuerst möchte ich Ihnen unser Thema vorstellen …»", "أميرة واقفة عند المنصة. أول جملة طالعة بصوت واطي، وبعدين بثقة أكتر. «في الأول حابة أعرّفكم على موضوعنا …»", "Amira is standing at the lectern. Her first sentence comes quietly, then more confidently. «First I'd like to introduce our topic to you …»", when={"amira_opens": True}),
            L("N", "Jonas klickt – und nichts passiert. Der Laptop startet nicht. Stille im Saal. Ihr zeigt die Bilder einfach aus Amiras Skizzenbuch.", "يوناس بيدوس – ومفيش حاجة بتحصل. اللابتوب مش راضي يفتح. سكوت في القاعة. بتوروا الصور من كراسة أميرة على طول.", "Jonas clicks – and nothing happens. The laptop won't start. Silence in the hall. You simply show the pictures from Amira's sketchbook.", when={"ev": "laptop_fails"}),
            L("N", "Jonas klickt, die Bilder erscheinen: das Foto vom Keller, die Zeichnung, die Stimmen aus den Interviews.", "يوناس بيدوس، والصور بتظهر: صورة البدروم، والرسمة، والأصوات من الإنترفيوهات.", "Jonas clicks, the pictures appear: the photo of the cellar, the drawing, the voices from the interviews.", when={"nev": "laptop_fails"}),
        ], "fx_if": [
            {"when": {"ev": "laptop_fails"}, "fx": {"stress": 3, "confidence": 3, "flags": {"no_slides": True},
                                                  "journal": {"de": "Der Laptop ist nicht gestartet. Wir haben mit Amiras Skizzenbuch präsentiert – und es hat trotzdem funktioniert.", "ar": "اللابتوب ما فتحش. قدّمنا بكراسة أميرة – ونجحت برضه.", "en": "The laptop didn't start. We presented with Amira's sketchbook – and it worked anyway."}}},
        ], "fx": {"learn": [{"de": "das Pult, -e", "ar": "المنصة", "en": "lectern"}, {"de": "trotzdem", "ar": "برضه / رغم كده", "en": "anyway, nevertheless"}]}},
        {"id": "neumanntalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "neumann", "amb": "street", "lines": [
            L("NEUMANN", "Eine Frage aus der ersten Reihe: Können Sie noch einmal erklären, was ein «Lernort» für Sie ist?", "سؤال من الصف الأول: ممكن تشرح تاني «مكان التعليم» بالنسبالك يعني إيه؟", "A question from the front row: could you explain once more what a «place of learning» is for you?"),
        ], "opts": [
            O("example", "Ein Beispiel: Die Kinder, die dienstags im Gemeinschaftsraum lernen – das ist ein Lernort.", "Gern, mit einem Beispiel: Die Kinder, die dienstags im Gemeinschaftsraum lernen – das ist für uns ein Lernort.",
              "مثال: العيال اللي بيذاكروا التلات في أوضة السكان – ده مكان تعليم.", "An example: the children who study in the common room on Tuesdays – that's a place of learning.",
              reply=[L("NEUMANN", "Jetzt verstehe ich es. Ein Beispiel sagt mehr als eine Definition.", "دلوقتي فهمت. المثال بيقول أكتر من التعريف.", "Now I understand. An example says more than a definition.")],
              fx={"rel": {"neumann": 1}, "confidence": 2, "flags": {"gave_example": True},
                  "learn": [{"de": "zum Beispiel", "ar": "مثلًا", "en": "for example"}, {"de": "die Definition, -en", "ar": "التعريف", "en": "definition"}]}),
            O("define", "Ein Lernort ist ein Ort, an dem Menschen zusammen lernen.", "Ein Lernort ist für uns ein Ort, an dem Menschen zusammen und voneinander lernen.",
              "مكان التعليم هو مكان الناس بتتعلم فيه مع بعض.", "A place of learning is a place where people learn together.",
              reply=[L("NEUMANN", "Klar und kurz. Danke.", "واضح وقصير. شكرًا.", "Clear and short. Thank you.")],
              fx={"flags": {"gave_definition": True},
                  "learn": [{"de": "ein Ort, an dem …", "ar": "مكان فيه …", "en": "a place where …"}, {"de": "voneinander", "ar": "من بعض", "en": "from each other"}]}),
            O("ask", "Meinen Sie früher oder heute?", "Meinen Sie den Lernort von früher oder von heute?",
              "قصدك زمان ولا النهارده؟", "Do you mean then or now?",
              reply=[L("NEUMANN", "Beides, bitte. Was verbindet die beiden?", "الاتنين لو سمحت. إيه اللي بيربطهم ببعض؟", "Both, please. What connects the two?")],
              fx={"learn": [{"de": "Meinen Sie …?", "ar": "قصدك …؟", "en": "Do you mean …?"}, {"de": "verbinden", "ar": "يربط", "en": "to connect"}]}, keep=True),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_05", "amb": "street", "lines": [
            L("N", "«Zum Schluss bitten wir Sie …» – und jetzt? Worum bittest du das Publikum?", "«وفي الآخر بنطلب منكم …» – وبعدين؟ هتطلب إيه من الجمهور؟", "«Finally we ask you …» – and now? What do you ask the audience for?"),
        ], "opts": [
            {"id": "room0", "img": A + "ACT_02", "de": "«… Raum null soll wieder ein Lernraum werden.»", "ar": "«… أوضة صفر ترجع أوضة تعليم تاني.»", "en": "«… Room 0 should become a learning room again.»",
             "x": {"de": "Mutig: Ihr fragt nach dem alten Raum im Keller. Nicht alle im Saal sind dafür.", "ar": "جرأة: بتسألوا عن الأوضة القديمة في البدروم. مش كل اللي في القاعة موافقين.", "en": "Bold: you ask about the old room in the cellar. Not everyone in the hall is in favour."},
             "fx": {"rel": {"amira": 1, "neumann": 1}, "stress": 2, "flags": {"ask_room0": True}, "check": {"request": "done"},
                    "learn": [{"de": "Wir bitten Sie um …", "ar": "بنطلب منكم …", "en": "We ask you for …"}, {"de": "mutig", "ar": "جريء", "en": "bold, brave"}]},
             "show": {"stress": "+2"}},
            {"id": "corner", "img": A + "PROP_02", "de": "«… unterstützen Sie die Lernecke im Haus.»", "ar": "«… ادعموا ركن المذاكرة في البيت.»", "en": "«… support the learning corner in the house.»",
             "x": {"de": "Sicher und konkret: Die Lernecke gibt es schon. Ihr bittet um Bücher und Helfer.", "ar": "آمن ومحدد: ركن المذاكرة موجود فعلًا. بتطلبوا كتب وناس تساعد.", "en": "Safe and concrete: the learning corner already exists. You ask for books and helpers."},
             "fx": {"rel": {"jonas": 1}, "stress": -2, "flags": {"ask_corner": True}, "check": {"request": "done"},
                    "learn": [{"de": "unterstützen", "ar": "يدعم", "en": "to support"}, {"de": "konkret", "ar": "محدد", "en": "concrete, specific"}]},
             "show": {"stress": "−2"}},
            {"id": "archive", "img": A + "PROP_03", "de": "«… wer hat alte Fotos oder Dokumente vom Lernkreis?»", "ar": "«… مين عنده صور أو ورق قديم عن حلقة التعليم؟»", "en": "«… who has old photos or documents of the learning circle?»",
             "x": {"de": "Ihr bittet um Hilfe beim Suchen. Die Geschichte gehört allen im Viertel.", "ar": "بتطلبوا مساعدة في التدوير. الحكاية دي بتاعة الحي كله.", "en": "You ask for help with the search. The story belongs to everyone in the neighbourhood."},
             "fx": {"rel": {"neumann": 1, "lina": 1}, "flags": {"ask_archive": True}, "check": {"request": "done"},
                    "learn": [{"de": "das Dokument, -e", "ar": "المستند / الورقة", "en": "document"}, {"de": "Wer hat …?", "ar": "مين عنده …؟", "en": "Who has …?"}]}},
        ]},
        {"id": "applause", "scene": 3, "kind": "shot", "img": A + "CHAR_01", "cam": "still", "amb": "street", "lines": [
            L("LINA", "Vielen Dank! Ein großer Applaus für Amira und dich.", "شكرًا جزيلًا! تصقيفة كبيرة لأميرة وليك.", "Thank you very much! A big round of applause for Amira and you."),
            L("N", "Ein älterer Mann in der letzten Reihe steht auf: «Raum null? Dafür bin ich.» Ein paar nicken, andere schauen skeptisch.", "راجل كبير في آخر صف بيقوم: «أوضة صفر؟ أنا موافق.» شوية بيهزوا راسهم، وغيرهم باصين بشك.", "An older man in the back row stands up: «Room 0? I'm in favour.» Some nod, others look sceptical.", when={"ask_room0": True}),
            L("N", "Nach der Präsentation bringen zwei Nachbarinnen Kinderbücher. Herr Becker schreibt sich als Helfer ein.", "بعد العرض جارتين بيجيبوا كتب أطفال. هير بيكر بيكتب اسمه كمساعد.", "After the presentation two neighbours bring children's books. Herr Becker signs up as a helper.", when={"ask_corner": True}),
            L("N", "Eine Frau hebt die Hand: «Im Archiv vom Zentrum gibt es eine Kiste – ‹Haus Morgen›. Schauen Sie da mal nach.»", "ست بترفع إيدها: «في أرشيف المركز فيه صندوق – ‹بيت مورجن›. بصّوا فيه.»", "A woman raises her hand: «In the centre's archive there's a box – ‹Haus Morgen›. Take a look there.»", when={"ask_archive": True}),
        ], "fx": {"flags": {"presented": True}, "learn": [{"de": "der Applaus", "ar": "التصفيق", "en": "applause"}, {"de": "skeptisch", "ar": "مش مقتنع / بشك", "en": "sceptical"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "archive", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Später, im Archiv des Zentrums. Regale, Kisten, eine Schreibtischlampe. Frau Neumann hat den Schlüssel von Herrn Becker.", "بعدين، في أرشيف المركز. رفوف، وصناديق، ولمبة مكتب. فراو نويمان أخدت المفتاح من هير بيكر.", "Later, in the centre's archive. Shelves, boxes, a desk lamp. Frau Neumann has the key from Herr Becker."),
        ], "fx": {"learn": [{"de": "das Regal, -e", "ar": "الرف", "en": "shelf"}, {"de": "die Kiste, -n", "ar": "الصندوق", "en": "box, crate"}]}},
        {"id": "search", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("JONAS", "Hier: «Haus Morgen – Lernkreis». Ein Ordner. Ganz unten in der Kiste.", "هنا: «بيت مورجن – حلقة التعليم». ملف. في قعر الصندوق خالص.", "Here: «Haus Morgen – learning circle». A binder. Right at the bottom of the box."),
            L("NEUMANN", "Vorsichtig. Das Papier ist alt.", "بالراحة. الورق قديم.", "Carefully. The paper is old."),
        ], "fx": {"learn": [{"de": "der Ordner, -", "ar": "الملف (الكلاسير)", "en": "binder, folder"}, {"de": "vorsichtig", "ar": "بحرص / بالراحة", "en": "careful(ly)"}]}},
        {"id": "boxes", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Ordner: Listen mit Namen, Stundenpläne für dienstags und donnerstags, Fotos von langen Tischen. Und ein Blatt mit dem Titel «Vereinbarung».", "في الملف: قوايم بأسامي، وجداول للتلات والخميس، وصور لترابيزات طويلة. وورقة عنوانها «اتفاقية».", "In the binder: lists of names, timetables for Tuesdays and Thursdays, photos of long tables. And a sheet titled «Agreement»."),
        ], "fx": {"learn": [{"de": "die Vereinbarung, -en", "ar": "الاتفاقية", "en": "agreement"}, {"de": "der Stundenplan, -¨e", "ar": "الجدول", "en": "timetable"}]}},
        {"id": "agreement", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "«Vereinbarung über die Nutzung von Raum null. Der Lernkreis darf den Raum dienstags und donnerstags nutzen.» Zwei Unterschriften sind vorgesehen: der Hausverwaltung – und des Lernkreises.", "«اتفاقية بخصوص استخدام أوضة صفر. حلقة التعليم مسموحلها تستخدم الأوضة التلات والخميس.» فيه مكان لإمضتين: إدارة البيت – وحلقة التعليم.", "«Agreement on the use of Room 0. The learning circle may use the room on Tuesdays and Thursdays.» Two signatures are planned: the building management's – and the learning circle's."),
        ], "fx": {"inv": ["+agreement"], "learn": [{"de": "die Nutzung", "ar": "الاستخدام", "en": "use"}, {"de": "die Hausverwaltung, -en", "ar": "إدارة العقار", "en": "building management"}, {"de": "die Unterschrift, -en", "ar": "الإمضا / التوقيع", "en": "signature"}]}},
        {"id": "signature", "scene": 4, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Die Hausverwaltung hat unterschrieben. Die zweite Linie ist leer. Kein Name. Keine Unterschrift.", "إدارة البيت مضت. الخط التاني فاضي. مفيش اسم. ومفيش إمضا.", "The building management has signed. The second line is empty. No name. No signature."),
        ], "fx": {"clues": ["missing_signature"], "learn": [{"de": "unterschreiben", "ar": "يمضي", "en": "to sign"}, {"de": "leer", "ar": "فاضي", "en": "empty"}]}},
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Wenn eine Unterschrift fehlt … galt die Vereinbarung dann überhaupt? Und wer hätte unterschreiben sollen?", "لو إمضا ناقص … يبقى الاتفاقية دي كانت سارية أصلًا؟ ومين كان المفروض يمضي؟", "If a signature is missing … was the agreement even valid? And who should have signed?"),
            L("N", "Eine Saison geht zu Ende. Das Projekt hat eine Stimme. Und Raum null hat jetzt eine Spur aus Papier.", "موسم بيخلص. المشروع بقاله صوت. وأوضة صفر بقالها دلوقتي أثر من الورق.", "A season comes to an end. The project has a voice. And Room 0 now has a paper trail."),
        ], "fx": {"flags": {"hook_s04e05": True, "season4_done": True},
                  "learn": [{"de": "gelten", "ar": "يكون ساري", "en": "to be valid"}, {"de": "die Spur, -en", "ar": "الأثر", "en": "trace, trail"}],
                  "journal": {"de": "Unsere Präsentation im Zentrum hat geklappt. Im Archiv: eine «Vereinbarung über die Nutzung von Raum null» für den Lernkreis. Die Hausverwaltung hat unterschrieben – die zweite Unterschrift fehlt.", "ar": "العرض بتاعنا في المركز نجح. وفي الأرشيف: «اتفاقية بخصوص استخدام أوضة صفر» لحلقة التعليم. إدارة البيت مضت – والإمضا التاني ناقص.", "en": "Our presentation at the centre worked. In the archive: an «agreement on the use of Room 0» for the learning circle. The building management signed – the second signature is missing."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_04"},
    ],
}
