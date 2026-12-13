# THE LAST 60 SECONDS – Chapter 28 «Das Treffen» (season 6 «Die Entscheidung», B2.1)
# Eva Falk meets her daughter in person for the first time in years, in a café by the river. She tells why she left:
# the report blamed «human error» and nobody believed her about the voice. She recognises the name Hagen. She brings
# an envelope: the memory record she tried to write for twenty years – an empty page. They decide how Eva will speak.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 28
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Das Treffen", "اللقاء", "The Meeting"),
    T("Ein Café am Fluss, Sonntagmorgen. Zwanzig Jahre am Telefon, in Briefen, in einer Stimme auf einem Band. Heute sitzt Eva Falk am selben Tisch.", "كافيه على النهر، صباح الحد. عشرين سنة في التليفون، وفي جوابات، وفي صوت على شريط. النهارده إيفا فالك قاعدة على نفس الترابيزة.", "A café by the river, Sunday morning. Twenty years on the phone, in letters, in a voice on a tape. Today Eva Falk sits at the same table."),
    T("Konjunktiv II der Vergangenheit, da- und wo-Wörter, je … desto, trotz + Genitiv", "الـ Konjunktiv II في الماضي، كلمات da و wo، je … desto، trotz + Genitiv", "Past Konjunktiv II, da- and wo-words, je … desto, trotz + genitive"),
    "B2.1", "10:00",
    [T("Die Ankunft", "الوصول", "The arrival"), T("Am Fluss", "على النهر", "By the river"), T("Der Umschlag", "الظرف", "The envelope"),
     T("Das Fenster", "الشباك", "The window"), T("Der Weg", "الطريق", "The way")],
    [
        shot("cafe", 0, I(1, "A"), [
            L("N", "Ein Café am Fluss, zehn Uhr. Mira ist zwanzig Minuten zu früh. Sie hat den Platz mit Blick auf die Tür genommen.", "كافيه على النهر، الساعة عشرة. ميرا جت بدري عشرين دقيقة. وقعدت في المكان اللي باصص على الباب.", "A café by the river, ten o'clock. Mira is twenty minutes early. She has taken the seat facing the door."),
        ]),
        shot("arrive", 0, I(1, "B"), [
            L("N", "Die Tür geht auf. Eine Frau mit grauen Schläfen, grau-blauer Mantel. Mira steht halb auf und weiß nicht, was sie mit ihren Händen machen soll.", "الباب بيتفتح. ست شعرها أبيض عند الجناب، بالطو رمادي مزرق. ميرا بتقوم نص قومة ومش عارفة تعمل إيه بإيديها.", "The door opens. A woman with grey temples, a grey-blue coat. Mira half stands up and doesn't know what to do with her hands."),
            L("EVAL", "Mira. Du hast die Narbe noch. Über dem linken Auge. Vom Fahrrad, im Sommer, als du sieben warst.", "ميرا. لسه عندك العلامة. فوق عينك الشمال. من العجلة، في الصيف، لما كان عندك سبع سنين.", "Mira. You still have the scar. Above the left eye. From the bicycle, in summer, when you were seven."),
        ], hot=spot("table", 30, 60, 40, 24, T("Der Tisch", "الترابيزة", "The table"), I(1, "C"), [
            L("N", "Zwei Tassen, eine noch voll. Ein Zettel, auf dem Mira sich drei Fragen notiert hat. Sie wird keine davon stellen.", "فنجانين، واحد لسه مليان. وورقة ميرا كاتبة عليها تلات أسئلة. ومش هتسأل ولا واحد فيهم.", "Two cups, one still full. A slip on which Mira has noted three questions. She won't ask any of them."),
        ], fx={"check": {"meet": "done"}, "learn": learn(("das Wiedersehen", "اللقاء بعد غياب", "reunion"),)})),
        quiz("q_konj2v", 0, I(1, "D"), [
            L("EVAL", "Ich hätte früher kommen sollen. Viel früher. Ich hätte dir alles erklären müssen.", "كان المفروض آجي بدري. بدري خالص. كان لازم أشرحلك كل حاجة.", "I should have come earlier. Much earlier. I should have explained everything to you."),
        ], T("«Ich hätte früher kommen sollen.» Was sagt Eva?", "«Ich hätte früher kommen sollen.» إيفا بتقول إيه؟", "«Ich hätte früher kommen sollen.» What is Eva saying?"), [
            A("regret", "Sie ist nicht früher gekommen und bereut es.", "ماجتش بدري وندمانة.", "She didn't come earlier and regrets it.", True, T("Richtig: Konjunktiv II der Vergangenheit (hätte + Infinitiv + sollen) beschreibt, was nicht passiert ist – oft mit Bedauern.", "صح: الـ Konjunktiv II في الماضي (hätte + مصدر + sollen) بيوصف حاجة ماحصلتش – غالبًا مع ندم.", "Right: past Konjunktiv II (hätte + infinitive + sollen) describes what didn't happen – often with regret.")),
            A("came", "Sie ist früher gekommen.", "هي جت بدري.", "She came earlier.", False, T("«hätte» zeigt: Es ist nicht passiert.", "«hätte» بتوضّح: ماحصلش.", "«hätte» shows: it didn't happen.")),
            A("plan", "Sie plant, nächstes Mal früher zu kommen.", "ناوية المرة الجاية تيجي بدري.", "She plans to come earlier next time.", False, T("Es geht um die Vergangenheit, nicht um einen Plan.", "الكلام عن الماضي، مش عن خطة.", "It's about the past, not a plan.")),
        ], T("hätte + Infinitiv + Modalverb = ist nicht passiert", "hätte + مصدر + فعل إمكانية = ماحصلش", "hätte + infinitive + modal = didn't happen"),
            T("Konjunktiv II Vergangenheit: hätte … sollen", "الـ Konjunktiv II في الماضي: hätte … sollen", "Past Konjunktiv II: hätte … sollen"), "konj2_vergangenheit",
            fx={"learn": learn(("Ich hätte … sollen.", "كان المفروض …", "I should have …"),)}),
        explore("river", 1, I(2, "A"), L("N", "Sie setzen sich nach draußen, ans Wasser. Auf der anderen Seite des Flusses: die Stadt, der Bahnhof, der Turm mit der Uhr. Sieh dich um.", "بيقعدوا برّه، جنب المية. على الناحية التانية من النهر: المدينة، والمحطة، والبرج اللي فيه الساعة. بص حواليك.", "They sit outside, by the water. On the other side of the river: the town, the station, the tower with the clock. Look around."), [
            spot("two", 30, 40, 40, 40, T("Die beiden", "الاتنين", "The two of them"), I(2, "B"), [
                L("EVAL", "Du sprichst wie ich, weißt du das? Du machst Pausen an denselben Stellen. Das habe ich auf dem Band gehört, das Nika mir geschickt hat.", "إنتي بتتكلمي زيي، عارفة؟ بتسكتي في نفس الأماكن. سمعت ده في الشريط اللي نيكا بعتتهولي.", "You speak like me, do you know that? You pause in the same places. I heard it on the tape Nika sent me."),
            ], fx={"check": {"river": "done"}}),
            spot("cups", 40, 66, 26, 20, T("Die Tassen", "الفناجين", "The cups"), I(2, "C"), [
                L("N", "Eva trinkt ihren Kaffee schwarz, ohne Zucker. Mira auch. Keine von beiden hat das gewusst.", "إيفا بتشرب قهوتها سادة، من غير سكر. وميرا كمان. ولا واحدة فيهم كانت تعرف.", "Eva drinks her coffee black, no sugar. So does Mira. Neither of them knew."),
            ]),
            spot("eva", 66, 20, 30, 50, T("Eva", "إيفا", "Eva"), I(2, "D"), [
                L("EVAL", "Ich habe die Uhr am Turm jeden Tag gesehen. Von meinem Fenster aus. Sie geht noch immer vier Minuten falsch.", "كنت بشوف ساعة البرج كل يوم. من شباكي. لسه متأخرة أربع دقايق لحد دلوقتي.", "I saw the clock on the tower every day. From my window. It's still four minutes off."),
            ]),
        ]),
        shot("sit", 2, I(3, "A"), [
            L("N", "Eva nimmt einen braunen Umschlag aus ihrer Tasche. Sie legt ihn auf den Tisch, aber sie lässt die Hand darauf liegen.", "إيفا بتطلّع ظرف بني من شنطتها. بتحطه على الترابيزة، بس بتسيب إيدها عليه.", "Eva takes a brown envelope from her bag. She puts it on the table, but keeps her hand on it."),
        ]),
        talk("etalk", 2, I(3, "B"), "eva", [
            L("EVAL", "Frag mich. Ich habe zwanzig Jahre nicht geantwortet. Heute antworte ich.", "اسأليني. أنا عشرين سنة ماردّتش. النهارده هرد.", "Ask me. For twenty years I didn't answer. Today I'll answer."),
        ], [
            O("why", "Warum bist du gegangen?", "مشيتي ليه؟", "Why did you leave?", [
                L("EVAL", "Im Bericht stand «menschliches Versagen». Meins. Niemand hat mir geglaubt, dass mir jemand befohlen hat, die Kabine abzuschalten. Ich wollte nicht, dass ihr mit diesem Bericht aufwachst.", "في التقرير اتكتب «خطأ بشري». خطأي أنا. محدش صدّقني إن حد أمرني أقفل الكابينة. وماكنتش عايزاكم تكبروا مع التقرير ده.", "The report said «human error». Mine. Nobody believed me that someone had ordered me to switch off the booth. I didn't want you to grow up with that report."),
            ], fx={"clues": ["human_error_report"], "check": {"voice": "done"}}),
            O("hagen", "Kennst du den Namen Werner Hagen?", "تعرفي اسم فيرنر هاجن؟", "Do you know the name Werner Hagen?", [
                L("EVAL", "Ich habe seine Stimme jede Nacht gehört, zwanzig Jahre lang. Ich habe nie gewagt, seinen Namen zu sagen. Er war der Chef. Ich war die Stimme aus dem Lautsprecher.", "سمعت صوته كل ليلة، عشرين سنة. وعمري ماجرؤت أقول اسمه. هو كان المدير. وأنا كنت الصوت اللي طالع من السماعة.", "I heard his voice every night, for twenty years. I never dared to say his name. He was the boss. I was the voice from the loudspeaker."),
            ], fx={"clues": ["eva_names_hagen"], "rel": {"eva": 1}}),
            O("word", "Was ist ein «Gedächtnisprotokoll»?", "يعني إيه «Gedächtnisprotokoll»؟", "What is a «Gedächtnisprotokoll»?", [
                L("EVAL", "Man schreibt aus dem Gedächtnis auf, was passiert ist – so schnell wie möglich, mit Datum und Uhrzeit.", "بتكتب من ذاكرتك اللي حصل – بأسرع ما يمكن، بالتاريخ والساعة.", "You write down from memory what happened – as soon as possible, with date and time."),
            ], keep=True),
        ]),
        typ("q_daran", 2, I(3, "C"), [
            L("EVAL", "Das ist mein Gedächtnisprotokoll. Ich erinnere mich daran, dass ich es am Morgen danach schreiben wollte. Ich habe es nie geschafft.", "ده محضري من الذاكرة. فاكرة إني كنت عايزة أكتبه تاني يوم الصبح. وعمري ما قدرت.", "This is my memory record. I remember that I wanted to write it the morning after. I never managed."),
            L("N", "Im Umschlag: ein weißes Blatt. Leer. Nur oben ein Datum: dritter März.", "في الظرف: ورقة بيضا. فاضية. بس فوق تاريخ: تلاتة مارس.", "In the envelope: a white sheet. Empty. Only a date at the top: the third of March."),
        ], T("Ergänze: «Ich erinnere mich …, dass ich es schreiben wollte.» (sich erinnern an)", "كمّل: «Ich erinnere mich …, dass ich es schreiben wollte.» (sich erinnern an)", "Complete: «Ich erinnere mich …, dass ich es schreiben wollte.» (sich erinnern an)"),
            ["daran"],
            T("Richtig: «sich erinnern an» + Nebensatz → «daran, dass …». Das da-Wort zeigt auf den Satz danach.", "صح: «sich erinnern an» + جملة → «daran, dass …». كلمة الـ da بتشاور على الجملة اللي بعدها.", "Right: «sich erinnern an» + clause → «daran, dass …». The da-word points to the clause that follows."),
            T("da + r + an", "da + r + an", "da + r + an"),
            T("d _ _ _ _", "d _ _ _ _", "d _ _ _ _"),
            T("da-Wort: sich erinnern daran, dass …", "كلمة da: sich erinnern daran, dass …", "da-word: sich erinnern daran, dass …"), "da_wort",
            fx={"clues": ["empty_page"], "check": {"page": "done"}, "learn": learn(("das Gedächtnisprotokoll", "محضر من الذاكرة", "memory record"),)}),
        shot("mira3", 2, I(3, "D"), [
            L("MIRA", "Ein leeres Blatt. Zwanzig Jahre, und nur ein Datum. Ich verstehe es. Ich habe auch nie aufgeschrieben, wie es war, als du weg warst.", "ورقة فاضية. عشرين سنة، وتاريخ بس. أنا فاهمة. أنا كمان عمري ما كتبت كان عامل إزاي لما مشيتي.", "An empty sheet. Twenty years, and only a date. I understand. I never wrote down what it was like when you were gone either."),
        ]),
        shot("window", 3, I(4, "A"), [
            L("N", "Es beginnt zu regnen. Sie gehen wieder hinein. Durch das Fenster sieht man beide und, ganz schwach, ihre Spiegelbilder.", "المطر بيبدأ. بيرجعوا جوّه. ومن الشباك باينين الاتنين، وباين خيالهم على الإزاز بالعافية.", "It starts to rain. They go back inside. Through the window you see them both and, very faintly, their reflections."),
        ], hot=spot("glass", 20, 20, 60, 50, T("Die Scheibe", "الإزاز", "The glass"), I(4, "C"), [
            L("N", "Regentropfen auf dem Glas. Dahinter verschwimmen zwei Gesichter zu einem.", "نقط مطر على الإزاز. ووراه وشّين بيدوبوا في وش واحد.", "Raindrops on the glass. Behind them two faces blur into one."),
        ])),
        quiz("q_jedesto", 3, I(4, "B"), [
            L("MIRA", "Komm mit zur Kommission. Nächste Woche. Du musst nur erzählen, was …", "تعالي معايا للجنة. الأسبوع الجاي. هتحكي بس اللي …", "Come with me to the commission. Next week. You only have to tell what …"),
            L("EVAL", "Warte. Nicht so schnell. Je länger ich geschwiegen habe, desto schwerer ist jedes Wort geworden.", "استني. مش بالسرعة دي. كل ما سكتّ أكتر، كل ما كل كلمة بقت أصعب.", "Wait. Not so fast. The longer I stayed silent, the harder every word became."),
        ], T("«Je länger ich geschwiegen habe, desto schwerer ist jedes Wort geworden.» Was bedeutet das?", "«Je länger ich geschwiegen habe, desto schwerer ist jedes Wort geworden.» معناها إيه؟", "«Je länger ich geschwiegen habe, desto schwerer ist jedes Wort geworden.» What does it mean?"), [
            A("grow", "Mit jedem Jahr Schweigen wurde das Sprechen schwerer.", "مع كل سنة سكوت، الكلام بقى أصعب.", "With every year of silence, speaking got harder.", True, T("Richtig: «je + Komparativ …, desto + Komparativ …» – zwei Dinge wachsen zusammen.", "صح: «je + صيغة المقارنة …، desto + صيغة المقارنة …» – حاجتين بيزيدوا مع بعض.", "Right: «je + comparative …, desto + comparative …» – two things grow together.")),
            A("easy", "Das Schweigen hat das Sprechen leichter gemacht.", "السكوت خلّى الكلام أسهل.", "The silence made speaking easier.", False, T("«schwerer» – nicht leichter.", "«schwerer» – مش أسهل.", "«schwerer» – not easier.")),
            A("short", "Sie hat nur kurz geschwiegen.", "سكتت شوية بس.", "She was only silent briefly.", False, T("«je länger» – es war lange, und es wurde immer länger.", "«je länger» – كانت مدة طويلة، وكل ما بتطول.", "«je länger» – it was long, and it kept getting longer.")),
        ], T("je + Komparativ, desto + Komparativ", "je + مقارنة، desto + مقارنة", "je + comparative, desto + comparative"),
            T("je … desto", "je … desto", "je … desto"), "je_desto",
            fx={"rel": {"eva": 1}, "learn": learn(("je länger, desto schwerer", "كل ما طال، كل ما صعب", "the longer, the harder"),)}),
        shot("mira4", 3, I(4, "D"), [
            L("MIRA", "Im Glas sehe ich mein Gesicht und ihres. Ich habe zwanzig Jahre gedacht, ich bin wie Papa. Ich bin wie sie.", "في الإزاز شايفة وشي ووشها. عشرين سنة كنت فاكرة إني شبه بابا. أنا شبهها هي.", "In the glass I see my face and hers. For twenty years I thought I was like Dad. I'm like her."),
        ]),
        shot("walk", 4, I(5, "A"), [
            L("N", "Später gehen sie am Fluss entlang, nebeneinander. Langsam. Keine von beiden will als Erste stehen bleiben.", "بعدها بيتمشوا جنب النهر، جنب بعض. براحة. ولا واحدة فيهم عايزة تكون أول واحدة توقف.", "Later they walk along the river, side by side. Slowly. Neither wants to be the first to stop."),
        ]),
        order("q_trotz", 4, I(5, "B"), [
            L("EVAL", "Ich habe Angst. Aber ich komme. Das will ich der Kommission so schreiben – in einem Satz.", "أنا خايفة. بس هاجي. وعايزة أكتب ده للجنة كده – في جملة واحدة.", "I'm afraid. But I'm coming. I want to write that to the commission – in one sentence."),
        ], T("Bau den Satz: «Trotz meiner Angst komme ich zur Anhörung.»", "ركّب الجملة: «Trotz meiner Angst komme ich zur Anhörung.»", "Build the sentence: «Despite my fear I'm coming to the hearing.»"),
            [("come", "komme"), ("hear", "zur Anhörung."), ("trotz", "Trotz meiner Angst"), ("ich", "ich")], ["trotz", "come", "ich", "hear"],
            T("Richtig: «Trotz meiner Angst komme ich zur Anhörung.» trotz + Genitiv steht auf Position 1, dann das Verb.", "صح: «Trotz meiner Angst komme ich zur Anhörung.» trotz + Genitiv في المكان الأول، وبعدها الفعل.", "Right: «Trotz meiner Angst komme ich zur Anhörung.» trotz + genitive in position 1, then the verb."),
            T("Das Verb steht an Position 2 – direkt nach «Trotz meiner Angst».", "الفعل في المكان التاني – على طول بعد «Trotz meiner Angst».", "The verb is in position 2 – right after «Trotz meiner Angst»."),
            T("Trotz … komme …", "Trotz … komme …", "Trotz … komme …"),
            T("trotz + Genitiv", "trotz + Genitiv", "trotz + genitive"), "trotz_genitiv"),
        timed("how", 4, I(5, "C"), [
            L("MIRA", "Wie willst du es machen? Die Kommission tagt in sechs Tagen.", "عايزة تعمليها إزاي؟ اللجنة هتجتمع بعد ستة أيام.", "How do you want to do it? The commission meets in six days."),
        ], [
            {"id": "speak", "de": "Eva spricht selbst vor der Kommission", "ar": "إيفا تتكلم بنفسها قدام اللجنة", "en": "Eva speaks to the commission herself", "fx": {"flags": {"c28_speak": True}, "rel": {"eva": 1}, "stress": 1}},
            {"id": "write", "de": "Sie schreiben das Protokoll zusammen", "ar": "يكتبوا المحضر مع بعض", "en": "They write the record together", "fx": {"flags": {"c28_write": True}, "confidence": 1}},
            {"id": "nika", "de": "Zuerst trifft Eva Nika", "ar": "إيفا تقابل نيكا الأول", "en": "First Eva meets Nika", "fx": {"flags": {"c28_nika": True}, "rel": {"nika": 1}}},
        ], "write"),
        shot("end", 4, I(5, "D"), [
            L("EVAL", "Dann spreche ich. Mit meiner Stimme, nicht mit der vom Band. Die ist zwanzig Jahre alt.", "يبقى هتكلم. بصوتي أنا، مش بصوت الشريط. ده عمره عشرين سنة.", "Then I'll speak. With my voice, not the one on the tape. That one is twenty years old.", when={"c28_speak": True}),
            L("EVAL", "Ja. Du schreibst, ich erzähle. Und wenn ich nicht weiterkann, machst du eine Pause an derselben Stelle wie ich.", "آه. إنتي تكتبي، وأنا أحكي. ولو ماقدرتش أكمّل، تسكتي في نفس المكان اللي أنا بسكت فيه.", "Yes. You write, I tell. And when I can't go on, you pause in the same place I do.", when={"c28_write": True}),
            L("EVAL", "Nika. Sie war drei, als ich gegangen bin. Ja. Zuerst Nika. Alles andere kann warten.", "نيكا. كان عندها تلات سنين لما مشيت. آه. نيكا الأول. وكل حاجة تانية تستنى.", "Nika. She was three when I left. Yes. Nika first. Everything else can wait.", when={"c28_nika": True}),
            L("N", "Am Ende nimmt Eva das leere Blatt wieder mit. Nicht als Abschied. Als Hausaufgabe.", "في الآخر إيفا بتاخد الورقة الفاضية معاها تاني. مش كوداع. كواجب.", "In the end Eva takes the empty sheet with her again. Not as a goodbye. As homework."),
        ], fx={"flags": {"hook_c28": True}, "check": {"promise": "done"}, "journal": T("Mira hat Eva getroffen, zum ersten Mal seit Jahren. Der Bericht von damals nannte «menschliches Versagen» – Evas. Niemand glaubte ihr, dass ihr jemand befohlen hatte, die Kabine abzuschalten. Den Namen Werner Hagen erkennt sie sofort: Es ist seine Stimme. Ihr Gedächtnisprotokoll ist seit zwanzig Jahren ein leeres Blatt mit einem Datum. Eva will vor der Kommission aussagen.", "ميرا قابلت إيفا، لأول مرة من سنين. التقرير بتاع زمان قال «خطأ بشري» – خطأ إيفا. محدش صدّقها إن حد أمرها تقفل الكابينة. اسم فيرنر هاجن عرفته على طول: ده صوته. ومحضرها من الذاكرة بقاله عشرين سنة ورقة فاضية عليها تاريخ. وإيفا عايزة تشهد قدام اللجنة.", "Mira has met Eva, for the first time in years. The old report said «human error» – Eva's. Nobody believed her that someone had ordered her to switch off the booth. She recognises the name Werner Hagen at once: it's his voice. Her memory record has been an empty sheet with a date for twenty years. Eva wants to testify before the commission.")}),
    ],
    [("eva", I(2, "D")), ("mira", I(1, "D"))],
    [T("Eva begrüßen", "تسلّم على إيفا", "Greet Eva") | {"id": "meet"}, T("Am Fluss sitzen", "تقعد على النهر", "Sit by the river") | {"id": "river"},
     T("Nach dem Grund fragen", "تسأل عن السبب", "Ask for the reason") | {"id": "voice"}, T("Den Umschlag öffnen", "تفتح الظرف", "Open the envelope") | {"id": "page"},
     T("Einen Weg finden", "تلاقي طريقة", "Find a way") | {"id": "promise"}],
    [{"id": "cafe", "x": 30, "y": 50, **T("Café", "الكافيه", "Café")}, {"id": "river", "x": 60, "y": 65, **T("Fluss", "النهر", "River")}, {"id": "promenade", "x": 80, "y": 40, **T("Promenade", "الكورنيش", "Promenade")}],
    I(2, "A"), I(3, "C"),
    nxt=T("Der Vertrag", "العقد", "The Contract"),
)
