# THE LAST 60 SECONDS – Chapter 33 «Die Vorführung» (season 7 «Die Wahrheit», B2.2)
# The demonstration before the commission. The simulator replays the night in real time. The expert's voice comparison:
# the man on the tape is Werner Hagen, with very high probability. On the big display the digital log has a gap from
# 23:36 to 23:40 – the deleted water alarm. Adrian lays a note from Hagen under the document camera, found in his
# cellar: «Bitte i. A. unterschreiben, Test muss heute Nacht laufen. Firma drängt. W. H.» Then Elias writes.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 33
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Vorführung", "العرض", "The Demonstration"),
    T("Eine Stunde, ein Simulator, eine Kommission. Heute wird die Nacht noch einmal abgespielt – diesmal mit der richtigen Uhr.", "ساعة، ومحاكي، ولجنة. النهارده الليلة هتتعاد تاني – المرة دي بالساعة الصح.", "One hour, one simulator, one commission. Today the night is played back once more – this time with the right clock."),
    T("es handelt sich um, Partizip I, zumal, infolge + Genitiv", "es handelt sich um، اسم الفاعل كصفة، zumal، infolge + Genitiv", "es handelt sich um, present participle, zumal, infolge + genitive"),
    "B2.2", "14:00",
    [T("Der Plan", "الخطة", "The plan"), T("Der Simulator", "المحاكي", "The simulator"), T("Die Lücke", "الفجوة", "The gap"),
     T("Die Notiz", "الملاحظة", "The note"), T("Die Nachricht", "الرسالة", "The message")],
    [
        shot("brief", 0, I(1, "A"), [
            L("N", "Der Technikraum, zwei Uhr nachmittags. Am Tisch: Jonas, Lena, Adrian, Eva. Die Kommission hört über Lautsprecher zu. Mira steht.", "أوضة الفنيين، الساعة اتنين الضهر. على الترابيزة: جوناس، ولينا، وأدريان، وإيفا. واللجنة سامعة من السماعة. وميرا واقفة.", "The technical room, two in the afternoon. At the table: Jonas, Lena, Adrian, Eva. The commission listens over a loudspeaker. Mira stands."),
        ]),
        shot("plan", 0, I(1, "B"), [
            L("MIRA", "Drei Schritte. Erstens: die Zeit. Zweitens: der Stecker. Drittens: die Stimme. Wenn ein Schritt nicht hält, hören wir auf.", "تلات خطوات. أولًا: الوقت. تانيًا: الفيشة. تالتًا: الصوت. لو خطوة ماصمدتش، هنوقف.", "Three steps. First: the time. Second: the connector. Third: the voice. If one step doesn't hold, we stop."),
        ], hot=spot("case", 34, 56, 36, 30, T("Der Koffer", "الشنطة", "The case"), I(1, "C"), [
            L("N", "Im offenen Koffer: Kabel, Adapter, Rundstecker. Ganz rechts der mit dem roten Ring – Armins Stecker, mit einer Nummer der Kommission.", "في الشنطة المفتوحة: كابلات، ومحوّلات، وفيش مدوّرة. وعلى اليمين خالص اللي عليها الحلقة الحمرا – فيشة أرمين، وعليها رقم اللجنة.", "In the open case: cables, adapters, round connectors. On the far right the one with the red ring – Armin's connector, with a commission number."),
        ], fx={"check": {"plan": "done"}, "learn": learn(("die Vorführung, -en", "العرض", "demonstration"),)})),
        quiz("q_handelt", 0, I(1, "D"), [
            L("VORS", "Für das Protokoll: Bei der heutigen Vorführung handelt es sich um eine Rekonstruktion, nicht um ein Urteil.", "عشان المحضر: عرض النهارده عبارة عن إعادة تمثيل، مش حكم.", "For the minutes: today's demonstration is a reconstruction, not a verdict."),
        ], T("«Es handelt sich um eine Rekonstruktion.» Was bedeutet das?", "«Es handelt sich um eine Rekonstruktion.» معناها إيه؟", "«Es handelt sich um eine Rekonstruktion.» What does it mean?"), [
            A("is", "Es ist eine Rekonstruktion.", "ده إعادة تمثيل.", "It is a reconstruction.", True, T("Richtig: «es handelt sich um» = es ist, es geht um. Typisch für formelle Texte. Das Subjekt ist immer «es».", "صح: «es handelt sich um» = ده، الموضوع عن. مشهورة في النصوص الرسمية. والفاعل دايمًا «es».", "Right: «es handelt sich um» = it is, it's about. Typical of formal texts. The subject is always «es».")),
            A("trade", "Jemand handelt mit einer Rekonstruktion.", "حد بيتاجر في إعادة تمثيل.", "Someone is trading in a reconstruction.", False, T("«handeln» kann «Handel treiben» heißen – aber «es handelt sich um» ist ein fester Ausdruck.", "«handeln» ممكن تبقى «يتاجر» – بس «es handelt sich um» تعبير ثابت.", "«handeln» can mean «to trade» – but «es handelt sich um» is a fixed expression.")),
            A("act", "Die Kommission muss jetzt handeln.", "اللجنة لازم تتصرف دلوقتي.", "The commission must act now.", False, T("Von Handeln ist keine Rede. Der Satz sagt nur, was die Vorführung ist.", "مفيش كلام عن تصرّف. الجملة بتقول بس العرض ده إيه.", "There's no talk of acting. The sentence only says what the demonstration is.")),
        ], T("es handelt sich um = es ist / es geht um", "es handelt sich um = ده / الموضوع عن", "es handelt sich um = it is / it's about"),
            T("es handelt sich um", "es handelt sich um", "es handelt sich um"), "es_handelt_sich",
            fx={"learn": learn(("Es handelt sich um …", "الموضوع عبارة عن …", "It is a matter of …"),)}),
        explore("sim", 1, I(2, "A"), L("N", "Am Simulator. Jonas startet die Wiedergabe in echter Zeit. Sieh dir an, was passiert.", "عند المحاكي. جوناس بيشغّل الإعادة بالوقت الحقيقي. بص إيه اللي بيحصل.", "At the simulator. Jonas starts the playback in real time. Look at what happens."), [
            spot("console", 30, 50, 40, 30, T("Das Pult", "لوحة التحكم", "The console"), I(2, "B"), [
                L("MIRA", "Dreiundzwanzig Uhr vierzig. Der Test startet – über Leitung B. Ich stecke Armins Stecker ein. Einundvierzig: Ich ziehe ihn. Der Test stoppt.", "إحداشر وأربعين. التجربة بتبدأ – من الخط B. بدخّل فيشة أرمين. واحد وأربعين: بشدّها. التجربة بتقف.", "Twenty-three forty. The test starts – via line B. I plug in Armin's connector. Forty-one: I pull it. The test stops."),
            ], fx={"check": {"sim": "done"}}),
            spot("capsule", 40, 40, 30, 30, T("Die Kapsel", "الكبسولة", "The capsule"), I(2, "C"), [
                L("N", "In der Halterung die versiegelte Kapsel mit der digitalen Kopie. Ein oranges Licht: Wiedergabe läuft.", "في الحامل الكبسولة المختومة اللي فيها النسخة الديجيتال. ونور برتقاني: التشغيل شغال.", "In the holder the sealed capsule with the digital copy. An orange light: playback running."),
            ]),
            spot("face", 20, 10, 40, 60, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("EVA", "Zug siebzehn ist leer. Ich wiederhole: Zug siebzehn ist leer. Hier spricht Eva Falk.", "القطر سبعتاشر فاضي. بكرر: القطر سبعتاشر فاضي. معاكم إيفا فالك.", "Train seventeen is empty. I repeat: train seventeen is empty. This is Eva Falk speaking."),
                L("MIRA", "Dreiundzwanzig Uhr zweiundvierzig und zwölf Sekunden. Diesmal steht die richtige Zeit daneben.", "إحداشر اتنين وأربعين واتناشر ثانية. المرة دي الوقت الصح مكتوب جنبها.", "Twenty-three forty-two and twelve seconds. This time the right time stands next to it."),
            ]),
        ]),
        shot("display", 2, I(3, "A"), [
            L("N", "Auf der großen Anzeige zwei Balken: oben das Band, Sekunde für Sekunde. Unten das digitale Protokoll der Nacht. Im unteren Balken fehlt ein Stück.", "على الشاشة الكبيرة شريطين: فوق الشريط، ثانية بثانية. وتحت السجل الديجيتال بتاع الليلة. وفي الشريط اللي تحت فيه حتة ناقصة.", "On the big display two bars: above, the tape, second by second. Below, the digital log of the night. A piece is missing from the lower bar."),
        ]),
        talk("gtalk", 2, I(3, "B"), "gut", [
            L("GUT", "Bevor wir über die Lücke sprechen: Ich habe das Ergebnis des Stimmvergleichs. Wollen Sie es jetzt hören?", "قبل ما نتكلم عن الفجوة: معايا نتيجة مقارنة الأصوات. عايزين تسمعوها دلوقتي؟", "Before we talk about the gap: I have the result of the voice comparison. Do you want to hear it now?"),
        ], [
            O("result", "Ja. Wessen Stimme ist es?", "آه. صوت مين؟", "Yes. Whose voice is it?", [
                L("GUT", "Die Stimme auf dem Band stimmt mit sehr hoher Wahrscheinlichkeit mit der von Werner Hagen überein. Film, Reden, Band: dieselbe Person.", "الصوت اللي على الشريط متطابق بنسبة احتمال عالية جدًا مع صوت فيرنر هاجن. الفيلم، والخطب، والشريط: نفس الشخص.", "The voice on the tape matches that of Werner Hagen with very high probability. Film, speeches, tape: the same person."),
            ], fx={"clues": ["voice_is_hagen"], "check": {"voice": "done"}}),
            O("sure", "Ist das sicher?", "ده أكيد؟", "Is that certain?", [
                L("GUT", "Sicherheit gibt es nur im Film. Aber eine sehr hohe Wahrscheinlichkeit, dazu die Lampe «Leitung B» und der Bereitschaftsplan – das ist mehr als genug.", "اليقين ده في الأفلام بس. بس احتمال عالي جدًا، ومعاه لمبة «الخط B» وجدول الاحتياطي – ده أكتر من كفاية.", "Certainty only exists in films. But a very high probability, plus the «Leitung B» lamp and the stand-by roster – that's more than enough."),
            ], fx={"confidence": 1}),
            O("word", "Was heißt «Wahrscheinlichkeit»?", "يعني إيه «Wahrscheinlichkeit»؟", "What does «Wahrscheinlichkeit» mean?", [
                L("GUT", "Wie sicher man sein kann, dass etwas stimmt. Man sagt sie oft in Prozent.", "قد إيه تقدر تبقى متأكد إن حاجة صح. وغالبًا بتتقال بالنسبة المئوية.", "How sure you can be that something is true. It's often given as a percentage."),
            ], keep=True),
        ]),
        typ("q_partizip1", 2, I(3, "C"), [
            L("MIRA", "Und hier, unten: Von dreiundzwanzig Uhr sechsunddreißig bis vierzig fehlt das Protokoll. Genau dort war der Wasseralarm. Die fehlenden Minuten sind keine Störung. Sie wurden gelöscht.", "وهنا، تحت: من إحداشر ستة وتلاتين لحد أربعين السجل ناقص. وده بالظبط مكان إنذار المية. الدقايق الناقصة دي مش عطل. دي اتمسحت.", "And here, below: from twenty-three thirty-six to forty the log is missing. Exactly where the water alarm was. The missing minutes are not a fault. They were deleted."),
        ], T("Ergänze das Partizip I als Adjektiv: «die … Minuten» (fehlen)", "كمّل اسم الفاعل كصفة: «die … Minuten» (fehlen)", "Complete the present participle as adjective: «die … Minuten» (fehlen)"),
            ["fehlenden"],
            T("Richtig: Partizip I = Infinitiv + d: fehlend. Als Adjektiv bekommt es eine Endung: die fehlenden Minuten = die Minuten, die fehlen.", "صح: اسم الفاعل = المصدر + d: fehlend. ولما يبقى صفة بياخد نهاية: die fehlenden Minuten = الدقايق اللي ناقصة.", "Right: present participle = infinitive + d: fehlend. As an adjective it takes an ending: die fehlenden Minuten = the minutes that are missing."),
            T("fehlen + d + Adjektivendung (Plural nach «die»: -en).", "fehlen + d + نهاية الصفة (جمع بعد «die»: -en).", "fehlen + d + adjective ending (plural after «die»: -en)."),
            T("f _ _ _ _ _ _ _ _", "f _ _ _ _ _ _ _ _", "f _ _ _ _ _ _ _ _"),
            T("Partizip I: die fehlenden Minuten", "اسم الفاعل: die fehlenden Minuten", "Present participle: die fehlenden Minuten"), "partizip1",
            fx={"clues": ["log_gap_deleted"], "learn": learn(("die fehlenden Minuten", "الدقايق الناقصة", "the missing minutes"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Hagen hat den Test befohlen. Aber wer hat den Alarm gelöscht? Ein Toter kann nicht um null Uhr zwölf eine Uhr verstellen – es sei denn, er war damals nicht allein.", "هاجن هو اللي أمر بالتجربة. بس مين اللي مسح الإنذار؟ الميت مايقدرش يغيّر ساعة الساعة اتناشر واتناشر دقيقة – إلا لو ماكانش لوحده ساعتها.", "Hagen ordered the test. But who deleted the alarm? A dead man can't have set a clock at zero twelve – unless he wasn't alone back then."),
        ]),
        shot("doccam", 3, I(4, "A"), [
            L("N", "Am Tisch mit der Dokumentenkamera. Adrian hat um das Wort gebeten. Er hält ein einzelnes Blatt in der Hand.", "على الترابيزة اللي عليها كاميرا المستندات. أدريان طلب الكلمة. وماسك ورقة واحدة في إيده.", "At the table with the document camera. Adrian has asked to speak. He holds a single sheet in his hand."),
        ], hot=spot("cam", 30, 40, 44, 40, T("Unter der Kamera", "تحت الكاميرا", "Under the camera"), I(4, "C"), [
            L("N", "Auf der Leinwand erscheint eine Handschrift: «Adrian – bitte i. A. unterschreiben, Test muss heute Nacht laufen. Firma drängt. W. H. – 2. 3., 22:50»", "على الشاشة بيظهر خط إيد: «أدريان – امضي بالنيابة لو سمحت، التجربة لازم تشتغل الليلة. الشركة مستعجلة. W. H. – 2. 3.، 22:50»", "On the screen a handwritten note appears: «Adrian – please sign i. A., test must run tonight. Company is pushing. W. H. – 2 March, 22:50»"),
        ], fx={"clues": ["hagen_note"], "check": {"note": "done"}})),
        quiz("q_zumal", 3, I(4, "B"), [
            L("ADRIAN", "Ich lege das selbst vor, zumal es zwanzig Jahre in einem Karton in meinem Keller lag. Ich habe es letzte Woche gefunden, nach dem Vertrag.", "أنا اللي بقدّمها بنفسي، خصوصًا إنها كانت عشرين سنة في كرتونة في البدروم عندي. لقيتها الأسبوع اللي فات، بعد العقد.", "I'm presenting this myself, especially since it lay in a box in my cellar for twenty years. I found it last week, after the contract."),
        ], T("Was drückt «zumal» in Adrians Satz aus?", "«zumal» في جملة أدريان بتعبّر عن إيه؟", "What does «zumal» express in Adrian's sentence?"), [
            A("extra", "einen zusätzlichen, besonders wichtigen Grund", "سبب زيادة، مهم بالذات", "an additional, especially important reason", True, T("Richtig: «zumal» = besonders weil. Es gibt schon einen Grund, und dieser kommt noch dazu – und wiegt schwer.", "صح: «zumal» = خصوصًا إن. فيه سبب أصلًا، وده سبب زيادة – وتقيل.", "Right: «zumal» = especially since. There is already a reason, and this one is added – and it weighs heavily.")),
            A("time", "einen Zeitpunkt", "وقت", "a point in time", False, T("Für Zeit nimmt man «als» oder «nachdem».", "للوقت بنستخدم «als» أو «nachdem».", "For time you use «als» or «nachdem».")),
            A("contra", "einen Gegensatz", "تناقض", "a contrast", False, T("Kein Gegensatz – ein weiterer Grund.", "مش تناقض – سبب تاني.", "Not a contrast – a further reason.")),
        ], T("zumal = besonders weil", "zumal = خصوصًا إن", "zumal = especially since"),
            T("zumal", "zumal", "zumal"), "zumal",
            fx={"rel": {"adrian": 1}, "learn": learn(("zumal", "خصوصًا إن", "especially since"),)}),
        shot("adrian4", 3, I(4, "D"), [
            L("ADRIAN", "Ich habe unterschrieben, ohne zu lesen. Das ist meine Schuld, und die trage ich. Aber den Alarm habe ich nicht gelöscht. Ich war um null Uhr zwölf schon zu Hause.", "أنا مضيت من غير ما أقرا. ده ذنبي، وأنا شايله. بس الإنذار أنا ماسحتوش. الساعة اتناشر واتناشر دقيقة كنت في البيت أصلًا.", "I signed without reading. That is my fault, and I bear it. But I didn't delete the alarm. At zero twelve I was already at home."),
        ]),
        shot("table", 4, I(5, "A"), [
            L("N", "Die Kommission bittet um eine Pause. Alle bleiben sitzen. Niemand sagt etwas. Eva hält ihr leeres Blatt in der Hand – es ist nicht mehr leer.", "اللجنة بتطلب استراحة. الكل بيفضل قاعد. محدش بيقول حاجة. وإيفا ماسكة ورقتها الفاضية – بس هي مابقتش فاضية.", "The commission asks for a break. Everyone stays seated. Nobody says anything. Eva holds her empty sheet – it isn't empty any more."),
        ]),
        order("q_infolge", 4, I(5, "B"), [
            L("LENA", "Die Kommission schreibt heute Abend einen Zwischenbericht. Der erste Satz wird ungefähr so lauten.", "اللجنة هتكتب الليلة تقرير مبدئي. وأول جملة هتبقى تقريبًا كده.", "The commission is writing an interim report tonight. The first sentence will go roughly like this."),
        ], T("Bau den Satz: «Infolge der Zeitverschiebung wurde Eva Falk zu Unrecht beschuldigt.»", "ركّب الجملة: «Infolge der Zeitverschiebung wurde Eva Falk zu Unrecht beschuldigt.»", "Build the sentence: «As a result of the time shift, Eva Falk was wrongly accused.»"),
            [("eva", "Eva Falk"), ("wurde", "wurde"), ("inf", "Infolge der Zeitverschiebung"), ("acc", "zu Unrecht beschuldigt.")], ["inf", "wurde", "eva", "acc"],
            T("Richtig: «Infolge der Zeitverschiebung wurde Eva Falk zu Unrecht beschuldigt.» infolge + Genitiv nennt eine Ursache – formell, im Passiv.", "صح: «Infolge der Zeitverschiebung wurde Eva Falk zu Unrecht beschuldigt.» infolge + Genitiv بتقول السبب – رسمي، وبالمبني للمجهول.", "Right: «Infolge der Zeitverschiebung wurde Eva Falk zu Unrecht beschuldigt.» infolge + genitive names a cause – formal, in the passive."),
            T("Position 1: infolge + Genitiv. Dann «wurde».", "المكان الأول: infolge + Genitiv. وبعدها «wurde».", "Position 1: infolge + genitive. Then «wurde»."),
            T("Infolge … wurde … beschuldigt.", "Infolge … wurde … beschuldigt.", "Infolge … wurde … beschuldigt."),
            T("infolge + Genitiv", "infolge + Genitiv", "infolge + genitive"), "infolge",
            fx={"rel": {"lena": 1}, "clues": ["interim_report"]}),
        timed("reply", 4, I(5, "C"), [
            L("N", "Miras Telefon leuchtet. Eine Nachricht, ohne Nummer.", "تليفون ميرا بينوّر. رسالة، من غير رقم.", "Mira's phone lights up. A message, with no number."),
            L("ELIAS", "Ich habe gesehen, dass ihr die Lücke gefunden habt. Ich weiß, wer sie gemacht hat. Morgen, fünf Uhr früh, im alten Stellwerk. Elias.", "شفت إنكم لقيتوا الفجوة. أنا عارف مين اللي عملها. بكرة، الساعة خمسة الفجر، في كابينة الإشارات القديمة. إلياس.", "I saw that you found the gap. I know who made it. Tomorrow, five in the morning, in the old signal box. Elias."),
        ], [
            {"id": "alone", "de": "Allein hingehen – so wie er es will", "ar": "تروح لوحدها – زي ما هو عايز", "en": "Go alone – as he wants", "fx": {"flags": {"c33_alone": True}, "rel": {"elias": 1}, "stress": 1}},
            {"id": "jonas", "de": "Mit Jonas – er wartet draußen", "ar": "مع جوناس – يستنى برّه", "en": "With Jonas – he waits outside", "fx": {"flags": {"c33_jonas": True}, "rel": {"jonas": 1}}},
            {"id": "comm", "de": "Der Kommission Bescheid geben", "ar": "تبلّغ اللجنة", "en": "Inform the commission", "fx": {"flags": {"c33_comm": True}, "confidence": 1}},
        ], "jonas"),
        shot("end", 4, I(5, "D"), [
            L("MIRA", "Allein. Er hat zwanzig Jahre allein getragen, was er weiß. Einmal kann ich ihm entgegenkommen.", "لوحدي. هو شال اللي يعرفه لوحده عشرين سنة. أقدر مرة أقابله في نص الطريق.", "Alone. He carried what he knows alone for twenty years. For once I can meet him halfway.", when={"c33_alone": True}),
            L("JONAS", "Ich stehe vor der Tür. Wenn du rufst, bin ich da. Wenn nicht, habe ich nur frische Luft geschnappt.", "أنا هقف قدام الباب. لو ناديتي، هبقى موجود. لو لأ، أكون بشم هوا بس.", "I'll stand outside the door. If you call, I'm there. If not, I was just getting some fresh air.", when={"c33_jonas": True}),
            L("LENA", "Gut. Ich sage der Kommission, dass ein Zeuge sich gemeldet hat. Mehr nicht. Er soll nicht weglaufen.", "كويس. هقول للجنة إن فيه شاهد اتواصل. مش أكتر. مش عايزينه يهرب.", "Good. I'll tell the commission that a witness has come forward. Nothing more. We don't want him to run.", when={"c33_comm": True}),
            L("MIRA", "Fünf Uhr früh. Das alte Stellwerk. Da, wo Armin den Stecker gezogen hat. Da, wo alles stehen geblieben ist.", "خمسة الفجر. كابينة الإشارات القديمة. المكان اللي أرمين شدّ فيه الفيشة. المكان اللي كل حاجة وقفت فيه.", "Five in the morning. The old signal box. Where Armin pulled the connector. Where everything stopped."),
        ], fx={"flags": {"hook_c33": True}, "check": {"message": "done"}, "journal": T("Die Vorführung: In echter Zeit startet der Test um 23:40 über Leitung B, Armin stoppt ihn um 23:41, Evas Ansage kommt um 23:42:12. Der Gutachter: Die Stimme auf dem Band ist mit sehr hoher Wahrscheinlichkeit die von Werner Hagen. Im digitalen Protokoll fehlen 23:36 bis 23:40 – der Wasseralarm wurde gelöscht. Adrian legt Hagens Notiz vor: «Bitte i. A. unterschreiben … Firma drängt.» Er war um 00:12 zu Hause. Elias schreibt: Er wisse, wer die Lücke gemacht hat.", "العرض: بالوقت الحقيقي التجربة بتبدأ 23:40 من الخط B، وأرمين بيوقّفها 23:41، ونداء إيفا بييجي 23:42:12. الخبير: الصوت اللي على الشريط بنسبة احتمال عالية جدًا صوت فيرنر هاجن. في السجل الديجيتال ناقص من 23:36 لـ23:40 – إنذار المية اتمسح. أدريان بيقدّم ملاحظة هاجن: «امضي بالنيابة … الشركة مستعجلة.» وكان في البيت الساعة 00:12. وإلياس بيكتب: هو عارف مين اللي عمل الفجوة.", "The demonstration: in real time the test starts at 23:40 via line B, Armin stops it at 23:41, Eva's announcement comes at 23:42:12. The expert: the voice on the tape is with very high probability Werner Hagen's. The digital log is missing 23:36 to 23:40 – the water alarm was deleted. Adrian presents Hagen's note: «Please sign i. A. … company is pushing.» He was at home at 00:12. Elias writes: he knows who made the gap.")}),
    ],
    [("adrian", I(4, "D")), ("mira", I(1, "D"))],
    [T("Den Plan erklären", "تشرح الخطة", "Explain the plan") | {"id": "plan"}, T("Die Nacht abspielen", "تشغّل الليلة", "Play back the night") | {"id": "sim"},
     T("Das Ergebnis hören", "تسمع النتيجة", "Hear the result") | {"id": "voice"}, T("Adrians Blatt ansehen", "تبص على ورقة أدريان", "Look at Adrian's sheet") | {"id": "note"},
     T("Auf die Nachricht antworten", "ترد على الرسالة", "Answer the message") | {"id": "message"}],
    [{"id": "tech", "x": 35, "y": 45, **T("Technikraum", "أوضة الفنيين", "Technical room")}, {"id": "display", "x": 70, "y": 40, **T("Anzeige", "الشاشة", "Display")}],
    I(2, "A"), I(3, "C"),
    nxt=T("Elias", "إلياس", "Elias"),
)
