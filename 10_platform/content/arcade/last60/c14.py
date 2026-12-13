# THE LAST 60 SECONDS – Chapter 14 «Armin» (season 3 «Der falsche Name», A2.2)
# Armin Keller, the retired dispatcher, in his workshop with a model of the old station. On the model he shows
# where train 17 stood. The old signal-box phone: at 23:41 operations management ordered him to cut the line
# to the booth – he hesitated. His report was rewritten: the third page is newer paper. At the window he gives
# Mira a reel that Elias Kern brought him a year later.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 14
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Armin", "أرمين", "Armin"),
    T("Zwanzig Jahre durfte er nichts sagen. Heute redet er.", "عشرين سنة ماكانش مسموحله يتكلم. النهارده بيتكلم.", "For twenty years he wasn't allowed to say anything. Today he talks."),
    T("Modalverben im Präteritum (musste, durfte, sollte, wollte), trotzdem", "أفعال الـ Modal في الماضي البسيط (musste, durfte, sollte, wollte)، trotzdem", "Modal verbs in the simple past (musste, durfte, sollte, wollte), trotzdem"),
    "A2.2", "16:20",
    [T("Die Werkstatt", "الورشة", "The workshop"), T("Das Modell", "الموديل", "The model"), T("Das Telefon", "التليفون", "The telephone"),
     T("Der Bericht", "التقرير", "The report"), T("Am Fenster", "عند الشباك", "At the window")],
    [
        shot("entry", 0, I(1, "A"), [
            L("N", "Am nächsten Nachmittag. Eine alte Werkstatt am Güterbahnhof. Es regnet. Armin Keller wartet schon an der Werkbank.", "تاني يوم بعد الضهر. ورشة قديمة جنب محطة البضاعة. بتمطر. أرمين كيلر مستني عند ترابيزة الشغل.", "The next afternoon. An old workshop by the freight yard. It's raining. Armin Keller is already waiting at the workbench."),
            L("ARMIN", "Sie sind also Evas Tochter. Kommen Sie rein. Machen Sie die Tür zu, es zieht.", "إنتي بقى بنت إيفا. ادخلي. اقفلي الباب، فيه هوا.", "So you're Eva's daughter. Come in. Close the door, there's a draught."),
        ]),
        shot("paper", 0, I(1, "B"), [
            L("ARMIN", "Das hier habe ich zwanzig Jahre lang in einer Schublade gehabt. Ich wollte es wegwerfen. Ich konnte es nicht.", "الورقة دي فضلت عندي في درج عشرين سنة. كنت عايز أرميها. ماقدرتش.", "I kept this in a drawer for twenty years. I wanted to throw it away. I couldn't."),
        ], hot=spot("fold", 52, 60, 22, 26, T("Das Papier", "الورقة", "The paper"), I(1, "C"), [
            L("N", "Ein altes, gefaltetes Blatt. Kein Text. Nur ein Dreieck mit Bleistift, sehr fest gezeichnet.", "ورقة قديمة مطبّقة. مافيهاش كلام. بس مثلث بالرصاص، مرسوم بضغط جامد.", "An old, folded sheet. No text. Just a triangle in pencil, drawn very hard."),
            L("ARMIN", "Das Dreieck war unser Zeichen im Stellwerk. Es heißt: Gefahr auf dem Gleis.", "المثلث ده كان علامتنا في كابينة الإشارات. معناه: خطر على القضبان.", "The triangle was our sign in the signal box. It means: danger on the track."),
        ], fx={"clues": ["triangle_danger"], "learn": learn(("das Stellwerk", "كابينة الإشارات", "signal box"),)})),
        quiz("q_durfte", 0, I(1, "D"), [
            L("ARMIN", "Nach der Nacht musste ich unterschreiben. Danach durfte ich nichts mehr sagen. Zwanzig Jahre lang.", "بعد الليلة دي كان لازم أمضي. وبعدها ماكانش مسموحلي أقول حاجة. عشرين سنة.", "After that night I had to sign. After that I wasn't allowed to say anything. For twenty years."),
        ], T("Was bedeutet «Ich durfte nichts sagen»?", "يعني إيه «Ich durfte nichts sagen»؟", "What does «Ich durfte nichts sagen» mean?"), [
            A("forbid", "Es war ihm verboten, etwas zu sagen.", "كان ممنوع عليه يقول أي حاجة.", "He was forbidden to say anything.", True, T("Richtig: «durfte» ist das Präteritum von «dürfen» (Erlaubnis). «nicht dürfen» = verboten.", "صح: «durfte» هو الماضي البسيط من «dürfen» (الإذن). «nicht dürfen» = ممنوع.", "Right: «durfte» is the simple past of «dürfen» (permission). «nicht dürfen» = forbidden.")),
            A("want", "Er wollte nichts sagen.", "هو ماكانش عايز يقول حاجة.", "He didn't want to say anything.", False, T("Das wäre «wollte». «durfte» ist Erlaubnis, nicht Wunsch.", "ده يبقى «wollte». «durfte» إذن، مش رغبة.", "That would be «wollte». «durfte» is permission, not wish.")),
            A("must", "Er musste alles sagen.", "كان لازم يقول كل حاجة.", "He had to say everything.", False, T("Nein. Er musste unterschreiben – und dann schweigen.", "لأ. كان لازم يمضي – وبعدين يسكت.", "No. He had to sign – and then keep quiet.")),
        ], T("dürfen = Erlaubnis.", "dürfen = إذن.", "dürfen = permission."),
            T("Präteritum: dürfen → durfte", "الماضي البسيط: dürfen ← durfte", "Simple past: dürfen → durfte"), "modal_prateritum",
            fx={"learn": learn(("ich musste", "كان لازم", "I had to"), ("ich durfte nicht", "ماكانش مسموحلي", "I wasn't allowed to"))}),
        explore("model", 1, I(2, "A"), L("N", "Auf der Werkbank liegt ein großer Plan. Daneben steht ein Modellzug. Sieh dich um.", "على ترابيزة الشغل فيه خريطة كبيرة. وجنبها قطر موديل. بص حواليك.", "A big plan lies on the workbench. Next to it stands a model train. Look around."), [
            spot("armin", 18, 18, 22, 58, T("Armin", "أرمين", "Armin"), I(2, "B"), [
                L("ARMIN", "Hier ist die Halle. Hier Gleis eins. Und hier, unter der Halle, Gleis Null. Um 23:38 kam der Zug siebzehn von Norden.", "هنا الصالة. وهنا رصيف واحد. وهنا، تحت الصالة، رصيف صفر. الساعة 23:38 قطر سبعتاشر جه من الشمال.", "Here's the hall. Here platform one. And here, under the hall, platform zero. At 23:38 train seventeen came from the north."),
            ], fx={"check": {"map": "done"}}),
            spot("train", 58, 74, 24, 16, T("Der Modellzug", "قطر الموديل", "The model train"), I(2, "C"), [
                L("ARMIN", "Die Weiche stand auf Gleis Null. Das wollte niemand. Die Maschine hat sie gestellt. Automatisch.", "التحويلة كانت على رصيف صفر. محدش كان عايز كده. الماكينة هي اللي حوّلتها. أوتوماتيك.", "The switch was set to platform zero. Nobody wanted that. The machine set it. Automatically."),
            ], fx={"clues": ["switch_zero"], "learn": learn(("die Weiche, -n", "التحويلة", "railway switch"),)}),
            spot("mira", 54, 15, 13, 55, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Hartwig. Die Maschine, die alle Hartwig genannt haben. Sie hat den Zug nach unten geschickt.", "هارتفيج. الماكينة اللي الكل كان بيسميها هارتفيج. هي اللي بعتت القطر لتحت.", "Hartwig. The machine everyone called Hartwig. It sent the train down below."),
            ], fx={"clues": ["machine_switch"]}),
        ]),
        shot("phone", 2, I(3, "A"), [
            L("N", "Armin stellt ein schwarzes Telefon mit Wählscheibe auf den Tisch. Es ist schwer und alt.", "أرمين بيحط تليفون أسود بقرص على الترابيزة. تقيل وقديم.", "Armin puts a black rotary phone on the table. It's heavy and old."),
            L("ARMIN", "Das Telefon aus dem Stellwerk. Ich habe es mitgenommen, als ich in Rente gegangen bin.", "ده تليفون كابينة الإشارات. أخدته معايا لما طلعت على المعاش.", "The phone from the signal box. I took it with me when I retired."),
        ]),
        talk("armintalk", 2, I(3, "B"), "armin", [
            L("ARMIN", "Um 23:41 hat dieses Telefon geklingelt. Ich höre es heute noch.", "الساعة 23:41 التليفون ده رنّ. لسه سامعه لحد النهارده.", "At 23:41 this phone rang. I still hear it today."),
        ], [
            O("who", "Wer hat angerufen?", "مين اللي اتصل؟", "Who called?", [
                L("ARMIN", "Die Betriebsleitung. Eine Stimme, die ich nicht kannte. Sie sagte: Die Durchsage muss sofort aufhören.", "إدارة التشغيل. صوت ماكنتش أعرفه. قال: النداء لازم يقف فورًا.", "Operations management. A voice I didn't know. It said: the announcement must stop immediately."),
            ], fx={"clues": ["order_management"], "check": {"story": "done"}}),
            O("did", "Was sollten Sie tun?", "كان مطلوب منك تعمل إيه؟", "What were you supposed to do?", [
                L("ARMIN", "Ich sollte die Leitung zur Kabine trennen. Ich habe gewartet. Zehn Sekunden. Vielleicht zwanzig.", "كان مطلوب مني أقطع الخط عن الكابينة. استنيت. عشر ثواني. يمكن عشرين.", "I was supposed to cut the line to the booth. I waited. Ten seconds. Maybe twenty."),
            ], fx={"clues": ["armin_waited"], "rel": {"armin": 1}}),
            O("word", "Was ist eine Betriebsleitung?", "يعني إيه إدارة التشغيل؟", "What is operations management?", [
                L("ARMIN", "Die Leute oben im Büro. Sie entscheiden, was am Bahnhof passiert. Wir unten mussten tun, was sie sagen.", "الناس اللي فوق في المكتب. هما اللي بيقرروا إيه اللي يحصل في المحطة. واحنا تحت كان لازم نعمل اللي بيقولوه.", "The people up in the office. They decide what happens at the station. We down below had to do what they said."),
            ], keep=True),
        ]),
        typ("q_musste", 2, I(3, "C"), [
            L("ARMIN", "Ich wollte die Leitung nicht trennen. Aber am Ende musste ich es tun.", "ماكنتش عايز أقطع الخط. بس في الآخر كان لازم أعمل كده.", "I didn't want to cut the line. But in the end I had to do it."),
        ], T("Ergänze mit «müssen» im Präteritum: «Am Ende … ich die Leitung trennen.»", "كمّل بـ «müssen» في الماضي البسيط: «Am Ende … ich die Leitung trennen.»", "Complete with «müssen» in the simple past: «Am Ende … ich die Leitung trennen.»"),
            ["musste"],
            T("Richtig: müssen → ich musste. Im Präteritum verlieren die Modalverben den Umlaut.", "صح: müssen ← ich musste. في الماضي البسيط أفعال الـ Modal بتفقد الـ Umlaut.", "Right: müssen → ich musste. In the simple past modal verbs lose the umlaut."),
            T("Ohne Umlaut, mit -te: muss-te.", "من غير Umlaut، وبـ -te: muss-te.", "No umlaut, with -te: muss-te."),
            T("müssen → musste", "müssen ← musste", "müssen → musste"),
            T("Präteritum: müssen → musste", "الماضي البسيط: müssen ← musste", "Simple past: müssen → musste"), "musste",
            fx={"learn": learn(("müssen – musste", "لازم – كان لازم", "must – had to"), ("wollen – wollte", "عايز – كان عايز", "want – wanted"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Sie haben gewartet. Deshalb konnte meine Mutter weitersprechen. Deshalb sind die Leute ausgestiegen.", "إنت استنيت. عشان كده ماما قدرت تكمّل كلام. وعشان كده الناس نزلوا.", "You waited. That's why my mother could keep talking. That's why the people got off."),
        ], fx={"rel": {"armin": 1}}),
        shot("papers", 3, I(4, "A"), [
            L("N", "Armin legt drei Blätter neben das Modell. Sein Bericht von damals. Eine Kopie aus dem Archiv, die er nie haben durfte.", "أرمين بيحط تلات ورقات جنب الموديل. تقريره من زمان. نسخة من الأرشيف ماكانش مسموحله تبقى معاه.", "Armin lays three sheets next to the model. His report from back then. A copy from the archive that he was never allowed to have."),
        ], hot=spot("sheets", 60, 54, 26, 22, T("Die Blätter", "الورق", "The sheets"), I(4, "C"), [
            L("N", "Zwei Blätter sind gelb und weich. Das dritte ist heller und glatter. Anderes Papier. Jünger.", "ورقتين لونهم أصفر وطريين. التالتة أفتح وأنعم. ورق تاني. أحدث.", "Two sheets are yellow and soft. The third is lighter and smoother. Different paper. Younger."),
        ], fx={"clues": ["page3_newer"], "check": {"report": "done"}})),
        quiz("q_trotzdem", 3, I(4, "B"), [
            L("ARMIN", "Ich habe geschrieben: «Warnung durch Frau Falk». Hier steht: «Durchsage durch M. Hartwig». Trotzdem steht meine Unterschrift darunter.", "أنا كتبت: «تحذير من مدام فالك». هنا مكتوب: «نداء من M. Hartwig». ومع ذلك إمضتي تحت.", "I wrote: «Warning by Mrs Falk». Here it says: «Announcement by M. Hartwig». Nevertheless my signature is underneath."),
        ], T("Was meint Armin mit «trotzdem»?", "أرمين يقصد إيه بـ «trotzdem»؟", "What does Armin mean by «trotzdem»?"), [
            A("despite", "Der Text ist falsch – aber seine Unterschrift ist da.", "الكلام غلط – بس إمضته موجودة.", "The text is wrong – but his signature is there.", True, T("Richtig: «trotzdem» = obwohl etwas dagegen spricht. Danach kommt das Verb: «Trotzdem steht …».", "صح: «trotzdem» = مع إن فيه حاجة ضد كده. وبعدها الفعل على طول: «Trotzdem steht …».", "Right: «trotzdem» = even though something speaks against it. The verb follows: «Trotzdem steht …».")),
            A("because", "Weil der Text falsch ist, hat er unterschrieben.", "عشان الكلام غلط، مضى.", "Because the text is wrong, he signed.", False, T("Das wäre «deshalb». «trotzdem» ist ein Gegensatz.", "ده يبقى «deshalb». «trotzdem» معناها عكس.", "That would be «deshalb». «trotzdem» is a contrast.")),
            A("never", "Es gibt keine Unterschrift.", "مافيش إمضا.", "There's no signature.", False, T("Doch: «meine Unterschrift steht darunter».", "لأ فيه: «إمضتي تحت».", "There is: «meine Unterschrift steht darunter».")),
        ], T("trotzdem ≠ deshalb", "trotzdem ≠ deshalb", "trotzdem ≠ deshalb"),
            T("trotzdem: Gegensatz", "trotzdem: عكس المتوقع", "trotzdem: contrast"), "trotzdem",
            fx={"clues": ["signature_kept"], "learn": learn(("trotzdem", "ومع ذلك", "nevertheless"), ("die Unterschrift, -en", "الإمضا", "signature"))}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Jemand hat die dritte Seite neu geschrieben. Und Ihre Unterschrift einfach behalten.", "حد كتب الصفحة التالتة من جديد. وساب إمضتك زي ما هي.", "Someone rewrote the third page. And simply kept your signature."),
            L("ARMIN", "Ich war alt genug, um es zu wissen. Und zu feige, um es zu sagen.", "كنت كبير كفاية إني أعرف. وجبان كفاية إني ماقولش.", "I was old enough to know it. And too cowardly to say it."),
        ]),
        shot("window", 4, I(5, "A"), [
            L("N", "Draußen wird es dunkel. Auf der Fensterbank steht ein altes Tonbandgerät. Armin holt etwas aus einer Kiste.", "برّه الدنيا بتضلّم. على الشباك فيه جهاز تسجيل قديم. أرمين بيطلّع حاجة من صندوق.", "Outside it's getting dark. An old tape machine stands on the windowsill. Armin takes something out of a box."),
        ]),
        order("q_elias", 4, I(5, "B"), [
            L("ARMIN", "Die Kopie vom Band hat man mir am nächsten Tag weggenommen. Aber ein Jahr später kam Elias Kern. Er gab mir diese Spule und sagte: Für Evas Familie. Wenn sie fragt.", "النسخة بتاعة الشريط خدوها مني تاني يوم. بس بعد سنة جه إلياس كيرن. إداني البكرة دي وقال: لعيلة إيفا. لو سألت.", "They took the copy of the tape from me the next day. But a year later Elias Kern came. He gave me this spool and said: For Eva's family. If they ask."),
        ], T("Warum hatte Armin die Spule? Bau den Satz.", "ليه البكرة كانت مع أرمين؟ ركّب الجملة.", "Why did Armin have the spool? Build the sentence."),
            [("keep", "behalten"), ("not", "nicht"), ("elias", "Elias"), ("spool", "die Spule"), ("wanted", "wollte")], ["elias", "wanted", "spool", "not", "keep"],
            T("Richtig: «Elias wollte die Spule nicht behalten.» Modalverb an Position zwei, Infinitiv am Ende.", "صح: «Elias wollte die Spule nicht behalten.» فعل الـ Modal في المكان التاني، والمصدر في الآخر.", "Right: «Elias wollte die Spule nicht behalten.» Modal verb in position two, infinitive at the end."),
            T("Subjekt, wollte, Objekt, nicht, Infinitiv.", "الفاعل، wollte، المفعول، nicht، المصدر.", "Subject, wollte, object, nicht, infinitive."),
            T("Elias wollte …", "Elias wollte …", "Elias wollte …"),
            T("Modalverb + Infinitiv am Ende", "فعل Modal + المصدر في الآخر", "Modal verb + infinitive at the end"), "modal_order",
            fx={"clues": ["spool_from_elias"]}),
        timed("reel", 4, I(5, "C"), [
            L("N", "Die Spule liegt auf der Fensterbank. Daneben eine gefaltete Karte, leer. Armins Gerät funktioniert noch. Nika wartet in der Stadt.", "البكرة على الشباك. جنبها كارت مطبّق، فاضي. جهاز أرمين لسه شغال. ونيكا مستنية في البلد.", "The spool lies on the windowsill. Next to it a folded card, blank. Armin's machine still works. Nika is waiting in town."),
        ], [
            {"id": "here", "de": "Die Spule sofort hier anhören", "ar": "أسمع البكرة هنا على طول", "en": "Listen to the spool right here", "fx": {"flags": {"c14_here": True}, "confidence": 2}},
            {"id": "nika", "de": "Die Spule zu Nika bringen", "ar": "أودّي البكرة لنيكا", "en": "Take the spool to Nika", "fx": {"flags": {"c14_nika": True}, "rel": {"nika": 1}}},
            {"id": "armin", "de": "Armin bitten, mitzukommen", "ar": "أطلب من أرمين ييجي معايا", "en": "Ask Armin to come along", "fx": {"flags": {"c14_armin": True}, "rel": {"armin": 1}}},
        ], "nika"),
        shot("end", 4, I(5, "D"), [
            L("N", "Armins Gerät knackt. Dann nur Rauschen – und ein Klopfen, dreimal. Ein Zeichen, kein Text.", "جهاز أرمين بيطقطق. بعدين وشّ بس – وخبط، تلات مرات. علامة، مش كلام.", "Armin's machine crackles. Then only hiss – and a knock, three times. A signal, not words.", when={"c14_here": True}),
            L("NIKA", "Bring sie her. Aber nicht mit der Bahn. Ich traue heute keinem Fahrplan.", "هاتيها هنا. بس مش بالقطر. أنا النهارده مش واثقة في أي جدول مواعيد.", "Bring it here. But not by train. I don't trust any timetable today.", when={"c14_nika": True}),
            L("ARMIN", "Mitkommen? Nein. Aber ich rufe Elias an. Er geht nicht ans Telefon – bei mir vielleicht doch.", "آجي معاكي؟ لأ. بس هتصل بإلياس. هو مابيردّش على التليفون – بس يمكن يرد عليّا.", "Come along? No. But I'll call Elias. He doesn't answer the phone – maybe he will for me.", when={"c14_armin": True}),
            L("MIRA", "Elias Kern. Der Techniker. Er hat die Spule nicht behalten wollen. Vielleicht weiß er, wo die vierzig Sekunden sind.", "إلياس كيرن. الفني. ماكانش عايز يحتفظ بالبكرة. يمكن يعرف الأربعين ثانية فين.", "Elias Kern. The technician. He didn't want to keep the spool. Maybe he knows where the forty seconds are."),
        ], fx={"flags": {"hook_c14": True}, "journal": T("Armin Keller: Um 23:41 rief die Betriebsleitung an. Er sollte die Leitung zur Kabine trennen – er wartete zwanzig Sekunden. Die dritte Seite seines Berichts ist neues Papier, seine Unterschrift ist alt. Elias Kern gab ihm eine Spule «für Evas Familie».", "أرمين كيلر: الساعة 23:41 إدارة التشغيل اتصلت. كان مطلوب منه يقطع الخط عن الكابينة – استنى عشرين ثانية. الصفحة التالتة من تقريره ورق جديد، وإمضته قديمة. إلياس كيرن إداله بكرة «لعيلة إيفا».", "Armin Keller: At 23:41 operations management called. He was to cut the line to the booth – he waited twenty seconds. The third page of his report is new paper, his signature is old. Elias Kern gave him a spool «for Eva's family».")}),
    ],
    [("armin", I(3, "B")), ("mira", I(2, "D"))],
    [T("Armins Geschichte hören", "تسمع حكاية أرمين", "Hear Armin's story") | {"id": "story"}, T("Das Modell verstehen", "تفهم الموديل", "Understand the model") | {"id": "map"}, T("Den Bericht prüfen", "تفحص التقرير", "Check the report") | {"id": "report"}],
    [{"id": "bench", "x": 40, "y": 60, **T("Werkbank", "ترابيزة الشغل", "Workbench")}, {"id": "window", "x": 80, "y": 35, **T("Fenster", "الشباك", "Window")}],
    I(2, "A"), I(4, "C"),
    nxt=T("Der Anruf", "المكالمة", "The Call"),
)
