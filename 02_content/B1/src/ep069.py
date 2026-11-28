"""ep069 – The most beautiful Moment in Life | Easy German 38"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(69, "HDhaOtDR4ZA", "The most beautiful Moment in Life | Easy German 38", 448)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Guten Tag, liebe Easy-German-Gemeinde! Wir sind wieder in Berlin, wo ich lebe, und heute haben wir uns überlegt: Fragen wir die Leute, was eigentlich der glücklichste Moment in ihrem Leben war. Mal schauen, ob sie darauf eine Antwort haben."),
 (I, "Was war der glücklichste Moment in deinem Leben?"), (P(1), "Oh, ich glaube, als ich in Sizilien auf so einem Roller saß und durch die Berge gefahren bin."), (I, "Kannst du das Bild noch ein bisschen weiter ausschmücken für mich?"),
 (P(1), "Es war Freiheit. Man saß auf dem Roller, die Haare sind so weggeflogen, und man ist so losgefahren. Und das tolle Wetter, und alles war schön.", unc("ASR: 'ne ich nicht mehr ein war Freiheit irgendwas was so man s auf dem Roller'")),
 (P(2), "Ja, vermutlich die Geburt, ne? Aber da kann man sich schlecht dran erinnern, ne?"),
 (P(3), "Als ich über die Ziellinie gelaufen bin, beim New-York-Marathon. Über mir der Hubschrauber, ich hörte „New York, New York“, und ich wusste: Ich bin jetzt dabei. Und mir sind die Tränen übers Gesicht gelaufen. Das war richtig toll.", unc("ASR: 'als ich über die ge leef … wir sind gerade die trainen üers Gesicht gelaufen'")),
 (I, "Welche Zeit bist du gelaufen?"), (P(3), "4 Stunden und 2 Minuten."), (I, "Nicht schlecht!"), (P(3), "Das war mein erster. Insofern war es okay."),
 (P(4), "Als du mich getroffen hast!"), (P(5), "Ja, ganz genau. In der siebten Klasse haben wir uns getroffen."), (I, "Echt? In der siebten Klasse? Und könnt ihr euch noch daran erinnern, wie das war?"),
 (P(5), "Ja, sie hatte eine Mickymaus um den Hals. Ja, war witzig. Wir haben uns nicht gemocht am Anfang, aber jetzt sind wir die dicksten Freundinnen.", unc("ASR: 'siete mickeymaus halst rum'")),
 (P(6), "Die Aufnahme an der Akademie für Darstellende Künste."), (I, "Wie war da der Bewerbungsprozess?"), (P(6), "Ja, das dauerte sieben Tage lang. Also, ja, war sehr schwer."),
 (P(3), "Ein Marathon ist richtig viel Engagement, und es lohnt sich. Aber ich kann das nur, wenn ich in der Stadt bin, wo ich schon immer davon geträumt habe, und deswegen kam nur New York infrage. Ich hätte das jetzt nicht in Hamburg oder Frankfurt gekonnt, da hätte mir die Motivation gefehlt.", unc("ASR: 'in Hamburg oder Frank Ken da hte mir'")),
 (I, "Was ist der glücklichste Tag in deinem Leben gewesen, bis jetzt?"), (P(7), "Letztes Jahr, als ich mir den Wunsch erfüllt habe, meinen ersten Hund zu holen."), (I, "Echt?"),
 (P(7), "Also der glücklichste Moment in meinem Leben: als ich den Hund bekommen habe. Das war am 4. September, und das war morgens, 10:30 Uhr.", unc("Year unclear in the captions")),
 (P(7), "Also, es ist, wenn man Single ist, glaube ich, die beste Flirtbörse."), (I, "Echt? Aber wie läuft denn das dann praktisch ab? Also, wie führt ein Hund zu einem Date?"),
 (P(7), "Mein Hund rennt zu einem anderen Hund hin, die haben Spaß, dann kommt man ins Gespräch mit dem Besitzer. Und wenn der dann hoffentlich nicht schon vergeben ist, hat man Chancen, sich wiederzusehen, weil man sich ja wegen dem Hund noch mal wiedersieht.", unc("Part of the sentence shortened")),
 (I, "Was war der schönste Moment in Ihrem Leben?"), (P(8), "Geboren zu werden."), (I, "Können Sie sich da noch dran erinnern, an diesen Moment? Das können doch nur richtig krasse Buddhisten, dachte ich. Sind Sie Buddhist?"), (P(8), "Nein, nein."),
 (I, "Aber Sie erinnern sich an die Geburt? Und wie war das? Beschreiben Sie mal! Das ist doch schmerzhaft, oder nicht?"), (P(8), "Nicht für mich. Ich kam ja raus."),
 (I, "Was war, wenn ihr mal so zurückdenkt, einer der glücklichsten Momente, die ihr zusammen verbracht habt in eurer Freundschaft?"), (P(9), "Also ich finde: als sie das Kind gekriegt hat. Sie ist jetzt schon Mama."), (P(10), "Ja, bei mir ist es so. Und das haben wir auch zusammen durchgemacht."),
 (P(11), "Der glücklichste Moment in meinem Leben: als meine Tochter zur Welt kam."), (I, "Wie war das? Beschreiben Sie mal!"), (P(11), "Na ja, sie kam halt auf die Welt, im Krankenhaus."),
 (P(12), "Die Geburt meiner Kinder."), (I, "Das sagen irgendwie alle Mütter. Also nicht die Geburt an sich, aber der Moment danach."),
 (P(12), "Ich vermute, dass die Frauen einfach erleichtert sind, dass alles gut gegangen ist. Die Babys sind geboren, und man ist erst mal beruhigt. Dass man es überlebt hat, dass es vorbei ist, dass das Kind da ist, dass die Schwangerschaft endlich vorbei ist. Und das kleine, süße Wesen, das zwar jetzt nervt, aber …"),
 (P(13), "Oh, das war ziemlich anstrengend. Also meine Frau war eine Woche lang im Krankenhaus gewesen, und endlich hatte sie Wehen bekommen, also nach fünf Tagen. Und da kam sie dann durch Kaiserschnitt, und ist schön munter und gedeiht. Also das war schon ein Erlebnis.", unc("ASR: 'hatte sie wenne bekommen … schön munter und Gedeih'")),
 (I, "Und wie alt ist sie jetzt?"), (P(13), "Zweieinhalb Monate."),
 (P(14), "Danach ist einfach ein neuer Mensch auf die Welt gekommen, und ich fand das einfach so, dass es wie ein Wunder ist, dass so was geht."),
 (P(15), "Ich hatte Geburtstag, und da waren wir in so einem Freizeitpark. Da gab's noch eine Schlangenrutsche. Die gibt's nicht mehr, da wurde was Neues gebaut. Aber da runterzurutschen, das war der schönste Moment.", unc("Child's answer, partly unclear and shortened")),
 (P(16), "Vielleicht mein Jahr in Mexiko, zum Beispiel."), (I, "Ich war auch ein Jahr in Mexiko!"), (P(16), "Ach echt? Lustig!"), (I, "Was hast du in Puebla gemacht?"),
 (P(16), "Ich habe gearbeitet, in einem Waisenhaus. Ich war nach dem Abi da, also schon vor zehn Jahren.", unc("ASR: 'in weißenus' – probably Waisenhaus")), (I, "Krass, das hat sich bestimmt sehr geändert seitdem."), (P(16), "Ja, ja. Ich war jetzt gerade im Sommer da, und es hat sich geändert."),
 (P(17), "Meine Praxiseröffnung."), (I, "Was hast du denn eröffnet für eine Praxis?"), (P(17), "Physiotherapiepraxis."), (I, "Deine eigene, sozusagen?"), (P(17), "Ja, genau."), (I, "Und wie war da die Eröffnung?"),
 (P(17), "Ja, wir haben gefeiert, wir haben alle möglichen Leute eingeladen, und dann haben wir eine schöne, große Party gemacht."), (I, "Gab es Luftballons?"), (P(17), "Ja, gab's auch."),
 (P(18), "Freunde, die es heute noch gibt, ne? Rein von der Erinnerung: die Jugend, alte Freundschaften. Das ist immer ein gutes Gefühl."),
 (P(19), "An Feiertagen ist alles irgendwie schön."),
]
for a in [(0, "(whole video)", "(edited)", "Early Berlin episode with weak auto-generated captions; unclear passages flagged or shortened, nothing invented.", "medium"),
          (36, "das geile Wetter", "das tolle Wetter", "Colloquial word softened", "medium"), (46, "ja und seitdem der erste Sex das erste mal mit meinem Freund", "(omitted)", "Intimate answer omitted from the learning text", "high"),
          (63, "war richtig geil", "Das war richtig toll", "Colloquial word softened", "medium"), (166, "wenn der dann hoffentlich auch nicht schwul ist oder schon vergeben", "wenn der dann hoffentlich nicht schon vergeben ist", "Sentence shortened", "medium"),
          (329, "nee ich habe schon direkt in puebl gewohnt aber meine Frau er ist Mexikaner er kommt gerade aus Hamburg zu Besuch … ich hab da studiert an der A", "(omitted)", "Confused side conversation shortened", "low"),
          (345, "sau geändert", "sehr geändert", "Colloquial word softened", "medium"), (354, "warst du auch mal ein schululla … Partymeile", "(omitted)", "Unclear fragment", "low"),
          (397, "was sind noch so die Pläne … schmeiß von dar Süßigkeiten oder Geld", "(omitted)", "Unintelligible passage during music", "low")]:
    c.log(*a)
V = c.vocab
V("Gemeinde", "Nomen", "community", "liebe Easy-German-Gemeinde", "Die Gemeinde trifft sich jeden Sonntag.", article="die", plural="die Gemeinden", group="Gesellschaft")
V("glücklich", "Adj.", "happy", "Was war der glücklichste Moment in deinem Leben?", "Ich bin sehr glücklich mit meiner Arbeit.", group="Gefühle", note="das Glück")
V("Roller", "Nomen", "scooter", "als ich in Sizilien auf so einem Roller saß", "Mit dem Roller fahren wir zum Strand.", article="der", plural="die Roller", group="Reisen")
V("ausschmücken", "Verb, trennbar", "to embellish, to describe in detail", "Kannst du das Bild noch ein bisschen weiter ausschmücken für mich?", "Er schmückt seine Geschichten gern aus.", level="extra", group="Erzählen", forms="schmückt aus – hat ausgeschmückt")
V("Freiheit", "Nomen", "freedom", "Es war Freiheit.", "Auf Reisen spüre ich Freiheit.", article="die", plural="(kein Plural)", group="Gefühle", note="frei")
V("Geburt", "Nomen", "birth", "Ja, vermutlich die Geburt, ne?", "Die Geburt meiner Tochter war der schönste Tag.", article="die", plural="die Geburten", group="Familie", note="geboren werden")
V("sich erinnern an", "Verb, reflexiv + Akk.", "to remember", "Aber da kann man sich schlecht dran erinnern, ne?", "Erinnerst du dich an unseren ersten Urlaub?", group="Erzählen", forms="erinnert sich – hat sich erinnert", note="die Erinnerung")
V("Ziellinie", "Nomen", "finish line", "Als ich über die Ziellinie gelaufen bin", "Kurz vor der Ziellinie war ich sehr müde.", article="die", plural="die Ziellinien", group="Sport")
V("Hubschrauber", "Nomen", "helicopter", "Über mir der Hubschrauber", "Ein Hubschrauber fliegt über die Stadt.", article="der", plural="die Hubschrauber", group="Sport")
V("Träne", "Nomen", "tear", "Und mir sind die Tränen übers Gesicht gelaufen.", "Sie hatte Tränen in den Augen.", article="die", plural="die Tränen", group="Gefühle")
V("Aufnahme", "Nomen", "admission; recording", "Die Aufnahme an der Akademie für Darstellende Künste.", "Die Aufnahmeprüfung war schwer.", article="die", plural="die Aufnahmen", group="Erfolg", note="aufnehmen")
V("Bewerbungsprozess", "Nomen", "application process", "Wie war da der Bewerbungsprozess?", "Der Bewerbungsprozess dauert drei Monate.", article="der", plural="die Bewerbungsprozesse", group="Erfolg", note="sich bewerben")
V("Engagement", "Nomen", "commitment", "Ein Marathon ist richtig viel Engagement", "Danke für Ihr Engagement!", article="das", plural="die Engagements", group="Sport", note="französische Aussprache: [ɑ̃ɡaʒəˈmɑ̃ː]")
V("sich lohnen", "Verb, reflexiv", "to be worth it", "und es lohnt sich", "Der Besuch im Museum lohnt sich.", group="Erfolg", forms="lohnt sich – hat sich gelohnt")
V("infrage kommen", "Ausdruck", "to be an option", "und deswegen kam nur New York infrage", "Ein Umzug kommt für mich nicht infrage.", level="expression", group="Erzählen")
V("sich einen Wunsch erfüllen", "Ausdruck", "to fulfil a wish", "als ich mir den Wunsch erfüllt habe, meinen ersten Hund zu holen", "Mit der Reise habe ich mir einen Wunsch erfüllt.", level="expression", group="Erfolg")
V("Besitzer", "Nomen", "owner", "dann kommt man ins Gespräch mit dem Besitzer", "Der Besitzer des Hundes ist sehr nett.", article="der", plural="die Besitzer", group="Tiere", note="besitzen")
V("vergeben sein", "Ausdruck", "to be taken (in a relationship)", "wenn der dann hoffentlich nicht schon vergeben ist", "Sorry, ich bin schon vergeben.", level="expression", group="Beziehungen")
V("schmerzhaft", "Adj.", "painful", "Das ist doch schmerzhaft, oder nicht?", "Die Behandlung war schmerzhaft.", group="Gesundheit", note="der Schmerz")
V("durchmachen", "Verb, trennbar", "to go through", "Und das haben wir auch zusammen durchgemacht.", "Sie hat viel durchgemacht.", group="Beziehungen", forms="macht durch – hat durchgemacht")
V("zur Welt kommen", "Ausdruck", "to be born", "als meine Tochter zur Welt kam", "Unser Sohn kam im Mai zur Welt.", level="expression", group="Familie")
V("erleichtert", "Adj.", "relieved", "dass die Frauen einfach erleichtert sind", "Ich bin erleichtert, dass alles gut gegangen ist.", group="Gefühle", note="die Erleichterung")
V("Schwangerschaft", "Nomen", "pregnancy", "dass die Schwangerschaft endlich vorbei ist", "Die Schwangerschaft dauert neun Monate.", article="die", plural="die Schwangerschaften", group="Familie", note="schwanger")
V("anstrengend", "Adj.", "exhausting, strenuous", "Oh, das war ziemlich anstrengend.", "Der Tag war sehr anstrengend.", group="Gefühle")
V("Erlebnis", "Nomen", "experience", "Also das war schon ein Erlebnis.", "Die Reise war ein tolles Erlebnis.", article="das", plural="die Erlebnisse", group="Erzählen", note="erleben")
V("Wunder", "Nomen", "miracle, wonder", "dass es wie ein Wunder ist", "Es ist ein Wunder, dass du pünktlich bist!", article="das", plural="die Wunder", group="Gefühle")
V("Waisenhaus", "Nomen", "orphanage", "Ich habe gearbeitet, in einem Waisenhaus.", "Sie hat ein Jahr in einem Waisenhaus geholfen.", article="das", plural="die Waisenhäuser", level="extra", group="Arbeit")
V("eröffnen", "Verb", "to open (a business)", "Was hast du denn eröffnet für eine Praxis?", "Sie hat ein Café eröffnet.", group="Erfolg", forms="eröffnet – hat eröffnet", note="die Eröffnung")
c.grammar_lib("superlativ", ["Was war der glücklichste Moment in deinem Leben?", "Was war der schönste Moment in Ihrem Leben?", "jetzt sind wir die dicksten Freundinnen"],
 new=["Das war der schönste Tag meines Lebens.", "Mein glücklichster Moment war meine Hochzeit.", "Sie ist meine beste Freundin."],
 note="Superlative before a noun: der/die/das + -ste: der glücklichste Moment, die dicksten Freundinnen (= sehr gute Freundinnen).",
 title_en="Review: der glücklichste Moment")
c.grammar_new("als_wenn_vergangenheit", "als oder wenn? Zeitangaben in der Vergangenheit", "als or wenn? Time clauses in the past",
 "als is used for a single event or period in the past: Als ich über die Ziellinie gelaufen bin, … / Als meine Tochter zur Welt kam, … wenn is used for repeated events (whenever) and for the present/future: Wenn ich Geburtstag habe, … / Immer wenn wir uns trafen, … The verb goes to the end in both. When the als-clause comes first, the main clause starts with the verb: Als ich den Hund bekommen habe, war ich glücklich.",
 {"head": ["Konjunktion", "Verwendung", "Beispiel"], "rows": [["als", "einmal, Vergangenheit", "Als ich in Sizilien war, …"], ["wenn", "immer wieder (Vergangenheit)", "Wenn wir Ferien hatten, …"], ["wenn", "Gegenwart / Zukunft", "Wenn man Single ist, …"]]},
 ["als ich in Sizilien auf so einem Roller saß und durch die Berge gefahren bin", "als meine Tochter zur Welt kam", "wenn man Single ist"],
 ["Als ich 18 war, bin ich nach Mexiko gegangen.", "Wenn wir im Sommer in Italien waren, haben wir immer Eis gegessen.", "Als ich die Prüfung bestanden habe, habe ich gefeiert."],
 "One single moment in the past = als. Never: 'Wenn ich 18 war …'.",
 [{"q": "___ ich klein war, hatte ich einen Hund.", "a": "Als"}, {"q": "___ ich Zeit habe, gehe ich laufen.", "a": "Wenn"}, {"q": "___ meine Tochter zur Welt kam, war ich glücklich.", "a": "Als"}])
c.grammar_lib("perfekt_praeteritum", ["als ich in Sizilien auf so einem Roller saß und durch die Berge gefahren bin", "Ja, das dauerte sieben Tage lang.", "Wir haben gefeiert, wir haben alle möglichen Leute eingeladen"],
 new=["Ich saß im Zug und war sehr aufgeregt.", "Wir haben eine große Party gemacht.", "Das dauerte drei Stunden."],
 note="In storytelling, speakers mix Perfekt and Präteritum: Präteritum for sein, haben, modal verbs and some common verbs (saß, kam, dauerte), Perfekt for most others.",
 title_en="Review: telling stories – Perfekt and Präteritum")
t = c.t
c.write(
 title_de="Der glücklichste Moment", title_en="The happiest moment in life",
 hook="A scooter ride through the mountains of Sicily, crossing the finish line of the New York Marathon in tears, the first day with a new dog, the birth of a child, a year in Mexico and the opening of one's own practice – Berliners share the happiest moments of their lives.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann von einem glücklichen Moment erzählen.", "en": "I can tell about a happy moment."},
  {"de": "Ich kann als und wenn richtig verwenden.", "en": "I can use als and wenn correctly."},
  {"de": "Ich kann Gefühle beschreiben.", "en": "I can describe feelings."},
  {"de": "Ich kann über Familie und wichtige Ereignisse sprechen.", "en": "I can talk about family and important events."}],
 toc={"kommunikation": ["von Erlebnissen erzählen", "Gefühle beschreiben", "nachfragen"], "wortschatz": ["Gefühle", "Familie", "Erfolg und Sport"], "grammatik": ["der glücklichste Moment", "als oder wenn?", "Erzählen in der Vergangenheit"], "aussprache": ["Gefühle betonen"], "landeskunde": "Der Berlin-Marathon und Volksläufe", "film": "The most beautiful moment in life"},
 meet_episode={"intro": "An early Berlin episode with a big question: what was the happiest moment of your life? The answers range from funny to very moving.",
  "speakers": [], "format": "Street interviews.",
  "before_watch": ["What was the happiest moment in your life?", "Do you remember your first day at school?", "What is a moment you will never forget?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which answer is very common?", "options": ["The birth of a child", "Winning money", "A new car"], "answer": 0},
   {"q": "Which sporting event is mentioned?", "options": ["The New York Marathon", "The Olympics", "A football final"], "answer": 0},
   {"q": "Which animal plays a role?", "options": ["A dog", "A cat", "A horse"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What did Person 1 feel on the scooter in Sicily?", "options": ["Freedom", "Fear", "Tiredness"], "answer": 0, "t": t("Freiheit")},
   {"q": "What was Person 3's marathon time?", "options": ["4 hours 2 minutes", "3 hours", "5 hours 30 minutes"], "answer": 0, "t": t("4 Stunden")},
   {"q": "When did the two friends (Persons 4 and 5) meet?", "options": ["In year 7 at school", "At university", "On holiday"], "answer": 0, "t": t("siebten Klasse")},
   {"q": "Why is a dog good for singles, according to Person 7?", "options": ["You get talking to other dog owners", "Dogs are good listeners", "You stay at home more"], "answer": 0, "t": t("Flirtbörse")},
   {"q": "What did Person 17 open?", "options": ["A physiotherapy practice", "A café", "A shop"], "answer": 0, "t": t("Physiotherapiepraxis")}]}},
 vocab_map={"title": "Glückliche Momente", "groups": [
   {"label": "Gefühle", "items": ["glücklich", "die Freiheit", "die Träne", "schmerzhaft", "erleichtert", "anstrengend", "das Wunder"]},
   {"label": "Familie und Beziehungen", "items": ["die Geburt", "zur Welt kommen", "die Schwangerschaft", "vergeben sein", "durchmachen", "der Besitzer"]},
   {"label": "Erfolg und Sport", "items": ["die Ziellinie", "der Hubschrauber", "das Engagement", "sich lohnen", "die Aufnahme", "der Bewerbungsprozess", "eröffnen", "sich einen Wunsch erfüllen"]},
   {"label": "Erzählen", "items": ["die Gemeinde", "der Roller", "ausschmücken", "sich erinnern an", "infrage kommen", "das Erlebnis", "das Waisenhaus"]}]},
 pronunciation={"focus": "Gefühle betonen", "explanation": "When people tell emotional stories, they stress the key words strongly and stretch vowels: Das war SO schön! Es war ein WUNder. Small words like richtig, total, echt, so are stressed to intensify: Das war RICHtig toll. Notice also the French word Engagement [ɑ̃ɡaʒəˈmɑ̃ː] with a nasal vowel.",
  "items": [{"de": "Das war so schön!", "note": "stress on SO"}, {"de": "richtig toll", "note": "RICH-tig"}, {"de": "Engagement", "note": "French pronunciation"}, {"de": "erleichtert", "note": "er-LEICH-tert"}],
  "task": "Erzählen Sie mit Betonung: „Das war RICHtig schön – ich war SO glücklich!“"},
 real_life=[{"title": "Beim Kaffee", "context": "Zwei Kolleginnen erzählen. / Two colleagues talk.", "lines": [
   {"speaker": "Selin", "text": "Was war eigentlich der glücklichste Moment in deinem Leben?"}, {"speaker": "Kati", "text": "Als ich über die Ziellinie beim Berlin-Marathon gelaufen bin. Ich hatte Tränen in den Augen."},
   {"speaker": "Selin", "text": "Wow! Hat sich das Training gelohnt?"}, {"speaker": "Kati", "text": "Auf jeden Fall. Und bei dir?"},
   {"speaker": "Selin", "text": "Als mein Sohn zur Welt kam. Ich war so erleichtert, dass alles gut gegangen ist."}]},
  {"title": "Eröffnungsfeier", "context": "Bei der Eröffnung einer Praxis. / At a practice opening.", "lines": [
   {"speaker": "Gast", "text": "Herzlichen Glückwunsch zur Eröffnung!"}, {"speaker": "Frau Dr. Roth", "text": "Danke! Damit habe ich mir einen großen Wunsch erfüllt."},
   {"speaker": "Gast", "text": "War es anstrengend?"}, {"speaker": "Frau Dr. Roth", "text": "Sehr! Aber heute ist ein Erlebnis, an das ich mich immer erinnern werde."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Freiheit", "freedom"], ["die Geburt", "birth"], ["die Träne", "tear"], ["erleichtert", "relieved"], ["anstrengend", "exhausting"], ["das Erlebnis", "experience"], ["sich lohnen", "to be worth it"], ["eröffnen", "to open"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Glückliche Momente", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum kam für Person 3 nur New York infrage?", "options": ["Sie hat immer davon geträumt.", "Der Flug war billig.", "Sie wohnt dort."], "answer": 0, "explain": "„… wo ich schon immer davon geträumt habe …“", "t": t("schon immer davon geträumt")},
   {"q": "Wie lange dauerte der Bewerbungsprozess an der Akademie?", "options": ["sieben Tage", "sieben Wochen", "ein Jahr"], "answer": 0, "explain": "„… das dauerte sieben Tage lang.“", "t": t("sieben Tage")},
   {"q": "Wie alt ist die Tochter von Person 13?", "options": ["zweieinhalb Monate", "zwei Jahre", "fünf Tage"], "answer": 0, "explain": "„Zweieinhalb Monate.“", "t": t("Zweieinhalb Monate")},
   {"q": "Was hat Person 16 in Mexiko gemacht?", "options": ["in einem Waisenhaus gearbeitet", "studiert", "Urlaub gemacht"], "answer": 0, "explain": "„… in einem Waisenhaus.“", "t": t("Waisenhaus")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Die beiden Freundinnen mochten sich von Anfang an.", "answer": False, "explain": "„Wir haben uns nicht gemocht am Anfang …“", "t": t("nicht gemocht")},
   {"q": "Der New-York-Marathon war der erste Marathon von Person 3.", "answer": True, "explain": "„Das war mein erster.“", "t": t("mein erster")},
   {"q": "Person 8 ist Buddhist.", "answer": False, "explain": "„Nein, nein.“", "t": t("Buddhist")},
   {"q": "Bei der Praxiseröffnung gab es eine große Party.", "answer": True, "explain": "„… eine schöne, große Party …“", "t": t("große Party")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "als oder wenn?", "instruction_de": "Ergänzen Sie als oder wenn.", "instruction_en": "Fill in als or wenn.", "items": [
   {"q": "___ meine Tochter zur Welt kam, war ich sehr glücklich.", "answers": ["Als"], "explain": "einmal, Vergangenheit."},
   {"q": "___ man Single ist, ist ein Hund eine gute Flirtbörse.", "answers": ["Wenn"], "explain": "Gegenwart, allgemein."},
   {"q": "___ ich in Sizilien war, bin ich Roller gefahren.", "answers": ["Als"], "explain": "einmal, Vergangenheit."},
   {"q": "Immer ___ wir Ferien hatten, sind wir ans Meer gefahren.", "answers": ["wenn"], "explain": "wiederholt."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie den Superlativ.", "instruction_en": "Fill in the superlative.", "items": [
   {"q": "Das war der ___ Moment in meinem Leben. (glücklich)", "answers": ["glücklichste"], "explain": "der + -ste."},
   {"q": "Was war der ___ Tag? (schön)", "answers": ["schönste"], "explain": "der schönste."},
   {"q": "Wir sind die ___ Freundinnen. (dick)", "answers": ["dicksten"], "explain": "Plural: die dicksten."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Erzählen", "instruction_de": "Ergänzen Sie saß, kam, dauerte oder haben.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich ___ auf einem Roller.", "answers": ["saß"], "explain": "sitzen → saß."},
   {"q": "Meine Tochter ___ im Krankenhaus zur Welt.", "answers": ["kam"], "explain": "kommen → kam."},
   {"q": "Das ___ sieben Tage lang.", "answers": ["dauerte"], "explain": "dauern → dauerte."},
   {"q": "Wir ___ alle möglichen Leute eingeladen.", "answers": ["haben"], "explain": "Perfekt mit haben."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["der glücklichste Moment?", "Was", "war"], "answer": "Was war der glücklichste Moment?", "alt": []},
   {"words": ["zur Welt kam,", "Als meine Tochter", "glücklich.", "war ich"], "answer": "Als meine Tochter zur Welt kam, war ich glücklich.", "alt": []},
   {"words": ["sich.", "Es", "lohnt"], "answer": "Es lohnt sich.", "alt": []},
   {"words": ["daran erinnern?", "Kannst du", "dich"], "answer": "Kannst du dich daran erinnern?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Kannst du das Bild weiter ausschmücken?“", "options": ["Kannst du mehr Details erzählen?", "Kannst du ein Foto machen?", "Kannst du das Bild malen?"], "answer": 0, "explain": "ausschmücken = detailliert beschreiben.", "t": t("ausschmücken")},
   {"q": "„Nur New York kam infrage.“", "options": ["Nur New York war eine Option.", "New York war eine Frage.", "New York war zu teuer."], "answer": 0, "explain": "infrage kommen = möglich sein.", "t": t("infrage")},
   {"q": "„Ist er schon vergeben?“", "options": ["Hat er schon eine Partnerin / einen Partner?", "Hat er schon bezahlt?", "Hat er schon verziehen?"], "answer": 0, "explain": "vergeben sein = in einer Beziehung sein.", "t": t("vergeben")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein glücklichster Moment", "instruction_de": "Schreiben Sie 80–100 Wörter: Was war der glücklichste Moment in Ihrem Leben? Wann und wo war das? Wie haben Sie sich gefühlt?", "instruction_en": "Write 80–100 words about your happiest moment.",
   "items": [{"q": "wann – wo – was – Gefühle"}],
   "model": "Der glücklichste Moment in meinem Leben war, als ich meine Zulassung für die Universität bekommen habe. Ich war damals 19 und wohnte noch bei meinen Eltern. Der Bewerbungsprozess war sehr anstrengend, und ich hatte lange Angst, dass es nicht klappt. Als ich den Brief geöffnet habe, sind mir die Tränen übers Gesicht gelaufen. Ich war so erleichtert! Am Abend haben wir mit der ganzen Familie gefeiert. Heute weiß ich: Die viele Arbeit hat sich gelohnt. An diesen Tag werde ich mich immer erinnern."}],
 speaking_mission={"goal": "Erzählrunde: Jede Person erzählt eine Minute von einem glücklichen Moment. Die anderen fragen nach. / Storytelling round.",
  "prep": ["Was war der glücklichste Moment in deinem Leben?", "Wann war das?", "Wie hast du dich gefühlt?"],
  "starters": ["Der glücklichste Moment war, als …", "Ich war so erleichtert / glücklich.", "Kannst du das noch ein bisschen ausschmücken?", "Wie war das genau?", "Das war ein echtes Erlebnis."],
  "checklist": ["I used als correctly.", "I used the superlative.", "I described feelings.", "I asked follow-up questions."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "___ ich 18 war, bin ich nach Mexiko gegangen.", "a": "Als"}, {"q": "der ___ Moment (glücklich)", "a": "glücklichste"}, {"q": "Was bedeutet „erleichtert“?", "a": "froh, dass etwas Schweres vorbei ist"},
   {"q": "zur Welt kommen = ?", "a": "geboren werden"}, {"q": "Präteritum von „sitzen“?", "a": "saß"}, {"q": "Lohnt ___ das? (reflexiv)", "a": "sich"}],
  "can_do": ["I can tell about a happy moment.", "I can use als and wenn.", "I can describe feelings.", "I can talk about life events."]},
 sprachmemo={"prompts": ["Was war der glücklichste Moment in Ihrem Leben?", "Erzählen Sie von einem sportlichen Erfolg oder einer Prüfung.", "Woran erinnern Sie sich aus Ihrer Kindheit besonders gern?", "Was war ein großes Erlebnis auf einer Reise?"]},
 culture_note={"title": "Der Berlin-Marathon und Volksläufe", "text": "Running is one of the most popular sports in Germany. The Berlin Marathon, held every September, is one of the six World Marathon Majors; because the course is very flat, several world records have been set there. More than 40,000 runners take part, and hundreds of thousands of spectators cheer them on. Besides the big marathons, almost every town has a Volkslauf – a public run of 5 or 10 kilometres open to everyone. Many Germans also travel abroad to run famous races such as the New York Marathon."})
