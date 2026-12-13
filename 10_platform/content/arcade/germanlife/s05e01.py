# BUILD YOUR GERMAN LIFE – Season 5, Episode 1 "The Form with Two Dates" (Das Formular mit zwei Daten) – season opener
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s05e01/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 5 «The Paper Trail» (two dates on a form, a notice, appointment questions, copies, the missing
# signature; finale: two groups misunderstood one sentence); premise "Compare two fictional form versions"; focus "dates,
# fields, careful reading"; hook "The dates are draft and planned opening". Earlier canon kept: the binder «Haus Morgen –
# Lernkreis» and the agreement on Room 0 with one empty signature line (S04E05), Frau Neumann, Lina, the learning corner,
# the unnamed sender's envelopes with the round tag.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the two form versions
# («Entwurf» with one date, «Eröffnung geplant» with another, both without a year); «Daten» as the plural of «Datum»; the
# player's own helper registration for the learning corner with a date field in the German order (seeded: the office
# closes early on the pencil route); an envelope note «Der Entwurf war fertig. Die Eröffnung nicht.».

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S05_E01_"
EP = {
    "id": "s05e01", "season": 5, "episode": 1, "cefr": "A2.2", "minutes": 15,
    "title": {"de": "Das Formular mit zwei Daten", "ar": "الاستمارة اللي فيها تاريخين", "en": "The Form with Two Dates"},
    "season_title": {"de": "Die Papierspur", "ar": "أثر الورق", "en": "The Paper Trail"},
    "premise": {"de": "Zwei Versionen eines Formulars vergleichen – Feld für Feld.", "ar": "تقارن نسختين من نفس الاستمارة – خانة خانة.", "en": "Comparing two versions of a form – field by field."},
    "focus": {"de": "Daten, Formularfelder, genau lesen", "ar": "التواريخ، خانات الاستمارة، القراية بتركيز", "en": "dates, form fields, careful reading"},
    "next": {"id": "s05e02", "de": "Was bedeutet dieser Aushang?", "ar": "الإعلان ده معناه إيه؟", "en": "What Does This Notice Mean?"},
    # used only if the player has no saved life yet (normally the life of S04E05 continues)
    "start": {"day": 80, "block": 0, "money": 62000, "energy": 62, "stress": 30, "confidence": 66, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the office closes early
    "events": [{"id": "office_closed", "p": 0.5}],
    "focal": {"ENV_04": (50, 55)},
    "items": {
        "helper_form": {"de": "Anmeldung als Helfer in der Lernecke", "ar": "استمارة التسجيل كمساعد في ركن المذاكرة", "en": "Helper registration for the learning corner", "img": A + "PROP_01"},
        "sender_note2": {"de": "Zettel: «Der Entwurf war fertig. Die Eröffnung nicht.»", "ar": "ورقة: «المسودة كانت جاهزة. الافتتاح لأ.»", "en": "Note: «The draft was finished. The opening wasn't.»", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_04", "name": "Lina Weber", "de": "Liest die Formulare mit dir", "ar": "بتقرا الاستمارات معاك", "en": "Reads the forms with you"},
        {"id": "neumann", "img": A + "CHAR_02", "name": "Frau Neumann", "de": "Hilft im Büro des Zentrums", "ar": "بتساعد في مكتب المركز", "en": "Helps in the centre's office"},
    ],
    "checklist": [
        {"id": "plan", "de": "Mit Lina die Formulare anschauen", "ar": "تبص على الاستمارات مع لينا", "en": "Look at the forms with Lina"},
        {"id": "compare", "de": "Die zwei Daten verstehen", "ar": "تفهم التاريخين", "en": "Understand the two dates"},
        {"id": "form", "de": "Das eigene Formular ausfüllen", "ar": "تملا الاستمارة بتاعتك", "en": "Fill in your own form"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 30, "y": 40, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "centre", "x": 62, "y": 48, "de": "Gemeinschaftszentrum", "ar": "مركز الحي", "en": "Community centre"},
        {"id": "river", "x": 50, "y": 78, "de": "Fluss", "ar": "النهر", "en": "River"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S05E01_SC01", "de": "Zwei Blätter", "ar": "ورقتين", "en": "Two sheets"},
        {"id": "S05E01_SC02", "de": "Feld für Feld", "ar": "خانة خانة", "en": "Field by field"},
        {"id": "S05E01_SC03", "de": "Welches Datum?", "ar": "أنهي تاريخ؟", "en": "Which date?"},
        {"id": "S05E01_SC04", "de": "Dein Formular", "ar": "استمارتك", "en": "Your form"},
        {"id": "S05E01_SC05", "de": "Entwurf und Eröffnung", "ar": "المسودة والافتتاح", "en": "Draft and opening"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "building", "scene": 0, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Haus Morgen am Abend. Hinter vielen Fenstern brennt Licht. Auf deinem Tisch: eine Kopie der Vereinbarung über Raum null – mit einer leeren Linie.", "بيت مورجن بالليل. النور منوّر ورا شبابيك كتير. وعلى ترابيزتك: نسخة من اتفاقية أوضة صفر – بخط فاضي.", "House Morgen in the evening. Light behind many windows. On your table: a copy of the agreement on Room 0 – with one empty line."),
        ], "fx": {"learn": [{"de": "die Kopie, -n", "ar": "النسخة", "en": "copy"}, {"de": "die Linie, -n", "ar": "الخط / السطر", "en": "line"}]}},
        {"id": "corridor", "scene": 0, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("N", "Im Flur: Unter der Tür des Gemeinschaftsraums ein schmaler Streifen Licht. Dienstag – die Lernecke ist noch offen.", "في الطرقة: تحت باب أوضة السكان خط نور رفيع. التلات – ركن المذاكرة لسه فاتح.", "In the corridor: a thin strip of light under the door of the common room. Tuesday – the learning corner is still open."),
        ], "fx": {"learn": [{"de": "der Flur, -e", "ar": "الطرقة", "en": "corridor, hallway"}, {"de": "schmal", "ar": "رفيع / ضيق", "en": "narrow"}]}},
        {"id": "entrance", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Am nächsten Morgen, im Eingang. Lina wartet schon, den Ordner aus dem Archiv unter dem Arm.", "تاني يوم الصبح، عند المدخل. لينا مستنية، وملف الأرشيف تحت دراعها.", "The next morning, in the entrance. Lina is already waiting, the binder from the archive under her arm."),
        ], "fx": {"learn": [{"de": "der Eingang, -¨e", "ar": "المدخل", "en": "entrance"}, {"de": "unter dem Arm", "ar": "تحت الدراع", "en": "under one's arm"}]}},
        {"id": "linatalk", "scene": 0, "kind": "talk", "img": A + "CHAR_03", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Im Ordner sind zwei Formulare für Raum null. Fast gleich – aber mit verschiedenen Daten. Hilfst du mir?", "في الملف استمارتين لأوضة صفر. تقريبًا زي بعض – بس بتواريخ مختلفة. تساعدني؟", "In the binder there are two forms for Room 0. Almost the same – but with different dates. Will you help me?"),
        ], "opts": [
            O("careful", "Klar. Lass uns Feld für Feld vergleichen.", "Klar. Lass uns die beiden ganz genau vergleichen – Feld für Feld.",
              "أكيد. يلا نقارن خانة خانة.", "Sure. Let's compare field by field.",
              reply=[L("LINA", "Genau so. Langsam und genau.", "بالظبط كده. بالراحة وبتركيز.", "Exactly. Slowly and carefully.")],
              fx={"rel": {"lina": 1}, "flags": {"field_by_field": True}, "check": {"plan": "done"},
                  "learn": [{"de": "vergleichen", "ar": "يقارن", "en": "to compare"}, {"de": "das Feld, -er", "ar": "الخانة", "en": "field (on a form)"}]}),
            O("quick", "Zeig mal – ich schaue schnell drüber.", "Zeig mal her – ich schaue schnell mal drüber.",
              "وريني – هبص بسرعة.", "Let me see – I'll have a quick look.",
              reply=[L("LINA", "Schnell? Bei Formularen steckt der Fehler oft im Kleingedruckten.", "بسرعة؟ في الاستمارات الغلطة غالبًا بتبقى في الكلام الصغير.", "Quickly? With forms the mistake is often in the small print.")],
              fx={"flags": {"quick_look": True}, "check": {"plan": "done"},
                  "learn": [{"de": "drüberschauen", "ar": "يبص بسرعة", "en": "to have a quick look"}, {"de": "das Kleingedruckte", "ar": "الكلام المكتوب صغير", "en": "the small print"}]}),
            O("ask", "«Daten» – meinst du Informationen oder Termine?", "Moment: «Daten» – meinst du Informationen oder Termine?",
              "«Daten» – قصدك معلومات ولا تواريخ؟", "«Daten» – do you mean information or dates?",
              reply=[L("LINA", "Hier: Termine. Ein Datum, zwei Daten. Verwirrend, ich weiß.", "هنا: تواريخ. Datum واحد، Daten اتنين. ملخبطة، عارفة.", "Here: dates. One «Datum», two «Daten». Confusing, I know.")],
              fx={"learn": [{"de": "das Datum, die Daten", "ar": "التاريخ، التواريخ", "en": "date, dates"}, {"de": "die Daten (Pl.)", "ar": "البيانات (برضه)", "en": "data (also)"}]}, keep=True),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "desk", "scene": 1, "kind": "explore", "img": A + "ENV_04", "amb": "street", "need": 3, "lines": [
            L("N", "Am Schreibtisch im Zentrum. Zwei Formulare nebeneinander, eine Lesebrille, ein Bleistift. Was ist gleich, was ist anders?", "على المكتب في المركز. استمارتين جنب بعض، ونضارة قراية، وقلم رصاص. إيه اللي زي بعض، وإيه المختلف؟", "At the desk in the centre. Two forms side by side, reading glasses, a pencil. What's the same, what's different?"),
        ], "spots": [
            {"id": "left", "x": 12, "y": 28, "w": 34, "h": 50, "de": "Das linke Formular", "ar": "الاستمارة الشمال", "en": "The left form", "insert": A + "PROP_01",
             "lines": [L("N", "Oben: «Antrag auf Nutzung von Raum 0 – ENTWURF». Datum: 3. März. Kein Jahr.", "فوق: «طلب استخدام أوضة 0 – مسودة». التاريخ: ٣ مارس. من غير سنة.", "At the top: «Application to use Room 0 – DRAFT». Date: 3 March. No year.")],
             "fx": {"clues": ["date_draft"], "learn": [{"de": "der Antrag, -¨e", "ar": "الطلب", "en": "application"}, {"de": "der Entwurf, -¨e", "ar": "المسودة", "en": "draft"}]}},
            {"id": "right", "x": 52, "y": 28, "w": 34, "h": 50, "de": "Das rechte Formular", "ar": "الاستمارة اليمين", "en": "The right form", "insert": A + "PROP_04",
             "lines": [L("N", "Fast der gleiche Text. Aber unten ein neues Feld: «Eröffnung geplant am: 1. September». Wieder kein Jahr.", "تقريبًا نفس الكلام. بس تحت فيه خانة جديدة: «الافتتاح مخطط يوم: ١ سبتمبر». وبرضه من غير سنة.", "Almost the same text. But at the bottom there's a new field: «Opening planned for: 1 September». Again no year.")],
             "fx": {"clues": ["date_opening"], "learn": [{"de": "die Eröffnung, -en", "ar": "الافتتاح", "en": "opening"}, {"de": "geplant", "ar": "متخطط له", "en": "planned"}]}},
            {"id": "grid", "x": 70, "y": 66, "w": 24, "h": 26, "de": "Das Kalenderblatt", "ar": "ورقة النتيجة", "en": "The calendar sheet", "insert": A + "PROP_03",
             "lines": [L("N", "Lina zählt auf einem Blatt mit Kästchen: März, April, Mai … bis September. Sechs Monate dazwischen.", "لينا بتعدّ على ورقة مربعات: مارس، أبريل، مايو … لحد سبتمبر. ستة شهور في النص.", "Lina counts on a sheet of squares: March, April, May … to September. Six months in between.")],
             "fx": {"clues": ["k_grid"], "learn": [{"de": "dazwischen", "ar": "في النص / بينهم", "en": "in between"}, {"de": "der Monat, -e", "ar": "الشهر", "en": "month"}]}},
            {"id": "pencil", "x": 40, "y": 76, "w": 22, "h": 16, "de": "Der Bleistift", "ar": "القلم الرصاص", "en": "The pencil",
             "lines": [L("N", "Am Rand, ganz klein, mit Bleistift: «Bitte prüfen». Wer hat das geschrieben?", "على الطرف، صغير خالص، بالقلم الرصاص: «من فضلك راجع». مين كتب ده؟", "In the margin, very small, in pencil: «Please check». Who wrote that?")],
             "fx": {"clues": ["k_pencil"], "learn": [{"de": "prüfen", "ar": "يراجع / يفحص", "en": "to check"}, {"de": "der Rand, -¨er", "ar": "الطرف / الهامش", "en": "margin, edge"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "office", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "still", "amb": "street", "lines": [
            L("N", "Frau Neumann hilft heute im Büro. Sie zeigt auf zwei Stühle am Fenster: «Setzen Sie sich. Was haben Sie gefunden?»", "فراو نويمان بتساعد النهارده في المكتب. بتشاور على كرسيين جنب الشباك: «اتفضلوا اقعدوا. لقيتوا إيه؟»", "Frau Neumann is helping in the office today. She points to two chairs by the window: «Sit down. What have you found?»"),
        ], "fx": {"check": {"compare": "done"}, "learn": [{"de": "Setzen Sie sich.", "ar": "اتفضل اقعد.", "en": "Sit down."}]}},
        {"id": "neumanntalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "neumann", "amb": "street", "lines": [
            L("NEUMANN", "Zwei Daten. Welches ist denn nun das richtige?", "تاريخين. أنهي واحد فيهم الصح بقى؟", "Two dates. So which is the right one?"),
        ], "opts": [
            O("both", "Beide: Das erste ist das Datum vom Entwurf, das zweite die geplante Eröffnung.", "Beide stimmen: Das erste ist das Datum vom Entwurf, das zweite ist die geplante Eröffnung.",
              "الاتنين: الأول تاريخ المسودة، والتاني الافتتاح المتخطط له.", "Both: the first is the date of the draft, the second the planned opening.",
              reply=[L("NEUMANN", "Sehr genau gelesen. Zwei Daten, zwei Bedeutungen.", "قريتها بتركيز جامد. تاريخين، ومعنيين.", "Very carefully read. Two dates, two meanings.")],
              fx={"rel": {"neumann": 1}, "confidence": 2, "flags": {"read_both": True},
                  "learn": [{"de": "die Bedeutung, -en", "ar": "المعنى", "en": "meaning"}, {"de": "das erste … das zweite …", "ar": "الأول … التاني …", "en": "the first … the second …"}]}),
            O("first", "Das erste – es steht ganz oben.", "Ich glaube, das erste. Es steht ja ganz oben.",
              "الأول – مكتوب فوق خالص.", "The first – it's right at the top.",
              reply=[L("NEUMANN", "Hm. Aber unten steht «geplant». Ein Plan ist kein Fehler – er ist etwas anderes.", "همم. بس تحت مكتوب «متخطط». الخطة مش غلطة – دي حاجة تانية.", "Hm. But at the bottom it says «planned». A plan isn't a mistake – it's something else.")],
              fx={"flags": {"read_first": True},
                  "learn": [{"de": "ganz oben", "ar": "فوق خالص", "en": "right at the top"}, {"de": "etwas anderes", "ar": "حاجة تانية", "en": "something else"}]}),
            O("ask", "Was genau bedeutet «Entwurf»?", "Entschuldigung – was genau bedeutet hier «Entwurf»?",
              "«Entwurf» معناها إيه بالظبط؟", "What exactly does «Entwurf» mean?",
              reply=[L("NEUMANN", "Eine erste Version. Noch nicht fertig, noch nicht unterschrieben.", "أول نسخة. لسه مش جاهزة، ولسه ماتمضتش.", "A first version. Not finished yet, not signed yet.")],
              fx={"learn": [{"de": "die Version, -en", "ar": "النسخة / الإصدار", "en": "version"}, {"de": "noch nicht", "ar": "لسه مش", "en": "not yet"}]}, keep=True),
        ]},
        {"id": "handover", "scene": 2, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("NEUMANN", "Und weil Sie schon da sind: Für die Lernecke brauchen wir Helfer. Hier ist das Anmeldeformular.", "وبما إنكم هنا: محتاجين مساعدين لركن المذاكرة. دي استمارة التسجيل.", "And since you're here: we need helpers for the learning corner. Here's the registration form."),
            L("N", "Sie reicht Lina ein Blatt für dich. Name, Adresse, Geburtsdatum – und «Beginn»: Tag und Monat, mit Punkten.", "بتدّي لينا ورقة عشانك. الاسم، والعنوان، وتاريخ الميلاد – و«البداية (يوم.شهر.)».", "She hands Lina a sheet for you. Name, address, date of birth – and «Start (DD.MM.)»."),
        ], "fx": {"inv": ["+helper_form"], "learn": [{"de": "das Anmeldeformular, -e", "ar": "استمارة التسجيل", "en": "registration form"}, {"de": "das Geburtsdatum", "ar": "تاريخ الميلاد", "en": "date of birth"}, {"de": "TT.MM.", "ar": "يوم.شهر.", "en": "DD.MM."}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_02", "amb": "street", "lines": [
            L("N", "Du möchtest am ersten Oktober anfangen. Was schreibst du ins Feld «Beginn»?", "إنت عايز تبدأ أول أكتوبر. هتكتب إيه في خانة «البداية (يوم.شهر.)»؟", "You'd like to start on the first of October. What do you write in the field «Start (DD.MM.)»?"),
        ], "opts": [
            {"id": "german", "img": A + "PROP_03", "de": "«01.10.» – Tag zuerst, dann Monat, mit Punkten", "ar": "«01.10.» – اليوم الأول، بعدين الشهر، بنُقط", "en": "«01.10.» – day first, then month, with full stops",
             "x": {"de": "Genau wie im Feld verlangt: TT.MM. Frau Neumann nimmt das Formular sofort an.", "ar": "زي المطلوب في الخانة بالظبط: يوم.شهر. فراو نويمان بتستلم الاستمارة على طول.", "en": "Exactly as the field asks: DD.MM. Frau Neumann accepts the form straight away."},
             "fx": {"confidence": 2, "flags": {"form_correct": True}, "check": {"form": "done"},
                    "learn": [{"de": "der erste Oktober", "ar": "أول أكتوبر", "en": "the first of October"}, {"de": "Tag, Monat, Jahr", "ar": "يوم، شهر، سنة", "en": "day, month, year"}]},
             "show": {"confidence": "+2"}},
            {"id": "home", "img": A + "PROP_01", "de": "«10/01» – so, wie du es kennst", "ar": "«10/01» – زي ما إنت متعود", "en": "«10/01» – the way you know it",
             "x": {"de": "Schnell geschrieben. Aber passt das zum Feld?", "ar": "اتكتبت بسرعة. بس هي مناسبة للخانة؟", "en": "Quickly written. But does it fit the field?"},
             "fx": {"stress": 2, "flags": {"form_wrong": True}, "check": {"form": "done"},
                    "learn": [{"de": "das Format, -e", "ar": "الشكل / الصيغة", "en": "format"}]},
             "show": {"stress": "+2"}},
            {"id": "pencil", "img": A + "PROP_04", "de": "Erst mit Bleistift – dann im Büro nachfragen", "ar": "الأول بالقلم الرصاص – وبعدين تسأل في المكتب", "en": "In pencil first – then ask at the office",
             "x": {"de": "Vorsichtig: Du fragst, bevor du mit Kuli schreibst. Das kostet etwas Zeit.", "ar": "بحرص: بتسأل قبل ما تكتب بالجاف. ده بياخد شوية وقت.", "en": "Careful: you ask before you write in pen. That takes a bit of time."},
             "fx": {"confidence": 1, "flags": {"form_pencil": True}, "check": {"form": "done"},
                    "learn": [{"de": "nachfragen", "ar": "يسأل تاني / يستفسر", "en": "to ask, check"}, {"de": "der Kuli, -s", "ar": "القلم الجاف", "en": "ballpoint pen"}]}},
        ]},
        {"id": "result", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Frau Neumann liest: «01.10. – sehr gut. Willkommen im Team!»", "فراو نويمان بتقرا: «01.10. – كويس جدًا. أهلًا بيك في الفريق!»", "Frau Neumann reads: «01.10. – very good. Welcome to the team!»", when={"form_correct": True}),
            L("N", "Frau Neumann liest: «10/01 … der zehnte Januar?» Du erklärst. Sie lacht: «Bei uns: erst der Tag, dann der Monat.» Du schreibst es neu.", "فراو نويمان بتقرا: «10/01 … عشرة يناير؟» بتشرح. بتضحك: «عندنا: اليوم الأول، بعدين الشهر.» بتكتبها من جديد.", "Frau Neumann reads: «10/01 … the tenth of January?» You explain. She laughs: «Here it's the day first, then the month.» You write it again.", when={"form_wrong": True}),
            L("N", "Du gehst zum Büro, um zu fragen. Auf der Tür: «Heute ab 12 Uhr geschlossen.» Du gibst das Formular morgen ab.", "بتروح المكتب عشان تسأل. على الباب: «النهارده مقفول من الساعة ١٢.» هتسلّم الاستمارة بكرة.", "You go to the office to ask. On the door: «Closed today from 12 noon.» You'll hand in the form tomorrow.", when={"form_pencil": True, "ev": "office_closed"}),
            L("N", "Im Büro sagt Frau Neumann: «Tag, Punkt, Monat, Punkt. Genau so.» Jetzt schreibst du mit Kuli: 01.10.", "في المكتب فراو نويمان بتقول: «يوم، نقطة، شهر، نقطة. كده بالظبط.» دلوقتي بتكتب بالجاف: 01.10.", "In the office Frau Neumann says: «Day, full stop, month, full stop. Exactly.» Now you write in pen: 01.10.", when={"form_pencil": True, "nev": "office_closed"}),
            L("N", "Lina liest daneben noch einmal beide Formulare, den Finger auf jeder Zeile.", "لينا جنبك بتقرا الاستمارتين تاني، وصباعها على كل سطر.", "Next to you Lina reads both forms once more, her finger on every line."),
        ], "fx_if": [
            {"when": {"form_wrong": True}, "fx": {"flags": {"form_rewritten": True},
                                                 "journal": {"de": "Datum im Formular: erst der Tag, dann der Monat – 01.10. ist der erste Oktober, nicht der zehnte Januar.", "ar": "التاريخ في الاستمارة: اليوم الأول، بعدين الشهر – 01.10. يعني أول أكتوبر، مش عشرة يناير.", "en": "Date on a form: day first, then month – 01.10. is the first of October, not the tenth of January."}}},
            {"when": {"form_pencil": True, "ev": "office_closed"}, "fx": {"stress": 2, "flags": {"form_late": True},
                                                                        "journal": {"de": "Das Büro war ab 12 Uhr geschlossen. Öffnungszeiten vorher prüfen! Das Formular gebe ich morgen ab.", "ar": "المكتب كان مقفول من الساعة ١٢. لازم أشوف مواعيد الفتح قبلها! هسلّم الاستمارة بكرة.", "en": "The office was closed from 12 noon. Check opening hours first! I'll hand in the form tomorrow."}}},
        ], "fx": {"learn": [{"de": "abgeben", "ar": "يسلّم", "en": "to hand in"}, {"de": "geschlossen", "ar": "مقفول", "en": "closed"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "both", "scene": 4, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Schau: Am 3. März war der Antrag ein Entwurf. Die Eröffnung war für den 1. September geplant. Aber in welchem Jahr?", "بص: يوم ٣ مارس الطلب كان مسودة. والافتتاح كان متخطط له يوم ١ سبتمبر. بس في أنهي سنة؟", "Look: on 3 March the application was a draft. The opening was planned for 1 September. But in which year?"),
            L("NEUMANN", "Meine Mutter hat mir von einer Eröffnung erzählt. Im September. Aber dann … gab es keine Feier. Ich weiß nicht, warum.", "أمي حكتلي عن افتتاح. في سبتمبر. بس بعدين … ماحصلش احتفال. مش عارفة ليه.", "My mother told me about an opening. In September. But then … there was no celebration. I don't know why."),
        ], "fx": {"rel": {"neumann": 1}, "clues": ["draft_and_opening"], "learn": [{"de": "in welchem Jahr?", "ar": "في أنهي سنة؟", "en": "in which year?"}, {"de": "die Feier, -n", "ar": "الاحتفال", "en": "celebration"}]}},
        {"id": "door", "scene": 4, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Zurück in Haus Morgen. Der lange Kellergang, Morgenlicht vom Fenster. Am Ende: die Tür von Raum null. Eröffnet – oder nie?", "رجوع لبيت مورجن. طرقة البدروم الطويلة، ونور الصبح من الشباك. وفي الآخر: باب أوضة صفر. اتفتحت – ولا عمرها؟", "Back in House Morgen. The long cellar corridor, morning light from the window. At the end: the door of Room 0. Opened – or never?"),
        ], "fx": {"learn": [{"de": "eröffnen", "ar": "يفتتح", "en": "to open (officially)"}]}},
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Auf deinem Schreibtisch: ein brauner Umschlag ohne Namen, daneben ein Schlüsselschild. Darin ein Zettel, zwei Sätze.", "على مكتبك: ظرف بني من غير اسم، وجنبه تاج مفتاح. جواه ورقة، فيها جملتين.", "On your desk: a brown envelope with no name, a key tag next to it. Inside, a note, two sentences."),
            L("N", "«Der Entwurf war fertig. Die Eröffnung nicht.»", "«المسودة كانت جاهزة. الافتتاح لأ.»", "«The draft was finished. The opening wasn't.»"),
        ], "fx": {"inv": ["+sender_note2"], "flags": {"hook_s05e01": True},
                  "learn": [{"de": "fertig", "ar": "جاهز / خلصان", "en": "finished, ready"}],
                  "journal": {"de": "Zwei Formulare für Raum 0: der Entwurf vom 3. März und die geplante Eröffnung am 1. September – ohne Jahr. Neuer Zettel: «Der Entwurf war fertig. Die Eröffnung nicht.»", "ar": "استمارتين لأوضة 0: المسودة بتاعة ٣ مارس والافتتاح المتخطط له يوم ١ سبتمبر – من غير سنة. ورقة جديدة: «المسودة كانت جاهزة. الافتتاح لأ.»", "en": "Two forms for Room 0: the draft of 3 March and the opening planned for 1 September – no year. New note: «The draft was finished. The opening wasn't.»"}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_03"},
    ],
}
