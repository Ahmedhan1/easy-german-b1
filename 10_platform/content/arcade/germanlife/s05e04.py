# BUILD YOUR GERMAN LIFE – Season 5, Episode 4 "A Copy, Not the Original" (Eine Kopie, nicht das Original)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s05e04/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 5 «The Paper Trail»; premise "Organize copies and protect personal information"; focus
# "document names, sequencing"; hook "A copy references a missing attachment". Earlier canon kept: the agreement on Room 0
# (S04E05), the need for a contact person, a helper list and a signature (S05E03), the open handover note, Frau Neumann's
# mother and the old house rules (S04E04), Jonas, Herr Becker.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; copying at the
# library; original vs copy vs certified copy; a page with the player's address left in the copier; the order of the
# documents (cover sheet, agreement, house rules, helper list); data protection for the parents' phone numbers; three
# ways to deliver the helper list (seeded: a chat photo gets forwarded); «Anlage 2: Mitgliederliste des Lernkreises»
# named on Frau Neumann's mother's copy but missing in the binder.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S05_E04_"
EP = {
    "id": "s05e04", "season": 5, "episode": 4, "cefr": "A2.2", "minutes": 15,
    "title": {"de": "Eine Kopie, nicht das Original", "ar": "نسخة، مش الأصل", "en": "A Copy, Not the Original"},
    "season_title": {"de": "Die Papierspur", "ar": "أثر الورق", "en": "The Paper Trail"},
    "premise": {"de": "Unterlagen kopieren, ordnen – und persönliche Daten schützen.", "ar": "تصوّر الورق، وترتبه – وتحمي البيانات الشخصية.", "en": "Copying and ordering documents – and protecting personal data."},
    "focus": {"de": "Namen von Dokumenten, Reihenfolge", "ar": "أسامي المستندات، الترتيب", "en": "document names, sequencing"},
    "next": {"id": "s05e05", "de": "Die fehlende Unterschrift", "ar": "الإمضا الناقص", "en": "The Missing Signature"},
    # used only if the player has no saved life yet (normally the life of S05E03 continues)
    "start": {"day": 95, "block": 0, "money": 62000, "energy": 62, "stress": 30, "confidence": 68, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation", "house_rules", "agreement", "helper_form", "sender_note2", "notice_copy", "appointment_card", "handover_note"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): a photo in the chat gets forwarded
    "events": [{"id": "forwarded", "p": 0.5}],
    "focal": {"ENV_04": (50, 55)},
    "items": {
        "document_folder": {"de": "Mappe für Herrn Becker (Kopien)", "ar": "ملف لهير بيكر (نسخ)", "en": "Folder for Herr Becker (copies)", "img": A + "PROP_02"},
    },
    "people": [
        {"id": "jonas", "img": A + "CHAR_01", "name": "Jonas Richter", "de": "Macht die Kopien", "ar": "بيصوّر الورق", "en": "Makes the copies"},
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Ordnet die Mappen", "ar": "بترتّب الملفات", "en": "Sorts the folders"},
    ],
    "checklist": [
        {"id": "original", "de": "Original oder Kopie klären", "ar": "تحدد الأصل ولا النسخة", "en": "Settle original or copy"},
        {"id": "data", "de": "Persönliche Daten schützen", "ar": "تحمي البيانات الشخصية", "en": "Protect personal data"},
        {"id": "deliver", "de": "Die Unterlagen abgeben", "ar": "تسلّم الورق", "en": "Hand in the documents"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "library", "x": 30, "y": 40, "de": "Bibliothek (Kopierer)", "ar": "المكتبة (ماكينة التصوير)", "en": "Library (copier)"},
        {"id": "house", "x": 60, "y": 35, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "centre", "x": 68, "y": 70, "de": "Gemeinschaftszentrum", "ar": "مركز الحي", "en": "Community centre"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S05E04_SC01", "de": "Am Kopierer", "ar": "عند ماكينة التصوير", "en": "At the copier"},
        {"id": "S05E04_SC02", "de": "Die richtige Reihenfolge", "ar": "الترتيب الصح", "en": "The right order"},
        {"id": "S05E04_SC03", "de": "Wessen Daten?", "ar": "بيانات مين؟", "en": "Whose data?"},
        {"id": "S05E04_SC04", "de": "Wie abgeben?", "ar": "نسلّم إزاي؟", "en": "How to hand it in?"},
        {"id": "S05E04_SC05", "de": "Anlage 2", "ar": "المرفق ٢", "en": "Attachment 2"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "copier", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Ein grünes Licht wandert unter dem Deckel. Der Kopierer summt. Seite für Seite.", "نور أخضر بيمشي تحت الغطا. ماكينة التصوير بتزن. صفحة ورا صفحة.", "A green light moves under the lid. The copier hums. Page by page."),
        ], "fx": {"learn": [{"de": "der Kopierer, -", "ar": "ماكينة التصوير", "en": "copier"}, {"de": "Seite für Seite", "ar": "صفحة ورا صفحة", "en": "page by page"}]}},
        {"id": "library", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Die Kopierecke in der Bibliothek. Herr Becker braucht eine Mappe: die Vereinbarung, die Hausordnung, die Helferliste.", "ركن التصوير في المكتبة. هير بيكر محتاج ملف: الاتفاقية، ولايحة البيت، وقايمة المساعدين.", "The copy corner in the library. Herr Becker needs a folder: the agreement, the house rules, the helper list."),
        ], "fx": {"learn": [{"de": "kopieren", "ar": "يصوّر (ورق)", "en": "to copy"}, {"de": "die Mappe, -n", "ar": "الملف / الحافظة", "en": "folder"}]}},
        {"id": "jonascopy", "scene": 0, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("JONAS", "Ich mache die Kopien. Zehn Cent pro Seite – das geht.", "أنا هصوّر. عشرة سنت للصفحة – ماشي.", "I'll make the copies. Ten cents a page – that's fine."),
        ], "fx": {"learn": [{"de": "pro Seite", "ar": "للصفحة", "en": "per page"}]}},
        {"id": "jonastalk", "scene": 0, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Herr Becker will die Vereinbarung. Soll ich ihm einfach das Original geben? Das ist doch am besten, oder?", "هير بيكر عايز الاتفاقية. أدّيله الأصل وخلاص؟ ده الأحسن، صح؟", "Herr Becker wants the agreement. Shall I just give him the original? That's best, isn't it?"),
        ], "opts": [
            O("copy", "Nein – gib ihm eine Kopie. Das Original bleibt bei uns.", "Nein, lieber nicht. Gib ihm eine Kopie – das Original bleibt bei uns im Ordner.",
              "لأ – إدّيله نسخة. الأصل يفضل معانا.", "No – give him a copy. The original stays with us.",
              reply=[L("JONAS", "Stimmt. Wenn das Original weg ist, haben wir nichts mehr.", "صح. لو الأصل ضاع، مش هيفضل معانا حاجة.", "True. If the original is gone, we have nothing left.")],
              fx={"rel": {"jonas": 1}, "flags": {"kept_original": True}, "check": {"original": "done"},
                  "learn": [{"de": "das Original, -e", "ar": "الأصل", "en": "original"}, {"de": "bei uns bleiben", "ar": "يفضل معانا", "en": "to stay with us"}]}),
            O("original", "Ja, das Original ist am besten.", "Ja, ich glaube, das Original ist am besten.",
              "أيوه، الأصل أحسن حاجة.", "Yes, the original is best.",
              reply=[L("JONAS", "Okay … aber Frau Neumann sagt immer: «Originale gibt man nicht aus der Hand.»", "ماشي … بس فراو نويمان دايمًا بتقول: «الأصل ما بيطلعش من إيدك.»", "Okay … but Frau Neumann always says: «You don't let originals out of your hands.»")],
              fx={"flags": {"gave_original": True}, "check": {"original": "done"},
                  "learn": [{"de": "aus der Hand geben", "ar": "يسلّم (حاجة من إيده)", "en": "to let out of one's hands"}]}),
            O("ask", "Was ist eine beglaubigte Kopie?", "Was ist eigentlich der Unterschied zwischen einer Kopie und einer beglaubigten Kopie?",
              "يعني إيه نسخة معتمدة؟", "What is a certified copy?",
              reply=[L("JONAS", "Eine beglaubigte Kopie hat einen Stempel vom Amt: «Stimmt mit dem Original überein.» Für Herrn Becker reicht eine normale.", "النسخة المعتمدة عليها ختم من المصلحة: «مطابقة للأصل.» لهير بيكر نسخة عادية كفاية.", "A certified copy has a stamp from an office: «Matches the original.» A normal one is enough for Herr Becker.")],
              fx={"learn": [{"de": "die beglaubigte Kopie", "ar": "النسخة المعتمدة", "en": "certified copy"}, {"de": "übereinstimmen mit", "ar": "يطابق", "en": "to match"}]}, keep=True),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "table", "scene": 1, "kind": "explore", "img": A + "ENV_04", "amb": "street", "need": 3, "lines": [
            L("N", "Ein langer Tisch, die Kopien liegen bereit. Was kommt zuerst, was danach? Und ist alles da?", "ترابيزة طويلة، والنسخ جاهزة. إيه اللي ييجي الأول، وإيه بعده؟ وكل حاجة موجودة؟", "A long table, the copies are ready. What comes first, what next? And is everything there?"),
        ], "spots": [
            {"id": "cover", "x": 8, "y": 40, "w": 24, "h": 36, "de": "Das Deckblatt", "ar": "صفحة الغلاف", "en": "The cover sheet", "insert": A + "PROP_02",
             "lines": [L("N", "Zuerst ein Deckblatt mit Trennblättern: 1. Vereinbarung, 2. Hausordnung, 3. Helferliste. Dann findet Herr Becker alles schnell.", "الأول صفحة غلاف وفواصل: ١. الاتفاقية، ٢. لايحة البيت، ٣. قايمة المساعدين. كده هير بيكر هيلاقي كل حاجة بسرعة.", "First a cover sheet with dividers: 1. agreement, 2. house rules, 3. helper list. Then Herr Becker finds everything quickly.")],
             "fx": {"clues": ["k_cover"], "learn": [{"de": "das Deckblatt, -¨er", "ar": "صفحة الغلاف", "en": "cover sheet"}, {"de": "das Trennblatt, -¨er", "ar": "الفاصل", "en": "divider"}, {"de": "zuerst … dann … danach", "ar": "الأول … بعدين … بعد كده", "en": "first … then … after that"}]}},
            {"id": "list", "x": 36, "y": 44, "w": 24, "h": 32, "de": "Die Helferliste", "ar": "قايمة المساعدين", "en": "The helper list", "insert": A + "PROP_01",
             "lines": [L("N", "Namen, Adressen, Telefonnummern. Auch von Eltern der Kinder. Das sind private Daten.", "أسامي، وعناوين، وأرقام تليفونات. وكمان لأهالي العيال. دي بيانات خاصة.", "Names, addresses, phone numbers. Parents of the children too. That's private data.")],
             "fx": {"clues": ["k_list"], "learn": [{"de": "die Telefonnummer, -n", "ar": "رقم التليفون", "en": "phone number"}, {"de": "privat", "ar": "خاص", "en": "private"}]}},
            {"id": "clip", "x": 64, "y": 50, "w": 20, "h": 24, "de": "Die Büroklammer", "ar": "المشبك", "en": "The paper clip", "insert": A + "PROP_04",
             "lines": [L("N", "Kopien mit Büroklammer, nicht tackern. Dann kann man sie leicht wieder kopieren.", "النسخ بالمشبك، من غير دبّاسة. كده سهل تتصوّر تاني.", "Copies with a paper clip, no stapling. Then they can easily be copied again.")],
             "fx": {"clues": ["k_clip"], "learn": [{"de": "die Büroklammer, -n", "ar": "المشبك", "en": "paper clip"}, {"de": "tackern", "ar": "يدبّس", "en": "to staple"}]}},
            {"id": "tray", "x": 84, "y": 30, "w": 14, "h": 40, "de": "Der Kopierer", "ar": "ماكينة التصوير", "en": "The copier",
             "lines": [L("N", "Unter dem Deckel liegt noch ein Blatt – dein Anmeldeformular, mit deiner Adresse und deinem Geburtsdatum. Fast vergessen!", "تحت الغطا لسه فيه ورقة – استمارة التسجيل بتاعتك، بعنوانك وتاريخ ميلادك. كنت هتنساها!", "There's still a sheet under the lid – your registration form, with your address and date of birth. Almost forgotten!")],
             "fx": {"clues": ["k_tray"], "flags": {"saved_own_form": True}, "learn": [{"de": "liegen lassen", "ar": "يسيب (حاجة)", "en": "to leave behind"}, {"de": "fast", "ar": "تقريبًا / كان هـ", "en": "almost"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "office", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "still", "amb": "street", "lines": [
            L("N", "Bei Frau Neumann zu Hause. Ein Aktenschrank, ein leerer Holztisch, Regen am Fenster.", "عند فراو نويمان في البيت. دولاب ملفات، وترابيزة خشب فاضية، ومطر على الشباك.", "At Frau Neumann's flat. A filing cabinet, an empty wooden table, rain on the window."),
        ], "fx": {"learn": [{"de": "der Aktenschrank, -¨e", "ar": "دولاب الملفات", "en": "filing cabinet"}]}},
        {"id": "sorting", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("NEUMANN", "Ordnung ist das halbe Leben, sagte meine Mutter. Sie hat jeden Zettel aufgehoben.", "النظام نص الحياة، كانت أمي بتقول. كانت بتحتفظ بكل ورقة.", "Order is half of life, my mother used to say. She kept every slip of paper."),
        ], "fx": {"rel": {"neumann": 1}, "learn": [{"de": "die Ordnung", "ar": "النظام", "en": "order, tidiness"}, {"de": "aufheben", "ar": "يحتفظ بـ", "en": "to keep"}]}},
        {"id": "neumanntalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "neumann", "amb": "street", "lines": [
            L("NEUMANN", "Auf der Helferliste stehen auch Telefonnummern von Eltern. Braucht Herr Becker die wirklich alle?", "على قايمة المساعدين كمان أرقام تليفونات الأهالي. هير بيكر محتاجهم كلهم فعلًا؟", "The helper list also has parents' phone numbers. Does Herr Becker really need all of them?"),
        ], "opts": [
            O("minimal", "Nein. Namen der Helfer reichen – und eine Kontaktnummer, unsere.", "Nein. Die Namen der Helfer reichen – und eine Kontaktnummer: unsere.",
              "لأ. أسامي المساعدين كفاية – ورقم واحد للتواصل، بتاعنا.", "No. The helpers' names are enough – and one contact number, ours.",
              reply=[L("NEUMANN", "Sehr gut. Nur so viele Daten wie nötig. Den Rest schwärzen wir.", "كويس جدًا. البيانات اللي محتاجينها بس. والباقي نغطيه بالأسود.", "Very good. Only as much data as necessary. We black out the rest.")],
              fx={"rel": {"neumann": 1}, "flags": {"data_minimal": True}, "check": {"data": "done"},
                  "learn": [{"de": "nötig", "ar": "لازم / ضروري", "en": "necessary"}, {"de": "schwärzen", "ar": "يغطي بالأسود", "en": "to black out, redact"}]}),
            O("all", "Lieber alles – dann fehlt nichts.", "Lieber alles mitgeben – dann fehlt am Ende nichts.",
              "الأحسن كله – كده مفيش حاجة تنقص.", "Better everything – then nothing is missing.",
              reply=[L("NEUMANN", "Die Eltern haben aber nicht zugestimmt. Das sind ihre Daten, nicht unsere.", "بس الأهالي ماوافقوش. دي بياناتهم، مش بتاعتنا.", "But the parents haven't agreed. That's their data, not ours.")],
              fx={"rel": {"neumann": -1}, "flags": {"data_all": True}, "check": {"data": "done"},
                  "learn": [{"de": "zustimmen", "ar": "يوافق", "en": "to agree, consent"}, {"de": "die Daten (Pl.)", "ar": "البيانات", "en": "data"}]}),
            O("ask", "Was heißt «Datenschutz» genau?", "Was bedeutet «Datenschutz» hier genau?",
              "«حماية البيانات» يعني إيه بالظبط؟", "What exactly does «data protection» mean?",
              reply=[L("NEUMANN", "Persönliche Daten gehören der Person. Man gibt sie nur weiter, wenn es nötig ist – und wenn sie einverstanden ist.", "البيانات الشخصية بتاعة صاحبها. ماتتدّيش لحد غير لو ضروري – ولو هو موافق.", "Personal data belongs to the person. You only pass it on if it's necessary – and if they agree.")],
              fx={"learn": [{"de": "der Datenschutz", "ar": "حماية البيانات", "en": "data protection"}, {"de": "einverstanden sein", "ar": "يكون موافق", "en": "to agree"}]}, keep=True),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_02", "amb": "street", "lines": [
            L("N", "Die Mappe ist fertig: Deckblatt, Vereinbarung, Hausordnung, Helferliste. Wie gibst du sie Herrn Becker?", "الملف جاهز: صفحة الغلاف، والاتفاقية، ولايحة البيت، وقايمة المساعدين. هتسلّمه لهير بيكر إزاي؟", "The folder is ready: cover sheet, agreement, house rules, helper list. How do you give it to Herr Becker?"),
        ], "opts": [
            {"id": "envelope", "img": A + "PROP_03", "de": "Persönlich, in einem Umschlag", "ar": "بنفسك، في ظرف", "en": "In person, in an envelope",
             "x": {"de": "Ein Weg zum Zentrum. Aber du weißt genau, wer die Mappe hat.", "ar": "مشوار للمركز. بس إنت عارف بالظبط الملف مع مين.", "en": "A walk to the centre. But you know exactly who has the folder."},
             "fx": {"energy": -3, "flags": {"deliver_envelope": True}, "inv": ["+document_folder"], "check": {"deliver": "done"},
                    "learn": [{"de": "persönlich abgeben", "ar": "يسلّم بنفسه", "en": "to hand in in person"}]},
             "show": {"energy": "−3"}},
            {"id": "chat", "img": A + "CHAR_01", "de": "Fotos davon in den Gruppenchat", "ar": "تبعت صورهم في جروب الشات", "en": "Photos of it in the group chat",
             "x": {"de": "Schnell und bequem. Aber wer ist alles in der Gruppe?", "ar": "سريع ومريح. بس مين كل اللي في الجروب؟", "en": "Quick and easy. But who all is in the group?"},
             "fx": {"flags": {"deliver_chat": True}, "inv": ["+document_folder"], "check": {"deliver": "done"},
                    "learn": [{"de": "bequem", "ar": "مريح", "en": "convenient"}]}},
            {"id": "email", "img": A + "PROP_02", "de": "Als PDF per E-Mail – nur an Herrn Becker", "ar": "PDF بالإيميل – لهير بيكر بس", "en": "As a PDF by email – only to Herr Becker",
             "x": {"de": "Jonas scannt alles. Eine Mail an genau eine Person.", "ar": "يوناس بيعمل سكان لكل حاجة. إيميل لشخص واحد بالظبط.", "en": "Jonas scans everything. One email to exactly one person."},
             "fx": {"rel": {"jonas": 1}, "flags": {"deliver_email": True}, "inv": ["+document_folder"], "check": {"deliver": "done"},
                    "learn": [{"de": "scannen", "ar": "يعمل سكان", "en": "to scan"}, {"de": "per E-Mail", "ar": "بالإيميل", "en": "by email"}]}},
        ]},
        {"id": "sent", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Zentrum nimmt Herr Becker den Umschlag: «Ordentlich sortiert. Danke.»", "في المركز هير بيكر بياخد الظرف: «مترتب كويس. شكرًا.»", "At the centre Herr Becker takes the envelope: «Neatly sorted. Thank you.»", when={"deliver_envelope": True}),
            L("N", "Eine Stunde später schreibt eine Nachbarin: «Warum ist meine Telefonnummer in der Hausgruppe?» Jemand hat dein Foto weitergeleitet.", "بعد ساعة جارة بتكتب: «ليه رقم تليفوني في جروب البيت؟» حد بعت صورتك لجروب تاني.", "An hour later a neighbour writes: «Why is my phone number in the house group?» Someone has forwarded your photo.", when={"deliver_chat": True, "ev": "forwarded"}),
            L("N", "Herr Becker antwortet schnell: «Danke. Bitte nächstes Mal nicht im Chat – da lesen viele mit.»", "هير بيكر بيرد بسرعة: «شكرًا. بس المرة الجاية مش في الشات – ناس كتير بتقرا هناك.»", "Herr Becker answers quickly: «Thanks. Next time, please not in the chat – lots of people read along there.»", when={"deliver_chat": True, "nev": "forwarded"}),
            L("N", "Herr Becker antwortet: «PDF erhalten. Gut lesbar. Danke.»", "هير بيكر بيرد: «وصلني الـPDF. واضح. شكرًا.»", "Herr Becker replies: «PDF received. Easy to read. Thank you.»", when={"deliver_email": True}),
            L("N", "Jonas hält eine alte Kopie ins Licht am Fenster. «Moment. Da unten steht noch etwas …»", "يوناس بيرفع نسخة قديمة للنور عند الشباك. «استنى. فيه حاجة مكتوبة تحت …»", "Jonas holds an old copy up to the light at the window. «Wait. There's something else at the bottom …»"),
        ], "fx_if": [
            {"when": {"deliver_chat": True, "ev": "forwarded"}, "fx": {"stress": 5, "rel": {"neumann": -1}, "flags": {"data_leaked": True},
                                                                      "journal": {"de": "Mein Foto der Helferliste wurde weitergeleitet – mit Telefonnummern von Eltern. Private Daten nie in Gruppenchats schicken. Ich habe mich bei allen entschuldigt.", "ar": "صورة قايمة المساعدين بتاعتي اتبعتت لناس تانية – فيها أرقام تليفونات أهالي. البيانات الخاصة ماتتبعتش أبدًا في جروبات. اعتذرت لكل الناس.", "en": "My photo of the helper list was forwarded – with parents' phone numbers. Never send private data in group chats. I apologised to everyone."}}},
        ], "fx": {"learn": [{"de": "weiterleiten", "ar": "يبعت لحد تاني (فورورد)", "en": "to forward"}, {"de": "lesbar", "ar": "واضح / ينقري", "en": "legible"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "neumanncopy", "scene": 4, "kind": "shot", "img": A + "CHAR_03", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Das ist die Kopie meiner Mutter. Unten steht: «Anlagen: 1. Hausordnung. 2. Mitgliederliste des Lernkreises.»", "دي النسخة بتاعة أمي. تحت مكتوب: «المرفقات: ١. لايحة البيت. ٢. قايمة أعضاء حلقة التعليم.»", "This is my mother's copy. At the bottom it says: «Attachments: 1. house rules. 2. membership list of the learning circle.»"),
        ], "fx": {"learn": [{"de": "die Anlage, -n", "ar": "المرفق", "en": "attachment, enclosure"}, {"de": "die Mitgliederliste, -n", "ar": "قايمة الأعضاء", "en": "membership list"}]}},
        {"id": "binder", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Ihr öffnet den Ordner aus dem Archiv. Trennblatt 1: die Hausordnung. Trennblatt 2: … nichts. Ein leeres Fach.", "بتفتحوا ملف الأرشيف. الفاصل ١: لايحة البيت. الفاصل ٢: … ولا حاجة. خانة فاضية.", "You open the binder from the archive. Divider 1: the house rules. Divider 2: … nothing. An empty slot."),
            L("JONAS", "Die Mitgliederliste fehlt. Die Namen von allen, die damals dabei waren.", "قايمة الأعضاء ناقصة. أسامي كل اللي كانوا موجودين ساعتها.", "The membership list is missing. The names of everyone who was part of it back then."),
        ], "fx": {"clues": ["missing_attachment"], "learn": [{"de": "das Fach, -¨er", "ar": "الخانة / الجيب", "en": "compartment, slot"}, {"de": "damals dabei sein", "ar": "يكون موجود ساعتها", "en": "to have been part of it back then"}]}},
        {"id": "evening", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Abend. Die Stapel sind sortiert, die Lampe brennt, draußen Regen. Nur ein Blatt fehlt – das mit den Namen.", "بالليل. الكوم مترتبة، واللمبة منوّرة، وبرّه مطر. ورقة واحدة بس ناقصة – اللي فيها الأسامي.", "Evening. The stacks are sorted, the lamp is on, rain outside. Only one sheet is missing – the one with the names."),
        ], "fx": {"flags": {"hook_s05e04": True},
                  "learn": [{"de": "der Stapel, -", "ar": "الكومة / الرصّة", "en": "stack, pile"}],
                  "journal": {"de": "Kopien für Herrn Becker – das Original bleibt bei uns. Auf der alten Kopie von Frau Neumanns Mutter steht: «Anlage 2: Mitgliederliste des Lernkreises». Im Ordner fehlt sie.", "ar": "نسخ لهير بيكر – والأصل يفضل معانا. على النسخة القديمة بتاعة أم فراو نويمان مكتوب: «المرفق ٢: قايمة أعضاء حلقة التعليم». وفي الملف ناقصة.", "en": "Copies for Herr Becker – the original stays with us. The old copy belonging to Frau Neumann's mother says: «Attachment 2: membership list of the learning circle». It's missing from the binder."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
