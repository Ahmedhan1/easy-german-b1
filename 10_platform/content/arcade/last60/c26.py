# THE LAST 60 SECONDS – Chapter 26 «Die Anhörung» (season 6 «Die Entscheidung», B2.1)
# The city review commission hears Mira on file L60 in the town hall. Three binders: the night, the papers, the tape.
# Formal language: the minutes report in Konjunktiv I, the commission speaks in nominal style. The expert explains how
# the copy will be checked against the original; Adrian Voss has declared himself available. The stand-by pages were
# never delivered. The commission adjourns – not rejected.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 26
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Anhörung", "جلسة الاستماع", "The Hearing"),
    T("Zwanzig Jahre lang hat niemand gefragt. Heute fragt eine Kommission. Offiziell. Mit Protokoll.", "عشرين سنة محدش سأل. النهارده لجنة بتسأل. رسمي. وبمحضر.", "For twenty years nobody asked. Today a commission asks. Officially. With minutes."),
    T("Konjunktiv I (indirekte Rede), Nominalstil, Partizipialattribut", "الـ Konjunktiv I (الكلام المنقول)، أسلوب الأسماء، الصفة من اسم المفعول", "Konjunktiv I (reported speech), nominal style, participial attribute"),
    "B2.1", "16:00",
    [T("Die Ordner", "الملفات", "The binders"), T("Das Pult", "المنصة", "The lectern"), T("Die Kommission", "اللجنة", "The commission"),
     T("Der dicke Ordner", "الملف التخين", "The thick binder"), T("Die Vertagung", "التأجيل", "The adjournment")],
    [
        shot("hall", 0, I(1, "A"), [
            L("N", "Das Rathaus. Ein Saal mit dunklem Holz und grünen Lampen. In einer Stunde beginnt die Anhörung zur Akte L sechzig. Mira legt die Ordner in Reihenfolge.", "مبنى البلدية. قاعة خشبها غامق ولمباتها خضرا. بعد ساعة جلسة الاستماع للملف L ستين هتبدأ. ميرا بترتّب الملفات.", "The town hall. A hall with dark wood and green lamps. In an hour the hearing on file L sixty begins. Mira puts the binders in order."),
        ]),
        shot("binders", 0, I(1, "B"), [
            L("MIRA", "Drei Ordner: die Nacht, die Papiere, das Band. Wenn ich die Reihenfolge verliere, verliere ich die Kommission.", "تلات ملفات: الليلة، والورق، والشريط. لو الترتيب ضاع مني، اللجنة هتضيع مني.", "Three binders: the night, the papers, the tape. If I lose the order, I lose the commission."),
        ], hot=spot("desk", 40, 58, 36, 16, T("Die Ordner", "الملفات", "The binders"), I(1, "C"), [
            L("N", "Drei schwarze Ordner, ein Mikrofon, eine Karaffe Wasser. Und ein Blatt mit einer Tonwelle: Evas sechzig Sekunden, ausgedruckt.", "تلات ملفات سودا، وميكروفون، ودورق مية. وورقة عليها موجة صوت: الستين ثانية بتوع إيفا، مطبوعين.", "Three black binders, a microphone, a carafe of water. And a sheet with a sound wave: Eva's sixty seconds, printed out."),
        ], fx={"clues": ["three_binders"], "check": {"prepare": "done"}, "learn": learn(("die Anhörung, -en", "جلسة الاستماع", "hearing"),)})),
        quiz("q_konj1", 0, I(1, "D"), [
            L("LENA", "Denken Sie daran: Im Protokoll wird stehen: «Die Zeugin erklärt, sie habe das Band nicht verändert.» Nicht «hat». «Habe».", "افتكري: في المحضر هيتكتب: «الشاهدة بتقرّر إنها ماغيّرتش الشريط.» مش «hat». «habe».", "Remember: the minutes will say: «The witness states that she has not altered the tape.» Not «hat». «Habe»."),
        ], T("Warum steht im Protokoll «habe» und nicht «hat»?", "ليه في المحضر «habe» مش «hat»؟", "Why do the minutes say «habe» and not «hat»?"), [
            A("reported", "Es ist indirekte Rede: Das Protokoll gibt neutral wieder, was Mira sagt.", "ده كلام منقول: المحضر بينقل بحياد اللي ميرا قالته.", "It's reported speech: the minutes neutrally reproduce what Mira says.", True, T("Richtig: Konjunktiv I (sie habe, er sei) ist die Form der indirekten Rede in offiziellen Texten und Nachrichten.", "صح: الـ Konjunktiv I (sie habe, er sei) هو شكل الكلام المنقول في النصوص الرسمية والأخبار.", "Right: Konjunktiv I (sie habe, er sei) is the form of reported speech in official texts and the news.")),
            A("past", "Weil es Vergangenheit ist.", "عشان ده ماضي.", "Because it's past tense.", False, T("Die Zeit ist dieselbe. Der Unterschied: Wer spricht? Hier berichtet das Protokoll.", "الزمن هو هو. الفرق: مين بيتكلم؟ هنا المحضر هو اللي بينقل.", "The tense is the same. The difference: who is speaking? Here the minutes report.")),
            A("wish", "Weil es ein Wunsch ist.", "عشان دي أمنية.", "Because it's a wish.", False, T("Wünsche drückt man mit Konjunktiv II aus (hätte, würde). «habe» ist Konjunktiv I.", "الأماني بتتقال بالـ Konjunktiv II (hätte, würde). «habe» دي Konjunktiv I.", "Wishes use Konjunktiv II (hätte, würde). «habe» is Konjunktiv I.")),
        ], T("Protokoll = indirekte Rede", "المحضر = كلام منقول", "minutes = reported speech"),
            T("Konjunktiv I: sie habe, er sei", "الـ Konjunktiv I: sie habe، er sei", "Konjunktiv I: sie habe, er sei"), "konj1",
            fx={"learn": learn(("Sie sagt, sie habe …", "بتقول إنها …", "She says she has …"),), "rel": {"lena": 1}}),
        explore("room", 1, I(2, "A"), L("N", "Der Saal füllt sich noch nicht. Ein Pult, Stuhlreihen, die Bank der Kommission, große Fenster zum Hafen. Sieh dich um.", "القاعة لسه مااتملتش. منصة، وصفوف كراسي، ومقاعد اللجنة، وشبابيك كبيرة على الميناء. بص حواليك.", "The hall isn't filling up yet. A lectern, rows of chairs, the commission's bench, big windows onto the harbour. Look around."), [
            spot("lectern", 34, 28, 14, 46, T("Das Pult", "المنصة", "The lectern"), I(2, "B"), [
                L("MIRA", "Am Pult. Kein Papier in der Hand. Nur die Zeitleiste im Kopf. Dreiundzwanzig Uhr dreißig bis null Uhr fünfzehn.", "عند المنصة. مافيش ورق في إيدي. الخط الزمني بس في دماغي. من إحداشر ونص لحد اتناشر وربع.", "At the lectern. No paper in my hand. Only the timeline in my head. Twenty-three thirty to zero fifteen."),
            ], fx={"check": {"room": "done"}}),
            spot("bench", 50, 30, 40, 20, T("Die Bank der Kommission", "مقاعد اللجنة", "The commission's bench"), I(2, "C"), [
                L("N", "Von der Bank der Kommission aus sieht das Pult klein aus. Und die Frau dahinter sehr allein.", "من مقاعد اللجنة المنصة شكلها صغير. والست اللي وراها شكلها لوحدها خالص.", "From the commission's bench the lectern looks small. And the woman behind it very alone."),
            ]),
            spot("window", 2, 8, 26, 32, T("Das Fenster", "الشباك", "The window"), I(2, "D"), [
                L("MIRA", "Draußen der Hafen. Irgendwo da unten liegt R siebzehn. Zwanzig Jahre im Wasser – und jetzt im Rathaus.", "برّه الميناء. في حتة تحت هناك R سبعتاشر. عشرين سنة جنب المية – ودلوقتي في البلدية.", "Outside, the harbour. Somewhere down there is R seventeen. Twenty years by the water – and now in the town hall."),
            ]),
        ]),
        shot("panel", 2, I(3, "A"), [
            L("N", "Die Kommission nimmt Platz: eine Vorsitzende, ein Gutachter für Tontechnik, eine Protokollführerin. Die Tür wird geschlossen.", "اللجنة بتقعد: رئيسة، وخبير في هندسة الصوت، وكاتبة محضر. والباب بيتقفل.", "The commission takes its seats: a chairwoman, an expert in sound engineering, a minute-taker. The door is closed."),
        ]),
        talk("vorstalk", 2, I(3, "B"), "vors", [
            L("VORS", "Frau Weiss, die Kommission hat Ihre Akte gelesen. Bevor wir beginnen: Haben Sie Fragen zum Verfahren?", "مدام فايس، اللجنة قرت ملفك. قبل ما نبدأ: عندك أسئلة عن الإجراءات؟", "Ms Weiss, the commission has read your file. Before we begin: do you have questions about the procedure?"),
        ], [
            O("check", "Wie läuft die Prüfung des Bandes ab?", "مراجعة الشريط هتمشي إزاي؟", "How will the tape be examined?", [
                L("GUT", "Wir vergleichen die Kopie mit dem Original, Sekunde für Sekunde. Die Prüfung der Echtheit dauert etwa zwei Wochen.", "هنقارن النسخة بالأصل، ثانية بثانية. والتأكد من إنه أصلي هياخد حوالي أسبوعين.", "We compare the copy with the original, second by second. The authenticity check takes about two weeks."),
            ], fx={"clues": ["authenticity_check"], "check": {"hearing": "done"}}),
            O("voss", "Wird Adrian Voss auch angehört?", "أدريان فوس هيتسمع هو كمان؟", "Will Adrian Voss be heard too?", [
                L("VORS", "Herr Voss hat schriftlich erklärt, er stehe der Kommission jederzeit zur Verfügung. Er wird nächste Woche angehört.", "السيد فوس قرّر كتابةً إنه تحت أمر اللجنة في أي وقت. وهيتسمع الأسبوع الجاي.", "Mr Voss has declared in writing that he is at the commission's disposal at any time. He will be heard next week."),
            ], fx={"clues": ["voss_hearing"], "rel": {"adrian": 1}}),
            O("word", "Was heißt «sachlich»?", "يعني إيه «sachlich»؟", "What does «sachlich» mean?", [
                L("VORS", "Nur Tatsachen. Keine Gefühle, keine Vermutungen. Was man belegen kann.", "حقايق بس. لا مشاعر ولا تخمينات. اللي تقدري تثبتيه.", "Facts only. No feelings, no guesses. What you can prove."),
            ], keep=True),
        ]),
        typ("q_sei", 2, I(3, "C"), [
            L("GUT", "Für das Protokoll: Der Zeuge Armin Keller sagt, er sei um 23:41 im Stellwerk gewesen und habe den Anruf selbst angenommen.", "عشان المحضر: الشاهد أرمين كيلر بيقول إنه كان في كابينة الإشارات الساعة 23:41 وإنه رد على المكالمة بنفسه.", "For the minutes: the witness Armin Keller says he was in the signal box at 23:41 and took the call himself."),
        ], T("Ergänze die indirekte Rede: «Armin Keller sagt, er … im Stellwerk gewesen.»", "كمّل الكلام المنقول: «Armin Keller sagt, er … im Stellwerk gewesen.»", "Complete the reported speech: «Armin Keller sagt, er … im Stellwerk gewesen.»"),
            ["sei"],
            T("Richtig: Konjunktiv I von «sein»: ich sei, du seist, er sei. Perfekt in der indirekten Rede: er sei … gewesen.", "صح: الـ Konjunktiv I من «sein»: ich sei، du seist، er sei. والـ Perfekt في الكلام المنقول: er sei … gewesen.", "Right: Konjunktiv I of «sein»: ich sei, du seist, er sei. Perfect in reported speech: er sei … gewesen."),
            T("Nicht «ist», sondern Konjunktiv I von «sein».", "مش «ist»، لأ الـ Konjunktiv I من «sein».", "Not «ist» but Konjunktiv I of «sein»."),
            T("s _ _", "s _ _", "s _ _"),
            T("Konjunktiv I: er sei", "الـ Konjunktiv I: er sei", "Konjunktiv I: er sei"), "konj1_sei",
            fx={"learn": learn(("er sei gewesen", "إنه كان (منقول)", "that he had been"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("VORS", "Die Kommission stellt fest: Die Zeitangaben im Bericht von damals sind nicht nachvollziehbar. Eine Überprüfung ist erforderlich.", "اللجنة بتقرّر: الأوقات اللي في تقرير زمان مش ممكن نتتبّعها. ولازم مراجعة.", "The commission notes: the times given in the original report cannot be traced. A review is required."),
        ], fx={"clues": ["times_not_traceable"]}),
        shot("pause", 3, I(4, "A"), [
            L("N", "Pause. Im Nebenraum zeigt ein großer Bildschirm die Daten der Nacht. Mira blättert durch den dicksten Ordner.", "استراحة. في الأوضة اللي جنبها شاشة كبيرة بتعرض بيانات الليلة. ميرا بتقلّب في أتخن ملف.", "A break. In the side room a big screen shows the data of the night. Mira leafs through the thickest binder."),
        ], hot=spot("thick", 24, 60, 40, 24, T("Der dicke Ordner", "الملف التخين", "The thick binder"), I(4, "C"), [
            L("N", "Fünfhundert Seiten. Jede mit Lenas Stempel und einer Nummer. Nur die Seiten zur Bereitschaft der Betriebsleitung sind leer: «nicht geliefert».", "خمسمية صفحة. كل واحدة عليها ختم لينا ورقم. بس صفحات احتياطي إدارة التشغيل فاضية: «لم يُسلَّم».", "Five hundred pages. Each with Lena's stamp and a number. Only the pages on the operations management stand-by are empty: «not delivered»."),
        ], fx={"clues": ["standby_not_delivered"], "check": {"binder": "done"}})),
        quiz("q_nominal", 3, I(4, "B"), [
            L("VORS", "Nach Prüfung der Unterlagen ist eine Entscheidung vor Ende des Monats nicht möglich.", "بعد مراجعة المستندات، القرار قبل آخر الشهر مش ممكن.", "After examination of the documents, a decision before the end of the month is not possible."),
        ], T("Was bedeutet der Satz der Vorsitzenden?", "جملة الرئيسة معناها إيه؟", "What does the chairwoman's sentence mean?"), [
            A("later", "Wenn die Unterlagen geprüft sind, kann man nicht vor Monatsende entscheiden.", "لما المستندات تتراجع، مش هينفع يقرروا قبل آخر الشهر.", "Once the documents have been examined, they can't decide before the end of the month.", True, T("Richtig: Nominalstil – «nach Prüfung» = nachdem geprüft wurde; «eine Entscheidung ist nicht möglich» = man kann nicht entscheiden.", "صح: أسلوب الأسماء – «nach Prüfung» = بعد ما يتراجع؛ «eine Entscheidung ist nicht möglich» = مش هينفع يقرروا.", "Right: nominal style – «nach Prüfung» = after it has been examined; «eine Entscheidung ist nicht möglich» = they can't decide.")),
            A("now", "Die Kommission entscheidet heute.", "اللجنة هتقرّر النهارده.", "The commission decides today.", False, T("«nicht möglich vor Ende des Monats» – also nicht heute.", "«nicht möglich vor Ende des Monats» – يعني مش النهارده.", "«nicht möglich vor Ende des Monats» – so not today.")),
            A("never", "Es wird nie eine Entscheidung geben.", "عمره ما هيبقى فيه قرار.", "There will never be a decision.", False, T("Nur nicht vor Monatsende. Danach schon.", "بس مش قبل آخر الشهر. بعدها آه.", "Only not before the end of the month. After that, yes.")),
        ], T("Nomen statt Verb: Prüfung = prüfen", "اسم بدل فعل: Prüfung = prüfen", "noun instead of verb: Prüfung = prüfen"),
            T("Nominalstil: nach Prüfung, vor Ende", "أسلوب الأسماء: nach Prüfung، vor Ende", "Nominal style: nach Prüfung, vor Ende"), "nominalstil",
            fx={"learn": learn(("nach Prüfung der Unterlagen", "بعد مراجعة المستندات", "after examination of the documents"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Ende des Monats. Noch vier Wochen. Und jeden Tag erfährt jemand mehr, dass wir das Band haben.", "آخر الشهر. لسه أربع أسابيع. وكل يوم حد زيادة بيعرف إن الشريط معانا.", "End of the month. Four more weeks. And every day someone else learns that we have the tape."),
        ]),
        shot("evening", 4, I(5, "A"), [
            L("N", "Am Abend sitzen nur noch die Vorsitzende und der Gutachter am langen Tisch. Sie bitten Mira dazu. Hinter dem Fenster geht die Sonne über dem Hafen unter.", "بالليل الرئيسة والخبير بس اللي قاعدين على الترابيزة الطويلة. بيطلبوا من ميرا تقعد معاهم. وورا الشباك الشمس بتغرب على الميناء.", "In the evening only the chairwoman and the expert are still at the long table. They ask Mira to join them. Behind the window the sun sets over the harbour."),
        ]),
        order("q_partizip", 4, I(5, "B"), [
            L("GUT", "Ich habe die Kopie gehört. Elias Kern hat sehr sauber gearbeitet. Das erleichtert unsere Prüfung.", "سمعت النسخة. إلياس كيرن اشتغل نضيف جدًا. وده بيسهّل المراجعة علينا.", "I've listened to the copy. Elias Kern worked very cleanly. That makes our examination easier."),
        ], T("Bau die Nominalgruppe mit Partizip: «das Band, das Elias gereinigt hat».", "ركّب المجموعة الاسمية بالصفة: «das Band, das Elias gereinigt hat».", "Build the noun phrase with a participle: «das Band, das Elias gereinigt hat»."),
            [("tape", "Band"), ("cleaned", "gereinigte"), ("the", "das"), ("by", "von Elias")], ["the", "by", "cleaned", "tape"],
            T("Richtig: «das von Elias gereinigte Band». Partizipialattribut: Artikel – Ergänzung – Partizip als Adjektiv – Nomen.", "صح: «das von Elias gereinigte Band». الصفة من اسم المفعول: الأداة – التكملة – اسم المفعول كصفة – الاسم.", "Right: «das von Elias gereinigte Band». Participial attribute: article – complement – participle as adjective – noun."),
            T("Der Artikel steht vorne, das Nomen ganz hinten.", "الأداة في الأول، والاسم في الآخر خالص.", "The article goes first, the noun right at the end."),
            T("das von … gereinigte …", "das von … gereinigte …", "das von … gereinigte …"),
            T("Partizipialattribut", "الصفة من اسم المفعول", "Participial attribute"), "partizipialattribut",
            fx={"rel": {"elias": 1}}),
        timed("original", 4, I(5, "C"), [
            L("VORS", "Frau Weiss, wir brauchen das Original. Geben Sie es heute ab – oder erst nach der Prüfung der Kopie?", "مدام فايس، محتاجين الأصل. هتسلّميه النهارده – ولا بعد مراجعة النسخة؟", "Ms Weiss, we need the original. Will you hand it in today – or only after the copy has been examined?"),
        ], [
            {"id": "today", "de": "Heute – die Kommission soll alles haben", "ar": "النهارده – اللجنة لازم يبقى معاها كل حاجة", "en": "Today – the commission should have everything", "fx": {"flags": {"c26_today": True}, "rel": {"lena": 1}, "stress": 1}},
            {"id": "later", "de": "Erst nach der Prüfung der Kopie", "ar": "بعد مراجعة النسخة بس", "en": "Only after the copy has been examined", "fx": {"flags": {"c26_later": True}, "confidence": 1}},
            {"id": "elias", "de": "Nur im Beisein von Elias", "ar": "بس في وجود إلياس", "en": "Only in Elias's presence", "fx": {"flags": {"c26_elias": True}, "rel": {"elias": 1}}},
        ], "later"),
        shot("end", 4, I(5, "D"), [
            L("VORS", "Einverstanden. Das Original wird morgen unter Aufsicht der Kommission versiegelt. Vielen Dank für Ihr Vertrauen.", "موافقين. الأصل هيتختم بكرة تحت إشراف اللجنة. شكرًا على ثقتك.", "Agreed. The original will be sealed tomorrow under the commission's supervision. Thank you for your trust.", when={"c26_today": True}),
            L("VORS", "Das ist vernünftig. Wir prüfen zuerst die Kopie. Bewahren Sie das Original bis dahin sicher auf.", "ده منطقي. هنراجع النسخة الأول. احتفظي بالأصل في أمان لحد ساعتها.", "That's sensible. We'll examine the copy first. Keep the original safe until then.", when={"c26_later": True}),
            L("GUT", "Gute Idee. Wer das Band gereinigt hat, soll auch dabei sein, wenn es geprüft wird. Ich rufe Herrn Kern selbst an.", "فكرة كويسة. اللي نضّف الشريط لازم يبقى موجود وهو بيتراجع. أنا هتصل بالسيد كيرن بنفسي.", "Good idea. Whoever cleaned the tape should also be present when it is examined. I'll call Mr Kern myself.", when={"c26_elias": True}),
            L("VORS", "Die Kommission vertagt sich. Frau Weiss, Sie haben uns überzeugt, dass es diese Nacht gab. Ob sie so war, wie Sie sagen, prüfen wir.", "اللجنة بتأجّل الجلسة. مدام فايس، إنتي أقنعتينا إن الليلة دي حصلت. أما هل حصلت زي ما بتقولي، فده هنراجعه.", "The commission adjourns. Ms Weiss, you have convinced us that this night happened. Whether it was as you say, we will examine."),
            L("MIRA", "Vertagt. Nicht abgelehnt. Das ist mehr, als Mama vor zwanzig Jahren bekommen hat.", "متأجّلة. مش مرفوضة. وده أكتر من اللي ماما خدته من عشرين سنة.", "Adjourned. Not rejected. That's more than Mum got twenty years ago."),
        ], fx={"flags": {"hook_c26": True}, "journal": T("Anhörung im Rathaus. Die Kommission stellt fest, die Zeitangaben im alten Bericht seien nicht nachvollziehbar. Die Echtheit des Bandes wird in etwa zwei Wochen geprüft. Adrian Voss stehe zur Verfügung. Die Seiten zur Bereitschaft der Betriebsleitung wurden nie geliefert. Die Kommission vertagt sich.", "جلسة استماع في البلدية. اللجنة بتقرّر إن الأوقات في التقرير القديم مش ممكن تتتبّع. التأكد من إن الشريط أصلي هياخد حوالي أسبوعين. أدريان فوس تحت أمر اللجنة. صفحات احتياطي إدارة التشغيل عمرها ما اتسلّمت. واللجنة أجّلت.", "Hearing at the town hall. The commission notes that the times in the old report cannot be traced. The tape's authenticity will be checked in about two weeks. Adrian Voss is said to be available. The pages on the operations management stand-by were never delivered. The commission adjourns.")}),
    ],
    [("mira", I(1, "D"))],
    [T("Die Ordner vorbereiten", "تجهّز الملفات", "Prepare the binders") | {"id": "prepare"}, T("Den Saal kennenlernen", "تتعرّف على القاعة", "Get to know the hall") | {"id": "room"},
     T("Das Verfahren klären", "توضّح الإجراءات", "Clarify the procedure") | {"id": "hearing"}, T("Den dicken Ordner prüfen", "تفحص الملف التخين", "Check the thick binder") | {"id": "binder"}],
    [{"id": "hall", "x": 40, "y": 45, **T("Saal", "القاعة", "Hall")}, {"id": "side", "x": 75, "y": 55, **T("Nebenraum", "الأوضة اللي جنبها", "Side room")}],
    I(2, "A"), I(3, "C"),
    nxt=T("Das Dossier", "الملف السري", "The Dossier"),
)
