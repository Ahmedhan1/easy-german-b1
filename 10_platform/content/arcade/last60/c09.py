# THE LAST 60 SECONDS – Chapter 9 «Wasser» (season 2 «Stadt in Gefahr», A2.1)
# On the old stairs a waterline: the night of train 17 the tunnel flooded. The official report says «no incident»,
# but an invoice for pumps is dated two days earlier. On the scanner two stamp rings overlap: one is fresher – the
# report was stamped later. A red folder lies under the evidence board.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 9
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Wasser", "ميّه", "Water"),
    T("Eine Linie an der Wand erzählt, was in jener Nacht wirklich passiert ist.", "خط على الحيطة بيحكي اللي حصل بجد في الليلة دي.", "A line on the wall tells what really happened that night."),
    T("Datum und Ordinalzahlen, dass, vorher/nachher", "التاريخ والأعداد الترتيبية، dass، قبل/بعد", "dates and ordinals, dass, before/after"),
    "A2.1", "00:20",
    [T("Die Treppe", "السلم", "The stairs"), T("Der Bericht", "التقرير", "The report"), T("Die Rechnung", "الفاتورة", "The invoice"),
     T("Der Scanner", "السكانر", "The scanner"), T("Die Wand", "الحيطة", "The board")],
    [
        shot("stairs", 0, I(1, "A"), [
            L("N", "Zwanzig nach zwölf. Mit dem Foto vom alten Plan findet ihr die Treppe hinter der Stahltür. Elias hat sie offen gelassen.", "اتناشر وتلت. بصورة الخريطة القديمة بتلاقوا السلم اللي ورا الباب الصلب. إلياس سابه مفتوح.", "Twenty past twelve. With the photo of the old plan you find the stairs behind the steel door. Elias left it open."),
        ], fx={"clues": ["elias_left_open"]}),
        shot("line", 0, I(1, "B"), [
            L("NIKA", "Mira, schau mal hier an der Wand. Eine gerade Linie. Überall auf der gleichen Höhe.", "ميرا، بصي هنا على الحيطة. خط مستقيم. في كل حتة على نفس الارتفاع.", "Mira, look here on the wall. A straight line. Everywhere at the same height."),
        ], hot=spot("water", 34, 46, 30, 22, T("Die Linie", "الخط", "The line"), I(1, "C"), [
            L("N", "Ein dunkler Rand im Beton. So eine Linie macht nur Wasser, das lange stand.", "حرف غامق في الخرسانة. خط زي ده مايعملوش غير ميّه فضلت واقفة كتير.", "A dark edge in the concrete. Only water that stood for a long time makes a line like that."),
        ], fx={"clues": ["waterline"], "learn": learn(("das Wasser", "الميّه", "water"), ("der Beton", "الخرسانة", "concrete"))})),
        quiz("q_high", 0, I(1, "D"), [
            L("NIKA", "Das Wasser stand bis hier. Ein Meter zwanzig hoch. Auf einem Gleis, wo Menschen auf einen Zug warten.", "الميّه كانت لحد هنا. متر وعشرين. على رصيف الناس بتستنى فيه قطر.", "The water stood up to here. One metre twenty high. On a platform where people wait for a train."),
        ], T("Wie hoch stand das Wasser?", "الميّه كانت عالية قد إيه؟", "How high did the water stand?"), [
            A("120", "einen Meter zwanzig", "متر وعشرين", "one metre twenty", True, T("Richtig: «ein Meter zwanzig» = 1,20 m.", "صح: «ein Meter zwanzig» = 1,20 متر.", "Right: «ein Meter zwanzig» = 1.20 m.")),
            A("20", "zwanzig Zentimeter", "عشرين سنتي", "twenty centimetres", False, T("Nika sagt «ein Meter zwanzig», nicht nur «zwanzig».", "نيكا قالت «متر وعشرين»، مش «عشرين» بس.", "Nika says «ein Meter zwanzig», not just «zwanzig».")),
            A("2", "zwei Meter", "مترين", "two metres", False, T("Hör noch einmal: «ein Meter …».", "اسمع تاني: «ein Meter …».", "Listen again: «ein Meter …».")),
        ], T("Erst Meter, dann Zentimeter.", "الأول المتر، وبعدين السنتي.", "First metres, then centimetres."),
            T("Maße: ein Meter zwanzig", "المقاسات: متر وعشرين", "Measurements: one metre twenty"), "measures",
            fx={"learn": learn(("ein Meter zwanzig", "متر وعشرين", "one metre twenty"), ("hoch", "عالي", "high"))}),
        explore("report", 1, I(2, "A"), L("N", "Oben im Archiv sucht ihr den Bericht über die Nacht mit Zug siebzehn. Sieh dich um.", "فوق في الأرشيف بتدوّروا على تقرير ليلة قطر سبعتاشر. بص حواليك.", "Up in the archive you look for the report on the night of train seventeen. Look around."), [
            spot("folder", 42, 72, 20, 16, T("Der Bericht", "التقرير", "The report"), I(2, "C"), [
                L("N", "Ein Bericht, drei Seiten. Auf Seite eins steht: «Keine besonderen Vorkommnisse». Ein Kästchen ist leer: «Wasserschaden».", "تقرير، تلات صفحات. في الصفحة الأولى مكتوب: «مفيش أحداث خاصة». فيه خانة فاضية: «ضرر من الميّه».", "A report, three pages. Page one says: «No special incidents». One box is empty: «Water damage»."),
            ], fx={"clues": ["report_no_incident"], "check": {"report": "done"}, "learn": learn(("der Bericht, -e", "التقرير", "report"), ("keine besonderen Vorkommnisse", "مفيش أحداث خاصة", "no special incidents"))}),
            spot("nika", 84, 30, 12, 42, T("Nika", "نيكا", "Nika"), I(2, "B"), [
                L("NIKA", "Blätter mal um. Seite zwei ist dünner als die anderen. Anderes Papier.", "اقلبي الصفحة. الصفحة التانية أرفع من الباقي. ورق تاني.", "Turn the page. Page two is thinner than the others. Different paper."),
            ], fx={"clues": ["page_two_different"]}),
            spot("mira", 38, 15, 14, 50, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Keine besonderen Vorkommnisse? Und das Wasser auf der Treppe?", "مفيش أحداث خاصة؟ والميّه اللي على السلم؟", "No special incidents? And the water on the stairs?"),
            ]),
        ]),
        shot("invoice", 2, I(3, "A"), [
            L("N", "Am langen Tisch findet ihr eine Rechnung. Eine Firma hat damals Pumpen geliefert.", "على الترابيزة الطويلة بتلاقوا فاتورة. شركة كانت ورّدت طلمبات ساعتها.", "At the long table you find an invoice. A company delivered pumps back then."),
        ]),
        talk("miratalk", 2, I(3, "B"), "mira", [
            L("MIRA", "Rechnung für drei Wasserpumpen. Notdienst. Nachtzuschlag.", "فاتورة لتلات طلمبات ميّه. خدمة طوارئ. زيادة على الليل.", "Invoice for three water pumps. Emergency service. Night surcharge."),
        ], [
            O("when", "Von wann ist die Rechnung?", "الفاتورة من إمتى؟", "When is the invoice from?", [
                L("MIRA", "Vom ersten März. Der Bericht ist vom dritten März. Die Pumpen kamen zwei Tage vor dem Bericht.", "من أول مارس. والتقرير من تلاتة مارس. الطلمبات جت قبل التقرير بيومين.", "From the first of March. The report is from the third of March. The pumps came two days before the report."),
            ], fx={"clues": ["pumps_before_report"]}),
            O("who", "Wer hat die Pumpen bestellt?", "مين طلب الطلمبات؟", "Who ordered the pumps?", [
                L("MIRA", "Hier steht: «Bestellt von: Betriebsleitung». Nicht von der Technik. Von ganz oben.", "مكتوب هنا: «الطلب من: إدارة التشغيل». مش من الصيانة. من فوق خالص.", "It says here: «Ordered by: operations management». Not by the technicians. From the very top."),
            ], fx={"clues": ["ordered_by_management"]}),
            O("word", "Was ist ein Notdienst?", "يعني إيه Notdienst؟", "What is a Notdienst?", [
                L("MIRA", "Hilfe in der Not, Tag und Nacht. Wenn etwas sofort passieren muss.", "مساعدة في الطوارئ، ليل ونهار. لما حاجة لازم تتعمل فورًا.", "Help in an emergency, day and night. When something has to happen right away."),
            ], fx={"learn": learn(("der Notdienst", "خدمة الطوارئ", "emergency service"),)}, keep=True),
        ]),
        typ("q_date", 2, I(3, "C"), [
            L("MIRA", "Der Bericht sagt: alles normal. Datum: dritter März. Die Rechnung für die Pumpen: erster März.", "التقرير بيقول: كله طبيعي. التاريخ: تلاتة مارس. فاتورة الطلمبات: أول مارس.", "The report says: everything normal. Date: third of March. The pump invoice: first of March."),
        ], T("Ergänze: «Die Rechnung ist vom … März.»", "كمّل: «Die Rechnung ist vom … März.»", "Complete: «Die Rechnung ist vom … März.»"),
            ["ersten", "1.", "1"],
            T("Richtig: «vom ersten März» – nach «vom» endet die Ordinalzahl auf «-en».", "صح: «vom ersten März» – بعد «vom» العدد الترتيبي بينتهي بـ «-en».", "Right: «vom ersten März» – after «vom» the ordinal ends in «-en»."),
            T("erster März → vom … März", "erster März ← vom … März", "erster März → vom … März"),
            T("erst + en", "erst + en", "erst + en"),
            T("Datum: am/vom ersten März", "التاريخ: am/vom ersten März", "Dates: am/vom ersten März"), "dates",
            fx={"learn": learn(("vom ersten März", "من أول مارس", "from the first of March"), ("am dritten März", "في تلاتة مارس", "on the third of March"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Man bestellt keine drei Pumpen, wenn nichts passiert ist. Der Bericht lügt.", "محدش بيطلب تلات طلمبات لو مفيش حاجة حصلت. التقرير بيكدب.", "Nobody orders three pumps if nothing happened. The report is lying."),
        ], fx={"confidence": 2}),
        shot("scanner", 3, I(4, "A"), [
            L("N", "Im Digitalisierungsraum scannt Mira den Bericht. Nika sortiert die Kisten.", "في أوضة الرقمنة ميرا بتعمل سكان للتقرير. نيكا بترتب الكراتين.", "In the digitisation room Mira scans the report. Nika sorts the boxes."),
        ], hot=spot("rings", 30, 50, 24, 26, T("Die Stempel", "الأختام", "The stamps"), I(4, "C"), [
            L("N", "Unter dem Licht vom Scanner sieht man zwei Stempelringe übereinander. Einer ist blass. Einer ist dunkel und frisch.", "تحت نور السكانر باين ختمين فوق بعض. واحد باهت. وواحد غامق وجديد.", "Under the scanner light you can see two stamp rings on top of each other. One is pale. One is dark and fresh."),
        ], fx={"clues": ["two_stamp_rings"]})),
        quiz("q_dass", 3, I(4, "B"), [
            L("MIRA", "Der dunkle Stempel ist jünger. Ich glaube, dass jemand den Bericht später noch einmal gestempelt hat.", "الختم الغامق أحدث. أنا شايفة إن حد ختم التقرير تاني بعدين.", "The dark stamp is newer. I think that someone stamped the report again later."),
        ], T("Was glaubt Mira?", "ميرا شايفة إيه؟", "What does Mira think?"), [
            A("later", "dass jemand den Bericht später gestempelt hat", "إن حد ختم التقرير بعدين", "that someone stamped the report later", True, T("Richtig: «Ich glaube, dass …» – im dass-Satz steht das Verb am Ende: «… gestempelt hat».", "صح: «Ich glaube, dass …» – في جملة dass الفعل في الآخر: «… gestempelt hat».", "Right: «Ich glaube, dass …» – in a dass clause the verb goes last: «… gestempelt hat».")),
            A("scanner", "dass der Scanner kaputt ist", "إن السكانر بايظ", "that the scanner is broken", False, T("Vom Scanner sagt Mira nichts. Es geht um den Stempel.", "ميرا ماقالتش حاجة عن السكانر. الكلام عن الختم.", "Mira says nothing about the scanner. It's about the stamp.")),
            A("same", "dass beide Stempel gleich alt sind", "إن الختمين نفس العمر", "that both stamps are the same age", False, T("Nein: Einer ist «jünger», einer ist alt.", "لأ: واحد «أحدث»، وواحد قديم.", "No: one is «newer», one is old.")),
        ], T("Hör auf den Teil nach «dass».", "ركّز على الجزء اللي بعد «dass».", "Listen to the part after «dass»."),
            T("dass-Satz: Verb am Ende", "جملة dass: الفعل في الآخر", "dass clause: verb at the end"), "dass",
            fx={"check": {"stamps": "done"}, "learn": learn(("Ich glaube, dass …", "أنا شايف إن …", "I think that …"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Der Bericht wurde geändert. Nach der Nacht. Und dann wieder gestempelt, damit es keiner merkt.", "التقرير اتغيّر. بعد الليلة دي. وبعدين اتختم تاني عشان محدش ياخد باله.", "The report was changed. After that night. And then stamped again so nobody would notice."),
        ]),
        shot("board", 4, I(5, "A"), [
            L("N", "An der Pinnwand hängen jetzt drei Blätter: die Wasserlinie, die Rechnung, der Bericht. Darunter liegt eine rote Mappe.", "على لوحة الدبابيس متعلّق دلوقتي تلات ورقات: خط الميّه، والفاتورة، والتقرير. تحتهم ملف أحمر.", "Three sheets now hang on the pinboard: the waterline, the invoice, the report. A red folder lies underneath."),
        ]),
        order("q_before", 4, I(5, "B"), [
            L("NIKA", "Mach es einfach. Was war zuerst? Was kam danach?", "خليها بسيطة. إيه اللي جه الأول؟ وإيه اللي بعده؟", "Keep it simple. What came first? What came after?"),
        ], T("Bring die Ereignisse in die richtige Reihenfolge.", "رتّب الأحداث صح.", "Put the events in the right order."),
            [("report", "Bericht: «alles normal»"), ("water", "Wasser im Tunnel"), ("stamp", "neuer Stempel"), ("pumps", "Pumpen kommen")], ["water", "pumps", "report", "stamp"],
            T("Richtig: zuerst das Wasser, dann die Pumpen, dann der Bericht – und später der neue Stempel.", "صح: الأول الميّه، بعدين الطلمبات، بعدين التقرير – وبعدها الختم الجديد.", "Right: first the water, then the pumps, then the report – and later the new stamp."),
            T("Ohne Wasser braucht man keine Pumpen.", "من غير ميّه مش محتاجين طلمبات.", "Without water you don't need pumps."),
            T("Am Anfang steht das Wasser.", "في الأول الميّه.", "The water comes first."),
            T("zuerst, dann, danach, später", "الأول، بعدين، بعد كده، بعدها", "first, then, after that, later"), "sequence",
            fx={"learn": learn(("zuerst … dann … danach", "الأول … بعدين … بعد كده", "first … then … after that"),)}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Die rote Mappe hat Siegel. Ein Etikett: «Nur in Anwesenheit vom Bauamt öffnen.» Nikas Handy vibriert: Jonas. «Jemand kommt die Treppe hoch.»", "الملف الأحمر عليه أختام. ورقة: «يتفتح بس في وجود مكتب البناء.» موبايل نيكا بيهتز: يوناس. «فيه حد طالع على السلم.»", "The red folder has seals. A label: «Open only in the presence of the building office.» Nika's phone buzzes: Jonas. «Someone is coming up the stairs.»"),
        ], [
            {"id": "hide", "de": "Die Mappe verstecken", "ar": "أخبّي الملف", "en": "Hide the folder", "fx": {"flags": {"c09_hide": True}, "stress": 2}},
            {"id": "call", "de": "Das Bauamt anrufen – jetzt", "ar": "أكلّم مكتب البناء – دلوقتي", "en": "Call the building office – now", "fx": {"flags": {"c09_call": True}, "confidence": 2}},
            {"id": "leave", "de": "Die Mappe liegen lassen", "ar": "أسيب الملف مكانه", "en": "Leave the folder where it is", "fx": {"flags": {"c09_leave": True}}},
        ], "leave"),
        shot("end", 4, I(5, "D"), [
            L("N", "Die Mappe liegt hinter den Kisten. Die Schritte gehen vorbei.", "الملف ورا الكراتين. الخطوات بتعدّي.", "The folder lies behind the boxes. The footsteps pass by.", when={"c09_hide": True}),
            L("N", "Eine müde Stimme am Telefon: «Bauamt, Notdienst, Vogt.» Sie hört zu. Dann: «Ich komme morgen früh.»", "صوت تعبان في التليفون: «مكتب البناء، الطوارئ، فوجت.» بتسمع. وبعدين: «هاجي بكرة الصبح.»", "A tired voice on the phone: «Building office, emergency service, Vogt.» She listens. Then: «I'll come tomorrow morning.»", when={"c09_call": True}),
            L("N", "Die Schritte kommen. Ein Mann mit Kapuze sieht die Mappe – und geht wieder.", "الخطوات بتقرّب. راجل لابس كابيشون بيشوف الملف – ويمشي تاني.", "The footsteps come. A man in a hood sees the folder – and leaves again.", when={"c09_leave": True}),
            L("MIRA", "Die rote Mappe. Darin ist der echte Bericht. Das spüre ich.", "الملف الأحمر. جواه التقرير الحقيقي. أنا حاسة بكده.", "The red folder. The real report is in it. I can feel it."),
        ], fx={"flags": {"hook_c09": True}, "journal": T("In der Nacht von Zug 17 stand im Tunnel ein Meter zwanzig Wasser. Der Bericht sagt «alles normal», aber die Pumpen wurden zwei Tage vorher bestellt – von der Betriebsleitung. Der Bericht wurde später neu gestempelt. Eine versiegelte rote Mappe.", "في ليلة قطر 17 كان في النفق ميّه متر وعشرين. التقرير بيقول «كله طبيعي»، بس الطلمبات اتطلبت قبلها بيومين – من إدارة التشغيل. التقرير اتختم من جديد بعدين. ملف أحمر متختّم.", "On the night of train 17 the tunnel had one metre twenty of water. The report says «all normal», but the pumps were ordered two days earlier – by operations management. The report was re-stamped later. A sealed red folder.")}),
    ],
    [("nika", I(1, "B")), ("mira", I(1, "D"))],
    [T("Den Bericht lesen", "تقرا التقرير", "Read the report") | {"id": "report"}, T("Die Stempel vergleichen", "تقارن الأختام", "Compare the stamps") | {"id": "stamps"}],
    [{"id": "stairs", "x": 30, "y": 65, **T("Alte Treppe", "السلم القديم", "Old stairs")}, {"id": "archive", "x": 55, "y": 35, **T("Archiv", "الأرشيف", "Archive")},
     {"id": "scan", "x": 75, "y": 50, **T("Digitalisierung", "الرقمنة", "Digitisation")}],
    I(5, "A"), I(2, "C"),
    nxt=T("Die rote Mappe", "الملف الأحمر", "The Red Folder"),
)
