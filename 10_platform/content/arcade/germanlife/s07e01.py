# BUILD YOUR GERMAN LIFE – Season 7, Episode 1 "The Open Door" (Die offene Tür)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s07e01/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 7 «Home Is a Verb», premise "Prepare the room and invite residents"; focus "requests,
# instructions, invitations"; season hook "The unknown sender replies". Earlier canon kept: the proposal to the building
# management and Herr Albers (S06E05), the meaning of the name Room 0, Frau Neumann's past in the learning circle, Lina's
# envelope for the sender on the noticeboard (S06E03), Jonas, Amira.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the building
# management's yes for a three-month trial; painting the wall and setting up the chairs; three ways of inviting the
# house (handwritten cards, a big notice, knocking on every door); help with the painting (seeded: three neighbours turn
# up with brushes, or you paint alone until late); the key on a hook by the door; the sender's reply, signed «someone who
# gave the key back back then».

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S07_E01_"
EP = {
    "id": "s07e01", "season": 7, "episode": 1, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Die offene Tür", "ar": "الباب المفتوح", "en": "The Open Door"},
    "season_title": {"de": "Zuhause ist ein Verb", "ar": "البيت فعل", "en": "Home Is a Verb"},
    "premise": {"de": "Den Raum vorbereiten und alle im Haus einladen.", "ar": "تجهّز الأوضة وتعزم كل اللي في البيت.", "en": "Prepare the room and invite everyone in the house."},
    "focus": {"de": "Bitten, Anweisungen, Einladungen", "ar": "الطلبات، والتعليمات، والدعوات", "en": "requests, instructions, invitations"},
    "next": {"id": "s07e02", "de": "Jeder hat seine Version", "ar": "كل واحد ليه روايته", "en": "Everyone Has Their Version"},
    # used only if the player has no saved life yet (normally the life of S06E05 continues)
    "start": {"day": 132, "block": 0, "money": 64000, "energy": 62, "stress": 30, "confidence": 74, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference", "flyer", "timeline", "old_invitation"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): three neighbours turn up to help with the painting
    "events": [{"id": "neighbours_help", "p": 0.5}],
    "focal": {"ENV_01": (50, 55)},
    "items": {
        "sender_reply": {"de": "Antwort des Absenders: «Ich komme am Samstag – wenn ich darf.»", "ar": "رد الراسل: «هاجي يوم السبت – لو مسموحلي.»", "en": "The sender's reply: «I'll come on Saturday – if I may.»", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Schließt Raum null auf", "ar": "بتفتح أوضة صفر", "en": "Unlocks Room 0"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Trägt die Stühle", "ar": "شايل الكراسي", "en": "Carries the chairs"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Gestaltet die Einladung", "ar": "بتصمم الدعوة", "en": "Designs the invitation"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Wartet auf eine Antwort", "ar": "مستنية رد", "en": "Waits for a reply"},
    ],
    "checklist": [
        {"id": "prepare", "de": "Den Raum ansehen", "ar": "تبص على الأوضة", "en": "Look at the room"},
        {"id": "instruct", "de": "Jonas um Hilfe bitten", "ar": "تطلب مساعدة من يوناس", "en": "Ask Jonas for help"},
        {"id": "invite", "de": "Die Nachbarn einladen", "ar": "تعزم الجيران", "en": "Invite the neighbours"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "room0", "x": 34, "y": 46, "de": "Raum null", "ar": "أوضة صفر", "en": "Room 0"},
        {"id": "corridor", "x": 66, "y": 30, "de": "Kellergang", "ar": "طرقة البدروم", "en": "Cellar corridor"},
        {"id": "yard", "x": 64, "y": 72, "de": "Innenhof", "ar": "الحوش", "en": "Courtyard"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S07E01_SC01", "de": "Der Schlüssel dreht sich", "ar": "المفتاح بيلف", "en": "The key turns"},
        {"id": "S07E01_SC02", "de": "Was braucht der Raum?", "ar": "الأوضة محتاجة إيه؟", "en": "What does the room need?"},
        {"id": "S07E01_SC03", "de": "Könntest du bitte …?", "ar": "ممكن لو سمحت …؟", "en": "Could you please …?"},
        {"id": "S07E01_SC04", "de": "Eine Einladung für alle", "ar": "دعوة للكل", "en": "An invitation for everyone"},
        {"id": "S07E01_SC05", "de": "Eine Antwort", "ar": "رد", "en": "A reply"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "unlock", "scene": 0, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Am Montag kam die Antwort der Hausverwaltung: Ja – für eine Probezeit von drei Monaten. Heute Morgen steckt Frau Neumann den Schlüssel ins Schloss.", "يوم الاتنين جه رد إدارة البيت: أيوه – لفترة تجربة تلات شهور. والنهارده الصبح فراو نويمان بتحط المفتاح في الكالون.", "On Monday the building management's answer came: yes – for a three-month trial. This morning Frau Neumann puts the key in the lock."),
        ], "fx": {"confidence": 2, "learn": [{"de": "die Probezeit", "ar": "فترة التجربة", "en": "trial period"}, {"de": "das Schloss, -¨er", "ar": "الكالون", "en": "lock"}]}},
        {"id": "light", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Bitte schön. Kommt rein.", "اتفضلوا. ادخلوا.", "Here you are. Come in."),
            L("N", "Die Tür geht auf. Licht fällt in den Kellergang, Staub tanzt in der Luft.", "الباب بيتفتح. النور بيدخل طرقة البدروم، والتراب بيرقص في الهوا.", "The door opens. Light falls into the cellar corridor, dust dances in the air."),
        ], "fx": {"learn": [{"de": "Kommt rein!", "ar": "ادخلوا!", "en": "Come in!"}, {"de": "aufgehen (Tür)", "ar": "يتفتح (الباب)", "en": "to open (door)"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "room", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "street", "need": 3, "lines": [
            L("N", "Raum null, leer und hell. Am Samstag soll hier die offene Tür sein. Was braucht der Raum bis dahin?", "أوضة صفر، فاضية ومنوّرة. يوم السبت المفروض يبقى هنا يوم الباب المفتوح. الأوضة محتاجة إيه لحد ساعتها؟", "Room 0, empty and bright. On Saturday the open day is to be held here. What does the room need by then?"),
        ], "spots": [
            {"id": "paint", "x": 18, "y": 64, "w": 24, "h": 26, "de": "Farbe und Rolle", "ar": "البوية والرولّة", "en": "Paint and roller", "insert": A + "PROP_04",
             "lines": [L("N", "Ein Eimer helle Farbe, eine Rolle, eine Wanne. Eine Wand ist grau und fleckig. Mit zwei Schichten wird sie wieder freundlich.", "جردل بوية فاتحة، ورولّة، وصينية. حيطة رمادي ومبقّعة. بطبقتين هترجع حلوة.", "A bucket of light paint, a roller, a tray. One wall is grey and stained. With two coats it will look friendly again.")],
             "fx": {"clues": ["wall_paint"], "check": {"prepare": "done"}, "learn": [{"de": "streichen", "ar": "يدهن", "en": "to paint (a wall)"}, {"de": "die Schicht, -en", "ar": "الطبقة", "en": "coat, layer"}]}},
            {"id": "key", "x": 50, "y": 40, "w": 20, "h": 24, "de": "Das Schlüsselschild", "ar": "تاج المفتاح", "en": "The key tag", "insert": A + "PROP_02",
             "lines": [L("N", "Frau Neumann schreibt mit einem Stift auf das leere Schild: «Raum null». Zum ersten Mal hat der Schlüssel wieder einen Namen.", "فراو نويمان بتكتب بقلم على التاج الفاضي: «أوضة صفر». لأول مرة المفتاح رجعله اسم.", "Frau Neumann writes on the blank tag with a pen: «Room 0». For the first time the key has a name again.")],
             "fx": {"clues": ["key_named"], "learn": [{"de": "das Schild, -er", "ar": "اليافطة / التاج", "en": "tag, sign"}]}},
            {"id": "cards", "x": 74, "y": 66, "w": 22, "h": 22, "de": "Die Karten", "ar": "الكروت", "en": "The cards", "insert": A + "PROP_03",
             "lines": [L("N", "Ein Stapel leerer Karten und ein Stift. Amira hat sie gekauft: «Für die Einladung. Aber was schreiben wir darauf?»", "رصّة كروت فاضية وقلم. أميرة اشترتهم: «علشان الدعوة. بس هنكتب عليهم إيه؟»", "A stack of blank cards and a pen. Amira bought them: «For the invitation. But what do we write on them?»")],
             "fx": {"clues": ["blank_cards"], "learn": [{"de": "die Einladung, -en", "ar": "الدعوة", "en": "invitation"}, {"de": "der Stapel, -", "ar": "الرصّة", "en": "stack"}]}},
            {"id": "window", "x": 60, "y": 14, "w": 26, "h": 24, "de": "Die Fenster", "ar": "الشبابيك", "en": "The windows",
             "lines": [L("N", "Die Fenster oben sind schmutzig. Jemand muss sie putzen – vielleicht du.", "الشبابيك اللي فوق متّسخة. لازم حد يمسحها – يمكن إنت.", "The windows up high are dirty. Someone has to clean them – maybe you.")],
             "fx": {"learn": [{"de": "putzen", "ar": "ينضّف / يمسح", "en": "to clean"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Ich habe zwanzig Klappstühle aus dem Gemeindehaus geholt. Wohin damit, Chef?", "جبت عشرين كرسي مطبّق من بيت الحي. أوديهم فين يا ريّس؟", "I've fetched twenty folding chairs from the community hall. Where do they go, boss?"),
        ], "opts": [
            O("polite", "Könntest du sie bitte im Halbkreis aufstellen?", "Könntest du sie bitte im Halbkreis aufstellen? Das wäre super.",
              "ممكن لو سمحت ترصّهم نص دايرة؟", "Could you please set them up in a semicircle?",
              reply=[L("JONAS", "Klar. Halbkreis – damit sich alle sehen, oder?", "أكيد. نص دايرة – علشان الكل يشوف بعض، صح؟", "Sure. A semicircle – so everyone can see each other, right?")],
              fx={"rel": {"jonas": 1}, "flags": {"polite_request": True}, "check": {"instruct": "done"},
                  "learn": [{"de": "Könntest du bitte …?", "ar": "ممكن لو سمحت …؟", "en": "Could you please …?"}, {"de": "der Halbkreis, -e", "ar": "نص الدايرة", "en": "semicircle"}]}),
            O("command", "Stell sie da hin. Schnell.", "Stell sie einfach da hin. Schnell, wir haben keine Zeit.",
              "حطّهم هناك. بسرعة.", "Put them over there. Quickly.",
              reply=[L("JONAS", "Jawohl, Chef. Du klingst wie mein alter Musiklehrer.", "تحت أمرك يا ريّس. صوتك شبه مدرّس المزيكا بتاعي زمان.", "Yes, boss. You sound like my old music teacher.")],
              fx={"rel": {"jonas": -1}, "flags": {"bossy": True}, "check": {"instruct": "done"},
                  "learn": [{"de": "Stell … hin!", "ar": "حط …!", "en": "Put … down!"}]}),
            O("idea", "Wie würdest du sie aufstellen?", "Du kennst dich mit Bühnen aus. Wie würdest du sie aufstellen?",
              "إنت لو مكاني كنت هترصّهم إزاي؟", "How would you set them up?",
              reply=[L("JONAS", "Im Halbkreis. Dann sieht jeder jeden – und vorne ist Platz für ein bisschen Musik.", "نص دايرة. كده كل واحد يشوف التاني – وقدام يبقى فيه مكان لشوية مزيكا.", "In a semicircle. Then everyone sees everyone – and at the front there's room for a bit of music.")],
              fx={"rel": {"jonas": 2}, "confidence": 1, "flags": {"asked_jonas_idea": True}, "check": {"instruct": "done"},
                  "learn": [{"de": "Wie würdest du …?", "ar": "إنت كنت هتعمل … إزاي؟", "en": "How would you …?"}, {"de": "sich auskennen mit", "ar": "يفهم في", "en": "to know about"}]}),
            O("ask", "Was ist höflicher: «Stell» oder «Könntest du»?", "Kurze Frage: Was ist höflicher – «Stell …» oder «Könntest du …»?",
              "إيه الأذوق: «Stell» ولا «Könntest du»؟", "What's more polite: «Stell» or «Könntest du»?",
              reply=[L("JONAS", "«Könntest du bitte …» ist höflicher. «Stell …» geht unter Freunden – mit «bitte» und einem Lächeln.", "«Könntest du bitte …» أذوق. و«Stell …» ماشية بين الصحاب – بـ«لو سمحت» وابتسامة.", "«Könntest du bitte …» is more polite. «Stell …» is fine among friends – with «bitte» and a smile.")],
              fx={"learn": [{"de": "höflich", "ar": "مؤدب / ذوق", "en": "polite"}, {"de": "der Imperativ", "ar": "صيغة الأمر", "en": "imperative"}]}, keep=True),
        ]},
        {"id": "chairs", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Lina und Jonas stellen die Stühle auf, einen nach dem anderen. Lina sagt: «Bitte nicht zu eng. Lass Platz für Kinderwagen.»", "لينا ويوناس بيرصّوا الكراسي، واحد ورا التاني. لينا بتقول: «لو سمحت مش لازقين أوي. سيب مكان لعربيات الأطفال.»", "Lina and Jonas set up the chairs, one after another. Lina says: «Please not too close together. Leave room for prams.»"),
        ], "fx": {"learn": [{"de": "einer nach dem anderen", "ar": "واحد ورا التاني", "en": "one after another"}, {"de": "Lass Platz für …", "ar": "سيب مكان لـ …", "en": "Leave room for …"}]}},
        {"id": "paintday", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Dann die Wand. Die Stühle stehen im Halbkreis, daneben die Farbwanne.", "وبعدين الحيطة. الكراسي واقفة نص دايرة، وجنبها صينية البوية.", "Then the wall. The chairs stand in a semicircle, the paint tray beside them."),
            L("N", "Plötzlich stehen drei Nachbarn mit Pinseln vor der Tür. «Wir haben gehört, hier wird gestrichen?»", "فجأة تلات جيران واقفين على الباب ومعاهم فُرش. «سمعنا إن فيه دهان هنا؟»", "Suddenly three neighbours are at the door with brushes. «We heard there's painting going on here?»", when={"ev": "neighbours_help"}),
            L("N", "Ihr streicht allein, bis spät in die Nacht. Am Ende tun dir die Arme weh – aber die Wand ist hell.", "بتدهنوا لوحدكم، لحد وش الفجر. في الآخر دراعاتك بيوجعوك – بس الحيطة بقت فاتحة.", "You paint alone until late at night. In the end your arms hurt – but the wall is bright.", when={"nev": "neighbours_help"}),
        ], "fx_if": [
            {"when": {"ev": "neighbours_help"}, "fx": {"energy": 3, "flags": {"helpers_came": True}}},
            {"when": {"nev": "neighbours_help"}, "fx": {"energy": -3, "flags": {"painted_alone": True},
                                                       "journal": {"de": "Die Wand allein gestrichen, bis spät in die Nacht. Nächstes Mal früher um Hilfe bitten.", "ar": "دهنّا الحيطة لوحدنا لحد آخر الليل. المرة الجاية نطلب مساعدة بدري.", "en": "Painted the wall alone until late at night. Next time ask for help earlier."}}},
        ], "fx": {"learn": [{"de": "Hier wird gestrichen.", "ar": "هنا بيدهنوا.", "en": "Painting is going on here."}, {"de": "der Pinsel, -", "ar": "الفرشة", "en": "brush"}]}},
        {"id": "amira", "scene": 2, "kind": "shot", "img": A + "CHAR_04", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Ich habe die Einladung entworfen: «Herzliche Einladung! Raum null öffnet die Tür. Samstag, fünfzehn Uhr. Bringen Sie gern etwas zu essen mit.»", "أنا صممت الدعوة: «دعوة من القلب! أوضة صفر بتفتح بابها. السبت، الساعة تلاتة العصر. لو حابين هاتوا معاكم حاجة تتاكل.»", "I've designed the invitation: «A warm invitation! Room 0 opens its door. Saturday, three p.m. Feel free to bring something to eat.»"),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "Herzliche Einladung!", "ar": "دعوة من القلب!", "en": "A warm invitation!"}, {"de": "Bringen Sie gern … mit.", "ar": "لو حابين هاتوا معاكم …", "en": "Feel free to bring …"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_02", "amb": "street", "lines": [
            L("N", "Vierzig Wohnungen in Haus Morgen. Wie erreicht ihr alle?", "أربعين شقة في بيت مورجن. هتوصلوا للكل إزاي؟", "Forty flats in House Morgen. How do you reach everyone?"),
        ], "opts": [
            {"id": "cards", "img": A + "PROP_03", "de": "Eine Karte in jeden Briefkasten – mit der Hand geschrieben", "ar": "كارت في كل صندوق بريد – مكتوب بخط الإيد", "en": "A card in every letterbox – handwritten",
             "x": {"de": "Persönlich und schön. Aber vierzig Karten sind ein langer Abend.", "ar": "شخصي وحلو. بس أربعين كارت يعني سهرة طويلة.", "en": "Personal and nice. But forty cards make a long evening."},
             "fx": {"energy": -3, "rel": {"amira": 1}, "flags": {"invite_cards": True}, "check": {"invite": "done"},
                    "learn": [{"de": "der Briefkasten, -¨", "ar": "صندوق البريد", "en": "letterbox"}]},
             "show": {"energy": "−3"}},
            {"id": "board", "img": A + "CINE_02", "de": "Ein großer Aushang am Eingang und im Kellergang", "ar": "إعلان كبير عند المدخل وفي طرقة البدروم", "en": "A big notice at the entrance and in the cellar corridor",
             "x": {"de": "Schnell gemacht. Aber nicht jeder liest Aushänge.", "ar": "بيخلص بسرعة. بس مش كل الناس بتقرا الإعلانات.", "en": "Done quickly. But not everyone reads notices."},
             "fx": {"stress": 1, "flags": {"invite_board": True}, "check": {"invite": "done"},
                    "learn": [{"de": "der Aushang, -¨e", "ar": "الإعلان (المتعلق)", "en": "notice"}]},
             "show": {"stress": "+1"}},
            {"id": "door", "img": A + "ENV_04", "de": "An jeder Tür klingeln und persönlich einladen", "ar": "ترن على كل باب وتعزم بنفسك", "en": "Ring every doorbell and invite people in person",
             "x": {"de": "Mutig. Du lernst alle kennen – und hörst auch ein paar Neins.", "ar": "جريء. هتتعرف على الكل – وهتسمع كام «لأ» كمان.", "en": "Bold. You'll get to know everyone – and hear a few noes too."},
             "fx": {"stress": 2, "confidence": 2, "rel": {"neumann": 1}, "flags": {"invite_door": True}, "check": {"invite": "done"},
                    "learn": [{"de": "Darf ich Sie einladen?", "ar": "ممكن أعزم حضرتك؟", "en": "May I invite you?"}, {"de": "klingeln", "ar": "يرن الجرس", "en": "to ring the bell"}]},
             "show": {"stress": "+2", "confidence": "+2"}},
        ]},
        {"id": "pinning", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Bis Mitternacht schreibt ihr Karten. Amira malt auf jede eine kleine offene Tür. Lina verteilt sie in alle Briefkästen.", "لحد نص الليل بتكتبوا كروت. أميرة بترسم على كل واحد باب صغير مفتوح. ولينا بتوزّعهم في كل صناديق البريد.", "You write cards until midnight. Amira draws a small open door on each one. Lina puts them in all the letterboxes.", when={"invite_cards": True}),
            L("N", "Amira hängt den großen Aushang auf. Lina pinnt noch kleine Karten daneben – für die, die nur im Vorbeigehen schauen.", "أميرة بتعلّق الإعلان الكبير. ولينا بتدبّس جنبه كروت صغيرة – للي بيبصوا وهما معدّيين بس.", "Amira puts up the big notice. Lina pins small cards next to it – for those who only glance in passing.", when={"invite_board": True}),
            L("N", "Du klingelst an vierzig Türen. Zwölf Mal sagt jemand: «Gern, ich komme.» Ein alter Mann sagt nur: «Endlich.»", "بترن على أربعين باب. اتناشر مرة حد بيقول: «أكيد، هاجي.» وراجل كبير بيقول بس: «أخيرًا.»", "You ring at forty doors. Twelve times someone says: «Gladly, I'll come.» An old man just says: «At last.»", when={"invite_door": True}),
        ], "fx": {"learn": [{"de": "verteilen", "ar": "يوزّع", "en": "to distribute"}, {"de": "im Vorbeigehen", "ar": "وهو معدّي", "en": "in passing"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "ajar", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Spät am Abend. Die Tür von Raum null steht einen Spalt offen. Daneben hängt ein Zettel: «Offene Tür. Samstag. Alle sind willkommen.»", "بالليل متأخر. باب أوضة صفر موارب. وجنبه ورقة متعلقة: «باب مفتوح. السبت. الكل مرحّب بيه.»", "Late in the evening. The door of Room 0 stands ajar. Next to it hangs a note: «Open door. Saturday. Everyone is welcome.»"),
        ], "fx": {"learn": [{"de": "einen Spalt offen", "ar": "موارب", "en": "ajar"}]}},
        {"id": "hook", "scene": 4, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Ab jetzt hängt der Schlüssel hier, am Haken neben der Tür. Nicht mehr in einer Schublade. Wer ihn braucht, fragt.", "من هنا ورايح المفتاح هيتعلق هنا، في الشماعة اللي جنب الباب. مش في درج تاني. اللي محتاجه يسأل.", "From now on the key hangs here, on the hook next to the door. Not in a drawer any more. Whoever needs it, asks."),
        ], "fx": {"rel": {"neumann": 1}, "learn": [{"de": "ab jetzt", "ar": "من دلوقتي", "en": "from now on"}, {"de": "die Schublade, -n", "ar": "الدرج", "en": "drawer"}]}},
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CHAR_01", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Meine Nachricht für den Absender hängt immer noch an der Pinnwand. Vielleicht liest er sie nie. Vielleicht schon.", "رسالتي للراسل لسه متعلقة على لوحة الإعلانات. يمكن عمره ما يقراها. ويمكن يقراها.", "My message for the sender is still on the noticeboard. Maybe he'll never read it. Maybe he will."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "immer noch", "ar": "لسه", "en": "still"}]}},
        {"id": "dawn", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Am nächsten Morgen, im ersten Licht. Der Kellergang, die Pinnwand, die vielen Karten. Und zwischen ihnen: ein neuer Umschlag.", "تاني يوم الصبح، مع أول نور. طرقة البدروم، ولوحة الإعلانات، والكروت الكتير. وما بينهم: ظرف جديد.", "The next morning, in the first light. The cellar corridor, the noticeboard, all the cards. And between them: a new envelope."),
        ], "fx": {"learn": [{"de": "im ersten Licht", "ar": "مع أول نور", "en": "at first light"}]}},
        {"id": "reply", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Darin, in der bekannten Schrift: «Ich habe eure Nachricht gelesen. Danke, dass ihr nicht aufgegeben habt. Ich komme am Samstag – wenn ich darf.»", "جواه، بالخط اللي إنت عارفه: «قريت رسالتكم. شكرًا إنكم ماستسلمتوش. هاجي يوم السبت – لو مسموحلي.»", "Inside, in the familiar handwriting: «I've read your message. Thank you for not giving up. I'll come on Saturday – if I may.»"),
            L("N", "Darunter: «Jemand, der damals den Schlüssel zurückgegeben hat.»", "وتحت: «حد رجّع المفتاح زمان.»", "Below it: «Someone who gave the key back back then.»"),
        ], "fx": {"flags": {"hook_s07e01": True}, "inv": ["+sender_reply"], "clues": ["sender_replied"],
                  "learn": [{"de": "zurückgeben", "ar": "يرجّع", "en": "to give back"}, {"de": "wenn ich darf", "ar": "لو مسموحلي", "en": "if I may"}],
                  "journal": {"de": "Der unbekannte Absender hat geantwortet: Er kommt am Samstag zur offenen Tür – wenn er darf. Unterschrift: «Jemand, der damals den Schlüssel zurückgegeben hat.»", "ar": "الراسل المجهول رد: هييجي يوم السبت ليوم الباب المفتوح – لو مسموحله. الإمضا: «حد رجّع المفتاح زمان.»", "en": "The unknown sender has replied: they'll come to the open day on Saturday – if they may. Signed: «Someone who gave the key back back then.»"}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
