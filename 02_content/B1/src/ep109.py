"""ep109 – Why did you move to Berlin? | Easy German 278"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(109, "sVYX2ODNVnk", "Why did you move to Berlin? | Easy German 278", 484, ads=[(455, 468, "Patreon and subscribe plug")])
H, P = "Interviewerin", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, Leute! Heute sind wir wieder in Berlin und drehen eine neue Episode für euch zu dem Thema: Warum bist du nach Berlin gezogen? Oder für den waschechten Berliner, der schon sein ganzes Leben lang hier wohnt: Wie findest du das, dass so viele Menschen nach Berlin wollen oder nach Berlin ziehen? Okay, lasst uns ein paar Leute fragen. Los geht's!", unc("Partly unclear")),
 (H, "Wohnen Sie in Berlin?"), (P(1), "Ja."), (H, "Wieso sind Sie nach Berlin gezogen?"), (P(1), "Der Arbeit wegen."), (H, "Und gefällt es Ihnen hier gut in Berlin?"),
 (P(1), "Ja, sehr gut. Also, dass viel los ist, und internationale Stadt, viele Leute, die man hier treffen kann. Interessant."),
 (P(2), "Schwierige Frage. Ursprünglich, weil ich keine Lust mehr hatte, in Brüssel zu leben. Und ich wollte nur mal ein Jahr in Berlin bleiben, und das sind jetzt schon fünf Jahre inzwischen geworden, weil man in dieser Stadt dann doch sehr gut und angenehm leben kann.", unc("Partly unclear")),
 (P(3), "Ich wurde mehr oder weniger hier geboren. Also ja, mein Vater hat hier Arbeit gefunden."), (H, "Und von wo seid ihr hergezogen?"), (P(3), "Mexiko."),
 (P(4), "Ich bin schon immer hier. Also, ich bin hier geboren."),
 (H, "Wieso sind Sie nach Berlin gezogen?"), (P(5), "Um zu studieren."), (H, "Und was studieren Sie?"), (P(5), "Ich studiere nicht mehr. Ich habe Produktdesign studiert."),
 (H, "Seit wie vielen Jahren leben Sie in Berlin?"), (P(5), "Seit 18 Jahren."), (H, "Also nach dem Studium haben Sie sich trotzdem entschlossen, weiterhin in Berlin wohnen zu bleiben?"), (P(5), "Ja, das hat sich so ergeben, weil ich hier halt Arbeit gefunden habe."),
 (P(6), "Ich komme aus Magdeburg."), (H, "Und du machst gerade Urlaub in Berlin?"), (P(6), "Ich bin für ein Konzert hergekommen, und meine Freundin kommt aus Berlin, und wir verbringen also das Wochenende hier."),
 (H, "Könntest du dir vorstellen, mal nach Berlin zu ziehen?"), (P(6), "Haben wir gerade drüber gesprochen. Also, vielleicht ein paar Jahre ausprobieren, vielleicht auch länger. Aber es ist schon sehr groß.", unc("Partly unclear")),
 (H, "Wieso seid ihr nach Berlin gezogen?"), (P(7), "Ich wollte das schon immer. Berlin ist einfach alles so offen, dass alle herkommen. Jeder macht, was er will.", unc("Partly unclear")),
 (H, "Woher kommt ihr denn, wenn ich fragen darf?"), (P(8), "Aus der Nähe von München. Ja, aus Bayern."),
 (H, "Könnten Sie sich vorstellen, mal nach Berlin zu ziehen?"), (P(9), "Das kann ich, ja."), (H, "Und wieso würden Sie nach Berlin ziehen?"),
 (P(9), "Das ist sicherlich die ganze Multikulti-Atmosphäre, und dass es so riesengroß ist und immer noch ein Stück von Freiheit auch so ein bisschen darstellt."),
 (H, "Was müsste passieren, dass Sie nach Berlin ziehen?"), (P(10), "Es ist sehr unwahrscheinlich, dass ich nach Berlin ziehe. Aber vom Gefühl her könnte ich es mir gut vorstellen, weil ich mich hier sehr wohlfühle. Aber ich bin beruflich gebunden, woanders, in Düsseldorf."),
 (H, "Könntest du dir vielleicht vorstellen, nach Berlin zu ziehen?"), (P(11), "Ja, aber auf Dauer ist es mir zu voll, zu groß.", unc("Partly unclear")),
 (H, "Was gefällt Ihnen besonders an Berlin?"), (P(12), "Dass man überall sehr gut hinkommt, mit den Öffentlichen, auch nachts immer noch gut.", unc("Partly unclear")),
 (P(13), "Die Häuser an sich, die Architektur. Man kann gut shoppen. Die Leute, schöne Cafés."), (P(14), "Momentan die breiten Bürgersteige."),
 (P(15), "Aber generell einfach, dass das eine Stadt ist, die es jedem ermöglicht, sein eigenes Lebensmodell zu finden und zu leben. Und dass es sehr unterschiedliche Möglichkeiten gibt. Es ist einfach eine Stadt, die sich nicht auf einen Nenner bringen lässt, wie vielleicht andere Städte.", unc("Partly unclear")),
 (P(16), "Den Sommer. Dass man im Sommer viel draußen sein kann, die ganzen Cafés. Und schön, dass es viel Kultur gibt: Konzerte, Ausstellungen. Dass viele von meinen Freunden hier leben.", unc("Partly unclear")),
 (H, "Was magst du besonders an Berlin?"), (P(17), "Dass so viel los ist. Also, dass wir irgendwie immer alles machen können. Man kommt schnell überall hin. Es hat sehr viele verschiedene Aspekte und Bereiche, wo man irgendwie andere Dinge erlebt. Also, dass so viel los ist, schon cool.", unc("Partly unclear")),
 (H, "Und sind Sie auch nach Berlin gezogen?"), (P(18), "Der Liebe wegen. Meinem Mann gefolgt."), (H, "Das ist ein schöner Grund. Und gefällt es Ihnen?"),
 (P(18), "Ja, auch gut. Ja, wir leben schon sehr lange in Berlin, und das ist einfach eine tolle Stadt. Wie sie sich verändert über die Zeit auch, und wirklich sehr schön.", unc("Partly unclear")),
 (H, "Gibt es etwas, was Ihnen nicht so gut an Berlin gefällt?"),
 (P(19), "Ich glaube, so nach ein paar Monaten war so das Gefühl, dass man einfach überfordert war, weil es halt schon sehr voll ist und sehr viele Leute. Irgendwann gewöhnt man sich dran, und man weiß Berlin wieder zu schätzen.", unc("ASR: 'zu chancen'")),
 (P(20), "Man kommt nicht überall so schnell mit dem Fahrrad hin. Das werde ich vermissen. Also hier muss man schon von A nach B ein bisschen Zeit einplanen und kann nicht sofort sagen: Ich nehme das Bike und bin direkt da.", unc("Partly unclear")),
 (H, "Gibt es etwas, das Sie vermissen?"), (P(21), "Ja, viel Grün, vielleicht das Meer."), (H, "Kommen Sie vom Meer?"), (P(21), "Meine Eltern kommen aus Norddeutschland, ja.", unc("Partly unclear")),
 (P(22), "Also, manchmal die Sauberkeit. Gerade aufgefallen in der U-Bahn."),
 (P(23), "Aber ansonsten: Ich glaube, es ist manchmal schwierig am Anfang, sich seinen Freundeskreis aufzubauen. Ich glaube, das dauert ein bisschen. Man muss so ein bisschen mehr tun, um mit Menschen in Kontakt zu kommen, weil es einfach eine große Stadt ist.", unc("Partly unclear")),
 (H, "Können Sie sich vorstellen, Ihr ganzes Leben in Berlin zu bleiben?"), (P(24), "Ja, schon. Vielleicht noch so 10, 15 Jahre, und dann hätte ich auch nichts dagegen, woanders hinzugehen. Mit zwischenzeitlichen Pausenjahren.", unc("ASR: 'häufig zu werden'")),
 (P(25), "Ich finde, ab und an wird es immer ein bisschen … gerade jetzt, wenn es irgendwie grau und trist ist. Aber prinzipiell wüsste ich nicht, wo ich lieber leben will.", unc("Partly unclear")),
 (P(26), "Ich könnte mir auf jeden Fall vorstellen, hier zu bleiben, aber ich würde auf jeden Fall viel reisen, also irgendwie die Welt besichtigen."),
 (P(27), "Wenn sich die Mietpreise so weiterentwickeln wie jetzt und die Gentrifizierung so aggressiv fortschreitet wie jetzt, eher nicht.", unc("Partly unclear")),
 (H, "Und wie findest du das, dass so viele Menschen aus Deutschland oder auch aus der Welt nach Berlin ziehen wollen?"),
 (P(28), "Ich finde es gut. Also, ich habe auf jeden Fall kein Problem damit. Und ja, hier gibt's Arbeitsplätze, und es gibt noch Wohnungen.", unc("Partly unclear")),
 (P(29), "Also ich finde das cool, weil es immer sehr viele Menschen gibt, die man kennenlernen kann, und sehr viele tolle Menschen. Ich finde, dass das die Stadt bereichert."),
 (P(30), "Insofern, als dass das, was Berlin besonders macht, ja, wie Sie eben schon meinten, die Vielfalt ist. Was mich eher stört, ist, dass die Politik keine Verantwortung übernimmt und dafür sorgt, dass für all die Menschen, die nach Berlin wollen und die auch gerne nach Berlin kommen sollen, bezahlbarer Wohnraum zur Verfügung steht."),
 (H, "Das war es heute von uns. Ich hoffe, euch hat die Frage und das Thema, wieso Menschen nach Berlin gezogen sind oder wieso sie sich vorstellen könnten, nach Berlin zu ziehen, gefallen."),
 (H, "Und ich nehme jetzt den durchgefrorenen, aber glücklichen Francisco, und wir gehen in ein warmes Café, um uns aufzuwärmen.", unc("ASR: 'um uns auf zu bewerben'")),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews; the interviewer is not named. Captions partly garbled; unclear passages reconstructed only where the meaning is clear, otherwise omitted.", "medium"),
          (6, "gut wie findest du das", "hier wohnt: Wie findest du das", "ASR", "medium"), (24, "ja ja ja ja nein ja", "(shortened)", "Many one-word answers", "high"),
          (55, "weil meine dieser stadt dann doch sehr guten angenehm leben kann", "weil man in dieser Stadt dann doch sehr gut und angenehm leben kann", "ASR", "medium"),
          (69, "ich wurde schon immer hier", "Ich bin schon immer hier.", "ASR", "medium"), (114, "was hamburg könntest du", "Könntest du", "ASR", "medium"),
          (122, "also wieso nur vielen jahre … das intensiv also sehr groß", "vielleicht ein paar Jahre … Aber es ist schon sehr groß.", "ASR", "low"),
          (139, "berlin ist einfach alles so offen an dass alle herkommen jeder macht", "… Jeder macht, was er will.", "ASR; completion", "low"),
          (163, "multi multikulti", "Multikulti", "Repetition", "high"), (178, "nach berlin hier", "nach Berlin ziehe", "ASR", "medium"),
          (186, "auf dauer werden so voll so groß", "auf Dauer ist es mir zu voll, zu groß", "ASR", "low"), (194, "was gefällt ihr", "Was gefällt Ihnen", "ASR", "high"),
          (220, "von kikic", "(omitted)", "Unclear", "low"), (228, "wie vielleicht andere städte den sommer und früher legen ist nicht so wie ich jetzt", "… Den Sommer.", "Unclear; speaker change", "low"),
          (263, "und an als lehr hat", "(omitted)", "Unclear", "low"), (291, "kann ich jetzt nicht von turn sagen", "(omitted)", "Unclear", "low"),
          (306, "berlin wieder zu chancen", "Berlin wieder zu schätzen", "ASR", "high"), (313, "ich trinke das bike", "Ich nehme das Bike", "ASR", "medium"),
          (322, "viel grün für mäßig das meer kommen sie vom mehr nehme", "viel Grün, vielleicht das Meer. Kommen Sie vom Meer?", "ASR", "low"),
          (361, "häufig zu werden mit zwischenzeitlichen pausenjahr", "woanders hinzugehen. Mit zwischenzeitlichen Pausenjahren.", "ASR; low confidence", "low"),
          (370, "teilweise ein bisschen soll aber prinzipiell wirklichkeit nicht wo ich lieber leben will", "Aber prinzipiell wüsste ich nicht, wo ich lieber leben will.", "ASR", "low"),
          (395, "fortschreitet wir jetzt beim 1", "fortschreitet wie jetzt, eher nicht", "ASR; completion from context", "low"),
          (468, "um uns auf zu bewerben", "um uns aufzuwärmen", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("ziehen nach", "Verb + Dat.", "to move to", "Warum bist du nach Berlin gezogen?", "Wir ziehen nächstes Jahr nach Hamburg.", group="Wohnen", forms="zieht – ist gezogen", note="umziehen = to move house")
V("waschecht", "Adj.", "true-blue, genuine", "für den waschechten Berliner", "Sie ist eine waschechte Kölnerin.", level="extra", group="Herkunft")
V("der Arbeit wegen", "Ausdruck", "because of work", "Der Arbeit wegen.", "Er ist der Kinder wegen aufs Land gezogen.", level="expression", group="Gründe", note="= wegen der Arbeit (Genitiv)")
V("Es ist viel los.", "Ausdruck", "There's a lot going on.", "Also, dass viel los ist", "Am Wochenende ist in der Stadt viel los.", level="expression", group="Stadt")
V("ursprünglich", "Adv.", "originally", "Ursprünglich, weil ich keine Lust mehr hatte, in Brüssel zu leben.", "Ursprünglich wollte ich nur ein Jahr bleiben.", group="Zeit")
V("inzwischen", "Adv.", "meanwhile, by now", "das sind jetzt schon fünf Jahre inzwischen geworden", "Inzwischen wohne ich seit zehn Jahren hier.", group="Zeit")
V("geboren", "Partizip", "born", "Also, ich bin hier geboren.", "Ich bin 1995 in Köln geboren.", group="Herkunft", note="Ich bin … geboren. / Ich wurde … geboren.")
V("hierherziehen / herziehen", "Verb, trennbar", "to move here", "Und von wo seid ihr hergezogen?", "Wann seid ihr hergezogen?", group="Wohnen", forms="zieht her – ist hergezogen")
V("sich entschließen", "Verb", "to decide", "haben Sie sich trotzdem entschlossen, weiterhin in Berlin wohnen zu bleiben", "Ich habe mich entschlossen, hierzubleiben.", group="Entscheidungen", forms="entschließt sich – hat sich entschlossen")
V("sich etwas vorstellen können", "Ausdruck", "can imagine sth.", "Könntest du dir vorstellen, mal nach Berlin zu ziehen?", "Ich kann mir gut vorstellen, im Ausland zu leben.", level="expression", group="Zukunft")
V("Multikulti", "Nomen, ugs.", "multiculturalism", "Das ist sicherlich die ganze Multikulti-Atmosphäre", "Unser Viertel ist sehr multikulti.", article="das", plural="(kein Plural)", group="Gesellschaft", note="also adj.: multikulti")
V("Freiheit", "Nomen", "freedom", "immer noch ein Stück von Freiheit", "Die Freiheit ist mir wichtig.", article="die", plural="die Freiheiten", group="Gesellschaft", note="frei")
V("unwahrscheinlich", "Adj.", "unlikely", "Es ist sehr unwahrscheinlich, dass ich nach Berlin ziehe.", "Es ist unwahrscheinlich, dass es heute regnet.", group="Zukunft", note="Gegenteil: wahrscheinlich")
V("beruflich gebunden sein", "Ausdruck", "to be tied (to a place) by work", "Aber ich bin beruflich gebunden", "Ich kann nicht umziehen, ich bin beruflich gebunden.", level="expression", group="Arbeit")
V("auf Dauer", "Ausdruck", "in the long run", "Ja, aber auf Dauer ist es mir zu voll, zu groß.", "Auf Dauer ist das zu teuer.", level="expression", group="Zeit")
V("Bürgersteig", "Nomen", "pavement, sidewalk", "Momentan die breiten Bürgersteige.", "Fahrräder dürfen nicht auf dem Bürgersteig fahren.", article="der", plural="die Bürgersteige", group="Stadt", note="also: der Gehweg")
V("ermöglichen", "Verb", "to make possible, to enable", "die es jedem ermöglicht, sein eigenes Lebensmodell zu finden", "Das Stipendium ermöglicht mir das Studium.", group="Gesellschaft", forms="ermöglicht – hat ermöglicht")
V("auf einen Nenner bringen", "Ausdruck", "to sum up in one formula", "eine Stadt, die sich nicht auf einen Nenner bringen lässt", "Unsere Meinungen lassen sich nicht auf einen Nenner bringen.", level="extra", group="Denken")
V("Ausstellung", "Nomen", "exhibition", "Konzerte, Ausstellungen", "Die Ausstellung im Museum ist toll.", article="die", plural="die Ausstellungen", group="Kultur")
V("erleben", "Verb", "to experience", "wo man irgendwie andere Dinge erlebt", "In Berlin habe ich viel erlebt.", group="Erfahrungen", forms="erlebt – hat erlebt", note="das Erlebnis")
V("überfordert", "Adj.", "overwhelmed", "dass man einfach überfordert war", "Am Anfang war ich total überfordert.", group="Gefühle")
V("sich gewöhnen an", "Verb + Akk.", "to get used to", "Irgendwann gewöhnt man sich dran", "Ich habe mich an das Wetter gewöhnt.", group="Gewohnheiten", forms="gewöhnt sich – hat sich gewöhnt")
V("zu schätzen wissen", "Ausdruck", "to appreciate", "und man weiß Berlin wieder zu schätzen", "Ich weiß deine Hilfe sehr zu schätzen.", level="expression", group="Gefühle")
V("vermissen", "Verb", "to miss", "Gibt es etwas, das Sie vermissen?", "Ich vermisse meine Familie.", group="Gefühle", forms="vermisst – hat vermisst")
V("einen Freundeskreis aufbauen", "Ausdruck", "to build a circle of friends", "sich seinen Freundeskreis aufzubauen", "In einer neuen Stadt braucht man Zeit, um einen Freundeskreis aufzubauen.", level="expression", group="Beziehungen")
V("Gentrifizierung", "Nomen", "gentrification", "und die Gentrifizierung so aggressiv fortschreitet", "Die Gentrifizierung verändert das Viertel.", article="die", plural="(kein Plural)", group="Wohnen")
V("bereichern", "Verb", "to enrich", "Ich finde, dass das die Stadt bereichert.", "Neue Menschen bereichern unser Leben.", group="Gesellschaft", forms="bereichert – hat bereichert")
V("bezahlbarer Wohnraum", "Ausdruck", "affordable housing", "bezahlbarer Wohnraum zur Verfügung steht", "In Großstädten fehlt bezahlbarer Wohnraum.", level="expression", group="Wohnen")
c.grammar_lib("wegen_genitiv", ["Der Arbeit wegen.", "Der Liebe wegen."],
 new=["Wegen der Arbeit bin ich umgezogen.", "Der Kinder wegen leben wir auf dem Land.", "Wegen des Wetters bleiben wir zu Hause."],
 note="wegen + Genitiv can also stand after the noun (der Arbeit wegen) – this sounds a bit more elevated. In everyday speech you also hear wegen + Dativ.", title_en="wegen + Genitiv: der Arbeit wegen")
c.grammar_lib("konj2_modal", ["Könntest du dir vorstellen, mal nach Berlin zu ziehen?", "Was müsste passieren, dass Sie nach Berlin ziehen?", "Aber vom Gefühl her könnte ich es mir gut vorstellen"],
 new=["Könnten Sie sich vorstellen, im Ausland zu leben?", "Was müsste sich ändern?", "Ich könnte mir vorstellen, Lehrerin zu werden."],
 note="könnte / müsste make questions about possibilities polite and hypothetical.", title_en="könnte, müsste: talking about possibilities")
c.grammar_lib("inf_zu", ["Könntest du dir vorstellen, mal nach Berlin zu ziehen?", "die es jedem ermöglicht, sein eigenes Lebensmodell zu finden", "Ich könnte mir auf jeden Fall vorstellen, hier zu bleiben"],
 new=["Ich habe keine Lust, umzuziehen.", "Es ist schwierig, Freunde zu finden.", "Kannst du dir vorstellen, hier zu leben?"],
 note="sich vorstellen, keine Lust haben, es ist schwierig + zu-Infinitiv.", title_en="Infinitive with zu: sich vorstellen, … zu …")
t = c.t
c.write(
 title_de="Warum bist du nach Berlin gezogen?", title_en="Why did you move to Berlin?",
 hook="For work, for love, to study – or because Brussels got boring. People explain why they moved to Berlin, what they love (summer, culture, the freedom to live your own way) and what is hard (crowds, finding friends, rising rents).",
 study_time_min=120,
 outcomes=[{"de": "Ich kann Gründe für einen Umzug nennen.", "en": "I can give reasons for moving."},
  {"de": "Ich kann Vor- und Nachteile einer Stadt beschreiben.", "en": "I can describe a city's pros and cons."},
  {"de": "Ich verwende wegen + Genitiv.", "en": "I use wegen + genitive."},
  {"de": "Ich spreche mit könnte über Möglichkeiten.", "en": "I talk about possibilities with könnte."}],
 toc={"kommunikation": ["Gründe für einen Umzug", "eine Stadt bewerten", "sich etwas vorstellen"], "wortschatz": ["Wohnen und Umziehen", "Stadtleben", "Gefühle"], "grammatik": ["der Arbeit wegen", "könnte, müsste", "sich vorstellen, … zu …"], "aussprache": ["ch nach a, o, u: Bauch-Laut"], "landeskunde": "Berlin – Zuzugsstadt", "film": "Why did you move to Berlin?"},
 meet_episode={"intro": "An Easy German interviewer asks people why they moved to Berlin – or whether they could imagine moving there – and how real Berliners feel about all the newcomers.",
  "speakers": [{"name": "Interviewer", "role": "host"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Street interviews.",
  "before_watch": ["Have you ever moved to another city?", "Why do people move to big cities?", "What do you know about Berlin?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What are the main reasons people moved?", "options": ["Work, study and love", "Cheap rent", "The weather"], "answer": 0},
   {"q": "What do people like about Berlin?", "options": ["There's a lot going on", "It is quiet", "It is small"], "answer": 0},
   {"q": "What problem is mentioned at the end?", "options": ["Affordable housing", "Too few cafés", "Bad schools"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where did Person 2 live before?", "options": ["In Brussels", "In Paris", "In Munich"], "answer": 0, "t": t("Brüssel")},
   {"q": "How long has the product designer lived in Berlin?", "options": ["18 years", "5 years", "8 years"], "answer": 0, "t": t("Seit 18 Jahren")},
   {"q": "Why did the woman from Magdeburg come?", "options": ["For a concert", "For work", "To study"], "answer": 0, "t": t("Konzert")},
   {"q": "Why can't the man move to Berlin?", "options": ["His job is in Düsseldorf", "He doesn't like Berlin", "It's too expensive"], "answer": 0, "t": t("Düsseldorf")},
   {"q": "What is hard at the beginning, says Person 23?", "options": ["Building a circle of friends", "Finding a job", "Learning German"], "answer": 0, "t": t("Freundeskreis")}]}},
 vocab_map={"title": "Leben in Berlin", "groups": [
   {"label": "Umziehen und Wohnen", "items": ["ziehen nach", "herziehen", "der Bürgersteig", "die Gentrifizierung", "bezahlbarer Wohnraum", "beruflich gebunden sein"]},
   {"label": "Herkunft und Zeit", "items": ["waschecht", "geboren", "ursprünglich", "inzwischen", "auf Dauer"]},
   {"label": "Stadtleben", "items": ["Es ist viel los.", "das Multikulti", "die Freiheit", "ermöglichen", "die Ausstellung", "erleben", "bereichern", "auf einen Nenner bringen"]},
   {"label": "Gefühle und Entscheidungen", "items": ["der Arbeit wegen", "sich entschließen", "sich etwas vorstellen können", "unwahrscheinlich", "überfordert", "sich gewöhnen an", "zu schätzen wissen", "vermissen", "einen Freundeskreis aufbauen"]}]},
 pronunciation={"focus": "ch nach a, o, u: Bauch-Laut", "explanation": "After a, o, u and au, ch is the 'back' sound [x], made in the throat: auch, Nacht, Buch, Bauch. After e, i, ä, ö, ü, ei, eu and consonants it is the soft 'front' sound [ç]: ich, möchte, Milch, Bürgersteig (-ig).",
  "items": [{"de": "auch nachts", "note": "[x] [x]"}, {"de": "ich möchte", "note": "[ç] [ç]"}, {"de": "ursprünglich", "note": "-lich [ç]"}, {"de": "Bauch – Bäuche", "note": "[x] → [ç]"}],
  "task": "Sagen Sie laut: „Ich mag Berlin auch nachts, weil ich mich hier wohlfühle.“"},
 real_life=[{"title": "Neue Kollegin", "context": "Small Talk in der Kaffeeküche. / Small talk at work.", "lines": [
   {"speaker": "Paul", "text": "Du bist neu hier, oder? Woher kommst du?"}, {"speaker": "Mira", "text": "Ursprünglich aus Leipzig. Ich bin der Arbeit wegen nach Berlin gezogen."},
   {"speaker": "Paul", "text": "Und, gefällt es dir?"}, {"speaker": "Mira", "text": "Ja, es ist immer viel los. Aber am Anfang war ich ein bisschen überfordert."},
   {"speaker": "Paul", "text": "Das kenne ich. Man gewöhnt sich dran."}]},
  {"title": "Umzugspläne", "context": "Zwei Freunde am Telefon. / Two friends on the phone.", "lines": [
   {"speaker": "Jan", "text": "Könntest du dir vorstellen, nach Hamburg zu ziehen?"}, {"speaker": "Ece", "text": "Vielleicht. Was müsste denn passieren?"},
   {"speaker": "Jan", "text": "Na ja, du bräuchtest einen Job und eine bezahlbare Wohnung."}, {"speaker": "Ece", "text": "Eben. Und ich würde meine Freunde hier vermissen."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["waschecht", "typisch, echt"], ["inzwischen", "mittlerweile"], ["überfordert", "es ist zu viel"], ["vermissen", "traurig sein, weil etwas fehlt"], ["der Bürgersteig", "der Gehweg"], ["auf Dauer", "für lange Zeit"], ["bereichern", "besser, interessanter machen"], ["Es ist viel los.", "Es passiert viel."]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Gründe", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum ist Person 1 nach Berlin gezogen?", "options": ["der Arbeit wegen", "der Liebe wegen", "zum Studieren"], "answer": 0, "explain": "„Der Arbeit wegen.“", "t": t("Der Arbeit wegen")},
   {"q": "Woher ist die Familie von Person 3 gekommen?", "options": ["aus Mexiko", "aus Spanien", "aus Bayern"], "answer": 0, "explain": "„Mexiko.“", "t": t("Mexiko")},
   {"q": "Warum ist Person 18 nach Berlin gezogen?", "options": ["Sie ist ihrem Mann gefolgt.", "Sie hat einen Job gefunden.", "Sie wollte studieren."], "answer": 0, "explain": "„Meinem Mann gefolgt.“", "t": t("Meinem Mann gefolgt")},
   {"q": "Was vermisst Person 21?", "options": ["viel Grün und das Meer", "die Berge", "ihre Arbeit"], "answer": 0, "explain": "„… viel Grün, vielleicht das Meer.“", "t": t("das Meer")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 2 wollte ursprünglich nur ein Jahr bleiben.", "answer": True, "explain": "„… nur mal ein Jahr in Berlin bleiben …“", "t": t("ein Jahr")},
   {"q": "Man kommt in Berlin nachts schlecht nach Hause.", "answer": False, "explain": "„… auch nachts immer noch gut.“", "t": t("auch nachts")},
   {"q": "Person 22 findet die U-Bahn manchmal nicht sauber.", "answer": True, "explain": "„… die Sauberkeit … in der U-Bahn.“", "t": t("Sauberkeit")},
   {"q": "Person 30 findet, die Politik tut genug für bezahlbaren Wohnraum.", "answer": False, "explain": "„… keine Verantwortung übernimmt …“", "t": t("Verantwortung")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "wegen + Genitiv", "instruction_de": "Ergänzen Sie den Artikel im Genitiv.", "instruction_en": "Genitive article.", "items": [
   {"q": "Ich bin ___ Arbeit wegen umgezogen.", "answers": ["der"], "explain": "die Arbeit → der Arbeit."},
   {"q": "Wegen ___ Wetters bleiben wir zu Hause.", "answers": ["des"], "explain": "das Wetter → des Wetters."},
   {"q": "Sie lebt ___ Kinder wegen auf dem Land.", "answers": ["der"], "explain": "Plural → der."},
   {"q": "Wegen ___ Mieten ziehen viele weg.", "answers": ["der"], "explain": "Plural → der."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "könnte, müsste", "instruction_de": "Ergänzen Sie könnte(st/n) oder müsste.", "instruction_en": "könnte or müsste.", "items": [
   {"q": "___ du dir vorstellen, nach Berlin zu ziehen?", "answers": ["Könntest"], "explain": "du könntest."},
   {"q": "Was ___ passieren, dass Sie umziehen?", "answers": ["müsste"], "explain": "es müsste."},
   {"q": "Vom Gefühl her ___ ich es mir gut vorstellen.", "answers": ["könnte"], "explain": "ich könnte."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "zu + Infinitiv", "instruction_de": "Ergänzen Sie den Infinitiv mit zu.", "instruction_en": "zu + infinitive.", "items": [
   {"q": "Ich hatte keine Lust mehr, in Brüssel ___. (leben)", "answers": ["zu leben"], "explain": "keine Lust haben + zu."},
   {"q": "Es ist schwierig, einen Freundeskreis ___. (aufbauen)", "answers": ["aufzubauen"], "explain": "trennbar: auf-zu-bauen."},
   {"q": "Ich könnte mir vorstellen, hier ___. (bleiben)", "answers": ["zu bleiben"], "explain": "zu bleiben."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["nach Berlin", "gezogen?", "Warum", "bist du"], "answer": "Warum bist du nach Berlin gezogen?", "alt": []},
   {"words": ["gewöhnt", "Irgendwann", "sich dran.", "man"], "answer": "Irgendwann gewöhnt man sich dran.", "alt": []},
   {"words": ["in Berlin.", "Ich bin", "geboren", "hier"], "answer": "Ich bin hier in Berlin geboren.", "alt": []},
   {"words": ["viel los.", "In Berlin", "immer", "ist"], "answer": "In Berlin ist immer viel los.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„eine Stadt, die sich nicht auf einen Nenner bringen lässt“", "options": ["Man kann sie nicht einfach beschreiben.", "Sie ist sehr klein.", "Sie hat keine Regeln."], "answer": 0, "explain": "zu vielfältig für eine Formel.", "t": t("Nenner")},
   {"q": "„Ich bin beruflich gebunden.“", "options": ["Mein Job hält mich an einem Ort.", "Ich habe keinen Job.", "Ich arbeite zu viel."], "answer": 0, "explain": "durch den Job festgelegt.", "t": t("beruflich gebunden")},
   {"q": "„Man weiß Berlin wieder zu schätzen.“", "options": ["Man mag Berlin wieder.", "Man weiß, wie teuer Berlin ist.", "Man verlässt Berlin."], "answer": 0, "explain": "zu schätzen wissen = wertschätzen.", "t": t("zu schätzen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Stadt", "instruction_de": "Schreiben Sie 60–80 Wörter: Wo wohnen Sie und warum? Was gefällt Ihnen dort, was nicht? Könnten Sie sich vorstellen, Ihr ganzes Leben dort zu bleiben?", "instruction_en": "Write about your city.",
   "items": [{"q": "Warum ich hier wohne"}],
   "model": "Ich wohne seit drei Jahren in Wien. Ursprünglich bin ich des Studiums wegen hierhergezogen, und inzwischen arbeite ich hier. Mir gefällt, dass immer viel los ist: Es gibt Konzerte, Ausstellungen und schöne Cafés. Außerdem kommt man mit den Öffentlichen überall gut hin. Weniger gut finde ich die steigenden Mieten. Am Anfang war es schwierig, einen Freundeskreis aufzubauen. Ich könnte mir vorstellen, noch lange hier zu bleiben, aber vielleicht nicht mein ganzes Leben."}],
 speaking_mission={"goal": "Interview: Fragen Sie eine Partnerin oder einen Partner, warum sie oder er in ihrer oder seiner Stadt wohnt, und berichten Sie. / Interview and report.",
  "prep": ["Warum dort?", "Was gefällt?", "Was fehlt?", "Zukunft?"],
  "starters": ["Warum bist du nach … gezogen?", "Der Arbeit wegen.", "Was gefällt dir besonders an …?", "Könntest du dir vorstellen, …?", "Was vermisst du?"],
  "checklist": ["I asked about reasons.", "I used wegen + genitive.", "I used könnte.", "I used a zu-infinitive."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "„Der Arbeit wegen“ = ?", "a": "wegen der Arbeit"}, {"q": "„Es ist viel los“ bedeutet …?", "a": "Es passiert viel."}, {"q": "Ein anderes Wort für „Bürgersteig“?", "a": "der Gehweg"},
   {"q": "Was ist „bezahlbarer Wohnraum“?", "a": "Wohnungen, die man sich leisten kann"}, {"q": "Könnt___ du dir vorstellen …?", "a": "Könntest"}, {"q": "Was ist am Anfang in Berlin oft schwierig?", "a": "einen Freundeskreis aufzubauen"}],
  "can_do": ["I can give reasons for moving.", "I can describe a city.", "I can use wegen + genitive.", "I can talk about possibilities with könnte."]},
 sprachmemo={"prompts": ["Warum wohnen Sie dort, wo Sie wohnen?", "Was gefällt Ihnen an Ihrer Stadt besonders?", "Was vermissen Sie?", "Könnten Sie sich vorstellen, nach Berlin zu ziehen?"]},
 culture_note={"title": "Berlin – Zuzugsstadt", "text": "Berlin has about 3.8 million inhabitants and is Germany's largest city. Since reunification in 1990 it has attracted people from all over Germany and the world: around a quarter of Berliners have a foreign passport, and many more have a migration background. Newcomers come for jobs (especially in start-ups and the creative industry), universities, culture and the famously tolerant atmosphere. The downside is a tight housing market: rents have risen sharply, and debates about gentrification, rent caps and affordable housing are central to Berlin politics."})
