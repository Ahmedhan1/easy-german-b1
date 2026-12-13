# THE LAST 60 SECONDS – Chapter 12 «Zwei Stimmen» (season 3 «Der falsche Name», A2.2)
# In the audio lab Jonas compares the night recording (chapter 2) with Eva's archive announcements: in one recording
# there are two voices. The machine «Hartwig» says «Zug siebzehn, Gleis Null»; the last words «Bitte nicht …» are Eva.
# Nika brings a list of three people who had studio access that night, a keycard and keys.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 12
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Zwei Stimmen", "صوتين", "Two Voices"),
    T("In einer Aufnahme sprechen zwei – ein Mensch und eine Maschine.", "في تسجيل واحد بيتكلموا اتنين – بني آدم وماكينة.", "Two speak in one recording – a person and a machine."),
    T("Konjunktiv II höflich, deshalb/trotzdem, gleich/anders", "صيغة الأدب (Konjunktiv II)، عشان كده/ومع ذلك، نفس/مختلف", "polite Konjunktiv II, deshalb/trotzdem, same/different"),
    "A2.2", "21:15",
    [T("Das Tonlabor", "معمل الصوت", "The audio lab"), T("Die Geräte", "الأجهزة", "The equipment"), T("Kopfhörer", "السماعات", "Headphones"),
     T("Zwei Wellen", "موجتين", "Two waves"), T("Die Liste", "القايمة", "The list")],
    [
        shot("lab", 0, I(1, "A"), [
            L("N", "Viertel nach neun. Im Tonlabor vom Archiv stehen alte Bandmaschinen neben neuen Computern.", "تسعة وربع. في معمل الصوت بتاع الأرشيف، ماكينات شرايط قديمة جنب كمبيوترات جديدة.", "Quarter past nine. In the archive's audio lab old tape machines stand next to new computers."),
            L("JONAS", "Ich habe hier früher ausgeholfen. Wenn jemand Stimmen vergleichen kann, dann diese Geräte.", "أنا كنت باساعد هنا زمان. لو فيه حاجة تقدر تقارن أصوات، يبقى الأجهزة دي.", "I used to help out here. If anything can compare voices, it's these machines."),
        ]),
        shot("load", 0, I(1, "B"), [
            L("MIRA", "Ich lade Nikas Aufnahme von der Durchsage. Zwölf Sekunden. Daneben Mamas alte Ansagen aus dem Katalog.", "أنا بحمّل تسجيل نيكا للنداء. اتناشر ثانية. وجنبه نداءات ماما القديمة من الكتالوج.", "I'm loading Nika's recording of the announcement. Twelve seconds. Next to it Mum's old announcements from the catalogue."),
        ], hot=spot("cat", 50, 58, 28, 26, T("Der Katalog", "الكتالوج", "The catalogue"), I(1, "C"), [
            L("N", "Ein schwarzer Ordner: «Stimmproben». Für jede Sprecherin eine Seite. Bei Eva Falk: siebenundvierzig Aufnahmen.", "ملف إسود: «عينات أصوات». لكل مذيعة صفحة. عند إيفا فالك: سبعة وأربعين تسجيل.", "A black binder: «Voice samples». One page for each announcer. For Eva Falk: forty-seven recordings."),
        ], fx={"clues": ["voice_samples"]})),
        quiz("q_polite", 0, I(1, "D"), [
            L("MIRA", "Jonas, ich brauche Hilfe mit dem Programm. Wie frage ich höflich?", "يوناس، محتاجة مساعدة في البرنامج. أسأل بأدب إزاي؟", "Jonas, I need help with the program. How do I ask politely?"),
        ], T("Welche Bitte ist am höflichsten?", "أنهي طلب فيه أدب أكتر؟", "Which request is the most polite?"), [
            A("konj", "Könnten Sie mir bitte kurz helfen?", "ممكن حضرتك تساعدني شوية لو سمحت؟", "Could you please help me for a moment?", True, T("Richtig: «Könnten Sie …?» (Konjunktiv II) plus «bitte» ist sehr höflich.", "صح: «Könnten Sie …؟» (Konjunktiv II) مع «bitte» مؤدب جدًا.", "Right: «Könnten Sie …?» (Konjunktiv II) plus «bitte» is very polite.")),
            A("imp", "Helfen Sie mir!", "ساعدني!", "Help me!", False, T("Ein Imperativ ohne «bitte» klingt wie ein Befehl.", "الأمر من غير «bitte» بيبان زي أوامر.", "An imperative without «bitte» sounds like an order.")),
            A("can", "Können Sie helfen?", "تقدر تساعد؟", "Can you help?", False, T("Nicht falsch – aber «könnten» und «bitte» sind höflicher.", "مش غلط – بس «könnten» و«bitte» أأدب.", "Not wrong – but «könnten» and «bitte» are more polite.")),
        ], T("Konjunktiv II: könnte, würde, hätte.", "Konjunktiv II: könnte، würde، hätte.", "Konjunktiv II: könnte, würde, hätte."),
            T("höflich bitten: Könnten Sie …?", "الطلب بأدب: Könnten Sie …؟", "Asking politely: Könnten Sie …?"), "polite",
            fx={"learn": learn(("Könnten Sie mir helfen?", "ممكن تساعدني؟", "Could you help me?"),)}),
        explore("gear", 1, I(2, "A"), L("N", "Mira sitzt am Pult. Die Programme laden. Sieh dich um.", "ميرا قاعدة قدام الجهاز. البرامج بتحمّل. بص حواليك.", "Mira sits at the desk. The programs are loading. Look around."), [
            spot("screen", 2, 36, 16, 16, T("Der Bildschirm", "الشاشة", "The screen"), I(2, "C"), [
                L("N", "Auf dem Bildschirm: die zwölf Sekunden als Welle. Links blau, rechts orange. Mitten in der Aufnahme wechselt die Farbe.", "على الشاشة: الاتناشر ثانية كموجة. الشمال أزرق، واليمين برتقاني. في نص التسجيل اللون بيتغيّر.", "On the screen: the twelve seconds as a wave. Blue on the left, orange on the right. In the middle of the recording the colour changes."),
            ], fx={"clues": ["colour_change"], "check": {"wave": "done"}}),
            spot("jonas", 5, 26, 12, 24, T("Jonas", "يوناس", "Jonas"), I(2, "B"), [
                L("JONAS", "Die Farbe zeigt die Stimme. Wechselt die Farbe, wechselt die Person.", "اللون بيوري الصوت. لو اللون اتغيّر، الشخص اتغيّر.", "The colour shows the voice. If the colour changes, the person changes."),
            ], fx={"learn": learn(("wechseln", "يتغيّر / يبدّل", "to change"),)}),
            spot("mira", 38, 14, 14, 44, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Zwei Stimmen in einer Durchsage? Das ist unmöglich. Eine Durchsage hat eine Stimme.", "صوتين في نداء واحد؟ ده مستحيل. النداء ليه صوت واحد.", "Two voices in one announcement? That's impossible. An announcement has one voice."),
            ]),
        ]),
        shot("listen", 2, I(3, "A"), [
            L("N", "Mira nimmt die alten Kopfhörer vom Haken. Jonas spielt die Aufnahme langsamer ab.", "ميرا بتاخد السماعات القديمة من على الشنكل. يوناس بيشغّل التسجيل أبطأ.", "Mira takes the old headphones off the hook. Jonas plays the recording more slowly."),
        ]),
        talk("jonastalk", 2, I(3, "B"), "jonas", [
            L("JONAS", "Hörst du den Unterschied? «Zug siebzehn, Gleis Null» klingt glatt. Wie aus der Dose. Und dann …", "سامعة الفرق؟ «قطر سبعتاشر، رصيف صفر» صوته ناعم. زي المعلّب. وبعدين …", "Do you hear the difference? «Train seventeen, platform zero» sounds smooth. Canned. And then …"),
        ], [
            O("then", "Und dann? Was hören Sie dann?", "وبعدين؟ بتسمع إيه بعدها؟", "And then? What do you hear then?", [
                L("JONAS", "Dann atmet jemand. Eine Maschine atmet nicht. «Bitte nicht …» – das ist ein Mensch.", "بعدها حد بياخد نفَس. الماكينة مابتاخدش نفَس. «من فضلكم متـ …» – ده بني آدم.", "Then someone breathes. A machine doesn't breathe. «Please do not …» – that's a person."),
            ], fx={"clues": ["human_breath"], "rel": {"jonas": 1}}),
            O("sure", "Sind Sie sicher?", "إنت متأكد؟", "Are you sure?", [
                L("JONAS", "Sicher bin ich erst, wenn die Wellen es zeigen. Aber meine Ohren sagen ja.", "هبقى متأكد لما الموجات توري ده. بس وداني بتقول أيوه.", "I'll be sure only when the waves show it. But my ears say yes."),
            ]),
            O("again", "Würden Sie es bitte noch einmal abspielen?", "ممكن تشغّله تاني لو سمحت؟", "Would you play it once more, please?", [
                L("JONAS", "Gern. Hör genau hin: «Gleis Null» – Pause – Atem – «Bitte nicht».", "بكل سرور. ركّزي: «رصيف صفر» – سكتة – نفَس – «من فضلكم متـ».", "Gladly. Listen closely: «Gleis Null» – pause – breath – «Bitte nicht»."),
            ], fx={"learn": learn(("Würden Sie bitte …?", "ممكن حضرتك …؟", "Would you please …?"),)}, keep=True),
        ]),
        typ("q_wuerden", 2, I(3, "C"), [
            L("MIRA", "Ich möchte das Original hören, nicht die Kopie. Ich frage Jonas höflich.", "عايزة أسمع الأصل، مش النسخة. هسأل يوناس بأدب.", "I'd like to hear the original, not the copy. I'll ask Jonas politely."),
        ], T("Ergänze: «… Sie mir bitte das Original geben?» (Konjunktiv II von «können»)", "كمّل: «… Sie mir bitte das Original geben?» (Konjunktiv II من «können»)", "Complete: «… Sie mir bitte das Original geben?» (Konjunktiv II of «können»)"),
            ["Könnten", "koennten"],
            T("Richtig: können → könnten. Mit Umlaut und «-ten».", "صح: können ← könnten. بالأوملاوت و«-ten».", "Right: können → könnten. With an umlaut and «-ten»."),
            T("Wie bei «hätten»: Präteritum + Umlaut.", "زي «hätten»: الماضي + أوملاوت.", "Like «hätten»: past tense + umlaut."),
            T("Könn…", "Könn…", "Könn…"),
            T("Konjunktiv II: könnten", "Konjunktiv II: könnten", "Konjunktiv II: könnten"), "konj2_koennen",
            fx={"learn": learn(("könnten", "ممكن (بأدب)", "could"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "«Bitte nicht …» Das ist Mamas Stimme. Ich habe sie jeden Abend am Telefon gehört, als ich klein war.", "«من فضلكم متـ …» ده صوت ماما. كنت باسمعه كل ليلة في التليفون وأنا صغيرة.", "«Bitte nicht …» That's Mum's voice. I heard it every evening on the phone when I was little."),
        ], fx={"rel": {"mira": 1}}),
        shot("waves", 3, I(4, "A"), [
            L("N", "Jonas legt beide Wellen übereinander: die Durchsage und eine alte Ansage von Eva aus dem Katalog.", "يوناس بيحط الموجتين فوق بعض: النداء ونداء قديم لإيفا من الكتالوج.", "Jonas lays both waves on top of each other: the announcement and an old announcement by Eva from the catalogue."),
        ], hot=spot("screen", 34, 32, 26, 30, T("Die Wellen", "الموجات", "The waves"), I(4, "C"), [
            L("N", "Der blaue Teil passt zu nichts im Katalog. Der orange Teil passt genau zu Eva – Atem, Tempo, Höhe.", "الجزء الأزرق مش راكب على أي حاجة في الكتالوج. الجزء البرتقاني راكب بالظبط على إيفا – النفَس، والسرعة، والطبقة.", "The blue part matches nothing in the catalogue. The orange part matches Eva exactly – breath, pace, pitch."),
        ], fx={"clues": ["orange_is_eva"]})),
        quiz("q_deshalb", 3, I(4, "B"), [
            L("JONAS", "Der erste Teil ist die Maschine. Hartwig. Deshalb gibt es auch keinen Namen im Dienstplan – nur «Hartwig». Trotzdem hat deine Mutter danach gesprochen.", "الجزء الأول هو الماكينة. هارتفيج. عشان كده مفيش اسم في جدول الورديات – بس «هارتفيج». ومع ذلك أمك اتكلمت بعدها.", "The first part is the machine. Hartwig. That's why there's no name on the roster – only «Hartwig». Even so, your mother spoke afterwards."),
        ], T("Was bedeutet «trotzdem» hier?", "«trotzdem» معناها إيه هنا؟", "What does «trotzdem» mean here?"), [
            A("despite", "Obwohl die Maschine sprach, sprach Eva auch.", "مع إن الماكينة اتكلمت، إيفا كمان اتكلمت.", "Although the machine spoke, Eva spoke too.", True, T("Richtig: «trotzdem» = obwohl etwas dagegen spricht, passiert es.", "صح: «trotzdem» = مع إن فيه حاجة ضدها، بتحصل.", "Right: «trotzdem» = it happens even though something speaks against it.")),
            A("because", "Weil die Maschine sprach, schwieg Eva.", "عشان الماكينة اتكلمت، إيفا سكتت.", "Because the machine spoke, Eva was silent.", False, T("Eva hat nicht geschwiegen. Und «weil» wäre «deshalb», nicht «trotzdem».", "إيفا ماسكتتش. و«weil» معناها «deshalb»، مش «trotzdem».", "Eva wasn't silent. And «weil» goes with «deshalb», not «trotzdem».")),
            A("later", "Eva sprach erst am nächsten Tag.", "إيفا اتكلمت تاني يوم بس.", "Eva only spoke the next day.", False, T("«danach» heißt hier: Sekunden später, in derselben Aufnahme.", "«danach» هنا معناها: بعدها بثواني، في نفس التسجيل.", "«danach» here means: seconds later, in the same recording.")),
        ], T("deshalb = darum. trotzdem = …?", "deshalb = عشان كده. trotzdem = …؟", "deshalb = therefore. trotzdem = …?"),
            T("deshalb ↔ trotzdem", "عشان كده ↔ ومع ذلك", "deshalb ↔ trotzdem"), "deshalb_trotzdem",
            fx={"check": {"voices": "done"}, "learn": learn(("deshalb", "عشان كده", "therefore"), ("trotzdem", "ومع ذلك", "nevertheless"))}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Die Maschine hat den Zug nach Gleis Null geschickt. Und Mama hat versucht, die Leute zu warnen. Live. Über die Maschine hinweg.", "الماكينة بعتت القطر لرصيف صفر. وماما حاولت تحذّر الناس. على الهوا. فوق صوت الماكينة.", "The machine sent the train to platform zero. And Mum tried to warn the people. Live. Over the machine."),
        ], fx={"confidence": 2}),
        shot("nika", 4, I(5, "A"), [
            L("N", "Die Tür geht auf. Nika kommt herein, nass vom Regen, mit einer Rolle Band in der Tasche.", "الباب بيتفتح. نيكا داخلة، مبلولة من المطر، وفي شنطتها بكرة شريط.", "The door opens. Nika comes in, wet from the rain, with a reel of tape in her bag."),
        ]),
        order("q_list", 4, I(5, "B"), [
            L("NIKA", "Ich war im Ausweisarchiv. Jonas hat mir den Schlüssel gegeben. Drei Leute hatten in jener Nacht Zugang zum Studio.", "كنت في أرشيف الكروت. يوناس اداني المفتاح. تلات أشخاص كان معاهم دخول للستوديو الليلة دي.", "I was in the badge archive. Jonas gave me the key. Three people had access to the studio that night."),
        ], T("Was sagt Nika? Bau den Satz.", "نيكا بتقول إيه؟ ركّب الجملة.", "What does Nika say? Build the sentence."),
            [("access", "Zugang."), ("people", "drei Personen"), ("had", "hatten"), ("night", "In jener Nacht")], ["night", "had", "people", "access"],
            T("Richtig: «In jener Nacht hatten drei Personen Zugang.» Zeit vorne, Verb an zweiter Stelle.", "صح: «In jener Nacht hatten drei Personen Zugang.» الوقت في الأول، والفعل تاني.", "Right: «In jener Nacht hatten drei Personen Zugang.» Time first, verb second."),
            T("Die Zeitangabe ist ein Satzteil. Danach kommt sofort das Verb.", "الوقت جزء من الجملة. بعده الفعل على طول.", "The time phrase is one part. The verb comes right after it."),
            T("In jener Nacht hatten …", "In jener Nacht hatten …", "In jener Nacht hatten …"),
            T("Präteritum hatte/hatten, Verb an Position zwei", "الماضي hatte/hatten، الفعل في المكان التاني", "Simple past hatte/hatten, verb in second position"), "hatten_order",
            fx={"clues": ["three_with_access"], "learn": learn(("Zugang haben", "عنده دخول", "to have access"),)}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Nika legt die Liste hin: drei farbige Zettel, ein Ausweis, ein Schlüsselbund. Drei Namen: Eva Falk. Elias Kern. Und ein Name, der mit Tinte überdeckt ist.", "نيكا بتحط القايمة: تلات ورقات ملوّنة، كارت، وميدالية مفاتيح. تلات أسامي: إيفا فالك. إلياس كيرن. واسم مغطّي بالحبر.", "Nika puts down the list: three coloured notes, a badge, a key ring. Three names: Eva Falk. Elias Kern. And a name covered with ink."),
        ], [
            {"id": "light", "de": "Die Liste gegen das Licht halten", "ar": "أرفع القايمة قدام النور", "en": "Hold the list up to the light", "fx": {"flags": {"c12_light": True}, "clues": ["third_name_av"]}},
            {"id": "elias", "de": "Sofort Elias suchen", "ar": "أدوّر على إلياس فورًا", "en": "Look for Elias at once", "fx": {"flags": {"c12_elias": True}, "stress": 2}},
            {"id": "reel", "de": "Nika nach dem Band fragen", "ar": "أسأل نيكا عن الشريط", "en": "Ask Nika about the tape", "fx": {"flags": {"c12_reel": True}, "rel": {"nika": 1}}},
        ], "reel"),
        shot("end", 4, I(5, "D"), [
            L("N", "Gegen das Licht schimmern zwei Buchstaben durch die Tinte: A. V.", "قدام النور بيبان حرفين من تحت الحبر: A. V.", "Against the light two letters shine through the ink: A. V.", when={"c12_light": True}),
            L("N", "Elias' Werkstatt ist zu. Auf der Tür ein Zettel: «Krank.»", "ورشة إلياس مقفولة. على الباب ورقة: «عيّان.»", "Elias's workshop is closed. A note on the door: «Ill.»", when={"c12_elias": True}),
            L("NIKA", "Das Band? Es lag in einem Umschlag vor meiner Tür. Ohne Absender. Wie deiner, Mira.", "الشريط؟ كان في ظرف قدام بابي. من غير راسل. زي بتاعك يا ميرا.", "The tape? It was in an envelope outside my door. No sender. Like yours, Mira.", when={"c12_reel": True}),
            L("NIKA", "Auf dem Band steht nur eine Zahl. Siebzehn. Wir müssen es hören. Heute noch.", "على الشريط رقم واحد بس. سبعتاشر. لازم نسمعه. النهارده.", "There's only one number on the tape. Seventeen. We have to hear it. Tonight."),
        ], fx={"flags": {"hook_c12": True}, "journal": T("In der Durchsage sprechen zwei: zuerst die Maschine «Hartwig» («Zug siebzehn, Gleis Null»), dann Eva live («Bitte nicht …»). Drei Personen hatten Zugang zum Studio: Eva Falk, Elias Kern und A. V. Nika hat ein Band mit der Nummer 17 bekommen.", "في النداء بيتكلموا اتنين: الأول الماكينة «هارتفيج» («قطر سبعتاشر، رصيف صفر»)، وبعدين إيفا على الهوا («من فضلكم متـ …»). تلات أشخاص كان معاهم دخول للستوديو: إيفا فالك، إلياس كيرن، وA. V. نيكا وصلها شريط رقم 17.", "Two speak in the announcement: first the machine «Hartwig» («Zug siebzehn, Gleis Null»), then Eva live («Bitte nicht …»). Three people had access to the studio: Eva Falk, Elias Kern and A. V. Nika received a tape numbered 17.")}),
    ],
    [("jonas", I(4, "B")), ("nika", I(5, "D")), ("mira", I(3, "D"))],
    [T("Die Wellen ansehen", "تشوف الموجات", "Look at the waves") | {"id": "wave"}, T("Die Stimmen vergleichen", "تقارن الأصوات", "Compare the voices") | {"id": "voices"}],
    [{"id": "lab", "x": 45, "y": 45, **T("Tonlabor", "معمل الصوت", "Audio lab")}, {"id": "badge", "x": 70, "y": 65, **T("Ausweisarchiv", "أرشيف الكروت", "Badge archive")}],
    I(1, "A"), I(2, "C"),
    nxt=T("Das Band", "الشريط", "The Tape"),
)
