# BUILD YOUR GERMAN LIFE – Season 2, Episode 1 "One Ticket, Three Questions" (Eine Fahrkarte, drei Fragen)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s02e01/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 2 «The City Has a Rhythm»; premise "Navigate a fictional transit network"; focus "directions,
# tickets, platforms"; hook "A station photo contains the same symbol". Characters as in CHARACTER_BIBLE.csv: Lina Weber,
# Jonas Richter, Herr Becker (career adviser, calm and structured), Frau Neumann; the Unknown Sender is never shown, only
# the envelope / key-tag motif (circle with a short line through it, no letters).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the first day of the
# new course in the Nordstadt, the route Lindenplatz – Hauptbahnhof (line 4) – Nordpark (line 7), the three questions
# (where to, which ticket, which platform), the fictional fares (3,40 / 7,80 / 60 Taler), the switched-off displays, the
# envelope on the bench and the photo wall «Rheinstadt früher» in the station hall. No backstory is added for anyone.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S02_E01_"
SINGLE = 340   # fictional fares in Taler-cent
DAY = 780
FINE = 6000
EP = {
    "id": "s02e01", "season": 2, "episode": 1, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Eine Fahrkarte, drei Fragen", "ar": "تذكرة واحدة وتلات أسئلة", "en": "One Ticket, Three Questions"},
    "season_title": {"de": "Die Stadt hat einen Rhythmus", "ar": "المدينة ليها إيقاع", "en": "The City Has a Rhythm"},
    "premise": {"de": "Mit Bus und Bahn durch Rheinstadt: Wohin? Welche Fahrkarte? Welches Gleis?", "ar": "تتنقل في راينشتات بالمواصلات: رايح فين؟ أنهي تذكرة؟ أنهي رصيف؟", "en": "Getting around Rheinstadt by tram: where to? Which ticket? Which platform?"},
    "focus": {"de": "Wegbeschreibungen, Fahrkarten, Gleise", "ar": "وصف الطريق، التذاكر، الأرصفة", "en": "directions, tickets, platforms"},
    "next": {"id": "s02e02", "de": "Die Einkaufsliste", "ar": "ليستة السوق", "en": "The Market List"},
    # used only if the player has no saved life yet (normally the life of season 1 continues)
    "start": {"day": 8, "block": 0, "money": 36000, "energy": 62, "stress": 36, "confidence": 40, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key", "tag"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): ticket inspectors on the line 7 this morning
    "events": [{"id": "control", "p": 0.5}],
    "focal": {"ACT_01": (40, 40), "ACT_02": (40, 35), "ACT_03": (60, 40), "CHAR_01": (55, 30), "CHAR_02": (30, 35), "CHAR_03": (30, 35),
              "CHAR_04": (25, 35), "CINE_01": (50, 50), "CINE_02": (65, 50), "ENV_01": (55, 55), "ENV_02": (45, 45), "ENV_03": (50, 55),
              "ENV_04": (40, 55), "ENV_05": (60, 45), "PROP_01": (45, 70), "PROP_02": (35, 40), "PROP_03": (55, 75), "PROP_04": (40, 70)},
    "items": {
        "ticket": {"de": "Fahrkarte", "ar": "تذكرة المواصلات", "en": "Ticket", "img": A + "PROP_04"},
        "old_ticket": {"de": "Alte Fahrkarte mit Zeichen", "ar": "تذكرة قديمة عليها علامة", "en": "Old ticket with a symbol", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "becker", "img": A + "CHAR_04", "name": "Herr Becker", "de": "Nachbar, Berufsberater", "ar": "جار، مستشار مهني", "en": "Neighbour, careers adviser"},
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Hausverwalterin", "ar": "مديرة العمارة", "en": "Building manager"},
    ],
    "checklist": [
        {"id": "route", "de": "Wohin? Den Weg zum Kurs finden", "ar": "رايح فين؟ تلاقي طريق الكورس", "en": "Where to? Find the way to the course"},
        {"id": "ticket", "de": "Welche Fahrkarte? Eine kaufen", "ar": "أنهي تذكرة؟ تشتري واحدة", "en": "Which ticket? Buy one"},
        {"id": "platform", "de": "Welches Gleis? Richtig umsteigen", "ar": "أنهي رصيف؟ تغيّر صح", "en": "Which platform? Change correctly"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "linden", "x": 30, "y": 72, "de": "Lindenplatz (Haus Morgen)", "ar": "ليندن بلاتس (بيت مورجن)", "en": "Lindenplatz (House Morgen)"},
        {"id": "hbf", "x": 52, "y": 46, "de": "Hauptbahnhof", "ar": "المحطة الرئيسية", "en": "Main station"},
        {"id": "nordpark", "x": 70, "y": 24, "de": "Nordpark (Deutschkurs)", "ar": "نوردبارك (كورس الألماني)", "en": "Nordpark (German course)"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Beträge, Linien und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S02E01_SC01", "de": "Montagmorgen", "ar": "الاتنين الصبح", "en": "Monday morning"},
        {"id": "S02E01_SC02", "de": "Am Bahnsteig", "ar": "على الرصيف", "en": "On the platform"},
        {"id": "S02E01_SC03", "de": "Am Automaten", "ar": "عند المكنة", "en": "At the machine"},
        {"id": "S02E01_SC04", "de": "Welche Fahrkarte?", "ar": "أنهي تذكرة؟", "en": "Which ticket?"},
        {"id": "S02E01_SC05", "de": "Das Zeichen", "ar": "العلامة", "en": "The symbol"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "morning", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Montag, Viertel nach sieben. Die Haltestelle am Lindenplatz. Eine Straßenbahn kommt, eine fährt weg.", "الاتنين، سبعة وربع. محطة ليندن بلاتس. ترام جاي، وترام ماشي.", "Monday, quarter past seven. The stop at Lindenplatz. One tram arrives, one leaves."),
            L("N", "Heute beginnt dein neuer Deutschkurs. In der Nordstadt, um neun Uhr. Dort warst du noch nie.", "النهارده أول يوم في كورس الألماني الجديد. في نوردشتات، الساعة تسعة. عمرك ما رحت هناك.", "Today your new German course starts. In the Nordstadt, at nine o'clock. You've never been there."),
        ], "hot": {"id": "tram", "x": 70, "y": 60, "w": 26, "h": 26, "de": "Die Straßenbahn", "ar": "الترام", "en": "The tram",
                   "lines": [L("N", "Eine Bahn mit einer großen Vier vorne. Aber fährt sie in die richtige Richtung?", "ترام عليه رقم أربعة كبير من قدام. بس هو رايح في الاتجاه الصح؟", "A tram with a big four on the front. But is it going in the right direction?")],
                   "fx": {"learn": [{"de": "die Richtung, -en", "ar": "الاتجاه", "en": "direction"}, {"de": "die Linie, -n", "ar": "الخط", "en": "line (route)"}]}},
         "fx": {"check": {"route": "open"}, "learn": [{"de": "die Haltestelle, -n", "ar": "المحطة (ترام/أتوبيس)", "en": "stop (tram/bus)"}, {"de": "die Straßenbahn, -en", "ar": "الترام", "en": "tram"}]}},
        {"id": "linatalk", "scene": 0, "kind": "talk", "img": A + "CHAR_01", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Du auch hier? Ich habe heute ein Vorstellungsgespräch. Den Weg habe ich nur auf einem Zettel.", "إنت كمان هنا؟ أنا عندي إنترفيو النهارده. والطريق مكتوب عندي على ورقة بس.", "You're here too? I have a job interview today. I only have the way on a piece of paper."),
        ], "opts": [
            O("together", "Sollen wir zusammen auf den Plan schauen?", "Wollen wir zusammen auf den Netzplan schauen? Dann finden wir beide den Weg.",
              "تحبي نبص على الخريطة سوا؟", "Shall we look at the map together?",
              reply=[L("LINA", "Gern. Allein werde ich nur nervös. Zu zweit geht es leichter.", "ياريت. لوحدي ببقى متوترة بس. اتنين مع بعض أسهل.", "Gladly. On my own I just get nervous. Two of us makes it easier.")],
              fx={"rel": {"lina": 2}, "flags": {"with_lina": True}, "learn": [{"de": "zusammen", "ar": "مع بعض", "en": "together"}, {"de": "Sollen wir …?", "ar": "نعمل …؟ (اقتراح)", "en": "Shall we …?"}]}),
            O("where", "Wo ist hier der Netzplan?", "Entschuldigung, weißt du, wo hier der Netzplan hängt?",
              "هي خريطة الخطوط فين هنا؟", "Where is the network map here?",
              reply=[L("LINA", "Da vorne, an der Wand. Komm mit, ich muss auch hin.", "هناك قدام، على الحيطة. تعالى معايا، أنا كمان رايحة هناك.", "Over there, on the wall. Come along, I need to go there too.")],
              fx={"rel": {"lina": 1}, "confidence": 1, "flags": {"with_lina": True}, "learn": [{"de": "Wo ist …?", "ar": "فين …؟", "en": "Where is …?"}, {"de": "der Netzplan", "ar": "خريطة الخطوط", "en": "network map"}]}),
            O("luck", "Viel Glück heute!", "Ich drücke dir die Daumen für heute!", "بالتوفيق النهارده!", "Good luck today!", keep=True,
              reply=[L("LINA", "Danke! Das brauche ich. Und du? Wohin musst du?", "شكرًا! محتاجاها. وإنت؟ رايح فين؟", "Thanks! I need it. And you? Where do you have to go?")],
              fx={"rel": {"lina": 1}, "learn": [{"de": "Viel Glück!", "ar": "بالتوفيق!", "en": "Good luck!"}, {"de": "Wohin musst du?", "ar": "إنت رايح فين؟", "en": "Where do you have to go?"}]}),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "platform", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Drei Bahnsteige, drei Anzeigetafeln – und alle sind schwarz. Schau dich um.", "تلات أرصفة، وتلات شاشات – وكلها مطفية. بص حواليك.", "Three platforms, three display boards – and all of them are black. Look around."),
        ], "spots": [
            {"id": "boards", "x": 4, "y": 4, "w": 80, "h": 22, "de": "Die Anzeigetafeln", "ar": "شاشات المواعيد", "en": "The display boards",
             "lines": [L("N", "Eine Durchsage: Wegen einer Störung sind die Anzeigen zurzeit aus. Bitte achten Sie auf die Durchsagen.", "إعلان: بسبب عطل الشاشات مطفية دلوقتي. من فضلكم خلوا بالكم من الإعلانات.", "An announcement: because of a fault the displays are currently off. Please listen to the announcements.")],
             "fx": {"clues": ["k_boards"], "learn": [{"de": "die Anzeigetafel, -n", "ar": "شاشة المواعيد", "en": "display board"}, {"de": "die Störung, -en", "ar": "العطل", "en": "fault, disruption"}, {"de": "die Durchsage, -n", "ar": "الإعلان (في المحطة)", "en": "announcement"}]}},
            {"id": "map", "x": 84, "y": 34, "w": 14, "h": 40, "de": "Ein Plan am Pfeiler", "ar": "خريطة على العمود", "en": "A map on the pillar", "insert": A + "UI_01",
             "lines": [L("N", "Ein Netzplan aus Papier. Bunte Linien, viele Punkte. Wo sich zwei Linien treffen, kann man umsteigen.", "خريطة خطوط من ورق. خطوط ملونة ونقط كتير. المكان اللي خطين بيتقابلوا فيه، تقدر تغيّر فيه.", "A paper network map. Coloured lines, lots of dots. Where two lines meet, you can change.")],
             "fx": {"clues": ["k_map"], "learn": [{"de": "umsteigen", "ar": "يغيّر (من خط لخط)", "en": "to change (trains/trams)"}, {"de": "bunt", "ar": "ملون", "en": "colourful"}]}},
            {"id": "tracks", "x": 36, "y": 70, "w": 34, "h": 28, "de": "Die Gleise", "ar": "القضبان", "en": "The tracks",
             "lines": [L("N", "Gleis eins, Gleis zwei, Gleis drei. Die Bahn hält immer auf der rechten Seite.", "رصيف واحد، رصيف اتنين، رصيف تلاتة. الترام بيقف دايمًا على الناحية اليمين.", "Platform one, platform two, platform three. The tram always stops on the right-hand side.")],
             "fx": {"clues": ["k_tracks"], "learn": [{"de": "das Gleis, -e", "ar": "الرصيف (رقم القطر)", "en": "track, platform (number)"}, {"de": "der Bahnsteig, -e", "ar": "الرصيف", "en": "platform"}]}},
            {"id": "bench", "x": 4, "y": 62, "w": 26, "h": 20, "de": "Die Bänke", "ar": "الكراسي", "en": "The benches",
             "lines": [L("N", "Ein Mann mit Zeitung seufzt: Immer montags! Jeden Montag ist etwas kaputt.", "راجل ماسك جرنال بيتنهد: دايمًا يوم الاتنين! كل اتنين فيه حاجة بايظة.", "A man with a newspaper sighs: Always on Mondays! Every Monday something is broken.")],
             "fx": {"clues": ["k_bench"], "learn": [{"de": "kaputt", "ar": "بايظ", "en": "broken"}, {"de": "jeden Montag", "ar": "كل يوم اتنين", "en": "every Monday"}]}},
        ]},
        {"id": "route", "scene": 1, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Schau: Wir sind hier, am Lindenplatz. Die Linie vier fährt bis zum Hauptbahnhof.", "بص: إحنا هنا، في ليندن بلاتس. الخط أربعة بيروح لحد المحطة الرئيسية.", "Look: we're here, at Lindenplatz. Line four goes to the main station.", when={"with_lina": True}),
            L("LINA", "Dort steigst du in die Sieben um, Richtung Nordpark. Die vierte Haltestelle ist deine.", "هناك تغيّر للخط سبعة، اتجاه نوردبارك. المحطة الرابعة هي بتاعتك.", "There you change to the seven, towards Nordpark. The fourth stop is yours.", when={"with_lina": True}),
            L("N", "Lindenplatz … Hauptbahnhof … Du fährst mit dem Finger über den Plan. Die Vier, dann umsteigen in die Sieben, Richtung Nordpark.", "ليندن بلاتس … المحطة الرئيسية … بتمشي بصباعك على الخريطة. الأربعة، وبعدين تغيّر للسبعة، اتجاه نوردبارك.", "Lindenplatz … main station … You trace the map with your finger. The four, then change to the seven, towards Nordpark.", when={"nflag": "with_lina"}),
        ], "fx": {"check": {"route": "done", "ticket": "open"},
                  "learn": [{"de": "Richtung Nordpark", "ar": "اتجاه نوردبارك", "en": "towards Nordpark"}, {"de": "in die Sieben umsteigen", "ar": "يغيّر للخط سبعة", "en": "to change to the (line) seven"}],
                  "journal": {"de": "Weg zum Kurs: Linie 4 bis Hauptbahnhof, dort umsteigen in die 7 Richtung Nordpark, 4. Haltestelle.", "ar": "طريق الكورس: الخط ٤ لحد المحطة الرئيسية، هناك أغيّر للخط ٧ اتجاه نوردبارك، رابع محطة.", "en": "Way to the course: line 4 to the main station, change there to the 7 towards Nordpark, 4th stop."}}},
        # ---------------- SC03 character interaction ----------------
        {"id": "machines", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Vor den Fahrkartenautomaten steht eine Schlange. Nur ein Automat funktioniert.", "قدام مكن التذاكر فيه طابور. مكنة واحدة بس اللي شغالة.", "There's a queue in front of the ticket machines. Only one machine is working."),
        ], "hot": {"id": "machine", "x": 64, "y": 30, "w": 14, "h": 44, "de": "Der Automat", "ar": "المكنة", "en": "The machine",
                   "lines": [L("N", "Einzelfahrschein, Tageskarte, Wochenkarte. Und unten ein Knopf für die Sprache.", "تذكرة رحلة واحدة، تذكرة يوم، تذكرة أسبوع. وتحت زرار للغة.", "Single ticket, day ticket, weekly ticket. And at the bottom a button for the language.")],
                   "fx": {"learn": [{"de": "der Einzelfahrschein", "ar": "تذكرة رحلة واحدة", "en": "single ticket"}, {"de": "die Tageskarte", "ar": "تذكرة يوم", "en": "day ticket"}]}},
         "fx": {"learn": [{"de": "der Fahrkartenautomat", "ar": "مكنة التذاكر", "en": "ticket machine"}, {"de": "die Schlange, -n", "ar": "الطابور", "en": "queue"}]}},
        {"id": "beckertalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "becker", "amb": "street", "lines": [
            L("BECKER", "Guten Morgen! Sie wohnen doch auch in Haus Morgen. Dieser Automat ist nicht einfach. Kann ich helfen?", "صباح الخير! إنت ساكن في بيت مورجن برضه. المكنة دي مش سهلة. أقدر أساعدك؟", "Good morning! You live in House Morgen too. This machine isn't easy. Can I help?"),
        ], "opts": [
            O("help", "Ja, bitte. Welche Fahrkarte brauche ich?", "Ja, gern. Können Sie mir sagen, welche Fahrkarte ich zum Nordpark brauche?",
              "أيوه لو سمحت. محتاج أنهي تذكرة؟", "Yes, please. Which ticket do I need?",
              reply=[L("BECKER", "Zum Nordpark, mit Umsteigen? Ein Einzelfahrschein reicht – wenn Sie nur einmal fahren. Für hin und zurück rechnen Sie lieber nach.", "لنوردبارك، وتغيّر؟ تذكرة رحلة واحدة تكفي – لو هتركب مرة واحدة بس. لو رايح وجاي، احسبها الأول.", "To Nordpark, with a change? A single ticket is enough – if you only travel once. For there and back, better do the maths.")],
              fx={"rel": {"becker": 2}, "flags": {"asked_becker": True}, "learn": [{"de": "Welche … brauche ich?", "ar": "محتاج أنهي …؟", "en": "Which … do I need?"}, {"de": "reichen", "ar": "يكفي", "en": "to be enough"}, {"de": "hin und zurück", "ar": "رايح جاي", "en": "there and back"}]}),
            O("self", "Danke, ich versuche es zuerst allein.", "Danke, das ist nett. Ich möchte es aber zuerst allein versuchen.",
              "شكرًا، هجرب لوحدي الأول.", "Thanks, I'll try on my own first.",
              reply=[L("BECKER", "Sehr gut. Unten rechts können Sie die Sprache wechseln. Und ich warte hier, falls Sie mich brauchen.", "كويس جدًا. تحت على اليمين تقدر تغيّر اللغة. وأنا مستني هنا لو احتجتني.", "Very good. Bottom right you can change the language. And I'll wait here in case you need me.")],
              fx={"rel": {"becker": 1}, "confidence": 2, "learn": [{"de": "versuchen", "ar": "يحاول / يجرب", "en": "to try"}, {"de": "falls", "ar": "لو / في حالة", "en": "in case"}]}),
            O("valid", "Wie lange gilt eine Tageskarte?", "Darf ich etwas fragen? Wie lange ist eine Tageskarte eigentlich gültig?",
              "تذكرة اليوم بتفضل شغالة لحد إمتى؟", "How long is a day ticket valid?", keep=True,
              reply=[L("BECKER", "Bis morgen früh um drei. Praktisch, wenn Sie heute mehr als zweimal fahren.", "لحد بكرة الساعة تلاتة الفجر. عملية لو هتركب النهارده أكتر من مرتين.", "Until three tomorrow morning. Handy if you travel more than twice today.")],
              fx={"learn": [{"de": "gültig", "ar": "ساري / شغال", "en": "valid"}, {"de": "Wie lange …?", "ar": "لحد إمتى …؟ / قد إيه …؟", "en": "How long …?"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ACT_03", "amb": "street", "lines": [
            L("N", "Die Bahn kommt in vier Minuten. Hinter dir warten drei Leute. Was nimmst du?", "الترام جاي كمان أربع دقايق. وراك تلات أشخاص مستنيين. هتاخد إيه؟", "The tram comes in four minutes. Three people are waiting behind you. What do you take?"),
        ], "opts": [
            {"id": "single", "img": A + "PROP_04", "de": "Einzelfahrschein – 3,40 Taler", "ar": "تذكرة رحلة واحدة – ٣٫٤٠ تالر", "en": "Single ticket – 3.40 Taler",
             "x": {"de": "Günstig für den Hinweg. Am Abend musst du noch einmal an den Automaten.", "ar": "رخيصة للمشوار رايح. بالليل لازم ترجع للمكنة تاني.", "en": "Cheap for the way there. In the evening you have to go to the machine again."},
             "fx": {"money": -SINGLE, "flags": {"ticket_single": True}, "check": {"ticket": "done"}, "inv": ["+ticket"], "learn": [{"de": "eine Fahrkarte kaufen", "ar": "يشتري تذكرة", "en": "to buy a ticket"}]},
             "need": {"money": SINGLE}, "show": {"money": "3,40"}},
            {"id": "day", "img": A + "ACT_03", "de": "Tageskarte – 7,80 Taler", "ar": "تذكرة يوم – ٧٫٨٠ تالر", "en": "Day ticket – 7.80 Taler",
             "x": {"de": "Teurer als zwei Einzelfahrscheine – aber du kannst heute fahren, so oft du willst, und am Abend gleich einsteigen.", "ar": "أغلى من تذكرتين رحلة واحدة – بس تقدر تركب النهارده قد ما إنت عايز، وبالليل تركب على طول.", "en": "Dearer than two single tickets – but you can travel as often as you like today and get straight on in the evening."},
             "fx": {"money": -DAY, "confidence": 1, "flags": {"ticket_day": True}, "check": {"ticket": "done"}, "inv": ["+ticket"], "learn": [{"de": "so oft du willst", "ar": "قد ما إنت عايز", "en": "as often as you like"}]},
             "need": {"money": DAY}, "show": {"money": "7,80", "confidence": "+1"}},
            {"id": "none", "img": A + "ENV_03", "de": "Ohne Fahrkarte einsteigen", "ar": "تركب من غير تذكرة", "en": "Get on without a ticket",
             "x": {"de": "Die Schlange ist lang, die Bahn kommt gleich. Kostet nichts – solange niemand kontrolliert. Sonst: 60 Taler.", "ar": "الطابور طويل، والترام جاي. مش هتدفع حاجة – طول ما محدش بيفتش. غير كده: ٦٠ تالر.", "en": "The queue is long, the tram is coming. Costs nothing – as long as nobody checks. Otherwise: 60 Taler."},
             "fx": {"stress": 6, "flags": {"no_ticket": True}, "learn": [{"de": "schwarzfahren", "ar": "يركب من غير تذكرة", "en": "to ride without a ticket"}]},
             "show": {"stress": "+6"}},
        ]},
        {"id": "printed", "scene": 3, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "when": {"nflag": "no_ticket"}, "lines": [
            L("N", "Der Automat summt. Unten kommt deine Fahrkarte heraus. Frage zwei: erledigt.", "المكنة بتزن. وتذكرتك بتطلع من تحت. السؤال التاني: خلص.", "The machine hums. Your ticket comes out at the bottom. Question two: done."),
            L("BECKER", "Und jetzt nicht vergessen: Die Fahrkarte immer bis zum Ende der Fahrt behalten.", "ودلوقتي ما تنساش: خلي التذكرة معاك لحد آخر المشوار.", "And now don't forget: always keep the ticket until the end of the journey.", when={"asked_becker": True}),
        ], "fx": {"learn": [{"de": "behalten", "ar": "يحتفظ بـ", "en": "to keep"}, {"de": "erledigt", "ar": "خلص / اتعمل", "en": "done, sorted"}]}},
        {"id": "hbf", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Hauptbahnhof. Viele Menschen, viele Treppen. Und plötzlich: Jonas, mit Kopfhörern um den Hals.", "المحطة الرئيسية. ناس كتير، وسلالم كتير. وفجأة: يوناس، والسماعات على رقبته.", "Main station. Lots of people, lots of stairs. And suddenly: Jonas, with headphones round his neck."),
            L("JONAS", "Hey! Du willst zur Sieben? Die fährt von Gleis drei. Die Treppe runter, dann links.", "هاي! إنت رايح للسبعة؟ دي بتقوم من رصيف تلاتة. انزل السلم، وبعدين شمال.", "Hey! You want the seven? It leaves from platform three. Down the stairs, then left."),
        ], "fx": {"check": {"platform": "open"}, "learn": [{"de": "die Treppe runter", "ar": "تنزل السلم", "en": "down the stairs"}, {"de": "links / rechts", "ar": "شمال / يمين", "en": "left / right"}]}},
        {"id": "jonastalk", "scene": 3, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Aber Vorsicht: Auf Gleis zwei fährt auch eine Sieben. In die andere Richtung.", "بس خلي بالك: على رصيف اتنين فيه سبعة برضه. رايحة الناحية التانية.", "But careful: a seven also leaves from platform two. In the other direction."),
        ], "opts": [
            O("repeat", "Also: Treppe runter, links, Gleis drei. Richtig?", "Moment, ich wiederhole: die Treppe runter, dann links, Gleis drei, Richtung Nordpark. Stimmt das?",
              "يعني: أنزل السلم، شمال، رصيف تلاتة. صح؟", "So: down the stairs, left, platform three. Right?",
              reply=[L("JONAS", "Genau! Du klingst schon wie die Durchsage. Viel Spaß im Kurs!", "بالظبط! إنت بقيت شبه الإعلان بتاع المحطة. استمتع في الكورس!", "Exactly! You already sound like the announcement. Have fun on the course!")],
              fx={"rel": {"jonas": 1}, "confidence": 3, "flags": {"right_platform": True}, "check": {"platform": "done"},
                  "learn": [{"de": "Ich wiederhole: …", "ar": "هكرر: …", "en": "Let me repeat: …"}, {"de": "Stimmt das?", "ar": "مظبوط كده؟", "en": "Is that right?"}]}),
            O("rush", "Danke! Ich muss los!", "Danke dir, ich muss ganz schnell los!", "شكرًا! لازم أمشي!", "Thanks! I have to go!",
              reply=[L("JONAS", "Warte, welches Gleis hast du jetzt …? Okay, weg ist er.", "استنى، إنت فهمت أنهي رصيف …؟ أوكيه، مشي خلاص.", "Wait, which platform did you … ? Okay, gone.")],
              fx={"flags": {"wrong_platform": True}, "stress": 4, "learn": [{"de": "Ich muss los!", "ar": "لازم أمشي!", "en": "I have to go!"}]}),
            O("gig", "Und wohin fährst du?", "Und du? Wohin fährst du so früh?", "وإنت رايح فين؟", "And where are you going?", keep=True,
              reply=[L("JONAS", "Zur Probe. Wir spielen am Freitag im Jugendzentrum. Kommst du?", "للبروفة. هنعزف يوم الجمعة في مركز الشباب. هتيجي؟", "To rehearsal. We're playing at the youth centre on Friday. Are you coming?")],
              fx={"rel": {"jonas": 1}, "learn": [{"de": "die Probe, -n", "ar": "البروفة", "en": "rehearsal"}, {"de": "am Freitag", "ar": "يوم الجمعة", "en": "on Friday"}]}),
        ]},
        {"id": "ride", "scene": 3, "kind": "shot", "img": A + "CINE_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Die Sieben fährt durch die Stadt. Eine Brücke, ein Park, ein Markt.", "السبعة ماشية في المدينة. كوبري، وجنينة، وسوق.", "The seven runs through the city. A bridge, a park, a market."),
            L("N", "Nach zwei Haltestellen merkst du: Die Namen sind falsch. Falsche Richtung! Du steigst aus und fährst zurück.", "بعد محطتين تاخد بالك: الأسامي غلط. الاتجاه الغلط! تنزل وترجع.", "After two stops you notice: the names are wrong. Wrong direction! You get off and go back.", when={"wrong_platform": True}),
            L("N", "An der nächsten Haltestelle steigen zwei Kontrolleure ein. Die Fahrkarten, bitte! Du hast keine.", "في المحطة اللي بعدها بيطلع اتنين مفتشين. التذاكر لو سمحتم! وإنت ما معاكش.", "At the next stop two inspectors get on. Tickets, please! You don't have one.", when={"no_ticket": True, "ev": "control"}),
            L("N", "Das kostet sechzig Taler. Und alle im Wagen schauen dich an.", "ده هيكلفك ستين تالر. وكل اللي في العربية بيبصولك.", "That costs sixty Taler. And everyone in the carriage looks at you.", when={"no_ticket": True, "ev": "control"}),
            L("N", "Heute kontrolliert niemand. Aber an jeder Haltestelle schaust du nervös zur Tür.", "النهارده محدش بيفتش. بس في كل محطة بتبص على الباب وإنت متوتر.", "Nobody checks today. But at every stop you look nervously at the door.", when={"no_ticket": True, "nev": "control"}),
            L("N", "Nordpark. Du steigst aus. Der Kurs beginnt in fünf Minuten.", "نوردبارك. بتنزل. الكورس هيبدأ كمان خمس دقايق.", "Nordpark. You get off. The course starts in five minutes.", when={"nflag": "wrong_platform"}),
            L("N", "Nordpark – endlich. Du kommst zehn Minuten zu spät, aber du bist da.", "نوردبارك – أخيرًا. وصلت متأخر عشر دقايق، بس وصلت.", "Nordpark – at last. You're ten minutes late, but you're there.", when={"wrong_platform": True}),
        ], "fx_if": [
            {"when": {"wrong_platform": True}, "fx": {"time": 1, "stress": 6, "check": {"platform": "done"},
                                                     "journal": {"de": "Falsches Gleis, falsche Richtung. Nächstes Mal: Richtung wiederholen und nachfragen.", "ar": "رصيف غلط، اتجاه غلط. المرة الجاية: أكرر الاتجاه وأسأل تاني.", "en": "Wrong platform, wrong direction. Next time: repeat the direction and ask again."}}},
            {"when": {"no_ticket": True, "ev": "control"}, "fx": {"money": -FINE, "stress": 10,
                                                                  "journal": {"de": "Ohne Fahrkarte kontrolliert: 60 Taler (fiktiv). Das war teuer.", "ar": "اتفتشت من غير تذكرة: ٦٠ تالر (وهمي). كانت غالية.", "en": "Caught without a ticket: 60 Taler (fictional). That was expensive."}}},
        ], "fx": {"learn": [{"de": "aussteigen", "ar": "ينزل (من المواصلة)", "en": "to get off"}, {"de": "zu spät kommen", "ar": "يتأخر", "en": "to be late"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "evening", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "left", "amb": "street", "lines": [
            L("N", "Am Abend regnet es. Du fährst allein zurück – diesmal kennst du den Weg.", "بالليل الدنيا بتمطر. بترجع لوحدك – المرة دي عارف الطريق.", "In the evening it's raining. You travel back alone – this time you know the way."),
            L("N", "Am Automaten kaufst du noch einen Einzelfahrschein. Wieder 3,40 Taler.", "عند المكنة بتشتري تذكرة رحلة واحدة كمان. تاني ٣٫٤٠ تالر.", "At the machine you buy another single ticket. Another 3.40 Taler.", when={"ticket_single": True}),
            L("N", "Mit der Tageskarte steigst du einfach ein. Kein Automat, keine Schlange.", "بتذكرة اليوم بتركب على طول. لا مكنة ولا طابور.", "With the day ticket you just get on. No machine, no queue.", when={"ticket_day": True}),
            L("N", "Diesmal kaufst du eine Fahrkarte. Das Herzklopfen von heute Morgen brauchst du nicht noch einmal.", "المرة دي بتشتري تذكرة. مش عايز رعشة القلب بتاعة الصبح تاني.", "This time you buy a ticket. You don't need this morning's pounding heart again.", when={"no_ticket": True}),
        ], "fx_if": [
            {"when": {"ticket_single": True}, "fx": {"money": -SINGLE}},
            {"when": {"no_ticket": True}, "fx": {"money": -SINGLE, "check": {"ticket": "done"}, "inv": ["+ticket"]}},
        ], "fx": {"learn": [{"de": "Es regnet.", "ar": "الدنيا بتمطر.", "en": "It's raining."}, {"de": "zurückfahren", "ar": "يرجع (بالمواصلات)", "en": "to travel back"}]}},
        {"id": "arrive", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Lindenplatz. Die Türen gehen auf. Unter dem Dach ist es trocken.", "ليندن بلاتس. الأبواب بتفتح. تحت المظلة الدنيا ناشفة.", "Lindenplatz. The doors open. Under the roof it's dry."),
            L("N", "Auf der Bank, genau da, wo du heute Morgen gewartet hast, liegt ein Umschlag.", "على الكرسي، في نفس المكان اللي استنيت فيه الصبح، فيه ظرف.", "On the bench, exactly where you waited this morning, there's an envelope."),
        ], "fx": {"learn": [{"de": "der Umschlag, -¨e", "ar": "الظرف", "en": "envelope"}, {"de": "trocken", "ar": "ناشف", "en": "dry"}]}},
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Kein Name, keine Adresse. Nur ein kleines Zeichen: ein Kreis mit einem Strich.", "لا اسم ولا عنوان. علامة صغيرة بس: دايرة وفيها خط.", "No name, no address. Just a small symbol: a circle with a line through it."),
            L("N", "Du legst deinen alten Schlüssel daneben. Auf der Rückseite vom Anhänger M-0: dasselbe Zeichen.", "بتحط مفتاحك القديم جنبه. على ضهر الميدالية M-0: نفس العلامة.", "You put your old key next to it. On the back of the M-0 tag: the same symbol."),
        ], "fx": {"clues": ["symbol_circle"], "learn": [{"de": "das Zeichen, -", "ar": "العلامة", "en": "sign, symbol"}, {"de": "dasselbe", "ar": "نفس الـ (الحاجة)", "en": "the same"}]}},
        {"id": "oldticket", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Umschlag: eine alte Fahrkarte. Die Farben sind blass, das Papier ist weich.", "جوه الظرف: تذكرة قديمة. الألوان باهتة، والورق طري.", "In the envelope: an old ticket. The colours are faded, the paper is soft."),
            L("N", "Und in der Ecke, gestempelt: wieder der Kreis mit dem Strich.", "وفي الركن، متختمة: تاني الدايرة اللي فيها خط.", "And in the corner, stamped: the circle with the line again."),
        ], "fx": {"inv": ["+old_ticket"], "learn": [{"de": "blass", "ar": "باهت", "en": "pale, faded"}, {"de": "die Ecke, -n", "ar": "الركن", "en": "corner"}],
                  "journal": {"de": "Auf der Bank am Lindenplatz: ein Umschlag ohne Namen. Darin eine alte Fahrkarte. Überall dasselbe Zeichen: Kreis mit Strich – auch auf meinem Anhänger M-0.", "ar": "على كرسي ليندن بلاتس: ظرف من غير اسم. جواه تذكرة قديمة. نفس العلامة في كل حتة: دايرة فيها خط – حتى على ميدالية M-0 بتاعتي.", "en": "On the bench at Lindenplatz: an envelope with no name. Inside, an old ticket. The same symbol everywhere: a circle with a line – on my M-0 tag too."}}},
        {"id": "wall", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "hall", "lines": [
            L("N", "In der Bahnhofshalle hängt eine Fotowand: Rheinstadt früher. Davor steht jemand, den du kennst.", "في صالة المحطة فيه حيطة صور: راينشتات زمان. وقدامها واقف حد إنت عارفه.", "In the station hall there's a photo wall: Rheinstadt in the old days. Someone you know is standing in front of it."),
        ], "fx": {"learn": [{"de": "früher", "ar": "زمان", "en": "in the past, formerly"}, {"de": "das Foto, -s", "ar": "الصورة", "en": "photo"}]}},
        {"id": "neumanntalk", "scene": 4, "kind": "talk", "img": A + "CHAR_03", "who": "neumann", "amb": "hall", "lines": [
            L("NEUMANN", "Oh, guten Abend! Ich schaue mir gern die alten Fotos an. Unser Haus ist auch irgendwo hier.", "أوه، مساء الخير! أنا بحب أتفرج على الصور القديمة. بيتنا برضه موجود هنا في حتة.", "Oh, good evening! I like looking at the old photos. Our house is somewhere here too."),
        ], "opts": [
            O("show", "Frau Neumann, kennen Sie dieses Zeichen?", "Frau Neumann, darf ich Ihnen etwas zeigen? Kennen Sie dieses Zeichen?",
              "فراو نويمان، تعرفي العلامة دي؟", "Frau Neumann, do you know this symbol?",
              reply=[L("NEUMANN", "Ein Kreis mit einem Strich … Den habe ich schon einmal gesehen. Warten Sie. Dort, auf dem alten Foto.", "دايرة فيها خط … أنا شفتها قبل كده. استنى. هناك، في الصورة القديمة.", "A circle with a line … I've seen that before. Wait. There, in the old photo.")],
              fx={"rel": {"neumann": 2}, "confidence": 2, "flags": {"showed_symbol": True},
                  "learn": [{"de": "Kennen Sie …?", "ar": "تعرف/تعرفي …؟ (رسمي)", "en": "Do you know …? (formal)"}, {"de": "Darf ich Ihnen etwas zeigen?", "ar": "ممكن أوريك حاجة؟ (رسمي)", "en": "May I show you something?"}]}),
            O("house", "Wo ist denn unser Haus?", "Das ist ja spannend. Wo ist denn unser Haus auf den Fotos?",
              "طب فين بيتنا في الصور؟", "So where is our house?",
              reply=[L("NEUMANN", "Hier, hinter der alten Haltestelle. Damals hieß der Platz noch anders. Schauen Sie mal, das Foto da.", "هنا، ورا المحطة القديمة. زمان الميدان كان اسمه حاجة تانية. بص، الصورة دي.", "Here, behind the old stop. Back then the square had a different name. Have a look, that photo there.")],
              fx={"rel": {"neumann": 1}, "learn": [{"de": "damals", "ar": "ساعتها / زمان", "en": "back then"}, {"de": "spannend", "ar": "مشوق", "en": "exciting, interesting"}]}),
        ]},
        {"id": "photo", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "hall", "lines": [
            L("N", "Ein altes Foto: die Haltestelle Lindenplatz, vor vielen Jahren. Eine Straßenbahn, ein Pfeiler.", "صورة قديمة: محطة ليندن بلاتس، من سنين كتير. ترام، وعمود.", "An old photo: the Lindenplatz stop, many years ago. A tram, a pillar."),
            L("N", "Und auf dem Pfeiler, gelb und ganz deutlich: ein Kreis mit einem Strich.", "وعلى العمود، أصفر وواضح خالص: دايرة فيها خط.", "And on the pillar, yellow and very clear: a circle with a line through it."),
            L("NEUMANN", "Dasselbe Zeichen wie auf Ihrer Fahrkarte. Seltsam. Sehr seltsam.", "نفس العلامة اللي على تذكرتك. غريبة. غريبة جدًا.", "The same symbol as on your ticket. Strange. Very strange.", when={"showed_symbol": True}),
        ], "fx": {"clues": ["photo_symbol"], "flags": {"hook_s02e01": True},
                  "learn": [{"de": "seltsam", "ar": "غريب", "en": "strange"}, {"de": "deutlich", "ar": "واضح", "en": "clear(ly)"}],
                  "journal": {"de": "Fotowand im Bahnhof: Auf einem alten Foto der Haltestelle Lindenplatz ist dasselbe Zeichen. Wer hat mir den Umschlag hingelegt?", "ar": "حيطة الصور في المحطة: في صورة قديمة لمحطة ليندن بلاتس نفس العلامة. مين اللي ساب لي الظرف؟", "en": "Photo wall at the station: an old photo of the Lindenplatz stop shows the same symbol. Who left me the envelope?"}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
