"""ep110 – What do Germans eat? | Easy German 281"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(110, "imzzBUZgQKE", "What do Germans eat? | Easy German 281", 588, ads=[(555, 576, "Membership plug and subscribe")])
H, J, P = "Cari", "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, Leute! Wir stehen hier gerade vor unserem Lieblingsrestaurant in Berlin. Janusch, wie oft bist du hier?", unc("ASR: 'janisch'")),
 (J, "Ich esse hier tatsächlich jeden Tag, und jeden Tag ist es super lecker. Es ist das beste chinesische Restaurant in Berlin."),
 (H, "Und kochst du auch manchmal selber?"), (J, "Mache ich auch, aber eher Mikrowelle: Sachen aufwärmen.", unc("Partly unclear")),
 (H, "Okay. Wir wollen heute wissen: Leben alle Menschen in Berlin so wie Janusch, oder kochen die Leute viel zu Hause? Gehen sie raus? Hier gibt es natürlich eine riesige Auswahl an verschiedenen Möglichkeiten, und wir fragen deshalb heute die Menschen in Berlin: Was isst du, wie isst du, wann isst du, wo isst du? Janusch, los geht's!", unc("Partly unclear")),
 (J, "Ja. Vergiss nicht: Man ist, was man isst."),
 (H, "Was isst man in Deutschland?"), (P(1), "In Deutschland? Currywurst. Nur Currywurst.", unc("Partly unclear")),
 (H, "Und die gute von Konnopke. Das ist wohl einer der ersten Stände, die überhaupt Currywurst verkauft haben. Stimmt das? Erzählen Sie uns etwas davon.", unc("ASR: 'conoco'; the well-known Konnopke's Imbiss")),
 (P(2), "Also, meiner Familie gehört der Laden, und wir betreiben den Laden derzeit in der zweiten und dritten Generation. Ich bin der Nachfolger der vierten Generation. Uns gibt es seit 1930 mit der Familie und seit 1960 hier an dem festen Standort.", unc("Partly unclear")),
 (P(2), "Ab und an, wenn mich dann der Heißhunger überkommt, dann esse ich auch eine Currywurst.", unc("Partly unclear")),
 (H, "Ja, das kenne ich. Ich habe auch manchmal so richtig Heißhunger auf Currywurst, und dann holen wir uns hier was zu essen.", unc("Partly unclear")),
 (P(3), "Deutsche? Kartoffeln."), (P(4), "Spinat."), (P(5), "Pizza, Pasta."), (P(6), "Rosenkohl."),
 (P(7), "Das ist eine gute Frage. In Deutschland ist eigentlich italienisch: Pizza, Pasta."), (P(8), "Brot, Käse, Salami. Hm, Frischkäse auf jeden Fall."),
 (P(9), "Wenig Deutsches mehr. Ich glaube, das Hauptessen ist mit Döner, Pizza, Spaghetti. Also, wenn ich jetzt an ein deutsches Essen in Berlin denke, fallen mir wenig Restaurants ein, in denen ich tatsächlich noch wirklich gutes deutsches Essen bekomme. Von daher: Wir sind ja Multikulti-Stadt.", unc("Partly unclear")),
 (P(10), "Jetzt stehe ich in einer Bäckerei und esse mein Frühstück, eine Rolle, und es schmeckt sehr lecker.", unc("Learner German; partly unclear")),
 (H, "Was essen Deutsche?"), (P(11), "Das ist eine schwierige Frage. Man muss, glaube ich, erst mal unterscheiden zwischen Männern und Frauen. Also, die Männer essen gerne, glaube ich, Rührei mit Speck oder mit Schinken und so. Die Frauen, glaube ich, so im letzten Trend eher so ein bisschen mit Müsli und Joghurt und Obst. Also, ich habe das Gefühl, dass die deutschen Frauen so ein bisschen sehr gesundheitsbewusst sind.", unc("ASR: 'räume ein mit speck'")),
 (P(12), "Joghurt und Quark und Milch.", unc("Partly unclear")), (P(13), "Äpfel.", unc("Partly unclear")),
 (H, "Was magst du zum Frühstück?"), (P(14), "Ich mag einfach nur Käse."), (H, "Ist das immer noch türkisch oder deutsch oder gemischt?"),
 (P(14), "Ja, ich glaube, das ist schon gemischt. Zu Hause ist es ja so, das Türkische. Aber draußen so eine Käseplatte, ganz lecker.", unc("Partly unclear")),
 (H, "Was essen die Deutschen?"), (P(15), "Ich glaube, sie gehen am liebsten zum Italiener. Aber wenn ich jetzt zu meinen Eltern fahre, aufs Dorf, dann würde es sehr viel Fleisch geben, mit Brot. So kalte Platten, ja, mit viel Butter.", unc("Partly unclear")),
 (H, "Und führen Sie die Tradition noch fort? Kochen Sie selber zu Hause?"), (P(15), "Nein, gar nicht. Ich koche gar nicht selber zu Hause. Eher Brote schmiere ich mir manchmal, aber dann eher mit wenig Wurst."),
 (H, "Und was kochst du? Kochst du alleine?"), (P(16), "Ich habe gestern gerade erst ein Hühnerfrikassee gemacht. Ich freue mich mega darauf, jetzt hochzugehen und das zu essen.", unc("Partly unclear")),
 (H, "Wie lange lebst du in Deutschland?"), (P(17), "42 Jahre."), (H, "Das ist eine ganze Menge. Und wie viel von der deutschen Küche hat sich quasi bei dir eingeschlichen?"),
 (P(17), "Beim Frühstück ist es so, dass ich auch gerne Bauernfrühstück esse. Es hat sich schon doch einiges eingeschlichen: Butter und Marmelade, seit meiner Kindheit. Das haben wir damals in der türkischen Frühstückskultur nicht so ausgeprägt gehabt. Zumindest haben wir auch Marmelade gehabt, aber hier in Deutschland habe ich das kennengelernt.", unc("Partly unclear")),
 (H, "Und wenn es jetzt keine Grillwurst ist, was ist das Typische, was Sie mit Ihrer Familie in Ihrem Haus kochen?"),
 (P(18), "Das Typische, was es bei uns auf den Tisch gibt, das sind eigentlich eher auch so deutsche Gerichte. Also Kartoffeln, also Bratkartoffeln zum Beispiel, mit Spinat, oder gekochte Eier mit Senfsoße und Kartoffeln. Also schon so Sachen, die meine Oma früher schon gerne gekocht hat.", unc("Partly unclear")),
 (H, "Was kochen Sie denn zum Beispiel?"), (P(19), "Kartoffeln mit Blumenkohl und Senfsoße. Und Spaghetti bolognese kochen wir, oder wir kochen Fischstäbchen mit Kartoffelsalat und Gurkensalat. Und wir kochen Suppe, und wir kochen Milchreis, und wir machen auch Pizza selber, machen den Teig selber.", unc("ASR: 'bogen salat'")),
 (P(20), "Grünkohl, ja. Kasseler."), (P(21), "Kartoffelpuffer."),
 (H, "Wie viele Mahlzeiten essen Sie am Tag?"), (P(22), "Zwischen einer und drei, unterschiedlich. Oft nur eine. Keine Zeit oder keine Lust dazu, durch die Arbeit.", unc("Partly unclear")),
 (P(23), "Zum Beispiel Frühstück, Mittag, Nachmittagskaffee und ein Abendbrot. Also, ich bin eine Fressmaschine. Ich esse viermal am Tag.", unc("Partly unclear")), (H, "Ich möchte das auch gerne können."),
 (H, "Treffen Sie sich mit der Familie am Tisch zum Essen?"), (P(24), "Leider nur am Wochenende. Unter der Woche bleibt leider gar keine Zeit dafür. Also zum Frühstück und zum Abendessen.", unc("Partly unclear")),
 (P(25), "Ja, nur wenn ich meine Eltern besuche."),
 (P(26), "Käsespätzle."), (H, "Und was bleibt bei dir noch aus der türkischen Küche? Was machst du aus der türkischen Küche?"), (P(14), "Mein Lieblingseintopf.", unc("Partly unclear; dish name not clear")),
 (H, "Wir haben gerade einen Laden besucht. Der Mann wollte mit uns nicht vor der Kamera sprechen, hat uns aber ein sehr leckeres Essen geschenkt. Und ich glaube, wir werden dieses Thema öfter bearbeiten.", unc("ASR: 'schalast'")),
 (H, "Wir haben jetzt auf der Straße rausgefunden, wie der typische Deutsche oder der typische Berliner isst. Würdest du sagen, nach deinen neuen Erkenntnissen bist du auch ein Durchschnittsdeutscher? Ja oder nein?"),
 (J, "Nein, ganz entschieden nein. Aber vielleicht so ein bisschen Durchschnittsberliner. Ich esse nämlich meistens draußen. Es gibt nämlich ganz viele leckere und billige Restaurants. Ich esse ein gutes Frühstück. Meistens hole ich mir das Frühstück vom Bäcker, und den Rest stecke ich in die Mikrowelle."),
 (H, "Ja. Also, das muss man noch dazu sagen: In Berlin ist es wirklich günstiger als in vielen anderen großen Städten in der Welt, zu essen. Hier kann man tatsächlich rausgehen und für fünf bis zehn Euro eine sehr gute Mahlzeit haben. Also, das solltet ihr noch wissen: Wenn ihr hört, dass viele Leute im Restaurant essen, ist das nicht unbedingt so, dass alle hier superreich sind, aber es ist wirklich gut und günstig."),
 (H, "Tschüss und bis bald! Und nicht vergessen: Man ist, was man isst."),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews; the auto-captions are often very garbled (food names, speaker changes). Only passages with a clear meaning are printed; the rest is omitted.", "medium"),
          (0, "janisch", "Janusch", "ASR (name)", "high"), (16, "er soll mikrowellen lässig sachen aufwärmen ist deutlich wir", "aber eher Mikrowelle: Sachen aufwärmen", "ASR", "low"),
          (40, "was ist so beziehungsweise", "Was isst du", "ASR", "medium"), (62, "karl wurst nur currywurst", "Currywurst. Nur Currywurst.", "ASR", "medium"),
          (70, "conoco", "Konnopke", "ASR; name of the snack stand shown in the video", "medium"), (93, "und des musicals auch zu hause", "(omitted)", "Unclear", "low"),
          (149, "ich gucke auch gerade zur geschwister jung", "(omitted)", "Unclear", "low"), (164, "rolle und er schmeckt", "eine Rolle, und es schmeckt", "Learner German", "low"),
          (180, "räume ein mit speck", "Rührei mit Speck", "ASR", "medium"), (195, "ein joghurt 4 und kwak auch und milch", "Joghurt und Quark und Milch", "ASR", "low"),
          (204, "verlaufe gegessen äpfel gemein die fällt so viel ein", "Äpfel.", "Unclear", "low"), (213, "frisch ich mag einfach nur käse desto ist so", "Frühstück? Ich mag einfach nur Käse.", "ASR", "low"),
          (228, "kaffeebohnen oder so", "(omitted)", "Unclear", "low"), (236, "die deutschen effenberg ein italienisch", "(omitted)", "Unclear", "low"),
          (269, "und wenn du in afrika hat sich auch zu essen", "(omitted)", "Unclear", "low"), (278, "40 eine 42 jahre", "42 Jahre", "Self-correction", "medium"),
          (286, "ein geschlecht eingeschlichen", "eingeschlichen", "ASR", "high"), (293, "und royal gibt es da zwar überall und so", "(omitted)", "Unclear", "low"),
          (310, "so wird er hat mir am arsch aprikosen am rad und muttern es ist also ein klassiker sicherheit dazu", "(omitted)", "Unclear (garbled; possibly fruit names and a vulgar-sounding ASR error)", "low"),
          (356, "bogen salat", "Gurkensalat", "ASR", "low"), (373, "abstauber", "(omitted)", "Unclear", "low"), (398, "so gegen 34 … plane jetzt frühstück haben so macht zu hause und das sei ja das ist ja interessant das ist eine gute idee abzunehmen", "(omitted)", "Unclear", "low"),
          (412, "nachmittagsstunde … fräsmaschine ich als vier mal", "Nachmittagskaffee … Fressmaschine. Ich esse viermal", "ASR", "low"), (421, "im winter ein paar mehr und mal weniger", "(omitted)", "Unclear", "low"),
          (428, "zum rissen", "zum Essen", "ASR", "medium"), (453, "das kenne ich nicht wusste hier irgendwann ja ja da wollen wir klar also ist mein highlight ja noch was drüben alles an oben ein töpfer frischfisch ja leute ich komme vom aussehen sprüchen vor allen dingen in hamburg gerne werke", "(omitted)", "Unclear", "low"),
          (484, "eine base die verlassen laden besucht … schalast", "einen Laden besucht … Essen", "ASR", "low"), (499, "wir haben uns straße jetzt rausgefunden", "Wir haben jetzt auf der Straße rausgefunden", "ASR", "medium")]:
    c.log(*a)
V = c.vocab
V("Lieblingsrestaurant", "Nomen", "favourite restaurant", "Wir stehen hier gerade vor unserem Lieblingsrestaurant in Berlin.", "Mein Lieblingsrestaurant ist ein kleiner Vietnamese.", article="das", plural="die Lieblingsrestaurants", group="Restaurant")
V("aufwärmen", "Verb, trennbar", "to heat up", "aber eher Mikrowelle: Sachen aufwärmen", "Ich wärme die Suppe von gestern auf.", group="Kochen", forms="wärmt auf – hat aufgewärmt")
V("Auswahl", "Nomen", "choice, selection", "Hier gibt es natürlich eine riesige Auswahl an verschiedenen Möglichkeiten", "Der Laden hat eine große Auswahl an Käse.", article="die", plural="die Auswahlen", group="Einkaufen")
V("Man ist, was man isst.", "Redewendung", "You are what you eat.", "Vergiss nicht: Man ist, was man isst.", "Iss mehr Gemüse – man ist, was man isst!", level="expression", group="Ernährung")
V("Currywurst", "Nomen", "curry sausage", "Currywurst. Nur Currywurst.", "Eine Currywurst mit Pommes, bitte!", article="die", plural="die Currywürste", group="Gerichte")
V("betreiben", "Verb", "to run (a business)", "wir betreiben den Laden derzeit in der zweiten und dritten Generation", "Sie betreibt ein kleines Café.", group="Wirtschaft", forms="betreibt – betrieb – hat betrieben")
V("Generation", "Nomen", "generation", "in der zweiten und dritten Generation", "Die Firma ist in der dritten Generation.", article="die", plural="die Generationen", group="Familie")
V("Standort", "Nomen", "location, site", "seit 1960 hier an dem festen Standort", "Die Firma hat einen neuen Standort.", article="der", plural="die Standorte", group="Wirtschaft")
V("Heißhunger", "Nomen", "craving", "Ich habe auch manchmal so richtig Heißhunger auf Currywurst", "Abends habe ich oft Heißhunger auf Schokolade.", article="der", plural="(kein Plural)", group="Ernährung", note="Heißhunger auf + Akk.")
V("Rosenkohl", "Nomen", "Brussels sprouts", "Rosenkohl.", "Rosenkohl mögen viele Kinder nicht.", article="der", plural="(kein Plural)", group="Gemüse")
V("Frischkäse", "Nomen", "cream cheese", "Hm, Frischkäse auf jeden Fall.", "Ich esse Frischkäse aufs Brötchen.", article="der", plural="(kein Plural)", group="Frühstück")
V("Rührei", "Nomen", "scrambled eggs", "die Männer essen gerne, glaube ich, Rührei mit Speck", "Zum Frühstück gibt es Rührei.", article="das", plural="die Rühreier", group="Frühstück")
V("Speck", "Nomen", "bacon", "Rührei mit Speck oder mit Schinken", "Die Suppe ist mit Speck.", article="der", plural="(kein Plural)", group="Fleisch")
V("gesundheitsbewusst", "Adj.", "health-conscious", "dass die deutschen Frauen so ein bisschen sehr gesundheitsbewusst sind", "Er lebt sehr gesundheitsbewusst.", group="Ernährung")
V("Quark", "Nomen", "quark (fresh curd cheese)", "Joghurt und Quark und Milch.", "Quark mit Obst ist ein gesunder Snack.", article="der", plural="(kein Plural)", group="Frühstück")
V("Käseplatte", "Nomen", "cheese platter", "Aber draußen so eine Käseplatte, ganz lecker.", "Als Vorspeise nehmen wir eine Käseplatte.", article="die", plural="die Käseplatten", group="Gerichte")
V("zum Italiener gehen", "Ausdruck", "to go to an Italian restaurant", "Ich glaube, sie gehen am liebsten zum Italiener.", "Heute Abend gehen wir zum Italiener.", level="expression", group="Restaurant", note="also: zum Griechen, zum Chinesen")
V("eine Tradition fortführen", "Ausdruck", "to continue a tradition", "Und führen Sie die Tradition noch fort?", "Wir führen die Tradition unserer Großeltern fort.", level="expression", group="Kultur")
V("Brote schmieren", "Ausdruck", "to make sandwiches", "Eher Brote schmiere ich mir manchmal", "Morgens schmiere ich mir zwei Brote für die Arbeit.", level="expression", group="Essen")
V("sich einschleichen", "Verb, trennbar", "to creep in", "wie viel von der deutschen Küche hat sich quasi bei dir eingeschlichen?", "Da hat sich ein Fehler eingeschlichen.", level="extra", group="Kultur", forms="schleicht sich ein – hat sich eingeschlichen")
V("ausgeprägt", "Adj.", "pronounced, marked", "Das haben wir damals in der türkischen Frühstückskultur nicht so ausgeprägt gehabt.", "Sie hat einen ausgeprägten Sinn für Humor.", group="Kultur")
V("Gericht", "Nomen", "dish (meal)", "das sind eigentlich eher auch so deutsche Gerichte", "Mein Lieblingsgericht ist Lasagne.", article="das", plural="die Gerichte", group="Gerichte", note="also: das Gericht = court")
V("Bratkartoffeln", "Nomen, Plural", "fried potatoes", "Also Kartoffeln, also Bratkartoffeln zum Beispiel, mit Spinat", "Zu den Bratkartoffeln gibt es Spiegelei.", article="die", plural="die Bratkartoffeln", group="Gerichte")
V("Teig", "Nomen", "dough", "machen den Teig selber", "Der Teig muss eine Stunde ruhen.", article="der", plural="die Teige", group="Kochen")
V("Mahlzeit", "Nomen", "meal", "Wie viele Mahlzeiten essen Sie am Tag?", "Das Frühstück ist die wichtigste Mahlzeit.", article="die", plural="die Mahlzeiten", group="Ernährung", note="„Mahlzeit!“ = Gruß zur Mittagszeit")
V("Abendbrot", "Nomen", "supper (bread-based evening meal)", "Zum Beispiel Frühstück, Mittag, Nachmittagskaffee und ein Abendbrot.", "Zum Abendbrot gibt es Brot mit Käse.", article="das", plural="(kein Plural)", group="Ernährung")
V("Erkenntnis", "Nomen", "insight, finding", "nach deinen neuen Erkenntnissen", "Das ist eine wichtige Erkenntnis.", article="die", plural="die Erkenntnisse", group="Denken")
V("günstig", "Adj.", "inexpensive, good value", "In Berlin ist es wirklich günstiger als in vielen anderen großen Städten in der Welt, zu essen.", "Das Mittagsmenü ist sehr günstig.", group="Geld", note="= preiswert")
c.grammar_lib("relativ_was", ["Man ist, was man isst.", "Also schon so Sachen, die meine Oma früher schon gerne gekocht hat.", "das Typische, was es bei uns auf den Tisch gibt"],
 new=["Ich esse, was mir schmeckt.", "Das ist alles, was ich koche.", "Das Beste, was ich je gegessen habe, war Omas Kuchen."],
 note="After das Typische, das Beste, alles, etwas, nichts the relative pronoun is was.", title_en="Relative clauses with was: das Typische, was …")
c.grammar_lib("superlativ", ["Es ist das beste chinesische Restaurant in Berlin.", "Ich glaube, sie gehen am liebsten zum Italiener."],
 new=["Das ist die beste Currywurst der Stadt.", "Am liebsten esse ich Pizza.", "Das Frühstück ist die wichtigste Mahlzeit."],
 note="gut – besser – am besten / der, die, das beste; gern – lieber – am liebsten.", title_en="Superlative: das beste Restaurant, am liebsten")
c.grammar_lib("haeufigkeit", ["Ich esse hier tatsächlich jeden Tag", "Oft nur eine.", "Leider nur am Wochenende. Unter der Woche bleibt leider gar keine Zeit dafür."],
 new=["Ich koche dreimal pro Woche.", "Am Wochenende frühstücken wir zusammen.", "Ab und zu esse ich eine Currywurst."],
 note="Frequency: jeden Tag, viermal am Tag, oft, manchmal, ab und an / ab und zu, nur am Wochenende, unter der Woche.", title_en="How often? jeden Tag, ab und zu, unter der Woche")
t = c.t
c.write(
 title_de="Was essen die Deutschen?", title_en="What do Germans eat?",
 hook="Currywurst, potatoes, Brussels sprouts – or rather pizza and döner? Cari and Janusch ask Berliners what Germans really eat. The owner of a famous currywurst stand tells his family story, a Turkish Berliner describes how butter and jam crept into her breakfast, and one man eats four meals a day.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann über Essgewohnheiten sprechen.", "en": "I can talk about eating habits."},
  {"de": "Ich kenne typische deutsche Gerichte.", "en": "I know typical German dishes."},
  {"de": "Ich verwende was als Relativpronomen.", "en": "I use 'was' as a relative pronoun."},
  {"de": "Ich sage, wie oft ich etwas esse.", "en": "I say how often I eat something."}],
 toc={"kommunikation": ["über Essen sprechen", "Gewohnheiten beschreiben", "Gerichte empfehlen"], "wortschatz": ["Gerichte", "Frühstück", "Mahlzeiten"], "grammatik": ["was als Relativpronomen", "Superlativ", "Häufigkeit"], "aussprache": ["Komposita betonen: KÄSEplatte"], "landeskunde": "Currywurst, Döner und Abendbrot", "film": "What do Germans eat?"},
 meet_episode={"intro": "Cari and Janusch – who eats Chinese food every day – ask Berliners what, when and where they eat, and what is typically German on their plates.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Janusch", "role": "host"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Street interviews.",
  "before_watch": ["What do you think Germans eat?", "How many meals do you eat a day?", "Do you cook or eat out?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where does Janusch eat every day?", "options": ["At a Chinese restaurant", "At home", "At a currywurst stand"], "answer": 0},
   {"q": "Which food is mentioned most as 'German'?", "options": ["Potatoes and currywurst", "Sushi", "Tacos"], "answer": 0},
   {"q": "Why do many Berliners eat out?", "options": ["It's good and cheap", "They are rich", "They can't cook"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Since when has the currywurst family business existed?", "options": ["1930", "1960", "1990"], "answer": 0, "t": t("seit 1930")},
   {"q": "What do men eat for breakfast, according to Person 11?", "options": ["Scrambled eggs with bacon", "Muesli", "Fruit"], "answer": 0, "t": t("Rührei")},
   {"q": "How long has Person 17 lived in Germany?", "options": ["42 years", "12 years", "4 years"], "answer": 0, "t": t("42 Jahre")},
   {"q": "What did she get to know in Germany?", "options": ["Butter and jam for breakfast", "Coffee", "Bread"], "answer": 0, "t": t("Butter und Marmelade")},
   {"q": "How much is a good meal in Berlin, says Cari?", "options": ["5 to 10 euros", "20 to 30 euros", "1 euro"], "answer": 0, "t": t("fünf bis zehn Euro")}]}},
 vocab_map={"title": "Essen in Deutschland", "groups": [
   {"label": "Gerichte", "items": ["die Currywurst", "das Gericht", "die Bratkartoffeln", "die Käseplatte", "der Rosenkohl", "der Speck", "das Rührei", "der Teig"]},
   {"label": "Frühstück und Mahlzeiten", "items": ["der Frischkäse", "der Quark", "Brote schmieren", "die Mahlzeit", "das Abendbrot", "der Heißhunger", "gesundheitsbewusst", "Man ist, was man isst."]},
   {"label": "Restaurant und Laden", "items": ["das Lieblingsrestaurant", "zum Italiener gehen", "die Auswahl", "betreiben", "der Standort", "die Generation", "günstig"]},
   {"label": "Kultur und Sonstiges", "items": ["aufwärmen", "eine Tradition fortführen", "sich einschleichen", "ausgeprägt", "die Erkenntnis"]}]},
 pronunciation={"focus": "Komposita betonen: KÄSEplatte", "explanation": "In German compound nouns the first part carries the main stress: KÄSEplatte, BRATkartoffeln, ROSENkohl, FRISCHkäse, LIEBLINGSrestaurant. The article comes from the last part: die Platte → die Käseplatte.",
  "items": [{"de": "die Käseplatte", "note": "KÄ-se-plat-te"}, {"de": "die Bratkartoffeln", "note": "BRAT-kar-tof-feln"}, {"de": "der Rosenkohl", "note": "RO-sen-kohl"}, {"de": "das Lieblingsrestaurant", "note": "LIEB-lings-…"}],
  "task": "Sagen Sie laut: „Zum Abendbrot gibt es Bratkartoffeln mit Rührei und eine Käseplatte.“"},
 real_life=[{"title": "An der Imbissbude", "context": "Sie bestellen Currywurst. / Ordering at a snack stand.", "lines": [
   {"speaker": "Verkäufer", "text": "Was darf's sein?"}, {"speaker": "Sie", "text": "Eine Currywurst mit Pommes, bitte."},
   {"speaker": "Verkäufer", "text": "Mit oder ohne Darm?"}, {"speaker": "Sie", "text": "Mit, bitte. Und welche Soße ist am beliebtesten?"},
   {"speaker": "Verkäufer", "text": "Die scharfe. Die ist unser Klassiker."}, {"speaker": "Sie", "text": "Dann nehme ich die. Was macht das?"}]},
  {"title": "Was gibt's heute?", "context": "Familie am Wochenende. / Family at the weekend.", "lines": [
   {"speaker": "Tochter", "text": "Mama, was kochen wir heute?"}, {"speaker": "Mutter", "text": "Was Oma immer gekocht hat: Kartoffeln mit Spinat und Spiegelei."},
   {"speaker": "Tochter", "text": "Schon wieder? Können wir nicht Pizza selber machen?"}, {"speaker": "Mutter", "text": "Gut, aber dann machst du den Teig."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Heißhunger", "plötzlicher starker Appetit"], ["das Abendbrot", "Abendessen mit Brot"], ["Brote schmieren", "Butter und Belag aufs Brot tun"], ["aufwärmen", "wieder warm machen"], ["die Mahlzeit", "Frühstück, Mittag- oder Abendessen"], ["gesundheitsbewusst", "achtet auf gesundes Essen"], ["günstig", "nicht teuer"], ["zum Italiener gehen", "in ein italienisches Restaurant gehen"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer isst was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie macht Janusch sein Essen zu Hause?", "options": ["in der Mikrowelle", "auf dem Grill", "im Ofen"], "answer": 0, "explain": "„… eher Mikrowelle …“", "t": t("Mikrowelle")},
   {"q": "Seit wann steht der Currywurst-Stand am festen Standort?", "options": ["seit 1960", "seit 1930", "seit 2000"], "answer": 0, "explain": "„… seit 1960 hier …“", "t": t("seit 1960")},
   {"q": "Was hat Person 16 gestern gekocht?", "options": ["Hühnerfrikassee", "Suppe", "Pizza"], "answer": 0, "explain": "„… ein Hühnerfrikassee …“", "t": t("Hühnerfrikassee")},
   {"q": "Wann isst Person 24 mit der Familie?", "options": ["nur am Wochenende", "jeden Abend", "nie"], "answer": 0, "explain": "„Leider nur am Wochenende.“", "t": t("nur am Wochenende")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 9 findet in Berlin viele gute deutsche Restaurants.", "answer": False, "explain": "„… fallen mir wenig Restaurants ein …“", "t": t("wenig Restaurants")},
   {"q": "Bei den Eltern auf dem Dorf gibt es viel Fleisch und Brot.", "answer": True, "explain": "„… sehr viel Fleisch geben, mit Brot.“", "t": t("aufs Dorf")},
   {"q": "Person 23 isst nur einmal am Tag.", "answer": False, "explain": "„Ich esse viermal am Tag.“", "t": t("viermal am Tag")},
   {"q": "Janusch meint, er ist ein Durchschnittsdeutscher.", "answer": False, "explain": "„Nein, ganz entschieden nein.“", "t": t("ganz entschieden nein")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "was oder das/die?", "instruction_de": "Ergänzen Sie das Relativpronomen.", "instruction_en": "Relative pronoun.", "items": [
   {"q": "Man ist, ___ man isst.", "answers": ["was"], "explain": "was."},
   {"q": "Das Typische, ___ es bei uns gibt, sind Kartoffeln.", "answers": ["was"], "explain": "nach das Typische → was."},
   {"q": "Das sind Sachen, ___ meine Oma gekocht hat.", "answers": ["die"], "explain": "Plural Nomen → die."},
   {"q": "Das ist alles, ___ ich kochen kann.", "answers": ["was"], "explain": "nach alles → was."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie den Superlativ.", "instruction_en": "Superlative.", "items": [
   {"q": "Es ist das ___ chinesische Restaurant in Berlin. (gut)", "answers": ["beste"], "explain": "das beste."},
   {"q": "Sie gehen am ___ zum Italiener. (gern)", "answers": ["liebsten"], "explain": "am liebsten."},
   {"q": "Das Frühstück ist die ___ Mahlzeit. (wichtig)", "answers": ["wichtigste"], "explain": "die wichtigste."}]},
  {"id": "6", "type": "gap", "skill": "Wortschatz", "title_de": "Wie oft?", "instruction_de": "Ergänzen Sie.", "instruction_en": "How often?", "items": [
   {"q": "Janusch isst ___ Tag im Restaurant.", "answers": ["jeden"], "explain": "jeden Tag."},
   {"q": "Ich esse vier___ am Tag.", "answers": ["mal"], "explain": "viermal."},
   {"q": "Unter der ___ habe ich keine Zeit.", "answers": ["Woche"], "explain": "unter der Woche = Montag bis Freitag."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["Heißhunger", "Ich habe", "auf Currywurst.", "manchmal"], "answer": "Ich habe manchmal Heißhunger auf Currywurst.", "alt": []},
   {"words": ["am Tag?", "Wie viele", "essen Sie", "Mahlzeiten"], "answer": "Wie viele Mahlzeiten essen Sie am Tag?", "alt": []},
   {"words": ["selber.", "den Teig", "Wir machen"], "answer": "Wir machen den Teig selber.", "alt": []},
   {"words": ["was", "Man ist,", "man isst."], "answer": "Man ist, was man isst.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Es hat sich einiges eingeschlichen.“", "options": ["Langsam ist etwas Neues dazugekommen.", "Etwas wurde gestohlen.", "Etwas ist verschwunden."], "answer": 0, "explain": "sich einschleichen = langsam hineinkommen.", "t": t("eingeschlichen")},
   {"q": "„Ich bin eine Fressmaschine.“ (ugs., Spaß)", "options": ["Ich esse sehr viel.", "Ich koche gern.", "Ich esse wenig."], "answer": 0, "explain": "fressen = (Tiere) essen; scherzhaft.", "t": t("Fressmaschine")},
   {"q": "„Wir betreiben den Laden in der dritten Generation.“", "options": ["Schon die Großeltern hatten den Laden.", "Der Laden ist neu.", "Der Laden ist geschlossen."], "answer": 0, "explain": "Familienbetrieb.", "t": t("Generation")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Was ich esse", "instruction_de": "Schreiben Sie 60–80 Wörter: Wie viele Mahlzeiten essen Sie am Tag? Was essen Sie zum Frühstück? Kochen Sie selbst oder essen Sie draußen? Was ist ein typisches Gericht aus Ihrem Land?", "instruction_en": "Write about your eating habits.",
   "items": [{"q": "Meine Essgewohnheiten"}],
   "model": "Ich esse meistens drei Mahlzeiten am Tag. Zum Frühstück gibt es bei mir Müsli mit Joghurt und Obst, am Wochenende auch mal Rührei. Unter der Woche esse ich mittags in der Kantine, und abends koche ich selbst, meistens etwas Schnelles wie Nudeln mit Gemüse. Ab und zu gehe ich mit Freunden zum Italiener. Das Typische, was es in meinem Land gibt, ist Pho, eine vietnamesische Nudelsuppe. Die beste Pho kocht meine Mutter!"}],
 speaking_mission={"goal": "Umfrage wie im Video: Fragen Sie drei Personen, was, wann und wo sie essen. / Survey like in the video.",
  "prep": ["Was isst du?", "Wann isst du?", "Wo isst du?", "Lieblingsgericht?"],
  "starters": ["Was isst du zum Frühstück?", "Wie viele Mahlzeiten …?", "Kochst du selbst?", "Am liebsten esse ich …", "Das Typische, was es bei uns gibt, ist …"],
  "checklist": ["I asked about times and places.", "I used a frequency expression.", "I used a superlative.", "I used was as a relative pronoun."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Man ist, ___ man isst.", "a": "was"}, {"q": "Was ist „Abendbrot“?", "a": "ein (kaltes) Abendessen mit Brot"}, {"q": "Heißhunger ___ Currywurst (Präposition?)", "a": "auf"},
   {"q": "Superlativ von „gut“ vor einem Nomen?", "a": "der/die/das beste"}, {"q": "Was ist Quark?", "a": "ein weicher Frischkäse aus Milch"}, {"q": "Was kostet eine gute Mahlzeit in Berlin laut Cari?", "a": "fünf bis zehn Euro"}],
  "can_do": ["I can talk about eating habits.", "I know typical German dishes.", "I can use was in relative clauses.", "I can say how often I eat something."]},
 sprachmemo={"prompts": ["Was essen Sie zum Frühstück?", "Kochen Sie lieber selbst oder essen Sie draußen?", "Welches deutsche Gericht kennen Sie?", "Was ist das Typische, was es in Ihrem Land gibt?"]},
 culture_note={"title": "Currywurst, Döner und Abendbrot", "text": "German cuisine is very regional – Swabian Spätzle, Bavarian roast pork, North German kale (Grünkohl) – but everyday eating has become very international. The currywurst was invented in Berlin in 1949 by Herta Heuwer, and Berlin snack stands like Konnopke's have sold it for decades. The döner kebab, developed by Turkish immigrants in Berlin in the 1970s, is now one of Germany's most popular fast foods. A typical German tradition is the Abendbrot: a cold evening meal of bread, cheese, cold meats and vegetables, while the warm main meal is traditionally eaten at lunchtime."})
