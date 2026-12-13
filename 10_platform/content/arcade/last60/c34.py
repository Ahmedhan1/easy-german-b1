# THE LAST 60 SECONDS – Chapter 34 «Elias» (season 7 «Die Wahrheit», B2.2)
# Five in the morning, the old signal box. Elias first appears on a video call, then in person. He kept a copy of the
# loop recorder every night for twenty years. He names the gap: Ralf Sommer, the maintenance vendor's technician with
# temp badge 17, deleted the water alarm and set the system clock back at 00:12 on Hagen's order, with the shared
# «system» account. Elias recorded it on a small pocket camera. Why he stayed silent; what silence costs. At dawn he
# hands over a sealed statement and the key to his archive.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 34
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Elias", "إلياس", "Elias"),
    T("Er hat das Band gerettet, versteckt und zwanzig Jahre geschwiegen. Heute, um fünf Uhr früh, erzählt Elias Kern, was in der Lücke war.", "هو اللي أنقذ الشريط، وخبّاه، وسكت عشرين سنة. النهارده، الساعة خمسة الفجر، إلياس كيرن هيحكي إيه اللي كان في الفجوة.", "He saved the tape, hid it and stayed silent for twenty years. Today, at five in the morning, Elias Kern tells what was in the gap."),
    T("sich lassen + Infinitiv, brauchen … zu, Konjunktiv II ohne «wenn», hiermit (formelle Erklärung)", "sich lassen + مصدر، brauchen … zu، Konjunktiv II من غير «wenn»، hiermit (إقرار رسمي)", "sich lassen + infinitive, brauchen … zu, Konjunktiv II without «wenn», hiermit (formal declaration)"),
    "B2.2", "05:00",
    [T("Der Anruf", "المكالمة", "The call"), T("Die Kapseln", "الكبسولات", "The capsules"), T("Die Lücke", "الفجوة", "The gap"),
     T("Das Schweigen", "السكوت", "The silence"), T("Der Morgen", "الصبح", "The morning")],
    [
        shot("box", 0, I(1, "A"), [
            L("N", "Das alte Stellwerk, fünf Uhr früh. Draußen Regen. Lena ist auch da – Elias hat sie in einer zweiten Nachricht dazugebeten: «Bring jemanden mit, der Protokoll schreiben darf.» Auf dem Bildschirm: Elias, per Video.", "كابينة الإشارات القديمة، الساعة خمسة الفجر. برّه مطر. لينا موجودة كمان – إلياس طلبها في رسالة تانية: «هاتي حد مسموحله يكتب محضر.» وعلى الشاشة: إلياس، فيديو.", "The old signal box, five in the morning. Rain outside. Lena is there too – Elias asked for her in a second message: «Bring someone who is allowed to take minutes.» On the screen: Elias, on video."),
        ]),
        shot("call", 0, I(1, "B"), [
            L("ELIAS", "Ich bin unten, vor der Tür. Ich wollte erst eure Gesichter sehen. Zwanzig Jahre habe ich mir vorgestellt, wie dieser Morgen aussieht. Ich komme hoch.", "أنا تحت، قدام الباب. كنت عايز أشوف وشوشكم الأول. عشرين سنة وأنا بتخيّل الصبح ده شكله إيه. أنا طالع.", "I'm downstairs, outside the door. I wanted to see your faces first. For twenty years I've imagined what this morning looks like. I'm coming up."),
        ], hot=spot("thing", 30, 50, 40, 34, T("Auf dem Tisch", "على الترابيزة", "On the table"), I(1, "C"), [
            L("N", "Ein Päckchen, das Elias vorausgeschickt hat: eine kleine Taschenkamera, eine Messingmarke der Wartungsfirma, ein Kabel. Die Kamera ist zwanzig Jahre alt. Der Akku ist neu.", "طرد إلياس بعته قبله: كاميرا جيب صغيرة، وعملة نحاس بتاعة شركة الصيانة، وكابل. الكاميرا عمرها عشرين سنة. والبطارية جديدة.", "A package Elias sent ahead: a small pocket camera, a brass token from the maintenance vendor, a cable. The camera is twenty years old. The battery is new."),
        ], fx={"clues": ["pocket_camera"], "check": {"call": "done"}, "learn": learn(("die Taschenkamera, -s", "كاميرا الجيب", "pocket camera"),)})),
        quiz("q_lassen", 0, I(1, "D"), [
            L("LENA", "Wenn auf dieser Kamera ist, was er sagt, lässt sich alles beweisen. Die Uhr, der Alarm, der Name.", "لو اللي بيقوله موجود على الكاميرا دي، يبقى كل حاجة ممكن تتثبت. الساعة، والإنذار، والاسم.", "If what he says is on this camera, everything can be proven. The clock, the alarm, the name."),
        ], T("«Alles lässt sich beweisen.» Was bedeutet das?", "«Alles lässt sich beweisen.» معناها إيه؟", "«Alles lässt sich beweisen.» What does it mean?"), [
            A("can", "Man kann alles beweisen.", "ممكن نثبت كل حاجة.", "Everything can be proven.", True, T("Richtig: «sich lassen + Infinitiv» = man kann es machen / es kann gemacht werden. Eine Alternative zum Passiv mit «können».", "صح: «sich lassen + مصدر» = ممكن يتعمل. بديل للمبني للمجهول مع «können».", "Right: «sich lassen + infinitive» = it can be done. An alternative to the passive with «können».")),
            A("leave", "Man lässt alles, wie es ist.", "بنسيب كل حاجة زي ما هي.", "Everything is left as it is.", False, T("«lassen» kann «nicht verändern» heißen – aber «sich lassen + Infinitiv» bedeutet «kann gemacht werden».", "«lassen» ممكن تبقى «يسيب» – بس «sich lassen + مصدر» معناها «ممكن يتعمل».", "«lassen» can mean «leave as is» – but «sich lassen + infinitive» means «can be done».")),
            A("must", "Man muss alles beweisen.", "لازم نثبت كل حاجة.", "Everything must be proven.", False, T("Nicht «muss», sondern «kann».", "مش «لازم»، لأ «ممكن».", "Not «must» but «can».")),
        ], T("sich lassen + Infinitiv = kann … werden", "sich lassen + مصدر = ممكن يتعمل", "sich lassen + infinitive = can be …"),
            T("sich lassen + Infinitiv", "sich lassen + مصدر", "sich lassen + infinitive"), "sich_lassen",
            fx={"rel": {"lena": 1}, "learn": learn(("Das lässt sich beweisen.", "ده ممكن يتثبت.", "That can be proven."),)}),
        explore("capsules", 1, I(2, "A"), L("N", "Elias führt sie in den Nebenraum. Regale bis zur Decke, voller Metallkapseln. Sieh dich um.", "إلياس بياخدهم للأوضة اللي جنبها. رفوف لحد السقف، مليانة كبسولات معدن. بص حواليك.", "Elias leads them into the side room. Shelves up to the ceiling, full of metal capsules. Look around."), [
            spot("explain", 30, 30, 40, 50, T("Elias", "إلياس", "Elias"), I(2, "B"), [
                L("ELIAS", "Jede Kapsel ist eine Nacht. Nach jener Nacht habe ich jeden Morgen die sechzig Sekunden des Ringspeichers kopiert. Zwanzig Jahre lang. Siebentausend Nächte.", "كل كبسولة ليلة. بعد الليلة دي كنت كل يوم الصبح بنسخ الستين ثانية بتوع المسجّل الدوّار. عشرين سنة. سبع تلاف ليلة.", "Every capsule is a night. After that night I copied the loop recorder's sixty seconds every morning. For twenty years. Seven thousand nights."),
            ], fx={"check": {"capsules": "done"}, "rel": {"elias": 1}}),
            spot("rack", 30, 40, 50, 40, T("Die Kapseln", "الكبسولات", "The capsules"), I(2, "C"), [
                L("N", "Jede Kapsel trägt ein Datum. Auf keiner steht der dritte März. Die ist nicht hier. Die liegt bei der Kommission.", "كل كبسولة عليها تاريخ. ومافيش ولا واحدة عليها تلاتة مارس. دي مش هنا. دي عند اللجنة.", "Every capsule bears a date. None says the third of March. That one isn't here. It's with the commission."),
            ]),
            spot("mira", 30, 10, 40, 60, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Siebentausend Nächte. Er hat gewartet, dass jemand fragt. Und ich habe gewartet, dass jemand antwortet.", "سبع تلاف ليلة. هو كان مستني حد يسأل. وأنا كنت مستنية حد يرد.", "Seven thousand nights. He was waiting for someone to ask. And I was waiting for someone to answer."),
            ]),
        ]),
        shot("rec", 2, I(3, "A"), [
            L("N", "An der Werkbank öffnet Elias einen alten Ringspeicher. Spulen, ein Zeiger, kleine Lampen. Seine Hände wissen noch genau, wo alles ist.", "على البنك إلياس بيفتح مسجّل دوّار قديم. بكر، ومؤشر، ولمبات صغيرة. إيديه لسه عارفة كل حاجة فين بالظبط.", "At the workbench Elias opens an old loop recorder. Reels, a needle, small lamps. His hands still know exactly where everything is."),
        ]),
        talk("etalk", 2, I(3, "B"), "elias", [
            L("ELIAS", "Fragt. Lena schreibt mit. Ich will, dass es diesmal irgendwo steht.", "اسألوا. ولينا بتكتب. أنا عايز المرة دي يبقى مكتوب في حتة.", "Ask. Lena is taking notes. This time I want it written down somewhere."),
        ], [
            O("who", "Wer hat die Lücke gemacht?", "مين اللي عمل الفجوة؟", "Who made the gap?", [
                L("ELIAS", "Ralf Sommer. Der Techniker der Wartungsfirma, mit dem Ausweis siebzehn. Um null Uhr zwölf, mit dem Konto «system». Hagen stand daneben und hat gesagt: «Vier Minuten zurück. Und der Alarm ist nie passiert.» Meine Kamera lag auf dem Pult. Sie lief.", "رالف زومر. فني شركة الصيانة، أبو الكارنيه سبعتاشر. الساعة اتناشر واتناشر دقيقة، بحساب «system». وهاجن كان واقف جنبه وقال: «رجّع أربع دقايق. والإنذار عمره ما حصل.» والكاميرا بتاعتي كانت على اللوحة. وكانت شغالة.", "Ralf Sommer. The maintenance vendor's technician, with badge seventeen. At zero twelve, with the «system» account. Hagen stood next to him and said: «Four minutes back. And the alarm never happened.» My camera was lying on the desk. It was running."),
            ], fx={"clues": ["sommer_named"], "check": {"gap": "done"}}),
            O("why", "Warum hast du geschwiegen?", "سكتّ ليه؟", "Why did you stay silent?", [
                L("ELIAS", "Sommer hat am nächsten Tag zu mir gesagt: «Wenn das Band auftaucht, bist du dran. Du hast es aufgenommen.» Ich war dreiundzwanzig. Ich hatte Angst. Und dann wurde aus einem Tag ein Jahr. Und aus einem Jahr zwanzig.", "زومر قالّي تاني يوم: «لو الشريط ظهر، إنت اللي هتشيل الليلة. إنت اللي سجّلته.» كان عندي تلاتة وعشرين سنة. كنت خايف. وبعدين اليوم بقى سنة. والسنة بقت عشرين.", "The next day Sommer said to me: «If the tape turns up, you're in trouble. You recorded it.» I was twenty-three. I was afraid. And then one day became a year. And one year became twenty."),
            ], fx={"rel": {"elias": 1}}),
            O("word", "Was ist ein «Mitschnitt»?", "يعني إيه «Mitschnitt»؟", "What is a «Mitschnitt»?", [
                L("ELIAS", "Eine Aufnahme von etwas, das gerade passiert – ohne dass man es vorher plant. Ein Mitschnitt ist nicht gestellt.", "تسجيل لحاجة بتحصل ساعتها – من غير ما تخطط لها قبل كده. والتسجيل ده مش متمثّل.", "A recording of something as it happens – without planning it in advance. A Mitschnitt isn't staged."),
            ], keep=True),
        ]),
        typ("q_brauchen", 2, I(3, "C"), [
            L("ELIAS", "Ihr braucht mir nicht zu glauben. Ihr braucht nur auf Wiedergabe zu drücken.", "مش لازم تصدّقوني. كفاية تدوسوا تشغيل.", "You don't need to believe me. You only need to press play."),
        ], T("Ergänze: «Ihr braucht nur auf Wiedergabe … drücken.»", "كمّل: «Ihr braucht nur auf Wiedergabe … drücken.»", "Complete: «Ihr braucht nur auf Wiedergabe … drücken.»"),
            ["zu"],
            T("Richtig: «brauchen» mit «nicht» oder «nur» verlangt «zu» + Infinitiv: Du brauchst nicht zu kommen. Du brauchst nur zu fragen.", "صح: «brauchen» مع «nicht» أو «nur» محتاجة «zu» + مصدر: Du brauchst nicht zu kommen. Du brauchst nur zu fragen.", "Right: «brauchen» with «nicht» or «nur» takes «zu» + infinitive: Du brauchst nicht zu kommen. Du brauchst nur zu fragen."),
            T("Ein kleines Wort vor dem Infinitiv.", "كلمة صغيرة قبل المصدر.", "A small word before the infinitive."),
            T("z _", "z _", "z _"),
            T("brauchen nur / nicht … zu", "brauchen nur / nicht … zu", "brauchen nur / nicht … zu"), "brauchen_zu",
            fx={"learn": learn(("Du brauchst nur zu fragen.", "كفاية تسأل.", "You only need to ask."),)}),
        shot("elias3", 2, I(3, "D"), [
            L("N", "Auf der kleinen Kamera: ein dunkles Bild, ein Pult, eine Hand auf einer Tastatur. Und eine Stimme, die Mira inzwischen kennt: «Vier Minuten zurück. Und der Alarm ist nie passiert.»", "على الكاميرا الصغيرة: صورة ضلمة، ولوحة، وإيد على كيبورد. وصوت ميرا بقت عارفاه: «رجّع أربع دقايق. والإنذار عمره ما حصل.»", "On the small camera: a dark picture, a desk, a hand on a keyboard. And a voice Mira knows by now: «Four minutes back. And the alarm never happened.»"),
        ], fx={"clues": ["hagen_on_camera"]}),
        shot("door", 3, I(4, "A"), [
            L("N", "Die Tür zum Bahnsteig steht offen. Es wird langsam hell. Elias geht auf und ab, Mira sitzt. Lena hat das Protokoll zugeklappt und ist hinausgegangen.", "باب الرصيف مفتوح. الدنيا بتنوّر براحة. إلياس رايح جاي، وميرا قاعدة. ولينا قفلت المحضر وخرجت.", "The door to the platform is open. It's slowly getting light. Elias paces up and down, Mira sits. Lena has closed the minutes and gone out."),
        ], hot=spot("cups", 30, 54, 44, 30, T("Der Tisch", "الترابيزة", "The table"), I(4, "C"), [
            L("N", "Zwei Tassen, kalt geworden. Ein Notizbuch, zugeklappt. Auf dem Umschlag nur eine Zahl: 7300.", "فنجانين، بردوا. وكشكول مقفول. وعلى الغلاف رقم بس: 7300.", "Two cups, gone cold. A notebook, closed. On the cover only a number: 7300."),
        ], fx={"check": {"talk": "done"}})),
        quiz("q_konj2", 3, I(4, "B"), [
            L("ELIAS", "Hätte ich damals geredet, wäre deine Mutter nicht gegangen. Das denke ich jeden Morgen.", "لو كنت اتكلمت ساعتها، مامتك ماكانتش مشيت. ده اللي بفكر فيه كل يوم الصبح.", "Had I spoken back then, your mother wouldn't have left. That's what I think every morning."),
            L("MIRA", "Vielleicht. Vielleicht hätten sie dich auch zum Täter gemacht. Wir wissen es nicht. Wir wissen nur, was heute ist.", "يمكن. ويمكن كانوا خلّوك إنت الجاني. إحنا مانعرفش. إحنا عارفين بس النهارده إيه.", "Maybe. Maybe they would have made you the culprit too. We don't know. We only know what today is."),
        ], T("«Hätte ich damals geredet, wäre deine Mutter nicht gegangen.» Was ist richtig?", "«Hätte ich damals geredet, wäre deine Mutter nicht gegangen.» إيه الصح؟", "«Hätte ich damals geredet, wäre deine Mutter nicht gegangen.» What is correct?"), [
            A("irreal", "Elias hat nicht geredet; Eva ist gegangen. Der Satz beschreibt, was hätte sein können.", "إلياس ماتكلمش؛ وإيفا مشيت. والجملة بتوصف اللي كان ممكن يحصل.", "Elias didn't speak; Eva left. The sentence describes what could have been.", True, T("Richtig: irrealer Bedingungssatz der Vergangenheit. Ohne «wenn» steht das Verb vorne: «Hätte ich geredet» = «Wenn ich geredet hätte».", "صح: جملة شرط مش حقيقية في الماضي. من غير «wenn» الفعل بييجي في الأول: «Hätte ich geredet» = «Wenn ich geredet hätte».", "Right: unreal conditional in the past. Without «wenn» the verb comes first: «Hätte ich geredet» = «Wenn ich geredet hätte».")),
            A("question", "Es ist eine Frage.", "دي سؤال.", "It's a question.", False, T("Das Verb steht vorne, aber es gibt kein Fragezeichen – es ist eine Bedingung ohne «wenn».", "الفعل في الأول، بس مافيش علامة استفهام – ده شرط من غير «wenn».", "The verb is first, but there's no question mark – it's a condition without «wenn».")),
            A("real", "Elias hat geredet, und Eva ist geblieben.", "إلياس اتكلم، وإيفا فضلت.", "Elias spoke, and Eva stayed.", False, T("«hätte … wäre» zeigt: Beides ist nicht passiert.", "«hätte … wäre» بتوضّح: الاتنين ماحصلوش.", "«hätte … wäre» shows: neither happened.")),
        ], T("Hätte ich … , wäre … = Wenn ich … hätte, …", "Hätte ich … , wäre … = لو كنت …", "Hätte ich … , wäre … = If I had …"),
            T("Konjunktiv II ohne «wenn»", "Konjunktiv II من غير «wenn»", "Konjunktiv II without «wenn»"), "konj2_ohne_wenn",
            fx={"rel": {"elias": 1}, "learn": learn(("Hätte ich das gewusst, …", "لو كنت عرفت ده، …", "Had I known that, …"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Ich habe zwanzig Jahre jemanden gesucht, dem ich die Schuld geben kann. Jetzt sitzt er vor mir, und ich will nur, dass er aufhört, Kapseln zu zählen.", "أنا عشرين سنة بدوّر على حد أرمي عليه الذنب. ودلوقتي هو قاعد قدامي، وكل اللي عايزاه إنه يبطّل يعدّ كبسولات.", "For twenty years I looked for someone to blame. Now he sits in front of me, and all I want is for him to stop counting capsules."),
        ]),
        shot("dawn", 4, I(5, "A"), [
            L("N", "Sonnenaufgang über dem Hafen. Elias legt einen Umschlag mit Wachssiegel auf den Tisch. Daneben einen alten Schlüssel.", "شروق الشمس على الميناء. إلياس بيحط ظرف عليه ختم شمع على الترابيزة. وجنبه مفتاح قديم.", "Sunrise over the harbour. Elias puts an envelope with a wax seal on the table. Next to it an old key."),
        ]),
        order("q_hiermit", 4, I(5, "B"), [
            L("ELIAS", "Meine Aussage. Unterschrieben, mit Datum. Der erste Satz ist der schwerste. Ich habe ihn hundertmal geschrieben.", "أقوالي. ممضية، وبالتاريخ. أول جملة هي الأصعب. كتبتها مية مرة.", "My statement. Signed, dated. The first sentence is the hardest. I wrote it a hundred times."),
        ], T("Bau Elias' ersten Satz: «Hiermit erkläre ich, dass die Aufnahme echt ist.»", "ركّب أول جملة لإلياس: «Hiermit erkläre ich, dass die Aufnahme echt ist.»", "Build Elias's first sentence: «I hereby declare that the recording is genuine.»"),
            [("dass", "dass die Aufnahme"), ("hier", "Hiermit"), ("echt", "echt ist."), ("erk", "erkläre ich,")], ["hier", "erk", "dass", "echt"],
            T("Richtig: «Hiermit erkläre ich, dass die Aufnahme echt ist.» «hiermit» = mit diesem Schreiben – der Anfang jeder formellen Erklärung.", "صح: «Hiermit erkläre ich, dass die Aufnahme echt ist.» «hiermit» = بالورقة دي – بداية أي إقرار رسمي.", "Right: «Hiermit erkläre ich, dass die Aufnahme echt ist.» «hiermit» = with this document – the start of every formal declaration."),
            T("«Hiermit» auf Position 1, dann das Verb. Im dass-Satz steht das Verb am Ende.", "«Hiermit» في الأول، وبعدها الفعل. وفي جملة dass الفعل في الآخر.", "«Hiermit» in position 1, then the verb. In the dass-clause the verb goes last."),
            T("Hiermit erkläre ich, dass …", "Hiermit erkläre ich, dass …", "Hiermit erkläre ich, dass …"),
            T("hiermit (formelle Erklärung)", "hiermit (إقرار رسمي)", "hiermit (formal declaration)"), "hiermit"),
        timed("give", 4, I(5, "C"), [
            L("ELIAS", "Der Schlüssel ist für das Archiv mit den Kapseln. Die Aussage ist für die Kommission. Was machen wir zuerst?", "المفتاح ده لأرشيف الكبسولات. والأقوال للجنة. نعمل إيه الأول؟", "The key is for the capsule archive. The statement is for the commission. What do we do first?"),
        ], [
            {"id": "lena", "de": "Lena bringt die Aussage sofort zur Kommission", "ar": "لينا توصّل الأقوال للجنة حالًا", "en": "Lena takes the statement to the commission right away", "fx": {"flags": {"c34_lena": True}, "rel": {"lena": 1}}},
            {"id": "self", "de": "Elias kommt selbst mit zur Kommission", "ar": "إلياس ييجي بنفسه للجنة", "en": "Elias comes to the commission himself", "fx": {"flags": {"c34_self": True}, "rel": {"elias": 1}, "stress": 1}},
            {"id": "eva", "de": "Zuerst zu Eva – sie soll es als Erste hören", "ar": "لإيفا الأول – هي لازم تسمعه قبل أي حد", "en": "To Eva first – she should hear it first", "fx": {"flags": {"c34_eva": True}, "rel": {"eva": 1}}},
        ], "lena"),
        shot("end", 4, I(5, "D"), [
            L("LENA", "Ich nehme ihn. Um neun liegt er auf dem Tisch der Vorsitzenden. Mit Eingangsstempel.", "أنا هاخده. الساعة تسعة هيبقى على ترابيزة الرئيسة. بختم الاستلام.", "I'll take it. At nine it'll be on the chairwoman's desk. With a receipt stamp.", when={"c34_lena": True}),
            L("ELIAS", "Ja. Ich habe zwanzig Jahre Briefe geschickt. Diesmal bringe ich mich selbst.", "آه. أنا عشرين سنة ببعت جوابات. المرة دي هوصّل نفسي بنفسي.", "Yes. For twenty years I sent letters. This time I'll bring myself.", when={"c34_self": True}),
            L("ELIAS", "Eva zuerst. Sie hat es mehr verdient als jede Kommission.", "إيفا الأول. هي تستاهله أكتر من أي لجنة.", "Eva first. She deserves it more than any commission.", when={"c34_eva": True}),
            L("MIRA", "Ein Umschlag, ein Schlüssel, ein Sonnenaufgang. Ich habe sechzig Sekunden gesucht. Gefunden habe ich Menschen.", "ظرف، ومفتاح، وشروق شمس. أنا كنت بدوّر على ستين ثانية. ولقيت بني آدمين.", "An envelope, a key, a sunrise. I was looking for sixty seconds. I found people."),
        ], fx={"flags": {"hook_c34": True}, "check": {"statement": "done"}, "journal": T("Elias hat zwanzig Jahre lang jeden Morgen die sechzig Sekunden des Ringspeichers kopiert. Er nennt die Lücke: Ralf Sommer, Techniker der Wartungsfirma mit Ausweis 17, hat um 00:12 mit dem Konto «system» die Uhr vier Minuten zurückgestellt und den Wasseralarm gelöscht – auf Befehl von Werner Hagen. Elias' Taschenkamera hat es aufgenommen. Sommer hatte ihm gedroht. Elias hat eine unterschriebene Aussage und den Schlüssel zu seinem Archiv übergeben.", "إلياس فضل عشرين سنة كل يوم الصبح ينسخ الستين ثانية بتوع المسجّل الدوّار. وقال مين عمل الفجوة: رالف زومر، فني شركة الصيانة أبو الكارنيه 17، الساعة 00:12 بحساب «system» رجّع الساعة أربع دقايق ومسح إنذار المية – بأمر من فيرنر هاجن. وكاميرا الجيب بتاعة إلياس سجّلت ده. زومر كان هدّده. وإلياس سلّم أقوال ممضية ومفتاح الأرشيف بتاعه.", "For twenty years Elias copied the loop recorder's sixty seconds every morning. He names the gap: Ralf Sommer, the maintenance vendor's technician with badge 17, set the clock back four minutes at 00:12 with the «system» account and deleted the water alarm – on Werner Hagen's orders. Elias's pocket camera recorded it. Sommer had threatened him. Elias handed over a signed statement and the key to his archive.")}),
    ],
    [("elias", I(3, "D")), ("lena", I(1, "B")), ("mira", I(4, "D"))],
    [T("Elias empfangen", "تستقبل إلياس", "Receive Elias") | {"id": "call"}, T("Die Kapseln sehen", "تشوف الكبسولات", "See the capsules") | {"id": "capsules"},
     T("Nach der Lücke fragen", "تسأل عن الفجوة", "Ask about the gap") | {"id": "gap"}, T("Zuhören", "تسمع", "Listen") | {"id": "talk"},
     T("Die Aussage annehmen", "تستلم الأقوال", "Accept the statement") | {"id": "statement"}],
    [{"id": "box", "x": 35, "y": 45, **T("Altes Stellwerk", "كابينة الإشارات القديمة", "Old signal box")}, {"id": "archive", "x": 65, "y": 40, **T("Kapselarchiv", "أرشيف الكبسولات", "Capsule archive")}, {"id": "platform", "x": 80, "y": 65, **T("Bahnsteig", "الرصيف", "Platform")}],
    I(2, "A"), I(2, "C"),
    nxt=T("Gleis eins", "رصيف واحد", "Platform One"),
)
