# BUILD YOUR GERMAN LIFE – Season 6, Episode 5 "The Proposal for Everyone" (Der Vorschlag für alle) – season finale
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s06e05/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 6 «A Future You Can Build», finale; premise "Design a practical room proposal"; focus
# "persuasion, structure"; season hook "The original purpose of Room 0 becomes clear". Earlier canon kept: Room 0 in the
# cellar corridor of House Morgen, the old sentence on responsibility (S05E05), the building management's condition and
# deadline (S06E01, S06E04), Herr Becker's old keys (S06E01), Frau Neumann's timeline (S06E04), Sofia, Lina, Amira,
# Jonas.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the boxes carried out
# by Frau Neumann and Jonas; the evening presentation in Room 0 to Herr Albers of the building management (narrated, no
# voice); three cores of the proposal (a learning room, a meeting place for the house, a weekly plan of both); a clear
# responsibility sentence; Herr Albers' question (seeded: who pays for damage — answered at once — or everything in
# writing by Monday); the old opening card and the meaning of the name: «Hier darf jeder bei null anfangen.»

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S06_E05_"
EP = {
    "id": "s06e05", "season": 6, "episode": 5, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Der Vorschlag für alle", "ar": "اقتراح للكل", "en": "The Proposal for Everyone"},
    "season_title": {"de": "Eine Zukunft, die du bauen kannst", "ar": "مستقبل تقدر تبنيه", "en": "A Future You Can Build"},
    "premise": {"de": "Ein klarer Vorschlag für Raum null – geschrieben und vorgetragen.", "ar": "اقتراح واضح لأوضة صفر – مكتوب ومتقدّم قدام الناس.", "en": "A clear proposal for Room 0 – written and presented."},
    "focus": {"de": "Überzeugen und gut strukturieren", "ar": "الإقناع والترتيب الكويس", "en": "persuasion, structure"},
    "next": {"id": "s07e01", "de": "Die offene Tür", "ar": "الباب المفتوح", "en": "The Open Door"},
    # used only if the player has no saved life yet (normally the life of S06E04 continues)
    "start": {"day": 124, "block": 0, "money": 64000, "energy": 62, "stress": 32, "confidence": 72, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference", "flyer", "timeline"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Herr Albers asks who pays for damage
    "events": [{"id": "hard_question", "p": 0.5}],
    "focal": {"ENV_05": (50, 55)},
    "items": {
        "old_invitation": {"de": "Alte Einladung: «Ein Ort, an dem jeder bei null anfangen darf.»", "ar": "دعوة قديمة: «مكان أي حد يقدر يبدأ فيه من الصفر.»", "en": "Old invitation: «A place where everyone may start from zero.»", "img": A + "PROP_04"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Schreibt den Vorschlag mit dir", "ar": "بتكتب الاقتراح معاك", "en": "Writes the proposal with you"},
        {"id": "neumann", "img": A + "CHAR_02", "name": "Frau Neumann", "de": "Kennt den Anfang von Raum null", "ar": "عارفة بداية أوضة صفر", "en": "Knows how Room 0 began"},
        {"id": "sofia", "img": A + "CHAR_03", "name": "Sofia Keller", "de": "Glaubt an Zahlen", "ar": "بتصدّق الأرقام", "en": "Believes in numbers"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Hat den Raum gezeichnet", "ar": "رسمت الأوضة", "en": "Drew the room"},
    ],
    "checklist": [
        {"id": "material", "de": "Das Material sammeln", "ar": "تجمع الحاجات", "en": "Gather the material"},
        {"id": "sentence", "de": "Den Satz zur Verantwortung schreiben", "ar": "تكتب جملة المسؤولية", "en": "Write the responsibility sentence"},
        {"id": "core", "de": "Den Kern des Vorschlags wählen", "ar": "تختار قلب الاقتراح", "en": "Choose the core of the proposal"},
        {"id": "present", "de": "Den Vorschlag vortragen", "ar": "تقدّم الاقتراح", "en": "Present the proposal"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "room0", "x": 30, "y": 62, "de": "Raum null", "ar": "أوضة صفر", "en": "Room 0"},
        {"id": "cafe", "x": 62, "y": 36, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"},
        {"id": "office", "x": 78, "y": 70, "de": "Hausverwaltung", "ar": "إدارة البيت", "en": "Building management"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S06E05_SC01", "de": "Ein leerer Raum", "ar": "أوضة فاضية", "en": "An empty room"},
        {"id": "S06E05_SC02", "de": "Alles auf einen Tisch", "ar": "كل حاجة على ترابيزة واحدة", "en": "Everything on one table"},
        {"id": "S06E05_SC03", "de": "Ein Satz, den alle verstehen", "ar": "جملة الكل يفهمها", "en": "A sentence everyone understands"},
        {"id": "S06E05_SC04", "de": "Der Vorschlag", "ar": "الاقتراح", "en": "The proposal"},
        {"id": "S06E05_SC05", "de": "Warum er Raum null heißt", "ar": "ليه اسمها أوضة صفر", "en": "Why it is called Room 0"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "dust", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Raum null, früh am Morgen. Staub tanzt im Sonnenlicht. Die Kisten sind weg – Frau Neumann und Jonas haben sie gestern ins Lager gebracht.", "أوضة صفر، بدري الصبح. التراب بيرقص في نور الشمس. الكراتين مشيت – فراو نويمان ويوناس نقلوها امبارح للمخزن.", "Room 0, early in the morning. Dust dances in the sunlight. The boxes are gone – Frau Neumann and Jonas took them to the storeroom yesterday."),
        ], "fx": {"learn": [{"de": "tanzen", "ar": "يرقص", "en": "to dance"}, {"de": "das Lager, -", "ar": "المخزن", "en": "storeroom"}]}},
        {"id": "room", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Gestapelte Stühle, eine leere Tafel. Heute Abend stellt ihr hier euren Vorschlag vor – der Hausverwaltung und allen, die kommen wollen.", "كراسي متستّفة، وسبورة فاضية. النهارده بالليل هتقدّموا هنا اقتراحكم – لإدارة البيت ولكل اللي عايز ييجي.", "Stacked chairs, an empty board. This evening you'll present your proposal here – to the building management and anyone who wants to come."),
        ], "fx": {"learn": [{"de": "vorstellen", "ar": "يقدّم / يعرض", "en": "to present"}, {"de": "der Vorschlag, -¨e", "ar": "الاقتراح", "en": "proposal"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "table", "scene": 1, "kind": "explore", "img": A + "ENV_05", "amb": "street", "need": 3, "lines": [
            L("N", "Mittags im Café am Fluss. Ein großer Tisch, leere Stühle. Alles, was ihr gesammelt habt, liegt hier. Was gehört in den Vorschlag?", "الضهر في كافيه النهر. ترابيزة كبيرة، وكراسي فاضية. كل اللي جمعتوه موجود هنا. إيه اللي يدخل في الاقتراح؟", "Midday at the café by the river. A big table, empty chairs. Everything you've collected is here. What belongs in the proposal?"),
        ], "spots": [
            {"id": "plan", "x": 36, "y": 52, "w": 30, "h": 30, "de": "Amiras Grundriss", "ar": "رسمة أميرة للأوضة", "en": "Amira's floor plan", "insert": A + "PROP_01",
             "lines": [L("N", "Amiras Grundriss: lange Tische am Fenster, eine Leseecke, ein Regal für Formulare. Man sieht sofort, wie es aussehen könnte.", "رسمة أميرة: ترابيزات طويلة عند الشباك، وركن للقراية، ورف للاستمارات. بتشوف على طول ممكن يبقى شكلها إزاي.", "Amira's floor plan: long tables by the window, a reading corner, a shelf for forms. You can see at once how it could look.")],
             "fx": {"clues": ["floor_plan"], "check": {"material": "done"}, "learn": [{"de": "der Grundriss, -e", "ar": "الرسم الهندسي / المسقط", "en": "floor plan"}, {"de": "die Leseecke, -n", "ar": "ركن القراية", "en": "reading corner"}]}},
            {"id": "folders", "x": 66, "y": 60, "w": 22, "h": 26, "de": "Die Mappen", "ar": "الملفات", "en": "The folders", "insert": A + "PROP_03",
             "lines": [L("N", "Drei Mappen: die alte Vereinbarung, der Brief der Hausverwaltung, Frau Neumanns Zeitleiste. Die Geschichte, die Bedingung – und die Menschen.", "تلات ملفات: الاتفاقية القديمة، وجواب إدارة البيت، والخط الزمني بتاع فراو نويمان. الحكاية، والشرط – والناس.", "Three folders: the old agreement, the building management's letter, Frau Neumann's timeline. The story, the condition – and the people.")],
             "fx": {"clues": ["three_folders"], "learn": [{"de": "die Bedingung, -en", "ar": "الشرط", "en": "condition"}]}},
            {"id": "keys", "x": 16, "y": 70, "w": 20, "h": 20, "de": "Der Schlüsselbund", "ar": "ميدالية المفاتيح", "en": "The bunch of keys", "insert": A + "PROP_02",
             "lines": [L("N", "Herr Beckers alter Schlüsselbund. Er hat ihn heute mitgebracht: «Für heute Abend. Danach entscheidet die Hausverwaltung.»", "ميدالية المفاتيح القديمة بتاعة هير بيكر. جابها معاه النهارده: «علشان الليلة دي. وبعدها إدارة البيت تقرر.»", "Herr Becker's old bunch of keys. He brought it today: «For this evening. After that, the building management decides.»")],
             "fx": {"clues": ["keys_tonight"], "learn": [{"de": "danach", "ar": "بعد كده", "en": "after that"}, {"de": "entscheiden", "ar": "يقرر", "en": "to decide"}]}},
            {"id": "cups", "x": 80, "y": 30, "w": 16, "h": 20, "de": "Die Stühle", "ar": "الكراسي", "en": "The chairs",
             "lines": [L("N", "Noch sind die Stühle leer. Gleich kommen Lina, Frau Neumann und Sofia.", "الكراسي لسه فاضية. شوية وهييجوا لينا وفراو نويمان وصوفيا.", "The chairs are still empty. Soon Lina, Frau Neumann and Sofia will come.")],
             "fx": {"learn": [{"de": "gleich", "ar": "حالًا / شوية كمان", "en": "in a moment"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "writing", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Lina, Frau Neumann und Sofia sitzen um ein leeres Blatt. Oben steht nur ein Wort: Vorschlag.", "لينا وفراو نويمان وصوفيا قاعدين حوالين ورقة فاضية. فوق مكتوب كلمة واحدة بس: اقتراح.", "Lina, Frau Neumann and Sofia sit around an empty sheet. At the top there's just one word: Proposal."),
        ], "fx": {"learn": [{"de": "um … herum sitzen", "ar": "قاعدين حوالين …", "en": "to sit around …"}]}},
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Der wichtigste Satz ist der über die Verantwortung. Damals hat er alles gestoppt. Wie schreiben wir ihn diesmal?", "أهم جملة هي جملة المسؤولية. زمان هي اللي وقّفت كل حاجة. هنكتبها إزاي المرة دي؟", "The most important sentence is the one about responsibility. Back then it stopped everything. How do we write it this time?"),
        ], "opts": [
            O("clear", "Wir schreiben genau, wer was macht.", "Wir schreiben ganz genau, wer was macht: aufschließen, abschließen, aufräumen.",
              "نكتب بالظبط مين بيعمل إيه.", "We write exactly who does what.",
              reply=[L("LINA", "Ja. Keine großen Wörter. Nur Verben, die jeder versteht.", "أيوه. مفيش كلام كبير. أفعال بس، الكل يفهمها.", "Yes. No big words. Just verbs that everyone understands.")],
              fx={"rel": {"lina": 1}, "confidence": 1, "flags": {"clear_sentence": True}, "check": {"sentence": "done"},
                  "learn": [{"de": "Wer macht was?", "ar": "مين بيعمل إيه؟", "en": "Who does what?"}, {"de": "das Verb, -en", "ar": "الفعل", "en": "verb"}]}),
            O("two", "Wir schreiben zwei Sätze: einen für uns, einen für die Hausverwaltung.", "Wir schreiben zwei Sätze: einen für uns und einen für die Hausverwaltung.",
              "نكتب جملتين: واحدة لينا، وواحدة لإدارة البيت.", "We write two sentences: one for us, one for the management.",
              reply=[L("LINA", "Gute Idee. «Der Lernkreis schließt auf, schließt ab und räumt auf. Für Schäden am Gebäude haftet die Hausverwaltung.»", "فكرة حلوة. «حلقة التعليم بتفتح وتقفل وترتّب. وإدارة البيت مسؤولة عن أي ضرر في المبنى.»", "Good idea. «The learning circle unlocks, locks up and tidies up. The building management is liable for damage to the building.»")],
              fx={"rel": {"lina": 1}, "flags": {"two_sentences": True}, "check": {"sentence": "done"},
                  "learn": [{"de": "haften für", "ar": "مسؤول قانونيًا عن", "en": "to be liable for"}, {"de": "der Schaden, -¨", "ar": "الضرر", "en": "damage"}]}),
            O("copy", "Wir nehmen den alten Satz. Der war doch fast richtig.", "Wir nehmen einfach den alten Satz. Der war doch fast richtig.",
              "ناخد الجملة القديمة. كانت تقريبًا صح.", "We take the old sentence. It was almost right.",
              reply=[L("LINA", "Fast richtig hat damals alles gestoppt. Lass es uns diesmal besser machen.", "«تقريبًا صح» دي هي اللي وقّفت كل حاجة زمان. خلينا نعملها أحسن المرة دي.", "Almost right stopped everything back then. Let's do it better this time.")],
              fx={"stress": 1, "flags": {"copy_old": True}, "check": {"sentence": "done"},
                  "learn": [{"de": "fast richtig", "ar": "تقريبًا صح", "en": "almost right"}]}),
            O("ask", "Wie überzeugt man auf Deutsch?", "Kurze Frage: Wie baut man auf Deutsch einen überzeugenden Vorschlag?",
              "إزاي تقنع حد بالألماني؟", "How do you persuade in German?",
              reply=[L("LINA", "Erst das Ziel, dann die Gründe, dann die Bitte. Erstens, zweitens, schließlich. Und am Ende: «Deshalb bitten wir Sie …»", "الأول الهدف، بعدين الأسباب، بعدين الطلب. أولًا، تانيًا، وفي الآخر. وفي النهاية: «علشان كده بنطلب من حضرتك …»", "First the goal, then the reasons, then the request. Firstly, secondly, finally. And at the end: «That's why we ask you …»")],
              fx={"learn": [{"de": "erstens, zweitens, schließlich", "ar": "أولًا، تانيًا، وفي الآخر", "en": "firstly, secondly, finally"}, {"de": "Deshalb bitten wir Sie …", "ar": "علشان كده بنطلب من حضرتك …", "en": "That's why we ask you …"}]}, keep=True),
        ]},
        {"id": "sofia", "scene": 2, "kind": "shot", "img": A + "CHAR_03", "cam": "right", "amb": "street", "lines": [
            L("SOFIA", "Und schreibt Zahlen hinein. Wie viele Leute, wie viele Stunden, wer hat den Schlüssel. Gefühle sind schön – aber Zahlen überzeugen eine Hausverwaltung.", "واكتبوا أرقام. كام واحد، وكام ساعة، ومين معاه المفتاح. المشاعر حلوة – بس الأرقام هي اللي بتقنع إدارة البيت.", "And put numbers in it. How many people, how many hours, who has the key. Feelings are nice – but numbers convince a building management."),
        ], "fx": {"rel": {"sofia": 1}, "learn": [{"de": "überzeugen", "ar": "يقنع", "en": "to convince"}, {"de": "Wie viele Stunden?", "ar": "كام ساعة؟", "en": "How many hours?"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_01", "amb": "street", "lines": [
            L("N", "Jetzt der Kern: Was soll Raum null sein? Ein Satz muss es sagen – der erste Satz des Vorschlags.", "دلوقتي القلب: أوضة صفر المفروض تبقى إيه؟ لازم جملة واحدة تقولها – أول جملة في الاقتراح.", "Now the core: what should Room 0 be? One sentence must say it – the first sentence of the proposal."),
        ], "opts": [
            {"id": "learning", "img": A + "ENV_01", "de": "Ein Lernraum für alle Neuen", "ar": "أوضة تعليم لكل الجداد", "en": "A learning room for all newcomers",
             "x": {"de": "Hausaufgaben, Deutsch, Hilfe bei Formularen. Klar und ruhig – aber nicht für jeden spannend.", "ar": "واجبات، وألماني، ومساعدة في الاستمارات. واضح وهادي – بس مش مشوّق للكل.", "en": "Homework, German, help with forms. Clear and calm – but not exciting for everyone."},
             "fx": {"rel": {"neumann": 1}, "flags": {"proposal_learning": True}, "check": {"core": "done"},
                    "learn": [{"de": "Wir schlagen vor, dass …", "ar": "بنقترح إن …", "en": "We propose that …"}]}},
            {"id": "meeting", "img": A + "ENV_03", "de": "Ein Treffpunkt für das ganze Haus", "ar": "مكان تجمّع للبيت كله", "en": "A meeting place for the whole house",
             "x": {"de": "Feste, Versammlungen, Musik. Viele kommen – aber es kann laut werden.", "ar": "حفلات، واجتماعات، ومزيكا. ناس كتير هتيجي – بس ممكن الدوشة تعلى.", "en": "Parties, meetings, music. Many will come – but it could get loud."},
             "fx": {"rel": {"jonas": 1}, "stress": 1, "flags": {"proposal_meeting": True}, "check": {"core": "done"},
                    "learn": [{"de": "der Treffpunkt, -e", "ar": "مكان التجمّع", "en": "meeting place"}]},
             "show": {"stress": "+1"}},
            {"id": "mixed", "img": A + "ENV_05", "de": "Ein Wochenplan: Lernen am Nachmittag, Treffen am Abend", "ar": "جدول أسبوعي: تعليم بعد الضهر، وتجمّع بالليل", "en": "A weekly plan: learning in the afternoon, meeting in the evening",
             "x": {"de": "Für alle etwas. Aber mehr Arbeit: Jemand muss den Plan pflegen.", "ar": "لكل واحد حاجة. بس شغل أكتر: لازم حد يظبط الجدول على طول.", "en": "Something for everyone. But more work: someone has to keep the plan up to date."},
             "fx": {"confidence": 1, "energy": -2, "flags": {"proposal_mixed": True}, "check": {"core": "done"},
                    "learn": [{"de": "der Wochenplan, -¨e", "ar": "الجدول الأسبوعي", "en": "weekly plan"}, {"de": "pflegen", "ar": "يهتم بـ / يظبط", "en": "to look after, maintain"}]},
             "show": {"confidence": "+1", "energy": "−2"}},
        ]},
        {"id": "office", "scene": 3, "kind": "shot", "img": A + "ENV_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Am Nachmittag bringst du den Vorschlag ins Büro der Hausverwaltung. Herr Albers liest die erste Seite im Stehen. «Bis heute Abend», sagt er.", "بعد الضهر بتودّي الاقتراح لمكتب إدارة البيت. هير ألبرس بيقرا أول صفحة وهو واقف. «نتقابل بالليل»، بيقول.", "In the afternoon you take the proposal to the building management's office. Herr Albers reads the first page standing up. «See you this evening,» he says."),
        ], "fx": {"learn": [{"de": "im Stehen", "ar": "وهو واقف", "en": "standing up"}, {"de": "Bis heute Abend!", "ar": "نتقابل بالليل!", "en": "See you this evening!"}]}},
        {"id": "board", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Abends im Kellergang. An der Pinnwand hängt eure Einladung: «Heute, neunzehn Uhr, Raum null. Alle sind willkommen.»", "بالليل في طرقة البدروم. على لوحة الإعلانات متعلقة دعوتكم: «النهارده، الساعة سبعة بالليل، أوضة صفر. الكل مرحّب بيه.»", "In the evening in the cellar corridor. Your invitation hangs on the noticeboard: «Today, seven p.m., Room 0. Everyone is welcome.»"),
        ], "fx": {"learn": [{"de": "Alle sind willkommen.", "ar": "الكل مرحّب بيه.", "en": "Everyone is welcome."}]}},
        {"id": "present", "scene": 3, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Ein Kreis aus Stühlen, warmes Licht. Du stehst auf. «Wir schlagen vor, Raum null wieder zu öffnen – als Lernraum für alle Neuen im Haus.»", "دايرة كراسي، ونور دافي. بتقوم تقف. «بنقترح نفتح أوضة صفر تاني – كأوضة تعليم لكل الجداد في البيت.»", "A circle of chairs, warm light. You stand up. «We propose reopening Room 0 – as a learning room for all newcomers in the house.»", when={"proposal_learning": True}),
            L("N", "Ein Kreis aus Stühlen, warmes Licht. Du stehst auf. «Wir schlagen vor, Raum null wieder zu öffnen – als Treffpunkt für das ganze Haus.»", "دايرة كراسي، ونور دافي. بتقوم تقف. «بنقترح نفتح أوضة صفر تاني – كمكان تجمّع للبيت كله.»", "A circle of chairs, warm light. You stand up. «We propose reopening Room 0 – as a meeting place for the whole house.»", when={"proposal_meeting": True}),
            L("N", "Ein Kreis aus Stühlen, warmes Licht. Du stehst auf. «Wir schlagen vor, Raum null wieder zu öffnen – nachmittags zum Lernen, abends für Treffen.»", "دايرة كراسي، ونور دافي. بتقوم تقف. «بنقترح نفتح أوضة صفر تاني – بعد الضهر للتعليم، وبالليل للتجمّع.»", "A circle of chairs, warm light. You stand up. «We propose reopening Room 0 – for learning in the afternoon, for meetings in the evening.»", when={"proposal_mixed": True}),
            L("N", "«Erstens: Wir haben einen Plan. Zweitens: Wir haben Menschen, die bleiben. Schließlich: Jeder weiß, wer was macht. Deshalb bitten wir Sie, uns den Raum zu geben.»", "«أولًا: عندنا خطة. تانيًا: عندنا ناس هتفضل. وفي الآخر: كل واحد عارف مين بيعمل إيه. علشان كده بنطلب من حضرتك تدّينا الأوضة.»", "«Firstly: we have a plan. Secondly: we have people who will stay. Finally: everyone knows who does what. That's why we ask you to give us the room.»"),
            L("N", "Herr Albers hebt die Hand: «Und wer zahlt, wenn etwas kaputtgeht?» Lina liest den neuen Satz vor. Herr Albers nickt langsam.", "هير ألبرس بيرفع إيده: «ومين هيدفع لو حاجة اتكسرت؟» لينا بتقرا الجملة الجديدة. هير ألبرس بيهز راسه بالراحة.", "Herr Albers raises his hand: «And who pays if something breaks?» Lina reads out the new sentence. Herr Albers nods slowly.", when={"ev": "hard_question"}),
            L("N", "Herr Albers sagt: «Klingt gut. Schicken Sie mir alles bis Montag schriftlich – mit dem Satz zur Verantwortung.»", "هير ألبرس بيقول: «كلام حلو. ابعتولي كل حاجة مكتوبة لحد يوم الاتنين – ومعاها جملة المسؤولية.»", "Herr Albers says: «Sounds good. Send me everything in writing by Monday – with the sentence on responsibility.»", when={"nev": "hard_question"}),
            L("N", "Am Ende nimmt er den Vorschlag mit. «Sie hören von uns.» Diesmal klingt das nicht wie ein Nein.", "في الآخر بياخد الاقتراح معاه. «هنتواصل معاكم.» المرة دي الكلمة مش شبه «لأ».", "At the end he takes the proposal with him. «You'll hear from us.» This time it doesn't sound like a no."),
        ], "fx_if": [
            {"when": {"ev": "hard_question"}, "fx": {"confidence": 2, "rel": {"lina": 1}, "flags": {"answered_liability": True}}},
            {"when": {"nev": "hard_question"}, "fx": {"stress": 1, "flags": {"proposal_by_monday": True},
                                                     "journal": {"de": "Herr Albers möchte den Vorschlag bis Montag schriftlich – mit dem Satz zur Verantwortung.", "ar": "هير ألبرس عايز الاقتراح مكتوب لحد يوم الاتنين – ومعاه جملة المسؤولية.", "en": "Herr Albers wants the proposal in writing by Monday – with the sentence on responsibility."}}},
        ], "fx": {"check": {"present": "done"}, "learn": [{"de": "Wir schlagen vor, … zu …", "ar": "بنقترح إننا …", "en": "We propose to …"}, {"de": "Sie hören von uns.", "ar": "هنتواصل معاكم.", "en": "You'll hear from us."}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "chairs", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Später räumen Amira und Jonas die Stühle zusammen. Niemand will schon gehen.", "بعدين أميرة ويوناس بيلمّوا الكراسي. محدش عايز يمشي لسه.", "Later Amira and Jonas put the chairs away. Nobody wants to leave yet."),
        ], "fx": {"rel": {"amira": 1, "jonas": 1}, "learn": [{"de": "zusammenräumen", "ar": "يلمّ / يرتّب", "en": "to tidy away"}]}},
        {"id": "neumann", "scene": 4, "kind": "shot", "img": A + "CHAR_02", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Wisst ihr, warum er Raum null heißt? Nicht wegen des Kellers. Wir haben ihn so genannt, weil hier jeder bei null anfangen durfte. Neue Nachbarn, Kinder, alle.", "تعرفوا ليه اسمها أوضة صفر؟ مش علشان البدروم. إحنا سمّيناها كده علشان هنا أي حد كان يقدر يبدأ من الصفر. جيران جداد، وعيال، والكل.", "Do you know why it's called Room 0? Not because of the cellar. We called it that because here everyone could start from zero. New neighbours, children, everyone."),
        ], "fx": {"rel": {"neumann": 1}, "clues": ["room0_purpose"], "learn": [{"de": "bei null anfangen", "ar": "يبدأ من الصفر", "en": "to start from zero"}, {"de": "nennen", "ar": "يسمّي", "en": "to call, name"}]}},
        {"id": "card", "scene": 4, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Sie gibt dir eine alte Karte. Die Einladung zur ersten Eröffnung, vor vielen Jahren. Das Datum ist verblasst. Darunter steht: «Ein Ort, an dem jeder bei null anfangen darf.»", "بتديك كارت قديم. دعوة أول افتتاح، من سنين كتير. التاريخ باهت. وتحته مكتوب: «مكان أي حد يقدر يبدأ فيه من الصفر.»", "She gives you an old card. The invitation to the first opening, many years ago. The date has faded. Below it: «A place where everyone may start from zero.»"),
        ], "fx": {"inv": ["+old_invitation"], "learn": [{"de": "verblasst", "ar": "باهت", "en": "faded"}, {"de": "die Eröffnung, -en", "ar": "الافتتاح", "en": "opening"}]}},
        {"id": "nod", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("NEUMANN", "Ihr habt heute das gemacht, was wir damals nicht geschafft haben. Ihr habt gesagt, was ihr meint.", "إنتوا النهارده عملتوا اللي إحنا معرفناش نعمله زمان. قلتوا قصدكم إيه.", "Today you did what we didn't manage back then. You said what you mean."),
        ], "fx": {"learn": [{"de": "schaffen", "ar": "يقدر يعمل / ينجح في", "en": "to manage, achieve"}, {"de": "Ich meine, was ich sage.", "ar": "أنا أقصد اللي بقوله.", "en": "I mean what I say."}]}},
        {"id": "amira", "scene": 4, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "street", "lines": [
            L("AMIRA", "Bei null anfangen. Das kenne ich. Das kennen wir alle hier.", "نبدأ من الصفر. أنا عارفة ده. كلنا هنا عارفينه.", "Starting from zero. I know that. We all know that here."),
        ], "fx": {"learn": [{"de": "Das kenne ich.", "ar": "أنا عارفة ده (جرّبته).", "en": "I know that (feeling)."}]}},
        {"id": "door", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Der Kreis aus Stühlen bleibt stehen. Die Tür bleibt offen – zum ersten Mal seit Jahren. Eine Saison geht zu Ende. Raum null hat wieder einen Sinn.", "دايرة الكراسي فضلت زي ما هي. والباب فضل مفتوح – لأول مرة من سنين. موسم بيخلص. وأوضة صفر رجعلها معنى.", "The circle of chairs stays. The door stays open – for the first time in years. A season comes to an end. Room 0 has a purpose again."),
        ], "fx": {"flags": {"hook_s06e05": True, "season6_done": True},
                  "learn": [{"de": "der Sinn", "ar": "المعنى / الهدف", "en": "purpose, meaning"}],
                  "journal": {"de": "Unser Vorschlag ist bei der Hausverwaltung. Und Frau Neumann hat erzählt, warum der Raum so heißt: Raum null war ein Ort, an dem jeder bei null anfangen durfte.", "ar": "اقتراحنا عند إدارة البيت. وفراو نويمان حكت ليه الأوضة اسمها كده: أوضة صفر كانت مكان أي حد يقدر يبدأ فيه من الصفر.", "en": "Our proposal is with the building management. And Frau Neumann told us why the room has its name: Room 0 was a place where everyone could start from zero."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_04"},
    ],
}
