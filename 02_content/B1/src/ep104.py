"""ep104 – What is your profession? | Easy German 266"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(104, "JwzYaIz6GMc", "What is your profession? | Easy German 266", 512, ads=[(479, 512, "Membership exercises and subscribe plug")])
H, P = "Interviewerin", lambda n: f"Person {n}"
c.U = [
 (H, "Diese Woche sprechen wir bei Easy German über Berufe. Ich möchte gerne von den Leuten auf der Straße wissen, welchen Beruf sie haben und wie sie zu diesem Beruf gekommen sind. Los geht's!"),
 (H, "Was sind Sie von Beruf?"), (P(1), "Bildhauerin."), (H, "Was sind Sie von Beruf?"), (P(2), "Erzieherin."), (P(3), "Grundschullehrerin."), (P(4), "Designer."),
 (H, "Und was designen Sie?"), (P(4), "Also, Grafikdesign: Drucksachen, Broschüren.", unc("ASR: 'was die seinen sie'")),
 (P(5), "Schauspieler."), (H, "Und wen erziehen Sie?"), (P(2), "Grundschulkinder."),
 (P(6), "Ich bin Germanistin, Promotionsstudentin."), (H, "Und was werden Sie von Beruf, wenn Sie Ihr Studium abschließen?"), (P(6), "Ich will vielleicht im Verlag arbeiten oder als Pressesprecherin. Mal gucken."),
 (H, "Was sind Sie von Beruf?"), (P(7), "Chemiker."), (P(8), "Ich arbeite in einem sozialen Projekt."), (P(9), "Ich bin Schüler."), (H, "Was ist deine Schule?"), (P(9), "Ein Gymnasium."),
 (P(10), "Ich bin Studentin."), (H, "Und was studierst du?"), (P(10), "Ich studiere VWL an der Humboldt."),
 (P(11), "Ich bin Kuratorin und Wissenschaftlerin.", unc("ASR: 'kuratoren'")), (P(12), "Ich bin Studentin."), (H, "Was studieren Sie?"), (P(12), "Psychologie."),
 (H, "Und wie kamen Sie dazu, diesen Beruf zu wählen?"), (P(1), "Ich habe in Frankreich einen Ferienkurs besucht, wo man die kleinen Modelle eines französischen Bildhauers nachmodellieren konnte. Und dann hatte ich auch Kunst-Leistungskurs in der Schule, und dann hat sich das so ergeben."),
 (H, "Und wie kamen Sie zu diesem Beruf?"), (P(4), "Eine gute Frage. Ich weiß es ehrlich gesagt nicht. Wahrscheinlich durch tausend Interessen.", unc("Partly unclear")),
 (H, "Und wie kommt man zu dem Beruf?"), (P(3), "Indem man in der Schule geärgert wurde und denkt, man kann es besser machen mit den Schülern.", unc("Partly unclear")),
 (P(4), "Weil ich mich für Gestaltung interessiert habe und das ein ganz guter Kompromiss war.", unc("Partly unclear")),
 (H, "Und wie kamen Sie zum Schauspielen?"), (P(5), "Das war schon ein großer Wunsch als Kind.", unc("ASR: 'zu erarbeiten'")),
 (H, "Wie sind Sie Chemiker geworden?"), (P(7), "Durch eine Ausbildung."),
 (P(8), "Ich glaube, dass man beruflich auch mehr machen kann, als nur auf sich zu schauen. Deswegen habe ich mich dazu entschlossen, in einem sozialen Projekt zu arbeiten."),
 (H, "Was muss man studieren, um so einen interessanten Job zu machen wie Sie?"), (P(11), "Ich glaube, ich bin eine Quereinsteigerin. Ich habe Technikgeschichte studiert. Das ist das Gleiche wie Kunstgeschichte, nur mit Maschinen."),
 (P(9), "Ich will auf jeden Fall noch studieren."), (H, "Und machst du dir schon Gedanken über den Beruf?"), (P(9), "Nein, nicht wirklich.", unc("Partly unclear")),
 (H, "Und wie wird wahrscheinlich Ihr Job später aussehen?"), (P(12), "Ich werde wahrscheinlich Psychotherapeutin werden."), (H, "Und warum ist das toll?"),
 (P(12), "Ich arbeite gerne mit Menschen, und ich mache mir gerne viele Gedanken darüber, warum die Menschen tun, was sie tun."),
 (H, "Es ist toll. Ich habe einen Freund, der auch Therapeut ist, und es ist wirklich eine Freude, mit ihm ein paar Bierchen zu trinken."), (P(12), "Ja, es ist ganz spannend."),
 (H, "Und wie gefällt Ihnen die deutsche Sprache?"), (P(6), "Ich bin großer Fan. Ich habe sie ja auch studiert."), (H, "Und was ist das Schönste an der deutschen Sprache?"),
 (P(6), "Die Vielfalt, würde ich sagen. Man kann sehr viel ausdrücken. Ich war jetzt ein Jahr in England und muss sagen, das hat mir schon ein bisschen gefehlt: für alles ein Wort zu haben."),
 (H, "Und was möchtest du werden?"), (P(13), "Gitarrist."),
 (H, "Wie würden Sie Ihre Arbeit konkret beschreiben? Was machen Sie eigentlich?"), (P(2), "Erziehen. Wir bereiten die Kinder auf das Berufsleben vor.", unc("Partly unclear")),
 (H, "Und schauspielern Sie nicht nur im Film oder im Theater?"), (P(5), "Interessante philosophische Frage. Ja, wir schauspielern auch im Leben.", unc("Question partly unclear")),
 (H, "Und können Sie uns in Kürze dieses Projekt beschreiben? Worum geht es in diesem Projekt?"), (P(8), "Wir unterstützen geflüchtete Menschen, die sich in Deutschland selbstständig machen wollen."),
 (H, "Das ist toll. Ich habe vor Kurzem gelesen, dass ein Drittel der Flüchtlinge schon arbeitet. Und das ist eine gute Nachricht."),
 (P(8), "Ja, definitiv. Und der Rest studiert oft, weil das sehr viele junge Leute sind. Genau, es gibt Möglichkeiten zu arbeiten, es gibt Möglichkeiten zu studieren, und Selbstständigkeit ist auch ein Thema. Und darum kümmern wir uns.", unc("Partly unclear")),
 (H, "Und schreiben Sie Bücher?"), (P(6), "Meine Doktorarbeit wird ein Buch. Deshalb ja."),
 (H, "Und wenn du jetzt die Chance hättest, neu anzufangen, was wäre dein Berufstraum?"), (P(10), "Vielleicht irgendwas mit Chemie, weil Chemie finde ich super. Also auf jeden Fall vielleicht irgendwas mit Pharmazie, Medizin.", unc("Partly unclear")),
 (H, "Und wenn Sie die Chance hätten, noch mal zu wählen, würden Sie noch mal gerne Bildhauerin werden oder vielleicht lieber etwas anderes?"),
 (P(1), "Ich würde wieder Bildhauerei machen, aber ich würde gleich figürliche Kunst im Studium studieren und parallel abstrakte Kunst. Also diese beiden Schienen: figürliche Kunst und abstrakte Kunst.", unc("Partly unclear")),
 (H, "Und wenn Sie eine neue Chance hätten, einen Beruf zu wählen, würden Sie das Gleiche wählen?"), (P(14), "Also, ja. Ich habe jetzt tatsächlich mein Studium angefangen als Sozialarbeiter. Aber ja, ich würde es immer wieder machen."),
 (H, "Wenn Sie die Chance hätten, einen anderen Beruf zu erlernen, würden Sie …?"), (P(5), "Es gibt nichts anderes für mich. Ich meine, das ist mein Traumberuf, nichts anderes."),
 (P(11), "Ja, es gibt andere Dinge, die mich auch interessieren."), (H, "Was zum Beispiel?"), (P(11), "Was ich zum Beispiel ganz spannend finde, ist Orthopädietechnik, also die ganze Technik dahinter, so Prothesen und so was.", unc("ASR: 'otto partie'")),
 (H, "Und wenn Sie die Chance hätten, einen anderen Beruf anzustreben, was wäre das?"), (P(7), "Lehrer, vielleicht.", unc("Partly unclear")),
 (H, "Und haben Sie sich irgendwann überlegt: Vielleicht würde ich doch gerne einen anderen Beruf wählen? Und wenn ja, was wäre das?"),
 (P(2), "Nein, das ist schon mein zweiter Berufswunsch. Ich habe vorher Erzieherin gelernt und wollte dann gerne Psychologin werden.", unc("Partly unclear")),
 (H, "Warum mögen Sie Ihren Beruf?"), (P(3), "Weil die Kinder einem etwas geben, was ganz besonders ist. Ich habe die Kleinkinder, die so sechs, sieben Jahre alt sind, und die sind einfach noch mit ganz viel Herz dabei. Die sind so herzlich und so lieb, liebevoll, und das macht einfach Spaß, den Kindern etwas beizubringen. Das ist einfach irgendwie eine Berufung, Lehrer zu sein.", unc("Partly unclear")),
 (H, "Was würden Sie Menschen, die Deutsch lernen, empfehlen, um Deutsch besser zu lernen?"),
 (P(6), "Im Grunde genommen muss man sich schon mit Muttersprachlern treffen und sich vielleicht irgendwie im Café verabreden und so Patenschaften übernehmen. Weil das ist das größte Glücksgefühl: wenn man merkt, dass man versteht, was der andere sagt.", unc("Partly unclear")),
 (P(6), "Vielleicht auch nicht mit stark Dialekt sprechenden Menschen zusammen sein. Ich habe in Baden-Württemberg eine Zeit lang mit Koreanern zusammengewohnt. Die haben da gar nichts verstanden. Das war sehr frustrierend. Im Norden wohnen, würde ich vorschlagen.", unc("Partly unclear")),
 (H, "Und jetzt seid ihr dran! Erzählt uns, was euer Beruf oder euer Berufswunsch ist und wie ihr dazu gekommen seid, hier unten in die Kommentare. Wir freuen uns auf eure Antworten. Tschüss und bis zur nächsten Woche!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews; the interviewer is not named in the video. Captions are partly garbled; unclear passages are reconstructed only where the meaning is clear, otherwise omitted.", "medium"),
          (0, "easyjet", "Easy German", "ASR", "high"), (27, "was die seinen sie", "was designen Sie", "ASR", "high"), (38, "wen erzielen sie", "wen erziehen Sie", "ASR", "high"),
          (71, "kuratoren", "Kuratorin", "ASR", "medium"), (126, "wie kamen sie zu erarbeiten", "Und wie kamen Sie zum Schauspielen?", "ASR; answer context", "low"),
          (134, "das ganze als kind mal dass inklusion", "(omitted)", "Unclear", "low"), (160, "ich will dass immer noch studieren", "Ich will auf jeden Fall noch studieren.", "ASR", "low"),
          (192, "ein paar bierchen", "ein paar Bierchen", "Kept (harmless)", "high"), (224, "das beredte die kinder", "Wir bereiten die Kinder", "ASR", "low"),
          (256, "das ist eine gute nacht", "eine gute Nachricht", "ASR", "high"), (264, "und der db und der rest", "Und der Rest", "ASR", "low"),
          (290, "zugezogen", "(omitted)", "Unclear", "low"), (308, "ein stuckateur lehman nicht", "(omitted)", "Unclear", "low"),
          (341, "würden sie also ca ja es gibt nicht einmal das für mich", "Es gibt nichts anderes für mich.", "ASR", "low"), (356, "otto partie", "Orthopädietechnik", "ASR; 'Prothesen'", "medium"),
          (380, "lehrer virtuell", "Lehrer, vielleicht.", "ASR", "low"), (397, "ihren wirt", "Ihren Beruf", "ASR", "medium"),
          (407, "dass es nach so viel spaß war ein", "(omitted)", "Unclear", "low"), (431, "deut besser zu erleben … könne man die freude kriegen", "Deutsch besser zu lernen", "ASR", "low"),
          (455, "dialekt sprechenden hund", "Dialekt sprechenden Menschen", "ASR", "medium"), (455, "eine zeitige", "eine Zeit lang", "ASR", "medium")]:
    c.log(*a)
V = c.vocab
V("Beruf", "Nomen", "profession, job", "Was sind Sie von Beruf?", "Mein Beruf macht mir Spaß.", article="der", plural="die Berufe", group="Arbeit", note="beruflich")
V("Bildhauerin", "Nomen", "sculptor (f)", "Bildhauerin.", "Die Bildhauerin arbeitet mit Stein.", article="die", plural="die Bildhauerinnen", group="Berufe", note="der Bildhauer, die Bildhauerei")
V("Erzieherin", "Nomen", "nursery teacher, educator (f)", "Erzieherin.", "Die Erzieherin spielt mit den Kindern.", article="die", plural="die Erzieherinnen", group="Berufe", note="erziehen")
V("Promotionsstudentin", "Nomen", "PhD student (f)", "Ich bin Germanistin, Promotionsstudentin.", "Sie ist Promotionsstudentin in Leipzig.", article="die", plural="die Promotionsstudentinnen", level="extra", group="Studium", note="die Promotion = PhD")
V("ein Studium abschließen", "Ausdruck", "to complete one's studies", "wenn Sie Ihr Studium abschließen", "Er hat sein Studium 2020 abgeschlossen.", level="expression", group="Studium")
V("Verlag", "Nomen", "publishing house", "Ich will vielleicht im Verlag arbeiten", "Der Verlag veröffentlicht Kinderbücher.", article="der", plural="die Verlage", group="Arbeit")
V("Pressesprecherin", "Nomen", "press officer (f)", "oder als Pressesprecherin", "Die Pressesprecherin gibt ein Interview.", article="die", plural="die Pressesprecherinnen", group="Berufe")
V("Wissenschaftlerin", "Nomen", "scientist, researcher (f)", "Ich bin Kuratorin und Wissenschaftlerin.", "Die Wissenschaftlerin forscht zum Klima.", article="die", plural="die Wissenschaftlerinnen", group="Berufe")
V("sich ergeben", "Verb", "to come about, to turn out", "und dann hat sich das so ergeben", "Die Gelegenheit hat sich zufällig ergeben.", group="Lebensweg", forms="ergibt sich – hat sich ergeben")
V("Leistungskurs", "Nomen", "advanced course (Abitur)", "dann hatte ich auch Kunst-Leistungskurs in der Schule", "Mein Leistungskurs war Mathe.", article="der", plural="die Leistungskurse", level="extra", group="Schule")
V("Kompromiss", "Nomen", "compromise", "das ein ganz guter Kompromiss war", "Wir haben einen Kompromiss gefunden.", article="der", plural="die Kompromisse", group="Lebensweg")
V("Ausbildung", "Nomen", "vocational training", "Durch eine Ausbildung.", "Sie macht eine Ausbildung zur Köchin.", article="die", plural="die Ausbildungen", group="Ausbildung")
V("sich entschließen", "Verb", "to decide, to make up one's mind", "habe ich mich dazu entschlossen, in einem sozialen Projekt zu arbeiten", "Ich habe mich entschlossen, Medizin zu studieren.", group="Lebensweg", forms="entschließt sich – hat sich entschlossen")
V("Quereinsteigerin", "Nomen", "career changer (f)", "ich bin eine Quereinsteigerin", "Als Quereinsteiger arbeitet er jetzt als Lehrer.", article="die", plural="die Quereinsteigerinnen", group="Arbeit", note="der Quereinstieg")
V("sich Gedanken machen über", "Ausdruck", "to think about, to consider", "Und machst du dir schon Gedanken über den Beruf?", "Mach dir keine Gedanken darüber!", level="expression", group="Denken")
V("Vielfalt", "Nomen", "variety, diversity", "Die Vielfalt, würde ich sagen.", "Ich liebe die Vielfalt in Berlin.", article="die", plural="(kein Plural)", group="Sprache", note="vielfältig")
V("fehlen", "Verb + Dat.", "to be missing, to miss", "das hat mir schon ein bisschen gefehlt", "Du fehlst mir!", group="Gefühle", forms="fehlt – hat gefehlt", note="Person who misses = dative")
V("vorbereiten auf", "Verb, trennbar + Akk.", "to prepare for", "Wir bereiten die Kinder auf das Berufsleben vor.", "Ich bereite mich auf die Prüfung vor.", group="Ausbildung", forms="bereitet vor – hat vorbereitet")
V("geflüchtet", "Adj.", "refugee, displaced", "Wir unterstützen geflüchtete Menschen", "Die Schule hilft geflüchteten Kindern.", group="Gesellschaft", note="der/die Geflüchtete, der Flüchtling")
V("sich selbstständig machen", "Ausdruck", "to become self-employed, to start a business", "die sich in Deutschland selbstständig machen wollen", "Sie hat sich als Friseurin selbstständig gemacht.", level="expression", group="Arbeit", note="die Selbstständigkeit")
V("Doktorarbeit", "Nomen", "doctoral thesis", "Meine Doktorarbeit wird ein Buch.", "Er schreibt seine Doktorarbeit über Goethe.", article="die", plural="die Doktorarbeiten", group="Studium")
V("Traumberuf", "Nomen", "dream job", "das ist mein Traumberuf, nichts anderes", "Mein Traumberuf ist Tierärztin.", article="der", plural="die Traumberufe", group="Arbeit")
V("anstreben", "Verb, trennbar", "to aim for, to strive for", "einen anderen Beruf anzustreben", "Sie strebt eine Karriere in der Politik an.", level="extra", group="Lebensweg", forms="strebt an – hat angestrebt")
V("Berufswunsch", "Nomen", "desired career", "das ist schon mein zweiter Berufswunsch", "Was ist dein Berufswunsch?", article="der", plural="die Berufswünsche", group="Arbeit")
V("beibringen", "Verb, trennbar + Dat.", "to teach (someone something)", "den Kindern etwas beizubringen", "Mein Vater hat mir Schwimmen beigebracht.", group="Ausbildung", forms="bringt bei – hat beigebracht")
V("Berufung", "Nomen", "vocation, calling", "Das ist einfach irgendwie eine Berufung, Lehrer zu sein.", "Für sie ist Pflege eine Berufung.", article="die", plural="die Berufungen", group="Arbeit")
V("Muttersprachler", "Nomen", "native speaker", "muss man sich schon mit Muttersprachlern treffen", "Ich übe mit einem Muttersprachler.", article="der", plural="die Muttersprachler", group="Sprache", note="die Muttersprachlerin")
V("sich verabreden", "Verb", "to arrange to meet", "sich vielleicht irgendwie im Café verabreden", "Wir haben uns für Samstag verabredet.", group="Freizeit", forms="verabredet sich – hat sich verabredet")
c.grammar_lib("berufe_feminin", ["Bildhauerin.", "Erzieherin.", "Ich bin Kuratorin und Wissenschaftlerin."],
 new=["der Lehrer → die Lehrerin", "der Arzt → die Ärztin", "der Koch → die Köchin"],
 note="Professions without an article: Ich bin Lehrerin. Female form: -in (sometimes with umlaut).", title_en="Professions: Ich bin Lehrerin")
c.grammar_lib("konj2", ["Und wenn du jetzt die Chance hättest, neu anzufangen, was wäre dein Berufstraum?", "Ich würde wieder Bildhauerei machen", "ich würde es immer wieder machen"],
 new=["Wenn ich noch mal wählen könnte, würde ich Ärztin werden.", "Was wäre dein Traumberuf?", "Ich hätte gern mehr Zeit für Musik."],
 note="Hypothetical: wenn + hätte/wäre/könnte …, würde + infinitive.", title_en="Konjunktiv II: if you had the chance")
c.grammar_lib("inf_zu", ["habe ich mich dazu entschlossen, in einem sozialen Projekt zu arbeiten", "das macht einfach Spaß, den Kindern etwas beizubringen", "Es gibt Möglichkeiten zu arbeiten"],
 new=["Ich habe vor, eine Ausbildung zu machen.", "Es macht mir Spaß, mit Menschen zu arbeiten.", "Hast du Lust, mitzukommen?"],
 note="zu + infinitive after certain verbs and nouns; with separable verbs zu goes in the middle: beizubringen, anzufangen.", title_en="Infinitive with zu")
t = c.t
c.write(
 title_de="Was sind Sie von Beruf?", title_en="What is your profession?",
 hook="A sculptor, a teacher, an actor, a chemist and a curator who 'studied the history of machines': people in Berlin talk about their jobs, how they came to them – and what they would choose if they could start again.",
 study_time_min=120,
 outcomes=[{"de": "Ich kann meinen Beruf und meinen Werdegang beschreiben.", "en": "I can describe my job and career path."},
  {"de": "Ich kann sagen, was ich mit einer neuen Chance machen würde.", "en": "I can say what I would do with a new chance."},
  {"de": "Ich kenne männliche und weibliche Berufsbezeichnungen.", "en": "I know male and female job titles."},
  {"de": "Ich verwende Infinitive mit zu.", "en": "I use infinitives with zu."}],
 toc={"kommunikation": ["über Berufe sprechen", "Werdegang beschreiben", "Berufswünsche äußern"], "wortschatz": ["Berufe", "Studium und Ausbildung", "Lebensweg"], "grammatik": ["Berufe mit -in", "Konjunktiv II", "zu + Infinitiv"], "aussprache": ["Endung -in vs. -innen"], "landeskunde": "Ausbildung oder Studium?", "film": "What is your profession?"},
 meet_episode={"intro": "An Easy German interviewer asks people in Berlin what their job is, how they chose it and whether they would choose it again.",
  "speakers": [{"name": "Interviewer", "role": "host"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Street interviews.",
  "before_watch": ["What is your job – or your dream job?", "How did you choose it?", "Would you choose the same again?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the topic?", "options": ["Jobs and careers", "Hobbies", "Holidays"], "answer": 0},
   {"q": "Would most people choose their job again?", "options": ["Yes", "No", "They don't say"], "answer": 0},
   {"q": "What does the German studies student recommend to learners?", "options": ["Meet native speakers", "Watch films", "Read grammar books"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where did the sculptor take a holiday course?", "options": ["In France", "In Italy", "In Berlin"], "answer": 0, "t": t("in Frankreich")},
   {"q": "What did the curator study?", "options": ["History of technology", "Chemistry", "Art"], "answer": 0, "t": t("Technikgeschichte")},
   {"q": "What does the social project do?", "options": ["Supports refugees who want to start a business", "Builds houses", "Teaches children"], "answer": 0, "t": t("selbstständig machen")},
   {"q": "What did the German studies student miss in England?", "options": ["Having a word for everything", "The food", "Her family"], "answer": 0, "t": t("für alles ein Wort")},
   {"q": "Where should learners live, according to her?", "options": ["In the north", "In Bavaria", "In Baden-Württemberg"], "answer": 0, "t": t("Im Norden")}]}},
 vocab_map={"title": "Berufe und Werdegang", "groups": [
   {"label": "Berufe", "items": ["der Beruf", "die Bildhauerin", "die Erzieherin", "die Pressesprecherin", "die Wissenschaftlerin", "die Quereinsteigerin", "der Traumberuf", "der Berufswunsch", "die Berufung"]},
   {"label": "Schule, Studium, Ausbildung", "items": ["der Leistungskurs", "die Promotionsstudentin", "die Doktorarbeit", "ein Studium abschließen", "die Ausbildung", "vorbereiten auf", "beibringen"]},
   {"label": "Lebensweg", "items": ["sich ergeben", "der Kompromiss", "sich entschließen", "anstreben", "sich Gedanken machen über", "sich selbstständig machen"]},
   {"label": "Sonstiges", "items": ["der Verlag", "die Vielfalt", "fehlen", "geflüchtet", "der Muttersprachler", "sich verabreden"]}]},
 pronunciation={"focus": "Endung -in vs. -innen", "explanation": "The feminine ending -in is short and unstressed: Lehrerin [ˈleːrərɪn]. In the plural it doubles the n: Lehrerinnen [ˈleːrərɪnən]. The stress stays on the stem: ERzieherin, BILDhauerin, WISSenschaftlerin.",
  "items": [{"de": "die Erzieherin", "note": "er-ZIE-he-rin"}, {"de": "die Erzieherinnen", "note": "-rin-nen"}, {"de": "die Bildhauerin", "note": "BILD-hau-e-rin"}, {"de": "die Wissenschaftlerin", "note": "WIS-sen-schaft-le-rin"}],
  "task": "Sagen Sie laut: „Meine Schwester ist Erzieherin, und ihre Kolleginnen sind auch Erzieherinnen.“"},
 real_life=[{"title": "Small Talk auf einer Party", "context": "Sie lernen jemanden kennen. / Meeting someone.", "lines": [
   {"speaker": "Anna", "text": "Und was machst du beruflich?"}, {"speaker": "Karim", "text": "Ich bin Grafikdesigner. Ich gestalte vor allem Broschüren und Plakate."},
   {"speaker": "Anna", "text": "Spannend! Wie bist du dazu gekommen?"}, {"speaker": "Karim", "text": "Ich habe erst eine Ausbildung als Drucker gemacht, und dann hat sich das so ergeben."},
   {"speaker": "Anna", "text": "Und würdest du es wieder machen?"}, {"speaker": "Karim", "text": "Auf jeden Fall. Das ist mein Traumberuf."}]},
  {"title": "Bei der Berufsberatung", "context": "Ein Schüler spricht mit einer Beraterin. / Careers advice.", "lines": [
   {"speaker": "Beraterin", "text": "Hast du dir schon Gedanken über deinen Beruf gemacht?"}, {"speaker": "Leon", "text": "Nicht wirklich. Ich arbeite gerne mit Menschen."},
   {"speaker": "Beraterin", "text": "Möchtest du lieber studieren oder eine Ausbildung machen?"}, {"speaker": "Leon", "text": "Lieber eine Ausbildung. Ich möchte schnell Geld verdienen."},
   {"speaker": "Beraterin", "text": "Dann schauen wir uns mal soziale Berufe an, zum Beispiel Erzieher."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wer macht was?", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match the job and the activity.", "pairs": [["die Bildhauerin", "macht Skulpturen"], ["die Erzieherin", "betreut kleine Kinder"], ["der Schauspieler", "spielt im Theater und im Film"], ["die Pressesprecherin", "spricht mit Journalisten"], ["der Chemiker", "arbeitet im Labor"], ["die Psychotherapeutin", "hilft Menschen mit Problemen"], ["der Grafikdesigner", "gestaltet Broschüren"], ["die Grundschullehrerin", "unterrichtet Kinder"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wege zum Beruf", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie ist der Chemiker zu seinem Beruf gekommen?", "options": ["durch eine Ausbildung", "durch ein Studium", "durch Zufall"], "answer": 0, "explain": "„Durch eine Ausbildung.“", "t": t("Durch eine Ausbildung")},
   {"q": "Seit wann wollte der Schauspieler schauspielen?", "options": ["seit seiner Kindheit", "seit dem Studium", "seit letztem Jahr"], "answer": 0, "explain": "„… ein großer Wunsch als Kind.“", "t": t("als Kind")},
   {"q": "Was wird die Doktorarbeit der Germanistin?", "options": ["ein Buch", "ein Film", "ein Artikel"], "answer": 0, "explain": "„Meine Doktorarbeit wird ein Buch.“", "t": t("Doktorarbeit")},
   {"q": "Was interessiert die Kuratorin auch?", "options": ["Orthopädietechnik", "Musik", "Kochen"], "answer": 0, "explain": "„… Orthopädietechnik … Prothesen …“", "t": t("Prothesen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Die Studentin studiert VWL an der Humboldt-Universität.", "answer": True, "explain": "„Ich studiere VWL an der Humboldt.“", "t": t("VWL")},
   {"q": "Der Schauspieler möchte gern einen anderen Beruf.", "answer": False, "explain": "„… das ist mein Traumberuf …“", "t": t("Traumberuf")},
   {"q": "Die Lehrerin unterrichtet Kinder von sechs, sieben Jahren.", "answer": True, "explain": "„… so sechs, sieben Jahre alt …“", "t": t("sechs, sieben")},
   {"q": "Die Koreaner in Baden-Württemberg haben alles gut verstanden.", "answer": False, "explain": "„Die haben da gar nichts verstanden.“", "t": t("gar nichts verstanden")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Weibliche Berufe", "instruction_de": "Bilden Sie die weibliche Form.", "instruction_en": "Female form.", "items": [
   {"q": "der Lehrer → die ___", "answers": ["Lehrerin"], "explain": "+ -in."},
   {"q": "der Arzt → die ___", "answers": ["Ärztin"], "explain": "+ Umlaut + -in."},
   {"q": "der Koch → die ___", "answers": ["Köchin"], "explain": "+ Umlaut + -in."},
   {"q": "der Schauspieler → die ___", "answers": ["Schauspielerin"], "explain": "+ -in."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "zu + Infinitiv", "instruction_de": "Ergänzen Sie den Infinitiv mit zu.", "instruction_en": "zu + infinitive.", "items": [
   {"q": "Es macht Spaß, den Kindern etwas ___. (beibringen)", "answers": ["beizubringen"], "explain": "trennbar: bei-zu-bringen."},
   {"q": "Ich habe mich entschlossen, in einem Projekt ___. (arbeiten)", "answers": ["zu arbeiten"], "explain": "zu arbeiten."},
   {"q": "Wenn du die Chance hättest, neu ___ … (anfangen)", "answers": ["anzufangen"], "explain": "an-zu-fangen."},
   {"q": "Ich habe vor, mein Studium ___. (abschließen)", "answers": ["abzuschließen"], "explain": "ab-zu-schließen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Wenn ich die Chance hätte …", "instruction_de": "Ergänzen Sie hätte, wäre oder würde.", "instruction_en": "hätte, wäre, würde.", "items": [
   {"q": "Wenn ich die Chance ___, würde ich Musik studieren.", "answers": ["hätte"], "explain": "haben → hätte."},
   {"q": "Was ___ dein Traumberuf?", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Ich ___ wieder Bildhauerei machen.", "answers": ["würde"], "explain": "würde + Infinitiv."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["von Beruf?", "Sie", "Was sind"], "answer": "Was sind Sie von Beruf?", "alt": []},
   {"words": ["Ich", "Erzieherin", "gelernt.", "habe"], "answer": "Ich habe Erzieherin gelernt.", "alt": []},
   {"words": ["das so", "ergeben.", "Dann hat sich"], "answer": "Dann hat sich das so ergeben.", "alt": []},
   {"words": ["über den Beruf?", "Machst du", "Gedanken", "dir schon"], "answer": "Machst du dir schon Gedanken über den Beruf?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„eine Quereinsteigerin“", "options": ["jemand, der aus einem anderen Bereich kommt", "eine Anfängerin im Studium", "eine Chefin"], "answer": 0, "explain": "Quereinstieg = Wechsel aus einem anderen Fach.", "t": t("Quereinsteigerin")},
   {"q": "„Das ist eine Berufung.“", "options": ["Man fühlt sich für diese Arbeit bestimmt.", "Das ist ein Telefonanruf.", "Das ist ein Vertrag."], "answer": 0, "explain": "Berufung = innerer Ruf.", "t": t("Berufung")},
   {"q": "„sich selbstständig machen“", "options": ["eine eigene Firma gründen", "allein wohnen", "die Schule abbrechen"], "answer": 0, "explain": "= eigenes Geschäft.", "t": t("selbstständig")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Beruf", "instruction_de": "Schreiben Sie in die Kommentare, wie im Video gewünscht (60–80 Wörter): Was ist Ihr Beruf oder Ihr Berufswunsch? Wie sind Sie dazu gekommen? Würden Sie ihn noch einmal wählen?", "instruction_en": "Write about your job.",
   "items": [{"q": "Mein Beruf / mein Berufswunsch"}],
   "model": "Ich bin von Beruf Krankenpflegerin und arbeite in einer Klinik in Hamburg. Zu diesem Beruf bin ich eher zufällig gekommen: Nach der Schule habe ich ein Praktikum im Krankenhaus gemacht, und dann hat sich das so ergeben. Mir macht es Spaß, Menschen zu helfen, auch wenn die Arbeit oft anstrengend ist. Wenn ich noch einmal wählen könnte, würde ich wahrscheinlich denselben Beruf wählen, aber vielleicht vorher ein Jahr im Ausland verbringen."}],
 speaking_mission={"goal": "Berufe-Interview: Fragen Sie drei Personen nach Beruf, Weg und Traumberuf. / Ask three people about their jobs.",
  "prep": ["Was sind Sie von Beruf?", "Wie sind Sie dazu gekommen?", "Würden Sie es wieder machen?"],
  "starters": ["Was machst du beruflich?", "Wie bist du dazu gekommen?", "Wenn du die Chance hättest …", "Ich habe mich entschlossen, … zu …", "Das hat sich so ergeben."],
  "checklist": ["I used the job titles without an article.", "I used the correct female forms.", "I used Konjunktiv II.", "I used zu + infinitive."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "der Arzt → die …?", "a": "Ärztin"}, {"q": "Ich bin ___ Lehrerin. (Artikel?)", "a": "kein Artikel: Ich bin Lehrerin."}, {"q": "beibringen + zu = ?", "a": "beizubringen"},
   {"q": "Was ist eine Quereinsteigerin?", "a": "jemand, der aus einem anderen Bereich in einen Beruf kommt"}, {"q": "Wenn ich die Chance ___, …", "a": "hätte"}, {"q": "Was empfiehlt die Germanistin?", "a": "sich mit Muttersprachlern treffen"}],
  "can_do": ["I can talk about my job.", "I can describe my career path.", "I can use female job titles.", "I can use zu + infinitive."]},
 sprachmemo={"prompts": ["Was sind Sie von Beruf – oder was möchten Sie werden?", "Wie sind Sie zu Ihrem Beruf gekommen?", "Würden Sie ihn noch einmal wählen?", "Was ist Ihr Tipp zum Deutschlernen?"]},
 culture_note={"title": "Ausbildung oder Studium?", "text": "In Germany, a university degree is not the only route to a good job. About half of all school leavers do a dual Ausbildung (vocational training): three years split between a company and a Berufsschule, with a salary from the first month. There are around 320 recognised training occupations, from Erzieher (in some states trained at a Fachschule) to Chemielaborant or Mechatroniker. Many people later combine both routes – a training first, a degree later – or change careers as Quereinsteiger, which is especially common in teaching and IT."})
