# BUILD YOUR GERMAN LIFE – Season 7, Episode 5 "A Place to Begin Again" (Ein Ort zum Neuanfangen) – season finale
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s07e05/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 7 «Home Is a Verb», season hook "Community needs shape the final plan"; finale continuity
# sheet: a bright Monday morning, chairs in a circle, Lina, Frau Neumann and Herr Becker at the table with a folder, the
# key ring handed from Frau Neumann to Lina, Lina, Jonas and Amira planning together, Sofia's café empty in the early
# morning, the riverside path, the open door. The sender is never shown in a picture (envelope motif only).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the use agreement
# from the property management (one year, free, on condition of a fixed weekly plan and a responsible person); Frau
# Neumann handing the keys to Lina; the weekly plan shaped by the wish cards (homework help on Tuesdays with Daniel, a
# language café, or something every day); a mother from the third floor signing up her son (seeded); an epilogue on
# the riverside that looks back on the player's earlier choices (path, the quick certificate, plan B, the lost or found
# key, how Daniel was received). This is the last episode for now: no "next".

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S07_E05_"
EP = {
    "id": "s07e05", "season": 7, "episode": 5, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Ein Ort zum Neuanfangen", "ar": "مكان لبداية جديدة", "en": "A Place to Begin Again"},
    "season_title": {"de": "Zuhause ist ein Verb", "ar": "البيت فعل", "en": "Home Is a Verb"},
    "premise": {"de": "Der Morgen danach: Raum null bekommt einen Plan, eine Verantwortliche und eine Zukunft.", "ar": "الصبح اللي بعده: أوضة صفر بياخد خطة، ومسؤولة، ومستقبل.", "en": "The morning after: Room 0 gets a plan, a person in charge and a future."},
    "focus": {"de": "Pläne machen, danken, zurückblicken", "ar": "تعمل خطط، تشكر، وتبص ورا", "en": "making plans, thanking, looking back"},
    # used only if the player has no saved life yet (normally the life of S07E04 continues)
    "start": {"day": 142, "block": 1, "money": 62500, "energy": 52, "stress": 33, "confidence": 77, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference", "flyer", "timeline", "old_invitation", "sender_reply", "volunteer_badge", "named_key", "wish_cards"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): a mother from the third floor is already waiting to sign up her son
    "events": [{"id": "first_signup", "p": 0.5}],
    "focal": {"ENV_05": (50, 55)},
    "items": {
        "room_agreement": {"de": "Die Vereinbarung: Raum null ein Jahr lang für alle, kostenlos", "ar": "الاتفاق: أوضة صفر سنة كاملة للكل، ببلاش", "en": "The agreement: Room 0 for everyone for a year, free of charge", "img": A + "PROP_03"},
        "weekly_plan": {"de": "Der erste Wochenplan für Raum null", "ar": "أول جدول أسبوعي لأوضة صفر", "en": "The first weekly plan for Room 0", "img": A + "UI_02"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Bekommt die Schlüssel", "ar": "بتستلم المفاتيح", "en": "Receives the keys"},
        {"id": "neumann", "img": A + "CHAR_02", "name": "Frau Neumann", "de": "Gibt die Schlüssel ab", "ar": "بتسلّم المفاتيح", "en": "Hands over the keys"},
        {"id": "becker", "img": A + "CHAR_03", "name": "Herr Becker", "de": "Bringt die Vereinbarung", "ar": "جايب الاتفاق", "en": "Brings the agreement"},
        {"id": "jonas", "img": A + "CHAR_04", "name": "Jonas Richter", "de": "Plant mit", "ar": "بيخطط معاكم", "en": "Plans with you"},
    ],
    "checklist": [
        {"id": "read", "de": "Die Wunschkarten lesen", "ar": "تقرا كروت الأمنيات", "en": "Read the wish cards"},
        {"id": "keys", "de": "Mit Frau Neumann sprechen", "ar": "تتكلم مع فراو نويمان", "en": "Talk to Frau Neumann"},
        {"id": "plan", "de": "Den Wochenplan machen", "ar": "تعمل الجدول الأسبوعي", "en": "Make the weekly plan"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "room0", "x": 38, "y": 44, "de": "Raum null", "ar": "أوضة صفر", "en": "Room 0"},
        {"id": "cafe", "x": 66, "y": 34, "de": "Sofias Café", "ar": "كافيه صوفيا", "en": "Sofia's café"},
        {"id": "river", "x": 54, "y": 74, "de": "Am Fluss", "ar": "على النهر", "en": "By the river"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S07E05_SC01", "de": "Montagmorgen", "ar": "صباح الاتنين", "en": "Monday morning"},
        {"id": "S07E05_SC02", "de": "Was übrig bleibt", "ar": "اللي فاضل", "en": "What is left"},
        {"id": "S07E05_SC03", "de": "Papiere und Schlüssel", "ar": "ورق ومفاتيح", "en": "Papers and keys"},
        {"id": "S07E05_SC04", "de": "Der Wochenplan", "ar": "الجدول الأسبوعي", "en": "The weekly plan"},
        {"id": "S07E05_SC05", "de": "Ein Ort zum Neuanfangen", "ar": "مكان لبداية جديدة", "en": "A place to begin again"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "sunrise", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Montag, kurz nach sieben. Die Sonne geht auf. In Raum null stehen die Stühle noch im Kreis, genau wie am Samstag.", "الاتنين، بعد سبعة بشوية. الشمس بتطلع. في أوضة صفر الكراسي لسه في دايرة، زي يوم السبت بالظبط.", "Monday, shortly after seven. The sun is rising. In Room 0 the chairs are still in a circle, just like on Saturday."),
        ], "fx": {"learn": [{"de": "Die Sonne geht auf.", "ar": "الشمس بتطلع.", "en": "The sun is rising."}, {"de": "genau wie", "ar": "زي … بالظبط", "en": "just like"}]}},
        {"id": "entrance", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Vor dem Haus lehnt ein Fahrrad an der Wand. Die Tür zu Raum null ist schon offen. Jemand war früher da als du.", "قدام البيت فيه عجلة سنداها على الحيطة. باب أوضة صفر مفتوح خلاص. فيه حد جه قبلك.", "In front of the house a bicycle leans against the wall. The door to Room 0 is already open. Someone was here before you."),
            L("N", "Auf der Treppe wartet eine Frau aus dem dritten Stock. Sie fragt: «Mein Sohn braucht Hilfe in Mathe. Darf er am Dienstag kommen?»", "على السلم فيه ست من الدور التالت مستنية. بتسأل: «ابني محتاج مساعدة في الرياضة. ينفع ييجي يوم التلات؟»", "On the steps a woman from the third floor is waiting. She asks: «My son needs help with maths. May he come on Tuesday?»", when={"ev": "first_signup"}),
            L("DU", "Natürlich. Er ist herzlich willkommen.", "طبعًا. أهلًا بيه في أي وقت.", "Of course. He's very welcome.", when={"ev": "first_signup"}),
        ], "fx_if": [
            {"when": {"ev": "first_signup"}, "fx": {"confidence": 1, "flags": {"first_student": True}}},
        ], "fx": {"learn": [{"de": "früher da sein als", "ar": "ييجي قبل", "en": "to be there earlier than"}, {"de": "Er ist herzlich willkommen.", "ar": "أهلًا بيه.", "en": "He's very welcome."}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "room", "scene": 1, "kind": "explore", "img": A + "ENV_05", "amb": "street", "need": 3, "lines": [
            L("N", "Der Raum ist still. Becher in der Spüle, Karten an der Pinnwand, auf dem Tisch ein Umschlag. Sieh dich um.", "الأوضة هادية. مجّات في الحوض، وكروت على لوحة الإعلانات، وعلى الترابيزة ظرف. بص حواليك.", "The room is quiet. Mugs in the sink, cards on the noticeboard, an envelope on the table. Look around."),
        ], "spots": [
            {"id": "board", "x": 40, "y": 20, "w": 26, "h": 26, "de": "Die Wunschkarten", "ar": "كروت الأمنيات", "en": "The wish cards", "insert": A + "UI_01",
             "lines": [L("N", "Amira hat die Karten schon sortiert: drei Farben, drei Wünsche. Hausaufgaben, Deutsch üben, einfach reden. Fast niemand wünscht sich etwas Großes.", "أميرة رتّبت الكروت خلاص: تلات ألوان، تلات أمنيات. واجبات، تدريب على الألماني، ودردشة وبس. تقريبًا محدش طالب حاجة كبيرة.", "Amira has already sorted the cards: three colours, three wishes. Homework, practising German, just talking. Hardly anyone wishes for anything big.")],
             "fx": {"clues": ["wishes_sorted"], "check": {"read": "done"}, "learn": [{"de": "sortieren", "ar": "يرتّب / يفرز", "en": "to sort"}, {"de": "etwas Großes", "ar": "حاجة كبيرة", "en": "something big"}]}},
            {"id": "envelope", "x": 56, "y": 62, "w": 22, "h": 22, "de": "Der Umschlag", "ar": "الظرف", "en": "The envelope", "insert": A + "PROP_01",
             "lines": [L("N", "Diesmal steht ein Name darauf: Daniel. Drinnen nur zwei Sätze: «Danke, dass ich zurückkommen durfte. Am Dienstag um drei bin ich da.»", "المرة دي عليه اسم: دانيال. وجوه جملتين بس: «شكرًا إني قدرت أرجع. يوم التلات الساعة تلاتة هكون موجود.»", "This time there's a name on it: Daniel. Inside, just two sentences: «Thank you for letting me come back. I'll be there on Tuesday at three.»")],
             "fx": {"clues": ["daniel_tuesday"], "learn": [{"de": "zurückkommen dürfen", "ar": "يقدر يرجع / مسموح له يرجع", "en": "to be allowed to come back"}]}},
            {"id": "folder", "x": 22, "y": 58, "w": 22, "h": 24, "de": "Das Blatt mit dem Band", "ar": "الورقة اللي عليها شريطة", "en": "The sheet with the ribbon", "insert": A + "PROP_03",
             "lines": [L("N", "Ein Blatt mit einem Band darum. Herr Becker hat einen Zettel daraufgelegt: «Nicht öffnen. Ich erkläre es um acht.»", "ورقة متلفوف عليها شريطة. هير بيكر حاطط عليها ورقة صغيرة: «ماتفتحوهاش. هشرح الساعة تمانية.»", "A sheet with a ribbon around it. Herr Becker has put a note on it: «Don't open. I'll explain at eight.»")],
             "fx": {"clues": ["becker_paper"], "learn": [{"de": "Nicht öffnen.", "ar": "ماتفتحش.", "en": "Don't open."}]}},
            {"id": "plant", "x": 76, "y": 34, "w": 18, "h": 24, "de": "Die Pflanze", "ar": "الزرعة", "en": "The plant", "insert": A + "PROP_04",
             "lines": [L("N", "Auf der Fensterbank steht eine kleine Pflanze. Daneben eine Karte von Amira: «Wer zuerst kommt, gießt.» Du gießt.", "على الشباك فيه زرعة صغيرة. وجنبها كارت من أميرة: «اللي ييجي الأول يسقي.» بتسقيها.", "On the windowsill there's a small plant. Next to it a card from Amira: «Whoever comes first, waters.» You water it.")],
             "fx": {"clues": ["plant_rule"], "energy": 1, "learn": [{"de": "gießen", "ar": "يسقي (الزرع)", "en": "to water (plants)"}, {"de": "Wer zuerst kommt, …", "ar": "اللي ييجي الأول …", "en": "Whoever comes first …"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "becker", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Um acht sitzen Lina, Frau Neumann und Herr Becker am Tisch. Herr Becker öffnet das Band.", "الساعة تمانية لينا وفراو نويمان وهير بيكر قاعدين على الترابيزة. هير بيكر بيفك الشريطة.", "At eight Lina, Frau Neumann and Herr Becker are sitting at the table. Herr Becker undoes the ribbon."),
            L("BECKER", "Ich war am Freitag bei Herrn Albers von der Hausverwaltung. Raum null darf ein Jahr lang ein Raum für alle sein. Kostenlos. Unter zwei Bedingungen: ein fester Wochenplan und eine Person, die verantwortlich ist.", "أنا كنت يوم الجمعة عند هير ألبرس في إدارة العمارة. أوضة صفر ينفع تبقى أوضة للكل لمدة سنة. ببلاش. بشرطين: جدول أسبوعي ثابت، وشخص واحد يبقى مسؤول.", "On Friday I saw Herr Albers at the property management. Room 0 may be a room for everyone for a year. Free of charge. On two conditions: a fixed weekly plan and one person who is responsible."),
        ], "fx": {"inv": ["+room_agreement"], "clues": ["room_approved"], "learn": [{"de": "die Hausverwaltung", "ar": "إدارة العمارة", "en": "property management"}, {"de": "unter zwei Bedingungen", "ar": "بشرطين", "en": "on two conditions"}, {"de": "verantwortlich sein", "ar": "يكون مسؤول", "en": "to be responsible"}]}},
        {"id": "beckerface", "scene": 2, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("BECKER", "Und ganz ehrlich: Als wir uns kennengelernt haben, hätte ich das nicht gedacht. Sie haben nicht aufgegeben. Das sieht man selten.", "وبصراحة: لما اتعرفنا على بعض، ماكنتش متخيل ده. إنت ماستسلمتش. وده نادر.", "And to be honest: when we met, I wouldn't have thought this possible. You didn't give up. You don't see that often."),
        ], "fx": {"rel": {"becker": 1}, "confidence": 1, "learn": [{"de": "ganz ehrlich", "ar": "بصراحة", "en": "to be honest"}, {"de": "aufgeben", "ar": "يستسلم", "en": "to give up"}]}},
        {"id": "neumanntalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "neumann", "amb": "street", "lines": [
            L("NEUMANN", "Dann brauchen wir eine verantwortliche Person. Ich habe diese Schlüssel lange genug getragen. Ich möchte sie abgeben – an Lina. Was meinst du?", "يبقى محتاجين شخص مسؤول. أنا شلت المفاتيح دي كفاية. عايزة أسلّمها – للينا. إيه رأيك؟", "Then we need a responsible person. I've carried these keys long enough. I'd like to hand them over – to Lina. What do you think?"),
        ], "opts": [
            O("lina", "Lina ist die Richtige. Sie hat von Anfang an an Raum null geglaubt.", "Ich finde, Lina ist genau die Richtige. Sie hat von Anfang an an Raum null geglaubt.",
              "لينا هي الصح. هي آمنت بأوضة صفر من الأول.", "Lina is the right person. She believed in Room 0 from the start.",
              reply=[L("NEUMANN", "Das finde ich auch. Und du hast ihr gezeigt, dass man nicht allein glauben muss.", "وأنا كمان شايفة كده. وإنت وريتها إن الواحد مش لازم يآمن لوحده.", "I think so too. And you showed her that you don't have to believe on your own.")],
              fx={"rel": {"neumann": 1, "lina": 1}, "flags": {"chose_lina": True}, "check": {"keys": "done"},
                  "learn": [{"de": "der/die Richtige", "ar": "الشخص الصح", "en": "the right person"}, {"de": "an etwas glauben", "ar": "يآمن بحاجة", "en": "to believe in something"}]}),
            O("thank", "Danke für alles, Frau Neumann. Ohne Sie gäbe es Raum null nicht mehr.", "Bevor Sie das tun: Danke für alles, Frau Neumann. Ohne Sie gäbe es Raum null heute nicht mehr.",
              "شكرًا على كل حاجة يا فراو نويمان. من غيرك أوضة صفر ماكانتش هتبقى موجودة.", "Thank you for everything, Frau Neumann. Without you, Room 0 wouldn't exist any more.",
              reply=[L("NEUMANN", "Ach, Kind. Ich habe nur aufgepasst, dass niemand die Tür zumauert. Aufgemacht habt ihr sie.", "يا حبيبي. أنا بس خدت بالي إن محدش يسد الباب بالطوب. إنتوا اللي فتحتوه.", "Oh, my dear. I only made sure nobody bricked the door up. You were the ones who opened it.")],
              fx={"rel": {"neumann": 2}, "flags": {"thanked_neumann": True}, "check": {"keys": "done"},
                  "learn": [{"de": "Danke für alles.", "ar": "شكرًا على كل حاجة.", "en": "Thank you for everything."}, {"de": "Ohne Sie gäbe es … nicht.", "ar": "من غيرك ماكانش هيبقى فيه …", "en": "Without you there would be no …"}]}),
            O("stay", "Bleiben Sie trotzdem dabei – wenigstens einmal im Monat?", "Das ist eine gute Idee. Aber bleiben Sie bitte dabei – wenigstens einmal im Monat?",
              "تمام، بس خليكي معانا – على الأقل مرة في الشهر؟", "Stay involved anyway – at least once a month?",
              reply=[L("NEUMANN", "Einmal im Monat? Abgemacht. Aber nur zum Kaffeetrinken. Die Arbeit macht ab jetzt Lina.", "مرة في الشهر؟ اتفقنا. بس علشان أشرب قهوة وبس. الشغل من دلوقتي على لينا.", "Once a month? It's a deal. But only for coffee. From now on Lina does the work.")],
              fx={"rel": {"neumann": 1}, "flags": {"neumann_stays": True}, "check": {"keys": "done"},
                  "learn": [{"de": "wenigstens", "ar": "على الأقل", "en": "at least"}, {"de": "Abgemacht.", "ar": "اتفقنا.", "en": "It's a deal."}]}),
            O("meaning", "Was heißt «abgeben» hier genau?", "Entschuldigung, was heißt «abgeben» hier genau? Hören Sie auf?",
              "يعني إيه «abgeben» هنا بالظبط؟", "What exactly does «abgeben» mean here?",
              reply=[L("NEUMANN", "Abgeben heißt: Ich gebe etwas einer anderen Person. Ich höre nicht auf zu kommen. Ich trage nur nicht mehr die Verantwortung.", "abgeben يعني: بدّي حاجة لحد تاني. مش هبطّل آجي. بس مش هبقى أنا المسؤولة.", "«Abgeben» means: I give something to another person. I'm not stopping coming. I just won't carry the responsibility any more.")],
              fx={"learn": [{"de": "abgeben", "ar": "يسلّم / يدّي لحد تاني", "en": "to hand over"}, {"de": "die Verantwortung tragen", "ar": "يشيل المسؤولية", "en": "to carry the responsibility"}]}, keep=True),
        ]},
        {"id": "handover", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Frau Neumann legt den Schlüsselbund in Linas Hand. Lina sieht ihn lange an.", "فراو نويمان بتحط سلسلة المفاتيح في إيد لينا. لينا بتبصلها كتير.", "Frau Neumann places the key ring in Lina's hand. Lina looks at it for a long time."),
            L("LINA", "Ich passe gut darauf auf. Versprochen. Und der Schlüssel hängt weiter am Haken – für alle.", "هاخد بالي منها كويس. وعد. والمفتاح هيفضل متعلق على الشماعة – للكل.", "I'll take good care of it. I promise. And the key stays on the hook – for everyone."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "auf etwas aufpassen", "ar": "ياخد باله من حاجة", "en": "to look after something"}, {"de": "Versprochen.", "ar": "وعد.", "en": "I promise."}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_01", "amb": "street", "lines": [
            L("N", "Jetzt fehlt nur noch der Wochenplan. Die Wunschkarten liegen auf dem Tisch. Was kommt zuerst?", "دلوقتي ناقص الجدول الأسبوعي بس. كروت الأمنيات على الترابيزة. إيه اللي ييجي الأول؟", "Now only the weekly plan is missing. The wish cards are on the table. What comes first?"),
        ], "opts": [
            {"id": "homework", "img": A + "PROP_01", "de": "Dienstags Hausaufgabenhilfe mit Daniel – das wünschen sich die meisten", "ar": "مساعدة في الواجبات كل تلات مع دانيال – ده اللي أغلب الناس عايزاه", "en": "Homework help on Tuesdays with Daniel – that's what most people want",
             "x": {"de": "Genau das, was die Karten sagen. Aber du hilfst jeden Dienstag mit.", "ar": "ده بالظبط اللي الكروت بتقوله. بس هتساعد كل تلات إنت كمان.", "en": "Exactly what the cards say. But you'll help every Tuesday too."},
             "fx": {"energy": -2, "rel": {"daniel": 1}, "flags": {"plan_homework": True}, "check": {"plan": "done"},
                    "learn": [{"de": "die Hausaufgabenhilfe", "ar": "المساعدة في الواجبات", "en": "homework help"}, {"de": "die meisten", "ar": "أغلب الناس", "en": "most people"}]},
             "show": {"energy": "−2"}},
            {"id": "cafe", "img": A + "ENV_03", "de": "Donnerstags ein Sprachcafé – Deutsch üben und einfach reden, mit Tee von Sofia", "ar": "قهوة لغة كل خميس – تدريب على الألماني ودردشة، بشاي من صوفيا", "en": "A language café on Thursdays – practise German and just talk, with tea from Sofia",
             "x": {"de": "Locker und offen für alle. Den Tee für die erste Woche zahlst du: zehn Euro.", "ar": "خفيف ومفتوح للكل. شاي أول أسبوع عليك: عشرة يورو.", "en": "Relaxed and open to all. You pay for the first week's tea: ten euros."},
             "fx": {"money": -1000, "rel": {"sofia": 1}, "flags": {"plan_cafe": True}, "check": {"plan": "done"},
                    "learn": [{"de": "das Sprachcafé, -s", "ar": "قهوة اللغة (لقاء للكلام)", "en": "language café"}, {"de": "locker", "ar": "خفيف / مش رسمي", "en": "relaxed, casual"}]},
             "show": {"money": "10,00"}},
            {"id": "all", "img": A + "UI_02", "de": "Jeden Tag etwas anderes – alle Wünsche in einem Plan", "ar": "كل يوم حاجة مختلفة – كل الأمنيات في جدول واحد", "en": "Something different every day – all the wishes in one plan",
             "x": {"de": "Jeder findet etwas. Aber der Plan ist voll – und du musst viele Leute koordinieren.", "ar": "كل واحد هيلاقي حاجة. بس الجدول مليان – ولازم تنسّق مع ناس كتير.", "en": "Everyone finds something. But the plan is full – and you have to coordinate lots of people."},
             "fx": {"stress": 2, "confidence": 1, "rel": {"lina": 1}, "flags": {"plan_all": True}, "check": {"plan": "done"},
                    "learn": [{"de": "koordinieren", "ar": "ينسّق", "en": "to coordinate"}, {"de": "jeden Tag etwas anderes", "ar": "كل يوم حاجة مختلفة", "en": "something different every day"}]},
             "show": {"stress": "+2", "confidence": "+1"}},
        ]},
        {"id": "plan", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Amira malt den Plan in ihr Skizzenbuch: Dienstag, drei Uhr, Hausaufgaben. Daniel bringt Bücher mit, und du erklärst Wörter.", "أميرة بترسم الجدول في كراسة الرسم بتاعتها: التلات، الساعة تلاتة، واجبات. دانيال هيجيب كتب، وإنت هتشرح كلمات.", "Amira draws the plan in her sketchbook: Tuesday, three o'clock, homework. Daniel brings books, and you explain words.", when={"plan_homework": True}),
            L("N", "Amira malt den Plan in ihr Skizzenbuch: Donnerstag, sechs Uhr, Sprachcafé. Jonas will Musik machen, aber leise.", "أميرة بترسم الجدول في كراسة الرسم بتاعتها: الخميس، الساعة ستة، قهوة لغة. يوناس عايز يشغّل مزيكا، بس واطية.", "Amira draws the plan in her sketchbook: Thursday, six o'clock, language café. Jonas wants to play music, but quietly.", when={"plan_cafe": True}),
            L("N", "Amira malt den Plan in ihr Skizzenbuch: sieben Tage, sieben Farben. Lina lacht: «Und wann schlafen wir?»", "أميرة بترسم الجدول في كراسة الرسم بتاعتها: سبع أيام، سبع ألوان. لينا بتضحك: «وإحنا هننام إمتى؟»", "Amira draws the plan in her sketchbook: seven days, seven colours. Lina laughs: «And when do we sleep?»", when={"plan_all": True}),
        ], "fx": {"rel": {"amira": 1}, "inv": ["+weekly_plan"], "learn": [{"de": "das Skizzenbuch", "ar": "كراسة الرسم", "en": "sketchbook"}, {"de": "Und wann schlafen wir?", "ar": "وهننام إمتى؟", "en": "And when do we sleep?"}]}},
        {"id": "jonas", "scene": 3, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "street", "lines": [
            L("JONAS", "Weißt du noch, dein erster Tag? Du standest mit deinem Koffer im Flur und hast nicht mal «Hallo» gesagt. Und jetzt schreibst du Wochenpläne.", "فاكر أول يوم ليك؟ كنت واقف بشنطتك في الطرقة ومقلتش حتى «هالو». ودلوقتي بتكتب جداول أسبوعية.", "Do you remember your first day? You stood in the hallway with your suitcase and didn't even say «hello». And now you write weekly plans."),
        ], "fx": {"rel": {"jonas": 1}, "learn": [{"de": "nicht mal", "ar": "ولا حتى", "en": "not even"}, {"de": "der Flur, -e", "ar": "الطرقة", "en": "hallway"}]}},
        # ---------------- SC05 consequence and ending ----------------
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CHAR_01", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Weißt du, warum er Raum null heißt? Früher dachte ich: null heißt nichts. Jetzt weiß ich: Bei null fängt man an.", "تعرف ليه اسمها أوضة صفر؟ زمان كنت فاكرة إن صفر يعني ولا حاجة. دلوقتي عرفت: من الصفر الواحد بيبدأ.", "Do you know why it's called Room 0? I used to think zero means nothing. Now I know: zero is where you begin."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "Früher dachte ich …", "ar": "زمان كنت فاكر …", "en": "I used to think …"}, {"de": "bei null anfangen", "ar": "يبدأ من الصفر", "en": "to start from zero"}]}},
        {"id": "river", "scene": 4, "kind": "shot", "img": A + "ENV_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Mittags gehst du am Fluss entlang und setzt dich auf eine Bank. Du denkst an die letzten Monate.", "الضهر بتتمشى جنب النهر وبتقعد على دكة. بتفكر في الشهور اللي فاتت.", "At midday you walk along the river and sit down on a bench. You think about the last few months."),
            L("N", "Im Herbst beginnt deine Ausbildung. Die Entscheidung war nicht perfekt, aber ehrlich.", "في الخريف التدريب المهني بتاعك هيبدأ. القرار ماكانش مثالي، بس كان صادق.", "In autumn your apprenticeship begins. The decision wasn't perfect, but it was honest.", when={"path_training": True}),
            L("N", "Für die Uni lernst du weiter Deutsch. Der Weg ist lang, aber er hat einen Anfang.", "علشان الجامعة بتكمّل تتعلم ألماني. الطريق طويل، بس ليه بداية.", "You keep learning German for university. The road is long, but it has a beginning.", when={"path_study": True}),
            L("N", "Bei Sofia lernst du, eine Schicht zu leiten. Gruppen leiten übst du in Raum null jeden Tag.", "عند صوفيا بتتعلم تدير شيفت. وإدارة المجموعات بتتمرن عليها في أوضة صفر كل يوم.", "At Sofia's you're learning to lead a shift. Leading groups is something you practise in Room 0 every day.", when={"path_career": True}),
            L("N", "Die fünfzig Euro für das Schnell-Zertifikat sind weg. Aber jetzt liest du jedes Kleingedruckte.", "الخمسين يورو بتوع الشهادة السريعة راحوا. بس دلوقتي بتقرا كل الكلام الصغير.", "The fifty euros for the quick certificate are gone. But now you read all the small print.", when={"deposit_lost": True}),
            L("N", "Das Schnell-Zertifikat hast du nicht gemacht. Ein guter Weg braucht Zeit, und die nimmst du dir.", "الشهادة السريعة ماعملتهاش. الطريق الكويس محتاج وقت، وإنت بتاخد وقتك.", "You didn't do the quick certificate. A good path takes time, and you're taking it.", when={"shortcut_declined": True}),
            L("N", "Jeden Samstag fährst du zum Kurs in die Nachbarstadt. Jede Woche ein bisschen mehr Deutsch.", "كل سبت بتسافر للكورس في المدينة اللي جنبكم. كل أسبوع ألماني أكتر شوية.", "Every Saturday you travel to the course in the next town. A little more German every week.", when={"planb_vhs": True}),
            L("N", "Der Schlüssel vom Haken ist nie wieder aufgetaucht. Deiner hat gereicht.", "مفتاح الشماعة عمره ما ظهر تاني. مفتاحك كان كفاية.", "The key from the hook never turned up again. Yours was enough.", when={"key_lost": True}),
            L("N", "Jetzt gibt es zwei Schlüssel zu Raum null: den vom Haken und deinen.", "دلوقتي فيه مفتاحين لأوضة صفر: بتاع الشماعة وبتاعك.", "Now there are two keys to Room 0: the one from the hook and yours.", when={"key_found": True}),
            L("N", "Und Daniel? Du hast ihn mit einem Tee empfangen. Am Dienstag kommt er wieder.", "ودانيال؟ إنت استقبلته بكوباية شاي. ويوم التلات راجع تاني.", "And Daniel? You welcomed him with a cup of tea. On Tuesday he's coming again.", when={"welcomed_daniel": True}),
            L("N", "Und Daniel? Du warst hart zu ihm. Trotzdem kommt er am Dienstag wieder. Vielleicht sagst du ihm dann etwas Freundliches.", "ودانيال؟ إنت كنت قاسي عليه. ومع ذلك راجع يوم التلات. يمكن ساعتها تقوله كلمة حلوة.", "And Daniel? You were hard on him. Still, he's coming again on Tuesday. Maybe you'll say something kind to him then.", when={"blamed_daniel": True}),
            L("N", "Und Daniel? Du hast ihn gefragt, warum. Jetzt kennst du die ganze Geschichte.", "ودانيال؟ إنت سألته ليه. ودلوقتي عارف الحكاية كلها.", "And Daniel? You asked him why. Now you know the whole story.", when={"asked_why_notes": True}),
        ], "fx": {"stress": -2, "learn": [{"de": "am Fluss entlanggehen", "ar": "يتمشى جنب النهر", "en": "to walk along the river"}, {"de": "das Kleingedruckte", "ar": "الكلام الصغير (الشروط)", "en": "the small print"}, {"de": "auftauchen", "ar": "يظهر", "en": "to turn up"}]}},
        {"id": "door", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Am Nachmittag steht die Tür von Raum null offen. Licht fällt auf die Fensterbank.", "بعد الضهر باب أوضة صفر مفتوح. النور واقع على الشباك.", "In the afternoon the door of Room 0 stands open. Light falls on the windowsill."),
            L("N", "Morgen kommt jemand Neues. Vielleicht mit einem Koffer, vielleicht mit einer Frage. Und du weißt schon, was du sagst: «Herzlich willkommen.»", "بكرة هييجي حد جديد. يمكن بشنطة، ويمكن بسؤال. وإنت عارف خلاص هتقول إيه: «أهلًا وسهلًا.»", "Tomorrow someone new will come. Maybe with a suitcase, maybe with a question. And you already know what you'll say: «A warm welcome.»"),
        ], "fx": {"flags": {"hook_s07e05": True, "season7_done": True}, "confidence": 1,
                  "learn": [{"de": "jemand Neues", "ar": "حد جديد", "en": "someone new"}, {"de": "Herzlich willkommen.", "ar": "أهلًا وسهلًا.", "en": "A warm welcome."}],
                  "journal": {"de": "Raum null darf ein Jahr lang ein Raum für alle sein. Frau Neumann hat Lina die Schlüssel gegeben. Der erste Wochenplan hängt an der Wand. Ich bin angekommen – und die Tür bleibt offen.", "ar": "أوضة صفر ينفع تبقى أوضة للكل لمدة سنة. فراو نويمان سلّمت لينا المفاتيح. وأول جدول أسبوعي متعلق على الحيطة. أنا وصلت – والباب هيفضل مفتوح.", "en": "Room 0 may be a room for everyone for a year. Frau Neumann has given Lina the keys. The first weekly plan hangs on the wall. I have arrived – and the door stays open."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
