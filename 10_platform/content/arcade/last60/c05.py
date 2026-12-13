# THE LAST 60 SECONDS – Chapter 5 «Die Wand» (season 1 «Ankunft», A1.2 – season finale)
# Mira pins everything to a wall. A form without a signature. An old photo: Eva Falk and Elias Kern at the recorder –
# Mira says it out loud: Eva Falk is her mother. The empty platform. A capsule starts to play by itself.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 5
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die Wand", "الحيطة", "The Wall"),
    T("Alles hängt an einer Wand. Und ein Foto verändert alles.", "كل حاجة متعلّقة على حيطة. وصورة واحدة بتغيّر كل حاجة.", "Everything hangs on a wall. And one photo changes everything."),
    T("Familie, war/hatte, am Telefon", "العيلة، كان/كان عنده، في التليفون", "family, war/hatte, on the phone"),
    "A1.2", "02:30",
    [T("Die Wand", "الحيطة", "The wall"), T("Das Formular", "الاستمارة", "The form"), T("Das Foto", "الصورة", "The photo"),
     T("Gleis Null", "رصيف صفر", "Platform zero"), T("Die Kapsel", "الكبسولة", "The capsule")],
    [
        shot("wall", 0, I(1, "A"), [
            L("N", "Halb drei. Im Archiv hängt Mira alles an eine Wand: Zettel, Fotos, Linien.", "اتنين ونص. في الأرشيف ميرا بتعلّق كل حاجة على حيطة: ورق، صور، خطوط.", "Half past two. In the archive Mira pins everything to a wall: notes, photos, lines."),
        ]),
        shot("pin", 0, I(1, "B"), [
            L("MIRA", "Zug siebzehn. Gleis Null. Schlüssel siebzehn. Sechzig Sekunden. Alles gehört zusammen.", "قطر سبعتاشر. رصيف صفر. مفتاح سبعتاشر. ستين ثانية. كله مع بعض.", "Train seventeen. Platform zero. Key seventeen. Sixty seconds. It all belongs together."),
        ], hot=spot("junction", 40, 30, 26, 34, T("Die Kreuzung", "التقاطع", "The junction"), I(1, "C"), [
            L("N", "Ein roter Faden verbindet die Karten. In der Mitte: ein Zug auf einem Plan – und ein Gleis ohne Nummer.", "خيط أحمر بيربط الكروت. في النص: قطر على خريطة – ورصيف من غير رقم.", "A red thread connects the cards. In the middle: a train on a plan – and a platform without a number."),
        ], fx={"clues": ["red_thread"]})),
        quiz("q_minute", 0, I(1, "D"), [
            L("MIRA", "Test für dich. Auf der Kamera fehlt eine Minute. Welche?", "اختبار ليك. في الكاميرا فيه دقيقة ناقصة. أنهي واحدة؟", "A test for you. One minute is missing on the camera. Which one?"),
        ], T("Welche Minute fehlt auf der Kamera?", "أنهي دقيقة ناقصة في الكاميرا؟", "Which minute is missing on the camera?"), [
            A("2341", "dreiundzwanzig Uhr einundvierzig", "إحداشر وواحد وأربعين", "23:41", True, T("Richtig. Und auf dem Ausleihzettel stand dieselbe Zeit.", "صح. وعلى ورقة الاستلاف كان نفس الوقت.", "Right. And the sign-out slip showed the same time.")),
            A("2358", "dreiundzwanzig Uhr achtundfünfzig", "إحداشر وتمانية وخمسين", "23:58", False, T("Das war die Abfahrt von Zug siebzehn in der Durchsage.", "ده كان ميعاد قيام قطر سبعتاشر في النداء.", "That was train seventeen's departure in the announcement.")),
            A("0042", "null Uhr zweiundvierzig", "اتناشر واتنين وأربعين", "00:42", False, T("Das war der Schnitt auf dem alten Band.", "ده كان القطع في الشريط القديم.", "That was the cut on the old tape.")),
        ], T("Denk an Jonas und die Bilder von Gleis drei.", "افتكر يوناس وصور رصيف تلاتة.", "Think of Jonas and the pictures from platform three."),
            T("Uhrzeiten hören", "سماع المواعيد", "Hearing times"), "times_listen",
            fx={"learn": learn(("dieselbe Zeit", "نفس الوقت", "the same time"),)}),
        explore("table", 1, I(2, "A"), L("N", "Auf dem Arbeitstisch liegen alte Formulare aus dem Schrank. Sieh dich um.", "على ترابيزة الشغل فيه استمارات قديمة من الدولاب. بص حواليك.", "Old forms from the cabinet lie on the worktable. Look around."), [
            spot("form", 58, 44, 18, 14, T("Das Formular", "الاستمارة", "The form"), I(2, "C"), [
                L("N", "Ein Formular: «Änderung am Tonarchiv». Alle Kästchen sind voll. Nur ein Kästchen ist leer: «Unterschrift».", "استمارة: «تعديل في أرشيف الصوت». كل الخانات مليانة. خانة واحدة بس فاضية: «التوقيع».", "A form: «Change to the sound archive». All the boxes are filled. Only one is empty: «Signature»."),
            ], fx={"clues": ["no_signature"], "check": {"form": "done"}, "learn": learn(("das Formular, -e", "الاستمارة", "form"), ("die Unterschrift", "التوقيع", "signature"))}),
            spot("stack", 64, 58, 14, 18, T("Der Stapel", "الكومة", "The stack"), I(2, "B"), [
                L("MIRA", "Jemand hat das Band geändert – ohne Unterschrift. Das ist verboten.", "حد غيّر الشريط – من غير توقيع. ده ممنوع.", "Someone changed the tape – without a signature. That's not allowed."),
            ], fx={"learn": learn(("verboten", "ممنوع", "forbidden"),)}),
            spot("mira", 44, 22, 14, 60, T("Mira", "ميرا", "Mira"), I(2, "D"), [
                L("MIRA", "Warte. Unter dem Formular liegt noch etwas. Ein Foto.", "استنى. تحت الاستمارة فيه حاجة كمان. صورة.", "Wait. There's something else under the form. A photo."),
            ]),
        ]),
        shot("photos", 2, I(3, "A"), [
            L("N", "Mira legt das Foto unter die Lampe. Neben dem Telefon, neben den alten Karten.", "ميرا بتحط الصورة تحت اللمبة. جنب التليفون، جنب الكروت القديمة.", "Mira puts the photo under the lamp. Next to the phone, next to the old cards."),
        ]),
        talk("miratalk", 2, I(3, "B"), "mira", [
            L("N", "Auf dem Foto: Eva Falk und Elias Kern vor einem großen Aufnahmegerät. Mira hält das Foto ganz fest.", "في الصورة: إيفا فالك وإلياس كيرن قدام جهاز تسجيل كبير. ميرا ماسكة الصورة جامد.", "In the photo: Eva Falk and Elias Kern in front of a big recorder. Mira holds the photo very tightly."),
        ], [
            O("know", "Kennst du die Frau?", "إنتي تعرفي الست دي؟", "Do you know the woman?", [
                L("MIRA", "Ja. Ich kenne sie sehr gut.", "أيوه. أنا أعرفها كويس أوي.", "Yes. I know her very well."),
            ], fx={"rel": {"mira": 1}}),
            O("ok", "Alles okay, Mira?", "إنتي كويسة يا ميرا؟", "Are you okay, Mira?", [
                L("MIRA", "Nein. Nicht ganz. Gib mir eine Sekunde.", "لأ. مش أوي. اديني ثانية.", "No. Not really. Give me a second."),
            ], fx={"rel": {"mira": 2}, "learn": learn(("Alles okay?", "كله تمام؟", "Everything okay?"),)}),
            O("slow", "Langsam. Wir haben Zeit.", "براحة. معانا وقت.", "Slowly. We have time.", [
                L("MIRA", "Danke. Das ist lieb.", "شكرًا. ده لطف منك.", "Thanks. That's kind."),
            ], fx={"confidence": 1}, keep=True),
        ]),
        typ("q_mother", 2, I(3, "C"), [
            L("MIRA", "Eva Falk ist nicht nur die alte Stimme vom Bahnhof. Sie ist meine Mutter.", "إيفا فالك مش بس صوت المحطة القديم. دي أمي.", "Eva Falk isn't only the station's old voice. She is my mother."),
        ], T("Mira sagt: «Eva ist meine …» Schreib das Wort.", "ميرا بتقول: «Eva ist meine …» اكتب الكلمة.", "Mira says: «Eva ist meine …» Write the word."),
            ["Mutter", "Mama"],
            T("Richtig: «meine Mutter». Der Vater, die Mutter, die Schwester.", "صح: «meine Mutter». الأب، الأم، الأخت.", "Right: «meine Mutter». Father, mother, sister."),
            T("Hör noch einmal den letzten Satz.", "اسمع آخر جملة تاني.", "Listen to the last sentence again."),
            T("Das Wort beginnt mit M und hat sechs Buchstaben.", "الكلمة بتبدأ بـ M وفيها ست حروف.", "The word starts with M and has six letters."),
            T("Familie: die Mutter, der Vater, die Schwester", "العيلة: الأم، الأب، الأخت", "Family: mother, father, sister"), "family",
            fx={"flags": {"eva_is_mother": True}, "check": {"photo": "done"}, "learn": learn(("die Mutter", "الأم", "mother"), ("die Schwester", "الأخت", "sister"))}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Weiss ist der Name von meinem Vater. Mama hat ihren Namen behalten. Und vor zwanzig Jahren hat sie hier aufgehört. Von einem Tag auf den anderen.", "فايس ده اسم بابا. ماما فضلت باسمها. ومن عشرين سنة سابت الشغل هنا. من يوم وليلة.", "Weiss is my father's name. Mum kept her name. And twenty years ago she stopped working here. From one day to the next."),
        ], fx={"rel": {"mira": 1}}),
        shot("platform", 3, I(4, "A"), [
            L("N", "Mira will an die frische Luft. Ihr steht oben am Geländer. Unten: ein leeres Gleis. Kein Schild, keine Nummer.", "ميرا عايزة تشم هوا. واقفين فوق جنب السور. تحت: رصيف فاضي. مفيش يافطة، مفيش رقم.", "Mira wants some fresh air. You stand at the railing above. Below: an empty platform. No sign, no number."),
        ], hot=spot("edge", 40, 70, 30, 26, T("Die Kante", "الحافة", "The edge"), I(4, "C"), [
            L("N", "An der Kante blinkt ein kleines Gerät. Orange. Ein Sensor – auf einem Gleis, das es nicht gibt.", "على الحافة فيه جهاز صغير بينوّر. برتقاني. حساس – على رصيف مش موجود.", "A small device blinks at the edge. Orange. A sensor – on a platform that doesn't exist."),
        ], fx={"clues": ["sensor_gleis_null"]})),
        quiz("q_was", 3, I(4, "B"), [
            L("MIRA", "Als Kind war ich oft hier. Mama hatte immer Nachtschicht. Ich hatte immer Angst vor diesem Gleis.", "وأنا صغيرة كنت باجي هنا كتير. ماما كانت دايمًا وردية ليل. وأنا كنت دايمًا خايفة من الرصيف ده.", "As a child I was often here. Mum always had the night shift. I was always afraid of this platform."),
        ], T("Welcher Satz ist richtig?", "أنهي جملة صح؟", "Which sentence is right?"), [
            A("war", "Mira war als Kind oft hier.", "ميرا كانت بتيجي هنا كتير وهي صغيرة.", "Mira was often here as a child.", True, T("Richtig: «Als Kind war ich oft hier.» war = Vergangenheit von «ist».", "صح: «Als Kind war ich oft hier.» war = الماضي من «ist».", "Right: «Als Kind war ich oft hier.» war = past of «ist».")),
            A("hat", "Mira hat heute Nachtschicht zum ersten Mal.", "ميرا عندها وردية ليل لأول مرة النهارده.", "Mira has the night shift for the first time today.", False, T("Die Nachtschicht hatte Eva, früher. Mira sagt «Mama hatte …».", "وردية الليل كانت لإيفا زمان. ميرا قالت «Mama hatte …».", "Eva had the night shift, back then. Mira says «Mama hatte …».")),
            A("nie", "Mira war nie am Bahnhof.", "ميرا عمرها ما جت المحطة.", "Mira was never at the station.", False, T("Das Gegenteil: «oft».", "العكس: «oft» يعني كتير.", "The opposite: «oft».")),
        ], T("Achte auf «war» und «hatte».", "ركّز على «war» و«hatte».", "Pay attention to «war» and «hatte»."),
            T("Vergangenheit: war, hatte", "الماضي: war، hatte", "Past: war, hatte"), "war_hatte",
            fx={"learn": learn(("Ich war …", "أنا كنت …", "I was …"), ("Ich hatte …", "كان عندي …", "I had …"))}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Ich glaube, das ist Gleis Null. Es war immer hier. Wir haben es nur nicht gesehen.", "أنا شايفة إن ده رصيف صفر. كان دايمًا هنا. إحنا بس ماكناش شايفينه.", "I think that's platform zero. It was always here. We just didn't see it."),
        ], fx={"clues": ["found_gleis_null"]}),
        shot("dark", 4, I(5, "A"), [
            L("N", "Zurück im Archiv. Das Licht ist aus. Nur ein Gerät leuchtet auf dem Tisch: eine kleine Kapsel neben dem Telefon.", "رجعنا الأرشيف. النور مطفي. جهاز واحد بس منوّر على الترابيزة: كبسولة صغيرة جنب التليفون.", "Back in the archive. The light is off. Only one device glows on the table: a small capsule next to the phone."),
        ]),
        order("q_phone", 4, I(5, "B"), [
            L("N", "Das Telefon klingelt. Mira nimmt ab. Niemand sagt etwas. Nur Rauschen.", "التليفون بيرن. ميرا بترد. محدش بيقول حاجة. بس وشوشة.", "The phone rings. Mira picks up. Nobody says anything. Only static."),
        ], T("Was sagt Mira am Telefon? Bau die Frage.", "ميرا بتقول إيه في التليفون؟ ركّب السؤال.", "What does Mira say on the phone? Build the question."),
            [("da", "da?"), ("wer", "wer"), ("hallo", "Hallo,"), ("spricht", "spricht")], ["hallo", "wer", "spricht", "da"],
            T("Richtig: «Hallo, wer spricht da?» So fragt man am Telefon nach dem Namen.", "صح: «Hallo, wer spricht da?» كده بنسأل في التليفون مين بيتكلم.", "Right: «Hallo, wer spricht da?» That's how you ask who's calling."),
            T("Zuerst «Hallo», dann die W-Frage.", "الأول «Hallo»، وبعدين سؤال W.", "First «Hallo», then the W-question."),
            T("W-Wort, dann Verb: wer spricht …", "كلمة W، وبعدين الفعل: wer spricht …", "W-word, then verb: wer spricht …"),
            T("Am Telefon: Wer spricht da?", "في التليفون: مين معايا؟", "On the phone: Who's speaking?"), "phone",
            fx={"learn": learn(("Wer spricht da?", "مين معايا؟", "Who's speaking?"), ("abnehmen", "يرد (على التليفون)", "to pick up"))}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Das Rauschen kommt nicht aus dem Telefon. Es kommt aus der Kapsel. Ein Licht zählt rückwärts. Sechzig … neunundfünfzig …", "الوشوشة مش جاية من التليفون. جاية من الكبسولة. نور بيعد بالعكس. ستين … تسعة وخمسين …", "The static isn't coming from the phone. It's coming from the capsule. A light counts down. Sixty … fifty-nine …"),
        ], [
            {"id": "take", "de": "Die Kapsel nehmen", "ar": "آخد الكبسولة", "en": "Take the capsule", "fx": {"flags": {"c05_take": True}, "inv": ["+capsule"], "stress": 2}},
            {"id": "jonas", "de": "Jonas anrufen", "ar": "أكلّم يوناس", "en": "Call Jonas", "fx": {"flags": {"c05_jonas": True}, "rel": {"jonas": 1}}},
            {"id": "listen", "de": "Nichts tun und zuhören", "ar": "ماعملش حاجة وأسمع", "en": "Do nothing and listen", "fx": {"flags": {"c05_listen": True}, "clues": ["eva_message"]}},
        ], "listen"),
        shot("end", 4, I(5, "D"), [
            L("N", "Die Kapsel ist warm in deiner Hand. In diesem Moment springt sie an.", "الكبسولة دافية في إيدك. في اللحظة دي بتشتغل.", "The capsule is warm in your hand. At that moment it switches on.", when={"c05_take": True}),
            L("N", "Jonas geht nicht ran. Besetzt. Um halb drei in der Nacht. Dann springt die Kapsel an.", "يوناس مش بيرد. مشغول. الساعة اتنين ونص بالليل. وبعدين الكبسولة بتشتغل.", "Jonas doesn't answer. Busy. At half past two at night. Then the capsule switches on.", when={"c05_jonas": True}),
            L("N", "Ihr bewegt euch nicht. Bei null springt die Kapsel an.", "إنتو مابتتحركوش. عند الصفر الكبسولة بتشتغل.", "You don't move. At zero the capsule switches on.", when={"c05_listen": True}),
            L("EVA", "Mira. Wenn du das hörst, dann …", "ميرا. لو سمعتي ده، يبقى …", "Mira. If you're hearing this, then …"),
            L("MIRA", "Mama?", "ماما؟", "Mum?"),
        ], fx={"flags": {"hook_c05": True, "season1_done": True}, "journal": T("Auf dem Formular fehlt die Unterschrift. Eva Falk ist Miras Mutter. Gleis Null gibt es – unter dem Geländer. Eine Kapsel spielt Evas Stimme: «Mira, wenn du das hörst …»", "التوقيع ناقص في الاستمارة. إيفا فالك أم ميرا. رصيف صفر موجود – تحت السور. كبسولة بتشغّل صوت إيفا: «ميرا، لو سمعتي ده …»", "The form has no signature. Eva Falk is Mira's mother. Platform zero exists – below the railing. A capsule plays Eva's voice: «Mira, if you're hearing this …»")}),
    ],
    [("mira", I(1, "D")), ("eva", I(3, "C"))],
    [T("Das Formular prüfen", "تراجع الاستمارة", "Check the form") | {"id": "form"}, T("Das Foto verstehen", "تفهم الصورة", "Understand the photo") | {"id": "photo"}],
    [{"id": "archive", "x": 35, "y": 45, **T("Archiv", "الأرشيف", "Archive")}, {"id": "rail", "x": 65, "y": 30, **T("Geländer über Gleis Null", "السور فوق رصيف صفر", "Railing above platform zero")}],
    I(4, "A"), I(2, "C"),
    items={"capsule": T("Eine warme Kapsel mit einer Stimme darin", "كبسولة دافية جواها صوت", "A warm capsule with a voice inside") | {"img": I(5, "C")}},
    nxt=T("Der Plan", "الخريطة", "The Plan"),
)
