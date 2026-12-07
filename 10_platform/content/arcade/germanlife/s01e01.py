# BUILD YOUR GERMAN LIFE – Season 1, Episode 1 "The Wrong Door" (Die falsche Tür)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s01e01/episode.json
# (+ one voice file per line). The server reads the same episode.json and applies every state change itself.
#
# Canon (package): premise "Arrival, keys, first encounters with Jonas and Lina"; focus "introductions, directions,
# asking for help"; hook "The key tag carries an old room number". Season 1 finale: key tag + notice refer to "Room 0".
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, Frau Neumann
# handing over the keys, the key left in the lock from inside (why the door will not open), Lina's meeting at
# "the café on the corner", the locked room downstairs as a first hint, the kiosk at the tram stop, the number "0".
#
# Beat kinds: shot (picture + voiced lines, optional hotspot), explore (hotspots, need n), talk (dialogue choices),
# decide (practical choice with trade-offs shown before commitment), recap (episode end).
# fx: money (cents, fictional), energy/stress/confidence (game values), time (blocks), rel, flags, clues, inv (+x/-x),
# deadline, housing, journal, learn, check (checklist id -> open|done). when: {"flag": v, ...} / {"nflag": ...}.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S01_E01_"
EP = {
    "id": "s01e01", "season": 1, "episode": 1, "cefr": "A1.1–A2.1", "minutes": 15,
    "title": {"de": "Die falsche Tür", "ar": "الباب الغلط", "en": "The Wrong Door"},
    "season_title": {"de": "Ein Ort zum Anfangen", "ar": "مكان للبداية", "en": "A Place to Begin"},
    "premise": {"de": "Ankunft, Schlüssel, erste Begegnungen mit Jonas und Lina.", "ar": "الوصول، المفاتيح، وأول لقاء مع يوناس ولينا.", "en": "Arrival, keys, first encounters with Jonas and Lina."},
    "focus": {"de": "sich vorstellen, nach dem Weg fragen, um Hilfe bitten", "ar": "التعريف بالنفس، السؤال عن المكان، طلب المساعدة", "en": "introductions, directions, asking for help"},
    "next": {"id": "s01e02", "de": "Ein Zimmer für dich", "ar": "أوضة ليك", "en": "A Room of Your Own"},
    # the life the player starts with (only when there is no saved life yet)
    "start": {"day": 1, "block": 2, "money": 42000, "energy": 55, "stress": 40, "confidence": 30, "housing": "temporary", "employment": "none",
              "inv": ["suitcase", "phone"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise, decided by the player's seed (the same every time for the same player)
    "events": [{"id": "kiosk_offer", "p": 0.5}],
    "items": {
        "suitcase": {"de": "Koffer", "ar": "شنطة السفر", "en": "Suitcase", "img": A + "PROP_02"},
        "phone": {"de": "Handy", "ar": "الموبايل", "en": "Phone"},
        "keyring": {"de": "Schlüsselbund (2 Schlüssel)", "ar": "سلسلة مفاتيح (مفتاحين)", "en": "Key ring (2 keys)", "img": A + "PROP_01"},
        "neumann_note": {"de": "Zettel mit Frau Neumanns Nummer", "ar": "ورقة فيها رقم فراو نويمان", "en": "Note with Frau Neumann's number"},
        "old_key": {"de": "Alter Schlüssel mit Anhänger „0“", "ar": "مفتاح قديم عليه رقم „0“", "en": "Old key with tag “0”", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Hausverwalterin", "ar": "مديرة العمارة", "en": "Building manager"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Noch nicht getroffen", "ar": "لسه ما اتقابلتوش", "en": "Not met yet", "locked": True},
    ],
    "checklist": [
        {"id": "keys", "de": "Schlüssel abholen", "ar": "استلام المفاتيح", "en": "Collect the keys"},
        {"id": "room", "de": "In die Wohnung kommen", "ar": "الدخول للشقة", "en": "Get into the flat"},
        {"id": "nameplate", "de": "Namensschild für Briefkasten und Klingel", "ar": "اسمك على صندوق البريد والجرس", "en": "Name plate for mailbox and doorbell"},
        {"id": "return_key", "de": "Alten Schlüssel zu Frau Neumann bringen", "ar": "رجّع المفتاح القديم لفراو نويمان", "en": "Bring the old key to Frau Neumann"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "stop", "x": 22, "y": 26, "de": "Haltestelle & Kiosk", "ar": "المحطة والكشك", "en": "Tram stop & kiosk"},
        {"id": "house", "x": 49, "y": 49, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "Haus Morgen"},
        {"id": "cafe", "x": 77, "y": 71, "de": "Café an der Ecke", "ar": "الكافيه اللي على الناصية", "en": "Café on the corner"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Beträge und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S01E01_SC01", "de": "Ankunft", "ar": "الوصول", "en": "Arrival"},
        {"id": "S01E01_SC02", "de": "Der Flur", "ar": "الطرقة", "en": "The hallway"},
        {"id": "S01E01_SC03", "de": "Die falsche Tür", "ar": "الباب الغلط", "en": "The wrong door"},
        {"id": "S01E01_SC04", "de": "Was jetzt?", "ar": "وبعدين؟", "en": "What now?"},
        {"id": "S01E01_SC05", "de": "Der alte Anhänger", "ar": "الميدالية القديمة", "en": "The old tag"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "arrive", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Rheinstadt. Sonntag, kurz vor fünf.", "راينشتات. يوم الأحد، قبل الساعة خمسة بشوية.", "Rheinstadt. Sunday, just before five."),
            L("N", "Die Straßenbahn fährt weiter. Du stehst mit deinem Koffer an der Haltestelle.", "الترام بيمشي. وإنت واقف بشنطتك في المحطة.", "The tram moves on. You stand at the stop with your suitcase."),
        ]},
        {"id": "house", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Das Lindenviertel. Ein altes Haus mit grünen Fensterläden: Haus Morgen.", "حي ليندن. بيت قديم شبابيكه خضرا: بيت مورجن.", "The Linden quarter. An old house with green shutters: Haus Morgen."),
            L("N", "Hier wohnst du ab heute.", "من النهارده هتسكن هنا.", "From today, you live here."),
        ], "hot": {"id": "bells", "x": 43, "y": 62, "w": 8, "h": 12, "de": "Klingelschilder", "ar": "أسماء الجرس", "en": "Doorbell plates",
                   "lines": [L("N", "Neben der Tür: viele Klingeln. Dein Name steht noch nicht da.", "جنب الباب: أجراس كتير. اسمك لسه مش مكتوب.", "Next to the door: lots of doorbells. Your name isn't there yet.")],
                   "fx": {"check": {"nameplate": "open"}, "learn": [{"de": "die Klingel", "ar": "الجرس", "en": "doorbell"}]}}},
        {"id": "hall", "scene": 0, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "hall", "lines": [
            L("N", "Im Flur ist es kühl. Jemand wartet schon mit einem Schlüsselbund.", "الطرقة ساقعة شوية. فيه حد مستنيك ومعاه سلسلة مفاتيح.", "The hallway is cool. Someone is already waiting with a bunch of keys."),
        ]},
        {"id": "neumann", "scene": 0, "kind": "shot", "img": A + "CHAR_03", "cam": "still", "amb": "hall", "lines": [
            L("NEUMANN", "Guten Tag! Sie sind bestimmt neu hier. Ich bin Frau Neumann, die Hausverwalterin.", "أهلًا! أكيد حضرتك جديد هنا. أنا فراو نويمان، مديرة العمارة.", "Good afternoon! You must be new here. I'm Frau Neumann, the building manager."),
            L("NEUMANN", "Herzlich willkommen im Haus Morgen. Hier sind Ihre Schlüssel.", "أهلًا بيك في بيت مورجن. اتفضل مفاتيحك.", "Welcome to Haus Morgen. Here are your keys."),
            L("NEUMANN", "Ihre Wohnung ist im dritten Stock, links. Ihr Mitbewohner heißt Jonas Richter.", "شقتك في الدور التالت، على الشمال. شريكك في السكن اسمه يوناس ريشتر.", "Your flat is on the third floor, on the left. Your flatmate is called Jonas Richter."),
            L("NEUMANN", "Ich habe leider gleich einen Termin. Meine Nummer steht auf dem Zettel. Bis bald!", "للأسف عندي ميعاد دلوقتي. رقمي مكتوب في الورقة دي. أشوفك قريب!", "I'm afraid I have an appointment. My number is on this note. See you soon!"),
        ], "fx": {"inv": ["+keyring", "+neumann_note"], "rel": {"neumann": 1}, "flags": {"met_neumann": True}, "check": {"keys": "done"},
                  "journal": {"de": "Frau Neumann (Hausverwaltung) hat mir zwei Schlüssel gegeben. Wohnung: 3. Stock, links. Mitbewohner: Jonas Richter.", "ar": "فراو نويمان (إدارة العمارة) اديتني مفتاحين. الشقة: الدور التالت، شمال. شريكي: يوناس ريشتر.", "en": "Frau Neumann (building management) gave me two keys. Flat: 3rd floor, left. Flatmate: Jonas Richter."},
                  "learn": [{"de": "Ich bin … / Ich heiße …", "ar": "أنا … / اسمي …", "en": "I am … / My name is …"}, {"de": "im dritten Stock, links", "ar": "في الدور التالت، شمال", "en": "on the third floor, on the left"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "explore", "scene": 1, "kind": "explore", "img": A + "ENV_03", "amb": "hall", "need": 3, "lines": [
            L("N", "Frau Neumann ist weg. Du bist allein im Flur. Schau dich um.", "فراو نويمان مشيت. إنت لوحدك في الطرقة. بص حواليك.", "Frau Neumann has gone. You're alone in the hallway. Look around."),
        ], "spots": [
            {"id": "mail", "x": 2, "y": 19, "w": 39, "h": 38, "de": "Briefkästen", "ar": "صناديق البريد", "en": "Mailboxes", "insert": A + "PROP_03",
             "labels": [{"x": 26, "y": 37, "t": "Richter"}, {"x": 55, "y": 41, "t": "Weber"}, {"x": 81, "y": 42, "t": ""}],
             "lines": [L("N", "Die Briefkästen. Auf einem steht der Name Richter. Das ist Jonas. Auf einem anderen steht Weber.", "صناديق البريد. على واحد مكتوب اسم ريشتر. ده يوناس. وعلى واحد تاني فيبر.", "The mailboxes. One has the name Richter on it. That's Jonas. Another one says Weber."),
                       L("N", "Dein Name steht noch nirgends.", "اسمك لسه مش مكتوب في أي حتة.", "Your name isn't anywhere yet.")],
             "fx": {"check": {"nameplate": "open"}, "clues": ["mailbox_weber"], "learn": [{"de": "der Briefkasten", "ar": "صندوق البريد", "en": "mailbox"}],
                    "journal": {"de": "Briefkasten: Mein Name fehlt noch. Nachbarn: Richter (Jonas), Weber.", "ar": "صندوق البريد: اسمي لسه ناقص. الجيران: ريشتر (يوناس)، فيبر.", "en": "Mailbox: my name is still missing. Neighbours: Richter (Jonas), Weber."}}},
            {"id": "lamp", "x": 33, "y": 2, "w": 9, "h": 15, "de": "Licht", "ar": "النور", "en": "Light",
             "lines": [L("N", "Das Licht im Treppenhaus geht nach zwei Minuten von allein aus. Der Schalter ist neben der Tür.", "نور السلم بيطفي لوحده بعد دقيقتين. المفتاح جنب الباب.", "The stairwell light switches itself off after two minutes. The switch is next to the door.")],
             "fx": {"learn": [{"de": "das Licht geht aus", "ar": "النور بيطفي", "en": "the light goes off"}, {"de": "der Lichtschalter", "ar": "مفتاح النور", "en": "light switch"}]}},
            {"id": "door", "x": 50, "y": 26, "w": 12, "h": 44, "de": "Tür am Ende", "ar": "الباب اللي في الآخر", "en": "Door at the end",
             "lines": [L("N", "Eine Tür am Ende des Flurs. Kein Name, keine Klingel. Sie ist abgeschlossen.", "باب في آخر الطرقة. مفيش اسم ولا جرس. مقفول بالمفتاح.", "A door at the end of the hallway. No name, no bell. It's locked.")],
             "fx": {"clues": ["locked_door_downstairs"], "learn": [{"de": "abgeschlossen", "ar": "مقفول بالمفتاح", "en": "locked"}],
                    "journal": {"de": "Unten am Ende des Flurs: eine Tür ohne Namen. Abgeschlossen.", "ar": "تحت في آخر الطرقة: باب من غير اسم. مقفول.", "en": "Downstairs at the end of the hallway: a door with no name. Locked."}}},
            {"id": "keys", "x": 64, "y": 82, "w": 14, "h": 15, "inv": True, "de": "Dein Schlüsselbund", "ar": "سلسلة مفاتيحك", "en": "Your key ring", "insert": A + "PROP_01",
             "lines": [L("N", "Dein Schlüsselbund. Zwei Schlüssel: ein neuer und ein alter.", "سلسلة مفاتيحك. مفتاحين: واحد جديد وواحد قديم.", "Your key ring. Two keys: a new one and an old one."),
                       L("N", "Am alten hängt ein Anhänger aus Leder. Darauf steht eine Nummer – fast nicht mehr lesbar.", "في القديم ميدالية جلد. عليها رقم – تقريبًا مش باين.", "The old one has a leather tag. There's a number on it – almost unreadable.")],
             "fx": {"clues": ["old_tag"], "learn": [{"de": "der Schlüssel", "ar": "المفتاح", "en": "key"}, {"de": "der Anhänger", "ar": "الميدالية", "en": "tag"}]}},
            {"id": "case", "x": 80, "y": 82, "w": 14, "h": 15, "inv": True, "de": "Dein Koffer", "ar": "شنطتك", "en": "Your suitcase", "insert": A + "PROP_02",
             "lines": [L("N", "Dein Koffer. Dreiundzwanzig Kilo. Und es gibt keinen Aufzug.", "شنطتك. تلاتة وعشرين كيلو. ومفيش أسانسير.", "Your suitcase. Twenty-three kilos. And there's no lift.")],
             "fx": {"learn": [{"de": "der Koffer", "ar": "شنطة السفر", "en": "suitcase"}, {"de": "der Aufzug", "ar": "الأسانسير", "en": "lift"}]}},
        ]},
        {"id": "stairs", "scene": 1, "kind": "shot", "img": A + "CINE_01", "cam": "rise", "amb": "stairs", "lines": [
            L("N", "Unten das Erdgeschoss. Dann der erste, der zweite und der dritte Stock.", "تحت الدور الأرضي. وبعدين الأول، والتاني، والتالت.", "Down below, the ground floor. Then the first, the second and the third floor."),
            L("N", "Stufe für Stufe. Der Koffer wird immer schwerer.", "سلمة ورا سلمة. الشنطة بتتقل أكتر وأكتر.", "Step by step. The suitcase gets heavier and heavier."),
        ], "fx": {"energy": -10, "learn": [{"de": "das Erdgeschoss", "ar": "الدور الأرضي", "en": "ground floor"}, {"de": "der erste / zweite / dritte Stock", "ar": "الدور الأول / التاني / التالت", "en": "the first / second / third floor"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "corridor", "scene": 2, "kind": "shot", "img": A + "ENV_02", "cam": "push", "amb": "hall", "lines": [
            L("N", "Dritter Stock. Links ist eine alte Holztür.", "الدور التالت. على الشمال باب خشب قديم.", "Third floor. On the left there's an old wooden door."),
            L("N", "Du nimmst den Schlüssel mit dem Anhänger.", "بتطلّع المفتاح اللي فيه الميدالية.", "You take the key with the tag."),
        ]},
        {"id": "lock", "scene": 2, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "hall", "sfx": "rattle", "lines": [
            L("N", "Der Schlüssel geht ins Schloss. Aber er dreht sich nicht.", "المفتاح بيدخل في الكالون. بس مش بيلف.", "The key goes into the lock. But it won't turn."),
            L("N", "Falsche Tür? Oder falscher Schlüssel?", "الباب غلط؟ ولا المفتاح غلط؟", "Wrong door? Or wrong key?"),
        ]},
        {"id": "meetlina", "scene": 2, "kind": "talk", "img": A + "ACT_01", "who": "lina", "amb": "hall", "lines": [
            L("LINA", "Hallo! Alles okay? Ich bin Lina. Ich wohne gegenüber.", "أهلًا! كله تمام؟ أنا لينا. ساكنة في الشقة اللي قصادك.", "Hi! Everything okay? I'm Lina. I live across the hall."),
        ], "opts": [
            O("intro", "Hallo, ich bin neu hier. Ich suche die Wohnung von Jonas Richter.", "Hallo, ich bin gerade eingezogen und suche die WG von Jonas Richter.",
              "أهلًا، أنا جديد هنا. بدوّر على شقة يوناس ريشتر.", "Hi, I'm new here. I'm looking for Jonas Richter's flat.",
              reply=[L("LINA", "Ah, du ziehst bei Jonas ein! Willkommen! Das ist die richtige Tür.", "آه، إنت هتسكن مع يوناس! أهلًا بيك! ده الباب الصح.", "Ah, you're moving in with Jonas! Welcome! This is the right door.")],
              fx={"rel": {"lina": 2}, "flags": {"told_lina": True}, "learn": [{"de": "Ich suche …", "ar": "بدوّر على …", "en": "I'm looking for …"}]}),
            O("help", "Entschuldigung, können Sie mir helfen? Der Schlüssel passt nicht.", "Entschuldigung, könnten Sie mir kurz helfen? Der Schlüssel lässt sich nicht drehen.",
              "لو سمحتي، ممكن تساعديني؟ المفتاح مش راكب.", "Excuse me, could you help me? The key doesn't fit.",
              reply=[L("LINA", "Klar! Und du kannst ruhig du sagen. Im Haus Morgen duzen sich fast alle.", "أكيد! وتقدر تقولي „إنتي“ عادي. في بيت مورجن تقريبًا الكل بيقول لبعض „إنت“.", "Sure! And you can say du. Almost everyone in Haus Morgen uses du.")],
              fx={"rel": {"lina": 1}, "confidence": 1, "flags": {"told_lina": True}, "learn": [{"de": "Können Sie mir helfen?", "ar": "ممكن حضرتك تساعدني؟", "en": "Can you help me?"}, {"de": "duzen (du sagen)", "ar": "الكلام بـ du (من غير رسميات)", "en": "to use du (informal)"}]}),
            O("slow", "Wie bitte? Langsamer, bitte.", "Entschuldigung, können Sie das bitte langsamer wiederholen?",
              "نعم؟ أبطأ لو سمحتي.", "Sorry? Slower, please.", keep=True,
              reply=[L("LINA_SLOW", "Kein Problem. Ich bin Lina. Ich wohne hier. Gegenüber.", "ولا يهمك. أنا لينا. ساكنة هنا. قصادك.", "No problem. I'm Lina. I live here. Across the hall.")],
              fx={"confidence": 1, "learn": [{"de": "Wie bitte?", "ar": "نعم؟ / مش فاهم", "en": "Pardon?"}, {"de": "Langsamer, bitte.", "ar": "أبطأ لو سمحت.", "en": "Slower, please."}]}),
            O("silent", "(Nichts sagen und weiter probieren.)", "(Nichts sagen und weiter probieren.)", "(متقولش حاجة وكمّل تجرب.)", "(Say nothing and keep trying.)", model=False,
              reply=[L("LINA", "Okay … Wenn du Hilfe brauchst: Ich bin hier.", "ماشي … لو احتجت مساعدة: أنا هنا.", "Okay … If you need help: I'm here.")],
              fx={"flags": {"silent_lina": True}}),
        ]},
        {"id": "keyinside", "scene": 2, "kind": "shot", "img": A + "CHAR_01", "cam": "still", "amb": "hall", "lines": [
            L("LINA", "Zeig mal deine Schlüssel. Oh. Der mit dem Anhänger ist ganz alt. Den kenne ich nicht.", "وريني مفاتيحك. همم. اللي فيه الميدالية قديم جدًا. ماعرفوش.", "Show me your keys. Hm. The one with the tag is really old. I don't know it."),
            L("LINA", "Probier mal den anderen.", "جرّب التاني.", "Try the other one."),
            L("N", "Der neue Schlüssel passt. Aber auch er dreht sich nicht.", "المفتاح الجديد راكب. بس هو كمان مش بيلف.", "The new key fits. But it won't turn either."),
            L("LINA", "Ah, ich weiß! Jonas hat innen seinen Schlüssel stecken lassen. Dann geht die Tür von außen nicht auf.", "آه، عرفت! يوناس ساب مفتاحه في الباب من جوه. ساعتها الباب مش بيتفتح من بره.", "Ah, I know! Jonas left his key in the lock on the inside. Then the door won't open from outside."),
        ], "fx": {"learn": [{"de": "Der Schlüssel steckt (innen).", "ar": "المفتاح في الكالون (من جوه).", "en": "The key is in the lock (inside)."}, {"de": "Probier mal …", "ar": "جرّب …", "en": "Try …"}]}},
        {"id": "knock", "scene": 2, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "hall", "sfx": "knock", "lines": [
            L("LINA", "Jonas? Jonas! … Nichts.", "يوناس؟ يوناس! … مفيش.", "Jonas? Jonas! … Nothing."),
            L("LINA", "Er hat bestimmt wieder Kopfhörer auf. Er macht Musik.", "أكيد لابس سماعات تاني. هو بيعمل مزيكا.", "He's probably wearing headphones again. He makes music."),
        ]},
        {"id": "linagoal", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "lina", "amb": "hall", "lines": [
            L("LINA", "Ich muss eigentlich gleich los. Um sechs ist Nachbarschaftstreffen. Was machst du jetzt?", "المفروض أمشي دلوقتي. الساعة ستة فيه اجتماع للجيران. هتعمل إيه دلوقتي؟", "I actually have to go soon. There's a neighbourhood meeting at six. What are you going to do?"),
        ], "opts": [
            O("where", "Wo ist das Treffen?", "Wo findet denn das Treffen statt?", "الاجتماع فين؟", "Where is the meeting?", keep=True,
              reply=[L("LINA", "Im Café an der Ecke. Eigentlich gibt es unten im Haus einen Raum für so etwas. Aber der ist immer abgeschlossen. Keiner weiß genau, warum.", "في الكافيه اللي على الناصية. المفروض فيه أوضة تحت في البيت للحاجات دي. بس دايمًا مقفولة. ومحدش عارف ليه بالظبط.", "At the café on the corner. There's actually a room downstairs for things like that. But it's always locked. Nobody really knows why.")],
              fx={"rel": {"lina": 1}, "clues": ["locked_room"], "learn": [{"de": "Wo ist …?", "ar": "فين …؟", "en": "Where is …?"}],
                  "journal": {"de": "Lina: Unten im Haus gibt es einen Raum für Treffen – immer abgeschlossen. Niemand weiß, warum.", "ar": "لينا: تحت في البيت فيه أوضة للاجتماعات – دايمًا مقفولة. ومحدش عارف ليه.", "en": "Lina: downstairs there's a room for meetings – always locked. Nobody knows why."}}),
            O("number", "Hast du die Nummer von Jonas?", "Hättest du zufällig die Handynummer von Jonas?", "معاكي رقم يوناس؟", "Do you have Jonas's number?", keep=True,
              reply=[L("LINA", "Nein, leider nicht. Aber Frau Neumann hat sie bestimmt.", "لأ، للأسف. بس أكيد فراو نويمان معاها.", "No, unfortunately not. But Frau Neumann is sure to have it.")],
              fx={"flags": {"hint_neumann": True}}),
            O("stay", "Kannst du kurz bleiben?", "Könntest du vielleicht noch fünf Minuten bleiben?", "ممكن تفضلي شوية؟", "Can you stay for a moment?",
              reply=[L("LINA", "Na gut, okay. Fünf Minuten. Das Treffen läuft mir nicht weg.", "همم … آه، ماشي. خمس دقايق. الاجتماع مش هيطير.", "Hm … yes, okay. Five minutes. The meeting won't run away.")],
              fx={"flags": {"lina_stays": True}, "rel": {"lina": 1}}),
            O("bye", "Danke, Lina! Ich finde eine Lösung.", "Danke dir, Lina! Ich krieg das schon hin.", "شكرًا يا لينا! هلاقي حل.", "Thanks, Lina! I'll find a solution.",
              reply=[L("LINA", "Okay! Viel Glück. Und: Willkommen im Haus!", "تمام! بالتوفيق. وأهلًا بيك في البيت!", "Okay! Good luck. And: welcome to the house!")],
              fx={"flags": {"lina_left": True}, "confidence": 1}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_02", "amb": "hall", "lines": [
            L("N", "Es ist zwanzig vor sechs. Jonas hört nichts. Dein Koffer steht im Flur. Was machst du?", "الساعة ستة إلا تلت. يوناس مش سامع حاجة. شنطتك في الطرقة. هتعمل إيه؟", "It's twenty to six. Jonas can't hear anything. Your suitcase is in the hallway. What do you do?"),
        ], "opts": [
            {"id": "call", "img": A + "CHAR_03", "de": "Frau Neumann anrufen", "ar": "تكلم فراو نويمان", "en": "Call Frau Neumann",
             "x": {"de": "Ein Telefonat auf Deutsch, höflich mit „Sie“. Sie hat Jonas’ Nummer.", "ar": "مكالمة بالألماني، بأدب وبـ Sie. معاها رقم يوناس.", "en": "A phone call in German, polite with “Sie”. She has Jonas's number."},
             "fx": {"time": 1, "energy": -5, "confidence": 3, "rel": {"neumann": 2}, "flags": {"called_neumann": True}}},
            {"id": "yard", "img": A + "ENV_05", "de": "Im Hof warten", "ar": "تستنى في الحوش", "en": "Wait in the courtyard",
             "x": {"de": "Jonas’ Fenster geht zum Hof. Ruhig, kostet nichts – aber Zeit.", "ar": "شباك يوناس على الحوش. هادي ومن غير فلوس – بس بياخد وقت.", "en": "Jonas's window faces the courtyard. Quiet, free – but it takes time."},
             "fx": {"time": 1, "energy": 10, "stress": -5, "flags": {"waited_yard": True}},
             "plus": {"when": {"lina_stays": True}, "fx": {"rel": {"lina": 2}, "flags": {"lina_late": True}}, "de": "Lina kommt mit – und kommt dann zu spät zum Treffen.", "ar": "لينا هتيجي معاك – وهتتأخر على الاجتماع.", "en": "Lina comes along – and is then late for her meeting."}},
            {"id": "kiosk", "img": A + "ENV_04", "de": "Zum Kiosk an der Haltestelle", "ar": "تروح الكشك اللي في المحطة", "en": "Go to the kiosk at the tram stop",
             "x": {"de": "Etwas essen, allein auf Deutsch bestellen, später wiederkommen.", "ar": "تاكل حاجة، تطلب لوحدك بالألماني، وترجع بعدين.", "en": "Eat something, order on your own in German, come back later."},
             "fx": {"time": 1, "flags": {"went_kiosk": True}}, "show": {"money": "1,20–3,80", "energy": "+5…+15", "confidence": "+2"}},
            {"id": "locksmith", "img": A + "PROP_04", "de": "Schlüsseldienst rufen", "ar": "تطلب فني مفاتيح", "en": "Call a locksmith",
             "x": {"de": "Schnell – aber teuer. Und die Hausverwaltung wurde nicht gefragt.", "ar": "سريع – بس غالي. ومن غير ما تسأل إدارة العمارة.", "en": "Fast – but expensive. And building management wasn't asked."},
             "fx": {"money": -8900, "stress": 10, "rel": {"neumann": -2}, "flags": {"locksmith": True}}, "need": {"money": 8900}},
        ]},
        # call Frau Neumann
        {"id": "phone", "scene": 3, "kind": "talk", "img": A + "CHAR_03", "who": "neumann", "amb": "hall", "when": {"called_neumann": True}, "lines": [
            L("NEUMANN_TEL", "Neumann, guten Tag?", "نويمان، أهلًا؟", "Neumann speaking, hello?"),
        ], "opts": [
            O("rude", "Hallo! Tür kaputt! Hilfe!", "Hallo! Die Tür ist kaputt! Ich brauche Hilfe!", "ألو! الباب بايظ! الحقيني!", "Hello! Door broken! Help!", keep=True, model=False,
              reply=[L("NEUMANN_TEL", "Wie bitte? Welche Tür? Wer spricht denn da?", "نعم؟ أنهي باب؟ مين معايا؟", "Pardon? Which door? Who is speaking?")],
              fx={"learn": [{"de": "Wer spricht da? – Hier spricht …", "ar": "مين معايا؟ – معاك …", "en": "Who's speaking? – This is …"}]}),
            O("polite", "Guten Tag, Frau Neumann. Wir haben uns eben im Flur gesehen. Ich komme nicht in die Wohnung.", "Guten Tag, Frau Neumann, wir haben uns vorhin im Flur kennengelernt. Ich habe leider ein Problem mit der Wohnungstür.",
              "أهلًا يا فراو نويمان. لسه شايفين بعض في الطرقة. مش عارف أدخل الشقة.", "Good afternoon, Frau Neumann. We just met in the hallway. I can't get into the flat.",
              reply=[L("NEUMANN_TEL", "Ach, Jonas und sein Schlüssel! Ich rufe ihn sofort an.", "آه، يوناس ومفتاحه! هكلمه حالًا.", "Oh, Jonas and his key! I'll call him right away."),
                     L("NEUMANN_TEL", "Und der Schlüssel mit dem Anhänger? Der gehört nicht zu Ihrer Wohnung. Bitte bringen Sie ihn mir morgen ins Büro.", "والمفتاح اللي فيه الميدالية؟ ده مش بتاع شقتك. لو سمحت هاته لي بكرة في المكتب.", "And the key with the tag? It doesn't belong to your flat. Please bring it to my office tomorrow.")],
              fx={"rel": {"neumann": 1}, "flags": {"neumann_knows_key": True}, "check": {"return_key": "open"},
                  "deadline": {"id": "return_key", "day": 2, "block": 1, "de": "Alten Schlüssel zu Frau Neumann bringen (Büro)", "ar": "رجّع المفتاح القديم لفراو نويمان (المكتب)", "en": "Bring the old key to Frau Neumann (office)"},
                  "learn": [{"de": "Ich komme nicht in die Wohnung.", "ar": "مش عارف أدخل الشقة.", "en": "I can't get into the flat."}, {"de": "Ich rufe … an.", "ar": "هكلم …", "en": "I'll call …"}]}),
        ]},
        # wait in the courtyard (with Lina or alone)
        {"id": "yard_lina", "scene": 3, "kind": "shot", "img": A + "ENV_05", "cam": "left", "amb": "yard", "when": {"waited_yard": True, "lina_stays": True}, "lines": [
            L("LINA", "Komm, wir gehen in den Hof. Jonas’ Fenster ist da oben.", "تعالى، ننزل الحوش. شباك يوناس فوق هناك.", "Come on, let's go to the courtyard. Jonas's window is up there."),
            L("LINA", "Jonas! JONAS! … Da! Er hat uns gehört.", "يوناس! يوناااس! … أهو! سمعنا.", "Jonas! JONAS! … There! He heard us."),
        ]},
        {"id": "yard_alone", "scene": 3, "kind": "shot", "img": A + "ENV_05", "cam": "left", "amb": "yard", "when": {"waited_yard": True, "nflag": "lina_stays"}, "lines": [
            L("N", "Du setzt dich auf die Bank im Hof. Es ist ruhig. Nach einer halben Stunde geht oben ein Fenster auf.", "بتقعد على الدكة في الحوش. الدنيا هادية. بعد نص ساعة شباك فوق بيتفتح.", "You sit on the bench in the courtyard. It's quiet. After half an hour, a window opens upstairs."),
        ]},
        # the kiosk: what you order is your choice; price depends on the day's offer (seeded event)
        {"id": "kiosk", "scene": 3, "kind": "talk", "img": A + "ENV_04", "who": "verk", "amb": "street", "when": {"went_kiosk": True}, "lines": [
            L("VERK", "Hallo! Was darf’s sein?", "أهلًا! تحب تاخد إيه؟", "Hello! What can I get you?"),
            L("VERK", "Heute im Angebot: Brezel und Tee zusammen für zwei Taler neunzig.", "عرض النهارده: بريتسل وشاي مع بعض بـ ٢٫٩٠ تالر.", "Today's offer: pretzel and tea together for two thalers ninety.", when={"ev": "kiosk_offer"}),
        ], "opts": [
            O("meal", "Einen Tee und eine Brezel, bitte.", "Ich hätte gern einen Tee und eine Brezel, bitte.", "شاي وبريتسل لو سمحت.", "A tea and a pretzel, please.",
              reply=[L("VERK", "Gern. Das macht drei Taler achtzig.", "حاضر. الحساب ٣٫٨٠ تالر.", "Sure. That's three thalers eighty.", when={"nev": "kiosk_offer"}),
                     L("VERK", "Gern. Mit dem Angebot: zwei Taler neunzig.", "حاضر. بالعرض: ٢٫٩٠ تالر.", "Sure. With the offer: two thalers ninety.", when={"ev": "kiosk_offer"})],
              fx={"energy": 15, "confidence": 2, "price": {"base": 380, "kiosk_offer": 290}, "learn": [{"de": "Ich hätte gern …", "ar": "عايز … لو سمحت", "en": "I'd like …"}, {"de": "Das macht drei Taler achtzig.", "ar": "الحساب ٣٫٨٠ تالر.", "en": "That comes to 3.80 thalers."}]}),
            O("water", "Nur ein Wasser, bitte.", "Für mich nur ein stilles Wasser, bitte.", "مية بس لو سمحت.", "Just a water, please.",
              reply=[L("VERK", "Bitte schön. Ein Taler zwanzig.", "اتفضل. ١٫٢٠ تالر.", "Here you go. One thaler twenty.")],
              fx={"energy": 5, "confidence": 2, "price": {"base": 120}, "learn": [{"de": "Nur …, bitte.", "ar": "… بس لو سمحت.", "en": "Just …, please."}]}),
        ]},
        {"id": "kiosk_back", "scene": 3, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "when": {"went_kiosk": True}, "lines": [
            L("N", "Als du zurückkommst, hörst du Schritte im Treppenhaus.", "وإنت راجع، بتسمع صوت رجلين على السلم.", "When you come back, you hear footsteps in the stairwell."),
        ]},
        # the locksmith
        {"id": "smith", "scene": 3, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "hall", "sfx": "rattle", "when": {"locksmith": True}, "lines": [
            L("N", "Der Schlüsseldienst kommt nach zwanzig Minuten. Er drückt den Schlüssel von innen heraus. Zwei Minuten Arbeit.", "فني المفاتيح بيوصل بعد عشرين دقيقة. بيزق المفتاح اللي من جوه لبره. شغل دقيقتين.", "The locksmith arrives after twenty minutes. He pushes the key out from the inside. Two minutes of work."),
            L("N", "Die Rechnung: neunundachtzig Taler. Und die Firma informiert Frau Neumann.", "الفاتورة: تسعة وتمانين تالر. والشركة بتبلّغ فراو نويمان.", "The bill: eighty-nine thalers. And the company informs Frau Neumann."),
        ]},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "jonas", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "rise", "amb": "stairs", "lines": [
            L("JONAS", "Hey! Da bist du ja! Sorry, sorry – Kopfhörer.", "هاي! أهو إنت! سوري سوري – السماعات.", "Hey! There you are! Sorry, sorry – headphones."),
            L("JONAS", "Der Schlüsseldienst? Echt jetzt? Mein Fehler. Ich bezahle die Hälfte.", "فني مفاتيح؟ بجد؟ غلطتي. هدفع النص.", "A locksmith? Seriously? My fault. I'll pay half.", when={"locksmith": True}),
            L("JONAS", "Ich bin Jonas. Komm rein! Dein Zimmer ist das zweite links.", "أنا يوناس. ادخل! أوضتك التانية على الشمال.", "I'm Jonas. Come in! Your room is the second on the left."),
        ], "fx": {"rel": {"jonas": 1}, "flags": {"met_jonas": True}, "housing": "shared_room", "check": {"room": "done"}},
            "fx_if": [{"when": {"locksmith": True}, "fx": {"money": 4450, "journal": {"de": "Jonas hat die Hälfte vom Schlüsseldienst bezahlt (44,50 Taler).", "ar": "يوناس دفع نص فلوس فني المفاتيح (٤٤٫٥٠ تالر).", "en": "Jonas paid half of the locksmith (44.50 thalers)."}}}]},
        {"id": "jonastalk", "scene": 4, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "room", "lines": [
            L("JONAS", "Und? Wie findest du Rheinstadt bis jetzt?", "ها؟ إيه رأيك في راينشتات لحد دلوقتي؟", "So? How do you like Rheinstadt so far?"),
        ], "opts": [
            O("nice", "Schön! Aber alles ist ein bisschen kompliziert.", "Schön, aber am ersten Tag ist alles ein bisschen viel.", "حلوة! بس كل حاجة معقدة شوية.", "Nice! But everything is a bit complicated.",
              reply=[L("JONAS", "Das wird. Am Anfang ist alles neu. Ich zeig dir morgen die Gegend.", "هتتعود. في الأول كل حاجة جديدة. بكرة هفرّجك على المنطقة.", "It'll get better. At the start everything is new. I'll show you the area tomorrow.")],
              fx={"rel": {"jonas": 2}, "flags": {"jonas_tour": True}, "learn": [{"de": "Wie findest du …?", "ar": "إيه رأيك في …؟", "en": "How do you like …?"}]}),
            O("honest", "Du hast mich nicht gehört! Ich habe lange gewartet.", "Ehrlich gesagt: Ich stand eine ganze Weile vor der Tür.", "إنت ما سمعتنيش! استنيت كتير.", "You didn't hear me! I waited a long time.",
              reply=[L("JONAS", "Ich weiß, ich weiß. Ab jetzt ziehe ich den Schlüssel immer ab. Versprochen.", "عارف، عارف. من هنا ورايح هشيل المفتاح من الباب دايمًا. وعد.", "I know, I know. From now on I'll always take the key out. Promise.")],
              fx={"rel": {"jonas": 1}, "flags": {"jonas_promise_key": True}, "learn": [{"de": "Versprochen.", "ar": "وعد.", "en": "Promise."}]}),
            O("music", "Was für Musik machst du?", "Was für Musik machst du eigentlich?", "بتعمل مزيكا إيه؟", "What kind of music do you make?",
              reply=[L("JONAS", "Elektronisch, mit Gitarre. Ich spiele dir mal was vor – leise, versprochen.", "إلكترونيك مع جيتار. هسمّعك حاجة – بصوت واطي، وعد.", "Electronic, with guitar. I'll play you something – quietly, promise.")],
              fx={"rel": {"jonas": 2}, "flags": {"jonas_music": True}, "learn": [{"de": "Was für … ?", "ar": "إيه نوع …؟", "en": "What kind of …?"}]}),
        ]},
        {"id": "tag", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "room", "overlay": {"x": 21, "y": 72, "t": "0", "rot": -8}, "lines": [
            L("JONAS", "Moment – was ist das für ein Schlüssel? Der Anhänger ist ja uralt.", "استنى – إيه المفتاح ده؟ الميدالية دي قديمة أوي.", "Wait – what kind of key is that? The tag is ancient."),
            L("N", "Unter dem Staub erkennst du die Nummer: eine Null.", "تحت التراب بتشوف الرقم: صفر.", "Under the dust you can make out the number: a zero."),
            L("JONAS", "Null? Im Haus Morgen fangen die Wohnungen bei eins an. Eine Wohnung null gibt es nicht.", "صفر؟ في بيت مورجن الشقق بتبدأ من واحد. مفيش شقة رقم صفر.", "Zero? In Haus Morgen the flats start at one. There's no flat zero."),
        ], "fx": {"inv": ["-keyring", "+old_key"], "clues": ["tag_zero"], "flags": {"hook_s01e01": True}, "check": {"return_key": "open"},
                  "journal": {"de": "Der alte Schlüssel hat einen Anhänger mit der Nummer 0. Eine Wohnung 0 gibt es im Haus nicht.", "ar": "المفتاح القديم عليه ميدالية رقم 0. ومفيش شقة رقم 0 في البيت.", "en": "The old key has a tag with the number 0. There is no flat 0 in the house."}}},
        {"id": "hook", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "night", "lines": [
            L("N", "Welche Tür öffnet dieser Schlüssel?", "المفتاح ده بيفتح أنهي باب؟", "Which door does this key open?"),
        ]},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "CINE_02"},
    ],
}
