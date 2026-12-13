# THE LAST 60 SECONDS – Chapter 35 «Gleis eins» (season 7 finale «Die Wahrheit», B2.2) – the last chapter.
# Weeks later, sunrise on platform one. The commission's decision is on the notice screen: the old report is annulled,
# Eva Falk acted correctly; the proceedings against Ralf Sommer go to the public prosecutor. In the records room Jonas
# signs his own statement: in his first week he heard the water alarm, called Hagen and was told to acknowledge and
# mute it. Three folders go into the city archive. The plaque will carry Eva's own words. Mira walks into daylight.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 35
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Gleis eins", "رصيف واحد", "Platform One"),
    T("Drei Wochen später. Ein Morgen ohne Regen. Auf Gleis eins steht eine Frau mit einem türkisen Schal und liest eine Nachricht, auf die sie zwanzig Jahre gewartet hat.", "بعد تلات أسابيع. صبح من غير مطر. على رصيف واحد واقفة ست بشال تركواز بتقرا خبر استنته عشرين سنة.", "Three weeks later. A morning without rain. On platform one a woman in a teal scarf reads a notice she has waited twenty years for."),
    T("Passiv Perfekt, Genitiv mit Possessivartikel, nicht nur … sondern auch, Verben mit Dativ", "المبني للمجهول في الـ Perfekt، الـ Genitiv مع أدوات الملكية، nicht nur … sondern auch، أفعال مع Dativ", "Perfect passive, genitive with possessives, nicht nur … sondern auch, verbs with dative"),
    "B2.2", "06:30",
    [T("Der Morgen", "الصبح", "The morning"), T("Die Bekanntmachung", "الإعلان", "The notice"), T("Die Unterschrift", "الإمضة", "The signature"),
     T("Drei Ordner", "تلات ملفات", "Three folders"), T("Das Tageslicht", "نور النهار", "Daylight")],
    [
        shot("platform", 0, I(1, "A"), [
            L("N", "Hauptbahnhof Lindenhafen, Gleis eins, halb sieben. Die Sonne kommt über die Dächer. Ein Zug wartet mit offenen Türen. Mira steht am Ende des Bahnsteigs.", "محطة ليندنهافن الرئيسية، رصيف واحد، ستة ونص. الشمس طالعة من فوق الأسطح. قطر مستني وأبوابه مفتوحة. وميرا واقفة في آخر الرصيف.", "Lindenhafen central station, platform one, half past six. The sun comes up over the roofs. A train waits with open doors. Mira stands at the end of the platform."),
        ]),
        shot("board", 0, I(1, "B"), [
            L("PA", "Auf Gleis eins: der Regionalzug nach Hafen Nord, Abfahrt sechs Uhr einunddreißig. Die Bahnhofsuhren wurden heute Nacht neu gestellt. Wir bitten um Ihr Verständnis.", "على رصيف واحد: القطر الإقليمي لهافن نورد، قيام ستة وواحد وتلاتين. ساعات المحطة اتظبطت من جديد الليلة. شكرًا لتفهّمكم.", "On platform one: the regional train to Hafen Nord, departing six thirty-one. The station clocks were reset last night. Thank you for your understanding."),
        ], hot=spot("corner", 50, 10, 40, 30, T("Die Anzeigetafel", "لوحة المواعيد", "The departure board"), I(1, "C"), [
            L("N", "Die Ecke der Anzeigetafel. Die Uhrzeit oben rechts stimmt. Zum ersten Mal seit zwanzig Jahren. Auf die Sekunde.", "طرف لوحة المواعيد. الساعة اللي فوق على اليمين مظبوطة. لأول مرة من عشرين سنة. بالثانية.", "The corner of the departure board. The time at the top right is correct. For the first time in twenty years. To the second."),
        ], fx={"check": {"board": "done"}, "learn": learn(("neu stellen", "يظبط من جديد", "to reset"),)})),
        quiz("q_passivperf", 0, I(1, "D"), [
            L("MIRA", "Gestern kam der Brief der Kommission. Erster Satz: «Der Bericht vom März ist aufgehoben worden.»", "امبارح جه جواب اللجنة. أول جملة: «تقرير مارس اتلغى.»", "Yesterday the commission's letter came. First sentence: «The March report has been annulled.»"),
        ], T("«Der Bericht ist aufgehoben worden.» Was ist passiert?", "«Der Bericht ist aufgehoben worden.» إيه اللي حصل؟", "«Der Bericht ist aufgehoben worden.» What happened?"), [
            A("annulled", "Jemand hat den Bericht für ungültig erklärt – das ist abgeschlossen.", "حد أعلن إن التقرير ملغي – وده خلص.", "Someone declared the report invalid – and that's done.", True, T("Richtig: Passiv Perfekt = sein + Partizip II + worden. «worden» (nicht «geworden») zeigt: Die Handlung ist abgeschlossen.", "صح: المبني للمجهول في الـ Perfekt = sein + اسم المفعول + worden. «worden» (مش «geworden») بتوضّح: الفعل خلص.", "Right: perfect passive = sein + participle II + worden. «worden» (not «geworden») shows: the action is complete.")),
            A("kept", "Der Bericht wurde gut aufbewahrt.", "التقرير اتحفظ كويس.", "The report was kept safely.", False, T("«aufheben» heißt hier: ungültig machen. Nicht: aufbewahren.", "«aufheben» هنا معناها: يلغي. مش: يحتفظ.", "«aufheben» here means: to annul. Not: to keep.")),
            A("future", "Der Bericht wird bald aufgehoben.", "التقرير هيتلغي قريب.", "The report will be annulled soon.", False, T("«ist … worden» ist Vergangenheit – es ist schon passiert.", "«ist … worden» ماضي – حصل خلاص.", "«ist … worden» is past – it has already happened.")),
        ], T("ist + Partizip II + worden", "ist + اسم المفعول + worden", "ist + participle II + worden"),
            T("Passiv Perfekt: ist … worden", "المبني للمجهول في الـ Perfekt: ist … worden", "Perfect passive: ist … worden"), "passiv_perfekt",
            fx={"learn": learn(("aufheben (ein Urteil)", "يلغي (حكم)", "to annul (a ruling)"),)}),
        explore("notice", 1, I(2, "A"), L("N", "In der Halle hängt ein großer Bildschirm. Heute zeigt er keine Werbung, sondern eine Bekanntmachung. Lies sie.", "في الصالة فيه شاشة كبيرة. النهارده مش بتعرض إعلانات، بتعرض بيان رسمي. اقراه.", "In the concourse hangs a big screen. Today it shows no advertising but a notice. Read it."), [
            spot("text", 40, 20, 40, 50, T("Die Bekanntmachung", "البيان", "The notice"), I(2, "B"), [
                L("N", "«Die Kommission stellt fest: Eva Falk hat in der Nacht vom zweiten auf den dritten März richtig gehandelt. Sie hat dreiundvierzig Menschen geschützt. Der Bericht von damals ist aufgehoben. Das Verfahren gegen Ralf Sommer wurde an die Staatsanwaltschaft abgegeben.»", "«اللجنة بتقرّر: إيفا فالك تصرّفت صح ليلة اتنين على تلاتة مارس. هي حمت تلاتة وأربعين إنسان. وتقرير زمان اتلغى. والقضية ضد رالف زومر اتحوّلت للنيابة.»", "«The commission finds: Eva Falk acted correctly on the night of the second to the third of March. She protected forty-three people. The report of that time is annulled. The proceedings against Ralf Sommer have been referred to the public prosecutor.»"),
            ], fx={"clues": ["eva_rehabilitated"], "check": {"notice": "done"}}),
            spot("glass", 30, 30, 40, 40, T("Das Glas", "الإزاز", "The glass"), I(2, "C"), [
                L("N", "Auf dem Glas ein Fingerabdruck, genau neben Evas Namen. Jemand hat heute Morgen schon darauf gezeigt.", "على الإزاز بصمة صباع، جنب اسم إيفا بالظبط. حد شاور عليه الصبح بدري.", "On the glass a fingerprint, right next to Eva's name. Someone has already pointed at it this morning."),
            ]),
            spot("face", 20, 10, 50, 60, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "«Richtig gehandelt.» Zwei Wörter. Zwanzig Jahre. Mama hat sie gestern Abend am Telefon fünfmal vorgelesen bekommen. Sie wollte sie nicht selbst lesen. Sie wollte sie hören.", "«تصرّفت صح.» كلمتين. عشرين سنة. ماما خلّتهم يقروهملها في التليفون خمس مرات امبارح بالليل. ماكانتش عايزة تقراهم بنفسها. كانت عايزة تسمعهم.", "«Acted correctly.» Two words. Twenty years. Last night Mum had them read out to her five times on the phone. She didn't want to read them herself. She wanted to hear them."),
            ]),
        ]),
        shot("records", 2, I(3, "A"), [
            L("N", "Das Stadtarchiv, neun Uhr. Auf dem Tisch ein altes Tonbandgerät, eine Festplatte, ein Füller. Jonas und Lena warten schon.", "أرشيف المدينة، الساعة تسعة. على الترابيزة جهاز تسجيل قديم، وهارد ديسك، وقلم حبر. وجوناس ولينا مستنيين.", "The city archive, nine o'clock. On the table an old tape recorder, a hard drive, a fountain pen. Jonas and Lena are already waiting."),
        ]),
        talk("jtalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Bevor ich unterschreibe: Du darfst mich alles fragen. Auch das, was ich dir nie erzählt habe.", "قبل ما أمضي: من حقك تسأليني أي حاجة. حتى اللي عمري ما حكيتهولك.", "Before I sign: you may ask me anything. Even what I never told you."),
        ], [
            O("alarm", "Was war in deiner ersten Woche?", "إيه اللي حصل في أول أسبوع ليك؟", "What happened in your first week?", [
                L("JONAS", "Um dreiundzwanzig Uhr sechsunddreißig kam der Wasseralarm. Ich habe Hagen angerufen. Er hat gesagt: «Quittieren und stumm schalten. Das ist nur der Test.» Ich habe es getan. Ich war neu. Das steht jetzt in meiner Aussage.", "الساعة إحداشر ستة وتلاتين جه إنذار المية. اتصلت بهاجن. قالّي: «أكّد الاستلام واقفل الصوت. ده التجربة بس.» وأنا عملت كده. كنت جديد. وده مكتوب دلوقتي في أقوالي.", "At twenty-three thirty-six the water alarm came. I called Hagen. He said: «Acknowledge it and mute it. It's only the test.» I did it. I was new. That's in my statement now."),
            ], fx={"clues": ["jonas_muted_alarm"], "check": {"jonas": "done"}}),
            O("why", "Warum unterschreibst du erst jetzt?", "ليه بتمضي دلوقتي بس؟", "Why are you only signing now?", [
                L("JONAS", "Weil ich zwanzig Jahre lang Umschläge gesammelt habe, statt einen Satz zu sagen. Du hast mir gezeigt, dass ein Satz reicht.", "عشان أنا فضلت عشرين سنة ألمّ ظروف، بدل ما أقول جملة. وإنتي ورّيتيني إن جملة واحدة كفاية.", "Because for twenty years I collected envelopes instead of saying one sentence. You showed me that one sentence is enough."),
            ], fx={"rel": {"jonas": 1}}),
            O("word", "Was heißt «Rehabilitierung»?", "يعني إيه «Rehabilitierung»؟", "What does «Rehabilitierung» mean?", [
                L("LENA", "Wenn jemand offiziell seinen guten Namen zurückbekommt, nachdem er zu Unrecht beschuldigt wurde.", "لما حد ياخد اسمه الكويس تاني رسميًا، بعد ما اتّهم ظلم.", "When someone officially gets their good name back after being wrongly accused."),
            ], keep=True),
        ]),
        typ("q_genposs", 2, I(3, "C"), [
            L("LENA", "Der letzte Satz Ihrer Aussage, Herr Reuter: «Ich bestätige die Richtigkeit meiner Angaben.» Dann bitte unterschreiben.", "آخر جملة في أقوالك يا أستاذ رويتر: «بأكّد صحة أقوالي.» وبعدها امضي لو سمحت.", "The last sentence of your statement, Mr Reuter: «I confirm the accuracy of my statements.» Then please sign."),
        ], T("Ergänze den Genitiv: «Ich bestätige die Richtigkeit … Angaben.» (meine)", "كمّل الـ Genitiv: «Ich bestätige die Richtigkeit … Angaben.» (meine)", "Complete the genitive: «Ich bestätige die Richtigkeit … Angaben.» (meine)"),
            ["meiner"],
            T("Richtig: Genitiv Plural mit Possessivartikel: meiner Angaben. Wie «der Angaben» – die Endung ist -er.", "صح: الـ Genitiv في الجمع مع أداة الملكية: meiner Angaben. زي «der Angaben» – والنهاية -er.", "Right: genitive plural with a possessive: meiner Angaben. Like «der Angaben» – the ending is -er."),
            T("Genitiv Plural: der → mein-er.", "Genitiv جمع: der → mein-er.", "Genitive plural: der → mein-er."),
            T("m _ _ _ _ _", "m _ _ _ _ _", "m _ _ _ _ _"),
            T("Genitiv mit Possessivartikel", "الـ Genitiv مع أداة الملكية", "Genitive with possessive"), "genitiv_possessiv",
            fx={"learn": learn(("die Richtigkeit meiner Angaben", "صحة أقوالي", "the accuracy of my statements"),)}),
        shot("jonas3", 2, I(3, "D"), [
            L("JONAS", "Unterschrieben. Weißt du, was komisch ist? Es tut nicht weh. Ich dachte immer, es würde wehtun.", "مضيت. عارفة إيه الغريب؟ مش بيوجع. أنا كنت دايمًا فاكر إنه هيوجع.", "Signed. Do you know what's strange? It doesn't hurt. I always thought it would hurt."),
        ]),
        shot("office", 3, I(4, "A"), [
            L("N", "Mittags in Miras kleinem Büro über der Halle. Draußen regnet es doch noch einmal, ganz leicht. Auf dem Tisch: drei Ordner.", "الضهر في مكتب ميرا الصغير فوق الصالة. برّه بتمطر تاني، خفيف خالص. وعلى الترابيزة: تلات ملفات.", "Midday in Mira's small office above the concourse. Outside it rains once more after all, very lightly. On the table: three folders."),
        ], hot=spot("three", 30, 54, 44, 30, T("Die Ordner", "الملفات", "The folders"), I(4, "C"), [
            L("N", "Ordner eins: die Nacht. Ordner zwei: das Band. Ordner drei: Evas Protokoll – endlich geschrieben, elf Seiten, in ihrer Handschrift. Heute gehen alle drei ins Stadtarchiv. Für immer, und für jeden lesbar.", "الملف واحد: الليلة. الملف اتنين: الشريط. الملف تلاتة: محضر إيفا – اتكتب أخيرًا، حداشر صفحة، بخط إيدها. النهارده التلاتة رايحين أرشيف المدينة. للأبد، وأي حد يقدر يقراهم.", "Folder one: the night. Folder two: the tape. Folder three: Eva's record – finally written, eleven pages, in her handwriting. Today all three go to the city archive. Forever, and readable by anyone."),
        ], fx={"clues": ["eva_record_written"], "check": {"folders": "done"}})),
        quiz("q_nichtnur", 3, I(4, "B"), [
            L("MIRA", "Wir haben nicht nur Mamas Namen zurückbekommen, sondern auch etwas, das niemand im Bericht gesucht hat: uns.", "إحنا مارجّعناش اسم ماما بس، رجّعنا كمان حاجة محدش دوّر عليها في التقرير: إحنا.", "We got back not only Mum's name, but also something nobody looked for in the report: us."),
        ], T("Was bedeutet «nicht nur … sondern auch» in Miras Satz?", "«nicht nur … sondern auch» في جملة ميرا معناها إيه؟", "What does «nicht nur … sondern auch» mean in Mira's sentence?"), [
            A("both", "Beides stimmt: den Namen und die Familie.", "الاتنين صح: الاسم والعيلة.", "Both are true: the name and the family.", True, T("Richtig: «nicht nur A, sondern auch B» = A und zusätzlich B. B ist oft das Überraschende.", "صح: «nicht nur A, sondern auch B» = A وكمان B. وغالبًا B هي المفاجأة.", "Right: «nicht nur A, sondern auch B» = A and additionally B. B is often the surprising part.")),
            A("instead", "Statt des Namens haben sie die Familie bekommen.", "بدل الاسم خدوا العيلة.", "Instead of the name they got the family.", False, T("Nicht «statt» – beides. «sondern auch» fügt etwas hinzu.", "مش «بدل» – الاتنين. «sondern auch» بتزوّد حاجة.", "Not «instead» – both. «sondern auch» adds something.")),
            A("only", "Sie haben nur den Namen bekommen.", "خدوا الاسم بس.", "They only got the name.", False, T("«nicht nur» heißt gerade: nicht bloß das.", "«nicht nur» معناها بالظبط: مش ده بس.", "«nicht nur» means precisely: not just that.")),
        ], T("nicht nur A, sondern auch B = A + B", "nicht nur A، sondern auch B = A + B", "nicht nur A, sondern auch B = A + B"),
            T("nicht nur … sondern auch", "nicht nur … sondern auch", "nicht nur … sondern auch"), "nicht_nur_sondern_auch",
            fx={"rel": {"eva": 1, "nika": 1}, "learn": learn(("nicht nur …, sondern auch …", "مش بس … كمان …", "not only … but also …"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Die Gesellschaft hat die Tafel bestätigt, ohne Klausel. Mama hat den Text selbst ausgesucht. Fünf Wörter: «Erst, wenn der Zug leer ist.»", "الشركة وافقت على اللوحة، من غير أي بند. وماما اختارت الكلام بنفسها. خمس كلمات: «Erst, wenn der Zug leer ist.»", "The company has confirmed the plaque, without any clause. Mum chose the text herself. Five words: «Only when the train is empty.»"),
        ], fx={"clues": ["plaque_words"]}),
        shot("light", 4, I(5, "A"), [
            L("N", "Am späten Nachmittag. Gleis eins ist fast leer. Am Ende des Bahnsteigs, wo das Dach aufhört, beginnt das Tageslicht.", "آخر العصر. رصيف واحد تقريبًا فاضي. وفي آخر الرصيف، مكان ما السقف بيخلص، بيبدأ نور النهار.", "Late afternoon. Platform one is almost empty. At the end of the platform, where the roof ends, daylight begins."),
        ]),
        order("q_gehoeren", 4, I(5, "B"), [
            L("MIRA", "Zwanzig Jahre haben die sechzig Sekunden einem Bericht gehört. Einem Koffer. Einer Lücke.", "عشرين سنة الستين ثانية كانوا ملك تقرير. وشنطة. وفجوة.", "For twenty years the sixty seconds belonged to a report. To a suitcase. To a gap."),
        ], T("Bau Miras letzten Satz: «Die sechzig Sekunden gehören jetzt wieder ihr.»", "ركّب آخر جملة لميرا: «Die sechzig Sekunden gehören jetzt wieder ihr.»", "Build Mira's last sentence: «The sixty seconds belong to her again now.»"),
            [("her", "ihr."), ("sec", "Die sechzig Sekunden"), ("again", "jetzt wieder"), ("gehoeren", "gehören")], ["sec", "gehoeren", "again", "her"],
            T("Richtig: «Die sechzig Sekunden gehören jetzt wieder ihr.» «gehören» verlangt den Dativ: ihr (nicht «sie»).", "صح: «Die sechzig Sekunden gehören jetzt wieder ihr.» «gehören» محتاجة Dativ: ihr (مش «sie»).", "Right: «Die sechzig Sekunden gehören jetzt wieder ihr.» «gehören» takes the dative: ihr (not «sie»)."),
            T("Verb auf Position 2, die Person im Dativ am Ende.", "الفعل في المكان التاني، والشخص بالـ Dativ في الآخر.", "Verb in position 2, the person in the dative at the end."),
            T("Die … gehören … ihr.", "Die … gehören … ihr.", "Die … gehören … ihr."),
            T("Verben mit Dativ: gehören", "أفعال مع Dativ: gehören", "Verbs with dative: gehören"), "gehoeren_dativ"),
        timed("next", 4, I(5, "C"), [
            L("N", "Ein Tropfen auf den Rillen des Blindenleitsystems trocknet in der Sonne. Was macht Mira morgen?", "نقطة مية على خطوط الأرضية بتاعة المكفوفين بتنشف في الشمس. ميرا هتعمل إيه بكرة؟", "A drop on the tactile paving dries in the sun. What will Mira do tomorrow?"),
        ], [
            {"id": "desk", "de": "Zurück an die Information – Nachtschicht", "ar": "ترجع للاستعلامات – وردية الليل", "en": "Back to the information desk – night shift", "fx": {"flags": {"c35_desk": True}, "confidence": 1}},
            {"id": "archive", "de": "Das Stadtarchiv leiten – ohne Klausel", "ar": "تدير أرشيف المدينة – من غير بنود", "en": "Run the city archive – no clause", "fx": {"flags": {"c35_archive": True}, "rel": {"lena": 1}}},
            {"id": "family", "de": "Eine Woche ans Meer – mit Eva und Nika", "ar": "أسبوع على البحر – مع إيفا ونيكا", "en": "A week by the sea – with Eva and Nika", "fx": {"flags": {"c35_family": True}, "rel": {"eva": 1, "nika": 1}}},
        ], "family"),
        shot("end", 4, I(5, "D"), [
            L("MIRA", "Nachtschicht. Jemand muss die Ansagen machen. Und diesmal weiß ich, wie spät es ist.", "وردية الليل. لازم حد يعمل النداءات. والمرة دي أنا عارفة الساعة كام.", "Night shift. Someone has to make the announcements. And this time I know what time it is.", when={"c35_desk": True}),
            L("MIRA", "Das Archiv. Jede Akte, die dort liegt, darf jeder lesen. Das ist die einzige Bedingung, die ich stelle.", "الأرشيف. أي ملف هناك من حق أي حد يقراه. وده الشرط الوحيد اللي بحطه.", "The archive. Every file there may be read by anyone. That's the only condition I set.", when={"c35_archive": True}),
            L("MIRA", "Das Meer. Nika will Mama das Schwimmen beibringen. Mama sagt, sie kann es schon. Wir werden sehen.", "البحر. نيكا عايزة تعلّم ماما العوم. وماما بتقول إنها بتعرف. هنشوف.", "The sea. Nika wants to teach Mum to swim. Mum says she already can. We'll see.", when={"c35_family": True}),
            L("EVAL", "Mira? Bist du noch am Bahnhof? Ich höre die Durchsagen. Sie klingen anders als früher. Ruhiger.", "ميرا؟ إنتي لسه في المحطة؟ أنا سامعة النداءات. صوتها مختلف عن زمان. أهدى.", "Mira? Are you still at the station? I can hear the announcements. They sound different than they used to. Calmer."),
            L("MIRA", "Ja, Mama. Ich komme. Der nächste Zug fährt pünktlich.", "أيوه يا ماما. أنا جاية. القطر الجاي هيقوم في ميعاده.", "Yes, Mum. I'm coming. The next train leaves on time."),
            L("N", "Ende.", "النهاية.", "The end."),
        ], fx={"flags": {"hook_c35": True, "season7_done": True}, "check": {"daylight": "done"}, "journal": T("Der Bericht vom März ist aufgehoben worden. Die Kommission stellt fest: Eva Falk hat richtig gehandelt und dreiundvierzig Menschen geschützt. Das Verfahren gegen Ralf Sommer liegt bei der Staatsanwaltschaft. Jonas hat seine Aussage unterschrieben: Er hat damals auf Hagens Anweisung den Wasseralarm quittiert und stumm geschaltet. Evas Protokoll ist geschrieben; die drei Ordner liegen im Stadtarchiv. Auf der Tafel an Gleis eins stehen Evas eigene Worte: «Erst, wenn der Zug leer ist.»", "تقرير مارس اتلغى. اللجنة قرّرت: إيفا فالك تصرّفت صح وحمت تلاتة وأربعين إنسان. والقضية ضد رالف زومر عند النيابة. جوناس مضى على أقواله: هو ساعتها بأمر من هاجن أكّد استلام إنذار المية وقفل صوته. محضر إيفا اتكتب؛ والتلات ملفات في أرشيف المدينة. وعلى اللوحة اللي على رصيف واحد مكتوب كلام إيفا نفسها: «Erst, wenn der Zug leer ist.»", "The March report has been annulled. The commission finds: Eva Falk acted correctly and protected forty-three people. The proceedings against Ralf Sommer are with the public prosecutor. Jonas has signed his statement: back then, on Hagen's instruction, he acknowledged and muted the water alarm. Eva's record is written; the three folders are in the city archive. The plaque on platform one carries Eva's own words: «Only when the train is empty.»")}),
    ],
    [("jonas", I(3, "D")), ("mira", I(5, "D"))],
    [T("Die Anzeigetafel ansehen", "تبص على لوحة المواعيد", "Look at the departure board") | {"id": "board"}, T("Die Bekanntmachung lesen", "تقرا البيان", "Read the notice") | {"id": "notice"},
     T("Jonas zuhören", "تسمع جوناس", "Listen to Jonas") | {"id": "jonas"}, T("Die Ordner abgeben", "تسلّم الملفات", "Hand over the folders") | {"id": "folders"},
     T("Ins Tageslicht gehen", "تمشي لنور النهار", "Walk into daylight") | {"id": "daylight"}],
    [{"id": "platform", "x": 30, "y": 55, **T("Gleis eins", "رصيف واحد", "Platform one")}, {"id": "concourse", "x": 55, "y": 40, **T("Bahnhofshalle", "صالة المحطة", "Concourse")}, {"id": "archive", "x": 80, "y": 50, **T("Stadtarchiv", "أرشيف المدينة", "City archive")}],
    I(2, "A"), I(2, "B"),
)
