"""ep058 – Would you rather...? | Easy German 270"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(58, "5WKBGi5Lqmo", "Would you rather...? | Easy German 270", 566,
            ads=[(535, 552, "patreon … übungen zu dieser episode … abonnieren")])
H, R, I, P = "Cari", "Richard", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, Richard!"), (R, "Hallo!"),
 (H, "Vor ein paar Wochen warst du bei uns, bei Easy German, und hast ein Thema moderiert, und das gab viele positive Kommentare. Hast du die gelesen?"), (R, "Nicht alle, aber schon einige, und ich habe mich sehr gefreut."), (H, "Und viele Leute von euch haben gesagt: Richard soll noch einmal wiederkommen, diesmal mit einem schwierigeren Thema. Und das haben wir jetzt. Was ist das Thema heute?", unc("ASR: 'war es bei uns friseurin' – probably 'bei uns, bei Easy German'")),
 (R, "Das Thema heute ist: Würdest du lieber …? Also wir haben viele interessante Fragen gestellt und dann geguckt, wofür die Leute sich entschieden haben."), (H, "Ich bin sehr gespannt, denn ich habe die Fragen mitformuliert, aber die Antworten noch nicht gehört. Richard war heute unterwegs hier in Berlin, und die Antworten seht ihr jetzt."),
 (I, "Würdest du lieber nie wieder Brot essen oder nie wieder Bier trinken?"), (P(1), "Ich trinke keinen Alkohol. Also: nie wieder Bier trinken. Perfekt."),
 (I, "Würden Sie lieber nie wieder Brot essen oder nie wieder Bier trinken?"), (P(2), "Ich würde lieber nie wieder Bier trinken."), (I, "Und was ist die Begründung dafür?"), (P(2), "Weil das Brot einfach so unglaublich lecker ist, und gerade in Deutschland können wir unglaublich gutes Brot backen. Und da kommt kein Bier ran."),
 (P(3), "Ich glaube, nie wieder Bier trinken, auch wenn es wirklich schwerfiele.", unc("Following exchange unclear and omitted")),
 (P(4), "Nie wieder Bier."), (I, "Warum nicht Brot?"), (P(4), "Weil Brot einfach lecker ist. Und es gibt so viel Brot. Brot ist etwas vielfältiger als Bier. Bier kann man nicht zum Frühstück trinken.", unc("Answer partly unclear")),
 (P(5), "Warum? Ich mag kein Bier. Das ist wirklich schwierig zu beantworten."),
 (P(6), "Ich glaube, ich würde mich doch für Brot entscheiden."), (I, "Wieso?"), (P(6), "Ich glaube, es ist ein bisschen gesünder als Alkohol."), (I, "Nur ein bisschen gesünder?"),
 (P(7), "Nie wieder Bier trinken."), (I, "Und warum?"), (P(7), "Brot ist gesünder, das sagen viele heute. Und auch leckerer. Und Bier kann man nicht zum Frühstück trinken."), (I, "Doch, kann man!"), (P(7), "Aber auf Dauer ist es nicht gut."),
 (P(8), "Ich würde lieber nie wieder Brot essen."), (I, "Und warum?"), (P(8), "Weil ich gern Bier trinke.", unc("ASR: 'weil sich die bier trinkt'")),
 (P(9), "Nie wieder Bier trinken, denke ich mal. Ich trinke auch ganz gerne Wein. Also es gibt Alternativen, aber keine Alternative zum Brot.", unc("Answer partly unclear")),
 (I, "Würdest du lieber nie wieder Brot essen oder nie wieder Bier trinken?"), (P(10), "Nie wieder Bier trinken."), (I, "Warum?"), (P(10), "Ich mag Brot extrem gerne."),
 (I, "Würden Sie lieber für immer in Deutschland bleiben oder Deutschland für immer verlassen?"), (P(11), "In Deutschland bleiben."), (I, "Das war sehr schnell beantwortet!"), (P(11), "Ich war nicht in Deutschland und habe die Vorteile von Deutschland dann schätzen gelernt.", unc("Probably: 'Ich war (lange) nicht in Deutschland' – shortened")),
 (P(12), "Das ist auch schwierig. Ich glaube, ich würde dann eher in Deutschland bleiben, für immer."), (I, "Okay, warum?"), (P(12), "Weil ich meine Heimat mag. Ich finde sie sehr gut."),
 (I, "Würden Sie lieber für immer in Deutschland bleiben oder Deutschland für immer verlassen?"), (P(13), "Verlassen, wenn ich das nötige Kleingeld hätte."), (I, "Und wo wollen Sie hin?"), (P(13), "Neuseeland."), (I, "Neuseeland, okay. Und wieso?"), (P(13), "Weil ich dort schon war, und weil es da einfach atemberaubend schön ist."),
 (P(14), "Ich weiß nicht, keine Ahnung, kann ich nicht so einfach sagen. Das ist schwer. Ich könnte nach Österreich ziehen, aber das ist so schön wie Deutschland."),
 (P(15), "Also ich würde dann Deutschland verlassen. Ich würde dann wirklich mal was anderes sehen wollen."), (I, "Okay, und wohin?"), (P(15), "Irgendwohin, weiß ich nicht. Wo es noch nicht so westlich ist, vielleicht.", unc("Answer partly unclear")),
 (P(16), "Für immer ist schwierig. Irgendwann würde ich gern Deutschland verlassen, dann mal wiederkommen."), (I, "Aber wenn du dich entscheiden müsstest?"), (P(16), "Dann würde ich bleiben."),
 (I, "Wärst du lieber im Körper einer Ratte oder im Körper eines Fisches gefangen?"),
 (P(17), "Fische werden so wie Ratten in einem Bereich eingegrenzt. Ich glaube, lieber Fisch.", unc("ASR: 'fische werden so wurde und ein bereich eingegrenzt'")),
 (P(18), "Im Körper eines Fisches."), (I, "Wieso?"), (P(18), "Tja, gefühlt würde ich sagen: mehr Freiheit. Und weil ich Wasser mag."), (I, "Ja, jetzt, wo du das sagst, fängt es an zu regnen. Perfekt."),
 (P(19), "Ein Fisch."), (I, "Wieso?"), (P(19), "Weil es so schön ist, da rumzuschwimmen. Ich finde es einfach schön: eine kleine Auszeit."),
 (P(20), "Also nicht im Körper eines Fisches. Das Wasser ist so schmutzig."), (P(21), "Fisch."), (I, "Warum?"), (P(21), "Weil ich dann tauchen könnte und unter Wasser atmen."),
 (P(22), "Im Körper eines großen Fisches."), (I, "Eines großen Fisches. Und warum?"), (P(22), "Da ist dort mehr Platz im Fisch.", unc("Answer partly unclear")),
 (P(23), "Die Ratte, würde ich auch sagen. Aber viele entscheiden sich für den Fisch. Das ist total langweilig! Die Ratte lebt viel mehr. Die Ratte, ganz klar.", unc("Exchange partly unclear")),
 (P(24), "Ich glaube, lieber im Körper eines Fisches."),
 (I, "Wärst du lieber schön und arm oder hässlich und reich?"), (P(25), "Gute Frage. Aber Schönheit kostet viel Geld."), (I, "Das stimmt."), (P(25), "Und Schönheit bringt auch Geld."),
 (P(26), "Ich nehme reich und hässlich."), (I, "Aus welchem Grund?"), (P(26), "Also reich: Es ist immer gut, Geld zu haben. Kann nicht schaden."), (I, "Geld macht nicht glücklich, oder?"), (P(26), "Und wir haben auch nicht nach glücklich gefragt. Wir haben nach reich und hässlich gefragt.", unc("Speaker roles in this exchange uncertain")),
 (P(27), "Man kann alles sein. So geht das nicht im Leben. Man kann alles sein.", unc("Answer partly unclear")),
 (P(28), "Hässlich und reich."), (I, "Warum?"), (P(28), "Ich könnte mich schöner machen. Keine Ahnung. Ich muss nicht schön sein."),
 (P(29), "Schön und arm, glaube ich."), (I, "Wieso?"), (P(29), "Na ja, also ganz trocken ausgedrückt: Wenn man schön und arm ist, hat man bessere Chancen, trotzdem was von anderen Leuten gegeben zu kriegen. So ist unsere Gesellschaft leider. Und ich würde mich wahrscheinlich auch selber lieber mögen."),
 (P(30), "Das Gleiche: schön. Man fühlt sich einfach besser. Vor allem in Berlin muss man nicht reich sein."),
 (P(31), "Hässlich und reich."), (I, "Sind die auch glücklich?"), (P(31), "Glücklich und hässlich würde gehen. Ich könnte hässlich sein, wenn ich dann auch glücklich wäre. Aber vielleicht macht Geld glücklich. Also dann lieber schön.", unc("Answer partly unclear")),
 (H, "Das war unsere Episode für diese Woche. Danke, dass du dabei warst!"), (R, "Gerne!"),
 (H, "Wir haben uns sehr darüber gefreut, und wir freuen uns auf eure Antworten. Wir würden gerne wissen: Was hättet ihr gewählt bei all den Fragen? Schreibt es uns, es ist auch eine gute Übung für euch, um den Konjunktiv im Deutschen zu üben. Bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Older episode with very weak lower-case captions. Many short answers were unclear; they are omitted or flagged. Nothing has been invented.", "medium"),
          (31, "richard heute mit dänische unterwegs", "Richard war heute unterwegs", "ASR", "medium"), (64, "da kommt kein bier an recht nicht echt nicht", "da kommt kein Bier ran", "ASR", "medium"),
          (72, "das kann sie es verantworten … stellvertreter frank man nie wieder protesten", "(omitted)", "Unintelligible passage omitted", "low"), (209, "auch für immer belasten", "Deutschland für immer verlassen", "ASR", "high"),
          (278, "gefallen", "gefangen", "ASR", "high"), (345, "gefangenen selbst erstellen sich die rate", "(omitted)", "Unclear fragment", "low"),
          (431, "aber da könnte es mich schildert poliert herzlich bereich", "(omitted)", "Unintelligible passage omitted", "low")]:
    c.log(*a)
V = c.vocab
V("moderieren", "Verb", "to host, to present", "und hast ein Thema moderiert", "Sie moderiert eine Talkshow.", group="Medien", forms="moderiert – hat moderiert", note="der Moderator / die Moderatorin")
V("sich entscheiden für", "Verb, refl. + Präp.", "to decide on, to choose", "wofür die Leute sich entschieden haben", "Ich entscheide mich für das Brot.", group="Meinung", forms="entscheidet sich – hat sich entschieden", note="Recycled from chapter 46")
V("formulieren", "Verb", "to formulate, to phrase", "denn ich habe die Fragen mitformuliert", "Formuliere deine Frage klar.", group="Kommunikation", forms="formuliert – hat formuliert", note="Recycled from chapter 41")
V("Begründung", "Nomen", "reason, justification", "Und was ist die Begründung dafür?", "Ohne Begründung sage ich nicht Ja.", article="die", plural="die Begründungen", group="Meinung", note="begründen")
V("lecker", "Adj.", "tasty, delicious", "Weil das Brot einfach so unglaublich lecker ist", "Der Kuchen ist sehr lecker.", group="Essen")
V("schwerfallen", "Verb, trennbar + Dat.", "to be difficult (for someone)", "auch wenn es wirklich schwerfiele", "Mathe fällt mir schwer.", group="Gefühle", forms="fällt schwer – fiel schwer – ist schwergefallen", note="schwerfiele = Konjunktiv II")
V("vielfältig", "Adj.", "varied, diverse", "Brot ist etwas vielfältiger als Bier.", "Das Angebot ist sehr vielfältig.", group="Meinung", note="die Vielfalt")
V("gesund", "Adj.", "healthy", "Ich glaube, es ist ein bisschen gesünder als Alkohol.", "Gemüse ist gesund.", group="Gesundheit", note="Komparativ: gesünder / gesunder")
V("auf Dauer", "Ausdruck", "in the long run", "Aber auf Dauer ist es nicht gut.", "Auf Dauer ist das zu teuer.", level="expression", group="Zeit")
V("Alternative", "Nomen", "alternative", "Also es gibt Alternativen, aber keine Alternative zum Brot.", "Gibt es eine Alternative?", article="die", plural="die Alternativen", group="Meinung")
V("verlassen", "Verb", "to leave", "oder Deutschland für immer verlassen", "Sie hat das Haus um acht verlassen.", group="Reisen", forms="verlässt – verließ – hat verlassen")
V("Vorteil", "Nomen", "advantage", "die Vorteile von Deutschland", "Ein Vorteil ist der gute Nahverkehr.", article="der", plural="die Vorteile", group="Meinung", note="Gegenteil: der Nachteil")
V("schätzen lernen", "Ausdruck", "to come to appreciate", "und habe die Vorteile von Deutschland dann schätzen gelernt", "Im Ausland habe ich mein Land schätzen gelernt.", level="expression", group="Gefühle")
V("Kleingeld", "Nomen", "change; (ugs.) money", "wenn ich das nötige Kleingeld hätte", "Für die Reise fehlt mir das nötige Kleingeld.", article="das", plural="(kein Plural)", group="Geld", note="das nötige Kleingeld (ugs.) = enough money")
V("atemberaubend", "Adj.", "breathtaking", "weil es da einfach atemberaubend schön ist", "Die Aussicht war atemberaubend.", group="Reisen")
V("Körper", "Nomen", "body", "im Körper einer Ratte oder im Körper eines Fisches", "Sport ist gut für Körper und Geist.", article="der", plural="die Körper", group="Körper")
V("gefangen", "Adj./Partizip", "trapped, caught", "im Körper eines Fisches gefangen", "Der Vogel ist im Käfig gefangen.", group="Gefühle", note="fangen = to catch")
V("eingrenzen", "Verb, trennbar", "to confine, to limit", "in einem Bereich eingegrenzt", "Wir müssen das Thema eingrenzen.", level="extra", group="Ort", forms="grenzt ein – hat eingegrenzt")
V("Freiheit", "Nomen", "freedom", "mehr Freiheit", "Freiheit ist mir sehr wichtig.", article="die", plural="die Freiheiten", group="Leben", note="frei")
V("Auszeit", "Nomen", "break, time out", "eine kleine Auszeit", "Ich brauche eine Auszeit vom Job.", article="die", plural="die Auszeiten", group="Freizeit")
V("tauchen", "Verb", "to dive", "Weil ich dann tauchen könnte und unter Wasser atmen.", "Im Urlaub gehen wir tauchen.", group="Freizeit", forms="taucht – ist / hat getaucht")
V("atmen", "Verb", "to breathe", "und unter Wasser atmen", "Atme tief ein!", group="Körper", forms="atmet – hat geatmet")
V("Schönheit", "Nomen", "beauty", "Aber Schönheit kostet viel Geld.", "Die Schönheit der Natur ist beeindruckend.", article="die", plural="(kein Plural)", group="Gesellschaft")
V("hässlich", "Adj.", "ugly", "Ich nehme reich und hässlich.", "Das Gebäude ist ziemlich hässlich.", group="Meinung", note="Gegenteil: schön, hübsch")
V("schaden", "Verb + Dat.", "to harm", "Kann nicht schaden.", "Ein bisschen Sport schadet nie.", group="Meinung", forms="schadet – hat geschadet", note="Recycled from chapter 33")
V("ganz trocken ausgedrückt", "Ausdruck", "put very bluntly", "Na ja, also ganz trocken ausgedrückt", "Ganz trocken ausgedrückt: Das Projekt ist gescheitert.", level="expression", group="Kommunikation")
V("Chance", "Nomen", "chance, opportunity", "hat man bessere Chancen", "Das ist deine Chance!", article="die", plural="die Chancen", group="Leben")
V("Gesellschaft", "Nomen", "society; company", "So ist unsere Gesellschaft leider.", "Wir leben in einer offenen Gesellschaft.", article="die", plural="die Gesellschaften", group="Gesellschaft")
c.grammar_lib("konj2", ["Würdest du lieber nie wieder Brot essen oder nie wieder Bier trinken?", "Wärst du lieber im Körper einer Ratte oder im Körper eines Fisches gefangen?", "Weil ich dann tauchen könnte und unter Wasser atmen."],
 new=["Würdest du lieber ans Meer oder in die Berge fahren?", "Wärst du lieber reich oder berühmt?", "Ich würde lieber zu Hause bleiben."],
 note="The game 'Würdest du lieber …?' is the perfect Konjunktiv II practice: Würdest du lieber …? – Ich würde lieber … With sein and haben use the short forms: Wärst du lieber …? Hättest du lieber …?",
 title_en="Würdest du lieber …? – Konjunktiv II for choices")
c.grammar_lib("wenn_konj2", ["Verlassen, wenn ich das nötige Kleingeld hätte.", "Ich könnte hässlich sein, wenn ich dann auch glücklich wäre.", "Aber wenn du dich entscheiden müsstest?"],
 new=["Wenn ich mehr Geld hätte, würde ich nach Neuseeland ziehen.", "Wenn ich ein Fisch wäre, könnte ich tauchen.", "Wenn du dich entscheiden müsstest, was würdest du nehmen?"],
 note="Unreal conditions with müsste, hätte, wäre, könnte in the wenn-clause: Wenn du dich entscheiden müsstest, …",
 title_en="Review: Wenn ich das nötige Kleingeld hätte, …")
c.grammar_new("gern_lieber", "gern – lieber – am liebsten", "Preferences: gern, lieber, am liebsten",
 "gern (gladly, like to) has the irregular comparative lieber and superlative am liebsten. It is an adverb and usually follows the verb: Ich trinke gern Wein. Ich esse lieber Brot (als Bier zu trinken). Am liebsten bleibe ich in Deutschland. In questions about choices, lieber is often combined with Konjunktiv II: Würdest du lieber …? With nouns, use mögen / lieber mögen: Ich mag Brot lieber als Bier.",
 {"head": ["", "Beispiel"], "rows": [["gern", "Ich trinke gern Bier."], ["lieber (als)", "Ich esse lieber Brot, als Bier zu trinken."], ["am liebsten", "Am liebsten würde ich in Deutschland bleiben."], ["Frage", "Was machst du lieber: tauchen oder wandern?"], ["mit Nomen", "Ich mag Fische lieber als Ratten."]]},
 ["Ich würde lieber nie wieder Bier trinken.", "Ich trinke auch ganz gerne Wein.", "Ich mag Brot extrem gerne."],
 ["Ich lese gern, aber ich schwimme lieber.", "Am liebsten esse ich frisches Brot.", "Was trinkst du lieber, Tee oder Kaffee?"],
 "Not *gerner* or *am gernsten* – the forms are irregular: gern – lieber – am liebsten. And: lieber + als for comparisons: lieber Brot als Bier.",
 [{"q": "Ich trinke ___ Tee als Kaffee.", "a": "lieber"}, {"q": "Am ___ esse ich Pizza.", "a": "liebsten"}, {"q": "Komparativ von „gern“?", "a": "lieber"}])
t = c.t
c.write(
 title_de="Würdest du lieber …?", title_en="Would you rather …?",
 hook="Never eat bread again or never drink beer again? Stay in Germany forever or leave for good? Be trapped in the body of a rat or a fish? Beautiful and poor or ugly and rich? Richard plays 'Würdest du lieber …?' with people in Berlin – perfect Konjunktiv II practice.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann mit „Würdest du lieber …?“ Fragen stellen und antworten.", "en": "I can ask and answer 'Würdest du lieber …?'"},
  {"de": "Ich kann meine Wahl begründen.", "en": "I can justify my choice."},
  {"de": "Ich kann gern – lieber – am liebsten benutzen.", "en": "I can use gern – lieber – am liebsten."},
  {"de": "Ich kann irreale Bedingungen formulieren.", "en": "I can express unreal conditions."},
  {"de": "Ich kann Vor- und Nachteile abwägen.", "en": "I can weigh pros and cons."}],
 toc={"kommunikation": ["Entscheidungen begründen", "Vorlieben ausdrücken", "Hypothesen"], "wortschatz": ["Meinung und Begründung", "Körper und Natur", "Gesellschaft"], "grammatik": ["Würdest du lieber …?", "Wenn ich … hätte, …", "gern – lieber – am liebsten"], "aussprache": ["Konjunktiv-Formen: wärst, hättest, würdest"], "landeskunde": "Brot und Bier in Deutschland", "film": "Would you rather...?"},
 meet_episode={"intro": "Richard, who had already presented an episode before, comes back for a more difficult topic: 'Würdest du lieber …?'. He asks people in Berlin four dilemma questions and wants to hear their reasons.",
  "speakers": ["Cari", "Richard"], "format": "Street interviews with dilemma questions; older episode with weak captions.",
  "before_watch": ["Bread or beer – what could you give up?", "Would you rather stay in your country forever or leave it?", "Beautiful and poor or ugly and rich?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "How many dilemma questions does Richard ask?", "options": ["Four", "Two", "Ten"], "answer": 0},
   {"q": "What do most people give up: bread or beer?", "options": ["Beer", "Bread", "Neither"], "answer": 0},
   {"q": "Which grammar can you practise with this video?", "options": ["The Konjunktiv II", "The passive", "The genitive"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 2 keep bread?", "options": ["German bread is incredibly good.", "Beer is too expensive.", "Bread is cheaper."], "answer": 0, "t": t("unglaublich gutes Brot backen")},
   {"q": "Where would Person 13 go?", "options": ["New Zealand", "Austria", "Canada"], "answer": 0, "t": t("Neuseeland.")},
   {"q": "Why would Person 18 rather be a fish?", "options": ["More freedom and he likes water", "Fish live longer", "Rats are dirty"], "answer": 0, "t": t("mehr Freiheit")},
   {"q": "What does Person 25 say about beauty?", "options": ["It costs a lot of money and brings money.", "It is not important.", "It makes you poor."], "answer": 0, "t": t("Schönheit kostet viel Geld")},
   {"q": "Why does Person 29 choose 'beautiful and poor'?", "options": ["Beautiful people get more help in our society.", "Money is bad.", "She is already rich."], "answer": 0, "t": t("bessere Chancen")}]}},
 vocab_map={"title": "Entscheidungen", "groups": [
   {"label": "Meinung", "items": ["sich entscheiden für", "die Begründung", "der Vorteil", "die Alternative", "schätzen lernen", "auf Dauer", "schaden", "ganz trocken ausgedrückt"]},
   {"label": "Essen und Reisen", "items": ["lecker", "vielfältig", "gesund", "verlassen", "atemberaubend", "das Kleingeld"]},
   {"label": "Körper und Natur", "items": ["der Körper", "gefangen", "eingrenzen", "die Freiheit", "die Auszeit", "tauchen", "atmen"]},
   {"label": "Gesellschaft", "items": ["die Schönheit", "hässlich", "die Chance", "die Gesellschaft", "moderieren", "formulieren", "schwerfallen"]}]},
 pronunciation={"focus": "Konjunktiv-Formen: wärst, hättest, würdest", "explanation": "The Konjunktiv II forms of sein, haben and werden have an umlaut: wäre [ɛː], hätte [ɛ], würde [ʏ]. Don't confuse würde (Konj. II) with wurde (Präteritum), and hätte with hatte – the umlaut changes the meaning. In fast speech, würdest du often sounds like 'würdste'.",
  "items": [{"de": "Würdest du lieber …?", "note": "ü – not u (wurdest = past!)"}, {"de": "Wärst du lieber …?", "note": "ä – not a (warst = past!)"}, {"de": "Hättest du lieber …?", "note": "ä – not a (hattest = past!)"}, {"de": "Ich würde lieber …", "note": "WÜR-de"}],
  "task": "Stellen Sie drei Fragen: „Würdest du lieber …? Wärst du lieber …? Hättest du lieber …?“"},
 real_life=[{"title": "Das Würdest-du-lieber-Spiel", "context": "Freunde beim Spieleabend. / Friends at a game night.", "lines": [
   {"speaker": "Ole", "text": "Würdest du lieber nie wieder Schokolade essen oder nie wieder Kaffee trinken?"}, {"speaker": "Asli", "text": "Puh! Ich würde lieber nie wieder Kaffee trinken. Auf Schokolade kann ich nicht verzichten."},
   {"speaker": "Ole", "text": "Und warum?"}, {"speaker": "Asli", "text": "Weil Tee eine gute Alternative ist. Aber zu Schokolade gibt es keine Alternative!"},
   {"speaker": "Ole", "text": "Okay, jetzt du: Wärst du lieber unsichtbar oder könntest du lieber fliegen?"}]},
  {"title": "Auswandern?", "context": "Ein Paar spricht über die Zukunft. / A couple talks about the future.", "lines": [
   {"speaker": "Lena", "text": "Würdest du lieber in Deutschland bleiben oder auswandern?"}, {"speaker": "Tarik", "text": "Wenn ich das nötige Kleingeld hätte, würde ich ein Jahr nach Neuseeland gehen."},
   {"speaker": "Lena", "text": "Und dann?"}, {"speaker": "Tarik", "text": "Dann würde ich zurückkommen. Am liebsten lebe ich doch hier."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Begründung", "reason"], ["vielfältig", "varied"], ["der Vorteil", "advantage"], ["atemberaubend", "breathtaking"], ["gefangen", "trapped"], ["die Freiheit", "freedom"], ["hässlich", "ugly"], ["die Gesellschaft", "society"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wofür haben sie sich entschieden?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum ist die Wahl für Person 1 einfach?", "options": ["Sie trinkt keinen Alkohol.", "Sie isst kein Brot.", "Sie mag beides nicht."], "answer": 0, "explain": "„Ich trinke keinen Alkohol.“", "t": t("Ich trinke keinen Alkohol.")},
   {"q": "Warum würde Person 12 in Deutschland bleiben?", "options": ["Sie mag ihre Heimat.", "Sie hat kein Geld.", "Sie spricht keine andere Sprache."], "answer": 0, "explain": "„Weil ich meine Heimat mag.“", "t": t("Weil ich meine Heimat mag.")},
   {"q": "Warum möchte Person 20 kein Fisch sein?", "options": ["Das Wasser ist so schmutzig.", "Fische sind dumm.", "Fische leben kurz."], "answer": 0, "explain": "„Das Wasser ist so schmutzig.“", "t": t("so schmutzig")},
   {"q": "Warum wählt Person 26 „reich und hässlich“?", "options": ["Geld zu haben kann nicht schaden.", "Schönheit ist langweilig.", "Er ist schon hässlich."], "answer": 0, "explain": "„Es ist immer gut, Geld zu haben.“", "t": t("Kann nicht schaden.")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Richard hat schon einmal eine Episode moderiert.", "answer": True, "explain": "„Vor ein paar Wochen warst du bei uns …“", "t": t("Vor ein paar Wochen")},
   {"q": "Cari kennt die Antworten schon.", "answer": False, "explain": "„… aber die Antworten noch nicht gehört.“", "t": t("noch nicht gehört")},
   {"q": "Person 23 findet den Fisch langweilig.", "answer": True, "explain": "„Das ist total langweilig!“", "t": t("total langweilig")},
   {"q": "Person 30 meint, in Berlin muss man reich sein.", "answer": False, "explain": "„Vor allem in Berlin muss man nicht reich sein.“", "t": t("nicht reich sein")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II", "instruction_de": "Ergänzen Sie würdest, wärst oder hättest.", "instruction_en": "Fill in.", "items": [
   {"q": "___ du lieber nie wieder Brot essen?", "answers": ["Würdest"], "explain": "würde + Infinitiv."},
   {"q": "___ du lieber ein Fisch oder eine Ratte?", "answers": ["Wärst"], "explain": "sein → wärst."},
   {"q": "___ du lieber viel Geld oder viel Zeit?", "answers": ["Hättest"], "explain": "haben → hättest."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Wenn …", "instruction_de": "Ergänzen Sie hätte, wäre, müsstest oder könnte.", "instruction_en": "Fill in.", "items": [
   {"q": "Wenn ich das nötige Kleingeld ___, würde ich auswandern.", "answers": ["hätte"], "explain": "haben → hätte."},
   {"q": "Wenn ich ein Fisch ___, könnte ich tauchen.", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Wenn du dich entscheiden ___, was würdest du nehmen?", "answers": ["müsstest"], "explain": "müssen → müsstest."},
   {"q": "Als Fisch ___ ich unter Wasser atmen.", "answers": ["könnte"], "explain": "können → könnte."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "gern – lieber – am liebsten", "instruction_de": "Ergänzen Sie gern, lieber oder liebsten.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich trinke ___ Wein.", "answers": ["gern", "gerne"], "explain": "Grundform."},
   {"q": "Ich esse ___ Brot, als Bier zu trinken.", "answers": ["lieber"], "explain": "Komparativ + als."},
   {"q": "Am ___ bleibe ich in Deutschland.", "answers": ["liebsten"], "explain": "Superlativ."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["lieber", "Würdest du", "in Deutschland bleiben?"], "answer": "Würdest du lieber in Deutschland bleiben?", "alt": []},
   {"words": ["nie wieder", "Ich würde", "Bier trinken.", "lieber"], "answer": "Ich würde lieber nie wieder Bier trinken.", "alt": []},
   {"words": ["würde ich", "Wenn ich Geld hätte,", "auswandern."], "answer": "Wenn ich Geld hätte, würde ich auswandern.", "alt": []},
   {"words": ["dafür?", "die Begründung", "Was ist"], "answer": "Was ist die Begründung dafür?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„das nötige Kleingeld“", "options": ["genug Geld", "Münzen", "Trinkgeld"], "answer": 0, "explain": "(ugs.) = genug Geld.", "t": t("das nötige Kleingeld")},
   {"q": "„Da kommt kein Bier ran.“", "options": ["Kein Bier ist so gut.", "Das Bier ist leer.", "Das Bier kommt später."], "answer": 0, "explain": "rankommen an = so gut sein wie.", "t": t("da kommt kein Bier ran")},
   {"q": "„auf Dauer“", "options": ["langfristig", "sofort", "nie"], "answer": 0, "explain": "= über lange Zeit.", "t": t("auf Dauer")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Antworten", "instruction_de": "Beantworten Sie alle vier Fragen aus dem Video (80–100 Wörter) und begründen Sie jede Antwort. Benutzen Sie würde, wäre, hätte und lieber.", "instruction_en": "Answer the four questions from the video and justify your answers.",
   "items": [{"q": "Brot/Bier – Deutschland – Ratte/Fisch – schön/reich"}],
   "model": "Ich würde lieber nie wieder Bier trinken, weil ich Brot zum Frühstück einfach liebe. Bei der zweiten Frage würde ich Deutschland nicht für immer verlassen – ich wäre aber gern ein paar Jahre im Ausland, am liebsten in Kanada. Im Körper eines Fisches wäre ich lieber gefangen als im Körper einer Ratte, denn dann könnte ich tauchen und das Meer sehen. Die letzte Frage ist schwer: Wenn ich mich entscheiden müsste, wäre ich lieber hässlich und reich. Mit Geld hätte ich mehr Freiheit, und Schönheit ist sowieso relativ."}],
 speaking_mission={"goal": "Spielen Sie „Würdest du lieber …?“ mit eigenen Fragen. / Play 'Would you rather …?'",
  "prep": ["Jede Person schreibt drei eigene Dilemma-Fragen.", "Fragen Sie sich gegenseitig.", "Jede Antwort braucht eine Begründung."],
  "starters": ["Würdest du lieber … oder …?", "Wärst du lieber … oder …?", "Ich würde lieber …, weil …", "Wenn ich mich entscheiden müsste, …", "Was ist deine Begründung?"],
  "checklist": ["I used würde, wäre, hätte.", "I gave reasons.", "I used lieber / am liebsten.", "I asked a follow-up question."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "___ du lieber Tee oder Kaffee trinken?", "a": "Würdest"}, {"q": "gern – lieber – ___", "a": "am liebsten"}, {"q": "Wenn ich Geld ___, … (haben)", "a": "hätte"},
   {"q": "Was ist der Unterschied zwischen „wurde“ und „würde“?", "a": "wurde = Präteritum, würde = Konjunktiv II"}, {"q": "Gegenteil von „hässlich“?", "a": "schön"}, {"q": "Was bedeutet „das nötige Kleingeld“?", "a": "genug Geld"}, {"q": "Gegenteil von „Vorteil“?", "a": "Nachteil"}],
  "can_do": ["I can ask and answer 'Würdest du lieber …?'", "I can justify my choices.", "I can use gern – lieber – am liebsten.", "I can express unreal conditions."]},
 sprachmemo={"prompts": ["Würden Sie lieber nie wieder Brot essen oder nie wieder Kaffee trinken? Warum?", "Würden Sie lieber für immer in Ihrem Land bleiben oder es verlassen?", "Wären Sie lieber ein Fisch oder ein Vogel?", "Erfinden Sie eine eigene Würdest-du-lieber-Frage und beantworten Sie sie."]},
 culture_note={"title": "Brot und Bier in Deutschland", "text": "It's no surprise that so many people in the video give up beer rather than bread: Germany has a huge bread culture with more than 3,000 registered kinds of bread, and 'Deutsche Brotkultur' was added to the UNESCO list of intangible cultural heritage in 2014. Many Germans miss their dark, crusty bread when they live abroad. Beer is also an important part of German culture – the 'Reinheitsgebot' (purity law) of 1516 is one of the oldest food laws in the world – but beer consumption has been falling for years. And yes: in Bavaria, a 'Weißwurstfrühstück' with sausages, pretzels and wheat beer is a traditional breakfast."})
