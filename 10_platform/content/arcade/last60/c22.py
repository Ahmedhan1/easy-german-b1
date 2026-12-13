# THE LAST 60 SECONDS – Chapter 22 «Das Lager» (season 5 «Die Reise», B1.2)
# Inside depot R-17. A shelf plan with a fresh pencil circle round cabinet R-17; in its drawer an empty reel case.
# An old patch bay once linked the depot to the station – the yellow cable "platform 0 – loop recorder" has been
# plugged in recently. Elias's hiding place, a can labelled "Christmas songs 1987, tape 3", is empty: the visitor took
# a poor copy. The original was never here. Under old tools: a key for the lost-property office, locker 17.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 22
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Das Lager", "المخزن", "The Depot"),
    T("Hundert Regale, tausend Bänder. Und ein leerer Platz, der zu früh leer ist.", "مية رف، وألف شريط. ومكان فاضي، فضي بدري عن معاده.", "A hundred shelves, a thousand tapes. And an empty space that's empty too soon."),
    T("je … desto, Relativsatz mit «was», nicht nur … sondern auch, hätte … sollen", "je … desto، جملة صلة بـ «was»، nicht nur … sondern auch، hätte … sollen", "je … desto, relative clause with «was», nicht nur … sondern auch, hätte … sollen"),
    "B1.2", "20:50",
    [T("Der Lagerplan", "خريطة المخزن", "The depot plan"), T("Schrank R-17", "دولاب R-17", "Cabinet R-17"), T("Das Steckfeld", "لوحة التوصيل", "The patch bay"),
     T("Die Dosen", "العلب", "The cans"), T("Die Schublade", "الدرج", "The drawer")],
    [
        shot("inside", 0, I(1, "A"), [
            L("N", "Im Lager. Kalte Luft, Regenlicht vom Hafen, der Geruch von altem Papier. Auf einem Tisch liegt ein großer Plan.", "جوه المخزن. هوا ساقع، ونور المطر جاي من الميناء، وريحة ورق قديم. وعلى ترابيزة خريطة كبيرة.", "In the depot. Cold air, rainy light from the harbour, the smell of old paper. A big plan lies on a table."),
        ]),
        shot("plan", 0, I(1, "B"), [
            L("MIRA", "Ein Plan von allen Regalen. Jemand hat ihn vor kurzem benutzt. Der Staub ist an einer Stelle weggewischt.", "خريطة لكل الرفوف. حد استخدمها من قريب. التراب متمسّح في حتة.", "A plan of all the shelves. Someone used it recently. The dust has been wiped away in one spot."),
        ], hot=spot("stamp", 40, 64, 40, 26, T("Der Plan", "الخريطة", "The plan"), I(1, "C"), [
            L("N", "Auf dem Plan ein alter Stempel: «Archiv der Bahn – Hafen». Und mit Bleistift ein frischer Kreis um einen Schrank: R siebzehn.", "على الخريطة ختم قديم: «أرشيف السكة الحديد – الميناء». ودايرة جديدة بالرصاص حوالين دولاب: R سبعتاشر.", "On the plan an old stamp: «Railway archive – harbour». And in pencil a fresh circle round one cabinet: R seventeen."),
        ], fx={"clues": ["pencil_circle_r17"], "check": {"plan": "done"}, "learn": learn(("der Lagerplan", "خريطة المخزن", "depot plan"),)})),
        quiz("q_jedesto", 0, I(1, "D"), [
            L("MIRA", "Je länger ich hier stehe, desto sicherer bin ich: Wer vor uns hier war, wusste genau, wo er suchen muss.", "كل ما أقف هنا أكتر، كل ما أتأكد أكتر: اللي كان هنا قبلنا كان عارف بالظبط يدوّر فين.", "The longer I stand here, the surer I am: whoever was here before us knew exactly where to look."),
        ], T("Was bedeutet «Je länger …, desto sicherer …»?", "يعني إيه «Je länger …, desto sicherer …»؟", "What does «Je länger …, desto sicherer …» mean?"), [
            A("more", "Mit mehr Zeit wird Mira immer sicherer.", "كل ما الوقت يزيد، ميرا بتتأكد أكتر.", "With more time Mira becomes more and more sure.", True, T("Richtig: «je + Komparativ …, desto + Komparativ …» verbindet zwei Dinge, die zusammen wachsen.", "صح: «je + صيغة المقارنة …، desto + صيغة المقارنة …» بتربط حاجتين بيزيدوا مع بعض.", "Right: «je + comparative …, desto + comparative …» links two things that grow together.")),
            A("less", "Je länger sie bleibt, desto weniger weiß sie.", "كل ما تقعد أكتر، كل ما تعرف أقل.", "The longer she stays, the less she knows.", False, T("Sie sagt «sicherer», nicht «weniger».", "هي قالت «sicherer»، مش «weniger».", "She says «sicherer», not «weniger».")),
            A("long", "Sie muss sehr lange warten.", "لازم تستنى كتير قوي.", "She has to wait a very long time.", False, T("Es geht nicht ums Warten, sondern um einen Vergleich.", "الموضوع مش انتظار، ده مقارنة.", "It's not about waiting, it's a comparison.")),
        ], T("je mehr …, desto mehr …", "كل ما … أكتر، كل ما … أكتر", "the more …, the more …"),
            T("je … desto + Komparativ", "je … desto + صيغة المقارنة", "je … desto + comparative"), "je_desto",
            fx={"learn": learn(("je länger, desto sicherer", "كل ما يطوّل، كل ما يتأكد أكتر", "the longer, the surer"),)}),
        explore("cabinet", 1, I(2, "A"), L("N", "Mira findet den Schrank mit der Nummer. Ein Werktisch, ein schweres Gerät, ein offener Katalog. Sieh dich um.", "ميرا بتلاقي الدولاب اللي عليه الرقم. ترابيزة شغل، وجهاز تقيل، وكتالوج مفتوح. بص حواليك.", "Mira finds the cabinet with the number. A workbench, a heavy machine, an open catalogue. Look around."), [
            spot("book", 64, 44, 32, 30, T("Der Katalog", "الكتالوج", "The catalogue"), I(2, "B"), [
                L("MIRA", "Im Katalog: «R siebzehn – Bandarchiv». Daneben eine lange Bandnummer. Sie endet auf drei, sieben, sechs.", "في الكتالوج: «R سبعتاشر – أرشيف الشرايط». وجنبه رقم شريط طويل. آخره تلاتة، سبعة، ستة.", "In the catalogue: «R seventeen – tape archive». Next to it a long tape number. It ends in three, seven, six."),
            ], fx={"check": {"cabinet": "done"}}),
            spot("door", 5, 60, 24, 30, T("Der Schrank", "الدولاب", "The cabinet"), I(2, "C"), [
                L("N", "Am Schrank ein Schild mit derselben Nummer. Die Tür ist nicht abgeschlossen. Hinter dem Glas: das Rad einer leeren Spule.", "على الدولاب يافطة بنفس الرقم. الباب مش مقفول. وورا الإزاز: عجلة بكرة فاضية.", "On the cabinet a plate with the same number. The door isn't locked. Behind the glass: the wheel of an empty spool."),
            ], fx={"clues": ["cabinet_unlocked"]}),
            spot("machine", 54, 13, 40, 26, T("Die Schublade", "الدرج", "The drawer"), I(2, "D"), [
                L("N", "In der Schublade darunter: eine flache Bandhülle. Leer. Daneben ein Ordner mit einer Zeichnung genau dieser Hülle.", "في الدرج اللي تحت: جراب شريط مسطّح. فاضي. وجنبه ملف فيه رسمة لنفس الجراب بالظبط.", "In the drawer below: a flat tape case. Empty. Next to it a binder with a drawing of exactly this case."),
            ], fx={"clues": ["empty_case"]}),
        ]),
        shot("patch", 2, I(3, "A"), [
            L("N", "An der Wand hängt ein altes Steckfeld. Hunderte Buchsen, Kabel in Blau und Schwarz, an jedem ein Schild. Nur ein Kabel ist gelb.", "على الحيطة لوحة توصيل قديمة. مئات الفتحات، وسلوك أزرق وأسود، على كل واحد يافطة. سلك واحد بس أصفر.", "An old patch bay hangs on the wall. Hundreds of sockets, cables in blue and black, a label on each. Only one cable is yellow."),
        ]),
        talk("eliastalk", 2, I(3, "B"), "elias", [
            L("ELIAS", "Über dieses Steckfeld war das Lager mit dem Bahnhof verbunden. Man konnte Bänder von hier aus abspielen, ohne sie mitzunehmen.", "عن طريق لوحة التوصيل دي المخزن كان متوصّل بالمحطة. كنت تقدر تشغّل الشرايط من هنا من غير ما تاخدها.", "Through this patch bay the depot was connected to the station. You could play tapes from here without taking them away."),
        ], [
            O("yellow", "Was steht auf dem gelben Kabel?", "مكتوب إيه على السلك الأصفر؟", "What does the yellow cable say?", [
                L("ELIAS", "«Gleis Null – Ringspeicher». Und es steckt. Das Gummi ist noch nicht staubig. Jemand hat es vor kurzem eingesteckt.", "«رصيف صفر – مسجّل الحلقة». وهو متوصّل. والكاوتش لسه مافيهوش تراب. حد وصّله من قريب.", "«Platform zero – loop recorder». And it's plugged in. The rubber isn't dusty yet. Someone plugged it in recently."),
            ], fx={"clues": ["yellow_plugged"], "check": {"patch": "done"}}),
            O("why", "Warum gibt es hier eine Leitung zum Bahnhof?", "ليه فيه خط من هنا للمحطة؟", "Why is there a line to the station here?", [
                L("ELIAS", "Damit das Archiv alles prüfen konnte, was der Bahnhof gesendet hat. Jede Durchsage. Jeden Test.", "عشان الأرشيف يقدر يراجع كل اللي المحطة كانت بتذيعه. كل نداء. كل اختبار.", "So that the archive could check everything the station broadcast. Every announcement. Every test."),
            ], fx={"rel": {"elias": 1}}),
            O("word", "Was ist ein Steckfeld?", "يعني إيه لوحة توصيل؟", "What's a patch bay?", [
                L("ELIAS", "Eine Wand mit Buchsen. Mit einem Kabel verbindest du zwei Geräte. Wie eine alte Telefonzentrale.", "حيطة فيها فتحات. بسلك بتوصّل جهازين ببعض. زي سنترال تليفونات قديم.", "A wall of sockets. With a cable you connect two devices. Like an old telephone exchange."),
            ], keep=True),
        ]),
        typ("q_was", 2, I(3, "C"), [
            L("ELIAS", "Alles, was auf diesem Band ist, gehört deiner Mutter. Nicht der Firma. Nicht dem Bahnhof.", "كل اللي على الشريط ده بتاع مامتك. مش بتاع الشركة. ولا المحطة.", "Everything that's on this tape belongs to your mother. Not to the company. Not to the station."),
        ], T("Ergänze: «Alles, … auf diesem Band ist, gehört deiner Mutter.»", "كمّل: «Alles, … auf diesem Band ist, gehört deiner Mutter.»", "Complete: «Alles, … auf diesem Band ist, gehört deiner Mutter.»"),
            ["was"],
            T("Richtig: Nach «alles», «nichts», «etwas» steht das Relativpronomen «was».", "صح: بعد «alles»، «nichts»، «etwas» ضمير الصلة بيبقى «was».", "Right: after «alles», «nichts», «etwas» the relative pronoun is «was»."),
            T("Nicht «das» – nach «alles» kommt …", "مش «das» – بعد «alles» بييجي …", "Not «das» – after «alles» comes …"),
            T("w _ _", "w _ _", "w _ _"),
            T("Relativsatz nach «alles»: was", "جملة الصلة بعد «alles»: was", "Relative clause after «alles»: was"), "relativ_was",
            fx={"learn": learn(("alles, was …", "كل اللي …", "everything that …"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Wer das gelbe Kabel eingesteckt hat, hat das Band gehört. Oder er wollte prüfen, ob es noch etwas zu hören gibt.", "اللي وصّل السلك الأصفر سمع الشريط. أو كان عايز يتأكد لو لسه فيه حاجة تتسمع.", "Whoever plugged in the yellow cable listened to the tape. Or wanted to check whether there was still anything to hear."),
        ]),
        shot("cans", 3, I(4, "A"), [
            L("N", "Elias führt Mira an ein ganz anderes Regal. Keine Archivbänder – nur Musik. Runde Dosen, alte Etiketten.", "إلياس بياخد ميرا لرف تاني خالص. مش شرايط أرشيف – مزيكا بس. علب مدوّرة، وورق أسامي قديم.", "Elias leads Mira to a completely different shelf. No archive tapes – only music. Round cans, old labels."),
        ], hot=spot("card", 14, 62, 16, 16, T("Die Lücke", "المكان الفاضي", "The gap"), I(4, "C"), [
            L("N", "Ein leerer Platz zwischen den Dosen. Davor ein kleines Kärtchen: «Weihnachtslieder 1987, Band 3».", "مكان فاضي بين العلب. وقدامه كارت صغير: «أغاني الكريسماس 1987، شريط 3».", "An empty space between the cans. In front of it a small card: «Christmas songs 1987, tape 3»."),
        ], fx={"clues": ["xmas_slot_empty"], "check": {"cans": "done"}})),
        quiz("q_nichtnur", 3, I(4, "B"), [
            L("ELIAS", "Ich habe das Band nicht nur falsch beschriftet, sondern es auch zwischen die Musik gestellt. Niemand sucht bei Weihnachtsliedern.", "أنا مش بس كتبت على الشريط اسم غلط، لأ كمان حطيته وسط المزيكا. محدش بيدوّر عند أغاني الكريسماس.", "I didn't only label the tape wrongly, I also put it among the music. Nobody looks among Christmas songs."),
        ], T("Was hat Elias gemacht?", "إلياس عمل إيه؟", "What did Elias do?"), [
            A("both", "Beides: falsch beschriftet und bei der Musik versteckt.", "الاتنين: كتب اسم غلط وخبّاه وسط المزيكا.", "Both: labelled it wrongly and hid it among the music.", True, T("Richtig: «nicht nur … sondern auch» verbindet zwei Dinge – das zweite ist oft noch wichtiger.", "صح: «nicht nur … sondern auch» بتربط حاجتين – والتانية غالبًا أهم.", "Right: «nicht nur … sondern auch» links two things – the second is often even more important.")),
            A("label", "Nur falsch beschriftet.", "كتب اسم غلط بس.", "Only labelled it wrongly.", False, T("«sondern auch» – da kommt noch etwas dazu.", "«sondern auch» – فيه حاجة كمان.", "«sondern auch» – there's something more.")),
            A("neither", "Er hat nichts davon gemacht.", "ماعملش ولا حاجة من دول.", "He did neither.", False, T("«nicht nur» ist keine Verneinung des Ganzen.", "«nicht nur» مش نفي للكلام كله.", "«nicht nur» doesn't negate the whole.")),
        ], T("nicht nur A, sondern auch B = A + B", "nicht nur A, sondern auch B = A + B", "nicht nur A, sondern auch B = A + B"),
            T("nicht nur … sondern auch", "nicht nur … sondern auch", "nicht nur … sondern auch"), "nicht_nur",
            fx={"learn": learn(("nicht nur …, sondern auch …", "مش بس …، لأ كمان …", "not only …, but also …"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Leer. Der Besucher vor drei Tagen hat die Weihnachtslieder mitgenommen.", "فاضي. الزائر اللي جه من تلات أيام خد أغاني الكريسماس.", "Empty. The visitor three days ago took the Christmas songs."),
            L("ELIAS", "Gut. Dann hat er eine Kopie. Eine schlechte, mit Rauschen. Das Original habe ich nie hiergelassen.", "كويس. يبقى معاه نسخة. نسخة وحشة، فيها وشّ. الأصل عمري ما سبته هنا.", "Good. Then he has a copy. A bad one, full of hiss. I never left the original here."),
        ], fx={"clues": ["decoy_copy"], "rel": {"elias": 1}}),
        shot("bench", 4, I(5, "A"), [
            L("N", "Elias geht zum Werktisch am Fenster und zieht eine schwere Schublade auf. Werkzeug, Schrauben, Staub.", "إلياس بيروح لترابيزة الشغل اللي جنب الشباك وبيفتح درج تقيل. عدة، ومسامير، وتراب.", "Elias goes to the workbench by the window and pulls open a heavy drawer. Tools, screws, dust."),
        ]),
        order("q_sollen", 4, I(5, "B"), [
            L("ELIAS", "Zwanzig Jahre. Ich hätte es dir früher geben sollen. Oder deiner Mutter. Ich hatte Angst, dass es wieder verschwindet.", "عشرين سنة. كان المفروض أديهولك بدري. أو لمامتك. كنت خايف يختفي تاني.", "Twenty years. I should have given it to you sooner. Or to your mother. I was afraid it would disappear again."),
        ], T("Bau den Satz: Was sagt Elias?", "ركّب الجملة: إلياس بيقول إيه؟", "Build the sentence: what does Elias say?"),
            [("give", "geben sollen."), ("you", "es dir früher"), ("should", "hätte"), ("i", "Ich")], ["i", "should", "you", "give"],
            T("Richtig: «Ich hätte es dir früher geben sollen.» hätte + Infinitiv + Modalverb im Infinitiv am Ende.", "صح: «Ich hätte es dir früher geben sollen.» hätte + المصدر + الـ Modal في المصدر في الآخر.", "Right: «Ich hätte es dir früher geben sollen.» hätte + infinitive + modal infinitive at the end."),
            T("Ich – hätte – … – geben sollen.", "Ich – hätte – … – geben sollen.", "Ich – hätte – … – geben sollen."),
            T("Ich hätte …", "Ich hätte …", "Ich hätte …"),
            T("hätte … sollen: Reue", "hätte … sollen: ندم", "hätte … sollen: regret"), "haette_sollen",
            fx={"rel": {"elias": 1}}),
        timed("key", 4, I(5, "C"), [
            L("N", "Unter dem Werkzeug: ein Schlüssel mit einer kleinen Metallmarke. Elias: «Fundbüro am Bahnhof. Fach siebzehn. Ein Koffer, versiegelt. Seit zehn Jahren holt ihn niemand ab.» Draußen geht der Wachmann seine Runde.", "تحت العدة: مفتاح عليه قطعة معدن صغيرة. إلياس: «مكتب المفقودات في المحطة. خانة سبعتاشر. شنطة، مختومة. من عشر سنين محدش جه ياخدها.» وبرّه الحارس بيلف لفّته.", "Under the tools: a key with a small metal tag. Elias: «Lost property office at the station. Locker seventeen. A suitcase, sealed. Nobody has collected it for ten years.» Outside the guard is doing his round."),
        ], [
            {"id": "go", "de": "Sofort zum Fundbüro fahren", "ar": "أروح مكتب المفقودات على طول", "en": "Go to the lost property office at once", "fx": {"flags": {"c22_go": True}, "confidence": 1, "stress": 1}},
            {"id": "nika", "de": "Nika anrufen – morgen gemeinsam", "ar": "أتصل بنيكا – نروح سوا بكرة", "en": "Call Nika – go together tomorrow", "fx": {"flags": {"c22_nika": True}, "rel": {"nika": 1}}},
            {"id": "trail", "de": "Ein falsches Kärtchen in die Lücke stellen", "ar": "أحط كارت غلط في المكان الفاضي", "en": "Put a false card in the gap", "fx": {"flags": {"c22_trail": True}, "clues": ["false_trail"]}},
        ], "nika"),
        shot("end", 4, I(5, "D"), [
            L("N", "Das Fundbüro hat schon zu. Hinter dem Glas: ein Regal voller Koffer. Einer davon hat eine Nummer: siebzehn.", "مكتب المفقودات قفل خلاص. ورا الإزاز: رف مليان شنط. واحدة منهم عليها رقم: سبعتاشر.", "The lost property office is already closed. Behind the glass: a shelf full of suitcases. One of them has a number: seventeen.", when={"c22_go": True}),
            L("NIKA", "Morgen früh um acht. Ich bringe Handschuhe mit. Und mein Aufnahmegerät. Niemand öffnet das Band ohne mich.", "بكرة الصبح الساعة تمانية. هجيب جوانتيات. وجهاز التسجيل بتاعي. محدش يفتح الشريط من غيري.", "Tomorrow morning at eight. I'll bring gloves. And my recorder. Nobody opens the tape without me.", when={"c22_nika": True}),
            L("N", "Mira schreibt ein neues Kärtchen: «Weihnachtslieder 1988». Wer zurückkommt, sucht jetzt am falschen Ort.", "ميرا بتكتب كارت جديد: «أغاني الكريسماس 1988». اللي هيرجع هيدوّر دلوقتي في المكان الغلط.", "Mira writes a new card: «Christmas songs 1988». Whoever comes back will now look in the wrong place.", when={"c22_trail": True}),
            L("MIRA", "Ein Koffer im Fundbüro. Mitten im Bahnhof, an dem jeden Tag tausend Menschen vorbeigehen. Das beste Versteck ist manchmal das offensichtlichste.", "شنطة في مكتب المفقودات. في نص المحطة، اللي بيعدّي جنبها ألف واحد كل يوم. أحسن مخبأ ساعات بيبقى أوضح مكان.", "A suitcase in the lost property office. In the middle of the station, where a thousand people walk past every day. Sometimes the best hiding place is the most obvious one."),
        ], fx={"flags": {"hook_c22": True}, "journal": T("Im Lager R-17: ein frischer Bleistiftkreis auf dem Plan, eine leere Bandhülle, ein gelbes Kabel «Gleis 0 – Ringspeicher», vor kurzem eingesteckt. Der Besucher hat Elias' Versteck «Weihnachtslieder 1987» geleert – darin war nur eine schlechte Kopie. Das Original liegt in einem versiegelten Koffer im Fundbüro, Fach 17.", "في مخزن R-17: دايرة رصاص جديدة على الخريطة، جراب شريط فاضي، وسلك أصفر «رصيف 0 – مسجّل الحلقة» متوصّل من قريب. الزائر فضّى مخبأ إلياس «أغاني الكريسماس 1987» – وكان فيه نسخة وحشة بس. الأصل في شنطة مختومة في مكتب المفقودات، خانة 17.", "In depot R-17: a fresh pencil circle on the plan, an empty tape case, a yellow cable «platform 0 – loop recorder», recently plugged in. The visitor emptied Elias's hiding place «Christmas songs 1987» – it only held a bad copy. The original is in a sealed suitcase at the lost property office, locker 17.")}),
    ],
    [("elias", I(3, "B")), ("mira", I(1, "D"))],
    [T("Den Plan lesen", "تقرا الخريطة", "Read the plan") | {"id": "plan"}, T("Schrank R-17 finden", "تلاقي دولاب R-17", "Find cabinet R-17") | {"id": "cabinet"},
     T("Das Steckfeld prüfen", "تفحص لوحة التوصيل", "Check the patch bay") | {"id": "patch"}, T("Elias' Versteck finden", "تلاقي مخبأ إلياس", "Find Elias's hiding place") | {"id": "cans"}],
    [{"id": "depot", "x": 40, "y": 50, **T("Lager R-17", "مخزن R-17", "Depot R-17")}, {"id": "station", "x": 80, "y": 30, **T("Bahnhof", "المحطة", "Station")}],
    I(2, "A"), I(2, "C"),
    nxt=T("Der Koffer", "الشنطة", "The Suitcase"),
)
