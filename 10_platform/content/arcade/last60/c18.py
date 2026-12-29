# THE LAST 60 SECONDS – Chapter 18 «Der Alarm» (season 4 «Nachtschicht», B1.1)
# The alarm printout from 2 March: one line blacked out – under the ink "water – platform 0 – 23:36". A maintenance
# order for the announcement system, approved the same day with the embossed seal of operations management. At the
# platform alarm terminal a mute switch hides under tape. The paper alarm book says "acknowledged", the digital log
# says nothing. On the footbridge Jonas admits he heard the alarm in his first week – and has kept sealed envelopes.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 18
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Alarm", "الإنذار", "The Alarm"),
    T("Fünf Minuten vor der Durchsage hat der Bahnhof gewarnt. Jemand hat ihn zum Schweigen gebracht.", "قبل النداء بخمس دقايق المحطة نفسها حذّرت. وحد سكّتها.", "Five minutes before the announcement the station itself warned. Someone silenced it."),
    T("nachdem + Plusquamperfekt, Passiv Perfekt (ist … worden), zu + Infinitiv", "nachdem + الماضي التام، المبني للمجهول في الـ Perfekt (ist … worden)، zu + المصدر", "nachdem + past perfect, perfect passive (ist … worden), zu + infinitive"),
    "B1.1", "23:20",
    [T("Der Alarmordner", "ملف الإنذارات", "The alarm binder"), T("Der Auftrag", "أمر الشغل", "The work order"), T("Das Alarmterminal", "جهاز الإنذار", "The alarm terminal"),
     T("Papier gegen Bildschirm", "الورق ضد الشاشة", "Paper versus screen"), T("Die Brücke", "الكوبري", "The footbridge")],
    [
        shot("binder", 0, I(1, "A"), [
            L("N", "Zwanzig nach elf. In der Leitstelle steht ein Ordner, den niemand mehr öffnet: «Alarme». Mira nimmt den März heraus.", "حداشر وتلت. في غرفة التحكم فيه ملف محدش بيفتحه خلاص: «إنذارات». ميرا بتطلّع شهر مارس.", "Twenty past eleven. In the control room stands a binder nobody opens any more: «Alarms». Mira takes out March."),
        ]),
        shot("printout", 0, I(1, "B"), [
            L("MIRA", "Der Alarmausdruck vom zweiten März. Eine Zeile ist mit schwarzem Stift übermalt. Ganz fest. Wie bei Armins Dreieck.", "ورقة الإنذارات بتاعة تانين مارس. سطر واحد متشخبط عليه بقلم أسود. بضغط جامد. زي مثلث أرمين.", "The alarm printout from the second of March. One line has been painted over with black pen. Very hard. Like Armin's triangle."),
        ], hot=spot("line", 34, 62, 22, 30, T("Die schwarze Zeile", "السطر الأسود", "The black line"), I(1, "C"), [
            L("N", "Mira hält das Papier schräg unter die Lampe. Unter der Tinte glänzt die alte Schrift: «Wasser – Gleis 0 – 23:36».", "ميرا بتميّل الورقة تحت اللمبة. تحت الحبر الكتابة القديمة بتلمع: «مية – رصيف 0 – 23:36».", "Mira holds the paper at an angle under the lamp. Beneath the ink the old print shines through: «Water – platform 0 – 23:36»."),
        ], fx={"clues": ["water_alarm_2336"], "check": {"alarm": "done"}, "learn": learn(("übermalen", "يشخبط فوق / يغطّي", "to paint over"),)})),
        quiz("q_nachdem", 0, I(1, "D"), [
            L("MIRA", "Nachdem der Wasseralarm gekommen war, ist der Zug trotzdem nach Gleis Null gefahren. Fünf Minuten später.", "بعد ما إنذار المية جه، القطر برضه راح على رصيف صفر. بعدها بخمس دقايق.", "After the water alarm had come, the train still went to platform zero. Five minutes later."),
        ], T("Was ist zuerst passiert?", "إيه اللي حصل الأول؟", "What happened first?"), [
            A("alarm", "Zuerst kam der Alarm, dann fuhr der Zug.", "الإنذار جه الأول، وبعدين القطر مشي.", "First the alarm came, then the train went.", True, T("Richtig: «nachdem» + Plusquamperfekt (war gekommen) = das frühere Ereignis.", "صح: «nachdem» + الماضي التام (war gekommen) = اللي حصل الأول.", "Right: «nachdem» + past perfect (war gekommen) = the earlier event.")),
            A("train", "Zuerst fuhr der Zug, dann kam der Alarm.", "القطر مشي الأول، وبعدين الإنذار جه.", "First the train went, then the alarm came.", False, T("Umgekehrt. Im Satz mit «nachdem» steht, was vorher war.", "العكس. الجملة اللي فيها «nachdem» هي اللي حصلت قبل.", "The other way round. The «nachdem» clause says what came before.")),
            A("never", "Es gab gar keinen Alarm.", "ماكانش فيه إنذار أصلًا.", "There was no alarm at all.", False, T("Doch: «Wasser – Gleis 0 – 23:36».", "لأ كان فيه: «مية – رصيف 0 – 23:36».", "There was: «Water – platform 0 – 23:36».")),
        ], T("nachdem … war gekommen = davor", "nachdem … war gekommen = قبلها", "nachdem … war gekommen = before"),
            T("nachdem + Plusquamperfekt", "nachdem + الماضي التام", "nachdem + past perfect"), "nachdem",
            fx={"learn": learn(("nachdem", "بعد ما", "after (conjunction)"),)}),
        explore("order", 1, I(2, "A"), L("N", "Im hinteren Archiv: Regale bis zur Decke, eine Leiter, ein großer Tisch. Sieh dich um.", "في الأرشيف اللي ورا: رفوف لحد السقف، وسلم، وترابيزة كبيرة. بص حواليك.", "In the back archive: shelves up to the ceiling, a ladder, a big table. Look around."), [
            spot("mira", 34, 25, 10, 52, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Ein Formular: «Wartungsauftrag Ansagesystem». Datum: zweiter März. Arbeit: «Nachttest Gleis Null». Und unten: genehmigt.", "استمارة: «أمر صيانة سيستم النداءات». التاريخ: تانين مارس. الشغل: «اختبار الليل رصيف صفر». وتحت: موافَق عليه.", "A form: «Maintenance order announcement system». Date: second of March. Work: «Night test platform zero». And at the bottom: approved."),
            ], fx={"clues": ["maint_order_0302"], "check": {"order": "done"}}),
            spot("table", 50, 64, 38, 20, T("Der Tisch", "الترابيزة", "The table"), I(2, "C"), [
                L("N", "Auf dem Formular ein Prägestempel ohne Farbe: das Siegel der Betriebsleitung. Daneben eine alte Kamera aus dem Archiv. Mira macht ein Foto mit ihrem Handy.", "على الاستمارة ختم بارز من غير حبر: ختم إدارة التشغيل. وجنبها كاميرا قديمة من الأرشيف. ميرا بتصوّر بموبايلها.", "On the form an embossed stamp without ink: the seal of operations management. Next to it an old camera from the archive. Mira takes a photo with her phone."),
            ], fx={"clues": ["approval_seal"], "learn": learn(("genehmigen", "يوافق رسميًا", "to approve"), ("das Siegel, -", "الختم", "seal"))}),
            spot("clock", 92, 4, 7, 14, T("Die Uhr", "الساعة", "The clock"), I(2, "D"), [
                L("MIRA", "Die Wartung wurde am selben Tag genehmigt, an dem sie stattfand. Wer bestellt einen Test für die Nacht – und genehmigt ihn selbst?", "الصيانة اتوافق عليها في نفس اليوم اللي حصلت فيه. مين يطلب اختبار بالليل – ويوافق عليه بنفسه؟", "The maintenance was approved the same day it took place. Who orders a test for the night – and approves it himself?"),
            ]),
        ]),
        shot("platform", 2, I(3, "A"), [
            L("N", "Draußen am alten Bahnsteig steht noch das Alarmterminal von damals. Hier wurde jeder Alarm mit einem Knopf quittiert.", "برّه على الرصيف القديم لسه جهاز الإنذار بتاع زمان موجود. هنا كل إنذار كان بيتأكّد استلامه بزرار.", "Outside on the old platform the alarm terminal from back then is still there. Every alarm was acknowledged here with a button."),
        ]),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Du bist am Alarmterminal? Fass nichts an, was blinkt. Was willst du wissen?", "إنتي عند جهاز الإنذار؟ ماتلمسيش حاجة بتنوّر. عايزة تعرفي إيه؟", "You're at the alarm terminal? Don't touch anything that blinks. What do you want to know?"),
        ], [
            O("who", "Wer durfte einen Alarm quittieren?", "مين كان مسموحله يأكّد استلام إنذار؟", "Who was allowed to acknowledge an alarm?", [
                L("JONAS", "Nur der Fahrdienstleiter. Oder jemand mit einem Wartungsschlüssel. Die Firma hatte so einen.", "مسؤول الحركة بس. أو حد معاه مفتاح صيانة. والشركة كان معاها واحد.", "Only the dispatcher. Or someone with a maintenance key. The company had one."),
            ], fx={"clues": ["maint_key"], "check": {"terminal": "done"}}),
            O("mute", "Kann man den Alarm stumm schalten?", "ينفع حد يكتم صوت الإنذار؟", "Can you mute the alarm?", [
                L("JONAS", "Ja. Mit dem Schalter unter dem Klebeband. Das ist verboten. Darum klebt da Band drüber.", "أيوه. بالمفتاح اللي تحت اللزق. ده ممنوع. عشان كده متغطي بلزق.", "Yes. With the switch under the tape. That's forbidden. That's why there's tape over it."),
            ], fx={"clues": ["mute_switch"]}),
            O("word", "Was heißt «quittieren»?", "يعني إيه «quittieren»؟", "What does «quittieren» mean?", [
                L("JONAS", "Bestätigen: Ich habe den Alarm gesehen. Ich kümmere mich. Dann hört das Blinken auf.", "تأكيد: أنا شفت الإنذار. وهتصرّف. وبعدها النور يبطّل يرمش.", "Confirm: I've seen the alarm. I'll deal with it. Then the blinking stops."),
            ], keep=True),
        ]),
        typ("q_worden", 2, I(3, "C"), [
            L("JONAS", "Siehst du den Kleber? Er ist alt, aber eingerissen. Der Alarm ist irgendwann stumm geschaltet worden.", "شايفة اللزق؟ قديم، بس متقطّع. الإنذار اتكتم في وقت ما.", "Do you see the tape? It's old, but torn. The alarm was muted at some point."),
        ], T("Ergänze im Passiv Perfekt: «Der Alarm ist stumm geschaltet ….»", "كمّل بالمبني للمجهول في الـ Perfekt: «Der Alarm ist stumm geschaltet ….»", "Complete in the perfect passive: «Der Alarm ist stumm geschaltet ….»"),
            ["worden"],
            T("Richtig: Passiv Perfekt = sein + Partizip II + «worden» (nicht «geworden»).", "صح: المبني للمجهول في الـ Perfekt = sein + التصريف التالت + «worden» (مش «geworden»).", "Right: perfect passive = sein + past participle + «worden» (not «geworden»)."),
            T("Im Passiv Perfekt fällt das «ge-» weg.", "في المبني للمجهول الـ Perfekt الـ «ge-» بتتشال.", "In the perfect passive the «ge-» is dropped."),
            T("w _ _ _ _ _", "w _ _ _ _ _", "w _ _ _ _ _"),
            T("Passiv Perfekt: ist … worden", "المبني للمجهول في الـ Perfekt: ist … worden", "Perfect passive: ist … worden"), "passiv_perfekt",
            fx={"learn": learn(("Es ist gemacht worden.", "اتعمل.", "It has been done."),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Der Alarm hat geblinkt, aber niemand hat ihn gehört. Und die Maschine hat den Zug trotzdem nach unten geschickt.", "الإنذار نوّر، بس محدش سمعه. والماكينة برضه بعتت القطر لتحت.", "The alarm blinked, but nobody heard it. And the machine sent the train down anyway."),
        ]),
        shot("ledger", 3, I(4, "A"), [
            L("N", "Am Schalter vom alten Bahnsteig liegt das Alarmbuch auf Papier. Daneben ein Bildschirm mit dem digitalen Protokoll. Zwei Gedächtnisse für dieselbe Nacht.", "على شباك الرصيف القديم دفتر الإنذارات الورق. وجنبه شاشة عليها السجل الديجيتال. ذاكرتين لنفس الليلة.", "At the counter of the old platform lies the paper alarm book. Next to it a screen with the digital log. Two memories of the same night."),
        ], hot=spot("book", 24, 74, 26, 16, T("Das Alarmbuch", "دفتر الإنذارات", "The alarm book"), I(4, "C"), [
            L("N", "Das Buch sagt: «23:36 Wasseralarm Gleis 0 – quittiert». Der Bildschirm sagt für dieselbe Minute: keine Meldung. Nichts.", "الدفتر بيقول: «23:36 إنذار مية رصيف 0 – اتأكّد استلامه». والشاشة بتقول لنفس الدقيقة: مافيش أي بلاغ. ولا حاجة.", "The book says: «23:36 water alarm platform 0 – acknowledged». For the same minute the screen says: no report. Nothing."),
        ], fx={"clues": ["paper_vs_digital"], "check": {"ledger": "done"}})),
        quiz("q_zu", 3, I(4, "B"), [
            L("MIRA", "Hier steht die Regel: Es ist verboten, einen Alarm ohne Eintrag zu quittieren. Jemand hat sich daran gehalten – auf Papier.", "هنا القاعدة مكتوبة: ممنوع حد يأكّد استلام إنذار من غير ما يكتبه. وحد التزم بيها – على الورق.", "Here's the rule: it is forbidden to acknowledge an alarm without an entry. Someone followed it – on paper."),
        ], T("Was ist verboten?", "إيه الممنوع؟", "What is forbidden?"), [
            A("noentry", "Einen Alarm zu quittieren, ohne ihn aufzuschreiben.", "تأكّد استلام إنذار من غير ما تكتبه.", "To acknowledge an alarm without writing it down.", True, T("Richtig: «Es ist verboten, … zu quittieren.» Nach «Es ist verboten» folgt zu + Infinitiv am Ende.", "صح: «Es ist verboten, … zu quittieren.» بعد «Es ist verboten» بييجي zu + المصدر في الآخر.", "Right: «Es ist verboten, … zu quittieren.» After «Es ist verboten» comes zu + infinitive at the end.")),
            A("write", "Einen Alarm aufzuschreiben.", "إنك تكتب الإنذار.", "To write an alarm down.", False, T("Nein, das Aufschreiben ist Pflicht. Verboten ist es, ohne Eintrag zu quittieren.", "لأ، الكتابة واجبة. الممنوع إنك تأكّد من غير ما تكتب.", "No, writing it down is required. What's forbidden is acknowledging without an entry.")),
            A("touch", "Das Alarmbuch anzufassen.", "إنك تلمس دفتر الإنذارات.", "To touch the alarm book.", False, T("Davon steht nichts in der Regel.", "القاعدة ماقالتش كده.", "The rule says nothing about that.")),
        ], T("Es ist verboten, … zu + Infinitiv.", "Es ist verboten, … zu + المصدر.", "Es ist verboten, … zu + infinitive."),
            T("zu + Infinitiv nach «Es ist verboten»", "zu + المصدر بعد «Es ist verboten»", "zu + infinitive after «Es ist verboten»"), "zu_infinitiv",
            fx={"learn": learn(("Es ist verboten, … zu …", "ممنوع إنك …", "It is forbidden to …"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Das Papier erinnert sich. Der Rechner nicht. Jemand hat den Alarm aus dem digitalen Protokoll gelöscht – aber das Buch vergessen.", "الورق فاكر. الكمبيوتر لأ. حد مسح الإنذار من السجل الديجيتال – بس نسي الدفتر.", "The paper remembers. The computer doesn't. Someone deleted the alarm from the digital log – but forgot the book."),
        ], fx={"clues": ["alarm_deleted_digital"]}),
        shot("bridge", 4, I(5, "A"), [
            L("N", "Auf der Fußgängerbrücke wartet Jonas. Unter ihnen glänzen die nassen Gleise. Er sieht lange auf das Foto vom Alarmbuch.", "على كوبري المشاة يوناس مستني. تحتهم القضبان المبلولة بتلمع. بيبص كتير على صورة دفتر الإنذارات.", "Jonas is waiting on the footbridge. Below them the wet tracks gleam. He looks at the photo of the alarm book for a long time."),
        ]),
        order("q_hatte", 4, I(5, "B"), [
            L("JONAS", "Das war meine erste Woche im Sicherheitsdienst. Ich stand hier oben. Ich habe den Alarm gehört. Und ich habe es nie gesagt.", "دي كانت أول أسبوع ليا في الأمن. كنت واقف هنا فوق. سمعت الإنذار. وعمري ما قلت.", "That was my first week in security. I stood up here. I heard the alarm. And I never said so."),
        ], T("Was sagt Jonas? Bau den Satz im Plusquamperfekt.", "يوناس بيقول إيه؟ ركّب الجملة في الماضي التام.", "What does Jonas say? Build the sentence in the past perfect."),
            [("heard", "gehört"), ("alarm", "den Alarm"), ("had", "hatte"), ("i", "Ich")], ["i", "had", "alarm", "heard"],
            T("Richtig: «Ich hatte den Alarm gehört.» hatte an Position zwei, Partizip am Ende.", "صح: «Ich hatte den Alarm gehört.» hatte في المكان التاني، والتصريف التالت في الآخر.", "Right: «Ich hatte den Alarm gehört.» hatte in position two, participle at the end."),
            T("Subjekt – hatte – Objekt – Partizip.", "الفاعل – hatte – المفعول – التصريف التالت.", "Subject – hatte – object – participle."),
            T("Ich hatte …", "Ich hatte …", "Ich hatte …"),
            T("Plusquamperfekt: hatte + Partizip", "الماضي التام: hatte + التصريف التالت", "Past perfect: hatte + participle"), "plusquam_order",
            fx={"clues": ["jonas_heard"], "rel": {"jonas": 1}}),
        timed("device", 4, I(5, "C"), [
            L("N", "Jonas zieht ein altes Wartungsgerät aus der Jacke. Daran steckt eine Karte mit einem Firmenlogo – dieselbe Firma wie bei Ausweis siebzehn.", "يوناس بيطلّع جهاز صيانة قديم من جاكتته. فيه كارت عليه لوجو شركة – نفس الشركة بتاعة كارنيه سبعتاشر.", "Jonas takes an old maintenance device out of his jacket. A card with a company logo is stuck in it – the same company as badge seventeen."),
        ], [
            {"id": "why", "de": "Jonas fragen, warum er geschwiegen hat", "ar": "أسأل يوناس ليه سكت", "en": "Ask Jonas why he kept quiet", "fx": {"flags": {"c18_why": True}, "rel": {"jonas": 1}}},
            {"id": "on", "de": "Das Gerät einschalten", "ar": "أشغّل الجهاز", "en": "Switch the device on", "fx": {"flags": {"c18_on": True}, "confidence": 1, "stress": 1}},
            {"id": "nika", "de": "Das Gerät für Nika einpacken", "ar": "ألفّ الجهاز عشان نيكا", "en": "Pack the device for Nika", "fx": {"flags": {"c18_nika": True}, "rel": {"nika": 1}}},
        ], "why"),
        shot("end", 4, I(5, "D"), [
            L("JONAS", "Weil ich neu war. Weil man mir gesagt hat: Das ist ein Test. Und weil ich Angst hatte. Das ist keine gute Antwort. Aber es ist die wahre.", "عشان كنت جديد. عشان قالولي: ده اختبار. وعشان كنت خايف. دي مش إجابة كويسة. بس هي الحقيقة.", "Because I was new. Because they told me: it's a test. And because I was afraid. That's not a good answer. But it's the true one.", when={"c18_why": True}),
            L("N", "Das Display leuchtet grün. Eine Liste erscheint: Tests, Daten, Uhrzeiten. Der letzte Eintrag: zweiter März, 23:40. Dann geht der Akku aus.", "الشاشة بتنوّر أخضر. بتظهر لستة: اختبارات، تواريخ، ساعات. آخر سطر: تانين مارس، 23:40. وبعدين البطارية بتخلص.", "The display lights up green. A list appears: tests, dates, times. The last entry: second of March, 23:40. Then the battery dies.", when={"c18_on": True}),
            L("JONAS", "Gute Idee. Nika weiß, wie man so etwas liest, ohne es zu verändern.", "فكرة كويسة. نيكا عارفة إزاي تقرا حاجة زي دي من غير ما تغيّرها.", "Good idea. Nika knows how to read something like this without changing it.", when={"c18_nika": True}),
            L("JONAS", "Ich habe noch mehr. Umschläge, versiegelt. Seit zwanzig Jahren in meinem Schrank. Morgen zeige ich sie dir.", "عندي حاجات تانية. ظروف، متقفّلة. من عشرين سنة في دولابي. بكرة هوريهالك.", "I have more. Envelopes, sealed. In my cupboard for twenty years. Tomorrow I'll show you."),
        ], fx={"flags": {"hook_c18": True}, "journal": T("Um 23:36 gab es einen Wasseralarm für Gleis Null. Er wurde quittiert und stumm geschaltet; im digitalen Protokoll ist er gelöscht, im Alarmbuch steht er noch. Am selben Tag wurde ein Wartungsauftrag «Nachttest Gleis Null» mit dem Siegel der Betriebsleitung genehmigt. Jonas hat den Alarm damals gehört.", "الساعة 23:36 كان فيه إنذار مية لرصيف صفر. اتأكّد استلامه واتكتم؛ في السجل الديجيتال اتمسح، وفي دفتر الإنذارات لسه موجود. في نفس اليوم اتوافق على أمر صيانة «اختبار الليل رصيف صفر» بختم إدارة التشغيل. يوناس سمع الإنذار ساعتها.", "At 23:36 there was a water alarm for platform zero. It was acknowledged and muted; it's deleted from the digital log but still in the alarm book. The same day a maintenance order «night test platform zero» was approved with the seal of operations management. Jonas heard the alarm back then.")}),
    ],
    [("jonas", I(5, "D")), ("mira", I(1, "D"))],
    [T("Die schwarze Zeile lesen", "تقرا السطر الأسود", "Read the black line") | {"id": "alarm"}, T("Den Auftrag finden", "تلاقي أمر الشغل", "Find the work order") | {"id": "order"},
     T("Das Alarmterminal prüfen", "تفحص جهاز الإنذار", "Check the alarm terminal") | {"id": "terminal"}, T("Papier und Bildschirm vergleichen", "تقارن الورق والشاشة", "Compare paper and screen") | {"id": "ledger"}],
    [{"id": "control", "x": 30, "y": 50, **T("Leitstelle", "غرفة التحكم", "Control room")}, {"id": "bridge", "x": 70, "y": 30, **T("Fußgängerbrücke", "كوبري المشاة", "Footbridge")}],
    I(2, "A"), I(4, "C"),
    nxt=T("Die Umschläge", "الظروف", "The Envelopes"),
)
