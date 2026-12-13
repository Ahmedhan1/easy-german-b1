# THE LAST 60 SECONDS – Chapter 29 «Der Vertrag» (season 6 «Die Entscheidung», B2.1)
# Adrian Voss brings Mira an offer from the railway company's board: a post as head of a new safety archive, a plaque
# for Eva, a budget – and a confidentiality clause: no publication of the tape and no names. Adrian is honest that it
# is the board's idea, not his. Lena explains the clause in the hallway; the same day the commission asked the company
# for old recordings of Werner Hagen. Mira pushes the folder back unsigned.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 29
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Vertrag", "العقد", "The Contract"),
    T("Die Bahngesellschaft macht Mira ein Angebot. Eine Stelle, eine Tafel für Eva, Geld. Und eine Klausel auf Seite vier.", "شركة السكة الحديد بتعرض على ميرا عرض. وظيفة، ولوحة لإيفا، وفلوس. وبند في صفحة أربعة.", "The railway company makes Mira an offer. A post, a plaque for Eva, money. And a clause on page four."),
    T("Vertragssprache: Funktionsverbgefüge, sofern, formell ablehnen", "لغة العقود: التعبيرات الثابتة بالأفعال، sofern، الرفض الرسمي", "Contract language: verb-noun phrases, sofern, refusing formally"),
    "B2.1", "15:00",
    [T("Das Angebot", "العرض", "The offer"), T("Die Klauseln", "البنود", "The clauses"), T("Das Budget", "الميزانية", "The budget"),
     T("Im Flur", "في الطرقة", "In the hallway"), T("Die Antwort", "الرد", "The answer")],
    [
        shot("room", 0, I(1, "A"), [
            L("N", "Ein Besprechungsraum der Bahngesellschaft, fünfter Stock. Adrian Voss kommt herein, eine Mappe unter dem Arm. Er setzt sich nicht gleich.", "أوضة اجتماعات في شركة السكة الحديد، الدور الخامس. أدريان فوس داخل، ومعاه ملف تحت دراعه. مابيقعدش على طول.", "A meeting room at the railway company, fifth floor. Adrian Voss comes in, a folder under his arm. He doesn't sit down right away."),
        ]),
        shot("folder", 0, I(1, "B"), [
            L("ADRIAN", "Frau Weiss, ich bin heute nicht als Zeuge hier, sondern als Bote. Der Vorstand hat mich gebeten, Ihnen das zu bringen.", "مدام فايس، أنا النهارده مش هنا كشاهد، أنا هنا كمرسال. مجلس الإدارة طلب مني أجيبلك ده.", "Ms Weiss, today I'm not here as a witness but as a messenger. The board asked me to bring you this."),
        ], hot=spot("closed", 30, 56, 40, 24, T("Die Mappe", "الملف", "The folder"), I(1, "C"), [
            L("N", "Eine graue Mappe, ein teurer Kugelschreiber, ein Glas Wasser. Alles liegt bereit. Auch für eine schnelle Unterschrift.", "ملف رمادي، وقلم غالي، وكوباية مية. كل حاجة جاهزة. حتى لإمضة سريعة.", "A grey folder, an expensive pen, a glass of water. Everything is ready. Including for a quick signature."),
        ], fx={"check": {"offer": "done"}, "learn": learn(("der Vorstand, -¨e", "مجلس الإدارة", "board of directors"),)})),
        quiz("q_fvg", 0, I(1, "D"), [
            L("ADRIAN", "Die Gesellschaft möchte Ihnen ein Angebot unterbreiten und zu den Ereignissen von damals Stellung nehmen.", "الشركة عايزة تقدّملك عرض وتعلّق رسمي على أحداث زمان.", "The company would like to submit an offer to you and take a position on the events of back then."),
        ], T("Was heißt «ein Angebot unterbreiten» in einfacher Sprache?", "«ein Angebot unterbreiten» يعني إيه بلغة بسيطة؟", "What does «ein Angebot unterbreiten» mean in simple language?"), [
            A("offer", "etwas anbieten", "تعرض حاجة", "to offer something", True, T("Richtig: Funktionsverbgefüge – ein Nomen + ein «schwaches» Verb ersetzen ein einfaches Verb: ein Angebot unterbreiten = anbieten, Stellung nehmen = sich äußern.", "صح: تعبير ثابت بفعل – اسم + فعل «ضعيف» بيحلّوا محل فعل بسيط: ein Angebot unterbreiten = anbieten، Stellung nehmen = يعلّق.", "Right: a verb-noun phrase – a noun + a «light» verb replace a simple verb: ein Angebot unterbreiten = anbieten, Stellung nehmen = to comment.")),
            A("refuse", "etwas ablehnen", "ترفض حاجة", "to refuse something", False, T("Im Gegenteil – die Gesellschaft gibt etwas.", "بالعكس – الشركة بتدّي حاجة.", "On the contrary – the company is giving something.")),
            A("sign", "etwas unterschreiben", "تمضي على حاجة", "to sign something", False, T("Unterschreiben soll Mira. Die Gesellschaft bietet an.", "اللي المفروض تمضي هي ميرا. الشركة بتعرض.", "Mira is meant to sign. The company offers.")),
        ], T("Nomen + Verb = ein Verb", "اسم + فعل = فعل واحد", "noun + verb = one verb"),
            T("Funktionsverbgefüge: ein Angebot unterbreiten", "تعبير ثابت: ein Angebot unterbreiten", "Verb-noun phrase: ein Angebot unterbreiten"), "funktionsverb",
            fx={"learn": learn(("Stellung nehmen zu", "يعلّق رسميًا على", "to take a position on"),), "rel": {"adrian": 1}}),
        explore("clauses", 1, I(2, "A"), L("N", "Adrian öffnet die Mappe und dreht sie zu Mira. Sieben Paragrafen. Lies sie.", "أدريان بيفتح الملف ويلفّه ناحية ميرا. سبع بنود. اقراها.", "Adrian opens the folder and turns it towards Mira. Seven sections. Read them."), [
            spot("p1", 26, 50, 26, 24, T("Paragraf 1", "البند 1", "Section 1"), I(2, "B"), [
                L("MIRA", "«Frau Weiss übernimmt die Leitung des neuen Sicherheitsarchivs.» Eine Stelle. Mit Büro. Mit Gehalt.", "«السيدة فايس تتولى إدارة أرشيف الأمان الجديد.» وظيفة. بمكتب. وبمرتب.", "«Ms Weiss takes over the management of the new safety archive.» A post. With an office. With a salary."),
            ], fx={"check": {"clauses": "done"}}),
            spot("p3", 50, 46, 30, 24, T("Paragraf 3", "البند 3", "Section 3"), I(2, "C"), [
                L("MIRA", "«Die Gesellschaft stellt eine Gedenktafel für Frau Eva Falk zur Verfügung.» Eine Tafel. Mit ihrem Namen. Auf Gleis eins.", "«الشركة توفّر لوحة تذكارية للسيدة إيفا فالك.» لوحة. باسمها. على رصيف واحد.", "«The company provides a memorial plaque for Ms Eva Falk.» A plaque. With her name. On platform one."),
            ], fx={"clues": ["plaque_offer"]}),
            spot("p7", 60, 20, 34, 50, T("Paragraf 7", "البند 7", "Section 7"), I(2, "D"), [
                L("MIRA", "«Die Vertragsparteien verpflichten sich zur Verschwiegenheit über alle Inhalte der Akte L sechzig, insbesondere über Tonaufnahmen und die Namen beteiligter Personen.»", "«أطراف العقد يلتزموا بالسرية عن كل محتويات الملف L ستين، خصوصًا التسجيلات الصوتية وأسماء الأشخاص المشتركين.»", "«The parties undertake to keep confidential all contents of file L sixty, in particular sound recordings and the names of the persons involved.»"),
            ], fx={"clues": ["confidentiality_clause"]}),
        ]),
        shot("budget", 2, I(3, "A"), [
            L("N", "Adrian legt ein zweites Blatt auf den Tisch: das Budget. Draußen hinter dem Fenster der Hafen, grau wie die Mappe.", "أدريان بيحط ورقة تانية على الترابيزة: الميزانية. وبرّه ورا الشباك الميناء، رمادي زي الملف.", "Adrian puts a second sheet on the table: the budget. Outside the window the harbour, grey like the folder."),
        ]),
        talk("atalk", 2, I(3, "B"), "adrian", [
            L("ADRIAN", "Ich sage Ihnen ehrlich, was ich weiß. Und was ich nicht weiß. Fragen Sie.", "هقولك بصراحة اللي أعرفه. واللي ماعرفوش. اسألي.", "I'll tell you honestly what I know. And what I don't know. Ask."),
        ], [
            O("who", "Wessen Idee ist dieser Vertrag?", "العقد ده فكرة مين؟", "Whose idea is this contract?", [
                L("ADRIAN", "Die des Vorstands. Nicht meine. Gestern hat die Kommission die Gesellschaft gebeten, alte Aufnahmen von Werner Hagen herauszugeben. Heute gibt es diesen Vertrag.", "فكرة مجلس الإدارة. مش فكرتي. امبارح اللجنة طلبت من الشركة تسلّم تسجيلات قديمة لفيرنر هاجن. والنهارده فيه العقد ده.", "The board's. Not mine. Yesterday the commission asked the company to hand over old recordings of Werner Hagen. Today there's this contract."),
            ], fx={"clues": ["hagen_recordings_requested"], "check": {"budget": "done"}}),
            O("knew", "Wussten Sie damals, was Sie unterschreiben?", "كنت عارف ساعتها إنت بتمضي على إيه؟", "Did you know back then what you were signing?", [
                L("ADRIAN", "Ich habe unterschrieben, was Hagen mir hingelegt hat. Ich war sechsundzwanzig. Ich habe es nicht gelesen. Das ist keine Entschuldigung. Es ist die Wahrheit.", "مضيت على اللي هاجن حطّه قدامي. كان عندي ستة وعشرين سنة. ماقريتوش. ده مش عذر. دي الحقيقة.", "I signed what Hagen put in front of me. I was twenty-six. I didn't read it. That's not an excuse. It's the truth."),
            ], fx={"rel": {"adrian": 1}}),
            O("word", "Was heißt «Verschwiegenheit»?", "يعني إيه «Verschwiegenheit»؟", "What does «Verschwiegenheit» mean?", [
                L("ADRIAN", "Dass man über etwas schweigt. Nicht nur heute. Für immer – so steht es da.", "إنك تسكت عن حاجة. مش النهارده بس. على طول – كده مكتوب.", "That you stay silent about something. Not just today. Forever – that's what it says."),
            ], keep=True),
        ]),
        typ("q_kraft", 2, I(3, "C"), [
            L("ADRIAN", "Letzter Paragraf: «Der Vertrag tritt mit der Unterschrift beider Parteien in Kraft.» Dann fließt das Geld.", "آخر بند: «العقد يسري من تاريخ إمضة الطرفين.» وبعدها الفلوس تتصرف.", "Last section: «The contract comes into force upon signature by both parties.» Then the money flows."),
        ], T("Ergänze: «Der Vertrag tritt mit der Unterschrift in … .»", "كمّل: «Der Vertrag tritt mit der Unterschrift in … .»", "Complete: «Der Vertrag tritt mit der Unterschrift in … .»"),
            ["Kraft"],
            T("Richtig: «in Kraft treten» = gültig werden. Ein typisches Funktionsverbgefüge in Verträgen und Gesetzen.", "صح: «in Kraft treten» = يبقى ساري. تعبير ثابت مشهور في العقود والقوانين.", "Right: «in Kraft treten» = to become valid. A typical verb-noun phrase in contracts and laws."),
            T("Das Nomen bedeutet auch «Stärke».", "الاسم معناه كمان «قوة».", "The noun also means «strength»."),
            T("K _ _ _ _", "K _ _ _ _", "K _ _ _ _"),
            T("in Kraft treten", "in Kraft treten", "in Kraft treten"), "in_kraft_treten",
            fx={"learn": learn(("in Kraft treten", "يبقى ساري", "to come into force"),)}),
        shot("adrian3", 2, I(3, "D"), [
            L("ADRIAN", "Wenn Sie unterschreiben, bekommt Ihre Mutter eine Tafel. Wenn nicht, bekommt sie vielleicht ein Urteil. Ich weiß nicht, was besser ist. Wirklich nicht.", "لو مضيتي، مامتك هتاخد لوحة. لو لأ، يمكن تاخد حكم. أنا مش عارف إيه الأحسن. بجد مش عارف.", "If you sign, your mother gets a plaque. If not, she might get a ruling. I don't know which is better. I really don't."),
        ]),
        shot("hall", 3, I(4, "A"), [
            L("N", "Mira bittet um zehn Minuten. Im Flur wartet Lena, den Mantel noch an. Adrian hat sie nicht gesehen.", "ميرا بتطلب عشر دقايق. في الطرقة لينا مستنية، لسه لابسة البالطو. أدريان ماشافهاش.", "Mira asks for ten minutes. Lena is waiting in the hallway, coat still on. Adrian hasn't seen her."),
        ], hot=spot("ledge", 54, 54, 34, 24, T("Auf der Fensterbank", "على قاعدة الشباك", "On the window ledge"), I(4, "C"), [
            L("N", "Lenas Mappe und ein versiegelter Umschlag der Kommission: die Anfrage an die Gesellschaft, datiert auf gestern. Alle Aufnahmen mit der Stimme von Werner Hagen.", "ملف لينا وظرف مختوم من اللجنة: الطلب للشركة، بتاريخ امبارح. كل التسجيلات اللي فيها صوت فيرنر هاجن.", "Lena's folder and a sealed envelope from the commission: the request to the company, dated yesterday. All recordings with Werner Hagen's voice."),
        ], fx={"check": {"lena": "done"}})),
        quiz("q_sofern", 3, I(4, "B"), [
            L("LENA", "Lies Paragraf sieben genau. «Sofern Frau Weiss unterzeichnet, zieht sie ihre Angaben gegenüber der Kommission zurück.» Das ist der eigentliche Vertrag.", "اقري البند سبعة كويس. «بشرط إن السيدة فايس تمضي، تسحب أقوالها قدام اللجنة.» ده العقد الحقيقي.", "Read section seven carefully. «Provided that Ms Weiss signs, she withdraws her statements to the commission.» That's the real contract."),
        ], T("Was bedeutet «sofern» in Lenas Satz?", "«sofern» في جملة لينا معناها إيه؟", "What does «sofern» mean in Lena's sentence?"), [
            A("if", "unter der Bedingung, dass – also: falls", "بشرط إن – يعني: لو", "on condition that – so: if", True, T("Richtig: «sofern» = falls, unter der Bedingung, dass. Typisch für Verträge. Wer unterschreibt, zieht die Aussage zurück.", "صح: «sofern» = لو، بشرط إن. مشهورة في العقود. اللي يمضي بيسحب أقواله.", "Right: «sofern» = if, on condition that. Typical of contracts. Whoever signs withdraws the statement.")),
            A("although", "obwohl", "مع إن", "although", False, T("«obwohl» ist ein Gegensatz. «sofern» ist eine Bedingung.", "«obwohl» للتناقض. «sofern» للشرط.", "«obwohl» is a contrast. «sofern» is a condition.")),
            A("after", "nachdem", "بعد ما", "after", False, T("«sofern» sagt nichts über die Zeit, sondern über eine Bedingung.", "«sofern» مش بتتكلم عن الوقت، بتتكلم عن شرط.", "«sofern» says nothing about time, but about a condition.")),
        ], T("sofern = falls (formell)", "sofern = لو (رسمي)", "sofern = if (formal)"),
            T("sofern = unter der Bedingung, dass", "sofern = بشرط إن", "sofern = on condition that"), "sofern",
            fx={"clues": ["withdraw_clause"], "rel": {"lena": 1}, "learn": learn(("sofern", "بشرط إن", "provided that"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "In meiner Tasche ist noch der Ausdruck mit Mamas Tonwelle. Sechzig Sekunden. Für eine Tafel soll ich sie wieder still machen.", "في شنطتي لسه الورقة اللي عليها موجة صوت ماما. ستين ثانية. وعشان لوحة عايزيني أسكّتها تاني.", "In my bag is still the printout with Mum's sound wave. Sixty seconds. For a plaque, they want me to silence it again."),
        ]),
        shot("back", 4, I(5, "A"), [
            L("N", "Mira geht zurück in den Raum. Adrian sitzt noch da, die Hände flach auf dem Tisch. Er hat auf sie gewartet.", "ميرا بترجع الأوضة. أدريان لسه قاعد، إيديه مفرودة على الترابيزة. كان مستنيها.", "Mira goes back into the room. Adrian is still sitting there, hands flat on the table. He has waited for her."),
        ]),
        order("q_ablehnen", 4, I(5, "B"), [
            L("MIRA", "Ich will es so sagen, dass es im Protokoll stehen kann.", "عايزة أقولها بطريقة ينفع تتكتب في المحضر.", "I want to say it in a way that can go in the minutes."),
        ], T("Bau die formelle Ablehnung: «Ich sehe mich nicht in der Lage, den Vertrag zu unterzeichnen.»", "ركّب الرفض الرسمي: «Ich sehe mich nicht in der Lage, den Vertrag zu unterzeichnen.»", "Build the formal refusal: «I am not in a position to sign the contract.»"),
            [("sign", "zu unterzeichnen."), ("contract", "den Vertrag"), ("ich", "Ich sehe mich"), ("lage", "nicht in der Lage,")], ["ich", "lage", "contract", "sign"],
            T("Richtig: «Ich sehe mich nicht in der Lage, den Vertrag zu unterzeichnen.» Höflich, aber eindeutig: nein.", "صح: «Ich sehe mich nicht in der Lage, den Vertrag zu unterzeichnen.» مؤدبة، بس واضحة: لأ.", "Right: «Ich sehe mich nicht in der Lage, den Vertrag zu unterzeichnen.» Polite, but clear: no."),
            T("«zu» + Infinitiv steht ganz am Ende.", "«zu» + المصدر في الآخر خالص.", "«zu» + infinitive goes right at the end."),
            T("Ich sehe mich nicht in der Lage, … zu …", "Ich sehe mich nicht in der Lage, … zu …", "Ich sehe mich nicht in der Lage, … zu …"),
            T("formell ablehnen", "الرفض الرسمي", "Refusing formally"), "formell_ablehnen"),
        timed("folder2", 4, I(5, "C"), [
            L("ADRIAN", "Und die Mappe? Ich muss dem Vorstand etwas zurückbringen.", "والملف؟ لازم أرجّع حاجة لمجلس الإدارة.", "And the folder? I have to take something back to the board."),
        ], [
            {"id": "comm", "de": "Die Mappe geht als Beweis zur Kommission", "ar": "الملف يروح للجنة كدليل", "en": "The folder goes to the commission as evidence", "fx": {"flags": {"c29_comm": True}, "rel": {"lena": 1}, "stress": 1}},
            {"id": "return", "de": "Die Mappe geht ohne Unterschrift zurück", "ar": "الملف يفضل مع أدريان من غير ما يتمضي", "en": "The folder stays with Adrian, unsigned", "fx": {"flags": {"c29_return": True}, "rel": {"adrian": 1}}},
            {"id": "witness", "de": "Adrian soll selbst aussagen – über diesen Vertrag", "ar": "أدريان يشهد بنفسه – عن العقد ده", "en": "Adrian should testify himself – about this contract", "fx": {"flags": {"c29_witness": True}, "confidence": 1}},
        ], "return"),
        shot("end", 4, I(5, "D"), [
            L("ADRIAN", "Gut. Dann soll die Kommission sehen, was man Ihnen angeboten hat. Ich werde bestätigen, dass ich ihn gebracht habe.", "ماشي. يبقى خلّي اللجنة تشوف إيه اللي اتعرض عليكي. وأنا هأكّد إني أنا اللي جبته.", "Fine. Then let the commission see what you were offered. I'll confirm that I brought it.", when={"c29_comm": True}),
            L("ADRIAN", "Ich bringe ihn zurück. Ohne Unterschrift. Das ist auch eine Antwort.", "هرجّعه. من غير ولا إمضة. وده كمان رد.", "I'll take it back. Unsigned by anyone. That is an answer too.", when={"c29_return": True}),
            L("ADRIAN", "Sie haben recht. Wer einen Vertrag bringt, muss auch erklären, warum. Nächste Woche, vor der Kommission.", "عندك حق. اللي يجيب عقد لازم يشرح ليه. الأسبوع الجاي، قدام اللجنة.", "You're right. Whoever brings a contract must also explain why. Next week, before the commission.", when={"c29_witness": True}),
            L("N", "Mira schiebt die Mappe zurück über den Tisch. Der Kugelschreiber liegt noch genau da, wo er lag. Adrian sieht ihr nach, bis die Tür zu ist.", "ميرا بتزق الملف تاني على الترابيزة. والقلم لسه في نفس مكانه بالظبط. وأدريان بيبصلها لحد ما الباب يتقفل.", "Mira pushes the folder back across the table. The pen is still exactly where it was. Adrian watches her until the door closes."),
            L("ADRIAN", "Sechsundzwanzig war ich. Und habe nicht gelesen. Sie lesen alles. Gut so.", "كان عندي ستة وعشرين. وماقريتش. إنتي بتقري كل حاجة. كويس كده.", "I was twenty-six. And didn't read. You read everything. Good."),
        ], fx={"flags": {"hook_c29": True}, "check": {"refuse": "done"}, "journal": T("Der Vorstand der Bahngesellschaft hat Mira über Adrian einen Vertrag angeboten: Leitung eines Sicherheitsarchivs, eine Gedenktafel für Eva, ein Budget – und eine Verschwiegenheitsklausel. Sofern Mira unterschreibt, zieht sie ihre Angaben gegenüber der Kommission zurück. Am Tag davor hatte die Kommission alle Aufnahmen mit Werner Hagens Stimme angefordert. Mira hat nicht unterschrieben.", "مجلس إدارة شركة السكة الحديد عرض على ميرا عن طريق أدريان عقد: إدارة أرشيف أمان، ولوحة تذكارية لإيفا، وميزانية – وبند سرية. لو ميرا مضت، تسحب أقوالها قدام اللجنة. واليوم اللي قبله اللجنة كانت طلبت كل التسجيلات اللي فيها صوت فيرنر هاجن. ميرا مامضتش.", "Through Adrian, the railway company's board offered Mira a contract: head of a safety archive, a memorial plaque for Eva, a budget – and a confidentiality clause. Provided Mira signs, she withdraws her statements to the commission. The day before, the commission had requested all recordings with Werner Hagen's voice. Mira did not sign.")}),
    ],
    [("adrian", I(3, "D")), ("lena", I(4, "B")), ("mira", I(1, "D"))],
    [T("Das Angebot ansehen", "تبص على العرض", "Look at the offer") | {"id": "offer"}, T("Die Paragrafen lesen", "تقرا البنود", "Read the sections") | {"id": "clauses"},
     T("Nach dem Grund fragen", "تسأل عن السبب", "Ask for the reason") | {"id": "budget"}, T("Mit Lena sprechen", "تتكلم مع لينا", "Talk to Lena") | {"id": "lena"},
     T("Antworten", "ترد", "Answer") | {"id": "refuse"}],
    [{"id": "room", "x": 35, "y": 45, **T("Besprechungsraum", "أوضة الاجتماعات", "Meeting room")}, {"id": "hall", "x": 70, "y": 60, **T("Flur", "الطرقة", "Hallway")}],
    I(2, "A"), I(2, "C"),
    nxt=T("Die drei Ordner", "التلات ملفات", "The Three Folders"),
)
