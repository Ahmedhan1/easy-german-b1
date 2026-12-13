# BUILD YOUR GERMAN LIFE – Season 6, Episode 2 "The Interview" (Das Vorstellungsgespräch)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s06e02/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 6 «A Future You Can Build», premise "Complete a realistic fictional interview"; focus
# "experience, strengths, follow-up questions"; season hook "The interviewer knows the former coordinator". Earlier canon
# kept: the letter of the building management (a contact person with a course in leading groups, S06E01), the route the
# player chose, the job at Sofia's café, the Erzählabend and the house meeting (S04), Herr Becker, Lina, Amira, the notes
# from the unknown sender (S04–S05).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; a selection
# interview for the evening course «Gruppen leiten» (twelve places), Lina applying too; the interviewer Frau Hartmann
# (new voice); Sofia's written reference; the former coordinator of the learning circle, Ingrid Roth, a former
# colleague of Frau Hartmann; the result of the interview (seeded: a place at once, or an answer by Friday).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S06_E02_"
EP = {
    "id": "s06e02", "season": 6, "episode": 2, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Das Vorstellungsgespräch", "ar": "مقابلة الشغل", "en": "The Interview"},
    "season_title": {"de": "Eine Zukunft, die du bauen kannst", "ar": "مستقبل تقدر تبنيه", "en": "A Future You Can Build"},
    "premise": {"de": "Ein echtes Auswahlgespräch – mit Erfahrung, Stärken und guten Rückfragen.", "ar": "مقابلة اختيار حقيقية – بالخبرة، ونقط القوة، وأسئلة كويسة.", "en": "A real selection interview – with experience, strengths and good follow-up questions."},
    "focus": {"de": "Erfahrung, Stärken, Rückfragen", "ar": "الخبرة، نقط القوة، الأسئلة الراجعة", "en": "experience, strengths, follow-up questions"},
    "next": {"id": "s06e03", "de": "Der Preis einer Abkürzung", "ar": "تمن الطريق المختصر", "en": "The Price of a Shortcut"},
    # used only if the player has no saved life yet (normally the life of S06E01 continues)
    "start": {"day": 110, "block": 0, "money": 64000, "energy": 62, "stress": 32, "confidence": 70, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Frau Hartmann says yes at the end of the interview
    "events": [{"id": "instant_yes", "p": 0.5}],
    "focal": {"ENV_03": (50, 55)},
    "items": {
        "reference": {"de": "Bescheinigung von Sofia: zuverlässig, freundlich, ruhig", "ar": "شهادة من صوفيا: ملتزم، لطيف، هادي", "en": "Reference from Sofia: reliable, friendly, calm", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "becker", "img": A + "CHAR_02", "name": "Herr Becker", "de": "Übt das Gespräch mit dir", "ar": "بيتمرّن معاك على المقابلة", "en": "Practises the interview with you"},
        {"id": "sofia", "img": A + "CHAR_03", "name": "Sofia Keller", "de": "Schreibt dir eine Bescheinigung", "ar": "بتكتبلك شهادة", "en": "Writes you a reference"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Bewirbt sich auch", "ar": "مقدّمة هي كمان", "en": "Is applying too"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Wartet draußen auf euch", "ar": "مستنياكم برّه", "en": "Waits outside for you"},
    ],
    "checklist": [
        {"id": "prepare", "de": "Die Unterlagen vorbereiten", "ar": "تجهّز الورق", "en": "Prepare the documents"},
        {"id": "strength", "de": "Eine Stärke üben", "ar": "تتمرّن على نقطة قوة", "en": "Practise a strength"},
        {"id": "interview", "de": "Das Gespräch führen", "ar": "تعمل المقابلة", "en": "Do the interview"},
        {"id": "question", "de": "Am Ende reagieren", "ar": "ترد في الآخر", "en": "Respond at the end"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 22, "y": 44, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "cafe", "x": 50, "y": 30, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"},
        {"id": "centre", "x": 76, "y": 62, "de": "Bildungszentrum", "ar": "مركز التعليم", "en": "Education centre"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S06E02_SC01", "de": "Vor dem Spiegel", "ar": "قدام المراية", "en": "In front of the mirror"},
        {"id": "S06E02_SC02", "de": "Vorbereitung im Café", "ar": "تجهيز في الكافيه", "en": "Getting ready at the café"},
        {"id": "S06E02_SC03", "de": "Erzählen Sie mal …", "ar": "احكيلنا …", "en": "Tell us …"},
        {"id": "S06E02_SC04", "de": "Haben Sie noch Fragen?", "ar": "عندك أسئلة تانية؟", "en": "Any questions?"},
        {"id": "S06E02_SC05", "de": "Ein bekannter Name", "ar": "اسم معروف", "en": "A familiar name"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "mirror", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Morgens im Flur der WG. Ein letzter Blick in den Spiegel. Heute ist das Auswahlgespräch für den Abendkurs «Gruppen leiten». Zwölf Plätze – und viele Bewerbungen.", "الصبح في طرقة الشقة. آخر بصة في المراية. النهارده مقابلة الاختيار لكورس المسا «قيادة المجموعات». اتناشر مكان – وطلبات كتير.", "Morning in the hallway of the flat. One last look in the mirror. Today is the selection interview for the evening course «Leading groups». Twelve places – and many applications."),
        ], "fx": {"learn": [{"de": "das Auswahlgespräch, -e", "ar": "مقابلة الاختيار", "en": "selection interview"}, {"de": "der Platz, -¨e", "ar": "المكان (في كورس)", "en": "place (on a course)"}]}},
        {"id": "tram", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "right", "amb": "street", "lines": [
            L("N", "In der Straßenbahn siehst du die Stadt vorbeiziehen. Leise übst du einen Satz: «Ich heiße … und ich arbeite seit drei Monaten im Café am Fluss.»", "في الترام بتشوف المدينة بتعدّي. بصوت واطي بتتمرّن على جملة: «اسمي … وبشتغل بقالي تلات شهور في كافيه النهر.»", "On the tram you watch the city go by. Quietly you practise a sentence: «My name is … and I have been working at the café by the river for three months.»"),
        ], "fx": {"learn": [{"de": "seit drei Monaten", "ar": "بقالي تلات شهور", "en": "for three months"}, {"de": "üben", "ar": "يتمرّن", "en": "to practise"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "cafe", "scene": 1, "kind": "explore", "img": A + "ENV_03", "amb": "street", "need": 3, "lines": [
            L("N", "Vorher im Café am Fluss. Herr Becker hat sich Zeit genommen – für dich und für Lina. Auf dem Tisch liegt alles, was du brauchst.", "قبلها في كافيه النهر. هير بيكر فاضي النهارده – ليك وللينا. على الترابيزة كل حاجة إنت محتاجها.", "Beforehand at the café by the river. Herr Becker has made time – for you and for Lina. Everything you need is on the table."),
        ], "spots": [
            {"id": "folder", "x": 16, "y": 58, "w": 26, "h": 28, "de": "Deine Mappe", "ar": "الملف بتاعك", "en": "Your folder", "insert": A + "PROP_01",
             "lines": [L("N", "Deine Mappe: Lebenslauf, Anschreiben, eine Kopie vom Deutschzertifikat. Alles in der richtigen Reihenfolge.", "الملف بتاعك: السيرة الذاتية، وجواب التقديم، ونسخة من شهادة الألماني. كله بالترتيب الصح.", "Your folder: CV, cover letter, a copy of your German certificate. Everything in the right order.")],
             "fx": {"clues": ["k_folder"], "check": {"prepare": "done"}, "learn": [{"de": "der Lebenslauf, -¨e", "ar": "السيرة الذاتية", "en": "CV"}, {"de": "das Anschreiben, -", "ar": "جواب التقديم", "en": "cover letter"}]}},
            {"id": "menu", "x": 52, "y": 62, "w": 22, "h": 24, "de": "Die Speisekarte", "ar": "المنيو", "en": "The menu card", "insert": A + "PROP_04",
             "lines": [L("N", "Herr Becker dreht die Speisekarte um und schreibt drei Wörter auf die Rückseite: Erfahrung. Stärken. Fragen.", "هير بيكر بيقلب المنيو وبيكتب تلات كلمات على ضهره: خبرة. نقط قوة. أسئلة.", "Herr Becker turns the menu card over and writes three words on the back: Experience. Strengths. Questions.")],
             "fx": {"clues": ["k_three"], "learn": [{"de": "die Erfahrung, -en", "ar": "الخبرة", "en": "experience"}, {"de": "die Stärke, -n", "ar": "نقطة القوة", "en": "strength"}]}},
            {"id": "coach", "x": 76, "y": 40, "w": 22, "h": 34, "de": "Herr Becker und Lina", "ar": "هير بيكر ولينا", "en": "Herr Becker and Lina", "insert": A + "ACT_02",
             "lines": [L("BECKER", "Nicht auswendig lernen, Lina. Erzähl ein Beispiel. Ein echtes Beispiel ist besser als zehn schöne Wörter.", "متحفظيش يا لينا. احكي مثال. مثال حقيقي أحسن من عشر كلمات حلوة.", "Don't learn it by heart, Lina. Tell an example. One real example is better than ten nice words.")],
             "fx": {"clues": ["k_example"], "learn": [{"de": "auswendig lernen", "ar": "يحفظ (صم)", "en": "to learn by heart"}, {"de": "zum Beispiel", "ar": "مثلًا", "en": "for example"}]}},
            {"id": "counter", "x": 40, "y": 30, "w": 24, "h": 24, "de": "Die Theke", "ar": "الكاونتر", "en": "The counter",
             "lines": [L("N", "Hinter der Theke hebt Sofia den Daumen. Heute arbeitet sie allein.", "ورا الكاونتر صوفيا بترفع صباعها. النهارده بتشتغل لوحدها.", "Behind the counter Sofia gives you a thumbs-up. Today she is working alone.")],
             "fx": {"learn": [{"de": "die Theke, -n", "ar": "الكاونتر", "en": "counter"}]}},
        ]},
        {"id": "beckertalk", "scene": 1, "kind": "talk", "img": A + "CHAR_02", "who": "becker", "amb": "street", "lines": [
            L("BECKER", "Jetzt du. Stell dir vor, ich frage: «Was ist Ihre größte Stärke?» Was sagst du?", "دورك. تخيّل إني سألتك: «إيه أكبر نقطة قوة عندك؟» هتقول إيه؟", "Now you. Imagine I ask: «What is your greatest strength?» What do you say?"),
        ], "opts": [
            O("example", "Ich bin zuverlässig. Zum Beispiel war ich nie zu spät.", "Ich bin zuverlässig. Zum Beispiel war ich in drei Monaten im Café nie zu spät.",
              "أنا ملتزم. مثلًا عمري ما اتأخرت.", "I'm reliable. For example, I've never been late.",
              reply=[L("BECKER", "Sehr gut. Stärke plus Beispiel – so glaubt man dir.", "حلو جدًا. نقطة قوة ومعاها مثال – كده الناس تصدّقك.", "Very good. Strength plus example – that's how people believe you.")],
              fx={"rel": {"becker": 1}, "confidence": 1, "flags": {"strength_example": True}, "check": {"strength": "done"},
                  "learn": [{"de": "zuverlässig", "ar": "ملتزم / يُعتمد عليه", "en": "reliable"}, {"de": "Zum Beispiel …", "ar": "مثلًا …", "en": "For example …"}]}),
            O("list", "Ich bin teamfähig, flexibel und motiviert.", "Ich bin teamfähig, flexibel und sehr motiviert.",
              "أنا بعرف أشتغل في فريق، ومرن، وعندي حماس.", "I'm a team player, flexible and motivated.",
              reply=[L("BECKER", "Das sagen alle. Nimm ein Wort und gib ein Beispiel. Dann bleibst du im Kopf.", "ده الكل بيقوله. خد كلمة واحدة وهات مثال. كده هتفضل في دماغهم.", "Everyone says that. Take one word and give an example. Then you'll stick in their minds.")],
              fx={"flags": {"strength_list": True}, "check": {"strength": "done"},
                  "learn": [{"de": "teamfähig", "ar": "بيعرف يشتغل في فريق", "en": "good at teamwork"}, {"de": "im Kopf bleiben", "ar": "يفضل في الدماغ", "en": "to stick in the mind"}]}),
            O("unsure", "Ich weiß nicht, was meine Stärke ist.", "Ehrlich gesagt: Ich weiß nicht genau, was meine Stärke ist.",
              "مش عارف إيه نقطة القوة بتاعتي.", "I don't know what my strength is.",
              reply=[L("BECKER", "Dann frag Sofia. Andere sehen unsere Stärken oft besser als wir.", "يبقى اسأل صوفيا. الناس التانية ساعات بتشوف نقط قوتنا أحسن مننا.", "Then ask Sofia. Others often see our strengths better than we do.")],
              fx={"rel": {"becker": 1}, "stress": 1, "flags": {"ask_sofia": True}, "check": {"strength": "done"},
                  "learn": [{"de": "Ich weiß nicht genau.", "ar": "مش عارف بالظبط.", "en": "I'm not sure."}]}),
            O("ask", "Was ist eine Rückfrage?", "Kurze Frage: Was genau ist eine Rückfrage?",
              "يعني إيه Rückfrage؟", "What is a follow-up question?",
              reply=[L("BECKER", "Eine Frage zu dem, was der andere gesagt hat. Zum Beispiel: «Meinen Sie …?» oder «Wie genau funktioniert das?»", "سؤال على الكلام اللي التاني قاله. مثلًا: «قصدك …؟» أو «ده بيمشي إزاي بالظبط؟»", "A question about what the other person said. For example: «Do you mean …?» or «How exactly does that work?»")],
              fx={"learn": [{"de": "die Rückfrage, -n", "ar": "سؤال راجع / استفسار", "en": "follow-up question"}, {"de": "Meinen Sie …?", "ar": "حضرتك تقصد …؟", "en": "Do you mean …?"}]}, keep=True),
        ]},
        {"id": "sofia", "scene": 1, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Hier, für deine Mappe. Eine Bescheinigung von mir: seit drei Monaten bei uns, pünktlich, freundlich – und ruhig, wenn es voll ist.", "خد، للملف بتاعك. شهادة مني: بقالك تلات شهور معانا، مظبوط في مواعيدك، لطيف – وهادي لما المكان بيبقى زحمة.", "Here, for your folder. A reference from me: with us for three months, punctual, friendly – and calm when it's busy."),
            L("SOFIA", "Und deine Stärke? Du bleibst ruhig, wenn alle anderen laut werden. Das sage ich nicht zu jedem.", "ونقطة قوتك؟ إنت بتفضل هادي لما الكل بيعلّي صوته. وده مش بقوله لأي حد.", "And your strength? You stay calm when everyone else gets loud. I don't say that to everyone.", when={"ask_sofia": True}),
        ], "fx_if": [
            {"when": {"ask_sofia": True}, "fx": {"rel": {"sofia": 1}, "confidence": 1}},
        ], "fx": {"rel": {"sofia": 1}, "inv": ["+reference"], "learn": [{"de": "die Bescheinigung, -en", "ar": "الشهادة / الإفادة", "en": "certificate, reference"}, {"de": "pünktlich", "ar": "مظبوط في مواعيده", "en": "punctual"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "waiting", "scene": 2, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Das Bildungszentrum. Ein Wartebereich hinter Glas, vier Stühle, eine Uhr. Lina und du seid zu früh – zehn Minuten.", "مركز التعليم. مكان انتظار ورا إزاز، أربع كراسي، وساعة. إنت ولينا جيتوا بدري – عشر دقايق.", "The education centre. A waiting area behind glass, four chairs, a clock. Lina and you are early – ten minutes."),
        ], "fx": {"learn": [{"de": "der Wartebereich, -e", "ar": "مكان الانتظار", "en": "waiting area"}, {"de": "zu früh", "ar": "بدري (قبل المعاد)", "en": "early"}]}},
        {"id": "linafirst", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Lina ist zuerst dran. Durch die Glastür siehst du sie sprechen – ruhig, mit den Händen auf dem Tisch. Dann ist es zwanzig Minuten still.", "لينا دورها الأول. من الباب الإزاز بتشوفها بتتكلم – بهدوء، وإيديها على الترابيزة. وبعدين عشرين دقيقة سكوت.", "Lina goes first. Through the glass door you see her talking – calmly, hands on the table. Then it's quiet for twenty minutes."),
        ], "fx": {"learn": [{"de": "Du bist dran.", "ar": "دورك.", "en": "It's your turn."}]}},
        {"id": "called", "scene": 2, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("HARTMANN", "Der Nächste, bitte. Kommen Sie herein.", "اللي بعده، لو سمحت. اتفضل ادخل.", "Next, please. Come in."),
            L("N", "Die Tür. Ein ruhiger Gang, warmes Licht. Du atmest einmal tief ein.", "الباب. طرقة هادية، ونور دافي. بتاخد نفس عميق مرة.", "The door. A quiet corridor, warm light. You take one deep breath."),
        ], "fx": {"learn": [{"de": "Kommen Sie herein.", "ar": "اتفضل ادخل.", "en": "Come in."}, {"de": "tief einatmen", "ar": "ياخد نفس عميق", "en": "to breathe in deeply"}]}},
        {"id": "interview", "scene": 2, "kind": "talk", "img": A + "ENV_02", "who": "hartmann", "amb": "street", "lines": [
            L("HARTMANN", "Guten Tag, ich bin Frau Hartmann. Setzen Sie sich. Erzählen Sie mal: Welche Erfahrung haben Sie mit Gruppen?", "أهلًا، أنا فراو هارتمان. اتفضل اقعد. احكيلي: عندك خبرة إيه مع المجموعات؟", "Hello, I'm Frau Hartmann. Have a seat. Tell me: what experience do you have with groups?"),
        ], "opts": [
            O("cafe", "Im Café erkläre ich neuen Kollegen die Arbeit.", "Im Café am Fluss erkläre ich neuen Kollegen die Arbeit und mache die Schichtübergabe.",
              "في الكافيه بشرح الشغل للزملا الجداد.", "At the café I explain the work to new colleagues.",
              reply=[L("HARTMANN", "Gut. Und was machen Sie, wenn zwei Kollegen streiten?", "كويس. وبتعمل إيه لو اتنين زملا اتخانقوا؟", "Good. And what do you do when two colleagues argue?"),
                     L("N", "Du erzählst von einem vollen Samstag. Frau Hartmann schreibt etwas auf.", "بتحكي عن يوم سبت زحمة. فراو هارتمان بتكتب حاجة.", "You tell her about a busy Saturday. Frau Hartmann writes something down.")],
              fx={"confidence": 1, "flags": {"told_cafe": True}, "check": {"interview": "done"},
                  "learn": [{"de": "die Schichtübergabe, -n", "ar": "تسليم الوردية", "en": "shift handover"}, {"de": "erklären", "ar": "يشرح", "en": "to explain"}]}),
            O("project", "Ich organisiere mit Nachbarn ein Projekt für einen Raum.", "Ich organisiere mit Nachbarn ein Projekt für einen Gemeinschaftsraum – Abende, Versammlungen, Formulare.",
              "بنظّم مع الجيران مشروع لأوضة.", "I'm organising a project for a room with neighbours.",
              reply=[L("HARTMANN", "Interessant. Wie viele Leute sind dabei – und wer entscheidet am Ende?", "حلو. كام واحد معاكم – ومين بيقرر في الآخر؟", "Interesting. How many people are involved – and who decides in the end?"),
                     L("N", "Du erzählst vom Erzählabend und von der Hausversammlung. Frau Hartmann hört genau zu.", "بتحكي عن سهرة الحكايات وعن اجتماع السكان. فراو هارتمان بتسمع كويس.", "You tell her about the storytelling evening and the house meeting. Frau Hartmann listens closely.")],
              fx={"confidence": 1, "flags": {"told_project": True}, "check": {"interview": "done"},
                  "learn": [{"de": "organisieren", "ar": "ينظّم", "en": "to organise"}, {"de": "Wer entscheidet?", "ar": "مين بيقرر؟", "en": "Who decides?"}]}),
            O("little", "Ich habe noch nicht viel Erfahrung.", "Ehrlich gesagt habe ich noch nicht viel Erfahrung mit Gruppen.",
              "لسه معنديش خبرة كبيرة.", "I don't have much experience yet.",
              reply=[L("HARTMANN", "Jeder fängt irgendwo an. Was machen Sie im Moment – nach der Arbeit?", "كل واحد بيبدأ من حتة. بتعمل إيه اليومين دول – بعد الشغل؟", "Everyone starts somewhere. What do you do at the moment – after work?"),
                     L("N", "Du erzählst von Raum null. Plötzlich hast du doch eine Menge zu sagen.", "بتحكي عن أوضة صفر. فجأة بقى عندك كلام كتير.", "You talk about Room 0. Suddenly you have quite a lot to say after all.")],
              fx={"stress": 2, "flags": {"told_little": True}, "check": {"interview": "done"},
                  "learn": [{"de": "Jeder fängt irgendwo an.", "ar": "كل واحد بيبدأ من حتة.", "en": "Everyone starts somewhere."}, {"de": "im Moment", "ar": "دلوقتي / اليومين دول", "en": "at the moment"}]}),
            O("repeat", "Können Sie die Frage bitte wiederholen?", "Entschuldigung, können Sie die Frage bitte noch einmal wiederholen?",
              "ممكن تعيدي السؤال لو سمحتي؟", "Could you repeat the question, please?",
              reply=[L("HARTMANN", "Natürlich. Haben Sie schon einmal eine Gruppe begleitet – bei der Arbeit oder privat?", "طبعًا. عمرك مشيت مع مجموعة وساعدتها – في الشغل أو برّه الشغل؟", "Of course. Have you ever accompanied a group – at work or privately?")],
              fx={"learn": [{"de": "wiederholen", "ar": "يعيد / يكرّر", "en": "to repeat"}, {"de": "begleiten", "ar": "يرافق / يتابع", "en": "to accompany"}]}, keep=True),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_02", "amb": "street", "lines": [
            L("HARTMANN", "Gut. Zum Schluss: Haben Sie noch Fragen an uns?", "تمام. في الآخر: عندك أسئلة لينا؟", "Good. Finally: do you have any questions for us?"),
        ], "opts": [
            {"id": "schedule", "img": A + "ENV_02", "de": "Nach den Kurszeiten fragen", "ar": "تسأل عن مواعيد الكورس", "en": "Ask about the course times",
             "x": {"de": "«Wann genau ist der Kurs – und was mache ich, wenn ich Spätschicht habe?» Praktisch und ehrlich.", "ar": "«الكورس إمتى بالظبط – وأعمل إيه لو عندي وردية متأخرة؟» عملي وصريح.", "en": "«When exactly is the course – and what do I do if I have a late shift?» Practical and honest."},
             "fx": {"confidence": 1, "flags": {"asked_schedule": True}, "check": {"question": "done"},
                    "learn": [{"de": "die Spätschicht, -en", "ar": "الوردية المتأخرة", "en": "late shift"}, {"de": "Wann genau …?", "ar": "إمتى بالظبط …؟", "en": "When exactly …?"}]},
             "show": {"confidence": "+1"}},
            {"id": "room", "img": A + "PROP_01", "de": "Nach Raum null fragen", "ar": "تسأل عن أوضة صفر", "en": "Ask about Room 0",
             "x": {"de": "«Reicht das Zertifikat, damit eine Gruppe einen Gemeinschaftsraum übernehmen kann?» Mutig – und sehr persönlich.", "ar": "«الشهادة كفاية علشان مجموعة تستلم أوضة سكان؟» جريء – وشخصي جدًا.", "en": "«Is the certificate enough for a group to take over a common room?» Bold – and very personal."},
             "fx": {"stress": 1, "flags": {"asked_room": True}, "check": {"question": "done"},
                    "learn": [{"de": "Reicht das?", "ar": "ده كفاية؟", "en": "Is that enough?"}, {"de": "übernehmen", "ar": "يستلم / يتولّى", "en": "to take over"}]},
             "show": {"stress": "+1"}},
            {"id": "none", "img": A + "ENV_01", "de": "«Nein, danke. Ich habe keine Fragen.»", "ar": "«لا، شكرًا. معنديش أسئلة.»", "en": "«No, thank you. I have no questions.»",
             "x": {"de": "Schnell vorbei, kein Risiko. Aber eine Frage zeigt Interesse.", "ar": "تخلص بسرعة، ومن غير مخاطرة. بس السؤال بيبيّن اهتمامك.", "en": "Over quickly, no risk. But a question shows interest."},
             "fx": {"confidence": -1, "flags": {"no_question": True}, "check": {"question": "done"},
                    "learn": [{"de": "das Interesse", "ar": "الاهتمام", "en": "interest"}]},
             "show": {"confidence": "-1"}},
        ]},
        {"id": "answer", "scene": 3, "kind": "shot", "img": A + "ENV_02", "cam": "push", "amb": "street", "lines": [
            L("HARTMANN", "Montags und mittwochs, abends von sechs bis neun. Wer Spätschicht hat, kann samstags nachholen. Gut, dass Sie fragen.", "الاتنين والأربع، بالليل من ستة لتسعة. اللي عنده وردية متأخرة يقدر يعوّض يوم السبت. كويس إنك سألت.", "Mondays and Wednesdays, evenings from six to nine. Anyone with a late shift can make it up on Saturday. Good that you ask.", when={"asked_schedule": True}),
            L("HARTMANN", "Ja – die Hausverwaltungen hier kennen das Zertifikat. Aber eine Gruppe braucht mehr als ein Papier. Sie braucht Menschen, die bleiben.", "أيوه – إدارات البيوت هنا عارفة الشهادة دي. بس المجموعة محتاجة أكتر من ورقة. محتاجة ناس تفضل.", "Yes – the building managements here know the certificate. But a group needs more than a piece of paper. It needs people who stay.", when={"asked_room": True}),
            L("HARTMANN", "Schade. Eine Frage zeigt Interesse.", "خسارة. السؤال بيبيّن الاهتمام.", "A pity. A question shows interest.", when={"no_question": True}),
            L("N", "An der Tür drehst du dich um: «Doch – eine Frage: Wann beginnt der Kurs?» Frau Hartmann lächelt: «Im nächsten Monat.»", "عند الباب بتلف: «لا استني – عندي سؤال: الكورس بيبدأ إمتى؟» فراو هارتمان بتبتسم: «الشهر الجاي.»", "At the door you turn round: «Actually – one question: when does the course start?» Frau Hartmann smiles: «Next month.»", when={"no_question": True}),
            L("HARTMANN", "Ich sage es Ihnen gleich: Sie bekommen einen Platz.", "هقولك على طول: إنت واخد مكان.", "I'll tell you straight away: you've got a place.", when={"ev": "instant_yes"}),
            L("HARTMANN", "Wir melden uns bis Freitag. Per E-Mail.", "هنكلمك لحد يوم الجمعة. بالإيميل.", "We'll get back to you by Friday. By email.", when={"nev": "instant_yes"}),
        ], "fx_if": [
            {"when": {"no_question": True}, "fx": {"confidence": 1}},
            {"when": {"ev": "instant_yes"}, "fx": {"confidence": 2, "flags": {"course_place": True}}},
            {"when": {"nev": "instant_yes"}, "fx": {"stress": 2, "flags": {"course_wait": True},
                                                    "journal": {"de": "Auswahlgespräch geführt. Frau Hartmann meldet sich bis Freitag per E-Mail.", "ar": "عملت مقابلة الاختيار. فراو هارتمان هتبعت إيميل لحد يوم الجمعة.", "en": "Selection interview done. Frau Hartmann will reply by email by Friday."}}},
        ], "fx": {"learn": [{"de": "Wir melden uns.", "ar": "هنتواصل معاك.", "en": "We'll be in touch."}, {"de": "nachholen", "ar": "يعوّض", "en": "to make up (for)"}]}},
        {"id": "name", "scene": 3, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("HARTMANN", "Moment … Haus Morgen? Dann kennen Sie Raum null. Die Frau, die dort damals den Lernkreis koordiniert hat, heißt Ingrid Roth. Wir haben zusammen Kurse gegeben.", "لحظة … بيت مورجن؟ يبقى إنت عارف أوضة صفر. الست اللي كانت بتنسّق حلقة التعليم هناك زمان اسمها إنجريد روت. إحنا كنا بندّي كورسات مع بعض.", "Wait … House Morgen? Then you know Room 0. The woman who coordinated the learning circle there back then is Ingrid Roth. We used to teach courses together."),
            L("HARTMANN", "Ingrid wohnt noch in der Stadt. Wenn Sie möchten, frage ich sie, ob sie mit Ihnen spricht.", "إنجريد لسه ساكنة في المدينة. لو حابب، أسألها لو توافق تتكلم معاك.", "Ingrid still lives in the city. If you like, I'll ask her whether she'll talk to you.", when={"asked_room": True}),
        ], "fx_if": [
            {"when": {"asked_room": True}, "fx": {"flags": {"roth_contact": True}}},
        ], "fx": {"clues": ["former_coordinator"], "learn": [{"de": "koordinieren", "ar": "ينسّق", "en": "to coordinate"}, {"de": "damals", "ar": "زمان / وقتها", "en": "back then"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "street", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("N", "Draußen, später Nachmittag. Fahrräder, Wind, normale Geräusche. Deine Hände zittern ein bisschen – aber es ist vorbei.", "برّه، آخر العصر. عجل، وهوا، وأصوات عادية. إيديك بتترعش شوية – بس خلاص خلصت.", "Outside, late afternoon. Bicycles, wind, ordinary sounds. Your hands are shaking a little – but it's over."),
        ], "fx": {"stress": -2, "learn": [{"de": "Es ist vorbei.", "ar": "خلاص خلصت.", "en": "It's over."}]}},
        {"id": "linaout", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Lina kommt aus dem Gebäude, die Mappe unter dem Arm. Sie lächelt erleichtert.", "لينا خارجة من المبنى، والملف تحت دراعها. بتبتسم وهي مرتاحة.", "Lina comes out of the building, the folder under her arm. She smiles with relief."),
        ], "fx": {"learn": [{"de": "erleichtert", "ar": "مرتاح (بعد قلق)", "en": "relieved"}]}},
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CHAR_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Sie hat dir von Ingrid Roth erzählt? Mir nicht. Aber den Namen habe ich schon einmal gehört – auf einer alten Liste im Archiv.", "حكتلك عن إنجريد روت؟ أنا لا. بس الاسم ده سمعته قبل كده – في قايمة قديمة في الأرشيف.", "She told you about Ingrid Roth? Not me. But I've heard the name before – on an old list in the archive."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "schon einmal", "ar": "قبل كده", "en": "before, once already"}]}},
        {"id": "amira", "scene": 4, "kind": "shot", "img": A + "CHAR_04", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Und? Erzählt! Ich habe gewartet und gezeichnet. So könnte Raum null aussehen – wenn ihr beide den Kurs macht.", "ها؟ احكوا! أنا كنت مستنية وبرسم. كده ممكن أوضة صفر تبقى شكلها – لو إنتوا الاتنين خدتوا الكورس.", "Well? Tell me! I waited and drew. This is how Room 0 could look – if you both do the course."),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "So könnte es aussehen.", "ar": "كده ممكن يبقى شكله.", "en": "This is how it could look."}]}},
        {"id": "home", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Abends legst du die Zettel vom unbekannten Absender nebeneinander. Daneben den alten Schlüssel. Eine Frage lässt dich nicht los: Kennt der Absender Ingrid Roth?", "بالليل بتحط الورق بتاع الراسل المجهول جنب بعض. وجنبهم المفتاح القديم. فيه سؤال مش سايبك: الراسل يعرف إنجريد روت؟", "In the evening you lay the notes from the unknown sender side by side. Next to them, the old key. One question won't let go of you: does the sender know Ingrid Roth?"),
        ], "fx": {"flags": {"hook_s06e02": True},
                  "learn": [{"de": "nebeneinander", "ar": "جنب بعض", "en": "side by side"}, {"de": "nicht loslassen", "ar": "مش سايبه / شاغل باله", "en": "not to let go"}],
                  "journal": {"de": "Frau Hartmann kennt die frühere Koordinatorin vom Lernkreis: Ingrid Roth. Sie haben zusammen Kurse gegeben. Lina hat den Namen auf einer alten Liste gesehen.", "ar": "فراو هارتمان تعرف المنسّقة القديمة لحلقة التعليم: إنجريد روت. كانوا بيدّوا كورسات مع بعض. ولينا شافت الاسم في قايمة قديمة.", "en": "Frau Hartmann knows the former coordinator of the learning circle: Ingrid Roth. They used to teach courses together. Lina has seen the name on an old list."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
