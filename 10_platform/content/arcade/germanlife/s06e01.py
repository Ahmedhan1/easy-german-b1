# BUILD YOUR GERMAN LIFE – Season 6, Episode 1 "The Next Step" (Der nächste Schritt)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s06e01/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 6 «A Future You Can Build», premise "Choose training, study, or career progression"; focus
# "goals, future plans"; season hook "One route can help reopen the room". Earlier canon kept: the player's two jobs,
# one at Sofia's café (S02–S03), Herr Becker as adviser, Amira from the German course, Jonas the flatmate, Lina, Room 0
# and the sentence that stopped the agreement (S05E05).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the three routes as
# Ausbildung, C1 then a degree, and a shift-lead post at Sofia's with an evening course; a course module «Gruppen
# leiten»; Amira's wish to study interior design; the old Room 0 keys lying unclaimed in Herr Becker's office; an
# information day (seeded: tomorrow or in six weeks); a letter from the building management: Room 0 can be handed over
# if a contact person has done a course in leading groups.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S06_E01_"
EP = {
    "id": "s06e01", "season": 6, "episode": 1, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Der nächste Schritt", "ar": "الخطوة الجاية", "en": "The Next Step"},
    "season_title": {"de": "Eine Zukunft, die du bauen kannst", "ar": "مستقبل تقدر تبنيه", "en": "A Future You Can Build"},
    "premise": {"de": "Ausbildung, Studium oder der nächste Schritt im Job – du entscheidest.", "ar": "تكوين مهني، ولا جامعة، ولا خطوة لقدام في الشغل – إنت اللي تقرر.", "en": "Vocational training, a degree or the next step at work – you decide."},
    "focus": {"de": "Ziele und Pläne für die Zukunft", "ar": "الأهداف وخطط المستقبل", "en": "goals, future plans"},
    "next": {"id": "s06e02", "de": "Das Vorstellungsgespräch", "ar": "مقابلة الشغل", "en": "The Interview"},
    # used only if the player has no saved life yet (normally the life of S05E05 continues)
    "start": {"day": 106, "block": 0, "money": 64000, "energy": 64, "stress": 30, "confidence": 70, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the information day is tomorrow
    "events": [{"id": "info_day", "p": 0.5}],
    "focal": {"ENV_02": (50, 55)},
    "items": {
        "course_letter": {"de": "Brief der Hausverwaltung: Ansprechperson mit Kurs gesucht", "ar": "جواب إدارة البيت: مطلوب شخص مسؤول واخد كورس", "en": "Letter from the building management: contact person with a course wanted", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "becker", "img": A + "CHAR_01", "name": "Herr Becker", "de": "Berät zu Ausbildung und Beruf", "ar": "بيدّي استشارة في التكوين والشغل", "en": "Advises on training and work"},
        {"id": "amira", "img": A + "CHAR_03", "name": "Amira Haddad", "de": "Hat einen großen Plan", "ar": "عندها خطة كبيرة", "en": "Has a big plan"},
        {"id": "jonas", "img": A + "CHAR_04", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Liest den Brief zuerst", "ar": "أول واحدة تقرا الجواب", "en": "Reads the letter first"},
    ],
    "checklist": [
        {"id": "routes", "de": "Die drei Wege ansehen", "ar": "تبص على الطرق التلاتة", "en": "Look at the three routes"},
        {"id": "ask", "de": "Herrn Becker eine Frage stellen", "ar": "تسأل هير بيكر سؤال", "en": "Ask Herr Becker a question"},
        {"id": "amira", "de": "Mit Amira über Ziele sprechen", "ar": "تتكلم مع أميرة عن الأهداف", "en": "Talk to Amira about goals"},
        {"id": "choose", "de": "Einen Weg wählen", "ar": "تختار طريق", "en": "Choose a route"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "office", "x": 24, "y": 36, "de": "Beratung", "ar": "مكتب الاستشارة", "en": "Advice office"},
        {"id": "cafe", "x": 62, "y": 40, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"},
        {"id": "house", "x": 44, "y": 74, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S06E01_SC01", "de": "Ein neuer Morgen", "ar": "صباح جديد", "en": "A new morning"},
        {"id": "S06E01_SC02", "de": "Drei Mappen", "ar": "تلات ملفات", "en": "Three folders"},
        {"id": "S06E01_SC03", "de": "Was willst du werden?", "ar": "عايز تبقى إيه؟", "en": "What do you want to be?"},
        {"id": "S06E01_SC04", "de": "Ein Weg für dich", "ar": "طريق ليك", "en": "A route for you"},
        {"id": "S06E01_SC05", "de": "Ein Brief an der Pinnwand", "ar": "جواب على لوحة الإعلانات", "en": "A letter on the noticeboard"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "dawn", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Ein neuer Morgen über den Dächern. Unten fährt die erste Straßenbahn. Seit Monaten arbeitest du in zwei Jobs – und lernst Deutsch.", "صباح جديد فوق الأسطح. تحت بيعدّي أول ترام. بقالك شهور شغال في شغلانتين – وبتتعلم ألماني.", "A new morning above the rooftops. Below, the first tram goes by. For months you have been working two jobs – and learning German."),
            L("N", "Heute hast du einen Termin bei Herrn Becker. Seine Frage letzte Woche war einfach: «Was willst du in einem Jahr machen?»", "النهارده عندك ميعاد عند هير بيكر. سؤاله الأسبوع اللي فات كان بسيط: «عايز تعمل إيه بعد سنة؟»", "Today you have an appointment with Herr Becker. His question last week was simple: «What do you want to be doing in a year?»"),
        ], "fx": {"learn": [{"de": "in einem Jahr", "ar": "بعد سنة", "en": "in a year"}, {"de": "Was willst du machen?", "ar": "عايز تعمل إيه؟", "en": "What do you want to do?"}]}},
        {"id": "stop", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Die Straße ist noch nass vom Regen. An der Haltestelle denkst du nach. Du hast eine Antwort – aber noch keinen Plan.", "الشارع لسه مبلول من المطر. عند المحطة بتفكر. عندك إجابة – بس لسه مفيش خطة.", "The street is still wet from the rain. At the stop you think. You have an answer – but no plan yet."),
        ], "fx": {"learn": [{"de": "nachdenken", "ar": "يفكّر", "en": "to think it over"}, {"de": "der Plan, -¨e", "ar": "الخطة", "en": "plan"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "desk", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Das Büro der Beratung. Bücherregale, ein Schreibtisch, warmes Licht. Herr Becker holt noch Kaffee. Sieh dich um.", "مكتب الاستشارة. مكاتب كتب، وترابيزة مكتب، ونور دافي. هير بيكر بيجيب قهوة. بص حواليك.", "The advice office. Bookshelves, a desk, warm light. Herr Becker is still getting coffee. Look around."),
        ], "spots": [
            {"id": "folders", "x": 18, "y": 56, "w": 30, "h": 30, "de": "Drei Mappen", "ar": "تلات ملفات", "en": "Three folders", "insert": A + "PROP_01",
             "lines": [L("N", "Drei Mappen liegen bereit: Ausbildung. Studium. Weiterbildung im Beruf. Drei Wege – und alle beginnen mit einem Gespräch.", "تلات ملفات جاهزين: تكوين مهني. جامعة. تدريب في الشغل. تلات طرق – وكلهم بيبدأوا بكلام.", "Three folders lie ready: vocational training. A degree. Further training at work. Three routes – and they all begin with a conversation.")],
             "fx": {"clues": ["k_routes"], "check": {"routes": "done"}, "learn": [{"de": "die Ausbildung, -en", "ar": "التكوين المهني (Ausbildung)", "en": "vocational training"}, {"de": "das Studium", "ar": "الدراسة الجامعية", "en": "university studies"}, {"de": "die Weiterbildung, -en", "ar": "تدريب إضافي / تأهيل", "en": "further training"}]}},
            {"id": "notebook", "x": 50, "y": 62, "w": 22, "h": 24, "de": "Dein Notizbuch", "ar": "النوتة بتاعتك", "en": "Your notebook", "insert": A + "PROP_03",
             "lines": [L("N", "Du schlägst dein Notizbuch auf. Oben steht: «Mein Ziel». Darunter ist alles leer. Du schreibst: «In einem Jahr möchte ich …» – und hörst auf.", "بتفتح النوتة بتاعتك. فوق مكتوب: «هدفي». وتحت كله فاضي. بتكتب: «بعد سنة عايز …» – وبتقف.", "You open your notebook. At the top it says: «My goal». Below, everything is empty. You write: «In a year I would like to …» – and stop.")],
             "fx": {"clues": ["k_goal"], "learn": [{"de": "das Ziel, -e", "ar": "الهدف", "en": "goal"}, {"de": "Ich möchte …", "ar": "حابب / عايز …", "en": "I would like to …"}]}},
            {"id": "keys", "x": 76, "y": 70, "w": 18, "h": 20, "de": "Ein Schlüsselbund", "ar": "ميدالية مفاتيح", "en": "A bunch of keys", "insert": A + "PROP_04",
             "lines": [L("N", "Ein alter Schlüsselbund mit leerem Schild. Herr Becker kommt zurück: «Die sind vom Haus Morgen. Raum null ist auch dabei. Niemand holt sie ab.»", "ميدالية مفاتيح قديمة عليها تاج فاضي. هير بيكر بيرجع: «دول بتوع بيت مورجن. أوضة صفر منهم. ومحدش بييجي ياخدهم.»", "An old bunch of keys with a blank tag. Herr Becker comes back: «They're from House Morgen. Room 0 is one of them. Nobody collects them.»")],
             "fx": {"clues": ["room0_keys"], "learn": [{"de": "der Schlüsselbund", "ar": "ميدالية المفاتيح", "en": "bunch of keys"}, {"de": "abholen", "ar": "ييجي ياخد / يستلم", "en": "to collect"}]}},
            {"id": "shelf", "x": 60, "y": 18, "w": 26, "h": 30, "de": "Das Regal", "ar": "الرف", "en": "The shelf",
             "lines": [L("N", "Broschüren in allen Farben. Auf keiner steht dein Name. Den Weg musst du selbst finden.", "كتيبات بكل الألوان. ولا واحد فيهم عليه اسمك. الطريق لازم تلاقيه بنفسك.", "Brochures in every colour. None of them has your name on it. You have to find the route yourself.")],
             "fx": {"learn": [{"de": "die Broschüre, -n", "ar": "الكتيب", "en": "brochure"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "beckertalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "becker", "amb": "street", "lines": [
            L("BECKER", "So. Drei Wege, keiner ist falsch. Was möchtest du wissen?", "طيب. تلات طرق، ومفيش ولا واحد غلط. عايز تعرف إيه؟", "Right. Three routes, none of them is wrong. What would you like to know?"),
        ], "opts": [
            O("training", "Wie lange dauert eine Ausbildung?", "Wie lange dauert eine Ausbildung – und verdient man dabei Geld?",
              "الـAusbildung بتاخد قد إيه؟", "How long does vocational training take?",
              reply=[L("BECKER", "Meistens drei Jahre. Du lernst im Betrieb und in der Berufsschule. Und du bekommst jeden Monat Geld – nicht viel, aber regelmäßig.", "غالبًا تلات سنين. بتتعلم في الشركة وفي المدرسة المهنية. وبتاخد فلوس كل شهر – مش كتير، بس بانتظام.", "Usually three years. You learn at the company and at vocational school. And you get money every month – not much, but regularly.")],
              fx={"rel": {"becker": 1}, "flags": {"asked_training": True}, "check": {"ask": "done"},
                  "learn": [{"de": "der Betrieb, -e", "ar": "الشركة / مكان الشغل", "en": "company, workplace"}, {"de": "die Berufsschule, -n", "ar": "المدرسة المهنية", "en": "vocational school"}]}),
            O("study", "Kann ich mit meinem Abschluss studieren?", "Kann ich mit meinem Abschluss aus meiner Heimat hier studieren?",
              "أقدر أدرس في الجامعة بشهادتي؟", "Can I study with my qualification?",
              reply=[L("BECKER", "Vielleicht. Zuerst muss dein Zeugnis anerkannt werden. Und für die Uni brauchst du meistens Deutsch auf C1-Niveau.", "يمكن. الأول لازم شهادتك تتعادل. وللجامعة غالبًا محتاج ألماني مستوى C1.", "Maybe. First your certificate has to be recognised. And for university you usually need German at C1 level.")],
              fx={"rel": {"becker": 1}, "flags": {"asked_study": True}, "check": {"ask": "done"},
                  "learn": [{"de": "anerkennen", "ar": "يعادل / يعترف بـ", "en": "to recognise"}, {"de": "das Zeugnis, -se", "ar": "الشهادة", "en": "certificate"}]}),
            O("career", "Kann ich in meinem Job weiterkommen?", "Kann ich auch in meinem jetzigen Job weiterkommen?",
              "أقدر أترقّى في شغلي؟", "Can I get ahead in my job?",
              reply=[L("BECKER", "Sofia sucht eine Schichtleitung. Dazu gibt es eine Weiterbildung, abends, sechs Monate. Ein Modul heißt «Gruppen leiten».", "صوفيا بتدوّر على مسؤول وردية. وفيه تدريب ليها، بالليل، ست شهور. فيه جزء اسمه «قيادة المجموعات».", "Sofia is looking for a shift lead. There's an evening course for it, six months. One module is called «Leading groups».")],
              fx={"rel": {"becker": 1}, "flags": {"asked_career": True}, "check": {"ask": "done"},
                  "learn": [{"de": "weiterkommen", "ar": "يتقدّم / يترقّى", "en": "to get ahead"}, {"de": "die Schichtleitung", "ar": "مسؤول الوردية", "en": "shift lead"}]}),
            O("ask", "Was ist der Unterschied: «Ich will» oder «Ich werde»?", "Kurze Frage: Was ist der Unterschied zwischen «Ich will» und «Ich werde»?",
              "إيه الفرق بين «Ich will» و«Ich werde»؟", "What's the difference: «Ich will» or «Ich werde»?",
              reply=[L("BECKER", "«Ich will» ist dein Wunsch. «Ich werde» ist ein Plan: «Nächstes Jahr werde ich eine Ausbildung machen.»", "«Ich will» ده اللي نفسك فيه. «Ich werde» دي خطة: «السنة الجاية هعمل Ausbildung.»", "«Ich will» is your wish. «Ich werde» is a plan: «Next year I will do vocational training.»")],
              fx={"learn": [{"de": "Ich werde … machen.", "ar": "هعمل … (مستقبل)", "en": "I will do …"}, {"de": "der Wunsch, -¨e", "ar": "الأمنية", "en": "wish"}]}, keep=True),
        ]},
        {"id": "papers", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("BECKER", "Nimm die Mappen mit. Lies alles in Ruhe. Und bring nächste Woche eine Entscheidung mit – keine perfekte, nur eine ehrliche.", "خد الملفات معاك. اقرا كل حاجة على مهلك. وهات معاك الأسبوع الجاي قرار – مش لازم يكون مثالي، بس يكون صادق.", "Take the folders with you. Read everything calmly. And bring a decision next week – not a perfect one, just an honest one."),
        ], "fx": {"learn": [{"de": "in Ruhe", "ar": "على مهلك", "en": "calmly, in peace"}, {"de": "die Entscheidung, -en", "ar": "القرار", "en": "decision"}]}},
        {"id": "cafe", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Am Nachmittag im Café am Fluss. Amira sitzt am Fenster, ihr Skizzenbuch vor sich. Sie winkt dich zu sich.", "بعد الضهر في كافيه النهر. أميرة قاعدة عند الشباك، وكراسة الرسم قدامها. بتشاورلك تيجي.", "In the afternoon at the café by the river. Amira sits by the window, her sketchbook in front of her. She waves you over."),
        ], "fx": {"learn": [{"de": "das Skizzenbuch, -¨er", "ar": "كراسة الرسم", "en": "sketchbook"}]}},
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Ich habe auch nachgedacht. Ich möchte Innenarchitektur studieren. Aber ich bin fast dreißig. Ist das nicht zu spät?", "أنا كمان فكرت. نفسي أدرس ديكور داخلي. بس أنا داخلة على التلاتين. مش متأخر؟", "I've been thinking too. I'd like to study interior design. But I'm almost thirty. Isn't that too late?"),
        ], "opts": [
            O("encourage", "Es ist nicht zu spät. Was brauchst du dafür?", "Es ist nicht zu spät. Was brauchst du für die Bewerbung?",
              "مش متأخر. محتاجة إيه علشان كده؟", "It's not too late. What do you need for it?",
              reply=[L("AMIRA", "Eine Mappe mit meinen Zeichnungen – und Deutsch auf C1. Die Zeichnungen habe ich schon. Das Deutsch … kommt.", "ملف فيه رسوماتي – وألماني مستوى C1. الرسومات معايا خلاص. والألماني … جاي.", "A portfolio with my drawings – and German at C1. I already have the drawings. The German … is coming.")],
              fx={"rel": {"amira": 2}, "flags": {"amira_encouraged": True}, "check": {"amira": "done"},
                  "learn": [{"de": "die Bewerbung, -en", "ar": "التقديم / طلب الالتحاق", "en": "application"}, {"de": "Es ist nicht zu spät.", "ar": "مش متأخر.", "en": "It's not too late."}]}),
            O("money", "Wie willst du das Studium finanzieren?", "Ehrlich gefragt: Wie willst du das Studium finanzieren?",
              "هتصرفي على الدراسة إزاي؟", "How do you want to pay for the degree?",
              reply=[L("AMIRA", "Gute Frage. Vielleicht arbeite ich nebenbei. Vielleicht gibt es Förderung. Ich muss das noch herausfinden.", "سؤال حلو. يمكن أشتغل جنب الدراسة. يمكن فيه دعم. لسه لازم أعرف.", "Good question. Maybe I'll work on the side. Maybe there's funding. I still have to find out.")],
              fx={"rel": {"amira": 1}, "flags": {"asked_money": True}, "check": {"amira": "done"},
                  "learn": [{"de": "finanzieren", "ar": "يموّل / يصرف على", "en": "to finance"}, {"de": "herausfinden", "ar": "يعرف / يكتشف", "en": "to find out"}]}),
            O("share", "Ich weiß auch noch nicht, was ich will.", "Ehrlich gesagt: Ich weiß auch noch nicht genau, was ich will.",
              "أنا كمان لسه مش عارف أنا عايز إيه.", "I don't know what I want yet either.",
              reply=[L("AMIRA", "Dann machen wir es zusammen. Jeder schreibt drei Ziele auf – heute Abend. Und morgen lesen wir sie vor.", "يبقى نعملها سوا. كل واحد يكتب تلات أهداف – النهارده بالليل. وبكرة نقراهم لبعض.", "Then let's do it together. Each of us writes down three goals – tonight. And tomorrow we read them out.")],
              fx={"rel": {"amira": 1}, "confidence": 1, "flags": {"goals_together": True}, "check": {"amira": "done"},
                  "learn": [{"de": "aufschreiben", "ar": "يكتب (يدوّن)", "en": "to write down"}, {"de": "vorlesen", "ar": "يقرا بصوت عالي", "en": "to read out"}]}),
            O("ask", "Was bedeutet «Mappe» bei einer Bewerbung?", "Kurze Frage: Was bedeutet «Mappe» bei einer Bewerbung?",
              "يعني إيه «Mappe» في التقديم؟", "What does «Mappe» mean in an application?",
              reply=[L("AMIRA", "Eine Sammlung von deinen Arbeiten: Zeichnungen, Fotos, Entwürfe. Die zeigt man, damit die Schule sieht, was man kann.", "مجموعة من شغلك: رسومات، صور، تصميمات. بتوريها علشان المدرسة تشوف إنت بتعرف تعمل إيه.", "A collection of your work: drawings, photos, designs. You show it so the school sees what you can do.")],
              fx={"learn": [{"de": "die Mappe, -n", "ar": "الملف / البورتفوليو", "en": "folder, portfolio"}, {"de": "der Entwurf, -¨e", "ar": "التصميم / المسودة", "en": "design, draft"}]}, keep=True),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "kitchen", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Abends am Küchentisch. Drei Mappen, drei Broschüren, ein Stift. Lina ist zu Besuch und liest mit.", "بالليل على ترابيزة المطبخ. تلات ملفات، تلات كتيبات، وقلم. لينا جاية زيارة وبتقرا معاك.", "In the evening at the kitchen table. Three folders, three brochures, a pen. Lina is visiting and reads along."),
            L("LINA", "Jeder Weg kostet etwas. Zeit, Geld oder Freizeit. Was ist dir am wichtigsten?", "كل طريق ليه تمن. وقت، ولا فلوس، ولا وقت فراغ. إيه أهم حاجة عندك؟", "Every route costs something. Time, money or free time. What matters most to you?"),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "Was ist dir am wichtigsten?", "ar": "إيه أهم حاجة عندك؟", "en": "What matters most to you?"}, {"de": "die Freizeit", "ar": "وقت الفراغ", "en": "free time"}]}},
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ACT_02", "amb": "street", "lines": [
            L("N", "Welchen Weg willst du gehen? Du kannst später noch wechseln – aber heute brauchst du einen Anfang.", "عايز تمشي في أنهي طريق؟ تقدر تغيّر بعدين – بس النهارده محتاج بداية.", "Which route do you want to take? You can still change later – but today you need a start."),
        ], "opts": [
            {"id": "career", "img": A + "ACT_01", "de": "Schichtleitung bei Sofia – mit Weiterbildung", "ar": "مسؤول وردية عند صوفيا – مع تدريب", "en": "Shift lead at Sofia's – with further training",
             "x": {"de": "Tagsüber mehr Verantwortung, abends Kurs. Etwas mehr Lohn, wenig Freizeit.", "ar": "بالنهار مسؤولية أكتر، وبالليل كورس. مرتب أكتر شوية، ووقت فراغ قليل.", "en": "More responsibility by day, a course in the evening. A bit more pay, little free time."},
             "fx": {"confidence": 2, "energy": -2, "flags": {"path_career": True}, "check": {"choose": "done"},
                    "learn": [{"de": "Ich werde Schichtleiter.", "ar": "هبقى مسؤول وردية.", "en": "I'm going to be a shift lead."}, {"de": "die Verantwortung", "ar": "المسؤولية", "en": "responsibility"}]},
             "show": {"confidence": "+2", "energy": "-2"}},
            {"id": "training", "img": A + "PROP_01", "de": "Eine Ausbildung anfangen", "ar": "تبدأ Ausbildung", "en": "Start vocational training",
             "x": {"de": "Drei Jahre lernen, mit kleinem Gehalt. Weniger Geld jetzt – ein fester Beruf später.", "ar": "تلات سنين تعليم، بمرتب صغير. فلوس أقل دلوقتي – ومهنة ثابتة بعدين.", "en": "Three years of learning on a small wage. Less money now – a steady profession later."},
             "fx": {"stress": 2, "flags": {"path_training": True}, "check": {"choose": "done"},
                    "learn": [{"de": "Ich habe vor, eine Ausbildung zu machen.", "ar": "ناوي أعمل Ausbildung.", "en": "I plan to do vocational training."}, {"de": "der Beruf, -e", "ar": "المهنة", "en": "profession"}]},
             "show": {"stress": "+2"}},
            {"id": "study", "img": A + "PROP_03", "de": "Erst C1, dann ein Studium", "ar": "الأول C1، وبعدين جامعة", "en": "First C1, then a degree",
             "x": {"de": "Ein Jahr Deutsch, dann die Anerkennung, dann die Uni. Ein langer Weg – zusammen mit Amira.", "ar": "سنة ألماني، بعدين المعادلة، بعدين الجامعة. طريق طويل – مع أميرة.", "en": "A year of German, then recognition, then university. A long road – together with Amira."},
             "fx": {"energy": -2, "rel": {"amira": 1}, "flags": {"path_study": True}, "check": {"choose": "done"},
                    "learn": [{"de": "Mein Ziel ist ein Studium.", "ar": "هدفي إني أدرس في الجامعة.", "en": "My goal is a degree."}, {"de": "die Anerkennung", "ar": "معادلة الشهادة", "en": "recognition (of a certificate)"}]},
             "show": {"energy": "-2"}},
        ]},
        {"id": "jonas", "scene": 3, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "street", "lines": [
            L("JONAS", "Schichtleitung? Dann bist du bald Sofias rechte Hand. Aber vergiss nicht zu schlafen.", "مسؤول وردية؟ يبقى قريب هتبقى دراع صوفيا اليمين. بس متنساش تنام.", "Shift lead? Then you'll soon be Sofia's right hand. But don't forget to sleep.", when={"path_career": True}),
            L("JONAS", "Ausbildung? Gute Idee. Mein Bruder hat das auch gemacht. Heute ist er Meister.", "Ausbildung؟ فكرة حلوة. أخويا عملها هو كمان. ودلوقتي بقى أسطى كبير.", "Vocational training? Good idea. My brother did it too. Today he's a master craftsman.", when={"path_training": True}),
            L("JONAS", "Studium? Dann bekommst du meinen alten Schreibtisch. Ich spiele sowieso lieber Gitarre.", "جامعة؟ يبقى خد مكتبي القديم. أنا كده كده بحب ألعب جيتار أكتر.", "A degree? Then you can have my old desk. I'd rather play guitar anyway.", when={"path_study": True}),
            L("JONAS", "Übrigens: Morgen ist Infotag im Bildungszentrum. Für alle drei Wege.", "على فكرة: بكرة يوم معلومات في مركز التعليم. للطرق التلاتة.", "By the way: tomorrow is an information day at the education centre. For all three routes.", when={"ev": "info_day"}),
            L("LINA", "Der nächste Infotag ist erst in sechs Wochen. Ich schreibe ihn dir in den Kalender.", "يوم المعلومات الجاي بعد ست أسابيع. هكتبهولك في الكالندر.", "The next information day isn't for six weeks. I'll put it in your calendar.", when={"nev": "info_day"}),
        ], "fx_if": [
            {"when": {"ev": "info_day"}, "fx": {"confidence": 1, "rel": {"jonas": 1}, "flags": {"info_day_tomorrow": True}}},
            {"when": {"nev": "info_day"}, "fx": {"stress": 1, "flags": {"info_day_later": True},
                                                 "journal": {"de": "Infotag im Bildungszentrum erst in sechs Wochen. Bis dahin: alle Fragen aufschreiben.", "ar": "يوم المعلومات في مركز التعليم بعد ست أسابيع. لحد ساعتها: أكتب كل الأسئلة.", "en": "Information day at the education centre in six weeks. Until then: write down all questions."}}},
        ], "fx": {"rel": {"jonas": 1}, "learn": [{"de": "der Infotag, -e", "ar": "يوم المعلومات", "en": "information day"}, {"de": "vergiss nicht zu …", "ar": "متنساش …", "en": "don't forget to …"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "hall", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("N", "Am nächsten Morgen im Flur von Haus Morgen. Die Tür von Raum null ist zu. Aber an der Pinnwand hängt etwas Neues.", "تاني يوم الصبح في طرقة بيت مورجن. باب أوضة صفر مقفول. بس على لوحة الإعلانات فيه حاجة جديدة.", "The next morning in the corridor of House Morgen. The door of Room 0 is shut. But there's something new on the noticeboard."),
        ], "fx": {"learn": [{"de": "die Pinnwand, -¨e", "ar": "لوحة الإعلانات", "en": "noticeboard"}]}},
        {"id": "letter", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Ein Umschlag von der Hausverwaltung, an alle im Haus. Darin steht: Raum null kann an eine Gruppe gehen – wenn eine Ansprechperson einen Kurs im Gruppenleiten gemacht hat.", "ظرف من إدارة البيت، لكل السكان. جواه مكتوب: أوضة صفر ممكن تتسلم لمجموعة – لو فيه شخص مسؤول واخد كورس في قيادة المجموعات.", "An envelope from the building management, to everyone in the house. It says: Room 0 can go to a group – if a contact person has done a course in leading groups."),
        ], "fx": {"clues": ["course_condition"], "inv": ["+course_letter"], "learn": [{"de": "die Ansprechperson, -en", "ar": "الشخص المسؤول (للتواصل)", "en": "contact person"}, {"de": "wenn …", "ar": "لو …", "en": "if …"}]}},
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CHAR_02", "cam": "push", "amb": "street", "lines": [
            L("LINA", "«Gruppen leiten» – das ist ein Modul in deiner Weiterbildung! Du machst den Kurs sowieso.", "«قيادة المجموعات» – ده جزء من التدريب بتاعك! إنت كده كده هتاخد الكورس.", "«Leading groups» – that's a module in your further training! You're doing the course anyway.", when={"path_career": True}),
            L("LINA", "Den Kurs gibt es auch einzeln, abends. Einer von uns braucht ihn. Vielleicht du – neben deinem Plan.", "الكورس ده موجود لوحده كمان، بالليل. واحد فينا محتاجه. يمكن إنت – جنب خطتك.", "The course is also offered on its own, in the evenings. One of us needs it. Maybe you – alongside your plan.", when={"nflag": "path_career"}),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "sowieso", "ar": "كده كده", "en": "anyway"}, {"de": "einzeln", "ar": "لوحده / منفصل", "en": "separately, on its own"}]}},
        {"id": "door", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Ein Weg für dich – und vielleicht auch ein Weg für Raum null.", "طريق ليك – ويمكن كمان طريق لأوضة صفر.", "A route for you – and maybe a route for Room 0 too."),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "vielleicht auch", "ar": "يمكن كمان", "en": "maybe also"}]}},
        {"id": "light", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Hinter der Tür ist es still. Ein schmaler Streifen Licht fällt auf den Boden. Zum ersten Mal hast du einen Plan – für dich und für diesen Raum.", "ورا الباب هادي. خط نور رفيع واقع على الأرض. لأول مرة عندك خطة – ليك وللأوضة دي.", "Behind the door it's quiet. A thin strip of light falls on the floor. For the first time you have a plan – for yourself and for this room."),
        ], "fx": {"flags": {"hook_s06e01": True},
                  "learn": [{"de": "zum ersten Mal", "ar": "لأول مرة", "en": "for the first time"}],
                  "journal": {"de": "Mein nächster Schritt ist gewählt. Und die Hausverwaltung sagt: Raum null kann an eine Gruppe gehen, wenn eine Ansprechperson einen Kurs im Gruppenleiten gemacht hat.", "ar": "اخترت خطوتي الجاية. وإدارة البيت بتقول: أوضة صفر ممكن تتسلم لمجموعة، لو فيه شخص مسؤول واخد كورس في قيادة المجموعات.", "en": "My next step is chosen. And the building management says: Room 0 can go to a group if a contact person has done a course in leading groups."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_03"},
    ],
}
