# BUILD YOUR GERMAN LIFE – Season 3, Episode 2 "The Trial Shift" (Die Probeschicht)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s03e02/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): premise "Handle a fictional practice shift"; focus "instructions, asking for repetition"; hook "An old
# rota lists a missing volunteer". Canonical mystery: Room 0 is the old community learning room of Haus Morgen; a former
# volunteer sends indirect messages (never shown, revealed in S7). The episode's pictures show Lina working a shift with
# Sofia, so Lina helps out on the same day. Earlier canon kept: the trial day agreed in S03E01 (Saturday 8–14, Tuesday 7–11
# or Thursday 13–17); the course runs Monday to Friday 9–12.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, Sofia's espresso
# instructions, Jonas's and Amira's order, the rush and three ways to handle it (seeded mix-up for the memory route), the
# pay for the trial shift coming with the first wage (seed for S03E03), and the old rota of Room 0 behind the café's
# pinboard: volunteers' first names, and one Thursday line with only a question mark – no name is given.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S03_E02_"
EP = {
    "id": "s03e02", "season": 3, "episode": 2, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Die Probeschicht", "ar": "يوم التجربة", "en": "The Trial Shift"},
    "season_title": {"de": "Arbeit, Geld und Entscheidungen", "ar": "شغل، وفلوس، واختيارات", "en": "Work, Money, and Choices"},
    "premise": {"de": "Deine erste Schicht im Café: zuhören, nachfragen, nichts verwechseln.", "ar": "أول وردية ليك في الكافيه: تسمع، وتسأل تاني، وما تلخبطش حاجة.", "en": "Your first shift at the café: listen, ask again, mix nothing up."},
    "focus": {"de": "Anweisungen, um Wiederholung bitten", "ar": "التعليمات، إنك تطلب حد يعيد الكلام", "en": "instructions, asking for repetition"},
    "next": {"id": "s03e03", "de": "Das Lohn-Rätsel", "ar": "لغز قسيمة المرتب", "en": "The Payslip Puzzle"},
    # used only if the player has no saved life yet (normally the life of S03E01 continues)
    "start": {"day": 27, "block": 0, "money": 32500, "energy": 70, "stress": 30, "confidence": 55, "housing": "shared_room", "employment": "trial",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "rota"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): working from memory in the rush, one order gets mixed up
    "events": [{"id": "order_mixup", "p": 0.5}],
    "items": {
        "badge": {"de": "Namensschild", "ar": "بادج الاسم", "en": "Name badge", "img": A + "PROP_02"},
        "order_pad": {"de": "Bestellblock", "ar": "نوتة الطلبات", "en": "Order pad", "img": A + "PROP_04"},
        "old_rota": {"de": "Alter Plan von Raum 0", "ar": "جدول قديم لأوضة 0", "en": "Old rota of Room 0", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "sofia", "img": A + "CHAR_02", "name": "Sofia Keller", "de": "Deine Chefin heute", "ar": "مديرتك النهارده", "en": "Your boss today"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Hilft heute auch aus", "ar": "بتساعد النهارده هي كمان", "en": "Helping out today too"},
        {"id": "jonas", "img": A + "CHAR_03", "name": "Jonas Richter", "de": "Dein Mitbewohner – heute Gast", "ar": "شريكك في الشقة – النهارده زبون", "en": "Your flatmate – a guest today"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Aus deinem Deutschkurs – heute Gast", "ar": "معاك في الكورس – النهارده زبونة", "en": "From your course – a guest today"},
    ],
    "checklist": [
        {"id": "learn", "de": "Sofias Anweisungen verstehen", "ar": "تفهم تعليمات صوفيا", "en": "Understand Sofia's instructions"},
        {"id": "serve", "de": "Die erste Bestellung servieren", "ar": "تقدّم أول طلب", "en": "Serve the first order"},
        {"id": "rush", "de": "Den Ansturm schaffen", "ar": "تعدّي الزحمة", "en": "Get through the rush"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "counter", "x": 40, "y": 45, "de": "Theke", "ar": "البنك", "en": "Counter"},
        {"id": "kitchen", "x": 65, "y": 35, "de": "Küche", "ar": "المطبخ", "en": "Kitchen"},
        {"id": "terrace", "x": 55, "y": 75, "de": "Terrasse", "ar": "التراس", "en": "Terrace"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S03E02_SC01", "de": "Der erste Arbeitstag", "ar": "أول يوم شغل", "en": "The first working day"},
        {"id": "S03E02_SC02", "de": "Hinter der Theke", "ar": "ورا البنك", "en": "Behind the counter"},
        {"id": "S03E02_SC03", "de": "Noch einmal, bitte", "ar": "تاني لو سمحت", "en": "Once more, please"},
        {"id": "S03E02_SC04", "de": "Der Ansturm", "ar": "الزحمة", "en": "The rush"},
        {"id": "S03E02_SC05", "de": "Ein alter Plan", "ar": "جدول قديم", "en": "An old rota"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "arrive", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Samstag, Viertel vor acht. Die Straße am Fluss ist noch leer. Vor dir geht jemand mit schnellen Schritten: Lina.", "السبت، تمانية إلا ربع. الشارع اللي على النهر لسه فاضي. قدامك حد ماشي بخطوات سريعة: لينا.", "Saturday, quarter to eight. The street by the river is still empty. Someone ahead of you walks quickly: Lina.", when={"trial_sat": True}),
            L("N", "Dienstag, Viertel vor sieben. Es ist noch fast dunkel. Vor dir geht jemand mit schnellen Schritten: Lina.", "التلات، سبعة إلا ربع. لسه الدنيا تقريبًا ضلمة. قدامك حد ماشي بخطوات سريعة: لينا.", "Tuesday, quarter to seven. It's still almost dark. Someone ahead of you walks quickly: Lina.", when={"trial_tue": True}),
            L("N", "Donnerstag, Viertel vor eins. Der Kurs ist gerade vorbei. Vor dir geht jemand mit schnellen Schritten: Lina.", "الخميس، واحدة إلا ربع. الكورس لسه خالص. قدامك حد ماشي بخطوات سريعة: لينا.", "Thursday, quarter to one. The course has just finished. Someone ahead of you walks quickly: Lina.", when={"trial_thu": True}),
            L("LINA", "Überraschung! Sofia hat mich gefragt, ob ich heute auch aushelfe. Wir sind also zwei Neue.", "مفاجأة! صوفيا سألتني لو أقدر أساعد النهارده أنا كمان. يعني إحنا اتنين جداد.", "Surprise! Sofia asked me whether I'd help out today too. So we're two new ones."),
        ], "fx": {"learn": [{"de": "aushelfen", "ar": "يساعد (بشكل مؤقت)", "en": "to help out"}, {"de": "Viertel vor acht", "ar": "تمانية إلا ربع", "en": "quarter to eight"}]}},
        {"id": "door", "scene": 0, "kind": "shot", "img": A + "ENV_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Die grüne Tür ist schon offen. Drinnen brennt Licht. Am Brett hängt der Zettel nicht mehr.", "الباب الأخضر مفتوح خلاص. جوه النور والع. الورقة ما بقتش متعلقة على اللوحة.", "The green door is already open. Inside the light is on. The notice no longer hangs on the board."),
        ], "hot": {"id": "board", "x": 26, "y": 34, "w": 11, "h": 18, "de": "Die Pinnwand", "ar": "لوحة الفلين", "en": "The pinboard",
                   "lines": [L("N", "An der Stelle vom Zettel sind nur noch vier kleine Löcher. Die Stelle ist vergeben – vielleicht an dich.", "مكان الورقة فاضل فيه أربع خروم صغيرة بس. الشغلانة اتاخدت – يمكن ليك إنت.", "Where the notice was, there are only four small holes. The job is taken – maybe by you.")],
                   "fx": {"learn": [{"de": "vergeben", "ar": "اتاخد / محجوز", "en": "taken, filled"}]}},
         "fx": {"learn": [{"de": "offen", "ar": "مفتوح", "en": "open"}]}},
        {"id": "inside", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Guten Morgen, ihr zwei! Kaffee gibt es gleich – aber erst für die Gäste. Kommt, ich zeige euch alles.", "صباح الخير يا اتنين! القهوة جاية حالًا – بس الأول للزباين. تعالوا، هوريكم كل حاجة.", "Good morning, you two! Coffee is coming – but first for the guests. Come, I'll show you everything.", when={"nflag": "trial_thu"}),
            L("SOFIA", "Hallo, ihr zwei! Jetzt kommen gleich die Kuchen-Gäste. Kommt, ich zeige euch alles.", "أهلًا يا اتنين! دلوقتي زباين الكيك جايين. تعالوا، هوريكم كل حاجة.", "Hello, you two! The cake guests are about to come. Come, I'll show you everything.", when={"trial_thu": True}),
        ], "fx": {"learn": [{"de": "gleich", "ar": "حالًا", "en": "in a moment"}]}},
        {"id": "badge", "scene": 0, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Neben deiner Schürze liegt ein Namensschild. Es ist noch leer.", "جنب المريلة بتاعتك فيه بادج اسم. لسه فاضي.", "Next to your apron lies a name badge. It's still blank."),
            L("SOFIA", "Den Namen schreiben wir drauf, wenn du bleibst. Erst mal: Probeschicht.", "هنكتب الاسم عليه لو فضلت معانا. دلوقتي: يوم تجربة الأول.", "We'll write the name on it if you stay. First: trial shift."),
        ], "fx": {"inv": ["+badge"], "learn": [{"de": "das Namensschild, -er", "ar": "بادج الاسم", "en": "name badge"}, {"de": "erst mal", "ar": "الأول / دلوقتي", "en": "first of all"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "kitchen", "scene": 1, "kind": "explore", "img": A + "ENV_03", "amb": "street", "need": 3, "lines": [
            L("SOFIA", "Das ist dein Arbeitsplatz. Schau dir alles an. Fragen sind erlaubt – Fehler auch, am ersten Tag.", "ده مكان شغلك. بص على كل حاجة. الأسئلة مسموحة – والغلط كمان، في أول يوم.", "This is your workplace. Have a look at everything. Questions are allowed – mistakes too, on the first day."),
        ], "spots": [
            {"id": "pass", "x": 23, "y": 28, "w": 36, "h": 52, "de": "Die Durchreiche", "ar": "الشباك اللي بين المطبخ والصالة", "en": "The serving hatch",
             "lines": [L("SOFIA", "Hier kommen die Teller aus der Küche. Wenn die Glocke klingelt, ist das Essen fertig. Dann sofort bringen!", "هنا الأطباق بتطلع من المطبخ. لما الجرس يرن، يبقى الأكل جاهز. ساعتها تودّيه على طول!", "This is where the plates come out of the kitchen. When the bell rings, the food is ready. Then take it straight away!")],
             "fx": {"clues": ["k_pass"], "learn": [{"de": "die Glocke, -n", "ar": "الجرس", "en": "bell"}, {"de": "Bring das bitte sofort!", "ar": "ودّي ده على طول لو سمحت!", "en": "Please take that straight away!"}]}},
            {"id": "machine", "x": 70, "y": 48, "w": 28, "h": 35, "de": "Die Kaffeemaschine", "ar": "مكنة القهوة", "en": "The coffee machine", "insert": A + "PROP_03",
             "lines": [L("SOFIA", "Die Maschine ist mein Baby. Zwei Uhren: links der Druck, rechts die Temperatur. Bitte nichts drehen!", "المكنة دي حبيبتي. فيها ساعتين: الشمال للضغط، واليمين للحرارة. لو سمحت ما تلفّش حاجة!", "The machine is my baby. Two gauges: pressure on the left, temperature on the right. Please don't turn anything!")],
             "fx": {"clues": ["k_machine"], "learn": [{"de": "der Druck", "ar": "الضغط", "en": "pressure"}, {"de": "Bitte nichts drehen!", "ar": "ما تلفّش أي حاجة لو سمحت!", "en": "Please don't turn anything!"}]}},
            {"id": "cups", "x": 52, "y": 76, "w": 24, "h": 16, "de": "Die Tassen", "ar": "الفناجين", "en": "The cups",
             "lines": [L("SOFIA", "Die Tassen stehen oben auf der Maschine. So bleiben sie warm. Kalte Tassen machen kalten Kaffee.", "الفناجين بتتحط فوق المكنة. كده بتفضل سخنة. الفنجان البارد بيعمل قهوة باردة.", "The cups stand on top of the machine. That way they stay warm. Cold cups make cold coffee.")],
             "fx": {"clues": ["k_cups"], "learn": [{"de": "die Tasse, -n", "ar": "الفنجان", "en": "cup"}, {"de": "warm bleiben", "ar": "يفضل سخن", "en": "to stay warm"}]}},
            {"id": "tools", "x": 60, "y": 18, "w": 22, "h": 25, "de": "Die Küchengeräte", "ar": "أدوات المطبخ", "en": "The kitchen tools",
             "lines": [L("N", "Ein Sieb, ein Schöpflöffel, ein Schneebesen. Darunter: frische Geschirrtücher, ordentlich gefaltet.", "مصفاة، ومغرفة، ومضرب بيض. وتحتهم: فوط مطبخ نضيفة، متطبقة كويس.", "A sieve, a ladle, a whisk. Below them: fresh tea towels, neatly folded.")],
             "fx": {"clues": ["k_tools"], "learn": [{"de": "das Geschirrtuch, -¨er", "ar": "فوطة المطبخ", "en": "tea towel"}, {"de": "ordentlich", "ar": "مترتب / منظم", "en": "neat, tidy"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "lesson", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Sofia zeigt Lina die Maschine. Du stehst daneben und hörst zu. Sie spricht schnell.", "صوفيا بتوري لينا المكنة. وإنت واقف جنبهم بتسمع. بتتكلم بسرعة.", "Sofia shows Lina the machine. You stand next to them and listen. She speaks fast."),
        ], "fx": {"learn": [{"de": "zuhören", "ar": "يسمع (بتركيز)", "en": "to listen"}]}},
        {"id": "sofiatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "sofia", "amb": "street", "lines": [
            L("SOFIA", "Also: Siebträger raus, ausklopfen, frischen Kaffee rein, fest andrücken, wieder rein, Knopf drücken – fünfundzwanzig Sekunden. Klar?", "بص: تطلع المصفاية، تخبطها تفضّيها، تحط بن جديد، تكبسه كويس، ترجعها، وتدوس الزرار – خمسة وعشرين ثانية. واضح؟", "So: portafilter out, knock it out, fresh coffee in, press it down firmly, back in, press the button – twenty-five seconds. Clear?"),
        ], "opts": [
            O("repeat", "Kannst du das bitte wiederholen? Langsamer?", "Entschuldigung, kannst du das bitte noch einmal wiederholen – etwas langsamer?",
              "ممكن تعيدي الكلام ده لو سمحتي؟ أبطأ شوية؟", "Could you repeat that, please? Slower?", keep=True,
              reply=[L("SOFIA", "Natürlich. Erstens: Siebträger raus. Zweitens: alten Kaffee ausklopfen. Drittens: neuen Kaffee rein und fest andrücken.", "طبعًا. أولًا: تطلع المصفاية. تانيًا: تخبطها تطلع البن القديم. تالتًا: تحط بن جديد وتكبسه كويس.", "Of course. First: portafilter out. Second: knock out the old coffee. Third: new coffee in and press it down firmly."),
                     L("SOFIA", "Viertens: wieder einspannen. Fünftens: Knopf drücken. Und dann zählen bis fünfundzwanzig.", "رابعًا: ترجعها مكانها. خامسًا: تدوس الزرار. وبعدين تعد لحد خمسة وعشرين.", "Fourth: lock it back in. Fifth: press the button. And then count to twenty-five.")],
              fx={"flags": {"asked_repeat": True}, "confidence": 2,
                  "learn": [{"de": "Kannst du das bitte wiederholen?", "ar": "ممكن تعيد الكلام ده؟", "en": "Can you repeat that, please?"}, {"de": "erstens, zweitens, drittens", "ar": "أولًا، تانيًا، تالتًا", "en": "first, second, third"}]}),
            O("write", "Darf ich mir das aufschreiben?", "Moment – darf ich mir das kurz aufschreiben?",
              "ممكن أكتب الكلام ده؟", "May I write that down?",
              reply=[L("SOFIA", "Gute Idee! Hier, nimm einen Bestellblock. Den brauchst du später sowieso.", "فكرة حلوة! خد، دي نوتة طلبات. هتحتاجها بعدين على أي حال.", "Good idea! Here, take an order pad. You'll need it later anyway.")],
              fx={"rel": {"sofia": 1}, "flags": {"has_notes": True}, "inv": ["+order_pad"], "check": {"learn": "done"},
                  "learn": [{"de": "aufschreiben", "ar": "يكتب (عشان يفتكر)", "en": "to write down"}, {"de": "der Bestellblock, -¨e", "ar": "نوتة الطلبات", "en": "order pad"}]}),
            O("clear", "Alles klar!", "Alles klar, verstanden!",
              "تمام، واضح!", "All clear!",
              reply=[L("SOFIA", "Super. Dann mach gleich den ersten Espresso. Ich schaue zu.", "تمام. يبقى اعمل أول إسبريسو دلوقتي. وأنا هتفرج.", "Great. Then make the first espresso right away. I'll watch.")],
              fx={"flags": {"said_clear": True}, "check": {"learn": "done"},
                  "learn": [{"de": "verstanden", "ar": "فهمت", "en": "understood"}, {"de": "Ich schaue zu.", "ar": "أنا هتفرج.", "en": "I'll watch."}]}),
        ]},
        {"id": "espresso", "scene": 2, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Dein erster Espresso. Raus, ausklopfen, rein, andrücken, einspannen, Knopf. Du zählst leise bis fünfundzwanzig.", "أول إسبريسو ليك. طلّع، خبّط، حط، اكبس، رجّع، الزرار. وبتعد بصوت واطي لحد خمسة وعشرين.", "Your first espresso. Out, knock out, in, press, lock in, button. You count quietly to twenty-five."),
            L("SOFIA", "Perfekt. Du hast nachgefragt – deshalb klappt es.", "مظبوط. إنت سألت تاني – عشان كده ظبطت.", "Perfect. You asked again – that's why it works.", when={"asked_repeat": True}),
            L("SOFIA", "Oh – du hast das Andrücken vergessen. Das Wasser läuft zu schnell. Noch mal, ganz ruhig.", "أوه – نسيت تكبس البن. المية بتنزل بسرعة أوي. تاني، براحة خالص.", "Oh – you forgot to press it down. The water runs too fast. Again, nice and calm.", when={"nflag": "asked_repeat", "said_clear": True}),
            L("SOFIA", "Gut. Mit Notizen geht es leichter, oder?", "كويس. بالملاحظات أسهل، صح؟", "Good. It's easier with notes, isn't it?", when={"nflag": "asked_repeat", "has_notes": True}),
        ], "fx": {"learn": [{"de": "Noch mal!", "ar": "تاني!", "en": "Again!"}, {"de": "andrücken", "ar": "يكبس", "en": "to press down"}]}},
        {"id": "tray", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Zwei Cappuccino für Tisch drei! Ich bringe sie raus. Du übernimmst die nächsten Gäste, okay?", "اتنين كابتشينو لترابيزة تلاتة! أنا هطلعهم. وإنت خد الزباين اللي جايين، ماشي؟", "Two cappuccinos for table three! I'll take them out. You take the next guests, okay?"),
        ], "fx": {"learn": [{"de": "der Tisch, -e", "ar": "الترابيزة", "en": "table"}, {"de": "übernehmen", "ar": "ياخد (مسؤولية حاجة)", "en": "to take over"}]}},
        {"id": "guests", "scene": 2, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Die Tür geht auf. Jonas und Amira! Sie setzen sich ans Fenster und grinsen.", "الباب بيتفتح. يوناس وأميرة! بيقعدوا جنب الشباك وبيضحكوا.", "The door opens. Jonas and Amira! They sit down by the window and grin."),
        ], "fx": {"learn": [{"de": "sich setzen", "ar": "يقعد", "en": "to sit down"}]}},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Hallo! Wir möchten bestellen. Für mich einen Cappuccino mit Hafermilch, und für Amira einen Milchkaffee – nein, warte, einen Pfefferminztee. Und zwei Croissants.", "أهلًا! عايزين نطلب. ليا كابتشينو بلبن الشوفان، ولأميرة قهوة باللبن – لا، استنى، شاي نعناع. واتنين كرواسون.", "Hello! We'd like to order. For me a cappuccino with oat milk, and for Amira a milky coffee – no, wait, a peppermint tea. And two croissants."),
        ], "opts": [
            O("check", "Also: ein Cappuccino mit Hafermilch, ein Pfefferminztee, zwei Croissants. Richtig?", "Ich wiederhole: ein Cappuccino mit Hafermilch, ein Pfefferminztee und zwei Croissants. Ist das richtig?",
              "يعني: كابتشينو بلبن الشوفان، وشاي نعناع، واتنين كرواسون. صح؟", "So: a cappuccino with oat milk, a peppermint tea, two croissants. Right?",
              reply=[L("JONAS", "Genau! Wow – wie ein Profi.", "بالظبط! واو – زي المحترفين.", "Exactly! Wow – like a pro."),
                     L("AMIRA", "Und du hast den Tee nicht vergessen. Danke!", "وما نستش الشاي. شكرًا!", "And you didn't forget the tea. Thanks!")],
              fx={"rel": {"jonas": 1, "amira": 1}, "flags": {"order_right": True}, "check": {"serve": "done"},
                  "learn": [{"de": "Ich wiederhole: …", "ar": "هعيد: …", "en": "I'll repeat: …"}, {"de": "Ist das richtig?", "ar": "كده صح؟", "en": "Is that right?"}]}),
            O("go", "Kommt sofort!", "Kommt sofort!",
              "جاي حالًا!", "Coming right up!",
              reply=[L("N", "Du bringst einen Cappuccino, einen Milchkaffee und zwei Croissants.", "بتجيب كابتشينو، وقهوة باللبن، واتنين كرواسون.", "You bring a cappuccino, a milky coffee and two croissants."),
                     L("AMIRA", "Ähm … ich wollte doch einen Tee. Kein Problem – aber nächstes Mal: einfach noch mal fragen!", "إمم … أنا كنت عايزة شاي. مفيش مشكلة – بس المرة الجاية: اسأل تاني وخلاص!", "Um … I wanted a tea, though. No problem – but next time: just ask again!")],
              fx={"stress": 3, "flags": {"order_wrong": True}, "check": {"serve": "done"},
                  "learn": [{"de": "Kommt sofort!", "ar": "جاي حالًا!", "en": "Coming right up!"}, {"de": "Ich wollte doch …", "ar": "أنا كنت عايز …", "en": "But I wanted …"}]}),
        ]},
        {"id": "amira", "scene": 2, "kind": "shot", "img": A + "CHAR_04", "cam": "still", "amb": "street", "lines": [
            L("AMIRA", "Ich gehe gleich zum Kurs. Ich sage der Lehrerin Bescheid und schicke dir danach die Hausaufgaben. Viel Glück!", "أنا رايحة الكورس دلوقتي. هبلّغ المدرّسة وهبعتلك الواجب بعدها. ربنا معاك!", "I'm going to the course now. I'll tell the teacher and send you the homework afterwards. Good luck!", when={"trial_tue": True}),
            L("AMIRA", "Du siehst in der Schürze richtig professionell aus. Wir lassen dich jetzt arbeiten!", "شكلك بالمريلة بروفيشنال خالص. هنسيبك تشتغل دلوقتي!", "You look really professional in the apron. We'll let you work now!", when={"nflag": "trial_tue"}),
        ], "fx_if": [{"when": {"trial_tue": True}, "fx": {"rel": {"amira": 1}, "journal": {"de": "Amira sagt der Lehrerin Bescheid und schickt mir die Hausaufgaben. Gut, dass ich gefragt habe.", "ar": "أميرة هتبلّغ المدرّسة وتبعتلي الواجب. كويس إني سألت.", "en": "Amira will tell the teacher and send me the homework. Good that I asked."}}}],
         "fx": {"learn": [{"de": "Viel Glück!", "ar": "ربنا معاك! / بالتوفيق!", "en": "Good luck!"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "UI_01", "amb": "street", "lines": [
            L("N", "Plötzlich ist das Café voll. Sechs Tische rufen gleichzeitig. Sofia steht an der Maschine, Lina in der Küche.", "فجأة الكافيه اتملى. ست ترابيزات بينادوا في نفس الوقت. صوفيا واقفة عند المكنة، ولينا في المطبخ.", "Suddenly the café is full. Six tables call at the same time. Sofia is at the machine, Lina in the kitchen."),
        ], "opts": [
            {"id": "pad", "img": A + "PROP_04", "de": "Alles auf den Bestellblock schreiben", "ar": "تكتب كل حاجة في النوتة", "en": "Write everything on the order pad",
             "x": {"de": "Langsamer, aber nichts geht verloren. Die Gäste warten ein bisschen.", "ar": "أبطأ، بس مفيش حاجة هتضيع. الزباين هيستنوا شوية.", "en": "Slower, but nothing gets lost. The guests wait a little."},
             "fx": {"time": 1, "energy": -6, "confidence": 3, "flags": {"rush_pad": True}, "inv": ["+order_pad"], "check": {"rush": "done"},
                    "learn": [{"de": "notieren", "ar": "يدوّن / يكتب", "en": "to note down"}]},
             "show": {"energy": "−6", "confidence": "+3"}},
            {"id": "ask", "img": A + "ACT_02", "de": "Sofia um Hilfe bitten", "ar": "تطلب مساعدة من صوفيا", "en": "Ask Sofia for help",
             "x": {"de": "Ehrlich sagen: Das ist zu viel für mich. Sofia teilt die Tische neu auf.", "ar": "تقول بصراحة: ده كتير عليا. صوفيا هتقسم الترابيزات من جديد.", "en": "Say honestly: this is too much for me. Sofia shares out the tables again."},
             "fx": {"stress": -4, "rel": {"sofia": 1}, "flags": {"rush_ask": True}, "check": {"rush": "done"},
                    "learn": [{"de": "Kannst du mir kurz helfen?", "ar": "ممكن تساعديني شوية؟", "en": "Can you help me for a moment?"}]},
             "show": {"stress": "−4"}},
            {"id": "memory", "img": A + "ENV_01", "de": "Alles im Kopf behalten", "ar": "تحفظ كل حاجة في دماغك", "en": "Keep it all in your head",
             "x": {"de": "Schnell und mutig. Wenn alles klappt, bist du der Held. Wenn nicht …", "ar": "سريع وجريء. لو كله ظبط، تبقى البطل. لو لأ …", "en": "Fast and brave. If it all works, you're the hero. If not …"},
             "fx": {"stress": 4, "flags": {"rush_memory": True}, "check": {"rush": "done"},
                    "learn": [{"de": "im Kopf behalten", "ar": "يحفظ في دماغه", "en": "to keep in one's head"}]},
             "show": {"stress": "+4"}},
        ]},
        {"id": "rush", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Tisch für Tisch schreibst du mit. Zwei Gäste schauen auf die Uhr – aber jede Bestellung stimmt.", "ترابيزة ورا ترابيزة بتكتب. اتنين من الزباين بيبصوا في الساعة – بس كل طلب مظبوط.", "Table by table you write it down. Two guests look at the clock – but every order is right.", when={"rush_pad": True}),
            L("SOFIA", "Danke, dass du es sagst! Du nimmst die Terrasse, ich mache drinnen. Zusammen schaffen wir das.", "شكرًا إنك قلت! إنت خد التراس، وأنا هشتغل جوه. مع بعض هنعديها.", "Thanks for saying so! You take the terrace, I'll do inside. Together we'll manage.", when={"rush_ask": True}),
            L("N", "Du rennst von Tisch zu Tisch. Alles im Kopf. Und dann: Tisch fünf bekommt den Kuchen von Tisch sechs.", "بتجري من ترابيزة لترابيزة. كله في دماغك. وبعدين: ترابيزة خمسة بتاخد الكيكة بتاعة ترابيزة ستة.", "You run from table to table. Everything in your head. And then: table five gets table six's cake.", when={"rush_memory": True, "ev": "order_mixup"}),
            L("N", "Du rennst von Tisch zu Tisch. Alles im Kopf – und alles stimmt. Sofia hebt den Daumen.", "بتجري من ترابيزة لترابيزة. كله في دماغك – وكله مظبوط. صوفيا بترفع صباعها.", "You run from table to table. Everything in your head – and everything is right. Sofia gives a thumbs up.", when={"rush_memory": True, "nev": "order_mixup"}),
        ], "fx_if": [
            {"when": {"rush_memory": True, "ev": "order_mixup"}, "fx": {"stress": 4, "confidence": -3, "flags": {"mixup": True},
                                                                       "journal": {"de": "Im Ansturm alles im Kopf behalten – und zwei Bestellungen verwechselt. Nächstes Mal: aufschreiben oder nachfragen.", "ar": "حاولت أحفظ كل حاجة في الزحمة – ولخبطت طلبين. المرة الجاية: أكتب أو أسأل تاني.", "en": "Tried to keep everything in my head during the rush – and mixed up two orders. Next time: write it down or ask again."}}},
            {"when": {"rush_memory": True, "nev": "order_mixup"}, "fx": {"confidence": 4}},
        ], "fx": {"learn": [{"de": "verwechseln", "ar": "يلخبط بين حاجتين", "en": "to mix up"}, {"de": "Das stimmt.", "ar": "ده مظبوط.", "en": "That's right."}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "closing", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "still", "amb": "street", "lines": [
            L("N", "Schichtende. Die Stühle stehen auf den Tischen, die Maschine ist sauber. Deine Füße tun weh.", "آخر الوردية. الكراسي فوق الترابيزات، والمكنة نضيفة. رجليك بتوجعك.", "End of the shift. The chairs are on the tables, the machine is clean. Your feet hurt."),
            L("SOFIA", "Du hast gut gearbeitet. Wenn du willst, kannst du bleiben – jeden Samstag. Die Probeschicht bezahle ich dir mit dem ersten Lohn.", "اشتغلت كويس. لو حابب، تقدر تفضل – كل سبت. يوم التجربة هدفعهولك مع أول مرتب.", "You worked well. If you like, you can stay – every Saturday. I'll pay you for the trial shift with your first wage."),
            L("SOFIA", "Und der Kuchen für Tisch sechs? Passiert. Wichtig ist, dass du daraus lernst.", "والكيكة بتاعة ترابيزة ستة؟ بتحصل. المهم إنك تتعلم منها.", "And the cake for table six? It happens. What matters is that you learn from it.", when={"mixup": True}),
        ], "fx": {"employment": "aushilfe", "money": 600, "energy": -10, "flags": {"hired_cafe": True, "trial_paid_later": True},
                  "learn": [{"de": "das Schichtende", "ar": "آخر الوردية", "en": "end of the shift"}, {"de": "der Lohn, -¨e", "ar": "المرتب / الأجر", "en": "wage"}, {"de": "das Trinkgeld", "ar": "البقشيش", "en": "tip"}],
                  "journal": {"de": "Probeschicht geschafft! Sofia will mich jeden Samstag. Die Probeschicht kommt mit dem ersten Lohn. Trinkgeld heute: 6 Taler.", "ar": "عدّيت يوم التجربة! صوفيا عايزاني كل سبت. يوم التجربة هيتدفع مع أول مرتب. بقشيش النهارده: 6 تالر.", "en": "Trial shift done! Sofia wants me every Saturday. The trial shift will be paid with the first wage. Tips today: 6 taler."}}},
        {"id": "oldrota", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("N", "Lina nimmt die alten Zettel von der Pinnwand im Flur. Unter dem Flohmarkt-Plakat hängt noch ein Blatt – vergilbt, mit Reißzwecken.", "لينا بتشيل الورق القديم من لوحة الفلين اللي في الطرقة. تحت إعلان السوق المستعمل فيه ورقة كمان – صفرا، ومتثبتة بدبابيس.", "Lina takes the old notes off the pinboard in the hallway. Under the flea-market poster there's another sheet – yellowed, held with drawing pins."),
            L("LINA", "Schau mal. Das ist kein Plan vom Café. Oben steht: Raum null – Lernhilfe.", "بص. ده مش جدول الكافيه. فوق مكتوب: أوضة صفر – مساعدة في المذاكرة.", "Look. That's not a café rota. At the top it says: Room 0 – learning help."),
        ], "fx": {"learn": [{"de": "vergilbt", "ar": "مصفر (من القدم)", "en": "yellowed"}, {"de": "die Lernhilfe", "ar": "المساعدة في المذاكرة", "en": "learning help, tutoring"}]}},
        {"id": "rotasheet", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Montag bis Freitag, jeden Abend eine Zeile. In jeder Zeile ein Vorname, mit verschiedenen Stiften geschrieben.", "من الاتنين للجمعة، كل ليلة سطر. وفي كل سطر اسم، مكتوب بأقلام مختلفة.", "Monday to Friday, one line every evening. In each line a first name, written with different pens."),
            L("N", "Nur in der Donnerstag-Zeile steht kein Name. Nur ein Fragezeichen. Und daneben, mit Bleistift: Wer übernimmt?", "بس سطر الخميس مفيهوش اسم. علامة استفهام بس. وجنبها، بالرصاص: مين هياخدها؟", "Only the Thursday line has no name. Just a question mark. And next to it, in pencil: Who will take over?"),
            L("SOFIA", "Den Zettel hat vor vielen Jahren jemand hier aufgehängt. Ich habe ihn nie abgenommen. Ich weiß gar nicht, warum.", "الورقة دي حد علّقها هنا من سنين كتير. وأنا عمري ما شلتها. مش عارفة ليه.", "Someone put that sheet up here many years ago. I never took it down. I don't even know why."),
        ], "fx": {"inv": ["+old_rota"], "clues": ["rota_missing_volunteer"], "flags": {"hook_s03e02": True},
                  "learn": [{"de": "das Fragezeichen, -", "ar": "علامة الاستفهام", "en": "question mark"}, {"de": "aufhängen / abnehmen", "ar": "يعلّق / يشيل", "en": "to hang up / to take down"}],
                  "journal": {"de": "Ein alter Plan von Raum 0 (Lernhilfe), im Café hinter der Pinnwand: jeden Abend ein Name – nur am Donnerstag ein Fragezeichen. Wer fehlte da?", "ar": "جدول قديم لأوضة 0 (مساعدة في المذاكرة)، في الكافيه ورا لوحة الفلين: كل ليلة اسم – بس الخميس علامة استفهام. مين اللي كان ناقص؟", "en": "An old rota of Room 0 (learning help), in the café behind the pinboard: a name every evening – only a question mark on Thursday. Who was missing?"}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
