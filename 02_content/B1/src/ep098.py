"""ep098 – What Germans love & hate about Germany | Easy German 209"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(98, "OI3JMZjU1mY", "What Germans love & hate about Germany | Easy German 209", 478, ads=[(454, 478, "Comment request, Patreon and subscribe plug")])
H, G, P = "Cari", "Gast", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, Leute! Wir haben heute Besuch bekommen. Unser Gast kommt aus dem Senegal, und er ist dort Deutschlehrer und benutzt auch Easy German im Unterricht. Richtig cool! Er ist gerade zu Besuch in Berlin, macht einen Sprachkurs, und heute wird er auf der Straße die Menschen fragen. Und was fragst du auf der Straße?", unc("Guest's name unclear in the captions")),
 (G, "Was mögen die Deutschen an Deutschland?"), (H, "Das ist mal eine coole Frage, oder? Wir wollen halt mal wissen, was die Deutschen in ihrem eigenen Land mögen. Los geht's!"),
 (G, "Was mögen Sie an Deutschland?"), (P(1), "Vielleicht die Sprache."), (P(2), "Familie."),
 (P(3), "Viele Sachen. Also, es ist schwer, das auf ein paar Sachen zu reduzieren. Ich mag auf jeden Fall, dass die meisten Deutschen tolerant sind, glaube ich, und offen. Und das ist zum Beispiel wie in Berlin: super bunt. Es gibt ganz viele verschiedene Leute, mit verschiedenen Einstellungen, aus verschiedenen Ländern."),
 (P(3), "Und generell würde ich sagen, dass Deutschland ein weltoffenes Land ist, in dem man seine Art zu leben ausleben und sich verwirklichen kann."),
 (P(4), "Das schöne Wetter, das gute Essen, das Straßenleben mag ich an Deutschland sehr gerne.", unc("Possibly ironic about the weather")),
 (P(5), "Ich mag, dass viele Leute hier zu Besuch kommen. Ich finde die Sprache schön. Ich komme aus der Schweiz, und da redet man nicht so hübsches Deutsch, und hier tut man das. Das finde ich schön.", unc("Partly unclear")), (P(6), "Unter anderem das gute Brot. Ein Klassiker."), (P(7), "Die deutsche Sprache."),
 (P(8), "Ich mag an Deutschland, dass alles so geregelt ist. Es ist manchmal schlecht, aber meistens finde ich das ganz gut, dass alles so seine geordneten Bahnen geht. Und ja, ich mag das Land, ich mag die Kultur."),
 (P(9), "Dass man im Deutschen, in der Sprache, alles sagen kann, weil man alle Wörter miteinander kombinieren und immer neue Wörter bilden kann. Das mag ich."),
 (P(10), "Dass man in Freiheit und weitestgehend friedlich leben kann und auch Sicherheit bekommt, die man in vielen anderen Ländern vielleicht nicht hat. Und dass man sich einfach seiner selbst sicher sein kann und sich über andere Dinge Gedanken machen kann, die darüber hinausgehen, seine Grundbedürfnisse zu decken. Das ist sehr schön."),
 (P(11), "Und das ist halt, wie er sagt: Es ist bunt, und die Leute können ihr Leben leben."), (P(12), "Meine Freunde, die Tradition, meine Sprache. Die liebe ich sehr."),
 (P(13), "Also, dass man sich über viele Dinge keine Sorgen machen muss. In anderen Ländern muss man sich darüber Gedanken machen. Das müssen wir hier nicht."), (P(14), "Deutschland ist meine Heimat, und die liebe ich einfach."),
 (P(15), "Deutschland ist ja vielfältig. Man kann sehr viel unternehmen. Also, man hat viel Wasser, Wald. Es ist schon sehr schön. Und multikulturell, also es ist schon sehr vielfältig, sagen wir mal so."),
 (P(16), "Ich mag an Deutschland die Vielseitigkeit unseres Landes. Wir haben sehr viel Kultur, die sehr lange zurückreicht in der Geschichte. Das heißt, wir reden über 2000 Jahre Geschichte in Deutschland. Wir haben ein vergleichsweise kleines Land auf der Karte, aber dafür sehr viele Geschichten, sehr viele schöne Landschaften, offene Leute. Es ist ein Teil von Europa, ganz wichtig."),
 (P(17), "Die Freiheit, würde ich mal ganz pauschal sagen. Dass man sehr frei ist, dass man sehr viele Entscheidungen selbst treffen kann und einem nichts aufgezwungen wird."),
 (G, "Was mögen Sie nicht an Deutschland?"), (P(18), "Das Wetter. Das schlechte Wetter im Winter."),
 (P(19), "Die Leute. Dass wir vielleicht nicht so flexibel sind oder nicht so entspannt, wie wir vielleicht manchmal sein könnten. Manchmal sind wir etwas zu borniert, so eng, zu wenig offen, und im Alltag manchmal nicht freundlich genug."),
 (P(20), "Die Ernsthaftigkeit, die Genauigkeit."), (P(21), "Dass manche keine Fremden mögen. Dass die Bürokratie vielleicht … Das ist alles ein bisschen kompliziert, und es könnte ein bisschen einfacher sein."),
 (P(22), "Und halt auch die Ungleichheit, die nicht nur in Deutschland ist, sondern auf der ganzen Welt. Und in Deutschland ist es halt auch ein Thema, und das könnte schon auch ein bisschen besser geregelt sein: dass alle mehr vom guten Teil vom Kuchen abbekommen, dass es gleicher verteilt wird."),
 (P(23), "Ordnung, Sauberkeit, Disziplin, dieses Klein-Klein, Unfreundlichkeit."),
 (P(24), "Wenn man von den Klischees spricht in Deutschland, kann das bedeuten, dass wir sehr streng sind, dass wir sehr organisiert sind, dass wir sehr spießig sind. Aber man muss ein bisschen hinter die Kulissen schauen, um herauszufinden, dass das nicht so ist.", unc("Partly unclear")),
 (P(25), "Diese ständigen Probleme im Verkehr. Weil wir fahren kein Auto, wir sind immer mit den Öffentlichen unterwegs, und von daher ist es manchmal sehr schlecht, mit den Öffentlichen irgendwo hinzukommen, wenn wieder irgendwelche Baumaßnahmen sind. Das ist dann schon ein bisschen nervig, sagen wir mal so.", unc("ASR: 'diese ständigen panel verkehr'")),
 (P(26), "Und es ist auch relativ hektisch. Also, kommt darauf an, wo man ist. Berlin ist eine sehr hektische Stadt. Andere Teile Deutschlands sind natürlich sehr schön und entspannt."),
 (P(27), "Na ja, es gibt sehr viele sehr konservative Menschen, es gibt sehr viele Regeln, und es ist manchmal sehr eng. Aber trotzdem mag ich nicht, dass viele Deutsche so hingestellt werden, als wären sie immer sehr strikt oder so spießig."),
 (P(28), "Leute, die ein bisschen bornierter sind, die vielleicht nicht so offen sind, nicht so tolerant sind: Das ist dann die Kehrseite. Und das ist auch etwas, was halt manchmal präsent ist."),
 (P(29), "Das Bürgeramt, will ich jetzt mal sagen. Die Bürokratie funktioniert teilweise ganz gut, aber halt ein bisschen langsam."),
 (H, "Was mögen Deutsche an Deutschland? Welche Antwort hat dir am besten gefallen?"), (G, "Die Familie und die Sprache."), (H, "Die Sprache, ja. Die Deutschen finden ihre eigene Sprache am schönsten? Das ist mir noch nicht untergekommen, diese Antwort.", unc("Partly unclear")),
 (H, "Was findest du denn schön an Deutschland?"), (G, "Ich finde die Züge sehr, sehr schön, sehr interessant. Man kann schnell von A nach B fahren.", unc("ASR: 'ich finde die kunden bisher fährt er'")), (H, "Haben wir gerade ein Video drüber gemacht. Was gefällt dir noch an Deutschland?"),
 (G, "Die Leute auch. Sie sind sympathisch und nett. Am meisten: Die Menschen sind nett."),
 (H, "Jetzt schreibt ihr uns noch mal: Was gefällt euch an Deutschland? Ihr lernt ja vielleicht auch Deutsch, weil euch irgendwas an Deutschland gefällt, hoffen wir zumindest. Danke, dass du dabei warst! Bis nächste Woche!"),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode with a guest presenter, a German teacher from Senegal. The lower-case auto captions are weak in places; unclear passages flagged.", "medium"),
          (8, "benutzt auch die siegerin im unterricht", "benutzt auch Easy German im Unterricht", "ASR; meaning from context", "medium"), (15, "macht einen sprachlos", "macht einen Sprachkurs", "ASR", "medium"),
          (22, "war es die deutschen in deutschland morgen", "Was mögen die Deutschen an Deutschland?", "ASR", "medium"), (59, "super bund", "super bunt", "ASR", "high"),
          (232, "war es max units an deutschland", "Was mögen Sie nicht an Deutschland?", "ASR", "medium"), (311, "weiß man nicht an deutschland ja diese", "(omitted)", "Fragment", "low"),
          (383, "teilweise sehr sehr spaß das mag ich nicht", "(omitted)", "Unclear", "low"), (424, "selbst sind ja der mann keine schnell … es nie vergessen sind sehr gut", "(shortened)", "Unclear", "low"), (440, "einen ganzen winter viele misst viele", "(omitted)", "Unclear", "low")]:
    c.log(*a)
V = c.vocab
V("reduzieren auf", "Verb + Akk.", "to reduce to", "es ist schwer, das auf ein paar Sachen zu reduzieren", "Kannst du das auf drei Punkte reduzieren?", group="Denken", forms="reduziert – hat reduziert")
V("tolerant", "Adj.", "tolerant", "dass die meisten Deutschen tolerant sind", "Berlin ist eine tolerante Stadt.", group="Eigenschaften", note="die Toleranz (chapter 77)")
V("Einstellung", "Nomen", "attitude, view", "mit verschiedenen Einstellungen", "Sie hat eine positive Einstellung.", article="die", plural="die Einstellungen", group="Denken")
V("sich verwirklichen", "Verb, reflexiv", "to fulfil oneself", "seine Art zu leben ausleben und sich verwirklichen kann", "Im Beruf kann ich mich verwirklichen.", group="Freiheit", forms="verwirklicht sich – hat sich verwirklicht")
V("Straßenleben", "Nomen", "street life", "das Straßenleben mag ich an Deutschland sehr gerne", "In Neukölln gibt es viel Straßenleben.", article="das", plural="(kein Plural)", group="Stadt")
V("geregelt", "Adj./Partizip", "regulated, organised", "dass alles so geregelt ist", "Bei uns ist alles genau geregelt.", group="Ordnung", note="die Regel")
V("in geordneten Bahnen", "Ausdruck", "in an orderly way", "dass alles so seine geordneten Bahnen geht", "Das Leben verläuft in geordneten Bahnen.", level="expression", group="Ordnung")
V("weitestgehend", "Adv.", "largely, to a great extent", "Dass man in Freiheit und weitestgehend friedlich leben kann", "Das Problem ist weitestgehend gelöst.", level="extra", group="Sprache")
V("Grundbedürfnis", "Nomen", "basic need", "seine Grundbedürfnisse zu decken", "Essen und Wohnen sind Grundbedürfnisse.", article="das", plural="die Grundbedürfnisse", group="Gesellschaft")
V("Heimat", "Nomen", "home, homeland", "Deutschland ist meine Heimat", "Meine Heimat ist Bayern.", article="die", plural="die Heimaten", group="Gefühle", note="Recycled from chapter 61")
V("vielfältig", "Adj.", "diverse, varied", "Deutschland ist ja vielfältig.", "Das Angebot ist sehr vielfältig.", group="Land", note="die Vielfalt")
V("unternehmen", "Verb", "to do, to undertake", "Man kann sehr viel unternehmen.", "Was wollen wir am Wochenende unternehmen?", group="Freizeit", forms="unternimmt – hat unternommen", note="untrennbar")
V("Vielseitigkeit", "Nomen", "versatility, variety", "die Vielseitigkeit unseres Landes", "Ich schätze die Vielseitigkeit dieser Stadt.", article="die", plural="(kein Plural)", level="extra", group="Land", note="vielseitig")
V("zurückreichen", "Verb, trennbar", "to go back, to date back", "die sehr lange zurückreicht in der Geschichte", "Die Tradition reicht bis ins Mittelalter zurück.", group="Geschichte", forms="reicht zurück – hat zurückgereicht")
V("vergleichsweise", "Adv.", "comparatively", "Wir haben ein vergleichsweise kleines Land", "Die Miete ist vergleichsweise günstig.", group="Vergleich")
V("pauschal", "Adj./Adv.", "generally, sweeping", "würde ich mal ganz pauschal sagen", "Das kann man nicht pauschal sagen.", group="Meinung")
V("aufzwingen", "Verb, trennbar", "to force upon", "und einem nichts aufgezwungen wird", "Man sollte niemandem seine Meinung aufzwingen.", level="extra", group="Freiheit", forms="zwingt auf – hat aufgezwungen")
V("borniert", "Adj.", "narrow-minded", "Manchmal sind wir etwas zu borniert", "Er ist ziemlich borniert.", level="extra", group="Eigenschaften")
V("Ernsthaftigkeit", "Nomen", "seriousness", "Die Ernsthaftigkeit, die Genauigkeit.", "Die Ernsthaftigkeit der Deutschen überrascht viele.", article="die", plural="(kein Plural)", group="Eigenschaften", note="ernsthaft")
V("Genauigkeit", "Nomen", "precision, accuracy", "die Genauigkeit", "Bei dieser Arbeit ist Genauigkeit wichtig.", article="die", plural="(kein Plural)", group="Eigenschaften", note="genau")
V("Ungleichheit", "Nomen", "inequality", "Und halt auch die Ungleichheit", "Die soziale Ungleichheit wächst.", article="die", plural="die Ungleichheiten", group="Gesellschaft")
V("ein Stück vom Kuchen abbekommen", "Redewendung", "to get a piece of the pie", "dass alle mehr vom guten Teil vom Kuchen abbekommen", "Alle wollen ein Stück vom Kuchen abbekommen.", level="expression", group="Redewendungen")
V("verteilen", "Verb", "to distribute", "dass es gleicher verteilt wird", "Das Geld wird fair verteilt.", group="Gesellschaft", forms="verteilt – hat verteilt")
V("Klein-Klein", "Nomen (ugs.)", "petty details, nit-picking", "dieses Klein-Klein", "Dieses bürokratische Klein-Klein nervt mich.", article="das", plural="(kein Plural)", level="extra", group="Ordnung")
V("hinter die Kulissen schauen", "Redewendung", "to look behind the scenes", "Aber man muss ein bisschen hinter die Kulissen schauen", "Wir schauen heute hinter die Kulissen des Theaters.", level="expression", group="Redewendungen")
V("die Öffentlichen", "Nomen (ugs.)", "public transport", "wir sind immer mit den Öffentlichen unterwegs", "Ich fahre nur mit den Öffentlichen.", article="die", plural="(nur Plural)", group="Verkehr", note="= öffentliche Verkehrsmittel")
V("Baumaßnahme", "Nomen", "construction work", "wenn wieder irgendwelche Baumaßnahmen sind", "Wegen Baumaßnahmen fährt die U-Bahn nicht.", article="die", plural="die Baumaßnahmen", group="Verkehr")
V("Kehrseite", "Nomen", "downside, flip side", "Das ist dann die Kehrseite.", "Jede Medaille hat eine Kehrseite.", article="die", plural="die Kehrseiten", group="Meinung")
c.grammar_new("pro_contra", "Positiv und negativ bewerten", "Evaluating positively and negatively",
 "Positive: Ich mag (an Deutschland), dass … / Was ich schön finde, ist … / Ein großer Vorteil ist … Negative: Was ich nicht mag, ist … / Das Problem ist, dass … / Das könnte besser geregelt sein. / Das ist die Kehrseite. Balanced: Es ist manchmal schlecht, aber meistens finde ich es gut. / Einerseits …, andererseits … / Es kommt darauf an, wo man ist. Avoiding generalisations: Man kann das nicht pauschal sagen. Man muss hinter die Kulissen schauen.",
 {"head": ["positiv", "negativ", "ausgewogen"], "rows": [["Ich mag, dass …", "Was ich nicht mag, ist …", "Es ist manchmal schlecht, aber meistens …"], ["Ein Vorteil ist …", "Das könnte besser geregelt sein.", "Einerseits …, andererseits …"], ["Was ich schön finde, ist …", "Das ist die Kehrseite.", "Es kommt darauf an, wo man ist."]]},
 ["Ich mag an Deutschland, dass alles so geregelt ist. Es ist manchmal schlecht, aber meistens finde ich das ganz gut", "das könnte schon auch ein bisschen besser geregelt sein", "Das ist dann die Kehrseite."],
 ["Ich mag, dass man hier sicher leben kann.", "Einerseits ist alles gut organisiert, andererseits ist es manchmal zu streng.", "Die Bürokratie könnte einfacher sein."],
 "Use 'könnte … sein' (Konjunktiv II) for polite criticism: Das könnte einfacher sein.",
 [{"q": "Das ___ einfacher sein. (polite criticism)", "a": "könnte"}, {"q": "___ ist es gut organisiert, andererseits streng.", "a": "Einerseits"}, {"q": "Ich mag, ___ alles geregelt ist.", "a": "dass"}])
c.grammar_lib("relativ_akk_dat", ["in dem man seine Art zu leben ausleben und sich verwirklichen kann", "die man in vielen anderen Ländern vielleicht nicht hat", "die nicht nur in Deutschland ist"],
 new=["Deutschland ist ein Land, in dem man frei leben kann.", "Das ist eine Freiheit, die viele nicht haben.", "Es gibt Probleme, über die man sprechen muss."],
 note="Relative clauses with prepositions: ein Land, in dem …; Probleme, über die …",
 title_en="Review: ein Land, in dem …")
c.grammar_lib("konj2", ["wie wir vielleicht manchmal sein könnten", "es könnte ein bisschen einfacher sein", "als wären sie immer sehr strikt"],
 new=["Die Züge könnten pünktlicher sein.", "Wir könnten freundlicher sein.", "Er tut so, als wäre alles perfekt."],
 note="Konjunktiv II for wishes and polite criticism: könnte … sein; als wäre …",
 title_en="Review: Das könnte einfacher sein.")
t = c.t
c.write(
 title_de="Was Deutsche an Deutschland lieben und hassen", title_en="What Germans love and hate about Germany",
 hook="A German teacher from Senegal asks Berliners what they love – and dislike – about their own country: tolerance, freedom, security, bread, a language where you can build any word, 2000 years of history – but also bad winter weather, bureaucracy, narrow-mindedness, inequality and construction work on public transport.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann positive und negative Seiten eines Landes nennen.", "en": "I can name positive and negative sides of a country."},
  {"de": "Ich kann höflich kritisieren (Das könnte … sein).", "en": "I can criticise politely."},
  {"de": "Ich kann über Freiheit, Sicherheit und Gesellschaft sprechen.", "en": "I can talk about freedom, security and society."},
  {"de": "Ich kann Relativsätze mit Präpositionen bilden.", "en": "I can form relative clauses with prepositions."}],
 toc={"kommunikation": ["bewerten", "höflich kritisieren", "Klischees relativieren"], "wortschatz": ["Gesellschaft", "Eigenschaften", "Land und Verkehr"], "grammatik": ["positiv und negativ bewerten", "ein Land, in dem …", "Das könnte einfacher sein."], "aussprache": ["Nomen auf -heit und -keit"], "landeskunde": "Bürgeramt und Bürokratie", "film": "What Germans love & hate about Germany"},
 meet_episode={"intro": "A German teacher from Senegal, who uses Easy German in his classes, is visiting Berlin for a language course. He asks Germans what they love – and hate – about Germany.",
  "speakers": [{"name": "Cari", "role": "presenter"}], "format": "Street interviews with a guest presenter.",
  "before_watch": ["What do you love about your country?", "What do you not like?", "What do you think Germans like about Germany?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the guest from?", "options": ["Senegal", "Switzerland", "Norway"], "answer": 0},
   {"q": "What do many people love?", "options": ["Freedom, tolerance, security, language", "The weather", "Bureaucracy"], "answer": 0},
   {"q": "What do many dislike?", "options": ["Winter weather, bureaucracy, narrow-mindedness", "Bread", "Freedom"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where is Person 5 from?", "options": ["Switzerland", "Austria", "Senegal"], "answer": 0, "t": t("Schweiz")},
   {"q": "What does Person 9 like about German?", "options": ["You can combine words and build new ones", "It's easy", "It's short"], "answer": 0, "t": t("kombinieren")},
   {"q": "How much history does Person 16 mention?", "options": ["About 2000 years", "200 years", "50 years"], "answer": 0, "t": t("2000 Jahre")},
   {"q": "What should be distributed more equally, according to Person 22?", "options": ["Wealth – the cake", "Holidays", "Jobs in Berlin"], "answer": 0, "t": t("Kuchen")},
   {"q": "What does the guest like about Germany?", "options": ["Trains and friendly people", "The weather", "The food"], "answer": 0, "t": t("Züge")}]}},
 vocab_map={"title": "Deutschland", "groups": [
   {"label": "Gesellschaft und Freiheit", "items": ["tolerant", "die Einstellung", "sich verwirklichen", "das Grundbedürfnis", "aufzwingen", "die Ungleichheit", "verteilen", "ein Stück vom Kuchen abbekommen"]},
   {"label": "Eigenschaften", "items": ["borniert", "die Ernsthaftigkeit", "die Genauigkeit", "geregelt", "in geordneten Bahnen", "das Klein-Klein"]},
   {"label": "Land und Alltag", "items": ["das Straßenleben", "die Heimat", "vielfältig", "die Vielseitigkeit", "unternehmen", "zurückreichen", "die Öffentlichen", "die Baumaßnahme"]},
   {"label": "Meinung", "items": ["reduzieren auf", "weitestgehend", "vergleichsweise", "pauschal", "hinter die Kulissen schauen", "die Kehrseite"]}]},
 pronunciation={"focus": "Nomen auf -heit und -keit", "explanation": "Nouns with -heit, -keit and -igkeit are always feminine, and the stress stays on the adjective: die FREIheit, die SIcherheit, die UNgleichheit, die geNAUigkeit, die ERNSThaftigkeit, die VIELseitigkeit. The -keit ending is pronounced [kaɪ̯t].",
  "items": [{"de": "die Freiheit", "note": "FREI-heit"}, {"de": "die Sicherheit", "note": "SI-cher-heit"}, {"de": "die Genauigkeit", "note": "ge-NAU-ig-keit"}, {"de": "die Ungleichheit", "note": "UN-gleich-heit"}],
  "task": "Sagen Sie: „Ich liebe die Freiheit und die Sicherheit, aber nicht die Ungleichheit und das Klein-Klein.“"},
 real_life=[{"title": "Neu in Deutschland", "context": "Ein Neuankömmling und eine Nachbarin. / A newcomer and a neighbour.", "lines": [
   {"speaker": "Moussa", "text": "Was mögen Sie eigentlich an Deutschland?"}, {"speaker": "Frau Kraft", "text": "Dass man in Freiheit und Sicherheit leben kann. Das ist nicht überall so."},
   {"speaker": "Moussa", "text": "Und was mögen Sie nicht?"}, {"speaker": "Frau Kraft", "text": "Die Bürokratie! Das Bürgeramt funktioniert, aber es könnte schneller sein."},
   {"speaker": "Moussa", "text": "Das habe ich auch schon gemerkt. Aber die Züge finde ich toll."}]},
  {"title": "Diskussion im Kurs", "context": "Zwei Lernende. / Two learners.", "lines": [
   {"speaker": "Lin", "text": "Man sagt, die Deutschen sind streng und spießig."}, {"speaker": "Paolo", "text": "Das kann man nicht pauschal sagen. Man muss hinter die Kulissen schauen."},
   {"speaker": "Lin", "text": "Stimmt. Meine Nachbarn sind sehr offen. Einerseits ist alles geregelt, andererseits sind die Menschen herzlich."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["tolerant", "tolerant"], ["vielfältig", "diverse"], ["die Ungleichheit", "inequality"], ["borniert", "narrow-minded"], ["die Kehrseite", "downside"], ["verteilen", "to distribute"], ["die Genauigkeit", "precision"], ["die Baumaßnahme", "construction work"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was mögen sie?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was mag Person 3?", "options": ["Toleranz und Offenheit, Berlin ist bunt", "das Wetter", "die Bürokratie"], "answer": 0, "explain": "„… tolerant … und offen.“", "t": t("tolerant sind")},
   {"q": "Was nennt Person 6?", "options": ["das gute Brot", "das Bier", "die Autos"], "answer": 0, "explain": "„… das gute Brot.“", "t": t("gute Brot")},
   {"q": "Was ist Person 10 wichtig?", "options": ["Freiheit, Frieden und Sicherheit", "Geld", "Urlaub"], "answer": 0, "explain": "„… in Freiheit und … friedlich …“", "t": t("Sicherheit")},
   {"q": "Was nervt Person 25?", "options": ["Probleme mit den Öffentlichen wegen Baumaßnahmen", "zu viele Autos", "laute Nachbarn"], "answer": 0, "explain": "„… Baumaßnahmen …“", "t": t("Baumaßnahmen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Der Gast benutzt Easy German im Unterricht.", "answer": True, "explain": "„… benutzt auch Easy German im Unterricht.“", "t": t("im Unterricht")},
   {"q": "Person 8 findet die Regeln immer schlecht.", "answer": False, "explain": "„… meistens finde ich das ganz gut …“", "t": t("geordneten Bahnen")},
   {"q": "Person 26 findet Berlin sehr entspannt.", "answer": False, "explain": "„Berlin ist eine sehr hektische Stadt.“", "t": t("hektische Stadt")},
   {"q": "Person 29 sagt, die Bürokratie funktioniert, ist aber langsam.", "answer": True, "explain": "„… funktioniert teilweise ganz gut, aber … langsam.“", "t": t("langsam")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Bewerten", "instruction_de": "Ergänzen Sie dass, könnte, Einerseits oder Kehrseite.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich mag, ___ alles geregelt ist.", "answers": ["dass"], "explain": "dass-Satz."},
   {"q": "Die Bürokratie ___ einfacher sein.", "answers": ["könnte"], "explain": "höfliche Kritik."},
   {"q": "___ ist alles organisiert, andererseits ist es streng.", "answers": ["Einerseits"], "explain": "einerseits – andererseits."},
   {"q": "Das ist die ___.", "answers": ["Kehrseite"], "explain": "die negative Seite."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Relativsätze mit Präposition", "instruction_de": "Ergänzen Sie dem, der oder die.", "instruction_en": "Fill in.", "items": [
   {"q": "ein Land, in ___ man frei leben kann", "answers": ["dem"], "explain": "das Land → in dem."},
   {"q": "eine Stadt, in ___ viele Kulturen leben", "answers": ["der"], "explain": "die Stadt → in der."},
   {"q": "Probleme, über ___ man sprechen muss", "answers": ["die"], "explain": "Plural, Akk. → die."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II", "instruction_de": "Ergänzen Sie könnte, könnten oder wären.", "instruction_en": "Fill in.", "items": [
   {"q": "Wir ___ freundlicher sein.", "answers": ["könnten"], "explain": "wir könnten."},
   {"q": "Das ___ besser geregelt sein.", "answers": ["könnte"], "explain": "es könnte."},
   {"q": "… als ___ sie immer sehr strikt.", "answers": ["wären"], "explain": "als + wären."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["meine Heimat.", "Deutschland", "ist"], "answer": "Deutschland ist meine Heimat.", "alt": []},
   {"words": ["einfacher sein.", "Es", "ein bisschen", "könnte"], "answer": "Es könnte ein bisschen einfacher sein.", "alt": []},
   {"words": ["pauschal sagen.", "Das", "man", "nicht", "kann"], "answer": "Das kann man nicht pauschal sagen.", "alt": []},
   {"words": ["mit den Öffentlichen", "Wir", "unterwegs.", "sind", "immer"], "answer": "Wir sind immer mit den Öffentlichen unterwegs.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„dieses Klein-Klein“", "options": ["zu viele kleine Details und Regeln", "kleine Kinder", "ein Spiel"], "answer": 0, "explain": "= Kleinlichkeit.", "t": t("Klein-Klein")},
   {"q": "„hinter die Kulissen schauen“", "options": ["genauer hinsehen", "ins Theater gehen", "sich verstecken"], "answer": 0, "explain": "= das Wahre sehen.", "t": t("Kulissen")},
   {"q": "„seine Grundbedürfnisse decken“", "options": ["Essen, Wohnen usw. haben", "ein Bett machen", "einkaufen gehen"], "answer": 0, "explain": "Grundbedürfnisse = das Nötigste.", "t": t("Grundbedürfnisse")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Land: Liebe und Kritik", "instruction_de": "Schreiben Sie 80–100 Wörter über Ihr Land oder über Deutschland: Was lieben Sie? Was könnte besser sein? Relativieren Sie Klischees.", "instruction_en": "Write 80–100 words: love and criticism.",
   "items": [{"q": "positiv – negativ – Klischees"}],
   "model": "Ich lebe seit drei Jahren in Deutschland. Was ich besonders mag, ist, dass man hier in Freiheit und Sicherheit leben kann. Deutschland ist ein Land, in dem man sich verwirklichen kann. Außerdem ist es sehr vielfältig: Es gibt Berge, Seen, kleine Dörfer und internationale Städte. Die Kehrseite ist für mich die Bürokratie. Beim Bürgeramt muss man oft lange warten – das könnte einfacher sein. Auch das Wetter im Winter ist nicht schön. Viele sagen, die Deutschen sind streng und spießig, aber das kann man nicht pauschal sagen. Wenn man hinter die Kulissen schaut, sind viele sehr herzlich."}],
 speaking_mission={"goal": "Pro und Contra: Diskutieren Sie in Gruppen positive und negative Seiten von Deutschland (oder Ihrem Land). Jede Kritik muss höflich formuliert werden. / Pros and cons.",
  "prep": ["Was liebst du?", "Was könnte besser sein?", "Welches Klischee stimmt nicht?"],
  "starters": ["Ich mag, dass …", "Was ich nicht mag, ist …", "Das könnte besser geregelt sein.", "Einerseits …, andererseits …", "Das kann man nicht pauschal sagen."],
  "checklist": ["I named pros and cons.", "I used könnte for polite criticism.", "I used a relative clause with a preposition.", "I relativised a cliché."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Das ___ einfacher sein. (höfliche Kritik)", "a": "könnte"}, {"q": "ein Land, in ___ man frei leben kann", "a": "dem"}, {"q": "Was ist die „Kehrseite“?", "a": "die negative Seite"},
   {"q": "Was bedeutet „borniert“?", "a": "engstirnig, nicht offen"}, {"q": "Was sind „die Öffentlichen“?", "a": "öffentliche Verkehrsmittel"}, {"q": "Artikel von „Genauigkeit“?", "a": "die"}],
  "can_do": ["I can name pros and cons.", "I can criticise politely.", "I can talk about society.", "I can use relative clauses with prepositions."]},
 sprachmemo={"prompts": ["Was lieben Sie an Ihrem Land?", "Was könnte in Deutschland besser sein?", "Welches Klischee über Deutsche stimmt nicht?", "Wie finden Sie die öffentlichen Verkehrsmittel?"]},
 culture_note={"title": "Bürgeramt und Bürokratie", "text": "Almost everyone in Germany has to visit the Bürgeramt (citizens' office) sometimes: to register a new address (Anmeldung) within two weeks of moving, to apply for an ID card or passport, or to get certificates. In big cities like Berlin, it can take weeks to get an appointment, which is why bureaucracy is a frequent complaint – even among Germans. More and more services are now available online. At the same time, many Germans appreciate that rules are clear and that 'everything runs in orderly channels' – the other side of the same coin, as the people in this episode say."})
