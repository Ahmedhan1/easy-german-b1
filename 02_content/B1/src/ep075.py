"""ep075 – Which languages are you learning? | Easy German 73"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(75, "_C1A-x10a80", "Which languages are you learning? | Easy German 73", 490)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, liebe Zuschauer von Easy German! Wir haben uns sehr, sehr gefreut über eure vielen Kommentare beim letzten Mal, und das motiviert uns natürlich unheimlich, heute wieder rauszugehen und eine neue Folge zu drehen."),
 (I, "Unsere heutige Episode ist eine Videoantwort auf die letzte Folge von Easy Russian. Dort hat nämlich Anja in Sankt Petersburg die Leute gefragt, welche Sprache sie lernen und warum. Und jetzt gucken wir mal, was die Leute in Berlin dazu sagen. Los geht's!"),
 (I, "Hallo! Wir würden euch super gerne was fragen, und zwar: Welche Sprachen lernt ihr, oder würdet ihr gerne unbedingt lernen?"), (P(1), "Schwedisch."), (I, "Warum?"),
 (P(1), "Ich hatte eine schwedische Mitbewohnerin, und ich war in Schweden, in Stockholm, und ich wollte unbedingt Schwedisch lernen."), (I, "Und hast du es gemacht?"), (P(1), "Ein bisschen kann ich, aber ganz, ganz wenig nur."),
 (I, "Wir würden gerne wissen, welche Sprachen du lernst und warum."), (P(2), "Englisch, zurzeit."), (I, "Und warum?"), (P(2), "Weil ich es beruflich muss."), (I, "Was machst du beruflich?"), (P(2), "Ich bin Polizeibeamter."),
 (P(3), "Also ich höre mal wieder französisches Radio, weil ich eine engere Verbindung zu der Sprache habe und die sehr schön finde und die gerne auch wieder regelmäßig sprechen würde. Und Finnisch habe ich mal angefangen, weil meine damalige Freundin Finnisch gesprochen hat. Aber das hat sich dann ein bisschen im Sand verlaufen."),
 (P(3), "Und Arabisch und Türkisch würde ich gerne können, und Vietnamesisch auch, um halt die Leute hier, besonders in Berlin, mehr zu verstehen. Aber da kann ich mich nicht so richtig durchringen, das irgendwie in Angriff zu nehmen. Aber das würde ich auch gerne machen. Ich finde Sprachen super wichtig."),
 (I, "Was willst du lernen?"), (P(4), "Ich würde gern Spanisch lernen."), (I, "Okay, warum?"), (P(4), "Ja, es ist eine vielgesprochene Sprache, und ich finde, es ist eine schöne Sprache, einfach."),
 (P(5), "Welche Sprachen ich lerne? Ich kann höchstens sagen, gelernt habe: die Muttersprache natürlich als Erstes, sozusagen, und dann in der Schule Französisch, Englisch, Spanisch. Davon kann ich heute noch einigermaßen Englisch, und ein wenig verstehe ich auch vom Französischen. Spanisch ist leider verloren gegangen."),
 (I, "Fahren Sie öfter nach Frankreich, um das aufzufrischen?"), (P(5), "Nein, aber in englischsprachige Länder. Und dort, wenn man mit dem Business zu tun hat, wird Englisch gefragt, logischerweise. Und im Urlaub kommt man mit Englisch auch im Regelfall ganz gut weit."),
 (P(6), "Ich habe in der Schule Englisch gelernt und Latein, und nebenher, nur so wegen des schönen Klanges, Italienisch."), (I, "Und sprechen Sie noch Italienisch?"), (P(6), "Ich kann mir Essen bestellen, ich kann auch sagen: Die Rechnung stimmt nicht. Und sonst: Zum Überleben reicht's."),
 (P(7), "Englisch und Französisch."), (I, "Sprechen Sie das noch?"), (P(7), "Englisch bisweilen. Französisch eher nicht, und Italienisch auch nicht."), (I, "Was ist das Herausforderndste am Lernen?"), (P(7), "Eigentlich die Motivation, es immer wieder zu tun."),
 (I, "Welche Sprachen lernen Sie?"), (P(8), "Deutsch."), (I, "Und warum?"), (P(8), "Ich bin Russe, und ich wohne in Berlin.", unc("Non-native speaker; ASR: 'ich bin Russen'")),
 (I, "Du besuchst uns gerade in Berlin? Woher kommst du denn?"), (P(9), "Ich komme aus Bonn, gerade heute, und ursprünglich aus dem schönen Schwabenland."), (I, "Sag mal: Ich sage einen Satz auf Hochdeutsch, und du sagst ihn auf Schwäbisch."), (I, "Wir gehen nachher noch was essen."), (P(9), "Mir gangen nachher no was essa.", unc("Swabian dialect; partly unclear in the captions")),
 (I, "Was machen Sie hier in Berlin?"), (P(10), "Künstler."), (I, "Künstler! Und was?"), (P(10), "Mein Bild auf der Berliner Mauer. Der Bruderkuss.", unc("Non-native speaker; ASR: 'meine Bild auf Berlin Mauer … bruderk'")), (I, "Echt? Wow, wir haben gerade einen berühmten Künstler getroffen!"),
 (I, "Welche Sprachen sprechen Sie?"), (P(10), "Hebräisch und Englisch, und ein bisschen Deutsch."), (I, "Und seit wann bist du in Berlin?"), (P(10), "2010."), (I, "Okay. Und du lernst immer noch Deutsch?"), (P(10), "Ja, ich habe drei Kurse gemacht, aber das Leben ist so voll, mit Arbeit und so. Das ist ein großes Problem: Deutsch.", unc("Non-native speaker; lightly smoothed")),
 (I, "Welche Sprachen lernst du denn?"), (P(11), "Ich habe in der Schule Französisch gelernt, Latein, Englisch, und im Studium ein bisschen Arabisch. Aber ich kann alles nicht mehr."),
 (P(12), "Also in der Schule lerne ich Englisch und Französisch. Ich hätte die Chance gehabt, noch Latein zu machen, aber es war mir doch zu kompliziert. Und in den Osterferien lerne ich noch Kiswahili, zumindest ein paar Brocken, damit ich mich ein bisschen verständigen kann, auf einem Austausch nach Sansibar."),
 (I, "Und wo benutzt du Englisch im Alltag?"), (P(12), "Na ja, so hier auf der Straße. Der eine oder andere kann ja kein Deutsch, die Touristen. Das ist ja eine Touristenhochburg hier."),
 (I, "Wenn du jetzt morgen früh aufwachst und du könntest plötzlich eine Sprache fließend: Was wäre das?"), (P(13), "Schwedisch."), (I, "Warum?"), (P(13), "Ich habe eine ziemlich enge Verbindung zu IKEA."),
 (P(14), "Russisch, vielleicht. Was ganz anderes. Finde ich schwer."), (I, "Warum Russisch?"), (P(14), "Super, wenn man dann nach Russland fährt, vielleicht."),
 (P(15), "Japanisch."), (I, "Warum?"), (P(15), "Weil sich Japanisch einfach sehr interessant anhört, und eine Freundin von unserer Familie gerne Japanisch lernen möchte. Und ich finde die Silben einfach sehr interessant.", unc("ASR: 'meineine Freunden von unserer Familie'")),
 (I, "Wenn du jetzt eine Sprache über Nacht plötzlich sprechen könntest, was wäre das?"), (P(16), "Entweder Spanisch oder Französisch. Dann fließend? Wahrscheinlich Französisch."), (I, "Und warum?"), (P(16), "Weil es so schön klingt."),
 (P(17), "Esperanto."), (I, "Echt? Warum? Das sprechen doch so wenige."), (P(17), "Immer mehr."), (I, "Was gefällt dir daran?"), (P(17), "Dass es eine konstruierte Sprache ist, angeblich relativ einfach zu lernen. Ich habe es noch nicht gemacht. Also, es ist universell."), (I, "Ja, das stimmt."),
 (I, "Liebe Zuschauer, das war's. Es ist richtig kalt, aber wir haben alle Interviews im Kasten. Nur eins weiß ich noch nicht: Wenn du jetzt über Nacht eine Sprache plötzlich sprechen könntest, was wäre das?"),
 (P(18), "Ich glaube, das wäre Arabisch."), (I, "Und warum?"), (P(18), "Weil man da ziemlich gefragt ist, und ich glaube, auch einen ziemlich guten Job bekommen kann."), (I, "Also schon schön karrieretechnisch gedacht."),
 (P(18), "Nicht nur karrieretechnisch. Man kommt einfach in Teilen der Welt weiter, wo Englisch vielleicht nicht so weit hilft."), (I, "Dann würde ich dir vorschlagen: Guck dir einfach mal Easy Arabic an. Das bieten wir auch an, mit einem sehr netten Team aus Ägypten."),
 (I, "Und für euch, liebe Zuschauer, haben wir noch eine Frage: Wir möchten gerne von euch wissen, wenn ihr über Nacht eine Sprache plötzlich perfekt sprechen könntet, welche Sprache wäre das, und warum? Danke fürs Zuschauen, und ich hoffe, wir sehen uns nächste Woche bei Easy German. Ciao!"),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode in winter; auto-generated captions of fair quality. Non-native and dialect answers flagged.", "medium"),
          (8, "STT petersburg", "Sankt Petersburg", "ASR", "high"), (81, "durchreiß durchringen das irgendwie so ein Angriff zu nehmen", "durchringen, das irgendwie in Angriff zu nehmen", "ASR; idiom 'in Angriff nehmen'", "high"),
          (105, "angewölft", "(omitted)", "Unclear word", "low"), (199, "hast du heute schon das noch was essen … Obst von den Bäumen geholt … von ger se gut", "(shortened)", "Swabian dialect exchange largely unintelligible in captions; one example kept", "low"),
          (255, "ichin so berümte aber Bruder KUS ist sehr berümt", "(omitted)", "Fragment", "low"), (324, "touristenhochbur", "Touristenhochburg", "ASR", "high"),
          (393, "angeblichativ einfach", "angeblich relativ einfach", "ASR", "high"), (401, "so ein bisschen we nicht hat ir so bisschen", "(omitted)", "Fragment", "low"),
          (456, "die kreativste Antwort bekommt einen Sonderpreis von uns wir sagen noch nicht was es ist deshalb gebt euch Mühe", "(omitted)", "Prize call for viewers (no longer valid) omitted", "high")]:
    c.log(*a)
V = c.vocab
V("unheimlich", "Adj./Adv. (ugs.)", "incredibly; scary", "das motiviert uns natürlich unheimlich", "Das ist unheimlich wichtig.", group="Gefühle", note="auch: unheimlich = gruselig")
V("Mitbewohnerin", "Nomen", "flatmate (f)", "Ich hatte eine schwedische Mitbewohnerin", "Meine Mitbewohnerin kommt aus Spanien.", article="die", plural="die Mitbewohnerinnen", group="Wohnen", note="der Mitbewohner")
V("beruflich", "Adj./Adv.", "professional(ly), for work", "Weil ich es beruflich muss.", "Ich bin beruflich oft in Paris.", group="Arbeit", note="der Beruf")
V("Verbindung", "Nomen", "connection", "weil ich eine engere Verbindung zu der Sprache habe", "Ich habe eine enge Verbindung zu meiner Heimat.", article="die", plural="die Verbindungen", group="Sprachen")
V("regelmäßig", "Adj.", "regular(ly)", "die gerne auch wieder regelmäßig sprechen würde", "Ich lerne regelmäßig Vokabeln.", group="Lernen")
V("damalig", "Adj.", "then, at that time", "weil meine damalige Freundin Finnisch gesprochen hat", "Mein damaliger Chef war sehr streng.", group="Zeit", note="damals")
V("sich im Sand verlaufen", "Ausdruck", "to peter out, to come to nothing", "Aber das hat sich dann ein bisschen im Sand verlaufen.", "Das Projekt hat sich im Sand verlaufen.", level="expression", group="Lernen")
V("sich durchringen", "Verb, reflexiv, trennbar", "to bring oneself to do", "Aber da kann ich mich nicht so richtig durchringen", "Ich habe mich endlich durchgerungen, Sport zu machen.", level="extra", group="Lernen", forms="ringt sich durch – hat sich durchgerungen")
V("in Angriff nehmen", "Ausdruck", "to tackle, to start on", "das irgendwie in Angriff zu nehmen", "Wir nehmen das Projekt nächste Woche in Angriff.", level="expression", group="Lernen")
V("Muttersprache", "Nomen", "mother tongue", "die Muttersprache natürlich als Erstes", "Meine Muttersprache ist Polnisch.", article="die", plural="die Muttersprachen", group="Sprachen", note="der Muttersprachler")
V("auffrischen", "Verb, trennbar", "to brush up", "um das aufzufrischen", "Ich muss mein Englisch auffrischen.", group="Lernen", forms="frischt auf – hat aufgefrischt")
V("im Regelfall", "Ausdruck", "as a rule, normally", "Und im Urlaub kommt man mit Englisch auch im Regelfall ganz gut weit.", "Im Regelfall antworten wir innerhalb eines Tages.", level="expression", group="Sprache")
V("weit kommen mit", "Ausdruck", "to get far with", "kommt man mit Englisch auch im Regelfall ganz gut weit", "Mit Englisch kommt man überall weit.", level="expression", group="Sprachen")
V("Klang", "Nomen", "sound", "nur so wegen des schönen Klanges", "Ich mag den Klang der Sprache.", article="der", plural="die Klänge", group="Sprachen", note="klingen")
V("Rechnung", "Nomen", "bill, invoice", "Die Rechnung stimmt nicht.", "Die Rechnung, bitte!", article="die", plural="die Rechnungen", group="Alltag")
V("überleben", "Verb", "to survive", "Zum Überleben reicht's.", "Mit ein paar Wörtern kann man überleben.", group="Alltag", forms="überlebt – hat überlebt")
V("bisweilen", "Adv. (gehoben)", "at times, occasionally", "Englisch bisweilen.", "Bisweilen ist er etwas ungeduldig.", level="extra", group="Häufigkeit")
V("herausfordernd", "Adj.", "challenging", "Was ist das Herausforderndste am Lernen?", "Die Arbeit ist sehr herausfordernd.", group="Lernen", note="die Herausforderung")
V("Brocken", "Nomen", "scraps, a few words", "zumindest ein paar Brocken", "Ich kann ein paar Brocken Russisch.", article="der", plural="die Brocken", group="Sprachen", note="ein paar Brocken = ein paar Wörter")
V("sich verständigen", "Verb, reflexiv", "to communicate, to make oneself understood", "damit ich mich ein bisschen verständigen kann", "Wir haben uns auf Englisch verständigt.", group="Sprachen", forms="verständigt sich – hat sich verständigt")
V("Austausch", "Nomen", "exchange", "auf einem Austausch nach Sansibar", "Ich mache einen Schüleraustausch nach Frankreich.", article="der", plural="die Austausche", group="Lernen")
V("Hochburg", "Nomen", "stronghold, centre", "Das ist ja eine Touristenhochburg hier.", "Köln ist eine Karnevalshochburg.", article="die", plural="die Hochburgen", level="extra", group="Orte")
V("fließend", "Adj.", "fluent(ly)", "und du könntest plötzlich eine Sprache fließend", "Sie spricht fließend Französisch.", group="Sprachen")
V("Silbe", "Nomen", "syllable", "Und ich finde die Silben einfach sehr interessant.", "Das Wort hat drei Silben.", article="die", plural="die Silben", group="Sprachen")
V("konstruiert", "Adj./Partizip", "constructed, artificial", "Dass es eine konstruierte Sprache ist", "Esperanto ist eine konstruierte Sprache.", group="Sprachen")
V("im Kasten haben", "Ausdruck (ugs.)", "to have in the can (filmed)", "aber wir haben alle Interviews im Kasten", "Die Szene ist im Kasten!", level="expression", group="Medien")
V("gefragt sein", "Ausdruck", "to be in demand", "Weil man da ziemlich gefragt ist", "Programmierer sind sehr gefragt.", level="expression", group="Arbeit")
V("vorschlagen", "Verb, trennbar", "to suggest", "Dann würde ich dir vorschlagen", "Ich schlage vor, wir gehen ins Kino.", group="Kommunikation", forms="schlägt vor – hat vorgeschlagen", note="der Vorschlag")
c.grammar_lib("wenn_konj2", ["Wenn du jetzt morgen früh aufwachst und du könntest plötzlich eine Sprache fließend: Was wäre das?", "Wenn du jetzt eine Sprache über Nacht plötzlich sprechen könntest, was wäre das?", "Ich hätte die Chance gehabt, noch Latein zu machen"],
 new=["Wenn ich über Nacht eine Sprache lernen könnte, wäre das Japanisch.", "Wenn ich mehr Zeit hätte, würde ich Arabisch lernen.", "Ich hätte gern Latein gelernt."],
 note="könnte / wäre for unreal present; hätte … gehabt / hätte … gelernt for unreal past (Konjunktiv II Vergangenheit).",
 title_en="Wenn du über Nacht eine Sprache sprechen könntest …")
c.grammar_new("sprachen_beschreiben", "Über Sprachkenntnisse sprechen", "Talking about language skills",
 "Levels: fließend / perfekt sprechen, gut / einigermaßen können, ein paar Brocken können, ein bisschen verstehen, nichts mehr können. Verbs: eine Sprache lernen, sprechen, können (Ich kann Englisch), verstehen, auffrischen, verlernen (es ist verloren gegangen). Languages are written with a capital letter as nouns: Ich lerne Schwedisch. Auf Englisch. – but lower case as adjectives: französisches Radio.",
 {"head": ["Niveau", "Ausdruck", "Beispiel"], "rows": [["sehr gut", "fließend sprechen", "Sie spricht fließend Spanisch."], ["gut / mittel", "einigermaßen können", "Ich kann einigermaßen Englisch."], ["wenig", "ein paar Brocken", "Ich kann ein paar Brocken Kiswahili."], ["vergessen", "verloren gegangen / verlernt", "Mein Spanisch ist verloren gegangen."]]},
 ["Davon kann ich heute noch einigermaßen Englisch, und ein wenig verstehe ich auch vom Französischen.", "zumindest ein paar Brocken", "Spanisch ist leider verloren gegangen."],
 ["Ich spreche fließend Arabisch und ein bisschen Deutsch.", "Mein Französisch muss ich auffrischen.", "Auf Italienisch kann ich nur Essen bestellen."],
 "Ich kann Deutsch (= I know German) – no article, no verb 'sprechen' needed. Ich spreche gut Deutsch / Ich spreche Deutsch gut.",
 [{"q": "Sie spricht ___ Französisch. (sehr gut)", "a": "fließend"}, {"q": "Ich kann ein paar ___ Russisch.", "a": "Brocken"}, {"q": "Mein Englisch muss ich ___. (refresh)", "a": "auffrischen"}])
c.grammar_lib("um_zu", ["um halt die Leute hier, besonders in Berlin, mehr zu verstehen", "um das aufzufrischen", "damit ich mich ein bisschen verständigen kann"],
 new=["Ich lerne Türkisch, um meine Nachbarn zu verstehen.", "Sie hört Radio, um ihr Französisch aufzufrischen.", "Ich lerne Englisch, damit meine Kunden mich verstehen."],
 note="Reasons for learning: um … zu (same subject) or damit (different subject or modal verb).",
 title_en="Review: Warum lernst du …? – um … zu / damit")
t = c.t
c.write(
 title_de="Welche Sprachen lernst du?", title_en="Which languages are you learning?",
 hook="A video reply to Easy Russian: Berliners talk about the languages they learn and why – Swedish because of a flatmate (or IKEA), English for the police, Kiswahili for an exchange to Zanzibar, Esperanto because it is 'universal' – and an artist who painted a famous image on the Berlin Wall.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über meine Sprachkenntnisse sprechen.", "en": "I can talk about my language skills."},
  {"de": "Ich kann Gründe für das Sprachenlernen nennen.", "en": "I can give reasons for learning languages."},
  {"de": "Ich kann irreale Wünsche in Gegenwart und Vergangenheit ausdrücken.", "en": "I can express unreal wishes in present and past."},
  {"de": "Ich kann sagen, was beim Lernen schwierig ist.", "en": "I can say what is difficult in learning."}],
 toc={"kommunikation": ["Sprachkenntnisse beschreiben", "Lerngründe nennen", "Wünsche äußern"], "wortschatz": ["Sprachen und Lernen", "Arbeit", "Alltag"], "grammatik": ["Wenn du über Nacht … könntest", "Sprachkenntnisse beschreiben", "um … zu / damit"], "aussprache": ["Sprachnamen betonen"], "landeskunde": "Fremdsprachen in Deutschland", "film": "Which languages are you learning?"},
 meet_episode={"intro": "A video answer to Easy Russian: on a cold day in Berlin, people say which languages they are learning, which ones they have forgotten, and which language they would like to speak overnight.",
  "speakers": [], "format": "Street interviews.",
  "before_watch": ["Which languages do you speak?", "Which language would you like to learn and why?", "What is the hardest thing about learning a language?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "This episode is a reply to which channel?", "options": ["Easy Russian", "Easy French", "Easy Spanish"], "answer": 0},
   {"q": "Which language is mentioned for work?", "options": ["English", "Latin", "Esperanto"], "answer": 0},
   {"q": "What question is asked at the end?", "options": ["Which language would you speak overnight?", "How many languages do you speak?", "Where did you learn German?"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 1 want to learn Swedish?", "options": ["She had a Swedish flatmate", "For work", "She likes IKEA"], "answer": 0, "t": t("Mitbewohnerin")},
   {"q": "Why does Person 3 want to learn Arabic, Turkish and Vietnamese?", "options": ["To understand people in Berlin", "For holidays", "For his job"], "answer": 0, "t": t("Vietnamesisch")},
   {"q": "What can Person 6 still do in Italian?", "options": ["Order food and complain about the bill", "Read novels", "Nothing"], "answer": 0, "t": t("Rechnung stimmt nicht")},
   {"q": "Why is Person 12 learning Kiswahili?", "options": ["For an exchange to Zanzibar", "For university", "For a friend"], "answer": 0, "t": t("Sansibar")},
   {"q": "Why would Person 18 choose Arabic?", "options": ["It is in demand and useful worldwide", "It sounds beautiful", "Family reasons"], "answer": 0, "t": t("gefragt")}]}},
 vocab_map={"title": "Sprachen lernen", "groups": [
   {"label": "Sprachen", "items": ["die Muttersprache", "fließend", "ein paar Brocken", "sich verständigen", "der Klang", "die Silbe", "konstruiert", "die Verbindung", "weit kommen mit"]},
   {"label": "Lernen", "items": ["regelmäßig", "auffrischen", "herausfordernd", "der Austausch", "sich im Sand verlaufen", "sich durchringen", "in Angriff nehmen"]},
   {"label": "Arbeit und Medien", "items": ["beruflich", "gefragt sein", "vorschlagen", "im Kasten haben", "unheimlich"]},
   {"label": "Alltag", "items": ["die Mitbewohnerin", "damalig", "im Regelfall", "die Rechnung", "überleben", "bisweilen", "die Hochburg"]}]},
 pronunciation={"focus": "Sprachnamen betonen", "explanation": "Most language names ending in -isch are stressed on the syllable before -isch: SCHWEdisch, ENGlisch, RUSsisch, jaPAnisch, aRAbisch, franZÖsisch, itaLIEnisch, SPAnisch. Exception: DEUTSCH (one syllable).",
  "items": [{"de": "Schwedisch", "note": "SCHWE-disch"}, {"de": "Französisch", "note": "fran-ZÖ-sisch"}, {"de": "Arabisch", "note": "a-RA-bisch"}, {"de": "Japanisch", "note": "ja-PA-nisch"}],
  "task": "Sagen Sie: „Ich spreche fließend Englisch, einigermaßen Französisch und ein paar Brocken Japanisch.“"},
 real_life=[{"title": "Im Sprachcafé", "context": "Zwei Lernende lernen sich kennen. / Two learners meet.", "lines": [
   {"speaker": "Mehmet", "text": "Welche Sprachen sprichst du?"}, {"speaker": "Julia", "text": "Deutsch ist meine Muttersprache, Englisch spreche ich fließend, und Spanisch kann ich einigermaßen."},
   {"speaker": "Mehmet", "text": "Und warum bist du hier?"}, {"speaker": "Julia", "text": "Ich will mein Türkisch auffrischen. Ich hatte mal einen Kurs, aber das hat sich im Sand verlaufen."},
   {"speaker": "Mehmet", "text": "Super! Dann helfe ich dir mit Türkisch und du mir mit Deutsch."}]},
  {"title": "Beim Bewerbungsgespräch", "context": "Fragen zu Sprachkenntnissen. / Questions about languages.", "lines": [
   {"speaker": "Personalchefin", "text": "Welche Fremdsprachen sprechen Sie?"}, {"speaker": "Bewerber", "text": "Englisch fließend und Arabisch als Muttersprache. Französisch habe ich in der Schule gelernt, das müsste ich auffrischen."},
   {"speaker": "Personalchefin", "text": "Arabisch ist bei uns sehr gefragt. Wir haben viele Kunden in Ägypten."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Muttersprache", "mother tongue"], ["fließend", "fluent"], ["auffrischen", "to brush up"], ["die Silbe", "syllable"], ["herausfordernd", "challenging"], ["sich verständigen", "to communicate"], ["regelmäßig", "regularly"], ["vorschlagen", "to suggest"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer lernt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum lernt Person 2 Englisch?", "options": ["Er muss es beruflich.", "Für den Urlaub.", "Für seine Freundin."], "answer": 0, "explain": "„Weil ich es beruflich muss.“", "t": t("beruflich muss")},
   {"q": "Warum möchte Person 4 Spanisch lernen?", "options": ["Es ist eine vielgesprochene, schöne Sprache.", "Sie wohnt in Spanien.", "Für die Schule."], "answer": 0, "explain": "„… vielgesprochene Sprache …“", "t": t("vielgesprochene")},
   {"q": "Was ist für Person 7 am schwierigsten?", "options": ["die Motivation", "die Grammatik", "die Aussprache"], "answer": 0, "explain": "„Eigentlich die Motivation …“", "t": t("Motivation")},
   {"q": "Warum wählt Person 16 Französisch?", "options": ["weil es so schön klingt", "für die Arbeit", "wegen der Familie"], "answer": 0, "explain": "„Weil es so schön klingt.“", "t": t("so schön klingt")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 3 hat Finnisch zu Ende gelernt.", "answer": False, "explain": "„… das hat sich dann ein bisschen im Sand verlaufen.“", "t": t("im Sand verlaufen")},
   {"q": "Person 5 kann noch gut Spanisch.", "answer": False, "explain": "„Spanisch ist leider verloren gegangen.“", "t": t("verloren gegangen")},
   {"q": "Der Künstler lebt seit 2010 in Berlin.", "answer": True, "explain": "„2010.“", "t": t("2010")},
   {"q": "Person 17 hat schon Esperanto gelernt.", "answer": False, "explain": "„Ich habe es noch nicht gemacht.“", "t": t("noch nicht gemacht")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II", "instruction_de": "Ergänzen Sie könntest, wäre oder hätte.", "instruction_en": "Fill in.", "items": [
   {"q": "Wenn du über Nacht eine Sprache sprechen ___, …", "answers": ["könntest"], "explain": "du könntest."},
   {"q": "… was ___ das?", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Ich ___ die Chance gehabt, Latein zu machen.", "answers": ["hätte"], "explain": "Konj. II Vergangenheit: hätte … gehabt."}]},
  {"id": "5", "type": "gap", "skill": "Wortschatz", "title_de": "Sprachkenntnisse", "instruction_de": "Ergänzen Sie fließend, Brocken, einigermaßen oder auffrischen.", "instruction_en": "Fill in.", "items": [
   {"q": "Sie spricht ___ Schwedisch – wie eine Schwedin.", "answers": ["fließend"], "explain": "sehr gut."},
   {"q": "Ich kann nur ein paar ___ Kiswahili.", "answers": ["Brocken"], "explain": "wenige Wörter."},
   {"q": "Englisch kann ich noch ___.", "answers": ["einigermaßen"], "explain": "mittel."},
   {"q": "Ich will mein Französisch ___.", "answers": ["auffrischen"], "explain": "wiederholen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "um … zu / damit", "instruction_de": "Ergänzen Sie um oder damit.", "instruction_en": "Fill in um or damit.", "items": [
   {"q": "Ich lerne Arabisch, ___ die Leute hier zu verstehen.", "answers": ["um"], "explain": "gleiches Subjekt."},
   {"q": "Ich lerne Kiswahili, ___ ich mich verständigen kann.", "answers": ["damit"], "explain": "mit Modalverb: damit."},
   {"q": "Er fährt nach Frankreich, ___ sein Französisch aufzufrischen.", "answers": ["um"], "explain": "gleiches Subjekt."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["lernst du?", "Welche Sprachen"], "answer": "Welche Sprachen lernst du?", "alt": []},
   {"words": ["fließend", "Sie", "Französisch.", "spricht"], "answer": "Sie spricht fließend Französisch.", "alt": []},
   {"words": ["verloren gegangen.", "Mein Spanisch", "leider", "ist"], "answer": "Mein Spanisch ist leider verloren gegangen.", "alt": []},
   {"words": ["ganz gut weit.", "Mit Englisch", "man", "kommt"], "answer": "Mit Englisch kommt man ganz gut weit.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Das hat sich im Sand verlaufen.“", "options": ["Das ist langsam zu Ende gegangen.", "Das war am Strand.", "Das war sehr erfolgreich."], "answer": 0, "explain": "= ohne Ergebnis aufgehört.", "t": t("im Sand verlaufen")},
   {"q": "„etwas in Angriff nehmen“", "options": ["mit etwas anfangen", "jemanden angreifen", "etwas verbieten"], "answer": 0, "explain": "= beginnen.", "t": t("in Angriff")},
   {"q": "„Wir haben alle Interviews im Kasten.“", "options": ["Wir haben alles gefilmt.", "Die Interviews sind verloren.", "Wir haben eine Kiste."], "answer": 0, "explain": "im Kasten = fertig aufgenommen.", "t": t("im Kasten")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Sprachen", "instruction_de": "Schreiben Sie 80–100 Wörter: Welche Sprachen sprechen Sie, und wie gut? Warum lernen Sie Deutsch? Welche Sprache würden Sie gern über Nacht können?", "instruction_en": "Write 80–100 words about your languages.",
   "items": [{"q": "Sprachen – Niveau – Gründe – Wunsch"}],
   "model": "Meine Muttersprache ist Portugiesisch. Englisch spreche ich fließend, weil ich es beruflich jeden Tag brauche. Französisch habe ich in der Schule gelernt, aber davon kann ich nur noch ein paar Brocken. Deutsch lerne ich seit einem Jahr, um mich in Berlin besser verständigen zu können. Am herausforderndsten finde ich die Artikel und die Motivation, regelmäßig zu lernen. Wenn ich über Nacht eine Sprache sprechen könnte, wäre das Japanisch, weil mir der Klang so gut gefällt. Ich hätte schon früher damit anfangen sollen!"}],
 speaking_mission={"goal": "Sprachenporträt: Stellen Sie Ihre Sprachen in einer Minute vor und fragen Sie einen Partner nach seinem Sprachwunsch. / Language portrait.",
  "prep": ["Welche Sprachen sprichst du?", "Wie gut?", "Welche Sprache würdest du gern über Nacht können?"],
  "starters": ["Meine Muttersprache ist …", "… spreche ich fließend.", "Ich kann ein paar Brocken …", "Ich lerne Deutsch, um …", "Wenn ich über Nacht … könnte, …"],
  "checklist": ["I described my levels.", "I gave reasons (um … zu / damit).", "I used Konjunktiv II.", "I asked my partner."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Sie spricht ___ Englisch. (sehr gut)", "a": "fließend"}, {"q": "Wenn ich eine Sprache sprechen ___ … (können)", "a": "könnte"}, {"q": "Was ist eine Muttersprache?", "a": "die erste Sprache, die man lernt"},
   {"q": "Was bedeutet „auffrischen“?", "a": "wiederholen, verbessern"}, {"q": "Ich lerne Türkisch, ___ meine Nachbarn zu verstehen.", "a": "um"}, {"q": "Plural von „Silbe“?", "a": "Silben"}],
  "can_do": ["I can describe my language skills.", "I can give reasons for learning.", "I can express unreal wishes.", "I can name learning difficulties."]},
 sprachmemo={"prompts": ["Welche Sprachen sprechen Sie und wie gut?", "Warum lernen Sie Deutsch?", "Was finden Sie beim Lernen am schwierigsten?", "Welche Sprache würden Sie gern über Nacht sprechen können?"]},
 culture_note={"title": "Fremdsprachen in Deutschland", "text": "Almost all German pupils learn English from primary school, and many add a second foreign language – usually French, Spanish or Latin – from year 6 or 7. Latin is still taught at many Gymnasien, partly because some university subjects used to require the 'Latinum'. In big cities like Berlin, where around a third of the population has a migration background, you also hear Turkish, Arabic, Polish, Russian and Vietnamese every day. According to surveys, about two thirds of Germans can hold a conversation in at least one foreign language, most often English."})
