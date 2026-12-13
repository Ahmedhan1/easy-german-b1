# BUILD YOUR GERMAN LIFE – Season 3, Episode 4 "Two Offers, One Week" (Zwei Angebote, eine Woche)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s03e04/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Compare two fictional opportunities"; focus "comparisons, reasons"; hook "One opportunity
# connects to a former organizer". Canonical mystery: Room 0 is the old community learning room of Haus Morgen; a former
# volunteer sends indirect messages (revealed in S7). The pictures show Lina weighing two sheets, with Herr Becker, with
# Sofia, and at an old board in a brick community building; Lina compares offers of her own alongside you. Earlier canon
# kept: Saturdays at the café, 13 Taler (S03E01–03); the course Monday to Friday 9–12; Herr Becker's office; the old rota
# «Raum 0 – Lernhilfe» with a missing Thursday (S03E02).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; offer 1 (Sofia: also
# Thursday 13–17, 13,50 Taler from next month); offer 2 (Herr Becker: homework help at the Gemeinschaftszentrum, Tuesday
# and Thursday 15–18, 14 Taler, 25 minutes by bike); the Thursday clash; the three answers (café, centre, both – with a
# seeded hard first week); the faded flyer: «Lernhilfe – früher Raum 0, jetzt hier», founded by someone from Haus Morgen
# (no name, no date).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S03_E04_"
EP = {
    "id": "s03e04", "season": 3, "episode": 4, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Zwei Angebote, eine Woche", "ar": "عرضين في أسبوع واحد", "en": "Two Offers, One Week"},
    "season_title": {"de": "Arbeit, Geld und Entscheidungen", "ar": "شغل، وفلوس، واختيارات", "en": "Work, Money, and Choices"},
    "premise": {"de": "Mehr Stunden im Café oder ein neuer Job im Gemeinschaftszentrum? Vergleichen und begründen.", "ar": "ساعات أكتر في الكافيه ولا شغل جديد في مركز الحي؟ قارن وقول ليه.", "en": "More hours at the café or a new job at the community centre? Compare and give reasons."},
    "focus": {"de": "Vergleiche, Gründe", "ar": "المقارنة، والأسباب", "en": "comparisons, reasons"},
    "next": {"id": "s03e05", "de": "Die Schicht, die sich änderte", "ar": "الوردية اللي اتغيرت", "en": "The Shift That Changed"},
    # used only if the player has no saved life yet (normally the life of S03E03 continues)
    "start": {"day": 38, "block": 0, "money": 60000, "energy": 64, "stress": 30, "confidence": 58, "housing": "shared_room", "employment": "aushilfe",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "rota", "badge", "old_rota", "payslip"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): taking both jobs, the first week is too much
    "events": [{"id": "hard_week", "p": 0.5}],
    "items": {
        "offers": {"de": "Zwei Angebote", "ar": "عرضين", "en": "Two offers", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Hat auch zwei Angebote", "ar": "معاها هي كمان عرضين", "en": "Has two offers too"},
        {"id": "sofia", "img": A + "CHAR_02", "name": "Sofia Keller", "de": "Deine Chefin im Café", "ar": "مديرتك في الكافيه", "en": "Your boss at the café"},
        {"id": "becker", "img": A + "CHAR_03", "name": "Herr Becker", "de": "Berater im Amt", "ar": "المستشار في المكتب", "en": "Adviser at the office"},
        {"id": "jonas", "img": A + "CHAR_04", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
    ],
    "checklist": [
        {"id": "offers", "de": "Beide Angebote verstehen", "ar": "تفهم العرضين", "en": "Understand both offers"},
        {"id": "compare", "de": "Vergleichen: Zeit, Geld, Weg", "ar": "تقارن: الوقت، والفلوس، والمشوار", "en": "Compare: time, money, journey"},
        {"id": "answer", "de": "Bis Sonntag antworten", "ar": "ترد قبل الحد", "en": "Answer by Sunday"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "cafe", "x": 30, "y": 55, "de": "Café am Fluss", "ar": "الكافيه على النهر", "en": "Café by the river"},
        {"id": "office", "x": 50, "y": 30, "de": "Beratung bei Herrn Becker", "ar": "استشارة عند هير بيكر", "en": "Advice with Herr Becker"},
        {"id": "centre", "x": 72, "y": 50, "de": "Gemeinschaftszentrum", "ar": "مركز الحي", "en": "Community centre"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen, Zahlen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S03E04_SC01", "de": "Zwei Angebote", "ar": "عرضين", "en": "Two offers"},
        {"id": "S03E04_SC02", "de": "Das Gemeinschaftszentrum", "ar": "مركز الحي", "en": "The community centre"},
        {"id": "S03E04_SC03", "de": "Vor- und Nachteile", "ar": "المميزات والعيوب", "en": "Pros and cons"},
        {"id": "S03E04_SC04", "de": "Deine Antwort", "ar": "ردّك", "en": "Your answer"},
        {"id": "S03E04_SC05", "de": "Der alte Aushang", "ar": "الإعلان القديم", "en": "The old notice"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "cafe", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Montag. Vor dem Kurs trinkst du schnell einen Kaffee im Café. Sofia winkt dich an einen Tisch.", "الاتنين. قبل الكورس بتشرب قهوة بسرعة في الكافيه. صوفيا بتشاورلك تقعد على ترابيزة.", "Monday. Before the course you have a quick coffee at the café. Sofia waves you over to a table."),
        ], "fx": {"learn": [{"de": "winken", "ar": "يشاور (بإيده)", "en": "to wave"}]}},
        {"id": "sofia_offer", "scene": 0, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Ich habe ein Angebot für dich – und für Lina auch. Ich brauche euch auch donnerstags, von eins bis fünf.", "عندي عرض ليك – وللينا كمان. محتاجاكم يوم الخميس كمان، من واحدة لخمسة.", "I have an offer for you – and for Lina too. I need you on Thursdays as well, from one to five."),
            L("SOFIA", "Und ab nächstem Monat zahle ich dreizehn fünfzig pro Stunde. Überlegt es euch bis Sonntag.", "ومن الشهر الجاي هدفع تلتاشر ونص في الساعة. فكّروا لحد الحد.", "And from next month I'll pay thirteen fifty an hour. Think it over until Sunday."),
        ], "fx": {"learn": [{"de": "das Angebot, -e", "ar": "العرض", "en": "offer"}, {"de": "bis Sonntag", "ar": "لحد يوم الحد", "en": "by Sunday"}]}},
        {"id": "office", "scene": 0, "kind": "shot", "img": A + "ENV_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Am Nachmittag hast du einen Termin bei Herrn Becker. Sein Büro ist ordentlich wie immer: Ordner, Pflanzen, eine Karte der Stadt.", "بعد الضهر عندك ميعاد عند هير بيكر. مكتبه مترتب زي دايمًا: ملفات، وزرع، وخريطة للمدينة.", "In the afternoon you have an appointment with Herr Becker. His office is tidy as always: folders, plants, a map of the city."),
        ], "fx": {"learn": [{"de": "der Termin, -e", "ar": "الميعاد", "en": "appointment"}]}},
        {"id": "beckertalk", "scene": 0, "kind": "talk", "img": A + "CHAR_03", "who": "becker", "amb": "street", "lines": [
            L("BECKER", "Ich habe etwas für Sie. Das Gemeinschaftszentrum sucht Hilfe bei den Hausaufgaben: dienstags und donnerstags, fünfzehn bis achtzehn Uhr, vierzehn Taler die Stunde.", "عندي حاجة ليك. مركز الحي محتاج مساعدة في الواجبات: التلات والخميس، من تلاتة لستة، أربعتاشر تالر في الساعة.", "I have something for you. The community centre is looking for homework help: Tuesdays and Thursdays, three to six, fourteen taler an hour."),
        ], "opts": [
            O("far", "Wie weit ist das von Haus Morgen?", "Wie weit ist das Gemeinschaftszentrum von Haus Morgen entfernt?",
              "ده بعيد قد إيه عن بيت مورجن؟", "How far is that from House Morgen?", keep=True,
              reply=[L("BECKER", "Mit dem Fahrrad etwa fünfundzwanzig Minuten. Das Café ist näher, das stimmt.", "بالعجلة حوالي خمسة وعشرين دقيقة. الكافيه أقرب، ده صح.", "About twenty-five minutes by bike. The café is closer, that's true.")],
              fx={"learn": [{"de": "Wie weit ist …?", "ar": "… بعيد قد إيه؟", "en": "How far is …?"}, {"de": "näher", "ar": "أقرب", "en": "closer"}]}),
            O("german", "Ist mein Deutsch dafür gut genug?", "Ist mein Deutsch denn gut genug für diese Arbeit?",
              "هو الألماني بتاعي كويس كفاية للشغل ده؟", "Is my German good enough for that?",
              reply=[L("BECKER", "Die Kinder sind in der zweiten bis vierten Klasse. Sie erklären Mathe und lesen mit ihnen. Ihr Deutsch reicht – und es wird noch besser.", "العيال في سنة تانية لرابعة. هتشرحلهم رياضة وتقرا معاهم. الألماني بتاعك كفاية – وهيبقى أحسن كمان.", "The children are in years two to four. You explain maths and read with them. Your German is enough – and it will get even better.")],
              fx={"confidence": 3, "check": {"offers": "done"},
                  "learn": [{"de": "gut genug", "ar": "كويس كفاية", "en": "good enough"}, {"de": "Das reicht.", "ar": "ده كفاية.", "en": "That's enough."}]}),
            O("money", "Vierzehn Taler – das ist mehr als im Café.", "Vierzehn Taler – das ist ja mehr als im Café.",
              "أربعتاشر تالر – ده أكتر من الكافيه.", "Fourteen taler – that's more than at the café.",
              reply=[L("BECKER", "Ja, ein bisschen mehr. Aber denken Sie auch an den Weg und an die Zeit. Geld ist nicht alles.", "أيوه، أكتر شوية. بس فكّر كمان في المشوار والوقت. الفلوس مش كل حاجة.", "Yes, a little more. But also think about the journey and the time. Money isn't everything.")],
              fx={"check": {"offers": "done"},
                  "learn": [{"de": "mehr als", "ar": "أكتر من", "en": "more than"}, {"de": "Geld ist nicht alles.", "ar": "الفلوس مش كل حاجة.", "en": "Money isn't everything."}]}),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "ride", "scene": 1, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Am Dienstag fährst du mit Lina hin. Sie will es auch sehen. Ein Backsteinhaus am Ende einer stillen Straße.", "يوم التلات بتروح مع لينا. هي كمان عايزة تشوفه. بيت طوب في آخر شارع هادي.", "On Tuesday you ride there with Lina. She wants to see it too. A brick building at the end of a quiet street."),
            L("LINA", "Mir hat die Bibliothek auch etwas angeboten. Jetzt habe ich auch zwei Angebote – wie du!", "المكتبة عرضت عليا حاجة أنا كمان. يعني بقى معايا عرضين – زيك!", "The library has offered me something too. Now I have two offers as well – like you!"),
        ], "fx": {"learn": [{"de": "das Backsteinhaus, -¨er", "ar": "بيت طوب أحمر", "en": "brick building"}, {"de": "anbieten", "ar": "يعرض", "en": "to offer"}]}},
        {"id": "centre", "scene": 1, "kind": "explore", "img": A + "ENV_03", "amb": "street", "need": 3, "lines": [
            L("N", "Das Gemeinschaftszentrum. Schau dich um und vergleich: Was ist hier anders als im Café?", "مركز الحي. بص حواليك وقارن: إيه اللي مختلف هنا عن الكافيه؟", "The community centre. Look around and compare: what's different here from the café?"),
        ], "spots": [
            {"id": "board", "x": 3, "y": 38, "w": 22, "h": 30, "de": "Der Schaukasten", "ar": "لوحة الإعلانات", "en": "The notice case",
             "lines": [L("N", "Im Schaukasten: Deutschcafé, Nähkurs, Schachclub. Und: Hausaufgabenhilfe – Helfer gesucht.", "في لوحة الإعلانات: كافيه ألماني، وكورس خياطة، ونادي شطرنج. و: مساعدة في الواجبات – مطلوب مساعدين.", "In the notice case: German café, sewing class, chess club. And: homework help – helpers wanted.")],
             "fx": {"clues": ["k_board"], "learn": [{"de": "der Schaukasten, -¨", "ar": "لوحة الإعلانات (بزجاج)", "en": "notice case"}, {"de": "der Helfer, - / die Helferin, -nen", "ar": "المساعد / المساعدة", "en": "helper"}]}},
            {"id": "glass", "x": 27, "y": 10, "w": 30, "h": 70, "de": "Die Glastür", "ar": "الباب الإزاز", "en": "The glass door",
             "lines": [L("N", "Hinter der Glastür: ein großer Raum, kleine Tische, Kinderzeichnungen an der Wand. Ruhiger als das Café – aber nicht stiller.", "ورا الباب الإزاز: أوضة كبيرة، وترابيزات صغيرة، ورسومات عيال على الحيطة. أهدى من الكافيه – بس مش أسكت.", "Behind the glass door: a big room, small tables, children's drawings on the wall. Calmer than the café – but not quieter.")],
             "fx": {"clues": ["k_glass"], "learn": [{"de": "ruhiger als", "ar": "أهدى من", "en": "calmer than"}, {"de": "die Zeichnung, -en", "ar": "الرسمة", "en": "drawing"}]}},
            {"id": "bikes", "x": 65, "y": 58, "w": 22, "h": 20, "de": "Die Fahrräder", "ar": "العجل", "en": "The bikes",
             "lines": [L("N", "Fünfundzwanzig Minuten mit dem Rad. Bei Regen länger. Zum Café sind es nur zehn Minuten zu Fuß.", "خمسة وعشرين دقيقة بالعجلة. في المطر أكتر. والكافيه عشر دقايق مشي بس.", "Twenty-five minutes by bike. Longer in the rain. To the café it's only ten minutes on foot.")],
             "fx": {"clues": ["k_bikes"], "learn": [{"de": "weiter als", "ar": "أبعد من", "en": "further than"}, {"de": "zu Fuß", "ar": "مشي", "en": "on foot"}]}},
            {"id": "bench", "x": 10, "y": 78, "w": 20, "h": 12, "de": "Die Bank", "ar": "الدكة", "en": "The bench",
             "lines": [L("N", "Auf der Bank warten zwei Mütter. Mein Sohn liest jetzt viel besser, sagt die eine. Seit er hierher kommt.", "على الدكة فيه أمّين مستنيين. ابني بقى يقرا أحسن بكتير، بتقول واحدة. من ساعة ما بقى ييجي هنا.", "Two mothers are waiting on the bench. My son reads much better now, one says. Since he started coming here.")],
             "fx": {"clues": ["k_bench"], "learn": [{"de": "viel besser", "ar": "أحسن بكتير", "en": "much better"}, {"de": "seit", "ar": "من ساعة / من وقت", "en": "since"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "calendar", "scene": 2, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Zu Hause trägst du alles in deinen Wochenplan ein. Montag bis Freitag: Kurs. Samstag: Café. Und Donnerstag …", "في البيت بتكتب كل حاجة في جدول الأسبوع. من الاتنين للجمعة: الكورس. السبت: الكافيه. والخميس …", "At home you enter everything in your weekly plan. Monday to Friday: course. Saturday: café. And Thursday …"),
            L("N", "Donnerstag passt nicht: Café von eins bis fünf, Zentrum von drei bis sechs. Beides geht nicht.", "الخميس مش ماشي: الكافيه من واحدة لخمسة، والمركز من تلاتة لستة. الاتنين مع بعض مش هينفع.", "Thursday doesn't work: café from one to five, centre from three to six. You can't do both."),
        ], "fx": {"inv": ["+offers"], "check": {"offers": "done"}, "learn": [{"de": "der Wochenplan, -¨e", "ar": "جدول الأسبوع", "en": "weekly plan"}, {"de": "Beides geht nicht.", "ar": "الاتنين مع بعض مش هينفع.", "en": "You can't do both."}]}},
        {"id": "lina_weighs", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Ich mache eine Liste: Vorteile links, Nachteile rechts. Mach doch auch eine!", "أنا بعمل لستة: المميزات على الشمال، والعيوب على اليمين. ما تعمل إنت كمان!", "I'm making a list: pros on the left, cons on the right. Why don't you make one too!"),
        ], "fx": {"learn": [{"de": "der Vorteil, -e", "ar": "الميزة", "en": "advantage"}, {"de": "der Nachteil, -e", "ar": "العيب", "en": "disadvantage"}]}},
        {"id": "list", "scene": 2, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Café: näher, Sofia ist nett, Lina ist auch da – aber weniger Geld und laut.", "الكافيه: أقرب، وصوفيا لطيفة، ولينا موجودة كمان – بس فلوس أقل ودوشة.", "Café: closer, Sofia is nice, Lina is there too – but less money and noisy."),
            L("N", "Zentrum: mehr Geld, Kinder, du lernst unterrichten – aber weiter weg und ganz neu.", "المركز: فلوس أكتر، وعيال، وهتتعلم تدرّس – بس أبعد وجديد خالص.", "Centre: more money, children, you learn to teach – but further away and completely new."),
        ], "fx": {"check": {"compare": "done"}, "learn": [{"de": "weniger", "ar": "أقل", "en": "less"}, {"de": "unterrichten", "ar": "يدرّس", "en": "to teach"}]}},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Du schaust schon seit einer Stunde auf diese Liste. Was ist dir am wichtigsten?", "إنت بقالك ساعة بتبص في اللستة دي. إيه أهم حاجة عندك؟", "You've been staring at that list for an hour. What matters most to you?"),
        ], "opts": [
            O("people", "Die Leute. Im Café fühle ich mich wohl.", "Die Leute sind mir am wichtigsten. Im Café fühle ich mich wohl.",
              "الناس. أنا مرتاح في الكافيه.", "The people. I feel at home at the café.",
              reply=[L("JONAS", "Das ist ein guter Grund. Gute Kollegen sind mehr wert als ein Taler mehr.", "ده سبب كويس. الزمايل الكويسين أغلى من تالر زيادة.", "That's a good reason. Good colleagues are worth more than one taler more.")],
              fx={"rel": {"jonas": 1}, "flags": {"values_people": True},
                  "learn": [{"de": "am wichtigsten", "ar": "أهم حاجة", "en": "most important"}, {"de": "sich wohlfühlen", "ar": "يحس براحة", "en": "to feel comfortable"}]}),
            O("future", "Ich will etwas Neues lernen – mit Kindern arbeiten.", "Ich will etwas Neues lernen. Mit Kindern zu arbeiten, das interessiert mich.",
              "عايز أتعلم حاجة جديدة – أشتغل مع العيال.", "I want to learn something new – work with children.",
              reply=[L("JONAS", "Dann ist das Zentrum besser für dich. Weil es dich weiterbringt.", "يبقى المركز أحسن ليك. عشان هيخليك تتقدم.", "Then the centre is better for you. Because it takes you further.")],
              fx={"rel": {"jonas": 1}, "flags": {"values_future": True},
                  "learn": [{"de": "weil …", "ar": "عشان … / لأن …", "en": "because …"}, {"de": "weiterbringen", "ar": "يخلّي الواحد يتقدم", "en": "to help someone progress"}]}),
            O("money", "Ehrlich? Das Geld. Die Miete ist teuer.", "Ehrlich gesagt: das Geld. Die Miete ist teuer.",
              "بصراحة؟ الفلوس. الإيجار غالي.", "Honestly? The money. The rent is expensive.",
              reply=[L("JONAS", "Verstehe ich total. Dann rechne genau: mehr Geld, aber auch mehr Weg.", "فاهمك جدًا. يبقى احسبها بالظبط: فلوس أكتر، بس مشوار أطول كمان.", "I totally understand. Then calculate exactly: more money, but also a longer journey.")],
              fx={"flags": {"values_money": True},
                  "learn": [{"de": "die Miete, -n", "ar": "الإيجار", "en": "rent"}, {"de": "teuer", "ar": "غالي", "en": "expensive"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_01", "amb": "street", "lines": [
            L("N", "Sonntag. Du musst antworten. Was sagst du – und mit welchem Grund?", "الحد. لازم ترد. هتقول إيه – وبأنهي سبب؟", "Sunday. You have to answer. What do you say – and for what reason?"),
        ], "opts": [
            {"id": "cafe", "img": A + "ENV_01", "de": "Mehr Stunden im Café", "ar": "ساعات أكتر في الكافيه", "en": "More hours at the café",
             "x": {"de": "Samstag und Donnerstag bei Sofia. Kurzer Weg, bekannte Leute. Dem Zentrum sagst du höflich ab.", "ar": "السبت والخميس عند صوفيا. مشوار قصير، وناس تعرفها. وبتعتذر للمركز بأدب.", "en": "Saturday and Thursday at Sofia's. Short journey, familiar people. You politely decline the centre."},
             "fx": {"rel": {"sofia": 2}, "stress": -2, "flags": {"chose_cafe": True}, "check": {"answer": "done"},
                    "learn": [{"de": "absagen", "ar": "يعتذر / يرفض", "en": "to decline, cancel"}]},
             "show": {"stress": "−2"}},
            {"id": "centre", "img": A + "ENV_03", "de": "Die Hausaufgabenhilfe im Zentrum", "ar": "مساعدة الواجبات في المركز", "en": "Homework help at the centre",
             "x": {"de": "Dienstag und Donnerstag mit Kindern, mehr Geld. Samstag bleibt im Café. Den Donnerstag bei Sofia sagst du ab.", "ar": "التلات والخميس مع العيال، وفلوس أكتر. السبت يفضل في الكافيه. وبتعتذر لصوفيا عن الخميس.", "en": "Tuesday and Thursday with children, more money. Saturday stays at the café. You decline Thursday at Sofia's."},
             "fx": {"confidence": 4, "energy": -4, "flags": {"chose_centre": True}, "check": {"answer": "done"},
                    "learn": [{"de": "zusagen", "ar": "يوافق / يقبل", "en": "to accept"}]},
             "show": {"confidence": "+4", "energy": "−4"}},
            {"id": "both", "img": A + "PROP_03", "de": "Beides – irgendwie", "ar": "الاتنين – بأي شكل", "en": "Both – somehow",
             "x": {"de": "Café am Donnerstag, Zentrum nur am Dienstag. Viel Geld, wenig Pause. Schaffst du das?", "ar": "الكافيه يوم الخميس، والمركز التلات بس. فلوس كتير، وراحة قليلة. هتقدر؟", "en": "Café on Thursday, centre only on Tuesday. Lots of money, little rest. Can you manage?"},
             "fx": {"stress": 5, "flags": {"chose_both": True}, "check": {"answer": "done"},
                    "learn": [{"de": "irgendwie", "ar": "بأي شكل", "en": "somehow"}]},
             "show": {"stress": "+5"}},
        ]},
        {"id": "phone", "scene": 3, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("DU", "Liebe Sofia, danke für das Angebot! Ich komme gern auch donnerstags. Der Weg ist kürzer, und ich arbeite gern mit euch.", "عزيزتي صوفيا، شكرًا على العرض! هاجي بكل سرور يوم الخميس كمان. المشوار أقصر، وأنا بحب الشغل معاكم.", "Dear Sofia, thanks for the offer! I'm happy to come on Thursdays too. The journey is shorter, and I like working with you.", when={"chose_cafe": True}),
            L("DU", "Sehr geehrter Herr Becker, vielen Dank! Ich sage für die Hausaufgabenhilfe zu, weil ich gern mit Kindern arbeite.", "حضرة هير بيكر، شكرًا جزيلًا! أنا موافق على مساعدة الواجبات، عشان بحب الشغل مع العيال.", "Dear Herr Becker, thank you very much! I accept the homework help because I like working with children.", when={"chose_centre": True}),
            L("DU", "Liebe Sofia, donnerstags komme ich gern. Lieber Herr Becker, dienstags im Zentrum – geht das auch nur an einem Tag?", "عزيزتي صوفيا، هاجي يوم الخميس بكل سرور. عزيزي هير بيكر، التلات في المركز – ينفع يوم واحد بس؟", "Dear Sofia, I'm happy to come on Thursdays. Dear Herr Becker, Tuesdays at the centre – does that work for just one day too?", when={"chose_both": True}),
        ], "fx": {"learn": [{"de": "Vielen Dank für das Angebot!", "ar": "شكرًا جزيلًا على العرض!", "en": "Many thanks for the offer!"}, {"de": "Liebe … / Sehr geehrter …", "ar": "عزيزتي … / حضرة … (رسمي)", "en": "Dear … (informal / formal)"}]}},
        {"id": "replies", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("BECKER", "Schade, aber gut begründet. Ich frage dann die Nächste auf meiner Liste. Lina vielleicht?", "خسارة، بس سببك واضح. هسأل اللي بعدك في اللستة. يمكن لينا؟", "A pity, but well reasoned. I'll ask the next person on my list then. Lina, perhaps?", when={"chose_cafe": True}),
            L("SOFIA", "Schade wegen Donnerstag! Aber du hast recht – die Kinder brauchen dich. Samstag bleibt dein Tag.", "خسارة بالنسبة للخميس! بس عندك حق – العيال محتاجينك. والسبت يفضل يومك.", "Shame about Thursday! But you're right – the children need you. Saturday stays your day.", when={"chose_centre": True}),
            L("BECKER", "Nur dienstags? Das geht. Aber passen Sie auf sich auf – drei Jobs neben dem Kurs sind viel.", "التلات بس؟ ده ينفع. بس خلّي بالك من نفسك – تلات أشغال جنب الكورس كتير.", "Only Tuesdays? That works. But look after yourself – three jobs next to the course is a lot.", when={"chose_both": True}),
            L("N", "Lina hat sich auch entschieden: Sie nimmt die Bibliothek – und hilft im Zentrum aus, wenn jemand fehlt.", "لينا كمان قررت: هتاخد المكتبة – وهتساعد في المركز لو حد غاب.", "Lina has decided too: she's taking the library – and will help out at the centre when someone is missing."),
        ], "fx_if": [
            {"when": {"chose_centre": True}, "fx": {"employment": "two_jobs", "rel": {"becker": 1}}},
            {"when": {"chose_both": True, "ev": "hard_week"}, "fx": {"employment": "three_jobs", "energy": -15, "stress": 8,
                                                                    "journal": {"de": "Erste Woche mit Café, Zentrum und Kurs: zu viel. Ich bin ständig müde. Ich muss etwas ändern.", "ar": "أول أسبوع بالكافيه والمركز والكورس: كتير أوي. أنا تعبان على طول. لازم أغيّر حاجة.", "en": "First week with café, centre and course: too much. I'm tired all the time. I have to change something."}}},
            {"when": {"chose_both": True, "nev": "hard_week"}, "fx": {"employment": "three_jobs", "energy": -5, "confidence": 3}},
        ], "fx": {"learn": [{"de": "begründen", "ar": "يبرر / يقول السبب", "en": "to give reasons"}, {"de": "sich entscheiden", "ar": "يقرر", "en": "to decide"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "bench", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "still", "amb": "street", "lines": [
            L("N", "Sonntagabend am Fluss. Die Entscheidung ist gefallen. Das Blatt mit deiner Liste liegt auf dem Tisch, die Sonne geht unter.", "الحد بالليل على النهر. القرار اتاخد. الورقة اللي فيها اللستة على الترابيزة، والشمس بتغرب.", "Sunday evening by the river. The decision has been made. The sheet with your list lies on the table, the sun is setting."),
        ], "fx": {"learn": [{"de": "Die Entscheidung ist gefallen.", "ar": "القرار اتاخد.", "en": "The decision has been made."}]}},
        {"id": "oldnotice", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Später schickt Lina dir ein Foto aus dem Zentrum. Im Flur hängt ein altes Brett, ganz hinten ein verblichener Aushang.", "بعدين لينا بتبعتلك صورة من المركز. في الطرقة فيه لوحة قديمة، وفي آخرها إعلان باهت.", "Later Lina sends you a photo from the centre. In the corridor hangs an old board, right at the back a faded notice."),
            L("LINA", "Lernhilfe – früher in Raum null, jetzt hier. Und darunter, mit der Hand: Gegründet von Nachbarn aus Haus Morgen. Danke an alle, die mitmachen!", "مساعدة في المذاكرة – زمان في أوضة صفر، ودلوقتي هنا. وتحت، بخط الإيد: أسسها جيران من بيت مورجن. شكرًا لكل اللي بيشاركوا!", "Learning help – formerly in Room 0, now here. And underneath, by hand: Founded by neighbours from House Morgen. Thanks to everyone who takes part!"),
            L("LINA", "Die Hausaufgabenhilfe ist das alte Projekt aus Raum null! Wer hat das gegründet?", "مساعدة الواجبات هي المشروع القديم بتاع أوضة صفر! مين اللي أسسه؟", "The homework help is the old project from Room 0! Who founded it?"),
        ], "fx": {"clues": ["project_moved_to_centre"], "flags": {"hook_s03e04": True},
                  "learn": [{"de": "der Aushang, -¨e", "ar": "الإعلان المتعلق", "en": "notice (on a board)"}, {"de": "gründen", "ar": "يأسس", "en": "to found"}, {"de": "verblichen", "ar": "باهت", "en": "faded"}],
                  "journal": {"de": "Im Gemeinschaftszentrum: «Lernhilfe – früher in Raum 0, jetzt hier. Gegründet von Nachbarn aus Haus Morgen.» Die Hausaufgabenhilfe ist das alte Projekt. Wer hat es organisiert?", "ar": "في مركز الحي: «مساعدة في المذاكرة – زمان في أوضة 0، ودلوقتي هنا. أسسها جيران من بيت مورجن.» مساعدة الواجبات هي المشروع القديم. مين اللي نظمه؟", "en": "At the community centre: «Learning help – formerly in Room 0, now here. Founded by neighbours from House Morgen.» The homework help is the old project. Who organised it?"}}},
        {"id": "lina_end", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "still", "amb": "street", "lines": [
            L("N", "Auf Linas Schreibtisch liegen jetzt zwei Blätter: ihre Liste und eine Kopie des alten Aushangs.", "على مكتب لينا دلوقتي ورقتين: اللستة بتاعتها ونسخة من الإعلان القديم.", "On Lina's desk there are now two sheets: her list and a copy of the old notice."),
            L("LINA", "Ich frage im Zentrum nach. Irgendjemand muss sich doch erinnern.", "هسأل في المركز. أكيد فيه حد فاكر.", "I'll ask at the centre. Someone must remember."),
        ], "fx": {"learn": [{"de": "nachfragen", "ar": "يسأل / يستفسر", "en": "to enquire"}, {"de": "irgendjemand", "ar": "أي حد", "en": "somebody"}]}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
