# BUILD YOUR GERMAN LIFE – Season 5, Episode 2 "What Does This Notice Mean?" (Was bedeutet dieser Aushang?)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s05e02/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 5 «The Paper Trail»; premise "Identify sender, purpose, deadline, action"; focus "formal
# language, modal verbs"; hook "The sender was a volunteer group". Earlier canon kept: the binder «Haus Morgen –
# Lernkreis», the agreement with one empty signature line (S04E05), the two form versions (S05E01), the boxes in the
# cellar (S04E01, S04E04), the learning corner, Amira and Lina, the unnamed sender's envelopes.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; a notice from the
# building management (cellar compartments to be tidied by 15 November, items without names will be removed); the four
# questions Who/What/By when/What to do; modal verbs (müssen, dürfen nicht, sollen, können); a formal email (seeded: an
# automatic out-of-office reply), labelling the boxes, or doing nothing; an old notice by the «Lernkreis Haus Morgen
# (ehrenamtlich)»; a note «Wir waren keine Firma. Wir waren Nachbarn.».

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S05_E02_"
EP = {
    "id": "s05e02", "season": 5, "episode": 2, "cefr": "A2.2", "minutes": 15,
    "title": {"de": "Was bedeutet dieser Aushang?", "ar": "الإعلان ده معناه إيه؟", "en": "What Does This Notice Mean?"},
    "season_title": {"de": "Die Papierspur", "ar": "أثر الورق", "en": "The Paper Trail"},
    "premise": {"de": "Einen offiziellen Aushang verstehen: Wer schreibt? Was? Bis wann? Was muss ich tun?", "ar": "تفهم إعلان رسمي: مين الكاتب؟ إيه الموضوع؟ لحد إمتى؟ ولازم أعمل إيه؟", "en": "Understanding an official notice: who writes? What? By when? What do I have to do?"},
    "focus": {"de": "Formelle Sprache, Modalverben", "ar": "اللغة الرسمية، الأفعال المساعدة (لازم، ممنوع، المفروض، ممكن)", "en": "formal language, modal verbs"},
    "next": {"id": "s05e03", "de": "Am Termin-Schalter", "ar": "عند شباك المواعيد", "en": "The Appointment Desk"},
    # used only if the player has no saved life yet (normally the life of S05E01 continues)
    "start": {"day": 84, "block": 0, "money": 62000, "energy": 62, "stress": 30, "confidence": 66, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the building management answers with an out-of-office message
    "events": [{"id": "auto_reply", "p": 0.5}],
    "focal": {"ENV_01": (50, 45)},
    "items": {
        "notice_copy": {"de": "Kopie des Aushangs der Hausverwaltung", "ar": "نسخة من إعلان إدارة البيت", "en": "Copy of the building management's notice", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "amira", "img": A + "CHAR_01", "name": "Amira Haddad", "de": "Liest den Aushang mit dir", "ar": "بتقرا الإعلان معاك", "en": "Reads the notice with you"},
        {"id": "lina", "img": A + "CHAR_04", "name": "Lina Weber", "de": "Kennt formelle Briefe", "ar": "عارفة الجوابات الرسمية", "en": "Knows formal letters"},
    ],
    "checklist": [
        {"id": "purpose", "de": "Verstehen, was der Aushang will", "ar": "تفهم الإعلان عايز إيه", "en": "Understand what the notice wants"},
        {"id": "notice", "de": "Absender, Frist und Aufgabe finden", "ar": "تلاقي الراسل، والميعاد، والمطلوب", "en": "Find sender, deadline and task"},
        {"id": "reply", "de": "Reagieren", "ar": "تتصرف", "en": "Respond"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 25, "y": 40, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "school", "x": 55, "y": 30, "de": "Sprachschule", "ar": "مدرسة اللغة", "en": "Language school"},
        {"id": "library", "x": 70, "y": 62, "de": "Bibliothek", "ar": "المكتبة", "en": "Library"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S05E02_SC01", "de": "Ein neuer Aushang", "ar": "إعلان جديد", "en": "A new notice"},
        {"id": "S05E02_SC02", "de": "Müssen oder dürfen?", "ar": "لازم ولا مسموح؟", "en": "Must or may?"},
        {"id": "S05E02_SC03", "de": "Sehr geehrte Damen und Herren", "ar": "السادة المحترمين", "en": "Dear Sir or Madam"},
        {"id": "S05E02_SC04", "de": "Was tun?", "ar": "نعمل إيه؟", "en": "What to do?"},
        {"id": "S05E02_SC05", "de": "Ein Absender von früher", "ar": "راسل من زمان", "en": "A sender from the past"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "tram", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Morgens an der Haltestelle. Die Straßenbahn kommt. Ein ganz normaler Tag – denkst du.", "الصبح عند المحطة. الترام جاي. يوم عادي خالص – ده اللي إنت فاكره.", "Morning at the stop. The tram is coming. A completely normal day – you think."),
        ], "fx": {"learn": [{"de": "die Straßenbahn, -en", "ar": "الترام", "en": "tram"}]}},
        {"id": "board", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Abends, am Eingang von Haus Morgen. Am Brett hängt ein neuer Aushang. Formell, mit Stempel.", "بالليل، عند مدخل بيت مورجن. على اللوحة إعلان جديد. رسمي، وعليه ختم.", "In the evening, at the entrance of House Morgen. A new notice hangs on the board. Formal, with a stamp."),
        ], "fx": {"learn": [{"de": "der Aushang, -¨e", "ar": "الإعلان (المتعلّق)", "en": "notice (posted)"}, {"de": "der Stempel, -", "ar": "الختم", "en": "stamp"}]}},
        {"id": "notice", "scene": 0, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "«Bekanntmachung der Hausverwaltung. Alle Mieterinnen und Mieter werden gebeten, ihre Kellerabteile bis zum 15. November aufzuräumen.»", "«إعلان من إدارة البيت. مطلوب من كل السكان إنهم يرتبوا مخازن البدروم بتاعتهم لحد ١٥ نوفمبر.»", "«Announcement from the building management. All tenants are asked to tidy their cellar compartments by 15 November.»"),
            L("N", "«Gegenstände ohne Namen müssen entfernt werden. Der Kellergang darf nicht zugestellt werden. Bei Fragen wenden Sie sich bitte an die Hausverwaltung.»", "«الحاجات اللي مافيهاش أسامي لازم تتشال. وطرقة البدروم ممنوع تتسد. لو عندكم أسئلة من فضلكم كلّموا إدارة البيت.»", "«Items without names must be removed. The cellar corridor must not be blocked. If you have questions, please contact the building management.»"),
        ], "fx": {"learn": [{"de": "die Bekanntmachung, -en", "ar": "الإعلان الرسمي", "en": "announcement"}, {"de": "werden gebeten", "ar": "مطلوب منهم", "en": "are asked"}, {"de": "sich wenden an", "ar": "يتوجّه لـ / يكلّم", "en": "to contact"}]}},
        {"id": "boxes", "scene": 0, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Du denkst an die Kisten in Raum null. Keine einzige hat einen Namen.", "بتفكر في الكراتين اللي في أوضة صفر. ولا واحدة عليها اسم.", "You think of the boxes in Room 0. Not a single one has a name."),
        ], "fx": {"stress": 2, "learn": [{"de": "kein einziger / keine einzige", "ar": "ولا واحد / ولا واحدة", "en": "not a single one"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "classroom", "scene": 1, "kind": "shot", "img": A + "ENV_02", "cam": "still", "amb": "street", "lines": [
            L("N", "Am nächsten Tag in der Sprachschule. Pause. Die Tische sind leer, nur Arbeitsblätter.", "تاني يوم في مدرسة اللغة. استراحة. الترابيزات فاضية، غير أوراق الشغل.", "The next day at the language school. Break. The tables are empty, just worksheets."),
        ], "fx": {"learn": [{"de": "das Arbeitsblatt, -¨er", "ar": "ورقة الشغل / التمارين", "en": "worksheet"}]}},
        {"id": "copy", "scene": 1, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("AMIRA", "Frau Neumann hat mir eine Kopie gegeben. Ich verstehe nur die Hälfte. Diese Sprache ist so … steif.", "فراو نويمان إدتني نسخة. أنا فاهمة النص بس. اللغة دي … ناشفة قوي.", "Frau Neumann gave me a copy. I only understand half. This language is so … stiff."),
        ], "fx": {"inv": ["+notice_copy"], "learn": [{"de": "die Hälfte", "ar": "النص", "en": "half"}, {"de": "steif", "ar": "ناشف / رسمي زيادة", "en": "stiff"}]}},
        {"id": "amiratalk", "scene": 1, "kind": "talk", "img": A + "CHAR_02", "who": "amira", "amb": "street", "lines": [
            L("AMIRA", "«Gegenstände ohne Namen müssen entfernt werden.» Heißt das: Wir müssen alles wegwerfen?", "«الحاجات اللي مافيهاش أسامي لازم تتشال.» يعني: لازم نرمي كل حاجة؟", "«Items without names must be removed.» Does that mean we have to throw everything away?"),
        ], "opts": [
            O("explain", "Nein. Sachen ohne Namen werden weggebracht. Also müssen wir Namen draufschreiben.", "Nein. Sachen ohne Namen werden weggebracht. Das heißt: Wir müssen Namen draufschreiben.",
              "لأ. الحاجات اللي من غير أسامي هتتشال. يعني لازم نكتب أسامي عليها.", "No. Things without names will be taken away. So we have to write names on them.",
              reply=[L("AMIRA", "Ah! Nicht wegwerfen – beschriften. Das ist ein großer Unterschied.", "آه! مش نرمي – نكتب عليها. ده فرق كبير.", "Ah! Not throw away – label. That's a big difference.")],
              fx={"rel": {"amira": 1}, "flags": {"explained_must": True}, "check": {"purpose": "done"},
                  "learn": [{"de": "beschriften", "ar": "يكتب عليه / يحط ليبل", "en": "to label"}, {"de": "Das heißt …", "ar": "يعني …", "en": "That means …"}]}),
            O("guess", "Ich glaube, wir dürfen nichts mehr im Keller haben.", "Ich glaube, wir dürfen gar nichts mehr im Keller haben.",
              "أعتقد إننا مش مسموحلنا يبقى عندنا أي حاجة في البدروم.", "I think we're not allowed to have anything in the cellar any more.",
              reply=[L("AMIRA", "Wirklich? Das steht da nicht, oder? Da steht «müssen», nicht «dürfen nicht».", "بجد؟ ده مش مكتوب، صح؟ المكتوب «لازم»، مش «ممنوع».", "Really? That's not what it says, is it? It says «müssen», not «dürfen nicht».")],
              fx={"stress": 2, "flags": {"guessed": True}, "check": {"purpose": "done"},
                  "learn": [{"de": "dürfen nicht", "ar": "ممنوع", "en": "must not, may not"}, {"de": "müssen", "ar": "لازم", "en": "to have to, must"}]}),
            O("ask", "Was ist der Unterschied zwischen «müssen» und «dürfen nicht»?", "Moment – was ist eigentlich der Unterschied zwischen «müssen» und «dürfen nicht»?",
              "إيه الفرق بين «müssen» و«dürfen nicht»؟", "What's the difference between «müssen» and «dürfen nicht»?",
              reply=[L("AMIRA", "«Müssen»: Du hast keine Wahl. «Dürfen nicht»: Es ist verboten. Und «sollen»: Jemand will, dass du es tust.", "«müssen»: مالكش اختيار. «dürfen nicht»: ممنوع. و«sollen»: حد عايزك تعمله.", "«Müssen»: you have no choice. «Dürfen nicht»: it's forbidden. And «sollen»: someone wants you to do it.")],
              fx={"learn": [{"de": "sollen", "ar": "المفروض", "en": "to be supposed to"}, {"de": "verboten", "ar": "ممنوع", "en": "forbidden"}]}, keep=True),
        ]},
        {"id": "library", "scene": 1, "kind": "explore", "img": A + "ENV_04", "amb": "street", "need": 3, "lines": [
            L("N", "Nach dem Kurs in der Bibliothek. Ein leeres Blatt, ein Stift, vier Fragen: Wer schreibt? Was? Bis wann? Was tun?", "بعد الكورس في المكتبة. ورقة فاضية، وقلم، وأربع أسئلة: مين الكاتب؟ إيه الموضوع؟ لحد إمتى؟ نعمل إيه؟", "After the course, in the library. An empty sheet, a pen, four questions: who writes? What? By when? What to do?"),
        ], "spots": [
            {"id": "sender", "x": 30, "y": 50, "w": 26, "h": 26, "de": "Wer schreibt?", "ar": "مين الكاتب؟", "en": "Who writes?", "insert": A + "PROP_03",
             "lines": [L("N", "Du markierst gelb: «Hausverwaltung». Der Absender. Keine Person, eine Firma.", "بتعلّم بالأصفر: «إدارة البيت». ده الراسل. مش شخص، شركة.", "You highlight in yellow: «building management». The sender. Not a person, a company.")],
             "fx": {"clues": ["k_sender"], "learn": [{"de": "der Absender, -", "ar": "الراسل", "en": "sender"}, {"de": "markieren", "ar": "يعلّم (بالقلم الفسفوري)", "en": "to highlight, mark"}]}},
            {"id": "deadline", "x": 60, "y": 52, "w": 24, "h": 24, "de": "Bis wann?", "ar": "لحد إمتى؟", "en": "By when?", "insert": A + "PROP_04",
             "lines": [L("N", "Ein gelber Klebezettel: «15. November». Die Frist. Noch zwölf Tage.", "ورقة لزق صفرا: «١٥ نوفمبر». ده الميعاد النهائي. فاضل اتناشر يوم.", "A yellow sticky note: «15 November». The deadline. Twelve days left.")],
             "fx": {"clues": ["k_deadline"], "learn": [{"de": "die Frist, -en", "ar": "الميعاد النهائي / المهلة", "en": "deadline"}, {"de": "noch zwölf Tage", "ar": "فاضل اتناشر يوم", "en": "twelve days left"}]}},
            {"id": "task", "x": 8, "y": 30, "w": 20, "h": 30, "de": "Was tun?", "ar": "نعمل إيه؟", "en": "What to do?",
             "lines": [L("N", "Zwei Aufgaben: aufräumen und beschriften. Und eine Regel: Der Gang muss frei bleiben.", "مهمتين: ترتيب وكتابة أسامي. وقاعدة واحدة: الطرقة لازم تفضل فاضية.", "Two tasks: tidy up and label. And one rule: the corridor must stay clear.")],
             "fx": {"clues": ["k_task"], "learn": [{"de": "aufräumen", "ar": "يرتّب", "en": "to tidy up"}, {"de": "frei bleiben", "ar": "يفضل فاضي", "en": "to stay clear"}]}},
            {"id": "modal", "x": 74, "y": 18, "w": 22, "h": 28, "de": "Die Modalverben", "ar": "الأفعال المساعدة", "en": "The modal verbs",
             "lines": [L("N", "Du schreibst eine kleine Liste: müssen – Pflicht. Dürfen nicht – Verbot. Sollen – Bitte von anderen. Können – Möglichkeit.", "بتكتب لستة صغيرة: müssen – واجب. dürfen nicht – ممنوع. sollen – طلب من حد تاني. können – إمكانية.", "You write a short list: müssen – obligation. Dürfen nicht – ban. Sollen – a request from others. Können – possibility.")],
             "fx": {"clues": ["k_modal"], "learn": [{"de": "die Pflicht, -en", "ar": "الواجب", "en": "obligation"}, {"de": "das Verbot, -e", "ar": "المنع", "en": "ban"}, {"de": "können", "ar": "يقدر / ممكن", "en": "can"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "cafe", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Im Café am Fenster. Lina hat Zeit. Sie schreibt oft Briefe an Ämter.", "في الكافيه عند الشباك. لينا فاضية. هي بتكتب جوابات كتير للمصالح الحكومية.", "In the café by the window. Lina has time. She often writes letters to authorities."),
        ], "fx": {"check": {"notice": "done"}, "learn": [{"de": "das Amt, -¨er", "ar": "المصلحة الحكومية", "en": "public office, authority"}]}},
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Willst du die Hausverwaltung fragen, ob das auch für Raum null gilt? Wie würdest du die Frage formulieren?", "عايز تسأل إدارة البيت إذا كان ده ينطبق كمان على أوضة صفر؟ هتصيغ السؤال إزاي؟", "Do you want to ask the building management whether this also applies to Room 0? How would you phrase the question?"),
        ], "opts": [
            O("polite", "Könnten Sie mir bitte sagen, ob das auch für Raum null gilt?", "Könnten Sie mir bitte mitteilen, ob diese Regel auch für Raum null gilt?",
              "ممكن حضرتك تقولّي لو سمحت إذا كان ده ينطبق كمان على أوضة صفر؟", "Could you please tell me whether this also applies to Room 0?",
              reply=[L("LINA", "Perfekt. «Könnten Sie bitte …» – höflich und klar.", "تمام. «ممكن حضرتك لو سمحت …» – مؤدب وواضح.", "Perfect. «Could you please …» – polite and clear.")],
              fx={"rel": {"lina": 1}, "flags": {"polite_form": True},
                  "learn": [{"de": "Könnten Sie bitte …?", "ar": "ممكن حضرتك لو سمحت …؟", "en": "Could you please …?"}, {"de": "gelten für", "ar": "ينطبق على", "en": "to apply to"}]}),
            O("direct", "Sagen Sie mir, ob das auch für Raum null gilt.", "Sagen Sie mir sofort, ob das auch für Raum null gilt.",
              "قولّي إذا كان ده ينطبق على أوضة صفر.", "Tell me whether this also applies to Room 0.",
              reply=[L("LINA", "Hm, das klingt wie ein Befehl. Schreib lieber: «Könnten Sie mir bitte sagen …»", "همم، ده باين زي الأمر. اكتب أحسن: «ممكن حضرتك تقولّي لو سمحت …»", "Hm, that sounds like an order. Better write: «Could you please tell me …»")],
              fx={"flags": {"too_direct": True},
                  "learn": [{"de": "der Befehl, -e", "ar": "الأمر", "en": "order, command"}, {"de": "höflich", "ar": "مؤدب", "en": "polite"}]}),
            O("ask", "Wie fängt man einen formellen Brief an?", "Wie fängt man eigentlich einen formellen Brief an?",
              "الجواب الرسمي بيبدأ إزاي؟", "How do you start a formal letter?",
              reply=[L("LINA", "«Sehr geehrte Damen und Herren,» – und am Ende: «Mit freundlichen Grüßen».", "«السادة المحترمين،» – وفي الآخر: «مع خالص التحية».", "«Dear Sir or Madam,» – and at the end: «Yours faithfully».")],
              fx={"learn": [{"de": "Sehr geehrte Damen und Herren", "ar": "السادة المحترمين", "en": "Dear Sir or Madam"}, {"de": "Mit freundlichen Grüßen", "ar": "مع خالص التحية", "en": "Yours faithfully / kind regards"}]}, keep=True),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ACT_01", "amb": "street", "lines": [
            L("N", "Zwölf Tage bis zur Frist. Was macht ihr mit den Kisten in Raum null?", "اتناشر يوم لحد الميعاد. هتعملوا إيه في الكراتين اللي في أوضة صفر؟", "Twelve days until the deadline. What do you do with the boxes in Room 0?"),
        ], "opts": [
            {"id": "email", "img": A + "PROP_04", "de": "Eine formelle E-Mail an die Hausverwaltung schreiben", "ar": "تكتب إيميل رسمي لإدارة البيت", "en": "Write a formal email to the building management",
             "x": {"de": "«Sehr geehrte Damen und Herren, könnten Sie uns bitte mitteilen, ob …» Sicher – aber ihr wartet auf eine Antwort.", "ar": "«السادة المحترمين، ممكن حضراتكم تبلغونا لو سمحتم إذا كان …» أضمن – بس هتستنوا رد.", "en": "«Dear Sir or Madam, could you please let us know whether …» Safe – but you wait for an answer."},
             "fx": {"rel": {"lina": 1}, "flags": {"reply_email": True}, "check": {"reply": "done"},
                    "learn": [{"de": "mitteilen", "ar": "يبلّغ", "en": "to inform, let know"}, {"de": "die E-Mail, -s", "ar": "الإيميل", "en": "email"}]}},
            {"id": "label", "img": A + "PROP_03", "de": "Alle Kisten beschriften: «Lernkreis Haus Morgen»", "ar": "تكتبوا على كل الكراتين: «حلقة التعليم – بيت مورجن»", "en": "Label all the boxes: «Learning circle House Morgen»",
             "x": {"de": "Ihr tut genau, was der Aushang verlangt. Ein Nachmittag Arbeit im Keller.", "ar": "بتعملوا بالظبط اللي الإعلان طالبه. بعد ضهر شغل في البدروم.", "en": "You do exactly what the notice asks. An afternoon's work in the cellar."},
             "fx": {"rel": {"amira": 1}, "energy": -4, "flags": {"reply_label": True}, "check": {"reply": "done"},
                    "learn": [{"de": "verlangen", "ar": "يطلب", "en": "to demand, require"}]},
             "show": {"energy": "−4"}},
            {"id": "nothing", "img": A + "ENV_05", "de": "Nichts tun – es ist ja nicht unser Keller", "ar": "مانعملش حاجة – ما هو مش بدرومنا", "en": "Do nothing – it isn't our cellar, after all",
             "x": {"de": "Keine Arbeit jetzt. Aber was passiert am 15. November mit den Kisten?", "ar": "مفيش شغل دلوقتي. بس إيه اللي هيحصل للكراتين يوم ١٥ نوفمبر؟", "en": "No work now. But what happens to the boxes on 15 November?"},
             "fx": {"rel": {"amira": -1}, "stress": 4, "flags": {"reply_nothing": True}, "check": {"reply": "done"},
                    "learn": [{"de": "passieren", "ar": "يحصل", "en": "to happen"}]},
             "show": {"stress": "+4"}},
        ]},
        {"id": "outcome", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Die Antwort kommt sofort – automatisch: «Ich bin bis zum 16. November nicht im Büro.» Nach der Frist!", "الرد جه على طول – أوتوماتيك: «أنا مش في المكتب لحد ١٦ نوفمبر.» بعد الميعاد!", "The answer comes immediately – automatically: «I am out of the office until 16 November.» After the deadline!", when={"reply_email": True, "ev": "auto_reply"}),
            L("LINA", "Dann machen wir beides: Wir beschriften die Kisten – und schicken die Mail noch an die Vertretung.", "يبقى نعمل الاتنين: نكتب على الكراتين – ونبعت الإيميل كمان للي ماسك مكانه.", "Then we do both: we label the boxes – and send the email to the deputy as well.", when={"reply_email": True, "ev": "auto_reply"}),
            L("N", "Zwei Tage später antwortet die Hausverwaltung: «Raum 0 ist kein Mieterkeller. Bitte beschriften Sie die Kisten trotzdem.»", "بعد يومين إدارة البيت بترد: «أوضة 0 مش مخزن سكان. بس من فضلكم اكتبوا على الكراتين برضه.»", "Two days later the building management answers: «Room 0 is not a tenant's cellar. Please label the boxes anyway.»", when={"reply_email": True, "nev": "auto_reply"}),
            L("N", "Ein Nachmittag im Keller. Amira schreibt in schöner Schrift auf jede Kiste: «Lernkreis Haus Morgen – bitte nicht entfernen».", "بعد ضهر في البدروم. أميرة بتكتب بخط حلو على كل كرتونة: «حلقة التعليم – بيت مورجن – من فضلك ماتشيلهاش».", "An afternoon in the cellar. Amira writes in beautiful handwriting on every box: «Learning circle House Morgen – please do not remove».", when={"reply_label": True}),
            L("N", "Eine Woche später: Frau Neumann hat die Kisten selbst beschriftet. «Ich konnte nicht schlafen», sagt sie. Amira sagt nichts.", "بعد أسبوع: فراو نويمان كتبت على الكراتين بنفسها. «ماقدرتش أنام»، بتقول. أميرة مابتقولش حاجة.", "A week later: Frau Neumann has labelled the boxes herself. «I couldn't sleep», she says. Amira says nothing.", when={"reply_nothing": True}),
        ], "fx_if": [
            {"when": {"reply_email": True, "ev": "auto_reply"}, "fx": {"stress": 3, "flags": {"got_auto_reply": True},
                                                                     "journal": {"de": "Automatische Antwort: «nicht im Büro bis 16. November» – nach der Frist. Bei Fristen nicht nur warten: selbst handeln und an die Vertretung schreiben.", "ar": "رد أوتوماتيك: «مش في المكتب لحد ١٦ نوفمبر» – بعد الميعاد. مع المواعيد النهائية ماتستناش بس: اتصرّف بنفسك واكتب للي ماسك مكانه.", "en": "Automatic reply: «out of the office until 16 November» – after the deadline. With deadlines, don't just wait: act yourself and write to the deputy."}}},
            {"when": {"reply_email": True, "nev": "auto_reply"}, "fx": {"flags": {"got_answer": True}}},
            {"when": {"reply_nothing": True}, "fx": {"rel": {"neumann": -1}}},
        ], "fx": {"flags": {"boxes_labelled": True}, "learn": [{"de": "die Vertretung, -en", "ar": "اللي ماسك المكان مؤقتًا", "en": "deputy, stand-in"}, {"de": "automatisch", "ar": "أوتوماتيك", "en": "automatic(ally)"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "oldnotice", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Ordner vom Archiv findet Amira einen alten Aushang. Gleiche Form, gleicher Ton. Sie markiert den Absender.", "في ملف الأرشيف أميرة بتلاقي إعلان قديم. نفس الشكل، ونفس الأسلوب. بتعلّم على الراسل.", "In the binder from the archive Amira finds an old notice. Same form, same tone. She highlights the sender."),
            L("AMIRA", "«Ab 1. September finden in Raum 0 Lernabende statt. Alle dürfen kommen.» Absender: «Lernkreis Haus Morgen – ehrenamtlich».", "«من ١ سبتمبر هيبقى فيه سهرات تعليم في أوضة 0. الكل مسموحله ييجي.» الراسل: «حلقة التعليم بيت مورجن – تطوعي».", "«From 1 September, learning evenings will take place in Room 0. Everyone may come.» Sender: «Learning circle House Morgen – voluntary»."),
        ], "fx": {"clues": ["sender_volunteers"], "learn": [{"de": "stattfinden", "ar": "يتعمل / يحصل", "en": "to take place"}, {"de": "ehrenamtlich", "ar": "تطوعي", "en": "voluntary"}]}},
        {"id": "explain", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Ehrenamtlich – also keine Firma, kein Amt. Eine Gruppe von Nachbarn. Darum fehlt vielleicht ein Stempel. Und eine Unterschrift.", "تطوعي – يعني لا شركة ولا مصلحة حكومية. مجموعة جيران. علشان كده يمكن مفيش ختم. ومفيش إمضا.", "Voluntary – so no company, no authority. A group of neighbours. Maybe that's why a stamp is missing. And a signature."),
        ], "fx": {"rel": {"lina": 1}, "learn": [{"de": "darum", "ar": "علشان كده", "en": "that's why"}]}},
        {"id": "mailbox", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Abends im Treppenhaus. In deinem Briefkasten steckt ein schlichter Umschlag. Darin ein Zettel mit dem runden Zeichen.", "بالليل على السلم. في صندوق بريدك ظرف بسيط. جواه ورقة عليها العلامة المدوّرة.", "In the evening in the stairwell. A plain envelope sticks out of your letterbox. Inside, a note with the round sign."),
            L("N", "«Wir waren keine Firma. Wir waren Nachbarn.»", "«إحنا ماكناش شركة. كنا جيران.»", "«We weren't a company. We were neighbours.»"),
        ], "fx": {"flags": {"hook_s05e02": True},
                  "learn": [{"de": "schlicht", "ar": "بسيط", "en": "plain, simple"}, {"de": "der Nachbar, -n", "ar": "الجار", "en": "neighbour"}],
                  "journal": {"de": "Aushang der Hausverwaltung: Kellerabteile bis 15. November aufräumen, Kisten ohne Namen werden entfernt. Ein alter Aushang im Ordner: Absender «Lernkreis Haus Morgen – ehrenamtlich». Neuer Zettel: «Wir waren keine Firma. Wir waren Nachbarn.»", "ar": "إعلان إدارة البيت: ترتيب مخازن البدروم لحد ١٥ نوفمبر، والكراتين اللي من غير أسامي هتتشال. وإعلان قديم في الملف: الراسل «حلقة التعليم بيت مورجن – تطوعي». ورقة جديدة: «إحنا ماكناش شركة. كنا جيران.»", "en": "Building management notice: tidy cellar compartments by 15 November, boxes without names will be removed. An old notice in the binder: sender «Learning circle House Morgen – voluntary». New note: «We weren't a company. We were neighbours.»"}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
