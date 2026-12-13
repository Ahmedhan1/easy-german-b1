# BUILD YOUR GERMAN LIFE – Season 4, Episode 1 "The Group Project" (Das Gruppenprojekt) – season opener
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s04e01/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 4 «Learning to Belong» (group project, chat misunderstanding, invitation, house meeting,
# community presentation; finale: an archive points to a missing signature); premise "Collaborate with Amira"; focus
# "planning, suggestions, task allocation"; hook "The project overlaps the community room". Canonical mystery: Room 0 is
# the old community learning room of Haus Morgen; a former volunteer sends indirect messages (envelope / key-tag motif,
# revealed in S7). Earlier canon kept: the course (Amira), the homework help at the community centre that began in
# Room 0 (S03E04), the card about meetings in the café's back room (S03E05), Frau Neumann knows Room 0 only from stories.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the course task «Ein
# Lernort in unserem Viertel» (a short presentation in three weeks, in pairs); the three topics; booking a room at the
# centre with Herr Becker; three ways to share the work (seeded: Jonas forgets his part); Frau Neumann recognising the
# room in Amira's sketch, and a second unnamed envelope with a key tag and an old key (no claim what it opens).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S04_E01_"
EP = {
    "id": "s04e01", "season": 4, "episode": 1, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Das Gruppenprojekt", "ar": "مشروع الجروب", "en": "The Group Project"},
    "season_title": {"de": "Dazugehören lernen", "ar": "تتعلم تبقى جزء من المكان", "en": "Learning to Belong"},
    "premise": {"de": "Ein Kursprojekt mit Amira: planen, vorschlagen, Aufgaben verteilen.", "ar": "مشروع للكورس مع أميرة: تخطط، وتقترح، وتوزع المهام.", "en": "A course project with Amira: planning, suggesting, sharing out tasks."},
    "focus": {"de": "Planen, Vorschläge, Aufgaben verteilen", "ar": "التخطيط، الاقتراحات، توزيع المهام", "en": "planning, suggestions, task allocation"},
    "next": {"id": "s04e02", "de": "Eine Nachricht, falsch verstanden", "ar": "رسالة اتفهمت غلط", "en": "A Message Misread"},
    # used only if the player has no saved life yet (normally the life of S03E05 continues)
    "start": {"day": 50, "block": 0, "money": 62000, "energy": 64, "stress": 30, "confidence": 62, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Jonas forgets the part he took on
    "events": [{"id": "jonas_forgets", "p": 0.5}],
    "focal": {"ENV_04": (25, 55)},
    "items": {
        "project_plan": {"de": "Projektplan", "ar": "خطة المشروع", "en": "Project plan", "img": A + "PROP_03"},
        "second_key": {"de": "Alter Schlüssel mit rundem Schild", "ar": "مفتاح قديم بتاج مدوّر", "en": "Old key with a round tag", "img": A + "PROP_04"},
    },
    "people": [
        {"id": "amira", "img": A + "CHAR_03", "name": "Amira Haddad", "de": "Deine Projektpartnerin", "ar": "شريكتك في المشروع", "en": "Your project partner"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Hilft mit Kontakten", "ar": "بتساعد بمعارفها", "en": "Helps with contacts"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Hilft mit Aufnahmen", "ar": "بيساعد في التسجيل", "en": "Helps with recordings"},
        {"id": "neumann", "img": A + "CHAR_04", "name": "Frau Neumann", "de": "Nachbarin in Haus Morgen", "ar": "جارة في بيت مورجن", "en": "Neighbour in House Morgen"},
    ],
    "checklist": [
        {"id": "topic", "de": "Ein Thema wählen", "ar": "تختار موضوع", "en": "Choose a topic"},
        {"id": "room", "de": "Einen Raum zum Arbeiten finden", "ar": "تلاقي أوضة تشتغلوا فيها", "en": "Find a room to work in"},
        {"id": "tasks", "de": "Die Aufgaben verteilen", "ar": "توزّع المهام", "en": "Share out the tasks"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "library", "x": 25, "y": 40, "de": "Bibliothek", "ar": "المكتبة", "en": "Library"},
        {"id": "centre", "x": 60, "y": 35, "de": "Gemeinschaftszentrum", "ar": "مركز الحي", "en": "Community centre"},
        {"id": "square", "x": 45, "y": 70, "de": "Marktplatz", "ar": "الميدان", "en": "Town square"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S04E01_SC01", "de": "Eine Aufgabe für zwei", "ar": "مهمة لاتنين", "en": "A task for two"},
        {"id": "S04E01_SC02", "de": "Ein Raum zum Arbeiten", "ar": "أوضة للشغل", "en": "A room to work in"},
        {"id": "S04E01_SC03", "de": "Wer macht was?", "ar": "مين يعمل إيه؟", "en": "Who does what?"},
        {"id": "S04E01_SC04", "de": "Der Plan", "ar": "الخطة", "en": "The plan"},
        {"id": "S04E01_SC05", "de": "Ein Raum auf Papier", "ar": "أوضة على الورق", "en": "A room on paper"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "library", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Die Stadtbibliothek, Lesesaal. Holztische, Bücherregale, Nachmittagssonne. Amira hat zwei Plätze freigehalten.", "مكتبة المدينة، صالة القراية. ترابيزات خشب، ورفوف كتب، وشمس العصر. أميرة حاجزة مكانين.", "The city library, reading room. Wooden tables, bookshelves, afternoon sun. Amira has saved two seats."),
            L("AMIRA", "Die Lehrerin hat die Projekte verteilt. Wir zwei sind ein Team! Thema: Ein Lernort in unserem Viertel. In drei Wochen präsentieren wir.", "المدرّسة وزّعت المشاريع. إحنا الاتنين فريق! الموضوع: مكان للتعلّم في حيّنا. وهنقدّمه بعد تلات أسابيع.", "The teacher has handed out the projects. The two of us are a team! Topic: a place of learning in our neighbourhood. We present in three weeks."),
        ], "fx": {"learn": [{"de": "das Projekt, -e", "ar": "المشروع", "en": "project"}, {"de": "präsentieren", "ar": "يقدّم (عرض)", "en": "to present"}, {"de": "freihalten", "ar": "يحجز مكان", "en": "to keep free, save"}]}},
        {"id": "amiratalk", "scene": 0, "kind": "talk", "img": A + "CHAR_03", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "Ich habe drei Ideen: die Bibliothek, das Café von Sofia – da lernen ja viele – oder die Hausaufgabenhilfe im Zentrum. Was schlägst du vor?", "عندي تلات أفكار: المكتبة، والكافيه بتاع صوفيا – ما ناس كتير بتذاكر هناك – ولا مساعدة الواجبات في المركز. تقترح إيه؟", "I have three ideas: the library, Sofia's café – lots of people study there – or the homework help at the centre. What do you suggest?"),
        ], "opts": [
            O("centre", "Wie wäre es mit der Hausaufgabenhilfe? Da gibt es eine Geschichte.", "Wie wäre es mit der Hausaufgabenhilfe im Zentrum? Da gibt es nämlich eine spannende Geschichte.",
              "إيه رأيك في مساعدة الواجبات؟ وراها حكاية.", "How about the homework help? There's a story behind it.",
              reply=[L("AMIRA", "Die alte Geschichte mit Raum null? Super Idee – das ist persönlich und interessant.", "الحكاية القديمة بتاعة أوضة صفر؟ فكرة جامدة – دي شخصية ومثيرة.", "The old story with Room 0? Great idea – that's personal and interesting.")],
              fx={"rel": {"amira": 1}, "flags": {"topic_centre": True}, "check": {"topic": "done"},
                  "learn": [{"de": "Wie wäre es mit …?", "ar": "إيه رأيك في …؟", "en": "How about …?"}, {"de": "spannend", "ar": "مثير / شيّق", "en": "exciting, gripping"}]}),
            O("cafe", "Lass uns das Café nehmen. Das kennen wir gut.", "Lass uns doch das Café nehmen. Das kennen wir beide gut.",
              "خلّينا ناخد الكافيه. إحنا عارفينه كويس.", "Let's take the café. We know it well.",
              reply=[L("AMIRA", "Gute Idee! Und Sofia erzählt bestimmt gern – auch über den hinteren Raum.", "فكرة حلوة! وصوفيا أكيد هتحب تحكي – حتى عن الأوضة اللي ورا.", "Good idea! And Sofia will surely be happy to tell us things – about the back room too.")],
              fx={"rel": {"amira": 1}, "flags": {"topic_cafe": True}, "check": {"topic": "done"},
                  "learn": [{"de": "Lass uns … nehmen.", "ar": "خلّينا ناخد …", "en": "Let's take …"}, {"de": "erzählen", "ar": "يحكي", "en": "to tell"}]}),
            O("library", "Ich finde, wir könnten die Bibliothek nehmen.", "Ich finde, wir könnten die Bibliothek nehmen. Hier gibt es viele Informationen.",
              "شايف إننا ممكن ناخد المكتبة.", "I think we could take the library.",
              reply=[L("AMIRA", "Sicher und einfach. Okay! Vielleicht finden wir hier auch alte Fotos vom Viertel.", "آمن وسهل. ماشي! يمكن نلاقي هنا كمان صور قديمة للحي.", "Safe and easy. Okay! Maybe we'll also find old photos of the neighbourhood here.")],
              fx={"flags": {"topic_library": True}, "check": {"topic": "done"},
                  "learn": [{"de": "Wir könnten …", "ar": "ممكن …", "en": "We could …"}, {"de": "Ich finde, …", "ar": "أنا شايف إن …", "en": "I think …"}]}),
        ]},
        {"id": "sketch", "scene": 0, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Lina setzt sich dazu. Amira zeigt ihr Skizzenbuch: Grundrisse, Pfeile, kleine Figuren.", "لينا بتقعد معاكم. أميرة بتوريها كراسة الرسم: رسومات للأماكن من فوق، وأسهم، وأشكال صغيرة.", "Lina joins you. Amira shows her sketchbook: floor plans, arrows, small figures."),
            L("LINA", "Ihr braucht einen Raum zum Arbeiten. Hier in der Bibliothek darf man nicht laut sprechen. Fragt doch im Zentrum!", "إنتوا محتاجين أوضة تشتغلوا فيها. هنا في المكتبة ممنوع الكلام بصوت عالي. اسألوا في المركز!", "You need a room to work in. Here in the library you're not allowed to talk loudly. Ask at the centre!"),
        ], "fx": {"learn": [{"de": "der Grundriss, -e", "ar": "رسم المكان من فوق (المسقط)", "en": "floor plan"}, {"de": "Man darf nicht …", "ar": "ممنوع …", "en": "You're not allowed to …"}]}},
        {"id": "sketchbook", "scene": 0, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Auf einer Seite: ein Raum mit langen Tischen und einem kleinen Fenster oben. Amira hat ihn nach dem alten Foto gezeichnet.", "في صفحة منهم: أوضة بترابيزات طويلة وشباك صغير فوق. أميرة رسمتها من الصورة القديمة.", "On one page: a room with long tables and a small window at the top. Amira drew it from the old photo."),
        ], "fx": {"learn": [{"de": "zeichnen", "ar": "يرسم", "en": "to draw"}, {"de": "nach dem Foto", "ar": "من الصورة", "en": "from the photo"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "centre_out", "scene": 1, "kind": "shot", "img": A + "ENV_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Am nächsten Tag am Gemeinschaftszentrum. Am Eingang hängt ein Plan: Raumbelegung. Herr Becker steht davor.", "تاني يوم عند مركز الحي. على المدخل فيه جدول: حجز الأوض. هير بيكر واقف قدامه.", "The next day at the community centre. At the entrance hangs a plan: room bookings. Herr Becker is standing in front of it."),
        ], "fx": {"learn": [{"de": "die Raumbelegung", "ar": "حجز الأوض / جدول الأوض", "en": "room booking"}]}},
        {"id": "becker", "scene": 1, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("BECKER", "Sie brauchen einen Raum für ein Kursprojekt? Der Gruppenraum ist dienstags ab achtzehn Uhr frei. Ich trage Sie ein – für drei Wochen.", "محتاجين أوضة لمشروع الكورس؟ أوضة المجموعات فاضية التلات من الساعة ستة. هكتبكم – لمدة تلات أسابيع.", "You need a room for a course project? The group room is free on Tuesdays from six pm. I'll put you down – for three weeks."),
            L("BECKER", "Ich helfe hier ehrenamtlich bei der Planung. Wie viele in diesem Viertel.", "أنا بساعد هنا في التنظيم تطوّع. زي ناس كتير في الحي ده.", "I help with the planning here as a volunteer. Like many people in this neighbourhood."),
        ], "fx": {"rel": {"becker": 1}, "check": {"room": "done"},
                  "learn": [{"de": "ehrenamtlich", "ar": "تطوّعي / من غير أجر", "en": "as a volunteer"}, {"de": "frei sein", "ar": "يكون فاضي", "en": "to be free, available"}]}},
        {"id": "grouproom", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "street", "need": 3, "lines": [
            L("N", "Der Gruppenraum. Hell, ein langer Tisch, ein Whiteboard. Schau dich um: Was braucht ihr für die Arbeit?", "أوضة المجموعات. منوّرة، وفيها ترابيزة طويلة، وسبورة بيضا. بص حواليك: محتاجين إيه للشغل؟", "The group room. Bright, a long table, a whiteboard. Look around: what do you need for the work?"),
        ], "spots": [
            {"id": "whiteboard", "x": 70, "y": 22, "w": 26, "h": 34, "de": "Das Whiteboard", "ar": "السبورة البيضا", "en": "The whiteboard", "insert": A + "PROP_01",
             "lines": [L("N", "Daneben eine Pinnwand mit leeren Klebezetteln. Perfekt für einen Plan: eine Spalte pro Person.", "جنبها لوحة فيها ورق لزق فاضي. مظبوطة للخطة: عمود لكل واحد.", "Next to it a board with blank sticky notes. Perfect for a plan: one column per person.")],
             "fx": {"clues": ["k_board"], "learn": [{"de": "die Spalte, -n", "ar": "العمود", "en": "column"}, {"de": "pro Person", "ar": "لكل واحد", "en": "per person"}]}},
            {"id": "table", "x": 22, "y": 62, "w": 66, "h": 22, "de": "Der lange Tisch", "ar": "الترابيزة الطويلة", "en": "The long table",
             "lines": [L("N", "Hefte, Stifte, eine Wasserflasche. Hier sitzen dienstags und donnerstags die Kinder von der Hausaufgabenhilfe.", "كشاكيل، وأقلام، وإزازة مية. هنا العيال بتوع مساعدة الواجبات بيقعدوا التلات والخميس.", "Notebooks, pens, a water bottle. On Tuesdays and Thursdays the children from the homework help sit here.")],
             "fx": {"clues": ["k_table"], "learn": [{"de": "das Heft, -e", "ar": "الكشكول", "en": "exercise book"}, {"de": "der Stift, -e", "ar": "القلم", "en": "pen"}]}},
            {"id": "shelf", "x": 0, "y": 42, "w": 17, "h": 50, "de": "Das Regal", "ar": "الرف", "en": "The shelf",
             "lines": [L("N", "Kartons mit Spielen und alten Ordnern. Auf einem Karton: der kleine Kreis. Mit Filzstift gemalt.", "كراتين فيها ألعاب وملفات قديمة. وعلى كرتونة منهم: الدايرة الصغيرة. مرسومة بقلم فلوماستر.", "Boxes with games and old binders. On one box: the small circle. Drawn in felt-tip pen.")],
             "fx": {"clues": ["k_shelf", "circle_box"], "learn": [{"de": "der Karton, -s", "ar": "الكرتونة", "en": "cardboard box"}, {"de": "der Filzstift, -e", "ar": "قلم فلوماستر", "en": "felt-tip pen"}]}},
            {"id": "window", "x": 17, "y": 5, "w": 42, "h": 50, "de": "Die Fenster", "ar": "الشبابيك", "en": "The windows",
             "lines": [L("N", "Große Fenster, viele Pflanzen. Ganz anders als ein Kellerraum mit einem kleinen Fenster oben.", "شبابيك كبيرة، وزرع كتير. مختلفة خالص عن أوضة بدروم بشباك صغير فوق.", "Big windows, lots of plants. Completely different from a cellar room with a small window at the top.")],
             "fx": {"clues": ["k_window"], "learn": [{"de": "ganz anders als", "ar": "مختلف خالص عن", "en": "completely different from"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "board", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Dienstag, achtzehn Uhr. Jonas ist mitgekommen. Er steht mit Amira am Whiteboard, in der Hand drei Klebezettel.", "التلات، الساعة ستة. يوناس جه معاكم. واقف مع أميرة عند السبورة، وفي إيده تلات ورقات لزق.", "Tuesday, six pm. Jonas has come along. He's standing at the whiteboard with Amira, three sticky notes in his hand."),
            L("JONAS", "Also: Wer macht was? Ich kann Interviews aufnehmen. Ich habe ein gutes Mikrofon.", "يلا: مين يعمل إيه؟ أنا أقدر أسجّل الإنترفيوهات. عندي مايك كويس.", "So: who does what? I can record interviews. I have a good microphone."),
        ], "fx": {"learn": [{"de": "Wer macht was?", "ar": "مين يعمل إيه؟", "en": "Who does what?"}, {"de": "aufnehmen", "ar": "يسجّل", "en": "to record"}]}},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Und du? Was übernimmst du?", "وإنت؟ هتاخد إيه؟", "And you? What will you take on?"),
        ], "opts": [
            O("interviews", "Ich übernehme die Fragen für die Interviews.", "Ich übernehme die Fragen für die Interviews – und ich spreche mit den Leuten.",
              "أنا هاخد أسئلة الإنترفيوهات.", "I'll take on the interview questions.",
              reply=[L("JONAS", "Super. Du fragst, ich nehme auf. Ein Team!", "تمام. إنت تسأل، وأنا أسجّل. فريق!", "Great. You ask, I record. A team!")],
              fx={"rel": {"jonas": 1}, "confidence": 2, "flags": {"task_interviews": True},
                  "learn": [{"de": "Ich übernehme …", "ar": "أنا هاخد …", "en": "I'll take on …"}, {"de": "die Frage, -n", "ar": "السؤال", "en": "question"}]}),
            O("text", "Ich schreibe den Text für die Präsentation.", "Ich schreibe den Text für die Präsentation. Schreiben kann ich gut.",
              "أنا هكتب نص العرض.", "I'll write the text for the presentation.",
              reply=[L("JONAS", "Gut. Dann haben wir Bild, Ton und Text.", "حلو. يبقى عندنا صورة، وصوت، ونص.", "Good. Then we have picture, sound and text.")],
              fx={"flags": {"task_text": True},
                  "learn": [{"de": "der Text, -e", "ar": "النص", "en": "text"}, {"de": "die Präsentation, -en", "ar": "العرض", "en": "presentation"}]}),
            O("unsure", "Ich weiß noch nicht. Was fehlt denn noch?", "Ich weiß es noch nicht. Was fehlt denn noch?",
              "لسه مش عارف. إيه اللي لسه ناقص؟", "I don't know yet. What's still missing?",
              reply=[L("AMIRA", "Die Interviews brauchen gute Fragen. Das passt zu dir – du fragst immer so genau.", "الإنترفيوهات محتاجة أسئلة كويسة. دي لايقة عليك – إنت دايمًا بتسأل بالتفصيل.", "The interviews need good questions. That suits you – you always ask so precisely.")],
              fx={"flags": {"task_interviews": True, "asked_missing": True},
                  "learn": [{"de": "Was fehlt noch?", "ar": "إيه اللي لسه ناقص؟", "en": "What's still missing?"}, {"de": "genau", "ar": "بالظبط / بالتفصيل", "en": "precise(ly)"}]}),
        ]},
        {"id": "cafe", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "still", "amb": "street", "lines": [
            L("N", "Danach noch kurz ins Café. Eine ruhige Ecke, Tee, Amiras Skizzenbuch auf dem Tisch.", "بعدها على الكافيه شوية. ركنة هادية، وشاي، وكراسة أميرة على الترابيزة.", "Afterwards a quick visit to the café. A quiet corner, tea, Amira's sketchbook on the table."),
            L("AMIRA", "Wir brauchen einen Plan. Sonst macht am Ende jeder alles – oder keiner etwas.", "محتاجين خطة. وإلا في الآخر كل واحد هيعمل كل حاجة – أو محدش هيعمل حاجة.", "We need a plan. Otherwise in the end everyone does everything – or nobody does anything."),
        ], "fx": {"learn": [{"de": "sonst", "ar": "وإلا", "en": "otherwise"}, {"de": "am Ende", "ar": "في الآخر", "en": "in the end"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_03", "amb": "street", "lines": [
            L("N", "Drei Wochen, vier Leute, viele Aufgaben. Wie verteilt ihr die Arbeit?", "تلات أسابيع، وأربع أشخاص، ومهام كتير. هتوزعوا الشغل إزاي؟", "Three weeks, four people, lots of tasks. How do you share out the work?"),
        ], "opts": [
            {"id": "fair", "img": A + "PROP_01", "de": "Jeder macht, was er gut kann – mit Termin", "ar": "كل واحد ياخد اللي بيعرف يعمله – بميعاد", "en": "Everyone does what they're good at – with a deadline",
             "x": {"de": "Amira zeichnet, Jonas nimmt auf, Lina fragt ihre Kontakte, du machst die Fragen. Jeder hat einen Termin.", "ar": "أميرة ترسم، ويوناس يسجّل، ولينا تسأل معارفها، وإنت تعمل الأسئلة. وكل واحد ليه ميعاد.", "en": "Amira draws, Jonas records, Lina asks her contacts, you do the questions. Everyone has a deadline."},
             "fx": {"rel": {"amira": 1, "lina": 1}, "flags": {"plan_fair": True}, "inv": ["+project_plan"], "check": {"tasks": "done"},
                    "learn": [{"de": "verteilen", "ar": "يوزّع", "en": "to distribute, share out"}, {"de": "bis Freitag", "ar": "لحد الجمعة", "en": "by Friday"}]}},
            {"id": "alone", "img": A + "PROP_02", "de": "Ich mache das meiste selbst", "ar": "أعمل أغلب الشغل بنفسي", "en": "I'll do most of it myself",
             "x": {"de": "Dann ist alles, wie du es willst. Aber du hast zwei Jobs und den Kurs …", "ar": "كده كل حاجة هتبقى زي ما إنت عايز. بس عندك شغلانتين والكورس …", "en": "Then everything is how you want it. But you have two jobs and the course …"},
             "fx": {"stress": 8, "energy": -6, "rel": {"amira": -1}, "flags": {"plan_alone": True}, "inv": ["+project_plan"], "check": {"tasks": "done"},
                    "learn": [{"de": "das meiste", "ar": "أغلب الحاجات", "en": "most of it"}, {"de": "selbst", "ar": "بنفسي", "en": "myself"}]},
             "show": {"stress": "+8", "energy": "−6"}},
            {"id": "amira", "img": A + "ACT_01", "de": "Amira soll den Plan machen", "ar": "أميرة تعمل الخطة", "en": "Let Amira make the plan",
             "x": {"de": "Sie kann gut organisieren. Du sparst Zeit – aber du entscheidest weniger mit.", "ar": "هي بتعرف تنظّم كويس. هتوفر وقت – بس هيبقى ليك رأي أقل في القرارات.", "en": "She's good at organising. You save time – but you have less say."},
             "fx": {"rel": {"amira": 2}, "stress": -3, "flags": {"plan_amira": True}, "inv": ["+project_plan"], "check": {"tasks": "done"},
                    "learn": [{"de": "organisieren", "ar": "ينظّم", "en": "to organise"}, {"de": "mitentscheiden", "ar": "يشارك في القرار", "en": "to have a say"}]},
             "show": {"stress": "−3"}},
        ]},
        {"id": "week", "scene": 3, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("N", "Eine Woche später, Marktplatz, goldenes Licht. Ihr macht die ersten Interviews.", "بعد أسبوع، في الميدان، والنور دهبي. بتعملوا أول إنترفيوهات.", "A week later, the town square, golden light. You do the first interviews."),
            L("N", "Jonas ist nicht da. Er hat den Termin vergessen. Ihr nehmt mit dem Handy auf – nicht schön, aber es geht.", "يوناس مش موجود. نسي الميعاد. بتسجّلوا بالموبايل – مش أحسن حاجة، بس ماشية.", "Jonas isn't there. He forgot the appointment. You record on the phone – not pretty, but it works.", when={"ev": "jonas_forgets", "plan_fair": True}),
            L("N", "Jonas ist pünktlich, das Mikrofon funktioniert. Drei Leute erzählen von ihren Lernorten.", "يوناس جه في ميعاده، والمايك شغال. تلات أشخاص بيحكوا عن أماكن تعليمهم.", "Jonas is on time, the microphone works. Three people talk about their places of learning.", when={"nev": "jonas_forgets"}),
            L("N", "Jonas ist pünktlich, das Mikrofon funktioniert. Drei Leute erzählen von ihren Lernorten.", "يوناس جه في ميعاده، والمايك شغال. تلات أشخاص بيحكوا عن أماكن تعليمهم.", "Jonas is on time, the microphone works. Three people talk about their places of learning.", when={"ev": "jonas_forgets", "nflag": "plan_fair"}),
            L("N", "Du bist müde. Fragen schreiben, Texte schreiben, Termine machen – alles allein.", "إنت تعبان. تكتب أسئلة، وتكتب نصوص، وتعمل مواعيد – كله لوحدك.", "You're tired. Writing questions, writing texts, making appointments – all alone.", when={"plan_alone": True}),
        ], "fx_if": [
            {"when": {"ev": "jonas_forgets", "plan_fair": True}, "fx": {"stress": 3, "rel": {"jonas": -1}, "flags": {"jonas_forgot": True},
                                                                      "journal": {"de": "Jonas hat den Interview-Termin vergessen. Wir haben mit dem Handy aufgenommen. Nächstes Mal: eine Erinnerung schicken.", "ar": "يوناس نسي ميعاد الإنترفيو. سجّلنا بالموبايل. المرة الجاية: نبعت تذكير.", "en": "Jonas forgot the interview appointment. We recorded on the phone. Next time: send a reminder."}}},
        ], "fx": {"learn": [{"de": "der Marktplatz, -¨e", "ar": "الميدان / ساحة السوق", "en": "market square"}, {"de": "das Interview, -s", "ar": "الإنترفيو / المقابلة", "en": "interview"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "leaving", "scene": 4, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Dämmerung. Lina und Jonas gehen vor euch aus dem Zentrum. Amira bleibt stehen – Frau Neumann kommt gerade herein.", "المغرب. لينا ويوناس طالعين من المركز قدامكم. أميرة بتقف – فراو نويمان لسه داخلة.", "Dusk. Lina and Jonas leave the centre ahead of you. Amira stops – Frau Neumann is just coming in."),
        ], "fx": {"learn": [{"de": "die Dämmerung", "ar": "المغرب / الغروب", "en": "dusk"}]}},
        {"id": "neumann", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("AMIRA", "Frau Neumann, darf ich Ihnen etwas zeigen? Das ist unser Projekt: Lernorte im Viertel.", "فراو نويمان، ممكن أوريكي حاجة؟ ده مشروعنا: أماكن التعليم في الحي.", "Frau Neumann, may I show you something? This is our project: places of learning in the neighbourhood."),
            L("NEUMANN", "Diese Zeichnung … die langen Tische, das kleine Fenster oben. Das ist doch Raum null. Dann gehört er in Ihr Projekt. Er war der erste Lernort hier.", "الرسمة دي … الترابيزات الطويلة، والشباك الصغير فوق. دي أوضة صفر. يبقى لازم تبقى في مشروعكم. دي كانت أول مكان للتعليم هنا.", "This drawing … the long tables, the small window at the top. That's Room 0. Then it belongs in your project. It was the first place of learning here."),
        ], "fx": {"rel": {"neumann": 1}, "learn": [{"de": "dazugehören", "ar": "يبقى جزء من", "en": "to belong (to it)"}, {"de": "der Lernort, -e", "ar": "مكان للتعليم", "en": "place of learning"}]}},
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Zu Hause, vor deiner Tür: wieder ein Umschlag ohne Namen. Darin ein alter Schlüssel mit einem runden Holzschild.", "في البيت، قدام بابك: تاني ظرف من غير اسم. جواه مفتاح قديم بتاج خشب مدوّر.", "At home, in front of your door: another envelope with no name. Inside, an old key with a round wooden tag."),
            L("N", "Kein Brief. Nur der Schlüssel. Und das Projekt, das plötzlich zu Raum null führt.", "مفيش جواب. المفتاح بس. والمشروع اللي فجأة بيودّي لأوضة صفر.", "No letter. Just the key. And the project, which suddenly leads to Room 0."),
        ], "fx": {"inv": ["+second_key"], "clues": ["project_overlaps_room0"], "flags": {"hook_s04e01": True},
                  "learn": [{"de": "führen zu", "ar": "يودّي لـ", "en": "to lead to"}, {"de": "plötzlich", "ar": "فجأة", "en": "suddenly"}],
                  "journal": {"de": "Unser Kursprojekt «Lernort im Viertel» führt zu Raum 0: Frau Neumann erkennt ihn in Amiras Zeichnung – «der erste Lernort hier». Vor meiner Tür: ein Umschlag mit einem alten Schlüssel und rundem Schild.", "ar": "مشروع الكورس بتاعنا «مكان للتعليم في الحي» بيودّي لأوضة 0: فراو نويمان عرفتها في رسمة أميرة – «أول مكان للتعليم هنا». وقدام بابي: ظرف فيه مفتاح قديم بتاج مدوّر.", "en": "Our course project «A place of learning in the neighbourhood» leads to Room 0: Frau Neumann recognises it in Amira's drawing – «the first place of learning here». At my door: an envelope with an old key and a round tag."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_03"},
    ],
}
