"""ep072 – Favourite Places | Easy German 44"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(72, "2awKEgIZq_I", "Favourite Places | Easy German 44", 391)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, liebe Zuschauer von Easy German! Wir sind heute wieder in Münster, und heute werden wir die Leute für euch fragen, was ihre Lieblingsorte sind und wo sie sich vielleicht ein Haus bauen würden, wenn sie jetzt auf einmal eine Million Euro geschenkt bekommen würden. Also, los geht's!"),
 (I, "Was ist Ihr Lieblingsort?"), (P(1), "Bali ist mein Lieblingsort."), (I, "Und was gefällt Ihnen daran?"), (P(1), "Die Farben. Das herrliche Grün."),
 (I, "Wo dein Papa ist, da bist du am liebsten?"), (P(2), "Da. Mein Papa ist nämlich in Bali.", unc("Child's answer; partly unclear")),
 (P(3), "Das kann ich jetzt nicht so beantworten, aber ich fühle mich gerade in Münster ganz gut."), (I, "Was gefällt dir besonders an Münster?"),
 (P(3), "Die Vielfalt an kulturellen Angeboten. Aber es ist auch nicht zu groß. Wir haben uns auch gerade schon darüber unterhalten: eigentlich eine sehr angenehme Größe hier. Aber auch nicht zu klein, ne? Also gerade richtig, so für mich persönlich."),
 (P(4), "Marburg."), (I, "Und was gefällt dir besonders da?"), (P(4), "Die Altstadt."), (P(5), "Dresden."), (P(6), "Münster auf jeden Fall."), (I, "Und als Urlaubsziel?"), (P(6), "Als Urlaubsziel: Italien."),
 (P(7), "Wir waren letztes Jahr zusammen in Prag und in Dresden. Das war sehr schön."), (I, "Was hat euch da am besten gefallen?"), (P(7), "Ja, in Prag würde ich sagen, dass das so entspannt alles war und einfach nur schön. Es war Weihnachtszeit: die Altstadt mit den Lichtern. Das war schön."),
 (P(8), "Brasilien."), (I, "Willst du noch mal gerne dahin? Könntest du dir auch vorstellen, da zu leben, wenn du zum Beispiel ganz viel Geld gewinnen würdest? Dahin zu ziehen oder so?"), (P(8), "Nee, nicht unbedingt."), (I, "Wo würde's dann für dich hingehen?"),
 (P(8), "Wenn ich es mir aussuchen könnte: Schweiz. Wenn Geld nicht relevant wäre."), (I, "Und was gefällt dir besonders an der Schweiz?"), (P(8), "Alles schön geordnet, wunderbare Infrastruktur, schöne Gegend."),
 (P(9), "Ja, Münster, ganz klar."), (I, "Und zum Urlaubmachen?"), (P(9), "Zum Urlaubmachen: Ich wollte mal gerne nach Japan."), (I, "Okay, und was fasziniert dich daran?"),
 (P(9), "Dass sie da so ein bisschen sehr kindlich leben, sage ich mal so. Alles, was da bunt ist, da fahren die total drauf ab, und da bin ich nicht anders. Und gerade Japan wegen der Kultur halt auch: Das ist eine sehr interessante Kultur und sehr umfangreich."),
 (P(10), "Münster."), (I, "Münster. Und urlaubsmäßig?"), (P(10), "Die Niederlande. Am Meer."), (I, "Am Meer ist schon gut. Was gefällt euch so an den Niederlanden?"),
 (P(11), "Ich finde das Essen lecker. Es ist nicht so ewig weit weg, und einfach schön."), (P(10), "Ich bin damit aufgewachsen. Also ich war da, seit ich denken kann, im Urlaub.", unc("ASR: 'also ich warah DAH hin seitig denken kann'")),
 (P(12), "Frankreich."), (I, "Was gefällt euch da am besten?"), (P(12), "Die Sprache und das Essen auch."), (I, "Könntet ihr euch auch vorstellen, vielleicht da zu leben, wenn ihr ganz viel Geld gewinnen würdet und Geld keine Rolle spielen würde?"),
 (P(12), "Auf jeden Fall, klar. Sofort."), (I, "Wo da genau, oder egal?"), (P(12), "Auf jeden Fall an der Küste, denke ich. Am Meer."), (I, "Nord oder Süd?"), (P(12), "Côte d'Azur. Genau. Wenn Geld keine Rolle spielt, dann Côte d'Azur, vielleicht.", unc("ASR: 'in der Kuta sü … kotasü'")),
 (P(13), "Namibia."), (I, "Warst du da schon mal? Was hat dir da am besten gefallen?"), (P(13), "So die Landschaft, und einfach, dass die Leute so alle ziemlich nett sind."),
 (P(14), "Argentinien, eigentlich."), (I, "Was hat dir da am besten gefallen?"), (P(14), "Die Leute."),
 (P(15), "Bonn."), (I, "Kommt ihr aus Bonn?"), (P(15), "Ich schon."), (I, "Und zum Urlaubmachen?"), (P(16), "Frankreich."), (I, "Was gefällt dir besonders da?"), (P(16), "Das Meer und die schönen Häuser und so. Das französische Flair."),
 (P(17), "Ich würde sagen: Münster wohl. Ich bin Münsteranerin auch und bin hier sehr gerne. Und Urlaub: unterschiedlich. Da würde ich mich jetzt nicht festlegen wollen. Istanbul, USA, alles möglich."),
 (I, "Und wenn ihr ganz viel Geld gewinnen würdet, könnt ihr euch vorstellen, irgendwo ein Haus zu bauen?"), (P(18), "Ja."), (I, "An welchem Ort?"),
 (P(18), "Irgendwo an der Küste. Also, am Meer, irgendwo. Ich wüsste nicht genau, wo. Aber es wäre auch irgendwo am Wasser, oder halt in der Nähe, wo man halt öfter hinkommt, weil die Flüge ja auch ziemlich teuer sind. So in Spanien oder Italien oder so."),
 (P(19), "Bahamas. Das könnte mir wohl ganz gut gefallen."), (I, "Alles klar. Und was besonders?"), (P(19), "Hauptsache das gute Wetter und das klare Wasser. Die Leute sind einfach besser gelaunt und so weiter. Obwohl die Leute natürlich in Münster super gut gelaunt sind."),
 (P(20), "London."), (I, "Was gefällt dir besonders daran?"), (P(20), "Das kann ich jetzt nicht so sagen. Einfach die Stadt und die Menschen und die Sprache, und ja, alles daran."), (I, "Könntest du dir vorstellen, später mal da zu leben?"), (P(20), "Ja, doch."),
 (P(21), "Münster."), (I, "Auch zum Urlaubmachen?"), (P(21), "Auch zum Urlaubmachen."), (I, "Durch und durch Münsteraner! Das heißt, würdest du ganz viel Geld gewinnen, würdest du dir auch hier ein Haus kaufen?"), (P(21), "Nicht unbedingt. Dann vielleicht auch irgendwo im Ausland."),
 (I, "Wo wart ihr denn bis jetzt, und wo hat es euch am besten gefallen, vom Urlaubmachen her?"),
 (P(22), "Ich glaube, die besten Urlaube waren immer mit Freunden. Ich sag mal: Holland, Spanien et cetera. Wo es am schönsten war, war definitiv Kongo, weil einfach Naturland, und ist mal was ganz anderes, und muss man mal gesehen haben."),
 (P(22), "Aber sonst, wie gesagt, sind wir beide so ein bisschen mit Marburg und Münster verbandelt, mit Familie. Deswegen kommen wir halt eh ein bisschen rum."), (P(23), "Ich denke, Spanien war am schönsten. Kultur, Mentalität. Ja, auf Lanzarote."),
 (P(24), "In Italien, in Griechenland, in Holland, in Deutschland, in Portugal. Mittelmeer. Letztes Jahr Griechenland."), (I, "Also da, wo es warm ist."), (P(24), "Ja, genau."),
 (I, "Und stellt euch vor, ihr würdet ganz viel Geld gewinnen und könntet euch irgendwo ein Haus bauen. Wo wäre das?"), (P(25), "Bahamas. Ich würde mir irgendwie so ein kleines Ding auf Holzstäbchen bauen, weißt du, so kurz am Strand, mit so einem Butler, und die Nummer halt."),
]
for a in [(0, "(whole video)", "(edited)", "Münster street interviews; auto-generated captions of fair quality; minor ASR errors corrected.", "medium"),
          (31, "herrliche grünin Papa ist da wo dein Papa ist", "herrliche Grün. – Wo dein Papa ist", "ASR segmentation", "medium"), (54, "persönlichurg Marburg", "persönlich. – Marburg.", "ASR", "high"),
          (94, "zuuziehen", "zu ziehen", "ASR", "high"), (146, "meine komm schön", "(omitted)", "Fragment", "low"), (180, "ein der Küste", "an der Küste", "ASR", "high"),
          (187, "kotasü", "Côte d'Azur", "ASR; place name", "medium"), (218, "der französische flir", "Das französische Flair", "ASR", "high"), (253, "KAS", "Küste", "ASR", "medium"),
          (277, "gut launt", "gut gelaunt", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("Lieblingsort", "Nomen", "favourite place", "Bali ist mein Lieblingsort.", "Der Park ist mein Lieblingsort.", article="der", plural="die Lieblingsorte", group="Orte", note="Recycled from chapter 67")
V("auf einmal", "Ausdruck", "suddenly; all at once", "wenn sie jetzt auf einmal eine Million Euro geschenkt bekommen würden", "Auf einmal fing es an zu regnen.", level="expression", group="Zeit")
V("herrlich", "Adj.", "wonderful, glorious", "Das herrliche Grün.", "Was für ein herrlicher Tag!", group="Meinung", note="Recycled from chapter 65")
V("beantworten", "Verb", "to answer", "Das kann ich jetzt nicht so beantworten", "Bitte beantworten Sie die Fragen.", group="Kommunikation", forms="beantwortet – hat beantwortet", note="+ Akk.; antworten auf + Akk.")
V("angenehm", "Adj.", "pleasant", "eigentlich eine sehr angenehme Größe hier", "Das Wetter ist angenehm warm.", group="Meinung", note="Gegenteil: unangenehm")
V("gerade richtig", "Ausdruck", "just right", "Also gerade richtig, so für mich persönlich.", "Die Wohnung ist gerade richtig für uns.", level="expression", group="Meinung")
V("Altstadt", "Nomen", "old town", "Die Altstadt.", "Die Altstadt von Prag ist wunderschön.", article="die", plural="die Altstädte", group="Orte")
V("Urlaubsziel", "Nomen", "holiday destination", "Und als Urlaubsziel?", "Italien ist ein beliebtes Urlaubsziel.", article="das", plural="die Urlaubsziele", group="Reisen")
V("sich etwas vorstellen können", "Ausdruck", "can imagine (doing) something", "Könntest du dir auch vorstellen, da zu leben", "Ich kann mir vorstellen, im Ausland zu arbeiten.", level="expression", group="Wünsche")
V("nicht unbedingt", "Ausdruck", "not necessarily", "Nee, nicht unbedingt.", "Ich muss nicht unbedingt ans Meer.", level="expression", group="Meinung")
V("relevant", "Adj.", "relevant", "Wenn Geld nicht relevant wäre.", "Diese Frage ist nicht relevant.", group="Meinung")
V("geordnet", "Adj./Partizip", "orderly, organised", "Alles schön geordnet", "Bei ihr ist alles geordnet.", group="Land", note="die Ordnung")
V("Infrastruktur", "Nomen", "infrastructure", "wunderbare Infrastruktur", "Die Infrastruktur auf dem Land ist schlecht.", article="die", plural="die Infrastrukturen", group="Land")
V("Gegend", "Nomen", "area, region", "schöne Gegend", "Wohnst du in einer ruhigen Gegend?", article="die", plural="die Gegenden", group="Land")
V("faszinieren", "Verb", "to fascinate", "Okay, und was fasziniert dich daran?", "Die Kultur Japans fasziniert mich.", group="Gefühle", forms="fasziniert – hat fasziniert")
V("abfahren auf", "Verb, trennbar (ugs.)", "to be crazy about", "da fahren die total drauf ab", "Sie fährt total auf Mangas ab.", group="Gefühle", forms="fährt ab – ist abgefahren")
V("umfangreich", "Adj.", "extensive, comprehensive", "Das ist eine sehr interessante Kultur und sehr umfangreich.", "Das Programm ist sehr umfangreich.", group="Kultur")
V("aufwachsen", "Verb, trennbar", "to grow up", "Ich bin damit aufgewachsen.", "Sie ist in Münster aufgewachsen.", group="Leben", forms="wächst auf – ist aufgewachsen")
V("Küste", "Nomen", "coast", "Auf jeden Fall an der Küste, denke ich.", "Wir fahren an die Küste.", article="die", plural="die Küsten", group="Natur")
V("Landschaft", "Nomen", "landscape, scenery", "So die Landschaft", "Die Landschaft in Namibia ist beeindruckend.", article="die", plural="die Landschaften", group="Natur")
V("Flair", "Nomen", "flair, atmosphere", "Das französische Flair.", "Die Stadt hat ein südliches Flair.", article="das", plural="(kein Plural)", level="extra", group="Kultur")
V("sich festlegen", "Verb, reflexiv, trennbar", "to commit oneself", "Da würde ich mich jetzt nicht festlegen wollen.", "Ich will mich noch nicht festlegen.", group="Meinung", forms="legt sich fest – hat sich festgelegt")
V("Hauptsache", "Nomen", "the main thing", "Hauptsache das gute Wetter", "Hauptsache, du bist gesund!", article="die", plural="die Hauptsachen", group="Meinung", note="oft ohne Artikel: Hauptsache, …")
V("gut gelaunt", "Ausdruck", "in a good mood", "Die Leute sind einfach besser gelaunt", "Heute bin ich gut gelaunt.", level="expression", group="Gefühle", note="die Laune")
V("durch und durch", "Ausdruck", "through and through", "Durch und durch Münsteraner!", "Er ist durch und durch Berliner.", level="expression", group="Herkunft")
V("verbandelt sein mit", "Ausdruck (ugs.)", "to have ties with", "sind wir beide so ein bisschen mit Marburg und Münster verbandelt", "Ich bin mit der Stadt eng verbandelt.", level="extra", group="Herkunft")
V("herumkommen", "Verb, trennbar", "to get around, to travel a lot", "Deswegen kommen wir halt eh ein bisschen rum.", "Als Pilot kommt man viel herum.", group="Reisen", forms="kommt herum – ist herumgekommen", note="ugs.: rumkommen")
V("Mittelmeer", "Nomen", "Mediterranean Sea", "Mittelmeer.", "Wir machen Urlaub am Mittelmeer.", article="das", plural="(kein Plural)", group="Natur")
c.grammar_lib("wenn_konj2", ["wenn sie jetzt auf einmal eine Million Euro geschenkt bekommen würden", "wenn ihr ganz viel Geld gewinnen würdet und Geld keine Rolle spielen würde", "Wenn Geld nicht relevant wäre."],
 new=["Wenn ich eine Million gewinnen würde, würde ich ein Haus am Meer bauen.", "Wenn Geld keine Rolle spielen würde, würde ich in der Schweiz leben.", "Wo würdest du wohnen, wenn du es dir aussuchen könntest?"],
 note="Hypothetical situations: Wenn ich … würde / wäre / könnte, würde ich … The würde-form is used for most verbs; wäre, hätte, könnte directly.",
 title_en="Wenn ich eine Million gewinnen würde …")
c.grammar_new("sich_vorstellen", "sich etwas vorstellen (können)", "Imagining: sich etwas vorstellen (können)",
 "sich (Dativ) etwas vorstellen = to imagine something. The reflexive pronoun is in the dative: Ich stelle mir vor … Stell dir vor! Kannst du dir vorstellen, … zu …? With zu-infinitive: Ich könnte mir vorstellen, da zu leben. Compare: sich (Akk.) vorstellen = to introduce oneself (Darf ich mich vorstellen?).",
 {"head": ["Form", "Bedeutung", "Beispiel"], "rows": [["sich (Dat.) etw. vorstellen", "imagine", "Stell dir vor, du gewinnst eine Million!"], ["sich vorstellen können, … zu …", "can imagine doing", "Ich kann mir vorstellen, in Japan zu leben."], ["sich (Akk.) vorstellen", "introduce oneself", "Darf ich mich vorstellen?"]]},
 ["Könntest du dir auch vorstellen, da zu leben", "Und stellt euch vor, ihr würdet ganz viel Geld gewinnen", "Könntet ihr euch auch vorstellen, vielleicht da zu leben"],
 ["Kannst du dir vorstellen, ohne Auto zu leben?", "Ich stelle mir das sehr schön vor.", "Stell dir vor, wir wohnen am Meer!"],
 "mir/dir = imagine (dative); mich/dich = introduce (accusative). Ich stelle mir vor … vs. Ich stelle mich vor.",
 [{"q": "Kannst du ___ vorstellen, in London zu leben?", "a": "dir"}, {"q": "Darf ich ___ vorstellen? Ich heiße Anna.", "a": "mich"}, {"q": "Stellt ___ vor, ihr gewinnt! (ihr)", "a": "euch"}])
c.grammar_lib("wohin_wo", ["Auf jeden Fall an der Küste, denke ich.", "Ich wollte mal gerne nach Japan.", "auf Lanzarote"],
 new=["Ich möchte an der Küste wohnen.", "Wir fahren ans Meer.", "Sie lebt auf einer Insel."],
 note="Places: in + countries with article / cities (in der Schweiz, in Münster), an + water (an der Küste, am Meer), auf + islands (auf Lanzarote, auf den Bahamas). Direction: nach Japan, in die Schweiz, ans Meer, auf die Bahamas.",
 title_en="Review: in, an, auf, nach – where and where to")
t = c.t
c.write(
 title_de="Lieblingsorte", title_en="Favourite places",
 hook="Bali for its green, Münster for its 'just right' size, Prague at Christmas, the orderly Switzerland, colourful Japan, the Dutch coast, the Côte d'Azur – and a house on stilts on the Bahamas with a butler. People in Münster talk about their favourite places and where they would build a house if they won a million.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann über meine Lieblingsorte sprechen.", "en": "I can talk about my favourite places."},
  {"de": "Ich kann hypothetische Wünsche ausdrücken (Wenn ich eine Million hätte …).", "en": "I can express hypothetical wishes."},
  {"de": "Ich kann sich etwas vorstellen richtig verwenden.", "en": "I can use sich etwas vorstellen correctly."},
  {"de": "Ich kann Präpositionen für Orte (in, an, auf, nach) benutzen.", "en": "I can use place prepositions."}],
 toc={"kommunikation": ["Orte beschreiben", "über Träume sprechen", "Urlaub erzählen"], "wortschatz": ["Orte und Landschaften", "Reisen", "Meinung und Gefühle"], "grammatik": ["Wenn ich eine Million gewinnen würde …", "sich etwas vorstellen", "in, an, auf, nach"], "aussprache": ["Französische Wörter im Deutschen"], "landeskunde": "Münster – Fahrradstadt mit Lebensqualität", "film": "Favourite Places"},
 meet_episode={"intro": "An early episode in Münster: people talk about their favourite places, their favourite holiday destinations and where they would build a house with a million euros.",
  "speakers": [], "format": "Street interviews.",
  "before_watch": ["What is your favourite place?", "Where do you like to go on holiday?", "Where would you build a house if money didn't matter?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which city is named most often as a favourite place?", "options": ["Münster", "Berlin", "Paris"], "answer": 0},
   {"q": "Where would many people build a house?", "options": ["By the sea", "In the mountains", "In a big city"], "answer": 0},
   {"q": "What is the hypothetical situation?", "options": ["Winning a million euros", "Losing a job", "Moving abroad for work"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 3 like about Münster?", "options": ["Cultural variety and a pleasant size", "The weather", "The nightlife"], "answer": 0, "t": t("angenehme Größe")},
   {"q": "Why does Person 8 like Switzerland?", "options": ["Order, infrastructure, beautiful area", "Cheap prices", "The language"], "answer": 0, "t": t("Infrastruktur")},
   {"q": "What fascinates Person 9 about Japan?", "options": ["Colourful things and the culture", "The food", "The weather"], "answer": 0, "t": t("bunt")},
   {"q": "Where would Person 12 live in France?", "options": ["On the Côte d'Azur", "In Paris", "In the Alps"], "answer": 0, "t": t("Côte d'Azur")},
   {"q": "Where was it most beautiful for Person 22?", "options": ["Congo", "Holland", "Spain"], "answer": 0, "t": t("Kongo")}]}},
 vocab_map={"title": "Lieblingsorte", "groups": [
   {"label": "Orte und Landschaften", "items": ["der Lieblingsort", "die Altstadt", "die Gegend", "die Küste", "die Landschaft", "das Mittelmeer", "die Infrastruktur", "geordnet"]},
   {"label": "Reisen und Herkunft", "items": ["das Urlaubsziel", "aufwachsen", "herumkommen", "durch und durch", "verbandelt sein mit"]},
   {"label": "Meinung", "items": ["herrlich", "angenehm", "gerade richtig", "nicht unbedingt", "relevant", "sich festlegen", "Hauptsache", "umfangreich", "das Flair"]},
   {"label": "Gefühle und Wünsche", "items": ["auf einmal", "beantworten", "sich etwas vorstellen können", "faszinieren", "abfahren auf", "gut gelaunt"]}]},
 pronunciation={"focus": "Französische Wörter im Deutschen", "explanation": "German has many French loanwords, pronounced close to French: das Flair [flɛːɐ̯], die Côte d'Azur [koːt daˈzyːɐ̯], das Restaurant [rɛstoˈrɑ̃ː], das Engagement, die Etage [eˈtaːʒə]. Stress is usually on the last syllable.",
  "items": [{"de": "Flair", "note": "[flɛːɐ̯]"}, {"de": "Restaurant", "note": "res-to-RANT (nasal)"}, {"de": "Etage", "note": "e-TA-ʒe"}, {"de": "Infrastruktur", "note": "IN-fra-struk-tur"}],
  "task": "Sagen Sie: „Ich mag das französische Flair: die Restaurants, die Küste, die Côte d'Azur.“"},
 real_life=[{"title": "Lottogewinn", "context": "Zwei Freunde träumen. / Two friends daydream.", "lines": [
   {"speaker": "Tim", "text": "Stell dir vor, wir würden eine Million gewinnen. Was würdest du machen?"}, {"speaker": "Ayla", "text": "Ich würde mir ein Haus an der Küste bauen, in Portugal."},
   {"speaker": "Tim", "text": "Könntest du dir vorstellen, wirklich da zu leben?"}, {"speaker": "Ayla", "text": "Auf jeden Fall! Hauptsache Meer und gutes Wetter. Und du?"},
   {"speaker": "Tim", "text": "Ich bleibe in Münster. Die Stadt hat für mich genau die richtige Größe."}]},
  {"title": "Im Reisebüro", "context": "Eine Kundin sucht ein Urlaubsziel. / A customer looks for a destination.", "lines": [
   {"speaker": "Berater", "text": "Wohin möchten Sie denn fahren?"}, {"speaker": "Kundin", "text": "Da möchte ich mich noch nicht festlegen. Am liebsten ans Mittelmeer."},
   {"speaker": "Berater", "text": "Dann empfehle ich Ihnen Lanzarote oder Griechenland. Da ist es auch im Herbst angenehm warm."}, {"speaker": "Kundin", "text": "Griechenland klingt gut. Da war ich noch nie."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Altstadt", "old town"], ["die Küste", "coast"], ["die Gegend", "area"], ["angenehm", "pleasant"], ["faszinieren", "to fascinate"], ["aufwachsen", "to grow up"], ["die Landschaft", "landscape"], ["das Urlaubsziel", "holiday destination"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Lieblingsorte", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was gefällt Person 1 an Bali?", "options": ["die Farben, das Grün", "das Essen", "die Strände"], "answer": 0, "explain": "„Die Farben. Das herrliche Grün.“", "t": t("Die Farben")},
   {"q": "Wann waren die Personen in Prag?", "options": ["in der Weihnachtszeit", "im Sommer", "zu Ostern"], "answer": 0, "explain": "„Es war Weihnachtszeit …“", "t": t("Weihnachtszeit")},
   {"q": "Warum mag Person 11 die Niederlande?", "options": ["Das Essen ist lecker und es ist nicht weit.", "Es ist warm.", "Es gibt Berge."], "answer": 0, "explain": "„… nicht so ewig weit weg …“", "t": t("ewig weit weg")},
   {"q": "Was würde Person 25 auf den Bahamas bauen?", "options": ["ein kleines Haus auf Holzstäbchen am Strand", "ein Hotel", "eine Villa in den Bergen"], "answer": 0, "explain": "„… so ein kleines Ding auf Holzstäbchen …“", "t": t("Holzstäbchen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 8 möchte unbedingt in Brasilien leben.", "answer": False, "explain": "„Nee, nicht unbedingt.“", "t": t("nicht unbedingt")},
   {"q": "Person 10 macht seit der Kindheit Urlaub in den Niederlanden.", "answer": True, "explain": "„Ich bin damit aufgewachsen.“", "t": t("aufgewachsen")},
   {"q": "Person 17 hat ein festes Urlaubsziel.", "answer": False, "explain": "„… nicht festlegen wollen.“", "t": t("festlegen")},
   {"q": "Person 21 würde mit viel Geld unbedingt in Münster bleiben.", "answer": False, "explain": "„Nicht unbedingt. Dann vielleicht auch irgendwo im Ausland.“", "t": t("im Ausland")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wenn ich … würde", "instruction_de": "Ergänzen Sie würde, würdest, würdet oder wäre.", "instruction_en": "Fill in.", "items": [
   {"q": "Wenn ihr viel Geld gewinnen ___ …", "answers": ["würdet"], "explain": "ihr würdet."},
   {"q": "Wenn Geld nicht relevant ___ …", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Wo ___ du ein Haus bauen?", "answers": ["würdest"], "explain": "du würdest."},
   {"q": "Ich ___ an der Küste wohnen.", "answers": ["würde"], "explain": "ich würde."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "sich vorstellen", "instruction_de": "Ergänzen Sie mir, dir, euch oder mich.", "instruction_en": "Fill in.", "items": [
   {"q": "Könntest du ___ vorstellen, da zu leben?", "answers": ["dir"], "explain": "du → dir (Dativ)."},
   {"q": "Stellt ___ vor, ihr gewinnt eine Million!", "answers": ["euch"], "explain": "ihr → euch."},
   {"q": "Ich kann ___ das gut vorstellen.", "answers": ["mir"], "explain": "ich → mir."},
   {"q": "Darf ich ___ vorstellen? Ich bin Lena.", "answers": ["mich"], "explain": "sich vorstellen (Akk.) = introduce."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Ortspräpositionen", "instruction_de": "Ergänzen Sie in, an, auf oder nach.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich möchte ___ der Küste wohnen.", "answers": ["an"], "explain": "an + Wasser."},
   {"q": "Wir waren ___ Lanzarote.", "answers": ["auf"], "explain": "auf + Insel."},
   {"q": "Ich wollte mal gerne ___ Japan.", "answers": ["nach"], "explain": "nach + Land ohne Artikel."},
   {"q": "Er lebt ___ der Schweiz.", "answers": ["in"], "explain": "in + Land mit Artikel."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["mein Lieblingsort.", "Bali", "ist"], "answer": "Bali ist mein Lieblingsort.", "alt": []},
   {"words": ["vorstellen,", "Kannst du", "dir", "da zu leben?"], "answer": "Kannst du dir vorstellen, da zu leben?", "alt": []},
   {"words": ["nicht festlegen.", "Ich", "mich", "möchte"], "answer": "Ich möchte mich nicht festlegen.", "alt": []},
   {"words": ["aufgewachsen.", "Ich", "damit", "bin"], "answer": "Ich bin damit aufgewachsen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Da fahren die total drauf ab.“", "options": ["Das finden sie toll.", "Da fahren sie weg.", "Das mögen sie nicht."], "answer": 0, "explain": "abfahren auf (ugs.) = begeistert sein.", "t": t("drauf ab")},
   {"q": "„Durch und durch Münsteraner!“", "options": ["ein echter Münsteraner", "jemand, der durch Münster fährt", "ein Tourist"], "answer": 0, "explain": "= vollständig.", "t": t("Durch und durch")},
   {"q": "„Hauptsache das gute Wetter.“", "options": ["Das Wichtigste ist das gute Wetter.", "Das Wetter ist egal.", "Das Wetter ist schlecht."], "answer": 0, "explain": "Hauptsache = das Wichtigste.", "t": t("Hauptsache")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Lieblingsort", "instruction_de": "Schreiben Sie 80–100 Wörter: Was ist Ihr Lieblingsort? Was gefällt Ihnen daran? Wo würden Sie ein Haus bauen, wenn Sie eine Million gewinnen würden?", "instruction_en": "Write 80–100 words about your favourite place.",
   "items": [{"q": "Lieblingsort – warum – Traumhaus"}],
   "model": "Mein Lieblingsort ist die Altstadt von Porto. Ich war dort zum ersten Mal vor drei Jahren, und mich fasziniert das Flair: die bunten Häuser, der Fluss, die kleinen Cafés. Die Stadt ist nicht zu groß und nicht zu klein, also gerade richtig für mich. Wenn ich eine Million Euro gewinnen würde, würde ich mir ein kleines Haus an der Küste bauen, nicht weit von Porto. Hauptsache Meer und Sonne! Ich könnte mir gut vorstellen, dort zu leben und als Übersetzerin zu arbeiten. Nur meine Familie würde mir fehlen."}],
 speaking_mission={"goal": "Umfrage: Lieblingsort und Traumhaus. Fragen Sie drei Personen und vergleichen Sie die Antworten. / Survey.",
  "prep": ["Was ist dein Lieblingsort?", "Was gefällt dir daran?", "Wo würdest du mit einer Million ein Haus bauen?"],
  "starters": ["Mein Lieblingsort ist …", "Mir gefällt besonders …", "Wenn ich eine Million gewinnen würde, …", "Ich könnte mir vorstellen, … zu …", "Hauptsache …"],
  "checklist": ["I used wenn … würde.", "I used sich vorstellen with mir/dir.", "I used in/an/auf/nach correctly.", "I compared answers."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Kannst du ___ vorstellen, …? (du)", "a": "dir"}, {"q": "Wir waren ___ Lanzarote.", "a": "auf"}, {"q": "Wenn ich viel Geld ___, … (haben)", "a": "hätte"},
   {"q": "Was ist eine Altstadt?", "a": "der alte, historische Teil einer Stadt"}, {"q": "Gegenteil von „angenehm“?", "a": "unangenehm"}, {"q": "Perfekt von „aufwachsen“?", "a": "ist aufgewachsen"}],
  "can_do": ["I can describe my favourite place.", "I can talk about hypothetical wishes.", "I can use sich vorstellen.", "I can use place prepositions."]},
 sprachmemo={"prompts": ["Was ist Ihr Lieblingsort? Beschreiben Sie ihn.", "Wo sind Sie aufgewachsen?", "Wo würden Sie ein Haus bauen, wenn Geld keine Rolle spielen würde?", "Was ist Ihr liebstes Urlaubsziel?"]},
 culture_note={"title": "Münster – Fahrradstadt mit Lebensqualität", "text": "Münster in Westphalia has about 320,000 inhabitants and regularly ranks among the German cities with the highest quality of life. Its historic old town (Altstadt) with the Prinzipalmarkt arcades was rebuilt after the Second World War. Münster is famous for having more bicycles than inhabitants, for its 4.5 km 'Promenade' – a car-free ring around the centre – and for its large university. Many people who grew up there call themselves 'durch und durch Münsteraner'. The Dutch border and North Sea beaches are only a few hours away, which is why the Netherlands are a classic holiday destination for families from Münster."})
