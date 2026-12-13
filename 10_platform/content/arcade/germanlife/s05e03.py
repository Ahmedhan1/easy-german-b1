# BUILD YOUR GERMAN LIFE – Season 5, Episode 3 "The Appointment Desk" (Am Termin-Schalter)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s05e03/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 5 «The Paper Trail»; premise "Prepare questions and confirm requirements"; focus "question
# formation, checklists"; hook "A note reveals an unresolved handover". Earlier canon kept: the agreement on Room 0 with
# the learning circle's signature missing (S04E05), the learning circle was a voluntary group of neighbours (S05E02),
# Herr Becker as a volunteer at the centre, Amira, the labelled boxes.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; a 20-minute
# appointment in Herr Becker's advice hour for volunteer groups; the questions (who may sign, what it costs); what to
# bring; the rule that a group needs a named contact person who signs; choosing the contact person (seeded: the player
# forgot the ID card, so a second appointment); a note from Herr Becker's predecessor: «Übergabe Raum 0 … Übergeben am:»
# left empty.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S05_E03_"
EP = {
    "id": "s05e03", "season": 5, "episode": 3, "cefr": "A2.2", "minutes": 15,
    "title": {"de": "Am Termin-Schalter", "ar": "عند شباك المواعيد", "en": "The Appointment Desk"},
    "season_title": {"de": "Die Papierspur", "ar": "أثر الورق", "en": "The Paper Trail"},
    "premise": {"de": "Einen Termin vorbereiten: Fragen stellen, Unterlagen klären, nachfragen.", "ar": "تحضّر لميعاد: تسأل، وتعرف الورق المطلوب، وتتأكد.", "en": "Preparing an appointment: asking questions, clarifying documents, checking."},
    "focus": {"de": "Fragen bilden, Checklisten", "ar": "تكوين الأسئلة، قوايم المراجعة", "en": "forming questions, checklists"},
    "next": {"id": "s05e04", "de": "Eine Kopie, nicht das Original", "ar": "نسخة، مش الأصل", "en": "A Copy, Not the Original"},
    # used only if the player has no saved life yet (normally the life of S05E02 continues)
    "start": {"day": 90, "block": 0, "money": 62000, "energy": 62, "stress": 30, "confidence": 66, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the ID card stayed at home
    "events": [{"id": "no_id", "p": 0.5}],
    "focal": {"ENV_03": (50, 55)},
    "items": {
        "appointment_card": {"de": "Terminkarte: Dienstag, 10:15 Uhr, Raum 3", "ar": "كارت الميعاد: التلات، ١٠:١٥، أوضة ٣", "en": "Appointment card: Tuesday, 10:15, room 3", "img": A + "PROP_02"},
        "handover_note": {"de": "Notiz: «Übergabe Raum 0 … Übergeben am: ___»", "ar": "ملاحظة: «تسليم أوضة 0 … اتسلّمت يوم: ___»", "en": "Note: «Handover Room 0 … Handed over on: ___»", "img": A + "PROP_03"},
    },
    "people": [
        {"id": "becker", "img": A + "CHAR_02", "name": "Herr Becker", "de": "Berät ehrenamtliche Gruppen", "ar": "بيقدّم استشارة للمجموعات التطوعية", "en": "Advises volunteer groups"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Kommt mit zum Termin", "ar": "جاية معاك الميعاد", "en": "Comes along to the appointment"},
    ],
    "checklist": [
        {"id": "questions", "de": "Die wichtigste Frage wählen", "ar": "تختار أهم سؤال", "en": "Choose the most important question"},
        {"id": "prepare", "de": "Unterlagen vorbereiten", "ar": "تجهّز الورق", "en": "Prepare the documents"},
        {"id": "contact", "de": "Eine Ansprechperson bestimmen", "ar": "تحددوا الشخص المسؤول", "en": "Decide on a contact person"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 28, "y": 42, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "centre", "x": 60, "y": 40, "de": "Gemeinschaftszentrum, Raum 3", "ar": "مركز الحي، أوضة ٣", "en": "Community centre, room 3"},
        {"id": "cafe", "x": 70, "y": 72, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S05E03_SC01", "de": "Zwanzig Minuten", "ar": "عشرين دقيقة", "en": "Twenty minutes"},
        {"id": "S05E03_SC02", "de": "Was bringen wir mit?", "ar": "هناخد معانا إيه؟", "en": "What do we bring?"},
        {"id": "S05E03_SC03", "de": "Die Sprechstunde", "ar": "ساعة الاستشارة", "en": "The advice hour"},
        {"id": "S05E03_SC04", "de": "Wer unterschreibt?", "ar": "مين يمضي؟", "en": "Who signs?"},
        {"id": "S05E03_SC05", "de": "Eine offene Übergabe", "ar": "تسليم ماخلصش", "en": "An open handover"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "arrive", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Dienstag, kurz nach zehn. Ein langer Flur im Zentrum, am Ende eine offene Tür mit Licht. Raum 3: Sprechstunde für ehrenamtliche Gruppen.", "التلات، بعد عشرة بشوية. طرقة طويلة في المركز، وفي آخرها باب مفتوح منوّر. أوضة ٣: ساعة استشارة للمجموعات التطوعية.", "Tuesday, just after ten. A long corridor in the centre, an open lit door at the end. Room 3: advice hour for volunteer groups."),
        ], "fx": {"inv": ["+appointment_card"], "learn": [{"de": "die Sprechstunde, -n", "ar": "ساعة الاستقبال / الاستشارة", "en": "consultation hour"}, {"de": "der Termin, -e", "ar": "الميعاد", "en": "appointment"}]}},
        {"id": "waiting", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Im Wartebereich: eine Reihe Stühle, eine leere Wand. Amira sitzt schon da, das Heft auf den Knien.", "في منطقة الانتظار: صف كراسي، وحيطة فاضية. أميرة قاعدة من بدري، والكشكول على رجليها.", "In the waiting area: a row of chairs, an empty wall. Amira is already sitting there, her notebook on her knees."),
        ], "fx": {"learn": [{"de": "der Wartebereich, -e", "ar": "منطقة الانتظار", "en": "waiting area"}]}},
        {"id": "amiratalk", "scene": 0, "kind": "talk", "img": A + "CHAR_03", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Wir haben nur zwanzig Minuten. Welche Frage stellen wir zuerst?", "معانا عشرين دقيقة بس. هنسأل أنهي سؤال الأول؟", "We only have twenty minutes. Which question do we ask first?"),
        ], "opts": [
            O("who", "«Wer darf die Vereinbarung unterschreiben?» – das ist das Wichtigste.", "Zuerst: «Wer darf die Vereinbarung für eine Gruppe unterschreiben?» Das ist das Wichtigste.",
              "«مين مسموحله يمضي الاتفاقية؟» – دي أهم حاجة.", "«Who may sign the agreement?» – that's the most important thing.",
              reply=[L("AMIRA", "Ja. Ohne Unterschrift kein Raum.", "أيوه. من غير إمضا مفيش أوضة.", "Yes. No signature, no room.")],
              fx={"rel": {"amira": 1}, "flags": {"q_who": True}, "check": {"questions": "done"},
                  "learn": [{"de": "Wer darf …?", "ar": "مين مسموحله …؟", "en": "Who may …?"}, {"de": "das Wichtigste", "ar": "أهم حاجة", "en": "the most important thing"}]}),
            O("cost", "«Was kostet das?» – Geld ist auch wichtig.", "Ich würde fragen: «Was kostet das für eine Gruppe?» Geld ist auch wichtig.",
              "«بكام ده؟» – الفلوس برضه مهمة.", "«What does it cost?» – money matters too.",
              reply=[L("AMIRA", "Stimmt. Aber vielleicht kostet es gar nichts – und dann haben wir eine Frage verschenkt.", "صح. بس يمكن مايكلفش حاجة خالص – ونبقى ضيّعنا سؤال.", "True. But maybe it costs nothing at all – and then we've wasted a question.")],
              fx={"flags": {"q_cost": True}, "check": {"questions": "done"},
                  "learn": [{"de": "Was kostet das?", "ar": "بكام ده؟", "en": "What does it cost?"}, {"de": "verschenken", "ar": "يضيّع / يدّي ببلاش", "en": "to give away, waste"}]}),
            O("ask", "Wie fragt man höflich bei einem Termin?", "Wie fängt man bei einem Termin eine Frage höflich an?",
              "إزاي الواحد يسأل بأدب في ميعاد؟", "How do you ask politely at an appointment?",
              reply=[L("AMIRA", "«Ich hätte eine Frage: …» oder «Können Sie mir sagen, …?» Dann kommt das Verb ans Ende.", "«عندي سؤال: …» أو «ممكن تقولّي …؟» وبعدين الفعل بييجي في الآخر.", "«I have a question: …» or «Can you tell me …?» Then the verb goes to the end.")],
              fx={"learn": [{"de": "Ich hätte eine Frage.", "ar": "عندي سؤال.", "en": "I have a question."}, {"de": "Können Sie mir sagen, wer …?", "ar": "ممكن تقولّي مين …؟", "en": "Can you tell me who …?"}]}, keep=True),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "desk", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Am Abend davor, an deinem Tisch: Zettel, eine Checkliste, ein Stift. Was brauchst du morgen?", "الليلة اللي قبلها، على ترابيزتك: ورق صغير، وقايمة مراجعة، وقلم. محتاج إيه بكرة؟", "The evening before, at your table: slips of paper, a checklist, a pen. What do you need tomorrow?"),
        ], "spots": [
            {"id": "checklist", "x": 30, "y": 40, "w": 28, "h": 36, "de": "Die Checkliste", "ar": "قايمة المراجعة", "en": "The checklist", "insert": A + "PROP_01",
             "lines": [L("N", "Mitbringen: Ausweis. Kopie der Vereinbarung. Die alte Hausordnung. Eine Liste der Helfer.", "تاخد معاك: البطاقة. نسخة من الاتفاقية. لايحة البيت القديمة. قايمة بالمساعدين.", "Bring: ID card. Copy of the agreement. The old house rules. A list of the helpers.")],
             "fx": {"clues": ["k_checklist"], "learn": [{"de": "mitbringen", "ar": "يجيب معاه", "en": "to bring along"}, {"de": "der Ausweis, -e", "ar": "البطاقة / الهوية", "en": "ID card"}, {"de": "die Unterlagen (Pl.)", "ar": "الورق / المستندات", "en": "documents"}]}},
            {"id": "notebook", "x": 62, "y": 50, "w": 26, "h": 30, "de": "Das Heft", "ar": "الكشكول", "en": "The notebook", "insert": A + "PROP_04",
             "lines": [L("N", "Deine Fragen, jede mit einem W-Wort: Wer unterschreibt? Was brauchen wir? Wann geht es los? Wo bekommen wir den Schlüssel?", "أسئلتك، كل واحد بكلمة W: مين يمضي؟ محتاجين إيه؟ هنبدأ إمتى؟ هناخد المفتاح منين؟", "Your questions, each with a W-word: who signs? What do we need? When does it start? Where do we get the key?")],
             "fx": {"clues": ["k_notebook"], "learn": [{"de": "die W-Frage, -n", "ar": "سؤال بأداة استفهام", "en": "W-question (wh-question)"}, {"de": "Wann geht es los?", "ar": "هنبدأ إمتى؟", "en": "When does it start?"}]}},
            {"id": "card", "x": 8, "y": 58, "w": 20, "h": 22, "de": "Die Terminkarte", "ar": "كارت الميعاد", "en": "The appointment card", "insert": A + "PROP_02",
             "lines": [L("N", "Dienstag, 10:15 Uhr, Raum 3. Bitte pünktlich – sonst ist der Termin weg.", "التلات، ١٠:١٥، أوضة ٣. من فضلك في الميعاد – وإلا الميعاد هيروح.", "Tuesday, 10:15, room 3. Please be on time – otherwise the appointment is gone.")],
             "fx": {"clues": ["k_card"], "learn": [{"de": "pünktlich", "ar": "في الميعاد", "en": "on time"}]}},
            {"id": "slips", "x": 70, "y": 16, "w": 24, "h": 24, "de": "Die Zettel", "ar": "الورق الصغير", "en": "The slips",
             "lines": [L("N", "Ein Trick von Lina: eine Frage pro Zettel. Was beantwortet ist, kommt in die Tasche.", "تريكة من لينا: سؤال واحد في كل ورقة. اللي اتجاوب عليه يدخل الجيب.", "A trick from Lina: one question per slip. Whatever is answered goes in your pocket.")],
             "fx": {"clues": ["k_slips"], "learn": [{"de": "beantworten", "ar": "يجاوب على", "en": "to answer"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "office", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Raum 3. Zwei Stühle, ein ordentlicher Schreibtisch, ein Regal. Herr Becker steht auf und gibt euch die Hand.", "أوضة ٣. كرسيين، ومكتب مترتب، ورف. هير بيكر بيقوم ويسلّم عليكم.", "Room 3. Two chairs, a tidy desk, a shelf. Herr Becker stands up and shakes your hands."),
        ], "fx": {"check": {"prepare": "done"}, "learn": [{"de": "ordentlich", "ar": "مترتب / منظم", "en": "tidy"}, {"de": "jemandem die Hand geben", "ar": "يسلّم على حد بالإيد", "en": "to shake someone's hand"}]}},
        {"id": "beckertalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "becker", "amb": "street", "lines": [
            L("BECKER", "Guten Morgen. Was kann ich für Sie tun?", "صباح الخير. أقدر أساعدكم في إيه؟", "Good morning. What can I do for you?"),
        ], "opts": [
            O("clear", "Wir haben drei Fragen zu Raum null. Erstens: Wer darf unterschreiben?", "Wir haben drei kurze Fragen zu Raum null. Erstens: Wer darf die Vereinbarung unterschreiben?",
              "عندنا تلات أسئلة عن أوضة صفر. أولًا: مين مسموحله يمضي؟", "We have three questions about Room 0. First: who may sign?",
              reply=[L("BECKER", "Sehr gut vorbereitet. Dann fangen wir gleich an.", "محضّرين كويس جدًا. يبقى نبدأ على طول.", "Very well prepared. Then let's start right away.")],
              fx={"rel": {"becker": 1}, "confidence": 2, "flags": {"clear_start": True},
                  "learn": [{"de": "vorbereitet", "ar": "محضّر", "en": "prepared"}, {"de": "Erstens: …", "ar": "أولًا: …", "en": "First: …"}]}),
            O("story", "Also, das ist eine lange Geschichte. Es fing mit einem Schlüssel an …", "Also, das ist eine lange Geschichte. Alles fing mit einem alten Schlüssel an …",
              "بص، دي حكاية طويلة. بدأت بمفتاح …", "Well, it's a long story. It started with a key …",
              reply=[L("BECKER", "Spannend – aber wir haben nur zwanzig Minuten. Was ist Ihre Frage?", "مثيرة – بس معانا عشرين دقيقة بس. إيه سؤالك؟", "Exciting – but we only have twenty minutes. What's your question?")],
              fx={"stress": 2, "flags": {"long_story": True},
                  "learn": [{"de": "eine lange Geschichte", "ar": "حكاية طويلة", "en": "a long story"}, {"de": "Was ist Ihre Frage?", "ar": "إيه سؤالك؟", "en": "What is your question?"}]}),
            O("ask", "Wie viel Zeit haben wir?", "Entschuldigung, wie viel Zeit haben wir heute?",
              "معانا وقت قد إيه؟", "How much time do we have?",
              reply=[L("BECKER", "Zwanzig Minuten. Das reicht, wenn wir uns auf das Wichtigste konzentrieren.", "عشرين دقيقة. ده كفاية لو ركّزنا على المهم.", "Twenty minutes. That's enough if we concentrate on the important things.")],
              fx={"learn": [{"de": "Wie viel Zeit …?", "ar": "وقت قد إيه …؟", "en": "How much time …?"}, {"de": "Das reicht.", "ar": "ده كفاية.", "en": "That's enough."}]}, keep=True),
        ]},
        {"id": "answers", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("BECKER", "Eine Gruppe ohne Verein kann einen Raum nutzen. Aber sie braucht eine Ansprechperson. Diese Person unterschreibt – mit Namen und Adresse.", "مجموعة من غير جمعية مسجلة تقدر تستخدم أوضة. بس محتاجة شخص مسؤول للتواصل. الشخص ده هو اللي يمضي – بالاسم والعنوان.", "A group without a registered association can use a room. But it needs a contact person. That person signs – with name and address."),
            L("BECKER", "Und eine Liste der Helfer. Kosten: keine. Nur der Schlüssel – der muss übergeben werden.", "وقايمة بالمساعدين. التكلفة: ولا حاجة. بس المفتاح – لازم يتسلّم رسمي.", "And a list of the helpers. Costs: none. Only the key – it has to be handed over."),
        ], "fx": {"learn": [{"de": "die Ansprechperson, -en", "ar": "الشخص المسؤول للتواصل", "en": "contact person"}, {"de": "der Verein, -e", "ar": "الجمعية (المسجلة)", "en": "registered association, club"}, {"de": "übergeben", "ar": "يسلّم", "en": "to hand over"}]}},
        {"id": "notes", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Amira schreibt mit. Ansprechperson. Unterschrift. Helferliste. Schlüsselübergabe.", "أميرة بتكتب ورا. الشخص المسؤول. الإمضا. قايمة المساعدين. تسليم المفتاح.", "Amira takes notes. Contact person. Signature. List of helpers. Key handover."),
            L("AMIRA", "Darum fehlt die zweite Unterschrift! Der Lernkreis hatte nie eine Ansprechperson.", "علشان كده الإمضا التاني ناقص! حلقة التعليم ماكانش ليها أبدًا شخص مسؤول.", "That's why the second signature is missing! The learning circle never had a contact person."),
        ], "fx": {"clues": ["no_contact_person"], "learn": [{"de": "mitschreiben", "ar": "يكتب ورا حد", "en": "to take notes"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_01", "amb": "street", "lines": [
            L("BECKER", "Für die Lernecke und vielleicht später Raum null: Wer wird Ihre Ansprechperson?", "لركن المذاكرة ويمكن بعدين أوضة صفر: مين هيبقى الشخص المسؤول عندكم؟", "For the learning corner and perhaps later Room 0: who will be your contact person?"),
        ], "opts": [
            {"id": "you", "img": A + "PROP_02", "de": "«Ich übernehme das.»", "ar": "«أنا هاخد المسؤولية دي.»", "en": "«I'll take it on.»",
             "x": {"de": "Dein Name, deine Adresse, deine Unterschrift. Viel Verantwortung – aber du kennst die Geschichte am besten.", "ar": "اسمك، وعنوانك، وإمضتك. مسؤولية كبيرة – بس إنت أكتر واحد عارف الحكاية.", "en": "Your name, your address, your signature. A lot of responsibility – but you know the story best."},
             "fx": {"confidence": 3, "stress": 3, "flags": {"contact_you": True}, "check": {"contact": "done"},
                    "learn": [{"de": "die Verantwortung", "ar": "المسؤولية", "en": "responsibility"}, {"de": "übernehmen", "ar": "ياخد (مسؤولية)", "en": "to take on"}]},
             "show": {"confidence": "+3", "stress": "+3"}},
            {"id": "amira", "img": A + "CHAR_04", "de": "«Amira soll das machen.»", "ar": "«أميرة تعملها.»", "en": "«Amira should do it.»",
             "x": {"de": "Amira wohnt lange hier und hat Zeit. Und sie hat die Notizen.", "ar": "أميرة ساكنة هنا من زمان وعندها وقت. ومعاها الملاحظات.", "en": "Amira has lived here a long time and has time. And she has the notes."},
             "fx": {"rel": {"amira": 1}, "flags": {"contact_amira": True}, "check": {"contact": "done"},
                    "learn": [{"de": "Sie soll …", "ar": "هي تـ… (المفروض)", "en": "She should …"}]}},
            {"id": "both", "img": A + "ACT_03", "de": "«Wir machen das zu zweit.»", "ar": "«هنعملها إحنا الاتنين.»", "en": "«We'll do it together.»",
             "x": {"de": "Zwei Namen auf dem Formular, einer unterschreibt. Herr Becker nickt: «Das geht.»", "ar": "اسمين على الاستمارة، وواحد يمضي. هير بيكر بيهز راسه: «ينفع.»", "en": "Two names on the form, one signs. Herr Becker nods: «That works.»"},
             "fx": {"rel": {"amira": 1, "becker": 1}, "flags": {"contact_both": True}, "check": {"contact": "done"},
                    "learn": [{"de": "zu zweit", "ar": "إحنا الاتنين / اتنين مع بعض", "en": "the two of us, in pairs"}]}},
        ]},
        {"id": "confirm", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Habe ich das richtig verstanden? Wir brauchen: eine Ansprechperson, eine Helferliste und eine Unterschrift. Und dann den Schlüssel.", "أنا فهمت صح؟ محتاجين: شخص مسؤول، وقايمة مساعدين، وإمضا. وبعدين المفتاح.", "Have I understood that correctly? We need: a contact person, a list of helpers and a signature. And then the key."),
            L("BECKER", "Genau. Haben Sie Ihren Ausweis dabei? Dann trage ich Sie gleich ein.", "بالظبط. معاك بطاقتك؟ يبقى أكتبك على طول.", "Exactly. Do you have your ID card with you? Then I'll register you right away.", when={"contact_you": True}),
            L("N", "Du suchst in der Tasche. Kein Ausweis – er liegt zu Hause. Herr Becker lächelt: «Kein Problem. Neuer Termin: Donnerstag.»", "بتدوّر في الشنطة. مفيش بطاقة – سايبها في البيت. هير بيكر بيبتسم: «مفيش مشكلة. ميعاد جديد: الخميس.»", "You search your bag. No ID card – it's at home. Herr Becker smiles: «No problem. New appointment: Thursday.»", when={"contact_you": True, "ev": "no_id"}),
            L("N", "Du gibst ihm den Ausweis. Zwei Minuten später steht dein Name auf dem Formular.", "بتدّيله البطاقة. بعد دقيقتين اسمك مكتوب على الاستمارة.", "You give him your ID card. Two minutes later your name is on the form.", when={"contact_you": True, "nev": "no_id"}),
            L("N", "Amira gibt ihren Ausweis. Sie sieht erleichtert aus: endlich etwas Offizielles.", "أميرة بتدّي بطاقتها. باين عليها مرتاحة: أخيرًا حاجة رسمي.", "Amira hands over her ID card. She looks relieved: finally something official.", when={"nflag": "contact_you"}),
        ], "fx_if": [
            {"when": {"contact_you": True, "ev": "no_id"}, "fx": {"stress": 2, "flags": {"second_appointment": True},
                                                                "journal": {"de": "Ausweis zu Hause vergessen – neuer Termin am Donnerstag. Vor jedem Termin die Checkliste noch einmal lesen!", "ar": "نسيت البطاقة في البيت – ميعاد جديد يوم الخميس. قبل أي ميعاد أقرا قايمة المراجعة تاني!", "en": "Left my ID card at home – new appointment on Thursday. Read the checklist again before every appointment!"}}},
            {"when": {"contact_you": True, "nev": "no_id"}, "fx": {"flags": {"registered": True}}},
            {"when": {"nflag": "contact_you"}, "fx": {"flags": {"registered": True}}},
        ], "fx": {"learn": [{"de": "Habe ich das richtig verstanden?", "ar": "أنا فهمت صح؟", "en": "Have I understood correctly?"}, {"de": "dabeihaben", "ar": "يكون معاه", "en": "to have on one"}, {"de": "erleichtert", "ar": "مرتاح", "en": "relieved"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "drawer", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Herr Becker sucht ein Formular und öffnet eine Schublade. Ganz hinten: eine einzelne Karte. Er stutzt.", "هير بيكر بيدوّر على استمارة وبيفتح درج. في الآخر خالص: كارت لوحده. بيتفاجئ.", "Herr Becker looks for a form and opens a drawer. Right at the back: a single card. He pauses."),
        ], "fx": {"learn": [{"de": "die Schublade, -n", "ar": "الدرج", "en": "drawer"}, {"de": "stutzen", "ar": "يتوقف متفاجئ", "en": "to stop short"}]}},
        {"id": "handover", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("BECKER", "Das ist noch von meinem Vorgänger. «Übergabe Raum 0: Schlüssel und Ordner an den Lernkreis.» Und hier: «Übergeben am:» – nichts. Leer.", "دي من اللي كان قبلي. «تسليم أوضة 0: المفتاح والملف لحلقة التعليم.» وهنا: «اتسلّمت يوم:» – ولا حاجة. فاضي.", "This is still from my predecessor. «Handover Room 0: key and binder to the learning circle.» And here: «Handed over on:» – nothing. Empty."),
            L("BECKER", "Die Übergabe ist nie passiert. Oder niemand hat sie aufgeschrieben.", "التسليم عمره ما حصل. أو محدش كتبه.", "The handover never happened. Or nobody wrote it down."),
        ], "fx": {"inv": ["+handover_note"], "rel": {"becker": 1}, "clues": ["handover_unresolved"],
                  "learn": [{"de": "der Vorgänger, -", "ar": "اللي كان قبله في الوظيفة", "en": "predecessor"}, {"de": "die Übergabe, -n", "ar": "التسليم", "en": "handover"}, {"de": "aufschreiben", "ar": "يكتب / يدوّن", "en": "to write down"}]}},
        {"id": "leave", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Ihr geht durch den stillen Flur zurück. Geschlossene Türen, leises Licht. Amira sagt kein Wort.", "بتمشوا راجعين في الطرقة الهادية. أبواب مقفولة، ونور خفيف. أميرة مابتقولش ولا كلمة.", "You walk back down the quiet corridor. Closed doors, soft light. Amira doesn't say a word."),
        ], "fx": {"learn": [{"de": "geschlossen", "ar": "مقفول", "en": "closed"}]}},
        {"id": "evening", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Abends an deinem Tisch, die Lampe an. Auf einem Zettel: Wer hatte den Schlüssel? Wer den Ordner? Und warum wurde nie übergeben?", "بالليل على ترابيزتك، واللمبة منوّرة. على ورقة: مين كان معاه المفتاح؟ ومين الملف؟ وليه ماحصلش تسليم أبدًا؟", "In the evening at your table, the lamp on. On a slip: who had the key? Who had the binder? And why was nothing ever handed over?"),
        ], "fx": {"flags": {"hook_s05e03": True},
                  "learn": [{"de": "Warum wurde … nie …?", "ar": "ليه … عمره ما …؟", "en": "Why was … never …?"}],
                  "journal": {"de": "Sprechstunde bei Herrn Becker: Eine Gruppe braucht eine Ansprechperson, die unterschreibt – der Lernkreis hatte keine. In seiner Schublade: «Übergabe Raum 0 … Übergeben am:» – leer. Die Übergabe ist offen.", "ar": "ساعة الاستشارة عند هير بيكر: المجموعة محتاجة شخص مسؤول يمضي – وحلقة التعليم ماكانش عندها. وفي الدرج بتاعه: «تسليم أوضة 0 … اتسلّمت يوم:» – فاضي. التسليم ماخلصش.", "en": "Advice hour with Herr Becker: a group needs a contact person who signs – the learning circle had none. In his drawer: «Handover Room 0 … Handed over on:» – empty. The handover is open."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_04"},
    ],
}
