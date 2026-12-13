# BUILD YOUR GERMAN LIFE – Season 7, Episode 2 "Everyone Has Their Version" (Jeder hat seine Version)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s07e02/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 7 «Home Is a Verb», premise "Compare memories and records"; focus "reported speech,
# uncertainty"; season hook "The sender is a former volunteer, not a villain". Earlier canon kept: the sender's reply
# «someone who gave the key back» (S07E01), Ingrid Roth as former coordinator (S06E02), Frau Neumann's years in the
# learning circle (S06E04), Sofia doing homework in Room 0 as a girl (S05E05), the old sentence on responsibility and its
# draft (S05E01, S05E05), Herr Becker's archive.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the key-return record
# naming «D. Krämer»; Daniel Krämer, then a student of about twenty who helped the children with maths and wrote the
# draft of the agreement; Frau Neumann's belief that Ingrid gave the key back; an old volunteer badge; Sofia's photo
# album (seeded: a group photo with Daniel, or an empty space where a photo was taken out); the matching handwriting.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S07_E02_"
EP = {
    "id": "s07e02", "season": 7, "episode": 2, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Jeder hat seine Version", "ar": "كل واحد ليه روايته", "en": "Everyone Has Their Version"},
    "season_title": {"de": "Zuhause ist ein Verb", "ar": "البيت فعل", "en": "Home Is a Verb"},
    "premise": {"de": "Erinnerungen und Akten vergleichen – und herausfinden, wer der Absender ist.", "ar": "تقارن الذكريات بالملفات – وتعرف مين الراسل.", "en": "Compare memories and records – and find out who the sender is."},
    "focus": {"de": "Indirekte Rede und Unsicherheit", "ar": "الكلام المنقول وعدم التأكد", "en": "reported speech, uncertainty"},
    "next": {"id": "s07e03", "de": "Die Nacht davor", "ar": "الليلة اللي قبلها", "en": "The Night Before"},
    # used only if the player has no saved life yet (normally the life of S07E01 continues)
    "start": {"day": 136, "block": 0, "money": 64000, "energy": 60, "stress": 32, "confidence": 76, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference", "flyer", "timeline", "old_invitation", "sender_reply"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Sofia's album still holds a photo of the learning circle with Daniel
    "events": [{"id": "photo_found", "p": 0.5}],
    "focal": {"ENV_01": (50, 55)},
    "items": {
        "volunteer_badge": {"de": "Altes Helfer-Abzeichen vom Lernkreis", "ar": "شارة متطوع قديمة من حلقة التعليم", "en": "Old volunteer badge from the learning circle", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "neumann", "img": A + "CHAR_01", "name": "Frau Neumann", "de": "Erinnert sich anders", "ar": "فاكرة بشكل تاني", "en": "Remembers it differently"},
        {"id": "becker", "img": A + "CHAR_02", "name": "Herr Becker", "de": "Hat die alten Akten", "ar": "معاه الملفات القديمة", "en": "Has the old records"},
        {"id": "lina", "img": A + "CHAR_03", "name": "Lina Weber", "de": "Vergleicht die Schrift", "ar": "بتقارن الخط", "en": "Compares the handwriting"},
        {"id": "sofia", "img": A + "CHAR_04", "name": "Sofia Keller", "de": "Kannte Daniel als Kind", "ar": "كانت عارفة دانيال وهي صغيرة", "en": "Knew Daniel as a child"},
    ],
    "checklist": [
        {"id": "records", "de": "Die Akten ansehen", "ar": "تبص على الملفات", "en": "Look at the records"},
        {"id": "versions", "de": "Mit Frau Neumann sprechen", "ar": "تتكلم مع فراو نويمان", "en": "Talk to Frau Neumann"},
        {"id": "saturday", "de": "Den Samstag planen", "ar": "تخطط ليوم السبت", "en": "Plan Saturday"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "archive", "x": 24, "y": 40, "de": "Archiv im Amt", "ar": "أرشيف المكتب", "en": "Archive at the office"},
        {"id": "cafe", "x": 58, "y": 34, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"},
        {"id": "house", "x": 44, "y": 72, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S07E02_SC01", "de": "Drei Tage bis Samstag", "ar": "تلات أيام لحد السبت", "en": "Three days until Saturday"},
        {"id": "S07E02_SC02", "de": "Was in den Akten steht", "ar": "المكتوب في الملفات", "en": "What the records say"},
        {"id": "S07E02_SC03", "de": "Sie sagt, sie sei sicher", "ar": "بتقول إنها متأكدة", "en": "She says she's sure"},
        {"id": "S07E02_SC04", "de": "Sofias Album", "ar": "ألبوم صوفيا", "en": "Sofia's album"},
        {"id": "S07E02_SC05", "de": "Dieselbe Schrift", "ar": "نفس الخط", "en": "The same handwriting"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "light", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Noch drei Tage bis Samstag. Und eine Frage, die nicht weggeht: Wer hat damals den Schlüssel zurückgegeben?", "فاضل تلات أيام على السبت. وسؤال مش عايز يمشي: مين اللي رجّع المفتاح زمان؟", "Three more days until Saturday. And one question that won't go away: who gave the key back back then?"),
        ], "fx": {"learn": [{"de": "noch drei Tage", "ar": "فاضل تلات أيام", "en": "three more days"}, {"de": "weggehen", "ar": "يمشي / يروح", "en": "to go away"}]}},
        {"id": "photos", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Im Flur von Haus Morgen hängen alte Fotos. Gesichter, die keiner mehr kennt. Irgendwo darunter vielleicht auch der Absender.", "في طرقة بيت مورجن متعلقة صور قديمة. وشوش محدش بقى عارفها. ويمكن الراسل نفسه واحد منهم.", "Old photos hang in the corridor of House Morgen. Faces that nobody knows any more. Somewhere among them, perhaps, the sender."),
        ], "fx": {"learn": [{"de": "vielleicht", "ar": "يمكن", "en": "perhaps"}, {"de": "das Gesicht, -er", "ar": "الوش", "en": "face"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "archive", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "street", "need": 3, "lines": [
            L("N", "Das Archiv im Amt. Herr Becker hat die alten Kisten zu Haus Morgen geholt. Was steht wirklich in den Akten?", "الأرشيف في المكتب. هير بيكر طلّع الكراتين القديمة بتاعة بيت مورجن. إيه اللي مكتوب فعلًا في الملفات؟", "The archive at the office. Herr Becker has fetched the old boxes on House Morgen. What do the records really say?"),
        ], "spots": [
            {"id": "folders", "x": 20, "y": 52, "w": 28, "h": 30, "de": "Zwei Stapel", "ar": "رصّتين", "en": "Two stacks", "insert": A + "PROP_02",
             "lines": [L("N", "Links die alten Mappen, rechts die neuen. In einer alten Mappe: der Entwurf der Vereinbarung. Unten in der Ecke ein Kürzel: «D. K.»", "على الشمال الملفات القديمة، وعلى اليمين الجديدة. في ملف قديم: مسودة الاتفاقية. وتحت في الركن حروف اسم: «D. K.»", "On the left the old folders, on the right the new ones. In an old folder: the draft of the agreement. Down in the corner, initials: «D. K.»")],
             "fx": {"clues": ["draft_initials"], "check": {"records": "done"}, "learn": [{"de": "das Kürzel, -", "ar": "الحروف الأولى / الاختصار", "en": "initials, abbreviation"}, {"de": "der Entwurf, -¨e", "ar": "المسودة", "en": "draft"}]}},
            {"id": "badge", "x": 52, "y": 64, "w": 20, "h": 22, "de": "Ein Abzeichen", "ar": "شارة", "en": "A badge", "insert": A + "PROP_01",
             "lines": [L("N", "Ein altes Abzeichen an einem Band. Herr Becker sagt, die Helfer vom Lernkreis hätten so etwas getragen.", "شارة قديمة في شريط. هير بيكر بيقول إن متطوعين حلقة التعليم كانوا بيلبسوا حاجة زي كده.", "An old badge on a lanyard. Herr Becker says the learning circle's helpers used to wear something like that.")],
             "fx": {"clues": ["helper_badge"], "inv": ["+volunteer_badge"], "learn": [{"de": "Er sagt, sie hätten …", "ar": "بيقول إنهم كانوا …", "en": "He says they had …"}, {"de": "das Abzeichen, -", "ar": "الشارة", "en": "badge"}]}},
            {"id": "record", "x": 74, "y": 40, "w": 22, "h": 28, "de": "Das Protokoll", "ar": "المحضر", "en": "The record",
             "lines": [L("N", "Ein Protokoll mit Stempel: «Schlüssel Raum null zurückgegeben. Von: D. Krämer.» Kein Wort von Ingrid Roth.", "محضر عليه ختم: «مفتاح أوضة صفر اترجع. من: د. كريمر.» ولا كلمة عن إنجريد روت.", "A stamped record: «Key to Room 0 returned. By: D. Krämer.» Not a word about Ingrid Roth.")],
             "fx": {"clues": ["key_record"], "learn": [{"de": "das Protokoll, -e", "ar": "المحضر", "en": "record, minutes"}, {"de": "der Stempel, -", "ar": "الختم", "en": "stamp"}]}},
            {"id": "window", "x": 64, "y": 12, "w": 24, "h": 24, "de": "Das Fenster", "ar": "الشباك", "en": "The window",
             "lines": [L("N", "Weiches Licht auf den Kisten. Hier ist seit Jahren niemand gewesen.", "نور هادي على الكراتين. محدش جه هنا من سنين.", "Soft light on the boxes. Nobody has been here for years.")],
             "fx": {"learn": [{"de": "seit Jahren", "ar": "من سنين", "en": "for years"}]}},
        ]},
        {"id": "compare", "scene": 1, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("BECKER", "Frau Neumann, Sie haben gesagt, Ingrid habe den Schlüssel zurückgegeben. Hier steht aber ein anderer Name.", "فراو نويمان، حضرتك قلتي إن إنجريد هي اللي رجّعت المفتاح. بس هنا مكتوب اسم تاني.", "Frau Neumann, you said Ingrid gave the key back. But a different name is written here."),
        ], "fx": {"learn": [{"de": "Sie haben gesagt, …", "ar": "حضرتك قلتي إن …", "en": "You said that …"}, {"de": "Hier steht …", "ar": "هنا مكتوب …", "en": "It says here …"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "neumanntalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "neumann", "amb": "street", "lines": [
            L("NEUMANN", "Krämer? Ich war mir immer sicher, dass es Ingrid war. Ganz sicher. Oder … war ich das?", "كريمر؟ أنا كنت دايمًا متأكدة إنها إنجريد. متأكدة خالص. ولا … كنت متأكدة فعلًا؟", "Krämer? I was always sure it was Ingrid. Completely sure. Or … was I?"),
        ], "opts": [
            O("record", "Das Protokoll sagt, dass ein D. Krämer ihn zurückgegeben hat.", "Im Protokoll steht, dass ein D. Krämer den Schlüssel zurückgegeben hat.",
              "المحضر بيقول إن واحد اسمه د. كريمر هو اللي رجّعه.", "The record says that a D. Krämer gave it back.",
              reply=[L("NEUMANN", "Daniel … Daniel Krämer. Der Student mit dem Fahrrad. An dem Tag war ich nicht da. Ich habe nur gehört, Ingrid sei wütend gewesen.", "دانيال … دانيال كريمر. الطالب أبو عجلة. اليوم ده أنا ماكنتش موجودة. أنا بس سمعت إن إنجريد كانت متضايقة.", "Daniel … Daniel Krämer. The student with the bicycle. I wasn't there that day. I only heard that Ingrid had been angry.")],
              fx={"rel": {"neumann": 1}, "flags": {"showed_record": True}, "check": {"versions": "done"},
                  "learn": [{"de": "…, dass er ihn zurückgegeben hat", "ar": "… إنه رجّعه", "en": "…, that he gave it back"}, {"de": "Ich habe gehört, sie sei …", "ar": "سمعت إنها كانت …", "en": "I heard she was …"}]}),
            O("gently", "Kann es sein, dass Sie sich falsch erinnern?", "Kann es sein, dass Sie sich an diesen Tag ein bisschen falsch erinnern?",
              "ممكن تكوني فاكرة غلط؟", "Could it be that you remember it wrongly?",
              reply=[L("NEUMANN", "Es kann sein. Erinnerungen sind wie alte Fotos – sie werden blass. Daniel … ja. Daniel Krämer. Der Student mit dem Fahrrad.", "ممكن. الذكريات زي الصور القديمة – بتبهت. دانيال … أيوه. دانيال كريمر. الطالب أبو عجلة.", "It could be. Memories are like old photos – they fade. Daniel … yes. Daniel Krämer. The student with the bicycle.")],
              fx={"rel": {"neumann": 2}, "flags": {"asked_gently": True}, "check": {"versions": "done"},
                  "learn": [{"de": "Kann es sein, dass …?", "ar": "ممكن يكون …؟", "en": "Could it be that …?"}, {"de": "sich erinnern an", "ar": "يفتكر", "en": "to remember"}]}),
            O("accuse", "Sie haben uns etwas Falsches erzählt.", "Sie haben uns also etwas Falsches erzählt.",
              "حضرتك قلتيلنا حاجة غلط.", "You told us something wrong.",
              reply=[L("NEUMANN", "Ich habe erzählt, was ich glaubte. Das ist nicht dasselbe wie lügen. Daniel Krämer … der Student mit dem Fahrrad.", "أنا حكيت اللي كنت مصدّقاه. وده مش زي الكدب. دانيال كريمر … الطالب أبو عجلة.", "I told you what I believed. That's not the same as lying. Daniel Krämer … the student with the bicycle.")],
              fx={"rel": {"neumann": -1}, "stress": 1, "flags": {"accused": True}, "check": {"versions": "done"},
                  "learn": [{"de": "lügen", "ar": "يكدب", "en": "to lie"}, {"de": "nicht dasselbe wie", "ar": "مش زي", "en": "not the same as"}]}),
            O("ask", "Wie sagt man, was ein anderer gesagt hat?", "Kurze Frage: Wie erzählt man, was ein anderer gesagt hat?",
              "إزاي تحكي اللي حد تاني قاله؟", "How do you report what someone else said?",
              reply=[L("NEUMANN", "Im Alltag mit «dass»: «Er sagt, dass er kommt.» In der Zeitung oft so: «Er sagt, er komme.» Das ist die indirekte Rede.", "في الكلام العادي بـ«dass»: «بيقول إنه جاي.» وفي الجرايد غالبًا كده: «Er sagt, er komme.» ده اسمه الكلام المنقول.", "In everyday speech with «dass»: «He says that he's coming.» In newspapers often like this: «Er sagt, er komme.» That's reported speech.")],
              fx={"learn": [{"de": "die indirekte Rede", "ar": "الكلام المنقول", "en": "reported speech"}, {"de": "Er sagt, er komme.", "ar": "بيقول إنه جاي (أسلوب رسمي).", "en": "He says he's coming (formal)."}]}, keep=True),
        ]},
        {"id": "wall", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Später, vor der Fotowand. Frau Neumann zeigt mit dem Schlüsselbund auf ein Bild.", "بعدين، قدام حيطة الصور. فراو نويمان بتشاور بميدالية المفاتيح على صورة.", "Later, at the photo wall. Frau Neumann points at a picture with her bunch of keys."),
            L("NEUMANN", "Da. Der junge Mann hinten. Ich glaube, das ist er. Ganz sicher bin ich mir aber nicht.", "هنا. الشاب اللي ورا. أعتقد ده هو. بس مش متأكدة أوي.", "There. The young man at the back. I think that's him. But I'm not completely sure."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "Ich bin mir nicht ganz sicher.", "ar": "مش متأكد أوي.", "en": "I'm not completely sure."}, {"de": "Ich glaube, …", "ar": "أعتقد …", "en": "I think …"}]}},
        {"id": "becker", "scene": 2, "kind": "shot", "img": A + "CHAR_02", "cam": "push", "amb": "street", "lines": [
            L("BECKER", "Ich halte fest: Frau Neumann sagt, es sei Ingrid gewesen. Das Protokoll sagt, es war Daniel Krämer. Und der Absender schreibt, er habe den Schlüssel zurückgegeben.", "أنا هلخّص: فراو نويمان بتقول إنها كانت إنجريد. المحضر بيقول إنه دانيال كريمر. والراسل بيكتب إنه هو اللي رجّع المفتاح.", "Let me sum up: Frau Neumann says it was Ingrid. The record says it was Daniel Krämer. And the sender writes that he gave the key back."),
        ], "fx": {"rel": {"becker": 1}, "learn": [{"de": "festhalten", "ar": "يلخّص / يثبّت", "en": "to note, sum up"}, {"de": "Er schreibt, er habe …", "ar": "بيكتب إنه …", "en": "He writes that he has …"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "cafe", "scene": 3, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Regen am Café am Fluss. Zwei Tassen, zwei Mappen auf dem Tisch. Sofia setzt sich zu euch.", "مطر على كافيه النهر. كوبايتين، وملفين على الترابيزة. صوفيا بتقعد معاكم.", "Rain on the café by the river. Two cups, two folders on the table. Sofia sits down with you."),
        ], "fx": {"learn": [{"de": "sich zu jemandem setzen", "ar": "يقعد مع حد", "en": "to sit down with someone"}]}},
        {"id": "sofia", "scene": 3, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Daniel? Natürlich kenne ich Daniel. Er hat uns Kindern Mathe erklärt, immer mit Geduld. Er war der Netteste von allen.", "دانيال؟ طبعًا عارفة دانيال. كان بيشرحلنا الرياضة وإحنا عيال، دايمًا بصبر. كان أطيب واحد فيهم.", "Daniel? Of course I know Daniel. He explained maths to us children, always patiently. He was the nicest of all."),
        ], "fx": {"rel": {"sofia": 1}, "learn": [{"de": "die Geduld", "ar": "الصبر", "en": "patience"}, {"de": "der Netteste von allen", "ar": "أطيب واحد فيهم", "en": "the nicest of all"}]}},
        {"id": "album", "scene": 3, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Sofia holt ein altes Album aus der Küche. «Meine Mutter hat alles fotografiert. Wartet.»", "صوفيا بتجيب ألبوم قديم من المطبخ. «ماما كانت بتصوّر كل حاجة. استنوا.»", "Sofia fetches an old album from the kitchen. «My mother photographed everything. Wait.»"),
        ], "fx": {"learn": [{"de": "Wartet!", "ar": "استنوا!", "en": "Wait! (you all)"}]}},
        {"id": "page", "scene": 3, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Seite um Seite. Dann: ein Foto vom Lernkreis. Kinder an langen Tischen – und hinten ein junger Mann mit einem Fahrradhelm unter dem Arm.", "صفحة ورا صفحة. وبعدين: صورة لحلقة التعليم. عيال على ترابيزات طويلة – ووراهم شاب شايل خوذة عجلة تحت دراعه.", "Page after page. Then: a photo of the learning circle. Children at long tables – and at the back a young man with a bicycle helmet under his arm.", when={"ev": "photo_found"}),
            L("N", "Seite um Seite. Dann eine leere Stelle. Vier Ecken, kein Foto. Jemand hat das Bild herausgenommen.", "صفحة ورا صفحة. وبعدين مكان فاضي. أربع أركان، ومفيش صورة. حد شال الصورة.", "Page after page. Then an empty space. Four corners, no photo. Someone has taken the picture out.", when={"nev": "photo_found"}),
        ], "fx_if": [
            {"when": {"ev": "photo_found"}, "fx": {"confidence": 1, "clues": ["group_photo"]}},
            {"when": {"nev": "photo_found"}, "fx": {"clues": ["missing_photo"],
                                                   "journal": {"de": "In Sofias Album fehlt ein Foto vom Lernkreis – vier leere Ecken. Hat Daniel es mitgenommen?", "ar": "في ألبوم صوفيا ناقصة صورة لحلقة التعليم – أربع أركان فاضية. يا ترى دانيال خدها؟", "en": "A photo of the learning circle is missing from Sofia's album – four empty corners. Did Daniel take it?"}}},
        ], "fx": {"learn": [{"de": "Seite um Seite", "ar": "صفحة ورا صفحة", "en": "page after page"}, {"de": "herausnehmen", "ar": "يطلّع / يشيل", "en": "to take out"}]}},
        {"id": "notvillain", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("SOFIA", "Ihr denkt, der Absender wäre ein Böser? Daniel war zwanzig. Ich glaube, er hatte einfach Angst, alles falsch gemacht zu haben.", "إنتوا فاكرين إن الراسل ده شرير؟ دانيال كان عنده عشرين سنة. أعتقد كان خايف وبس إنه يكون بوّظ كل حاجة.", "You think the sender is a bad guy? Daniel was twenty. I think he was simply afraid he'd done everything wrong."),
        ], "fx": {"learn": [{"de": "ein Böser", "ar": "واحد شرير", "en": "a villain, a bad guy"}, {"de": "Angst haben, etwas falsch zu machen", "ar": "خايف يعمل حاجة غلط", "en": "to be afraid of doing something wrong"}]}},
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_05", "amb": "street", "lines": [
            L("N", "Am Samstag kommt Daniel – wenn er darf. Wie wollt ihr ihn empfangen?", "يوم السبت دانيال جاي – لو مسموحله. عايزين تستقبلوه إزاي؟", "On Saturday Daniel is coming – if he may. How do you want to receive him?"),
        ], "opts": [
            {"id": "welcome", "img": A + "ENV_04", "de": "Ihn einfach willkommen heißen – wie alle anderen", "ar": "ترحّبوا بيه عادي – زي أي حد", "en": "Simply welcome him – like everyone else",
             "x": {"de": "Keine Fragen am Eingang. Offen und freundlich – aber vielleicht ist der Moment schwer für Frau Neumann.", "ar": "مفيش أسئلة على الباب. مفتوح ولطيف – بس يمكن اللحظة تبقى صعبة على فراو نويمان.", "en": "No questions at the door. Open and friendly – but the moment may be hard for Frau Neumann."},
             "fx": {"rel": {"lina": 1}, "flags": {"welcome_open": True}, "check": {"saturday": "done"},
                    "learn": [{"de": "willkommen heißen", "ar": "يرحّب بـ", "en": "to welcome"}]}},
            {"id": "first", "img": A + "ENV_02", "de": "Ihn vorher treffen – ruhig, in der Bibliothek", "ar": "تقابلوه قبلها – بهدوء، في المكتبة", "en": "Meet him beforehand – quietly, at the library",
             "x": {"de": "Erst seine Version hören, ohne Publikum. Aber du musst ihn finden – und er muss Ja sagen.", "ar": "الأول تسمعوا روايته، من غير جمهور. بس لازم تلاقيه – ولازم هو يوافق.", "en": "Hear his version first, without an audience. But you have to find him – and he has to say yes."},
             "fx": {"stress": 1, "rel": {"sofia": 1}, "flags": {"meet_first": True}, "check": {"saturday": "done"},
                    "learn": [{"de": "ohne Publikum", "ar": "من غير جمهور", "en": "without an audience"}]},
             "show": {"stress": "+1"}},
            {"id": "group", "img": A + "ACT_01", "de": "Erst die Gruppe fragen – alle entscheiden zusammen", "ar": "تسألوا المجموعة الأول – الكل يقرر مع بعض", "en": "Ask the group first – everyone decides together",
             "x": {"de": "Frau Neumann, Lina, Herr Becker: Jeder sagt, was er denkt. Fair – aber es dauert.", "ar": "فراو نويمان، ولينا، وهير بيكر: كل واحد يقول رأيه. عادل – بس بياخد وقت.", "en": "Frau Neumann, Lina, Herr Becker: everyone says what they think. Fair – but it takes time."},
             "fx": {"confidence": 1, "rel": {"neumann": 1}, "flags": {"group_decides": True}, "check": {"saturday": "done"},
                    "learn": [{"de": "Jeder sagt, was er denkt.", "ar": "كل واحد يقول رأيه.", "en": "Everyone says what they think."}]},
             "show": {"confidence": "+1"}},
        ]},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Dann sagen wir am Samstag einfach: «Schön, dass Sie da sind.» Mehr braucht es nicht.", "يبقى يوم السبت نقول ببساطة: «حلو إن حضرتك جيت.» مش محتاجين أكتر من كده.", "Then on Saturday we'll simply say: «Nice that you're here.» Nothing more is needed.", when={"welcome_open": True}),
            L("LINA", "Ich schreibe eine Nachricht an die Pinnwand: «Daniel, wir würden dich gern vorher treffen. Donnerstag, Stadtbibliothek, sechzehn Uhr.»", "هكتب رسالة على لوحة الإعلانات: «يا دانيال، نحب نقابلك قبلها. الخميس، مكتبة المدينة، الساعة أربعة.»", "I'll write a message on the noticeboard: «Daniel, we'd like to meet you beforehand. Thursday, city library, four p.m.»", when={"meet_first": True}),
            L("LINA", "Frau Neumann hat als Erste gesagt: «Er soll kommen.» Dann alle anderen auch.", "فراو نويمان أول واحدة قالت: «لازم ييجي.» وبعدين الباقيين كلهم.", "Frau Neumann was the first to say: «He should come.» Then everyone else too.", when={"group_decides": True}),
            L("LINA", "Und noch etwas. Schau dir die Schrift an.", "وحاجة كمان. بص على الخط.", "And one more thing. Look at the handwriting."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "Schön, dass Sie da sind.", "ar": "حلو إن حضرتك جيت.", "en": "Nice that you're here."}]}},
        {"id": "hand", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Lina legt den alten Entwurf neben die Zettel des Absenders. Dieselben runden Buchstaben. Dieselbe Schrift. Daniel hat damals den Satz geschrieben, der alles angehalten hat.", "لينا بتحط المسودة القديمة جنب ورق الراسل. نفس الحروف المدوّرة. نفس الخط. دانيال هو اللي كتب زمان الجملة اللي وقّفت كل حاجة.", "Lina puts the old draft next to the sender's notes. The same round letters. The same handwriting. Back then Daniel wrote the sentence that stopped everything."),
            L("N", "Kein Böser. Nur ein Helfer von damals, der es wiedergutmachen will.", "مش شرير. مجرد متطوع من زمان عايز يصلّح اللي حصل.", "Not a villain. Just a helper from back then who wants to make it right."),
        ], "fx": {"flags": {"hook_s07e02": True}, "clues": ["same_handwriting"],
                  "learn": [{"de": "wiedergutmachen", "ar": "يصلّح الغلط / يعوّض", "en": "to make amends"}, {"de": "dieselbe Schrift", "ar": "نفس الخط", "en": "the same handwriting"}],
                  "journal": {"de": "Der Absender ist Daniel Krämer: früher Helfer im Lernkreis, damals etwa zwanzig. Er hat den Entwurf mit dem Satz zur Verantwortung geschrieben und später den Schlüssel zurückgegeben. Kein Böser – jemand, der es wiedergutmachen will.", "ar": "الراسل هو دانيال كريمر: كان متطوع في حلقة التعليم، وكان عنده حوالي عشرين سنة. هو اللي كتب المسودة اللي فيها جملة المسؤولية، وبعدين رجّع المفتاح. مش شرير – حد عايز يصلّح اللي حصل.", "en": "The sender is Daniel Krämer: formerly a helper in the learning circle, about twenty at the time. He wrote the draft with the sentence on responsibility and later gave the key back. Not a villain – someone who wants to make amends."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
