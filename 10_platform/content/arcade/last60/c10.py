# THE LAST 60 SECONDS – Chapter 10 «Die rote Mappe» (season 2 «Stadt in Gefahr», A2.1 – season finale)
# Lena Vogt from the building office opens the sealed red folder with them. Two signatures that do not match; three
# stamps where four belong; an empty sleeve where a page was taken out; on the last page an ink blot – initials.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 10
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Die rote Mappe", "الملف الأحمر", "The Red Folder"),
    T("Die Mappe ist versiegelt. Wer sie öffnet, trägt Verantwortung.", "الملف متختّم. اللي يفتحه بيبقى مسؤول.", "The folder is sealed. Whoever opens it takes responsibility."),
    T("dass, Präteritum war/hatte/konnte, wenn", "dass، الماضي war/hatte/konnte، wenn", "dass, simple past war/hatte/konnte, wenn"),
    "A2.1", "08:00",
    [T("Das Bauamt", "مكتب البناء", "The building office"), T("Zwei Unterschriften", "توقيعين", "Two signatures"), T("Drei Stempel", "تلات أختام", "Three stamps"),
     T("Die leere Hülle", "الجراب الفاضي", "The empty sleeve"), T("Die letzte Seite", "آخر صفحة", "The last page")],
    [
        shot("lena", 0, I(1, "A"), [
            L("N", "Acht Uhr morgens. Nach der Nachtschicht. Eine Frau mit dunklem Mantel und rotem Schal wartet schon. Lena Vogt, Bauamt.", "تمانية الصبح. بعد وردية الليل. ست بمعطف غامق وكوفية حمرا مستنية. لينا فوجت، مكتب البناء.", "Eight in the morning. After the night shift. A woman in a dark coat and red scarf is already waiting. Lena Vogt, building office."),
            L("LENA", "Sie haben gestern Nacht angerufen. Dann zeigen Sie mir mal diese Mappe.", "إنتو كلمتوني إمبارح بالليل. طب وروني الملف ده.", "You called last night. Then show me this folder."),
        ], fx={"flags": {"met_lena": True}, "learn": learn(("das Bauamt", "مكتب البناء", "building office"),)}),
        shot("seals", 0, I(1, "B"), [
            L("LENA", "Die Siegel sind echt. Und sie sind ganz. Seit zwanzig Jahren hat niemand diese Mappe geöffnet.", "الأختام حقيقية. وسليمة. من عشرين سنة محدش فتح الملف ده.", "The seals are genuine. And they're intact. Nobody has opened this folder for twenty years."),
        ], hot=spot("seal", 44, 46, 22, 26, T("Die Siegel", "الأختام", "The seals"), I(1, "C"), [
            L("N", "Drei weiße Siegel aus Wachs. Keins ist gebrochen.", "تلات أختام شمع بيضا. ولا واحد مكسور.", "Three white wax seals. None is broken."),
        ], fx={"clues": ["seals_intact"]})),
        quiz("q_when", 0, I(1, "D"), [
            L("LENA", "Ich darf die Mappe nur öffnen, wenn zwei Zeugen dabei sind. Sie sind zwei. Also gut.", "مسموحلي أفتح الملف بس لو فيه شاهدين. إنتو اتنين. يبقى تمام.", "I may only open the folder if two witnesses are present. You are two. All right then."),
        ], T("Wann darf Lena die Mappe öffnen?", "لينا مسموحلها تفتح الملف إمتى؟", "When may Lena open the folder?"), [
            A("two", "wenn zwei Zeugen dabei sind", "لو فيه شاهدين", "if two witnesses are present", True, T("Richtig: «wenn» nennt die Bedingung. Das Verb steht am Ende: «… dabei sind».", "صح: «wenn» بتقول الشرط. الفعل في الآخر: «… dabei sind».", "Right: «wenn» gives the condition. The verb goes last: «… dabei sind».")),
            A("boss", "wenn ihr Chef ja sagt", "لو المدير بتاعها وافق", "if her boss says yes", False, T("Vom Chef sagt Lena nichts.", "لينا ماقالتش حاجة عن المدير.", "Lena says nothing about her boss.")),
            A("night", "nur in der Nacht", "بالليل بس", "only at night", False, T("Es geht nicht um die Uhrzeit, sondern um Zeugen.", "الموضوع مش الساعة، الموضوع الشهود.", "It's not about the time, it's about witnesses.")),
        ], T("Hör auf den Satz mit «wenn».", "ركّز على الجملة اللي فيها «wenn».", "Listen for the sentence with «wenn»."),
            T("wenn: Bedingung, Verb am Ende", "wenn: الشرط، والفعل في الآخر", "wenn: condition, verb at the end"), "wenn",
            fx={"learn": learn(("wenn …", "لو …", "if/when …"), ("der Zeuge, -n", "الشاهد", "witness"))}),
        explore("desk", 1, I(2, "A"), L("N", "Lena bricht die Siegel. In der Mappe: Formulare, Stempel, Unterschriften. Sieh dich um.", "لينا بتكسر الأختام. في الملف: استمارات، أختام، توقيعات. بص حواليك.", "Lena breaks the seals. In the folder: forms, stamps, signatures. Look around."), [
            spot("sigs", 56, 72, 22, 12, T("Die Unterschriften", "التوقيعات", "The signatures"), I(2, "C"), [
                L("N", "Zwei Blätter, zwei Mal derselbe Name. Aber die Unterschriften sehen ganz verschieden aus.", "ورقتين، نفس الاسم مرتين. بس التوقيعين شكلهم مختلف خالص.", "Two sheets, the same name twice. But the signatures look completely different."),
            ], fx={"clues": ["two_signatures"], "check": {"sigs": "done"}, "learn": learn(("verschieden", "مختلف", "different"),)}),
            spot("mira", 54, 14, 14, 56, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Eine Unterschrift ist von meiner Mutter. Die kenne ich. Die andere hat jemand nachgemacht.", "توقيع منهم بتاع أمي. أنا عارفاه. التاني حد قلّده.", "One signature is my mother's. I know it. Someone forged the other one."),
            ], fx={"clues": ["forged_signature"], "learn": learn(("nachmachen", "يقلّد", "to copy, forge"),)}),
            spot("folder", 82, 66, 10, 14, T("Die Mappe", "الملف", "The folder"), I(2, "D"), [
                L("LENA", "Vorsicht. Was wir hier finden, schreibe ich ins Protokoll. Jedes Blatt.", "حاسبوا. أي حاجة نلاقيها هنا هكتبها في المحضر. كل ورقة.", "Careful. Whatever we find here, I'll write in the record. Every sheet."),
            ], fx={"learn": learn(("das Protokoll", "المحضر", "official record"),)}),
        ]),
        shot("stamps", 2, I(3, "A"), [
            L("N", "Auf dem Deckblatt: Platz für vier Stempel. Drei sind da – blau, rot, schwarz. Ein Feld ist leer.", "على الغلاف: مكان لأربع أختام. تلاتة موجودين – أزرق، أحمر، إسود. خانة فاضية.", "On the cover sheet: room for four stamps. Three are there – blue, red, black. One box is empty."),
        ]),
        talk("lenatalk", 2, I(3, "B"), "lena", [
            L("LENA", "Blau ist die Technik, rot die Sicherheit, schwarz das Bauamt. Das vierte Feld ist für die Betriebsleitung.", "الأزرق للصيانة، الأحمر للأمن، الإسود لمكتب البناء. الخانة الرابعة لإدارة التشغيل.", "Blue is technical, red is security, black is the building office. The fourth box is for operations management."),
        ], [
            O("why", "Warum fehlt der vierte Stempel?", "ليه الختم الرابع ناقص؟", "Why is the fourth stamp missing?", [
                L("LENA", "Weil die Betriebsleitung nicht unterschreiben wollte. Oder nicht durfte. Ohne diesen Stempel war der Bericht nie gültig.", "عشان إدارة التشغيل ماكانتش عايزة توقّع. أو ماكانش مسموحلها. من غير الختم ده التقرير عمره ما كان ساري.", "Because operations management didn't want to sign. Or wasn't allowed to. Without that stamp the report was never valid."),
            ], fx={"clues": ["report_never_valid"], "rel": {"lena": 1}}),
            O("who", "Wer war damals die Betriebsleitung?", "مين كان إدارة التشغيل ساعتها؟", "Who was operations management back then?", [
                L("LENA", "Das darf ich Ihnen nicht sagen. Noch nicht. Aber Sie können es selbst herausfinden.", "مش مسموحلي أقولكم. لسه. بس تقدروا تعرفوا بنفسكم.", "I'm not allowed to tell you. Not yet. But you can find out yourselves."),
            ], fx={"rel": {"lena": 1}}),
            O("repeat", "Können Sie das bitte langsamer sagen?", "ممكن تقوليها أبطأ لو سمحتي؟", "Could you say that more slowly, please?", [
                L("LENA", "Natürlich. Blau: Technik. Rot: Sicherheit. Schwarz: Bauamt. Feld vier: Betriebsleitung.", "طبعًا. أزرق: صيانة. أحمر: أمن. إسود: مكتب البناء. خانة أربعة: إدارة التشغيل.", "Of course. Blue: technical. Red: security. Black: building office. Box four: operations management."),
            ], fx={"learn": learn(("Können Sie das langsamer sagen?", "ممكن تقولها أبطأ؟", "Could you say that more slowly?"),)}, keep=True),
        ]),
        typ("q_missing", 2, I(3, "C"), [
            L("LENA", "Vier Felder. Blau, rot, schwarz sind gestempelt.", "أربع خانات. الأزرق والأحمر والإسود متختمين.", "Four boxes. Blue, red, black are stamped."),
        ], T("Wie viele Stempel fehlen? Schreib die Zahl oder das Wort.", "كام ختم ناقص؟ اكتب الرقم أو الكلمة.", "How many stamps are missing? Write the number or the word."),
            ["1", "eins", "einer", "ein Stempel", "einer fehlt"],
            T("Richtig: vier minus drei = eins. Ein Stempel fehlt.", "صح: أربعة ناقص تلاتة = واحد. ختم واحد ناقص.", "Right: four minus three = one. One stamp is missing."),
            T("Zähl die Farben: blau, rot, schwarz. Wie viele Felder gibt es?", "عدّ الألوان: أزرق، أحمر، إسود. فيه كام خانة؟", "Count the colours: blue, red, black. How many boxes are there?"),
            T("4 − 3 = ?", "4 − 3 = ؟", "4 − 3 = ?"),
            T("Zahlen und Rechnen", "الأرقام والحساب", "Numbers and arithmetic"), "numbers",
            fx={"check": {"stamps": "done"}}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Der Bericht, der Mama die Schuld gibt, war nie gültig. Und trotzdem hat sie ihre Arbeit verloren.", "التقرير اللي بيلوم ماما عمره ما كان ساري. ومع كده خسرت شغلها.", "The report that blames Mum was never valid. And still she lost her job."),
        ], fx={"rel": {"mira": 1}}),
        shot("sleeve", 3, I(4, "A"), [
            L("N", "In der Mitte der Mappe steckt eine Klarsichthülle. Sie ist leer.", "في نص الملف فيه جراب شفاف. فاضي.", "In the middle of the folder there's a clear sleeve. It's empty."),
        ], hot=spot("empty", 40, 50, 24, 26, T("Die Hülle", "الجراب", "The sleeve"), I(4, "C"), [
            L("N", "Im Inhaltsverzeichnis steht für diese Hülle: «Seite sieben – Abschrift der Durchsage, 23:41 bis 23:42».", "في الفهرس مكتوب للجراب ده: «صفحة سبعة – نص النداء مكتوب، 23:41 لـ 23:42».", "The table of contents lists for this sleeve: «Page seven – transcript of the announcement, 23:41 to 23:42»."),
        ], fx={"clues": ["page7_transcript"]})),
        quiz("q_page", 3, I(4, "B"), [
            L("LENA", "Ich schreibe ins Protokoll, dass Seite sieben fehlt. Und dass die Siegel ganz waren. Das bedeutet: Die Seite war nie drin.", "هكتب في المحضر إن صفحة سبعة ناقصة. وإن الأختام كانت سليمة. ده معناه: الصفحة عمرها ما كانت جوه.", "I'm writing in the record that page seven is missing. And that the seals were intact. That means: the page was never in it."),
        ], T("Was bedeutet das?", "ده معناه إيه؟", "What does that mean?"), [
            A("before", "Die Seite wurde vor dem Versiegeln herausgenommen.", "الصفحة اتشالت قبل ما الملف يتختم.", "The page was taken out before the folder was sealed.", True, T("Richtig: Die Siegel waren ganz – also fehlte die Seite schon vorher.", "صح: الأختام كانت سليمة – يبقى الصفحة كانت ناقصة من قبلها.", "Right: the seals were intact – so the page was already missing before.")),
            A("today", "Jemand hat die Seite heute Nacht genommen.", "حد خد الصفحة الليلة دي.", "Someone took the page tonight.", False, T("Dann wären die Siegel kaputt. Sie waren ganz.", "كان زمان الأختام مكسورة. بس كانت سليمة.", "Then the seals would be broken. They were intact.")),
            A("lena", "Lena hat die Seite versteckt.", "لينا خبّت الصفحة.", "Lena hid the page.", False, T("Lena schreibt alles ins Protokoll. Dafür gibt es keinen Hinweis.", "لينا بتكتب كل حاجة في المحضر. مفيش أي دليل على كده.", "Lena writes everything in the record. There's no clue for that.")),
        ], T("Denk an die Siegel.", "افتكر الأختام.", "Think of the seals."),
            T("Schlussfolgern: also, das bedeutet", "الاستنتاج: يبقى، ده معناه", "Drawing conclusions: so, that means"), "conclude",
            fx={"learn": learn(("Das bedeutet: …", "ده معناه: …", "That means: …"), ("versiegeln", "يختم بالشمع", "to seal"))}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Die Abschrift von dreiundzwanzig Uhr einundvierzig. Die Minute, die überall fehlt. Jemand hat sie entfernt, bevor die Mappe zu war.", "النص المكتوب بتاع إحداشر وواحد وأربعين. الدقيقة اللي ناقصة في كل حتة. حد شالها قبل ما الملف يتقفل.", "The transcript from 23:41. The minute that's missing everywhere. Someone removed it before the folder was closed."),
        ]),
        shot("corr", 4, I(5, "A"), [
            L("N", "Lena geht telefonieren. Mira bleibt mit der Mappe im Gang. Sie blättert zur letzten Seite.", "لينا بتروح تتكلم في التليفون. ميرا فضلت بالملف في الممر. بتقلب لآخر صفحة.", "Lena goes to make a call. Mira stays in the corridor with the folder. She turns to the last page."),
        ]),
        order("q_know", 4, I(5, "B"), [
            L("MIRA", "Unten auf der letzten Seite. Ein Tintenfleck. Nein – zwei Buchstaben, verschmiert.", "تحت في آخر صفحة. بقعة حبر. لأ – حرفين، متلطّخين.", "At the bottom of the last page. An ink blot. No – two letters, smudged."),
        ], T("Was sagt Mira? Bau den Satz.", "ميرا بتقول إيه؟ ركّب الجملة.", "What does Mira say? Build the sentence."),
            [("important", "wichtig ist."), ("know", "Ich weiß,"), ("this", "das"), ("that", "dass")], ["know", "that", "this", "important"],
            T("Richtig: «Ich weiß, dass das wichtig ist.» dass am Anfang vom Nebensatz, das Verb am Ende.", "صح: «Ich weiß, dass das wichtig ist.» dass في أول الجملة الفرعية، والفعل في الآخر.", "Right: «Ich weiß, dass das wichtig ist.» dass begins the clause, the verb goes last."),
            T("Hauptsatz zuerst, dann «dass», dann der Rest mit dem Verb am Ende.", "الجملة الأساسية الأول، بعدين «dass»، بعدين الباقي والفعل في الآخر.", "Main clause first, then «dass», then the rest with the verb at the end."),
            T("Beginne mit «Ich weiß,».", "ابدأ بـ «Ich weiß,».", "Start with «Ich weiß,»."),
            T("dass-Satz: Satzbau", "جملة dass: ترتيب الكلام", "dass clause: word order"), "dass_order",
            fx={"learn": learn(("Ich weiß, dass …", "أنا عارف إن …", "I know that …"),)}),
        timed("sixty", 4, I(5, "C"), [
            L("N", "Die zwei Buchstaben sind verschmiert, aber man kann sie lesen. Lenas Schritte kommen zurück. Sechzig Sekunden.", "الحرفين متلطّخين، بس ممكن يتقروا. خطوات لينا راجعة. ستين ثانية.", "The two letters are smudged, but you can read them. Lena's footsteps are coming back. Sixty seconds."),
        ], [
            {"id": "photo", "de": "Die Seite fotografieren", "ar": "أصوّر الصفحة", "en": "Photograph the page", "fx": {"flags": {"c10_photo": True}, "clues": ["initials_photo"]}},
            {"id": "secret", "de": "Nichts sagen – erst selbst nachdenken", "ar": "ماقولش حاجة – أفكر لوحدي الأول", "en": "Say nothing – think it through first", "fx": {"flags": {"c10_secret": True}, "stress": 1}},
            {"id": "lena", "de": "Lena die Seite zeigen", "ar": "أوري لينا الصفحة", "en": "Show Lena the page", "fx": {"flags": {"c10_lena": True}, "rel": {"lena": 2}}},
        ], "lena"),
        shot("end", 4, I(5, "D"), [
            L("N", "Das Foto ist im Handy. Lena kommt um die Ecke und sieht euch an. Sie fragt nichts.", "الصورة في الموبايل. لينا بتيجي من الناصية وبتبصلكم. مابتسألش حاجة.", "The photo is on the phone. Lena comes round the corner and looks at you. She asks nothing.", when={"c10_photo": True}),
            L("N", "Mira klappt die Mappe zu. Ihr Gesicht sagt alles.", "ميرا بتقفل الملف. وشها بيقول كل حاجة.", "Mira closes the folder. Her face says everything.", when={"c10_secret": True}),
            L("LENA", "Zeigen Sie mal. … A. V. Ja. Das ist das Kürzel vom Betriebsleiter. Damals wie heute.", "وريني. … A. V. أيوه. ده اختصار مدير التشغيل. زمان والنهارده.", "Show me. … A. V. Yes. That's the operations manager's initials. Then as now.", when={"c10_lena": True}),
            L("MIRA", "A. V. Adrian Voss. Er leitet den Bahnhof bis heute.", "A. V. أدريان فوس. هو لسه مدير المحطة لحد النهارده.", "A. V. Adrian Voss. He still runs the station today."),
        ], fx={"flags": {"hook_c10": True, "season2_done": True}, "journal": T("Lena Vogt vom Bauamt öffnet die rote Mappe. Eine Unterschrift von Eva wurde nachgemacht. Der vierte Stempel – Betriebsleitung – fehlt: Der Bericht war nie gültig. Seite sieben (die Durchsage von 23:41) war nie in der Mappe. Auf der letzten Seite: A. V. – Adrian Voss.", "لينا فوجت من مكتب البناء بتفتح الملف الأحمر. توقيع إيفا اتقلّد. الختم الرابع – إدارة التشغيل – ناقص: التقرير عمره ما كان ساري. صفحة سبعة (نداء 23:41) عمرها ما كانت في الملف. في آخر صفحة: A. V. – أدريان فوس.", "Lena Vogt from the building office opens the red folder. One of Eva's signatures was forged. The fourth stamp – operations management – is missing: the report was never valid. Page seven (the 23:41 announcement) was never in the folder. On the last page: A. V. – Adrian Voss.")}),
    ],
    [("lena", I(1, "D")), ("mira", I(3, "D"))],
    [T("Die Unterschriften prüfen", "تراجع التوقيعات", "Check the signatures") | {"id": "sigs"}, T("Die Stempel zählen", "تعدّ الأختام", "Count the stamps") | {"id": "stamps"}],
    [{"id": "desk", "x": 40, "y": 45, **T("Prüftisch", "ترابيزة المراجعة", "Review desk")}, {"id": "corr", "x": 70, "y": 60, **T("Archivgang", "ممر الأرشيف", "Archive corridor")}],
    I(2, "A"), I(3, "C"),
    nxt=T("Der falsche Name", "الاسم الغلط", "The Wrong Name"),
)
