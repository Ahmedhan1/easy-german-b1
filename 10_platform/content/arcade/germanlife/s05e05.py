# BUILD YOUR GERMAN LIFE – Season 5, Episode 5 "The Missing Signature" (Die fehlende Unterschrift) – season finale
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s05e05/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 5 «The Paper Trail», finale; premise "Reconstruct why an agreement was never finalized"; focus
# "past narration, cause and effect"; season hook "Two groups misunderstood one sentence". Earlier canon kept: the
# agreement on Room 0 with the learning circle's line empty (S04E05), draft and planned opening (S05E01), the learning
# circle as a voluntary group (S05E02), no contact person and the open handover (S05E03), the missing membership list
# (S05E04), Sofia's café and its back room (S03E05), Lina, Herr Becker.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; Sofia did her
# homework in Room 0 as a girl; the sentence «Der Lernkreis übernimmt die Verantwortung für den Raum.» read by the
# building management as liability for damage and by the volunteers as tidying and locking up; fear of costs, so no
# signature, no handover, no opening; three next steps (a meeting of both sides – seeded: the management agrees at
# once; rewriting the sentence; first finding the membership list); a note «Ein Satz hat alles angehalten.».

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S05_E05_"
EP = {
    "id": "s05e05", "season": 5, "episode": 5, "cefr": "A2.2", "minutes": 15,
    "title": {"de": "Die fehlende Unterschrift", "ar": "الإمضا الناقص", "en": "The Missing Signature"},
    "season_title": {"de": "Die Papierspur", "ar": "أثر الورق", "en": "The Paper Trail"},
    "premise": {"de": "Herausfinden, warum die Vereinbarung nie unterschrieben wurde.", "ar": "تعرف ليه الاتفاقية عمرها ما اتمضت.", "en": "Finding out why the agreement was never signed."},
    "focus": {"de": "In der Vergangenheit erzählen, Ursache und Folge", "ar": "الحكي في الماضي، السبب والنتيجة", "en": "past narration, cause and effect"},
    "next": {"id": "s06e01", "de": "Der nächste Schritt", "ar": "الخطوة الجاية", "en": "The Next Step"},
    # used only if the player has no saved life yet (normally the life of S05E04 continues)
    "start": {"day": 100, "block": 0, "money": 62000, "energy": 62, "stress": 30, "confidence": 68, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the building management agrees to a meeting at once
    "events": [{"id": "quick_yes", "p": 0.5}],
    "focal": {"ENV_02": (50, 55)},
    "items": {
        "sender_note3": {"de": "Zettel: «Ein Satz hat alles angehalten.»", "ar": "ورقة: «جملة واحدة وقّفت كل حاجة.»", "en": "Note: «One sentence stopped everything.»", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "sofia", "img": A + "CHAR_04", "name": "Sofia Keller", "de": "War als Kind in Raum 0", "ar": "كانت في أوضة 0 وهي صغيرة", "en": "Was in Room 0 as a child"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Setzt die Geschichte zusammen", "ar": "بتجمّع الحكاية", "en": "Pieces the story together"},
    ],
    "checklist": [
        {"id": "facts", "de": "Die Papiere vergleichen", "ar": "تقارن الورق", "en": "Compare the papers"},
        {"id": "story", "de": "Sofia nach früher fragen", "ar": "تسأل صوفيا عن زمان", "en": "Ask Sofia about the past"},
        {"id": "plan", "de": "Den nächsten Schritt wählen", "ar": "تختار الخطوة الجاية", "en": "Choose the next step"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 28, "y": 40, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "cafe", "x": 62, "y": 42, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"},
        {"id": "river", "x": 50, "y": 78, "de": "Am Fluss", "ar": "عند النهر", "en": "By the river"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S05E05_SC01", "de": "Eine geschlossene Tür", "ar": "باب مقفول", "en": "A closed door"},
        {"id": "S05E05_SC02", "de": "Alle Papiere auf einem Tisch", "ar": "كل الورق على ترابيزة واحدة", "en": "All the papers on one table"},
        {"id": "S05E05_SC03", "de": "Sofia erinnert sich", "ar": "صوفيا بتفتكر", "en": "Sofia remembers"},
        {"id": "S05E05_SC04", "de": "Wie geht es weiter?", "ar": "هنكمّل إزاي؟", "en": "What next?"},
        {"id": "S05E05_SC05", "de": "Ein Satz, zwei Bedeutungen", "ar": "جملة واحدة، ومعنيين", "en": "One sentence, two meanings"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "door", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Morgens im Flur von Haus Morgen. Die blaugraue Tür des Gemeinschaftsraums ist zu. Warmes Licht fällt durch das Fenster darüber.", "الصبح في طرقة بيت مورجن. الباب الرمادي الأزرق بتاع أوضة السكان مقفول. نور دافي داخل من الشباك اللي فوقه.", "Morning in the corridor of House Morgen. The blue-grey door of the common room is shut. Warm light falls through the window above it."),
        ], "fx": {"learn": [{"de": "zu sein", "ar": "يكون مقفول", "en": "to be shut"}, {"de": "darüber", "ar": "فوقه", "en": "above it"}]}},
        {"id": "corridor", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Du hast alles in der Tasche: die Vereinbarung, die zwei Formulare, die Notiz zur Übergabe. Heute willst du verstehen, was damals passiert ist.", "معاك كل حاجة في الشنطة: الاتفاقية، والاستمارتين، وملاحظة التسليم. النهارده عايز تفهم إيه اللي حصل زمان.", "You have everything in your bag: the agreement, the two forms, the note on the handover. Today you want to understand what happened back then."),
        ], "fx": {"learn": [{"de": "Was ist passiert?", "ar": "إيه اللي حصل؟", "en": "What happened?"}, {"de": "damals", "ar": "زمان / وقتها", "en": "back then"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "table", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Im Café am Fluss, ein Tisch am Fenster, zwei Tassen. Lina breitet die Papiere aus. Was passt zusammen?", "في كافيه النهر، ترابيزة عند الشباك، وكوبايتين. لينا بتفرد الورق. إيه اللي بيكمّل بعضه؟", "In the café by the river, a table by the window, two cups. Lina spreads out the papers. What fits together?"),
        ], "spots": [
            {"id": "agreement", "x": 16, "y": 40, "w": 30, "h": 40, "de": "Die Vereinbarung", "ar": "الاتفاقية", "en": "The agreement", "insert": A + "PROP_01",
             "lines": [L("N", "Ein Satz ist unterstrichen: «Der Lernkreis übernimmt die Verantwortung für den Raum.» Darunter: die leere Linie.", "جملة متعلم تحتها: «حلقة التعليم بتتحمّل المسؤولية عن الأوضة.» وتحتها: الخط الفاضي.", "One sentence is underlined: «The learning circle takes responsibility for the room.» Below it: the empty line.")],
             "fx": {"clues": ["k_sentence"], "learn": [{"de": "unterstreichen", "ar": "يعلّم تحت (يحط خط تحت)", "en": "to underline"}, {"de": "die Verantwortung übernehmen", "ar": "يتحمّل المسؤولية", "en": "to take responsibility"}]}},
            {"id": "two", "x": 52, "y": 42, "w": 30, "h": 36, "de": "Die anderen Papiere", "ar": "باقي الورق", "en": "The other papers", "insert": A + "PROP_03",
             "lines": [L("N", "Eine Reihenfolge entsteht: März – Entwurf. Dann: keine Ansprechperson. Dann: keine Unterschrift. September – keine Eröffnung.", "بيطلع ترتيب: مارس – مسودة. بعدين: مفيش شخص مسؤول. بعدين: مفيش إمضا. سبتمبر – مفيش افتتاح.", "An order emerges: March – draft. Then: no contact person. Then: no signature. September – no opening.")],
             "fx": {"clues": ["k_timeline"], "learn": [{"de": "die Reihenfolge, -n", "ar": "الترتيب", "en": "order, sequence"}, {"de": "entstehen", "ar": "يتكوّن / يطلع", "en": "to emerge"}]}},
            {"id": "pen", "x": 70, "y": 74, "w": 22, "h": 18, "de": "Der Stift", "ar": "القلم", "en": "The pen",
             "insert": A + "PROP_04",
             "lines": [L("N", "Ein Stift liegt auf der leeren Seite. Jemand wollte unterschreiben – und hat es dann nicht getan.", "قلم محطوط على الصفحة الفاضية. حد كان عايز يمضي – وبعدين ماعملهاش.", "A pen lies on the empty page. Someone wanted to sign – and then didn't.")],
             "fx": {"clues": ["k_pen"], "learn": [{"de": "Er hat es nicht getan.", "ar": "ماعملهاش.", "en": "He didn't do it."}]}},
            {"id": "cups", "x": 30, "y": 70, "w": 20, "h": 20, "de": "Die Tassen", "ar": "الكوبايات", "en": "The cups",
             "lines": [L("N", "Sofia bringt zwei Tassen Tee und bleibt stehen. Ihr Blick bleibt an der Vereinbarung hängen.", "صوفيا بتجيب كوبايتين شاي وبتقف. عينها بتقف عند الاتفاقية.", "Sofia brings two cups of tea and stops. Her eyes stay on the agreement.")],
             "fx": {"clues": ["k_cups"], "learn": [{"de": "stehen bleiben", "ar": "يقف (يوقف مكانه)", "en": "to stop (standing)"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "reconstruct", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Diese Schrift kenne ich. Ich war damals zwölf. Ich habe in Raum null meine Hausaufgaben gemacht – dienstags und donnerstags.", "الخط ده أنا عارفاه. كان عندي اتناشر سنة ساعتها. كنت بعمل واجبي في أوضة صفر – التلات والخميس.", "I know this handwriting. I was twelve back then. I did my homework in Room 0 – on Tuesdays and Thursdays."),
        ], "fx": {"rel": {"sofia": 1}, "check": {"facts": "done"}, "learn": [{"de": "die Schrift", "ar": "الخط", "en": "handwriting"}, {"de": "Ich war zwölf.", "ar": "كان عندي اتناشر سنة.", "en": "I was twelve."}]}},
        {"id": "sofiatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "sofia", "amb": "street", "lines": [
            L("SOFIA", "Frag mich. Ich erinnere mich an vieles – aber nicht an alles.", "اسألني. أنا فاكرة حاجات كتير – بس مش كل حاجة.", "Ask me. I remember a lot – but not everything."),
        ], "opts": [
            O("why", "Warum hat der Lernkreis nicht unterschrieben?", "Weißt du, warum der Lernkreis damals nicht unterschrieben hat?",
              "ليه حلقة التعليم مامضتش؟", "Why didn't the learning circle sign?",
              reply=[L("SOFIA", "Ich glaube, weil sie Angst hatten. Angst vor Kosten. Die Erwachsenen haben oft über ein Wort gestritten: «Verantwortung».", "أعتقد علشان كانوا خايفين. خايفين من المصاريف. الكبار كانوا بيتخانقوا كتير على كلمة: «المسؤولية».", "I think because they were afraid. Afraid of costs. The adults often argued about one word: «responsibility».")],
              fx={"rel": {"sofia": 1}, "flags": {"asked_why": True}, "check": {"story": "done"},
                  "learn": [{"de": "weil sie Angst hatten", "ar": "علشان كانوا خايفين", "en": "because they were afraid"}, {"de": "streiten über", "ar": "يتخانق على", "en": "to argue about"}]}),
            O("when", "Wann hat das mit Raum null aufgehört?", "Wann genau hat das mit Raum null aufgehört?",
              "إمتى الموضوع بتاع أوضة صفر وقف؟", "When did it stop with Room 0?",
              reply=[L("SOFIA", "Im Herbst. Erst sollte im September die große Eröffnung sein. Dann kam keiner mehr mit dem Schlüssel. Und wir Kinder sind ins Zentrum gegangen.", "في الخريف. الأول كان المفروض الافتتاح الكبير في سبتمبر. بعدين محدش جه تاني بالمفتاح. وإحنا العيال روحنا المركز.", "In the autumn. First the big opening was supposed to be in September. Then nobody came with the key any more. And we children went to the centre.")],
              fx={"flags": {"asked_when": True}, "check": {"story": "done"},
                  "learn": [{"de": "aufhören", "ar": "يوقف / يخلص", "en": "to stop"}, {"de": "Dann kam keiner mehr.", "ar": "بعدين محدش جه تاني.", "en": "Then nobody came any more."}]}),
            O("ask", "Sagt man «hat unterschrieben» oder «unterschrieb»?", "Kurze Frage: Sagt man «hat unterschrieben» oder «unterschrieb»?",
              "بنقول «hat unterschrieben» ولا «unterschrieb»؟", "Do you say «hat unterschrieben» or «unterschrieb»?",
              reply=[L("SOFIA", "Beim Erzählen meistens Perfekt: «Er hat unterschrieben.» In Büchern und Briefen oft Präteritum: «Er unterschrieb.»", "وإحنا بنحكي غالبًا بالـPerfekt: «Er hat unterschrieben.» وفي الكتب والجوابات غالبًا Präteritum: «Er unterschrieb.»", "When telling a story, mostly the perfect: «Er hat unterschrieben.» In books and letters often the simple past: «Er unterschrieb.»")],
              fx={"learn": [{"de": "das Perfekt", "ar": "الماضي التام (في الكلام)", "en": "present perfect"}, {"de": "das Präteritum", "ar": "الماضي البسيط (في الكتابة)", "en": "simple past"}]}, keep=True),
        ]},
        {"id": "meaning", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("SOFIA", "Die Hausverwaltung hat «Verantwortung» so gemeint: Wenn etwas kaputtgeht, zahlt der Lernkreis.", "إدارة البيت كان قصدها بـ«المسؤولية»: لو حاجة اتكسرت، حلقة التعليم هي اللي تدفع.", "The building management meant «responsibility» like this: if something breaks, the learning circle pays."),
            L("LINA", "Und der Lernkreis hat verstanden: aufräumen, abschließen, Licht aus. Weil sie den Satz anders verstanden haben, hatten sie Angst. Deshalb hat niemand unterschrieben.", "وحلقة التعليم فهمت: ترتيب، وقفل، وتطفي النور. وعلشان فهموا الجملة غير كده، خافوا. وعلشان كده محدش مضى.", "And the learning circle understood: tidy up, lock up, lights off. Because they understood the sentence differently, they were afraid. That's why nobody signed."),
        ], "fx": {"clues": ["two_meanings"], "learn": [{"de": "deshalb", "ar": "علشان كده", "en": "that's why, therefore"}, {"de": "kaputtgehen", "ar": "يتكسر / يبوظ", "en": "to break"}, {"de": "anders verstehen", "ar": "يفهم غير كده", "en": "to understand differently"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_01", "amb": "street", "lines": [
            L("N", "Jetzt weißt du, warum es nie eine Unterschrift gab. Was ist der nächste Schritt?", "دلوقتي عرفت ليه عمره ما كان فيه إمضا. إيه الخطوة الجاية؟", "Now you know why there was never a signature. What's the next step?"),
        ], "opts": [
            {"id": "meeting", "img": A + "ENV_03", "de": "Beide Seiten an einen Tisch holen", "ar": "تجمع الطرفين على ترابيزة واحدة", "en": "Bring both sides to one table",
             "x": {"de": "Hausverwaltung und Nachbarn reden zusammen – diesmal mit klaren Wörtern.", "ar": "إدارة البيت والجيران يتكلموا مع بعض – المرة دي بكلام واضح.", "en": "Building management and neighbours talk together – this time in clear words."},
             "fx": {"confidence": 2, "flags": {"plan_meeting": True}, "check": {"plan": "done"},
                    "learn": [{"de": "an einen Tisch holen", "ar": "يجمعهم على ترابيزة واحدة", "en": "to bring together at one table"}]},
             "show": {"confidence": "+2"}},
            {"id": "rewrite", "img": A + "PROP_04", "de": "Den Satz neu schreiben – einfach und klar", "ar": "تكتب الجملة من جديد – بسيطة وواضحة", "en": "Rewrite the sentence – simple and clear",
             "x": {"de": "«Der Lernkreis schließt den Raum auf und ab und hält ihn sauber. Für Schäden haftet die Hausverwaltung.»", "ar": "«حلقة التعليم بتفتح الأوضة وتقفلها وتحافظ على نضافتها. وإدارة البيت مسؤولة عن الأضرار.»", "en": "«The learning circle unlocks and locks the room and keeps it clean. The building management is liable for damage.»"},
             "fx": {"rel": {"lina": 1}, "flags": {"plan_rewrite": True}, "check": {"plan": "done"},
                    "learn": [{"de": "haften für", "ar": "يكون مسؤول قانونيًا عن", "en": "to be liable for"}, {"de": "aufschließen / abschließen", "ar": "يفتح بالمفتاح / يقفل بالمفتاح", "en": "to unlock / to lock"}]}},
            {"id": "list", "img": A + "ENV_04", "de": "Zuerst die Mitgliederliste finden", "ar": "الأول تلاقي قايمة الأعضاء", "en": "First find the membership list",
             "x": {"de": "Wer war im Lernkreis? Ohne Namen kann niemand für die Gruppe sprechen.", "ar": "مين كان في حلقة التعليم؟ من غير أسامي محدش يقدر يتكلم باسم المجموعة.", "en": "Who was in the learning circle? Without names nobody can speak for the group."},
             "fx": {"stress": 2, "rel": {"sofia": 1}, "flags": {"plan_list": True}, "check": {"plan": "done"},
                    "learn": [{"de": "für die Gruppe sprechen", "ar": "يتكلم باسم المجموعة", "en": "to speak for the group"}]},
             "show": {"stress": "+2"}},
        ]},
        {"id": "next", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Du rufst Herrn Becker an. Eine Stunde später: «Die Hausverwaltung sagt Ja. Treffen nächsten Monat, im Gemeinschaftsraum.»", "بتتصل بهير بيكر. بعد ساعة: «إدارة البيت وافقت. اجتماع الشهر الجاي، في أوضة السكان.»", "You call Herr Becker. An hour later: «The building management says yes. Meeting next month, in the common room.»", when={"plan_meeting": True, "ev": "quick_yes"}),
            L("N", "Herr Becker sagt: «Die Hausverwaltung möchte die Bitte schriftlich. Mit Datum und Unterschrift.» Lina lacht: «Natürlich.»", "هير بيكر بيقول: «إدارة البيت عايزة الطلب مكتوب. بالتاريخ والإمضا.» لينا بتضحك: «طبعًا.»", "Herr Becker says: «The building management wants the request in writing. With date and signature.» Lina laughs: «Of course.»", when={"plan_meeting": True, "nev": "quick_yes"}),
            L("N", "Lina schreibt den Satz neu, Wort für Wort. Am Ende ist er kurz, klar – und niemand kann ihn falsch verstehen.", "لينا بتكتب الجملة من جديد، كلمة كلمة. في الآخر بقت قصيرة وواضحة – ومحدش يقدر يفهمها غلط.", "Lina rewrites the sentence, word by word. In the end it's short, clear – and nobody can misunderstand it.", when={"plan_rewrite": True}),
            L("N", "Sofia verspricht, alte Kartons im Café zu durchsuchen. «Vielleicht ist die Liste bei uns gelandet.»", "صوفيا بتوعد إنها تدوّر في الكراتين القديمة في الكافيه. «يمكن القايمة وصلت عندنا.»", "Sofia promises to search old boxes in the café. «Maybe the list ended up with us.»", when={"plan_list": True}),
            L("N", "Lina schaut lange auf die leere Linie. «Ein Satz. Zwei Gruppen. Zwei Bedeutungen.»", "لينا بتبص كتير على الخط الفاضي. «جملة واحدة. مجموعتين. ومعنيين.»", "Lina looks at the empty line for a long time. «One sentence. Two groups. Two meanings.»"),
        ], "fx_if": [
            {"when": {"plan_meeting": True, "ev": "quick_yes"}, "fx": {"rel": {"becker": 1}, "flags": {"meeting_set": True}}},
            {"when": {"plan_meeting": True, "nev": "quick_yes"}, "fx": {"stress": 2, "flags": {"meeting_written": True},
                                                                       "journal": {"de": "Die Hausverwaltung möchte die Bitte um ein Treffen schriftlich – mit Datum und Unterschrift. Wir schreiben sie zusammen.", "ar": "إدارة البيت عايزة طلب الاجتماع مكتوب – بالتاريخ والإمضا. هنكتبه مع بعض.", "en": "The building management wants the request for a meeting in writing – with date and signature. We'll write it together."}}},
        ], "fx": {"learn": [{"de": "schriftlich", "ar": "مكتوب / كتابةً", "en": "in writing"}, {"de": "die Bedeutung, -en", "ar": "المعنى", "en": "meaning"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Ach ja – das lag heute Morgen vor der Café-Tür. Mit deinem Namen darauf. Ohne Absender.", "آه صح – ده كان قدام باب الكافيه النهارده الصبح. عليه اسمك. ومن غير راسل.", "Oh yes – this was outside the café door this morning. With your name on it. No sender."),
            L("N", "Ein Umschlag, ein Schlüsselschild. Auf dem Zettel: «Ein Satz hat alles angehalten.»", "ظرف، وتاج مفتاح. وعلى الورقة: «جملة واحدة وقّفت كل حاجة.»", "An envelope, a key tag. On the note: «One sentence stopped everything.»"),
        ], "fx": {"inv": ["+sender_note3"], "learn": [{"de": "anhalten", "ar": "يوقّف", "en": "to stop, halt"}]}},
        {"id": "river", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("N", "Später, eine Bank am Fluss. Goldenes Licht. Lina setzt sich neben dich.", "بعدين، دكة عند النهر. نور دهبي. لينا بتقعد جنبك.", "Later, a bench by the river. Golden light. Lina sits down next to you."),
        ], "fx": {"learn": [{"de": "die Bank, -¨e", "ar": "الدكة", "en": "bench"}]}},
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CHAR_02", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Damals hat ein Wort alles gestoppt. Heute können wir es besser machen. Weil wir wissen, was passiert ist.", "زمان كلمة واحدة وقّفت كل حاجة. النهارده نقدر نعملها أحسن. علشان إحنا عارفين إيه اللي حصل.", "Back then one word stopped everything. Today we can do better. Because we know what happened."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "es besser machen", "ar": "يعملها أحسن", "en": "to do better"}]}},
        {"id": "sunset", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Die Sonne geht unter. Eine Saison voller Papiere ist zu Ende. Raum null wartet noch – aber jetzt kennst du seine Geschichte.", "الشمس بتغرب. موسم مليان ورق خلص. أوضة صفر لسه مستنية – بس دلوقتي إنت عارف حكايتها.", "The sun is setting. A season full of papers is over. Room 0 is still waiting – but now you know its story."),
        ], "fx": {"flags": {"hook_s05e05": True, "season5_done": True},
                  "learn": [{"de": "untergehen (Sonne)", "ar": "تغرب (الشمس)", "en": "to set (sun)"}],
                  "journal": {"de": "Warum die Unterschrift fehlt: Die Hausverwaltung meinte mit «Verantwortung» Haftung für Schäden, der Lernkreis meinte aufräumen und abschließen. Zwei Gruppen haben einen Satz verschieden verstanden – deshalb keine Unterschrift, keine Übergabe, keine Eröffnung.", "ar": "ليه الإمضا ناقص: إدارة البيت كان قصدها بـ«المسؤولية» تحمّل الأضرار، وحلقة التعليم كان قصدها الترتيب والقفل. مجموعتين فهموا جملة واحدة بشكلين مختلفين – وعلشان كده لا إمضا، ولا تسليم، ولا افتتاح.", "en": "Why the signature is missing: by «responsibility» the building management meant liability for damage, the learning circle meant tidying up and locking up. Two groups understood one sentence differently – that's why there was no signature, no handover, no opening."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_03"},
    ],
}
