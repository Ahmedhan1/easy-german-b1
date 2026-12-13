# THE LAST 60 SECONDS – Chapter 21 «Die Karte» (season 5 «Die Reise», B1.2)
# In the building office Lena spreads out the city map: depot R-17 lies in the old harbour, inside the red flood zone.
# Elias Kern is back – he knows the way, because he walked it once, at night, twenty years ago, carrying a box.
# At the steel door: Armin's triangle. The visitor list: the last entry, three days old, says "maintenance".
# Someone was here just before them.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 21
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Karte", "الخريطة", "The Map"),
    T("Ein Quadrat in einem roten Feld. Dorthin hat jemand vor zwanzig Jahren sechzig Sekunden gebracht.", "مربع صغير في منطقة حمرا. لهناك حد ودّى ستين ثانية من عشرين سنة.", "A square in a red field. Twenty years ago someone took sixty seconds there."),
    T("Relativsatz mit Präposition, Konjunktiv II Vergangenheit, Passiv mit Modalverb, Nominalisierung", "جملة صلة بحرف جر، الـ Konjunktiv II في الماضي، المبني للمجهول مع Modal، تحويل الفعل لاسم", "relative clause with preposition, past Konjunktiv II, passive with modal verb, nominalisation"),
    "B1.2", "19:30",
    [T("Der Stadtplan", "خريطة المدينة", "The city map"), T("Der Weg", "الطريق", "The route"), T("Die Stahltür", "الباب الحديد", "The steel door"),
     T("Die Besucherliste", "كشف الزوار", "The visitor list"), T("Das Tor", "البوابة", "The gate")],
    [
        shot("map", 0, I(1, "A"), [
            L("N", "Abends im Bauamt. Auf dem Tisch liegt ein großer Stadtplan. Lena, eine Kollegin vom Hafenamt – und Elias Kern. Er ist gekommen, nachdem Armin ihn angerufen hat.", "بالليل في مكتب البناء. على الترابيزة خريطة كبيرة للمدينة. لينا، وزميلة من مكتب الميناء – وإلياس كيرن. جه بعد ما أرمين اتصل بيه.", "Evening at the building office. A big city map lies on the table. Lena, a colleague from the harbour office – and Elias Kern. He came after Armin called him."),
        ]),
        shot("lena", 0, I(1, "B"), [
            L("LENA", "Hier ist R siebzehn. Das alte Lager im Hafen. Alles, was rot ist, ist Hochwassergebiet. Bei Sturm darf dort niemand hin.", "هنا R-17. المخزن القديم في الميناء. كل اللي باللون الأحمر منطقة فيضانات. وقت العاصفة محدش يروح هناك.", "Here is R-17. The old depot at the harbour. Everything in red is flood zone. In a storm nobody is allowed there."),
        ], hot=spot("red", 40, 60, 30, 26, T("Die rote Fläche", "المنطقة الحمرا", "The red area"), I(1, "C"), [
            L("N", "Eine rote Fläche am Wasser. Mitten darin ein kleines Quadrat: R siebzehn. Nur ein Weg führt hin – über die alte Gleisbrücke.", "مساحة حمرا جنب المية. في نصها مربع صغير: R-17. طريق واحد بس بيوصل له – فوق كوبري القضبان القديم.", "A red area by the water. In the middle a small square: R-17. Only one way leads there – across the old railway bridge."),
        ], fx={"clues": ["r17_floodzone"], "check": {"map": "done"}, "learn": learn(("das Hochwassergebiet", "منطقة الفيضانات", "flood zone"),)})),
        quiz("q_indem", 0, I(1, "D"), [
            L("LENA", "Das ist das Lager, in dem die Bahn früher ihre Archive aufbewahrt hat. Seit dem Hochwasser vor zwölf Jahren ist es leer. Angeblich.", "ده المخزن اللي السكة الحديد كانت بتحفظ فيه أرشيفها زمان. من فيضان من اتناشر سنة وهو فاضي. على حسب الكلام.", "That's the depot in which the railway used to keep its archives. Since the flood twelve years ago it's been empty. Supposedly."),
        ], T("«das Lager, in dem …» – worauf bezieht sich «dem»?", "«das Lager, in dem …» – «dem» راجعة على إيه؟", "«das Lager, in dem …» – what does «dem» refer to?"), [
            A("lager", "Auf «das Lager»: in dem Lager.", "على «das Lager»: في المخزن.", "To «das Lager»: in the depot.", True, T("Richtig: Präposition + Relativpronomen. «in» + Dativ, «das Lager» → «in dem».", "صح: حرف جر + ضمير الصلة. «in» + Dativ، «das Lager» ← «in dem».", "Right: preposition + relative pronoun. «in» + dative, «das Lager» → «in dem».")),
            A("bahn", "Auf «die Bahn».", "على «die Bahn».", "To «die Bahn».", False, T("Dann müsste es «in der» heißen. «dem» passt zu «das Lager».", "ساعتها كان لازم تبقى «in der». «dem» ماشية مع «das Lager».", "Then it would have to be «in der». «dem» fits «das Lager».")),
            A("archiv", "Auf «die Archive».", "على «die Archive».", "To «die Archive».", False, T("Plural Dativ wäre «in denen». Hier geht es um den Ort.", "الجمع في الـ Dativ يبقى «in denen». هنا الكلام عن المكان.", "Plural dative would be «in denen». This is about the place.")),
        ], T("in + Dativ: das → dem", "in + Dativ: das ← dem", "in + dative: das → dem"),
            T("Relativsatz mit Präposition: in dem", "جملة صلة بحرف جر: in dem", "Relative clause with preposition: in dem"), "relativ_praep",
            fx={"learn": learn(("das Lager, in dem …", "المخزن اللي فيه …", "the depot in which …"),)}),
        explore("route", 1, I(2, "A"), L("N", "Später ist Mira allein mit der Karte. Fotos, ein Zirkel, eine Lampe. Sieh dich um.", "بعدها ميرا لوحدها مع الخريطة. صور، وبرجل، ولمبة. بص حواليك.", "Later Mira is alone with the map. Photos, a pair of compasses, a lamp. Look around."), [
            spot("mira", 41, 10, 22, 48, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Der kürzeste Weg geht über die Gleisbrücke. Aber sie ist seit Jahren gesperrt. Der andere Weg dauert eine Stunde – durch das Hochwassergebiet.", "أقصر طريق فوق كوبري القضبان. بس مقفول من سنين. والطريق التاني ساعة – من وسط منطقة الفيضانات.", "The shortest way goes over the railway bridge. But it's been closed for years. The other way takes an hour – through the flood zone."),
            ], fx={"check": {"route": "done"}}),
            spot("table", 40, 60, 40, 26, T("Der Zirkel", "البرجل", "The compasses"), I(2, "C"), [
                L("N", "Mit dem Zirkel misst Mira: zwei Kilometer vom Bahnhof bis R siebzehn. Zu weit, um eine Kiste schnell zu tragen. Nah genug für eine Nacht.", "بالبرجل ميرا بتقيس: كيلومترين من المحطة لحد R-17. بعيد إنك تشيل صندوق بسرعة. وقريب كفاية لليلة واحدة.", "With the compasses Mira measures: two kilometres from the station to R-17. Too far to carry a box quickly. Close enough for one night."),
            ], fx={"clues": ["two_km"]}),
            spot("wall", 4, 6, 20, 28, T("Die Fotos", "الصور", "The photos"), I(2, "D"), [
                L("ELIAS", "Den Weg kenne ich. Ich bin ihn schon einmal gegangen. Vor zwanzig Jahren. Nachts. Mit einer Kiste unter dem Arm.", "الطريق ده أنا عارفه. مشيته قبل كده مرة. من عشرين سنة. بالليل. وصندوق تحت دراعي.", "I know the way. I've walked it once before. Twenty years ago. At night. With a box under my arm."),
            ], fx={"clues": ["elias_walked"], "rel": {"elias": 1}}),
        ]),
        shot("door", 2, I(3, "A"), [
            L("N", "Am nächsten Abend, im Hafen. Das Lagergelände ist still. Nur der Regen und eine schwere Stahltür mit einem Zeichen.", "تاني يوم بالليل، في الميناء. أرض المخزن ساكتة. المطر بس وباب حديد تقيل عليه علامة.", "The next evening, at the harbour. The depot grounds are silent. Only the rain and a heavy steel door with a sign."),
        ]),
        talk("eliastalk", 2, I(3, "B"), "elias", [
            L("ELIAS", "Das Zeichen an der Tür hat Armin gemalt. Damals. Mit der Farbe, die wir für die Gleise hatten.", "العلامة اللي على الباب أرمين اللي رسمها. زمان. بالبوية اللي كنا بنستخدمها للقضبان.", "Armin painted the sign on the door. Back then. With the paint we had for the tracks."),
        ], [
            O("box", "Was war in der Kiste?", "كان إيه في الصندوق؟", "What was in the box?", [
                L("ELIAS", "Ein Band. Ich habe es aus dem Ringspeicher genommen, bevor er die Nacht überspielen konnte. Ich hätte es dir früher sagen sollen. Viel früher.", "شريط. طلّعته من مسجّل الحلقة قبل ما يسجّل فوق الليلة دي. كان المفروض أقولك بدري. بدري قوي.", "A tape. I took it out of the loop recorder before it could record over that night. I should have told you sooner. Much sooner."),
            ], fx={"clues": ["elias_took_loop"], "check": {"elias": "done"}}),
            O("sign", "Was bedeutet das Dreieck hier?", "المثلث هنا معناه إيه؟", "What does the triangle mean here?", [
                L("ELIAS", "Gefahr. Aber für uns drei hieß es auch: Hier ist etwas, das man nicht vergessen darf.", "خطر. بس بالنسبة لينا احنا التلاتة كان معناه كمان: هنا فيه حاجة ماينفعش تتنسي.", "Danger. But for the three of us it also meant: here is something that must not be forgotten."),
            ], fx={"clues": ["three_of_us"]}),
            O("word", "Was ist ein Lager?", "يعني إيه Lager؟", "What is a Lager?", [
                L("ELIAS", "Ein großer Raum oder ein Haus, in dem man Dinge aufbewahrt. Kisten, Ersatzteile, alte Akten.", "أوضة كبيرة أو مبنى بيتحفظ فيه حاجات. صناديق، وقطع غيار، وملفات قديمة.", "A big room or building where you store things. Boxes, spare parts, old files."),
            ], keep=True),
        ]),
        typ("q_haette", 2, I(3, "C"), [
            L("ELIAS", "Wenn ich damals geredet hätte, wäre alles anders gekommen. Für deine Mutter. Für euch.", "لو كنت اتكلمت ساعتها، كان كل حاجة هتبقى غير كده. لمامتك. وليكم.", "If I had spoken back then, everything would have turned out differently. For your mother. For you."),
        ], T("Ergänze: «Wenn ich damals geredet …, wäre alles anders gekommen.»", "كمّل: «Wenn ich damals geredet …, wäre alles anders gekommen.»", "Complete: «Wenn ich damals geredet …, wäre alles anders gekommen.»"),
            ["hätte", "haette"],
            T("Richtig: Konjunktiv II Vergangenheit = hätte/wäre + Partizip II. Es ist nicht passiert – nur gedacht.", "صح: الـ Konjunktiv II في الماضي = hätte/wäre + التصريف التالت. ماحصلش – مجرد تخيّل.", "Right: past Konjunktiv II = hätte/wäre + past participle. It didn't happen – only imagined."),
            T("«reden» geht mit «haben» → h _ tte.", "«reden» بتمشي مع «haben» ← h _ tte.", "«reden» goes with «haben» → h _ tte."),
            T("Wenn ich … hätte, …", "Wenn ich … hätte, …", "Wenn ich … hätte, …"),
            T("Konjunktiv II Vergangenheit: hätte + Partizip", "الـ Konjunktiv II في الماضي: hätte + التصريف التالت", "Past Konjunktiv II: hätte + participle"), "konj2_vergangenheit",
            fx={"learn": learn(("Wenn ich das gewusst hätte, …", "لو كنت عرفت كده، …", "If I had known that, …"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Kein Ausweisleser. Nur ein altes Schloss. Und an der Wand neben der Tür hängt eine Liste auf einem Klemmbrett.", "مافيش قارئ كارنيهات. قفل قديم بس. وعلى الحيطة جنب الباب كشف متعلّق على حامل ورق.", "No badge reader. Just an old lock. And on the wall next to the door a list hangs on a clipboard."),
        ]),
        shot("list", 3, I(4, "A"), [
            L("N", "Mira nimmt das Klemmbrett von der Wand. Hinter ihr kommt ein Wachmann aus dem Häuschen, die Mütze tief im Gesicht.", "ميرا بتشيل حامل الورق من على الحيطة. ووراها حارس بيطلع من الكشك، والكاب واطي على وشه.", "Mira takes the clipboard off the wall. Behind her a guard comes out of the hut, his cap pulled low."),
        ], hot=spot("clip", 14, 26, 12, 22, T("Das Klemmbrett", "حامل الورق", "The clipboard"), I(4, "C"), [
            L("N", "Die Besucherliste. Datum, Name, Grund, Unterschrift, Stempel. Der letzte Eintrag ist drei Tage alt. Grund: «Wartung». Der Name ist ein Kreuz.", "كشف الزوار. التاريخ، والاسم، والسبب، والإمضا، والختم. آخر سطر من تلات أيام. السبب: «صيانة». والاسم علامة إكس.", "The visitor list. Date, name, reason, signature, stamp. The last entry is three days old. Reason: «maintenance». The name is a cross."),
        ], fx={"clues": ["visit_3days_maint"], "check": {"list": "done"}})),
        quiz("q_passivmodal", 3, I(4, "B"), [
            L("WACHE", "Ohne Eintrag geht hier nichts. Jeder Besuch muss vorher angemeldet werden. Und Sie stehen nicht auf meiner Liste.", "من غير تسجيل مافيش حاجة تمشي هنا. كل زيارة لازم تتسجّل قبلها. وإنتي مش على الكشف بتاعي.", "Nothing happens here without an entry. Every visit must be registered in advance. And you're not on my list."),
        ], T("Was bedeutet «Jeder Besuch muss angemeldet werden»?", "يعني إيه «Jeder Besuch muss angemeldet werden»؟", "What does «Jeder Besuch muss angemeldet werden» mean?"), [
            A("register", "Jemand muss jeden Besuch vorher anmelden.", "لازم حد يسجّل كل زيارة قبلها.", "Someone has to register every visit beforehand.", True, T("Richtig: Passiv mit Modalverb = Modalverb + Partizip II + «werden» am Ende.", "صح: المبني للمجهول مع Modal = فعل Modal + التصريف التالت + «werden» في الآخر.", "Right: passive with a modal = modal verb + past participle + «werden» at the end.")),
            A("forbidden", "Besuche sind hier verboten.", "الزيارات هنا ممنوعة.", "Visits are forbidden here.", False, T("Nicht verboten – sie müssen nur angemeldet sein.", "مش ممنوعة – بس لازم تبقى متسجّلة.", "Not forbidden – they just have to be registered.")),
            A("guard", "Der Wachmann muss sich anmelden.", "الحارس لازم يسجّل نفسه.", "The guard has to register himself.", False, T("Es geht um die Besuche, nicht um den Wachmann.", "الكلام عن الزيارات، مش عن الحارس.", "It's about the visits, not the guard.")),
        ], T("muss … angemeldet werden", "muss … angemeldet werden", "muss … angemeldet werden"),
            T("Passiv mit Modalverb: muss … werden", "المبني للمجهول مع Modal: muss … werden", "Passive with modal: muss … werden"), "passiv_modal",
            fx={"learn": learn(("Das muss gemacht werden.", "ده لازم يتعمل.", "That must be done."),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Drei Tage. «Wartung». Ein Kreuz statt eines Namens. Jemand war kurz vor uns hier. Lena, wir brauchen die Genehmigung jetzt.", "تلات أيام. «صيانة». علامة إكس بدل الاسم. حد كان هنا قبلنا بشوية. لينا، محتاجين التصريح دلوقتي.", "Three days. «Maintenance». A cross instead of a name. Someone was here shortly before us. Lena, we need the permit now."),
        ]),
        shot("gate", 4, I(5, "A"), [
            L("N", "Lena ruft an. Zehn Minuten später nickt der Wachmann und holt einen großen Schlüssel. Drinnen: Regale, Kisten, Dunkelheit.", "لينا بتتصل. بعد عشر دقايق الحارس بيهز راسه وبيجيب مفتاح كبير. جوه: رفوف، وصناديق، وضلمة.", "Lena makes a call. Ten minutes later the guard nods and fetches a big key. Inside: shelves, boxes, darkness."),
        ]),
        order("q_nomen", 4, I(5, "B"), [
            L("WACHE", "Ich muss die Öffnung des Tors melden. Vorschrift. Mit Uhrzeit und Namen.", "لازم أبلّغ عن فتح البوابة. ده النظام. بالساعة والاسم.", "I have to report the opening of the gate. Regulations. With time and name."),
        ], T("Bau den Satz mit dem Nomen «die Öffnung».", "ركّب الجملة بالاسم «die Öffnung».", "Build the sentence with the noun «die Öffnung»."),
            [("logged", "protokolliert."), ("gate", "des Tors"), ("is", "wird"), ("opening", "Die Öffnung")], ["opening", "gate", "is", "logged"],
            T("Richtig: «Die Öffnung des Tors wird protokolliert.» Aus «das Tor öffnen» wird ein Nomen: die Öffnung + Genitiv.", "صح: «Die Öffnung des Tors wird protokolliert.» من «das Tor öffnen» بيطلع اسم: die Öffnung + Genitiv.", "Right: «Die Öffnung des Tors wird protokolliert.» «das Tor öffnen» becomes a noun: die Öffnung + genitive."),
            T("Nomen + Genitiv zusammen, dann wird, dann Partizip.", "الاسم + الـ Genitiv مع بعض، بعدين wird، بعدين التصريف التالت.", "Noun + genitive together, then wird, then the participle."),
            T("Die Öffnung des …", "Die Öffnung des …", "Die Öffnung des …"),
            T("Nominalisierung: öffnen → die Öffnung", "تحويل الفعل لاسم: öffnen ← die Öffnung", "Nominalisation: öffnen → die Öffnung"), "nominalisierung",
            fx={"learn": learn(("die Öffnung", "الفتح", "the opening"),)}),
        timed("jacket", 4, I(5, "C"), [
            L("N", "Hinter der Tür hängt eine Arbeitsjacke an einem Haken. Sie ist noch feucht. Auf dem Ärmel: das Logo der Wartungsfirma. Elias sieht sie an und wird blass.", "ورا الباب جاكت شغل متعلّق على شماعة. لسه مبلول. وعلى الكُم: لوجو شركة الصيانة. إلياس بيبصّله ووشه بيصفرّ.", "Behind the door a work jacket hangs on a hook. It's still damp. On the sleeve: the maintenance company's logo. Elias looks at it and goes pale."),
        ], [
            {"id": "pockets", "de": "Die Taschen der Jacke prüfen", "ar": "أفتش جيوب الجاكت", "en": "Check the jacket pockets", "fx": {"flags": {"c21_pockets": True}, "clues": ["jacket_receipt"]}},
            {"id": "elias", "de": "Elias fragen, wem die Jacke gehört", "ar": "أسأل إلياس الجاكت ده بتاع مين", "en": "Ask Elias whose jacket it is", "fx": {"flags": {"c21_elias": True}, "rel": {"elias": 1}}},
            {"id": "in", "de": "Sofort hineingehen", "ar": "أدخل على طول", "en": "Go straight in", "fx": {"flags": {"c21_in": True}, "confidence": 1}},
        ], "in"),
        shot("end", 4, I(5, "D"), [
            L("N", "In der Tasche: eine Quittung von einem Kiosk am Hafen. Datum: vor drei Tagen. Zwei Kaffee.", "في الجيب: إيصال من كشك في الميناء. التاريخ: من تلات أيام. اتنين قهوة.", "In the pocket: a receipt from a kiosk at the harbour. Date: three days ago. Two coffees.", when={"c21_pockets": True}),
            L("ELIAS", "Solche Jacken hatten alle von der Firma. Auch der Mann, dem ich damals die Kiste nicht geben wollte.", "الجواكت دي كانت مع كل الناس اللي في الشركة. حتى الراجل اللي ماكنتش عايز أديله الصندوق ساعتها.", "Everyone from the company had jackets like that. Including the man I didn't want to give the box to back then.", when={"c21_elias": True}),
            L("N", "Mira geht hinein. Ihre Lampe streift über hundert Regale. Irgendwo dazwischen: R siebzehn.", "ميرا بتدخل. نور الكشاف بتاعها بيعدّي على مية رف. في حتة ما بينهم: R-17.", "Mira goes in. Her torch sweeps across a hundred shelves. Somewhere among them: R-17.", when={"c21_in": True}),
            L("MIRA", "Zwanzig Jahre lang hat niemand hier gesucht. Und jetzt, drei Tage vor uns, plötzlich doch. Wir sind nicht die Ersten.", "عشرين سنة محدش دوّر هنا. ودلوقتي، قبلنا بتلات أيام، فجأة حد دوّر. احنا مش أول ناس.", "For twenty years nobody searched here. And now, three days before us, suddenly someone did. We're not the first."),
        ], fx={"flags": {"hook_c21": True}, "journal": T("Lager R-17 liegt im Hochwassergebiet am Hafen. Elias hat vor zwanzig Jahren das Band aus dem Ringspeicher dorthin gebracht. An der Stahltür: Armins Dreieck. Auf der Besucherliste: ein Besuch «Wartung» vor drei Tagen, ohne Namen. Hinter der Tür hängt eine feuchte Jacke der Wartungsfirma.", "مخزن R-17 في منطقة الفيضانات جنب الميناء. إلياس ودّى الشريط بتاع مسجّل الحلقة هناك من عشرين سنة. على الباب الحديد: مثلث أرمين. في كشف الزوار: زيارة «صيانة» من تلات أيام، من غير اسم. وورا الباب جاكت مبلول من شركة الصيانة.", "Depot R-17 lies in the flood zone at the harbour. Twenty years ago Elias took the tape from the loop recorder there. On the steel door: Armin's triangle. On the visitor list: a «maintenance» visit three days ago, no name. Behind the door hangs a damp maintenance-company jacket.")}),
    ],
    [("lena", I(1, "B")), ("mira", I(3, "D"))],
    [T("Den Plan lesen", "تقرا الخريطة", "Read the map") | {"id": "map"}, T("Den Weg planen", "تخطط الطريق", "Plan the route") | {"id": "route"},
     T("Elias fragen", "تسأل إلياس", "Ask Elias") | {"id": "elias"}, T("Die Besucherliste prüfen", "تفحص كشف الزوار", "Check the visitor list") | {"id": "list"}],
    [{"id": "office", "x": 30, "y": 50, **T("Bauamt", "مكتب البناء", "Building office")}, {"id": "depot", "x": 75, "y": 60, **T("Lager R-17", "مخزن R-17", "Depot R-17")}],
    I(1, "C"), I(4, "C"),
    nxt=T("Das Lager", "المخزن", "The Depot"),
)
