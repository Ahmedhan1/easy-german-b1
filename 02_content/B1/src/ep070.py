"""ep070 – German Swearwords (1) | Easy German 41"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(70, "965wksBvFTY", "German Swearwords (1) | Easy German 41", 396)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Liebe Zuschauer von Easy German, wir sind heute in der Stadt, in Münster. Wir sind heute mit zwei Teams unterwegs, das ist totaler Luxus. Und unser Thema heute sind deutsche Schimpfwörter, und wir gucken mal, wer die witzigsten Schimpfwörter kriegt.", unc("Team names unclear")),
 (I, "Ich glaube, dass die jungen Leute die besten Schimpfwörter haben. Mal sehen, wer gewinnt!"),
 (I, "Guten Tag, können wir Sie mal was fragen? Fluchen Sie manchmal?"), (P(1), "Selten."), (I, "Wir suchen nämlich heute der Deutschen liebstes Schimpfwort."), (P(1), "Scheiße."), (I, "Noch was?"), (P(1), "Scheiße oder Kacke."),
 (P(2), "Ich kenne keins. Ich bin ziemlich höflich.", unc("ASR: 'da kenne ich ke KST du gar keine'")),
 (I, "Habt ihr heute schon geflucht?"), (P(3), "Nee. Ich habe heute einen guten Tag."), (P(4), "Ich würde ja sagen."), (I, "Okay, und was hast du gesagt?"), (P(4), "Scheiße."), (I, "Was ist denn passiert?"), (P(4), "Ich weiß nicht. Ich glaube, ich habe mich über die Mode unterhalten."), (I, "Alles klar. Und was gefällt dir daran nicht?"), (P(4), "Ich finde einfach, dass die Frauen heutzutage immer viel zu billig rumlaufen.", unc("Opinion of the speaker, reproduced as said")),
 (I, "Und wenn dir so ein Nutellabrot, gerade frisch geschmiert, runterfällt, auf den weißen Teppich: Was sagst du dann?"), (P(5), "Dann muss ich mir ein neues schmieren, ne?", unc("ASR: 'dann muss ich sauer machen mir neues schmieren'")), (I, "Das berühmte Wort mit Sch am Anfang. Noch ein anderes, was dir gerade spontan einfällt?"),
 (P(6), "„Verdammt“ sage ich ziemlich oft."), (I, "Ja, „verdammt noch mal“. Ein populäres deutsches Schimpfwort."), (P(7), "„Verflixt noch mal“ ist, glaube ich, sehr deutsch.", unc("ASR: 'ver Dori noch mal'; possibly 'verflixt'")),
 (P(8), "„Mist“ ist eigentlich gut."), (I, "„Mist“, sagt man das oft?"), (P(8), "Sagt man wirklich oft."), (P(9), "Ich sage „Scheiße“ oder „Bullshit“ halt."),
 (P(10), "Ich komme aus Köln, da ist es ein bisschen anders."), (I, "Ja? Was sagt man denn in Köln? Gibt's ein typisch kölsches Wort?"), (P(10), "Genau: „Dreck“.", unc("ASR: 'genau dr dr halt'; Cologne dialect word unclear")), (I, "Was heißt das?"), (P(10), "Scheiße."),
 (I, "Und streitet ihr euch manchmal, ihr beiden?"), (P(11), "Nö. Geschwisterliebe, ne?"), (I, "Echt? Habt ihr nie so, dass ihr euch irgendwie Schimpfwörter an den Kopf haut, weil ihr gerade ganz sauer seid?"), (P(11), "Aus Spaß, halber, ja."), (I, "Was sagt man dann?"),
 (P(11), "„Du Vollhonk“ zum Beispiel. Oder Trottel, Dummkopf.", unc("ASR: 'oh du voll Honk'")),
 (P(12), "Was man so zu seinen Freunden sagt, ne? Also zu meinem Freund sage ich manchmal: „Blöder Mann“, „du Opfer“, „Idiot“."), (I, "Das ist ein gutes Wort. Nennt Ihre Frau Sie manchmal so?"), (P(13), "Nein."),
 (I, "Zu wem sagen Sie das denn?"), (P(13), "Zu Leuten, die ich nicht leiden mag. In einer Situation zum Beispiel im Straßenverkehr: Wenn so ein Autofahrer kommt, und der fährt dich fast um, und du bist auf dem Fahrrad.", unc("ASR: 'straßenvorkehr … der fährt dich um'")), (I, "Gutes Beispiel!"),
 (I, "Stellen Sie sich vor, Sie rennen zum Zug und schaffen den fast noch, und dann fährt er doch genau vor der Nase weg. Dann sagen Sie …?"), (P(14), "Also ich würde „Scheiße“ sagen."), (P(15), "Ich würde auch „verdammte Scheiße“ sagen."),
 (I, "Was sagen Sie denn, wenn so richtig was schiefläuft?"), (P(16), "Aber ich bin kein Deutscher, ich bin Ausländer. Und wenn ich schimpfe, dann schimpfe ich auf Ukrainisch."), (I, "Kein einziges deutsches Wort?"), (P(16), "Nee, das würde ich nicht sagen."),
 (I, "Wir suchen ein populäres Schimpfwort in Deutschland."), (P(17), "Scheiße."), (I, "Danke! Okay, dann können Sie es ja buchstabieren."),
 (I, "Vor zwei Monaten ungefähr haben wir eine Episode gedreht auf dem Flohmarkt. Dort habe ich einen Ausdruck benutzt, als ich über eine Sache gesprochen habe: „What the f…“. Und es kam tatsächlich so, dass viele von euch sich darüber beschwert haben, weil das eine sehr offensive Expression ist im Englischen.", unc("The English swear word is abbreviated here")),
 (I, "Und wir möchten auch deswegen heute diese Episode machen zum Thema Schimpfwörter, weil wir euch zeigen möchten, dass es sehr viel Variation in der Sprache gibt. Und gerade in Deutschland übernimmt man auch gerne Wörter aus dem Englischen, die bei uns aber gar nicht so starke Ausdrücke sind wie im Englischen. Und wir wollen mal gucken, ob wir heute auch ein paar englische Wörter finden in den deutschen Schimpfwörtern."),
 (I, "„Shit“, sagt man das im Deutschen?"), (P(18), "Ja, auf jeden Fall."), (I, "Aber das ist ja Englisch. Wieso sagt man lieber „Shit“ als „Scheiße“?"), (P(18), "Hört sich das nicht ganz so schlimm an?"), (P(19), "„Shit“ klingt süßer als „Scheiße“."), (I, "Süßer?"), (P(19), "Oder irgendwie nicht so schlimm, ne?"),
 (P(20), "Das ist vielleicht die abgedämpfte Version."), (I, "Wieso sagt man im Deutschen englische Schimpfwörter?"), (P(20), "Das hat sich so eingebürgert, quasi. Viel über das Fernsehen, Serien, die man guckt, Internet, YouTube-Videos oder so was."),
 (I, "Und glaubt ihr, das ist im Deutschen oder im Englischen ein stärkerer Ausdruck?"), (P(21), "Ich glaube, im Englischen. Im Englischen ist es normaler, hätte ich gesagt.", unc("Answers overlap")), (P(22), "Ich glaube auch, in Amerika ist das sehr ausgeprägt. Aber ich denke, dass es auch hier sehr stark ist, dafür, dass es eigentlich kein deutsches Wort ist."),
 (I, "Und was sagen die Kollegen am liebsten, wenn was kaputtgeht?"), (P(23), "Ja, das Gleiche. Scheiße, ne?"), (I, "Genau. Danke schön!"),
]
for a in [(0, "(whole video)", "(edited)", "Episode about swear words. Mild and common expressions are kept because they are the topic; very offensive insults (sexual, about parents, wishing death) are omitted and logged. Nothing has been invented.", "high"),
          (45, "was ich sag gerne saupimmelmann Arschloch … woher kommt das", "(omitted)", "Vulgar insult omitted", "high"),
          (62, "Scheiße du kleiner dreckig … du kleiner Bast … ich wünsche mir dass deine Eltern sterben", "(omitted)", "Very offensive insults omitted", "high"),
          (178, "schlatan t fick deine Mutter [ __ ]", "(omitted)", "Very offensive insult omitted", "high"),
          (210, "dann rufe ich du großer Penis oder so das ist das geilste Wort heute", "(omitted)", "Vulgar insult omitted", "high"),
          (250, "ja FT mit an okay was ist ihr lieblingsimwort speak ger Bad", "(omitted)", "Unclear fragment", "low"),
          (267, "what the [ __ ]", "„What the f…“", "English swear word abbreviated", "high"), (309, "[ __ ]", "(omitted)", "Censored word in captions", "high")]:
    c.log(*a)
V = c.vocab
V("Schimpfwort", "Nomen", "swear word, insult", "unser Thema heute sind deutsche Schimpfwörter", "Das ist ein sehr starkes Schimpfwort.", article="das", plural="die Schimpfwörter", group="Sprache", note="schimpfen")
V("fluchen", "Verb", "to swear, to curse", "Fluchen Sie manchmal?", "Er flucht, wenn er Auto fährt.", group="Sprache", forms="flucht – hat geflucht", note="der Fluch")
V("selten", "Adv.", "rarely", "Selten.", "Ich fahre selten mit dem Auto.", group="Häufigkeit")
V("Scheiße!", "Interjektion (vulgär)", "shit!", "Scheiße oder Kacke.", "Scheiße, mein Handy ist kaputt! (vulgär)", level="expression", group="Flüche", note="sehr häufig, aber vulgär")
V("Mist!", "Interjektion (ugs.)", "damn! (mild)", "„Mist“ ist eigentlich gut.", "Mist, ich habe den Schlüssel vergessen!", level="expression", group="Flüche", note="mild, überall akzeptiert")
V("verdammt", "Adj./Interjektion (ugs.)", "damn(ed)", "„Verdammt“ sage ich ziemlich oft.", "Verdammt, der Bus ist weg!", group="Flüche", note="verdammt noch mal!")
V("höflich", "Adj.", "polite", "Ich bin ziemlich höflich.", "Er ist immer sehr höflich.", group="Eigenschaften", note="Gegenteil: unhöflich")
V("Mode", "Nomen", "fashion", "ich habe mich über die Mode unterhalten", "Sie interessiert sich für Mode.", article="die", plural="die Moden", group="Alltag")
V("heutzutage", "Adv.", "nowadays", "dass die Frauen heutzutage immer viel zu billig rumlaufen", "Heutzutage hat jeder ein Handy.", group="Zeit")
V("schmieren", "Verb", "to spread (on bread)", "gerade frisch geschmiert", "Ich schmiere mir ein Brot.", group="Essen", forms="schmiert – hat geschmiert", note="ein Brot schmieren")
V("Teppich", "Nomen", "carpet, rug", "auf den weißen Teppich", "Der Teppich ist ganz neu.", article="der", plural="die Teppiche", group="Wohnen")
V("sich streiten", "Verb, reflexiv", "to argue, to fight", "Und streitet ihr euch manchmal, ihr beiden?", "Meine Geschwister streiten sich oft.", group="Beziehungen", forms="streitet sich – hat sich gestritten", note="der Streit")
V("Geschwisterliebe", "Nomen", "sibling love", "Nö. Geschwisterliebe, ne?", "Geschwisterliebe ist nicht immer einfach.", article="die", plural="(kein Plural)", group="Beziehungen", note="die Geschwister")
V("sauer sein", "Ausdruck (ugs.)", "to be angry", "weil ihr gerade ganz sauer seid", "Bist du sauer auf mich?", level="expression", group="Gefühle", note="sauer auf + Akk.")
V("Trottel", "Nomen (ugs.)", "idiot, fool", "Oder Trottel, Dummkopf.", "Ich Trottel habe das Ticket vergessen!", article="der", plural="die Trottel", group="Flüche", note="mild, oft über sich selbst")
V("Dummkopf", "Nomen (ugs.)", "blockhead, fool", "Oder Trottel, Dummkopf.", "Du Dummkopf! (freundlich gemeint)", article="der", plural="die Dummköpfe", group="Flüche", note="mild")
V("nicht leiden können", "Ausdruck", "can't stand", "Zu Leuten, die ich nicht leiden mag.", "Ich kann ihn nicht leiden.", level="expression", group="Gefühle", note="Standard: nicht leiden können")
V("Straßenverkehr", "Nomen", "road traffic", "im Straßenverkehr", "Im Straßenverkehr muss man aufpassen.", article="der", plural="(kein Plural)", group="Verkehr")
V("umfahren", "Verb, trennbar", "to knock down (with a vehicle)", "und der fährt dich fast um", "Fast hätte mich ein Auto umgefahren.", group="Verkehr", forms="fährt um – hat umgefahren")
V("vor der Nase wegfahren", "Ausdruck", "to leave right in front of you", "und dann fährt er doch genau vor der Nase weg", "Der Bus ist mir vor der Nase weggefahren.", level="expression", group="Verkehr")
V("schieflaufen", "Verb, trennbar (ugs.)", "to go wrong", "wenn so richtig was schiefläuft", "Heute läuft alles schief!", group="Alltag", forms="läuft schief – ist schiefgelaufen")
V("schimpfen", "Verb", "to swear, to scold, to complain", "Und wenn ich schimpfe, dann schimpfe ich auf Ukrainisch.", "Mein Vater schimpft über das Wetter.", group="Sprache", forms="schimpft – hat geschimpft", note="schimpfen über + Akk. / mit + Dat.")
V("buchstabieren", "Verb", "to spell", "Okay, dann können Sie es ja buchstabieren.", "Können Sie Ihren Namen buchstabieren?", group="Sprache", forms="buchstabiert – hat buchstabiert", note="der Buchstabe")
V("sich beschweren über", "Verb, reflexiv + Akk.", "to complain about", "dass viele von euch sich darüber beschwert haben", "Die Gäste beschweren sich über den Lärm.", group="Sprache", forms="beschwert sich – hat sich beschwert", note="die Beschwerde")
V("übernehmen", "Verb", "to adopt, to take over", "Und gerade in Deutschland übernimmt man auch gerne Wörter aus dem Englischen", "Deutsch übernimmt viele Wörter aus dem Englischen.", group="Sprache", forms="übernimmt – hat übernommen")
V("sich anhören", "Verb, reflexiv, trennbar", "to sound", "Hört sich das nicht ganz so schlimm an?", "Das hört sich gut an!", group="Sprache", forms="hört sich an – hat sich angehört")
V("sich einbürgern", "Verb, reflexiv, trennbar", "to become established (custom, word)", "Das hat sich so eingebürgert, quasi.", "Das Wort hat sich im Deutschen eingebürgert.", level="extra", group="Sprache", forms="bürgert sich ein – hat sich eingebürgert", note="auch: eingebürgert werden = Staatsbürger werden")
V("ausgeprägt", "Adj.", "pronounced, strong", "in Amerika ist das sehr ausgeprägt", "Er hat einen ausgeprägten Humor.", group="Sprache")
c.grammar_lib("register", ["Scheiße oder Kacke.", "„Mist“ ist eigentlich gut.", "Oder Trottel, Dummkopf."],
 new=["Mist, ich habe den Bus verpasst! (mild)", "So ein Mist! (mild)", "Verflixt noch mal! (mild, etwas altmodisch)"],
 note="Swear words range from mild (Mist, verflixt, Mensch!) through colloquial (verdammt, Trottel) to vulgar (Scheiße, Kacke) and offensive insults. At work, with strangers and in writing, use only mild expressions. English words like 'shit' often sound weaker to Germans than they do to native English speakers.",
 title_en="Register: mild, colloquial, vulgar")
c.grammar_new("schimpfen_verben", "Verben rund ums Schimpfen", "Verbs about swearing and complaining",
 "fluchen = to use swear words (Er flucht oft). schimpfen = to swear or scold: schimpfen über + Akk. (über das Wetter), schimpfen mit + Dat. (mit den Kindern = to tell off), schimpfen auf + Akk. (on someone, behind their back). sich beschweren über + Akk. = to complain officially. sich streiten mit + Dat. = to argue. sauer sein auf + Akk. = to be angry with. Question words: Worüber? Mit wem? Auf wen?",
 {"head": ["Verb", "Präposition", "Beispiel"], "rows": [["schimpfen", "über + Akk.", "Sie schimpft über den Zug."], ["schimpfen", "mit + Dat.", "Der Vater schimpft mit dem Kind."], ["sich beschweren", "über + Akk.", "Wir beschweren uns über den Lärm."], ["sich streiten", "mit + Dat.", "Ich streite mich mit meinem Bruder."], ["sauer sein", "auf + Akk.", "Bist du sauer auf mich?"]]},
 ["Und wenn ich schimpfe, dann schimpfe ich auf Ukrainisch.", "dass viele von euch sich darüber beschwert haben", "Und streitet ihr euch manchmal, ihr beiden?"],
 ["Die Kunden beschweren sich über die Wartezeit.", "Meine Mutter hat mit mir geschimpft.", "Worüber streitet ihr euch?"],
 "schimpfen auf Ukrainisch = to swear in Ukrainian (language: auf + Sprache). schimpfen auf jemanden = to badmouth someone.",
 [{"q": "Wir beschweren uns ___ den Lärm.", "a": "über"}, {"q": "Der Lehrer schimpft ___ den Schülern.", "a": "mit"}, {"q": "Bist du sauer ___ mich?", "a": "auf"}])
c.grammar_lib("konj2", ["Also ich würde „Scheiße“ sagen.", "Ich würde auch „verdammte Scheiße“ sagen.", "Im Englischen ist es normaler, hätte ich gesagt."],
 new=["In der Situation würde ich „Mist!“ sagen.", "Ich würde nie im Büro fluchen.", "Das hätte ich nicht gedacht."],
 note="Hypothetical reactions: Stell dir vor, … – Dann würde ich … sagen. hätte ich gesagt = I would have said (past).",
 title_en="Review: Was würden Sie sagen?")
t = c.t
c.write(
 title_de="Deutsche Schimpfwörter (1)", title_en="German swear words (1)",
 hook="What do Germans say when a Nutella sandwich falls on the white carpet or the train leaves right in front of them? Two Easy German teams in Münster collect the most popular swear words – and discover why 'shit' sounds 'sweeter' than 'Scheiße' to Germans.",
 study_time_min=130,
 outcomes=[{"de": "Ich verstehe häufige deutsche Flüche und kenne ihr Register.", "en": "I understand common German swear words and their register."},
  {"de": "Ich kann milde Ausdrücke für Ärger benutzen.", "en": "I can use mild expressions of annoyance."},
  {"de": "Ich kann Verben wie schimpfen, sich beschweren, sich streiten verwenden.", "en": "I can use verbs like schimpfen, sich beschweren, sich streiten."},
  {"de": "Ich kann über Anglizismen sprechen.", "en": "I can talk about English loanwords."}],
 toc={"kommunikation": ["Ärger ausdrücken", "über Sprache sprechen", "hypothetische Reaktionen"], "wortschatz": ["Flüche und Register", "Gefühle", "Sprache"], "grammatik": ["Register: mild bis vulgär", "schimpfen über / mit, sich beschweren über", "Was würden Sie sagen?"], "aussprache": ["Ausrufe mit Emotion"], "landeskunde": "Fluchen in Deutschland – was ist erlaubt?", "film": "German Swearwords (1)"},
 meet_episode={"intro": "Two teams in Münster ask people about their favourite swear words. At the end, the host explains why they made this episode: viewers had complained about an English swear word in an earlier video.",
  "speakers": [], "format": "Street interviews; contains vulgar language (very strong insults removed).",
  "before_watch": ["Do you swear? In which language?", "Which German swear words do you know?", "Are English swear words weaker in your language?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which word is mentioned most often?", "options": ["Scheiße", "Mist", "Trottel"], "answer": 0},
   {"q": "Why did Easy German make this episode?", "options": ["Viewers complained about an English swear word", "A viewer asked for it", "For a competition"], "answer": 0},
   {"q": "How do Germans feel about 'shit'?", "options": ["It sounds less bad than 'Scheiße'", "It is the worst word", "Nobody uses it"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "How often does Person 1 swear?", "options": ["Rarely", "Every day", "Never"], "answer": 0, "t": t("Selten.")},
   {"q": "What does Person 5 say when a Nutella sandwich falls?", "options": ["Then I'll make a new one", "Mist!", "Verdammt!"], "answer": 0, "t": t("neues schmieren")},
   {"q": "Where is Person 10 from?", "options": ["Cologne", "Munich", "Hamburg"], "answer": 0, "t": t("Köln")},
   {"q": "In which language does Person 16 swear?", "options": ["Ukrainian", "German", "English"], "answer": 0, "t": t("Ukrainisch")},
   {"q": "Where did the English swear words come from, according to Person 20?", "options": ["TV, series, internet, YouTube", "School", "Holidays"], "answer": 0, "t": t("eingebürgert")}]}},
 vocab_map={"title": "Schimpfwörter", "groups": [
   {"label": "Flüche (Register beachten!)", "items": ["Mist!", "verdammt", "der Trottel", "der Dummkopf", "Scheiße!"]},
   {"label": "Sprache", "items": ["das Schimpfwort", "fluchen", "schimpfen", "buchstabieren", "sich beschweren über", "übernehmen", "sich anhören", "sich einbürgern", "ausgeprägt"]},
   {"label": "Gefühle und Beziehungen", "items": ["höflich", "sich streiten", "die Geschwisterliebe", "sauer sein", "nicht leiden können"]},
   {"label": "Alltagssituationen", "items": ["selten", "die Mode", "heutzutage", "schmieren", "der Teppich", "der Straßenverkehr", "umfahren", "vor der Nase wegfahren", "schieflaufen"]}]},
 pronunciation={"focus": "Ausrufe mit Emotion", "explanation": "Interjections are short and strongly stressed, often with a falling intonation: MIST! So ein MIST! Verdammt noch MAL! The sch in Scheiße is long and hissing [ʃ]; the ei is [aɪ̯]. Mild alternatives like Mensch! or Oh Mann! work in almost every situation.",
  "items": [{"de": "Mist!", "note": "short, falling"}, {"de": "So ein Mist!", "note": "stress on MIST"}, {"de": "Verdammt noch mal!", "note": "stress on MAL"}, {"de": "Oh Mann!", "note": "neutral, always okay"}],
  "task": "Reagieren Sie mild: Der Bus fährt Ihnen vor der Nase weg. – „So ein Mist!“"},
 real_life=[{"title": "Am Bahnsteig", "context": "Zwei Freunde verpassen den Zug. / Two friends miss the train.", "lines": [
   {"speaker": "Jonas", "text": "Lauf! Der Zug fährt gleich!"}, {"speaker": "Ida", "text": "Mist! Er ist uns genau vor der Nase weggefahren."},
   {"speaker": "Jonas", "text": "Verdammt noch mal. Der nächste kommt erst in einer Stunde."}, {"speaker": "Ida", "text": "Ich beschwere mich gleich bei der Bahn – der war zwei Minuten zu früh!"}]},
  {"title": "Im Büro", "context": "Eine Kollegin flucht leise. / A colleague swears quietly.", "lines": [
   {"speaker": "Frau Kim", "text": "Oh Mann, der Drucker ist schon wieder kaputt."}, {"speaker": "Herr Brandt", "text": "Haben Sie gerade geflucht?"},
   {"speaker": "Frau Kim", "text": "Nur ein bisschen! Im Büro sage ich höchstens „Mist“."}, {"speaker": "Herr Brandt", "text": "Ich schimpfe auch jeden Tag über das Gerät."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["fluchen", "to swear"], ["selten", "rarely"], ["höflich", "polite"], ["sich streiten", "to argue"], ["sauer sein", "to be angry"], ["schieflaufen", "to go wrong"], ["buchstabieren", "to spell"], ["sich beschweren", "to complain"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer sagt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum hat Person 3 heute nicht geflucht?", "options": ["Sie hat einen guten Tag.", "Sie flucht nie.", "Sie ist müde."], "answer": 0, "explain": "„Ich habe heute einen guten Tag.“", "t": t("guten Tag")},
   {"q": "Welches Wort sagt Person 6 ziemlich oft?", "options": ["verdammt", "Mist", "Scheiße"], "answer": 0, "explain": "„„Verdammt“ sage ich ziemlich oft.“", "t": t("ziemlich oft")},
   {"q": "Wann schimpft Person 13?", "options": ["im Straßenverkehr, wenn ein Autofahrer sie fast umfährt", "bei der Arbeit", "zu Hause"], "answer": 0, "explain": "„… im Straßenverkehr …“", "t": t("Straßenverkehr")},
   {"q": "Wie findet Person 19 „Shit“ im Vergleich zu „Scheiße“?", "options": ["süßer, nicht so schlimm", "schlimmer", "genauso"], "answer": 0, "explain": "„„Shit“ klingt süßer …“", "t": t("süßer")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Das Team ist heute in Münster.", "answer": True, "explain": "„… in Münster.“", "t": t("in Münster")},
   {"q": "Person 2 kennt viele Schimpfwörter.", "answer": False, "explain": "„Ich kenne keins. Ich bin ziemlich höflich.“", "t": t("ziemlich höflich")},
   {"q": "Die Geschwister (Person 11) streiten sich oft.", "answer": False, "explain": "„Nö. Geschwisterliebe, ne?“", "t": t("Geschwisterliebe")},
   {"q": "Viele Zuschauer haben sich über ein englisches Wort beschwert.", "answer": True, "explain": "„… viele von euch sich darüber beschwert haben …“", "t": t("beschwert")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Präpositionen", "instruction_de": "Ergänzen Sie über, mit oder auf.", "instruction_en": "Fill in über, mit or auf.", "items": [
   {"q": "Viele haben sich ___ das Wort beschwert.", "answers": ["über"], "explain": "sich beschweren über + Akk."},
   {"q": "Streitest du dich oft ___ deinem Bruder?", "answers": ["mit"], "explain": "sich streiten mit + Dat."},
   {"q": "Bist du sauer ___ mich?", "answers": ["auf"], "explain": "sauer sein auf + Akk."},
   {"q": "Er schimpft immer ___ das Wetter.", "answers": ["über"], "explain": "schimpfen über + Akk."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Was würden Sie sagen?", "instruction_de": "Ergänzen Sie würde oder würden.", "instruction_en": "Fill in würde or würden.", "items": [
   {"q": "Ich ___ „Mist“ sagen.", "answers": ["würde"], "explain": "ich würde."},
   {"q": "Was ___ Sie in der Situation sagen?", "answers": ["würden"], "explain": "Sie würden."},
   {"q": "Im Büro ___ ich nie fluchen.", "answers": ["würde"], "explain": "ich würde."}]},
  {"id": "6", "type": "gap", "skill": "Wortschatz", "title_de": "Register", "instruction_de": "Ergänzen Sie mild oder vulgär.", "instruction_en": "Fill in mild or vulgär.", "items": [
   {"q": "„Mist!“ ist ___.", "answers": ["mild"], "explain": "überall akzeptiert."},
   {"q": "„Scheiße!“ ist ___.", "answers": ["vulgär"], "explain": "nicht im Beruf."},
   {"q": "„Oh Mann!“ ist ___.", "answers": ["mild"], "explain": "immer okay."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["manchmal?", "Fluchen", "Sie"], "answer": "Fluchen Sie manchmal?", "alt": []},
   {"words": ["weggefahren.", "Der Zug", "mir", "vor der Nase", "ist"], "answer": "Der Zug ist mir vor der Nase weggefahren.", "alt": []},
   {"words": ["nicht so schlimm an.", "Das", "sich", "hört"], "answer": "Das hört sich nicht so schlimm an.", "alt": []},
   {"words": ["über den Lärm.", "Wir", "uns", "beschweren"], "answer": "Wir beschweren uns über den Lärm.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Das hat sich so eingebürgert.“", "options": ["Das ist normal geworden.", "Das ist verboten.", "Das ist neu."], "answer": 0, "explain": "sich einbürgern = üblich werden.", "t": t("eingebürgert")},
   {"q": "„die abgedämpfte Version“", "options": ["die schwächere Version", "die lautere Version", "die englische Version"], "answer": 0, "explain": "abgedämpft = weniger stark.", "t": t("abgedämpfte")},
   {"q": "„wenn so richtig was schiefläuft“", "options": ["wenn etwas wirklich nicht klappt", "wenn man läuft", "wenn es regnet"], "answer": 0, "explain": "schieflaufen = misslingen.", "t": t("schiefläuft")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Fluchen in meiner Sprache", "instruction_de": "Schreiben Sie 80–100 Wörter: Fluchen Sie? In welcher Sprache? Welche milden Ausdrücke gibt es in Ihrer Sprache? Sind englische Flüche in Ihrem Land normal?", "instruction_en": "Write 80–100 words about swearing in your language.",
   "items": [{"q": "ich – meine Sprache – Englisch – Register"}],
   "model": "Ich fluche eher selten, und wenn, dann meistens in meiner Muttersprache Spanisch. Auf Deutsch sage ich höchstens „Mist“ oder „Oh Mann“, zum Beispiel wenn mir der Bus vor der Nase wegfährt. In Spanien gibt es sehr viele Schimpfwörter, und man hört sie überall – auch im Fernsehen. Englische Flüche haben sich bei uns auch eingebürgert, vor allem bei jungen Leuten, weil sie viele Serien auf Englisch gucken. Für uns hört sich „shit“ nicht so schlimm an. Im Büro würde ich aber nie fluchen – das finde ich unhöflich."}],
 speaking_mission={"goal": "Rollenspiel: Was sagen Sie in diesen Situationen? Benutzen Sie milde Ausdrücke. / Role-play reactions.",
  "prep": ["Der Bus fährt Ihnen vor der Nase weg.", "Ihr Brot fällt auf den Teppich.", "Ihr Computer stürzt ab."],
  "starters": ["So ein Mist!", "Oh Mann!", "Verflixt noch mal!", "In der Situation würde ich … sagen.", "Ich würde mich beschweren."],
  "checklist": ["I used only mild expressions.", "I used würde + infinitive.", "I used one verb with a preposition (sich beschweren über).", "I reacted with emotion."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Ein milder Fluch?", "a": "Mist! / Oh Mann!"}, {"q": "sich beschweren ___ + Akk.", "a": "über"}, {"q": "Bist du sauer ___ mich?", "a": "auf"},
   {"q": "Was bedeutet „selten“?", "a": "nicht oft"}, {"q": "Partizip von „sich streiten“?", "a": "gestritten"}, {"q": "Was bedeutet „schieflaufen“?", "a": "nicht klappen"}],
  "can_do": ["I understand common swear words and their register.", "I can react mildly.", "I can use schimpfen/beschweren/streiten.", "I can talk about English loanwords."]},
 sprachmemo={"prompts": ["Fluchen Sie? Wann und in welcher Sprache?", "Was sagen Sie, wenn Ihnen der Bus vor der Nase wegfährt?", "Worüber haben Sie sich zuletzt beschwert?", "Welche englischen Wörter benutzt man in Ihrer Sprache?"]},
 culture_note={"title": "Fluchen in Deutschland – was ist erlaubt?", "text": "Germans swear mostly with words about dirt and excrement (Scheiße, Mist, Kacke), not so much with religious words – although 'verdammt' (damned) and the older 'Herrgott!' exist too. 'Scheiße' is very common in everyday speech but still vulgar: at work, with strangers or in writing, mild forms such as 'Mist', 'Mensch!' or 'Oh Mann!' are safer. Insulting someone directly (Beleidigung) can even be a criminal offence in Germany, for example insulting a police officer. English swear words have become popular through films and the internet, and many Germans feel – as in this video – that they sound less strong than in English."})
