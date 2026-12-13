# BUILD YOUR GERMAN LIFE – Season 2, Episode 3 "An Appointment to Keep" (Ein Termin, der zählt)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s02e03/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Book and reschedule an appointment"; focus "dates, phone calls, polite requests"; hook "A
# message references Room 0". Characters as in CHARACTER_BIBLE.csv: Herr Becker (career adviser, calm and structured,
# avoids guarantees), Jonas Richter, Lina Weber (learns to delegate), Amira Haddad, Frau Neumann; the Unknown Sender is
# never shown, only the envelope / key-tag motif.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the counselling
# office «Beratungsbüro Rheinstadt» where Herr Becker works, booking by phone only, the only free slot (Wednesday at
# nine) clashing with the course from S02E01, Lina's second interview, the note «Raum 0 – Freitag, drei Uhr» on the
# doors of Haus Morgen and Frau Neumann not having written it.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S02_E03_"
EP = {
    "id": "s02e03", "season": 2, "episode": 3, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Ein Termin, der zählt", "ar": "ميعاد لازم تلحقه", "en": "An Appointment to Keep"},
    "season_title": {"de": "Die Stadt hat einen Rhythmus", "ar": "المدينة ليها إيقاع", "en": "The City Has a Rhythm"},
    "premise": {"de": "Einen Termin vereinbaren – und ihn höflich verschieben, wenn es nicht passt.", "ar": "تحجز ميعاد – وتأجله بأدب لو مش مناسب.", "en": "Book an appointment – and politely move it when it doesn't fit."},
    "focus": {"de": "Termine und Daten, Telefonieren, höfliche Bitten", "ar": "المواعيد والتواريخ، المكالمات، الطلبات المؤدبة", "en": "dates, phone calls, polite requests"},
    "next": {"id": "s02e04", "de": "Das verlorene Paket", "ar": "الطرد الضايع", "en": "The Lost Package"},
    # used only if the player has no saved life yet (normally the life of S02E02 continues)
    "start": {"day": 15, "block": 0, "money": 34500, "energy": 62, "stress": 34, "confidence": 44, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the phone line is busy at the first try
    "events": [{"id": "busy", "p": 0.5}],
    "focal": {"ACT_01": (45, 35), "ACT_02": (60, 30), "ACT_03": (40, 35), "CHAR_01": (55, 30), "CHAR_02": (35, 30), "CHAR_03": (30, 30),
              "CHAR_04": (30, 35), "CINE_01": (40, 45), "CINE_02": (35, 40), "ENV_01": (50, 55), "ENV_02": (35, 60), "ENV_03": (55, 50),
              "ENV_04": (60, 50), "ENV_05": (45, 55), "PROP_01": (55, 65), "PROP_02": (45, 50), "PROP_03": (35, 60), "PROP_04": (55, 45)},
    "items": {
        "card": {"de": "Terminkarte Beratungsbüro", "ar": "كارت ميعاد مكتب الاستشارات", "en": "Counselling appointment card", "img": A + "PROP_01"},
        "note": {"de": "Zettel „Raum 0 – Freitag, drei Uhr“", "ar": "ورقة „أوضة 0 – الجمعة، الساعة تلاتة“", "en": "Note “Room 0 – Friday, three o'clock”", "img": A + "PROP_04"},
    },
    "people": [
        {"id": "jonas", "img": A + "CINE_01", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "becker", "img": A + "CHAR_01", "name": "Herr Becker", "de": "Berufsberater im Beratungsbüro", "ar": "مستشار مهني في مكتب الاستشارات", "en": "Careers adviser at the counselling office"},
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Hausverwalterin", "ar": "مديرة العمارة", "en": "Building manager"},
    ],
    "checklist": [
        {"id": "book", "de": "Einen Beratungstermin vereinbaren", "ar": "تحجز ميعاد استشارة", "en": "Book a counselling appointment"},
        {"id": "clash", "de": "Termin und Kurs unter einen Hut bringen", "ar": "توفّق بين الميعاد والكورس", "en": "Fit the appointment around the course"},
        {"id": "note", "de": "Den Zettel an der Tür klären", "ar": "تفهم حكاية الورقة اللي على الباب", "en": "Find out about the note on the door"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "office", "x": 30, "y": 30, "de": "Beratungsbüro Rheinstadt", "ar": "مكتب استشارات راينشتات", "en": "Rheinstadt counselling office"},
        {"id": "course", "x": 55, "y": 55, "de": "Deutschkurs Nordpark", "ar": "كورس الألماني في نوردبارك", "en": "German course, Nordpark"},
        {"id": "house", "x": 75, "y": 80, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen, Zeiten und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S02E03_SC01", "de": "Ohne Termin geht nichts", "ar": "من غير ميعاد مفيش حاجة", "en": "Nothing without an appointment"},
        {"id": "S02E03_SC02", "de": "An der Anmeldung", "ar": "عند الاستقبال", "en": "At reception"},
        {"id": "S02E03_SC03", "de": "Am Telefon", "ar": "على التليفون", "en": "On the phone"},
        {"id": "S02E03_SC04", "de": "Mittwoch, neun Uhr", "ar": "الأربع، الساعة تسعة", "en": "Wednesday, nine o'clock"},
        {"id": "S02E03_SC05", "de": "Raum 0", "ar": "أوضة 0", "en": "Room 0"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "waiting", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "room", "lines": [
            L("N", "Montagmorgen im Beratungsbüro Rheinstadt. Viele Stühle, wenig Menschen. Die Bildschirme sind dunkel.", "الاتنين الصبح في مكتب استشارات راينشتات. كراسي كتير، وناس قليلة. والشاشات مطفية.", "Monday morning at the Rheinstadt counselling office. Lots of chairs, few people. The screens are dark."),
            L("N", "Du willst eine Beratung: Arbeit oder Ausbildung – wie geht es für dich weiter? Herr Becker arbeitet hier.", "إنت عايز استشارة: شغل ولا تدريب مهني – هتكمّل إزاي؟ هير بيكر بيشتغل هنا.", "You want advice: work or vocational training – how do things go on for you? Herr Becker works here."),
        ], "hot": {"id": "screens", "x": 30, "y": 38, "w": 30, "h": 14, "de": "Die Bildschirme", "ar": "الشاشات", "en": "The screens",
                   "lines": [L("N", "Hier stehen sonst die Wartenummern. Heute ist nichts an.", "هنا عادةً بتظهر أرقام الدور. النهارده مفيش حاجة شغالة.", "Usually the waiting numbers are shown here. Today nothing is on.")],
                   "fx": {"learn": [{"de": "die Wartenummer, -n", "ar": "رقم الدور", "en": "queue number"}, {"de": "an / aus", "ar": "شغال / مطفي", "en": "on / off"}]}},
         "fx": {"check": {"book": "open"}, "learn": [{"de": "die Beratung, -en", "ar": "الاستشارة", "en": "advice, counselling"}, {"de": "die Ausbildung, -en", "ar": "التدريب المهني", "en": "vocational training"}]}},
        {"id": "jonasin", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "left", "amb": "room", "lines": [
            L("JONAS", "Du auch hier? Ich brauche nur einen Stempel für die Musikschule. Aber hier geht nichts ohne Termin.", "إنت كمان هنا؟ أنا محتاج ختم بس لمدرسة المزيكا. بس هنا مفيش حاجة من غير ميعاد.", "You here too? I only need a stamp for the music school. But nothing works here without an appointment."),
        ], "fx": {"learn": [{"de": "der Termin, -e", "ar": "الميعاد", "en": "appointment"}, {"de": "ohne Termin", "ar": "من غير ميعاد", "en": "without an appointment"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "desk", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "room", "need": 3, "lines": [
            L("N", "Die Anmeldung ist leer. Niemand sitzt am Schreibtisch. Schau dich um.", "الاستقبال فاضي. محدش قاعد على المكتب. بص حواليك.", "Reception is empty. Nobody is at the desk. Look around."),
        ], "spots": [
            {"id": "phone", "x": 20, "y": 58, "w": 18, "h": 22, "de": "Das Telefon", "ar": "التليفون", "en": "The telephone", "insert": A + "PROP_02",
             "lines": [L("N", "Daneben ein Zettel: Termine nur telefonisch. Montag bis Donnerstag, neun bis zwölf Uhr.", "جنبه ورقة: المواعيد بالتليفون بس. من الاتنين للخميس، من تسعة لاتناشر.", "Next to it a note: appointments by phone only. Monday to Thursday, nine to twelve.")],
             "fx": {"clues": ["k_phone"], "learn": [{"de": "telefonisch", "ar": "بالتليفون", "en": "by phone"}, {"de": "Montag bis Donnerstag", "ar": "من الاتنين للخميس", "en": "Monday to Thursday"}]}},
            {"id": "cards", "x": 42, "y": 62, "w": 22, "h": 18, "de": "Die Papiere", "ar": "الورق", "en": "The papers", "insert": A + "PROP_01",
             "lines": [L("N", "Leere Terminkarten und ein Kalender. Viele Felder sind schon voll.", "كروت مواعيد فاضية وتقويم. خانات كتير اتملت خلاص.", "Blank appointment cards and a calendar. Many boxes are already full.")],
             "fx": {"clues": ["k_cards"], "learn": [{"de": "die Terminkarte, -n", "ar": "كارت الميعاد", "en": "appointment card"}, {"de": "der Kalender, -", "ar": "التقويم / النتيجة", "en": "calendar"}]}},
            {"id": "monitor", "x": 66, "y": 24, "w": 26, "h": 34, "de": "Der Monitor", "ar": "الشاشة", "en": "The monitor",
             "lines": [L("N", "Auf dem Monitor klebt ein Post-it: Bin gleich zurück. Mit einem Smiley.", "على الشاشة ورقة لاصقة: راجع حالًا. وعليها وش ضاحك.", "A sticky note on the monitor: Back in a moment. With a smiley.")],
             "fx": {"clues": ["k_monitor"], "learn": [{"de": "Ich bin gleich zurück.", "ar": "راجع حالًا.", "en": "I'll be right back."}]}},
            {"id": "window", "x": 0, "y": 0, "w": 28, "h": 44, "de": "Das Fenster", "ar": "الشباك", "en": "The window",
             "lines": [L("N", "Draußen fährt eine Straßenbahn vorbei. Die Vier. Du kennst sie jetzt.", "برّه فيه ترام معدّي. الأربعة. إنت دلوقتي عارفه.", "Outside a tram goes past. The four. You know it now.")],
             "fx": {"clues": ["k_window"]}},
        ]},
        {"id": "corner", "scene": 1, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "room", "lines": [
            L("N", "In der Ecke hängt ein Telefon für Besucher. Aber Jonas ist schneller.", "في الركن فيه تليفون للزوار. بس يوناس أسرع.", "In the corner there's a telephone for visitors. But Jonas is quicker."),
        ], "fx": {"learn": [{"de": "der Besucher, -", "ar": "الزائر", "en": "visitor"}, {"de": "schneller", "ar": "أسرع", "en": "faster"}]}},
        {"id": "jonascall", "scene": 1, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "room", "lines": [
            L("JONAS", "Guten Tag, hier ist Jonas Richter. Ich hätte gern einen Termin für einen Stempel. Geht es heute noch?", "صباح الخير، معاك يوناس ريشتر. كنت عايز ميعاد عشان ختم. ينفع النهارده؟", "Good morning, this is Jonas Richter. I'd like an appointment for a stamp. Is today still possible?"),
            L("JONAS", "Um halb zwölf? Perfekt. Vielen Dank, auf Wiederhören!", "الساعة حداشر ونص؟ تمام. شكرًا جزيلًا، مع السلامة!", "At half past eleven? Perfect. Thank you very much, goodbye!"),
        ], "fx": {"learn": [{"de": "Ich hätte gern einen Termin.", "ar": "كنت عايز ميعاد.", "en": "I'd like an appointment."}, {"de": "Auf Wiederhören!", "ar": "مع السلامة! (في التليفون)", "en": "Goodbye! (on the phone)"}, {"de": "halb zwölf", "ar": "حداشر ونص", "en": "half past eleven"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "beckertalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "becker", "amb": "room", "lines": [
            L("N", "Besetzt. Du wartest eine Minute und wählst noch einmal.", "مشغول. بتستنى دقيقة وتطلب تاني.", "Busy. You wait a minute and dial again.", when={"ev": "busy"}),
            L("BECKER", "Beratungsbüro Rheinstadt, Becker am Apparat. Was kann ich für Sie tun?", "مكتب استشارات راينشتات، بيكر معاك. أقدر أخدمك بإيه؟", "Rheinstadt counselling office, Becker speaking. What can I do for you?"),
        ], "opts": [
            O("polite", "Guten Tag, ich hätte gern einen Termin für eine Beratung.", "Guten Tag, Herr Becker. Ich hätte gern einen Termin für eine Berufsberatung, bitte.",
              "صباح الخير، كنت عايز ميعاد استشارة.", "Good morning, I'd like an appointment for advice.",
              reply=[L("BECKER", "Ah, Sie sind's! Gern. Diese Woche habe ich nur noch Mittwoch um neun Uhr frei. Passt Ihnen das?", "آه، ده إنت! بكل سرور. الأسبوع ده فاضي عندي بس الأربع الساعة تسعة. يناسبك؟", "Ah, it's you! Gladly. This week I only have Wednesday at nine o'clock free. Does that suit you?")],
              fx={"rel": {"becker": 2}, "confidence": 2, "flags": {"polite_call": True}, "learn": [{"de": "Passt Ihnen das?", "ar": "ده يناسبك؟ (رسمي)", "en": "Does that suit you?"}, {"de": "frei", "ar": "فاضي", "en": "free, available"}]}),
            O("direct", "Ich brauche einen Termin. Morgen?", "Hallo, ich brauche einen Termin. Geht morgen?",
              "محتاج ميعاد. بكرة؟", "I need an appointment. Tomorrow?",
              reply=[L("BECKER", "Morgen ist leider alles voll. Diese Woche geht nur noch Mittwoch um neun Uhr.", "بكرة للأسف كله محجوز. الأسبوع ده فاضل بس الأربع الساعة تسعة.", "Tomorrow is unfortunately fully booked. This week only Wednesday at nine o'clock is left.")],
              fx={"rel": {"becker": 1}, "learn": [{"de": "leider", "ar": "للأسف", "en": "unfortunately"}, {"de": "alles voll", "ar": "كله محجوز", "en": "fully booked"}]}),
            O("slow", "Entschuldigung, können Sie das bitte langsamer sagen?", "Entschuldigung, könnten Sie das bitte etwas langsamer wiederholen?",
              "لو سمحت، ممكن تقولها أبطأ شوية؟", "Sorry, could you say that more slowly, please?", keep=True,
              reply=[L("BECKER", "Natürlich. Be-ra-tungs-bü-ro. Und mein Name ist Becker. Was kann ich für Sie tun?", "طبعًا. مكتب-الاس-تشا-رات. واسمي بيكر. أقدر أخدمك بإيه؟", "Of course. Coun-sel-ling of-fice. And my name is Becker. What can I do for you?")],
              fx={"confidence": 1, "learn": [{"de": "langsamer", "ar": "أبطأ", "en": "more slowly"}, {"de": "Könnten Sie …?", "ar": "ممكن حضرتك …؟", "en": "Could you …?"}]}),
        ]},
        {"id": "slots", "scene": 2, "kind": "shot", "img": A + "UI_01", "cam": "still", "amb": "room", "lines": [
            L("N", "Mittwoch, neun Uhr, Zimmer vier. Du sagst ja und schreibst es auf deine Terminkarte.", "الأربع، الساعة تسعة، أوضة أربعة. بتقول ماشي وتكتبه على كارت الميعاد.", "Wednesday, nine o'clock, room four. You say yes and write it on your appointment card."),
        ], "fx": {"check": {"book": "done"}, "inv": ["+card"], "learn": [{"de": "einen Termin vereinbaren", "ar": "يحجز / يتفق على ميعاد", "en": "to arrange an appointment"}, {"de": "das Zimmer, -", "ar": "الأوضة", "en": "room"}]}},
        {"id": "twoletters", "scene": 2, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "room", "lines": [
            L("N", "Im Wartebereich sitzt Lina. In jeder Hand ein Brief. Sie schaut von einem zum anderen.", "في مكان الانتظار قاعدة لينا. في كل إيد جواب. بتبص للواحد وبعدين للتاني.", "Lina is sitting in the waiting area. A letter in each hand. She looks from one to the other."),
        ], "fx": {"learn": [{"de": "der Brief, -e", "ar": "الجواب", "en": "letter"}]}},
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "lina", "amb": "room", "lines": [
            L("LINA", "Ich habe ein zweites Gespräch für die Stelle! Mittwoch um neun. Genau dann habe ich hier auch einen Termin. Und ich hasse Telefonieren.", "عندي مقابلة تانية للوظيفة! الأربع الساعة تسعة. وبالظبط ساعتها عندي ميعاد هنا. وأنا بكره التليفونات.", "I've got a second interview for the job! Wednesday at nine. Exactly when I also have an appointment here. And I hate phoning."),
        ], "opts": [
            O("together", "Soll ich mit dir zusammen anrufen?", "Soll ich neben dir stehen, wenn du anrufst? Zusammen ist es leichter.",
              "تحبي أتصل معاكي؟", "Shall I call with you?",
              reply=[L("LINA", "Ja … bitte. Ich muss nicht alles allein machen. Das lerne ich gerade.", "أيوه … لو سمحت. مش لازم أعمل كل حاجة لوحدي. ده اللي بتعلمه دلوقتي.", "Yes … please. I don't have to do everything alone. I'm learning that right now.")],
              fx={"rel": {"lina": 2}, "flags": {"helped_lina": True}, "learn": [{"de": "Soll ich …?", "ar": "تحب/تحبي …؟ (عرض مساعدة)", "en": "Shall I …?"}, {"de": "anrufen", "ar": "يتصل", "en": "to phone, call"}]}),
            O("phrase", "Sag einfach: Könnten wir den Termin verschieben?", "Du kannst einfach sagen: Könnten wir den Termin bitte verschieben?",
              "قولي بس: ممكن نأجل الميعاد؟", "Just say: Could we move the appointment?",
              reply=[L("LINA", "Könnten wir den Termin verschieben … Okay. Das schaffe ich.", "ممكن نأجل الميعاد … أوكيه. أقدر أعملها.", "Could we move the appointment … Okay. I can do that.")],
              fx={"rel": {"lina": 1}, "flags": {"taught_lina": True}, "learn": [{"de": "einen Termin verschieben", "ar": "يأجل ميعاد", "en": "to move/postpone an appointment"}, {"de": "Könnten wir …?", "ar": "ممكن …؟ (بأدب)", "en": "Could we …?"}]}),
            O("congrats", "Ein zweites Gespräch? Glückwunsch!", "Ein zweites Vorstellungsgespräch? Herzlichen Glückwunsch!", "مقابلة تانية؟ مبروك!", "A second interview? Congratulations!", keep=True,
              reply=[L("LINA", "Danke! Noch habe ich die Stelle nicht. Aber fast.", "شكرًا! لسه ما خدتش الوظيفة. بس قربت.", "Thanks! I haven't got the job yet. But nearly.")],
              fx={"rel": {"lina": 1}, "learn": [{"de": "Herzlichen Glückwunsch!", "ar": "مبروك!", "en": "Congratulations!"}]}),
        ]},
        {"id": "linadesk", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "room", "lines": [
            L("N", "Ihr geht zusammen zu Herrn Becker. Lina spricht, du stehst daneben.", "بتروحوا سوا لهير بيكر. لينا بتتكلم، وإنت واقف جنبها.", "You go to Herr Becker together. Lina speaks, you stand next to her.", when={"helped_lina": True}),
            L("N", "Lina geht allein zu Herrn Becker. Du hörst sie sagen: Könnten wir den Termin verschieben?", "لينا بتروح لوحدها لهير بيكر. بتسمعها بتقول: ممكن نأجل الميعاد؟", "Lina goes to Herr Becker alone. You hear her say: Could we move the appointment?", when={"nflag": "helped_lina"}),
            L("BECKER", "Kein Problem, Frau Weber. Donnerstag um zehn? Und viel Erfolg am Mittwoch.", "مفيش مشكلة يا فراو فيبر. الخميس الساعة عشرة؟ وبالتوفيق يوم الأربع.", "No problem, Frau Weber. Thursday at ten? And good luck on Wednesday."),
        ], "fx": {"learn": [{"de": "Kein Problem.", "ar": "مفيش مشكلة.", "en": "No problem."}, {"de": "Viel Erfolg!", "ar": "بالتوفيق!", "en": "Good luck! / Every success!"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "calendar", "scene": 3, "kind": "shot", "img": A + "UI_02", "cam": "still", "amb": "room", "lines": [
            L("N", "Abends schaust du in deinen Kalender. Mittwoch, neun Uhr: Deutschkurs am Nordpark. Und Mittwoch, neun Uhr: Herr Becker.", "بالليل بتبص في النتيجة بتاعتك. الأربع الساعة تسعة: كورس الألماني في نوردبارك. والأربع الساعة تسعة: هير بيكر.", "In the evening you look at your calendar. Wednesday, nine o'clock: German course at Nordpark. And Wednesday, nine o'clock: Herr Becker."),
        ], "fx": {"check": {"clash": "open"}, "learn": [{"de": "zur gleichen Zeit", "ar": "في نفس الوقت", "en": "at the same time"}, {"de": "abends", "ar": "بالليل", "en": "in the evening"}]}},
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_01", "amb": "room", "lines": [
            L("N", "Zwei Termine zur gleichen Zeit. Was machst du?", "ميعادين في نفس الوقت. هتعمل إيه؟", "Two appointments at the same time. What do you do?"),
        ], "opts": [
            {"id": "call", "img": A + "PROP_02", "de": "Anrufen und den Termin verschieben", "ar": "تتصل وتأجل الميعاد", "en": "Call and move the appointment",
             "x": {"de": "Morgen früh rufst du an. Höflich fragen kostet nur Mut – aber vielleicht gibt es erst nächste Woche einen Termin.", "ar": "بكرة الصبح هتتصل. السؤال بأدب محتاج شجاعة بس – بس يمكن الميعاد الجاي يبقى الأسبوع اللي بعده.", "en": "Tomorrow morning you call. Asking politely only costs courage – but the next appointment might only be next week."},
             "fx": {"confidence": 3, "flags": {"rescheduled": True}, "check": {"clash": "done"}, "learn": [{"de": "höflich", "ar": "بأدب", "en": "polite(ly)"}]},
             "show": {"confidence": "+3"}},
            {"id": "skipcourse", "img": A + "CHAR_04", "de": "Einmal den Kurs ausfallen lassen", "ar": "تفوّت الكورس مرة", "en": "Miss the course once",
             "x": {"de": "Die Beratung ist wichtig. Amira kann dir die Hausaufgaben geben – aber du verpasst eine Stunde.", "ar": "الاستشارة مهمة. أميرة ممكن تديك الواجب – بس هتفوتك حصة.", "en": "The advice is important. Amira can give you the homework – but you miss a lesson."},
             "fx": {"stress": 3, "flags": {"missed_course": True}, "check": {"clash": "done"}, "learn": [{"de": "verpassen", "ar": "يفوّت", "en": "to miss"}]},
             "show": {"stress": "+3"}},
            {"id": "noshow", "img": A + "ENV_05", "de": "Einfach nicht zur Beratung gehen", "ar": "ما تروحش الاستشارة وخلاص", "en": "Just don't go to the appointment",
             "x": {"de": "Kein Anruf, kein Stress – heute. Aber Herr Becker wartet umsonst.", "ar": "لا تليفون ولا توتر – النهارده. بس هير بيكر هيستنى على الفاضي.", "en": "No call, no stress – today. But Herr Becker waits for nothing."},
             "fx": {"rel": {"becker": -3}, "flags": {"no_show": True}, "learn": [{"de": "umsonst", "ar": "على الفاضي", "en": "in vain"}]}},
        ]},
        {"id": "newslot", "scene": 3, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "room", "when": {"rescheduled": True}, "lines": [
            L("DU", "Guten Morgen, Herr Becker. Ich habe am Mittwoch um neun leider Kurs. Könnten wir den Termin verschieben?", "صباح الخير يا هير بيكر. للأسف عندي كورس يوم الأربع الساعة تسعة. ممكن نأجل الميعاد؟", "Good morning, Herr Becker. Unfortunately I have my course on Wednesday at nine. Could we move the appointment?"),
            L("BECKER", "Danke, dass Sie anrufen. Dann Freitag um vierzehn Uhr – passt das?", "شكرًا إنك اتصلت. يبقى الجمعة الساعة اتنين الضهر – مناسب؟", "Thank you for calling. Then Friday at two p.m. – does that suit you?"),
        ], "fx": {"learn": [{"de": "Danke, dass Sie anrufen.", "ar": "شكرًا إنك اتصلت.", "en": "Thanks for calling."}, {"de": "vierzehn Uhr", "ar": "الساعة اتنين الضهر", "en": "two p.m. (14:00)"}],
                  "journal": {"de": "Termin verschoben: Beratung bei Herrn Becker am Freitag, 14 Uhr. Der Kurs am Mittwoch bleibt.", "ar": "الميعاد اتأجل: استشارة مع هير بيكر يوم الجمعة الساعة ٢. وكورس الأربع زي ما هو.", "en": "Appointment moved: advice with Herr Becker on Friday, 2 p.m. Wednesday's course stays."}}},
        {"id": "homework", "scene": 3, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "room", "when": {"missed_course": True}, "lines": [
            L("AMIRA", "Kein Problem! Ich schreibe dir alles auf: Seite zweiundvierzig, Übung drei. Und wie war die Beratung?", "مفيش مشكلة! هكتبلك كل حاجة: صفحة اتنين وأربعين، تمرين تلاتة. والاستشارة كانت عاملة إيه؟", "No problem! I'll write it all down for you: page forty-two, exercise three. And how was the advice session?"),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "die Übung, -en", "ar": "التمرين", "en": "exercise"}, {"de": "die Seite, -n", "ar": "الصفحة", "en": "page"}],
                  "journal": {"de": "Beratung am Mittwoch, dafür Kurs verpasst. Amira hat mir die Hausaufgaben gegeben.", "ar": "روحت الاستشارة يوم الأربع، وفاتني الكورس. أميرة إدتني الواجب.", "en": "Advice on Wednesday, missed the course for it. Amira gave me the homework."}}},
        {"id": "emptyroom", "scene": 3, "kind": "shot", "img": A + "ENV_05", "cam": "still", "amb": "room", "when": {"no_show": True}, "lines": [
            L("N", "Mittwoch, neun Uhr. Zimmer vier im Beratungsbüro bleibt leer. Herr Becker wartet zwanzig Minuten.", "الأربع، الساعة تسعة. أوضة أربعة في مكتب الاستشارات فاضية. هير بيكر بيستنى عشرين دقيقة.", "Wednesday, nine o'clock. Room four at the counselling office stays empty. Herr Becker waits twenty minutes."),
            L("BECKER", "Schade. Wenn Sie nicht kommen können, sagen Sie bitte vorher ab. Der nächste freie Termin ist in drei Wochen.", "خسارة. لو مش هتقدر تيجي، لو سمحت اعتذر قبلها. أقرب ميعاد فاضي بعد تلات أسابيع.", "A pity. If you can't come, please cancel beforehand. The next free appointment is in three weeks."),
        ], "fx": {"stress": 4, "learn": [{"de": "absagen", "ar": "يلغي / يعتذر عن ميعاد", "en": "to cancel"}, {"de": "vorher", "ar": "قبلها", "en": "beforehand"}],
                  "deadline": {"id": "becker_again", "day": 36, "block": 1, "de": "Neuer Beratungstermin bei Herrn Becker", "ar": "ميعاد استشارة جديد مع هير بيكر", "en": "New counselling appointment with Herr Becker"},
                  "journal": {"de": "Nicht zur Beratung gegangen und nicht abgesagt. Nächster Termin erst in drei Wochen.", "ar": "ما رحتش الاستشارة وما اعتذرتش. الميعاد الجاي بعد تلات أسابيع.", "en": "Didn't go to the appointment and didn't cancel. Next appointment only in three weeks."}}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "stairs", "scene": 4, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "hall", "lines": [
            L("N", "Am Abend im Treppenhaus von Haus Morgen. Alle Türen sind zu. Aber an jeder Tür hängt ein Zettel.", "بالليل في سلم بيت مورجن. كل الأبواب مقفولة. بس على كل باب متعلقة ورقة.", "In the evening, in the stairwell of House Morgen. All the doors are shut. But on every door there's a note."),
        ], "fx": {"check": {"note": "open"}, "learn": [{"de": "das Treppenhaus", "ar": "بيت السلم", "en": "stairwell"}, {"de": "der Zettel, -", "ar": "الورقة", "en": "note, slip of paper"}]}},
        {"id": "door", "scene": 4, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "hall", "lines": [
            L("N", "An deiner Tür, mit der Hand geschrieben: Raum null. Freitag, drei Uhr.", "على بابك، مكتوب بخط الإيد: أوضة صفر. الجمعة، الساعة تلاتة.", "On your door, handwritten: Room zero. Friday, three o'clock."),
            L("N", "Kein Name. Wieder drei Uhr.", "من غير اسم. تاني الساعة تلاتة.", "No name. Three o'clock again."),
        ], "fx": {"inv": ["+note"], "clues": ["note_room0"], "flags": {"hook_s02e03": True},
                  "learn": [{"de": "mit der Hand geschrieben", "ar": "مكتوب بخط الإيد", "en": "handwritten"}, {"de": "Freitag, drei Uhr", "ar": "الجمعة، الساعة تلاتة", "en": "Friday, three o'clock"}],
                  "journal": {"de": "Zettel an allen Türen von Haus Morgen: „Raum 0 – Freitag, drei Uhr“. Ohne Namen.", "ar": "ورقة على كل أبواب بيت مورجن: „أوضة 0 – الجمعة، الساعة تلاتة“. من غير اسم.", "en": "Notes on every door in House Morgen: “Room 0 – Friday, three o'clock”. No name."}}},
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "hall", "lines": [
            L("N", "Auf der Fensterbank im Flur liegt ein leerer Umschlag. Daneben ein runder Anhänger: der Kreis mit dem Strich.", "على رخامة الشباك في الطرقة فيه ظرف فاضي. وجنبه ميدالية مدورة: الدايرة اللي فيها خط.", "On the windowsill in the hallway there's an empty envelope. Next to it a round tag: the circle with the line."),
        ], "fx": {"clues": ["tag_circle"], "learn": [{"de": "die Fensterbank", "ar": "رخامة الشباك", "en": "windowsill"}, {"de": "leer", "ar": "فاضي", "en": "empty"}]}},
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "hall", "lines": [
            L("LINA", "Bei mir hängt auch einer. Freitag, drei Uhr – nachts oder nachmittags?", "عندي أنا كمان واحدة. الجمعة، الساعة تلاتة – بالليل ولا الضهر؟", "There's one on mine too. Friday, three o'clock – at night or in the afternoon?"),
        ], "fx": {"learn": [{"de": "nachmittags", "ar": "بعد الضهر", "en": "in the afternoon"}]}},
        {"id": "neumanntalk", "scene": 4, "kind": "talk", "img": A + "CHAR_03", "who": "neumann", "amb": "hall", "lines": [
            L("NEUMANN", "Ich habe diese Zettel nicht geschrieben. Und den Eigentümer erreiche ich seit Tagen nicht.", "أنا ما كتبتش الورق ده. وصاحب البيت مش عارفة أوصله من أيام.", "I didn't write these notes. And I haven't been able to reach the owner for days."),
        ], "opts": [
            O("together", "Sollen wir am Freitag zusammen hingehen?", "Wollen wir am Freitag zusammen zur Kellertür gehen? Nicht allein, wie Sie gesagt haben.",
              "نروح سوا يوم الجمعة؟", "Shall we go together on Friday?",
              reply=[L("NEUMANN", "Zusammen, ja. Aber am Nachmittag, bei Licht. Um drei hole ich Sie ab.", "سوا، أيوه. بس بعد الضهر، والدنيا نور. الساعة تلاتة هعدّي عليك.", "Together, yes. But in the afternoon, in daylight. I'll pick you up at three.")],
              fx={"rel": {"neumann": 2}, "flags": {"friday_together": True}, "check": {"note": "done"},
                  "learn": [{"de": "Wollen wir …?", "ar": "تحب/تحبي …؟ (اقتراح)", "en": "Shall we …?"}, {"de": "abholen", "ar": "يعدّي على حد / ياخده", "en": "to pick up"}],
                  "journal": {"de": "Frau Neumann und ich gehen am Freitag um 15 Uhr zusammen zur Tür von Raum 0. Nicht allein.", "ar": "فراو نويمان وأنا هنروح سوا يوم الجمعة الساعة ٣ العصر لباب أوضة 0. مش لوحدي.", "en": "Frau Neumann and I will go to the Room 0 door together on Friday at 3 p.m. Not alone."}}),
            O("owner", "Könnten Sie es morgen noch einmal versuchen?", "Könnten Sie den Eigentümer morgen bitte noch einmal anrufen?",
              "ممكن تحاولي تاني بكرة؟", "Could you try again tomorrow?",
              reply=[L("NEUMANN", "Das mache ich. Gleich um acht. Ich sage Ihnen sofort Bescheid.", "هعمل كده. الساعة تمانية على طول. وهبلغك فورًا.", "I'll do that. Right at eight. I'll let you know straight away.")],
              fx={"rel": {"neumann": 1}, "flags": {"asked_owner": True}, "check": {"note": "done"},
                  "learn": [{"de": "noch einmal versuchen", "ar": "يحاول تاني", "en": "to try again"}, {"de": "Bescheid sagen", "ar": "يبلّغ", "en": "to let someone know"}]}),
        ]},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_04"},
    ],
}
