"""ep076 – Student life in Germany | Easy German 99"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(76, "zlYKjYEFgU0", "Student life in Germany | Easy German 99", 641)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, liebe Zuschauer von Easy German! Willkommen zu einer neuen Episode in Fulda. Wir sind das erste Mal dabei: Ich bin Anna, und ich bin Elena. Und wir laufen jetzt mal los und fragen die Leute hier: Was bedeutet Studentenleben? Was kann man hier auf dem Campus so machen? Okay, ich würde sagen: Let's go!", unc("Names partly unclear in the captions")),
 (I, "Studieren in einem Wort: Wie würdet ihr es beschreiben?"), (P(1), "Na ja, nicht in einem Wort."),
 (P(2), "Lernen. Im Endeffekt Sachen dazulernen, die ich noch nicht weiß.", unc("Start of the answer unclear")), (P(3), "Mir gibt es die Zeit, mir über Dinge Gedanken zu machen, die mir wichtig sind.", unc("ASR: 'mir gibt die zeit haben wir über dinge gedanken zu machen'")),
 (P(4), "Ohne Fleiß kein Preis."), (P(5), "Wenn man studiert, muss man lernen. Das ist der Faktor."),
 (P(6), "Studieren bedeutet für mich auf jeden Fall Selbststudium. Mich an bestimmte Termine zu halten und zu lernen. Weil es mir immer schon schwerfällt."),
 (P(7), "Studium bedeutet, den anderen Leuten weiszumachen, wie schwer es ist.", unc("Joke; end of the sentence unclear")),
 (I, "Ich wollte fragen: Was studierst du?"), (P(8), "Wirtschaftsinformatik."), (I, "Und was ist das Beste am Studium?"),
 (P(8), "Ich finde das Beste ist, dass man eigentlich selbst entscheiden kann, was einem Spaß macht. Oder man ist einfach auf sich selbst gestellt. Nicht wie in der Schule, dass der Lehrer die Anweisungen gibt.", unc("ASR: 'der blindenschule dass der lehrer die die anweisungen gibt sondern internet max'")),
 (P(9), "Semesterferien."), (P(10), "Freiheit. Freiheit, einfach mal von zu Hause weg zu sein."),
 (P(11), "Dass man sich die Zeit frei einteilen kann, dass man überlegen kann, was man jetzt macht: ob man in die Vorlesung geht oder ob man die Zeit lieber für irgendwas anderes nutzt. Dass man da ein bisschen Spielraum hat.", unc("Sentence partly reconstructed from weak captions")),
 (P(12), "Sich selbst alles einteilen können. Also, ich kann selbst entscheiden, wann ich was mache. Ich muss mich nicht an irgendwelche Urlaubstage oder feste Arbeitszeiten halten."),
 (I, "Und jetzt wollen wir mal schauen, was es heute zu essen gibt. Auf geht's! Wir laufen jetzt einfach mal mit. So funktioniert es hier in der Mensa:"),
 (P(13), "Also vorne gibt es wunderbare Monitore. Da wird angezeigt, was es zu essen gibt: die verschiedenen Menüs, für Vegetarier, unter anderem Fleischgerichte und so weiter und so fort."),
 (P(13), "Und dann geht man rein, nimmt sich ein Tablett und Besteck, lässt sich was geben, nimmt sich noch eine Beilage, Salat oder irgendwas, und man geht zur Kasse.", unc("ASR: 'was die förderung und besteck unterweltboss'")), (I, "Okay. Und wir holen jetzt ein Radler. Übrigens: alles per Chipkarte."),
 (I, "Jetzt suchen wir uns ein sonniges Plätzchen und werden anfangen zu essen. Ich wollte euch mal fragen: Was esst ihr?"), (P(14), "Schnitzel. Schmeckt super."),
 (I, "Was macht ihr denn gerade in eurer Pause? Wie lange habt ihr Pause?"), (P(15), "Zwei Stunden."), (I, "Und euer Lieblingsplatz am Campus?"),
 (P(16), "Im Freien, mit viel Luft. Im Winter geht's auch, aber ein bisschen kalt."), (P(17), "Die Hängematten da drüben sind fantastisch."), (P(18), "Das Café Chaos, wenn ich Zeit habe."),
 (P(19), "Für mich ist halt die Mensa der Treffpunkt. Es gibt eine schöne Bibliothek, da kann man schon lernen.", unc("ASR: 'so der prinz vieles gibt eine schöne bild'")), (P(20), "Es gibt eine Liegewiese. Ich finde es schön hier."),
 (P(21), "Das ganze Gebäude hier, das ist das der Informatiker."), (P(22), "Ich mag auch die Bänke hinten. Und am alten Campus, weil es da ganz ruhig ist."),
 (I, "Wir haben jetzt mehrmals von den Studenten gehört, dass sie gern ins Café Chaos gehen. Was ist denn das Café Chaos?"),
 (P(23), "Das Café Chaos ist ein Treffpunkt, eine Begegnungsstätte, eine kulturelle Einrichtung. Ein Platz, an dem man sich wohlfühlen und erholen kann, vom Stress des Semesters."),
 (I, "Was macht ihr beiden hier auf dem Campus gerade?"), (P(24), "Wir haben uns getroffen, um mit Freunden gleich einen Film zu gucken, im Café Chaos."), (I, "Was habt ihr heute schon gemacht?"),
 (P(24), "Wir waren spazieren, genau. Dann waren wir noch an der Fulda und haben dann ungefähr eine Stunde lang gesessen und ein bisschen Zeit verbracht. Und danach haben wir uns auf den Weg zum Campus gemacht."),
 (P(25), "Ich habe selbst gerade sehr viel Zeit, weil ich aus dem Auslandssemester wiedergekommen bin und sozusagen meine ganzen Prüfungen schon hinter mir habe."), (I, "Wo hast du das Auslandssemester gemacht?"), (P(25), "In Huelva, in Spanien."),
 (P(26), "Wenn die Prüfungsphase sich nähert, dann setzt man sich wirklich auf den Hosenboden und tut was dafür.", unc("Start of the answer unintelligible; omitted")),
 (I, "Und was studierst du?"), (P(27), "BWL. Ich bin im sechsten Semester BWL."), (I, "Was bedeutet BWL?"), (P(27), "Betriebswirtschaftslehre."), (P(28), "Ich studiere Digitale Medien."),
 (P(29), "Dass man hier die Leute kennenlernt, dass hier jeder gleichgestellt wird. Hier gibt es keinen, der anders ist: Wir sind alle Studenten.", unc("Start of the answer unclear")), (P(30), "Auf jeden Fall die sozialen Kontakte."),
 (P(31), "Ich habe tolle Freunde getroffen. Das ist sehr wichtig, Freundschaft, besonders wenn man allein ist, also im Ausland.", unc("Non-native speaker; partly unclear")),
 (P(32), "Die Hochschultage waren ziemlich cool."), (I, "Hochschultage? Was ist das?"), (P(32), "Das ist ein dreitägiges Festival auf dem Campus der Hochschule Fulda."), (I, "Und warst du dabei dieses Jahr?"), (P(32), "Ja, klar. Alle drei Tage."), (I, "Was kann man da so machen?"),
 (P(32), "Es spielen verschiedene Bands. Abends ist ja auch immer gute Stimmung. Es sind viele Stände da, wo man verschiedene Essensangebote und Kulturangebote hat. Wo man malen konnte, alte Konsolen ausprobieren, und viel Feierei. Sodass man viele Leute auf einem Fleck hat."),
 (P(33), "Es gibt viele geniale Veranstaltungen: Partys, Café Chaos, alles Mögliche, was hier angeboten wird, Hochschulsport. Also es gibt so viele Sachen, die man hier machen kann, ich kann mich gar nicht für eins entscheiden."),
 (I, "Und jetzt noch eine abschließende Frage: Was habt ihr denn heute noch so vor? Wie geht der Tag weiter?"), (P(34), "Ich habe nur drei Stunden geschlafen. Ich glaube, ich bin fertig. Ich habe noch einen weiten Weg nach Hause.", unc("Rest of the answer unclear")),
 (P(35), "Ich habe gleich Feierabend, und dann geht's nach Hause, weil ich heute auch sehr wenig geschlafen habe und kaum auf den Füßen stehen kann. Und dann lege ich mich erst mal hin."), (I, "Also, so sieht es bei den Studenten aus heutzutage: nachts wach und am Tag schlafen."),
 (I, "Das war's wieder mit unserer Folge von Easy German. Wir hatten heute sehr viel Spaß. Wir haben den Campus gesehen und erfahren, was man hier alles so machen kann. Und wir haben noch eine Frage an euch: Wir würden nämlich gerne wissen, ob ihr studiert, und wenn ja, was das Beste am Studium ist. Und vielleicht habt ihr auch einen Lieblingsplatz an eurer Hochschule. Schreibt doch einfach eure Antworten in die Kommentare!", unc("Partly reconstructed from weak captions")),
 (I, "Wisst ihr, was ein Radler ist? Ein Radler ist ein Mixgetränk aus Bier und Limo."),
]
for a in [(0, "(whole video)", "(edited)", "Episode filmed by two student presenters at the Hochschule Fulda. The auto-generated captions are lower-case and very weak; many short answers are omitted or flagged. Nothing has been invented beyond restoring obvious word forms.", "low"),
          (0, "esi10", "Easy German", "ASR", "high"), (41, "das liebes kassen spült ja ich bin nicht so der kreativen führen keine aktuellen lernen und eigentlich noch mehr erzählen", "(omitted)", "Unintelligible answers", "low"),
          (66, "bedeutet das nicht zum lebens einfach sogar essen schwer", "(omitted)", "Unintelligible", "low"), (144, "szene parlament", "(omitted)", "Unintelligible", "low"),
          (189, "und schönheit rang … doch aber durch", "(omitted)", "Unintelligible", "low"), (223, "was ihr so erst ein", "Was esst ihr?", "ASR", "medium"),
          (238, "unten lernen", "(omitted)", "Unclear", "low"), (249, "am campus 2010", "(omitted)", "ASR artefact", "low"), (272, "studenten café paprika aus", "(omitted)", "Unclear", "low"),
          (359, "wo hast du das als unsere meister gemacht", "Wo hast du das Auslandssemester gemacht?", "ASR", "medium"), (394, "nett eigentlich bin ich eine bessere titel fertig sein … bis jetzt habe ich noch nicht alles kapiert", "(omitted)", "Unintelligible", "low"),
          (420, "die ganzen vier fünf monate ist man wirklich nur um", "(omitted)", "Unclear", "low"), (437, "im moment im studium was wird zu sagen schön lang quatsch", "(omitted)", "Unclear", "low"),
          (454, "der schmerzen konkretes erlebnis … dass wir halt die besten sprüche sammeln … eine einige gute sachen", "(omitted)", "Unclear", "low"), (547, "und am geständnissen dass sie mit mir wirklich gut", "(omitted)", "Unintelligible", "low")]:
    c.log(*a)
V = c.vocab
V("Campus", "Nomen", "campus", "Was kann man hier auf dem Campus so machen?", "Die Bibliothek ist mitten auf dem Campus.", article="der", plural="die Campus", group="Hochschule")
V("Studentenleben", "Nomen", "student life", "Was bedeutet Studentenleben?", "Das Studentenleben in Fulda ist entspannt.", article="das", plural="(kein Plural)", group="Hochschule")
V("im Endeffekt", "Ausdruck", "in the end, ultimately", "Im Endeffekt Sachen dazulernen", "Im Endeffekt war alles gut.", level="expression", group="Sprache")
V("dazulernen", "Verb, trennbar", "to learn more, to learn something new", "Sachen dazulernen, die ich noch nicht weiß", "Man lernt jeden Tag dazu.", group="Lernen", forms="lernt dazu – hat dazugelernt")
V("Ohne Fleiß kein Preis.", "Sprichwort", "No pain, no gain.", "Ohne Fleiß kein Preis.", "Ohne Fleiß kein Preis – also lern!", level="expression", group="Lernen", note="der Fleiß (chapter 61)")
V("Selbststudium", "Nomen", "self-study", "Studieren bedeutet für mich auf jeden Fall Selbststudium.", "Ein großer Teil des Studiums ist Selbststudium.", article="das", plural="(kein Plural)", group="Lernen")
V("sich an etwas halten", "Verb, reflexiv", "to stick to something", "Mich an bestimmte Termine zu halten", "Bitte halten Sie sich an die Regeln.", group="Lernen", forms="hält sich – hat sich gehalten")
V("schwerfallen", "Verb, trennbar + Dat.", "to be difficult for someone", "Weil es mir immer schon schwerfällt.", "Mathe fällt mir schwer.", group="Lernen", forms="fällt schwer – ist schwergefallen")
V("weismachen", "Verb, trennbar + Dat.", "to make someone believe (something untrue)", "den anderen Leuten weiszumachen, wie schwer es ist", "Das kannst du mir nicht weismachen!", level="extra", group="Sprache", forms="macht weis – hat weisgemacht")
V("auf sich selbst gestellt sein", "Ausdruck", "to be on one's own", "Oder man ist einfach auf sich selbst gestellt.", "Im Ausland war ich ganz auf mich selbst gestellt.", level="expression", group="Freiheit")
V("Anweisung", "Nomen", "instruction", "dass der Lehrer die Anweisungen gibt", "Folgen Sie den Anweisungen.", article="die", plural="die Anweisungen", group="Hochschule")
V("Semesterferien", "Nomen, Plural", "semester break", "Semesterferien.", "In den Semesterferien mache ich ein Praktikum.", article="die", plural="die Semesterferien", group="Hochschule")
V("einteilen", "Verb, trennbar", "to divide up, to organise", "Dass man sich die Zeit frei einteilen kann", "Ich teile mir die Arbeit gut ein.", group="Freiheit", forms="teilt ein – hat eingeteilt")
V("Spielraum", "Nomen", "leeway, scope", "Dass man da ein bisschen Spielraum hat.", "Beim Preis haben wir noch etwas Spielraum.", article="der", plural="die Spielräume", group="Freiheit")
V("Mensa", "Nomen", "university canteen", "So funktioniert es hier in der Mensa", "Wir essen mittags in der Mensa.", article="die", plural="die Mensen", group="Hochschule")
V("Beilage", "Nomen", "side dish", "nimmt sich noch eine Beilage", "Als Beilage gibt es Reis oder Kartoffeln.", article="die", plural="die Beilagen", group="Essen")
V("Radler", "Nomen", "shandy (beer with lemonade)", "Ein Radler ist ein Mixgetränk aus Bier und Limo.", "Im Sommer trinke ich gern ein Radler.", article="das/der", plural="die Radler", group="Essen", note="in Norddeutschland: das Alsterwasser")
V("Hängematte", "Nomen", "hammock", "Die Hängematten da drüben sind fantastisch.", "Im Garten hängt eine Hängematte.", article="die", plural="die Hängematten", group="Hochschule")
V("Treffpunkt", "Nomen", "meeting point", "Das Café Chaos ist ein Treffpunkt", "Der Bahnhof ist unser Treffpunkt.", article="der", plural="die Treffpunkte", group="Hochschule")
V("Einrichtung", "Nomen", "institution, facility", "eine kulturelle Einrichtung", "Die Bibliothek ist eine öffentliche Einrichtung.", article="die", plural="die Einrichtungen", group="Hochschule")
V("sich erholen", "Verb, reflexiv", "to recover, to relax", "an dem man sich wohlfühlen und erholen kann", "Im Urlaub habe ich mich gut erholt.", group="Freizeit", forms="erholt sich – hat sich erholt", note="die Erholung")
V("Auslandssemester", "Nomen", "semester abroad", "weil ich aus dem Auslandssemester wiedergekommen bin", "Ich mache ein Auslandssemester in Spanien.", article="das", plural="die Auslandssemester", group="Hochschule")
V("Prüfungsphase", "Nomen", "exam period", "Wenn die Prüfungsphase sich nähert", "In der Prüfungsphase lerne ich jeden Tag.", article="die", plural="die Prüfungsphasen", group="Hochschule")
V("sich auf den Hosenboden setzen", "Ausdruck (ugs.)", "to knuckle down", "dann setzt man sich wirklich auf den Hosenboden", "Jetzt musst du dich auf den Hosenboden setzen!", level="expression", group="Lernen")
V("BWL", "Nomen (Abk.)", "business administration", "BWL. Ich bin im sechsten Semester BWL.", "Sie studiert BWL in Mannheim.", article="die", plural="(kein Plural)", group="Hochschule", note="Betriebswirtschaftslehre")
V("gleichgestellt", "Adj./Partizip", "equal (in status)", "dass hier jeder gleichgestellt wird", "Alle Mitarbeiter sind gleichgestellt.", group="Gesellschaft")
V("Veranstaltung", "Nomen", "event", "Es gibt viele geniale Veranstaltungen", "Die Veranstaltung beginnt um 19 Uhr.", article="die", plural="die Veranstaltungen", group="Freizeit")
V("Feierabend", "Nomen", "end of the working day", "Ich habe gleich Feierabend", "Nach Feierabend gehe ich joggen.", article="der", plural="die Feierabende", group="Arbeit")
c.grammar_new("nominalisierung_inf", "Infinitive als Nomen: das Lernen, beim Essen", "Infinitives as nouns: das Lernen, beim Essen",
 "Any infinitive can become a neuter noun with a capital letter: lernen → das Lernen, feiern → das Feiern (colloquial: die Feierei). With prepositions: beim Lernen (while learning), zum Lernen (for learning), vom Lernen. Compound nouns: das Selbststudium, das Studentenleben. This is very common in descriptions of activities: Was bedeutet Studieren für dich? – Lernen, Feiern, Freunde treffen.",
 {"head": ["Verb", "Nomen", "Beispiel"], "rows": [["lernen", "das Lernen", "Das Lernen fällt mir schwer."], ["essen", "beim Essen", "Beim Essen reden wir viel."], ["schlafen", "zum Schlafen", "Ich habe keine Zeit zum Schlafen."], ["studieren", "das Studieren", "Studieren bedeutet Freiheit."]]},
 ["Studieren bedeutet für mich auf jeden Fall Selbststudium.", "Lernen. Im Endeffekt Sachen dazulernen", "und viel Feierei"],
 ["Beim Lernen höre ich Musik.", "Das Reisen ist mein Hobby.", "Wir haben keine Zeit zum Kochen."],
 "beim + infinitive = while doing: beim Lernen, beim Essen, beim Autofahren.",
 [{"q": "Ich höre Musik ___ Lernen. (while)", "a": "beim"}, {"q": "lernen → ___ Lernen", "a": "das"}, {"q": "Ich habe keine Zeit ___ Schlafen. (for)", "a": "zum"}])
c.grammar_lib("reflexiv", ["an dem man sich wohlfühlen und erholen kann", "Ich muss mich nicht an irgendwelche Urlaubstage oder feste Arbeitszeiten halten.", "Wenn die Prüfungsphase sich nähert"],
 new=["Im Café Chaos kann man sich gut erholen.", "Ich halte mich an meinen Lernplan.", "Die Ferien nähern sich."],
 note="Reflexive verbs from university life: sich erholen, sich wohlfühlen, sich an etwas halten, sich nähern, sich (für etwas) entscheiden, sich treffen.",
 title_en="Review: sich erholen, sich halten an")
c.grammar_lib("dass_saetze", ["Ich finde das Beste ist, dass man eigentlich selbst entscheiden kann, was einem Spaß macht.", "Dass man sich die Zeit frei einteilen kann", "dass hier jeder gleichgestellt wird"],
 new=["Das Beste ist, dass man neue Leute kennenlernt.", "Mir gefällt, dass der Campus so grün ist.", "Wichtig ist, dass man sich die Zeit gut einteilt."],
 note="Das Beste ist, dass … / Mir gefällt, dass … – the dass-clause explains what is best. In spoken answers, the dass-clause often stands alone: Dass man frei ist.",
 title_en="Review: Das Beste ist, dass …")
t = c.t
c.write(
 title_de="Studentenleben in Deutschland", title_en="Student life in Germany",
 hook="Two student presenters show the Hochschule Fulda: what studying means (freedom, self-study, 'no pain, no gain'), how the Mensa works, where students like to relax – hammocks and the Café Chaos – and why some of them only slept three hours.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über das Studium und den Alltag an der Hochschule sprechen.", "en": "I can talk about university life."},
  {"de": "Ich kann den Ablauf in einer Mensa beschreiben.", "en": "I can describe how a canteen works."},
  {"de": "Ich kann Infinitive als Nomen benutzen (das Lernen, beim Essen).", "en": "I can use infinitives as nouns."},
  {"de": "Ich kann sagen, was das Beste an etwas ist.", "en": "I can say what is best about something."}],
 toc={"kommunikation": ["das Studium beschreiben", "einen Ablauf erklären", "Lieblingsorte nennen"], "wortschatz": ["Hochschule", "Lernen", "Freizeit"], "grammatik": ["das Lernen, beim Essen", "sich erholen, sich halten an", "Das Beste ist, dass …"], "aussprache": ["Abkürzungen aussprechen"], "landeskunde": "Studieren an einer Hochschule", "film": "Student life in Germany"},
 meet_episode={"intro": "In this episode, two student presenters take Easy German to the campus of the Hochschule Fulda in Hesse: lectures, the Mensa, the Café Chaos and the Hochschultage festival.",
  "speakers": [], "format": "Campus tour and interviews; weak captions.",
  "before_watch": ["What does studying mean to you?", "Where do you eat at university or work?", "What is your favourite place to relax?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the video filmed?", "options": ["At the Hochschule Fulda", "At a school in Berlin", "In Münster"], "answer": 0},
   {"q": "What is the best thing about studying for many?", "options": ["Freedom and organising your own time", "The food", "The exams"], "answer": 0},
   {"q": "Which café is mentioned several times?", "options": ["Café Chaos", "Café Paprika", "Café Central"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 8 study?", "options": ["Business informatics", "Medicine", "Law"], "answer": 0, "t": t("Wirtschaftsinformatik")},
   {"q": "How do you pay in the Mensa?", "options": ["By chip card", "In cash", "By phone"], "answer": 0, "t": t("Chipkarte")},
   {"q": "How long is the break for Person 15?", "options": ["Two hours", "Half an hour", "Ten minutes"], "answer": 0, "t": t("Zwei Stunden")},
   {"q": "Where did Person 25 spend a semester abroad?", "options": ["In Huelva, Spain", "In Paris", "In London"], "answer": 0, "t": t("Huelva")},
   {"q": "How long do the Hochschultage last?", "options": ["Three days", "One week", "One day"], "answer": 0, "t": t("dreitägiges")}]}},
 vocab_map={"title": "Studium", "groups": [
   {"label": "Hochschule", "items": ["der Campus", "das Studentenleben", "die Anweisung", "die Semesterferien", "die Mensa", "die Hängematte", "der Treffpunkt", "die Einrichtung", "das Auslandssemester", "die Prüfungsphase", "BWL"]},
   {"label": "Lernen", "items": ["dazulernen", "Ohne Fleiß kein Preis.", "das Selbststudium", "sich an etwas halten", "schwerfallen", "sich auf den Hosenboden setzen"]},
   {"label": "Freiheit", "items": ["auf sich selbst gestellt sein", "einteilen", "der Spielraum", "gleichgestellt"]},
   {"label": "Freizeit und Alltag", "items": ["die Beilage", "das Radler", "sich erholen", "die Veranstaltung", "der Feierabend", "im Endeffekt", "weismachen"]}]},
 pronunciation={"focus": "Abkürzungen aussprechen", "explanation": "Most German abbreviations are spelled letter by letter with German letter names: BWL [beː veː ɛl], WG [veː geː], AG [aː geː], ICE [iː tseː eː]. Some are read as words: die Uni, die Mensa (not abbreviations), der TÜV [tʏf]. The stress is on the last letter: B-W-L.",
  "items": [{"de": "BWL", "note": "be-we-EL"}, {"de": "WG", "note": "we-GE"}, {"de": "AG", "note": "a-GE"}, {"de": "ICE", "note": "i-tse-E"}],
  "task": "Sagen Sie: „Ich studiere BWL und wohne in einer WG neben der Mensa.“"},
 real_life=[{"title": "Erster Tag an der Uni", "context": "Eine Erstsemesterin und ein älterer Student. / A first-year and an older student.", "lines": [
   {"speaker": "Lina", "text": "Wie funktioniert die Mensa?"}, {"speaker": "Ben", "text": "Vorne auf den Monitoren siehst du die Menüs. Dann nimmst du ein Tablett, wählst eine Beilage und bezahlst an der Kasse mit der Chipkarte."},
   {"speaker": "Lina", "text": "Und wo kann man sich hier erholen?"}, {"speaker": "Ben", "text": "Im Café Chaos oder in den Hängematten. Aber in der Prüfungsphase musst du dich auf den Hosenboden setzen!"}]},
  {"title": "Studium in einem Wort", "context": "Zwei Studierende im Seminar. / Two students in a seminar.", "lines": [
   {"speaker": "Dozentin", "text": "Beschreiben Sie Ihr Studium in einem Wort."}, {"speaker": "Jonas", "text": "Freiheit. Ich kann mir die Zeit selbst einteilen."},
   {"speaker": "Aylin", "text": "Für mich: Selbststudium. Es fällt mir schwer, mich an Termine zu halten."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Mensa", "university canteen"], ["die Beilage", "side dish"], ["einteilen", "to organise"], ["der Spielraum", "leeway"], ["sich erholen", "to relax"], ["die Veranstaltung", "event"], ["der Feierabend", "end of work"], ["schwerfallen", "to be difficult"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Studentenleben", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was bedeutet Studieren für Person 6?", "options": ["Selbststudium", "Party", "Geld"], "answer": 0, "explain": "„… auf jeden Fall Selbststudium.“", "t": t("Selbststudium")},
   {"q": "Was ist für Person 10 das Beste?", "options": ["Freiheit, von zu Hause weg zu sein", "die Mensa", "die Professoren"], "answer": 0, "explain": "„Freiheit, einfach mal von zu Hause weg zu sein.“", "t": t("von zu Hause weg")},
   {"q": "Was ist das Café Chaos?", "options": ["ein Treffpunkt und eine kulturelle Einrichtung", "eine Bibliothek", "eine Mensa"], "answer": 0, "explain": "„… ein Treffpunkt, eine Begegnungsstätte …“", "t": t("Begegnungsstätte")},
   {"q": "Was kann man auf den Hochschultagen machen?", "options": ["Bands hören, malen, Konsolen ausprobieren", "nur lernen", "Prüfungen schreiben"], "answer": 0, "explain": "„Es spielen verschiedene Bands …“", "t": t("verschiedene Bands")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "In der Mensa gibt es auch vegetarische Menüs.", "answer": True, "explain": "„… für Vegetarier …“", "t": t("Vegetarier")},
   {"q": "Person 14 isst Pizza.", "answer": False, "explain": "„Schnitzel.“", "t": t("Schnitzel")},
   {"q": "Person 25 hat schon alle Prüfungen hinter sich.", "answer": True, "explain": "„… meine ganzen Prüfungen schon hinter mir habe.“", "t": t("hinter mir")},
   {"q": "Person 35 hat viel geschlafen.", "answer": False, "explain": "„… sehr wenig geschlafen …“", "t": t("wenig geschlafen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Infinitive als Nomen", "instruction_de": "Ergänzen Sie beim, zum oder das.", "instruction_en": "Fill in beim, zum or das.", "items": [
   {"q": "___ Lernen fällt mir schwer.", "answers": ["Das"], "explain": "das Lernen."},
   {"q": "___ Essen reden wir über die Uni.", "answers": ["Beim"], "explain": "beim = während."},
   {"q": "Ich habe keine Zeit ___ Schlafen.", "answers": ["zum"], "explain": "zum = für."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Reflexive Verben", "instruction_de": "Ergänzen Sie mich, sich oder uns.", "instruction_en": "Fill in.", "items": [
   {"q": "Im Café Chaos kann man ___ erholen.", "answers": ["sich"], "explain": "man – sich."},
   {"q": "Ich muss ___ an Termine halten.", "answers": ["mich"], "explain": "ich – mich."},
   {"q": "Wir haben ___ mit Freunden getroffen.", "answers": ["uns"], "explain": "wir – uns."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Das Beste ist, dass …", "instruction_de": "Ergänzen Sie das Verb am Ende.", "instruction_en": "Put the verb at the end.", "items": [
   {"q": "Das Beste ist, dass man selbst entscheiden ___. (können)", "answers": ["kann"], "explain": "Verb am Ende."},
   {"q": "Mir gefällt, dass jeder gleichgestellt ___. (werden)", "answers": ["wird"], "explain": "Passiv: wird."},
   {"q": "Wichtig ist, dass man sich die Zeit gut ___. (einteilen)", "answers": ["einteilt"], "explain": "trennbar, im Nebensatz zusammen."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["schwer.", "Das", "mir", "fällt"], "answer": "Das fällt mir schwer.", "alt": []},
   {"words": ["frei einteilen.", "Ich", "mir", "die Zeit", "kann"], "answer": "Ich kann mir die Zeit frei einteilen.", "alt": []},
   {"words": ["Feierabend.", "Ich", "gleich", "habe"], "answer": "Ich habe gleich Feierabend.", "alt": []},
   {"words": ["ein Auslandssemester", "Sie", "in Spanien", "gemacht.", "hat"], "answer": "Sie hat ein Auslandssemester in Spanien gemacht.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Ohne Fleiß kein Preis.“", "options": ["Ohne Arbeit kein Erfolg.", "Das Studium ist teuer.", "Fleißige Leute verdienen wenig."], "answer": 0, "explain": "Sprichwort.", "t": t("Ohne Fleiß")},
   {"q": "„sich auf den Hosenboden setzen“", "options": ["intensiv lernen", "sich ausruhen", "auf dem Boden sitzen"], "answer": 0, "explain": "= fleißig arbeiten.", "t": t("Hosenboden")},
   {"q": "„auf sich selbst gestellt sein“", "options": ["alles selbst organisieren müssen", "allein wohnen", "einen Stuhl stellen"], "answer": 0, "explain": "= ohne Hilfe.", "t": t("auf sich selbst gestellt")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Studium / meine Ausbildung", "instruction_de": "Schreiben Sie 80–100 Wörter: Was bedeutet Studium (oder Arbeit) für Sie? Was ist das Beste daran? Wo ist Ihr Lieblingsplatz?", "instruction_en": "Write 80–100 words about your studies or work.",
   "items": [{"q": "Bedeutung – das Beste – Lieblingsplatz – Alltag"}],
   "model": "Ich studiere im vierten Semester Soziale Arbeit in Köln. Für mich bedeutet Studieren vor allem Freiheit: Ich kann mir die Zeit frei einteilen und selbst entscheiden, welche Seminare ich besuche. Das Beste ist, dass man so viele neue Leute kennenlernt. Allerdings fällt es mir manchmal schwer, mich an meinen Lernplan zu halten. In der Prüfungsphase setze ich mich dann wirklich auf den Hosenboden. Mein Lieblingsplatz ist die Wiese hinter der Bibliothek. Beim Lernen in der Sonne kann ich mich gleichzeitig erholen. Mittags esse ich in der Mensa."}],
 speaking_mission={"goal": "Campus-Tour: Stellen Sie Ihre Schule, Uni oder Firma einem neuen Mitglied vor. / Give a tour.",
  "prep": ["Was gibt es dort?", "Wie funktioniert die Mensa / Kantine?", "Wo kann man sich erholen?"],
  "starters": ["Das Beste hier ist, dass …", "So funktioniert es in der Mensa: …", "Mein Lieblingsplatz ist …", "Hier kann man sich gut erholen.", "In der Prüfungsphase …"],
  "checklist": ["I explained a process step by step.", "I used beim / zum + infinitive.", "I used a dass-clause.", "I named a favourite place."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "___ Lernen höre ich Musik. (while)", "a": "Beim"}, {"q": "Was ist eine Mensa?", "a": "die Kantine an der Uni"}, {"q": "Was ist ein Radler?", "a": "Bier mit Limonade"},
   {"q": "BWL = ?", "a": "Betriebswirtschaftslehre"}, {"q": "Das fällt ___ schwer. (ich)", "a": "mir"}, {"q": "Was ist ein Auslandssemester?", "a": "ein Semester an einer Uni im Ausland"}],
  "can_do": ["I can talk about university life.", "I can describe a canteen.", "I can use infinitives as nouns.", "I can say what is best about something."]},
 sprachmemo={"prompts": ["Was bedeutet Studieren oder Arbeiten für Sie in einem Wort?", "Was ist das Beste an Ihrem Studium oder Job?", "Wo erholen Sie sich am liebsten?", "Haben Sie schon im Ausland studiert oder gearbeitet?"]},
 culture_note={"title": "Studieren an einer Hochschule", "text": "Germany has two main types of higher education: universities (Universitäten), which are more research-oriented, and universities of applied sciences (Hochschulen or Fachhochschulen) such as the Hochschule Fulda, which are more practical and often include internships. Tuition is free at public institutions in almost all federal states; students only pay a semester fee of a few hundred euros, which often includes a public-transport ticket. Most universities have a Mensa run by the Studierendenwerk, where a warm meal costs only a few euros. Many students go abroad for a semester with the EU's Erasmus programme."})
