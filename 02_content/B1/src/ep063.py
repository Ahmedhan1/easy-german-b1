"""ep063 – Dreams and Wishes | Easy German 22"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(63, "wzolLWz4m6Y", "Dreams and Wishes | Easy German 22", 480)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, liebes Internet, hallo, liebe Freunde von Easy German! Wir sind heute in Kiel, einer Stadt ganz im Norden von Deutschland. Hinter mir beginnt bereits die Ostsee, und wir wollen heute Leute interviewen, obwohl es schweinekalt ist. Und es geht um Träume und um Wünsche."),
 (I, "Hallo!"), (P(1), "Hallo!"), (I, "Ah, sprecht ihr auch Deutsch?"), (P(1), "Ja."), (I, "Ihr habt beide „Hello“ gesagt, ne?"),
 (P(2), "Mein größter Wunsch? Oh, was ist mein größter? Das ist aber irgendwie ganz schön schwierig. Also mein allergrößter Wunsch wäre, dass wir jetzt noch schön Winter haben, mindestens drei Tage lang, und dass wir dann unmittelbar, direkt in den Frühling kehren, und dass es dann in einer Woche 25 Grad warm wäre und satte Sonne. Das Wasser wärmt sich langsam auf, und wir können spätestens Ende März das erste Mal in die Ostsee springen."),
 (P(3), "Was ich mir jetzt wünsche: kleine Pinguine, die langsam hier mal ankommen, die sich hier so rumtummeln. Das wäre schön. Und dann kann man mit denen spielen, und dann ist das Wetter auch passend zu allen Tieren."),
 (I, "Ich glaube aber gehört zu haben, dass Pinguine mehr Menschen umbringen als Haie."), (P(3), "Nein, nein, nee. Eisbären wären auch okay. Dann hat man mal eine wilde Jagd zu tun.", unc("ASR: 'Eisbeären'")),
 (P(4), "Mein größter Traum: Von Lego Star Wars gibt's den Todesstern. Den möchte ich gerne haben."), (I, "Den Todesstern?"), (P(4), "Ja. Von Lego Star Wars."),
 (I, "Und was wünschst du dir?"), (P(5), "Ich wünsche mir Berge, aber trotzdem in Norddeutschland. Also ich möchte jetzt nicht nach Bayern, weil ich nicht weiß, was ich anfangen soll mit dem Wetter. Und dieses Flachland … Also, verstehen Sie?", unc("Sentence partly unclear")), (I, "Ich glaube schon. Ja. Pinguine, Eisbären und Berge."),
 (I, "Stell dir vor, du hättest morgen Geburtstag. Was würdest du dir wünschen?"), (P(6), "Also ich habe bald Geburtstag, aber das habe ich mir schon fast gedacht. Was ich mir wünsche, das ist der Tempel von Playmobil.", unc("ASR: 'ich habe gentann Geburtstag'")),
 (I, "Welcher Tempel?"), (P(6), "Der von den Schatzjägern."), (I, "Und warum?"), (P(6), "Weil es bei dem so eine Falltür gibt. Bisher kenne ich immer nur Sachen, wo das Gitter runtergeht. Da geht das Gitter aber hoch.", unc("ASR: 'so einfach Falluke und das komische'")),
 (I, "Wie funktioniert das denn? Ist da eine Feder drin, oder wie?"), (P(6), "Nee, da ist keine Feder, da ist irgendwie ein Trick. Da müsste man irgendwas mit einem Knopf oder einem Hebel machen, wahrscheinlich."),
 (I, "Ich habe übrigens auch einen Traum. Ich träume seit Jahren von einer professionellen Ausrüstung: eine tolle Kamera, Objektive, ein Stativ, Mikrofone, eine Steadicam. Denn eigentlich stehe ich viel lieber hinter der Kamera als vor der Kamera."),
 (I, "Was ist dein größter Traum?"), (P(7), "Nach Afrika zu fahren."), (I, "Welches Land?"), (P(7), "Südafrika, Kapstadt."), (I, "Ah, ich komme mit! Aber müssen wir rennen oder können wir fliegen?"),
 (P(8), "Noch mal nach Irland zu fahren."), (I, "Nach Irland? Da waren Sie aber schon mal?"), (P(8), "Nein, da war ich noch nie. Deswegen ist es ja ein großer Traum."), (I, "Und warum ist gerade Irland der große Traum?"), (P(8), "Weil das total spannend und mystisch ist, das Land, und wunderschön."),
 (P(9), "Mein größter Traum: jetzt nach Irland zu fahren."), (I, "Und weißt du, was witzig ist? Gerade hat vor dir genau jemand das Gleiche gesagt. Die wollte auch nach Irland."), (P(9), "Oh. Viele Schafe gibt es da auch."), (I, "Ja, aber die Schafe sind ja nicht das Wichtigste."), (P(9), "Die Menschen sind das Wichtigste, glaube ich."),
 (P(10), "Was wollt ihr alle in Irland? Da ist doch nichts."), (I, "Ich war da ein Jahr und habe da bei einer Familie gelebt."),
 (P(11), "Ich hatte vor einem Monat erst Geburtstag und habe eine Gitarre bekommen. Damit sind gerade alle meine Wünsche erfüllt."), (I, "Eine akustische?"), (P(11), "Ja, genau."), (I, "Und kannst du schon spielen?"), (P(11), "Ja, ein bisschen. Ich übe so ein bisschen."),
 (P(12), "Fliegen. Fliegen können."), (I, "High five! Das ist auch mein größter Traum."),
 (P(13), "Eine neue Kaffeemaschine. So eine Padmaschine oder eine ganz normale kleine Kaffeemaschine.", unc("Brand name replaced by a neutral word")),
 (I, "Wenn du einen Wunsch frei hättest, was würdest du dir wünschen?"), (P(14), "Dass die Förde ganz zufriert, zum Schlittschuhlaufen.", unc("ASR: 'Dass die Förder ganz zufriert zum Schlitschullafen'")),
 (I, "Und was meinst du, wie kalt muss es hier werden, damit sie zufriert? Es ist ja Salzwasser."), (P(14), "Da oben ist die Ostsee, hier ist die Förde. Ich glaube, so bei minus 0,6 Grad friert Salzwasser."),
 (I, "Bei 0,6 Grad? Aber es ist minus 6 Grad."), (P(14), "Ja, gut, aber das dauert einen Moment, ne? Es ist ja auch in Bewegung."), (I, "Also, was ist deine Prognose? Wie lange müssen wir noch warten?"), (P(14), "Wenn es noch zwei Wochen durchgehend Minusgrade hat, friert sie zu.", unc("ASR: 'wenn es zwei Wochen noch weiter minusgrade durchgehend macht, friert zu'")),
 (I, "Guten Tag! Wie geht's?"), (P(15), "Oh Gott, nein, mein Deutsch ist nicht so gut. Wir machen einen Sprachkurs, um Deutsch zu lernen."), (I, "Oh, ehrlich? Wo kommst du denn her?"), (P(15), "Aus Spanien."),
 (I, "Was ist denn dein größter Wunsch?"), (P(15), "Mein größter Wunsch: hier in Deutschland zu bleiben, um hier zu arbeiten."), (I, "Aber hier ist es doch so kalt!"), (P(15), "Na ja, es ist schön. In Spanien gibt es keine Arbeit.", unc("Non-native speaker; lightly smoothed")), (I, "Echt? Okay, abgefahren."),
 (P(16), "Ich will hier meinen Bachelor beenden. Also, ich will hier meinen Abschluss machen. Das ist mein Wunsch jetzt.", unc("Non-native speaker; ASR: 'Achluss … mein Christ jetzt'")), (P(16), "Aber ich bin nicht aus Spanien. Aus Polen."),
 (I, "Dann wäre mein nächster Traum mein Auto."), (P(17), "Welches Auto jetzt? Wirklich wunschtraummäßig? Ich weiß nicht, vielleicht ein schöner alter Jaguar oder so was. Das finde ich cool.", unc("Speakers overlap")),
 (P(18), "Ich möchte mit 30 meine Kinder haben. Ich möchte in einen Bioladen einkaufen gehen und den Kindern so einen Sirup-Lolli am Holzstiel geben. Und wenn ich auf den Markt gehe, dann kriegen die eine Wurst am Wurststand, und wir gehen zusammen Schlitten fahren. Das wünsche ich mir.", unc("ASR: 'so ein ahnsirup Lolli'")),
 (I, "Das waren eine Menge nette Träume und Wünsche. Wir sehen uns demnächst. Vielen Dank!"), (I, "Mir friert alles ein. Meine Hände, meine Füße, alles."),
]
for a in [(0, "(whole video)", "(edited)", "Early episode filmed in Kiel at minus 6 degrees; auto-generated captions with many errors. Unclear passages flagged or shortened; nothing invented.", "medium"),
          (0, "Kie", "Kiel", "ASR", "high"), (23, "Unserewinkel sind schon eing das stimmt. Das ist da kommt nichts Gutes bei raus.", "(omitted)", "Unintelligible fragment omitted", "low"),
          (175, "Und hier kommt der Clue. Es gibt ein Stipendium … mit Facebook abstimmen …", "(omitted)", "The host's 2012 appeal to vote for a film scholarship on Facebook (self-promotion, no longer relevant) omitted", "high"),
          (225, "Rennen wä cooler oder nach Afrika?", "(omitted)", "Unclear fragment", "low"), (261, "Es ist -7° CSUS.", "(omitted)", "Unclear fragment", "low"),
          (270, "Erstmal ohne die Dusche. Komm, ist kalt.", "(omitted)", "Unclear fragment", "low"), (293, "Senso", "Padmaschine", "Brand name replaced by a neutral word", "medium"),
          (341, "Oh, hola, español, pero con mexicano, creo.", "(omitted)", "Spanish small talk omitted", "high"), (381, "Ich komme so viel erwischer. Das ist sch zu weilen.", "(omitted)", "Unintelligible non-native passage", "low"),
          (397, "Ah, gib mir mal ein Beispiel. Wovon träumst du denn? Ich träume von einer Profiausrüstung …", "(omitted)", "Repetition of the host's own dream", "medium"),
          (445, "Hier könnt ihr für mich abstimmen, wenn ihr mir meinen Traum erfüllen wollt", "(omitted)", "Voting appeal omitted", "high"), (457, "Mir friht alles ein", "Mir friert alles ein", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("schweinekalt", "Adj. (ugs.)", "freezing cold", "obwohl es schweinekalt ist", "Heute ist es schweinekalt draußen.", level="extra", group="Wetter", note="schweine- = sehr (ugs.): schweineteuer")
V("Wunsch", "Nomen", "wish", "Mein größter Wunsch?", "Hast du einen Wunsch für deinen Geburtstag?", article="der", plural="die Wünsche", group="Wünsche", note="sich etwas wünschen")
V("Traum", "Nomen", "dream", "Mein größter Traum", "Mein Traum ist ein Haus am Meer.", article="der", plural="die Träume", group="Wünsche", note="träumen von + Dat.")
V("unmittelbar", "Adj.", "immediately, directly", "dass wir dann unmittelbar, direkt in den Frühling kehren", "Das Hotel liegt unmittelbar am Strand.", group="Zeit")
V("satt", "Adj.", "full; (fig.) plenty of", "und satte Sonne", "Danke, ich bin satt.", group="Wetter", note="satte Sonne = viel Sonne (ugs.)")
V("sich aufwärmen", "Verb, reflexiv, trennbar", "to warm up", "Das Wasser wärmt sich langsam auf", "Komm rein und wärm dich auf!", group="Wetter", forms="wärmt sich auf – hat sich aufgewärmt")
V("spätestens", "Adv.", "at the latest", "spätestens Ende März", "Ich bin spätestens um acht zu Hause.", group="Zeit", note="Gegenteil: frühestens")
V("sich tummeln", "Verb, reflexiv", "to romp around, to bustle", "die sich hier so rumtummeln", "Im Sommer tummeln sich viele Kinder am Strand.", level="extra", group="Natur")
V("umbringen", "Verb, trennbar", "to kill", "dass Pinguine mehr Menschen umbringen als Haie", "Die Hitze bringt mich noch um!", group="Natur", forms="bringt um – hat umgebracht")
V("Flachland", "Nomen", "lowlands, flat country", "Und dieses Flachland …", "Norddeutschland ist Flachland.", article="das", plural="(kein Plural)", group="Natur")
V("anfangen mit", "Verb, trennbar + Dat.", "to do with", "weil ich nicht weiß, was ich anfangen soll mit dem Wetter", "Mit dem Geschenk kann ich nichts anfangen.", group="Wünsche", forms="fängt an – hat angefangen", note="nichts anfangen können mit = nicht brauchen / nicht verstehen")
V("Schatzjäger", "Nomen", "treasure hunter", "Der von den Schatzjägern.", "Die Schatzjäger suchen Gold.", article="der", plural="die Schatzjäger", level="extra", group="Spiel")
V("Falltür", "Nomen", "trapdoor", "Weil es bei dem so eine Falltür gibt.", "Unter dem Teppich ist eine Falltür.", article="die", plural="die Falltüren", level="extra", group="Spiel")
V("Feder", "Nomen", "spring; feather", "Ist da eine Feder drin, oder wie?", "Die Feder im Kugelschreiber ist kaputt.", article="die", plural="die Federn", group="Technik")
V("Hebel", "Nomen", "lever", "irgendwas mit einem Knopf oder einem Hebel", "Zieh den Hebel nach unten!", article="der", plural="die Hebel", group="Technik")
V("Ausrüstung", "Nomen", "equipment, gear", "Ich träume seit Jahren von einer professionellen Ausrüstung", "Für die Bergtour brauchen wir eine gute Ausrüstung.", article="die", plural="die Ausrüstungen", group="Technik")
V("Stativ", "Nomen", "tripod", "Objektive, ein Stativ, Mikrofone", "Für Nachtfotos brauchst du ein Stativ.", article="das", plural="die Stative", level="extra", group="Technik")
V("mystisch", "Adj.", "mystical", "Weil das total spannend und mystisch ist", "Der Wald hat etwas Mystisches.", group="Reisen")
V("Schaf", "Nomen", "sheep", "Viele Schafe gibt es da auch.", "Auf dem Deich stehen Schafe.", article="das", plural="die Schafe", group="Natur")
V("erfüllen", "Verb", "to fulfil", "Damit sind gerade alle meine Wünsche erfüllt.", "Der Job erfüllt mich.", group="Wünsche", forms="erfüllt – hat erfüllt", note="sich einen Traum erfüllen")
V("üben", "Verb", "to practise", "Ich übe so ein bisschen.", "Du musst jeden Tag üben.", group="Lernen", forms="übt – hat geübt", note="die Übung")
V("zufrieren", "Verb, trennbar", "to freeze over", "Dass die Förde ganz zufriert", "Im Januar ist der See zugefroren.", group="Wetter", forms="friert zu – ist zugefroren")
V("Schlittschuh laufen", "Ausdruck", "to ice-skate", "zum Schlittschuhlaufen", "Im Winter laufen wir auf dem See Schlittschuh.", level="expression", group="Freizeit", note="der Schlittschuh")
V("Prognose", "Nomen", "forecast, prediction", "Also, was ist deine Prognose?", "Die Prognose für morgen ist gut.", article="die", plural="die Prognosen", group="Wetter")
V("Minusgrade", "Nomen, Plural", "sub-zero temperatures", "Wenn es noch zwei Wochen durchgehend Minusgrade hat", "Heute Nacht gibt es Minusgrade.", article="die", plural="die Minusgrade", group="Wetter")
V("abgefahren", "Adj. (ugs.)", "crazy, wild", "Okay, abgefahren.", "Die Party war total abgefahren.", level="extra", group="Umgangssprache")
V("Abschluss", "Nomen", "degree, qualification", "Also, ich will hier meinen Abschluss machen.", "Nach dem Abschluss will ich reisen.", article="der", plural="die Abschlüsse", group="Lernen")
V("Schlitten fahren", "Ausdruck", "to go sledging", "und wir gehen zusammen Schlitten fahren", "Die Kinder fahren am Hügel Schlitten.", level="expression", group="Freizeit", note="der Schlitten")
c.grammar_lib("konj2", ["Mein allergrößter Wunsch wäre, dass wir jetzt noch schön Winter haben", "Eisbären wären auch okay.", "Stell dir vor, du hättest morgen Geburtstag. Was würdest du dir wünschen?"],
 new=["Mein größter Wunsch wäre ein Haus am Meer.", "Wenn ich einen Wunsch frei hätte, würde ich fliegen können.", "Ein Hund wäre auch schön."],
 note="Wishes: Mein größter Wunsch wäre … / Stell dir vor, du hättest … / Wenn du einen Wunsch frei hättest, was würdest du dir wünschen?",
 title_en="Wishes: Mein größter Wunsch wäre …")
c.grammar_new("wuenschen_traeumen", "sich etwas wünschen, träumen von, Lust haben auf", "Wishing and dreaming: sich etwas wünschen, träumen von",
 "sich (Dativ) etwas (Akkusativ) wünschen: Ich wünsche mir eine Gitarre. Was wünschst du dir? – The reflexive pronoun is in the dative (mir, dir), the wish is in the accusative. träumen von + Dativ: Ich träume von einer Profiausrüstung. Wovon träumst du? – Davon, nach Irland zu fahren. With an infinitive: Mein größter Traum ist (es), nach Afrika zu fahren.",
 {"head": ["Verb", "Struktur", "Beispiel"], "rows": [["sich wünschen", "mir/dir + Akk.", "Ich wünsche mir einen Hund."], ["träumen von", "von + Dat.", "Ich träume von einer Reise."], ["Wovon? – Davon, …", "da(r)- + zu-Infinitiv", "Davon, in Irland zu leben."], ["Mein Traum ist,", "… zu + Infinitiv", "Mein Traum ist, fliegen zu können."]]},
 ["Und was wünschst du dir?", "Ich träume seit Jahren von einer professionellen Ausrüstung", "Ich wünsche mir Berge, aber trotzdem in Norddeutschland."],
 ["Was wünschst du dir zum Geburtstag?", "Sie träumt von einem eigenen Café.", "Mein größter Traum ist, die Welt zu sehen."],
 "Don't forget the pronoun: Ich wünsche mir … (not: Ich wünsche …). Ich wünsche dir … is a wish for another person: Ich wünsche dir viel Glück!",
 [{"q": "Was wünschst du ___ zum Geburtstag?", "a": "dir"}, {"q": "Ich träume ___ einem Haus am Meer.", "a": "von"}, {"q": "___ träumst du? (question word)", "a": "Wovon"}])
c.grammar_lib("um_zu", ["Wir machen einen Sprachkurs, um Deutsch zu lernen.", "hier in Deutschland zu bleiben, um hier zu arbeiten.", "Wie kalt muss es hier werden, damit sie zufriert?"],
 new=["Ich spare, um mir eine Kamera zu kaufen.", "Sie lernt Deutsch, um in Kiel zu studieren.", "Es muss kalt sein, damit das Wasser zufriert."],
 note="um … zu when the subject is the same; damit when the subjects are different (es muss kalt werden – sie friert zu).",
 title_en="Review: um … zu and damit")
t = c.t
c.write(
 title_de="Träume und Wünsche", title_en="Dreams and wishes",
 hook="At minus six degrees on the Baltic coast in Kiel, people share their dreams: baby penguins, mountains in northern Germany, a Lego Death Star, a trip to Ireland, flying – and a frozen fjord for ice-skating.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über Träume und Wünsche sprechen.", "en": "I can talk about dreams and wishes."},
  {"de": "Ich kann sich wünschen und träumen von richtig verwenden.", "en": "I can use sich wünschen and träumen von."},
  {"de": "Ich kann irreale Wünsche mit Konjunktiv II ausdrücken.", "en": "I can express unreal wishes with Konjunktiv II."},
  {"de": "Ich kann über kaltes Wetter sprechen.", "en": "I can talk about cold weather."},
  {"de": "Ich kann Ziele mit um … zu und damit ausdrücken.", "en": "I can express goals with um … zu and damit."}],
 toc={"kommunikation": ["Wünsche äußern", "von Träumen erzählen", "über Kälte sprechen"], "wortschatz": ["Wünsche und Träume", "Winter und Wetter", "Spielzeug und Technik"], "grammatik": ["Mein größter Wunsch wäre …", "sich wünschen, träumen von", "um … zu, damit"], "aussprache": ["Die Endung -ig und -ch nach a/o/u"], "landeskunde": "Kiel und die Kieler Förde", "film": "Dreams and Wishes"},
 meet_episode={"intro": "One of the earliest Easy German episodes, filmed in Kiel on the Baltic coast on a freezing winter day. Children and adults talk about their biggest dreams and wishes.",
  "speakers": [], "format": "Street interviews; very cold, many laughs.",
  "before_watch": ["What is your biggest wish?", "What would you wish for your birthday?", "If you had one wish, what would it be?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the video filmed?", "options": ["In Kiel, on the Baltic Sea", "In Munich", "In Hamburg"], "answer": 0},
   {"q": "What is the weather like?", "options": ["Freezing cold", "Hot and sunny", "Rainy and mild"], "answer": 0},
   {"q": "Which country is a dream destination for two people?", "options": ["Ireland", "Spain", "Canada"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "When does Person 2 want to jump into the Baltic Sea?", "options": ["At the end of March at the latest", "In August", "At Christmas"], "answer": 0, "t": t("spätestens Ende März")},
   {"q": "What does Person 4 want?", "options": ["The Lego Star Wars Death Star", "A bike", "A dog"], "answer": 0, "t": t("Todesstern")},
   {"q": "What does the host dream of?", "options": ["Professional film equipment", "A trip to Ireland", "A new car"], "answer": 0, "t": t("professionellen Ausrüstung")},
   {"q": "What did Person 11 get for her birthday?", "options": ["An acoustic guitar", "A camera", "A coffee machine"], "answer": 0, "t": t("Gitarre bekommen")},
   {"q": "Why does Person 15 want to stay in Germany?", "options": ["To work", "To study medicine", "Because of the weather"], "answer": 0, "t": t("um hier zu arbeiten")}]}},
 vocab_map={"title": "Träume und Wünsche", "groups": [
   {"label": "Wünsche", "items": ["der Wunsch", "der Traum", "erfüllen", "anfangen mit", "die Ausrüstung", "der Abschluss", "üben"]},
   {"label": "Winter und Wetter", "items": ["schweinekalt", "satt", "sich aufwärmen", "zufrieren", "Schlittschuh laufen", "die Prognose", "die Minusgrade", "Schlitten fahren"]},
   {"label": "Natur und Reisen", "items": ["sich tummeln", "umbringen", "das Flachland", "mystisch", "das Schaf"]},
   {"label": "Spiel und Technik", "items": ["der Schatzjäger", "die Falltür", "die Feder", "der Hebel", "das Stativ", "unmittelbar", "spätestens", "abgefahren"]}]},
 pronunciation={"focus": "ach-Laut und ich-Laut", "explanation": "After a, o, u and au, ch is pronounced at the back of the mouth (ach-sound): auch, Bach, noch, Buch. After e, i, ä, ö, ü, ei, eu and consonants, it is the front ich-sound: ich, mich, Bücher, Milch. Compare: das Buch – die Bücher, die Nacht – die Nächte.",
  "items": [{"de": "auch", "note": "ach-Laut"}, {"de": "Bücher", "note": "ich-Laut"}, {"de": "Wunsch / Wünsche", "note": "sch – no change"}, {"de": "mich / mach", "note": "ich – ach"}],
  "task": "Sagen Sie: „Ich wünsche mir auch noch ein Buch und viele Bücher.“"},
 real_life=[{"title": "Vor dem Geburtstag", "context": "Eine Mutter und ihr Sohn. / A mother and her son.", "lines": [
   {"speaker": "Mutter", "text": "Was wünschst du dir eigentlich zum Geburtstag?"}, {"speaker": "Leon", "text": "Ich wünsche mir ein Schlagzeug!"},
   {"speaker": "Mutter", "text": "Ein Schlagzeug? Damit kann ich ehrlich gesagt nicht viel anfangen. Das ist so laut!"}, {"speaker": "Leon", "text": "Ich übe nur nachmittags, versprochen. Das ist mein größter Traum."}]},
  {"title": "Im Café", "context": "Zwei Freundinnen. / Two friends.", "lines": [
   {"speaker": "Ida", "text": "Wenn du einen Wunsch frei hättest, was würdest du dir wünschen?"}, {"speaker": "Nora", "text": "Ich träume davon, ein Jahr in Irland zu leben."},
   {"speaker": "Ida", "text": "Und was hält dich auf?"}, {"speaker": "Nora", "text": "Zuerst muss ich meinen Abschluss machen. Aber spätestens nächstes Jahr fahre ich!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Wunsch", "wish"], ["die Ausrüstung", "equipment"], ["das Stativ", "tripod"], ["zufrieren", "to freeze over"], ["die Prognose", "forecast"], ["spätestens", "at the latest"], ["der Hebel", "lever"], ["das Schaf", "sheep"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Träume", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was wünscht sich Person 3?", "options": ["kleine Pinguine", "einen Hund", "ein Auto"], "answer": 0, "explain": "„… kleine Pinguine …“", "t": t("kleine Pinguine")},
   {"q": "Was wünscht sich Person 5?", "options": ["Berge in Norddeutschland", "Sonne in Bayern", "das Meer in Bayern"], "answer": 0, "explain": "„Ich wünsche mir Berge, aber trotzdem in Norddeutschland.“", "t": t("Berge")},
   {"q": "Warum ist Irland für Person 8 ein Traum?", "options": ["Es ist spannend, mystisch und wunderschön.", "Es ist warm.", "Dort wohnt ihre Familie."], "answer": 0, "explain": "„… spannend und mystisch …“", "t": t("mystisch")},
   {"q": "Was wünscht sich Person 14?", "options": ["Dass die Förde zufriert", "Dass es wärmer wird", "Einen neuen Schlitten"], "answer": 0, "explain": "„Dass die Förde ganz zufriert …“", "t": t("zufriert")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Es ist minus 6 Grad.", "answer": True, "explain": "„Aber es ist minus 6 Grad.“", "t": t("minus 6 Grad")},
   {"q": "Person 8 war schon oft in Irland.", "answer": False, "explain": "„Nein, da war ich noch nie.“", "t": t("noch nie")},
   {"q": "Die Interviewerin hat ein Jahr in Irland gelebt.", "answer": True, "explain": "„Ich war da ein Jahr …“", "t": t("bei einer Familie gelebt")},
   {"q": "Person 16 kommt aus Spanien.", "answer": False, "explain": "„Aber ich bin nicht aus Spanien. Aus Polen.“", "t": t("Aus Polen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II", "instruction_de": "Ergänzen Sie wäre, wären, hättest oder würdest.", "instruction_en": "Fill in.", "items": [
   {"q": "Mein größter Wunsch ___ ein Haus am Meer.", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Eisbären ___ auch okay.", "answers": ["wären"], "explain": "Plural: wären."},
   {"q": "Stell dir vor, du ___ morgen Geburtstag.", "answers": ["hättest"], "explain": "haben → hättest."},
   {"q": "Was ___ du dir wünschen?", "answers": ["würdest"], "explain": "du würdest."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "wünschen und träumen", "instruction_de": "Ergänzen Sie mir, dir, von oder wovon.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich wünsche ___ eine Gitarre.", "answers": ["mir"], "explain": "ich → mir (Dativ)."},
   {"q": "Was wünschst du ___?", "answers": ["dir"], "explain": "du → dir."},
   {"q": "Ich träume ___ einer Profiausrüstung.", "answers": ["von"], "explain": "träumen von + Dativ."},
   {"q": "___ träumst du?", "answers": ["Wovon"], "explain": "wo(r)- + von."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "um … zu oder damit?", "instruction_de": "Ergänzen Sie um oder damit.", "instruction_en": "Fill in um or damit.", "items": [
   {"q": "Wir machen einen Sprachkurs, ___ Deutsch zu lernen.", "answers": ["um"], "explain": "gleiches Subjekt."},
   {"q": "Es muss kalt werden, ___ die Förde zufriert.", "answers": ["damit"], "explain": "anderes Subjekt."},
   {"q": "Sie bleibt in Deutschland, ___ hier zu arbeiten.", "answers": ["um"], "explain": "gleiches Subjekt."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["wäre", "Mein größter Wunsch", "eine Reise nach Irland."], "answer": "Mein größter Wunsch wäre eine Reise nach Irland.", "alt": []},
   {"words": ["mir", "Ich", "eine Kamera.", "wünsche"], "answer": "Ich wünsche mir eine Kamera.", "alt": []},
   {"words": ["seit Jahren", "Ich", "von einer Ausrüstung.", "träume"], "answer": "Ich träume seit Jahren von einer Ausrüstung.", "alt": ["Seit Jahren träume ich von einer Ausrüstung."]},
   {"words": ["Was", "dir", "du", "wünschen?", "würdest"], "answer": "Was würdest du dir wünschen?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„schweinekalt“", "options": ["sehr kalt", "ein bisschen kalt", "warm"], "answer": 0, "explain": "schweine- = sehr (ugs.).", "t": t("schweinekalt")},
   {"q": "„Ich weiß nicht, was ich mit dem Wetter anfangen soll.“", "options": ["Ich weiß nicht, was ich damit machen soll.", "Ich weiß nicht, wann es anfängt.", "Ich mag das Wetter sehr."], "answer": 0, "explain": "anfangen mit = etwas damit tun.", "t": t("anfangen soll")},
   {"q": "„Okay, abgefahren.“", "options": ["verrückt, krass", "weggefahren", "langweilig"], "answer": 0, "explain": "abgefahren (ugs.) = verrückt, toll.", "t": t("abgefahren")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein größter Wunsch", "instruction_de": "Schreiben Sie 80–100 Wörter: Was ist Ihr größter Wunsch oder Traum? Seit wann träumen Sie davon? Was tun Sie, um ihn zu erfüllen?", "instruction_en": "Write 80–100 words about your biggest wish or dream.",
   "items": [{"q": "Wunsch – seit wann – warum – was ich dafür tue"}],
   "model": "Mein größter Traum wäre ein Jahr in Kanada. Ich träume davon, seit ich als Kind einen Film über die Rocky Mountains gesehen habe. Ich wünsche mir Natur, Seen, Wälder und vielleicht sogar Bären – aus sicherer Entfernung natürlich! Im Winter würde ich gern Schlittschuh laufen und im Sommer wandern. Um mir den Traum zu erfüllen, spare ich jeden Monat ein bisschen Geld, und ich lerne Französisch, damit ich auch in Québec arbeiten kann. Spätestens in drei Jahren möchte ich fahren."}],
 speaking_mission={"goal": "Spiel: „Ein Wunsch frei“. Fragen Sie drei Personen nach ihrem größten Wunsch und erzählen Sie der Gruppe davon. / Ask three people about their wish.",
  "prep": ["Wenn du einen Wunsch frei hättest …?", "Wovon träumst du?", "Was wünschst du dir zum Geburtstag?"],
  "starters": ["Mein größter Wunsch wäre …", "Ich träume von …", "Ich wünsche mir …", "Stell dir vor, du hättest …", "Damit kann ich nichts anfangen."],
  "checklist": ["I used Konjunktiv II.", "I used sich wünschen with mir/dir.", "I used träumen von.", "I reported others' wishes."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich wünsche ___ einen Hund.", "a": "mir"}, {"q": "Ich träume ___ einer Reise.", "a": "von"}, {"q": "Mein größter Wunsch ___ … (Konj. II)", "a": "wäre"},
   {"q": "Was bedeutet „zufrieren“?", "a": "zu Eis werden"}, {"q": "Gegenteil von „spätestens“?", "a": "frühestens"}, {"q": "um … zu oder damit: Es muss kalt sein, ___ der See zufriert.", "a": "damit"}, {"q": "Was ist ein Stativ?", "a": "ein Ständer für die Kamera"}],
  "can_do": ["I can talk about dreams and wishes.", "I can use sich wünschen / träumen von.", "I can express unreal wishes.", "I can talk about cold weather."]},
 sprachmemo={"prompts": ["Was ist Ihr größter Wunsch?", "Wenn Sie einen Wunsch frei hätten, was würden Sie sich wünschen?", "Wovon haben Sie als Kind geträumt?", "Wie finden Sie den Winter?"]},
 culture_note={"title": "Kiel und die Kieler Förde", "text": "Kiel is the capital of Schleswig-Holstein, Germany's northernmost federal state. The city lies at the end of the Kieler Förde, a long, narrow inlet of the Baltic Sea (Ostsee). Because the Baltic is brackish – less salty than the ocean – parts of the Förde can freeze in very cold winters, but this is rare. Kiel is known for the Kieler Woche, one of the largest sailing events in the world, held every June, and for the Kiel Canal (Nord-Ostsee-Kanal), one of the busiest artificial waterways in the world. Swimming in the Baltic usually starts in late May or June – the end of March would be very brave."})
