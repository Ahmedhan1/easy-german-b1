# BUILD YOUR GERMAN LIFE – Season 3, Episode 3 "The Payslip Puzzle" (Das Lohn-Rätsel)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s03e03/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Read a simplified fictional payslip"; focus "numbers, dates, document reading"; hook "A line
# item references a community fund". Canonical mystery: Room 0 is the old community learning room of Haus Morgen; a
# former volunteer sends indirect messages (revealed in S7). The pictures show Lina reading a document at home, with Sofia
# and with Herr Becker, so Lina gets a payslip too and you read them together. Earlier canon kept: the trial shift is
# paid with the first wage (S03E02); 13 Taler an hour; Saturdays 8–14; Herr Becker advises at the office (S02E03); the
# circle symbol (S02E01, S02E04).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the simplified,
# FICTIONAL payslip (Taler, no real tax rules: «Rentenbeitrag 3,6 %» is a made-up teaching number): 24 hours × 13,00 =
# 312,00 gross, −11,23 pension, −2,00 «Nachbarschaftskasse (freiwillig)», 298,77 net, paid on the 3rd – the trial shift's
# 6 hours are missing; the three ways to deal with it (seeded: Sofia pays the 6 hours at once in cash); the community-fund
# tin with the circle symbol (no claim about what the fund paid for).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S03_E03_"
NET, TRIAL = 29877, 7519   # Taler cents: the net wage of 24 hours, and the 6 missing trial hours (net)
EP = {
    "id": "s03e03", "season": 3, "episode": 3, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Das Lohn-Rätsel", "ar": "لغز قسيمة المرتب", "en": "The Payslip Puzzle"},
    "season_title": {"de": "Arbeit, Geld und Entscheidungen", "ar": "شغل، وفلوس، واختيارات", "en": "Work, Money, and Choices"},
    "premise": {"de": "Dein erster Lohnzettel (fiktiv): Stimmen die Zahlen?", "ar": "أول قسيمة مرتب ليك (وهمية): الأرقام مظبوطة؟", "en": "Your first payslip (fictional): are the numbers right?"},
    "focus": {"de": "Zahlen, Daten, Dokumente lesen", "ar": "الأرقام، والتواريخ، وقراية الورق الرسمي", "en": "numbers, dates, reading documents"},
    "next": {"id": "s03e04", "de": "Zwei Angebote, eine Woche", "ar": "عرضين في أسبوع واحد", "en": "Two Offers, One Week"},
    # used only if the player has no saved life yet (normally the life of S03E02 continues)
    "start": {"day": 34, "block": 0, "money": 31500, "energy": 62, "stress": 30, "confidence": 56, "housing": "shared_room", "employment": "aushilfe",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "rota", "badge", "old_rota"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Sofia has cash in the till and pays the missing hours at once
    "events": [{"id": "sofia_cash", "p": 0.5}],
    "items": {
        "payslip": {"de": "Lohnabrechnung (fiktiv)", "ar": "قسيمة المرتب (وهمية)", "en": "Payslip (fictional)", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Hat auch ihren ersten Lohnzettel", "ar": "معاها هي كمان أول قسيمة مرتب", "en": "Has her first payslip too"},
        {"id": "sofia", "img": A + "CHAR_02", "name": "Sofia Keller", "de": "Deine Chefin", "ar": "مديرتك", "en": "Your boss"},
        {"id": "becker", "img": A + "CHAR_03", "name": "Herr Becker", "de": "Berater im Amt", "ar": "المستشار في المكتب", "en": "Adviser at the office"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Aus deinem Deutschkurs, gut in Mathe", "ar": "معاك في الكورس، شاطرة في الحساب", "en": "From your course, good at maths"},
    ],
    "checklist": [
        {"id": "read", "de": "Den Lohnzettel lesen", "ar": "تقرا قسيمة المرتب", "en": "Read the payslip"},
        {"id": "check", "de": "Die Stunden nachrechnen", "ar": "تراجع حساب الساعات", "en": "Check the hours"},
        {"id": "sort", "de": "Den Fehler klären", "ar": "تحل الغلطة", "en": "Sort out the mistake"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "cafe", "x": 35, "y": 45, "de": "Café", "ar": "الكافيه", "en": "Café"},
        {"id": "lina", "x": 60, "y": 30, "de": "Bei Lina", "ar": "عند لينا", "en": "At Lina's"},
        {"id": "office", "x": 70, "y": 65, "de": "Beratung bei Herrn Becker", "ar": "استشارة عند هير بيكر", "en": "Advice with Herr Becker"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen, Zahlen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S03E03_SC01", "de": "Ein Umschlag mit deinem Namen", "ar": "ظرف عليه اسمك", "en": "An envelope with your name"},
        {"id": "S03E03_SC02", "de": "Zeile für Zeile", "ar": "سطر سطر", "en": "Line by line"},
        {"id": "S03E03_SC03", "de": "Nachrechnen", "ar": "نراجع الحساب", "en": "Checking the sums"},
        {"id": "S03E03_SC04", "de": "Wie sagst du es?", "ar": "هتقولها إزاي؟", "en": "How do you say it?"},
        {"id": "S03E03_SC05", "de": "Die Nachbarschaftskasse", "ar": "صندوق الجيران", "en": "The neighbourhood fund"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "arrive", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Anfang des Monats. Lina kommt dir am Fluss entgegen und winkt mit einem Umschlag.", "أول الشهر. لينا جاية ناحيتك على النهر وبتشاور بظرف.", "The start of the month. Lina comes towards you by the river, waving an envelope."),
            L("LINA", "Mein erster Lohnzettel! Deiner liegt bei Sofia im Büro. Komm, wir lesen sie zusammen.", "أول قسيمة مرتب ليا! بتاعتك عند صوفيا في المكتب. تعالى نقراهم مع بعض.", "My first payslip! Yours is in Sofia's office. Come on, let's read them together."),
        ], "fx": {"learn": [{"de": "der Lohnzettel, -", "ar": "قسيمة المرتب", "en": "payslip"}, {"de": "Anfang des Monats", "ar": "أول الشهر", "en": "at the start of the month"}]}},
        {"id": "office", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Sofias kleines Büro hinter der Küche: zwei Regale mit Schalen, ein Tisch am Fenster. Auf dem Tisch: ein Umschlag mit deinem Namen.", "مكتب صوفيا الصغير ورا المطبخ: رفّين عليهم سلطانيات، وترابيزة جنب الشباك. وعلى الترابيزة: ظرف عليه اسمك.", "Sofia's little office behind the kitchen: two shelves with bowls, a table by the window. On the table: an envelope with your name."),
        ], "hot": {"id": "window", "x": 70, "y": 5, "w": 28, "h": 80, "de": "Das Fenster", "ar": "الشباك", "en": "The window",
                   "lines": [L("N", "Draußen der Fluss und die Fachwerkhäuser. Am Wochenende sitzen hier bald wieder alle Tische voll.", "برا النهر وبيوت الخشب. في الويك إند كل الترابيزات هتتملى تاني.", "Outside, the river and the half-timbered houses. At the weekend all the tables will be full again.")]},
         "fx": {"learn": [{"de": "das Büro, -s", "ar": "المكتب", "en": "office"}]}},
        {"id": "folder", "scene": 0, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Umschlag: zwei Blätter. Ein kurzer Brief von Sofia – Danke für den ersten Monat! – und die Lohnabrechnung.", "في الظرف: ورقتين. جواب قصير من صوفيا – شكرًا على أول شهر! – وقسيمة المرتب.", "In the envelope: two sheets. A short letter from Sofia – Thanks for the first month! – and the payslip."),
            L("N", "Achtung: Alles hier ist vereinfacht und erfunden. Echte Lohnzettel sehen anders aus.", "خد بالك: كل حاجة هنا متبسطة ومتألفة. القسايم الحقيقية شكلها مختلف.", "Note: everything here is simplified and made up. Real payslips look different."),
        ], "fx": {"inv": ["+payslip"], "learn": [{"de": "die Lohnabrechnung, -en", "ar": "قسيمة المرتب / كشف الأجر", "en": "payslip, wage statement"}, {"de": "der Umschlag, -¨e", "ar": "الظرف", "en": "envelope"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "payslip", "scene": 1, "kind": "explore", "img": A + "PROP_01", "amb": "street", "need": 4, "lines": [
            L("N", "Zeile für Zeile. Lies die Abrechnung genau.", "سطر سطر. اقرا القسيمة بالراحة.", "Line by line. Read the statement carefully."),
        ], "spots": [
            {"id": "period", "x": 30, "y": 2, "w": 40, "h": 14, "de": "Zeitraum und Datum", "ar": "الفترة والتاريخ", "en": "Period and date",
             "lines": [L("N", "Abrechnungszeitraum: vom ersten bis zum dreißigsten. Auszahlung: am dritten des nächsten Monats.", "فترة الحساب: من واحد لتلاتين. الصرف: يوم تلاتة من الشهر اللي بعده.", "Pay period: from the first to the thirtieth. Payment: on the third of the next month.")],
             "fx": {"clues": ["k_period"], "learn": [{"de": "der Zeitraum, -¨e", "ar": "الفترة", "en": "period"}, {"de": "am dritten", "ar": "يوم تلاتة", "en": "on the third"}, {"de": "die Auszahlung, -en", "ar": "الصرف / الدفع", "en": "payment, payout"}]}},
            {"id": "hours", "x": 10, "y": 40, "w": 30, "h": 14, "de": "Die Stunden", "ar": "الساعات", "en": "The hours",
             "lines": [L("N", "Arbeitsstunden: vierundzwanzig. Stundenlohn: dreizehn Taler. Brutto: dreihundertzwölf Taler.", "ساعات الشغل: أربعة وعشرين. أجر الساعة: تلتاشر تالر. الإجمالي: تلتمية واتناشر تالر.", "Working hours: twenty-four. Hourly wage: thirteen taler. Gross: three hundred and twelve taler.")],
             "fx": {"clues": ["k_hours"], "learn": [{"de": "brutto", "ar": "الإجمالي (قبل الخصم)", "en": "gross"}, {"de": "der Stundenlohn, -¨e", "ar": "أجر الساعة", "en": "hourly wage"}]}},
            {"id": "deduct", "x": 5, "y": 60, "w": 35, "h": 16, "de": "Die Abzüge", "ar": "الخصومات", "en": "The deductions",
             "lines": [L("N", "Abzüge: Rentenbeitrag elf Taler dreiundzwanzig. Und darunter noch eine kleine Zeile.", "الخصومات: اشتراك المعاش حداشر تالر وتلاتة وعشرين. وتحتها سطر صغير كمان.", "Deductions: pension contribution eleven taler twenty-three. And below that, one more small line.")],
             "fx": {"clues": ["k_deduct"], "learn": [{"de": "der Abzug, -¨e", "ar": "الخصم", "en": "deduction"}, {"de": "die Rente, -n", "ar": "المعاش", "en": "pension"}]}},
            {"id": "fund", "x": 40, "y": 70, "w": 30, "h": 13, "de": "Die kleine Zeile", "ar": "السطر الصغير", "en": "The small line",
             "lines": [L("N", "Nachbarschaftskasse, freiwillig: zwei Taler. Was ist das denn?", "صندوق الجيران، اختياري: اتنين تالر. إيه ده بقى؟", "Neighbourhood fund, voluntary: two taler. Now what's that?")],
             "fx": {"clues": ["k_fund"], "learn": [{"de": "freiwillig", "ar": "اختياري / بمزاجك", "en": "voluntary"}, {"de": "die Kasse, -n", "ar": "الصندوق / الخزنة", "en": "fund, till"}]}},
            {"id": "net", "x": 30, "y": 86, "w": 40, "h": 12, "de": "Netto", "ar": "الصافي", "en": "Net",
             "lines": [L("N", "Netto: zweihundertachtundneunzig Taler siebenundsiebzig. Das kommt auf dein Konto.", "الصافي: ميتين تمانية وتسعين تالر وسبعة وسبعين. ده اللي هينزل في حسابك.", "Net: two hundred and ninety-eight taler seventy-seven. That goes into your account.")],
             "fx": {"clues": ["k_net"], "learn": [{"de": "netto", "ar": "الصافي (بعد الخصم)", "en": "net"}, {"de": "das Konto, Konten", "ar": "الحساب (في البنك)", "en": "account"}]}},
        ]},
        {"id": "paid", "scene": 1, "kind": "shot", "img": A + "ENV_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Bei Lina zu Hause. Ihr Schreibtisch am Dachfenster, ihr gelber Schal über dem Stuhl. Dein Handy piept: Das Geld ist da.", "عند لينا في البيت. مكتبها جنب شباك السطح، والشال الأصفر بتاعها على الكرسي. موبايلك بيرن: الفلوس وصلت.", "At Lina's place. Her desk by the roof window, her yellow scarf over the chair. Your phone beeps: the money has arrived."),
        ], "fx": {"money": NET, "check": {"read": "done"}, "learn": [{"de": "überweisen", "ar": "يحوّل (فلوس)", "en": "to transfer (money)"}, {"de": "Das Geld ist da.", "ar": "الفلوس وصلت.", "en": "The money has arrived."}]}},
        {"id": "lina_puzzled", "scene": 1, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Bei mir steht auch diese Nachbarschaftskasse. Zwei Taler. Ich habe nie etwas unterschrieben … oder doch?", "عندي أنا كمان صندوق الجيران ده. اتنين تالر. أنا ما مضيتش على حاجة … ولا مضيت؟", "Mine has this neighbourhood fund too. Two taler. I never signed anything … or did I?"),
        ], "fx": {"learn": [{"de": "unterschreiben", "ar": "يمضي", "en": "to sign"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "amiratalk", "scene": 2, "kind": "talk", "img": A + "CHAR_04", "who": "amira", "amb": "street", "lines": [
            L("N", "Du rufst Amira an. Sie ist gut mit Zahlen.", "بتتصل بأميرة. هي شاطرة في الأرقام.", "You call Amira. She's good with numbers."),
            L("AMIRA", "Ein Lohnzettel? Super Übung für die Prüfung! Was möchtest du wissen?", "قسيمة مرتب؟ تمرين حلو للامتحان! عايز تعرف إيه؟", "A payslip? Great practice for the exam! What would you like to know?"),
        ], "opts": [
            O("words", "Was ist der Unterschied zwischen brutto und netto?", "Was ist eigentlich der Unterschied zwischen brutto und netto?",
              "إيه الفرق بين brutto وnetto؟", "What's the difference between gross and net?", keep=True,
              reply=[L("AMIRA", "Brutto ist alles, bevor etwas abgezogen wird. Netto ist das, was wirklich auf dein Konto kommt.", "brutto ده كل المبلغ قبل أي خصم. وnetto ده اللي بينزل فعلًا في حسابك.", "Gross is everything before anything is deducted. Net is what actually arrives in your account.")],
              fx={"learn": [{"de": "abziehen", "ar": "يخصم", "en": "to deduct"}, {"de": "Was ist der Unterschied zwischen … und …?", "ar": "إيه الفرق بين … و …؟", "en": "What's the difference between … and …?"}]}),
            O("count", "Kannst du mit mir die Stunden nachrechnen?", "Kannst du mit mir kurz die Stunden nachrechnen?",
              "ممكن تحسبي معايا الساعات تاني؟", "Can you check the hours with me?",
              reply=[L("AMIRA", "Klar. Vier Samstage mal sechs Stunden: vierundzwanzig. Stimmt. Aber Moment – und deine Probeschicht?", "أكيد. أربع سبوت في ست ساعات: أربعة وعشرين. مظبوط. بس استنى – ويوم التجربة بتاعك؟", "Sure. Four Saturdays times six hours: twenty-four. Right. But wait – and your trial shift?"),
                     L("DU", "Die fehlt! Sechs Stunden. Sofia hat gesagt: mit dem ersten Lohn.", "ناقصة! ست ساعات. صوفيا قالت: مع أول مرتب.", "It's missing! Six hours. Sofia said: with the first wage.")],
              fx={"rel": {"amira": 1}, "flags": {"found_missing": True}, "check": {"check": "done"},
                  "learn": [{"de": "nachrechnen", "ar": "يراجع الحساب", "en": "to check the sums"}, {"de": "mal", "ar": "في (ضرب)", "en": "times"}, {"de": "Die fehlt!", "ar": "ناقصة!", "en": "It's missing!"}]}),
            O("fine", "Ich glaube, alles stimmt.", "Ich glaube, eigentlich stimmt alles.",
              "أظن كله مظبوط.", "I think everything's right.",
              reply=[L("AMIRA", "Glauben ist gut, rechnen ist besser! Vierundzwanzig Stunden … Hast du nicht auch eine Probeschicht gemacht?", "الظن حلو، بس الحساب أحسن! أربعة وعشرين ساعة … مش إنت عملت يوم تجربة كمان؟", "Believing is good, counting is better! Twenty-four hours … didn't you do a trial shift too?"),
                     L("DU", "Stimmt … die sechs Stunden fehlen.", "صح … الست ساعات ناقصين.", "True … the six hours are missing.")],
              fx={"stress": 2, "flags": {"found_missing": True, "amira_found": True}, "check": {"check": "done"},
                  "learn": [{"de": "Das stimmt.", "ar": "ده مظبوط.", "en": "That's right."}, {"de": "Glauben ist gut, rechnen ist besser.", "ar": "الظن حلو، بس الحساب أحسن.", "en": "Believing is good, counting is better."}]}),
        ]},
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Sechs Stunden mal dreizehn – das sind achtundsiebzig Taler brutto! Das ist viel Geld. Was machst du jetzt?", "ست ساعات في تلتاشر – يعني تمانية وسبعين تالر إجمالي! دي فلوس كتير. هتعمل إيه دلوقتي؟", "Six hours times thirteen – that's seventy-eight taler gross! That's a lot of money. What are you going to do now?"),
        ], "opts": [
            O("polite", "Ich spreche freundlich mit Sofia. Bestimmt ein Versehen.", "Ich spreche freundlich mit Sofia. Das ist bestimmt nur ein Versehen.",
              "هكلّم صوفيا بلطف. أكيد سهو.", "I'll talk to Sofia nicely. Surely an oversight.",
              reply=[L("LINA", "Genau. Fehler passieren. Wichtig ist, wie man es sagt.", "بالظبط. الغلط بيحصل. المهم إزاي تقولها.", "Exactly. Mistakes happen. What matters is how you say it.")],
              fx={"rel": {"lina": 1}, "learn": [{"de": "das Versehen, -", "ar": "سهو / غلطة من غير قصد", "en": "oversight"}, {"de": "freundlich", "ar": "بلطف / ودود", "en": "friendly, kindly"}]}),
            O("angry", "Das ist nicht fair! Achtundsiebzig Taler!", "Das ist doch nicht fair! Achtundsiebzig Taler!",
              "ده مش عدل! تمانية وسبعين تالر!", "That's not fair! Seventy-eight taler!",
              reply=[L("LINA", "Ich verstehe dich. Aber Sofia ist kein schlechter Mensch. Erst fragen, dann ärgern.", "فاهماك. بس صوفيا مش وحشة. اسأل الأول، وبعدين اتضايق.", "I understand you. But Sofia isn't a bad person. Ask first, then get annoyed.")],
              fx={"stress": 4, "learn": [{"de": "fair", "ar": "عادل", "en": "fair"}, {"de": "sich ärgern", "ar": "يتضايق / يتعصب", "en": "to be annoyed"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "UI_01", "amb": "street", "lines": [
            L("N", "Sechs Stunden fehlen auf dem Lohnzettel. Wie klärst du das?", "ست ساعات ناقصين في القسيمة. هتحلها إزاي؟", "Six hours are missing from the payslip. How do you sort it out?"),
        ], "opts": [
            {"id": "sofia", "img": A + "ACT_02", "de": "Direkt mit Sofia sprechen", "ar": "تكلّم صوفيا على طول", "en": "Talk to Sofia directly",
             "x": {"de": "Heute noch, freundlich und mit dem Lohnzettel in der Hand.", "ar": "النهارده، بلطف، والقسيمة في إيدك.", "en": "Today, kindly, with the payslip in your hand."},
             "fx": {"flags": {"sort_sofia": True}, "check": {"sort": "done"},
                    "learn": [{"de": "Ich glaube, hier fehlt etwas.", "ar": "أظن فيه حاجة ناقصة هنا.", "en": "I think something is missing here."}]}},
            {"id": "becker", "img": A + "ENV_03", "de": "Erst Herrn Becker fragen", "ar": "تسأل هير بيكر الأول", "en": "Ask Herr Becker first",
             "x": {"de": "Er kennt solche Papiere. Du verstehst danach mehr – aber es dauert einen halben Tag.", "ar": "هو فاهم في الورق ده. هتفهم أكتر بعدها – بس هياخد نص يوم.", "en": "He knows papers like this. You'll understand more afterwards – but it takes half a day."},
             "fx": {"time": 1, "energy": -4, "confidence": 3, "flags": {"sort_becker": True}, "check": {"sort": "done"},
                    "learn": [{"de": "die Beratung, -en", "ar": "الاستشارة", "en": "advice, counselling"}]},
             "show": {"energy": "−4", "confidence": "+3"}},
            {"id": "leave", "img": A + "PROP_02", "de": "Nichts sagen", "ar": "ما تقولش حاجة", "en": "Say nothing",
             "x": {"de": "Du willst keinen Ärger im neuen Job. Aber dann sind die achtundsiebzig Taler weg.", "ar": "مش عايز مشاكل في الشغل الجديد. بس كده التمانية وسبعين تالر راحوا.", "en": "You don't want trouble in your new job. But then the seventy-eight taler are gone."},
             "fx": {"stress": 4, "confidence": -3, "flags": {"sort_none": True},
                    "learn": [{"de": "der Ärger", "ar": "المشاكل / الزعل", "en": "trouble"}],
                    "journal": {"de": "Auf dem Lohnzettel fehlen sechs Stunden (Probeschicht). Ich habe nichts gesagt. Achtundsiebzig Taler brutto – weg?", "ar": "ست ساعات ناقصين في القسيمة (يوم التجربة). ما قلتش حاجة. تمانية وسبعين تالر إجمالي – راحوا؟", "en": "Six hours (the trial shift) are missing from the payslip. I said nothing. Seventy-eight taler gross – gone?"}},
             "show": {"stress": "+4", "confidence": "−3"}},
        ]},
        {"id": "becker_office", "scene": 3, "kind": "shot", "img": A + "ENV_03", "cam": "push", "amb": "street", "when": {"sort_becker": True}, "lines": [
            L("N", "Das Beratungsbüro. Zwei Stühle, ein Tisch, eine Pflanze. Herr Becker hat zehn Minuten Zeit.", "مكتب الاستشارة. كرسيين، وترابيزة، وزرعة. هير بيكر عنده عشر دقايق.", "The advice office. Two chairs, a table, a plant. Herr Becker has ten minutes."),
        ], "fx": {"learn": [{"de": "Zeit haben", "ar": "يكون فاضي", "en": "to have time"}]}},
        {"id": "becker_advice", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "when": {"sort_becker": True}, "lines": [
            L("BECKER", "Prüfen Sie immer drei Dinge: den Zeitraum, die Stunden und den Stundenlohn. Hier fehlen sechs Stunden, das sehe ich auch.", "راجع دايمًا تلات حاجات: الفترة، والساعات، وأجر الساعة. هنا ناقص ست ساعات، أنا شايف ده كمان.", "Always check three things: the period, the hours and the hourly wage. Six hours are missing here, I can see that too."),
            L("BECKER", "Sagen Sie es Ihrer Chefin freundlich, am besten schriftlich. Und heben Sie jeden Lohnzettel auf.", "قول لمديرتك بلطف، والأحسن مكتوب. وخلّي كل قسيمة مرتب عندك.", "Tell your boss kindly, ideally in writing. And keep every payslip."),
        ], "fx": {"rel": {"becker": 1}, "learn": [{"de": "prüfen", "ar": "يراجع / يفحص", "en": "to check"}, {"de": "schriftlich", "ar": "مكتوب / كتابةً", "en": "in writing"}, {"de": "aufheben", "ar": "يحتفظ بـ", "en": "to keep"}]}},
        {"id": "sofia_fix", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "when": {"nflag": "sort_none"}, "lines": [
            L("DU", "Sofia, darf ich dich etwas fragen? Ich glaube, auf meinem Lohnzettel fehlt die Probeschicht.", "صوفيا، ممكن أسألك حاجة؟ أظن يوم التجربة ناقص في قسيمة المرتب بتاعتي.", "Sofia, may I ask you something? I think the trial shift is missing from my payslip."),
            L("SOFIA", "Oh nein – du hast recht! Sechs Stunden. Entschuldige, das war mein Fehler.", "يا خبر – عندك حق! ست ساعات. آسفة، دي غلطتي.", "Oh no – you're right! Six hours. Sorry, that was my mistake."),
            L("SOFIA", "Warte, ich habe Bargeld in der Kasse. Hier, netto für sechs Stunden. Und ich schreibe es in die Abrechnung.", "استنى، معايا كاش في الخزنة. خد، الصافي بتاع ست ساعات. وهكتبه في الحساب.", "Wait, I have cash in the till. Here, net for six hours. And I'll put it in the statement.", when={"ev": "sofia_cash"}),
            L("SOFIA", "Ich korrigiere das. Es kommt mit dem nächsten Lohn – mit einer Notiz. Versprochen.", "هصلّحها. هتيجي مع المرتب الجاي – ومعاها ملاحظة. أوعدك.", "I'll correct it. It'll come with the next wage – with a note. Promise.", when={"nev": "sofia_cash"}),
        ], "fx_if": [
            {"when": {"ev": "sofia_cash"}, "fx": {"money": TRIAL, "flags": {"trial_paid": True}}},
            {"when": {"nev": "sofia_cash"}, "fx": {"flags": {"trial_next_wage": True},
                                                   "journal": {"de": "Sofia korrigiert den Fehler: Die Probeschicht kommt mit dem nächsten Lohn.", "ar": "صوفيا هتصلّح الغلطة: يوم التجربة هييجي مع المرتب الجاي.", "en": "Sofia is correcting the mistake: the trial shift will come with the next wage."}}},
        ], "fx": {"rel": {"sofia": 1}, "confidence": 2,
                  "learn": [{"de": "Darf ich dich etwas fragen?", "ar": "ممكن أسألك حاجة؟", "en": "May I ask you something?"}, {"de": "Du hast recht.", "ar": "عندك حق.", "en": "You're right."}, {"de": "korrigieren", "ar": "يصلّح / يصحح", "en": "to correct"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "terrace", "scene": 4, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Später auf der Terrasse. Lina legt ihren Lohnzettel neben deinen.", "بعدين في التراس. لينا بتحط القسيمة بتاعتها جنب بتاعتك.", "Later on the terrace. Lina puts her payslip next to yours."),
            L("SOFIA", "Ach, die sechs Stunden? Gut, dass Lina es mir erzählt hat. Ich korrigiere das nächsten Monat.", "آه، الست ساعات؟ كويس إن لينا قالتلي. هصلّحها الشهر الجاي.", "Oh, the six hours? Good that Lina told me. I'll correct it next month.", when={"sort_none": True}),
            L("LINA", "Und jetzt das zweite Rätsel: die Nachbarschaftskasse. Sofia, was ist das?", "ودلوقتي اللغز التاني: صندوق الجيران. صوفيا، إيه ده؟", "And now the second puzzle: the neighbourhood fund. Sofia, what is it?"),
        ], "fx_if": [{"when": {"sort_none": True}, "fx": {"flags": {"trial_next_wage": True, "lina_told_sofia": True}, "rel": {"lina": 1}}}],
         "fx": {"check": {"sort": "done"}, "learn": [{"de": "das Rätsel, -", "ar": "اللغز", "en": "puzzle, riddle"}]}},
        {"id": "tin", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Sofia holt eine alte Blechdose und ein Holzkästchen mit einem Schlitz aus dem Regal.", "صوفيا بتجيب علبة صفيح قديمة وصندوق خشب صغير فيه فتحة من على الرف.", "Sofia takes an old tin and a small wooden box with a slot from the shelf."),
            L("SOFIA", "Das ist die Nachbarschaftskasse. Zwei Taler im Monat, freiwillig – wer nicht will, sagt es einfach. Die Kasse ist älter als mein Café.", "ده صندوق الجيران. اتنين تالر في الشهر، اختياري – اللي مش عايز يقول وخلاص. الصندوق ده أقدم من الكافيه بتاعي.", "That's the neighbourhood fund. Two taler a month, voluntary – if you don't want to, just say so. The fund is older than my café."),
        ], "fx": {"learn": [{"de": "die Dose, -n", "ar": "العلبة", "en": "tin, can"}, {"de": "der Schlitz, -e", "ar": "الفتحة", "en": "slot"}]}},
        {"id": "symbol", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Im Lampenlicht siehst du es: Auf dem Holzkästchen ist ein kleiner Kreis eingebrannt. Derselbe Kreis wie auf dem alten Foto.", "في نور اللمبة بتشوفها: على الصندوق الخشب فيه دايرة صغيرة محروقة في الخشب. نفس الدايرة اللي على الصورة القديمة.", "In the lamplight you see it: a small circle is burnt into the wooden box. The same circle as on the old photo."),
            L("SOFIA", "Wofür die Kasse früher war? Ich habe sie mit dem Café übernommen. Frag mal die Leute, die schon lange hier wohnen.", "الصندوق كان لإيه زمان؟ أنا استلمته مع الكافيه. اسأل الناس اللي ساكنين هنا من زمان.", "What the fund used to be for? I took it over with the café. Ask the people who have lived here for a long time."),
        ], "fx": {"clues": ["community_fund"], "flags": {"hook_s03e03": True},
                  "learn": [{"de": "übernehmen", "ar": "يستلم / ياخد", "en": "to take over"}, {"de": "derselbe, dieselbe, dasselbe", "ar": "نفس الـ", "en": "the same"}],
                  "journal": {"de": "Auf jedem Lohnzettel: Nachbarschaftskasse, 2 Taler, freiwillig. Die Kasse ist älter als das Café – und auf dem Kästchen ist der Kreis vom alten Foto.", "ar": "في كل قسيمة: صندوق الجيران، 2 تالر، اختياري. الصندوق أقدم من الكافيه – وعلى الصندوق الخشب الدايرة اللي في الصورة القديمة.", "en": "On every payslip: neighbourhood fund, 2 taler, voluntary. The fund is older than the café – and the box has the circle from the old photo."}}},
        {"id": "evening", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "still", "amb": "street", "lines": [
            L("N", "Am Abend legst du den Lohnzettel in einen Ordner. Der erste von vielen. Du hast jede Zahl verstanden.", "بالليل بتحط القسيمة في ملف. أول واحدة من كتير. وفهمت كل رقم فيها.", "In the evening you put the payslip in a folder. The first of many. You understood every number."),
        ], "fx": {"learn": [{"de": "der Ordner, -", "ar": "الملف / الدوسيه", "en": "folder, binder"}]}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
