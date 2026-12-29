# BUILD YOUR GERMAN LIFE – Season 6, Episode 3 "The Cost of a Shortcut" (Der Preis einer Abkürzung)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s06e03/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 6 «A Future You Can Build», premise "Evaluate an unreliable opportunity"; focus "conditions,
# risk language"; season hook "A vague promise repeats old wording". Earlier canon kept: the course «Gruppen leiten» and
# its six months (S06E01–E02), the old sentence «Der Lernkreis übernimmt die Verantwortung für den Raum.» (S05E05),
# Jonas, Amira, Lina, Herr Becker, the notes of the unknown sender.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; a glossy flyer for a
# «Schnell-Zertifikat Gruppenleitung» in two weekends, «garantiert anerkannt», from a pop-up office; a 50-euro deposit;
# the contract sentence «Wir übernehmen die Verantwortung für Ihre Anerkennung.»; Jonas wanting to finish something for
# once; the 14-day right of withdrawal as the way back; the pop-up office (seeded: empty the next evening, or still
# open); Lina pinning an envelope for the unknown sender on the noticeboard.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S06_E03_"
EP = {
    "id": "s06e03", "season": 6, "episode": 3, "cefr": "B1.1", "minutes": 15,
    "title": {"de": "Der Preis einer Abkürzung", "ar": "تمن الطريق المختصر", "en": "The Price of a Shortcut"},
    "season_title": {"de": "Eine Zukunft, die du bauen kannst", "ar": "مستقبل تقدر تبنيه", "en": "A Future You Can Build"},
    "premise": {"de": "Ein Angebot klingt zu gut. Prüfe es, bevor du zahlst.", "ar": "عرض شكله حلو زيادة عن اللزوم. افحصه قبل ما تدفع.", "en": "An offer sounds too good. Check it before you pay."},
    "focus": {"de": "Bedingungen und Risiken ausdrücken", "ar": "التعبير عن الشروط والمخاطر", "en": "conditions, risk language"},
    "next": {"id": "s06e04", "de": "Ein Plan B", "ar": "خطة بديلة", "en": "A Plan B"},
    # used only if the player has no saved life yet (normally the life of S06E02 continues)
    "start": {"day": 114, "block": 0, "money": 64000, "energy": 62, "stress": 32, "confidence": 72, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note", "document_folder", "sender_note3", "course_letter", "reference"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the pop-up office is empty the next evening
    "events": [{"id": "office_gone", "p": 0.5}],
    "focal": {"ENV_02": (50, 55)},
    "items": {
        "flyer": {"de": "Flyer: «Schnell-Zertifikat – garantiert anerkannt»", "ar": "فلاير: «شهادة سريعة – معترف بيها أكيد»", "en": "Flyer: «Fast certificate – guaranteed recognised»", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "jonas", "img": A + "CHAR_01", "name": "Jonas Richter", "de": "Hat den Flyer gefunden", "ar": "هو اللي لقى الفلاير", "en": "Found the flyer"},
        {"id": "amira", "img": A + "CHAR_02", "name": "Amira Haddad", "de": "Glaubt dem Flyer nicht", "ar": "مش مصدّقة الفلاير", "en": "Doesn't believe the flyer"},
        {"id": "becker", "img": A + "CHAR_04", "name": "Herr Becker", "de": "Kennt solche Angebote", "ar": "عارف العروض دي", "en": "Knows offers like this"},
        {"id": "lina", "img": A + "CHAR_03", "name": "Lina Weber", "de": "Liest das Kleingedruckte", "ar": "بتقرا الكلام الصغير", "en": "Reads the small print"},
    ],
    "checklist": [
        {"id": "facts", "de": "Das Angebot ansehen", "ar": "تبص على العرض", "en": "Look at the offer"},
        {"id": "jonas", "de": "Mit Jonas sprechen", "ar": "تتكلم مع يوناس", "en": "Talk to Jonas"},
        {"id": "check", "de": "Den Vertrag prüfen", "ar": "تفحص العقد", "en": "Check the contract"},
        {"id": "decide", "de": "Entscheiden", "ar": "تقرر", "en": "Decide"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "cafe", "x": 24, "y": 38, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"},
        {"id": "popup", "x": 64, "y": 30, "de": "Glasbüro am Markt", "ar": "المكتب الإزاز عند السوق", "en": "Glass office by the market"},
        {"id": "house", "x": 46, "y": 72, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S06E03_SC01", "de": "Regen und ein Flyer", "ar": "مطر وفلاير", "en": "Rain and a flyer"},
        {"id": "S06E03_SC02", "de": "Zu schön, um wahr zu sein?", "ar": "أحلى من إنه يكون حقيقي؟", "en": "Too good to be true?"},
        {"id": "S06E03_SC03", "de": "Jonas will es schnell", "ar": "يوناس عايزها بسرعة", "en": "Jonas wants it fast"},
        {"id": "S06E03_SC04", "de": "Das Kleingedruckte", "ar": "الكلام الصغير", "en": "The small print"},
        {"id": "S06E03_SC05", "de": "Ein bekannter Satz", "ar": "جملة نعرفها", "en": "A familiar sentence"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "rain", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Regen am Fenster. Die Lichter der Stadt verschwimmen. Der Kurs beginnt erst in einem Monat – und dauert sechs Monate. Das ist lang.", "مطر على الشباك. أنوار المدينة متغبّشة. الكورس هيبدأ بعد شهر – ومدته ست شهور. ده وقت طويل.", "Rain on the window. The city lights blur. The course only starts in a month – and lasts six months. That's a long time."),
        ], "fx": {"learn": [{"de": "verschwimmen", "ar": "يتغبّش / يبقى مش واضح", "en": "to blur"}, {"de": "erst in einem Monat", "ar": "مش قبل شهر", "en": "not until a month from now"}]}},
        {"id": "posters", "scene": 0, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("JONAS", "Schau mal, was an der Plakatwand hing! Ich habe dir einen mitgebracht. Wir treffen uns im Café, ja?", "بص كده إيه اللي كان متعلق على لوحة الإعلانات! جبتلك واحد. نتقابل في الكافيه، ماشي؟", "Look what was hanging on the poster board! I brought you one. Let's meet at the café, yes?"),
        ], "fx": {"learn": [{"de": "die Plakatwand, -¨e", "ar": "لوحة الإعلانات (في الشارع)", "en": "poster board"}, {"de": "mitbringen", "ar": "يجيب معاه", "en": "to bring along"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "table", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Im Café am Fluss liegt der Flyer zwischen euren Tassen. Glänzend, bunt, laut. Sieh ihn dir genau an.", "في كافيه النهر الفلاير محطوط بين الكوبايات. لامع، ملوّن، وصوته عالي. بص عليه كويس.", "At the café by the river the flyer lies between your cups. Glossy, colourful, loud. Take a close look at it."),
        ], "spots": [
            {"id": "flyer", "x": 40, "y": 52, "w": 28, "h": 30, "de": "Der Flyer", "ar": "الفلاير", "en": "The flyer", "insert": A + "PROP_01",
             "lines": [L("N", "«Schnell-Zertifikat Gruppenleitung. Zwei Wochenenden statt sechs Monate. Garantiert anerkannt!» Wer das anerkennt, steht nicht da.", "«شهادة سريعة في قيادة المجموعات. أسبوعين آخر الأسبوع بدل ست شهور. معترف بيها أكيد!» مين اللي بيعترف بيها، مش مكتوب.", "«Fast certificate in group leadership. Two weekends instead of six months. Guaranteed recognised!» Who recognises it isn't stated.")],
             "fx": {"clues": ["no_recogniser"], "check": {"facts": "done"}, "inv": ["+flyer"], "learn": [{"de": "garantiert", "ar": "مضمون / أكيد", "en": "guaranteed"}, {"de": "statt", "ar": "بدل", "en": "instead of"}]}},
            {"id": "phone", "x": 70, "y": 64, "w": 20, "h": 24, "de": "Jonas' Handy", "ar": "موبايل يوناس", "en": "Jonas's phone", "insert": A + "PROP_04",
             "lines": [L("N", "Die Webseite auf Jonas' Handy: nur eine Telefonnummer, keine Adresse. Zwanzig Bewertungen, alle vom selben Tag.", "الموقع على موبايل يوناس: رقم تليفون بس، ومفيش عنوان. عشرين تقييم، كلهم من نفس اليوم.", "The website on Jonas's phone: only a phone number, no address. Twenty reviews, all from the same day.")],
             "fx": {"clues": ["same_day_reviews"], "learn": [{"de": "die Bewertung, -en", "ar": "التقييم", "en": "review, rating"}, {"de": "vom selben Tag", "ar": "من نفس اليوم", "en": "from the same day"}]}},
            {"id": "price", "x": 18, "y": 70, "w": 22, "h": 20, "de": "Der Preis", "ar": "السعر", "en": "The price",
             "lines": [L("N", "Unten, ganz klein: «Nur heute 290 statt 390 Euro. Anzahlung 50 Euro, sofort.»", "تحت، صغير خالص: «النهارده بس ٢٩٠ بدل ٣٩٠ يورو. مقدّم ٥٠ يورو، حالًا.»", "At the bottom, very small: «Today only 290 instead of 390 euros. Deposit 50 euros, immediately.»")],
             "fx": {"clues": ["pressure_today"], "learn": [{"de": "die Anzahlung, -en", "ar": "المقدّم / العربون", "en": "deposit"}, {"de": "nur heute", "ar": "النهارده بس", "en": "today only"}]}},
            {"id": "window", "x": 76, "y": 20, "w": 20, "h": 26, "de": "Das Fenster", "ar": "الشباك", "en": "The window",
             "lines": [L("N", "Draußen regnet es noch. Gegenüber, am Markt, leuchtet ein neues Büro aus Glas.", "برّه لسه بتمطر. قصاد، عند السوق، فيه مكتب إزاز جديد منوّر.", "Outside it's still raining. Opposite, by the market, a new glass office is lit up.")],
             "fx": {"learn": [{"de": "gegenüber", "ar": "قصاد", "en": "opposite"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Zwei Wochenenden! Wenn wir uns heute anmelden, kostet es nur 290. Dann habt ihr das Zertifikat, bevor der andere Kurs überhaupt anfängt.", "أسبوعين آخر الأسبوع بس! لو سجلنا النهارده، هيبقى بـ٢٩٠ بس. وساعتها تبقى الشهادة معاكم قبل ما الكورس التاني حتى يبدأ.", "Two weekends! If we sign up today, it only costs 290. Then you'll have the certificate before the other course even starts."),
        ], "opts": [
            O("condition", "Und wenn das Zertifikat nicht anerkannt wird?", "Und was passiert, wenn die Hausverwaltung das Zertifikat nicht anerkennt?",
              "وافرض الشهادة متعترفش بيها؟", "And what if the certificate isn't recognised?",
              reply=[L("JONAS", "Dann … hm. Das steht da nicht. Aber «garantiert» heißt doch sicher, oder?", "يبقى … امم. ده مش مكتوب. بس «مضمون» يعني أكيد، مش كده؟", "Then … hm. It doesn't say. But «guaranteed» means safe, doesn't it?")],
              fx={"flags": {"asked_condition": True}, "check": {"jonas": "done"},
                  "learn": [{"de": "Was passiert, wenn …?", "ar": "إيه اللي يحصل لو …؟", "en": "What happens if …?"}, {"de": "anerkennen", "ar": "يعترف بـ", "en": "to recognise"}]}),
            O("tempted", "Klingt super. Wenn es stimmt, sparen wir viel Zeit.", "Klingt super. Wenn das stimmt, sparen wir sehr viel Zeit.",
              "شكله حلو. لو الكلام ده صح، هنوفّر وقت كتير.", "Sounds great. If it's true, we'll save a lot of time.",
              reply=[L("JONAS", "Genau! Ich wusste, du verstehst mich.", "بالظبط! كنت عارف إنك هتفهمني.", "Exactly! I knew you'd understand me.")],
              fx={"rel": {"jonas": 1}, "flags": {"tempted": True}, "check": {"jonas": "done"},
                  "learn": [{"de": "Wenn es stimmt, …", "ar": "لو الكلام صح، …", "en": "If it's true, …"}, {"de": "Zeit sparen", "ar": "يوفّر وقت", "en": "to save time"}]}),
            O("why", "Warum ist dir das so wichtig?", "Warum ist dir das eigentlich so wichtig, Jonas?",
              "ليه الموضوع ده مهم ليك أوي كده؟", "Why does this matter so much to you?",
              reply=[L("JONAS", "Weil ich auch mal etwas fertig machen will. Ich habe drei Bands angefangen und nie ein Album. Ich wollte mitmachen – beim Raum.", "علشان أنا كمان عايز أخلّص حاجة مرة. بدأت تلات فرق ومعملتش ولا ألبوم. كنت عايز أشارك – في الأوضة.", "Because I want to finish something for once. I've started three bands and never made an album. I wanted to be part of it – the room.")],
              fx={"rel": {"jonas": 2}, "flags": {"jonas_why": True}, "check": {"jonas": "done"},
                  "learn": [{"de": "etwas fertig machen", "ar": "يخلّص حاجة", "en": "to finish something"}, {"de": "mitmachen", "ar": "يشارك", "en": "to take part"}]}),
            O("ask", "Was bedeutet «Abkürzung»?", "Kurze Frage: Was bedeutet eigentlich «Abkürzung»?",
              "يعني إيه «Abkürzung»؟", "What does «Abkürzung» mean?",
              reply=[L("JONAS", "Ein kürzerer Weg. Durch den Park statt um den Park herum. Manchmal auch ein Wort, das kürzer ist: «z. B.» für «zum Beispiel».", "طريق أقصر. من جوه الجنينة بدل ما تلف حواليها. وساعات كمان كلمة مختصرة: «z. B.» يعني «مثلًا».", "A shorter way. Through the park instead of around it. Sometimes also a shorter word: «z. B.» for «zum Beispiel».")],
              fx={"learn": [{"de": "die Abkürzung, -en", "ar": "الطريق المختصر / الاختصار", "en": "shortcut; abbreviation"}]}, keep=True),
        ]},
        {"id": "amira", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("AMIRA", "Garantiert? Wer garantiert das? Ein Flyer kann gar nichts garantieren. Nur ein Mensch mit einem Namen.", "مضمون؟ مين اللي ضامنه؟ الفلاير مايقدرش يضمن أي حاجة. بس بني آدم ليه اسم.", "Guaranteed? Who guarantees it? A flyer can't guarantee anything. Only a person with a name."),
        ], "fx": {"learn": [{"de": "Wer garantiert das?", "ar": "مين ضامن ده؟", "en": "Who guarantees that?"}]}},
        {"id": "amira2", "scene": 2, "kind": "shot", "img": A + "CHAR_02", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Falls ihr hingeht: Nehmt nichts mit, was ihr nicht verlieren könnt. Kein Geld, keine Unterschrift.", "لو رحتوا: متاخدوش معاكم حاجة متقدروش تخسروها. لا فلوس، ولا إمضا.", "If you go: don't take anything you can't afford to lose. No money, no signature."),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "falls", "ar": "لو / في حالة", "en": "in case, if"}, {"de": "verlieren", "ar": "يخسر / يضيّع", "en": "to lose"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "office", "scene": 3, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Ihr geht trotzdem hin, nur zum Schauen. Das Glasbüro am Markt: neu, glänzend, leer. Auf dem Tisch liegen Verträge. Eine Stimme am Telefon: «Gleich da!»", "رحتوا برضه، بس تتفرجوا. المكتب الإزاز عند السوق: جديد، لامع، وفاضي. على الترابيزة عقود. صوت في التليفون: «جاي حالًا!»", "You go anyway, just to look. The glass office by the market: new, shiny, empty. Contracts lie on the table. A voice on the phone: «Right there!»"),
        ], "fx": {"learn": [{"de": "trotzdem", "ar": "برضه / مع ذلك", "en": "anyway, nevertheless"}, {"de": "nur zum Schauen", "ar": "بس نتفرج", "en": "just to look"}]}},
        {"id": "contract", "scene": 3, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Du liest den Vertrag. Oben ein großer Satz: «Wir übernehmen die Verantwortung für Ihre Anerkennung.» Unten, klein: «Die Anzahlung wird nicht erstattet.»", "بتقرا العقد. فوق جملة كبيرة: «إحنا بنتحمّل المسؤولية عن الاعتراف بشهادتك.» وتحت، صغير: «المقدّم مش بيرجع.»", "You read the contract. At the top, a big sentence: «We take responsibility for your recognition.» At the bottom, small: «The deposit will not be refunded.»"),
        ], "fx": {"clues": ["no_refund"], "check": {"check": "done"}, "learn": [{"de": "erstatten", "ar": "يرجّع (الفلوس)", "en": "to refund"}, {"de": "das Kleingedruckte", "ar": "الكلام الصغير (الشروط)", "en": "the small print"}]}},
        {"id": "laptop", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Abends zu Hause suchst du am Laptop nach dem Anbieter. Kein Impressum, keine Adresse, kein Name. Nur ein Satz: «Vertrauen Sie uns.»", "بالليل في البيت بتدوّر على اللابتوب على الشركة. مفيش بيانات، ولا عنوان، ولا اسم. جملة واحدة بس: «ثق فينا.»", "In the evening at home you search for the provider on your laptop. No legal notice, no address, no name. Just one sentence: «Trust us.»"),
        ], "fx": {"clues": ["no_imprint"], "learn": [{"de": "der Anbieter, -", "ar": "مقدّم الخدمة / الشركة", "en": "provider"}, {"de": "das Impressum", "ar": "بيانات صاحب الموقع (قانونيًا)", "en": "legal notice (site imprint)"}]}},
        {"id": "becker", "scene": 3, "kind": "shot", "img": A + "CHAR_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Du rufst Herrn Becker an. Er klingt ernst.", "بتتصل بهير بيكر. صوته جد.", "You call Herr Becker. He sounds serious."),
            L("BECKER", "Zwei Fragen. Wer erkennt das Zertifikat an – schriftlich, mit Namen? Und was passiert, wenn der Kurs ausfällt? Ohne Antworten würde ich nicht zahlen.", "سؤالين. مين بيعترف بالشهادة – كتابةً، وبالاسم؟ وإيه اللي يحصل لو الكورس اتلغى؟ من غير إجابات أنا مكنتش هدفع.", "Two questions. Who recognises the certificate – in writing, by name? And what happens if the course is cancelled? Without answers I wouldn't pay."),
        ], "fx": {"rel": {"becker": 1}, "learn": [{"de": "ausfallen", "ar": "يتلغي", "en": "to be cancelled"}, {"de": "Ich würde nicht zahlen.", "ar": "أنا مكنتش هدفع.", "en": "I wouldn't pay."}]}},
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ACT_03", "amb": "street", "lines": [
            L("N", "Jonas schaut dich an. Der Stift liegt neben dem Vertrag. Was machst du?", "يوناس بيبصلك. القلم جنب العقد. هتعمل إيه؟", "Jonas looks at you. The pen lies next to the contract. What do you do?"),
        ], "opts": [
            {"id": "ask", "img": A + "PROP_04", "de": "Erst schriftlich fragen: Wer erkennt das an?", "ar": "تسأل الأول كتابةً: مين بيعترف بيها؟", "en": "First ask in writing: who recognises it?",
             "x": {"de": "Kein Geld, keine Unterschrift – erst eine Antwort mit Namen. Vielleicht ist der Preis morgen weg.", "ar": "لا فلوس ولا إمضا – الأول إجابة فيها اسم. يمكن السعر يروح بكرة.", "en": "No money, no signature – first an answer with a name. Maybe the price is gone tomorrow."},
             "fx": {"stress": 1, "flags": {"shortcut_asked": True}, "check": {"decide": "done"},
                    "learn": [{"de": "schriftlich nachfragen", "ar": "يسأل كتابةً", "en": "to ask in writing"}]},
             "show": {"stress": "+1"}},
            {"id": "deposit", "img": A + "PROP_01", "de": "Die Anzahlung zahlen – 50 Euro", "ar": "تدفع المقدّم – ٥٠ يورو", "en": "Pay the deposit – 50 euros",
             "x": {"de": "Der Platz ist sicher – wenn alles stimmt. Wenn nicht, ist das Geld vielleicht weg.", "ar": "المكان مضمون – لو كل حاجة صح. ولو لأ، يمكن الفلوس تروح.", "en": "The place is safe – if everything is true. If not, the money may be gone."},
             "fx": {"money": -5000, "rel": {"jonas": 1}, "flags": {"paid_deposit": True}, "check": {"decide": "done"},
                    "learn": [{"de": "Das Risiko ist hoch.", "ar": "المخاطرة عالية.", "en": "The risk is high."}]},
             "show": {"money": "50,00"}},
            {"id": "decline", "img": A + "ENV_02", "de": "Nein danke – beim echten Kurs bleiben", "ar": "لا شكرًا – تفضل في الكورس الحقيقي", "en": "No thanks – stay with the real course",
             "x": {"de": "Langsamer, aber sicher. Jonas wird enttäuscht sein.", "ar": "أبطأ، بس مضمون. يوناس هيزعل.", "en": "Slower, but safe. Jonas will be disappointed."},
             "fx": {"confidence": 1, "rel": {"amira": 1, "jonas": -1}, "flags": {"shortcut_declined": True}, "check": {"decide": "done"},
                    "learn": [{"de": "langsamer, aber sicher", "ar": "أبطأ بس مضمون", "en": "slower but safe"}, {"de": "enttäuscht", "ar": "زعلان / خايب أمله", "en": "disappointed"}]},
             "show": {"confidence": "+1"}},
        ]},
        {"id": "empty", "scene": 3, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Am nächsten Abend: Das Glasbüro ist leer. Die Stühle sind gestapelt, das Telefon ist aus.", "تاني يوم بالليل: المكتب الإزاز فاضي. الكراسي متستّفة فوق بعض، والتليفون مقفول.", "The next evening: the glass office is empty. The chairs are stacked, the phone is off.", when={"ev": "office_gone"}),
            L("N", "Am nächsten Abend ist das Glasbüro noch offen. Aber niemand kann sagen, wer das Zertifikat anerkennt.", "تاني يوم بالليل المكتب الإزاز لسه فاتح. بس محدش يقدر يقول مين بيعترف بالشهادة.", "The next evening the glass office is still open. But nobody can say who recognises the certificate.", when={"nev": "office_gone"}),
            L("N", "Deine fünfzig Euro sind weg. Herr Becker hilft dir, eine Beschwerde an die Verbraucherzentrale zu schreiben.", "الخمسين يورو بتوعك راحوا. هير بيكر بيساعدك تكتب شكوى لجهاز حماية المستهلك.", "Your fifty euros are gone. Herr Becker helps you write a complaint to the consumer advice centre.", when={"paid_deposit": True, "ev": "office_gone"}),
            L("N", "Herr Becker zeigt dir ein Wort: Widerruf. Innerhalb von vierzehn Tagen kannst du den Vertrag widerrufen. Eine Woche später ist das Geld wieder da.", "هير بيكر بيوريك كلمة: Widerruf. خلال أربعتاشر يوم تقدر ترجع في العقد. وبعد أسبوع الفلوس بترجع.", "Herr Becker shows you a word: Widerruf, withdrawal. Within fourteen days you can withdraw from the contract. A week later the money is back.", when={"paid_deposit": True, "nev": "office_gone"}),
            L("N", "Auf deine E-Mail kommt keine Antwort. Das ist auch eine Antwort.", "الإيميل بتاعك مجالوش رد. وده برضه رد.", "No reply comes to your email. That's an answer too.", when={"shortcut_asked": True}),
            L("JONAS", "Okay. Ihr hattet recht. Aber ich will trotzdem mitmachen – auf dem langen Weg.", "ماشي. كان عندكم حق. بس أنا برضه عايز أشارك – في الطريق الطويل.", "Okay. You were right. But I still want to be part of it – the long way."),
        ], "fx_if": [
            {"when": {"paid_deposit": True, "ev": "office_gone"}, "fx": {"stress": 3, "flags": {"deposit_lost": True},
                                                                       "journal": {"de": "Die Anzahlung von 50 Euro ist weg. Beschwerde an die Verbraucherzentrale geschrieben. Nächstes Mal: erst fragen, wer das anerkennt.", "ar": "المقدّم – ٥٠ يورو – راح. كتبت شكوى لجهاز حماية المستهلك. المرة الجاية: أسأل الأول مين بيعترف بيها.", "en": "The 50-euro deposit is gone. Wrote a complaint to the consumer advice centre. Next time: first ask who recognises it."}}},
            {"when": {"paid_deposit": True, "nev": "office_gone"}, "fx": {"money": 5000, "flags": {"deposit_back": True}}},
        ], "fx": {"rel": {"jonas": 1}, "learn": [{"de": "der Widerruf", "ar": "الرجوع في العقد (خلال مدة)", "en": "withdrawal (from a contract)"}, {"de": "Ihr hattet recht.", "ar": "كان عندكم حق.", "en": "You were right."}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "kitchen", "scene": 4, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Abends am Küchentisch. Lina liest den Vertrag noch einmal – langsam, Satz für Satz. Dann runzelt sie die Stirn.", "بالليل على ترابيزة المطبخ. لينا بتقرا العقد تاني – على مهلها، جملة جملة. وبعدين بتكشّر.", "In the evening at the kitchen table. Lina reads the contract again – slowly, sentence by sentence. Then she frowns."),
        ], "fx": {"learn": [{"de": "die Stirn runzeln", "ar": "يكشّر / يقطّب حواجبه", "en": "to frown"}]}},
        {"id": "lina", "scene": 4, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("LINA", "«Wir übernehmen die Verantwortung.» Den Satz kenne ich. Genau so stand es in der alten Vereinbarung. Große Wörter – und niemand sagt, was sie bedeuten.", "«إحنا بنتحمّل المسؤولية.» الجملة دي أنا عارفاها. كانت مكتوبة بالظبط كده في الاتفاقية القديمة. كلام كبير – ومحدش بيقول معناه إيه.", "«We take responsibility.» I know that sentence. It said exactly that in the old agreement. Big words – and nobody says what they mean."),
        ], "fx": {"rel": {"lina": 1}, "clues": ["old_wording"], "learn": [{"de": "Genau so stand es da.", "ar": "كانت مكتوبة كده بالظبط.", "en": "That's exactly what it said."}]}},
        {"id": "board", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("N", "Später im Flur von Haus Morgen. An der Pinnwand: drei leere Zettel – und ein Umschlag, den Lina gerade aufhängt.", "بعدين في طرقة بيت مورجن. على لوحة الإعلانات: تلات ورقات فاضيين – وظرف لينا لسه بتعلّقه.", "Later in the corridor of House Morgen. On the noticeboard: three blank notes – and an envelope that Lina is just pinning up."),
        ], "fx": {"learn": [{"de": "aufhängen", "ar": "يعلّق", "en": "to hang up, pin up"}]}},
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Für den Absender, falls er das liest: «Wir wollen keine großen Wörter mehr. Wir wollen mit dir sprechen.»", "للراسل، لو قراها: «مش عايزين كلام كبير تاني. عايزين نتكلم معاك.»", "For the sender, in case they read this: «We don't want big words any more. We want to talk to you.»"),
            L("N", "Neben dem Umschlag hängt ein kleines Schlüsselschild. Leer. Wie eine Einladung.", "جنب الظرف متعلق تاج مفتاح صغير. فاضي. زي دعوة.", "Next to the envelope hangs a small key tag. Blank. Like an invitation."),
        ], "fx": {"flags": {"hook_s06e03": True, "sender_invited": True},
                  "learn": [{"de": "falls er das liest", "ar": "لو قرا ده", "en": "in case he reads this"}],
                  "journal": {"de": "Der Vertrag vom Glasbüro: «Wir übernehmen die Verantwortung für Ihre Anerkennung.» Dieselben großen Wörter wie in der alten Vereinbarung – ohne zu sagen, was sie bedeuten. Lina hat eine Nachricht für den Absender an die Pinnwand gehängt.", "ar": "عقد المكتب الإزاز: «إحنا بنتحمّل المسؤولية عن الاعتراف بشهادتك.» نفس الكلام الكبير اللي في الاتفاقية القديمة – من غير ما يقول معناه إيه. لينا علّقت رسالة للراسل على لوحة الإعلانات.", "en": "The glass office's contract: «We take responsibility for your recognition.» The same big words as in the old agreement – without saying what they mean. Lina pinned a message for the sender on the noticeboard."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_03"},
    ],
}
