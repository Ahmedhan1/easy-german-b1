# BUILD YOUR GERMAN LIFE – Season 7, Episode 3 "The Night Before" (Die Nacht davor)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s07e03/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 7 «Home Is a Verb», premise "Handle linked tasks before opening"; focus "prioritization, time
# expressions"; season hook "An earlier relationship helps find a missing object". Earlier canon kept: the old key with
# the tag «0» that the player has carried since S01E01 (Jonas saw it on the first day), the key on the hook by the door
# (S07E01), the open day on Saturday, Frau Neumann, Lina, Amira, Jonas.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; Friday evening's
# tasks (the light over the door, the tables in the storeroom, name cards, tea for forty); the key gone from the hook;
# three ways of handling it (search now, ask about a spare, finish the tasks first); the search (seeded: Amira finds
# the key under a chair, or only its broken ring); Jonas remembering the old key from the first day — it opens Room 0;
# Frau Neumann's new tag for it.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S07_E03_"
EP = {
    "id": "s07e03", "season": 7, "episode": 3, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Die Nacht davor", "ar": "الليلة اللي قبلها", "en": "The Night Before"},
    "season_title": {"de": "Zuhause ist ein Verb", "ar": "البيت فعل", "en": "Home Is a Verb"},
    "premise": {"de": "Viele Aufgaben, wenig Zeit – und plötzlich fehlt der Schlüssel.", "ar": "مهام كتير، ووقت قليل – وفجأة المفتاح مش موجود.", "en": "Many tasks, little time – and suddenly the key is missing."},
    "focus": {"de": "Prioritäten setzen, Zeitangaben", "ar": "ترتيب الأولويات، وتعبيرات الوقت", "en": "prioritization, time expressions"},
    "next": {"id": "s07e04", "de": "Der Raum wird lebendig", "ar": "الأوضة بتصحى", "en": "The Room Comes Alive"},
    # used only if the player has no saved life yet (normally the life of S07E02 continues)
    "start": {"day": 139, "block": 2, "money": 64000, "energy": 58, "stress": 34, "confidence": 76, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference", "flyer", "timeline", "old_invitation", "sender_reply", "volunteer_badge"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Amira finds the key under a chair the same night
    "events": [{"id": "key_found", "p": 0.5}],
    "focal": {"ENV_01": (50, 55)},
    "items": {
        "named_key": {"de": "Dein alter Schlüssel – jetzt mit dem Schild «Raum null»", "ar": "مفتاحك القديم – دلوقتي عليه تاج «أوضة صفر»", "en": "Your old key – now with the tag «Room 0»", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "jonas", "img": A + "CHAR_01", "name": "Jonas Richter", "de": "Hat dich am ersten Tag getroffen", "ar": "قابلك أول يوم", "en": "Met you on your first day"},
        {"id": "amira", "img": A + "CHAR_02", "name": "Amira Haddad", "de": "Sucht unter jedem Stuhl", "ar": "بتدوّر تحت كل كرسي", "en": "Searches under every chair"},
        {"id": "lina", "img": A + "CHAR_03", "name": "Lina Weber", "de": "Schreibt die Namensschilder", "ar": "بتكتب كروت الأسامي", "en": "Writes the name cards"},
        {"id": "neumann", "img": A + "CHAR_04", "name": "Frau Neumann", "de": "Vermisst den Schlüssel", "ar": "مش لاقية المفتاح", "en": "Misses the key"},
    ],
    "checklist": [
        {"id": "tasks", "de": "Die Aufgaben ansehen", "ar": "تبص على المهام", "en": "Look at the tasks"},
        {"id": "prioritise", "de": "Mit Jonas Prioritäten setzen", "ar": "ترتّب الأولويات مع يوناس", "en": "Set priorities with Jonas"},
        {"id": "key", "de": "Eine Lösung für den Schlüssel finden", "ar": "تلاقي حل للمفتاح", "en": "Find a solution for the key"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "room0", "x": 32, "y": 44, "de": "Raum null", "ar": "أوضة صفر", "en": "Room 0"},
        {"id": "storage", "x": 66, "y": 34, "de": "Lager", "ar": "المخزن", "en": "Storeroom"},
        {"id": "street", "x": 56, "y": 74, "de": "Straße vor dem Haus", "ar": "الشارع قدام البيت", "en": "Street outside the house"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S07E03_SC01", "de": "Freitagabend", "ar": "ليلة الجمعة", "en": "Friday evening"},
        {"id": "S07E03_SC02", "de": "Was ist noch zu tun?", "ar": "إيه اللي لسه فاضل؟", "en": "What still needs doing?"},
        {"id": "S07E03_SC03", "de": "Zuerst, danach, zum Schluss", "ar": "الأول، بعدين، وفي الآخر", "en": "First, then, finally"},
        {"id": "S07E03_SC04", "de": "Der leere Haken", "ar": "الشماعة الفاضية", "en": "The empty hook"},
        {"id": "S07E03_SC05", "de": "Ein Schlüssel vom ersten Tag", "ar": "مفتاح من أول يوم", "en": "A key from the first day"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "dusk", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Freitagabend. Die Fenster von Haus Morgen leuchten warm in der blauen Dämmerung. Morgen um fünfzehn Uhr öffnet Raum null die Tür.", "ليلة الجمعة. شبابيك بيت مورجن منوّرة دافية في الغروب الأزرق. بكرة الساعة تلاتة العصر أوضة صفر هتفتح بابها.", "Friday evening. The windows of House Morgen glow warm in the blue dusk. Tomorrow at three p.m. Room 0 opens its door."),
        ], "fx": {"learn": [{"de": "die Dämmerung", "ar": "الغروب / الشفق", "en": "dusk"}, {"de": "morgen um fünfzehn Uhr", "ar": "بكرة الساعة تلاتة العصر", "en": "tomorrow at three p.m."}]}},
        {"id": "street", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Du kommst direkt von der Schicht. Nasse Straße, die Straßenbahn fährt weg. Es ist schon nach acht.", "إنت جاي من الوردية على طول. الشارع مبلول، والترام بيمشي. الساعة عدّت تمانية.", "You come straight from your shift. Wet street, the tram pulls away. It's already past eight."),
        ], "fx": {"energy": -2, "learn": [{"de": "nach acht", "ar": "بعد تمانية", "en": "past eight"}, {"de": "direkt", "ar": "على طول", "en": "straight, directly"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "room", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "street", "need": 3, "lines": [
            L("N", "Raum null am Abend. Halb aufgestellte Stühle, warme Lampen, Zettel an der Tafel. Was ist noch zu tun?", "أوضة صفر بالليل. كراسي متظبطة نصها، ولمبات دافية، وورق على السبورة. إيه اللي لسه فاضل؟", "Room 0 in the evening. Half-arranged chairs, warm lamps, notes on the board. What still needs doing?"),
        ], "spots": [
            {"id": "cards", "x": 22, "y": 60, "w": 22, "h": 24, "de": "Leere Karten", "ar": "كروت فاضية", "en": "Blank cards", "insert": A + "PROP_03",
             "lines": [L("N", "Vierzig leere Namensschilder und ein Bleistift. Jemand muss sie bis morgen schreiben.", "أربعين كارت أسامي فاضيين وقلم رصاص. لازم حد يكتبهم لحد بكرة.", "Forty blank name cards and a pencil. Someone has to write them by tomorrow.")],
             "fx": {"clues": ["task_cards"], "check": {"tasks": "done"}, "learn": [{"de": "das Namensschild, -er", "ar": "كارت الاسم", "en": "name card"}, {"de": "bis morgen", "ar": "لحد بكرة", "en": "by tomorrow"}]}},
            {"id": "tools", "x": 50, "y": 70, "w": 22, "h": 22, "de": "Der Werkzeugkasten", "ar": "شنطة العدّة", "en": "The toolbox", "insert": A + "PROP_02",
             "lines": [L("N", "Jonas' Werkzeugkasten steht offen. Das Licht über der Tür geht nicht – ohne Licht sieht morgen keiner den Eingang.", "شنطة عدّة يوناس مفتوحة. النور اللي فوق الباب مش شغال – من غير نور محدش هيشوف المدخل بكرة.", "Jonas's toolbox stands open. The light over the door doesn't work – without light nobody will see the entrance tomorrow.")],
             "fx": {"clues": ["task_light"], "learn": [{"de": "der Werkzeugkasten, -¨", "ar": "شنطة العدّة", "en": "toolbox"}, {"de": "Das Licht geht nicht.", "ar": "النور مش شغال.", "en": "The light doesn't work."}]}},
            {"id": "kitchen", "x": 76, "y": 40, "w": 20, "h": 26, "de": "Die Teeküche", "ar": "ركن الشاي", "en": "The tea corner", "insert": A + "ENV_02",
             "lines": [L("N", "Ein Wasserkocher, Tassen, ein Tablett. Tee für vierzig Leute – das dauert.", "كاتل، وكوبايات، وصينية. شاي لأربعين واحد – ده هياخد وقت.", "A kettle, cups, a tray. Tea for forty people – that takes time.")],
             "fx": {"clues": ["task_tea"], "learn": [{"de": "Das dauert.", "ar": "ده هياخد وقت.", "en": "That takes time."}, {"de": "der Wasserkocher, -", "ar": "الكاتل", "en": "kettle"}]}},
            {"id": "board", "x": 40, "y": 18, "w": 26, "h": 24, "de": "Die Tafel", "ar": "السبورة", "en": "The board",
             "lines": [L("N", "Auf der Tafel: «Tische aus dem Lager holen!» Dreimal unterstrichen.", "على السبورة: «هاتوا الترابيزات من المخزن!» متعلّم تحتها تلات مرات.", "On the board: «Fetch the tables from the storeroom!» Underlined three times.")],
             "fx": {"learn": [{"de": "dreimal", "ar": "تلات مرات", "en": "three times"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Licht kaputt, Tische im Lager, Karten leer. Und es ist schon halb neun. Was machen wir zuerst?", "النور بايظ، والترابيزات في المخزن، والكروت فاضية. والساعة بقت تمانية ونص. نعمل إيه الأول؟", "Light broken, tables in the storeroom, cards empty. And it's already half past eight. What do we do first?"),
        ], "opts": [
            O("order", "Zuerst das Licht, danach die Tische, zum Schluss die Karten.", "Zuerst das Licht, danach die Tische und zum Schluss die Karten.",
              "الأول النور، بعدين الترابيزات، وفي الآخر الكروت.", "First the light, then the tables, finally the cards.",
              reply=[L("JONAS", "Sicherheit zuerst. Gefällt mir. Ich hole die Leiter.", "الأمان الأول. عجبتني. هجيب السلم.", "Safety first. I like it. I'll get the ladder.")],
              fx={"rel": {"jonas": 1}, "flags": {"order_set": True}, "check": {"prioritise": "done"},
                  "learn": [{"de": "zuerst – danach – zum Schluss", "ar": "الأول – بعدين – في الآخر", "en": "first – then – finally"}]}),
            O("split", "Wir teilen uns auf. Um zehn treffen wir uns hier.", "Wir teilen uns auf: Du machst das Licht, ich hole die Tische. Um zehn treffen wir uns hier.",
              "نقسم الشغل. ونتقابل هنا الساعة عشرة.", "Let's split up. We'll meet here at ten.",
              reply=[L("JONAS", "Deal. Um zehn. Nicht um Viertel nach.", "اتفقنا. الساعة عشرة. مش عشرة وربع.", "Deal. At ten. Not quarter past.")],
              fx={"rel": {"jonas": 1}, "confidence": 1, "flags": {"split_tasks": True}, "check": {"prioritise": "done"},
                  "learn": [{"de": "sich aufteilen", "ar": "يقسموا نفسهم / يتوزّعوا", "en": "to split up"}, {"de": "um Viertel nach zehn", "ar": "الساعة عشرة وربع", "en": "at quarter past ten"}]}),
            O("all", "Wir machen einfach alles gleichzeitig.", "Wir machen einfach alles gleichzeitig. Das geht schon.",
              "نعمل كل حاجة مع بعض في نفس الوقت.", "We'll just do everything at the same time.",
              reply=[L("JONAS", "Gleichzeitig heißt bei mir: nichts richtig. Aber okay …", "«في نفس الوقت» عندي معناها: ولا حاجة صح. بس ماشي …", "At the same time means, for me: nothing properly. But okay …")],
              fx={"stress": 2, "flags": {"all_at_once": True}, "check": {"prioritise": "done"},
                  "learn": [{"de": "gleichzeitig", "ar": "في نفس الوقت", "en": "at the same time"}]}),
            O("ask", "Was ist der Unterschied zwischen «um» und «bis»?", "Kurze Frage: Was ist der Unterschied zwischen «um zehn» und «bis zehn»?",
              "إيه الفرق بين «um» و«bis»؟", "What's the difference between «um» and «bis»?",
              reply=[L("JONAS", "«Um zehn» heißt: genau um zehn. «Bis zehn» heißt: spätestens um zehn – vorher ist auch gut.", "«um zehn» يعني: الساعة عشرة بالظبط. «bis zehn» يعني: بالكتير الساعة عشرة – قبلها كمان كويس.", "«Um zehn» means: at ten exactly. «Bis zehn» means: by ten at the latest – earlier is fine too.")],
              fx={"learn": [{"de": "spätestens", "ar": "بالكتير / آخره", "en": "at the latest"}, {"de": "um / bis", "ar": "الساعة / لحد", "en": "at / by, until"}]}, keep=True),
        ]},
        {"id": "tables", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Jonas trägt einen Klapptisch durch den Gang, Lina hält die Tür auf. «Vorsicht, die Kante!»", "يوناس شايل ترابيزة مطبّقة في الطرقة، ولينا ماسكة الباب. «حاسب، الطرف!»", "Jonas carries a folding table down the corridor, Lina holds the door open. «Careful, the edge!»"),
        ], "fx": {"learn": [{"de": "Vorsicht!", "ar": "حاسب!", "en": "Careful!"}, {"de": "die Tür aufhalten", "ar": "يمسك الباب", "en": "to hold the door open"}]}},
        {"id": "lina", "scene": 2, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Ich schreibe die Namensschilder. Bis halb elf bin ich fertig – spätestens.", "أنا هكتب كروت الأسامي. هخلّص لحد عشرة ونص – بالكتير.", "I'll write the name cards. I'll be done by half past ten – at the latest."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "halb elf", "ar": "عشرة ونص", "en": "half past ten"}, {"de": "fertig sein", "ar": "يخلّص", "en": "to be finished"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "hook", "scene": 3, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Wo ist der Schlüssel? Er hing doch am Haken! Heute Nachmittag war er noch da.", "فين المفتاح؟ ده كان متعلق في الشماعة! النهارده العصر كان لسه موجود.", "Where's the key? It was hanging on the hook! This afternoon it was still there."),
            L("N", "Der Haken neben der Tür ist leer. Ohne Schlüssel kann morgen niemand abschließen – und die Hausverwaltung will einen verschlossenen Raum.", "الشماعة اللي جنب الباب فاضية. من غير مفتاح محدش هيقدر يقفل بكرة – وإدارة البيت عايزة الأوضة مقفولة.", "The hook next to the door is empty. Without a key nobody can lock up tomorrow – and the building management wants a locked room."),
        ], "fx": {"stress": 2, "clues": ["key_missing"], "learn": [{"de": "Er hing am Haken.", "ar": "كان متعلق في الشماعة.", "en": "It was hanging on the hook."}, {"de": "abschließen", "ar": "يقفل بالمفتاح", "en": "to lock"}]}},
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_05", "amb": "street", "lines": [
            L("N", "Es ist zehn. Noch fünf Stunden Schlaf, wenn alles gut geht. Was machst du mit dem Schlüssel?", "الساعة عشرة. فاضل خمس ساعات نوم، لو كل حاجة مشيت كويس. هتعمل إيه في موضوع المفتاح؟", "It's ten. Five more hours of sleep, if all goes well. What do you do about the key?"),
        ], "opts": [
            {"id": "search", "img": A + "PROP_01", "de": "Jetzt suchen – alle zusammen, Stuhl für Stuhl", "ar": "تدوّروا دلوقتي – كلكم مع بعض، كرسي كرسي", "en": "Search now – everyone together, chair by chair",
             "x": {"de": "Der Schlüssel ist wichtiger als die Karten. Aber dann wird es sehr spät.", "ar": "المفتاح أهم من الكروت. بس كده الوقت هيتأخر أوي.", "en": "The key is more important than the cards. But then it gets very late."},
             "fx": {"energy": -3, "flags": {"search_now": True}, "check": {"key": "done"},
                    "learn": [{"de": "Stuhl für Stuhl", "ar": "كرسي كرسي", "en": "chair by chair"}, {"de": "wichtiger als", "ar": "أهم من", "en": "more important than"}]},
             "show": {"energy": "−3"}},
            {"id": "spare", "img": A + "PROP_04", "de": "Frau Neumann fragen: Gibt es einen Ersatzschlüssel?", "ar": "تسأل فراو نويمان: فيه مفتاح احتياطي؟", "en": "Ask Frau Neumann: is there a spare key?",
             "x": {"de": "Vielleicht hat die Hausverwaltung einen. Aber um zehn Uhr abends ruft man da nicht an.", "ar": "يمكن إدارة البيت معاها واحد. بس الساعة عشرة بالليل محدش بيتصل بيهم.", "en": "Maybe the building management has one. But you don't call them at ten in the evening."},
             "fx": {"rel": {"neumann": 1}, "flags": {"ask_spare": True}, "check": {"key": "done"},
                    "learn": [{"de": "der Ersatzschlüssel, -", "ar": "المفتاح الاحتياطي", "en": "spare key"}]}},
            {"id": "later", "img": A + "ENV_03", "de": "Erst die Aufgaben fertig machen, morgen früh suchen", "ar": "تخلّصوا المهام الأول، وتدوّروا بكرة الصبح", "en": "Finish the tasks first, search early tomorrow",
             "x": {"de": "Alles ist fertig, wenn die Gäste kommen. Aber eine Nacht mit einem leeren Haken.", "ar": "كل حاجة هتبقى جاهزة لما الضيوف ييجوا. بس ليلة كاملة والشماعة فاضية.", "en": "Everything is ready when the guests come. But a night with an empty hook."},
             "fx": {"stress": 2, "confidence": 1, "flags": {"search_later": True}, "check": {"key": "done"},
                    "learn": [{"de": "morgen früh", "ar": "بكرة الصبح", "en": "tomorrow morning"}]},
             "show": {"stress": "+2", "confidence": "+1"}},
        ]},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "found", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Ihr kriecht über den Boden. Nach einer halben Stunde ruft Amira: «Hier!» Unter dem letzten Stuhl liegt das Schild – mit dem Schlüssel.", "بتزحفوا على الأرض. بعد نص ساعة أميرة بتنادي: «هنا!» تحت آخر كرسي التاج موجود – ومعاه المفتاح.", "You crawl across the floor. After half an hour Amira calls: «Here!» Under the last chair lies the tag – with the key.", when={"search_now": True, "ev": "key_found"}),
            L("N", "Ihr kriecht über den Boden. Nach einer halben Stunde findet Amira unter einem Stuhl nur das Schild. Der Ring ist gebrochen. Der Schlüssel ist weg.", "بتزحفوا على الأرض. بعد نص ساعة أميرة بتلاقي تحت كرسي التاج بس. الحلقة مكسورة. والمفتاح مش موجود.", "You crawl across the floor. After half an hour Amira finds only the tag under a chair. The ring is broken. The key is gone.", when={"search_now": True, "nev": "key_found"}),
            L("N", "Frau Neumann telefoniert trotzdem. Niemand geht ran. Beim Aufräumen findet Amira unter einem Stuhl das Schild – mit dem Schlüssel.", "فراو نويمان بتتصل برضه. محدش بيرد. وهي بترتّب أميرة بتلاقي تحت كرسي التاج – ومعاه المفتاح.", "Frau Neumann phones anyway. Nobody answers. While tidying up, Amira finds the tag under a chair – with the key.", when={"ask_spare": True, "ev": "key_found"}),
            L("N", "Frau Neumann telefoniert trotzdem. Niemand geht ran. Beim Aufräumen findet Amira unter einem Stuhl nur das Schild. Der Ring ist gebrochen.", "فراو نويمان بتتصل برضه. محدش بيرد. وهي بترتّب أميرة بتلاقي تحت كرسي التاج بس. الحلقة مكسورة.", "Frau Neumann phones anyway. Nobody answers. While tidying up, Amira finds only the tag under a chair. The ring is broken.", when={"ask_spare": True, "nev": "key_found"}),
            L("N", "Um elf ist alles fertig. Beim Stühlerücken ruft Amira: «Hier!» Unter einem Stuhl: das Schild – mit dem Schlüssel.", "الساعة حداشر كل حاجة جاهزة. وهي بتزق الكراسي أميرة بتنادي: «هنا!» تحت كرسي: التاج – ومعاه المفتاح.", "At eleven everything is done. While moving the chairs Amira calls: «Here!» Under a chair: the tag – with the key.", when={"search_later": True, "ev": "key_found"}),
            L("N", "Um elf ist alles fertig. Beim Stühlerücken findet Amira unter einem Stuhl nur das Schild. Der Ring ist gebrochen.", "الساعة حداشر كل حاجة جاهزة. وهي بتزق الكراسي أميرة بتلاقي تحت كرسي التاج بس. الحلقة مكسورة.", "At eleven everything is done. While moving the chairs Amira finds only the tag under a chair. The ring is broken.", when={"search_later": True, "nev": "key_found"}),
        ], "fx_if": [
            {"when": {"ev": "key_found"}, "fx": {"stress": -2, "flags": {"key_found": True}}},
            {"when": {"nev": "key_found"}, "fx": {"flags": {"key_lost": True},
                                                 "journal": {"de": "Der Schlüssel vom Haken ist weg – nur das Schild lag unter einem Stuhl, der Ring war gebrochen.", "ar": "مفتاح الشماعة ضاع – بس التاج كان تحت كرسي، والحلقة مكسورة.", "en": "The key from the hook is gone – only the tag was under a chair, the ring was broken."}}},
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "kriechen", "ar": "يزحف", "en": "to crawl"}, {"de": "nach einer halben Stunde", "ar": "بعد نص ساعة", "en": "after half an hour"}]}},
        {"id": "amira", "scene": 4, "kind": "shot", "img": A + "CHAR_02", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Gut, dass wir ihn haben. Aber ein Schlüssel ist zu wenig für einen Raum, der allen gehört.", "كويس إنه معانا. بس مفتاح واحد قليل على أوضة بتاعة الكل.", "Good that we have it. But one key is too few for a room that belongs to everyone.", when={"ev": "key_found"}),
            L("AMIRA", "Ein Schild ohne Schlüssel. Und morgen um drei stehen vierzig Leute vor der Tür.", "تاج من غير مفتاح. وبكرة الساعة تلاتة أربعين واحد هيبقوا واقفين قدام الباب.", "A tag without a key. And tomorrow at three, forty people will be standing at the door.", when={"nev": "key_found"}),
        ], "fx": {"learn": [{"de": "zu wenig", "ar": "قليل (مش كفاية)", "en": "too few, not enough"}]}},
        {"id": "oldkey", "scene": 4, "kind": "shot", "img": A + "CHAR_01", "cam": "push", "amb": "street", "lines": [
            L("JONAS", "Warte mal. Dein alter Schlüssel. Der mit der Null. Den hattest du schon am ersten Tag – ich war dabei, weißt du noch?", "استنى. مفتاحك القديم. اللي عليه صفر. ده كان معاك من أول يوم – أنا كنت موجود، فاكر؟", "Wait. Your old key. The one with the zero. You had it on your very first day – I was there, remember?"),
            L("N", "Du holst ihn aus der Tasche. Er passt ins Schloss. Er dreht sich. Seit deinem ersten Tag trägst du den Schlüssel zu Raum null.", "بتطلّعه من جيبك. بيدخل في الكالون. وبيلف. من أول يوم ليك وإنت شايل مفتاح أوضة صفر.", "You take it out of your pocket. It fits the lock. It turns. Since your first day you've been carrying the key to Room 0."),
        ], "fx": {"rel": {"jonas": 1}, "clues": ["old_key_fits"], "learn": [{"de": "Weißt du noch?", "ar": "فاكر؟", "en": "Do you remember?"}, {"de": "passen", "ar": "ييجي مظبوط / يناسب", "en": "to fit"}]}},
        {"id": "tag", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Frau Neumann gibt Lina ein neues, leeres Schild.", "فراو نويمان بتدّي لينا تاج جديد فاضي.", "Frau Neumann gives Lina a new, blank tag."),
            L("NEUMANN", "Schreib „Raum null“ darauf – für den alten Schlüssel. Und ab jetzt bekommt jeder Schlüssel einen festen Platz.", "اكتبي عليه „أوضة صفر“ – علشان المفتاح القديم. ومن دلوقتي كل مفتاح ليه مكان ثابت.", "Write “Room 0” on it – for the old key. And from now on every key gets a fixed place."),
        ], "fx": {"rel": {"neumann": 1}, "inv": ["+named_key"], "learn": [{"de": "ein fester Platz", "ar": "مكان ثابت", "en": "a fixed place"}]}},
        {"id": "lamp", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Kurz nach Mitternacht. Eine Lampe brennt noch über den leeren Stühlen. Morgen wird dieser Raum voll sein.", "بعد نص الليل بشوية. لمبة واحدة لسه منوّرة فوق الكراسي الفاضية. بكرة الأوضة دي هتبقى مليانة.", "Shortly after midnight. One lamp is still on above the empty chairs. Tomorrow this room will be full."),
        ], "fx": {"flags": {"hook_s07e03": True},
                  "learn": [{"de": "kurz nach Mitternacht", "ar": "بعد نص الليل بشوية", "en": "shortly after midnight"}],
                  "journal": {"de": "Der Schlüssel vom Haken war weg. Jonas hat sich erinnert: Mein alter Schlüssel mit der Null – den habe ich seit dem ersten Tag – öffnet Raum null.", "ar": "مفتاح الشماعة كان ضايع. يوناس افتكر: مفتاحي القديم اللي عليه صفر – اللي معايا من أول يوم – بيفتح أوضة صفر.", "en": "The key from the hook was gone. Jonas remembered: my old key with the zero – I've had it since the first day – opens Room 0."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_03"},
    ],
}
