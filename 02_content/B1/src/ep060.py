"""ep060 – Jobs and careers | Easy German 18"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(60, "iyoptTjDtz0", "Jobs and careers | Easy German 18", 426)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, liebe Fans von Easy German! Wir sind heute in der Münsteraner Innenstadt und werden die Leute zu ihren Berufen befragen. Es gibt ja viele Berufe, die man so nehmen kann, die man lernen kann und ausüben kann, und wir wollen mal schauen, was die Leute so machen. Los geht's!"),
 (I, "Was wollt ihr mal von Beruf werden?"), (P(1), "Weiß ich nicht."), (I, "Weißt du nicht? Keine Idee?"), (P(2), "Ich auch nicht. Aber ich glaube, wir sind beide an Medizin interessiert. Keine Ahnung, also Arzt.", unc("ASR: 'wofür wird das das Erz ich dir gleich sag doch erstmal nichtlich auch nicht'")),
 (I, "Ärztin?"), (P(3), "Ja, ich bin Ärztin."), (I, "Oh, interessant! Wir haben viele Leute getroffen, die Ärzte werden wollen."), (P(3), "Seit ungefähr anderthalb Wochen.", unc("Answer partly unclear")), (I, "Glückwunsch!"), (P(3), "Danke."),
 (P(4), "Also so Chirurgen, eher so Leute aufschneiden. Ja, ich finde das interessant."), (I, "Hast du schon jemanden aufgeschnitten?"), (P(4), "Angeschnitten, ja, schon."),
 (I, "Was machen Sie von Beruf?"), (P(5), "Rentner."), (I, "Was haben Sie früher gearbeitet?"), (P(5), "Ich habe Kaffeemaschinen repariert."), (I, "Sie haben Kaffeemaschinen repariert?"), (P(5), "Kaffee verkostet, in der Kaffeebranche, 35 Jahre."),
 (I, "Du willst Architektin werden? Warum?"), (P(6), "Für mich ist das der schönste Beruf, den man wählen kann."), (I, "Warum?"), (P(6), "Weil ich kreativ sein kann, weil ich tolle Bauten erstellen kann. Was ich wahrscheinlich niemals werde, weil die wenigsten nachher was bauen.", unc("Second sentence partly unclear")),
 (P(7), "Architekt."), (I, "Oh, interessant! Sie sind schon der dritte. Und baut man als Architekt wirklich auch Häuser?"), (P(7), "Ja, ja."), (I, "Haben Sie auch schon eins gebaut?"), (P(7), "Ja, schon viele."), (I, "Weil uns jemand erzählt hat, man baut heutzutage gar nicht mehr so viel."), (P(7), "Doch, gerade jetzt."),
 (P(8), "Blumenverkäuferin."), (I, "Ja? Wie kommt man dazu?"), (P(8), "Das war Zufall. So Vitamin B, sage ich mal, war das. Und dann habe ich hier so erst als Aushilfe gearbeitet, und dann hat es mir ganz gut gefallen, dann habe ich das weitergemacht."),
 (I, "Kannst du mal kurz das Wort „Vitamin B“ in diesem Zusammenhang erklären?"), (P(8), "Ja, das ist also: Durch meine Stiefmutter bin ich eigentlich hier rangekommen. Also so Connections, quasi."), (I, "Genau, Connections."),
 (P(5), "Wichtig ist erst mal die Wasserqualität, weil Wasser und Kaffee zusammenpassen müssen. Das heißt: Wenn der Nachbar eine Sorte trinkt und Sie haben einen anderen Wasseranschluss, schmeckt sie bei Ihnen nicht.", unc("ASR: 'wenn der Nachbar schibo trinkt und sie hab anderen Wasseranschluss schmeckt bei ihn nicht der schibo'; brand name not reproduced")),
 (I, "Was willst du mal von Beruf werden?"), (P(9), "Ich studiere Lebensmittelingenieur."), (I, "Interessant! Was machst du dann da?"), (P(9), "Wir arbeiten bei einer Lebensmittelfirma oder einem Unternehmen, und wir kontrollieren Lebensmittel auf die Qualität.", unc("Non-native speaker; grammar lightly smoothed")),
 (P(5), "Je heißer, umso besser. Wenn Sie nah an den Siedepunkt kommen, beim Kaffee, das heißt 98 Grad, dann schmeckt der Kaffee voluminös. Und wenn Sie so eine haushaltsübliche Kaffeemaschine haben, dann schmeckt der eben halt nicht so voluminös.", unc("ASR: 'es so heißer umso besser … volumig'")),
 (I, "Darf ich raten, was du von Beruf werden willst? Musikerin?"), (P(10), "Ja."), (I, "Hätte ich auch geraten. Du siehst dich auf den größten Bühnen der Welt?"), (P(10), "Ja, noch nicht, aber ich arbeite darauf hin."), (I, "Was machst du, um zu dem Ziel zu kommen?"),
 (P(10), "Musiktherapie studieren. Da arbeitet man mit Menschen mit Behinderung oder auch Menschen, die psychische Probleme haben, und versucht, denen halt mit den Problemen zu helfen, dadurch dass man halt viel mit denen musiziert.", unc("ASR: 'apie studieren' – probably 'Musiktherapie'")),
 (I, "Was machst du von Beruf?"), (P(11), "Ich bin freiberufliche Modestylistin."), (I, "Wow, das ist interessant! Und was machst du da?"), (P(11), "Ich bin jetzt überfordert. Ja, also ich arbeite bei kleinen Filmprojekten mit, bei Kinowerbung, Sport-Styling und auch für so Editorial-Shootings, für kleine Fotoprojekte.", unc("ASR: 'bei kinowerbe Sport Styl'")),
 (I, "Was machst du von Beruf?"), (P(12), "Maler."), (I, "Maler! Und was gibt's hier zu malen?"), (P(12), "Alles: Wände, Decken. Alles muss gemacht werden."), (I, "Wie kommst du denn dazu, Maler zu werden?"), (P(12), "Irgendwas muss man machen im Leben. Und es macht Spaß.", unc("ASR: 'ir muss man machen im Leben'")),
 (I, "Und was ist so dein Urteil über die meisten Leute in Deutschland? Haben die einen guten Kleidungsstil oder eher nicht?"), (P(11), "Das ist jetzt eine knallharte Frage. Kann man so nicht sagen. Also es kommt auf die Leute drauf an. Wenn man sich viele Gedanken darum macht, dann kriegt man schon guten Stil hin. Und wenn man sich da nicht so viele Gedanken drum macht, dann kann man auch mal schluderig aussehen."),
 (I, "Die Frage ist: Arbeiten. Was hältst du davon?"), (P(13), "Ja, mache ich gerade, im geistigen und körperlichen Sinne. Hast du ein bisschen Kleingeld für mich?"),
 (I, "Was machen Sie beruflich?"), (P(14), "Was glaubst du denn, was ich mache?"), (I, "Ich würde mal sagen: irgendwas, wo man sich gut kleiden muss."), (P(14), "Oh, danke schön! Das ist eine detaillierte Aussage."), (I, "Wie viele Versuche habe ich denn?"), (P(14), "Drei."), (I, "Bank?"), (P(14), "Ja, erster Versuch."),
 (I, "Was machen Sie denn von Beruf?"), (P(15), "Ich bin Polizeibeamter."), (I, "Ah, das ist interessant! Das hatten wir noch nicht. Beziehungsweise: Wir hatten einen, der ist aber dann weggelaufen."), (P(15), "Ja, das ist schade."), (I, "Normalerweise laufen ja die Verbrecher weg und nicht die Polizisten."), (P(15), "Richtig, eigentlich laufen die anderen weg."),
 (I, "Erzählen Sie doch mal: Ist das nicht ein aufregendes Leben?"), (P(15), "Ja. Wobei man dazu sagen muss: Ich fahre nicht normal auf Streife, sondern ich gehöre zu den Einheiten, die bei Fußballspielen, Demonstrationen, so großen Events wie G8-Gipfel und so … Immer wenn viel Polizei gebraucht wird, da sind wir mit unserer Einheit."),
 (P(16), "Ich bin Student."), (I, "Was studierst du denn?"), (P(16), "International Business Management."), (I, "Was macht man denn damit, wenn man das fertig studiert hat?"), (P(16), "Alles. Man kann alles mitmachen."),
 (I, "Koch?"), (P(17), "Nee."), (I, "Sie sind von Beruf …?"), (P(17), "Konditor."), (I, "Konditor! Das heißt, Sie machen leckere Sachen. Wie kommt man zu dem Beruf?"), (P(17), "Ich habe ein Praktikum gemacht, 1980, und dann hat es mir Spaß gemacht, und ich bin dann mal geblieben."),
 (I, "Und an Weihnachten machen Sie für die ganze Familie auch was, oder nur für Geld?"), (P(17), "Teilweise, wenn ich Lust habe. Kommt auf die Lust an."),
 (I, "Arbeitet ihr schon?"), (P(18), "Nein."), (I, "Was wollt ihr denn mal irgendwann arbeiten?"), (P(18), "Richter."),
 (I, "Was machen Sie von Beruf?"), (P(19), "Rechtsanwalt."), (I, "Rechtsanwalt! Beschreiben Sie mir mal einen typischen Tag im Leben eines Rechtsanwaltes."), (P(19), "Ja, mit den Kindern durch die Stadt laufen, Eis essen."), (I, "Ach, schön!"),
 (I, "Wie bist du darauf gekommen, Richter zu werden?"), (P(18), "Da muss man sich nicht totarbeiten."), (I, "Das wage ich aber zu bezweifeln."), (P(18), "Nee, nee, da hat man relativ entspannte Arbeitszeiten."), (I, "Wirklich?"), (P(18), "Ja. Da kann man noch viel Golf spielen nebenher."),
]
for a in [(0, "(whole video)", "(edited)", "Very early episode (Münster) with fast street interviews; captions are auto-generated. Unclear passages flagged; nothing invented.", "medium"),
          (0, "münsterraner", "Münsteraner", "ASR", "high"), (138, "lebensmittelingur lebensmittelingineur", "Lebensmittelingenieur", "ASR", "high"),
          (132, "schibo", "eine Sorte", "Brand name replaced by a neutral word", "medium"), (162, "volumig", "voluminös", "ASR / dialect form normalised", "medium"),
          (182, "[Gelächter]", "(omitted)", "Laughter", "high"), (202, "apie studieren", "Musiktherapie studieren", "ASR; supported by the explanation that follows", "medium"),
          (314, "polizeiarten", "Polizisten", "ASR", "medium"), (354, "mitmachchen", "mitmachen", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("ausüben", "Verb, trennbar", "to practise (a profession)", "die man lernen kann und ausüben kann", "Er übt den Beruf seit 20 Jahren aus.", group="Beruf", forms="übt aus – hat ausgeübt")
V("von Beruf", "Ausdruck", "by profession", "Was wollt ihr mal von Beruf werden?", "Ich bin von Beruf Lehrerin.", level="expression", group="Beruf")
V("interessiert sein an", "Ausdruck + Dat.", "to be interested in", "wir sind beide an Medizin interessiert", "Sie ist an Kunst interessiert.", level="expression", group="Interessen", note="sich interessieren für + Akk.")
V("anderthalb", "Zahlwort", "one and a half", "Seit ungefähr anderthalb Wochen.", "Ich warte schon anderthalb Stunden.", group="Zeit")
V("Chirurg", "Nomen", "surgeon", "Also so Chirurgen", "Der Chirurg operiert am Herz.", article="der", plural="die Chirurgen", group="Beruf", note="n-Deklination: den Chirurgen")
V("aufschneiden", "Verb, trennbar", "to cut open", "eher so Leute aufschneiden", "Kannst du das Brot aufschneiden?", group="Tätigkeiten", forms="schneidet auf – hat aufgeschnitten")
V("Rentner", "Nomen", "pensioner, retiree", "Rentner.", "Mein Opa ist seit fünf Jahren Rentner.", article="der", plural="die Rentner", group="Beruf", note="die Rente")
V("reparieren", "Verb", "to repair", "Ich habe Kaffeemaschinen repariert.", "Kannst du mein Fahrrad reparieren?", group="Tätigkeiten", forms="repariert – hat repariert")
V("verkosten", "Verb", "to taste (professionally)", "Kaffee verkostet", "Auf dem Weingut kann man Wein verkosten.", level="extra", group="Tätigkeiten", forms="verkostet – hat verkostet")
V("Branche", "Nomen", "industry, sector", "in der Kaffeebranche, 35 Jahre", "Er arbeitet in der IT-Branche.", article="die", plural="die Branchen", group="Beruf")
V("kreativ", "Adj.", "creative", "Weil ich kreativ sein kann", "Sie hat einen kreativen Beruf.", group="Eigenschaften")
V("Bau", "Nomen", "building, construction", "weil ich tolle Bauten erstellen kann", "Der Bau des Hauses dauert ein Jahr.", article="der", plural="die Bauten", group="Beruf", note="bauen")
V("Zufall", "Nomen", "chance, coincidence", "Das war Zufall.", "Was für ein Zufall, dich hier zu treffen!", article="der", plural="die Zufälle", group="Lebensweg", note="zufällig")
V("Vitamin B", "Ausdruck (ugs.)", "connections (B = Beziehungen)", "So Vitamin B, sage ich mal, war das.", "Ohne Vitamin B hätte er den Job nicht bekommen.", level="expression", group="Lebensweg")
V("Aushilfe", "Nomen", "temporary helper, temp", "erst als Aushilfe gearbeitet", "Wir suchen eine Aushilfe für den Sommer.", article="die", plural="die Aushilfen", group="Beruf")
V("Zusammenhang", "Nomen", "context, connection", "in diesem Zusammenhang erklären", "In diesem Zusammenhang ist das wichtig.", article="der", plural="die Zusammenhänge", group="Sprache")
V("Lebensmittel", "Nomen", "food, groceries", "wir kontrollieren Lebensmittel auf die Qualität", "Lebensmittel kaufe ich auf dem Markt.", article="das", plural="die Lebensmittel", group="Beruf")
V("Siedepunkt", "Nomen", "boiling point", "Wenn Sie nah an den Siedepunkt kommen", "Der Siedepunkt von Wasser liegt bei 100 Grad.", article="der", plural="die Siedepunkte", level="extra", group="Kaffee")
V("Bühne", "Nomen", "stage", "Du siehst dich auf den größten Bühnen der Welt?", "Die Band steht heute Abend auf der Bühne.", article="die", plural="die Bühnen", group="Kultur")
V("hinarbeiten auf", "Verb, trennbar + Akk.", "to work towards", "aber ich arbeite darauf hin", "Sie arbeitet auf ihr Examen hin.", group="Lebensweg", forms="arbeitet hin – hat hingearbeitet")
V("freiberuflich", "Adj.", "freelance", "Ich bin freiberufliche Modestylistin.", "Er arbeitet freiberuflich als Übersetzer.", group="Beruf", note="der Freiberufler, selbstständig")
V("überfordert", "Adj./Partizip", "overwhelmed", "Ich bin jetzt überfordert.", "Mit so vielen Aufgaben bin ich überfordert.", group="Gefühle")
V("Kleidungsstil", "Nomen", "style of dress", "Haben die einen guten Kleidungsstil oder eher nicht?", "Ich mag deinen Kleidungsstil.", article="der", plural="die Kleidungsstile", group="Mode")
V("schluderig", "Adj. (ugs.)", "sloppy, scruffy", "dann kann man auch mal schluderig aussehen", "Die Arbeit war ziemlich schluderig.", level="extra", group="Mode")
V("Polizeibeamter", "Nomen", "police officer", "Ich bin Polizeibeamter.", "Ein Polizeibeamter hat uns geholfen.", article="der", plural="die Polizeibeamten", group="Beruf", note="adjektivisch: ein Polizeibeamter, der Polizeibeamte")
V("auf Streife fahren", "Ausdruck", "to be on patrol", "Ich fahre nicht normal auf Streife", "Zwei Polizisten fahren nachts auf Streife.", level="expression", group="Beruf")
V("Praktikum", "Nomen", "internship, work placement", "Ich habe ein Praktikum gemacht, 1980", "Im Sommer mache ich ein Praktikum bei einer Bank.", article="das", plural="die Praktika", group="Lebensweg")
V("sich totarbeiten", "Verb, reflexiv (ugs.)", "to work oneself to death", "Da muss man sich nicht totarbeiten.", "Ich will mich nicht totarbeiten.", level="extra", group="Arbeit", forms="arbeitet sich tot – hat sich totgearbeitet")
c.grammar_new("berufe_feminin", "Berufe: ohne Artikel und mit -in", "Jobs: no article, and the -in ending",
 "After sein and werden, a job is used without an article: Ich bin Ärztin. Er ist Maler. (With an adjective, the article returns: Sie ist eine gute Ärztin.) Most job titles form the feminine with -in, sometimes with an umlaut: der Arzt – die Ärztin, der Architekt – die Architektin, der Koch – die Köchin. Words that end in -e drop it: der Kollege – die Kollegin. Nouns from adjectives change their ending: ein Polizeibeamter, der Polizeibeamte, eine Beamtin.",
 {"head": ["maskulin", "feminin", "Hinweis"], "rows": [["der Arzt", "die Ärztin", "Umlaut"], ["der Architekt", "die Architektin", "-in"], ["der Koch", "die Köchin", "Umlaut"], ["der Verkäufer", "die Verkäuferin", "-in"], ["der Konditor", "die Konditorin", "-in"], ["der Beamte", "die Beamtin", "-e fällt weg"]]},
 ["Ja, ich bin Ärztin.", "Ich bin freiberufliche Modestylistin.", "Du willst Architektin werden?"],
 ["Meine Schwester ist Köchin.", "Er möchte Lehrer werden.", "Sie ist eine sehr gute Anwältin."],
 "No article after sein/werden: Ich bin Lehrer (not: ich bin ein Lehrer). The article only comes with an adjective: Ich bin ein guter Lehrer.",
 [{"q": "der Arzt → die ___", "a": "Ärztin"}, {"q": "der Koch → die ___", "a": "Köchin"}, {"q": "Ich bin ___ Maler. (article or nothing?)", "a": "(nothing)"}])
c.grammar_new("um_zu", "Ziele: um … zu", "Goals: um … zu",
 "um … zu + infinitive says why someone does something (the goal). The infinitive with zu goes to the end: Ich mache ein Praktikum, um Erfahrung zu sammeln. With separable verbs, zu goes inside: um früh aufzustehen. Use um … zu only when the subject is the same in both parts; otherwise use damit: Ich erkläre es, damit du es verstehst. Related patterns with zu: Wie kommst du dazu, Maler zu werden? Wie bist du darauf gekommen, Richter zu werden?",
 {"head": ["Hauptsatz", "um … zu", "Bedeutung"], "rows": [["Ich studiere Musiktherapie,", "um Menschen zu helfen.", "Ziel"], ["Sie macht ein Praktikum,", "um den Beruf kennenzulernen.", "Ziel, trennbares Verb"], ["Was machst du,", "um zu dem Ziel zu kommen?", "Frage nach dem Weg"], ["Wie kommst du dazu,", "Maler zu werden?", "dazu kommen + zu"]]},
 ["Was machst du, um zu dem Ziel zu kommen?", "Wie kommst du denn dazu, Maler zu werden?", "Wie bist du darauf gekommen, Richter zu werden?"],
 ["Ich mache ein Praktikum, um Erfahrung zu sammeln.", "Sie studiert Medizin, um Ärztin zu werden.", "Er spart Geld, um ein Café zu eröffnen."],
 "Same subject → um … zu. Different subject → damit: Ich arbeite viel, damit meine Kinder studieren können.",
 [{"q": "Ich lerne Deutsch, ___ in Deutschland zu arbeiten.", "a": "um"}, {"q": "Sie fährt nach Berlin, um ihre Freunde ___ besuchen.", "a": "zu"}, {"q": "um früh … (aufstehen)", "a": "aufzustehen"}])
c.grammar_lib("inf_zu", ["Wie kommst du denn dazu, Maler zu werden?", "Wie bist du darauf gekommen, Richter zu werden?", "Da muss man sich nicht totarbeiten."],
 new=["Ich habe keine Lust, heute zu arbeiten.", "Es macht Spaß, Kuchen zu backen.", "Sie hat angefangen, Gitarre zu lernen."],
 note="Infinitive with zu after expressions like dazu kommen, darauf kommen, Lust haben, Spaß machen, anfangen. Compare: müssen, können, wollen take the infinitive without zu (sich nicht totarbeiten müssen).",
 title_en="Review: infinitive with zu")
t = c.t
c.write(
 title_de="Was machen Sie beruflich?", title_en="Jobs and careers",
 hook="In Münster, Easy German asks people about their jobs: a retired coffee-machine repairman explains the secret of good coffee, a florist got her job through 'Vitamin B', a police officer works at football matches and summits – and a teenager wants to be a judge so he can play golf.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann sagen, was ich von Beruf bin oder werden will.", "en": "I can say what I do or want to become."},
  {"de": "Ich kann erklären, wie ich zu meinem Beruf gekommen bin.", "en": "I can explain how I got into my job."},
  {"de": "Ich kann Berufe in der maskulinen und femininen Form nennen.", "en": "I can name jobs in masculine and feminine form."},
  {"de": "Ich kann Ziele mit um … zu ausdrücken.", "en": "I can express goals with um … zu."},
  {"de": "Ich verstehe den Ausdruck „Vitamin B“.", "en": "I understand the expression 'Vitamin B'."}],
 toc={"kommunikation": ["nach dem Beruf fragen", "den Berufsweg erklären", "Berufe raten"], "wortschatz": ["Berufe", "Tätigkeiten", "Lebensweg"], "grammatik": ["Berufe mit -in, ohne Artikel", "um … zu", "Infinitiv mit zu"], "aussprache": ["Wortakzent bei Berufen"], "landeskunde": "Ausbildung und Studium in Deutschland", "film": "Jobs and careers"},
 meet_episode={"intro": "One of the very first Easy German episodes: in the city centre of Münster, people of all ages talk about their jobs and their dream jobs.",
  "speakers": [], "format": "Street interviews; fast and spontaneous.",
  "before_watch": ["What do you do for a living?", "How did you get into your job?", "Which job would you never want to do?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where are the interviews filmed?", "options": ["In Münster", "In Berlin", "In Hamburg"], "answer": 0},
   {"q": "Which wish is mentioned by several young people?", "options": ["Medicine / doctor", "Pilot", "Footballer"], "answer": 0},
   {"q": "Which person talks a lot about coffee?", "options": ["A retired coffee-machine repairman", "A police officer", "A florist"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "How long did Person 5 work in the coffee business?", "options": ["35 years", "15 years", "50 years"], "answer": 0, "t": t("35 Jahre")},
   {"q": "How did the florist get her job?", "options": ["Through her stepmother (Vitamin B)", "Through an advert", "Through school"], "answer": 0, "t": t("Stiefmutter")},
   {"q": "What does the musician want to study?", "options": ["Music therapy", "Piano", "Medicine"], "answer": 0, "t": t("Musiktherapie")},
   {"q": "Where does the police officer work?", "options": ["At football matches, demonstrations and big events", "On normal patrol", "In an office"], "answer": 0, "t": t("auf Streife")},
   {"q": "Why does the boy want to be a judge?", "options": ["Relaxed working hours, golf", "High salary", "His father is a judge"], "answer": 0, "t": t("Golf spielen")}]}},
 vocab_map={"title": "Berufe", "groups": [
   {"label": "Beruf", "items": ["von Beruf", "ausüben", "der Chirurg", "der Rentner", "die Branche", "die Aushilfe", "freiberuflich", "der Polizeibeamte", "auf Streife fahren", "der Bau", "die Lebensmittel"]},
   {"label": "Tätigkeiten", "items": ["aufschneiden", "reparieren", "verkosten", "der Siedepunkt", "die Bühne"]},
   {"label": "Lebensweg", "items": ["interessiert sein an", "der Zufall", "Vitamin B", "das Praktikum", "hinarbeiten auf", "anderthalb", "der Zusammenhang"]},
   {"label": "Eigenschaften", "items": ["kreativ", "überfordert", "der Kleidungsstil", "schluderig", "sich totarbeiten"]}]},
 pronunciation={"focus": "Wortakzent bei Berufen", "explanation": "German job titles from Latin or French are often stressed on the last syllable: Archi-TEKT, Kondi-TOR (but: KON-di-tor in the plural Kondi-TO-ren), Poli-ZIST, Stu-DENT, Chi-RURG. Native words are stressed at the start: MA-ler, RENT-ner, RICH-ter. The feminine -in is never stressed: Archi-TEK-tin.",
  "items": [{"de": "Architekt", "note": "ar-chi-TEKT"}, {"de": "Chirurg", "note": "chi-RURG"}, {"de": "Rentner", "note": "RENT-ner"}, {"de": "Konditorin", "note": "kon-di-TO-rin"}],
  "task": "Sagen Sie: „Meine Schwester ist Architektin, mein Bruder ist Chirurg und mein Vater ist Rentner.“"},
 real_life=[{"title": "Beim Kennenlernen", "context": "Auf einer Party. / At a party.", "lines": [
   {"speaker": "Lena", "text": "Und was machst du beruflich?"}, {"speaker": "Tarek", "text": "Ich bin Konditor. Ich mache Torten und Kuchen."},
   {"speaker": "Lena", "text": "Oh, lecker! Wie bist du dazu gekommen?"}, {"speaker": "Tarek", "text": "Durch Zufall. Ich habe ein Praktikum in einer Bäckerei gemacht, und es hat mir Spaß gemacht."},
   {"speaker": "Lena", "text": "Bei mir war es Vitamin B. Meine Tante hat mir die Stelle besorgt."}]},
  {"title": "Bei der Berufsberatung", "context": "Eine Schülerin und ein Berater. / A student and a careers adviser.", "lines": [
   {"speaker": "Berater", "text": "Was möchtest du denn mal werden?"}, {"speaker": "Mia", "text": "Ich bin an Medizin interessiert, vielleicht Ärztin."},
   {"speaker": "Berater", "text": "Dann brauchst du ein gutes Abitur. Was machst du, um dich vorzubereiten?"}, {"speaker": "Mia", "text": "Ich mache im Sommer ein Praktikum im Krankenhaus, um den Alltag kennenzulernen."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Berufe", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Chirurg", "surgeon"], ["der Rentner", "pensioner"], ["die Aushilfe", "temp"], ["das Praktikum", "internship"], ["freiberuflich", "freelance"], ["die Branche", "industry"], ["der Zufall", "chance"], ["die Bühne", "stage"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer macht was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum findet Person 6 Architektin den schönsten Beruf?", "options": ["Weil sie kreativ sein kann", "Weil man viel Geld verdient", "Weil die Arbeitszeiten kurz sind"], "answer": 0, "explain": "„Weil ich kreativ sein kann …“", "t": t("kreativ sein")},
   {"q": "Was ist für guten Kaffee zuerst wichtig?", "options": ["die Wasserqualität", "die Tasse", "der Preis"], "answer": 0, "explain": "„Wichtig ist erst mal die Wasserqualität …“", "t": t("Wasserqualität")},
   {"q": "Was macht ein Lebensmittelingenieur?", "options": ["Er kontrolliert die Qualität von Lebensmitteln.", "Er kocht im Restaurant.", "Er verkauft Lebensmittel."], "answer": 0, "explain": "„… wir kontrollieren Lebensmittel auf die Qualität.“", "t": t("Lebensmittel auf die Qualität")},
   {"q": "Wie ist Person 17 Konditor geworden?", "options": ["durch ein Praktikum", "durch seinen Vater", "durch ein Studium"], "answer": 0, "explain": "„Ich habe ein Praktikum gemacht …“", "t": t("Praktikum gemacht")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Der Architekt sagt, man baut heute kaum noch.", "answer": False, "explain": "„Doch, gerade jetzt.“", "t": t("Doch, gerade jetzt.")},
   {"q": "Die Modestylistin arbeitet bei Filmprojekten und Fotoshootings.", "answer": True, "explain": "„… bei kleinen Filmprojekten …“", "t": t("Filmprojekten")},
   {"q": "Der Polizist fährt jeden Tag normal auf Streife.", "answer": False, "explain": "„Ich fahre nicht normal auf Streife …“", "t": t("nicht normal auf Streife")},
   {"q": "Die Interviewerin rät beim ersten Versuch richtig: Bank.", "answer": True, "explain": "„Ja, erster Versuch.“", "t": t("erster Versuch")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Feminine Berufe", "instruction_de": "Ergänzen Sie die feminine Form.", "instruction_en": "Write the feminine form.", "items": [
   {"q": "der Arzt → die ___", "answers": ["Ärztin"], "explain": "Umlaut + -in."},
   {"q": "der Architekt → die ___", "answers": ["Architektin"], "explain": "+ -in."},
   {"q": "der Koch → die ___", "answers": ["Köchin"], "explain": "Umlaut + -in."},
   {"q": "der Maler → die ___", "answers": ["Malerin"], "explain": "+ -in."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Artikel oder nicht?", "instruction_de": "Ergänzen Sie eine/ein/einen oder lassen Sie die Lücke leer (–).", "instruction_en": "Article or no article (–)?", "items": [
   {"q": "Ich bin ___ Ärztin.", "answers": ["–", "-"], "explain": "sein + Beruf: kein Artikel."},
   {"q": "Sie ist ___ sehr gute Ärztin.", "answers": ["eine"], "explain": "mit Adjektiv: Artikel."},
   {"q": "Er will ___ Richter werden.", "answers": ["–", "-"], "explain": "werden + Beruf: kein Artikel."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "um … zu", "instruction_de": "Ergänzen Sie um oder zu.", "instruction_en": "Fill in um or zu.", "items": [
   {"q": "Was machst du, ___ zu dem Ziel zu kommen?", "answers": ["um"], "explain": "Ziel: um … zu."},
   {"q": "Sie studiert, um Ärztin ___ werden.", "answers": ["zu"], "explain": "zu vor dem Infinitiv."},
   {"q": "Wie kommst du dazu, Maler ___ werden?", "answers": ["zu"], "explain": "dazu kommen, … zu + Infinitiv."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["von Beruf?", "Was", "Sie", "machen"], "answer": "Was machen Sie von Beruf?", "alt": []},
   {"words": ["als Aushilfe", "Ich", "erst", "gearbeitet.", "habe"], "answer": "Ich habe erst als Aushilfe gearbeitet.", "alt": []},
   {"words": ["Architektin", "werden.", "Sie", "will"], "answer": "Sie will Architektin werden.", "alt": []},
   {"words": ["um Erfahrung", "ein Praktikum,", "Ich", "zu sammeln.", "mache"], "answer": "Ich mache ein Praktikum, um Erfahrung zu sammeln.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Vitamin B“", "options": ["Beziehungen, Kontakte", "gesundes Essen", "eine Prüfung"], "answer": 0, "explain": "B = Beziehungen.", "t": t("Vitamin B")},
   {"q": "„Ich bin überfordert.“", "options": ["Das ist mir zu viel.", "Ich bin gelangweilt.", "Ich bin fertig mit der Arbeit."], "answer": 0, "explain": "= zu viel auf einmal.", "t": t("überfordert")},
   {"q": "„schluderig aussehen“", "options": ["unordentlich aussehen", "elegant aussehen", "müde aussehen"], "answer": 0, "explain": "schluderig = nachlässig.", "t": t("schluderig")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Beruf", "instruction_de": "Schreiben Sie 80–100 Wörter: Was sind Sie von Beruf (oder was möchten Sie werden)? Wie sind Sie dazu gekommen? Was gefällt Ihnen daran?", "instruction_en": "Write 80–100 words about your job or dream job.",
   "items": [{"q": "Beruf – Weg – Tätigkeiten – Meinung"}],
   "model": "Ich bin von Beruf Grafikdesignerin und arbeite seit drei Jahren freiberuflich. Dazu bin ich eher durch Zufall gekommen: Nach der Schule habe ich ein Praktikum in einer Werbeagentur gemacht, und die Arbeit hat mir sofort Spaß gemacht. Danach habe ich Design studiert. Heute entwerfe ich Logos, Plakate und Webseiten. Am meisten gefällt mir, dass ich kreativ sein kann und meine Zeit selbst einteilen darf. Manchmal bin ich aber auch überfordert, weil ich viele Projekte gleichzeitig habe. Ich arbeite darauf hin, irgendwann ein eigenes Studio zu eröffnen."}],
 speaking_mission={"goal": "Berufe raten: Eine Person denkt an einen Beruf, die anderen stellen Ja/Nein-Fragen. / Guess the job.",
  "prep": ["Arbeitest du drinnen oder draußen?", "Brauchst du ein Studium?", "Arbeitest du mit Menschen?"],
  "starters": ["Was machen Sie beruflich?", "Wie sind Sie dazu gekommen?", "Darf ich raten?", "Ich arbeite darauf hin, … zu werden.", "Das war Zufall / Vitamin B."],
  "checklist": ["I used von Beruf / werden.", "I used feminine job titles.", "I used um … zu.", "I asked follow-up questions."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "der Arzt → die ___", "a": "Ärztin"}, {"q": "Was bedeutet „Vitamin B“?", "a": "Beziehungen"}, {"q": "Ich bin (–/ein) Lehrer?", "a": "Ich bin Lehrer (ohne Artikel)."},
   {"q": "Was macht ein Konditor?", "a": "Torten und Kuchen"}, {"q": "Was ist ein Praktikum?", "a": "Arbeit zum Lernen, meist kurz"}, {"q": "Sie lernt, ___ die Prüfung zu bestehen.", "a": "um"}, {"q": "Was ist ein Rentner?", "a": "jemand, der nicht mehr arbeitet und Rente bekommt"}],
  "can_do": ["I can talk about jobs.", "I can explain my career path.", "I know feminine job titles.", "I can use um … zu."]},
 sprachmemo={"prompts": ["Was sind Sie von Beruf oder was möchten Sie werden?", "Wie sind Sie zu Ihrem Beruf gekommen?", "Was ist für Sie der schönste Beruf? Warum?", "Welche Rolle spielt Vitamin B in Ihrem Land?"]},
 culture_note={"title": "Ausbildung und Studium in Deutschland", "text": "Many Germans enter working life through a dual vocational training (duale Ausbildung): for about three years they work in a company and go to a vocational school (Berufsschule) at the same time. Painters, pastry chefs (Konditoren), florists and police officers usually train this way. Doctors, architects, lawyers and judges study at university. Internships (Praktika) are very common, both at school and during studies. 'Vitamin B' – B stands for Beziehungen – is the joking name for getting a job through personal contacts."})
