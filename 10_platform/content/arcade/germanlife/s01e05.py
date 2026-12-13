# BUILD YOUR GERMAN LIFE – Season 1, Episode 5 "House Morgen" (Haus Morgen) – season finale
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s01e05/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag).
#
# Canon (package): premise "Agree on shared-house routines and discover an old key tag"; focus "household vocabulary,
# proposals"; hook "The tag matches the M-0 label"; season finale "a key tag and notice refer to Room 0".
# Characters as in CHARACTER_BIBLE.csv: Lina Weber (learns to delegate), Jonas Richter (learns reliability), Frau Neumann
# (trust through clear communication), Amira Haddad (asking for help is not failure).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the house meeting in
# the shared kitchen at six, the three kinds of cleaning rota, the tag in the kitchen drawer, Frau Neumann's keys for
# storeroom 3 and her never having had a key for the door without a number. The door stays closed (season 2 canon).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S01_E05_"
EP = {
    "id": "s01e05", "season": 1, "episode": 5, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
    "season_title": {"de": "Ein Ort zum Anfangen", "ar": "مكان للبداية", "en": "A Place to Begin"},
    "premise": {"de": "Regeln für das Zusammenleben finden – und einen alten Schlüsselanhänger entdecken.", "ar": "تتفقوا على نظام البيت – وتلاقي ميدالية مفاتيح قديمة.", "en": "Agree on shared-house routines – and discover an old key tag."},
    "focus": {"de": "Haushalt, Vorschläge machen", "ar": "شغل البيت، تقديم اقتراحات", "en": "household vocabulary, proposals"},
    "next": {"id": "s02e01", "de": "Eine Fahrkarte, drei Fragen", "ar": "تذكرة واحدة وتلات أسئلة", "en": "One Ticket, Three Questions"},
    # used only if the player has no saved life yet (normally the life of episode 4 continues)
    "start": {"day": 5, "block": 0, "money": 39500, "energy": 60, "stress": 38, "confidence": 38, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Amira brings home-made biscuits to the meeting
    "events": [{"id": "amira_biscuits", "p": 0.5}],
    "focal": {"ACT_01": (45, 40), "ACT_02": (35, 40), "ACT_03": (50, 40), "CHAR_01": (60, 30), "CHAR_02": (40, 35), "CHAR_03": (35, 35),
              "CHAR_04": (35, 35), "CINE_01": (75, 45), "CINE_02": (45, 45), "ENV_01": (40, 55), "ENV_02": (65, 55), "ENV_03": (55, 55),
              "ENV_04": (45, 55), "ENV_05": (55, 55), "PROP_01": (60, 60), "PROP_02": (60, 45), "PROP_03": (35, 55), "PROP_04": (40, 40)},
    "items": {
        "tag": {"de": "Alter Schlüsselanhänger „M-0“", "ar": "ميدالية مفاتيح قديمة „M-0“", "en": "Old key tag “M-0”", "img": A + "PROP_01"},
        "rota": {"de": "Putzplan der WG", "ar": "جدول التنضيف في الشقة", "en": "Flat-share cleaning rota", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Hausverwalterin", "ar": "مديرة العمارة", "en": "Building manager"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Aus deinem Deutschkurs", "ar": "معاك في كورس الألماني", "en": "From your German course"},
    ],
    "checklist": [
        {"id": "meeting", "de": "Zur Hausbesprechung gehen", "ar": "تحضر اجتماع البيت", "en": "Go to the house meeting"},
        {"id": "rota", "de": "Einen Putzplan vereinbaren", "ar": "تتفقوا على جدول تنضيف", "en": "Agree on a cleaning rota"},
        {"id": "tag", "de": "Frau Neumann den Anhänger zeigen", "ar": "توري فراو نويمان الميدالية", "en": "Show Frau Neumann the tag"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "kitchen", "x": 46, "y": 50, "de": "Gemeinsame Küche", "ar": "المطبخ المشترك", "en": "Shared kitchen"},
        {"id": "laundry", "x": 38, "y": 74, "de": "Waschkeller", "ar": "أوضة الغسيل في البدروم", "en": "Laundry cellar"},
        {"id": "balcony", "x": 82, "y": 30, "de": "Balkon zum Hof", "ar": "البلكونة على الحوش", "en": "Balcony over the courtyard"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Beträge und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S01E05_SC01", "de": "Donnerstag", "ar": "الخميس", "en": "Thursday"},
        {"id": "S01E05_SC02", "de": "Küche und Keller", "ar": "المطبخ والبدروم", "en": "Kitchen and cellar"},
        {"id": "S01E05_SC03", "de": "Die Hausbesprechung", "ar": "اجتماع البيت", "en": "The house meeting"},
        {"id": "S01E05_SC04", "de": "Welcher Plan?", "ar": "أنهي جدول؟", "en": "Which rota?"},
        {"id": "S01E05_SC05", "de": "M-0", "ar": "M-0", "en": "M-0"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "kettle", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "room", "lines": [
            L("N", "Donnerstagmorgen. Der Wasserkocher pfeift. In der Küche riecht es nach Tee.", "الخميس الصبح. الكاتل بيصفّر. المطبخ ريحته شاي.", "Thursday morning. The kettle whistles. The kitchen smells of tea."),
            L("JONAS", "Heute um sechs ist Hausbesprechung. Lina hat einen Zettel geschrieben. Mit drei Ausrufezeichen.", "النهارده الساعة ستة فيه اجتماع للبيت. لينا كتبت ورقة. بتلات علامات تعجب.", "There's a house meeting at six today. Lina has written a note. With three exclamation marks."),
        ], "fx": {"check": {"meeting": "open"}, "learn": [{"de": "der Wasserkocher", "ar": "الكاتل", "en": "kettle"}, {"de": "die Hausbesprechung", "ar": "اجتماع البيت", "en": "house meeting"}]}},
        {"id": "shoes", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "hall", "lines": [
            L("N", "Im Flur stehen Schuhe, Jacken, eine Gitarrentasche. Alles ein bisschen durcheinander.", "في الطرقة جزم، وجواكت، وشنطة جيتار. كل حاجة ملخبطة شوية.", "In the hallway there are shoes, jackets, a guitar bag. Everything a bit of a mess."),
        ], "hot": {"id": "rack", "x": 14, "y": 66, "w": 26, "h": 26, "de": "Das Schuhregal", "ar": "جزامة", "en": "The shoe rack",
                   "lines": [L("N", "Das Schuhregal ist voll. Deine Schuhe stehen davor, auf dem Boden.", "الجزامة مليانة. جزمتك واقفة قدامها، على الأرض.", "The shoe rack is full. Your shoes are in front of it, on the floor.")],
                   "fx": {"learn": [{"de": "das Regal, -e", "ar": "الرف", "en": "shelf, rack"}, {"de": "durcheinander", "ar": "ملخبط", "en": "in a mess"}]}}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "kitchen", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "room", "need": 3, "lines": [
            L("N", "Was in der WG nicht gut läuft, siehst du in der Küche. Schau dich um.", "اللي مش ماشي كويس في الشقة باين في المطبخ. بص حواليك.", "What isn't working well in the flat share you can see in the kitchen. Look around."),
        ], "spots": [
            {"id": "jars", "x": 72, "y": 14, "w": 26, "h": 30, "de": "Gläser im Regal", "ar": "البرطمانات على الرف", "en": "Jars on the shelf", "insert": A + "PROP_03",
             "lines": [L("N", "Nudeln, Reis, Haferflocken. Keine Etiketten. Wem gehört was?", "مكرونة، ورز، شوفان. من غير ورق. مين بتاع إيه؟", "Pasta, rice, oats. No labels. What belongs to whom?")],
             "fx": {"clues": ["k_jars"], "learn": [{"de": "Wem gehört …?", "ar": "… بتاع مين؟", "en": "Who does … belong to?"}, {"de": "die Nudeln (Pl.)", "ar": "المكرونة", "en": "pasta"}]}},
            {"id": "fridge", "x": 86, "y": 50, "w": 13, "h": 40, "de": "Kühlschrank", "ar": "التلاجة", "en": "Fridge", "insert": A + "PROP_04",
             "lines": [L("N", "Am Kühlschrank hängt ein Zettel. Nur Striche und Pfeile. Jonas’ Einkaufsliste?", "على التلاجة ورقة متعلقة. شَخابيط وأسهم بس. ليستة طلبات يوناس؟", "There's a note on the fridge. Just lines and arrows. Jonas's shopping list?")],
             "fx": {"clues": ["k_fridge"], "learn": [{"de": "der Kühlschrank", "ar": "التلاجة", "en": "fridge"}, {"de": "die Einkaufsliste", "ar": "ليستة الطلبات", "en": "shopping list"}]}},
            {"id": "table", "x": 28, "y": 42, "w": 30, "h": 36, "de": "Der Tisch", "ar": "الترابيزة", "en": "The table",
             "lines": [L("N", "Krümel, zwei Tassen, ein Teller von gestern. Niemand hat gespült.", "فتافيت، وكوبايتين، وطبق من امبارح. محدش غسل المواعين.", "Crumbs, two cups, a plate from yesterday. Nobody has washed up.")],
             "fx": {"clues": ["k_dishes"], "learn": [{"de": "spülen / abwaschen", "ar": "يغسل المواعين", "en": "to wash up"}, {"de": "die Tasse, -n", "ar": "الكوباية / الفنجان", "en": "cup"}]}},
            {"id": "bin", "x": 60, "y": 60, "w": 22, "h": 34, "de": "Unter der Spüle", "ar": "تحت الحوض", "en": "Under the sink",
             "lines": [L("N", "Der Müll ist voll. Papier, Plastik, Bio – alles in einem Eimer.", "الزبالة مليانة. ورق، وبلاستيك، وبواقي أكل – كله في جردل واحد.", "The bin is full. Paper, plastic, food waste – all in one bin.")],
             "fx": {"clues": ["k_bin"], "learn": [{"de": "der Müll", "ar": "الزبالة", "en": "rubbish"}, {"de": "den Müll trennen", "ar": "يفصل الزبالة", "en": "to separate the rubbish"}]}},
        ]},
        {"id": "laundry", "scene": 1, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "hall", "lines": [
            L("N", "Im Waschkeller laufen zwei Maschinen. Die dritte ist voll mit fremder Wäsche. Seit Montag.", "في أوضة الغسيل تحت فيه غسالتين شغالين. والتالتة مليانة هدوم حد تاني. من يوم الاتنين.", "In the laundry cellar two machines are running. The third is full of someone else's washing. Since Monday."),
        ], "hot": {"id": "machine", "x": 76, "y": 40, "w": 14, "h": 30, "de": "Die dritte Maschine", "ar": "الغسالة التالتة", "en": "The third machine",
                   "lines": [L("N", "Schwarze T-Shirts, eine Bandjacke. Das ist eindeutig Jonas.", "تيشيرتات سودا، وجاكت فرقة مزيكا. ده أكيد يوناس.", "Black T-shirts, a band jacket. That's clearly Jonas.")],
                   "fx": {"clues": ["k_laundry"], "learn": [{"de": "die Wäsche", "ar": "الغسيل (الهدوم)", "en": "laundry, washing"}, {"de": "die Waschmaschine", "ar": "الغسالة", "en": "washing machine"}]}},
         "fx": {"learn": [{"de": "der Waschkeller", "ar": "أوضة الغسيل في البدروم", "en": "laundry cellar"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "meeting", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "room", "lines": [
            L("N", "Achtzehn Uhr. Am Küchentisch sitzen Lina, Jonas – und Amira. Lina hat sie mitgebracht.", "الساعة ستة. على ترابيزة المطبخ قاعدين لينا، ويوناس – وأميرة. لينا جابتها معاها.", "Six p.m. At the kitchen table sit Lina, Jonas – and Amira. Lina brought her along."),
            L("AMIRA", "Ich habe Kekse gebacken. Zum ersten Mal mit einem deutschen Rezept!", "أنا عملت بسكوت. أول مرة بوصفة ألماني!", "I've baked biscuits. For the first time with a German recipe!", when={"ev": "amira_biscuits"}),
            L("LINA", "Okay. Ich habe eine Liste. Spülen, Müll, Bad, Treppe, Waschkeller …", "أوكيه. معايا ليستة. المواعين، والزبالة، والحمام، والسلم، وأوضة الغسيل …", "Okay. I have a list. Washing up, rubbish, bathroom, stairs, laundry cellar …"),
        ], "fx": {"check": {"meeting": "done", "rota": "open"}, "learn": [{"de": "achtzehn Uhr", "ar": "الساعة ستة بالليل", "en": "six p.m. (18:00)"}, {"de": "die Treppe putzen", "ar": "ينضّف السلم", "en": "to clean the stairs"}]}},
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "lina", "amb": "room", "lines": [
            L("LINA", "Ehrlich gesagt mache ich das meiste selbst. Und dann bin ich müde und sauer. Was meinst du?", "بصراحة أنا بعمل أغلب الحاجات بنفسي. وبعدين ببقى تعبانة ومتضايقة. إنت رأيك إيه؟", "To be honest, I do most of it myself. And then I'm tired and annoyed. What do you think?"),
        ], "opts": [
            O("propose", "Ich schlage vor: Jeder macht eine Aufgabe pro Woche.", "Ich schlage vor, dass jeder pro Woche eine feste Aufgabe übernimmt.",
              "أنا بقترح: كل واحد ياخد مهمة في الأسبوع.", "I suggest: everyone does one task per week.",
              reply=[L("LINA", "Ja! Eine Aufgabe für jeden. Und ich mache nur meine. Das muss ich üben.", "أيوه! مهمة لكل واحد. وأنا هعمل بتاعتي بس. لازم أتمرن على ده.", "Yes! One task for everyone. And I'll only do mine. I have to practise that.")],
              fx={"rel": {"lina": 2}, "confidence": 2, "flags": {"proposed": True}, "learn": [{"de": "Ich schlage vor, …", "ar": "أنا بقترح …", "en": "I suggest …"}, {"de": "die Aufgabe, -n", "ar": "المهمة", "en": "task"}, {"de": "pro Woche", "ar": "في الأسبوع", "en": "per week"}]}),
            O("howabout", "Wie wäre es mit einem Plan an der Wand?", "Wie wäre es, wenn wir einen Plan an die Wand hängen? Dann sieht jeder, was er machen muss.",
              "إيه رأيكم في جدول على الحيطة؟", "How about a rota on the wall?",
              reply=[L("LINA", "Ein Plan an der Wand … Den sehe ich jeden Morgen. Gute Idee.", "جدول على الحيطة … هشوفه كل يوم الصبح. فكرة حلوة.", "A rota on the wall … I'll see it every morning. Good idea.")],
              fx={"rel": {"lina": 1}, "confidence": 2, "flags": {"proposed": True}, "learn": [{"de": "Wie wäre es mit …?", "ar": "إيه رأيك في …؟", "en": "How about …?"}, {"de": "an der Wand", "ar": "على الحيطة", "en": "on the wall"}]}),
            O("you", "Du machst das doch gut.", "Du machst das doch schon richtig gut, Lina.", "ما إنتي بتعمليها كويس.", "But you do it well.", keep=True,
              reply=[L("LINA", "Danke … aber genau das ist das Problem. Ich will nicht alles allein machen.", "شكرًا … بس هي دي المشكلة بالظبط. أنا مش عايزة أعمل كل حاجة لوحدي.", "Thanks … but that's exactly the problem. I don't want to do everything alone.")],
              fx={"learn": [{"de": "allein", "ar": "لوحدي", "en": "alone"}]}),
        ]},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "room", "lines": [
            L("JONAS", "Ich weiß, ich weiß. Die Wäsche im Keller ist von mir. Ich hatte Proben, Konzerte …", "عارف، عارف. الغسيل اللي تحت بتاعي. كان عندي بروفات، وحفلات …", "I know, I know. The washing in the cellar is mine. I had rehearsals, concerts …"),
        ], "opts": [
            O("clear", "Kannst du sie heute noch holen, bitte?", "Könntest du sie bitte heute noch aus der Maschine holen? Dann kann Amira waschen.",
              "ممكن تطلّعها النهارده لو سمحت؟", "Can you get it out today, please?",
              reply=[L("JONAS", "Heute noch. Versprochen. Und diesmal halte ich es – frag Frau Neumann!", "النهارده. وعد. والمرة دي هوفي بوعدي – اسأل فراو نويمان!", "Today. Promise. And this time I'll keep it – ask Frau Neumann!")],
              fx={"rel": {"jonas": 1}, "flags": {"jonas_laundry": True}, "learn": [{"de": "heute noch", "ar": "النهارده (قبل ما اليوم يخلص)", "en": "today (still)"}, {"de": "Versprochen!", "ar": "وعد!", "en": "Promise!"}]}),
            O("music", "Wann ist dein nächstes Konzert?", "Erzähl mal, wann ist eigentlich dein nächstes Konzert?", "حفلتك الجاية إمتى؟", "When is your next concert?", keep=True,
              reply=[L("JONAS", "Samstag, nach dem Hoffest. Im Hof! Lina weiß es noch nicht …", "السبت، بعد حفلة الحوش. في الحوش! لينا لسه ما تعرفش …", "Saturday, after the courtyard party. In the courtyard! Lina doesn't know yet …")],
              fx={"rel": {"jonas": 1}, "learn": [{"de": "das Konzert, -e", "ar": "الحفلة (مزيكا)", "en": "concert"}, {"de": "nach dem …", "ar": "بعد الـ …", "en": "after the …"}]}),
        ]},
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "amira", "amb": "room", "lines": [
            L("AMIRA", "Ich kann den Plan zeichnen. Mit Farben. Aber … darf ich als Gast überhaupt mitreden?", "أنا ممكن أرسم الجدول. بالألوان. بس … ينفع أشارك في الكلام وأنا ضيفة؟", "I can draw the rota. With colours. But … am I even allowed to have a say as a guest?"),
        ], "opts": [
            O("yes", "Natürlich! Zeichnest du ihn für uns?", "Natürlich darfst du das! Würdest du den Plan für uns zeichnen?", "طبعًا! ترسميه لينا؟", "Of course! Will you draw it for us?",
              reply=[L("AMIRA", "Gern! Siehst du – ich habe gefragt, und es war gar nicht schlimm.", "بكل سرور! شايف – أنا سألت، وماكانش وحش خالص.", "Gladly! You see – I asked, and it wasn't bad at all.")],
              fx={"rel": {"amira": 2}, "flags": {"amira_draws": True}, "learn": [{"de": "mitreden", "ar": "يشارك في الكلام", "en": "to have a say"}, {"de": "Würdest du …?", "ar": "ممكن …؟ (بأدب)", "en": "Would you …?"}]}),
            O("help", "Hilfst du mir mit den Wörtern? Bad, Treppe …", "Kannst du mir helfen? Ich kenne noch nicht alle Wörter: Bad, Treppe, Müll …", "تساعديني في الكلمات؟ حمام، سلم …", "Will you help me with the words? Bathroom, stairs …",
              reply=[L("AMIRA", "Klar! Wir schreiben sie zusammen auf. Ich frage gern – du auch, oder?", "أكيد! نكتبهم سوا. أنا بحب أسأل – وإنت كمان، صح؟", "Sure! We'll write them down together. I like asking – you too, right?")],
              fx={"rel": {"amira": 2}, "confidence": 1, "flags": {"amira_words": True}, "learn": [{"de": "Kannst du mir helfen?", "ar": "ممكن تساعدني؟", "en": "Can you help me?"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_02", "amb": "room", "lines": [
            L("N", "Am Ende liegen drei Ideen auf dem Tisch. Welchen Plan schlägst du vor?", "في الآخر فيه تلات أفكار على الترابيزة. هتقترح أنهي جدول؟", "In the end there are three ideas on the table. Which rota do you suggest?"),
        ], "opts": [
            {"id": "weekly", "img": A + "PROP_02", "de": "Ein fester Wochenplan", "ar": "جدول ثابت في الأسبوع", "en": "A fixed weekly rota",
             "x": {"de": "Jede Woche hat jeder eine Aufgabe, dann wird getauscht. Klar und fair – aber du musst dich auch daran halten.", "ar": "كل أسبوع كل واحد ليه مهمة، وبعدين بنبدّل. واضح وعادل – بس إنت كمان لازم تلتزم.", "en": "Each week everyone has one task, then you swap. Clear and fair – but you have to stick to it too."},
             "fx": {"confidence": 3, "rel": {"lina": 1, "jonas": 1}, "flags": {"rota_weekly": True}, "check": {"rota": "done"}, "inv": ["+rota"]}},
            {"id": "free", "img": A + "ENV_02", "de": "Jeder macht, was er sieht", "ar": "كل واحد يعمل اللي يشوفه", "en": "Everyone does what they see",
             "x": {"de": "Kein Plan, nur gute Laune. Jonas findet das super. Lina wird nervös.", "ar": "من غير جدول، بس مزاج حلو. يوناس شايفها حلوة. لينا هتتوتر.", "en": "No rota, just good will. Jonas thinks that's great. Lina gets nervous."},
             "fx": {"stress": 4, "rel": {"jonas": 1, "lina": -1}, "flags": {"rota_free": True}, "check": {"rota": "done"}}},
            {"id": "more", "img": A + "UI_01", "de": "Du übernimmst mehr", "ar": "تاخد إنت شغل أكتر", "en": "You take on more",
             "x": {"de": "Du bist neu und willst nett sein: Bad und Treppe für dich. Alle freuen sich – deine Kraft wird knapp.", "ar": "إنت جديد وعايز تبقى لطيف: الحمام والسلم عليك. الكل مبسوط – بس طاقتك هتقل.", "en": "You're new and want to be nice: bathroom and stairs for you. Everyone is pleased – your energy gets short."},
             "fx": {"energy": -12, "rel": {"lina": 1, "jonas": 1, "amira": 1}, "flags": {"rota_more": True}, "check": {"rota": "done"}, "inv": ["+rota"]},
             "show": {"energy": "−12"}},
        ]},
        {"id": "weeklyplan", "scene": 3, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "room", "when": {"rota_weekly": True}, "lines": [
            L("LINA", "Woche eins: Ich mache das Bad, Jonas den Müll und du die Küche. Dann tauschen wir. Und keiner macht die Aufgabe von anderen!", "الأسبوع الأول: أنا الحمام، يوناس الزبالة، إنت المطبخ. وبعدين نبدّل. ومحدش يعمل شغل غيره!", "Week one: me bathroom, Jonas rubbish, you kitchen. Then we swap. And nobody does someone else's task!"),
            L("AMIRA", "Ich male die Felder bunt. Dann sieht man es schon von der Tür.", "أنا هلوّن المربعات. عشان تبان من عند الباب.", "I'll colour the boxes. Then you can see it from the door.", when={"amira_draws": True}),
        ], "fx": {"learn": [{"de": "tauschen", "ar": "يبدّل", "en": "to swap"}, {"de": "die Woche, -n", "ar": "الأسبوع", "en": "week"}],
                  "journal": {"de": "Putzplan: jede Woche eine Aufgabe, dann tauschen. Ich: Küche (Woche 1).", "ar": "جدول التنضيف: كل أسبوع مهمة، وبعدين نبدّل. أنا: المطبخ (الأسبوع الأول).", "en": "Cleaning rota: one task each week, then swap. Me: kitchen (week 1)."}}},
        {"id": "freeplan", "scene": 3, "kind": "shot", "img": A + "ENV_02", "cam": "left", "amb": "room", "when": {"rota_free": True}, "lines": [
            L("JONAS", "Perfekt. Jeder macht, was er sieht. Ich sehe zum Beispiel … das Sofa.", "تمام. كل واحد يعمل اللي يشوفه. أنا مثلًا شايف … الكنبة.", "Perfect. Everyone does what they see. I, for example, see … the sofa."),
            L("LINA", "Genau davor habe ich Angst. Wir reden in einer Woche noch mal darüber, okay?", "هو ده اللي أنا خايفة منه بالظبط. نتكلم تاني بعد أسبوع، ماشي؟", "That's exactly what I'm afraid of. We'll talk about it again in a week, okay?"),
        ], "fx": {"learn": [{"de": "Angst haben vor …", "ar": "يخاف من …", "en": "to be afraid of …"}, {"de": "in einer Woche", "ar": "بعد أسبوع", "en": "in a week"}],
                  "deadline": {"id": "rota_review", "day": 12, "block": 3, "de": "Mit der WG über den Putzplan sprechen", "ar": "تتكلم مع الشقة عن جدول التنضيف", "en": "Talk to the flat share about the rota"}}},
        {"id": "moreplan", "scene": 3, "kind": "shot", "img": A + "UI_01", "cam": "still", "amb": "room", "when": {"rota_more": True}, "lines": [
            L("LINA", "Bad und Treppe? Das ist lieb, aber viel. Sag Bescheid, wenn es zu viel wird – versprochen?", "الحمام والسلم؟ ده لطف منك، بس كتير. قول لو بقى كتير عليك – وعد؟", "Bathroom and stairs? That's kind, but it's a lot. Tell us if it gets too much – promise?"),
        ], "fx": {"learn": [{"de": "Bescheid sagen", "ar": "يقول / يبلّغ", "en": "to let someone know"}, {"de": "zu viel", "ar": "كتير أوي", "en": "too much"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "drawer", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "room", "lines": [
            L("LINA", "Wo ist denn der Kugelschreiber … Moment. Ganz hinten in der Schublade liegt etwas.", "فين القلم الجاف … استنى. فيه حاجة في آخر الدرج خالص.", "Where's the pen … Wait. There's something right at the back of the drawer."),
        ], "fx": {"learn": [{"de": "die Schublade, -n", "ar": "الدرج", "en": "drawer"}, {"de": "ganz hinten", "ar": "في الآخر خالص", "en": "right at the back"}]}},
        {"id": "tag", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "room", "overlay": {"x": 64, "y": 72, "t": "M-0", "rot": -10}, "lines": [
            L("N", "Ein alter Schlüsselanhänger aus Leder. Eingeritzt: M-0. Genau wie das Schild am Tisch.", "ميدالية مفاتيح قديمة من الجلد. محفور عليها: M-0. زي اليافطة اللي على الترابيزة بالظبط.", "An old leather key tag. Scratched into it: M-0. Exactly like the plate on the table."),
            L("N", "Und dein alter Schlüssel mit der Null passt genau in die Öse.", "ومفتاحك القديم اللي عليه صفر بيدخل في الحلقة بالظبط.", "And your old key with the zero fits exactly into the ring."),
        ], "fx": {"inv": ["+tag"], "clues": ["tag_m0"], "flags": {"hook_s01e05": True}, "check": {"tag": "open"},
                  "journal": {"de": "In der Küchenschublade: Lederanhänger „M-0“. Mein alter Schlüssel mit der Null passt dazu. M-0 = Raum 0?", "ar": "في درج المطبخ: ميدالية جلد „M-0“. مفتاحي القديم اللي عليه صفر ماشي معاها. M-0 = أوضة 0؟", "en": "In the kitchen drawer: leather tag “M-0”. My old key with the zero belongs to it. M-0 = room 0?"},
                  "learn": [{"de": "der Schlüsselanhänger", "ar": "ميدالية المفاتيح", "en": "key tag, key ring"}, {"de": "passen zu", "ar": "ماشي مع / بيناسب", "en": "to match, go with"}]}},
        {"id": "handover", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "hall", "lines": [
            L("NEUMANN", "Guten Abend zusammen. Ich bringe die Schlüssel für Abstellraum drei. Den dürfen Sie ab jetzt benutzen.", "مساء الخير عليكم. جبتلكم مفاتيح المخزن تلاتة. تقدروا تستعملوه من دلوقتي.", "Good evening, everyone. I've brought the keys for storeroom three. You may use it from now on."),
        ], "fx": {"learn": [{"de": "benutzen", "ar": "يستعمل", "en": "to use"}, {"de": "ab jetzt", "ar": "من دلوقتي", "en": "from now on"}]}},
        {"id": "neumanntalk", "scene": 4, "kind": "talk", "img": A + "CHAR_03", "who": "neumann", "amb": "hall", "lines": [
            L("NEUMANN", "Ist noch etwas? Sie schauen so ernst.", "فيه حاجة تانية؟ شكلك جد أوي.", "Is there anything else? You look so serious."),
        ], "opts": [
            O("show", "Frau Neumann, wir haben diesen Anhänger gefunden. Gehört er zu Raum null?", "Frau Neumann, wir haben diesen Anhänger in der Küche gefunden. Könnte er zu Raum null gehören?",
              "فراو نويمان، لقينا الميدالية دي. هي بتاعة أوضة صفر؟", "Frau Neumann, we found this tag. Does it belong to room zero?",
              reply=[L("NEUMANN", "M-0 … Ich hatte nie einen Schlüssel für die alte Kellertür. Wirklich nie.", "M-0 … عمري ما كان معايا مفتاح باب البدروم القديم. عمري خالص.", "M-0 … I never had a key for the old cellar door. Really never."),
                     L("NEUMANN", "Bitte gehen Sie da nicht allein hinein. Ich spreche zuerst mit dem Eigentümer. Versprechen Sie mir das?", "لو سمحت ما تدخلش هناك لوحدك. أنا هكلم صاحب البيت الأول. توعدني؟", "Please don't go in there alone. I'll speak to the owner first. Do you promise me that?")],
              fx={"rel": {"neumann": 2}, "confidence": 2, "flags": {"told_neumann_tag": True}, "check": {"tag": "done"},
                  "learn": [{"de": "Könnte er … gehören?", "ar": "ممكن تكون بتاعة …؟", "en": "Could it belong …?"}, {"de": "der Eigentümer", "ar": "صاحب الملك", "en": "owner (of the building)"}],
                  "journal": {"de": "Frau Neumann hatte nie einen Schlüssel für die Tür ohne Nummer. Sie spricht mit dem Eigentümer. Nicht allein hineingehen!", "ar": "فراو نويمان عمرها ما كان معاها مفتاح الباب اللي من غير رقم. هتكلم صاحب البيت. ما أدخلش لوحدي!", "en": "Frau Neumann never had a key for the door without a number. She'll talk to the owner. Don't go in alone!"}}),
            O("keep", "Nein, alles gut. Danke für die Schlüssel!", "Nein, alles in Ordnung. Vielen Dank für die Schlüssel!", "لأ، كله تمام. شكرًا على المفاتيح!", "No, all fine. Thanks for the keys!",
              reply=[L("NEUMANN", "Gern. Und denken Sie an morgen: von acht bis zwölf kein Wasser.", "العفو. وافتكر بكرة: من تمانية لاتناشر مفيش مية.", "You're welcome. And remember tomorrow: no water from eight to twelve.")],
              fx={"flags": {"kept_tag_secret": True}, "stress": 3, "learn": [{"de": "Denken Sie an …", "ar": "افتكر … (رسمي)", "en": "Remember … (formal)"}]}),
        ]},
        {"id": "balcony", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("N", "Später stehst du auf dem Balkon. Unten im Hof hängt Lina schon Lichter für Samstag auf.", "بعدين إنت واقف في البلكونة. تحت في الحوش لينا بتعلّق لمبات عشان السبت.", "Later you stand on the balcony. Down in the courtyard Lina is already hanging up lights for Saturday."),
            L("N", "Eine Woche in Rheinstadt. Ein Zimmer, ein Plan an der Wand, Freunde – und eine Tür, die niemand öffnen kann.", "أسبوع في راينشتات. أوضة، وجدول على الحيطة، وأصحاب – وباب محدش يقدر يفتحه.", "One week in Rheinstadt. A room, a rota on the wall, friends – and a door nobody can open.", when={"rota_weekly": True}),
            L("N", "Eine Woche in Rheinstadt. Ein Zimmer, Freunde, viele neue Wörter – und eine Tür, die niemand öffnen kann.", "أسبوع في راينشتات. أوضة، وأصحاب، وكلمات جديدة كتير – وباب محدش يقدر يفتحه.", "One week in Rheinstadt. A room, friends, lots of new words – and a door nobody can open.", when={"nflag": "rota_weekly"}),
        ], "fx": {"learn": [{"de": "die Woche", "ar": "الأسبوع", "en": "week"}, {"de": "niemand", "ar": "محدش", "en": "nobody"}]}},
        {"id": "facade", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Haus Morgen am Abend. Alle Fenster hell. Nur unten, ganz links, ein kleines Kellerfenster – dunkel.", "بيت مورجن بالليل. كل الشبابيك منورة. إلا تحت، على الشمال خالص، شباك بدروم صغير – ضلمة.", "House Morgen in the evening. All windows lit. Only down below, far left, a small cellar window – dark."),
        ], "fx": {"clues": ["dark_cellar_window"]}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "CINE_02"},
    ],
}
