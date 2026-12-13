# BUILD YOUR GERMAN LIFE – Season 4, Episode 3 "The Invitation" (Die Einladung)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s04e03/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 4 «Learning to Belong»; premise "Choose how to join a local event"; focus "invitations,
# boundaries"; hook "An attendee recognizes the key-tag symbol". Earlier canon kept: the course project «Lernort im
# Viertel» (S04E01), the note chain with the missing reply (S04E02), Room 0, the round key-tag motif, the second key
# with a round tag (S04E01), two jobs (café and centre), Frau Neumann, Lina, Jonas, Amira, Sofia.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the «Erzählabend»
# in the community hall on Saturday (older neighbours tell how people learned here); the clash with a Saturday shift;
# Amira's dislike of big evenings; three answers (all evening with a shift swap – seeded: no swap, you come late; only
# until half past seven; a polite no with questions sent along); an older man who recognises the round tag and leaves.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S04_E03_"
EP = {
    "id": "s04e03", "season": 4, "episode": 3, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Die Einladung", "ar": "الدعوة", "en": "The Invitation"},
    "season_title": {"de": "Dazugehören lernen", "ar": "تتعلم تبقى جزء من المكان", "en": "Learning to Belong"},
    "premise": {"de": "Eine Einladung zum Erzählabend: zusagen, absagen – oder nur ein bisschen?", "ar": "دعوة لسهرة حكايات: توافق، ولا تعتذر – ولا شوية بس؟", "en": "An invitation to a storytelling evening: accept, decline – or just for a while?"},
    "focus": {"de": "Einladungen, Grenzen setzen", "ar": "الدعوات، وإنك تحط حدود", "en": "invitations, setting boundaries"},
    "next": {"id": "s04e04", "de": "Die Hausversammlung", "ar": "اجتماع السكان", "en": "The House Meeting"},
    # used only if the player has no saved life yet (normally the life of S04E02 continues)
    "start": {"day": 62, "block": 0, "money": 62000, "energy": 62, "stress": 32, "confidence": 62, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): nobody can take the Saturday shift
    "events": [{"id": "no_swap", "p": 0.5}],
    "focal": {"ENV_02": (50, 55)},
    "items": {
        "invitation": {"de": "Einladung zum Erzählabend", "ar": "دعوة لسهرة الحكايات", "en": "Invitation to the storytelling evening", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "neumann", "img": A + "CHAR_04", "name": "Frau Neumann", "de": "Lädt zum Erzählabend ein", "ar": "بتعزم على سهرة الحكايات", "en": "Invites you to the storytelling evening"},
        {"id": "amira", "img": A + "CHAR_03", "name": "Amira Haddad", "de": "Mag keine großen Abende", "ar": "مش بتحب السهرات الكبيرة", "en": "Doesn't like big evenings"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Hilft beim Abend", "ar": "بتساعد في السهرة", "en": "Helps with the evening"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Nimmt die Geschichten auf", "ar": "بيسجّل الحكايات", "en": "Records the stories"},
    ],
    "checklist": [
        {"id": "invite", "de": "Frau Neumann antworten", "ar": "ترد على فراو نويمان", "en": "Answer Frau Neumann"},
        {"id": "shift", "de": "Die Samstagsschicht prüfen", "ar": "تشوف شيفت السبت", "en": "Check the Saturday shift"},
        {"id": "rsvp", "de": "Zusagen oder absagen", "ar": "توافق ولا تعتذر", "en": "Accept or decline"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 28, "y": 42, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "cafe", "x": 70, "y": 38, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"},
        {"id": "hall", "x": 48, "y": 70, "de": "Gemeinschaftssaal", "ar": "قاعة الحي", "en": "Community hall"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S04E03_SC01", "de": "Eine Karte im Briefkasten", "ar": "كارت في صندوق البريد", "en": "A card in the letterbox"},
        {"id": "S04E03_SC02", "de": "Samstag ist Arbeit", "ar": "السبت شغل", "en": "Saturday is work"},
        {"id": "S04E03_SC03", "de": "Ein Nein ist auch okay", "ar": "«لأ» برضه ماشية", "en": "A no is okay too"},
        {"id": "S04E03_SC04", "de": "Die Antwort", "ar": "الرد", "en": "The answer"},
        {"id": "S04E03_SC05", "de": "Der Erzählabend", "ar": "سهرة الحكايات", "en": "The storytelling evening"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "hallway", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Haus Morgen, Treppenhaus. Am Brett hängen neue, bunte Karten. Und in deinem Briefkasten liegt auch eine.", "بيت مورجن، السلم. على اللوحة كروت جديدة ملوّنة. وفي صندوق بريدك كمان واحد.", "House Morgen, the stairwell. New colourful cards hang on the board. And there's one in your letterbox too."),
        ], "fx": {"learn": [{"de": "der Briefkasten, -¨", "ar": "صندوق البريد", "en": "letterbox"}, {"de": "bunt", "ar": "ملوّن", "en": "colourful"}]}},
        {"id": "invite", "scene": 0, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "«Liebe Nachbarinnen und Nachbarn, wir laden Sie herzlich zum Erzählabend ein: Lernen in unserem Viertel – früher und heute. Samstag, 18 Uhr, Gemeinschaftssaal.»", "«جيراننا الأعزاء، بندعوكم من قلبنا لسهرة حكايات: التعليم في حيّنا – زمان والنهارده. السبت، الساعة ٦، قاعة الحي.»", "«Dear neighbours, we warmly invite you to a storytelling evening: learning in our neighbourhood – then and now. Saturday, 6 pm, community hall.»"),
            L("N", "«Bitte sagen Sie bis Donnerstag zu oder ab.»", "«من فضلكم قولوا لحد الخميس إذا جايين ولا لأ.»", "«Please accept or decline by Thursday.»"),
        ], "fx": {"inv": ["+invitation"], "learn": [{"de": "jemanden einladen", "ar": "يعزم حد", "en": "to invite someone"}, {"de": "zusagen / absagen", "ar": "يوافق / يعتذر", "en": "to accept / to decline"}, {"de": "herzlich", "ar": "من القلب", "en": "warmly"}]}},
        {"id": "neumanntalk", "scene": 0, "kind": "talk", "img": A + "CHAR_04", "who": "neumann", "amb": "street", "lines": [
            L("NEUMANN", "Ah, Sie haben die Karte schon. Kommen Sie am Samstag? Die Älteren erzählen, wie man hier früher gelernt hat. Vielleicht auch über Raum null.", "آه، الكارت وصلك. هتيجي السبت؟ الكبار هيحكوا الناس كانت بتتعلّم هنا إزاي زمان. ويمكن كمان عن أوضة صفر.", "Ah, you already have the card. Are you coming on Saturday? The older people will tell how people learned here in the past. Maybe about Room 0 too."),
        ], "opts": [
            O("yes", "Gern! Ich komme.", "Sehr gern! Ich komme bestimmt.",
              "بكل سرور! هاجي.", "Gladly! I'll come.",
              reply=[L("NEUMANN", "Wunderbar. Dann reserviere ich Ihnen einen Platz vorne.", "جميل. يبقى هحجزلك مكان قدام.", "Wonderful. Then I'll keep you a seat at the front.")],
              fx={"rel": {"neumann": 1}, "flags": {"said_yes": True}, "check": {"invite": "done"},
                  "learn": [{"de": "Ich komme gern.", "ar": "هاجي بكل سرور.", "en": "I'd love to come."}, {"de": "reservieren", "ar": "يحجز", "en": "to reserve"}]}),
            O("maybe", "Ich weiß noch nicht. Samstags arbeite ich oft.", "Ich weiß es noch nicht genau. Samstags arbeite ich oft im Café.",
              "لسه مش عارف. أنا غالبًا بشتغل السبت.", "I don't know yet. I often work on Saturdays.",
              reply=[L("NEUMANN", "Das verstehe ich. Sagen Sie mir einfach bis Donnerstag Bescheid.", "فاهمة. بس قولّي لحد الخميس.", "I understand. Just let me know by Thursday.")],
              fx={"flags": {"said_maybe": True}, "check": {"invite": "done"},
                  "learn": [{"de": "Bescheid sagen", "ar": "يبلّغ / يقول", "en": "to let someone know"}, {"de": "samstags", "ar": "أيام السبت", "en": "on Saturdays"}]}),
            O("ask", "Wann fängt es an, und wie lange dauert es?", "Um wie viel Uhr fängt es an, und wie lange dauert es ungefähr?",
              "بيبدأ إمتى، وبيطوّل قد إيه؟", "When does it start, and how long does it last?",
              reply=[L("NEUMANN", "Um sechs. Bis etwa neun. Man kann aber auch später kommen oder früher gehen.", "الساعة ستة. لحد تسعة تقريبًا. بس ممكن تيجي متأخر أو تمشي بدري.", "At six. Until about nine. But you can also come later or leave earlier.")],
              fx={"learn": [{"de": "Wie lange dauert es?", "ar": "بياخد وقت قد إيه؟", "en": "How long does it last?"}, {"de": "ungefähr", "ar": "تقريبًا", "en": "approximately"}]}, keep=True),
        ]},
        {"id": "linajonas", "scene": 0, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Jonas, kommst du auch? Du könntest die Geschichten aufnehmen – für unser Projekt.", "يوناس، هتيجي إنت كمان؟ ممكن تسجّل الحكايات – للمشروع بتاعنا.", "Jonas, are you coming too? You could record the stories – for our project."),
            L("JONAS", "Samstag … eigentlich habe ich Pläne. Aber das ist wichtig. Ich komme – bis acht.", "السبت … في الحقيقة عندي مشاوير. بس ده مهم. هاجي – لحد تمانية.", "Saturday … actually I have plans. But this is important. I'll come – until eight."),
            L("LINA", "Perfekt. Und wenn es nicht geht: Ein Nein ist auch okay. Nur sag es rechtzeitig.", "تمام. ولو مش هينفع: «لأ» برضه ماشية. بس قولها بدري.", "Perfect. And if it doesn't work out: a no is okay too. Just say it in good time."),
        ], "fx": {"learn": [{"de": "eigentlich", "ar": "في الحقيقة", "en": "actually"}, {"de": "rechtzeitig", "ar": "في الوقت المناسب / بدري", "en": "in good time"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "cafe", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Im Café, vor der Schicht. Der Raum ist noch leer. Was steht für Samstag an?", "في الكافيه، قبل الشيفت. المكان لسه فاضي. إيه المطلوب يوم السبت؟", "In the café, before your shift. The room is still empty. What's on for Saturday?"),
        ], "spots": [
            {"id": "board", "x": 4, "y": 14, "w": 24, "h": 36, "de": "Die Pinnwand", "ar": "لوحة الدبابيس", "en": "The pinboard", "insert": A + "PROP_04",
             "lines": [L("N", "Der Plan für diese Woche. Samstag: deine Schicht von 14 bis 20 Uhr – diesmal länger, wegen einer Feier.", "جدول الأسبوع ده. السبت: الشيفت بتاعك من ٢ لـ ٨ – المرة دي أطول، عشان فيه حفلة.", "The plan for this week. Saturday: your shift from 2 to 8 pm – longer this time, because of a party.")],
             "fx": {"clues": ["k_board"], "check": {"shift": "done"}, "learn": [{"de": "die Feier, -n", "ar": "الحفلة / الاحتفال", "en": "party, celebration"}, {"de": "diesmal", "ar": "المرة دي", "en": "this time"}]}},
            {"id": "slips", "x": 60, "y": 55, "w": 22, "h": 24, "de": "Die Antwortkarten", "ar": "كروت الرد", "en": "The reply cards", "insert": A + "PROP_03",
             "lines": [L("SOFIA", "Die Antwortkarten für den Erzählabend. Ich backe Kuchen für den Saal. Ihr geht doch alle hin, oder?", "دي كروت الرد بتاعة سهرة الحكايات. أنا هعمل كيك للقاعة. إنتوا كلكم رايحين، صح؟", "The reply cards for the storytelling evening. I'm baking cakes for the hall. You're all going, aren't you?")],
             "fx": {"clues": ["k_slips"], "learn": [{"de": "hingehen", "ar": "يروح", "en": "to go (there)"}, {"de": "backen", "ar": "يخبز", "en": "to bake"}]}},
            {"id": "counter", "x": 66, "y": 30, "w": 30, "h": 26, "de": "Die Theke", "ar": "الكاونتر", "en": "The counter",
             "lines": [L("SOFIA", "Wenn du am Samstag frei willst: Frag die anderen, ob jemand tauscht. Ich habe nichts dagegen.", "لو عايز السبت أجازة: اسأل الباقيين حد يبدّل معاك. أنا معنديش مانع.", "If you want Saturday off: ask the others whether someone will swap. I don't mind.")],
             "fx": {"clues": ["k_counter"], "rel": {"sofia": 1}, "learn": [{"de": "tauschen", "ar": "يبدّل", "en": "to swap"}, {"de": "Ich habe nichts dagegen.", "ar": "معنديش مانع.", "en": "I don't mind."}]}},
            {"id": "tables", "x": 20, "y": 58, "w": 34, "h": 30, "de": "Die leeren Tische", "ar": "الترابيزات الفاضية", "en": "The empty tables",
             "lines": [L("N", "Leere Tische, Sonnenlicht. Du bist müde von der Woche. Ein freier Abend wäre auch schön.", "ترابيزات فاضية، ونور شمس. إنت تعبان من الأسبوع. ليلة فاضية برضه هتبقى حلوة.", "Empty tables, sunlight. You're tired from the week. A free evening would be nice too.")],
             "fx": {"clues": ["k_tables"], "learn": [{"de": "ein freier Abend", "ar": "ليلة فاضية", "en": "a free evening"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "park", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Am Mittwoch, ein Spaziergang mit Amira durch den Park. Herbstlicht, ein Fahrrad an der Bank.", "يوم الأربع، تمشية مع أميرة في الجنينة. نور الخريف، وعجلة جنب الدكة.", "On Wednesday, a walk with Amira through the park. Autumn light, a bicycle by the bench."),
        ], "fx": {"learn": [{"de": "der Spaziergang, -¨e", "ar": "التمشية", "en": "walk"}, {"de": "der Herbst", "ar": "الخريف", "en": "autumn"}]}},
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Ehrlich gesagt: Ich gehe nicht gern zu solchen Abenden. So viele fremde Leute. Ich weiß nie, was ich sagen soll.", "بصراحة: أنا مش بحب أروح السهرات دي. ناس كتير غريبة. عمري ما بعرف أقول إيه.", "To be honest: I don't like going to evenings like that. So many strangers. I never know what to say."),
        ], "opts": [
            O("push", "Komm doch mit! Das wird bestimmt schön.", "Ach, komm doch einfach mit! Das wird bestimmt schön.",
              "تعالي معانا! أكيد هتبقى حلوة.", "Come along! It'll surely be nice.",
              reply=[L("AMIRA", "Hm. Vielleicht. Ich überlege es mir.", "همم. يمكن. هفكّر.", "Hm. Maybe. I'll think about it.")],
              fx={"rel": {"amira": -1}, "flags": {"pushed_amira": True},
                  "learn": [{"de": "Komm doch mit!", "ar": "تعالى معانا!", "en": "Come along!"}, {"de": "sich etwas überlegen", "ar": "يفكّر في حاجة", "en": "to think something over"}]}),
            O("respect", "Du musst nicht. Aber wenn du kommst, bleiben wir zusammen.", "Du musst nicht kommen. Aber wenn du kommst, bleiben wir die ganze Zeit zusammen.",
              "مش لازم. بس لو جيتي، هنفضل مع بعض.", "You don't have to. But if you come, we'll stay together.",
              reply=[L("AMIRA", "Das hilft. Dann komme ich – mit dir an meiner Seite.", "ده بيفرق. يبقى هاجي – وإنت جنبي.", "That helps. Then I'll come – with you by my side.")],
              fx={"rel": {"amira": 1}, "flags": {"amira_comes": True},
                  "learn": [{"de": "Du musst nicht.", "ar": "مش لازم.", "en": "You don't have to."}, {"de": "zusammen bleiben", "ar": "يفضلوا مع بعض", "en": "to stay together"}]}),
            O("ask", "Was genau ist schwierig für dich?", "Was genau ist für dich schwierig an solchen Abenden?",
              "إيه بالظبط الصعب عليكي؟", "What exactly is difficult for you?",
              reply=[L("AMIRA", "Der Anfang. Wenn ich allein reinkomme und alle schauen.", "البداية. لما أدخل لوحدي والكل يبص عليا.", "The beginning. When I come in alone and everyone looks.")],
              fx={"learn": [{"de": "schwierig", "ar": "صعب", "en": "difficult"}, {"de": "hereinkommen", "ar": "يدخل", "en": "to come in"}]}, keep=True),
        ]},
        {"id": "lina", "scene": 2, "kind": "shot", "img": A + "CHAR_01", "cam": "still", "amb": "street", "lines": [
            L("LINA", "Du hast also Samstag Schicht bis acht? Dann sag Frau Neumann ehrlich, was geht. Sie mag klare Antworten.", "يعني عندك شيفت السبت لحد تمانية؟ يبقى قول لفراو نويمان بصراحة إيه اللي ينفع. هي بتحب الردود الواضحة.", "So you have a shift until eight on Saturday? Then tell Frau Neumann honestly what works. She likes clear answers."),
        ], "fx": {"learn": [{"de": "ehrlich", "ar": "بصراحة", "en": "honestly"}, {"de": "klar", "ar": "واضح", "en": "clear"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_03", "amb": "street", "lines": [
            L("N", "Donnerstag. Die Antwortkarte liegt vor dir. Was schreibst du?", "الخميس. كارت الرد قدامك. هتكتب إيه؟", "Thursday. The reply card is in front of you. What do you write?"),
        ], "opts": [
            {"id": "full", "img": A + "ENV_01", "de": "«Ich komme gern – den ganzen Abend.» (Schicht tauschen)", "ar": "«هاجي بكل سرور – السهرة كلها.» (تبدّل الشيفت)", "en": "«I'd love to come – the whole evening.» (swap the shift)",
             "x": {"de": "Du fragst die anderen im Café, ob jemand deine Schicht übernimmt. Wenn es klappt, hast du den ganzen Abend.", "ar": "بتسأل الباقيين في الكافيه حد ياخد الشيفت بتاعك. لو نفعت، السهرة كلها ليك.", "en": "You ask the others at the café whether someone will take your shift. If it works, you have the whole evening."},
             "fx": {"rel": {"neumann": 1}, "flags": {"rsvp_full": True}, "check": {"rsvp": "done"},
                    "learn": [{"de": "den ganzen Abend", "ar": "السهرة كلها", "en": "the whole evening"}, {"de": "übernehmen", "ar": "ياخد (مكان حد)", "en": "to take over"}]}},
            {"id": "late", "img": A + "PROP_01", "de": "«Ich komme gern – aber erst nach meiner Schicht, gegen Viertel nach acht.»", "ar": "«هاجي بكل سرور – بس بعد الشيفت، على تمانية وربع.»", "en": "«I'd love to come – but only after my shift, at about quarter past eight.»",
             "x": {"de": "Ehrlich und klar. Du verpasst den Anfang, aber du arbeitest wie geplant.", "ar": "صريح وواضح. هتفوّت البداية، بس هتشتغل زي ما هو مخطط.", "en": "Honest and clear. You miss the beginning, but you work as planned."},
             "fx": {"rel": {"neumann": 1}, "confidence": 2, "flags": {"rsvp_late": True}, "check": {"rsvp": "done"},
                    "learn": [{"de": "erst nach …", "ar": "مش قبل … / بعد … بس", "en": "only after …"}, {"de": "gegen Viertel nach acht", "ar": "على تمانية وربع", "en": "at about quarter past eight"}]},
             "show": {"confidence": "+2"}},
            {"id": "decline", "img": A + "ENV_02", "de": "«Leider kann ich nicht. Amira bringt meine Fragen mit.»", "ar": "«للأسف مش هقدر. أميرة هتاخد أسئلتي معاها.»", "en": "«Unfortunately I can't. Amira will bring my questions.»",
             "x": {"de": "Nach der langen Schicht brauchst du Ruhe. Ein freundliches Nein – mit einem Beitrag zum Projekt.", "ar": "بعد الشيفت الطويل محتاج ترتاح. «لأ» لطيفة – مع مساهمة في المشروع.", "en": "After the long shift you need rest. A friendly no – with a contribution to the project."},
             "fx": {"energy": 5, "flags": {"rsvp_decline": True}, "check": {"rsvp": "done"},
                    "learn": [{"de": "Leider kann ich nicht.", "ar": "للأسف مش هقدر.", "en": "Unfortunately I can't."}, {"de": "die Ruhe", "ar": "الراحة / الهدوء", "en": "rest, quiet"}]},
             "show": {"energy": "+5"}},
        ]},
        {"id": "cards", "scene": 3, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Zentrum, auf dem langen Tisch: ein Kasten mit Antwortkarten. Du legst deine dazu.", "في المركز، على الترابيزة الطويلة: صندوق فيه كروت الرد. بتحط الكارت بتاعك معاهم.", "At the centre, on the long table: a box of reply cards. You add yours."),
            L("N", "Sofia nickt: «Max aus der Küche tauscht mit dir. Er will lieber am Sonntag frei haben.»", "صوفيا بتهز راسها: «ماكس بتاع المطبخ هيبدّل معاك. هو عايز أجازة يوم الحد أحسن.»", "Sofia nods: «Max from the kitchen will swap with you. He'd rather have Sunday off.»", when={"rsvp_full": True, "nev": "no_swap"}),
            L("N", "Aber im Café kann niemand tauschen. Sofia: «Tut mir leid – Samstag sind alle schon verplant.» Du schreibst Frau Neumann: «Ich komme später, nach acht.»", "بس في الكافيه محدش يقدر يبدّل. صوفيا: «آسفة – السبت الكل مشغول.» بتكتب لفراو نويمان: «هاجي متأخر، بعد تمانية.»", "But nobody at the café can swap. Sofia: «Sorry – everyone's already booked on Saturday.» You write to Frau Neumann: «I'll come later, after eight.»", when={"rsvp_full": True, "ev": "no_swap"}),
            L("N", "Frau Neumann schreibt zurück: «Danke für die klare Antwort. Ich freue mich, wenn Sie kommen.»", "فراو نويمان بترد: «شكرًا على الرد الواضح. هفرح لما تيجي.»", "Frau Neumann writes back: «Thank you for the clear answer. I'll be glad when you come.»", when={"rsvp_late": True}),
            L("N", "Frau Neumann schreibt zurück: «Schade, aber verständlich. Danke, dass Sie Bescheid sagen.»", "فراو نويمان بترد: «خسارة، بس مفهوم. شكرًا إنك قلت.»", "Frau Neumann writes back: «A pity, but understandable. Thank you for letting me know.»", when={"rsvp_decline": True}),
        ], "fx_if": [
            {"when": {"rsvp_full": True, "nev": "no_swap"}, "fx": {"rel": {"sofia": 1}, "flags": {"shift_swapped": True}}},
            {"when": {"rsvp_full": True, "ev": "no_swap"}, "fx": {"stress": 3, "flags": {"came_late": True},
                                                               "journal": {"de": "Niemand konnte meine Samstagsschicht übernehmen. Ich habe Frau Neumann geschrieben, dass ich später komme – besser ehrlich als gar nicht.", "ar": "محدش قدر ياخد شيفت السبت بتاعي. كتبت لفراو نويمان إني هاجي متأخر – الصراحة أحسن من ولا حاجة.", "en": "Nobody could take my Saturday shift. I wrote to Frau Neumann that I'd come later – better honest than not at all."}}},
            {"when": {"rsvp_late": True}, "fx": {"flags": {"came_late": True}}},
        ], "fx": {"learn": [{"de": "der Kasten, -¨", "ar": "الصندوق", "en": "box"}, {"de": "verplant sein", "ar": "يكون مشغول (عنده مواعيد)", "en": "to be booked up"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "arrival", "scene": 4, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Samstag, Dämmerung. Lina, Jonas und Amira gehen zum Gemeinschaftssaal. Drinnen: warmes Licht, Stimmen, Sofias Kuchen.", "السبت، المغرب. لينا ويوناس وأميرة رايحين قاعة الحي. جوه: نور دافي، وأصوات، وكيك صوفيا.", "Saturday, dusk. Lina, Jonas and Amira walk to the community hall. Inside: warm light, voices, Sofia's cakes."),
            L("N", "Du bist von Anfang an dabei.", "إنت موجود من الأول.", "You're there from the start.", when={"shift_swapped": True}),
            L("N", "Du stehst noch hinter der Theke. Um Viertel nach acht rennst du los.", "إنت لسه ورا الكاونتر. على تمانية وربع بتجري.", "You're still behind the counter. At quarter past eight you run off.", when={"came_late": True}),
            L("N", "Du bist zu Hause, die Füße hoch. Amira hat deine Fragen in der Tasche.", "إنت في البيت، ورافع رجليك. أميرة معاها أسئلتك في شنطتها.", "You're at home with your feet up. Amira has your questions in her bag.", when={"rsvp_decline": True}),
        ], "fx": {"learn": [{"de": "drinnen", "ar": "جوه", "en": "inside"}, {"de": "von Anfang an", "ar": "من الأول", "en": "from the start"}]}},
        {"id": "door", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Amira bleibt an der Tür stehen, das Skizzenbuch fest in der Hand.", "أميرة بتقف عند الباب، وماسكة كراسة الرسم جامد.", "Amira stops at the door, holding her sketchbook tightly."),
            L("N", "Dann sieht sie Lina, die ihr winkt. Sie atmet tief ein und geht hinein. Zusammen ist es leichter.", "وبعدين بتشوف لينا بتشاورلها. بتاخد نفس عميق وبتدخل. مع بعض أسهل.", "Then she sees Lina waving to her. She takes a deep breath and goes in. Together it's easier.", when={"amira_comes": True}),
            L("N", "Nach ein paar Minuten dreht sie sich um und geht nach Hause. Später schreibt sie: «Heute war es mir zu viel. Sorry.»", "بعد كام دقيقة بتلف وبتروّح. بعدين بتكتب: «النهارده كانت كتير عليا. آسفة.»", "After a few minutes she turns round and goes home. Later she writes: «Today it was too much for me. Sorry.»", when={"nflag": "amira_comes"}),
        ], "fx_if": [
            {"when": {"nflag": "amira_comes"}, "fx": {"flags": {"amira_left": True}}},
        ], "fx": {"learn": [{"de": "tief einatmen", "ar": "ياخد نفس عميق", "en": "to take a deep breath"}, {"de": "Das ist mir zu viel.", "ar": "ده كتير عليا.", "en": "That's too much for me."}]}},
        {"id": "neumannhall", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Lina, das ist für Sie: eine Karte für den nächsten Abend. Dann erzählen die Jungen – von heute.", "لينا، ده عشانك: كارت للسهرة الجاية. ساعتها الصغيرين هيحكوا – عن النهارده.", "Lina, this is for you: a card for the next evening. Then the young people will tell – about today."),
            L("N", "Ein älterer Herr erzählt von Abenden im Keller, mit langen Tischen und einer Tafel. Jonas nimmt alles auf.", "راجل كبير بيحكي عن سهرات في البدروم، بترابيزات طويلة وسبورة. يوناس بيسجّل كل حاجة.", "An older gentleman tells of evenings in the cellar, with long tables and a blackboard. Jonas records everything."),
        ], "fx": {"rel": {"neumann": 1}, "learn": [{"de": "der Keller, -", "ar": "البدروم", "en": "cellar"}, {"de": "die Tafel, -n", "ar": "السبورة", "en": "blackboard"}]}},
        {"id": "keytag", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Später an der Garderobe sieht der Herr deinen Schlüsselbund mit dem runden Holzschild. Er wird still.", "بعدين عند الشمّاعة، الراجل بيشوف سلسلة مفاتيحك بالتاج الخشب المدوّر. بيسكت.", "Later at the cloakroom the gentleman sees your key ring with the round wooden tag. He falls silent.", when={"nflag": "rsvp_decline"}),
            L("N", "Später ruft Lina dich an: «Ein älterer Herr hat ein Holzschild an seinem Schlüssel. Rund. Mit deinem Zeichen.»", "بعدين لينا بتتصل بيك: «راجل كبير معاه تاج خشب في مفتاحه. مدوّر. وعليه العلامة بتاعتك.»", "Later Lina calls you: «An older gentleman has a wooden tag on his key. Round. With your sign.»", when={"rsvp_decline": True}),
            L("N", "«Dieses Zeichen kenne ich. So ein Schild hatten wir damals – alle, die im Lernraum geholfen haben.» Dann holt er seinen Mantel und geht.", "«العلامة دي أنا عارفها. كان عندنا تاج زي ده زمان – كل اللي كانوا بيساعدوا في أوضة التعليم.» وبعدين بياخد البالطو بتاعه ويمشي.", "«I know this sign. We had a tag like that back then – everyone who helped in the learning room.» Then he fetches his coat and leaves."),
        ], "fx": {"clues": ["attendee_knows_tag"], "learn": [{"de": "der Schlüsselbund, -e", "ar": "سلسلة المفاتيح", "en": "key ring"}, {"de": "damals", "ar": "زمان / وقتها", "en": "back then"}]}},
        {"id": "keyring", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Zu Hause legst du die Schlüssel auf den Tisch. Zwei alte Schlüssel, ein rundes Zeichen. Wer hat damals im Lernraum geholfen – und wer schickt dir diese Dinge?", "في البيت بتحط المفاتيح على الترابيزة. مفتاحين قدام، وعلامة مدوّرة. مين كان بيساعد في أوضة التعليم زمان – ومين اللي بيبعتلك الحاجات دي؟", "At home you put the keys on the table. Two old keys, one round sign. Who helped in the learning room back then – and who is sending you these things?"),
        ], "fx": {"flags": {"hook_s04e03": True},
                  "learn": [{"de": "helfen bei", "ar": "يساعد في", "en": "to help with"}],
                  "journal": {"de": "Erzählabend im Gemeinschaftssaal. Ein älterer Herr erkennt das runde Zeichen: «So ein Schild hatten wir damals – alle, die im Lernraum geholfen haben.» Dann ist er gegangen.", "ar": "سهرة حكايات في قاعة الحي. راجل كبير عرف العلامة المدوّرة: «كان عندنا تاج زي ده زمان – كل اللي كانوا بيساعدوا في أوضة التعليم.» وبعدين مشي.", "en": "Storytelling evening in the community hall. An older gentleman recognises the round sign: «We had a tag like that back then – everyone who helped in the learning room.» Then he left."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
