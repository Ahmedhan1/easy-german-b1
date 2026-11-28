"""ep045 – German Bicycle Vocab | Super Easy German (139)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(45, "rpT7dVgK9oQ", "German Bicycle Vocab | Super Easy German (139)", 343,
            ads=[(308, 328, "wenn ihr jetzt noch mehr vokabeln lernen wollt … app seedlang … aussprache")])
IS, V_ = "Isabelle", "Vater"
c.U = [
 (IS, "Hallo Leute! Heute zeigen wir euch einige Vokabeln rund um das Radfahren und die Fahrradreparatur, denn wir machen mein Fahrrad fit für den Sommer, und dazu haben wir uns einen Experten dazugeholt. Los geht's!"),
 (IS, "Und dieser Experte, von dem ich gerade gesprochen habe, ist mein Vater."), (V_, "Hallo, ich bin der Fahrradexperte."),
 (IS, "Wir sind hier in der Garage meines Vaters, in den heiligen Hallen, wo er an seinem Motorrad schraubt, an Autos, an Fahrrädern, an so ziemlich allem. Und er wird mir heute dabei helfen, mein Fahrrad fit für den Sommer zu machen. Los geht's!"),
 (IS, "Und falls ihr euch wundert, wie wir während der Coronapandemie so ein Video drehen: alles auf Distanz."),
 (V_, "Ja, hier ist meine Werkzeugbox. In dieser Werkzeugbox sind die Werkzeuge, um dieses Fahrrad zu reparieren. Da haben wir alles, um die entsprechenden Reparaturen durchzuführen."),
 (IS, "Am Fahrrad haben wir die Reflektoren, den Vorderreifen, das Vorderlicht, das Körbchen, die Klingel, die Handbremse, die Gangschaltung, den Rahmen, die Pedale, den Sattel, den Gepäckträger, das Hinterrad und das Rücklicht."),
 (V_, "Ja, ich zeige euch jetzt die Werkzeuge, mit denen wir das Fahrrad überprüfen. Mit dieser Zange werden wir die Bremsen einstellen. Mit diesem Schlüssel werden wir die Pedale festziehen. Das ist ganz wichtig, die können nämlich auch abfallen, die Pedale."),
 (V_, "Mit diesem Schlüssel werden wir das Vorderrad festziehen und das Hinterrad lösen, um die Kette nachspannen zu können. Mit diesem uralten Schlüssel kann man den Sattel verstellen."), (IS, "Und was ist das?"),
 (V_, "Ah, das ist, glaube ich, die Luftpumpe, um die Reifen aufzupumpen. Ja, da bin ich mir jetzt ganz sicher.", unc("ASR: 'um die reifen aufzupassen'")),
 (V_, "Überprüf mal die Speichen. Nicht kaputtbrechen! Nicht so fest, nur leicht drücken.", unc("ASR: 'ja ich sie überprüft mal die speicher nicht kaputt brechen'")),
 (V_, "Isabelle, jetzt stellen wir die Bremse ein. Das Werkzeug hast du ja schon. Du musst aufpassen, dass da gleich nichts abbricht. Gefühlvoll! Ja, so ist gut. Noch mal nachstellen, noch etwas nachstellen. Ja, so ist okay. So können wir es lassen.", unc("Instructions partly unclear in the captions")),
 (V_, "So, Isabelle, jetzt stellen wir mit dem 15er-Schlüssel die Pedale nach, beziehungsweise wir schrauben sie fest. Die müssen ganz fest sein. Das ist mir früher schon mal passiert, dass die Pedale beim Fahren abgefallen sind. Das ist ganz saugefährlich.", unc("ASR: 'dass die pedalen ab verhalten gefahren'")),
 (V_, "Ja, jetzt sind wir dabei, die Kette nachzustellen. Die ist nämlich ziemlich wacklig, die Kette. Isabelle hat die Schrauben schon gelöst. Jetzt ziehen wir das Rad nach hinten, und jetzt, ja, so ist gut. So sieht's gut aus. Jetzt kannst du die Schrauben wieder festdrehen, Isabelle. Ja, sehr gut. Nicht zu fest, aber handfest. Ja, das sieht gut aus. So lassen wir das."),
 (IS, "Isabelle hat sich jetzt die Zange genommen, die „Engländer“ genannt wird. Diese Zange wird in Deutschland tatsächlich „Engländer“ genannt. Ich weiß nicht, warum. Und mit diesem Engländer stellt Isabelle jetzt den Sattel ein. Er sollte etwas höher eingestellt werden.", unc("ASR: 'sowieso welt hat sich jetzt die zange genommen'")),
 (V_, "Erst die Schraube lösen. Das ist schon gut. Jetzt den Sattel etwas hochziehen, und jetzt die Schraube wieder mit dem Engländer festziehen.", unc("ASR: 'der jurist die schraube das ist schon gut erzählt'")),
 (V_, "Jetzt wollen wir noch den Luftdruck korrigieren. Die Reifen sehen ziemlich platt aus. Jetzt pumpst du mal die Reifen auf, vorn und hinten.", unc("ASR: 'ziemlich glatt aus dieser welt dann kommt mal das fahrrad auf die reifen'")),
 (V_, "Das wirst du wohl schaffen. Okay, dann komme ich in einer halben Stunde wieder, dann bist du fertig.", unc("Part of this utterance is unclear")),
 (IS, "Ich habe alles schon fertig gemacht!", unc("End of the repair partly unclear in the captions")),
 (IS, "So, das war's: Mein Fahrrad ist repariert und fit für den Sommer. Bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Super Easy German vocabulary episode filmed in a garage. Weak captions in the practical part; unclear instructions are marked, nothing invented.", "medium"),
          (0, "einige kabel", "einige Vokabeln", "ASR", "high"), (24, "ich bin die der fahrradexperte", "ich bin der Fahrradexperte", "ASR", "high"),
          (79, "das vorder licht das körbchen", "das Vorderlicht, das Körbchen", "ASR", "high"), (136, "kette nachspannen", "die Kette nachspannen", "Kept", "high"),
          (187, "der schüssel", "Schlüssel", "ASR", "high"), (195, "saugefährlich", "saugefährlich", "Kept: colloquial intensifier (very dangerous)", "high"),
          (277, "glaubt wir sind fertig wir machen zwei jahren keine sorge sie das kriegen wir schon hin wohl erstmal 24", "(omitted)", "Unclear fragments omitted", "low")]:
    c.log(*a)
V = c.vocab
V("Fahrrad", "Nomen", "bicycle", "denn wir machen mein Fahrrad fit für den Sommer", "Ich fahre jeden Tag mit dem Fahrrad.", article="das", plural="die Fahrräder", group="Fahrrad", note="ugs.: das Rad")
V("Reparatur", "Nomen", "repair", "die Fahrradreparatur", "Die Reparatur kostet 50 Euro.", article="die", plural="die Reparaturen", group="Werkstatt", note="reparieren")
V("Werkzeug", "Nomen", "tool(s)", "In dieser Werkzeugbox sind die Werkzeuge", "Hast du das richtige Werkzeug?", article="das", plural="die Werkzeuge", group="Werkstatt")
V("durchführen", "Verb, trennbar", "to carry out", "um die entsprechenden Reparaturen durchzuführen", "Wir führen eine Umfrage durch.", group="Werkstatt", forms="führt durch – hat durchgeführt")
V("Reifen", "Nomen", "tyre", "den Vorderreifen", "Mein Reifen ist platt.", article="der", plural="die Reifen", group="Fahrrad", colloc="einen Platten haben = to have a flat tyre")
V("Licht", "Nomen", "light", "das Vorderlicht", "Ohne Licht darf man nachts nicht fahren.", article="das", plural="die Lichter", group="Fahrrad", note="das Rücklicht = rear light")
V("Klingel", "Nomen", "bell", "die Klingel", "Die Klingel ist kaputt.", article="die", plural="die Klingeln", group="Fahrrad", note="klingeln")
V("Bremse", "Nomen", "brake", "die Handbremse", "Die Bremsen müssen gut funktionieren.", article="die", plural="die Bremsen", group="Fahrrad", note="bremsen = to brake")
V("Gangschaltung", "Nomen", "gears", "die Gangschaltung", "Mein Rad hat eine Gangschaltung mit 21 Gängen.", article="die", plural="die Gangschaltungen", level="extra", group="Fahrrad")
V("Rahmen", "Nomen", "frame", "den Rahmen", "Der Rahmen ist aus Aluminium.", article="der", plural="die Rahmen", group="Fahrrad")
V("Sattel", "Nomen", "saddle", "den Sattel", "Der Sattel ist zu niedrig.", article="der", plural="die Sättel", group="Fahrrad")
V("Gepäckträger", "Nomen", "luggage rack, carrier", "den Gepäckträger", "Ich transportiere meine Tasche auf dem Gepäckträger.", article="der", plural="die Gepäckträger", group="Fahrrad")
V("überprüfen", "Verb", "to check", "mit denen wir das Fahrrad überprüfen", "Überprüf bitte die Bremsen.", group="Werkstatt", forms="überprüft – hat überprüft", note="Recycled from chapter 23")
V("Zange", "Nomen", "pliers", "Mit dieser Zange werden wir die Bremsen einstellen.", "Gib mir mal die Zange.", article="die", plural="die Zangen", group="Werkstatt")
V("einstellen", "Verb, trennbar", "to adjust, to set", "Mit dieser Zange werden wir die Bremsen einstellen.", "Kannst du den Sattel höher einstellen?", group="Werkstatt", forms="stellt ein – hat eingestellt", note="also: to hire (chapter 40)")
V("Schlüssel", "Nomen", "spanner, wrench; key", "Mit diesem Schlüssel werden wir die Pedale festziehen.", "Ich brauche einen 15er-Schlüssel.", article="der", plural="die Schlüssel", group="Werkstatt", note="also: key (Hausschlüssel)")
V("festziehen", "Verb, trennbar", "to tighten", "werden wir die Pedale festziehen", "Zieh die Schraube gut fest!", group="Werkstatt", forms="zieht fest – hat festgezogen")
V("abfallen", "Verb, trennbar", "to fall off", "die können nämlich auch abfallen, die Pedale", "Der Knopf ist abgefallen.", group="Werkstatt", forms="fällt ab – ist abgefallen", note="ab- = weg (chapter 44)")
V("lösen", "Verb", "to loosen; to solve", "und das Hinterrad lösen", "Löse zuerst die Schraube.", group="Werkstatt", forms="löst – hat gelöst", note="also: ein Problem lösen")
V("Kette", "Nomen", "chain", "um die Kette nachspannen zu können", "Die Kette ist herausgesprungen.", article="die", plural="die Ketten", group="Fahrrad")
V("verstellen", "Verb", "to adjust", "kann man den Sattel verstellen", "Man kann die Höhe verstellen.", group="Werkstatt", forms="verstellt – hat verstellt")
V("aufpumpen", "Verb, trennbar", "to pump up, to inflate", "um die Reifen aufzupumpen", "Ich muss die Reifen aufpumpen.", group="Werkstatt", forms="pumpt auf – hat aufgepumpt", note="die Luftpumpe")
V("aufpassen", "Verb, trennbar", "to be careful", "Du musst aufpassen", "Pass auf, die Straße ist glatt!", group="Werkstatt", forms="passt auf – hat aufgepasst", note="Recycled from chapter 23")
V("gefährlich", "Adj.", "dangerous", "Das ist ganz saugefährlich.", "Radfahren ohne Licht ist gefährlich.", group="Verkehr", note="die Gefahr")
V("wacklig", "Adj.", "wobbly, loose", "Die ist nämlich ziemlich wacklig, die Kette.", "Der Tisch ist wacklig.", group="Werkstatt")
V("Schraube", "Nomen", "screw, bolt", "Isabelle hat die Schrauben schon gelöst.", "Eine Schraube fehlt.", article="die", plural="die Schrauben", group="Werkstatt", note="schrauben = to screw")
V("Luftdruck", "Nomen", "air pressure", "Jetzt wollen wir noch den Luftdruck korrigieren.", "Der Luftdruck in den Reifen ist zu niedrig.", article="der", plural="(kein Plural)", group="Fahrrad")
V("platt", "Adj.", "flat", "Die Reifen sehen ziemlich platt aus.", "Mein Hinterrad ist platt.", group="Fahrrad", note="ugs. einen Platten haben")
c.grammar_new("werkzeug_mit_dem", "Mit diesem Werkzeug …: Instrument mit mit + Dativ, um … zu", "Saying what a tool is for: mit + dative, um … zu, Relativsatz mit Präposition",
 "To say what something is used for, German typically uses: Mit diesem Schlüssel + verb (Mit diesem Schlüssel werden wir die Pedale festziehen.), um … zu + infinitive (die Luftpumpe, um die Reifen aufzupumpen) or a relative clause with a preposition (die Werkzeuge, mit denen wir das Fahrrad überprüfen). dieser/diese/dieses + Dativ after mit: mit diesem Schlüssel, mit dieser Zange.",
 {"head": ["Struktur", "Beispiel"], "rows": [["Mit + Dativ, Verb an Position 2", "Mit dieser Zange stellen wir die Bremsen ein."], ["…, um … zu + Infinitiv", "eine Luftpumpe, um die Reifen aufzupumpen"], ["Relativsatz mit mit", "die Werkzeuge, mit denen wir das Fahrrad überprüfen"], ["zum + nominalisierter Infinitiv", "ein Schlüssel zum Festziehen"]]},
 ["Mit dieser Zange werden wir die Bremsen einstellen.", "das ist, glaube ich, die Luftpumpe, um die Reifen aufzupumpen", "mit denen wir das Fahrrad überprüfen"],
 ["Mit diesem Werkzeug repariere ich mein Fahrrad.", "Ich brauche eine Pumpe, um den Reifen aufzupumpen.", "Das ist der Schlüssel, mit dem man den Sattel verstellt."],
 "After mit always dative: mit dieser Zange (die → dieser), mit diesem Schlüssel (der → diesem). With separable verbs in um … zu: aufzupumpen, festzuziehen.",
 [{"q": "Mit ___ Zange stelle ich die Bremse ein. (diese)", "a": "dieser"}, {"q": "Ich brauche Werkzeug, ___ das Rad zu reparieren.", "a": "um"}, {"q": "die Werkzeuge, mit ___ wir arbeiten", "a": "denen"}])
c.grammar_lib("futur1", ["Mit dieser Zange werden wir die Bremsen einstellen.", "Mit diesem Schlüssel werden wir die Pedale festziehen.", "Und er wird mir heute dabei helfen, mein Fahrrad fit für den Sommer zu machen."],
 new=["Wir werden zuerst die Reifen aufpumpen.", "Danach werden wir die Kette nachspannen.", "Mein Vater wird mir helfen."],
 note="Here Futur I announces the next steps of a plan or a demonstration: Jetzt werden wir … – typical in instructions and presentations.", title_en="Review: Futur I to announce steps")
c.grammar_lib("passiv", ["Diese Zange wird in Deutschland tatsächlich „Engländer“ genannt.", "Er sollte etwas höher eingestellt werden.", "Isabelle hat sich jetzt die Zange genommen, die „Engländer“ genannt wird."],
 new=["Das Fahrrad wird repariert.", "Die Bremsen müssen eingestellt werden.", "Der Sattel sollte höher eingestellt werden."],
 note="Names: X wird … genannt (X is called …). Instructions: Der Sattel sollte eingestellt werden (modal + passive infinitive).", title_en="Review: passive – wird genannt, sollte eingestellt werden")
t = c.t
c.write(
 title_de="Fahrrad fit für den Sommer", title_en="Bicycle vocabulary and repairs",
 hook="In her father's garage, Isabelle gets her bike ready for summer: the 'bike expert' shows his tool box, they adjust the brakes, tighten the pedals, tension the chain, raise the saddle and pump up the tyres – and you learn why Germans call an adjustable spanner 'Engländer'.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann die Teile eines Fahrrads benennen.", "en": "I can name the parts of a bicycle."},
  {"de": "Ich kann einfache Reparaturen beschreiben.", "en": "I can describe simple repairs."},
  {"de": "Ich kann sagen, wofür man ein Werkzeug benutzt.", "en": "I can say what a tool is used for."},
  {"de": "Ich kann Arbeitsschritte im Futur I ankündigen.", "en": "I can announce steps with Futur I."},
  {"de": "Ich kann Anweisungen verstehen und geben.", "en": "I can understand and give instructions."}],
 toc={"kommunikation": ["Anweisungen geben", "ein Problem beschreiben", "um Hilfe bitten"], "wortschatz": ["Fahrradteile", "Werkzeug", "Reparieren"], "grammatik": ["Mit diesem Schlüssel …; um … zu", "Futur I: Jetzt werden wir …", "Passiv: wird genannt, sollte eingestellt werden"], "aussprache": ["Komposita: Vorderrad, Gepäckträger, Luftpumpe"], "landeskunde": "Fahrradland Deutschland", "film": "German Bicycle Vocab"},
 meet_episode={"intro": "Isabelle and her father, a passionate hobby mechanic, check and repair her bicycle in his garage. First they name all the parts of the bike and the tools, then they carry out the repairs step by step.",
  "speakers": ["Isabelle", "Vater"], "format": "Practical demonstration in a garage (filmed at a distance during the pandemic); weak captions in parts.",
  "before_watch": ["Do you ride a bike? How often?", "Which parts of a bike do you know in German?", "Can you repair a flat tyre?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Who helps Isabelle?", "options": ["Her father", "A bike shop", "Janusch"], "answer": 0},
   {"q": "Where are they?", "options": ["In her father's garage", "In a bike shop", "In a park"], "answer": 0},
   {"q": "What is the goal?", "options": ["To get the bike ready for summer", "To sell the bike", "To build a new bike"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What do they use the pliers for?", "options": ["To adjust the brakes", "To pump up the tyres", "To clean the chain"], "answer": 0, "t": t("die Bremsen einstellen")},
   {"q": "Why must the pedals be tight?", "options": ["They can fall off.", "They make noise.", "They get dirty."], "answer": 0, "t": t("die können nämlich auch abfallen")},
   {"q": "What happened to the father earlier?", "options": ["His pedals fell off while riding.", "He had an accident with a car.", "He lost his tools."], "answer": 0, "t": t("abgefallen sind")},
   {"q": "What is the adjustable spanner called in Germany?", "options": ["Engländer", "Franzose", "Amerikaner"], "answer": 0, "t": t("„Engländer“ genannt")},
   {"q": "What is wrong with the tyres?", "options": ["They look flat.", "They are too big.", "They are new."], "answer": 0, "t": t("ziemlich platt")}]}},
 vocab_map={"title": "Das Fahrrad", "groups": [
   {"label": "Fahrradteile", "items": ["der Reifen", "das Licht", "die Klingel", "die Bremse", "die Gangschaltung", "der Rahmen", "der Sattel", "der Gepäckträger", "die Kette"]},
   {"label": "Werkzeug", "items": ["das Werkzeug", "die Zange", "der Schlüssel", "die Schraube", "der Luftdruck"]},
   {"label": "Reparieren", "items": ["die Reparatur", "durchführen", "überprüfen", "einstellen", "festziehen", "lösen", "verstellen", "aufpumpen"]},
   {"label": "Probleme", "items": ["abfallen", "wacklig", "platt", "gefährlich", "aufpassen"]}]},
 pronunciation={"focus": "Komposita am Fahrrad", "explanation": "Bike vocabulary is full of compounds. Stress the first part, and the last part gives the article: das VORderrad (das Rad), der GEpäckträger (der Träger), die LUFTpumpe (die Pumpe), das RÜCKlicht (das Licht), die GANGschaltung (die Schaltung).",
  "items": [{"de": "das Vorderrad / das Hinterrad", "note": "VOR-der-rad / HIN-ter-rad"}, {"de": "der Gepäckträger", "note": "ge-PÄCK-trä-ger"}, {"de": "die Luftpumpe", "note": "LUFT-pum-pe"}, {"de": "die Gangschaltung", "note": "GANG-schal-tung"}],
  "task": "Zeigen Sie auf ein Fahrrad (oder ein Foto) und nennen Sie zehn Teile mit Artikel."},
 real_life=[{"title": "In der Fahrradwerkstatt", "context": "Ein Kunde bringt sein Rad. / A customer brings his bike.", "lines": [
   {"speaker": "Mechanikerin", "text": "Guten Tag! Was ist das Problem?"}, {"speaker": "Kunde", "text": "Die Bremsen sind zu schwach, und die Kette ist wacklig."},
   {"speaker": "Mechanikerin", "text": "Okay, wir werden die Bremsen einstellen und die Kette nachspannen. Soll ich auch das Licht überprüfen?"}, {"speaker": "Kunde", "text": "Ja, bitte. Das Rücklicht funktioniert manchmal nicht."},
   {"speaker": "Mechanikerin", "text": "Gut. Sie können das Rad morgen um zehn abholen."}]},
  {"title": "Unterwegs", "context": "Zwei Freundinnen auf einer Radtour. / A bike tour.", "lines": [
   {"speaker": "Lea", "text": "Oh nein, mein Hinterreifen ist platt!"}, {"speaker": "Sina", "text": "Kein Problem, ich habe eine Luftpumpe dabei."},
   {"speaker": "Lea", "text": "Super! Und hast du auch Werkzeug, um den Sattel höher einzustellen?"}, {"speaker": "Sina", "text": "Klar, mit diesem Schlüssel geht das ganz einfach."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Fahrradteile", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Reifen", "tyre"], ["die Bremse", "brake"], ["der Sattel", "saddle"], ["die Klingel", "bell"], ["die Kette", "chain"], ["der Rahmen", "frame"], ["der Gepäckträger", "luggage rack"], ["die Zange", "pliers"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "In der Garage", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Woran schraubt der Vater sonst?", "options": ["an Motorrad, Autos, Fahrrädern", "nur an Computern", "an Booten"], "answer": 0, "explain": "„… wo er an seinem Motorrad schraubt, an Autos, an Fahrrädern …“", "t": t("an seinem Motorrad schraubt")},
   {"q": "Wofür ist die Luftpumpe?", "options": ["um die Reifen aufzupumpen", "um die Kette zu ölen", "um zu bremsen"], "answer": 0, "explain": "„… um die Reifen aufzupumpen.“", "t": t("um die Reifen aufzupumpen")},
   {"q": "Wie fest sollen die Schrauben an der Kette sein?", "options": ["nicht zu fest, aber handfest", "so fest wie möglich", "locker"], "answer": 0, "explain": "„Nicht zu fest, aber handfest.“", "t": t("handfest")},
   {"q": "Wie soll der Sattel eingestellt werden?", "options": ["etwas höher", "etwas tiefer", "schräg"], "answer": 0, "explain": "„Er sollte etwas höher eingestellt werden.“", "t": t("etwas höher eingestellt")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Das Video wurde während der Coronapandemie gedreht.", "answer": True, "explain": "„… während der Coronapandemie … alles auf Distanz.“", "t": t("Coronapandemie")},
   {"q": "Die Kette ist zu fest.", "answer": False, "explain": "Sie ist ziemlich wacklig.", "t": t("ziemlich wacklig")},
   {"q": "Isabelle weiß, warum die Zange „Engländer“ heißt.", "answer": False, "explain": "„Ich weiß nicht, warum.“", "t": t("Ich weiß nicht, warum.")},
   {"q": "Mit einem Schlüssel kann man den Sattel verstellen.", "answer": True, "explain": "„Mit diesem uralten Schlüssel kann man den Sattel verstellen.“", "t": t("den Sattel verstellen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wofür ist das?", "instruction_de": "Ergänzen Sie dieser, diesem, um oder denen.", "instruction_en": "Fill in.", "items": [
   {"q": "Mit ___ Zange stellen wir die Bremsen ein.", "answers": ["dieser"], "explain": "die Zange → mit dieser."},
   {"q": "Mit ___ Schlüssel ziehen wir die Pedale fest.", "answers": ["diesem"], "explain": "der Schlüssel → mit diesem."},
   {"q": "Ich brauche eine Pumpe, ___ die Reifen aufzupumpen.", "answers": ["um"], "explain": "um … zu."},
   {"q": "Das sind die Werkzeuge, mit ___ wir arbeiten.", "answers": ["denen"], "explain": "Dativ Plural."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Futur I", "instruction_de": "Ergänzen Sie werde, wirst, wird oder werden.", "instruction_en": "Fill in.", "items": [
   {"q": "Jetzt ___ wir die Bremsen einstellen.", "answers": ["werden"], "explain": "wir werden."},
   {"q": "Mein Vater ___ mir helfen.", "answers": ["wird"], "explain": "er wird."},
   {"q": "Das ___ du wohl schaffen.", "answers": ["wirst"], "explain": "du wirst."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Passiv", "instruction_de": "Ergänzen Sie wird, genannt oder werden.", "instruction_en": "Fill in.", "items": [
   {"q": "Diese Zange ___ „Engländer“ genannt.", "answers": ["wird"], "explain": "Passiv Präsens."},
   {"q": "Diese Zange wird „Engländer“ ___.", "answers": ["genannt"], "explain": "Partizip von nennen."},
   {"q": "Der Sattel sollte höher eingestellt ___.", "answers": ["werden"], "explain": "Modalverb + Partizip + werden."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["fest.", "Wir", "die Pedale", "ziehen"], "answer": "Wir ziehen die Pedale fest.", "alt": []},
   {"words": ["werden wir", "Mit dieser Zange", "einstellen.", "die Bremsen"], "answer": "Mit dieser Zange werden wir die Bremsen einstellen.", "alt": []},
   {"words": ["auf.", "Ich", "die Reifen", "pumpe"], "answer": "Ich pumpe die Reifen auf.", "alt": []},
   {"words": ["platt.", "Die Reifen", "ziemlich", "sind"], "answer": "Die Reifen sind ziemlich platt.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was passt?", "instruction_de": "Wählen Sie das passende Wort.", "instruction_en": "Choose the right word.", "items": [
   {"q": "Damit warnt man andere Radfahrer:", "options": ["die Klingel", "die Kette", "der Sattel"], "answer": 0, "explain": "klingeln = warnen.", "t": t("die Klingel")},
   {"q": "Darauf sitzt man:", "options": ["der Sattel", "der Rahmen", "der Reifen"], "answer": 0, "explain": "Sattel = seat.", "t": t("den Sattel")},
   {"q": "„Das ist ganz saugefährlich.“", "options": ["sehr gefährlich", "ein bisschen gefährlich", "nicht gefährlich"], "answer": 0, "explain": "sau- (ugs.) = sehr.", "t": t("saugefährlich")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Eine Anleitung", "instruction_de": "Schreiben Sie eine kurze Anleitung (80–100 Wörter): Wie macht man ein Fahrrad fit für den Sommer? Benutzen Sie „mit diesem/dieser …“, „um … zu“ und zuerst/dann/danach.", "instruction_en": "Write short instructions: how to get a bike ready for summer.",
   "items": [{"q": "Werkzeug – Bremsen – Pedale – Kette – Sattel – Reifen"}],
   "model": "So machen Sie Ihr Fahrrad fit für den Sommer: Zuerst überprüfen Sie die Bremsen. Mit einer Zange können Sie sie einstellen, wenn sie zu schwach sind. Dann ziehen Sie mit einem 15er-Schlüssel die Pedale fest, denn lockere Pedale sind gefährlich. Danach kontrollieren Sie die Kette: Wenn sie wacklig ist, lösen Sie die Schrauben am Hinterrad und spannen die Kette nach. Stellen Sie auch den Sattel auf die richtige Höhe ein. Zum Schluss brauchen Sie eine Luftpumpe, um die Reifen aufzupumpen. Gute Fahrt!"}],
 speaking_mission={"goal": "Erklären Sie einer Partnerin / einem Partner Ihr Fahrrad oder eine kleine Reparatur. / Explain your bike or a repair.",
  "prep": ["Nennen Sie zehn Teile des Fahrrads.", "Beschreiben Sie ein Problem (platter Reifen, lockere Kette …).", "Erklären Sie in drei Schritten, was man macht."],
  "starters": ["Das ist mein Fahrrad. Hier ist …", "Das Problem ist: …", "Zuerst …, dann …, danach …", "Mit diesem Werkzeug kann man …", "Man braucht …, um … zu …"],
  "checklist": ["I named ten parts with the article.", "I used mit + dative.", "I used um … zu.", "I gave instructions in order."], "duration": "2–3 Minuten"},
 review={"quiz": [{"q": "Worauf sitzt man beim Radfahren?", "a": "auf dem Sattel"}, {"q": "Mit ___ Zange … (diese)", "a": "dieser"}, {"q": "Was braucht man, um Reifen aufzupumpen?", "a": "eine Luftpumpe"},
   {"q": "Wie heißt die verstellbare Zange in Deutschland?", "a": "Engländer"}, {"q": "Gegenteil von „festziehen“?", "a": "lösen"}, {"q": "Diese Zange ___ „Engländer“ genannt.", "a": "wird"}, {"q": "Artikel von „Gepäckträger“?", "a": "der"}],
  "can_do": ["I can name the parts of a bicycle.", "I can describe simple repairs.", "I can say what tools are for.", "I can give instructions in order."]},
 sprachmemo={"prompts": ["Beschreiben Sie Ihr Fahrrad (oder Ihr Traumfahrrad).", "Was machen Sie, wenn Ihr Reifen platt ist?", "Fahren Sie in Ihrer Stadt gern Fahrrad? Warum (nicht)?", "Erklären Sie, wie man die Bremsen einstellt."]},
 culture_note={"title": "Fahrradland Deutschland", "text": "There are about 80 million bicycles in Germany – almost one per inhabitant. Cities like Münster, Freiburg and Karlsruhe are known as bike-friendly, and many companies offer 'Dienstrad' leasing so employees can get an (e-)bike cheaply. By law, a bicycle in Germany must have two independent brakes, a bell, front and rear lights and several reflectors. Many Germans repair their bikes themselves; in bigger cities you also find self-help workshops ('Selbsthilfewerkstatt') where you can use tools for free. Every spring, many people make their bike 'fit für den Sommer' – exactly as in this video."})
