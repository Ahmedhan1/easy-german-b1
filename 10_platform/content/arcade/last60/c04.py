# THE LAST 60 SECONDS – Chapter 4 «Schlüssel 17» (season 1 «Ankunft», A1.2)
# Jonas opens the old key cabinet in the annex: key 17 is there, worn, its tag blank. An old sign-out slip with the
# initials E. F.; a cabinet with a route plan and a photo of a woman and a young man; Jonas warns them.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 4
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Schlüssel 17", "مفتاح 17", "Key 17"),
    T("Ein alter Schlüssel öffnet einen Schrank voller Fragen.", "مفتاح قديم بيفتح دولاب مليان أسئلة.", "An old key opens a cabinet full of questions."),
    T("im/auf/unter (Ort), Buchstaben, Imperativ", "في/على/تحت (المكان)، الحروف، صيغة الأمر", "in/on/under (place), letters, imperative"),
    "A1.2", "01:05",
    [T("Der Anbau", "الملحق", "The annex"), T("Der Schlüsselkasten", "صندوق المفاتيح", "The key box"), T("Der Zettel", "الورقة", "The slip"),
     T("Der Schrank", "الدولاب", "The cabinet"), T("Die Warnung", "التحذير", "The warning")],
    [
        shot("annex", 0, I(1, "A"), [
            L("N", "Fünf nach eins. Jonas bringt euch in den alten Anbau. Hier war früher die Technik.", "واحدة وخمسة. يوناس بياخدكم للملحق القديم. هنا كانت زمان أوضة الأجهزة.", "Five past one. Jonas takes you into the old annex. The technical rooms used to be here."),
            L("JONAS", "Ihr habt das Blatt gefunden. Gut. Dann zeige ich euch etwas.", "لقيتوا الورقة. كويس. يبقى هوريكم حاجة.", "You found the sheet. Good. Then I'll show you something."),
        ], fx={"rel": {"jonas": 1}}),
        shot("cab", 0, I(1, "B"), [
            L("JONAS", "Dieser Schrank war zwanzig Jahre zu. Nur ich habe den Schlüssel.", "الدولاب ده كان مقفول عشرين سنة. أنا بس معايا المفتاح.", "This cabinet was locked for twenty years. Only I have the key."),
        ], hot=spot("latch", 44, 40, 20, 30, T("Das Schloss", "القفل", "The lock"), I(1, "C"), [
            L("N", "Ein altes Vorhängeschloss. Das Schild darüber ist leer. Jemand hat die Nummer abgekratzt.", "قفل قديم. اليافطة اللي فوقه فاضية. حد كشط الرقم.", "An old padlock. The plate above it is blank. Someone scratched off the number."),
        ], fx={"clues": ["scratched_plate"], "learn": learn(("das Schloss", "القفل", "lock"),)})),
        quiz("q_where", 0, I(1, "D"), [
            L("MIRA", "Und der Schlüssel siebzehn? Wo ist er?", "ومفتاح سبعتاشر؟ هو فين؟", "And key seventeen? Where is it?"),
            L("JONAS", "Im Schrank. Da hängt er seit zwanzig Jahren.", "في الدولاب. متعلّق هناك من عشرين سنة.", "In the cabinet. It's been hanging there for twenty years."),
        ], T("Wo ist der Schlüssel?", "المفتاح فين؟", "Where is the key?"), [
            A("im", "im Schrank", "في الدولاب", "in the cabinet", True, T("Richtig: Jonas sagt «Im Schrank». im = in dem.", "صح: يوناس قال «Im Schrank». im = in dem.", "Right: Jonas says «Im Schrank». im = in dem.")),
            A("auf", "auf dem Schrank", "فوق الدولاب", "on the cabinet", False, T("«auf» = oben drauf. Der Schlüssel hängt innen.", "«auf» يعني فوق. المفتاح متعلّق جوه.", "«auf» = on top. The key hangs inside.")),
            A("unter", "unter dem Schrank", "تحت الدولاب", "under the cabinet", False, T("«unter» = darunter. Hör noch einmal: «Im Schrank».", "«unter» يعني تحت. اسمع تاني: «Im Schrank».", "«unter» = underneath. Listen again: «Im Schrank».")),
        ], T("Innen oder oben?", "جوه ولا فوق؟", "Inside or on top?"),
            T("Ort: im, auf dem, unter dem", "المكان: im، auf dem، unter dem", "Place: im, auf dem, unter dem"), "place_prep",
            fx={"learn": learn(("im Schrank", "في الدولاب", "in the cabinet"), ("auf dem Tisch", "على الترابيزة", "on the table"))}),
        explore("keybox", 1, I(2, "A"), L("N", "Jonas öffnet den Schlüsselkasten. Viele Haken, viele leere Schilder. Sieh dich um.", "يوناس بيفتح صندوق المفاتيح. شناكل كتير، ويافطات فاضية كتير. بص حواليك.", "Jonas opens the key box. Many hooks, many blank tags. Look around."), [
            spot("key", 70, 12, 14, 32, T("Der alte Schlüssel", "المفتاح القديم", "The old key"), I(2, "C"), [
                L("N", "Ein Schlüssel aus Messing, abgenutzt. Der Anhänger ist leer – aber er hängt am Haken siebzehn.", "مفتاح نحاس، متاكل. الميدالية فاضية – بس متعلّقة على الشنكل رقم سبعتاشر.", "A brass key, worn. The tag is blank – but it hangs on hook seventeen."),
            ], fx={"inv": ["+key17"], "clues": ["key17"], "check": {"key": "done"}, "learn": learn(("alt ↔ neu", "قديم ↔ جديد", "old ↔ new"),)}),
            spot("mira", 52, 25, 16, 60, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Er ist schwer. Und warm. Als ob ihn heute schon jemand in der Hand hatte.", "تقيل. ودافي. كأن حد كان ماسكه النهارده.", "It's heavy. And warm. As if someone had it in their hand today."),
            ]),
            spot("jonas", 22, 18, 22, 72, T("Jonas", "يوناس", "Jonas"), I(2, "D"), [
                L("JONAS", "Komisch. Dieser Anhänger hatte früher eine Nummer. Jetzt ist er leer.", "غريبة. الميدالية دي كان عليها رقم زمان. دلوقتي فاضية.", "Strange. This tag used to have a number. Now it's blank."),
            ], fx={"learn": learn(("früher ↔ jetzt", "زمان ↔ دلوقتي", "before ↔ now"),)}),
        ]),
        shot("slip", 2, I(3, "A"), [
            L("N", "Unter dem Haken lag ein alter Zettel. Ihr nehmt ihn mit zum Tisch, unter die Lampe.", "تحت الشنكل كان فيه ورقة قديمة. بتاخدوها للترابيزة، تحت اللمبة.", "Under the hook lay an old slip. You take it to the table, under the lamp."),
        ]),
        talk("miratalk", 2, I(3, "B"), "mira", [
            L("MIRA", "Das ist ein Ausleihzettel. Wer den Schlüssel nimmt, schreibt seinen Namen.", "دي ورقة استلاف. اللي ياخد المفتاح يكتب اسمه.", "That's a sign-out slip. Whoever takes the key writes their name."),
        ], [
            O("read", "Was steht da?", "مكتوب إيه؟", "What does it say?", [
                L("MIRA", "Kein Name. Nur zwei Buchstaben. Und eine Uhrzeit: dreiundzwanzig Uhr einundvierzig.", "مفيش اسم. بس حرفين. وساعة: إحداشر وواحد وأربعين.", "No name. Just two letters. And a time: 23:41."),
            ], fx={"clues": ["slip_2341"], "learn": learn(("Was steht da?", "مكتوب إيه؟", "What does it say?"),)}),
            O("when", "Von wann ist der Zettel?", "الورقة دي من إمتى؟", "When is the slip from?", [
                L("MIRA", "Das Datum ist weg. Nur die Uhrzeit ist noch da: dreiundzwanzig Uhr einundvierzig.", "التاريخ اتشال. الساعة بس اللي لسه موجودة: إحداشر وواحد وأربعين.", "The date is gone. Only the time is still there: 23:41."),
            ], fx={"clues": ["slip_2341"]}),
            O("slow", "Langsamer, bitte.", "أبطأ لو سمحتي.", "Slower, please.", [
                L("MIRA", "Klar. Ausleihzettel. Wer den Schlüssel nimmt. Schreibt den Namen.", "حاضر. ورقة استلاف. اللي ياخد المفتاح. يكتب الاسم.", "Sure. Sign-out slip. Whoever takes the key. Writes the name."),
            ], keep=True),
        ]),
        typ("q_letters", 2, I(3, "C"), [
            L("MIRA", "Die Buchstaben sind schwach. Ich lese sie dir vor: E wie Emil … F wie Friedrich.", "الحروف باهتة. هقرالك: E زي إميل … F زي فريدريش.", "The letters are faint. I'll read them out: E as in Emil … F as in Friedrich."),
        ], T("Schreib die zwei Buchstaben.", "اكتب الحرفين.", "Write the two letters."),
            ["EF", "E.F.", "E. F.", "E F", "E.F"],
            T("Richtig: E. F. – so buchstabiert man am Telefon: E wie Emil, F wie Friedrich.", "صح: E. F. – كده بنتهجّى في التليفون: E زي إميل، F زي فريدريش.", "Right: E. F. – that's how you spell on the phone: E as in Emil, F as in Friedrich."),
            T("Hör noch einmal: E wie Emil … F wie Friedrich.", "اسمع تاني: E زي إميل … F زي فريدريش.", "Listen again: E as in Emil … F as in Friedrich."),
            T("Der erste Buchstabe ist E.", "أول حرف E.", "The first letter is E."),
            T("Buchstabieren: E wie Emil", "التهجّي: E زي إميل", "Spelling: E as in Emil"), "spelling",
            fx={"clues": ["initials_ef"], "check": {"letters": "done"}, "learn": learn(("buchstabieren", "يتهجّى", "to spell"), ("E wie Emil", "E زي إميل", "E as in Emil"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "E. F. … Nein. Das kann nicht sein.", "E. F. … لأ. مش ممكن.", "E. F. … No. That can't be."),
            L("N", "Mira sagt nichts mehr. Sie ist ganz blass.", "ميرا مبقتش تقول حاجة. وشها أصفر خالص.", "Mira says nothing more. She's very pale."),
        ], fx={"flags": {"mira_pale": True}}),
        shot("open", 3, I(4, "A"), [
            L("N", "Der Schlüssel passt. Der Schrank geht auf. Drinnen: Umschläge, ein Plan mit Linien – und ein Foto.", "المفتاح بيركب. الدولاب بيتفتح. جوه: ظروف، خريطة بخطوط – وصورة.", "The key fits. The cabinet opens. Inside: envelopes, a plan with lines – and a photo."),
        ], hot=spot("photo", 46, 40, 22, 30, T("Das Foto", "الصورة", "The photo"), I(4, "C"), [
            L("N", "Eine Frau mit Schal neben einem jungen Mann. Hinter ihnen der Bahnhof. Das Foto ist alt.", "ست بكوفية جنب شاب. وراهم المحطة. الصورة قديمة.", "A woman with a scarf next to a young man. The station behind them. The photo is old."),
        ], fx={"clues": ["old_photo"]}), fx={"learn": learn(("der Umschlag, -¨e", "الظرف", "envelope"),)}),
        quiz("q_who", 3, I(4, "B"), [
            L("JONAS", "Die Frau? Das ist Eva Falk. Sie war früher die Stimme vom Bahnhof. Jede Durchsage kam von ihr.", "الست؟ دي إيفا فالك. كانت زمان صوت المحطة. كل نداء كان منها.", "The woman? That's Eva Falk. She used to be the voice of the station. Every announcement came from her."),
            L("JONAS", "Und der junge Mann ist Elias Kern. Er war Techniker.", "والشاب ده إلياس كيرن. كان فني.", "And the young man is Elias Kern. He was a technician."),
        ], T("Was war Eva Falk von Beruf?", "إيفا فالك كانت شغالة إيه؟", "What was Eva Falk's job?"), [
            A("tech", "Technikerin", "فنية", "technician", False, T("Techniker war Elias, der junge Mann.", "الفني كان إلياس، الشاب.", "The technician was Elias, the young man.")),
            A("voice", "Sprecherin – sie hat die Durchsagen gemacht", "مذيعة – كانت بتعمل النداءات", "announcer – she made the announcements", True, T("Richtig: «Sie war die Stimme vom Bahnhof.»", "صح: «Sie war die Stimme vom Bahnhof.»", "Right: «Sie war die Stimme vom Bahnhof.»")),
            A("driver", "Zugführerin", "سواقة قطر", "train driver", False, T("Von Zügen fahren sagt Jonas nichts. Hör auf «Stimme».", "يوناس ماقالش حاجة عن سواقة القطورات. ركّز على «Stimme».", "Jonas says nothing about driving trains. Listen for «Stimme».")),
        ], T("Was macht eine «Stimme vom Bahnhof»?", "«صوت المحطة» بيعمل إيه؟", "What does «the voice of the station» do?"),
            T("Berufe: Sprecherin, Techniker", "المهن: مذيعة، فني", "Jobs: announcer, technician"), "jobs",
            fx={"flags": {"knows_eva": True}, "learn": learn(("Sie war Sprecherin.", "كانت مذيعة.", "She was an announcer."), ("der Techniker, -", "الفني", "technician"))}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Eva Falk. E. F. …", "إيفا فالك. E. F. …", "Eva Falk. E. F. …"),
            L("N", "Mira steckt das Foto in ihre Jacke. Sie fragt nichts. Du auch nicht.", "ميرا بتحط الصورة في جاكتتها. ماسألتش حاجة. وإنت كمان.", "Mira puts the photo in her jacket. She asks nothing. Neither do you."),
        ]),
        shot("warn", 4, I(5, "A"), [
            L("N", "Im Gang bleibt Jonas stehen. In der Hand hat er einen gefalteten Zettel.", "في الممر يوناس بيقف. في إيده ورقة متطبّقة.", "In the corridor Jonas stops. He's holding a folded note."),
        ]),
        order("q_warn", 4, I(5, "B"), [
            L("JONAS", "Hört zu. Unten im Keller ist es gefährlich. Das Wasser, das Licht, die alten Treppen.", "اسمعوا. تحت في البدروم خطر. الميّه، والنور، والسلالم القديمة.", "Listen. Down in the basement it's dangerous. The water, the light, the old stairs."),
        ], T("Was sagt Jonas zu Mira? Bau den Satz.", "يوناس بيقول لميرا إيه؟ ركّب الجملة.", "What does Jonas tell Mira? Build the sentence."),
            [("allein", "allein"), ("nicht", "nicht"), ("geh", "Geh"), ("unten", "nach unten!")], ["geh", "nicht", "allein", "unten"],
            T("Richtig: «Geh nicht allein nach unten!» – Imperativ: das Verb steht vorne.", "صح: «Geh nicht allein nach unten!» – الأمر: الفعل بييجي الأول.", "Right: «Geh nicht allein nach unten!» – imperative: the verb comes first."),
            T("Ein Imperativ beginnt mit dem Verb.", "صيغة الأمر بتبدأ بالفعل.", "An imperative starts with the verb."),
            T("Das Verb ist «Geh».", "الفعل هو «Geh».", "The verb is «Geh»."),
            T("Imperativ: Geh! Komm! Hör zu!", "الأمر: Geh! Komm! Hör zu!", "Imperative: Geh! Komm! Hör zu!"), "imperative",
            fx={"check": {"warn": "done"}, "learn": learn(("Geh nicht allein!", "ماتروحيش لوحدك!", "Don't go alone!"), ("gefährlich", "خطر", "dangerous"))}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Jonas legt den Zettel auf die Umschläge. Dann geht er telefonieren. Sechzig Sekunden – vielleicht weniger.", "يوناس بيحط الورقة على الظروف. وبعدين بيروح يتكلم في التليفون. ستين ثانية – يمكن أقل.", "Jonas puts the note on the envelopes. Then he goes to make a call. Sixty seconds – maybe less."),
        ], [
            {"id": "read", "de": "Den Zettel schnell lesen", "ar": "أقرا الورقة بسرعة", "en": "Read the note quickly", "fx": {"flags": {"c04_read": True}, "clues": ["note_gleis_null"], "stress": 2}},
            {"id": "mira", "de": "Mira holen – sie soll ihn lesen", "ar": "أنادي ميرا – هي تقراها", "en": "Get Mira – she should read it", "fx": {"flags": {"c04_mira": True}, "rel": {"mira": 1}}},
            {"id": "leave", "de": "Den Zettel liegen lassen", "ar": "أسيب الورقة مكانها", "en": "Leave the note where it is", "fx": {"flags": {"c04_leave": True}, "rel": {"jonas": 1}}},
        ], "leave"),
        shot("end", 4, I(5, "D"), [
            L("N", "Auf dem Zettel steht nur ein Wort, mit der Hand geschrieben: «Gleis Null».", "على الورقة كلمة واحدة بس، مكتوبة بخط الإيد: «رصيف صفر».", "Only one word is on the note, handwritten: «Gleis Null».", when={"c04_read": True}),
            L("MIRA", "Das ist ihre Schrift. Ich kenne diese Schrift. Da steht «Gleis Null».", "ده خطها. أنا عارفة الخط ده. مكتوب «رصيف صفر».", "That's her handwriting. I know this handwriting. It says «Gleis Null».", when={"c04_mira": True}),
            L("N", "Jonas kommt zurück und steckt den Zettel ein. Er sieht dich lange an.", "يوناس بيرجع ويحط الورقة في جيبه. بيبصلك كتير.", "Jonas comes back and pockets the note. He looks at you for a long time.", when={"c04_leave": True}),
            L("JONAS", "Ich sage es nur einmal: Manche Türen hier sind aus gutem Grund zu.", "هقولها مرة واحدة بس: فيه أبواب هنا مقفولة لسبب كويس.", "I'll say it only once: some doors here are locked for a good reason."),
        ], fx={"flags": {"hook_c04": True}, "journal": T("Schlüssel 17 hing im Kasten. Auf dem Ausleihzettel: E. F., 23:41. Im Schrank ein Foto: Eva Falk, früher die Stimme vom Bahnhof, und Elias Kern, Techniker. Jonas warnt uns.", "مفتاح 17 كان في الصندوق. على ورقة الاستلاف: E. F.، 23:41. في الدولاب صورة: إيفا فالك، صوت المحطة زمان، وإلياس كيرن، فني. يوناس بيحذّرنا.", "Key 17 hung in the box. On the sign-out slip: E. F., 23:41. In the cabinet a photo: Eva Falk, once the station's voice, and Elias Kern, technician. Jonas warns us.")}),
    ],
    [("jonas", I(2, "D")), ("mira", I(3, "D")), ("eva", I(4, "C")), ("elias", I(4, "C"))],
    [T("Den Schlüssel finden", "تلاقي المفتاح", "Find the key") | {"id": "key"}, T("Die Buchstaben lesen", "تقرا الحروف", "Read the letters") | {"id": "letters"},
     T("Auf Jonas hören", "تسمع كلام يوناس", "Listen to Jonas") | {"id": "warn"}],
    [{"id": "annex", "x": 35, "y": 40, **T("Anbau", "الملحق", "Annex")}, {"id": "keybox", "x": 62, "y": 35, **T("Schlüsselkasten", "صندوق المفاتيح", "Key box")},
     {"id": "corridor", "x": 50, "y": 72, **T("Archivgang", "ممر الأرشيف", "Archive corridor")}],
    I(5, "A"), I(1, "C"),
    items={"key17": T("Schlüssel 17: Messing, abgenutzt, leerer Anhänger", "مفتاح 17: نحاس، متاكل، ميدالية فاضية", "Key 17: brass, worn, blank tag") | {"img": I(2, "C")}},
    nxt=T("Die Wand", "الحيطة", "The Wall"),
)
