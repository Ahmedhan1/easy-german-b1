# BUILD YOUR GERMAN LIFE – Season 3, Episode 5 "The Shift That Changed" (Die Schicht, die sich änderte) – season finale
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s03e05/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Respond to a schedule change"; focus "polite disagreement, alternatives"; season finale hook
# "A note links the café to project meetings" (package season line: "the café was once used for project meetings").
# Canonical mystery: Room 0 is the old community learning room of Haus Morgen; a former volunteer sends indirect messages
# (the envelope / round key-tag motif, never shown, revealed in S7). Characters: Sofia, Lina, Frau Neumann (silver bob),
# Amira. Earlier canon kept: the course Monday to Friday 9–12; Saturdays at the café; the second applicant (S03E01); the
# old rota with the missing Thursday (S03E02); the fund older than the café (S03E03); the homework help founded by
# neighbours from Haus Morgen (S03E04); Frau Neumann knows Room 0 only from stories (S02E05).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the reason for the
# change (a new Thursday-morning delivery; the new helper can only do Saturdays); the polite «no» and the three
# alternatives (another time – seeded: Friday afternoon or Thursday after the course; a swap with Lina; accepting and
# missing the course); the old card in the envelope: «Donnerstag, 19 Uhr – Treffen der Lernhilfe, Café am Fluss, hinterer
# Raum» – no names, no year.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S03_E05_"
EP = {
    "id": "s03e05", "season": 3, "episode": 5, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Die Schicht, die sich änderte", "ar": "الوردية اللي اتغيرت", "en": "The Shift That Changed"},
    "season_title": {"de": "Arbeit, Geld und Entscheidungen", "ar": "شغل، وفلوس، واختيارات", "en": "Work, Money, and Choices"},
    "premise": {"de": "Sofia ändert den Plan – und deine neue Schicht passt nicht. Höflich widersprechen, Alternativen finden.", "ar": "صوفيا غيّرت الجدول – والوردية الجديدة مش مناسبة. تعترض بأدب، وتلاقي بدايل.", "en": "Sofia changes the rota – and your new shift doesn't fit. Disagree politely, find alternatives."},
    "focus": {"de": "höflich widersprechen, Alternativen", "ar": "الاعتراض بأدب، البدايل", "en": "polite disagreement, alternatives"},
    "next": {"id": "s04e01", "de": "Das Gruppenprojekt", "ar": "مشروع الجروب", "en": "The Group Project"},
    # used only if the player has no saved life yet (normally the life of S03E04 continues)
    "start": {"day": 45, "block": 0, "money": 58000, "energy": 60, "stress": 32, "confidence": 60, "housing": "shared_room", "employment": "aushilfe",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "rota", "badge", "old_rota", "payslip", "offers"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Sofia can use you on Friday afternoon
    "events": [{"id": "friday_ok", "p": 0.5}],
    "items": {
        "meeting_card": {"de": "Alte Karte: Treffen der Lernhilfe", "ar": "كارت قديم: اجتماع المساعدة في المذاكرة", "en": "Old card: learning-help meeting", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "sofia", "img": A + "CHAR_02", "name": "Sofia Keller", "de": "Deine Chefin im Café", "ar": "مديرتك في الكافيه", "en": "Your boss at the café"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Arbeitet auch bei Sofia", "ar": "بتشتغل عند صوفيا هي كمان", "en": "Also works at Sofia's"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Aus deinem Deutschkurs", "ar": "معاك في كورس الألماني", "en": "From your German course"},
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Nachbarin in Haus Morgen", "ar": "جارة في بيت مورجن", "en": "Neighbour in House Morgen"},
    ],
    "checklist": [
        {"id": "plan", "de": "Den neuen Plan lesen", "ar": "تقرا الجدول الجديد", "en": "Read the new rota"},
        {"id": "speak", "de": "Höflich widersprechen", "ar": "تعترض بأدب", "en": "Disagree politely"},
        {"id": "solve", "de": "Eine Lösung finden", "ar": "تلاقي حل", "en": "Find a solution"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "cafe", "x": 35, "y": 50, "de": "Café am Fluss", "ar": "الكافيه على النهر", "en": "Café by the river"},
        {"id": "school", "x": 60, "y": 30, "de": "Sprachschule", "ar": "مدرسة اللغة", "en": "Language school"},
        {"id": "home", "x": 70, "y": 65, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen, Zahlen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S03E05_SC01", "de": "Ein neuer Plan", "ar": "جدول جديد", "en": "A new rota"},
        {"id": "S03E05_SC02", "de": "Im hinteren Raum", "ar": "في الأوضة اللي ورا", "en": "In the back room"},
        {"id": "S03E05_SC03", "de": "Wie sage ich nein?", "ar": "أقول لأ إزاي؟", "en": "How do I say no?"},
        {"id": "S03E05_SC04", "de": "Eine Alternative", "ar": "بديل", "en": "An alternative"},
        {"id": "S03E05_SC05", "de": "Donnerstag, 19 Uhr", "ar": "الخميس، الساعة 7", "en": "Thursday, 7 pm"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "arrive", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Mittwoch, halb acht. Vor dem Kurs holst du deinen Lohn-Ordner im Café ab. Lina ist schon da.", "الأربع، سبعة ونص. قبل الكورس بتعدّي على الكافيه تاخد ملف المرتب بتاعك. لينا هناك من بدري.", "Wednesday, half past seven. Before the course you pick up your pay folder at the café. Lina is already there."),
        ], "fx": {"learn": [{"de": "abholen", "ar": "يستلم / يعدّي ياخد", "en": "to pick up"}]}},
        {"id": "outside", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Hast du schon den neuen Plan gesehen? Sofia hat alles geändert. Komm, er hängt hinten.", "شفت الجدول الجديد؟ صوفيا غيّرت كل حاجة. تعالى، متعلّق ورا.", "Have you seen the new rota yet? Sofia has changed everything. Come on, it's hanging at the back."),
        ], "fx": {"learn": [{"de": "ändern", "ar": "يغيّر", "en": "to change"}, {"de": "hinten", "ar": "ورا", "en": "at the back"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "backroom", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Der hintere Raum. Morgensonne, Regale voller Gläser, eine Uhr, der Dienstplan an der Wand. Lies genau.", "الأوضة اللي ورا. شمس الصبح، ورفوف مليانة برطمانات، وساعة، وجدول الورديات على الحيطة. اقرا بالراحة.", "The back room. Morning sun, shelves full of jars, a clock, the rota on the wall. Read carefully."),
        ], "spots": [
            {"id": "board", "x": 45, "y": 55, "w": 23, "h": 35, "de": "Der neue Dienstplan", "ar": "جدول الورديات الجديد", "en": "The new rota", "insert": A + "PROP_01",
             "lines": [L("N", "Samstag: dein Name ist durchgestrichen. Daneben ein neuer Name. Und neu für dich: Donnerstag, sieben bis elf Uhr.", "السبت: اسمك متشطب. وجنبه اسم جديد. والجديد ليك: الخميس، من سبعة لحداشر.", "Saturday: your name is crossed out. Next to it, a new name. And new for you: Thursday, seven to eleven.")],
             "fx": {"clues": ["k_board"], "check": {"plan": "done"}, "learn": [{"de": "durchgestrichen", "ar": "متشطب", "en": "crossed out"}, {"de": "ab nächster Woche", "ar": "من الأسبوع الجاي", "en": "from next week"}]}},
            {"id": "clock", "x": 71, "y": 46, "w": 9, "h": 18, "de": "Die Uhr", "ar": "الساعة", "en": "The clock", "insert": A + "PROP_03",
             "lines": [L("N", "Kurz vor acht. Um neun beginnt dein Kurs. Donnerstag um sieben im Café, um neun im Kurs – das geht nicht.", "تمانية إلا شوية. الكورس بتاعك بيبدأ الساعة تسعة. الخميس سبعة في الكافيه، وتسعة في الكورس – ده مش هينفع.", "Just before eight. Your course starts at nine. Thursday at seven in the café, at nine in the course – that doesn't work.")],
             "fx": {"clues": ["k_clock"], "learn": [{"de": "kurz vor acht", "ar": "تمانية إلا شوية", "en": "just before eight"}, {"de": "Das geht nicht.", "ar": "ده مش هينفع.", "en": "That doesn't work."}]}},
            {"id": "jars", "x": 44, "y": 2, "w": 34, "h": 30, "de": "Die Gläser", "ar": "البرطمانات", "en": "The jars",
             "lines": [L("N", "Kaffeebohnen, Zucker, Zimt. Ein Glas ganz oben ist älter als die anderen – staubig, mit einem runden Deckel.", "بن، وسكر، وقرفة. برطمان فوق خالص أقدم من الباقي – عليه تراب، وغطاه مدوّر.", "Coffee beans, sugar, cinnamon. One jar at the very top is older than the others – dusty, with a round lid.")],
             "fx": {"clues": ["k_jars"], "learn": [{"de": "staubig", "ar": "عليه تراب", "en": "dusty"}, {"de": "ganz oben", "ar": "فوق خالص", "en": "at the very top"}]}},
            {"id": "table", "x": 70, "y": 78, "w": 28, "h": 20, "de": "Der Tisch", "ar": "الترابيزة", "en": "The table", "insert": A + "PROP_04",
             "lines": [L("N", "Auf dem Tisch: bunte Klebezettel und Karopapier. Sofia hat hier den Plan gemacht – mit vielen Versuchen.", "على الترابيزة: ورق لزق ملوّن وورق مربعات. صوفيا عملت الجدول هنا – بمحاولات كتير.", "On the table: colourful sticky notes and squared paper. Sofia made the rota here – with many attempts.")],
             "fx": {"clues": ["k_table"], "learn": [{"de": "der Klebezettel, -", "ar": "ورقة لزق (ستيكي نوت)", "en": "sticky note"}, {"de": "der Versuch, -e", "ar": "المحاولة", "en": "attempt"}]}},
        ]},
        {"id": "lina_reacts", "scene": 1, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Mich hat sie auch verschoben – auf Freitagabend. Und niemand hat uns gefragt! Was machst du?", "وأنا كمان نقلتني – ليوم الجمعة بالليل. ومحدش سألنا! هتعمل إيه؟", "She's moved me too – to Friday evening. And nobody asked us! What are you going to do?"),
        ], "fx": {"learn": [{"de": "verschieben", "ar": "ينقل / يأجّل", "en": "to move, to postpone"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "classroom", "scene": 2, "kind": "shot", "img": A + "ENV_04", "cam": "still", "amb": "street", "lines": [
            L("N", "Im Kurs. Die Tafel ist leer, die Lehrerin ist schon weg. Amira packt langsam ihre Bücher ein.", "في الكورس. السبورة فاضية، والمدرّسة مشيت. أميرة بتلم كتبها بالراحة.", "In the course. The whiteboard is empty, the teacher has already gone. Amira slowly packs up her books."),
        ], "fx": {"learn": [{"de": "einpacken", "ar": "يلمّ / يحط في الشنطة", "en": "to pack up"}]}},
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Donnerstags nicht im Kurs? Dann fehlst du zu oft – und bekommst am Ende vielleicht kein Zertifikat. Sag Sofia nein. Aber nett.", "مش هتيجي الكورس يوم الخميس؟ يبقى هتغيب كتير – ويمكن في الآخر ما تاخدش الشهادة. قول لصوفيا لأ. بس بلطف.", "Not in the course on Thursdays? Then you'll be absent too often – and maybe won't get a certificate in the end. Tell Sofia no. But nicely."),
        ], "opts": [
            O("how", "Wie sagt man das höflich?", "Wie sagt man so etwas auf Deutsch höflich?",
              "الكلام ده بيتقال بأدب إزاي؟", "How do you say that politely?", keep=True,
              reply=[L("AMIRA", "Erst danke sagen. Dann: Das passt mir leider nicht, weil … Und dann eine Alternative: Könnte ich vielleicht …?", "قول شكرًا الأول. وبعدين: للأسف ده مش مناسب ليا، عشان … وبعدين بديل: ممكن يمكن …؟", "First say thanks. Then: Unfortunately that doesn't suit me, because … And then an alternative: Could I perhaps …?")],
              fx={"learn": [{"de": "Das passt mir leider nicht, weil …", "ar": "للأسف ده مش مناسب ليا، عشان …", "en": "Unfortunately that doesn't suit me, because …"}, {"de": "Könnte ich vielleicht …?", "ar": "ممكن يمكن …؟", "en": "Could I perhaps …?"}]}),
            O("practise", "Ich übe mit dir. Hör mal zu.", "Okay, ich übe das mit dir. Hör mal zu.",
              "هتمرن معاكي. اسمعي.", "I'll practise with you. Listen.",
              reply=[L("DU", "Danke für den Plan, Sofia. Donnerstag früh passt mir leider nicht, weil ich Kurs habe. Könnte ich zu einer anderen Zeit kommen?", "شكرًا على الجدول يا صوفيا. الخميس بدري للأسف مش مناسب ليا، عشان عندي كورس. ممكن آجي في وقت تاني؟", "Thanks for the rota, Sofia. Thursday early unfortunately doesn't suit me, because I have my course. Could I come at another time?"),
                     L("AMIRA", "Perfekt! Freundlich, klar und mit Grund.", "مظبوط! لطيف، وواضح، وفيه سبب.", "Perfect! Friendly, clear and with a reason.")],
              fx={"rel": {"amira": 1}, "confidence": 3, "flags": {"practised": True},
                  "learn": [{"de": "zu einer anderen Zeit", "ar": "في وقت تاني", "en": "at another time"}, {"de": "üben", "ar": "يتمرن", "en": "to practise"}]}),
            O("scared", "Ich habe Angst, den Job zu verlieren.", "Ehrlich? Ich habe Angst, dass ich dann den Job verliere.",
              "أنا خايف أخسر الشغل.", "I'm afraid of losing the job.",
              reply=[L("AMIRA", "Das verstehe ich. Aber Sofia mag dich. Wer höflich nein sagt, verliert nicht gleich alles.", "فاهماك. بس صوفيا بتحبك. اللي بيقول لأ بأدب ما بيخسرش كل حاجة على طول.", "I understand. But Sofia likes you. Saying no politely doesn't mean losing everything at once.")],
              fx={"stress": 3, "flags": {"was_scared": True},
                  "learn": [{"de": "Angst haben", "ar": "يكون خايف", "en": "to be afraid"}, {"de": "verlieren", "ar": "يخسر", "en": "to lose"}]}),
        ]},
        {"id": "sofiatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "sofia", "amb": "street", "lines": [
            L("N", "Nach dem Kurs gehst du zurück ins Café.", "بعد الكورس بترجع الكافيه.", "After the course you go back to the café."),
            L("SOFIA", "Na, hast du den Plan gesehen? Donnerstags kommt jetzt morgens die große Lieferung. Und die Neue kann nur samstags.", "ها، شفت الجدول؟ يوم الخميس الصبح بقت بتيجي التوريدة الكبيرة. والجديدة ما تقدرش غير السبت.", "So, have you seen the rota? On Thursday mornings the big delivery comes now. And the new one can only do Saturdays."),
        ], "opts": [
            O("polite", "Danke, aber Donnerstag früh passt mir leider nicht – da habe ich Kurs.", "Danke für den Plan. Donnerstag früh passt mir leider nicht, weil ich da Kurs habe. Könnten wir eine andere Lösung finden?",
              "شكرًا، بس الخميس بدري للأسف مش مناسب ليا – عندي كورس.", "Thanks, but Thursday early unfortunately doesn't suit me – I have my course then.",
              reply=[L("SOFIA", "Oh. Daran habe ich nicht gedacht. Gut, dass du es sagst. Was schlägst du vor?", "أوه. ما فكرتش في دي. كويس إنك قلت. تقترح إيه؟", "Oh. I didn't think of that. Good that you say so. What do you suggest?")],
              fx={"rel": {"sofia": 1}, "flags": {"said_polite": True}, "check": {"speak": "done"},
                  "learn": [{"de": "Was schlägst du vor?", "ar": "تقترح إيه؟", "en": "What do you suggest?"}, {"de": "eine andere Lösung", "ar": "حل تاني", "en": "another solution"}]}),
            O("direct", "Warum hast du mich nicht gefragt?", "Warum hast du mich nicht vorher gefragt?",
              "ليه ما سألتنيش؟", "Why didn't you ask me?",
              reply=[L("SOFIA", "Hm. Du hast recht, ich hätte fragen sollen. Aber der Ton … sag mir lieber, was nicht passt.", "همم. عندك حق، كان المفروض أسأل. بس الطريقة … قولّي أحسن إيه اللي مش مناسب.", "Hm. You're right, I should have asked. But the tone … better tell me what doesn't work."),
                     L("DU", "Entschuldigung. Donnerstag früh habe ich Kurs.", "آسف. الخميس بدري عندي كورس.", "Sorry. On Thursday morning I have my course.")],
              fx={"rel": {"sofia": -1}, "stress": 3, "flags": {"said_direct": True}, "check": {"speak": "done"},
                  "learn": [{"de": "vorher", "ar": "قبلها / قبل كده", "en": "beforehand"}, {"de": "der Ton", "ar": "النبرة / الطريقة", "en": "tone"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "UI_01", "amb": "street", "lines": [
            L("SOFIA", "Ich brauche jemanden für die Lieferung. Wie lösen wir das?", "محتاجة حد للتوريدة. نحلها إزاي؟", "I need someone for the delivery. How do we solve this?"),
        ], "opts": [
            {"id": "other", "img": A + "PROP_04", "de": "Eine andere Zeit vorschlagen", "ar": "تقترح وقت تاني", "en": "Suggest another time",
             "x": {"de": "Könnte ich freitags nachmittags kommen? Oder donnerstags nach dem Kurs? Sofia muss die Lieferung dann anders planen.", "ar": "ممكن آجي الجمعة بعد الضهر؟ ولا الخميس بعد الكورس؟ صوفيا هتضطر ترتّب التوريدة بشكل تاني.", "en": "Could I come on Friday afternoons? Or on Thursdays after the course? Sofia would then have to plan the delivery differently."},
             "fx": {"flags": {"solve_other": True}, "check": {"solve": "done"},
                    "learn": [{"de": "vorschlagen", "ar": "يقترح", "en": "to suggest"}, {"de": "Wie wäre es mit …?", "ar": "إيه رأيك في …؟", "en": "How about …?"}]}},
            {"id": "swap", "img": A + "ACT_02", "de": "Mit Lina tauschen", "ar": "تبدّل مع لينا", "en": "Swap with Lina",
             "x": {"de": "Lina hat morgens keinen Kurs. Sie nimmt Donnerstag früh, du ihren Freitagabend. Aber fragt sie gern?", "ar": "لينا ما عندهاش كورس الصبح. هي تاخد الخميس بدري، وإنت تاخد الجمعة بالليل بتاعتها. بس هي هتوافق؟", "en": "Lina has no course in the mornings. She takes Thursday early, you take her Friday evening. But will she be happy to?"},
             "fx": {"rel": {"lina": 2}, "energy": -3, "flags": {"solve_swap": True, "shift_fri_evening": True}, "check": {"solve": "done"},
                    "learn": [{"de": "tauschen", "ar": "يبدّل", "en": "to swap"}]},
             "show": {"energy": "−3"}},
            {"id": "accept", "img": A + "ENV_05", "de": "Annehmen und den Kurs verpassen", "ar": "توافق وتفوّت الكورس", "en": "Accept and miss the course",
             "x": {"de": "Keine Diskussion, der Job ist sicher. Aber jeden Donnerstag fehlst du im Kurs.", "ar": "من غير نقاش، والشغل مضمون. بس هتغيب عن الكورس كل خميس.", "en": "No discussion, the job is safe. But every Thursday you'll miss the course."},
             "fx": {"stress": 6, "rel": {"amira": -1}, "flags": {"solve_accept": True, "shift_thu_morning": True, "course_missing": True}, "check": {"solve": "done"},
                    "learn": [{"de": "annehmen", "ar": "يقبل", "en": "to accept"}, {"de": "verpassen", "ar": "يفوّت", "en": "to miss"}],
                    "journal": {"de": "Ich habe Donnerstag früh angenommen. Dafür fehle ich jeden Donnerstag im Kurs. Amira ist enttäuscht.", "ar": "وافقت على الخميس بدري. وعشان كده هغيب عن الكورس كل خميس. أميرة زعلانة.", "en": "I accepted Thursday early. That means missing the course every Thursday. Amira is disappointed."}},
             "show": {"stress": "+6"}},
        ]},
        {"id": "solution", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Freitagnachmittag? Ja, das geht sogar besser. Dann bereiten wir zusammen das Wochenende vor.", "الجمعة بعد الضهر؟ أيوه، دي أحسن كمان. نجهّز الويك إند مع بعض.", "Friday afternoon? Yes, that's even better. Then we'll prepare the weekend together.", when={"solve_other": True, "ev": "friday_ok"}),
            L("SOFIA", "Freitag habe ich schon Lina. Aber donnerstags nach dem Kurs, halb eins bis halb fünf? Die Lieferung räumen wir dann zusammen ein.", "الجمعة لينا معايا خلاص. بس الخميس بعد الكورس، من اتناشر ونص لأربعة ونص؟ ونرص التوريدة مع بعض ساعتها.", "Friday I already have Lina. But on Thursdays after the course, half past twelve to half past four? We'll put the delivery away together then.", when={"solve_other": True, "nev": "friday_ok"}),
            L("LINA", "Tauschen? Klar! Ich bin sowieso Frühaufsteherin. Freitagabend war nie mein Ding.", "نبدّل؟ أكيد! أنا أصلًا بصحى بدري. الجمعة بالليل عمرها ما كانت حاجتي.", "Swap? Sure! I'm an early riser anyway. Friday evening was never my thing.", when={"solve_swap": True}),
            L("SOFIA", "Gut. Dann bis Donnerstag um sieben. Danke, dass du so flexibel bist.", "تمام. يبقى نتقابل الخميس الساعة سبعة. شكرًا إنك مرن كده.", "Good. See you on Thursday at seven then. Thanks for being so flexible.", when={"solve_accept": True}),
        ], "fx_if": [
            {"when": {"solve_other": True, "ev": "friday_ok"}, "fx": {"flags": {"shift_fri_pm": True}, "rel": {"sofia": 1}}},
            {"when": {"solve_other": True, "nev": "friday_ok"}, "fx": {"flags": {"shift_thu_pm": True}}},
        ], "fx": {"learn": [{"de": "flexibel", "ar": "مرن", "en": "flexible"}, {"de": "sowieso", "ar": "أصلًا / كده كده", "en": "anyway"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "closing", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "still", "amb": "street", "lines": [
            L("N", "Abends. Die Stühle stehen auf den Tischen, die Lampen sind warm. Sofia holt das alte Glas mit dem runden Deckel herunter.", "بالليل. الكراسي فوق الترابيزات، واللمبات دافية. صوفيا بتنزّل البرطمان القديم أبو غطا مدوّر.", "Evening. The chairs are on the tables, the lamps are warm. Sofia takes down the old jar with the round lid."),
            L("SOFIA", "Das stand schon hier, als ich das Café übernommen habe. Heute Morgen lag ein Umschlag davor. Ohne Namen.", "ده كان موجود هنا من ساعة ما استلمت الكافيه. النهارده الصبح كان فيه ظرف قدامه. من غير اسم.", "That was already here when I took over the café. This morning there was an envelope in front of it. Without a name."),
        ], "fx": {"learn": [{"de": "herunterholen", "ar": "ينزّل (حاجة من فوق)", "en": "to take down"}]}},
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Ein cremefarbener Umschlag. Keine Adresse, keine Briefmarke. Daneben ein rundes Holzschild – wie das an deinem alten Schlüssel.", "ظرف لونه كريمي. لا عنوان، ولا طابع. وجنبه تاج خشب مدوّر – زي اللي في مفتاحك القديم.", "A cream envelope. No address, no stamp. Next to it, a round wooden tag – like the one on your old key."),
        ], "fx": {"learn": [{"de": "die Briefmarke, -n", "ar": "طابع البوستة", "en": "stamp"}, {"de": "cremefarben", "ar": "لونه كريمي", "en": "cream-coloured"}]}},
        {"id": "card", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Lina öffnet ihn. Darin: eine alte Karteikarte, mit der Hand geschrieben.", "لينا بتفتحه. جواه: كارت فهرسة قديم، مكتوب بخط الإيد.", "Lina opens it. Inside: an old index card, handwritten."),
            L("LINA", "Donnerstag, neunzehn Uhr. Treffen der Lernhilfe. Café am Fluss, hinterer Raum. Bitte Ideen mitbringen!", "الخميس، الساعة سبعة بالليل. اجتماع المساعدة في المذاكرة. الكافيه اللي على النهر، الأوضة اللي ورا. ياريت تجيبوا أفكار!", "Thursday, seven pm. Meeting of the learning help. Café by the river, back room. Please bring ideas!"),
            L("SOFIA", "Mein hinterer Raum? Hier haben sie sich getroffen – bevor das hier mein Café war.", "الأوضة اللي ورا بتاعتي؟ هنا كانوا بيتقابلوا – قبل ما المكان ده يبقى الكافيه بتاعي.", "My back room? They met here – before this was my café."),
        ], "fx": {"inv": ["+meeting_card"], "clues": ["cafe_project_meetings"], "flags": {"hook_s03e05": True},
                  "learn": [{"de": "die Karteikarte, -n", "ar": "كارت فهرسة", "en": "index card"}, {"de": "sich treffen", "ar": "يتقابلوا", "en": "to meet"}, {"de": "mitbringen", "ar": "يجيب معاه", "en": "to bring along"}],
                  "journal": {"de": "Ein Umschlag ohne Namen am Café, mit rundem Holzschild. Darin eine alte Karte: «Donnerstag, 19 Uhr – Treffen der Lernhilfe, Café am Fluss, hinterer Raum.» Hier hat sich das Projekt von Raum 0 getroffen. Und wieder: Donnerstag.", "ar": "ظرف من غير اسم عند الكافيه، ومعاه تاج خشب مدوّر. جواه كارت قديم: «الخميس، 7 بالليل – اجتماع المساعدة في المذاكرة، الكافيه اللي على النهر، الأوضة اللي ورا.» هنا مشروع أوضة 0 كان بيتقابل. وتاني: الخميس.", "en": "An envelope with no name at the café, with a round wooden tag. Inside, an old card: «Thursday, 7 pm – learning-help meeting, café by the river, back room.» The Room 0 project met here. And again: Thursday."}}},
        {"id": "hallway", "scene": 4, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Spät zurück in Haus Morgen. Im Flur riecht es nach Bohnerwachs. Am Ende des Gangs klappert ein Schlüsselbund.", "رجعت متأخر بيت مورجن. الطرقة ريحتها شمع أرضيات. وفي آخر الممر فيه سلسلة مفاتيح بتخشخش.", "Back at House Morgen late. The corridor smells of floor polish. At the end of the passage a bunch of keys jingles."),
        ], "fx": {"learn": [{"de": "der Flur, -e", "ar": "الطرقة", "en": "hallway, corridor"}]}},
        {"id": "neumann", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Ach, Sie sind es. Ich schließe nur meinen Keller ab. Treffen im Café, donnerstags? Davon habe ich gehört.", "آه، إنت. أنا بس بقفل البدروم بتاعي. اجتماعات في الكافيه، يوم الخميس؟ سمعت عنها.", "Oh, it's you. I'm just locking my cellar. Meetings at the café, on Thursdays? I've heard of them."),
            L("NEUMANN", "Wer sie organisiert hat? Da fragen Sie die Falsche. Aber nach diesen Treffen hat schon einmal jemand gefragt.", "مين اللي نظمها؟ إنت بتسأل الشخص الغلط. بس فيه حد سأل عن الاجتماعات دي قبل كده.", "Who organised them? You're asking the wrong person. But someone has asked about those meetings before."),
        ], "fx": {"rel": {"neumann": 1}, "learn": [{"de": "abschließen", "ar": "يقفل بالمفتاح", "en": "to lock"}, {"de": "Da fragen Sie die Falsche.", "ar": "إنت بتسأل الشخص الغلط.", "en": "You're asking the wrong person."}]}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
