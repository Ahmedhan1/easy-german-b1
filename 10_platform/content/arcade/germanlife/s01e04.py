# BUILD YOUR GERMAN LIFE – Season 1, Episode 4 "The Letter Under the Door" (Der Brief unter der Tür)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s01e04/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag).
#
# Canon (package): premise "Interpret a house notice and clarify it with Frau Neumann"; focus "dates, formal Sie,
# clarification"; hook "The notice references a room absent from the current plan". Characters as in CHARACTER_BIBLE.csv:
# Frau Neumann (formal Sie, trust through clear communication), Lina Weber, Jonas Richter, Herr Becker (independent career
# adviser, calm and structured, avoids guarantees; first appearance, here as a neighbour).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the wording of the
# notice (water off on Friday the 14th, 8–12; clear out «Abstellraum 0» by Thursday the 13th), Herr Becker living in the
# house, the three ways to clarify, the old 1962 house plan. The notice was not written by Frau Neumann; who wrote it is
# never shown (season canon: the unknown sender is never depicted).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S01_E04_"
EP = {
    "id": "s01e04", "season": 1, "episode": 4, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Der Brief unter der Tür", "ar": "الجواب اللي تحت الباب", "en": "The Letter Under the Door"},
    "season_title": {"de": "Ein Ort zum Anfangen", "ar": "مكان للبداية", "en": "A Place to Begin"},
    "premise": {"de": "Eine Hausmitteilung verstehen und mit Frau Neumann klären.", "ar": "تفهم إعلان العمارة وتوضّحه مع فراو نويمان.", "en": "Understand a house notice and clarify it with Frau Neumann."},
    "focus": {"de": "Datum, die Höflichkeitsform Sie, nachfragen", "ar": "التاريخ، صيغة الاحترام Sie، الاستفسار", "en": "dates, formal Sie, clarification"},
    "next": {"id": "s01e05", "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
    # used only if the player has no saved life yet (normally the life of episode 3 continues)
    "start": {"day": 4, "block": 2, "money": 39500, "energy": 55, "stress": 35, "confidence": 36, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Herr Becker hands over his card
    "events": [{"id": "becker_card", "p": 0.5}],
    "focal": {"ACT_01": (35, 45), "ACT_02": (40, 35), "ACT_03": (40, 35), "CHAR_01": (52, 35), "CHAR_02": (30, 35), "CHAR_03": (35, 35),
              "CHAR_04": (70, 40), "CINE_01": (50, 70), "CINE_02": (45, 55), "ENV_01": (40, 45), "ENV_02": (50, 55), "ENV_03": (60, 50),
              "ENV_04": (55, 55), "ENV_05": (45, 50), "PROP_01": (50, 70), "PROP_02": (65, 50), "PROP_03": (40, 55), "PROP_04": (45, 60)},
    "items": {
        "notice": {"de": "Hausmitteilung", "ar": "إعلان العمارة", "en": "House notice", "img": A + "PROP_01"},
        "old_plan": {"de": "Kopie: alter Hausplan von 1962", "ar": "نسخة: رسم البيت القديم من ١٩٦٢", "en": "Copy: old house plan from 1962", "img": A + "PROP_03"},
    },
    "people": [
        {"id": "neumann", "img": A + "CHAR_01", "name": "Frau Neumann", "de": "Hausverwalterin", "ar": "مديرة العمارة", "en": "Building manager"},
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "becker", "img": A + "CHAR_03", "name": "Herr Becker", "de": "Nachbar im Erdgeschoss, Berufsberater", "ar": "جار في الدور الأرضي، مستشار مهني", "en": "Ground-floor neighbour, career adviser"},
        {"id": "jonas", "img": A + "CHAR_04", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
    ],
    "checklist": [
        {"id": "read", "de": "Die Hausmitteilung lesen", "ar": "تقرا إعلان العمارة", "en": "Read the house notice"},
        {"id": "date", "de": "Den Termin notieren", "ar": "تكتب الميعاد", "en": "Note the date"},
        {"id": "clarify", "de": "Mit Frau Neumann klären", "ar": "توضّح الموضوع مع فراو نويمان", "en": "Clarify it with Frau Neumann"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "room", "x": 30, "y": 70, "de": "Dein Zimmer", "ar": "أوضتك", "en": "Your room"},
        {"id": "hall", "x": 55, "y": 70, "de": "Flur und Brett", "ar": "الطرقة واللوحة", "en": "Hallway and board"},
        {"id": "office", "x": 75, "y": 66, "de": "Büro Frau Neumann", "ar": "مكتب فراو نويمان", "en": "Frau Neumann's office"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Beträge und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S01E04_SC01", "de": "Ein Brief", "ar": "جواب", "en": "A letter"},
        {"id": "S01E04_SC02", "de": "Am Brett", "ar": "عند اللوحة", "en": "At the board"},
        {"id": "S01E04_SC03", "de": "Nachbarn", "ar": "الجيران", "en": "Neighbours"},
        {"id": "S01E04_SC04", "de": "Wie fragst du nach?", "ar": "هتستفسر إزاي؟", "en": "How do you ask?"},
        {"id": "S01E04_SC05", "de": "Raum 0", "ar": "أوضة 0", "en": "Room 0"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "dusk", "scene": 0, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "hall", "lines": [
            L("N", "Mittwochabend. Im Flur wird das Licht langsam orange.", "الأربع بالليل. النور في الطرقة بيقلب برتقاني على مهله.", "Wednesday evening. In the hallway the light slowly turns orange."),
            L("N", "Du kommst aus der Sprachschule. Der Kopf ist voll mit neuen Wörtern.", "إنت راجع من مدرسة اللغة. دماغك مليانة كلمات جديدة.", "You're back from the language school. Your head is full of new words."),
        ]},
        {"id": "slide", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "room", "lines": [
            L("N", "Plötzlich ein leises Geräusch. Unter der Tür kommt ein Umschlag ins Zimmer.", "فجأة صوت واطي. ظرف بيدخل الأوضة من تحت الباب.", "Suddenly a quiet noise. An envelope slides into the room under the door."),
        ], "fx": {"learn": [{"de": "der Umschlag", "ar": "الظرف", "en": "envelope"}, {"de": "unter der Tür", "ar": "تحت الباب", "en": "under the door"}]}},
        {"id": "door", "scene": 0, "kind": "shot", "img": A + "ENV_02", "cam": "still", "amb": "hall", "lines": [
            L("N", "Du machst die Tür auf. Der Flur ist leer. Niemand ist da.", "بتفتح الباب. الطرقة فاضية. مفيش حد.", "You open the door. The hallway is empty. Nobody is there."),
        ], "hot": {"id": "slot", "x": 55, "y": 38, "w": 14, "h": 14, "de": "Der Briefschlitz", "ar": "فتحة الجوابات", "en": "The letter slot",
                   "lines": [L("N", "Der Briefschlitz ist zu. Der Brief kam also nicht durch den Schlitz, sondern unter der Tür durch.", "فتحة الجوابات مقفولة. يعني الجواب مجاش من الفتحة، جه من تحت الباب.", "The letter slot is closed. So the letter didn't come through the slot, but under the door.")],
                   "fx": {"learn": [{"de": "der Briefschlitz", "ar": "فتحة الجوابات", "en": "letter slot"}, {"de": "nicht …, sondern …", "ar": "مش …، لكن …", "en": "not …, but …"}]}}},
        {"id": "notice", "scene": 0, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "room", "lines": [
            L("N", "„Hausmitteilung. Sehr geehrte Mieterinnen und Mieter, am Freitag, dem vierzehnten, gibt es von acht bis zwölf Uhr kein Wasser.“", "„إعلان العمارة. السادة السكان المحترمين، يوم الجمعة أربعتاشر مفيش مية من الساعة تمانية لاتناشر.“", "“House notice. Dear tenants, on Friday the fourteenth there will be no water from eight to twelve.”"),
            L("N", "„Bitte räumen Sie bis Donnerstag, den dreizehnten, Ihre Sachen aus dem Abstellraum null.“ Keine Unterschrift.", "„لو سمحتم فضّوا حاجتكم من المخزن صفر لحد يوم الخميس تلتاشر.“ من غير إمضا.", "“Please clear your things out of storeroom zero by Thursday the thirteenth.” No signature."),
        ], "fx": {"inv": ["+notice"], "check": {"read": "done", "date": "open", "clarify": "open"},
                  "learn": [{"de": "am Freitag, dem vierzehnten", "ar": "يوم الجمعة أربعتاشر", "en": "on Friday the fourteenth"}, {"de": "bis Donnerstag, den dreizehnten", "ar": "لحد يوم الخميس تلتاشر", "en": "by Thursday the thirteenth"}, {"de": "Sehr geehrte …", "ar": "السادة المحترمين … (رسمي)", "en": "Dear … (formal)"}],
                  "journal": {"de": "Hausmitteilung ohne Unterschrift: Freitag, 14., 8–12 Uhr kein Wasser. Bis Donnerstag, 13., den „Abstellraum 0“ räumen.", "ar": "إعلان من غير إمضا: الجمعة ١٤، من ٨ لـ ١٢ مفيش مية. لحد الخميس ١٣ نفضّي „المخزن 0“.", "en": "House notice, unsigned: Friday 14th, 8–12, no water. Clear out “storeroom 0” by Thursday 13th."}}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "hall", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "hall", "need": 3, "lines": [
            L("N", "Hängt die Mitteilung auch am Brett im Flur? Schau nach.", "الإعلان متعلق كمان على اللوحة اللي في الطرقة؟ بص.", "Is the notice also on the board in the hallway? Have a look."),
        ], "spots": [
            {"id": "board", "x": 2, "y": 8, "w": 28, "h": 52, "de": "Das schwarze Brett", "ar": "لوحة الإعلانات", "en": "The noticeboard", "insert": A + "PROP_02",
             "lines": [L("N", "Am Brett hängt dieselbe Mitteilung. Daneben eine Zeichnung vom Haus. Und der Zettel mit dem Schlüssel ist weg.", "على اللوحة نفس الإعلان. وجنبه رسمة للبيت. والورقة اللي عليها المفتاح اختفت.", "The same notice is on the board. Next to it a drawing of the house. And the note with the key is gone.")],
             "fx": {"clues": ["note_gone"], "learn": [{"de": "das schwarze Brett", "ar": "لوحة الإعلانات", "en": "noticeboard"}, {"de": "dieselbe", "ar": "نفس الـ", "en": "the same"}],
                    "journal": {"de": "Am Brett: dieselbe Mitteilung. Der Zettel mit dem Schlüssel ist weg.", "ar": "على اللوحة: نفس الإعلان. والورقة اللي عليها المفتاح اختفت.", "en": "On the board: the same notice. The note with the key is gone."}}},
            {"id": "plan", "x": 62, "y": 12, "w": 16, "h": 62, "de": "Hausplan neben der Tür", "ar": "رسم البيت جنب الباب", "en": "House plan by the door", "insert": A + "UI_02",
             "lines": [L("N", "Neben der Tür hängt der Hausplan: Keller, Erdgeschoss, erster Stock. Abstellraum eins, zwei, drei. Ein Raum null ist nicht drauf.", "جنب الباب رسم البيت: البدروم، والدور الأرضي، والدور الأول. مخزن واحد، اتنين، تلاتة. مفيش أوضة صفر.", "Next to the door hangs the house plan: cellar, ground floor, first floor. Storeroom one, two, three. There is no room zero on it.")],
             "fx": {"clues": ["no_room_zero"], "learn": [{"de": "der Keller", "ar": "البدروم", "en": "cellar"}, {"de": "das Erdgeschoss", "ar": "الدور الأرضي", "en": "ground floor"}, {"de": "der Abstellraum", "ar": "المخزن (أوضة الكراكيب)", "en": "storeroom"}],
                    "journal": {"de": "Hausplan: Abstellraum 1, 2, 3 – aber kein Raum 0.", "ar": "رسم البيت: مخزن ١، ٢، ٣ – بس مفيش أوضة ٠.", "en": "House plan: storerooms 1, 2, 3 – but no room 0."}}},
            {"id": "window", "x": 40, "y": 18, "w": 18, "h": 40, "de": "Fenster am Ende", "ar": "الشباك اللي في الآخر", "en": "Window at the end",
             "lines": [L("N", "Unten im Hof brennt Licht. Jemand trägt Kisten in den Keller.", "تحت في الحوش فيه نور. حد شايل كراتين ونازل بيها البدروم.", "Down in the courtyard there's a light on. Someone is carrying boxes into the cellar.")],
             "fx": {"clues": ["boxes_cellar"], "learn": [{"de": "die Kiste, -n", "ar": "الكرتونة / الصندوق", "en": "box, crate"}, {"de": "unten", "ar": "تحت", "en": "downstairs, below"}]}},
            {"id": "floor", "x": 35, "y": 70, "w": 30, "h": 28, "de": "Der Boden", "ar": "الأرضية", "en": "The floor",
             "lines": [L("N", "Altes Parkett. Es knarrt bei jedem Schritt. Wer hier geht, den hört man.", "باركيه قديم. بيزيّق مع كل خطوة. اللي بيمشي هنا بيتسمع.", "Old parquet. It creaks with every step. Anyone walking here can be heard.")],
             "fx": {"learn": [{"de": "knarren", "ar": "يزيّق", "en": "to creak"}, {"de": "der Schritt, -e", "ar": "الخطوة", "en": "step"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "boardtalk", "scene": 2, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "hall", "lines": [
            L("LINA", "Du hast den Brief auch bekommen? Jonas und ich lesen ihn gerade zum dritten Mal.", "إنت كمان جالك الجواب؟ أنا ويوناس بنقراه للمرة التالتة.", "You got the letter too? Jonas and I are reading it for the third time."),
            L("JONAS", "Abstellraum null? Wir haben doch gar keinen Abstellraum.", "مخزن صفر؟ إحنا أصلًا معندناش مخزن.", "Storeroom zero? We don't even have a storeroom."),
        ]},
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "lina", "amb": "hall", "lines": [
            L("LINA", "Ich verstehe das Wort „räumen“ hier nicht ganz. Heißt das sauber machen oder leer machen?", "أنا مش فاهمة كلمة „räumen“ هنا أوي. يعني ننضّف ولا نفضّي؟", "I don't quite understand the word “räumen” here. Does it mean clean or empty?"),
        ], "opts": [
            O("empty", "Ich glaube, es heißt: leer machen.", "Ich glaube, hier bedeutet es: die Sachen herausnehmen, also leer machen.", "أعتقد معناها: نفضّي.", "I think it means: to empty.",
              reply=[L("LINA", "Stimmt, „ausräumen“. Danke! Aber welche Sachen? Ich habe da unten nichts.", "صح، „ausräumen“. شكرًا! بس أنهي حاجات؟ أنا ماليش حاجة تحت.", "Right, “ausräumen”. Thanks! But which things? I don't have anything down there.")],
              fx={"rel": {"lina": 1}, "confidence": 2, "learn": [{"de": "räumen / ausräumen", "ar": "يفضّي", "en": "to clear out"}, {"de": "Ich glaube, …", "ar": "أعتقد إن …", "en": "I think …"}]}),
            O("ask", "Ich weiß es nicht. Wir fragen Frau Neumann.", "Ich bin mir nicht sicher. Am besten fragen wir Frau Neumann direkt.", "مش عارف. نسأل فراو نويمان.", "I don't know. Let's ask Frau Neumann.",
              reply=[L("LINA", "Gute Idee. Ich habe ehrlich gesagt keine Zeit – kannst du das machen? Ich muss lernen, das abzugeben.", "فكرة حلوة. بصراحة معنديش وقت – ممكن إنت تعملها؟ لازم أتعلم أسيب حاجات لغيري.", "Good idea. To be honest I don't have time – can you do it? I have to learn to hand things over.")],
              fx={"rel": {"lina": 2}, "flags": {"lina_delegated": True}, "learn": [{"de": "Am besten …", "ar": "الأحسن …", "en": "It's best to …"}, {"de": "ehrlich gesagt", "ar": "بصراحة", "en": "to be honest"}]}),
            O("date", "Was ist am Freitag?", "Entschuldige, was genau passiert am Freitag?", "إيه اللي يوم الجمعة؟", "What's on Friday?", keep=True,
              reply=[L("LINA_SLOW", "Am Freitag, dem vierzehnten. Von acht bis zwölf Uhr. Kein Wasser.", "يوم الجمعة أربعتاشر. من تمانية لاتناشر. مفيش مية.", "On Friday the fourteenth. From eight to twelve. No water.")],
              fx={"check": {"date": "done"}, "learn": [{"de": "von … bis …", "ar": "من … لـ …", "en": "from … to …"}],
                  "journal": {"de": "Termin: Freitag, 14., 8–12 Uhr: kein Wasser. Vorher duschen!", "ar": "الميعاد: الجمعة ١٤، من ٨ لـ ١٢: مفيش مية. استحمى قبلها!", "en": "Date: Friday 14th, 8–12: no water. Shower before!"}}),
        ]},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "jonas", "amb": "hall", "lines": [
            L("JONAS", "Ich gehe gleich runter in den Keller. Meine Gitarrenkoffer stehen da. Vielleicht ist das der Abstellraum?", "أنا نازل البدروم دلوقتي. شنط الجيتار بتاعتي هناك. يمكن ده المخزن؟", "I'm going down to the cellar in a minute. My guitar cases are there. Maybe that's the storeroom?"),
        ], "opts": [
            O("number", "Welche Nummer hat dein Raum?", "Weißt du, welche Nummer dein Kellerraum hat?", "أوضتك رقمها كام؟", "What number is your room?",
              reply=[L("JONAS", "Zwei. Eins hat Herr Becker, drei ist leer. Null? Nie gesehen.", "اتنين. واحد بتاعة هير بيكر، وتلاتة فاضية. صفر؟ عمري ما شفتها.", "Two. Herr Becker has one, three is empty. Zero? Never seen it.")],
              fx={"rel": {"jonas": 1}, "clues": ["rooms_123"], "learn": [{"de": "Welche Nummer …?", "ar": "رقم كام …؟", "en": "Which number …?"}, {"de": "nie", "ar": "أبدًا / عمري ما", "en": "never"}]}),
            O("help", "Soll ich mitkommen?", "Soll ich mitkommen? Dann schauen wir zusammen nach.", "تحب آجي معاك؟", "Shall I come along?",
              reply=[L("JONAS", "Gern. Aber ich gehe jetzt, nicht in einer Stunde. Ich bin pünktlich – siehst du?", "ياريت. بس أنا نازل دلوقتي، مش بعد ساعة. أنا مظبوط في مواعيدي – شايف؟", "Sure. But I'm going now, not in an hour. I'm on time – see?")],
              fx={"rel": {"jonas": 2}, "flags": {"cellar_with_jonas": True}, "learn": [{"de": "mitkommen", "ar": "ييجي معاه", "en": "to come along"}, {"de": "nachschauen", "ar": "يبص / يتأكد", "en": "to check, have a look"}]}),
        ]},
        {"id": "cellar", "scene": 2, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "hall", "when": {"cellar_with_jonas": True}, "lines": [
            L("N", "Ihr geht die Treppe hinunter. Kellerraum eins, zwei, drei. Am Ende des Gangs: eine alte Tür ohne Nummer. Abgeschlossen.", "بتنزلوا السلم. أوضة بدروم واحد، اتنين، تلاتة. في آخر الممر: باب قديم من غير رقم. مقفول بالمفتاح.", "You go down the stairs. Cellar rooms one, two, three. At the end of the corridor: an old door without a number. Locked."),
            L("JONAS", "Komisch. Die Tür habe ich noch nie bemerkt.", "غريبة. عمري ما خدت بالي من الباب ده.", "Strange. I've never noticed that door."),
        ], "fx": {"clues": ["door_without_number"], "learn": [{"de": "die Treppe hinunter", "ar": "نازل السلم", "en": "down the stairs"}, {"de": "abgeschlossen", "ar": "مقفول بالمفتاح", "en": "locked"}],
                  "journal": {"de": "Keller: Am Ende des Gangs eine alte Tür ohne Nummer, abgeschlossen.", "ar": "البدروم: في آخر الممر باب قديم من غير رقم، مقفول بالمفتاح.", "en": "Cellar: at the end of the corridor an old door without a number, locked."}}},
        {"id": "entrance", "scene": 2, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Eingang stehen die Briefkästen. Ein Mann mit Umhängetasche sucht seinen Schlüssel.", "في المدخل صناديق البوسطة. راجل شايل شنطة على كتفه بيدوّر على مفتاحه.", "The letterboxes are in the entrance. A man with a messenger bag is looking for his key."),
        ], "fx": {"learn": [{"de": "der Briefkasten, -kästen", "ar": "صندوق البوسطة", "en": "letterbox"}]}},
        {"id": "beckertalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "becker", "amb": "street", "lines": [
            L("BECKER", "Guten Abend. Becker, Erdgeschoss. Sie sind neu im Haus, oder? Haben Sie auch diesen Brief bekommen?", "مساء الخير. بيكر، الدور الأرضي. حضرتك جديد في البيت، صح؟ حضرتك كمان جالك الجواب ده؟", "Good evening. Becker, ground floor. You're new in the house, aren't you? Did you get this letter too?"),
        ], "opts": [
            O("formal", "Guten Abend, Herr Becker. Ja. Verstehen Sie den Brief?", "Guten Abend, Herr Becker. Ja, ich habe ihn auch bekommen. Verstehen Sie, was mit Raum null gemeint ist?",
              "مساء النور يا هير بيكر. أيوه. حضرتك فاهم الجواب؟", "Good evening, Herr Becker. Yes. Do you understand the letter?",
              reply=[L("BECKER", "Ehrlich gesagt nein. Mein Rat: Fragen Sie schriftlich oder persönlich nach. Und notieren Sie die Antwort mit Datum.", "بصراحة لأ. نصيحتي: اسأل كتابة أو بنفسك. واكتب الرد بالتاريخ.", "To be honest, no. My advice: ask in writing or in person. And note the answer with the date."),
                     L("BECKER", "Hier ist meine Karte. Ich bin Berufsberater – falls Sie später Fragen zur Arbeit haben.", "دي الكارت بتاعي. أنا مستشار مهني – لو عندك أسئلة عن الشغل بعدين.", "Here's my card. I'm a career adviser – in case you have questions about work later.", when={"ev": "becker_card"})],
              fx={"rel": {"becker": 2}, "flags": {"met_becker": True}, "confidence": 1, "learn": [{"de": "Verstehen Sie …?", "ar": "حضرتك فاهم …؟", "en": "Do you understand …?"}, {"de": "schriftlich", "ar": "كتابة", "en": "in writing"}, {"de": "persönlich", "ar": "بنفسك / وجهًا لوجه", "en": "in person"}]}),
            O("du", "Hallo! Ja. Verstehst du das?", "Hallo! Ja, habe ich. Verstehst du, was das soll?", "أهلًا! أيوه. إنت فاهم ده؟", "Hi! Yes. Do you get it?", keep=True, model=False,
              reply=[L("BECKER", "Wir können gern beim Sie bleiben, ja? Ich kenne Sie ja noch nicht. Nein, ich verstehe es auch nicht.", "خلينا نتكلم بصيغة الاحترام، ماشي؟ أنا لسه ما أعرفكش. لأ، أنا كمان مش فاهمه.", "Let's stay with Sie, shall we? I don't know you yet. No, I don't understand it either.")],
              fx={"learn": [{"de": "Sie (formell) – du (informell)", "ar": "Sie (رسمي) – du (عادي)", "en": "Sie (formal) – du (informal)"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_03", "amb": "hall", "lines": [
            L("N", "Bis Donnerstag ist nicht viel Zeit. Wie fragst du bei Frau Neumann nach?", "لحد الخميس مفيش وقت كتير. هتسأل فراو نويمان إزاي؟", "There isn't much time until Thursday. How do you ask Frau Neumann?"),
        ], "opts": [
            {"id": "office", "img": A + "ENV_03", "de": "Jetzt ins Büro gehen", "ar": "تروح المكتب دلوقتي", "en": "Go to the office now",
             "x": {"de": "Persönlich fragen. Das kostet Mut und Kraft, aber du hast sofort eine Antwort.", "ar": "تسأل بنفسك. ده محتاج جرأة ومجهود، بس هتاخد رد على طول.", "en": "Ask in person. That takes courage and energy, but you get an answer straight away."},
             "fx": {"time": 1, "energy": -5, "confidence": 3, "flags": {"went_office": True}}, "show": {"energy": "−5"}},
            {"id": "mail", "img": A + "UI_01", "de": "Eine E-Mail schreiben", "ar": "تكتب إيميل", "en": "Write an e-mail",
             "x": {"de": "Schriftlich und höflich. Du hast alles schwarz auf weiß – aber die Antwort kommt erst morgen.", "ar": "كتابة وبأدب. هيبقى معاك كل حاجة مكتوبة – بس الرد مش هييجي غير بكرة.", "en": "In writing and polite. You'll have everything in black and white – but the answer only comes tomorrow."},
             "fx": {"flags": {"wrote_mail": True}, "confidence": 1}},
            {"id": "wait", "img": A + "ENV_04", "de": "Erst mal abwarten", "ar": "تستنى شوية", "en": "Wait and see",
             "x": {"de": "Vielleicht klärt sich alles von selbst. Kein Aufwand jetzt – aber die Frist läuft.", "ar": "يمكن كل حاجة تتحل لوحدها. مفيش مجهود دلوقتي – بس المهلة بتجري.", "en": "Maybe everything sorts itself out. No effort now – but the deadline is running."},
             "fx": {"stress": 6, "flags": {"waited": True},
                    "deadline": {"id": "clarify", "day": 5, "block": 3, "de": "Hausmitteilung mit Frau Neumann klären", "ar": "توضّح إعلان العمارة مع فراو نويمان", "en": "Clarify the house notice with Frau Neumann"}}},
        ]},
        # office: in person, Lina is already there
        {"id": "atoffice", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "room", "when": {"went_office": True}, "lines": [
            L("N", "Vor dem Büro steht Lina schon mit Frau Neumann. Lina lächelt dir zu und geht – sie lässt dich reden.", "قدام المكتب لينا واقفة مع فراو نويمان. لينا بتبتسملك وبتمشي – سايباك إنت تتكلم.", "Lina is already standing with Frau Neumann outside the office. Lina smiles at you and leaves – she lets you do the talking."),
        ]},
        {"id": "neumanntalk", "scene": 3, "kind": "talk", "img": A + "CHAR_01", "who": "neumann", "amb": "room", "when": {"went_office": True}, "lines": [
            L("NEUMANN", "Guten Abend. Was kann ich für Sie tun?", "مساء الخير. أقدر أساعد حضرتك في إيه؟", "Good evening. What can I do for you?"),
        ], "opts": [
            O("check", "Habe ich das richtig verstanden? Am Freitag gibt es kein Wasser?", "Entschuldigen Sie, ich möchte nur sichergehen: Habe ich richtig verstanden, dass es am Freitag von acht bis zwölf kein Wasser gibt?",
              "فهمت صح؟ يوم الجمعة مفيش مية؟", "Have I understood correctly? There's no water on Friday?", keep=True,
              reply=[L("NEUMANN", "Ja, das stimmt. Die Leitungen werden repariert. Am Freitag, dem vierzehnten, von acht bis zwölf.", "أيوه، مظبوط. هيصلّحوا المواسير. يوم الجمعة أربعتاشر، من تمانية لاتناشر.", "Yes, that's right. The pipes are being repaired. On Friday the fourteenth, from eight to twelve.")],
              fx={"check": {"date": "done"}, "learn": [{"de": "Habe ich richtig verstanden, …?", "ar": "أنا فهمت صح …؟", "en": "Have I understood correctly …?"}, {"de": "Das stimmt.", "ar": "مظبوط.", "en": "That's right."}]}),
            O("room", "Was ist der Abstellraum null? Er ist nicht auf dem Plan.", "Und könnten Sie mir bitte erklären, was mit Abstellraum null gemeint ist? Auf dem Hausplan gibt es ihn nicht.",
              "يعني إيه المخزن صفر؟ مش موجود في الرسم.", "What is storeroom zero? It isn't on the plan.",
              reply=[L("NEUMANN", "Abstellraum null? Den gibt es nicht. Das Wasser – ja, das ist von mir. Aber der zweite Satz … den habe ich nicht geschrieben.", "المخزن صفر؟ ده مش موجود. موضوع المية – أيوه، ده مني. بس الجملة التانية … دي أنا ما كتبتهاش.", "Storeroom zero? That doesn't exist. The water – yes, that's from me. But the second sentence … I didn't write that.")],
              fx={"rel": {"neumann": 2}, "confidence": 2, "flags": {"clarified": True}, "check": {"clarify": "done"}, "clues": ["second_sentence_not_neumann"],
                  "learn": [{"de": "Könnten Sie mir bitte erklären, …?", "ar": "ممكن حضرتك تشرحلي …؟", "en": "Could you please explain to me …?"}, {"de": "gemeint sein", "ar": "المقصود", "en": "to be meant"}],
                  "journal": {"de": "Frau Neumann: Das Wasser am Freitag ist richtig. Den Satz über „Abstellraum 0“ hat sie NICHT geschrieben.", "ar": "فراو نويمان: موضوع المية يوم الجمعة صح. الجملة بتاعة „المخزن 0“ هي ما كتبتهاش.", "en": "Frau Neumann: the water on Friday is correct. She did NOT write the sentence about “storeroom 0”."}}),
            O("rude", "Was soll dieser Brief? Ich verstehe nichts!", "Was soll denn dieser Brief? Ich verstehe gar nichts!", "إيه الجواب ده؟ أنا مش فاهم حاجة!", "What's this letter supposed to mean? I don't understand anything!", keep=True, model=False,
              reply=[L("NEUMANN", "Ganz ruhig. Fragen Sie mich bitte genau: Welcher Teil ist unklar?", "براحة. اسألني بالظبط لو سمحت: أنهي جزء مش واضح؟", "Calm down. Please ask me exactly: which part is unclear?")],
              fx={"rel": {"neumann": -1}, "learn": [{"de": "Welcher Teil ist unklar?", "ar": "أنهي جزء مش واضح؟", "en": "Which part is unclear?"}]}),
        ]},
        {"id": "keys", "scene": 3, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "room", "when": {"went_office": True}, "lines": [
            L("NEUMANN", "Hier sind alle Schlüssel des Hauses. Eins, zwei, drei – keiner hat eine Null. Genau wie Ihr alter Schlüssel. Seltsam.", "دي كل مفاتيح البيت. واحد، اتنين، تلاتة – ولا واحد عليه صفر. زي مفتاحك القديم بالظبط. غريبة.", "Here are all the keys of the house. One, two, three – none has a zero. Just like your old key. Strange."),
        ], "fx": {"learn": [{"de": "keiner, keine, kein(e)s", "ar": "ولا واحد", "en": "none, not one"}, {"de": "seltsam", "ar": "غريب", "en": "strange"}]}},
        # e-mail: formal writing, Frau Neumann calls back the next morning
        {"id": "writemail", "scene": 3, "kind": "talk", "img": A + "UI_01", "who": "neumann", "amb": "room", "when": {"wrote_mail": True}, "lines": [
            L("N", "Wie beginnst du die E-Mail an Frau Neumann?", "هتبدأ الإيميل لفراو نويمان إزاي؟", "How do you begin the e-mail to Frau Neumann?"),
        ], "opts": [
            O("formal", "Sehr geehrte Frau Neumann, ich habe eine Frage zur Hausmitteilung.", "Sehr geehrte Frau Neumann, ich habe eine Frage zur Hausmitteilung vom Mittwoch. Was ist mit Abstellraum null gemeint?",
              "حضرة فراو نويمان المحترمة، عندي سؤال عن إعلان العمارة.", "Dear Frau Neumann, I have a question about the house notice.",
              reply=[L("NEUMANN_TEL", "Guten Morgen, hier Neumann. Danke für Ihre E-Mail. Das Wasser stimmt. Aber den Satz über Raum null habe ich nicht geschrieben.", "صباح الخير، معاك نويمان. شكرًا على الإيميل. موضوع المية صح. بس الجملة بتاعة أوضة صفر أنا ما كتبتهاش.", "Good morning, Neumann here. Thank you for your e-mail. The water is correct. But I didn't write the sentence about room zero.")],
              fx={"time": 1, "rel": {"neumann": 2}, "flags": {"clarified": True}, "check": {"clarify": "done", "date": "done"}, "clues": ["second_sentence_not_neumann"],
                  "learn": [{"de": "Sehr geehrte Frau …", "ar": "حضرة … المحترمة (رسمي)", "en": "Dear Ms … (formal)"}, {"de": "eine Frage zu …", "ar": "سؤال عن …", "en": "a question about …"}],
                  "journal": {"de": "Frau Neumann (Telefon): Wasser am Freitag stimmt. Den Satz über Raum 0 hat sie NICHT geschrieben.", "ar": "فراو نويمان (تليفون): المية يوم الجمعة صح. الجملة بتاعة أوضة 0 هي ما كتبتهاش.", "en": "Frau Neumann (phone): the water on Friday is right. She did NOT write the sentence about room 0."}}),
            O("hey", "Hey Frau Neumann, was ist Raum null?", "Hey Frau Neumann, was ist eigentlich Raum null?", "هاي يا فراو نويمان، أوضة صفر دي إيه؟", "Hey Frau Neumann, what's room zero?", keep=True, model=False,
              reply=[L("N", "Du liest es noch einmal. „Hey“ an die Hausverwaltung? Lieber „Sehr geehrte Frau Neumann“.", "بتقراه تاني. „هاي“ لإدارة العمارة؟ الأحسن „حضرة فراو نويمان المحترمة“.", "You read it again. “Hey” to the building management? Better “Dear Frau Neumann”.")],
              fx={"learn": [{"de": "Sehr geehrte … (formell) – Liebe … (freundlich) – Hallo (privat)", "ar": "Sehr geehrte (رسمي) – Liebe (ودّي) – Hallo (شخصي)", "en": "Sehr geehrte (formal) – Liebe (friendly) – Hallo (private)"}]}),
        ]},
        # wait: recovery route, the deadline stays open
        {"id": "waiting", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "still", "amb": "hall", "when": {"waited": True}, "lines": [
            L("N", "Du legst den Brief auf den Tisch. Später. Aber in der Nacht hörst du Schritte auf der Treppe – nach unten, in den Keller.", "بتحط الجواب على الترابيزة. بعدين. بس بالليل بتسمع خطوات على السلم – نازلة تحت، على البدروم.", "You put the letter on the table. Later. But in the night you hear footsteps on the stairs – going down, into the cellar."),
        ], "fx": {"clues": ["steps_at_night"], "journal": {"de": "Noch nicht geklärt. Bis Freitag mit Frau Neumann sprechen! Nachts Schritte zum Keller.", "ar": "لسه ما اتوضحش. لازم أكلم فراو نويمان قبل الجمعة! بالليل خطوات نازلة البدروم.", "en": "Not clarified yet. Talk to Frau Neumann before Friday! Footsteps to the cellar at night."}}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "linaletter", "scene": 4, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "hall", "lines": [
            L("LINA", "Schau mal, vor meiner Tür liegt noch ein Umschlag. Diesmal ohne Text. Nur eine Kopie von einem alten Plan.", "بص، فيه ظرف تاني قدام بابي. المرة دي من غير كلام. نسخة بس من رسم قديم.", "Look, there's another envelope outside my door. This time without any text. Just a copy of an old plan."),
        ]},
        {"id": "oldplan", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "room", "overlay": {"x": 58, "y": 48, "t": "0", "rot": -4}, "lines": [
            L("N", "Ein Hausplan von neunzehnhundertzweiundsechzig. Im Keller: Raum eins, zwei, drei – und am Ende des Gangs ein vierter Raum. Mit einer Null.", "رسم للبيت من سنة ألف وتسعمية اتنين وستين. في البدروم: أوضة واحد، اتنين، تلاتة – وفي آخر الممر أوضة رابعة. عليها صفر.", "A house plan from nineteen sixty-two. In the cellar: rooms one, two, three – and at the end of the corridor a fourth room. With a zero."),
            L("LINA", "Auf dem neuen Plan gibt es diesen Raum nicht. Wer schickt uns so etwas?", "في الرسم الجديد الأوضة دي مش موجودة. مين اللي بيبعتلنا حاجة زي دي؟", "On the new plan this room doesn't exist. Who sends us something like this?"),
        ], "fx": {"inv": ["+old_plan"], "clues": ["room_zero_on_old_plan"], "flags": {"hook_s01e04": True},
                  "journal": {"de": "Alter Hausplan (1962): im Keller ein vierter Raum mit „0“ – auf dem heutigen Plan fehlt er.", "ar": "رسم البيت القديم (١٩٦٢): في البدروم أوضة رابعة عليها „0“ – ومش موجودة في الرسم الحالي.", "en": "Old house plan (1962): a fourth room in the cellar marked “0” – missing from today's plan."},
                  "learn": [{"de": "neunzehnhundertzweiundsechzig (1962)", "ar": "ألف وتسعمية اتنين وستين (١٩٦٢)", "en": "nineteen sixty-two (1962)"}, {"de": "fehlen", "ar": "ناقص / مش موجود", "en": "to be missing"}]}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "CINE_02"},
    ],
}
