# THE LAST 60 SECONDS – Chapter 17 «Der Ausweis» (season 4 «Nachtschicht», B1.1)
# The roster says "M. Hartwig", but doors remember badges. A note on Jonas's desk: "badge 17 – never returned".
# At the archive door a blank badge without a name still opens everything. The issue list: temporary badge 17
# was given at 23:30 to a technician of the company that built the announcement system – two signatures, none
# readable. Mira gets her own temporary badge for the night. The old return slip: every box empty, one stamp.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 17
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Ausweis", "الكارنيه", "The Badge"),
    T("Ein Dienstplan kann lügen. Eine Tür merkt sich jeden Ausweis.", "جدول الورديات ممكن يكدب. بس الباب بيفتكر كل كارنيه.", "A roster can lie. A door remembers every badge."),
    T("indirekte Fragen (wer, wo, wann …), obwohl, Passiv mit nie", "الأسئلة غير المباشرة (wer, wo, wann …)، obwohl، المبني للمجهول مع nie", "indirect questions (wer, wo, wann …), obwohl, passive with nie"),
    "B1.1", "22:30",
    [T("Die Sicherheit", "مكتب الأمن", "Security"), T("Die Archivtür", "باب الأرشيف", "The archive door"), T("Die Ausgabeliste", "كشف التسليم", "The issue list"),
     T("Das Pförtnerhaus", "كشك البواب", "The gatehouse"), T("Der Rückgabeschein", "إيصال الإرجاع", "The return slip")],
    [
        shot("office", 0, I(1, "A"), [
            L("N", "Halb elf. Jonas sitzt am Rechner der Sicherheit. Mira hält eine Kopie vom Dienstplan der Nacht in der Hand. Wieder steht da: M. Hartwig.", "عشرة ونص. يوناس قاعد على كمبيوتر الأمن. ميرا ماسكة نسخة من جدول ورديات الليلة دي. ومكتوب تاني: M. Hartwig.", "Half past ten. Jonas sits at the security computer. Mira holds a copy of that night's roster. Again it says: M. Hartwig."),
        ]),
        shot("jonas", 0, I(1, "B"), [
            L("JONAS", "Ein Dienstplan ist nur Papier. Aber jede Tür hier hat ein Gedächtnis. Sie merkt sich jeden Ausweis.", "جدول الورديات مجرد ورق. بس كل باب هنا ليه ذاكرة. بيفتكر كل كارنيه.", "A roster is only paper. But every door here has a memory. It remembers every badge."),
        ], hot=spot("desk", 56, 56, 26, 26, T("Jonas' Tisch", "ترابيزة يوناس", "Jonas's desk"), I(1, "C"), [
            L("N", "Auf dem Tisch: Jonas' Diktiergerät, seine Uhr und ein zerknitterter Zettel. Darauf, in seiner Schrift: «Ausweis 17 – nie zurückgegeben».", "على الترابيزة: جهاز تسجيل يوناس، وساعته، وورقة متكرمشة. مكتوب عليها بخطه: «كارنيه 17 – ماترجعش أبدًا».", "On the desk: Jonas's dictaphone, his watch and a crumpled note. On it, in his handwriting: «Badge 17 – never returned»."),
        ], fx={"clues": ["badge17_not_returned"], "learn": learn(("der Ausweis, -e", "الكارنيه", "ID badge"),)})),
        quiz("q_indirekt", 0, I(1, "D"), [
            L("MIRA", "Ich möchte wissen, wer in dieser Nacht im Archiv war. Nicht, wer im Dienstplan steht.", "عايزة أعرف مين كان في الأرشيف الليلة دي. مش مين مكتوب في الجدول.", "I want to know who was in the archive that night. Not who is on the roster."),
        ], T("«…, wer in dieser Nacht im Archiv war.» Wo steht das Verb?", "«…, wer in dieser Nacht im Archiv war.» الفعل فين؟", "«…, wer in dieser Nacht im Archiv war.» Where is the verb?"), [
            A("end", "Am Ende: «war».", "في الآخر: «war».", "At the end: «war».", True, T("Richtig: In der indirekten Frage steht das Verb am Ende – wie im Nebensatz.", "صح: في السؤال غير المباشر الفعل بييجي في الآخر – زي الجملة التابعة.", "Right: in an indirect question the verb goes to the end – like in a subordinate clause.")),
            A("second", "An Position zwei: «wer war in dieser Nacht …».", "في المكان التاني: «wer war in dieser Nacht …».", "In position two: «wer war in dieser Nacht …».", False, T("So ist die direkte Frage: «Wer war im Archiv?» Nach «Ich möchte wissen» geht das Verb ans Ende.", "ده السؤال المباشر: «Wer war im Archiv?» بعد «Ich möchte wissen» الفعل بيروح الآخر.", "That's the direct question: «Wer war im Archiv?» After «Ich möchte wissen» the verb goes to the end.")),
            A("first", "Ganz vorne: «war wer …».", "في الأول خالص: «war wer …».", "At the very front: «war wer …».", False, T("Nein. Das Fragewort kommt zuerst, das Verb zuletzt.", "لأ. كلمة السؤال الأول، والفعل الآخر.", "No. The question word comes first, the verb last.")),
        ], T("Ich möchte wissen, wer … war.", "Ich möchte wissen, wer … war.", "Ich möchte wissen, wer … war."),
            T("Indirekte Frage: Verb am Ende", "السؤال غير المباشر: الفعل في الآخر", "Indirect question: verb at the end"), "indirekte_frage",
            fx={"learn": learn(("Ich möchte wissen, wer …", "عايز أعرف مين …", "I'd like to know who …"),)}),
        explore("door", 1, I(2, "A"), L("N", "Unten im Hof: der Hintereingang zum Archiv. Es regnet in Strömen. Sieh dich um.", "تحت في الحوش: المدخل الخلفي للأرشيف. المطر نازل جامد. بص حواليك.", "Down in the yard: the back entrance to the archive. It's pouring. Look around."), [
            spot("entrance", 36, 48, 14, 30, T("Die Tür", "الباب", "The door"), I(2, "B"), [
                L("MIRA", "Die Tür hat einen Ausweisleser. Ich halte meine Karte davor – grün. Jeder Versuch wird gespeichert, auch meiner.", "الباب عليه قارئ كارنيهات. بقرّب الكارت بتاعي – أخضر. كل محاولة بتتسجّل، حتى محاولتي.", "The door has a badge reader. I hold my card in front of it – green. Every attempt is stored, mine too."),
            ], fx={"check": {"door": "done"}}),
            spot("reader", 50, 60, 9, 14, T("Der Leser", "القارئ", "The reader"), I(2, "C"), [
                L("N", "Am Leser hängt eine alte Hülle an einem Band. Darin ein Ausweis ohne Namen, ohne Foto. Nur ein kleines Symbol.", "على القارئ متعلّق جراب قديم في شريطة. جواه كارنيه من غير اسم ولا صورة. بس رمز صغير.", "On the reader hangs an old holder on a strap. Inside, a badge without a name, without a photo. Just a small symbol."),
            ], fx={"clues": ["blank_badge"]}),
            spot("mira", 82, 32, 12, 55, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Ein Ausweis ohne Namen, der jede Tür öffnet? Das ist kein Ausweis. Das ist ein Schlüssel.", "كارنيه من غير اسم بيفتح أي باب؟ ده مش كارنيه. ده مفتاح.", "A badge without a name that opens every door? That's not a badge. That's a key."),
            ]),
        ]),
        shot("list", 2, I(3, "A"), [
            L("N", "Zurück im Büro holt Jonas einen Ordner: die Ausgabeliste für Ersatzausweise. Von damals. Er schlägt den März auf.", "في المكتب تاني، يوناس بيجيب ملف: كشف تسليم الكارنيهات المؤقتة. من زمان. بيفتح على شهر مارس.", "Back in the office Jonas fetches a binder: the issue list for temporary badges. From back then. He opens it at March."),
        ]),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Einen Ersatzausweis bekommt man, wenn man seinen eigenen vergessen hat. Oder wenn man von einer Fremdfirma kommt.", "الكارنيه المؤقت بياخده اللي نسي كارنيهه. أو اللي جاي من شركة برّه.", "You get a temporary badge if you've forgotten your own. Or if you come from an outside company."),
        ], [
            O("who", "Wer hat Ausweis siebzehn bekommen?", "مين أخد كارنيه سبعتاشر؟", "Who got badge seventeen?", [
                L("JONAS", "Laut Liste: ein Techniker der Firma, die das Ansagesystem gebaut hat. Kein Name. Nur die Firma.", "حسب الكشف: فني من الشركة اللي عملت سيستم النداءات. مافيش اسم. الشركة بس.", "According to the list: a technician from the company that built the announcement system. No name. Just the company."),
            ], fx={"clues": ["badge17_vendor"], "check": {"list": "done"}}),
            O("when", "Wann wurde er ausgegeben?", "اتسلّم إمتى؟", "When was it issued?", [
                L("JONAS", "Um 23:30. Elf Minuten vor der Durchsage. Zurückgegeben: nie.", "الساعة 23:30. قبل النداء بإحداشر دقيقة. واترجع: أبدًا.", "At 23:30. Eleven minutes before the announcement. Returned: never."),
            ], fx={"clues": ["badge17_2330"]}),
            O("word", "Was ist eine Fremdfirma?", "يعني إيه شركة برّه؟", "What's an outside company?", [
                L("JONAS", "Eine Firma, die nicht zum Bahnhof gehört. Sie repariert oder wartet etwas. Ihre Leute brauchen einen Ausweis für ein paar Stunden.", "شركة مش تبع المحطة. بتصلّح أو بتعمل صيانة لحاجة. والناس بتوعها محتاجين كارنيه كام ساعة.", "A company that doesn't belong to the station. It repairs or maintains something. Its people need a badge for a few hours."),
            ], keep=True),
        ]),
        typ("q_obwohl", 2, I(3, "C"), [
            L("JONAS", "Obwohl zwei Leute unterschrieben haben, kann man keinen Namen lesen.", "مع إن اتنين مضوا، ماحدش يقدر يقرا أي اسم.", "Although two people signed, you can't read a single name."),
        ], T("Ergänze: «… zwei Leute unterschrieben haben, kann man keinen Namen lesen.»", "كمّل: «… zwei Leute unterschrieben haben, kann man keinen Namen lesen.»", "Complete: «… zwei Leute unterschrieben haben, kann man keinen Namen lesen.»"),
            ["Obwohl", "obwohl"],
            T("Richtig: «obwohl» leitet einen Nebensatz ein (Verb am Ende). Es zeigt einen Gegensatz – wie «trotzdem», aber im Nebensatz.", "صح: «obwohl» بتبدأ جملة تابعة (الفعل في الآخر). بتوضّح تناقض – زي «trotzdem»، بس في جملة تابعة.", "Right: «obwohl» starts a subordinate clause (verb at the end). It shows a contrast – like «trotzdem», but in a clause."),
            T("Gegensatz + Nebensatz: o _ _ _ _ _.", "تناقض + جملة تابعة: o _ _ _ _ _.", "Contrast + clause: o _ _ _ _ _."),
            T("Obwohl …, …", "Obwohl …, …", "Obwohl …, …"),
            T("obwohl: Gegensatz im Nebensatz", "obwohl: تناقض في جملة تابعة", "obwohl: contrast in a clause"), "obwohl",
            fx={"learn": learn(("obwohl", "مع إن", "although"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Zwei Unterschriften. Eine gehört dem Pförtner, der den Ausweis ausgegeben hat. Die andere dem Mann von der Firma. Beide unlesbar – vielleicht mit Absicht.", "إمضتين. واحدة بتاعة البواب اللي سلّم الكارنيه. والتانية بتاعة الراجل اللي من الشركة. الاتنين مش مقروءين – يمكن بقصد.", "Two signatures. One belongs to the porter who issued the badge. The other to the man from the company. Both unreadable – maybe on purpose."),
        ], fx={"clues": ["two_signatures"]}),
        shot("gate", 3, I(4, "A"), [
            L("N", "Das Pförtnerhaus am Rand vom Gelände. Für den alten Teil des Bahnhofs braucht Mira heute Nacht selbst einen Ersatzausweis.", "كشك البواب على طرف المكان. عشان تدخل الجزء القديم من المحطة، ميرا محتاجة النهارده كارنيه مؤقت هي كمان.", "The gatehouse at the edge of the grounds. For the old part of the station Mira needs a temporary badge herself tonight."),
        ], hot=spot("card", 10, 66, 16, 16, T("Der Ersatzausweis", "الكارنيه المؤقت", "The temporary badge"), I(4, "C"), [
            L("N", "Der Ersatzausweis: weiß, mit Hologramm, ohne Namen. Genau wie damals. Auf der Hülle sind noch Fingerabdrücke von jemand anderem.", "الكارنيه المؤقت: أبيض، عليه هولوجرام، من غير اسم. زي زمان بالظبط. وعلى الجراب لسه بصمات حد تاني.", "The temporary badge: white, with a hologram, no name. Just like back then. There are still someone else's fingerprints on the holder."),
        ], fx={"clues": ["same_badge_type"], "check": {"pass": "done"}})),
        quiz("q_wo", 3, I(4, "B"), [
            L("MIRA", "Entschuldigung, können Sie mir sagen, wo die alten Rückgabescheine sind?", "لو سمحت، ممكن تقولّي إيصالات الإرجاع القديمة فين؟", "Excuse me, can you tell me where the old return slips are?"),
        ], T("Welche Frage ist richtig?", "أنهي سؤال صح؟", "Which question is correct?"), [
            A("ok", "Können Sie mir sagen, wo die Scheine sind?", "Können Sie mir sagen, wo die Scheine sind?", "Können Sie mir sagen, wo die Scheine sind?", True, T("Richtig: höflich und indirekt – das Verb «sind» steht am Ende.", "صح: بأدب وغير مباشر – الفعل «sind» في الآخر.", "Right: polite and indirect – the verb «sind» is at the end.")),
            A("direct", "Können Sie mir sagen, wo sind die Scheine?", "Können Sie mir sagen, wo sind die Scheine?", "Können Sie mir sagen, wo sind die Scheine?", False, T("Nach «Können Sie mir sagen» kommt ein Nebensatz: das Verb muss ans Ende.", "بعد «Können Sie mir sagen» بتيجي جملة تابعة: الفعل لازم يروح الآخر.", "After «Können Sie mir sagen» comes a clause: the verb must go to the end.")),
            A("mixed", "Können Sie mir sagen, die Scheine wo sind?", "Können Sie mir sagen, die Scheine wo sind?", "Können Sie mir sagen, die Scheine wo sind?", False, T("Das Fragewort «wo» steht ganz vorne im Nebensatz.", "كلمة السؤال «wo» بتيجي أول الجملة التابعة.", "The question word «wo» comes first in the clause.")),
        ], T("…, wo … sind.", "…, wo … sind.", "…, wo … sind."),
            T("Höfliche indirekte Frage: Können Sie mir sagen, wo …?", "سؤال غير مباشر بأدب: Können Sie mir sagen, wo …?", "Polite indirect question: Können Sie mir sagen, wo …?"), "indirekte_frage_w",
            fx={"learn": learn(("Können Sie mir sagen, wo …?", "ممكن تقولّي فين …؟", "Can you tell me where …?"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Mein Ersatzausweis. Gültig bis sechs Uhr morgens. Damals hat jemand genau so einen bekommen. Und ihn nie zurückgegeben.", "الكارنيه المؤقت بتاعي. صالح لحد الساعة ستة الصبح. زمان حد أخد واحد زيه بالظبط. وعمره ما رجّعه.", "My temporary badge. Valid until six in the morning. Back then someone got exactly one like it. And never returned it."),
        ]),
        shot("board", 4, I(5, "A"), [
            L("N", "Hinten im Archiv hängt eine Pinnwand. Für jeden Ersatzausweis gibt es einen Rückgabeschein. Die meisten sind abgehakt.", "ورا في الأرشيف فيه لوحة دبابيس. لكل كارنيه مؤقت فيه إيصال إرجاع. أغلبهم متعلّم عليهم.", "At the back of the archive hangs a pinboard. For every temporary badge there's a return slip. Most are ticked off."),
        ]),
        order("q_nie", 4, I(5, "B"), [
            L("MIRA", "Nur ein Schein hängt seit zwanzig Jahren hier. Nummer siebzehn.", "إيصال واحد بس متعلّق هنا من عشرين سنة. رقم سبعتاشر.", "Only one slip has been hanging here for twenty years. Number seventeen."),
        ], T("Was ist mit Ausweis 17? Bau den Satz im Passiv.", "إيه حكاية كارنيه 17؟ ركّب الجملة بالمبني للمجهول.", "What about badge 17? Build the sentence in the passive."),
            [("returned", "zurückgegeben"), ("never", "nie"), ("was", "wurde"), ("badge", "Der Ausweis")], ["badge", "was", "never", "returned"],
            T("Richtig: «Der Ausweis wurde nie zurückgegeben.» «nie» steht vor dem Partizip am Ende.", "صح: «Der Ausweis wurde nie zurückgegeben.» «nie» قبل التصريف التالت اللي في الآخر.", "Right: «Der Ausweis wurde nie zurückgegeben.» «nie» comes before the participle at the end."),
            T("Subjekt – wurde – nie – Partizip.", "الفاعل – wurde – nie – التصريف التالت.", "Subject – wurde – nie – participle."),
            T("Der Ausweis wurde …", "Der Ausweis wurde …", "Der Ausweis wurde …"),
            T("Passiv Präteritum mit «nie»", "المبني للمجهول في الماضي مع «nie»", "Past passive with «nie»"), "passiv_nie",
            fx={"clues": ["slip17_open"]}),
        timed("slip", 4, I(5, "C"), [
            L("N", "Der Rückgabeschein für Ausweis 17: alle Kästchen leer. Nur ein runder Stempel: «Ansagesystem – Wartung». Der Pförtner kommt gleich zurück.", "إيصال الإرجاع لكارنيه 17: كل الخانات فاضية. بس ختم مدوّر: «سيستم النداءات – الصيانة». والبواب راجع دلوقتي.", "The return slip for badge 17: all boxes empty. Only a round stamp: «Announcement system – maintenance». The porter will be back any moment."),
        ], [
            {"id": "photo", "de": "Den Schein fotografieren", "ar": "أصوّر الإيصال", "en": "Photograph the slip", "fx": {"flags": {"c17_photo": True}, "clues": ["slip_photo"]}},
            {"id": "take", "de": "Den Schein mitnehmen", "ar": "آخد الإيصال معايا", "en": "Take the slip with me", "fx": {"flags": {"c17_take": True}, "stress": 2, "confidence": 1}},
            {"id": "ask", "de": "Den Pförtner nach dem Stempel fragen", "ar": "أسأل البواب عن الختم", "en": "Ask the porter about the stamp", "fx": {"flags": {"c17_ask": True}, "confidence": 1}},
        ], "photo"),
        shot("end", 4, I(5, "D"), [
            L("N", "Das Foto ist scharf. Der Stempel, das Datum, die leeren Kästchen. Der Schein hängt wieder an seinem Platz.", "الصورة واضحة. الختم، والتاريخ، والخانات الفاضية. والإيصال رجع مكانه.", "The photo is sharp. The stamp, the date, the empty boxes. The slip hangs in its place again.", when={"c17_photo": True}),
            L("N", "Der Schein ist in Miras Tasche. Auf der Pinnwand ist jetzt eine Lücke. Morgen wird jemand sie sehen.", "الإيصال في شنطة ميرا. وفي اللوحة دلوقتي مكان فاضي. بكرة حد هياخد باله.", "The slip is in Mira's bag. There's now a gap on the pinboard. Tomorrow someone will notice it.", when={"c17_take": True}),
            L("N", "Der Pförtner zuckt mit den Schultern: «Wartung? Die kamen damals nur, wenn die Betriebsleitung sie bestellt hat. Mit Formular.»", "البواب بيهز كتافه: «صيانة؟ دول زمان ماكانوش بييجوا غير لما إدارة التشغيل تطلبهم. باستمارة.»", "The porter shrugs: «Maintenance? Back then they only came when operations management ordered them. With a form.»", when={"c17_ask": True}),
            L("MIRA", "Ausweis 17 gehörte der Wartungsfirma vom Ansagesystem. Jemand von außen war in der Nacht drin. Ich will wissen, was er dort gemacht hat. Und wer ihn bestellt hat.", "كارنيه 17 كان بتاع شركة صيانة سيستم النداءات. حد من برّه كان جوه الليلة دي. عايزة أعرف عمل إيه هناك. ومين طلبه.", "Badge 17 belonged to the announcement system's maintenance company. Someone from outside was inside that night. I want to know what he did there. And who ordered him."),
        ], fx={"flags": {"hook_c17": True}, "journal": T("Ersatzausweis 17 wurde um 23:30 an einen Techniker der Wartungsfirma vom Ansagesystem ausgegeben – zwei unlesbare Unterschriften, nie zurückgegeben. Auf dem Rückgabeschein nur der Stempel «Ansagesystem – Wartung».", "الكارنيه المؤقت 17 اتسلّم الساعة 23:30 لفني من شركة صيانة سيستم النداءات – إمضتين مش مقروءين، وماترجعش أبدًا. على إيصال الإرجاع بس ختم «سيستم النداءات – الصيانة».", "Temporary badge 17 was issued at 23:30 to a technician of the announcement system's maintenance company – two unreadable signatures, never returned. The return slip only has the stamp «Announcement system – maintenance».")}),
    ],
    [("jonas", I(1, "B")), ("mira", I(1, "D"))],
    [T("Die Archivtür prüfen", "تفحص باب الأرشيف", "Check the archive door") | {"id": "door"}, T("Die Ausgabeliste lesen", "تقرا كشف التسليم", "Read the issue list") | {"id": "list"},
     T("Einen Ersatzausweis holen", "تاخد كارنيه مؤقت", "Get a temporary badge") | {"id": "pass"}],
    [{"id": "security", "x": 30, "y": 50, **T("Sicherheit", "الأمن", "Security")}, {"id": "gate", "x": 15, "y": 75, **T("Pförtnerhaus", "كشك البواب", "Gatehouse")}],
    I(2, "A"), I(4, "C"),
    nxt=T("Der Alarm", "الإنذار", "The Alarm"),
)
