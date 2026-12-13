# BUILD YOUR GERMAN LIFE – Season 6, Episode 4 "A Plan B" (Ein Plan B)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s06e04/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 6 «A Future You Can Build», premise "Recover from a setback"; focus "alternatives,
# conditional language"; season hook "A former volunteer supplies a timeline". Earlier canon kept: the course «Gruppen
# leiten» with Frau Hartmann (S06E02), the letter of the building management (S06E01), Lina's envelope for the sender
# (S06E03), Frau Neumann as a neighbour in House Morgen (S03–S05), the missing membership list (S05E04).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the course start
# moved by three months; the building management's deadline (end of the year, or Room 0 becomes a storeroom again);
# three plans B (a recognised weekend course in the next town; Herr Becker as contact person for a while; waiting and
# planning); the deadline (seeded: moved to spring, or kept); Frau Neumann as a former member of the learning circle
# who kept quiet out of shame; her handwritten timeline with every meeting and every name.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S06_E04_"
EP = {
    "id": "s06e04", "season": 6, "episode": 4, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Ein Plan B", "ar": "خطة بديلة", "en": "A Plan B"},
    "season_title": {"de": "Eine Zukunft, die du bauen kannst", "ar": "مستقبل تقدر تبنيه", "en": "A Future You Can Build"},
    "premise": {"de": "Ein Rückschlag – und die Frage: Was machen wir jetzt?", "ar": "ضربة – والسؤال: هنعمل إيه دلوقتي؟", "en": "A setback – and the question: what do we do now?"},
    "focus": {"de": "Alternativen, Bedingungen mit wenn, falls und könnte", "ar": "البدائل، والشروط بـ wenn و falls و könnte", "en": "alternatives, conditional language"},
    "next": {"id": "s06e05", "de": "Der Vorschlag für alle", "ar": "اقتراح للكل", "en": "The Proposal for Everyone"},
    # used only if the player has no saved life yet (normally the life of S06E03 continues)
    "start": {"day": 118, "block": 0, "money": 64000, "energy": 62, "stress": 32, "confidence": 72, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference", "flyer"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the building management moves the deadline to spring
    "events": [{"id": "deadline_spring", "p": 0.5}],
    "focal": {"ENV_02": (50, 55)},
    "items": {
        "timeline": {"de": "Zeitleiste von Frau Neumann: jedes Treffen, jeder Name", "ar": "خط زمني من فراو نويمان: كل اجتماع، وكل اسم", "en": "Frau Neumann's timeline: every meeting, every name", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Wartet auch auf den Kurs", "ar": "مستنية الكورس هي كمان", "en": "Is waiting for the course too"},
        {"id": "amira", "img": A + "CHAR_01", "name": "Amira Haddad", "de": "Hat immer einen Plan B", "ar": "دايمًا عندها خطة بديلة", "en": "Always has a plan B"},
        {"id": "jonas", "img": A + "CHAR_04", "name": "Jonas Richter", "de": "Will mitmachen", "ar": "عايز يشارك", "en": "Wants to take part"},
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "War früher im Lernkreis", "ar": "كانت زمان في حلقة التعليم", "en": "Used to be in the learning circle"},
    ],
    "checklist": [
        {"id": "options", "de": "Alternativen suchen", "ar": "تدوّر على بدايل", "en": "Look for alternatives"},
        {"id": "talk", "de": "Mit Lina sprechen", "ar": "تتكلم مع لينا", "en": "Talk to Lina"},
        {"id": "plan", "de": "Einen Plan B wählen", "ar": "تختار خطة بديلة", "en": "Choose a plan B"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "library", "x": 26, "y": 34, "de": "Stadtbibliothek", "ar": "مكتبة المدينة", "en": "City library"},
        {"id": "park", "x": 64, "y": 66, "de": "Park am Fluss", "ar": "جنينة النهر", "en": "Park by the river"},
        {"id": "house", "x": 48, "y": 44, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S06E04_SC01", "de": "Eine E-Mail am Morgen", "ar": "إيميل الصبح", "en": "An email in the morning"},
        {"id": "S06E04_SC02", "de": "In der Bibliothek", "ar": "في المكتبة", "en": "At the library"},
        {"id": "S06E04_SC03", "de": "Wenn Plan A nicht klappt", "ar": "لو الخطة الأولى منفعتش", "en": "If plan A doesn't work"},
        {"id": "S06E04_SC04", "de": "Stein für Stein", "ar": "حتة حتة", "en": "Block by block"},
        {"id": "S06E04_SC05", "de": "Jemand hat alles aufgeschrieben", "ar": "حد كتب كل حاجة", "en": "Someone wrote it all down"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "mail", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Ein grauer Morgen. Auf dem Schreibtisch liegen Papiere durcheinander. Dann eine E-Mail von Frau Hartmann: «Leider beginnt der Kurs drei Monate später. Die Kursleiterin fällt aus.»", "صباح رمادي. الورق على المكتب متلخبط. وبعدين إيميل من فراو هارتمان: «للأسف الكورس هيبدأ بعد تلات شهور. المدرّبة مش هتقدر.»", "A grey morning. Papers lie in a mess on the desk. Then an email from Frau Hartmann: «Unfortunately the course starts three months later. The course leader is unavailable.»"),
            L("N", "Eine Stunde später schreibt Herr Becker: «Die Hausverwaltung will bis Ende des Jahres eine Ansprechperson. Sonst wird Raum null wieder ein Lager.»", "بعد ساعة هير بيكر بيكتب: «إدارة البيت عايزة شخص مسؤول قبل آخر السنة. وإلا أوضة صفر هترجع مخزن تاني.»", "An hour later Herr Becker writes: «The building management wants a contact person by the end of the year. Otherwise Room 0 becomes a storeroom again.»"),
        ], "fx": {"stress": 3, "learn": [{"de": "leider", "ar": "للأسف", "en": "unfortunately"}, {"de": "ausfallen", "ar": "يغيب / يتلغي", "en": "to be unavailable, cancelled"}, {"de": "sonst", "ar": "وإلا", "en": "otherwise"}]}},
        {"id": "desk", "scene": 0, "kind": "shot", "img": A + "PROP_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Notizbücher, bunte Zettel, alles leer. Du sitzt lange davor. Dann nimmst du deine Jacke.", "نوت، وورق ملوّن، كله فاضي. بتقعد قدامهم كتير. وبعدين بتاخد الجاكيت بتاعك.", "Notebooks, coloured sticky notes, all empty. You sit in front of them for a long time. Then you take your jacket."),
        ], "fx": {"learn": [{"de": "der Zettel, -", "ar": "الورقة الصغيرة", "en": "slip of paper, note"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "library", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Die Stadtbibliothek. Ruhige Tische, hohe Fenster. Hier kannst du in Ruhe nach einem anderen Weg suchen.", "مكتبة المدينة. ترابيزات هادية، وشبابيك عالية. هنا تقدر تدوّر على مهلك على طريق تاني.", "The city library. Quiet tables, tall windows. Here you can calmly look for another way."),
        ], "spots": [
            {"id": "programme", "x": 20, "y": 44, "w": 26, "h": 32, "de": "Das Kursprogramm", "ar": "برنامج الكورسات", "en": "The course programme",
             "lines": [L("N", "Im Programm der Volkshochschule: «Gruppen leiten» als Wochenendkurs – in der Nachbarstadt. Anerkannt, Start in drei Wochen. Eine Stunde Fahrt.", "في برنامج الـVHS: «قيادة المجموعات» كورس في الويك إند – في المدينة اللي جنبنا. معترف بيه، ويبدأ بعد تلات أسابيع. ساعة سفر.", "In the adult education centre's programme: «Leading groups» as a weekend course – in the next town. Recognised, starting in three weeks. An hour's journey.")],
             "fx": {"clues": ["vhs_course"], "check": {"options": "done"}, "learn": [{"de": "die Volkshochschule (VHS)", "ar": "مركز تعليم الكبار (VHS)", "en": "adult education centre"}, {"de": "die Nachbarstadt, -¨e", "ar": "المدينة اللي جنبنا", "en": "neighbouring town"}]}},
            {"id": "notes", "x": 54, "y": 60, "w": 22, "h": 24, "de": "Deine Notizen", "ar": "ملاحظاتك", "en": "Your notes", "insert": A + "PROP_03",
             "lines": [L("N", "Du schreibst auf einen Zettel: «Plan B: Wer könnte die Ansprechperson sein – nur für eine Zeit?»", "بتكتب على ورقة: «خطة بديلة: مين ممكن يبقى الشخص المسؤول – لفترة بس؟»", "You write on a note: «Plan B: who could be the contact person – just for a while?»")],
             "fx": {"clues": ["interim_idea"], "learn": [{"de": "Wer könnte …?", "ar": "مين ممكن …؟", "en": "Who could …?"}, {"de": "für eine Zeit", "ar": "لفترة", "en": "for a while"}]}},
            {"id": "planner", "x": 76, "y": 66, "w": 20, "h": 22, "de": "Der Kalender", "ar": "الأچندة", "en": "The planner", "insert": A + "PROP_04",
             "lines": [L("N", "Du zählst die Wochen bis Ende des Jahres. Es sind nicht viele. Aber es sind mehr als null.", "بتعد الأسابيع لحد آخر السنة. مش كتير. بس أكتر من صفر.", "You count the weeks until the end of the year. There aren't many. But there are more than zero.")],
             "fx": {"clues": ["weeks_left"], "learn": [{"de": "zählen", "ar": "يعد", "en": "to count"}, {"de": "bis Ende des Jahres", "ar": "لحد آخر السنة", "en": "until the end of the year"}]}},
            {"id": "window", "x": 70, "y": 16, "w": 22, "h": 28, "de": "Das Fenster", "ar": "الشباك", "en": "The window",
             "lines": [L("N", "Draußen reißt der Himmel ein bisschen auf. Ein Streifen Blau.", "برّه السما بتفتح شوية. حتة زرقا.", "Outside the sky breaks up a little. A strip of blue.")],
             "fx": {"learn": [{"de": "aufreißen (Himmel)", "ar": "تفتح (السما)", "en": "to break up (sky)"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Ich habe die E-Mail auch bekommen. Drei Monate. Und die Frist der Hausverwaltung … Das passt nicht zusammen.", "أنا كمان جالي الإيميل. تلات شهور. وميعاد إدارة البيت … مش راكبين على بعض.", "I got the email too. Three months. And the building management's deadline … that doesn't fit together."),
        ], "opts": [
            O("alternatives", "Wenn der Kurs später beginnt, suchen wir einen anderen Weg.", "Wenn der Kurs später beginnt, dann suchen wir eben einen anderen Weg.",
              "لو الكورس هيبدأ متأخر، ندوّر على طريق تاني.", "If the course starts later, we'll find another way.",
              reply=[L("LINA", "Du hast recht. Jammern bringt nichts. Was hast du gefunden?", "عندك حق. الشكوى مش هتفيد. لقيت إيه؟", "You're right. Complaining won't help. What have you found?")],
              fx={"rel": {"lina": 1}, "confidence": 1, "flags": {"lina_alternatives": True}, "check": {"talk": "done"},
                  "learn": [{"de": "Wenn …, dann …", "ar": "لو …، يبقى …", "en": "If …, then …"}, {"de": "Jammern bringt nichts.", "ar": "الشكوى مش هتفيد.", "en": "Complaining won't help."}]}),
            O("feelings", "Bist du enttäuscht?", "Und du – bist du enttäuscht?",
              "إنتي زعلانة؟", "Are you disappointed?",
              reply=[L("LINA", "Ja. Ich hatte mich so gefreut. Danke, dass du fragst und nicht gleich einen Plan machst.", "أيوه. كنت فرحانة أوي. شكرًا إنك سألت ومعملتش خطة على طول.", "Yes. I was so looking forward to it. Thank you for asking and not making a plan straight away.")],
              fx={"rel": {"lina": 2}, "flags": {"lina_feelings": True}, "check": {"talk": "done"},
                  "learn": [{"de": "Ich hatte mich so gefreut.", "ar": "كنت فرحان أوي (مستني).", "en": "I was so looking forward to it."}]}),
            O("blame", "Typisch. Hier klappt nie etwas.", "Typisch. Hier klappt einfach nie etwas.",
              "طبيعي. هنا مفيش حاجة بتمشي أبدًا.", "Typical. Nothing ever works here.",
              reply=[L("LINA", "Vielleicht. Aber genau so haben sie damals aufgegeben. Das will ich nicht wiederholen.", "يمكن. بس كده بالظبط استسلموا زمان. وأنا مش عايزة أكرر ده.", "Maybe. But that's exactly how they gave up back then. I don't want to repeat that.")],
              fx={"stress": 1, "flags": {"gave_up_mood": True}, "check": {"talk": "done"},
                  "learn": [{"de": "aufgeben", "ar": "يستسلم", "en": "to give up"}, {"de": "Das klappt nicht.", "ar": "ده مش بيمشي.", "en": "That doesn't work."}]}),
            O("ask", "Was ist der Unterschied zwischen «wenn» und «falls»?", "Kurze Frage: Was ist der Unterschied zwischen «wenn» und «falls»?",
              "إيه الفرق بين «wenn» و«falls»؟", "What's the difference between «wenn» and «falls»?",
              reply=[L("LINA", "«Falls» ist vorsichtiger: Vielleicht passiert es, vielleicht nicht. «Wenn» geht auch für die Zeit: «Wenn ich nach Hause komme, koche ich.»", "«falls» أحرص شوية: يمكن يحصل ويمكن لأ. و«wenn» بتنفع كمان للوقت: «لما أروّح، هطبخ.»", "«Falls» is more careful: maybe it happens, maybe not. «Wenn» also works for time: «When I get home, I'll cook.»")],
              fx={"learn": [{"de": "falls", "ar": "في حالة / لو (احتمال)", "en": "in case"}, {"de": "wenn", "ar": "لو / لما", "en": "if / when"}]}, keep=True),
        ]},
        {"id": "blocks", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Abends am Küchentisch. Amira breitet ein großes Blatt aus. Lina legt kleine Klötze darauf – für jede Woche einen.", "بالليل على ترابيزة المطبخ. أميرة بتفرد ورقة كبيرة. ولينا بتحط عليها مكعبات صغيرة – واحد لكل أسبوع.", "In the evening at the kitchen table. Amira spreads out a large sheet. Lina puts small blocks on it – one for every week."),
        ], "fx": {"learn": [{"de": "ausbreiten", "ar": "يفرد", "en": "to spread out"}, {"de": "für jede Woche", "ar": "لكل أسبوع", "en": "for every week"}]}},
        {"id": "amira", "scene": 2, "kind": "shot", "img": A + "CHAR_01", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Wenn Plan A nicht klappt – das Alphabet hat noch fünfundzwanzig Buchstaben. Wir könnten drei Wege nebeneinander zeichnen. Dann sehen wir, was jeder kostet.", "لو الخطة A منفعتش – الأبجدية لسه فيها خمسة وعشرين حرف. ممكن نرسم تلات طرق جنب بعض. وساعتها نشوف كل واحد تمنه إيه.", "If plan A doesn't work – the alphabet still has twenty-five letters. We could draw three routes side by side. Then we'll see what each one costs."),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "Wir könnten …", "ar": "ممكن …", "en": "We could …"}, {"de": "Das klappt nicht.", "ar": "مش نافع.", "en": "It doesn't work out."}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_05", "amb": "street", "lines": [
            L("N", "Drei Wege liegen auf dem Blatt. Welcher wird dein Plan B?", "تلات طرق على الورقة. أنهي واحد هيبقى خطتك البديلة؟", "Three routes lie on the sheet. Which one becomes your plan B?"),
        ], "opts": [
            {"id": "vhs", "img": A + "ENV_02", "de": "Der Wochenendkurs in der Nachbarstadt", "ar": "كورس الويك إند في المدينة اللي جنبنا", "en": "The weekend course in the next town",
             "x": {"de": "Anerkannt und schneller. Aber jeden Samstag eine Stunde Fahrt – und 24 Euro für Tickets.", "ar": "معترف بيه وأسرع. بس كل سبت ساعة سفر – و٢٤ يورو تذاكر.", "en": "Recognised and faster. But an hour's journey every Saturday – and 24 euros for tickets."},
             "fx": {"money": -2400, "energy": -3, "flags": {"planb_vhs": True}, "check": {"plan": "done"},
                    "learn": [{"de": "Falls der Zug ausfällt, …", "ar": "لو القطر اتلغى، …", "en": "In case the train is cancelled, …"}]},
             "show": {"money": "24,00", "energy": "−3"}},
            {"id": "interim", "img": A + "PROP_03", "de": "Herrn Becker als Ansprechperson auf Zeit fragen", "ar": "تطلب من هير بيكر يبقى المسؤول لفترة", "en": "Ask Herr Becker to be contact person for a while",
             "x": {"de": "Bis das Zertifikat da ist, unterschreibt er. Dafür braucht ihr seine Zeit – und sein Vertrauen.", "ar": "لحد ما الشهادة تيجي، هو اللي يمضي. بس محتاجين وقته – وثقته.", "en": "He signs until the certificate arrives. For that you need his time – and his trust."},
             "fx": {"stress": 1, "rel": {"becker": 1}, "flags": {"planb_interim": True}, "check": {"plan": "done"},
                    "learn": [{"de": "auf Zeit", "ar": "مؤقتًا", "en": "temporarily"}, {"de": "das Vertrauen", "ar": "الثقة", "en": "trust"}]},
             "show": {"stress": "+1"}},
            {"id": "wait", "img": A + "PROP_01", "de": "Warten – und die Zeit für einen guten Plan nutzen", "ar": "تستنى – وتستغل الوقت في خطة كويسة", "en": "Wait – and use the time for a good plan",
             "x": {"de": "Drei Monate Vorbereitung: wer, wann, was. Aber die Frist der Hausverwaltung läuft weiter.", "ar": "تلات شهور تجهيز: مين، وإمتى، وإيه. بس ميعاد إدارة البيت شغّال.", "en": "Three months of preparation: who, when, what. But the building management's deadline keeps running."},
             "fx": {"confidence": 1, "rel": {"amira": 1}, "flags": {"planb_wait": True}, "check": {"plan": "done"},
                    "learn": [{"de": "die Zeit nutzen", "ar": "يستغل الوقت", "en": "to use the time"}, {"de": "die Frist, -en", "ar": "الميعاد النهائي", "en": "deadline"}]},
             "show": {"confidence": "+1"}},
        ]},
        {"id": "plan", "scene": 3, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Du meldest dich für den Wochenendkurs an. Start in drei Wochen, samstags. Lina kommt mit.", "بتسجّل في كورس الويك إند. يبدأ بعد تلات أسابيع، يوم السبت. ولينا جاية معاك.", "You sign up for the weekend course. Starting in three weeks, on Saturdays. Lina is coming with you.", when={"planb_vhs": True}),
            L("BECKER", "Auf Zeit – ja. Aber nur, wenn ihr einen klaren Plan habt. Ich unterschreibe nichts, was ich nicht verstehe.", "لفترة – ماشي. بس بشرط يكون عندكم خطة واضحة. أنا مش همضي على حاجة مش فاهمها.", "For a while – yes. But only if you have a clear plan. I won't sign anything I don't understand.", when={"planb_interim": True}),
            L("N", "Ihr legt Stein für Stein einen Plan: Wer schließt auf? Wer räumt auf? Was passiert dienstags, was donnerstags?", "بتحطوا الخطة حتة حتة: مين يفتح؟ مين يرتّب؟ إيه اللي يحصل التلات، وإيه اللي يحصل الخميس؟", "Block by block you lay out a plan: who unlocks? Who tidies up? What happens on Tuesdays, what on Thursdays?", when={"planb_wait": True}),
            L("N", "Dann ruft Herr Becker an: Die Hausverwaltung gibt euch Zeit bis zum Frühjahr.", "وبعدين هير بيكر بيتصل: إدارة البيت إدتكم وقت لحد الربيع.", "Then Herr Becker calls: the building management is giving you until spring.", when={"ev": "deadline_spring"}),
            L("N", "Die Frist bleibt: Ende des Jahres. Jede Woche zählt.", "الميعاد زي ما هو: آخر السنة. كل أسبوع فارق.", "The deadline stays: the end of the year. Every week counts.", when={"nev": "deadline_spring"}),
        ], "fx_if": [
            {"when": {"ev": "deadline_spring"}, "fx": {"stress": -2, "flags": {"deadline_spring": True}}},
            {"when": {"nev": "deadline_spring"}, "fx": {"stress": 1, "flags": {"deadline_year": True},
                                                       "journal": {"de": "Frist der Hausverwaltung: Ende des Jahres. Bis dahin braucht Raum null eine Ansprechperson – sonst wird er wieder ein Lager.", "ar": "ميعاد إدارة البيت: آخر السنة. لحد ساعتها أوضة صفر محتاجة شخص مسؤول – وإلا هترجع مخزن.", "en": "Building management's deadline: the end of the year. By then Room 0 needs a contact person – otherwise it becomes a storeroom again."}}},
        ], "fx": {"learn": [{"de": "Stein für Stein", "ar": "حتة حتة", "en": "step by step (block by block)"}, {"de": "nur, wenn …", "ar": "بس بشرط …", "en": "only if …"}]}},
        {"id": "park", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Am Sonntag eine Bank am Fluss. Die Bäume sind frisch und grün. Zum ersten Mal seit Tagen atmest du ruhig.", "يوم الحد دكة عند النهر. الشجر أخضر وطري. لأول مرة من كام يوم بتتنفس براحة.", "On Sunday a bench by the river. The trees are fresh and green. For the first time in days you breathe calmly."),
        ], "fx": {"stress": -2, "energy": 2, "learn": [{"de": "seit Tagen", "ar": "من كام يوم", "en": "for days"}]}},
        {"id": "jonas", "scene": 3, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "street", "lines": [
            L("JONAS", "Ich habe nachgedacht. Falls ihr jemanden für die Technik braucht – Licht, Ton, Musik –, ich bin dabei. Ganz ohne Zertifikat.", "أنا فكرت. لو محتاجين حد للأجهزة – نور، وصوت، ومزيكا –، أنا معاكم. من غير أي شهادة.", "I've been thinking. In case you need someone for the tech – lights, sound, music –, I'm in. No certificate needed."),
        ], "fx": {"rel": {"jonas": 1}, "learn": [{"de": "Ich bin dabei.", "ar": "أنا معاكم.", "en": "I'm in."}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "walk", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Jonas und Amira laufen vor dir den Weg entlang und streiten fröhlich über Farben für die Wände.", "يوناس وأميرة ماشيين قدامك على الطريق وبيتخانقوا بفرح على ألوان الحيطان.", "Jonas and Amira walk ahead of you along the path, cheerfully arguing about colours for the walls."),
        ], "fx": {"learn": [{"de": "entlanglaufen", "ar": "يمشي على طول", "en": "to walk along"}]}},
        {"id": "sky", "scene": 4, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Über den Dächern reißen die Wolken auf. Das Licht kommt zurück.", "فوق الأسطح السحاب بيتفتح. والنور بيرجع.", "Above the rooftops the clouds break up. The light comes back."),
        ], "fx": {"learn": [{"de": "zurückkommen", "ar": "يرجع", "en": "to come back"}]}},
        {"id": "corridor", "scene": 4, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Zurück in Haus Morgen. Vor der Tür von Raum null hängt die Pinnwand. Linas Umschlag ist offen.", "راجع بيت مورجن. قدام باب أوضة صفر لوحة الإعلانات. والظرف بتاع لينا مفتوح.", "Back in House Morgen. In front of the Room 0 door hangs the noticeboard. Lina's envelope is open."),
        ], "fx": {"learn": [{"de": "offen", "ar": "مفتوح", "en": "open"}]}},
        {"id": "neumann", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("NEUMANN", "Ich habe den Umschlag geöffnet. Er war nicht für mich – aber er hätte für mich sein können.", "أنا اللي فتحت الظرف. ماكانش ليّا – بس كان ممكن يبقى ليّا.", "I opened the envelope. It wasn't for me – but it could have been."),
        ], "fx": {"learn": [{"de": "Es hätte … sein können.", "ar": "كان ممكن يبقى …", "en": "It could have been …"}]}},
        {"id": "confess", "scene": 4, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Ich war damals auch im Lernkreis. Drei Jahre lang, jeden Donnerstag. Als alles aufgehört hat, habe ich mich geschämt. Darum habe ich nie etwas gesagt.", "أنا كمان كنت في حلقة التعليم زمان. تلات سنين، كل خميس. ولما كل حاجة وقفت، اتكسفت. علشان كده عمري ما قلت حاجة.", "I was in the learning circle back then too. For three years, every Thursday. When it all stopped, I was ashamed. That's why I never said anything."),
        ], "fx": {"rel": {"neumann": 1}, "learn": [{"de": "sich schämen", "ar": "يتكسف / يخجل", "en": "to be ashamed"}, {"de": "darum", "ar": "علشان كده", "en": "that's why"}]}},
        {"id": "doormat", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Am nächsten Morgen liegt ein Umschlag auf deiner Fußmatte. Darin: eine Zeitleiste, mit der Hand geschrieben. Jedes Jahr, jedes Treffen – und jeder Name.", "تاني يوم الصبح فيه ظرف على الدوّاسة بتاعتك. جواه: خط زمني، مكتوب بخط الإيد. كل سنة، وكل اجتماع – وكل اسم.", "The next morning there's an envelope on your doormat. Inside: a timeline, written by hand. Every year, every meeting – and every name."),
        ], "fx": {"flags": {"hook_s06e04": True}, "inv": ["+timeline"], "clues": ["volunteer_timeline"],
                  "learn": [{"de": "die Zeitleiste, -n", "ar": "الخط الزمني", "en": "timeline"}, {"de": "mit der Hand geschrieben", "ar": "مكتوب بخط الإيد", "en": "handwritten"}],
                  "journal": {"de": "Frau Neumann war früher im Lernkreis und hat sich geschämt, als alles aufhörte. Jetzt hat sie uns eine Zeitleiste gegeben: jedes Jahr, jedes Treffen, jeder Name – auch die fehlende Mitgliederliste.", "ar": "فراو نويمان كانت زمان في حلقة التعليم واتكسفت لما كل حاجة وقفت. دلوقتي إدتنا خط زمني: كل سنة، وكل اجتماع، وكل اسم – وكمان قايمة الأعضاء الناقصة.", "en": "Frau Neumann used to be in the learning circle and was ashamed when it all stopped. Now she has given us a timeline: every year, every meeting, every name – including the missing membership list."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
