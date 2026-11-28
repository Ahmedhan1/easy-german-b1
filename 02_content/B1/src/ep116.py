"""ep116 – Do you still cook? | Easy German 314"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(116, "1aVnjm-K3xQ", "Do you still cook? | Easy German 314", 658, ads=[(622, 647, "Membership plug and subscribe")])
H, J, M, P = "Cari", "Janusch", "Maria", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, Leute! Wir haben heute Besuch von Maria. Maria, woher kommst du?"), (M, "Ich komme aus Russland, also aus dem nördlichen Teil Russlands.", unc("ASR: 'auch so gut los land'")),
 (H, "Willkommen in Berlin! Und du hast heute die Ehre, mit Janusch ein neues philosophisches Thema anzugehen. Janusch, was ist das neue philosophische Thema?", unc("ASR: 'janisch'")),
 (J, "Heute fragen wir die Menschen, ob sie immer noch zu Hause regulär kochen, und wenn ja, dann was, und ob sie das gerne machen."),
 (H, "Da bin ich sehr gespannt auf die Antworten, und später möchte ich auch noch mit euch darüber sprechen, und vor allem mit Janusch, was so gekocht wird. Los geht's!"),
 (J, "Kochst du selber?"), (P(1), "Ja."), (J, "Und was kochst du so?"), (P(1), "Asiatisch, ja, doch viel. Asiatische Currys, weil es leicht ist und man alles einfach zusammenhaut.", unc("Partly unclear")),
 (P(2), "Ich koche gerne, aber ich bin nicht so geduldig. Also ich koche schnelle Sachen, die aber mit wenigen Zutaten gut schmecken."), (J, "Was ist das zum Beispiel?", unc("Partly unclear")),
 (P(2), "Gestern habe ich zum Beispiel ein Risotto gekocht, mit Risottoreis, Pilzen, Zwiebeln, Käse, geriebener Käse drüber, und das war total lecker."),
 (P(3), "Ja, also ich koche gerne Eintöpfe oder verschiedene Suppen. Oder ich koche auch gerne zum Beispiel Fleischgerichte mit Grillgemüse aus dem Ofen oder Kartoffelgerichte. Also eigentlich ziemlich viel. Auch gerne Pasta, oder ich mache mir selber eine Pizza, also mit so eigenem Teig.", unc("Partly unclear")),
 (J, "Kochen Sie jeden Tag?"), (P(4), "Morgens, ja, meist schon.", unc("Question reconstructed")), (J, "Warum morgens?"), (P(4), "Fürs Frühstück."), (J, "Und was kocht man zum Frühstück?"),
 (P(4), "Ich koche mir so einen Früchte-Getreidebrei."), (J, "Okay, das ist interessant. In der deutschen Sprache sagt man auch, dass man Kaffee kocht."), (P(4), "Ja, das stimmt. Tee kocht man auch.", unc("Partly unclear")),
 (J, "Kochen Sie noch?"), (P(5), "Nein."), (J, "Und haben Sie früher für sich gekocht, oder haben Sie nie für sich selbst gekocht?"), (P(5), "Habe ich nie."), (J, "Und was ist der Grund dafür?"), (P(5), "Kein Interesse.", unc("Partly unclear")),
 (P(6), "Wenn ich zu Hause bin, kocht die Mama, dann eher weniger. Und sonst koche ich schon für mich selber, aber dann ist doch auch hier und da mit Tiefkühlware dabei, dass ich nicht richtig für mich selbst koche. Aber ich denke, das wird jetzt ein bisschen mehr, wenn ich dann nicht mehr zu Hause lebe.", unc("Partly unclear")),
 (P(6), "Es ist mehr zubereiten und nicht richtiges Kochen. Aber so was lernt man ja mit der Zeit. Und wenn man noch bei der Mama wohnt, zu Hause, dann denke ich, dass man dann eher noch bekocht wird und das dann selber noch gar nicht so lernt. Ich möchte es auf jeden Fall lernen.", unc("Partly unclear")),
 (J, "Und was kochst du so?"), (P(7), "Verschieden. Ich koche gerne was mit Fleisch oder mit Nudeln, so was esse ich ganz gerne. Aber eigentlich auch gerne Salate oder Müsli, ungekocht. Also, ich esse auch gerne Rohkost.", unc("Partly unclear")),
 (P(8), "Ich koche nicht so viel. Also, manchmal schon. Ich habe ein Jahr allein gewohnt, und da habe ich auch relativ viel gekocht. Aber jetzt, wo ich wieder in Berlin bin, gehe ich halt sehr viel auswärts essen.", unc("Partly unclear")),
 (J, "Was kochen Sie am liebsten?"), (P(9), "Spaghetti."), (P(10), "Rouladen.", unc("ASR: 'roulette'")),
 (J, "Haben Sie zu Hause noch so etwas wie ein Abendessen mit drei Gängen und mit der ganzen Familie?", unc("Question partly unclear")),
 (P(11), "Also, es ist ganz interessant: Mein Mann ist Italiener, und wir haben sehr unterschiedliche kulturelle Prägungen, was zum Beispiel Abendbrot essen angeht. Für mich ist Abendbrot immer Brot mit Butter und Salami oder Käse oder so. Für ihn muss das Abendessen immer warm sein. Das heißt, vielleicht nicht drei Gänge, aber zumindest ein Gang, und dann noch was Süßes hinterher.", unc("Partly unclear")),
 (P(11), "Das heißt, wir streiten uns manchmal, weil ich immer sage, die Kinder müssen Brot essen. Aber das ist für ihn kein Abendbrot. Aber es ist ein Ritual, und Abendbrot ist sehr, sehr wichtig.", unc("Partly unclear")),
 (J, "Und was sind andere Sachen, die Sie sehr gerne kochen, immer wieder?"), (P(12), "Ich esse gerne Kartoffeln, also einfach Pellkartoffeln mit Quark, gemischten Salat dazu. Ich esse nicht viel Fleisch, aber ab und zu.", unc("Partly unclear")),
 (P(13), "Wenn ich koche, experimentiere ich gerne mit Gemüse, sehr gerne.", unc("Partly unclear")), (J, "Und wenn man vegan ist, kann man damit überleben?", unc("ASR: 'wegen'")),
 (P(13), "Natürlich kann man. Also, wenn man weiß, was man braucht als Ersatz von Fleisch, dann ja, natürlich kann man das. Tofu ist gut als Ersatz für Fleisch, und viele Sachen wie Hummus und viele Kräuter, wilde Kräuter vielleicht.", unc("Partly unclear; 'Tofu' inferred")),
 (J, "Als Veganer benutzen Sie nicht mal Milch?"), (P(13), "Nein. Keine Milchprodukte, kein Honig, also nichts, was von den Tieren kommt.", unc("Partly unclear")),
 (J, "Was ist dein Lieblingsgericht, wenn es schnell gehen muss?"), (P(14), "Tatsächlich indisches Curry."),
 (P(15), "Das ist schwierig. Da würde ich sagen, so ein bisschen Pasta oder einfach ein bisschen schnelles Gemüse, so eine Gemüsepfanne. Bisschen was in die Pfanne hauen.", unc("Partly unclear")),
 (J, "Und beschäftigen Sie sich auch mit der Wissenschaft dahinter, also wie viele Kalorien das hat und was gesund ist und was nicht? Oder folgen Sie einfach dem Bauchgefühl?", unc("ASR: 'dem gibt befinden'")),
 (P(16), "Ich würde sagen, beides. Also, es muss natürlich auch schmecken, und es muss mir oder den Gästen bekommen. Aber gleichzeitig schaue ich natürlich auch: Was macht überhaupt Sinn, und wie kann man sich vielleicht ein bisschen besser ernähren?", unc("Partly unclear")),
 (J, "Was ist das Aufwendigste, was du je gekocht hast?"), (P(17), "Oh Gott, das sind zwei Spiegeleier.", unc("Partly unclear")),
 (P(18), "Ich muss gerade mal nachdenken, welche Sachen ich mal so richtig krass gekocht habe. Also, ich mache mir viel Pasta und so leichtere Dinge, so Pasta mit Tomatensoße und Gemüse, das ich dann da reinschneide.", unc("Partly unclear")),
 (P(19), "Ich habe mal mit einer Freundin Lasagne zubereitet. Das war schon ein wenig schwieriger."),
 (P(20), "Es war, glaube ich, ein Bœuf bourguignon, ein französisches Gericht. Das hat vier oder fünf Stunden gedauert, in so einer Fleischpfanne. Das haben wir im Winter zum ersten Advent oder so gemacht. Das war sehr aufwendig.", unc("ASR: 'batmobil jong'")),
 (J, "Was ist typisch für die deutsche Küche, das man immer noch selber kocht?"), (P(21), "Schnitzel."), (J, "Wie geht das eigentlich?"),
 (P(21), "Also, man kauft ein Schnitzel und klopft das Stück Fleisch weich, also klopfen, panieren und braten, am besten in Butter, glaube ich.", unc("Partly unclear")),
 (J, "Welche Rituale gibt es noch in der deutschen Kultur oder Küche?"),
 (P(22), "Auf jeden Fall die Feiertage, würde ich sagen. Also Weihnachten, Ostern muss immer sehr traditionelles Essen sein, und möglichst darf sich nie was ändern. Also ich weiß von mir und meinem Bruder: Wir wollen auch immer von unseren Eltern, dass sie immer das Gleiche machen. Also Ostern meistens Kaninchen oder so, und Weihnachten eben Würstchen mit Kartoffelsalat oder Fisch. Also, das sind sehr wichtige Rituale, glaube ich, für die Deutschen, diese Feiertagsrituale.", unc("ASR: 'stütze'")),
 (P(11), "Zum Beispiel auch, dass beim Essen keiner aufsteht. Also, dass alle zusammen anfangen zu essen, dass man im besten Fall „Guten Appetit“ sagt, und dann alle essen. Und man möglichst auch nicht die ganze Zeit quatscht, sondern Essen ist auch ein bisschen Muße. Und es sollte auch nicht einfach jemand den Tisch verlassen, bevor alle fertig sind, sondern wenn dann alle sagen: „Okay, jetzt können wir aufstehen“, dann stehen wir auf. Das ist auch ein Unterschied zum Beispiel zu Italien.", unc("Partly unclear")),
 (J, "Kochen Sie noch so Gänge, dass man mit einer Suppe anfängt?"), (P(23), "Das mache ich nicht. Ich bin im Moment allein zu Hause. Das hat meine Mutter noch gekocht. Die hat oft Nachtisch gemacht, aber nicht unbedingt eine Vorspeise. Ich glaube, das wird immer weniger.", unc("Partly unclear")),
 (P(24), "Na ja, ich mache das halt mal, wenn ich meine Familie so ein bisschen überraschen will. Aber sonst mache ich jetzt eigentlich eher zwei Gänge: vorher Salat oder etwas Kleines, und dann Hauptgericht.", unc("Partly unclear")),
 (H, "Maria, kochst du so viel?", unc("Partly unclear")),
 (M, "Interessant: Bei uns in Russland ist es, glaube ich, ziemlich cool, ins Restaurant zu gehen, und man kocht nicht immer. Aber das macht mir ehrlich gesagt keinen Spaß. In Deutschland macht es mir mehr Spaß.", unc("Partly unclear")),
 (H, "Was kochst du?"), (M, "Ich koche verschiedene Sachen, und ich mag kochen. Allerdings sind die Resultate meistens nicht so ermutigend."),
 (M, "Ich habe heute auch schon gekocht, nämlich etwas aus einem russischen Geschäft."), (H, "Tatsächlich? Was war das?"), (M, "Das war Kascha, Buchweizen mit allem, was ich in der Küche gefunden habe."),
 (H, "Und fandest du das lecker?"), (M, "Für mich ja. Aber viele Leute haben gesagt, das war nicht so lecker. Ich glaube, Cari und Francisco auch nicht.", unc("Partly unclear")),
 (H, "Ich freue mich sehr, dass du so was Schönes gefunden hast. Vielen Dank fürs Zusehen, und wir sehen uns ganz bald wieder!", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews by Janusch and guest Maria; the auto-captions are very garbled in places. Only passages with a clear meaning are printed, otherwise omitted.", "medium"),
          (0, "auch so gut los land", "aus Russland", "ASR; context 'nördlichen Teil Russlands'", "medium"), (7, "janisch", "Janusch", "ASR (name)", "high"),
          (43, "brauchst du selber", "Kochst du selber?", "ASR", "medium"), (43, "asiatisch als … carey … zusammen haut", "Asiatisch … Currys … zusammenhaut", "ASR", "medium"),
          (98, "weil dir den ganzen tag nein", "(omitted)", "Unclear", "low"), (105, "früchte breite früchte getreidebrei", "Früchte-Getreidebrei", "Repetition", "medium"),
          (120, "und haben sie gekauft für sich … gekommen habe ich nie", "haben Sie früher für sich gekocht … Habe ich nie.", "ASR", "low"), (129, "geben wir noch lieber in gesellschaft beim essen ja schon", "(omitted)", "Unclear", "low"),
          (151, "also muss ich mir nur an wie zubereiten", "(omitted)", "Unclear", "low"), (167, "ich gebe mir viel familie", "(omitted)", "Unclear", "low"),
          (176, "und was guckst du glaubst", "Und was kochst du so?", "ASR", "low"), (201, "relativ hier gekauft", "relativ viel gekocht", "ASR; low confidence", "low"),
          (218, "roulette", "Rouladen", "ASR", "medium"), (224, "wie sonst heilig ist mit taktisch mit drei gängen und mit der ganzen familie dunkeln", "ein Abendessen mit drei Gängen und mit der ganzen Familie", "ASR", "low"),
          (231, "meines italiener", "Mein Mann ist Italiener", "ASR; low confidence", "low"), (239, "armut immer stunde … das amt", "Abendbrot immer Brot … das Abendessen", "ASR", "low"),
          (253, "ein deutscher das eine ist ein", "(omitted)", "Unclear", "low"), (287, "wenn man wegen ist", "wenn man vegan ist", "ASR", "medium"),
          (302, "kann man das ist gut als ersatz für fleiß", "Tofu ist gut als Ersatz für Fleisch", "ASR; 'Tofu' inferred", "low"), (310, "zusatztermine", "(omitted)", "Unclear", "low"),
          (320, "wegen benutzung sie nicht mal milch nein kann nicht produkte also kein produkt", "Als Veganer benutzen Sie nicht mal Milch? Nein. Keine Milchprodukte", "ASR", "low"),
          (358, "dem gibt befinden", "dem Bauchgefühl", "ASR; low confidence", "low"), (366, "wasser ernähren", "besser ernähren", "ASR", "medium"),
          (375, "jurist", "(omitted)", "Unclear", "low"), (383, "kassen kocht", "krass gekocht", "ASR", "medium"), (391, "aber sonst also richtig krass gekauft ich weil ich gerade gut vielleicht", "(omitted)", "Unclear", "low"),
          (399, "ein batmobil jong", "ein Bœuf bourguignon", "ASR; 'französisches Gericht'", "low"), (408, "richtig im sinne kassel", "(omitted)", "Unclear", "low"),
          (433, "60 schnitzel", "(omitted)", "Unclear", "low"), (442, "und das weiss man klopft das stück fleisch wein", "klopft das Stück Fleisch weich", "ASR", "medium"),
          (467, "stütze", "Würstchen", "ASR; low confidence", "low"), (498, "und jemand an den tisch verlassen", "jemand den Tisch verlassen", "ASR", "medium"),
          (514, "dass man mit ihr super anfängt", "dass man mit einer Suppe anfängt", "ASR", "low"), (545, "aber dass das also gibt's auch das heer wird das macht man selten selber also meistens sind man irgendwas wissens oder so", "(omitted)", "Unclear", "low"),
          (554, "maria koch so viel wie gesagt kocher vierten tag aber die kasse zu kochen", "Maria, kochst du so viel?", "Unclear", "low"), (586, "die stadt heute", "Ich habe heute", "ASR", "medium"),
          (604, "handelst du dass das lecker aus war … nicht helfen sondern weil ich ja und es stand ja wir waren wenn die vielen leute", "Und fandest du das lecker? … nicht so lecker", "Unclear; low confidence", "low")]:
    c.log(*a)
V = c.vocab
V("die Ehre haben", "Ausdruck", "to have the honour", "und du hast heute die Ehre, mit Janusch ein neues philosophisches Thema anzugehen", "Ich habe die Ehre, Sie zu begrüßen.", level="expression", group="Kommunikation")
V("ein Thema angehen", "Ausdruck", "to tackle a topic", "ein neues philosophisches Thema anzugehen", "Lass uns das Problem gemeinsam angehen.", level="expression", group="Kommunikation")
V("gespannt sein auf", "Ausdruck + Akk.", "to be curious about, eager for", "Da bin ich sehr gespannt auf die Antworten", "Ich bin gespannt auf den Film.", level="expression", group="Gefühle")
V("zusammenhauen", "Verb, trennbar, ugs.", "to throw together", "weil es leicht ist und man alles einfach zusammenhaut", "Ich haue schnell einen Salat zusammen.", level="extra", group="Kochen", forms="haut zusammen – hat zusammengehauen")
V("geduldig", "Adj.", "patient", "Ich koche gerne, aber ich bin nicht so geduldig.", "Sei geduldig, das Essen ist gleich fertig.", group="Charakter")
V("Zutat", "Nomen", "ingredient", "die aber mit wenigen Zutaten gut schmecken", "Für den Kuchen brauchst du nur vier Zutaten.", article="die", plural="die Zutaten", group="Kochen")
V("geriebener Käse", "Ausdruck", "grated cheese", "geriebener Käse drüber", "Auf die Nudeln kommt geriebener Käse.", level="expression", group="Kochen", note="reiben – rieb – gerieben")
V("Eintopf", "Nomen", "stew", "ich koche gerne Eintöpfe oder verschiedene Suppen", "Im Winter koche ich gern Eintopf.", article="der", plural="die Eintöpfe", group="Gerichte")
V("Ofen", "Nomen", "oven", "Fleischgerichte mit Grillgemüse aus dem Ofen", "Die Pizza ist noch im Ofen.", article="der", plural="die Öfen", group="Küche")
V("Brei", "Nomen", "porridge, mash", "Ich koche mir so einen Früchte-Getreidebrei.", "Babys essen viel Brei.", article="der", plural="die Breie", group="Frühstück")
V("Tiefkühlware", "Nomen", "frozen food", "aber dann ist doch auch hier und da mit Tiefkühlware dabei", "Tiefkühlware muss kalt bleiben.", article="die", plural="die Tiefkühlwaren", group="Einkaufen")
V("zubereiten", "Verb, trennbar", "to prepare (food)", "Es ist mehr zubereiten und nicht richtiges Kochen.", "Ich bereite das Essen vor dem Besuch zu.", group="Kochen", forms="bereitet zu – hat zubereitet", note="die Zubereitung")
V("bekocht werden", "Ausdruck", "to have someone cook for you", "dass man dann eher noch bekocht wird", "Am Wochenende werde ich von meiner Oma bekocht.", level="expression", group="Kochen")
V("Rohkost", "Nomen", "raw vegetables/fruit", "Also, ich esse auch gerne Rohkost.", "Als Snack gibt es Rohkost mit Dip.", article="die", plural="(kein Plural)", group="Ernährung")
V("auswärts essen", "Ausdruck", "to eat out", "gehe ich halt sehr viel auswärts essen", "Am Freitag essen wir oft auswärts.", level="expression", group="Restaurant")
V("Gang", "Nomen", "course (of a meal)", "Das heißt, vielleicht nicht drei Gänge, aber zumindest ein Gang", "Das Menü hat vier Gänge.", article="der", plural="die Gänge", group="Mahlzeiten", note="Vorspeise – Hauptgericht – Nachtisch")
V("Prägung", "Nomen", "influence, imprint (cultural)", "wir haben sehr unterschiedliche kulturelle Prägungen", "Die Kindheit hat eine starke Prägung.", article="die", plural="die Prägungen", level="extra", group="Kultur", note="prägen")
V("Pellkartoffeln", "Nomen, Plural", "potatoes boiled in their skins", "also einfach Pellkartoffeln mit Quark", "Pellkartoffeln mit Quark sind ein Klassiker.", article="die", plural="die Pellkartoffeln", group="Gerichte")
V("experimentieren", "Verb", "to experiment", "experimentiere ich gerne mit Gemüse", "Beim Kochen experimentiere ich gern.", group="Kochen", forms="experimentiert – hat experimentiert")
V("vegan", "Adj.", "vegan", "Und wenn man vegan ist, kann man damit überleben?", "Sie lebt seit drei Jahren vegan.", group="Ernährung", note="der Veganer, die Veganerin")
V("Ersatz", "Nomen", "substitute, replacement", "Tofu ist gut als Ersatz für Fleisch", "Hafermilch ist ein Ersatz für Kuhmilch.", article="der", plural="(kein Plural)", group="Ernährung")
V("sich ernähren", "Verb", "to eat, to nourish oneself", "wie kann man sich vielleicht ein bisschen besser ernähren?", "Ich ernähre mich vegetarisch.", group="Ernährung", forms="ernährt sich – hat sich ernährt", note="die Ernährung")
V("aufwendig", "Adj.", "elaborate, time-consuming", "Das war sehr aufwendig.", "Das Rezept ist sehr aufwendig.", group="Kochen", note="also: aufwändig")
V("panieren", "Verb", "to bread, to coat in breadcrumbs", "also klopfen, panieren und braten", "Das Schnitzel wird paniert.", level="extra", group="Kochen", forms="paniert – hat paniert")
V("braten", "Verb", "to fry, to roast", "panieren und braten, am besten in Butter", "Ich brate die Zwiebeln in Öl.", group="Kochen", forms="brät – briet – hat gebraten")
V("Ritual", "Nomen", "ritual", "Also, das sind sehr wichtige Rituale", "Das Abendessen ist bei uns ein Ritual.", article="das", plural="die Rituale", group="Kultur")
V("Muße", "Nomen", "leisure, unhurried time", "Essen ist auch ein bisschen Muße", "Für das Buch brauche ich Muße.", article="die", plural="(kein Plural)", level="extra", group="Lebensstil")
V("ermutigend", "Adj.", "encouraging", "Allerdings sind die Resultate meistens nicht so ermutigend.", "Das Ergebnis ist ermutigend.", group="Bewertung", note="ermutigen")
c.grammar_lib("passiv", ["dass man dann eher noch bekocht wird", "Das Schnitzel wird paniert."] if False else ["dass man dann eher noch bekocht wird"],
 new=["Bei uns wird jeden Abend gekocht.", "Das Fleisch wird weich geklopft.", "An Weihnachten wird immer das Gleiche gegessen."],
 note="Passive in the present: wird + Partizip II – useful for recipes and rituals (Das Fleisch wird paniert).", title_en="Passive in recipes: wird gekocht")
c.grammar_lib("relativ_was", ["Kascha, Buchweizen mit allem, was ich in der Küche gefunden habe", "also nichts, was von den Tieren kommt", "Was ist das Aufwendigste, was du je gekocht hast?"],
 new=["Ich koche alles, was im Kühlschrank ist.", "Es gibt nichts, was ich nicht esse.", "Das Beste, was ich je gegessen habe, war Omas Suppe."],
 note="was after alles, nichts, etwas and superlatives used as nouns (das Aufwendigste, das Beste).", title_en="alles, was …; das Aufwendigste, was …")
c.grammar_lib("reihenfolge", ["also klopfen, panieren und braten, am besten in Butter", "Aber sonst mache ich jetzt eigentlich eher zwei Gänge: vorher Salat oder etwas Kleines, und dann Hauptgericht."],
 new=["Zuerst klopft man das Fleisch, dann paniert man es, und zum Schluss brät man es.", "Vorher gibt es Salat, danach das Hauptgericht.", "Erst essen, dann aufstehen!"],
 note="Steps in a process: zuerst/erst, dann, danach, vorher, zum Schluss – the verb stays in position 2.", title_en="Describing steps: zuerst, dann, zum Schluss")
t = c.t
c.write(
 title_de="Kochst du noch?", title_en="Do you still cook?",
 hook="Asian curries thrown together, risotto with few ingredients, schnitzel beaten, breaded and fried – or no interest at all? Janusch and guest Maria from Russia ask Berliners whether they still cook. Along the way: the German Abendbrot, vegan cooking and the table rule that nobody gets up before everyone has finished.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann über meine Kochgewohnheiten sprechen.", "en": "I can talk about my cooking habits."},
  {"de": "Ich kann ein einfaches Rezept beschreiben.", "en": "I can describe a simple recipe."},
  {"de": "Ich kenne Tischregeln und Essensrituale in Deutschland.", "en": "I know German table manners and food rituals."},
  {"de": "Ich verwende das Passiv für Rezepte.", "en": "I use the passive for recipes."}],
 toc={"kommunikation": ["über Kochen sprechen", "ein Rezept erklären", "Rituale beschreiben"], "wortschatz": ["Kochen und Küche", "Gerichte", "Ernährung"], "grammatik": ["Passiv: wird gekocht", "alles, was …", "zuerst, dann, zum Schluss"], "aussprache": ["Vokallänge: Ofen – offen"], "landeskunde": "Tischregeln in Deutschland", "film": "Do you still cook?"},
 meet_episode={"intro": "Janusch and guest Maria from Russia ask Berliners whether they still cook at home, what they cook and which food rituals matter to them.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Janusch", "role": "interviewer"}, {"name": "Maria", "role": "guest"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Street interviews.",
  "before_watch": ["Do you cook every day?", "What is your quick go-to dish?", "Which food rituals does your family have?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the question?", "options": ["Do you still cook at home?", "Where do you eat out?", "What do you drink?"], "answer": 0},
   {"q": "Where does guest Maria come from?", "options": ["Northern Russia", "Italy", "Poland"], "answer": 0},
   {"q": "What do many people cook when it has to be quick?", "options": ["Pasta, curry or a vegetable pan", "Schnitzel", "Roast duck"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What did Person 2 cook yesterday?", "options": ["Risotto", "Soup", "Pizza"], "answer": 0, "t": t("Risotto")},
   {"q": "What does Person 4 cook in the morning?", "options": ["Fruit and grain porridge", "Eggs", "Pancakes"], "answer": 0, "t": t("Getreidebrei")},
   {"q": "What do Person 11 and her husband argue about?", "options": ["Cold or warm Abendbrot", "Money", "Holidays"], "answer": 0, "t": t("streiten uns")},
   {"q": "What took four or five hours to cook?", "options": ["A French meat dish", "Lasagne", "Fried eggs"], "answer": 0, "t": t("französisches Gericht")},
   {"q": "What did Maria cook today?", "options": ["Kasha (buckwheat)", "Borscht", "Pelmeni"], "answer": 0, "t": t("Buchweizen")}]}},
 vocab_map={"title": "Kochen zu Hause", "groups": [
   {"label": "Kochen", "items": ["zusammenhauen", "die Zutat", "geriebener Käse", "zubereiten", "bekocht werden", "experimentieren", "aufwendig", "panieren", "braten", "der Ofen"]},
   {"label": "Gerichte und Mahlzeiten", "items": ["der Eintopf", "der Brei", "die Pellkartoffeln", "der Gang", "die Tiefkühlware", "die Rohkost", "auswärts essen"]},
   {"label": "Ernährung und Kultur", "items": ["vegan", "der Ersatz", "sich ernähren", "die Prägung", "das Ritual", "die Muße"]},
   {"label": "Sonstiges", "items": ["die Ehre haben", "ein Thema angehen", "gespannt sein auf", "geduldig", "ermutigend"]}]},
 pronunciation={"focus": "Vokallänge: Ofen – offen", "explanation": "A vowel before a single consonant is often long: Ofen [oː], braten [aː], Brei. A vowel before a double consonant or several consonants is short: offen [ɔ], Pfanne [a], kochen [ɔ]. Vowel length can change the meaning: Ofen (oven) – offen (open).",
  "items": [{"de": "der Ofen – offen", "note": "long – short"}, {"de": "braten – die Pfanne", "note": "long a – short a"}, {"de": "der Brei – die Butter", "note": "ei – short u"}, {"de": "kochen – der Koch", "note": "short o – long o"}],
  "task": "Sagen Sie laut: „Der Ofen ist offen, und die Butter ist in der Pfanne.“"},
 real_life=[{"title": "Was gibt's zum Abendbrot?", "context": "Familie mit unterschiedlichen Gewohnheiten. / A family with different habits.", "lines": [
   {"speaker": "Luca", "text": "Was essen wir heute Abend? Ich koche gern was Warmes."}, {"speaker": "Anja", "text": "Ach, lass uns einfach Abendbrot machen: Brot, Käse, ein bisschen Rohkost."},
   {"speaker": "Luca", "text": "Schon wieder kalt? Bei uns in Italien wird abends immer gekocht!"}, {"speaker": "Anja", "text": "Okay, dann machst du die Pasta, und ich mache den Salat. Kompromiss?"}]},
  {"title": "Ein Rezept erklären", "context": "Eine Freundin fragt nach dem Schnitzel. / Explaining a recipe.", "lines": [
   {"speaker": "Sara", "text": "Wie macht man eigentlich ein Wiener Schnitzel?"}, {"speaker": "Paul", "text": "Zuerst wird das Fleisch dünn geklopft."},
   {"speaker": "Sara", "text": "Und dann?"}, {"speaker": "Paul", "text": "Dann wird es in Mehl, Ei und Semmelbröseln paniert und zum Schluss in Butter gebraten."},
   {"speaker": "Sara", "text": "Klingt nicht so aufwendig!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Zutat", "was man für ein Gericht braucht"], ["auswärts essen", "im Restaurant essen"], ["die Rohkost", "ungekochtes Gemüse und Obst"], ["der Gang", "Teil eines Menüs"], ["aufwendig", "macht viel Arbeit"], ["vegan", "ohne tierische Produkte"], ["der Eintopf", "Gericht aus einem Topf, oft mit Gemüse"], ["bekocht werden", "jemand kocht für einen"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer kocht was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum kocht Person 1 asiatische Currys?", "options": ["weil es leicht ist", "weil es billig ist", "weil es gesund ist"], "answer": 0, "explain": "„… weil es leicht ist …“", "t": t("weil es leicht ist")},
   {"q": "Warum kocht Person 5 nicht?", "options": ["kein Interesse", "keine Zeit", "keine Küche"], "answer": 0, "explain": "„Kein Interesse.“", "t": t("Kein Interesse")},
   {"q": "Was isst Person 12 gern?", "options": ["Pellkartoffeln mit Quark", "Schnitzel", "Spaghetti"], "answer": 0, "explain": "„… Pellkartoffeln mit Quark …“", "t": t("Pellkartoffeln")},
   {"q": "Was gibt es bei Person 22 zu Weihnachten?", "options": ["Würstchen mit Kartoffelsalat oder Fisch", "Pizza", "Kaninchen"], "answer": 0, "explain": "„… Würstchen mit Kartoffelsalat oder Fisch.“", "t": t("Kartoffelsalat")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Man sagt auf Deutsch auch „Kaffee kochen“.", "answer": True, "explain": "„… dass man Kaffee kocht.“", "t": t("Kaffee kocht")},
   {"q": "Veganer essen keinen Honig.", "answer": True, "explain": "„… kein Honig …“", "t": t("kein Honig")},
   {"q": "Beim Essen steht man in Deutschland auf, wann man will.", "answer": False, "explain": "„… dass beim Essen keiner aufsteht.“", "t": t("keiner aufsteht")},
   {"q": "Marias Kascha hat allen geschmeckt.", "answer": False, "explain": "„… das war nicht so lecker.“", "t": t("nicht so lecker")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Passiv im Rezept", "instruction_de": "Ergänzen Sie wird + Partizip.", "instruction_en": "Passive.", "items": [
   {"q": "Das Fleisch ___ weich geklopft.", "answers": ["wird"], "explain": "Passiv Präsens."},
   {"q": "Dann wird es ___. (panieren)", "answers": ["paniert"], "explain": "ohne ge-."},
   {"q": "Zum Schluss wird es in Butter ___. (braten)", "answers": ["gebraten"], "explain": "braten → gebraten."},
   {"q": "Bei uns ___ abends immer gekocht.", "answers": ["wird"], "explain": "unpersönliches Passiv."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "alles, was …", "instruction_de": "Ergänzen Sie was oder das.", "instruction_en": "was or das.", "items": [
   {"q": "Buchweizen mit allem, ___ ich gefunden habe.", "answers": ["was"], "explain": "nach allem → was."},
   {"q": "Was ist das Aufwendigste, ___ du je gekocht hast?", "answers": ["was"], "explain": "nach Superlativ → was."},
   {"q": "Das Risotto, ___ ich gestern gekocht habe, war lecker.", "answers": ["das"], "explain": "Bezug auf Nomen → das."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Reihenfolge", "instruction_de": "Ergänzen Sie zuerst, dann oder zum Schluss.", "instruction_en": "Order words.", "items": [
   {"q": "___ klopft man das Fleisch.", "answers": ["Zuerst", "Erst"], "explain": "Schritt 1."},
   {"q": "___ paniert man es.", "answers": ["Dann", "Danach"], "explain": "Schritt 2."},
   {"q": "Zum ___ brät man es in Butter.", "answers": ["Schluss"], "explain": "letzter Schritt."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["sehr viel", "Ich gehe", "essen.", "auswärts"], "answer": "Ich gehe sehr viel auswärts essen.", "alt": []},
   {"words": ["gerne", "experimentiere", "Ich", "mit Gemüse."], "answer": "Ich experimentiere gerne mit Gemüse.", "alt": []},
   {"words": ["aufsteht.", "Beim Essen", "sollte", "keiner"], "answer": "Beim Essen sollte keiner aufstehen.", "alt": ["Beim Essen sollte keiner aufsteht."]},
   {"words": ["so geduldig.", "Ich bin", "nicht"], "answer": "Ich bin nicht so geduldig.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Bisschen was in die Pfanne hauen.“ (ugs.)", "options": ["schnell etwas braten", "die Pfanne kaputt machen", "Pfannen kaufen"], "answer": 0, "explain": "hauen (ugs.) = schnell tun.", "t": t("Pfanne hauen")},
   {"q": "„Essen ist auch ein bisschen Muße.“", "options": ["Man nimmt sich Zeit und genießt.", "Essen ist Arbeit.", "Man muss schnell essen."], "answer": 0, "explain": "Muße = ruhige freie Zeit.", "t": t("Muße")},
   {"q": "„Die Resultate sind nicht so ermutigend.“", "options": ["Das Essen ist meistens nicht so gut.", "Das Essen ist super.", "Ich koche nie."], "answer": 0, "explain": "ermutigend = gibt Mut.", "t": t("ermutigend")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Lieblingsrezept", "instruction_de": "Beschreiben Sie ein einfaches Gericht, das Sie oft kochen (60–80 Wörter): Zutaten und Zubereitung. Verwenden Sie zuerst, dann, zum Schluss und mindestens zweimal das Passiv.", "instruction_en": "Describe a recipe.",
   "items": [{"q": "Mein schnelles Lieblingsgericht"}],
   "model": "Mein schnelles Lieblingsgericht ist eine Gemüsepfanne mit Reis. Man braucht nur wenige Zutaten: Reis, eine Zwiebel, eine Paprika, eine Zucchini, Sojasoße und etwas Öl. Zuerst wird der Reis gekocht. Dann wird das Gemüse klein geschnitten und in Öl gebraten, die Zwiebel zuerst, danach Paprika und Zucchini. Zum Schluss kommen Sojasoße und der Reis in die Pfanne, und alles wird gut gemischt. Das dauert nur 20 Minuten und schmeckt immer!"}],
 speaking_mission={"goal": "Kochshow: Erklären Sie in zwei Minuten, wie man Ihr Lieblingsgericht macht – mit Gesten! / A mini cooking show.",
  "prep": ["Zutaten", "Schritte", "Tipp"],
  "starters": ["Heute zeige ich euch …", "Ihr braucht …", "Zuerst wird …", "Dann …", "Zum Schluss …", "Guten Appetit!"],
  "checklist": ["I named the ingredients.", "I used zuerst/dann/zum Schluss.", "I used the passive.", "I ended with Guten Appetit."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Wie heißt ein Teil eines Menüs?", "a": "der Gang"}, {"q": "Passiv: Man brät das Schnitzel. →", "a": "Das Schnitzel wird gebraten."}, {"q": "Was essen Veganer nicht?", "a": "keine tierischen Produkte (Fleisch, Milch, Eier, Honig)"},
   {"q": "Was ist ein typisches deutsches Abendbrot?", "a": "Brot mit Butter, Käse oder Wurst"}, {"q": "„auswärts essen“ bedeutet …?", "a": "im Restaurant essen"}, {"q": "Was sagt man vor dem Essen?", "a": "Guten Appetit!"}],
  "can_do": ["I can talk about cooking.", "I can explain a recipe.", "I know German table manners.", "I can use the passive for recipes."]},
 sprachmemo={"prompts": ["Kochen Sie noch selbst? Was?", "Was ist das Aufwendigste, was Sie je gekocht haben?", "Welche Essensrituale gibt es in Ihrer Familie?", "Was kochen Sie, wenn es schnell gehen muss?"]},
 culture_note={"title": "Tischregeln in Deutschland", "text": "At a German table, people usually wait until everyone has their food before they start, often after someone says 'Guten Appetit!' (or 'Mahlzeit!' at lunchtime at work). Hands stay on the table, not in your lap. Traditionally, nobody leaves the table before everyone has finished. When toasting, you look the other person in the eye and say 'Prost!' or 'Zum Wohl!'. In many families the warm main meal is at lunchtime and the evening meal is the cold Abendbrot, but with working parents a warm dinner has become common. Holidays often have fixed dishes: sausages with potato salad on Christmas Eve, goose or duck on Christmas Day, fish on Good Friday."})
