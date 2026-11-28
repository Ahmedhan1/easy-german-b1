"""ep077 – What do Germans think about the USA? | Easy German 104"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(77, "V9HQJ9hKZQk", "What do Germans think about the USA? | Easy German 104", 608)
H, A, P = "Host", "Amy", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Zuschauer, und herzlich willkommen zurück zu einer neuen Episode von Easy German! Ich bin heute ein bisschen krank, aber das macht gar nichts, denn wir haben heute einen wunderbaren Gastmoderator, nämlich Amy aus den USA.", unc("Name in captions: 'armee' / 'army'")),
 (H, "Was machst du denn in Deutschland?"), (A, "Ich studiere an der Universität Marburg. Ich studiere Neurowissenschaft, und heute bin ich extra in Berlin, um mit euch eine Episode zu drehen."), (H, "Amy, was wirst du die Leute fragen?"), (A, "Ich möchte wissen, was den Leuten am meisten an den USA gefällt."),
 (H, "Das ist eine sehr gute Frage. Wisst ihr, wir hatten ja schon mal eine Episode „Typical American“, mit Shane. Da gab es sehr viele Diskussionen unter dieser Episode, weil wir einmal natürlich viele Zuschauer in den USA haben, aber weil es auch ein sehr kontroverses Thema ist. Viele Deutsche haben eine Meinung zu den USA, und heute wollen wir wissen: Was ist das Positivste, das Beste? Hier ist ein Mikrofon. Los geht's!"),
 (A, "Was gefällt Ihnen am meisten an den USA?"), (P(1), "Die Natur."), (P(2), "Mir gefällt die Weitläufigkeit. Also sehr viel schöne Natur in den USA, ihre Nationalparks."), (P(3), "Ben & Jerry's, vielleicht. Das Eis."), (A, "Das stimmt."),
 (P(4), "Dass sie sehr gut feiern können. Das kann sonst kein anderer.", unc("Partly unclear")), (P(5), "Das Gefühl der Freiheit. Das Gefühl, dass alles möglich ist."),
 (P(6), "Mir gefällt die Toleranz der Leute. Dass man in New York zum Beispiel ganz viel Kultur hat, aber auch ganz viele unterschiedliche Kulturen, die zusammen sind. Also Melting Pot, im positiven Sinne."),
 (P(7), "Also was mir am besten gefällt an den USA: dass es so gemischt ist. Also viele Menschen. So wie Deutschland, oder, wisst ihr, wie Berlin, nur ein bisschen größer.", unc("Partly unclear")),
 (P(8), "Und wir haben zum Beispiel Drive-ins, wenn Sie Geld abheben wollen. Das fand ich schon sehr lustig.", unc("Partly unclear; a remark on drug laws omitted")),
 (P(9), "Die Leute leben ein bisschen lockerer, habe ich das Gefühl. Wenn sie zum Beispiel ein Haus bauen, dann verkaufen sie es auch wieder und ziehen um. In Deutschland baut man ein Haus und will da sein ganzes Leben verbringen.", unc("Answer reconstructed from weak captions")),
 (A, "Was gefällt Ihnen am wenigsten an den USA?"), (P(10), "Ihre Kriegsmentalität. Möchtegern-Weltpolizei. Ich will jetzt nicht weit ausholen, aber dass sie sich überall einmischen, in jegliche internationale Beziehungen. Dass sie immer meinen, sie müssten überall mitmischen."),
 (P(11), "Am wenigsten das Essen. Dass man also viel Fast Food hat, und es gibt wenig richtige Esskultur."), (A, "Ja, das stimmt. Aber hier gibt es auch viele nette Restaurants."), (P(11), "Das findet man dort seltener."), (P(12), "Am wenigsten: die Kriegsführung. Das finde ich nicht so gut, was da gemacht wird.", unc("Political remark shortened")),
 (A, "Was ist der größte Unterschied zwischen Deutschen und Amerikanern?"), (P(13), "Schwer zu beantworten."),
 (P(14), "Amerikaner dürfen auf ihr Land stolz sein, und Deutsche dürfen auf ihr Land nicht so stolz sein. Die sind ehrlicher mit sich selber, die Deutschen. Die Geschichte, und auch die Kultur, die dahintersteckt.", unc("ASR: 'und deutsche dürfen sich auf ihr land stolz sind'")),
 (P(15), "Deutsche sind oft sehr verbissen. Also ich habe selbst lange im Ausland gelebt, und da habe ich den Unterschied gemerkt. Aber letztlich wächst ja alles immer mehr zusammen, deswegen sind die Unterschiede auch gar nicht mehr so groß."),
 (P(15), "Aber ich denke, da ist man viel lässiger. Wenn man mal nicht pünktlich ist, dann ist es auch okay, und man ist nicht so schnell sauer."),
 (P(16), "Ich finde das schwierig zu sagen, weil in Amerika alles möglich ist. Es gibt alles in Amerika: Es gibt die Intelligentesten, es gibt die Dümmsten. Also ich finde das sehr schwierig zu sagen. Ich würde dann doch sagen, dass die Deutschen mehr Tiefe haben, vielleicht. Ja, die Kultur."),
 (P(17), "Ich bin halb Engländerin. Die Deutschen sind sehr stramm. Die sind halt immer in der Spur, und in Amerika ist meistens alles okay.", unc("Answer partly unclear")),
 (P(18), "Die Deutschen sind, habe ich das Gefühl, ein bisschen gelassener."), (P(19), "Aber sie sind ja ehrlich. Wir haben keine Doppelmoral.", unc("Start of the answer unclear")),
 (P(20), "Ich glaube, dass die Deutschen irgendwann mal so eine Niederlage erlitten haben, dass sie daraus gelernt haben, und die Amerikaner nicht."),
 (P(21), "Also ich habe Freundinnen in den USA. Wir haben denselben Musikgeschmack, und ich achte wahrscheinlich eher auf die Gemeinsamkeiten anstatt auf die Unterschiede."),
 (P(22), "Was Politisches: Die USA sind viel, viel gespaltener, in extrem Liberale und extrem Konservative. Und bei uns ist das mehr kontinuierlich."),
 (P(23), "Abgesehen davon, dass sie sehr auf ihr Äußeres achten: Sie machen sehr gerne Party."), (A, "Die Deutschen machen keine Party?"), (P(23), "Doch, aber es ist ein anderes Lebensgefühl, was sie haben.", unc("Partly unclear")), (P(24), "Amerikaner sind höflicher."),
 (H, "Liebe Leute, mittlerweile ist es schon dunkel geworden. Amy ist zurück. Ihr habt echt viel gefragt, so lange, dass es schon dunkel geworden ist. Wie war's denn?"),
 (A, "Es war eine Überraschung. Ich hätte wissen sollen, dass die Deutschen viele Vorurteile gegen die Amerikaner haben. Also es gab viele negative Antworten, fast alle waren negativ."), (H, "Das ist krass."), (A, "Ja, ich bin traurig. Aber ich werde drüber hinwegkommen.", unc("ASR: 'aber ich würde besser sein'")),
 (H, "Das tut mir natürlich leid. Was haben die Leute denn gesagt?"), (A, "Sie haben gesagt, dass wir schlecht essen, dass wir dumm sind, dass wir dick sind, und so weiter. Schlechte Dinge.", unc("ASR: 'dass wir schließlich sind'")),
 (H, "Das ist krass. Ich habe es ja selber noch nicht gesehen, ich bin gespannt, das anzugucken. Was denkst du denn: Waren das alles Linke, die ihr gefragt habt, die haben ja in der Regel mehr Vorurteile gegen Amerikaner? Oder sind Deutsche einfach an sich unfreundlich?"),
 (A, "Nein, nicht alle. Es gab ein paar Deutsche, die sehr freundlich waren, aber es war selten. Ich finde, es gibt einen Unterschied zwischen Berlin und ganz Deutschland. Berlin ist eigentlich eine internationale Stadt, mit vielen Amerikanern."),
 (H, "Wir sind gespannt. Wir gucken uns das Material selber noch mal an, wir freuen uns auf eure Rückmeldungen dazu, und wir werden auf jeden Fall eine Nachfolge dazu machen. In welcher Form, werden wir euch später noch verraten. Und danke erst mal fürs Zuschauen!"),
 (H, "Liebe Amis, tut mir leid: Nicht alle Deutschen sind so. Nicht alle Deutschen haben so viele Vorurteile. Ich mag auch Amerika. Tschüss und bis zum nächsten Mal!", unc("Closing lines partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode with a guest presenter from the USA. The lower-case auto captions are weak; unclear and very offensive passages are omitted and logged. Nothing has been invented.", "medium"),
          (69, "dass eine beschissene frage", "(omitted)", "Rude remark without content", "high"), (133, "marihuana in kalifornien legalisiert ist finde ich auch ganz toll", "(omitted)", "Drug-related remark omitted from the learning text", "medium"),
          (189, "ich finde amerika nicht cool ok vielen dank", "(omitted)", "Short negative remark", "medium"), (210, "am wenigsten obamas kriegsführung", "Am wenigsten: die Kriegsführung", "Name of politician removed; political remark shortened", "medium"),
          (243, "sind beide bekloppt", "(omitted)", "Insult", "medium"), (292, "es gibt die dicksten es gibt in münchen", "(omitted)", "Body-shaming remark and unclear fragment", "medium"),
          (322, "chef wollte glaubt der amerikaner sind oberflächlich und die deutschen scheinbar noch keine ahnung", "(omitted)", "Unclear, stereotype", "low"), (330, "die namen sind ein bisschen mehr dauernd us-amerikanische begriff", "(omitted)", "Unintelligible", "low"),
          (385, "ich bin eigentlich ein usa groß geworden … 2000 deutschen die sind sofort weg … vor der kammer", "(omitted)", "Unintelligible passage with insults", "low"), (369, "achten sehr viel auf der ausländer", "(omitted)", "Unclear", "low")]:
    c.log(*a)
V = c.vocab
V("Gastmoderator", "Nomen", "guest presenter", "denn wir haben heute einen wunderbaren Gastmoderator", "Heute haben wir einen Gastmoderator aus Wien.", article="der", plural="die Gastmoderatoren", group="Medien", note="die Gastmoderatorin")
V("Neurowissenschaft", "Nomen", "neuroscience", "Ich studiere Neurowissenschaft", "Sie forscht in der Neurowissenschaft.", article="die", plural="die Neurowissenschaften", level="extra", group="Studium")
V("kontrovers", "Adj.", "controversial", "weil es auch ein sehr kontroverses Thema ist", "Das Thema wird kontrovers diskutiert.", group="Meinung")
V("Weitläufigkeit", "Nomen", "vastness, spaciousness", "Mir gefällt die Weitläufigkeit.", "Die Weitläufigkeit der Landschaft ist beeindruckend.", article="die", plural="(kein Plural)", level="extra", group="Natur", note="weitläufig")
V("Nationalpark", "Nomen", "national park", "ihre Nationalparks", "Der Yellowstone ist ein berühmter Nationalpark.", article="der", plural="die Nationalparks", group="Natur")
V("Toleranz", "Nomen", "tolerance", "Mir gefällt die Toleranz der Leute.", "Toleranz ist in einer Großstadt wichtig.", article="die", plural="(kein Plural)", group="Gesellschaft", note="tolerant")
V("gemischt", "Adj./Partizip", "mixed", "dass es so gemischt ist", "Die Klasse ist sehr gemischt.", group="Gesellschaft")
V("Geld abheben", "Ausdruck", "to withdraw money", "wenn Sie Geld abheben wollen", "Ich muss noch Geld abheben.", level="expression", group="Alltag")
V("locker", "Adj.", "relaxed, laid-back", "Die Leute leben ein bisschen lockerer", "Sie sieht das ganz locker.", group="Eigenschaften")
V("sich einmischen", "Verb, reflexiv, trennbar", "to interfere", "dass sie sich überall einmischen", "Misch dich nicht in meine Sachen ein!", group="Politik", forms="mischt sich ein – hat sich eingemischt")
V("weit ausholen", "Ausdruck", "to go far back (when explaining)", "Ich will jetzt nicht weit ausholen", "Um das zu erklären, muss ich weit ausholen.", level="expression", group="Kommunikation")
V("Esskultur", "Nomen", "food culture", "es gibt wenig richtige Esskultur", "Italien hat eine reiche Esskultur.", article="die", plural="die Esskulturen", group="Essen")
V("Unterschied", "Nomen", "difference", "Was ist der größte Unterschied zwischen Deutschen und Amerikanern?", "Ich sehe keinen Unterschied.", article="der", plural="die Unterschiede", group="Vergleich")
V("verbissen", "Adj.", "dogged, grim, overly serious", "Deutsche sind oft sehr verbissen.", "Er arbeitet verbissen an seinem Projekt.", group="Eigenschaften")
V("merken", "Verb", "to notice", "da habe ich den Unterschied gemerkt", "Hast du gemerkt, dass sie traurig war?", group="Wahrnehmung", forms="merkt – hat gemerkt")
V("zusammenwachsen", "Verb, trennbar", "to grow together", "Aber letztlich wächst ja alles immer mehr zusammen", "Europa wächst zusammen.", group="Gesellschaft", forms="wächst zusammen – ist zusammengewachsen")
V("lässig", "Adj.", "casual, relaxed", "da ist man viel lässiger", "Er trägt immer lässige Kleidung.", group="Eigenschaften")
V("Tiefe", "Nomen", "depth", "dass die Deutschen mehr Tiefe haben", "Der Film hat keine Tiefe.", article="die", plural="die Tiefen", group="Kultur", note="tief")
V("gelassen", "Adj.", "calm, composed", "ein bisschen gelassener", "Bleib gelassen!", group="Eigenschaften", note="Recycled from chapter 61")
V("Doppelmoral", "Nomen", "double standards", "Wir haben keine Doppelmoral.", "Das ist reine Doppelmoral!", article="die", plural="(kein Plural)", level="extra", group="Politik")
V("Niederlage", "Nomen", "defeat", "dass die Deutschen irgendwann mal so eine Niederlage erlitten haben", "Die Mannschaft hat eine Niederlage erlitten.", article="die", plural="die Niederlagen", group="Politik", note="Gegenteil: der Sieg")
V("Gemeinsamkeit", "Nomen", "something in common", "eher auf die Gemeinsamkeiten anstatt auf die Unterschiede", "Wir haben viele Gemeinsamkeiten.", article="die", plural="die Gemeinsamkeiten", group="Vergleich", note="gemeinsam")
V("gespalten", "Adj./Partizip", "divided", "Die USA sind viel, viel gespaltener", "Die Gesellschaft ist gespalten.", group="Politik", note="spalten")
V("Äußeres", "Nomen (Adj.)", "appearance, looks", "dass sie sehr auf ihr Äußeres achten", "Er achtet sehr auf sein Äußeres.", article="das", plural="(kein Plural)", group="Eigenschaften")
V("Lebensgefühl", "Nomen", "attitude to life, way of life", "es ist ein anderes Lebensgefühl", "Am Meer habe ich ein anderes Lebensgefühl.", article="das", plural="die Lebensgefühle", group="Kultur")
V("Vorurteil", "Nomen", "prejudice", "dass die Deutschen viele Vorurteile gegen die Amerikaner haben", "Wir sollten keine Vorurteile haben.", article="das", plural="die Vorurteile", group="Gesellschaft", note="Vorurteile gegen + Akk.")
V("Rückmeldung", "Nomen", "feedback", "wir freuen uns auf eure Rückmeldungen dazu", "Danke für deine Rückmeldung!", article="die", plural="die Rückmeldungen", group="Medien")
V("verraten", "Verb", "to reveal; to betray", "werden wir euch später noch verraten", "Ich verrate dir ein Geheimnis.", group="Kommunikation", forms="verrät – hat verraten")
c.grammar_lib("vergleich", ["Die USA sind viel, viel gespaltener", "Amerikaner sind höflicher.", "Die Deutschen sind, habe ich das Gefühl, ein bisschen gelassener."],
 new=["In den USA ist vieles größer als in Deutschland.", "Die Deutschen sind pünktlicher, die Amerikaner lockerer.", "Berlin ist internationaler als viele andere Städte."],
 note="Comparing countries: viel / ein bisschen + comparative (viel gespaltener, ein bisschen gelassener), + als: höflicher als die Deutschen.",
 title_en="Comparing cultures: höflicher, gelassener, viel gespaltener")
c.grammar_new("vorurteile_ausdruecken", "Meinungen relativieren und Vorurteile vermeiden", "Qualifying opinions and avoiding stereotypes",
 "Generalisations ('Die Deutschen sind …', 'Die Amerikaner sind …') easily become stereotypes. German has many ways to soften or qualify: Ich habe das Gefühl, dass … / Habe ich das Gefühl. – Vielleicht, eher, oft, meistens. – Nicht alle … / Es gibt solche und solche. – Das ist schwierig zu sagen. – Ich achte eher auf die Gemeinsamkeiten. – Ich würde (dann doch) sagen, dass …",
 {"head": ["pauschal", "relativiert"], "rows": [["Die Deutschen sind verbissen.", "Deutsche sind oft ein bisschen verbissen, habe ich das Gefühl."], ["Amerikaner essen schlecht.", "In den USA gibt es vielleicht mehr Fast Food."], ["Alle Deutschen haben Vorurteile.", "Nicht alle Deutschen haben Vorurteile."], ["Das ist so.", "Das ist schwierig zu sagen."]]},
 ["Die Deutschen sind, habe ich das Gefühl, ein bisschen gelassener.", "Ich finde das schwierig zu sagen", "Nicht alle Deutschen haben so viele Vorurteile."],
 ["Ich habe das Gefühl, dass die Leute hier offener sind.", "Viele Amerikaner sind vielleicht höflicher.", "Es gibt solche und solche."],
 "Words like oft, eher, vielleicht, meistens and 'habe ich das Gefühl' make a generalisation sound fairer.",
 [{"q": "Deutsche sind ___ pünktlich. (often)", "a": "oft"}, {"q": "___ alle Amerikaner essen Fast Food.", "a": "Nicht"}, {"q": "Das ist schwierig zu ___.", "a": "sagen"}])
c.grammar_lib("konj2_verg", ["Ich hätte wissen sollen, dass die Deutschen viele Vorurteile gegen die Amerikaner haben.", "Ich würde dann doch sagen, dass die Deutschen mehr Tiefe haben"],
 new=["Ich hätte das nicht gedacht.", "Wir hätten früher fragen sollen.", "Das hätte ich gern gewusst."],
 note="hätte + infinitive + sollen = should have (Konjunktiv II past with a modal verb): Ich hätte es wissen sollen.",
 title_en="Ich hätte es wissen sollen")
t = c.t
c.write(
 title_de="Was denken Deutsche über die USA?", title_en="What do Germans think about the USA?",
 hook="American guest presenter Amy asks Berliners what they like most about the USA: national parks, freedom, tolerance, the 'melting pot' – but the conversation soon turns to war, fast food and differences in mentality. At the end, Amy is surprised – and a little sad – about the many prejudices.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann Kulturen vergleichen.", "en": "I can compare cultures."},
  {"de": "Ich kann Meinungen relativieren und Vorurteile vermeiden.", "en": "I can qualify opinions and avoid stereotypes."},
  {"de": "Ich kann über positive und negative Seiten eines Landes sprechen.", "en": "I can talk about positive and negative sides of a country."},
  {"de": "Ich kann „Ich hätte … sollen“ verwenden.", "en": "I can use 'Ich hätte … sollen'."}],
 toc={"kommunikation": ["Länder vergleichen", "Meinungen relativieren", "auf Kritik reagieren"], "wortschatz": ["Eigenschaften", "Politik und Gesellschaft", "Vergleich"], "grammatik": ["höflicher, gelassener", "Meinungen relativieren", "Ich hätte es wissen sollen"], "aussprache": ["Englische Wörter: Fast Food, Party, Drive-in"], "landeskunde": "Deutschland und die USA", "film": "What do Germans think about the USA?"},
 meet_episode={"intro": "A neuroscience student from the USA who studies in Marburg is the guest presenter. She asks Berliners about the USA – and is surprised by the answers.",
  "speakers": [{"name": "Amy", "role": "guest presenter from the USA"}], "format": "Street interviews and a conversation at the end.",
  "before_watch": ["What do you know about the USA?", "Which clichés exist about Americans?", "How do you react to prejudices about your country?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where does Amy study?", "options": ["In Marburg", "In Berlin", "In New York"], "answer": 0},
   {"q": "How were most answers, according to Amy?", "options": ["Mostly negative", "Mostly positive", "Neutral"], "answer": 0},
   {"q": "What does the host plan?", "options": ["A follow-up episode", "A trip to the USA", "Nothing"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 2 like?", "options": ["The vast nature and national parks", "The cities", "The cars"], "answer": 0, "t": t("Nationalparks")},
   {"q": "What does Person 6 like about New York?", "options": ["Tolerance and many cultures", "The skyscrapers", "The shopping"], "answer": 0, "t": t("Melting Pot")},
   {"q": "What does Person 11 like least?", "options": ["The food – a lot of fast food", "The weather", "The music"], "answer": 0, "t": t("Fast Food")},
   {"q": "What does Person 21 focus on?", "options": ["Similarities, not differences", "Politics", "Food"], "answer": 0, "t": t("Gemeinsamkeiten")},
   {"q": "Why is Berlin different, according to Amy?", "options": ["It is international, with many Americans", "It is smaller", "It is in the east"], "answer": 0, "t": t("internationale Stadt")}]}},
 vocab_map={"title": "USA und Deutschland", "groups": [
   {"label": "Eigenschaften", "items": ["locker", "verbissen", "lässig", "gelassen", "die Tiefe", "das Äußere", "das Lebensgefühl"]},
   {"label": "Politik und Gesellschaft", "items": ["kontrovers", "die Toleranz", "gemischt", "sich einmischen", "die Doppelmoral", "die Niederlage", "gespalten", "das Vorurteil"]},
   {"label": "Vergleich", "items": ["der Unterschied", "die Gemeinsamkeit", "merken", "zusammenwachsen"]},
   {"label": "Sonstiges", "items": ["der Gastmoderator", "die Neurowissenschaft", "die Weitläufigkeit", "der Nationalpark", "Geld abheben", "weit ausholen", "die Esskultur", "die Rückmeldung", "verraten"]}]},
 pronunciation={"focus": "Englische Wörter im Deutschen", "explanation": "Many English words are used in German with German grammar: das Fast Food, die Party (die Partys), der Drive-in, der Melting Pot. They keep a roughly English pronunciation, but Germans often pronounce the final consonant hard and use a German r. Plural of English words ending in -y: -ys (die Partys, die Hobbys).",
  "items": [{"de": "die Party / die Partys", "note": "plural -ys"}, {"de": "das Fast Food", "note": "[ˈfaːstfuːt]"}, {"de": "der Drive-in", "note": "[ˈdraɪ̯fɪn]"}, {"de": "die Toleranz", "note": "to-le-RANZ"}],
  "task": "Sagen Sie: „In den USA gibt es viele Partys, Fast Food und Drive-ins – aber auch viel Toleranz.“"},
 real_life=[{"title": "Austauschstudentin", "context": "Eine Amerikanerin und ein Deutscher im Wohnheim. / An American and a German in a dorm.", "lines": [
   {"speaker": "Kelly", "text": "Was denkst du eigentlich über die USA?"}, {"speaker": "Max", "text": "Mir gefallen die Nationalparks und das Gefühl, dass alles möglich ist."},
   {"speaker": "Kelly", "text": "Und was gefällt dir nicht?"}, {"speaker": "Max", "text": "Das ist schwierig zu sagen. Vielleicht, dass die Gesellschaft so gespalten ist. Aber das sind ja nicht alle."},
   {"speaker": "Kelly", "text": "Ich finde, die Deutschen sind manchmal ein bisschen verbissen."}, {"speaker": "Max", "text": "Da hast du wahrscheinlich recht!"}]},
  {"title": "Nach der Umfrage", "context": "Zwei Reporter. / Two reporters.", "lines": [
   {"speaker": "Reporterin", "text": "Die Antworten waren fast alle negativ."}, {"speaker": "Kollege", "text": "Das hätte ich nicht gedacht. Ich hätte mehr positive Antworten erwartet."},
   {"speaker": "Reporterin", "text": "Wir sollten eine Nachfolge machen und auf die Gemeinsamkeiten schauen."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["das Vorurteil", "prejudice"], ["der Unterschied", "difference"], ["die Gemeinsamkeit", "similarity"], ["verbissen", "dogged"], ["gespalten", "divided"], ["sich einmischen", "to interfere"], ["die Niederlage", "defeat"], ["locker", "relaxed"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "USA", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was gefällt Person 5 an den USA?", "options": ["das Gefühl der Freiheit", "das Eis", "die Politik"], "answer": 0, "explain": "„Das Gefühl der Freiheit.“", "t": t("Freiheit")},
   {"q": "Was gefällt Person 10 am wenigsten?", "options": ["die Kriegsmentalität", "das Essen", "die Natur"], "answer": 0, "explain": "„Ihre Kriegsmentalität.“", "t": t("Kriegsmentalität")},
   {"q": "Was sagt Person 15 über die Deutschen?", "options": ["Sie sind oft sehr verbissen.", "Sie sind sehr locker.", "Sie feiern viel."], "answer": 0, "explain": "„Deutsche sind oft sehr verbissen.“", "t": t("verbissen")},
   {"q": "Was sagt Person 22?", "options": ["Die USA sind gespaltener.", "Die USA sind kleiner.", "Die USA sind langweilig."], "answer": 0, "explain": "„Die USA sind viel, viel gespaltener …“", "t": t("gespaltener")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Die Moderatorin ist heute krank.", "answer": True, "explain": "„Ich bin heute ein bisschen krank …“", "t": t("krank")},
   {"q": "Amy studiert Medizin.", "answer": False, "explain": "„Ich studiere Neurowissenschaft …“", "t": t("Neurowissenschaft")},
   {"q": "Person 24 findet Amerikaner höflicher.", "answer": True, "explain": "„Amerikaner sind höflicher.“", "t": t("höflicher")},
   {"q": "Amy sagt, alle Deutschen waren unfreundlich.", "answer": False, "explain": "„Nein, nicht alle.“", "t": t("nicht alle")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Komparativ", "instruction_de": "Ergänzen Sie den Komparativ.", "instruction_en": "Fill in the comparative.", "items": [
   {"q": "Amerikaner sind ___. (höflich)", "answers": ["höflicher"], "explain": "-er."},
   {"q": "Die Deutschen sind ein bisschen ___. (gelassen)", "answers": ["gelassener"], "explain": "-er."},
   {"q": "Die USA sind viel ___. (gespalten)", "answers": ["gespaltener"], "explain": "-er."},
   {"q": "Die Leute leben ___. (locker)", "answers": ["lockerer"], "explain": "-er."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Relativieren", "instruction_de": "Ergänzen Sie oft, nicht, Gefühl oder schwierig.", "instruction_en": "Fill in.", "items": [
   {"q": "Deutsche sind ___ sehr verbissen.", "answers": ["oft"], "explain": "oft = nicht immer."},
   {"q": "___ alle Deutschen haben Vorurteile.", "answers": ["Nicht"], "explain": "nicht alle."},
   {"q": "Ich habe das ___, dass sie gelassener sind.", "answers": ["Gefühl"], "explain": "Ich habe das Gefühl, dass …"},
   {"q": "Das ist ___ zu sagen.", "answers": ["schwierig"], "explain": "schwierig zu sagen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Ich hätte … sollen", "instruction_de": "Ergänzen Sie hätte oder sollen.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich ___ das wissen sollen.", "answers": ["hätte"], "explain": "hätte + Inf. + sollen."},
   {"q": "Wir hätten früher fragen ___.", "answers": ["sollen"], "explain": "Modalverb am Ende: sollen."},
   {"q": "Das ___ ich nicht gedacht.", "answers": ["hätte"], "explain": "Konj. II Vergangenheit."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["am meisten", "Was", "an den USA?", "gefällt Ihnen"], "answer": "Was gefällt Ihnen am meisten an den USA?", "alt": []},
   {"words": ["Vorurteile.", "Viele", "haben", "Deutsche"], "answer": "Viele Deutsche haben Vorurteile.", "alt": []},
   {"words": ["wissen sollen.", "Ich", "das", "hätte"], "answer": "Ich hätte das wissen sollen.", "alt": []},
   {"words": ["den Unterschied", "Ich", "gemerkt.", "habe"], "answer": "Ich habe den Unterschied gemerkt.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Ich will jetzt nicht weit ausholen.“", "options": ["Ich will es kurz erklären.", "Ich will weit reisen.", "Ich will nicht schlagen."], "answer": 0, "explain": "= nicht lange erklären.", "t": t("weit ausholen")},
   {"q": "„Möchtegern-Weltpolizei“", "options": ["jemand, der gern die Welt kontrollieren möchte", "eine echte Polizei", "ein Polizeifilm"], "answer": 0, "explain": "Möchtegern = will etwas sein, ist es aber nicht.", "t": t("Weltpolizei")},
   {"q": "„Wir haben keine Doppelmoral.“", "options": ["Wir haben nicht zwei verschiedene Standards.", "Wir haben keine Moral.", "Wir sind sehr moralisch."], "answer": 0, "explain": "Doppelmoral = unterschiedliche Regeln für sich und andere.", "t": t("Doppelmoral")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Zwei Kulturen", "instruction_de": "Schreiben Sie 80–100 Wörter: Vergleichen Sie Ihr Land mit Deutschland oder den USA. Benutzen Sie Komparative und relativieren Sie Ihre Aussagen.", "instruction_en": "Write 80–100 words comparing two cultures fairly.",
   "items": [{"q": "Unterschiede – Gemeinsamkeiten – relativieren"}],
   "model": "Ich komme aus Kanada und lebe seit einem Jahr in Leipzig. Es ist schwierig, die beiden Länder zu vergleichen, weil es überall solche und solche gibt. Ich habe aber das Gefühl, dass die Deutschen oft direkter sind. In Kanada sind die Leute vielleicht etwas höflicher, aber manchmal auch oberflächlicher. Die Deutschen sind meistens pünktlicher, die Kanadier lockerer. Was mich überrascht hat: In Deutschland gibt es eine reiche Esskultur mit vielen regionalen Gerichten. Insgesamt sehe ich aber mehr Gemeinsamkeiten als Unterschiede. Ich hätte vorher nicht gedacht, dass ich mich hier so schnell wohlfühle."}],
 speaking_mission={"goal": "Fair vergleichen: Diskutieren Sie zu zweit über zwei Länder. Jede pauschale Aussage muss relativiert werden. / Compare fairly.",
  "prep": ["Was gefällt dir an Land X?", "Was ist der größte Unterschied?", "Welche Gemeinsamkeiten gibt es?"],
  "starters": ["Ich habe das Gefühl, dass …", "Das ist schwierig zu sagen.", "Nicht alle …", "Vielleicht sind … ein bisschen …er", "Ich achte eher auf die Gemeinsamkeiten."],
  "checklist": ["I used comparatives.", "I qualified every generalisation.", "I named similarities.", "I reacted politely to the other opinion."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Komparativ von „höflich“?", "a": "höflicher"}, {"q": "Gegenteil von „Unterschied“?", "a": "Gemeinsamkeit"}, {"q": "Ich ___ es wissen sollen.", "a": "hätte"},
   {"q": "Was ist ein Vorurteil?", "a": "eine feste Meinung ohne Erfahrung"}, {"q": "Gegenteil von „Niederlage“?", "a": "Sieg"}, {"q": "Was bedeutet „gespalten“?", "a": "in zwei Teile geteilt"}],
  "can_do": ["I can compare cultures.", "I can qualify opinions.", "I can talk about prejudices.", "I can use 'Ich hätte … sollen'."]},
 sprachmemo={"prompts": ["Was gefällt Ihnen an den USA oder einem anderen Land?", "Welche Vorurteile gibt es über Ihr Land?", "Was ist der größte Unterschied zwischen Ihrem Land und Deutschland?", "Worauf achten Sie mehr: Unterschiede oder Gemeinsamkeiten?"]},
 culture_note={"title": "Deutschland und die USA", "text": "After the Second World War, the USA played a central role in West Germany: the Marshall Plan helped to rebuild the economy, the Berlin Airlift of 1948/49 supplied West Berlin, and many US soldiers were stationed in Germany for decades. American films, music and fast food have shaped German everyday life. At the same time, German views of the USA are mixed: many Germans admire American nature, openness and optimism, but are critical of US foreign policy, military interventions and social inequality. Surveys show that opinions change considerably depending on who is president."})
