# THE LAST 60 SECONDS – Chapter 20 «Der Schaltraum» (season 4 «Nachtschicht», B1.1 – season finale)
# Lena Vogt from the building office signs a permit for the retired switch room – the power is still on. In the
# glass cabinet a slot with Armin's danger triangle. Both tokens together unlock two configuration exports: an open
# one from 3 March 00:15 (test for platform zero switched off) and a locked one from 2 March 23:39. In the corner an
# analog loop recorder – it always keeps the last sixty seconds. Its tape is new and blank; a note with an arrow says
# where the original went: depot R-17 at the harbour.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 20
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Schaltraum", "أوضة التحويل", "The Switch Room"),
    T("Ein Raum, der seit zehn Jahren schläft. Und ein Gerät, das sich immer nur an sechzig Sekunden erinnert.", "أوضة نايمة من عشر سنين. وجهاز عمره ما بيفتكر غير ستين ثانية.", "A room that has been asleep for ten years. And a machine that only ever remembers sixty seconds."),
    T("Wiederholung B1.1: ob, Passiv, obwohl ↔ trotzdem, indirekte Fragen", "مراجعة B1.1: ob، المبني للمجهول، obwohl ↔ trotzdem، الأسئلة غير المباشرة", "B1.1 review: ob, passive, obwohl ↔ trotzdem, indirect questions"),
    "B1.1", "07:40",
    [T("Das Bauamt", "مكتب البناء", "The building office"), T("Der Schaltschrank", "دولاب التحويل", "The switch cabinet"), T("Der Leser", "القارئ", "The reader"),
     T("Zwei Exporte", "ملفين متصدّرين", "Two exports"), T("Der Ringspeicher", "مسجّل الحلقة", "The loop recorder")],
    [
        shot("office", 0, I(1, "A"), [
            L("N", "Früh am Morgen, nach der Nachtschicht. Das Bauamt hat ein kleines Büro über dem alten Schaltraum. Lena Vogt sortiert Genehmigungen.", "بدري الصبح، بعد وردية الليل. مكتب البناء عنده أوضة صغيرة فوق أوضة التحويل القديمة. لينا فوجت بترتّب التصاريح.", "Early morning, after the night shift. The building office has a small room above the old switch room. Lena Vogt is sorting permits."),
        ]),
        shot("permit", 0, I(1, "B"), [
            L("LENA", "Der Schaltraum ist seit zehn Jahren stillgelegt. Ohne Genehmigung kommt da niemand rein. Auch Sie nicht, Frau Weiss.", "أوضة التحويل متقفلة من عشر سنين. محدش يدخلها من غير تصريح. ولا حتى إنتي، يا مدام فايس.", "The switch room has been shut down for ten years. Nobody goes in without a permit. Not even you, Ms Weiss."),
        ], hot=spot("desk", 46, 62, 30, 24, T("Der Tisch", "الترابيزة", "The desk"), I(1, "C"), [
            L("N", "Ein leeres Genehmigungsformular mit Lenas Stempel. Daneben ihr Prüfgerät. Ein oranges Licht: Im stillgelegten Raum fließt noch Strom.", "استمارة تصريح فاضية عليها ختم لينا. وجنبها جهاز القياس بتاعها. نور برتقاني: لسه فيه كهربا في الأوضة المقفولة.", "A blank permit form with Lena's stamp. Next to it her tester. An orange light: power is still flowing in the shut-down room."),
        ], fx={"clues": ["power_still_on"], "check": {"permit": "done"}, "learn": learn(("stillgelegt", "متوقّف عن الشغل / مقفول", "shut down, decommissioned"),)})),
        quiz("q_ob", 0, I(1, "D"), [
            L("LENA", "Ich weiß nicht, ob ich das unterschreiben darf. Aber ich weiß, dass in einem toten Raum kein Strom fließen sollte. Also unterschreibe ich.", "مش عارفة إذا كان مسموحلي أمضي على ده. بس عارفة إن أوضة ميتة المفروض مايبقاش فيها كهربا. يبقى همضي.", "I don't know whether I'm allowed to sign this. But I know that no power should flow in a dead room. So I'm signing."),
        ], T("Ist Lena am Anfang sicher, dass sie unterschreiben darf?", "لينا في الأول متأكدة إنها مسموحلها تمضي؟", "Is Lena sure at first that she's allowed to sign?"), [
            A("no", "Nein, sie ist nicht sicher – sie unterschreibt trotzdem.", "لأ، مش متأكدة – بس برضه بتمضي.", "No, she isn't sure – she signs anyway.", True, T("Richtig: «Ich weiß nicht, ob …» = offene Ja/Nein-Frage. Ihr Grund zu unterschreiben ist der Strom.", "صح: «Ich weiß nicht, ob …» = سؤال أيوه/لأ مفتوح. والسبب اللي خلاها تمضي هو الكهربا.", "Right: «Ich weiß nicht, ob …» = an open yes/no question. Her reason to sign is the power.")),
            A("yes", "Ja, sie weiß, dass sie es darf.", "أيوه، عارفة إنه مسموحلها.", "Yes, she knows she's allowed.", False, T("Das wäre «Ich weiß, dass ich darf». Sie sagt «ob».", "ده يبقى «Ich weiß, dass ich darf». هي قالت «ob».", "That would be «Ich weiß, dass ich darf». She says «ob».")),
            A("refuse", "Sie unterschreibt nicht.", "مش هتمضي.", "She doesn't sign.", False, T("Am Ende sagt sie: «Also unterschreibe ich.»", "في الآخر بتقول: «Also unterschreibe ich.»", "In the end she says: «Also unterschreibe ich.»")),
        ], T("ob = vielleicht ja, vielleicht nein", "ob = يمكن أيوه، يمكن لأ", "ob = maybe yes, maybe no"),
            T("ob: offene Frage (Wiederholung)", "ob: سؤال مفتوح (مراجعة)", "ob: open question (review)"), "ob_b1",
            fx={"rel": {"lena": 1}}),
        explore("room", 1, I(2, "A"), L("N", "Der Schaltraum. Staub, Regen am Fenster, ein großer Schrank hinter Glas. Sieh dich um.", "أوضة التحويل. تراب، ومطر على الشباك، ودولاب كبير ورا إزاز. بص حواليك.", "The switch room. Dust, rain on the window, a big cabinet behind glass. Look around."), [
            spot("cabinet", 2, 10, 20, 34, T("Der Schaltschrank", "دولاب التحويل", "The switch cabinet"), I(2, "B"), [
                L("MIRA", "Die Glastür ist nicht abgeschlossen. Die alten Schalter sind beschriftet, aber die Schrift ist verblasst. Nur ein Schlitz glänzt. Er wird benutzt.", "الباب الإزاز مش مقفول. المفاتيح القديمة عليها كتابة، بس باهتة. فتحة واحدة بس بتلمع. يعني بتتستخدم.", "The glass door isn't locked. The old switches are labelled, but the writing has faded. Only one slot is shiny. It's being used."),
            ], fx={"check": {"cabinet": "done"}}),
            spot("slot", 8, 48, 14, 24, T("Der Schlitz", "الفتحة", "The slot"), I(2, "C"), [
                L("N", "Ein runder Schlitz mit einer Kerbe. Daneben zwei Dreiecke. Gefahr auf dem Gleis – Armins Zeichen.", "فتحة مدوّرة فيها حز. وجنبها مثلثين. خطر على القضبان – علامة أرمين.", "A round slot with a notch. Next to it two triangles. Danger on the track – Armin's sign."),
            ], fx={"clues": ["slot_triangles"]}),
            spot("mira", 68, 22, 12, 72, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Hier wird seit zehn Jahren nichts mehr gemacht. Angeblich. Aber jemand kommt her. Regelmäßig.", "هنا مافيش أي شغل من عشر سنين. على حسب كلامهم. بس فيه حد بييجي هنا. بانتظام.", "Nothing has been done here for ten years. Supposedly. But someone comes here. Regularly."),
            ]),
        ]),
        shot("reader", 2, I(3, "A"), [
            L("N", "An der Wand neben dem Fenster: ein Leser für Wartungsmarken und ein alter Drucker. Mira hält beide Marken in der Hand.", "على الحيطة جنب الشباك: قارئ لقطع الصيانة وطابعة قديمة. ميرا ماسكة القطعتين في إيدها.", "On the wall by the window: a reader for maintenance tokens and an old printer. Mira holds both tokens in her hand."),
        ]),
        talk("lenatalk", 2, I(3, "B"), "lena", [
            L("LENA", "Ich stehe an der Tür. Ich sehe nichts, ich höre nur. Erklären Sie mir, was Sie tun.", "أنا واقفة على الباب. مش شايفة حاجة، سامعة بس. اشرحيلي إنتي بتعملي إيه.", "I'm standing at the door. I can't see anything, I can only hear. Explain to me what you're doing."),
        ], [
            O("may", "Darf ich die Marken einstecken?", "ينفع أحط القطع؟", "May I put the tokens in?", [
                L("LENA", "Sie haben die Genehmigung. Alles, was Sie hier tun, wird protokolliert. Also tun Sie es richtig.", "معاكي التصريح. كل اللي هتعمليه هنا هيتسجّل. فاعمليه صح.", "You have the permit. Everything you do here is logged. So do it properly."),
            ], fx={"rel": {"lena": 1}}),
            O("who", "Wer hat den Raum stillgelegt?", "مين قفل الأوضة؟", "Who shut the room down?", [
                L("LENA", "Die Betriebsleitung, vor zehn Jahren. Grund im Formular: «nicht mehr benötigt». Sonst nichts. Kein Name.", "إدارة التشغيل، من عشر سنين. السبب في الاستمارة: «مش محتاجينها». مافيش غير كده. ولا اسم.", "Operations management, ten years ago. Reason on the form: «no longer needed». Nothing else. No name."),
            ], fx={"clues": ["closed_by_mgmt"]}),
            O("word", "Was heißt «stillgelegt»?", "يعني إيه «stillgelegt»؟", "What does «stillgelegt» mean?", [
                L("LENA", "Außer Betrieb. Der Raum ist da, aber er arbeitet nicht mehr. Wie ein Bahnhof ohne Züge.", "مش شغالة. الأوضة موجودة، بس مابقتش بتشتغل. زي محطة من غير قطورات.", "Out of service. The room is there, but it doesn't work any more. Like a station without trains."),
            ], keep=True),
        ]),
        typ("q_gedruckt", 2, I(3, "C"), [
            L("N", "Mira steckt beide Marken in den Leser. Die Kerbe greift ins Zahnrad. Ein Brummen. Dann wird ein Papierstreifen gedruckt.", "ميرا بتحط القطعتين في القارئ. الحز بيدخل في الترس. صوت زنّة. وبعدين شريط ورق بيتطبع.", "Mira puts both tokens into the reader. The notch catches the gear. A hum. Then a paper strip is printed."),
        ], T("Ergänze im Passiv: «Dann wird ein Papierstreifen ….» (drucken)", "كمّل بالمبني للمجهول: «Dann wird ein Papierstreifen ….» (drucken)", "Complete in the passive: «Dann wird ein Papierstreifen ….» (drucken)"),
            ["gedruckt"],
            T("Richtig: Passiv = werden + Partizip II. drucken → gedruckt.", "صح: المبني للمجهول = werden + التصريف التالت. drucken ← gedruckt.", "Right: passive = werden + past participle. drucken → gedruckt."),
            T("Partizip II von «drucken»: ge-…-t.", "التصريف التالت من «drucken»: ge-…-t.", "Past participle of «drucken»: ge-…-t."),
            T("g _ d _ _ _ k _", "g _ d _ _ _ k _", "g _ d _ _ _ k _"),
            T("Passiv Präsens: wird gedruckt", "المبني للمجهول في المضارع: wird gedruckt", "Present passive: wird gedruckt"), "partizip_passiv",
            fx={"clues": ["two_tokens_open"], "check": {"reader": "done"}}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Zwei Dateien. «Export eins» und «Export zwei». Der Leser gibt sie nur mit beiden Marken frei. Mama wusste das.", "ملفين. «تصدير واحد» و«تصدير اتنين». القارئ مابيفتحهمش غير بالقطعتين مع بعض. وماما كانت عارفة ده.", "Two files. «Export one» and «export two». The reader only releases them with both tokens. Mum knew that."),
        ]),
        shot("table", 3, I(4, "A"), [
            L("N", "Auf dem großen Tisch schließt Mira zwei alte Speicher an ihr Diensttablet an. Kabel, Kopfhörer, Papiere. Draußen wird es hell.", "على الترابيزة الكبيرة ميرا بتوصّل جهازين تخزين قدام بالجهاز بتاع الشغل. سلوك، وسماعات، وورق. وبرّه الدنيا بتنوّر.", "On the big table Mira connects two old storage units to her work device. Cables, headphones, papers. Outside it's getting light."),
        ], hot=spot("drives", 36, 62, 30, 20, T("Die Speicher", "أجهزة التخزين", "The storage units"), I(4, "C"), [
            L("N", "Auf dem einen Speicher ein offenes Schloss: Export vom dritten März, 00:15. Auf dem anderen ein geschlossenes Schloss: zweiter März, 23:39.", "على جهاز منهم قفل مفتوح: تصدير يوم تلاتة مارس، 00:15. وعلى التاني قفل مقفول: تانين مارس، 23:39.", "On one unit an open lock: export from the third of March, 00:15. On the other a closed lock: second of March, 23:39."),
        ], fx={"clues": ["export_0015_open", "export_2339_locked"], "check": {"exports": "done"}})),
        quiz("q_obwohl", 3, I(4, "B"), [
            L("MIRA", "Obwohl der Export von 23:39 gesperrt ist, kann ich das Datum lesen. Und das Datum reicht mir schon.", "مع إن تصدير 23:39 مقفول، أقدر أقرا التاريخ. والتاريخ لوحده كفاية.", "Although the 23:39 export is locked, I can read the date. And the date alone is enough for me."),
        ], T("Welcher Satz bedeutet dasselbe?", "أنهي جملة معناها نفس الحاجة؟", "Which sentence means the same?"), [
            A("trotzdem", "Der Export ist gesperrt. Trotzdem kann ich das Datum lesen.", "التصدير مقفول. ومع ذلك أقدر أقرا التاريخ.", "The export is locked. Nevertheless I can read the date.", True, T("Richtig: «obwohl» (Nebensatz, Verb am Ende) und «trotzdem» (Hauptsatz, Verb danach) zeigen denselben Gegensatz.", "صح: «obwohl» (جملة تابعة، الفعل في الآخر) و«trotzdem» (جملة أساسية، الفعل بعدها) بيوضّحوا نفس التناقض.", "Right: «obwohl» (clause, verb at the end) and «trotzdem» (main clause, verb right after) show the same contrast.")),
            A("deshalb", "Der Export ist gesperrt. Deshalb kann ich das Datum lesen.", "التصدير مقفول. عشان كده أقدر أقرا التاريخ.", "The export is locked. That's why I can read the date.", False, T("«deshalb» ist eine Folge. Hier gibt es einen Gegensatz.", "«deshalb» نتيجة. هنا فيه تناقض.", "«deshalb» is a consequence. Here there's a contrast.")),
            A("weil", "Weil der Export gesperrt ist, kann ich nichts lesen.", "عشان التصدير مقفول، مش قادرة أقرا حاجة.", "Because the export is locked, I can't read anything.", False, T("Mira kann das Datum lesen.", "ميرا تقدر تقرا التاريخ.", "Mira can read the date.")),
        ], T("obwohl … = …, trotzdem …", "obwohl … = …، trotzdem …", "obwohl … = …, trotzdem …"),
            T("obwohl ↔ trotzdem", "obwohl ↔ trotzdem", "obwohl ↔ trotzdem"), "obwohl_trotzdem",
            fx={"learn": learn(("gesperrt", "مقفول / متقفل عليه", "locked"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Der offene Export ist von 00:15 – drei Minuten nach der Uhrzeitänderung. Darin ist der Test für Gleis Null ausgeschaltet. Der gesperrte ist von 23:39. Eine Minute vor dem Test. Darin ist die Wahrheit.", "التصدير المفتوح من 00:15 – بعد تغيير الساعة بتلات دقايق. فيه اختبار رصيف صفر مقفول. والمقفول من 23:39. قبل الاختبار بدقيقة. فيه الحقيقة.", "The open export is from 00:15 – three minutes after the time change. In it the platform zero test is switched off. The locked one is from 23:39. One minute before the test. That's where the truth is."),
        ], fx={"clues": ["config_hidden_after"]}),
        shot("corner", 4, I(5, "A"), [
            L("N", "Hinten in der Ecke, unter einem alten Gleisplan: ein Bandgerät mit zwei Spulen. Darüber klebt ein Zettel mit einem Pfeil nach unten.", "ورا في الركن، تحت خريطة قضبان قديمة: جهاز تسجيل ببكرتين. وفوقه ورقة لازقة عليها سهم لتحت.", "At the back in the corner, under an old track plan: a tape machine with two spools. Above it a note with an arrow pointing down."),
        ]),
        order("q_wer", 4, I(5, "B"), [
            L("MIRA", "Derselbe Pfeil wie auf der Filmklappe. Wer hat ihn hier aufgehängt? Und wann?", "نفس السهم اللي كان على الكلاكيت. مين علّقه هنا؟ وإمتى؟", "The same arrow as on the clapper slate. Who hung it here? And when?"),
        ], T("Bau die indirekte Frage.", "ركّب السؤال غير المباشر.", "Build the indirect question."),
            [("hung", "aufgehängt hat."), ("note", "den Zettel"), ("wonder", "Ich frage mich,"), ("who", "wer")], ["wonder", "who", "note", "hung"],
            T("Richtig: «Ich frage mich, wer den Zettel aufgehängt hat.» Fragewort vorne, Verb am Ende.", "صح: «Ich frage mich, wer den Zettel aufgehängt hat.» كلمة السؤال في الأول، والفعل في الآخر.", "Right: «Ich frage mich, wer den Zettel aufgehängt hat.» Question word first, verb at the end."),
            T("Ich frage mich, wer … hat.", "Ich frage mich, wer … hat.", "Ich frage mich, wer … hat."),
            T("Ich frage mich, wer …", "Ich frage mich, wer …", "Ich frage mich, wer …"),
            T("Indirekte Frage: Verb am Ende", "السؤال غير المباشر: الفعل في الآخر", "Indirect question: verb at the end"), "indirekte_frage_order",
            fx={"clues": ["arrow_again"]}),
        timed("loop", 4, I(5, "C"), [
            L("N", "Das Gerät ist ein Ringspeicher: Ein Band läuft im Kreis und nimmt immer nur die letzten sechzig Sekunden auf. Aber dieses Band ist neu und leer. Auf dem Zettel unter dem Pfeil: «Original: Lager R siebzehn, Hafen». Das Licht flackert.", "الجهاز ده مسجّل حلقة: شريط بيلف في دواير وبيسجّل دايمًا آخر ستين ثانية بس. بس الشريط ده جديد وفاضي. وعلى الورقة تحت السهم: «الأصل: مخزن R-17، الميناء». والنور بيرمش.", "The machine is a loop recorder: a tape runs in a circle and only ever records the last sixty seconds. But this tape is new and blank. On the note under the arrow: «Original: depot R-17, harbour». The light flickers."),
        ], [
            {"id": "play", "de": "Das leere Band abspielen", "ar": "أشغّل الشريط الفاضي", "en": "Play the blank tape", "fx": {"flags": {"c20_play": True}, "confidence": 1}},
            {"id": "nika", "de": "Nika ein Foto vom Gerät schicken", "ar": "أبعت لنيكا صورة الجهاز", "en": "Send Nika a photo of the machine", "fx": {"flags": {"c20_nika": True}, "rel": {"nika": 1}}},
            {"id": "lena", "de": "Lena den Zettel zeigen", "ar": "أوري لينا الورقة", "en": "Show Lena the note", "fx": {"flags": {"c20_lena": True}, "rel": {"lena": 1}}},
        ], "nika"),
        shot("end", 4, I(5, "D"), [
            L("N", "Rauschen. Sechzig Sekunden lang nur Rauschen. Dann springt das Band an den Anfang zurück. Jemand hat das Original rechtzeitig herausgenommen.", "وشّ. ستين ثانية وشّ بس. وبعدين الشريط بيرجع للأول. حد طلّع الأصل في الوقت المناسب.", "Hiss. Sixty seconds of nothing but hiss. Then the tape jumps back to the start. Someone took the original out in time.", when={"c20_play": True}),
            L("NIKA", "Ein Ringspeicher! Wenn das Original nicht überspielt wurde, sind da die letzten sechzig Sekunden vor dem Stopp drauf. Alle sechzig.", "مسجّل حلقة! لو الأصل ماتسجّلش عليه تاني، يبقى عليه آخر ستين ثانية قبل ما يقف. الستين كلهم.", "A loop recorder! If the original wasn't recorded over, it has the last sixty seconds before it stopped. All sixty.", when={"c20_nika": True}),
            L("LENA", "R siebzehn im Hafen? Das ist ein altes Lager der Bahn. Es gehört inzwischen der Stadt. Für das Tor brauchen Sie wieder eine Genehmigung – von mir.", "R-17 في الميناء؟ ده مخزن قديم للسكة الحديد. بقى بتاع المدينة دلوقتي. وعشان البوابة محتاجة تصريح تاني – مني.", "R-17 at the harbour? That's an old railway depot. It belongs to the city now. For the gate you'll need a permit again – from me.", when={"c20_lena": True}),
            L("MIRA", "Ein Band, das immer nur die letzten sechzig Sekunden behält. Jemand hat es angehalten, bevor es die Nacht vergessen konnte. Und es in den Hafen gebracht.", "شريط عمره ما بيحتفظ غير بآخر ستين ثانية. حد وقّفه قبل ما ينسى الليلة. وودّاه الميناء.", "A tape that only ever keeps the last sixty seconds. Someone stopped it before it could forget the night. And took it to the harbour."),
        ], fx={"flags": {"hook_c20": True, "season4_done": True}, "journal": T("Im stillgelegten Schaltraum öffnen beide Marken zwei Exporte: einen offenen vom 3. März, 00:15 (Test Gleis Null ausgeschaltet) und einen gesperrten vom 2. März, 23:39. In der Ecke ein Ringspeicher, der immer die letzten 60 Sekunden aufnimmt. Sein Band ist neu. Das Original: «Lager R-17, Hafen».", "في أوضة التحويل المقفولة القطعتين بيفتحوا ملفين: واحد مفتوح من 3 مارس، 00:15 (اختبار رصيف صفر مقفول) وواحد مقفول من 2 مارس، 23:39. في الركن مسجّل حلقة بيسجّل دايمًا آخر 60 ثانية. شريطه جديد. والأصل: «مخزن R-17، الميناء».", "In the shut-down switch room both tokens open two exports: an open one from 3 March, 00:15 (platform zero test switched off) and a locked one from 2 March, 23:39. In the corner a loop recorder that always keeps the last 60 seconds. Its tape is new. The original: «depot R-17, harbour».")}),
    ],
    [("lena", I(1, "D")), ("mira", I(2, "D"))],
    [T("Eine Genehmigung holen", "تاخد تصريح", "Get a permit") | {"id": "permit"}, T("Den Schaltschrank öffnen", "تفتح دولاب التحويل", "Open the switch cabinet") | {"id": "cabinet"},
     T("Die Marken einstecken", "تحط القطع", "Insert the tokens") | {"id": "reader"}, T("Die Exporte prüfen", "تفحص الملفات", "Check the exports") | {"id": "exports"}],
    [{"id": "office", "x": 30, "y": 40, **T("Bauamt", "مكتب البناء", "Building office")}, {"id": "switch", "x": 60, "y": 60, **T("Schaltraum", "أوضة التحويل", "Switch room")}],
    I(2, "A"), I(4, "C"),
    nxt=T("Die Karte", "الخريطة", "The Map"),
)
