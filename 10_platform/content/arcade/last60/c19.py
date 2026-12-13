# THE LAST 60 SECONDS – Chapter 19 «Die Umschläge» (season 4 «Nachtschicht», B1.1)
# Jonas opens the three envelopes he sealed that night, before operations management arrived. 1: the passenger
# manifest of train 17 – all 43 got off at 23:42. 2: an aged printout from the maintenance device: "test platform 0 –
# automatic announcement – start 23:40 – user: maintenance". The "test" was what sent the train down. 3: a metal
# vendor token with a gear and a lock – a key for the announcement system.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 19
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Umschläge", "الظروف", "The Envelopes"),
    T("Drei Umschläge, zwanzig Jahre versiegelt. Heute Nacht wird das Wachs gebrochen.", "تلات ظروف، متقفّلين عشرين سنة. النهارده بالليل الشمع هيتكسر.", "Three envelopes, sealed for twenty years. Tonight the wax is broken."),
    T("damit, um … zu, bevor, während", "damit، um … zu، bevor، während", "damit, um … zu, bevor, während"),
    "B1.1", "22:05",
    [T("Jonas' Büro", "مكتب يوناس", "Jonas's office"), T("Umschlag eins", "الظرف الأول", "Envelope one"), T("Umschlag zwei", "الظرف التاني", "Envelope two"),
     T("Der Ausdruck", "الورقة المطبوعة", "The printout"), T("Umschlag drei", "الظرف التالت", "Envelope three")],
    [
        shot("office", 0, I(1, "A"), [
            L("N", "Am nächsten Abend. Jonas' Büro am alten Bahnsteig. Draußen Regen, drinnen eine Lampe. Auf dem Tisch liegen drei Umschläge.", "تاني يوم بالليل. مكتب يوناس على الرصيف القديم. برّه مطر، وجوه لمبة. وعلى الترابيزة تلات ظروف.", "The next evening. Jonas's office on the old platform. Rain outside, a lamp inside. Three envelopes lie on the table."),
        ]),
        shot("seal", 0, I(1, "B"), [
            L("JONAS", "Ich habe sie in jener Nacht selbst versiegelt. Mit dem Siegel vom Sicherheitsdienst. Niemand hat sie seitdem geöffnet. Auch ich nicht.", "أنا اللي قفلتهم بنفسي الليلة دي. بختم الأمن. محدش فتحهم من ساعتها. ولا حتى أنا.", "I sealed them myself that night. With the security service seal. Nobody has opened them since. Not even me."),
        ], hot=spot("wax", 50, 78, 26, 20, T("Das Siegel", "الختم", "The seal"), I(1, "C"), [
            L("N", "Blaues Wachs, darin das Zeichen vom Sicherheitsdienst. Keine Risse. Wer den Umschlag öffnet, muss das Siegel brechen.", "شمع أزرق، فيه علامة الأمن. مافيهوش ولا شرخ. اللي هيفتح الظرف لازم يكسر الختم.", "Blue wax with the security service mark. No cracks. Whoever opens the envelope has to break the seal."),
        ], fx={"clues": ["seals_intact"], "learn": learn(("das Wachs", "الشمع", "wax"), ("versiegeln", "يختم / يقفل بختم", "to seal"))})),
        quiz("q_damit", 0, I(1, "D"), [
            L("JONAS", "Ich habe sie versiegelt, damit niemand etwas verändern kann. Nicht die Betriebsleitung. Nicht die Firma. Und nicht ich.", "قفلتهم بختم عشان محدش يقدر يغيّر حاجة. لا إدارة التشغيل. لا الشركة. ولا أنا.", "I sealed them so that nobody can change anything. Not operations management. Not the company. And not me."),
        ], T("Warum hat Jonas die Umschläge versiegelt?", "ليه يوناس قفل الظروف بختم؟", "Why did Jonas seal the envelopes?"), [
            A("purpose", "Damit niemand etwas verändern kann.", "عشان محدش يقدر يغيّر حاجة.", "So that nobody can change anything.", True, T("Richtig: «damit» nennt ein Ziel. Im Nebensatz steht das Verb am Ende: «… verändern kann».", "صح: «damit» بتقول الهدف. في الجملة التابعة الفعل في الآخر: «… verändern kann».", "Right: «damit» states a goal. In the clause the verb goes to the end: «… verändern kann».")),
            A("cause", "Weil jemand schon etwas verändert hatte.", "عشان حد كان غيّر حاجة قبل كده.", "Because someone had already changed something.", False, T("Das wäre ein Grund (weil). Jonas nennt ein Ziel: «damit».", "ده يبقى سبب (weil). يوناس بيقول هدف: «damit».", "That would be a reason (weil). Jonas states a goal: «damit».")),
            A("forget", "Damit er sie vergisst.", "عشان ينساهم.", "So that he forgets them.", False, T("Nein. Er wollte sie schützen, nicht vergessen.", "لأ. كان عايز يحميهم، مش ينساهم.", "No. He wanted to protect them, not forget them.")),
        ], T("damit = mit diesem Ziel", "damit = بالهدف ده", "damit = with this goal"),
            T("damit: Ziel im Nebensatz", "damit: الهدف في جملة تابعة", "damit: goal in a clause"), "damit",
            fx={"learn": learn(("damit", "عشان (هدف)", "so that"),)}),
        explore("one", 1, I(2, "A"), L("N", "Mira bricht das erste Siegel. Papiere, eine Lampe, eine Thermoskanne. Sieh dich um.", "ميرا بتكسر أول ختم. ورق، ولمبة، وترمس. بص حواليك.", "Mira breaks the first seal. Papers, a lamp, a thermos. Look around."), [
            spot("mira", 62, 8, 20, 70, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Umschlag eins: die Fahrgastliste vom Zug siebzehn. Dreiundvierzig Namen. Von Hand gezählt, an der Tür.", "الظرف الأول: كشف ركاب قطر سبعتاشر. تلاتة وأربعين اسم. متعدّين بالإيد، عند الباب.", "Envelope one: the passenger list of train seventeen. Forty-three names. Counted by hand, at the door."),
            ], fx={"check": {"one": "done"}}),
            spot("desk", 32, 52, 40, 30, T("Die Liste", "الكشف", "The list"), I(2, "C"), [
                L("N", "Mit gelbem Leuchtstift markiert: alle dreiundvierzig ausgestiegen. Uhrzeit: 23:42. Unterschrift: Schaffnerin.", "متعلّم عليه بقلم فسفوري أصفر: التلاتة وأربعين نزلوا كلهم. الساعة: 23:42. الإمضا: الكمسارية.", "Marked with yellow highlighter: all forty-three got off. Time: 23:42. Signed: the conductor."),
            ], fx={"clues": ["manifest_43"], "learn": learn(("die Fahrgastliste", "كشف الركاب", "passenger list"),)}),
            spot("lamp", 11, 49, 14, 28, T("Die Lampe", "اللمبة", "The lamp"), I(2, "D"), [
                L("MIRA", "Dreiundvierzig Menschen. Sie sind ausgestiegen, weil meine Mutter weitergesprochen hat. Und im Bericht steht ihr Name nicht.", "تلاتة وأربعين بني آدم. نزلوا عشان ماما فضلت تتكلم. وفي التقرير اسمها مش موجود.", "Forty-three people. They got off because my mother kept talking. And her name isn't in the report."),
            ], fx={"rel": {"jonas": 1}}),
        ]),
        shot("two", 2, I(3, "A"), [
            L("N", "Draußen fährt ein leerer Zug vorbei. Im Büro hält Jonas den zweiten Umschlag. Das Wachs ist mit einer Schnur gesichert.", "برّه قطر فاضي بيعدّي. وجوه المكتب يوناس ماسك الظرف التاني. الشمع مربوط بخيط.", "Outside an empty train goes by. In the office Jonas holds the second envelope. The wax is secured with a string."),
        ]),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Diesen hier habe ich am längsten angesehen. Frag mich, was du wissen willst. Bevor ich ihn öffne.", "الظرف ده أكتر واحد فضلت أبصّله. اسأليني اللي عايزة تعرفيه. قبل ما أفتحه.", "This is the one I've looked at the longest. Ask me what you want to know. Before I open it."),
        ], [
            O("where", "Wo hast du die Sachen gefunden?", "لقيت الحاجات دي فين؟", "Where did you find these things?", [
                L("JONAS", "Im Studio, auf dem Boden. Ich habe sie eingesammelt, bevor die Leute von der Betriebsleitung kamen. Zehn Minuten vorher.", "في الستوديو، على الأرض. لمّيتهم قبل ما ناس إدارة التشغيل ييجوا. بعشر دقايق.", "In the studio, on the floor. I collected them before the people from operations management came. Ten minutes before."),
            ], fx={"clues": ["found_before_mgmt"], "check": {"two": "done"}}),
            O("why", "Warum hast du sie nie geöffnet?", "ليه عمرك ما فتحتهم؟", "Why did you never open them?", [
                L("JONAS", "Weil ich wusste: Wenn ich sie öffne, muss ich etwas tun. Und ich wollte meine Arbeit behalten.", "عشان كنت عارف: لو فتحتهم، لازم أعمل حاجة. وأنا كنت عايز أحافظ على شغلي.", "Because I knew: if I open them, I have to do something. And I wanted to keep my job."),
            ], fx={"rel": {"jonas": 1}}),
            O("word", "Was heißt «einsammeln»?", "يعني إيه «einsammeln»؟", "What does «einsammeln» mean?", [
                L("JONAS", "Vom Boden aufheben und zusammen mitnehmen. Wie Blätter im Herbst.", "تلمّ من على الأرض وتاخدهم مع بعض. زي ورق الشجر في الخريف.", "Pick up from the floor and take together. Like leaves in autumn."),
            ], keep=True),
        ]),
        typ("q_bevor", 2, I(3, "C"), [
            L("JONAS", "Ich habe die Umschläge versteckt, bevor jemand sie suchen konnte.", "خبّيت الظروف قبل ما حد يقدر يدوّر عليهم.", "I hid the envelopes before anyone could look for them."),
        ], T("Ergänze: «Ich habe sie versteckt, … jemand sie suchen konnte.»", "كمّل: «Ich habe sie versteckt, … jemand sie suchen konnte.»", "Complete: «Ich habe sie versteckt, … jemand sie suchen konnte.»"),
            ["bevor"],
            T("Richtig: «bevor» = früher als etwas anderes. Nebensatz, Verb am Ende: «… suchen konnte».", "صح: «bevor» = قبل حاجة تانية. جملة تابعة، والفعل في الآخر: «… suchen konnte».", "Right: «bevor» = earlier than something else. Clause, verb at the end: «… suchen konnte»."),
            T("Das Gegenteil von «nachdem».", "عكس «nachdem».", "The opposite of «nachdem»."),
            T("b _ _ _ _", "b _ _ _ _", "b _ _ _ _"),
            T("bevor: Zeit im Nebensatz", "bevor: الوقت في جملة تابعة", "bevor: time in a clause"), "bevor",
            fx={"learn": learn(("bevor", "قبل ما", "before (conjunction)"),)}),
        shot("jonas3", 2, I(3, "D"), [
            L("JONAS", "Zwanzig Jahre habe ich gewartet, dass jemand fragt. Du hast gefragt. Also mache ich ihn jetzt auf.", "عشرين سنة وأنا مستني حد يسأل. إنتي سألتي. يبقى هفتحه دلوقتي.", "For twenty years I waited for someone to ask. You asked. So I'm opening it now."),
        ]),
        shot("print", 3, I(4, "A"), [
            L("N", "Jonas sitzt am Fenster und liest. Das Papier ist gelb, brüchig, an den Rändern eingerissen. Er hält es vorsichtig wie ein altes Foto.", "يوناس قاعد جنب الشباك وبيقرا. الورقة صفرا، بتتقطّع، ومتشقّقة من الأطراف. ماسكها براحة زي صورة قديمة.", "Jonas sits by the window reading. The paper is yellow, brittle, torn at the edges. He holds it carefully like an old photo."),
        ], hot=spot("paper", 70, 44, 16, 18, T("Der Ausdruck", "الورقة", "The printout"), I(4, "C"), [
            L("N", "Ein Ausdruck vom Wartungsgerät: «Test Gleis 0 – automatische Ansage – Start 23:40 – Benutzer: Wartung». Eine Minute vor der Durchsage.", "ورقة من جهاز الصيانة: «اختبار رصيف 0 – نداء أوتوماتيك – بداية 23:40 – المستخدم: الصيانة». قبل النداء بدقيقة.", "A printout from the maintenance device: «Test platform 0 – automatic announcement – start 23:40 – user: maintenance». One minute before the announcement."),
        ], fx={"clues": ["test_start_2340"], "check": {"print": "done"}})),
        quiz("q_umzu", 3, I(4, "B"), [
            L("JONAS", "Hier steht: Der Test wurde gestartet, um das System zu prüfen. Aber man prüft ein System nicht mit einem echten Zug voller Menschen.", "هنا مكتوب: الاختبار اتشغّل عشان يتفحص السيستم. بس محدش يفحص سيستم بقطر حقيقي مليان ناس.", "It says here: the test was started in order to check the system. But you don't check a system with a real train full of people."),
        ], T("Was bedeutet «um das System zu prüfen»?", "يعني إيه «um das System zu prüfen»؟", "What does «um das System zu prüfen» mean?"), [
            A("goal", "Das ist das Ziel: Man wollte das System prüfen.", "ده الهدف: كانوا عايزين يفحصوا السيستم.", "That's the goal: they wanted to check the system.", True, T("Richtig: «um … zu» + Infinitiv nennt ein Ziel. Es geht nur, wenn das Subjekt gleich bleibt.", "صح: «um … zu» + المصدر بتقول الهدف. بتنفع بس لو الفاعل هو هو.", "Right: «um … zu» + infinitive states a goal. It only works when the subject stays the same.")),
            A("time", "Das ist die Uhrzeit vom Test.", "ده وقت الاختبار.", "That's the time of the test.", False, T("«um 23:40» wäre Zeit. «um … zu» mit Infinitiv ist ein Ziel.", "«um 23:40» تبقى وقت. «um … zu» مع المصدر هدف.", "«um 23:40» would be time. «um … zu» with an infinitive is a goal.")),
            A("result", "Das System wurde dabei kaputt.", "السيستم باظ وقتها.", "The system broke during it.", False, T("Davon steht nichts im Satz.", "الجملة ماقالتش كده.", "The sentence says nothing about that.")),
        ], T("um … zu + Infinitiv = Ziel", "um … zu + المصدر = هدف", "um … zu + infinitive = goal"),
            T("um … zu + Infinitiv", "um … zu + المصدر", "um … zu + infinitive"), "um_zu",
            fx={"learn": learn(("um … zu prüfen", "عشان يفحص", "in order to check"),)}),
        shot("jonas4", 3, I(4, "D"), [
            L("JONAS", "Der Test um 23:40 war keine Prüfung. Er war der Grund, warum die Maschine den Zug nach unten geschickt hat. Und Hartwig hat nur gemacht, was der Test befohlen hat.", "اختبار 23:40 ماكانش فحص. كان هو السبب إن الماكينة بعتت القطر لتحت. وهارتفيج عمل بس اللي الاختبار أمره بيه.", "The 23:40 test was not a check. It was the reason the machine sent the train down. And Hartwig only did what the test told it to."),
        ], fx={"clues": ["test_caused_routing"]}),
        shot("ops", 4, I(5, "A"), [
            L("N", "Zurück in der Leitstelle. Mira hält den dritten Umschlag. Er ist klein und schwer. Etwas Rundes klappert darin.", "رجعوا غرفة التحكم. ميرا ماسكة الظرف التالت. صغير وتقيل. فيه حاجة مدوّرة بتخبّط جواه.", "Back in the control room. Mira holds the third envelope. It's small and heavy. Something round rattles inside."),
        ]),
        order("q_waehrend", 4, I(5, "B"), [
            L("JONAS", "Stell dir das vor: Die Maschine lief. Und gleichzeitig hat deine Mutter ins Mikrofon gesprochen. Gegen die Maschine.", "تخيّلي كده: الماكينة كانت شغالة. وفي نفس الوقت مامتك كانت بتتكلم في الميكروفون. ضد الماكينة.", "Imagine it: the machine was running. And at the same time your mother was speaking into the microphone. Against the machine."),
        ], T("Bau den Satz mit «während».", "ركّب الجملة بـ «während».", "Build the sentence with «während»."),
            [("eva", "sprach Eva live."), ("ran", "lief,"), ("while", "Während"), ("test", "der Test")], ["while", "test", "ran", "eva"],
            T("Richtig: «Während der Test lief, sprach Eva live.» Nebensatz zuerst (Verb am Ende), dann das Verb vom Hauptsatz.", "صح: «Während der Test lief, sprach Eva live.» الجملة التابعة الأول (الفعل في آخرها)، وبعدين فعل الجملة الأساسية على طول.", "Right: «Während der Test lief, sprach Eva live.» Clause first (verb at its end), then the main clause verb."),
            T("Während … lief, sprach …", "Während … lief, sprach …", "Während … lief, sprach …"),
            T("Während der Test …", "Während der Test …", "Während der Test …"),
            T("während: Gleichzeitigkeit", "während: في نفس الوقت", "während: at the same time"), "waehrend",
            fx={"clues": ["eva_against_machine"]}),
        timed("token", 4, I(5, "C"), [
            L("N", "Im dritten Umschlag: eine Metallmarke mit Zahnrad und Schloss. Ein Schlüssel der Firma für das Ansagesystem. Mira denkt an die leere Marke vom Kurier.", "في الظرف التالت: قطعة معدن عليها ترس وقفل. مفتاح الشركة لسيستم النداءات. ميرا بتفتكر القطعة الفاضية اللي جابها المندوب.", "In the third envelope: a metal token with a gear and a lock. The company's key for the announcement system. Mira thinks of the blank token from the courier."),
        ], [
            {"id": "compare", "de": "Beide Marken vergleichen", "ar": "أقارن القطعتين", "en": "Compare both tokens", "fx": {"flags": {"c19_compare": True}, "clues": ["tokens_pair"]}},
            {"id": "nika", "de": "Die Marke Nika zeigen", "ar": "أوري القطعة لنيكا", "en": "Show the token to Nika", "fx": {"flags": {"c19_nika": True}, "rel": {"nika": 1}}},
            {"id": "safe", "de": "Die Marke in Jonas' Tresor legen", "ar": "أحط القطعة في خزنة يوناس", "en": "Put the token in Jonas's safe", "fx": {"flags": {"c19_safe": True}, "rel": {"jonas": 1}}},
        ], "compare"),
        shot("end", 4, I(5, "D"), [
            L("N", "Mira legt beide Marken nebeneinander. Gleich groß. Die Kerbe in Mamas Marke passt genau zum Zahnrad der Firmenmarke.", "ميرا بتحط القطعتين جنب بعض. نفس الحجم. الحز اللي في قطعة ماما مظبوط بالظبط على ترس قطعة الشركة.", "Mira lays both tokens side by side. Same size. The notch in Mum's token fits exactly against the gear of the company token.", when={"c19_compare": True}),
            L("NIKA", "Schick mir ein Foto. … Das ist ein Wartungsschlüssel. Solche Dinger steckt man in einen Schaltschrank. Den gibt es nur im alten Schaltraum.", "ابعتيلي صورة. … ده مفتاح صيانة. الحاجات دي بتتحط في دولاب كهربا. وده موجود بس في أوضة التحويل القديمة.", "Send me a photo. … That's a maintenance key. Things like that go into a switch cabinet. There's only one in the old switch room.", when={"c19_nika": True}),
            L("JONAS", "Im Tresor ist sie sicher. Aber nur, bis wir wissen, wofür sie ist.", "في الخزنة هتبقى في أمان. بس لحد ما نعرف هي بتاعة إيه.", "It's safe in the safe. But only until we know what it's for.", when={"c19_safe": True}),
            L("MIRA", "Zwei Marken. Eine von der Firma, eine von Mama. Irgendwo gibt es ein Schloss, für das man beide braucht. Ich glaube, es ist im alten Schaltraum.", "قطعتين. واحدة من الشركة، وواحدة من ماما. في حتة فيه قفل محتاج الاتنين. أعتقد إنه في أوضة التحويل القديمة.", "Two tokens. One from the company, one from Mum. Somewhere there's a lock that needs both. I think it's in the old switch room."),
        ], fx={"flags": {"hook_c19": True}, "journal": T("Jonas' Umschläge: 1) Die Fahrgastliste – alle 43 Fahrgäste stiegen um 23:42 aus. 2) Ein Ausdruck vom Wartungsgerät: «Test Gleis 0 – automatische Ansage – Start 23:40». Der Test schickte den Zug nach unten. 3) Eine Wartungsmarke der Firma mit Zahnrad und Schloss.", "ظروف يوناس: 1) كشف الركاب – التلاتة وأربعين راكب نزلوا الساعة 23:42. 2) ورقة من جهاز الصيانة: «اختبار رصيف 0 – نداء أوتوماتيك – بداية 23:40». الاختبار هو اللي بعت القطر لتحت. 3) قطعة صيانة من الشركة عليها ترس وقفل.", "Jonas's envelopes: 1) The passenger list – all 43 passengers got off at 23:42. 2) A maintenance device printout: «Test platform 0 – automatic announcement – start 23:40». The test sent the train down. 3) A company maintenance token with a gear and a lock.")}),
    ],
    [("jonas", I(1, "D")), ("mira", I(2, "D"))],
    [T("Umschlag eins öffnen", "تفتح الظرف الأول", "Open envelope one") | {"id": "one"}, T("Jonas fragen", "تسأل يوناس", "Ask Jonas") | {"id": "two"}, T("Den Ausdruck lesen", "تقرا الورقة", "Read the printout") | {"id": "print"}],
    [{"id": "office", "x": 40, "y": 55, **T("Jonas' Büro", "مكتب يوناس", "Jonas's office")}, {"id": "control", "x": 70, "y": 40, **T("Leitstelle", "غرفة التحكم", "Control room")}],
    I(2, "A"), I(5, "C"),
    nxt=T("Der Schaltraum", "أوضة التحويل", "The Switch Room"),
)
