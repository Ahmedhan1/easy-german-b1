# THE LAST 60 SECONDS – Chapter 31 «Vier Minuten» (season 7 «Die Wahrheit», B2.2)
# In the commission's sound lab Mira proves what the four minutes did.
# The system clock was set back four minutes at 00:12 and the 00:15 export rewrote every time with it. In the report
# Eva's «Zug siebzehn ist leer» stands at 23:38 – before the test start (23:40) and before the passengers got off
# (23:42): «she declared the train empty too early». The radio's time signal on the tape gives the real time: 23:42:12.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 31
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Vier Minuten", "أربع دقايق", "Four Minutes"),
    T("Zwanzig Jahre lang hieß es: Eva hat den Zug zu früh für leer erklärt. Heute misst ein Labor, ob nicht die Uhr zu spät war.", "عشرين سنة كان الكلام: إيفا قالت إن القطر فاضي بدري. النهارده معمل بيقيس: يمكن الساعة هي اللي كانت متأخرة؟", "For twenty years they said: Eva declared the train empty too early. Today a lab measures whether the clock wasn't too late."),
    T("Vermutung mit Modalverben, Futur II, sodass, nicht … sondern", "التخمين بأفعال الإمكانية، المستقبل التام، sodass، nicht … sondern", "Supposition with modals, future perfect, sodass, nicht … sondern"),
    "B2.2", "21:00",
    [T("Das Labor", "المعمل", "The lab"), T("Drei Uhren", "تلات ساعات", "Three clocks"), T("Die Referenz", "المرجع", "The reference"),
     T("Die Kammer", "الغرفة", "The chamber"), T("Die Kurve", "المنحنى", "The curve")],
    [
        shot("lab", 0, I(1, "A"), [
            L("N", "Das Tonlabor der Kommission, im alten Technikraum des Bahnhofs. Draußen glänzen die Gleise im Regen. Drinnen: Kabel, Bildschirme, ein Plan der Nacht an der Wand.", "معمل الصوت بتاع اللجنة، في أوضة الفنيين القديمة في المحطة. برّه القضبان بتلمع في المطر. جوّه: كابلات، وشاشات، وخريطة الليلة على الحيطة.", "The commission's sound lab, in the station's old technical room. Outside the tracks gleam in the rain. Inside: cables, screens, a plan of the night on the wall."),
        ]),
        shot("plugs", 0, I(1, "B"), [
            L("GUT", "Frau Weiss, heute geht es nicht um die Stimme. Heute geht es um die Zeit. Schließen Sie bitte das Abspielgerät an.", "مدام فايس، النهارده الموضوع مش الصوت. النهارده الموضوع الوقت. وصّلي جهاز التشغيل لو سمحتي.", "Ms Weiss, today it's not about the voice. Today it's about time. Please connect the playback device."),
        ], hot=spot("conn", 30, 50, 44, 30, T("Die Stecker", "الفيش", "The connectors"), I(1, "C"), [
            L("N", "Zwei alte Rundstecker, sieben Pole. So hat man vor zwanzig Jahren den Ringspeicher mit der Kabine verbunden.", "فيشتين قدام مدوّرين، سبع سنون. كده كانوا بيوصّلوا المسجّل الدوّار بالكابينة من عشرين سنة.", "Two old round connectors, seven pins. That's how the loop recorder was connected to the booth twenty years ago."),
        ], fx={"check": {"connect": "done"}, "learn": learn(("der Stecker, -", "الفيشة", "plug, connector"),)})),
        quiz("q_duerfte", 0, I(1, "D"), [
            L("GUT", "Die Uhr am Turm dürfte seit zwanzig Jahren falsch gehen. Niemand hat sie seitdem gestellt.", "ساعة البرج غالبًا ماشية غلط من عشرين سنة. ومحدش ظبطها من ساعتها.", "The tower clock has probably been wrong for twenty years. Nobody has set it since."),
        ], T("Wie sicher ist der Gutachter mit «dürfte»?", "الخبير متأكد قد إيه لما يقول «dürfte»؟", "How sure is the expert with «dürfte»?"), [
            A("likely", "Ziemlich sicher – es ist wahrscheinlich, aber nicht bewiesen.", "متأكد لحد كبير – غالبًا كده، بس مش متثبت.", "Fairly sure – it's likely, but not proven.", True, T("Richtig: Modalverben für Vermutungen: «muss» = fast sicher, «dürfte» = wahrscheinlich, «kann/könnte» = möglich.", "صح: أفعال الإمكانية للتخمين: «muss» = تقريبًا أكيد، «dürfte» = غالبًا، «kann/könnte» = ممكن.", "Right: modals for supposition: «muss» = almost certain, «dürfte» = probably, «kann/könnte» = possibly.")),
            A("allowed", "Die Uhr hat die Erlaubnis, falsch zu gehen.", "الساعة مسموحلها تمشي غلط.", "The clock has permission to be wrong.", False, T("«dürfen» heißt sonst «erlaubt sein» – aber «dürfte» drückt hier eine Vermutung aus.", "«dürfen» عادة معناها «مسموح» – بس «dürfte» هنا تخمين.", "«dürfen» usually means «be allowed» – but «dürfte» here expresses a supposition.")),
            A("certain", "Er ist sich hundertprozentig sicher.", "متأكد مية في المية.", "He's one hundred percent sure.", False, T("Dann würde er sagen: «Die Uhr geht falsch.» Ohne Modalverb.", "كان هيقول ساعتها: «Die Uhr geht falsch.» من غير فعل إمكانية.", "Then he'd say: «Die Uhr geht falsch.» Without a modal.")),
        ], T("muss > dürfte > kann", "muss > dürfte > kann", "muss > dürfte > kann"),
            T("Vermutung: dürfte = wahrscheinlich", "التخمين: dürfte = غالبًا", "Supposition: dürfte = probably"), "modal_vermutung",
            fx={"learn": learn(("Das dürfte stimmen.", "غالبًا ده صح.", "That's probably right."),)}),
        explore("clocks", 1, I(2, "A"), L("N", "An der Wand hängen drei Uhren nebeneinander. Mira hat sie dort aufgehängt: die Turmuhr, die Systemzeit, die echte Zeit. Sieh sie dir an.", "على الحيطة تلات ساعات جنب بعض. ميرا اللي علّقتهم: ساعة البرج، ووقت السيستم، والوقت الحقيقي. بص عليهم.", "Three clocks hang side by side on the wall. Mira hung them there: the tower clock, the system time, the real time. Look at them."), [
            spot("set", 50, 20, 30, 40, T("Die erste Uhr", "الساعة الأولانية", "The first clock"), I(2, "B"), [
                L("MIRA", "Ich stelle die erste Uhr so, wie die Systemzeit seit jener Nacht läuft: vier Minuten nach. Dreiundzwanzig Uhr achtunddreißig, wenn es in Wahrheit zweiundvierzig war.", "بظبط الساعة الأولانية زي ما وقت السيستم ماشي من الليلة دي: متأخر أربع دقايق. إحداشر تمانية وتلاتين، والحقيقة كانت اتنين وأربعين.", "I set the first clock to how the system time has run since that night: four minutes slow. Twenty-three thirty-eight, when it was really forty-two."),
            ], fx={"check": {"clocks": "done"}}),
            spot("three", 20, 50, 50, 30, T("Drei Zifferblätter", "تلات وشوش ساعات", "Three dials"), I(2, "C"), [
                L("N", "Drei Zifferblätter, drei Zeiten. Der Bericht von damals kannte nur eine davon – die falsche.", "تلات وشوش ساعات، تلات أوقات. والتقرير بتاع زمان كان يعرف واحد بس – الغلط.", "Three dials, three times. The old report knew only one of them – the wrong one."),
            ]),
            spot("chart", 60, 50, 36, 30, T("Der Schreiber", "المسجّل الورقي", "The chart recorder"), I(2, "D"), [
                L("MIRA", "Der Papierschreiber zeichnet jede Sekunde einen Strich. Sechzig Striche – eine Minute. So sieht man, ob das Band zu schnell oder zu langsam läuft.", "المسجّل الورقي بيرسم خط كل ثانية. ستين خط – دقيقة. كده تشوف الشريط ماشي أسرع ولا أبطأ.", "The chart recorder draws a line every second. Sixty lines – one minute. That way you see whether the tape runs too fast or too slow."),
            ]),
        ]),
        shot("mic", 2, I(3, "A"), [
            L("N", "Mira setzt sich ans Mikrofon. Der Gutachter spricht aus dem Regieraum, über Lautsprecher.", "ميرا بتقعد قدام الميكروفون. والخبير بيتكلم من أوضة التحكم، من السماعة.", "Mira sits down at the microphone. The expert speaks from the control room, over a loudspeaker."),
        ]),
        talk("gtalk", 2, I(3, "B"), "gut", [
            L("GUT", "Wir brauchen eine Referenz: eine Stimme, deren Zeit wir genau kennen. Ihre. Haben Sie vorher Fragen?", "محتاجين مرجع: صوت نعرف وقته بالظبط. صوتك. عندك أسئلة الأول؟", "We need a reference: a voice whose time we know exactly. Yours. Any questions first?"),
        ], [
            O("signal", "Wie finden Sie die echte Zeit auf dem Band?", "هتلاقي الوقت الحقيقي على الشريط إزاي؟", "How do you find the real time on the tape?", [
                L("GUT", "Im Hintergrund lief in der Kabine ein Radio. Jede volle Stunde und jede Minute im Nachrichtenkanal: ein Zeitzeichen. Das Radio wusste die echte Zeit. Das System nicht.", "في الخلفية كان فيه راديو شغال في الكابينة. كل ساعة وكل دقيقة في قناة الأخبار: إشارة وقت. الراديو كان عارف الوقت الحقيقي. السيستم لأ.", "In the background a radio was on in the booth. Every full hour and every minute on the news channel: a time signal. The radio knew the real time. The system didn't."),
            ], fx={"clues": ["radio_time_signal"], "check": {"reference": "done"}}),
            O("why", "Warum brauchen Sie meine Stimme?", "محتاج صوتي ليه؟", "Why do you need my voice?", [
                L("GUT", "Das alte Band ist gedehnt. Ihre Stimme, heute aufgenommen, zeigt uns, wie stark. Danach rechnen wir die Abweichung heraus.", "الشريط القديم مطّ. صوتك، اللي متسجل النهارده، هيورينا قد إيه. وبعدها نحسب الفرق ونشيله.", "The old tape has stretched. Your voice, recorded today, shows us by how much. Then we calculate out the deviation."),
            ], fx={"confidence": 1}),
            O("word", "Was heißt «Abweichung»?", "يعني إيه «Abweichung»؟", "What does «Abweichung» mean?", [
                L("GUT", "Der Unterschied zwischen dem, was sein soll, und dem, was ist. Hier: vier Minuten.", "الفرق بين اللي المفروض يكون واللي موجود. هنا: أربع دقايق.", "The difference between what should be and what is. Here: four minutes."),
            ], keep=True),
        ]),
        typ("q_futur2", 2, I(3, "C"), [
            L("GUT", "Danke. Bis morgen früh wird das Labor die Abweichung berechnet haben. Dann wissen wir es auf die Sekunde.", "شكرًا. لحد بكرة الصبح المعمل هيكون حسب الفرق. وساعتها هنعرفه بالثانية.", "Thank you. By tomorrow morning the lab will have calculated the deviation. Then we'll know to the second."),
        ], T("Ergänze das Futur II: «Bis morgen wird das Labor die Abweichung berechnet … .»", "كمّل المستقبل التام: «Bis morgen wird das Labor die Abweichung berechnet … .»", "Complete the future perfect: «Bis morgen wird das Labor die Abweichung berechnet … .»"),
            ["haben"],
            T("Richtig: Futur II = werden + Partizip II + haben/sein. Es beschreibt, was zu einem Zeitpunkt in der Zukunft fertig sein wird.", "صح: المستقبل التام = werden + اسم المفعول + haben/sein. بيوصف حاجة هتكون خلصت في وقت معيّن في المستقبل.", "Right: future perfect = werden + participle II + haben/sein. It describes what will be finished at a point in the future."),
            T("«berechnen» bildet das Perfekt mit «haben».", "«berechnen» بتعمل الـ Perfekt بـ«haben».", "«berechnen» forms the perfect with «haben»."),
            T("h _ _ _ _", "h _ _ _ _", "h _ _ _ _"),
            T("Futur II: wird … berechnet haben", "المستقبل التام: wird … berechnet haben", "Future perfect: wird … berechnet haben"), "futur2",
            fx={"learn": learn(("Bis morgen wird es fertig sein.", "لحد بكرة هيكون خلص.", "By tomorrow it will be finished."),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Auf dem Bildschirm meine Stimme neben ihrer. Dieselben Pausen. Nur zwanzig Jahre dazwischen.", "على الشاشة صوتي جنب صوتها. نفس السكتات. بس بينهم عشرين سنة.", "On the screen my voice next to hers. The same pauses. Just twenty years in between."),
        ]),
        shot("chamber", 3, I(4, "A"), [
            L("N", "Hinter einer Glaswand steht die Klimakammer. Darin, in einem durchsichtigen Zylinder, das Original. Es wird langsam trocken und warm, damit es nicht reißt.", "ورا حيطة إزاز فيه غرفة التكييف. وجوّاها، في أسطوانة شفافة، الأصل. بينشف ويدفى براحة عشان مايتقطعش.", "Behind a glass wall stands the climate chamber. Inside it, in a transparent cylinder, the original. It is slowly getting dry and warm so it doesn't tear."),
        ], hot=spot("cyl", 50, 20, 44, 50, T("Der Zylinder", "الأسطوانة", "The cylinder"), I(4, "C"), [
            L("N", "Im Glas: die Spule, beschlagen, mit einer Nummer der Kommission. Die Beweiskette ist auf einem Etikett notiert. Keine Lücke.", "في الإزاز: البكرة، عليها بخار، وعليها رقم اللجنة. وسلسلة الأدلة مكتوبة على ليبل. من غير فجوة.", "In the glass: the reel, misted over, with a commission number. The chain of evidence is noted on a label. No gap."),
        ], fx={"check": {"chamber": "done"}})),
        quiz("q_sodass", 3, I(4, "B"), [
            L("GUT", "Drücken Sie, bitte. Die Messung beginnt.", "اضغطي لو سمحتي. القياس هيبدأ.", "Press, please. The measurement starts."),
            L("MIRA", "Um null Uhr zwölf wurde die Systemzeit vier Minuten zurückgestellt, sodass der Export alle Zeiten der Nacht falsch schrieb. Im Bericht steht Mamas Ansage um dreiundzwanzig Uhr achtunddreißig – vor dem Test, vor dem Aussteigen.", "الساعة اتناشر واتناشر دقيقة وقت السيستم اترجع أربع دقايق، فبالتالي التصدير كتب كل أوقات الليلة غلط. وفي التقرير نداء ماما مكتوب الساعة إحداشر تمانية وتلاتين – قبل التجربة، وقبل نزول الركاب.", "At zero twelve the system time was set back four minutes, so that the export wrote every time of the night wrong. In the report Mum's announcement stands at twenty-three thirty-eight – before the test, before the passengers got off."),
        ], T("Was drückt «sodass» in Miras Satz aus?", "«sodass» في جملة ميرا بتعبّر عن إيه؟", "What does «sodass» express in Mira's sentence?"), [
            A("result", "eine Folge: Darum stehen falsche Zeiten im Bericht.", "نتيجة: عشان كده الأوقات الغلط اتكتبت في التقرير.", "a result: that's why wrong times are in the report.", True, T("Richtig: «sodass» leitet eine Folge ein. Ursache: Die Uhr wurde zurückgestellt. Folge: Eva wirkte zu früh.", "صح: «sodass» بتبدأ نتيجة. السبب: الساعة اترجعت. النتيجة: إيفا بانت إنها استعجلت.", "Right: «sodass» introduces a result. Cause: the clock was set back. Result: Eva seemed too early.")),
            A("purpose", "ein Ziel: Jemand wollte, dass die Zeit falsch ist.", "هدف: حد كان عايز الوقت يبقى غلط.", "a purpose: someone wanted the time to be wrong.", False, T("Ein Ziel drückt man mit «damit» oder «um … zu» aus. «sodass» ist eine Folge.", "الهدف بيتقال بـ«damit» أو «um … zu». و«sodass» نتيجة.", "A purpose is expressed with «damit» or «um … zu». «sodass» is a result.")),
            A("contrast", "einen Gegensatz", "تناقض", "a contrast", False, T("Ein Gegensatz wäre «aber» oder «obwohl».", "التناقض كان هيبقى «aber» أو «obwohl».", "A contrast would be «aber» or «obwohl».")),
        ], T("Ursache, sodass Folge", "سبب، sodass نتيجة", "cause, sodass result"),
            T("sodass = Folge", "sodass = نتيجة", "sodass = result"), "sodass",
            fx={"clues": ["report_used_system_time"], "learn": learn(("sodass", "فبالتالي", "so that (result)"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Vier Minuten. Für ein Uhrwerk ist das nichts. Für Mama waren es zwanzig Jahre.", "أربع دقايق. بالنسبة لساعة دي ولا حاجة. بالنسبة لماما كانوا عشرين سنة.", "Four minutes. For a clockwork that's nothing. For Mum it was twenty years."),
        ]),
        shot("result", 4, I(5, "A"), [
            L("N", "Kurz vor Mitternacht. Auf den Bildschirmen erscheint eine Kurve. Der Gutachter druckt sie aus und legt sie neben Miras Ausdruck vom ersten Tag.", "قبل نص الليل بشوية. على الشاشات بيظهر منحنى. الخبير بيطبعه ويحطه جنب الورقة اللي ميرا طبعتها أول يوم.", "Shortly before midnight. A curve appears on the screens. The expert prints it and lays it next to Mira's printout from the first day."),
        ]),
        order("q_sondern", 4, I(5, "B"), [
            L("GUT", "Ergebnis: Die Ansage «Zug siebzehn ist leer» fällt auf dreiundzwanzig Uhr zweiundvierzig und zwölf Sekunden, echte Zeit. Gleichzeitig mit dem Aussteigen.", "النتيجة: نداء «القطر سبعتاشر فاضي» وقع الساعة إحداشر اتنين وأربعين واتناشر ثانية، بالوقت الحقيقي. في نفس وقت نزول الركاب.", "Result: the announcement «Train seventeen is empty» falls at twenty-three forty-two and twelve seconds, real time. At the same moment as the passengers got off."),
        ], T("Bau Miras Satz: «Nicht Eva war zu früh, sondern die Uhr war zu spät.»", "ركّب جملة ميرا: «Nicht Eva war zu früh, sondern die Uhr war zu spät.»", "Build Mira's sentence: «Not Eva was too early, but the clock was too late.»"),
            [("sondern", "sondern die Uhr war zu spät."), ("nicht", "Nicht Eva"), ("early", "war zu früh,")], ["nicht", "early", "sondern"],
            T("Richtig: «Nicht Eva war zu früh, sondern die Uhr war zu spät.» «nicht … sondern» ersetzt eine falsche Aussage durch die richtige.", "صح: «Nicht Eva war zu früh, sondern die Uhr war zu spät.» «nicht … sondern» بتحط الكلام الصح مكان الغلط.", "Right: «Nicht Eva war zu früh, sondern die Uhr war zu spät.» «nicht … sondern» replaces a false statement with the right one."),
            T("Zuerst das Falsche mit «nicht», dann das Richtige mit «sondern».", "الأول الغلط بـ«nicht»، وبعدين الصح بـ«sondern».", "First the false part with «nicht», then the right one with «sondern»."),
            T("Nicht … , sondern …", "Nicht … , sondern …", "Nicht … , sondern …"),
            T("nicht … sondern", "nicht … sondern", "nicht … sondern"), "nicht_sondern",
            fx={"clues": ["eva_on_time"]}),
        timed("tell", 4, I(5, "C"), [
            L("GUT", "Das Ergebnis geht morgen an die Kommission. Wem wollen Sie es heute Nacht noch sagen?", "النتيجة هتروح للجنة بكرة. عايزة تقوليها لمين الليلة؟", "The result goes to the commission tomorrow. Whom do you want to tell tonight?"),
        ], [
            {"id": "eva", "de": "Eva – sofort, jetzt", "ar": "إيفا – حالًا، دلوقتي", "en": "Eva – right now", "fx": {"flags": {"c31_eva": True}, "rel": {"eva": 1}}},
            {"id": "nika", "de": "Nika – sie hat das Band gerettet", "ar": "نيكا – هي اللي أنقذت الشريط", "en": "Nika – she saved the tape", "fx": {"flags": {"c31_nika": True}, "rel": {"nika": 1}}},
            {"id": "nobody", "de": "Niemand – erst die Kommission", "ar": "محدش – اللجنة الأول", "en": "Nobody – the commission first", "fx": {"flags": {"c31_nobody": True}, "confidence": 1}},
        ], "nobody"),
        shot("end", 4, I(5, "D"), [
            L("EVAT", "Zweiundvierzig. Ich habe es immer gewusst. Ich habe nur nie eine Uhr gehabt, die mir glaubt.", "اتنين وأربعين. أنا طول عمري عارفة. بس عمري ما كان معايا ساعة تصدّقني.", "Forty-two. I always knew it. I just never had a clock that believed me.", when={"c31_eva": True}),
            L("NIKA", "Zwölf Sekunden nach zweiundvierzig. Ich schreibe es auf einen Zettel und klebe ihn an den Kühlschrank. Neben die gelbe Mütze.", "اتناشر ثانية بعد اتنين وأربعين. هكتبها على ورقة وألزقها على التلاجة. جنب الطاقية الصفرا.", "Twelve seconds past forty-two. I'll write it on a note and stick it on the fridge. Next to the yellow hat.", when={"c31_nika": True}),
            L("MIRA", "Nein. Erst die Kommission. Wenn es diesmal stimmt, soll es niemand mehr anzweifeln können.", "لأ. اللجنة الأول. لو المرة دي صح، محدش يقدر يشكّك فيها تاني.", "No. The commission first. If it's right this time, nobody should be able to doubt it any more.", when={"c31_nobody": True}),
            L("N", "Mira sieht auf die drei Uhren an der Wand. Dann nimmt sie die erste ab und stellt sie vier Minuten vor. Jetzt zeigen alle drei dieselbe Zeit.", "ميرا بتبص على التلات ساعات اللي على الحيطة. وبعدين بتشيل الأولانية وبتقدّمها أربع دقايق. دلوقتي التلاتة بيقولوا نفس الوقت.", "Mira looks at the three clocks on the wall. Then she takes down the first one and sets it forward four minutes. Now all three show the same time."),
        ], fx={"flags": {"hook_c31": True}, "check": {"result": "done"}, "journal": T("Im Tonlabor: Am 3. März um 00:12 wurde die Systemzeit vier Minuten zurückgestellt; der Export um 00:15 schrieb alle Zeiten der Nacht damit neu. Im Bericht steht Evas Ansage «Zug siebzehn ist leer» darum um 23:38 – vor dem Teststart und vor dem Aussteigen: «menschliches Versagen». Ein Radio in der Kabine hat die echte Zeit aufs Band gebracht: Die Ansage war um 23:42:12, gleichzeitig mit dem Aussteigen. Nicht Eva war zu früh, sondern die Uhr war zu spät.", "في معمل الصوت: يوم 3 مارس الساعة 00:12 وقت السيستم اترجع أربع دقايق؛ والتصدير الساعة 00:15 كتب بيه كل أوقات الليلة من جديد. عشان كده في التقرير نداء إيفا «القطر سبعتاشر فاضي» مكتوب 23:38 – قبل بداية التجربة وقبل نزول الركاب: «خطأ بشري». راديو في الكابينة سجّل الوقت الحقيقي على الشريط: النداء كان 23:42:12، في نفس وقت نزول الركاب. مش إيفا اللي استعجلت، الساعة هي اللي كانت متأخرة.", "In the sound lab: on 3 March at 00:12 the system time was set back four minutes; the 00:15 export rewrote every time of the night with it. That is why the report puts Eva's announcement «Train seventeen is empty» at 23:38 – before the test start and before the passengers got off: «human error». A radio in the booth put the real time on the tape: the announcement was at 23:42:12, at the same moment the passengers got off. Not Eva was too early, but the clock was too late.")}),
    ],
    [("mira", I(1, "D"))],
    [T("Das Gerät anschließen", "توصّل الجهاز", "Connect the device") | {"id": "connect"}, T("Die Uhren stellen", "تظبط الساعات", "Set the clocks") | {"id": "clocks"},
     T("Die Referenz aufnehmen", "تسجّل المرجع", "Record the reference") | {"id": "reference"}, T("Das Original ansehen", "تبص على الأصل", "Look at the original") | {"id": "chamber"},
     T("Das Ergebnis lesen", "تقرا النتيجة", "Read the result") | {"id": "result"}],
    [{"id": "lab", "x": 35, "y": 45, **T("Tonlabor", "معمل الصوت", "Sound lab")}, {"id": "chamber", "x": 70, "y": 50, **T("Klimakammer", "غرفة التكييف", "Climate chamber")}],
    I(2, "A"), I(2, "C"),
    nxt=T("Der Stecker", "الفيشة", "The Connector"),
)
