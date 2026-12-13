# THE LAST 60 SECONDS – Chapter 6 «Der Plan» (season 2 «Stadt in Gefahr», A2.1)
# Old building plans on the light table: platform zero is drawn under the hall, by pillar 8. On the real pillar a
# fresh metal plate hides the old number. Two plans, two north arrows: the new one was turned. Elias Kern from
# facilities walks them to a gated stair. In the catalogue a card is missing; Nika looks towards a dark door.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 6
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Plan", "الخريطة", "The Plan"),
    T("Zwei Pläne vom Bahnhof – und nur einer sagt die Wahrheit.", "خريطتين للمحطة – وواحدة بس اللي بتقول الحقيقة.", "Two plans of the station – and only one tells the truth."),
    T("links/rechts/unter, Komparativ, Perfekt", "شمال/يمين/تحت، المقارنة، الماضي التام", "left/right/under, comparatives, perfect tense"),
    "A2.1", "22:10",
    [T("Der Lichttisch", "ترابيزة النور", "The light table"), T("Säule acht", "العمود تمانية", "Pillar eight"), T("Zwei Pfeile", "سهمين", "Two arrows"),
     T("Der Gang", "الممر", "The corridor"), T("Die Kartei", "الفهرس", "The card index")],
    [
        shot("table", 0, I(1, "A"), [
            L("N", "Eine Woche später. Zehn nach zehn am Abend. Im Planarchiv liegen die alten Baupläne vom Bahnhof auf einem Lichttisch.", "بعد أسبوع. عشرة وعشرة بالليل. في أرشيف الخرايط، الخرايط القديمة للمحطة على ترابيزة نور.", "A week later. Ten past ten in the evening. In the plan archive the station's old building plans lie on a light table."),
            L("MIRA", "Mamas Stimme hat gesagt: «Wenn du das hörst, dann …». Dann nichts mehr. Ich will wissen, was danach kommt.", "صوت ماما قال: «لو سمعتي ده، يبقى …». وبعدين ولا حاجة. عايزة أعرف إيه اللي بعدها.", "Mum's voice said: «If you're hearing this, then …». Then nothing. I want to know what comes after."),
        ]),
        shot("point", 0, I(1, "B"), [
            L("NIKA", "Schau, hier. Dieser Plan ist von neunzehnhundertneunzig. Hier ist noch ein Gleis eingezeichnet.", "بص هنا. الخريطة دي من سنة ألف تسعمية وتسعين. هنا لسه فيه رصيف مرسوم.", "Look, here. This plan is from 1990. There's still a platform drawn here."),
        ], hot=spot("red", 46, 40, 26, 30, T("Der rote Raum", "الأوضة الحمرا", "The red room"), I(1, "C"), [
            L("N", "Ein Raum ist rot markiert. Daneben eine Treppe nach unten – und ein schmales Gleis ohne Nummer.", "فيه أوضة متعلّمة بالأحمر. جنبها سلم نازل لتحت – ورصيف رفيع من غير رقم.", "One room is marked red. Next to it a staircase going down – and a narrow platform without a number."),
        ], fx={"clues": ["plan_red_room"]})),
        quiz("q_where", 0, I(1, "D"), [
            L("NIKA", "Gleis Null liegt unter der Halle. Links von Säule acht. Siehst du?", "رصيف صفر تحت الصالة. على شمال العمود تمانية. شايف؟", "Platform zero lies under the hall. To the left of pillar eight. See?"),
        ], T("Wo liegt Gleis Null?", "رصيف صفر فين؟", "Where is platform zero?"), [
            A("under", "unter der Halle, links von Säule acht", "تحت الصالة، على شمال العمود تمانية", "under the hall, left of pillar eight", True, T("Richtig: «unter der Halle», «links von Säule acht».", "صح: «تحت الصالة»، «على شمال العمود تمانية».", "Right: «under the hall», «left of pillar eight».")),
            A("over", "über der Halle, rechts von Säule acht", "فوق الصالة، على يمين العمود تمانية", "above the hall, right of pillar eight", False, T("Zwei Fehler: Nika sagt «unter», nicht «über», und «links», nicht «rechts».", "غلطتين: نيكا قالت «تحت» مش «فوق»، و«شمال» مش «يمين».", "Two mistakes: Nika says «unter», not «über», and «links», not «rechts».")),
            A("next", "neben der Halle, vor Säule acht", "جنب الصالة، قدام العمود تمانية", "next to the hall, in front of pillar eight", False, T("«neben» und «vor» hat Nika nicht gesagt. Hör auf «unter» und «links».", "نيكا ماقالتش «جنب» ولا «قدام». ركّز على «تحت» و«شمال».", "Nika didn't say «neben» or «vor». Listen for «unter» and «links».")),
        ], T("Zwei Wörter: wo oben/unten und wo links/rechts.", "كلمتين: فوق/تحت وشمال/يمين.", "Two words: above/below and left/right."),
            T("Ort: unter, über, neben, links von", "المكان: تحت، فوق، جنب، على شمال", "Place: under, over, next to, left of"), "place_words",
            fx={"learn": learn(("unter der Halle", "تحت الصالة", "under the hall"), ("links von …", "على شمال …", "to the left of …"))}),
        explore("pillar8", 1, I(2, "A"), L("N", "Ihr geht in die Halle, zu Säule acht. Der Plan liegt auf dem Boden. Sieh dich um.", "بتروحوا الصالة، للعمود تمانية. الخريطة على الأرض. بص حواليك.", "You go into the hall, to pillar eight. The plan lies on the floor. Look around."), [
            spot("plate", 74, 38, 14, 24, T("Das Schild", "اليافطة", "The plate"), I(2, "C"), [
                L("N", "Unten an der Säule ist eine neue Metallplatte. Darunter sieht man noch den Rand von einem alten Schild.", "تحت على العمود فيه لوح معدن جديد. تحته لسه باين حرف يافطة قديمة.", "At the bottom of the pillar is a new metal plate. Underneath you can still see the edge of an old sign."),
            ], fx={"clues": ["plate_hides_sign"], "check": {"pillar": "done"}, "learn": learn(("neu ↔ alt", "جديد ↔ قديم", "new ↔ old"), ("darunter", "تحتها", "underneath"))}),
            spot("plan", 50, 55, 14, 35, T("Der Plan", "الخريطة", "The plan"), I(2, "B"), [
                L("NIKA", "Auf dem Plan ist hier eine Tür. In echt ist hier nur Wand. Frisch gestrichen.", "في الخريطة هنا فيه باب. في الحقيقة هنا حيطة بس. متدهنة جديد.", "On the plan there's a door here. In reality there's only wall. Freshly painted."),
            ], fx={"clues": ["painted_wall"], "learn": learn(("frisch gestrichen", "متدهن جديد", "freshly painted"),)}),
            spot("mira", 60, 28, 10, 30, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Jemand hat das Gleis nicht vergessen. Jemand hat es versteckt.", "حد مانسيش الرصيف. حد خبّاه.", "Someone didn't forget the platform. Someone hid it."),
            ]),
        ]),
        shot("maps", 2, I(3, "A"), [
            L("N", "Zurück im Planarchiv. Nika legt einen zweiten Plan auf den Lichttisch – einen neueren.", "رجعنا أرشيف الخرايط. نيكا بتحط خريطة تانية على ترابيزة النور – أحدث.", "Back in the plan archive. Nika puts a second plan on the light table – a newer one."),
        ]),
        talk("nikatalk", 2, I(3, "B"), "nika", [
            L("NIKA", "Komisch. Die zwei Pläne passen nicht zusammen. Die Pfeile zeigen in verschiedene Richtungen.", "غريبة. الخريطتين مش راكبين على بعض. الأسهم بتشاور في اتجاهات مختلفة.", "Strange. The two plans don't match. The arrows point in different directions."),
        ], [
            O("which", "Welcher Plan ist richtig?", "أنهي خريطة الصح؟", "Which plan is right?", [
                L("NIKA", "Der alte. Er hat den Stempel vom Bauamt. Der neue hat keinen.", "القديمة. عليها ختم مكتب البناء. الجديدة مفيش عليها.", "The old one. It has the building office's stamp. The new one doesn't."),
            ], fx={"clues": ["old_plan_stamped"], "rel": {"nika": 1}}),
            O("why", "Warum ist der neue Plan anders?", "ليه الخريطة الجديدة مختلفة؟", "Why is the new plan different?", [
                L("NIKA", "Jemand hat ihn gedreht. Dann passt die Treppe nicht mehr. Dann gibt es Gleis Null nicht mehr.", "حد لفّها. فالسلم مبقاش راكب. فرصيف صفر مبقاش موجود.", "Someone turned it. Then the stairs don't fit any more. Then platform zero doesn't exist any more."),
            ], fx={"clues": ["plan_turned"]}),
            O("repeat", "Kannst du das wiederholen?", "ممكن تعيدي الكلام ده؟", "Can you repeat that?", [
                L("NIKA", "Klar. Zwei Pläne. Zwei Pfeile. Sie zeigen nicht in die gleiche Richtung.", "طبعًا. خريطتين. سهمين. مش بيشاوروا لنفس الاتجاه.", "Sure. Two plans. Two arrows. They don't point the same way."),
            ], fx={"learn": learn(("Kannst du das wiederholen?", "ممكن تعيد؟", "Can you repeat that?"),)}, keep=True),
        ]),
        typ("q_older", 2, I(3, "C"), [
            L("NIKA", "Der gelbe Plan ist von neunzehnhundertneunzig. Der weiße ist von zweitausendsechs.", "الخريطة الصفرا من سنة تسعين. البيضا من ألفين وستة.", "The yellow plan is from 1990. The white one is from 2006."),
        ], T("Ergänze: «Der gelbe Plan ist … als der weiße.»", "كمّل: «Der gelbe Plan ist … als der weiße.»", "Complete: «Der gelbe Plan ist … als der weiße.»"),
            ["älter", "aelter"],
            T("Richtig: alt → älter. 1990 ist älter als 2006.", "صح: alt ← älter. 1990 أقدم من 2006.", "Right: alt → älter. 1990 is older than 2006."),
            T("Komparativ von «alt»: Er bekommt einen Umlaut.", "المقارنة من «alt»: بتاخد أوملاوت.", "Comparative of «alt»: it gets an umlaut."),
            T("alt → ält…", "alt ← ält…", "alt → ält…"),
            T("Komparativ: alt → älter, neu → neuer", "المقارنة: alt ← älter، neu ← neuer", "Comparative: alt → älter, neu → neuer"), "comparative",
            fx={"check": {"plans": "done"}, "learn": learn(("älter als", "أقدم من", "older than"), ("neuer als", "أحدث من", "newer than"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Der neue Plan ist um neunzig Grad gedreht. So verschwindet die Treppe. So verschwindet ein ganzes Gleis.", "الخريطة الجديدة ملفوفة تسعين درجة. كده السلم بيختفي. كده رصيف كامل بيختفي.", "The new plan is turned ninety degrees. That's how the stairs disappear. That's how a whole platform disappears."),
        ]),
        shot("corr", 3, I(4, "A"), [
            L("N", "Ein Mann von der Haustechnik bringt euch durch den Versorgungsgang. Grüne Jacke, viele Schlüssel.", "راجل من صيانة المبنى بيعدّيكم من ممر الخدمات. جاكتة خضرا، مفاتيح كتير.", "A man from facilities takes you through the service corridor. Green jacket, lots of keys."),
        ], hot=spot("door", 70, 40, 16, 34, T("Die Tür", "الباب", "The door"), I(4, "C"), [
            L("N", "Eine Stahltür mit altem Schloss. Neben dem Griff klebt ein Stück Plan: eine Treppe nach unten.", "باب صلب بقفل قديم. جنب الأوكرة لازقة حتة خريطة: سلم نازل لتحت.", "A steel door with an old lock. Next to the handle a piece of plan is stuck: a staircase going down."),
        ], fx={"clues": ["gated_stair"]})),
        quiz("q_elias", 3, I(4, "B"), [
            L("ELIAS", "Ich bin Elias. Elias Kern. Ich habe früher hier den Ton gemacht. Heute repariere ich Türen und Lampen.", "أنا إلياس. إلياس كيرن. كنت زمان بظبط الصوت هنا. النهارده بصلّح أبواب ولمبات.", "I'm Elias. Elias Kern. I used to do the sound here. Today I repair doors and lamps."),
            L("ELIAS", "Diese Tür habe ich vor zwanzig Jahren zugemacht. Auf Anweisung.", "الباب ده أنا قفلته من عشرين سنة. بأمر.", "I closed this door twenty years ago. On instructions."),
        ], T("Was hat Elias vor zwanzig Jahren gemacht?", "إلياس عمل إيه من عشرين سنة؟", "What did Elias do twenty years ago?"), [
            A("closed", "Er hat die Tür zugemacht.", "قفل الباب.", "He closed the door.", True, T("Richtig: «Diese Tür habe ich zugemacht.» Perfekt: haben + zugemacht.", "صح: «Diese Tür habe ich zugemacht.» الماضي التام: haben + zugemacht.", "Right: «Diese Tür habe ich zugemacht.» Perfect: haben + zugemacht.")),
            A("repair", "Er hat Lampen repariert.", "صلّح لمبات.", "He repaired lamps.", False, T("Das macht er heute, nicht vor zwanzig Jahren.", "ده بيعمله النهارده، مش من عشرين سنة.", "That's what he does today, not twenty years ago.")),
            A("opened", "Er hat die Tür aufgemacht.", "فتح الباب.", "He opened the door.", False, T("Das Gegenteil. «zumachen» = schließen.", "العكس. «zumachen» يعني يقفل.", "The opposite. «zumachen» = to close.")),
        ], T("Achte auf «vor zwanzig Jahren».", "ركّز على «من عشرين سنة».", "Listen for «twenty years ago»."),
            T("Perfekt: ich habe … gemacht", "الماضي التام: ich habe … gemacht", "Perfect: ich habe … gemacht"), "perfect_haben",
            fx={"flags": {"met_elias": True}, "learn": learn(("Ich habe … zugemacht.", "أنا قفلت …", "I closed …"), ("auf Anweisung", "بأمر", "on instructions"))}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Elias Kern. Der Mann vom Foto. Neben meiner Mutter.", "إلياس كيرن. الراجل اللي في الصورة. جنب أمي.", "Elias Kern. The man in the photo. Next to my mother."),
            L("N", "Elias sagt nichts. Er dreht sich um und geht.", "إلياس مابيقولش حاجة. بيلف ويمشي.", "Elias says nothing. He turns around and leaves."),
        ], fx={"clues": ["elias_closed_door"]}),
        shot("cards", 4, I(5, "A"), [
            L("N", "In der Kartei vom Planarchiv hat jeder Plan eine Karte. Nika sucht die Karte für den alten Plan.", "في فهرس أرشيف الخرايط، كل خريطة ليها كارت. نيكا بتدوّر على كارت الخريطة القديمة.", "In the plan archive's card index every plan has a card. Nika looks for the card for the old plan."),
        ]),
        order("q_found", 4, I(5, "B"), [
            L("NIKA", "Da! Ganz hinten. Mira, komm!", "أهو! في الآخر خالص. ميرا، تعالي!", "There! Right at the back. Mira, come!"),
        ], T("Was ruft Nika? Bau den Satz im Perfekt.", "نيكا بتنادي تقول إيه؟ ركّب الجملة في الماضي التام.", "What does Nika call out? Build the sentence in the perfect tense."),
            [("found", "gefunden!"), ("card", "die Karte"), ("we", "Wir"), ("have", "haben")], ["we", "have", "card", "found"],
            T("Richtig: «Wir haben die Karte gefunden!» haben an Position zwei, das Partizip am Ende.", "صح: «Wir haben die Karte gefunden!» haben في المكان التاني، والتصريف في الآخر.", "Right: «Wir haben die Karte gefunden!» haben in second place, the participle at the end."),
            T("Im Perfekt steht das Partizip («gefunden») ganz am Ende.", "في الماضي التام التصريف («gefunden») بييجي في الآخر خالص.", "In the perfect the participle («gefunden») goes right at the end."),
            T("Beginne mit «Wir haben».", "ابدأ بـ «Wir haben».", "Start with «Wir haben»."),
            T("Perfekt: Partizip am Ende", "الماضي التام: التصريف في الآخر", "Perfect: participle at the end"), "perfect_order",
            fx={"learn": learn(("Wir haben … gefunden.", "لقينا …", "We found …"),)}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Die Karte ist leer. Kein Titel, kein Datum. Nur ein Loch, wo einmal etwas befestigt war. Hinter euch knackt eine Tür.", "الكارت فاضي. مفيش عنوان، مفيش تاريخ. بس خرم، مكان حاجة كانت متتبتة. ورا منكم باب بيطقطق.", "The card is blank. No title, no date. Just a hole where something was once attached. Behind you a door creaks."),
        ], [
            {"id": "copy", "de": "Den alten Plan schnell fotografieren", "ar": "أصوّر الخريطة القديمة بسرعة", "en": "Quickly photograph the old plan", "fx": {"flags": {"c06_copy": True}, "clues": ["plan_copy"]}},
            {"id": "elias", "de": "Elias hinterherlaufen", "ar": "أجري ورا إلياس", "en": "Run after Elias", "fx": {"flags": {"c06_elias": True}, "stress": 2}},
            {"id": "door", "de": "Zur knackenden Tür gehen", "ar": "أروح للباب اللي بيطقطق", "en": "Go to the creaking door", "fx": {"flags": {"c06_door": True}, "rel": {"nika": 1}}},
        ], "copy"),
        shot("end", 4, I(5, "D"), [
            L("N", "Zwölf Fotos. Jeder Strich vom alten Plan ist jetzt auf deinem Handy.", "اتناشر صورة. كل خط في الخريطة القديمة دلوقتي على موبايلك.", "Twelve photos. Every line of the old plan is now on your phone.", when={"c06_copy": True}),
            L("N", "Der Gang ist leer. Elias ist weg. Nur seine Schlüssel klingen irgendwo unten.", "الممر فاضي. إلياس مشي. بس صوت مفاتيحه جاي من تحت في حتة.", "The corridor is empty. Elias is gone. Only his keys jingle somewhere below.", when={"c06_elias": True}),
            L("N", "Die Tür ist nur angelehnt. Dahinter: Dunkelheit, und ein tiefes Brummen.", "الباب مش مقفول خالص. وراه: ضلمة، وزنّة عميقة.", "The door is only ajar. Behind it: darkness, and a deep hum.", when={"c06_door": True}),
            L("NIKA", "Dahinten, Mira. Die Tür ohne Schild. Auf dem alten Plan heißt der Raum: Raum Null.", "هناك ورا يا ميرا. الباب اللي من غير يافطة. في الخريطة القديمة الأوضة دي اسمها: أوضة صفر.", "Back there, Mira. The door without a sign. On the old plan that room is called: Room Zero."),
        ], fx={"flags": {"hook_c06": True}, "journal": T("Auf dem alten Plan liegt Gleis Null unter der Halle, links von Säule acht. Der neue Plan wurde gedreht. Elias Kern hat die Tür zur Treppe vor zwanzig Jahren zugemacht. Hinter einer Tür ohne Schild: Raum Null.", "في الخريطة القديمة رصيف صفر تحت الصالة، على شمال العمود تمانية. الخريطة الجديدة اتلفّت. إلياس كيرن قفل باب السلم من عشرين سنة. ورا باب من غير يافطة: أوضة صفر.", "On the old plan platform zero lies under the hall, left of pillar eight. The new plan was turned. Elias Kern closed the door to the stairs twenty years ago. Behind a door without a sign: Room Zero.")}),
    ],
    [("mira", I(2, "D")), ("nika", I(5, "D")), ("elias", I(4, "B"))],
    [T("Säule acht prüfen", "تشوف العمود تمانية", "Check pillar eight") | {"id": "pillar"}, T("Die Pläne vergleichen", "تقارن الخرايط", "Compare the plans") | {"id": "plans"}],
    [{"id": "archive", "x": 30, "y": 40, **T("Planarchiv", "أرشيف الخرايط", "Plan archive")}, {"id": "pillar8", "x": 60, "y": 55, **T("Säule acht", "العمود تمانية", "Pillar eight")},
     {"id": "corr", "x": 45, "y": 78, **T("Versorgungsgang", "ممر الخدمات", "Service corridor")}],
    I(1, "A"), I(3, "C"),
    nxt=T("Raum Null", "أوضة صفر", "Room Zero"),
)
