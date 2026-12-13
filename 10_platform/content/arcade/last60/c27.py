# THE LAST 60 SECONDS – Chapter 27 «Das Dossier» (season 6 «Die Entscheidung», B2.1)
# Night in the records office. Before the dossier goes to the commission, the passengers' names must be blacked out
# (data protection). Jonas checks who has opened the file. A retired roster planner, Paul Brenner, waits in the corridor
# with the page that was «not delivered»: the stand-by roster of 3 March – «Bereitschaft Betriebsleitung: W. Hagen».
# Werner Hagen was Adrian's boss. Mira seals the dossier.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 27
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Das Dossier", "الملف السري", "The Dossier"),
    T("Die Kommission will alles sehen. Aber nicht alles darf jeder sehen. In dieser Nacht wird geschwärzt – und eine fehlende Seite kommt zurück.", "اللجنة عايزة تشوف كل حاجة. بس مش كل حاجة مسموح لأي حد يشوفها. الليلة دي هيتشطب – وصفحة ناقصة هترجع.", "The commission wants to see everything. But not everyone may see everything. Tonight things get blacked out – and a missing page comes back."),
    T("Passiv mit Modalverb, zwar … aber, Nominalstil (Datenschutz)", "المبني للمجهول مع أفعال الإمكانية، zwar … aber، أسلوب الأسماء (حماية البيانات)", "Passive with modal verbs, zwar … aber, nominal style (data protection)"),
    "B2.1", "22:30",
    [T("Das Archiv", "الأرشيف", "The archive"), T("Das Schwärzen", "الشطب", "The redacting"), T("Die Zugriffe", "مين فتح الملف", "The access log"),
     T("Der Besucher", "الزائر", "The visitor"), T("Das Siegel", "الختم", "The seal")],
    [
        shot("archive", 0, I(1, "A"), [
            L("N", "Das Archiv der Bahnaufsicht, kurz vor halb elf. Regen an den Fenstern. Mira ist allein mit dreiundvierzig Namen.", "أرشيف هيئة رقابة السكة الحديد، قبل إحداشر ونص بشوية. مطر على الشبابيك. ميرا لوحدها مع تلاتة وأربعين اسم.", "The railway authority's archive, just before half past ten. Rain on the windows. Mira is alone with forty-three names."),
        ]),
        shot("list", 0, I(1, "B"), [
            L("MIRA", "Die Passagierliste von Zug siebzehn. Dreiundvierzig Menschen, die damals ausgestiegen sind. Keiner von ihnen hat gefragt, ob er in eine Akte will.", "قايمة ركاب القطر سبعتاشر. تلاتة وأربعين إنسان نزلوا ساعتها. ومحدش فيهم سأل إذا كان عايز يبقى في ملف.", "The passenger list of train seventeen. Forty-three people who got off back then. None of them asked whether they wanted to be in a file."),
        ], hot=spot("pages", 30, 52, 44, 22, T("Die Liste", "القايمة", "The list"), I(1, "C"), [
            L("N", "Namen, Adressen, Geburtstage. Daneben gelbe Zettel: «Zeugin?», «Anruf 2004», «verstorben».", "أسامي، وعناوين، وأعياد ميلاد. وجنبها ورق أصفر: «شاهدة؟»، «مكالمة 2004»، «متوفي».", "Names, addresses, birthdays. Next to them yellow notes: «witness?», «call 2004», «deceased»."),
        ], fx={"clues": ["passenger_list"], "check": {"list": "done"}, "learn": learn(("der Datenschutz", "حماية البيانات", "data protection"),)})),
        quiz("q_passiv", 0, I(1, "D"), [
            L("LENA", "Bevor das Dossier rausgeht: Die Namen der Fahrgäste müssen geschwärzt werden. Nur die Kommission bekommt den Schlüssel.", "قبل ما الملف يطلع: أسامي الركاب لازم تتشطب. اللجنة بس هي اللي هتاخد المفتاح.", "Before the dossier goes out: the passengers' names must be blacked out. Only the commission gets the key."),
        ], T("«Die Namen müssen geschwärzt werden.» Wer schwärzt?", "«Die Namen müssen geschwärzt werden.» مين اللي بيشطب؟", "«The names must be blacked out.» Who does the blacking out?"), [
            A("open", "Das sagt der Satz nicht – wichtig ist, was passieren muss.", "الجملة مش بتقول – المهم هو اللي لازم يحصل.", "The sentence doesn't say – what matters is what must happen.", True, T("Richtig: Passiv mit Modalverb: müssen + Partizip II + werden. Die handelnde Person ist nicht wichtig.", "صح: مبني للمجهول مع فعل إمكانية: müssen + Partizip II + werden. اللي بيعمل الفعل مش مهم.", "Right: passive with a modal: müssen + participle II + werden. The person doing it doesn't matter.")),
            A("names", "Die Namen schwärzen sich selbst.", "الأسامي بتشطب نفسها.", "The names black themselves out.", False, T("Nein – die Namen sind das Objekt der Handlung, nicht die Handelnden.", "لأ – الأسامي هي اللي الفعل بيحصلها، مش اللي بتعمله.", "No – the names are what the action is done to, not who does it.")),
            A("lena", "Lena selbst, sofort.", "لينا بنفسها، حالًا.", "Lena herself, right away.", False, T("Lena sagt nur, was passieren muss. Im Passiv bleibt offen, wer es macht.", "لينا بتقول بس اللي لازم يحصل. في المبني للمجهول مش باين مين اللي هيعمله.", "Lena only says what must happen. In the passive it stays open who does it.")),
        ], T("müssen + Partizip II + werden", "müssen + Partizip II + werden", "müssen + participle II + werden"),
            T("Passiv mit Modalverb", "المبني للمجهول مع أفعال الإمكانية", "Passive with modal verbs"), "passiv_modal",
            fx={"learn": learn(("Das muss geschwärzt werden.", "ده لازم يتشطب.", "That must be blacked out."),), "rel": {"lena": 1}}),
        explore("redact", 1, I(2, "A"), L("N", "Ein langer Tisch, ein schwarzer Stift, Stapel mit Seiten. Seite für Seite. Sieh dir an, was Mira macht.", "ترابيزة طويلة، وقلم أسود، ورصّات ورق. صفحة ورا صفحة. بص ميرا بتعمل إيه.", "A long table, a black marker, stacks of pages. Page by page. Look at what Mira is doing."), [
            spot("pen", 30, 46, 30, 20, T("Der Stift", "القلم", "The marker"), I(2, "B"), [
                L("MIRA", "Ein Strich über jeden Namen. Es fühlt sich falsch an. Zwanzig Jahre wollte ich, dass man hinsieht – und jetzt mache ich Dinge unsichtbar.", "خط على كل اسم. إحساس غلط. عشرين سنة كنت عايزة الناس تبص – ودلوقتي أنا اللي بخفي حاجات.", "A line over every name. It feels wrong. For twenty years I wanted people to look – and now I'm making things invisible."),
            ], fx={"check": {"redact": "done"}}),
            spot("note", 60, 58, 30, 20, T("Die Zettel", "الورق الأصفر", "The notes"), I(2, "C"), [
                L("MIRA", "«Verstorben». Bei elf Namen. Auch sie werden geschwärzt. Sie können zwar nicht mehr widersprechen, aber ihre Familien schon.", "«متوفي». عند حداشر اسم. حتى دول هيتشطبوا. صحيح مش هيقدروا يعترضوا تاني، بس عيلاتهم تقدر.", "«Deceased». Next to eleven names. They are blacked out too. They can't object any more, but their families can."),
            ]),
            spot("box", 76, 40, 22, 26, T("Die Kiste", "الكرتونة", "The box"), I(2, "D"), [
                L("N", "In der Kiste die Originale. Sie werden nicht geschwärzt. Sie werden nur weggeschlossen.", "في الكرتونة الأصول. دول مش هيتشطبوا. هيتقفل عليهم بس.", "In the box, the originals. They are not blacked out. They are only locked away."),
            ]),
        ]),
        shot("jonas", 2, I(3, "A"), [
            L("N", "Hinten im Raum sitzt Jonas am Rechner. Er wollte nicht nach Hause. «Jemand muss die Tür im Blick haben», hat er gesagt.", "في آخر الأوضة جوناس قاعد على الكمبيوتر. ماكانش عايز يروّح. قال: «لازم حد يبقى عينه على الباب».", "At the back of the room Jonas sits at the computer. He didn't want to go home. «Someone has to keep an eye on the door», he said."),
        ]),
        talk("jtalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Ich sehe mir die Zugriffe auf die Akte an. Jeder, der sie öffnet, hinterlässt eine Spur. Frag mich, was du wissen willst.", "ببص على مين دخل على الملف. أي حد بيفتحه بيسيب أثر. اسأليني عايزة تعرفي إيه.", "I'm looking at the access log for the file. Everyone who opens it leaves a trace. Ask me what you want to know."),
        ], [
            O("who", "Wer hat die Akte geöffnet?", "مين فتح الملف؟", "Who has opened the file?", [
                L("JONAS", "Lena, die Kommission, du. Und gestern Abend ein Zugriff von außen, mit einem alten Konto der Betriebsleitung. Abgelehnt.", "لينا، واللجنة، وإنتي. وامبارح بالليل محاولة من برّه، بحساب قديم لإدارة التشغيل. واترفضت.", "Lena, the commission, you. And last night an access attempt from outside, with an old operations management account. Refused."),
            ], fx={"clues": ["access_attempt"], "check": {"access": "done"}}),
            O("account", "Ein altes Konto? Von wem?", "حساب قديم؟ بتاع مين؟", "An old account? Whose?", [
                L("JONAS", "Das Konto hat keinen Namen mehr. Es wurde zwar gelöscht, aber nie ganz. Wie vieles hier.", "الحساب ماعادش عليه اسم. صحيح اتمسح، بس عمره ما اتمسح خالص. زي حاجات كتير هنا.", "The account no longer has a name. It was deleted, but never completely. Like a lot of things here."),
            ], fx={"rel": {"jonas": 1}}),
            O("word", "Was heißt «Zugriff»?", "يعني إيه «Zugriff»؟", "What does «Zugriff» mean?", [
                L("JONAS", "Wenn jemand eine Datei öffnet oder öffnen will. Der Zugriff wird protokolliert: wer, wann, von wo.", "لما حد يفتح ملف أو يحاول يفتحه. والمحاولة بتتسجل: مين، وإمتى، ومنين.", "When someone opens a file or tries to. The access is logged: who, when, from where."),
            ], keep=True),
        ]),
        typ("q_geschwaerzt", 2, I(3, "C"), [
            L("MIRA", "Seite zweihundertvier. Alle Namen sind schon geschwärzt. Nur die Unterschrift von Mama nicht – die bleibt.", "صفحة ميتين وأربعة. كل الأسامي اتشطبت خلاص. إلا إمضة ماما – دي هتفضل.", "Page two hundred and four. All the names are already blacked out. Only Mum's signature isn't – it stays."),
        ], T("Ergänze das Partizip: «Alle Namen sind schon …» (schwärzen)", "كمّل اسم المفعول: «Alle Namen sind schon …» (schwärzen)", "Complete the participle: «Alle Namen sind schon …» (schwärzen)"),
            ["geschwärzt", "geschwaerzt"],
            T("Richtig: schwärzen – schwärzte – hat geschwärzt. «sind geschwärzt» ist Zustandspassiv: das Ergebnis ist da.", "صح: schwärzen – schwärzte – hat geschwärzt. و«sind geschwärzt» ده مبني للمجهول بيوصف الحالة: النتيجة موجودة.", "Right: schwärzen – schwärzte – hat geschwärzt. «sind geschwärzt» is the state passive: the result is there."),
            T("Regelmäßiges Verb: ge- … -t.", "فعل منتظم: ge- … -t.", "Regular verb: ge- … -t."),
            T("ge _ _ _ _ _ _ _ _ t", "ge _ _ _ _ _ _ _ _ t", "ge _ _ _ _ _ _ _ _ t"),
            T("Zustandspassiv: sind geschwärzt", "المبني للمجهول للحالة: sind geschwärzt", "State passive: sind geschwärzt"), "zustandspassiv",
            fx={"learn": learn(("schwärzen", "يشطب (بالأسود)", "to black out"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Ein alter Zugang der Betriebsleitung. Genau die Seiten, die nie geliefert wurden. Das ist kein Zufall.", "دخول قديم لإدارة التشغيل. ونفس الصفحات اللي عمرها ما اتسلّمت. دي مش صدفة.", "An old operations management login. Exactly the pages that were never delivered. That's no coincidence."),
        ]),
        shot("corridor", 3, I(4, "A"), [
            L("N", "Kurz vor Mitternacht. Im Flur wartet ein alter Mann im langen Mantel. Er hält einen Ordner an die Brust, als könnte er ihm weglaufen.", "قبل نص الليل بشوية. في الطرقة راجل عجوز لابس بالطو طويل مستني. حاضن ملف على صدره كأنه خايف يهرب منه.", "Shortly before midnight. In the corridor an old man in a long coat is waiting. He holds a binder to his chest as if it could run away."),
            L("BRENNER", "Frau Weiss? Paul Brenner. Ich habe dreißig Jahre lang die Dienstpläne geschrieben, bis zur Rente. Ich habe in der Zeitung gelesen, dass es eine Anhörung gibt.", "مدام فايس؟ باول برينر. كنت بكتب جداول الورديات تلاتين سنة، لحد ما طلعت على المعاش. قريت في الجرنال إن فيه جلسة استماع.", "Ms Weiss? Paul Brenner. I wrote the duty rosters for thirty years, until I retired. I read in the paper that there's a hearing."),
        ], hot=spot("desk", 40, 64, 40, 22, T("Auf dem Tisch", "على الترابيزة", "On the table"), I(4, "C"), [
            L("N", "Am Empfang: eine Schlüsselkarte, ein Besucherblatt, ein Stempel. Wer nachts ins Archiv will, muss sich eintragen. Paul Brenner hat sich eingetragen – mit vollem Namen.", "عند الاستقبال: كارت دخول، وورقة زوار، وختم. أي حد عايز يدخل الأرشيف بالليل لازم يكتب اسمه. وباول برينر كتب اسمه – بالكامل.", "At reception: a keycard, a visitor sheet, a stamp. Anyone who wants into the archive at night must sign in. Paul Brenner signed in – with his full name."),
        ], fx={"clues": ["brenner_signed_in"]})),
        quiz("q_zwar", 3, I(4, "B"), [
            L("BRENNER", "Das ist der Bereitschaftsplan vom März, die Seite, die nie geliefert wurde. Ich hätte sie zwar wegwerfen sollen, aber ich konnte es nicht.", "ده جدول الاحتياطي بتاع مارس، الصفحة اللي عمرها ما اتسلّمت. صحيح كان المفروض أرميها، بس ماقدرتش.", "This is the stand-by roster from March, the page that was never delivered. I should have thrown it away, but I couldn't."),
            L("MIRA", "«Dritter März. Bereitschaft Betriebsleitung: W. Hagen.» Werner Hagen. Adrians Chef.", "«تلاتة مارس. احتياطي إدارة التشغيل: W. Hagen.» فيرنر هاجن. مدير أدريان.", "«Third of March. Stand-by, operations management: W. Hagen.» Werner Hagen. Adrian's boss."),
        ], T("«Ich hätte sie zwar wegwerfen sollen, aber ich konnte es nicht.» Was bedeutet das?", "«Ich hätte sie zwar wegwerfen sollen, aber ich konnte es nicht.» معناها إيه؟", "«Ich hätte sie zwar wegwerfen sollen, aber ich konnte es nicht.» What does it mean?"), [
            A("kept", "Er sollte die Seite wegwerfen, hat sie aber behalten.", "كان المفروض يرمي الصفحة، بس احتفظ بيها.", "He was supposed to throw the page away, but kept it.", True, T("Richtig: «zwar … aber» – der erste Teil gibt etwas zu, der zweite Teil sagt das Gegenteil, das wichtiger ist.", "صح: «zwar … aber» – الجزء الأول بيعترف بحاجة، والتاني بيقول العكس اللي هو الأهم.", "Right: «zwar … aber» – the first part concedes something, the second says the opposite, which matters more.")),
            A("threw", "Er hat die Seite weggeworfen.", "رمى الصفحة.", "He threw the page away.", False, T("Dann hätte er sie nicht in der Hand. «ich konnte es nicht» = er hat sie nicht weggeworfen.", "لو كده ماكانتش هتبقى في إيده. «ich konnte es nicht» = مارماهاش.", "Then he wouldn't be holding it. «ich konnte es nicht» = he didn't throw it away.")),
            A("lost", "Er hat die Seite verloren.", "ضيّع الصفحة.", "He lost the page.", False, T("Davon sagt er nichts. Er hat sie bewusst behalten.", "ماقالش كده. هو احتفظ بيها عن قصد.", "He says nothing about that. He kept it on purpose.")),
        ], T("zwar (ja, das stimmt) … aber (das Wichtigere)", "zwar (آه صحيح) … aber (الأهم)", "zwar (yes, true) … aber (what matters more)"),
            T("zwar … aber", "zwar … aber", "zwar … aber"), "zwar_aber",
            fx={"clues": ["standby_hagen"], "check": {"visitor": "done"}, "learn": learn(("zwar … aber", "صحيح … بس", "admittedly … but"),)}),
        shot("jonas4", 3, I(4, "D"), [
            L("JONAS", "Werner Hagen ist vor drei Jahren gestorben. Ich war auf der Beerdigung. Alle haben gesagt, er sei ein strenger, aber gerechter Chef gewesen.", "فيرنر هاجن مات من تلات سنين. كنت في الجنازة. الكل قال إنه كان مدير صارم بس عادل.", "Werner Hagen died three years ago. I was at the funeral. Everyone said he had been a strict but fair boss."),
        ], fx={"clues": ["hagen_died"]}),
        shot("reading", 4, I(5, "A"), [
            L("N", "Der Lesesaal, nach Mitternacht. Grüne Lampen, leere Stühle. Mira legt die Seite von Paul Brenner zu den anderen.", "قاعة القراية، بعد نص الليل. لمبات خضرا، وكراسي فاضية. ميرا بتحط صفحة باول برينر مع الباقي.", "The reading room, after midnight. Green lamps, empty chairs. Mira puts Paul Brenner's page with the others."),
        ]),
        order("q_nominal", 4, I(5, "B"), [
            L("LENA", "Auf das Deckblatt kommt ein Satz im Amtsdeutsch. Kurz, ohne Verb am Anfang.", "على الغلاف هتتكتب جملة بلغة رسمية. قصيرة، ومن غير فعل في الأول.", "A sentence in official German goes on the cover. Short, without a verb at the start."),
        ], T("Bau das Deckblatt: «nur zur Einsicht durch die Kommission».", "ركّب الغلاف: «nur zur Einsicht durch die Kommission».", "Build the cover line: «for inspection by the commission only»."),
            [("by", "durch die Kommission"), ("only", "Nur"), ("insp", "zur Einsicht")], ["only", "insp", "by"],
            T("Richtig: «Nur zur Einsicht durch die Kommission». Nominalstil: «zur Einsicht» statt «damit sie es ansehen kann».", "صح: «Nur zur Einsicht durch die Kommission». أسلوب الأسماء: «zur Einsicht» بدل «damit sie es ansehen kann».", "Right: «Nur zur Einsicht durch die Kommission». Nominal style: «zur Einsicht» instead of «so that it can look at it»."),
            T("«Nur» steht vorne. Wer einsieht, kommt am Ende.", "«Nur» في الأول. واللي هيطّلع ييجي في الآخر.", "«Nur» goes first. Who inspects comes at the end."),
            T("Nur zur … durch …", "Nur zur … durch …", "Nur zur … durch …"),
            T("Nominalstil: zur Einsicht", "أسلوب الأسماء: zur Einsicht", "Nominal style: zur Einsicht"), "nominalstil_einsicht"),
        timed("seal", 4, I(5, "C"), [
            L("BRENNER", "Was machen Sie mit meiner Seite? Ich will keinen Ärger. Aber ich will auch nicht noch zwanzig Jahre schweigen.", "هتعملي إيه بصفحتي؟ أنا مش عايز مشاكل. بس كمان مش عايز أسكت عشرين سنة كمان.", "What will you do with my page? I don't want trouble. But I don't want to stay silent for another twenty years either."),
        ], [
            {"id": "name", "de": "In das Dossier – mit Ihrem Namen", "ar": "في الملف – باسمك", "en": "Into the dossier – with your name", "fx": {"flags": {"c27_name": True}, "stress": 1, "confidence": 1}},
            {"id": "anon", "de": "In das Dossier – Ihr Name wird geschwärzt", "ar": "في الملف – واسمك يتشطب", "en": "Into the dossier – your name blacked out", "fx": {"flags": {"c27_anon": True}, "rel": {"lena": 1}}},
            {"id": "self", "de": "Sie bringen sie selbst zur Kommission", "ar": "إنت تسلّمها بنفسك للجنة", "en": "You take it to the commission yourself", "fx": {"flags": {"c27_self": True}, "rel": {"jonas": 1}}},
        ], "anon"),
        shot("end", 4, I(5, "D"), [
            L("BRENNER", "Gut. Mein Name bleibt stehen. Ich bin alt genug, um dafür geradezustehen.", "ماشي. اسمي يفضل زي ما هو. أنا كبير كفاية إني أتحمّل مسؤوليته.", "Good. My name stays. I'm old enough to stand by it.", when={"c27_name": True}),
            L("BRENNER", "Danke. Die Seite spricht für sich. Ich muss das nicht.", "شكرًا. الصفحة بتتكلم عن نفسها. مش لازم أنا.", "Thank you. The page speaks for itself. I don't have to.", when={"c27_anon": True}),
            L("BRENNER", "Sie haben recht. Ich habe sie zwanzig Jahre versteckt. Ich gebe sie auch selbst ab.", "عندك حق. أنا اللي خبّيتها عشرين سنة. وأنا اللي هسلّمها بنفسي.", "You're right. I hid it for twenty years. I'll hand it in myself, too.", when={"c27_self": True}),
            L("N", "Mira klebt das Siegel über die Schnur. Ein Dossier, fünfhundertvier Seiten. Eine davon hat einen Namen, den bisher niemand laut gesagt hat.", "ميرا بتلزق الختم على الدوبارة. ملف، خمسمية وأربع صفحات. واحدة فيهم عليها اسم محدش قاله بصوت عالي لحد دلوقتي.", "Mira sticks the seal over the string. A dossier, five hundred and four pages. One of them has a name that nobody has said out loud until now."),
            L("MIRA", "Werner Hagen. Wenn die Stimme auf dem Band ihm gehört, kann er nicht mehr antworten. Aber jemand hat ihm damals geholfen.", "فيرنر هاجن. لو الصوت اللي على الشريط صوته، هو مش هيقدر يرد تاني. بس حد ساعده ساعتها.", "Werner Hagen. If the voice on the tape is his, he can't answer any more. But someone helped him back then."),
        ], fx={"flags": {"hook_c27": True}, "check": {"sealed": "done"}, "journal": T("Nachts im Archiv: Die Namen der Fahrgäste werden geschwärzt. Jonas sieht im Protokoll einen abgelehnten Zugriff mit einem alten Konto der Betriebsleitung. Paul Brenner, früher in der Dienstplanung, bringt den Bereitschaftsplan vom 3. März: «Bereitschaft Betriebsleitung: W. Hagen». Werner Hagen war Adrians Chef und ist vor drei Jahren gestorben. Das Dossier ist versiegelt.", "بالليل في الأرشيف: أسامي الركاب بتتشطب. جوناس بيلاقي في السجل محاولة دخول مرفوضة بحساب قديم لإدارة التشغيل. باول برينر، كان شغال في تخطيط الورديات، بيجيب جدول الاحتياطي بتاع 3 مارس: «احتياطي إدارة التشغيل: W. Hagen». فيرنر هاجن كان مدير أدريان ومات من تلات سنين. والملف اتختم.", "Night in the archive: the passengers' names are blacked out. In the log Jonas sees a refused access attempt with an old operations management account. Paul Brenner, formerly in duty planning, brings the stand-by roster of 3 March: «Stand-by, operations management: W. Hagen». Werner Hagen was Adrian's boss and died three years ago. The dossier is sealed.")}),
    ],
    [("mira", I(1, "D")), ("jonas", I(4, "D"))],
    [T("Die Passagierliste ansehen", "تبص على قايمة الركاب", "Look at the passenger list") | {"id": "list"}, T("Die Namen schwärzen", "تشطب الأسامي", "Black out the names") | {"id": "redact"},
     T("Die Zugriffe prüfen", "تراجع مين فتح الملف", "Check the access log") | {"id": "access"}, T("Den Besucher anhören", "تسمع الزائر", "Hear the visitor") | {"id": "visitor"},
     T("Das Dossier versiegeln", "تختم الملف", "Seal the dossier") | {"id": "sealed"}],
    [{"id": "archive", "x": 35, "y": 45, **T("Archiv", "الأرشيف", "Archive")}, {"id": "corridor", "x": 65, "y": 60, **T("Flur", "الطرقة", "Corridor")}, {"id": "reading", "x": 80, "y": 35, **T("Lesesaal", "قاعة القراية", "Reading room")}],
    I(2, "A"), I(5, "C"),
    nxt=T("Das Treffen", "اللقاء", "The Meeting"),
)
