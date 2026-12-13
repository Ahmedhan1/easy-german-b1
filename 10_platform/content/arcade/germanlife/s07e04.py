# BUILD YOUR GERMAN LIFE – Season 7, Episode 4 "The Room Comes Alive" (Der Raum wird lebendig)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s07e04/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 7 «Home Is a Verb», premise "Host the event and adapt to guests"; focus "spontaneous
# conversation, problem-solving"; season hook "Community needs shape the final plan". Earlier canon kept: the open day
# on Saturday at three (S07E01), Daniel Krämer as the sender and author of the old sentence (S07E02), the old key with
# the zero on the hook (S07E03), Sofia, Lina, Jonas, Amira. The sender is never shown in a picture (package rule).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; Daniel's voice
# (new cast entry DANIEL) and his account (he wrote the sentence, saw what one word can do, gave the key back, moved
# away, helped later without showing himself); far more guests than expected and three ways of making room (the
# courtyard, short tours in groups, squeezing in with more tea from Sofia); a neighbour complaining about noise
# (seeded); the wish cards on the noticeboard and Daniel's offer to help with homework on Tuesdays.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S07_E04_"
EP = {
    "id": "s07e04", "season": 7, "episode": 4, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Der Raum wird lebendig", "ar": "الأوضة بتصحى", "en": "The Room Comes Alive"},
    "season_title": {"de": "Zuhause ist ein Verb", "ar": "البيت فعل", "en": "Home Is a Verb"},
    "premise": {"de": "Die offene Tür: Gäste empfangen, spontan reagieren, Probleme lösen.", "ar": "يوم الباب المفتوح: تستقبل الضيوف، وتتصرف بسرعة، وتحل المشاكل.", "en": "The open day: welcome guests, react spontaneously, solve problems."},
    "focus": {"de": "Spontan sprechen und Probleme lösen", "ar": "الكلام العفوي وحل المشاكل", "en": "spontaneous conversation, problem-solving"},
    "next": {"id": "s07e05", "de": "Ein Ort zum Neuanfangen", "ar": "مكان لبداية جديدة", "en": "A Place to Begin Again"},
    # used only if the player has no saved life yet (normally the life of S07E03 continues)
    "start": {"day": 140, "block": 1, "money": 64000, "energy": 54, "stress": 34, "confidence": 76, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference", "flyer", "timeline", "old_invitation", "sender_reply", "volunteer_badge", "named_key"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): a neighbour from the third floor complains about the noise
    "events": [{"id": "complaint", "p": 0.5}],
    "focal": {"ENV_01": (50, 55)},
    "items": {
        "wish_cards": {"de": "Wunschkarten der Nachbarn: Hausaufgaben, Deutsch üben, einfach reden", "ar": "كروت أمنيات الجيران: واجبات، تدريب على الألماني، ودردشة وبس", "en": "The neighbours' wish cards: homework, practising German, just talking", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "sofia", "img": A + "CHAR_01", "name": "Sofia Keller", "de": "Bringt Tee und Kuchen", "ar": "بتجيب شاي وكيك", "en": "Brings tea and cake"},
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Begrüßt die Gäste", "ar": "بترحّب بالضيوف", "en": "Welcomes the guests"},
        {"id": "jonas", "img": A + "CHAR_03", "name": "Jonas Richter", "de": "Macht die Musik", "ar": "مسؤول عن المزيكا", "en": "Does the music"},
        {"id": "daniel", "img": A + "PROP_03", "name": "Daniel Krämer", "de": "Der Absender", "ar": "الراسل", "en": "The sender"},
    ],
    "checklist": [
        {"id": "look", "de": "Sich umsehen", "ar": "تبص حواليك", "en": "Look around"},
        {"id": "daniel", "de": "Mit Daniel sprechen", "ar": "تتكلم مع دانيال", "en": "Talk to Daniel"},
        {"id": "space", "de": "Platz für alle finden", "ar": "تلاقي مكان للكل", "en": "Find room for everyone"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "room0", "x": 36, "y": 42, "de": "Raum null", "ar": "أوضة صفر", "en": "Room 0"},
        {"id": "entrance", "x": 64, "y": 30, "de": "Eingang", "ar": "المدخل", "en": "Entrance"},
        {"id": "yard", "x": 56, "y": 72, "de": "Innenhof", "ar": "الحوش", "en": "Courtyard"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S07E04_SC01", "de": "Fünfzehn Uhr", "ar": "الساعة تلاتة", "en": "Three o'clock"},
        {"id": "S07E04_SC02", "de": "Ein voller Raum", "ar": "أوضة مليانة", "en": "A full room"},
        {"id": "S07E04_SC03", "de": "Der Absender kommt", "ar": "الراسل جه", "en": "The sender arrives"},
        {"id": "S07E04_SC04", "de": "Zu viele Gäste", "ar": "ضيوف كتير أوي", "en": "Too many guests"},
        {"id": "S07E04_SC05", "de": "Was die Nachbarn wollen", "ar": "الجيران عايزين إيه", "en": "What the neighbours want"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "light", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Samstag, fünfzehn Uhr. Goldenes Licht fällt durch die Fenster von Raum null. Stimmen, Lachen, Tassenklirren.", "السبت، الساعة تلاتة. نور دهبي داخل من شبابيك أوضة صفر. أصوات، وضحك، وخبط فناجين.", "Saturday, three o'clock. Golden light falls through the windows of Room 0. Voices, laughter, clinking cups."),
        ], "fx": {"learn": [{"de": "das Lachen", "ar": "الضحك", "en": "laughter"}, {"de": "klirren", "ar": "يخبط (صوت إزاز)", "en": "to clink"}]}},
        {"id": "door", "scene": 0, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Die Tür steht weit offen. An der Garderobe hängen schon viele Jacken. Es kommen mehr Leute, als ihr gedacht habt.", "الباب مفتوح على الآخر. على الشماعة متعلق جواكت كتير. الناس اللي جاية أكتر من اللي كنتوا متخيلينه.", "The door stands wide open. Lots of jackets already hang on the coat rack. More people are coming than you expected."),
        ], "fx": {"learn": [{"de": "mehr, als wir gedacht haben", "ar": "أكتر من اللي كنا متخيلينه", "en": "more than we thought"}, {"de": "die Garderobe, -n", "ar": "الشماعة / مكان الهدوم", "en": "coat rack, cloakroom"}]}},
        {"id": "welcome", "scene": 0, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Herzlich willkommen! Kommen Sie rein. Tee gibt es dort hinten, Namensschilder hier vorne.", "أهلًا وسهلًا! اتفضلوا ادخلوا. الشاي هناك ورا، وكروت الأسامي هنا قدام.", "A warm welcome! Come in. There's tea at the back, name cards here at the front."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "dort hinten / hier vorne", "ar": "هناك ورا / هنا قدام", "en": "back there / here at the front"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "room", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "street", "need": 3, "lines": [
            L("N", "Der Raum ist voll. Pflanzen, ein Buffet, kleine Gruppen. Sieh dich um – überall passiert etwas.", "الأوضة مليانة. زرع، وبوفيه، ومجموعات صغيرة. بص حواليك – في كل حتة فيه حاجة بتحصل.", "The room is full. Plants, a buffet, small groups. Look around – something is happening everywhere."),
        ], "spots": [
            {"id": "tray", "x": 20, "y": 58, "w": 24, "h": 26, "de": "Das Tablett", "ar": "الصينية", "en": "The tray", "insert": A + "PROP_01",
             "lines": [L("N", "Die Teekanne ist fast leer. Und es kommen immer noch Leute.", "البرّاد قرّب يخلص. ولسه فيه ناس جاية.", "The teapot is almost empty. And people are still coming.")],
             "fx": {"clues": ["tea_low"], "check": {"look": "done"}, "learn": [{"de": "fast leer", "ar": "قرّب يخلص", "en": "almost empty"}, {"de": "immer noch", "ar": "لسه", "en": "still"}]}},
            {"id": "names", "x": 46, "y": 66, "w": 24, "h": 22, "de": "Die Namensschilder", "ar": "كروت الأسامي", "en": "The name cards", "insert": A + "PROP_02",
             "lines": [L("N", "Vierzig Namensschilder sind weg. Auf neuen Karten stehen Namen, die du noch nie gehört hast – aus dem ganzen Haus.", "الأربعين كارت خلصوا. وعلى كروت جديدة أسامي عمرك ما سمعتها – من البيت كله.", "Forty name cards are gone. New cards have names you've never heard – from the whole house.")],
             "fx": {"clues": ["many_names"], "learn": [{"de": "noch nie", "ar": "عمره ما", "en": "never yet"}]}},
            {"id": "hook", "x": 74, "y": 36, "w": 18, "h": 24, "de": "Der Haken", "ar": "الشماعة", "en": "The hook", "insert": A + "PROP_04",
             "lines": [L("N", "Am Haken neben der Tür hängt dein alter Schlüssel mit dem neuen Schild. Ein Kind fragt: «Ist das der Schlüssel für alle?»", "في الشماعة اللي جنب الباب متعلق مفتاحك القديم بالتاج الجديد. عيّل بيسأل: «ده مفتاح الكل؟»", "On the hook next to the door hangs your old key with the new tag. A child asks: «Is that the key for everyone?»")],
             "fx": {"clues": ["key_on_hook"], "learn": [{"de": "für alle", "ar": "للكل", "en": "for everyone"}]}},
            {"id": "board", "x": 40, "y": 18, "w": 26, "h": 26, "de": "Die Pinnwand", "ar": "لوحة الإعلانات", "en": "The noticeboard", "insert": A + "ENV_04",
             "lines": [L("N", "Amira hat eine Pinnwand aufgestellt: «Was wünschen Sie sich für Raum null?» Die ersten bunten Karten hängen schon.", "أميرة حطّت لوحة إعلانات: «إيه اللي نفسكم فيه لأوضة صفر؟» أول كروت ملونة متعلقة خلاص.", "Amira has set up a noticeboard: «What would you like for Room 0?» The first colourful cards are already up.")],
             "fx": {"clues": ["wish_board"], "learn": [{"de": "sich etwas wünschen", "ar": "يتمنى حاجة", "en": "to wish for something"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "sofia", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Sofia verteilt Tee an die Sitzenden. Dann flüstert sie dir etwas zu.", "صوفيا بتوزّع شاي على القاعدين. وبعدين بتوشوشك.", "Sofia hands out tea to the people sitting down. Then she whispers to you."),
            L("SOFIA", "Noch zwanzig Minuten, dann ist alles leer. Und da draußen stehen noch zehn Leute.", "عشرين دقيقة كمان وكل حاجة تخلص. وبرّه لسه فيه عشرة واقفين.", "Twenty more minutes, then everything's gone. And there are ten more people standing outside."),
        ], "fx": {"rel": {"sofia": 1}, "learn": [{"de": "flüstern", "ar": "يوشوش", "en": "to whisper"}, {"de": "noch zwanzig Minuten", "ar": "عشرين دقيقة كمان", "en": "twenty more minutes"}]}},
        {"id": "arrive", "scene": 2, "kind": "shot", "img": A + "CHAR_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Dann, an der Tür, ein Mann um die fünfzig, einen Fahrradhelm unter dem Arm. Er bleibt stehen, als wäre er nicht sicher, ob er hinein darf. Sofia stellt ihr Tablett ab: «Daniel?»", "وبعدين، على الباب، راجل حوالي خمسين سنة، شايل خوذة عجلة تحت دراعه. بيقف كأنه مش متأكد إذا كان ينفع يدخل. صوفيا بتحط الصينية: «دانيال؟»", "Then, at the door, a man of about fifty, a bicycle helmet under his arm. He stops, as if he weren't sure he may come in. Sofia puts down her tray: «Daniel?»"),
        ], "fx": {"learn": [{"de": "um die fünfzig", "ar": "حوالي خمسين سنة", "en": "about fifty"}, {"de": "als wäre er nicht sicher", "ar": "كأنه مش متأكد", "en": "as if he weren't sure"}]}},
        {"id": "danieltalk", "scene": 2, "kind": "talk", "img": A + "CINE_02", "who": "daniel", "amb": "street", "lines": [
            L("DANIEL", "Guten Tag. Ich bin Daniel Krämer. Ich … habe euch die Zettel geschrieben.", "أهلًا. أنا دانيال كريمر. أنا … اللي كتبتلكم الورق.", "Hello. I'm Daniel Krämer. I … wrote you the notes."),
        ], "opts": [
            O("welcome", "Schön, dass Sie da sind. Möchten Sie einen Tee?", "Schön, dass Sie da sind. Kommen Sie rein – möchten Sie einen Tee?",
              "حلو إن حضرتك جيت. تحب تشرب شاي؟", "Nice that you're here. Would you like some tea?",
              reply=[L("DANIEL", "Gern. Ich wusste nicht, ob ich wirklich kommen darf. Ich habe damals den Satz geschrieben, der alles angehalten hat. Danach habe ich den Schlüssel abgegeben und bin weggezogen.", "ياريت. ماكنتش عارف إذا كان ينفع آجي فعلًا. أنا اللي كتبت زمان الجملة اللي وقّفت كل حاجة. بعدها سلّمت المفتاح وعزّلت من هنا.", "Gladly. I didn't know whether I was really allowed to come. Back then I wrote the sentence that stopped everything. Afterwards I handed in the key and moved away.")],
              fx={"rel": {"daniel": 2}, "flags": {"welcomed_daniel": True}, "check": {"daniel": "done"},
                  "learn": [{"de": "Schön, dass Sie da sind.", "ar": "حلو إن حضرتك جيت.", "en": "Nice that you're here."}, {"de": "wegziehen", "ar": "يعزّل / يسيب المكان", "en": "to move away"}]}),
            O("why", "Warum haben Sie uns die Zettel ohne Namen geschickt?", "Darf ich fragen: Warum haben Sie uns die Zettel ohne Namen geschickt?",
              "ليه بعتلنا الورق من غير اسم؟", "Why did you send us the notes without a name?",
              reply=[L("DANIEL", "Weil ich mich geschämt habe. Ich habe damals den Satz geschrieben, der alles angehalten hat. Als ich hörte, dass jemand Neues Fragen stellt, wollte ich helfen – ohne mich zu zeigen.", "علشان كنت مكسوف. أنا اللي كتبت زمان الجملة اللي وقّفت كل حاجة. ولما سمعت إن فيه حد جديد بيسأل، كنت عايز أساعد – من غير ما أظهر.", "Because I was ashamed. Back then I wrote the sentence that stopped everything. When I heard someone new was asking questions, I wanted to help – without showing myself.")],
              fx={"rel": {"daniel": 1}, "flags": {"asked_why_notes": True}, "check": {"daniel": "done"},
                  "learn": [{"de": "Darf ich fragen, …?", "ar": "ممكن أسأل …؟", "en": "May I ask …?"}, {"de": "sich zeigen", "ar": "يظهر", "en": "to show oneself"}]}),
            O("blame", "Wegen Ihnen war Raum null jahrelang zu.", "Wegen Ihnen war Raum null jahrelang geschlossen.",
              "بسببك أوضة صفر فضلت مقفولة سنين.", "Because of you Room 0 was shut for years.",
              reply=[L("DANIEL", "Ja. Das stimmt – zum Teil. Ich habe damals den Satz geschrieben, der alles angehalten hat. Darum bin ich heute hier.", "أيوه. ده صح – جزئيًا. أنا اللي كتبت زمان الجملة اللي وقّفت كل حاجة. علشان كده أنا هنا النهارده.", "Yes. That's true – in part. Back then I wrote the sentence that stopped everything. That's why I'm here today.")],
              fx={"rel": {"daniel": -1}, "stress": 1, "flags": {"blamed_daniel": True}, "check": {"daniel": "done"},
                  "learn": [{"de": "wegen", "ar": "بسبب", "en": "because of"}, {"de": "zum Teil", "ar": "جزئيًا", "en": "in part"}]}),
            O("slow", "Entschuldigung – können Sie etwas langsamer sprechen?", "Entschuldigung, hier ist es laut. Können Sie bitte etwas langsamer sprechen?",
              "معلش – ممكن تتكلم أبطأ شوية؟", "Sorry – could you speak a bit more slowly?",
              reply=[L("DANIEL", "Natürlich. Ich war früher Helfer hier. Ich habe Ihnen die Zettel geschrieben.", "طبعًا. أنا كنت متطوع هنا زمان. أنا اللي كتبتلكم الورق.", "Of course. I used to be a helper here. I wrote the notes to you.")],
              fx={"learn": [{"de": "langsamer sprechen", "ar": "يتكلم أبطأ", "en": "to speak more slowly"}, {"de": "Hier ist es laut.", "ar": "هنا فيه دوشة.", "en": "It's loud here."}]}, keep=True),
        ]},
        {"id": "jonas", "scene": 2, "kind": "shot", "img": A + "CHAR_03", "cam": "right", "amb": "street", "lines": [
            L("JONAS", "Leute, draußen warten noch mehr. Und drinnen kann keiner mehr umfallen – dafür ist es zu voll.", "يا جماعة، برّه لسه فيه ناس مستنية. وجوه محدش هيعرف يقع – الزحمة مش سايبة مكان.", "Folks, more are waiting outside. And inside nobody could even fall over – it's too full for that."),
        ], "fx": {"rel": {"jonas": 1}, "learn": [{"de": "zu voll", "ar": "زحمة أوي", "en": "too full"}, {"de": "draußen / drinnen", "ar": "برّه / جوه", "en": "outside / inside"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_02", "amb": "street", "lines": [
            L("N", "Fünfzig Leute, Platz für dreißig, fast kein Tee mehr. Du musst schnell entscheiden.", "خمسين واحد، ومكان لتلاتين، والشاي قرّب يخلص. لازم تقرر بسرعة.", "Fifty people, room for thirty, almost no tea left. You have to decide quickly."),
        ], "opts": [
            {"id": "yard", "img": A + "ENV_05", "de": "Den Innenhof öffnen – Stühle raus, Lichterkette an", "ar": "تفتحوا الحوش – الكراسي برّه، والإضاءة تشتغل", "en": "Open the courtyard – chairs out, fairy lights on",
             "x": {"de": "Viel Platz und schöne Luft. Aber jemand muss alles hinaustragen.", "ar": "مكان كتير وهوا حلو. بس لازم حد يشيل كل حاجة برّه.", "en": "Lots of space and fresh air. But someone has to carry everything out."},
             "fx": {"energy": -2, "rel": {"jonas": 1}, "flags": {"yard_open": True}, "check": {"space": "done"},
                    "learn": [{"de": "die Lichterkette, -n", "ar": "سلك اللمبات / الزينة", "en": "fairy lights"}, {"de": "hinaustragen", "ar": "يشيل برّه", "en": "to carry outside"}]},
             "show": {"energy": "−2"}},
            {"id": "tours", "img": A + "UI_01", "de": "Kurze Führungen in Gruppen von zehn", "ar": "جولات قصيرة في مجموعات من عشرة", "en": "Short tours in groups of ten",
             "x": {"de": "Ordentlich und ruhig. Aber du musst fünfmal dasselbe erklären.", "ar": "منظّم وهادي. بس هتشرح نفس الكلام خمس مرات.", "en": "Orderly and calm. But you'll have to explain the same thing five times."},
             "fx": {"confidence": 1, "stress": 1, "flags": {"tours": True}, "check": {"space": "done"},
                    "learn": [{"de": "die Führung, -en", "ar": "الجولة (مع مرشد)", "en": "guided tour"}, {"de": "fünfmal dasselbe", "ar": "نفس الحاجة خمس مرات", "en": "the same thing five times"}]},
             "show": {"confidence": "+1", "stress": "+1"}},
            {"id": "squeeze", "img": A + "PROP_01", "de": "Zusammenrücken – und Sofia holt mehr Tee aus dem Café", "ar": "تقرّبوا من بعض – وصوفيا تجيب شاي أكتر من الكافيه", "en": "Squeeze together – and Sofia fetches more tea from the café",
             "x": {"de": "Eng, aber gemütlich. Der Tee kostet dich fünfzehn Euro.", "ar": "زحمة، بس دافية. والشاي هيكلّفك خمستاشر يورو.", "en": "Cramped, but cosy. The tea costs you fifteen euros."},
             "fx": {"money": -1500, "rel": {"sofia": 1}, "flags": {"squeeze": True}, "check": {"space": "done"},
                    "learn": [{"de": "zusammenrücken", "ar": "يقرّبوا من بعض", "en": "to move closer together"}, {"de": "gemütlich", "ar": "دافي / مريح", "en": "cosy"}]},
             "show": {"money": "15,00"}},
        ]},
        {"id": "after", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Innenhof gehen die Lichter an. Amira und Jonas diskutieren mit den Nachbarn über Farben und Musik.", "في الحوش النور بيشتغل. أميرة ويوناس بيتناقشوا مع الجيران على الألوان والمزيكا.", "In the courtyard the lights come on. Amira and Jonas discuss colours and music with the neighbours.", when={"yard_open": True}),
            L("N", "Gruppe für Gruppe zeigst du den Raum. Bei der dritten Gruppe erklärt Amira schon mit – und viel besser als du.", "مجموعة ورا مجموعة بتفرّجهم على الأوضة. في المجموعة التالتة أميرة بقت بتشرح معاك – وأحسن منك كمان.", "Group by group you show the room. By the third group Amira is explaining too – and much better than you.", when={"tours": True}),
            L("N", "Alle rücken zusammen. Sofia kommt mit zwei Kannen zurück. Amira und Jonas sitzen auf dem Boden und lachen.", "الكل بيقرّب من بعض. صوفيا راجعة ومعاها برّادين. أميرة ويوناس قاعدين على الأرض وبيضحكوا.", "Everyone moves closer together. Sofia comes back with two pots. Amira and Jonas sit on the floor and laugh.", when={"squeeze": True}),
            L("N", "Dann klopft ein Nachbar aus dem dritten Stock: «Das ist viel zu laut!» Du hörst zu, entschuldigst dich und lädst ihn ein. Zehn Minuten später isst er Kuchen.", "وبعدين جار من الدور التالت بيخبط: «الدوشة دي كتير أوي!» بتسمعه، وبتعتذر، وبتعزمه. بعد عشر دقايق بياكل كيك.", "Then a neighbour from the third floor knocks: «This is far too loud!» You listen, apologise and invite him in. Ten minutes later he's eating cake.", when={"ev": "complaint"}),
        ], "fx_if": [
            {"when": {"ev": "complaint"}, "fx": {"confidence": 1, "flags": {"complaint_solved": True}}},
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "sich entschuldigen", "ar": "يعتذر", "en": "to apologise"}, {"de": "Das ist zu laut!", "ar": "الدوشة دي كتير!", "en": "That's too loud!"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "amira", "scene": 4, "kind": "shot", "img": A + "CHAR_04", "cam": "push", "amb": "street", "lines": [
            L("AMIRA", "Schau dir die Pinnwand an! Fast jede Karte sagt dasselbe: Hilfe bei Hausaufgaben. Deutsch üben. Und: einfach reden.", "بص على لوحة الإعلانات! تقريبًا كل كارت بيقول نفس الحاجة: مساعدة في الواجبات. تدريب على الألماني. و: دردشة وبس.", "Look at the noticeboard! Almost every card says the same thing: help with homework. Practising German. And: just talking."),
        ], "fx": {"inv": ["+wish_cards"], "clues": ["community_needs"], "learn": [{"de": "fast jede Karte", "ar": "تقريبًا كل كارت", "en": "almost every card"}, {"de": "einfach reden", "ar": "دردشة وبس", "en": "just talking"}]}},
        {"id": "goodbye", "scene": 4, "kind": "shot", "img": A + "CHAR_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Lina steht an der Tür und verabschiedet die letzten Gäste.", "لينا واقفة على الباب وبتودّع آخر الضيوف.", "Lina stands at the door saying goodbye to the last guests."),
            L("LINA", "Bis Dienstag! Ja, dann ist wieder offen.", "نشوفكم التلات! أيوه، هيبقى مفتوح تاني.", "See you on Tuesday! Yes, it'll be open again then."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "sich verabschieden", "ar": "يودّع", "en": "to say goodbye"}, {"de": "Bis Dienstag!", "ar": "نشوفكم التلات!", "en": "See you on Tuesday!"}]}},
        {"id": "note", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Auf dem Beistelltisch, neben der Pflanze: ein Umschlag. Diesmal mit Namen. «Ich habe die Karten gelesen. Wenn ihr mich braucht: Dienstags helfe ich bei den Hausaufgaben. Wie früher. Daniel.»", "على الترابيزة الصغيرة، جنب الزرعة: ظرف. المرة دي عليه اسم. «قريت الكروت. لو محتاجيني: هساعد في الواجبات يوم التلات. زي زمان. دانيال.»", "On the side table, next to the plant: an envelope. This time with a name. «I've read the cards. If you need me: on Tuesdays I'll help with homework. Like before. Daniel.»"),
        ], "fx": {"flags": {"hook_s07e04": True}, "rel": {"daniel": 1}, "clues": ["daniel_helps"],
                  "learn": [{"de": "Wie früher.", "ar": "زي زمان.", "en": "Like before."}, {"de": "dienstags", "ar": "كل تلات", "en": "on Tuesdays"}],
                  "journal": {"de": "Die offene Tür war voll. Die Wunschkarten sagen, was das Haus braucht: Hilfe bei Hausaufgaben, Deutsch üben, einfach reden. Daniel bietet an, dienstags bei den Hausaufgaben zu helfen.", "ar": "يوم الباب المفتوح كان زحمة. كروت الأمنيات بتقول البيت محتاج إيه: مساعدة في الواجبات، وتدريب على الألماني، ودردشة وبس. ودانيال عرض يساعد في الواجبات يوم التلات.", "en": "The open day was full. The wish cards say what the house needs: help with homework, practising German, just talking. Daniel offers to help with homework on Tuesdays."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
