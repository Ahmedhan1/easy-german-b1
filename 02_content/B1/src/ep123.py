"""ep123 – German Car Vocabulary | Super Easy German (141)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(123, "ilMQAW92N14", "German Car Vocabulary | Super Easy German (141)", 334, ads=[(300, 322, "App plug")])
H = "Cari"
c.U = [
 (H, "Hallo, Leute, wir drehen jetzt wieder ein neues Video für euch. Heute zeigen wir euch Vokabeln rund um das Thema … ja, was eigentlich? Ich weiß es schon gar nicht mehr. Was ist das? Wir zeigen euch heute Vokabeln rund um das Thema Autos und Autofahren. Los geht's!"),
 (H, "Wir beschreiben euch jetzt das Auto. Wir fangen mit der Motorhaube an. Das ist diese hier. Und schauen mal rein, was da so alles drunter ist. In diesem Behälter hier ist das Scheibenwischwasser. In diesem Behälter ist das Kühlwasser. Dort drüben ist die Batterie. Hier ist der Motor. Und hier wird das Öl nachgefüllt und kontrolliert.", unc("Captions: 'Scheibenwäscherwasser'")),
 (H, "Das ist die Windschutzscheibe, und das sind die Scheibenwischer. Das ist einer der Seitenspiegel, das ist eine Vordertür. Und das ist das Schiebedach."),
 (H, "Hier haben wir einen Reifen, eine Felge und den Tankdeckel, wo man dann entweder Benzin oder Diesel tankt. Das ist die Antenne, das ist die Heckscheibe, und das ist der Kofferraum. Das ist die Stoßstange, das ist ein Scheinwerfer, und das ist ein Blinker."),
 (H, "So, jetzt fahren wir mal eine Runde. Als Allererstes immer der Sicherheitsgurt. Immer schön anschnallen, damit es sicher ist. Dann starten wir den Wagen. Bei einem Dieselmotor muss man vorglühen. Das heißt, man wartet. Jetzt sind die Lampen aus, und man startet den Motor. Dann muss ich die Fußbremse lösen. Das war das. Und es kann losgehen."),
 (H, "So, wir biegen jetzt nach rechts ab. Also den Blinker an. Nein, kommt keiner. Los geht's!"),
 (H, "Juhu, es ist heiß. Daher ist ein bisschen Fahrtwind immer gut."),
 (H, "So, jetzt müssen wir einen Parkplatz finden und einparken. Ha, da ist einer!"),
 (H, "Jetzt zeigen wir euch den Innenraum vom Auto. Wir haben hier das Lenkrad, die Hupe, die verschiedenen Anzeigen. Hier ist zum Beispiel die Geschwindigkeitsanzeige, die Tankanzeige, die Temperaturanzeige, der Kilometerstand und eine Uhr. Hier haben wir die Gangschaltung, das Autoradio."),
 (H, "Hier kann die Lüftung kontrolliert werden, das Warnblinklicht, und hier kann man die Heckscheibenheizung anstellen. Es handelt sich bei diesem Auto um einen Automatikwagen. Daher gibt es hier nur das Gaspedal und die Bremse.", unc("Captions: 'Warnbinklicht'")),
 (H, "Dieser Hebel ist gleichzeitig der Blinker, die Scheibenwaschanlage und das Fernlicht. Das ist der Beifahrersitz mit einer Kopfstütze, und das ist der Rückspiegel."),
 (H, "So, wir haben ein paar Besorgungen gemacht. Jetzt wieder ausparken. Dafür den Rückwärtsgang einlegen und rückwärts ausfahren. Und weiter geht die Tour!", unc("Captions: 'auspacken'")),
 (H, "Das war unsere Episode rund ums Autofahren. Wir hoffen, ihr habt einiges gelernt. Bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Source captions are well punctuated; a few spelling errors corrected.", "high"),
          (54, "Scheibenwäscherwasser", "Scheibenwischwasser", "Spelling", "medium"), (130, "und startet", "und man startet", "Grammar", "high"),
          (237, "Warnbinklicht", "Warnblinklicht", "Spelling", "high"), (273, "auspacken", "ausparken", "Spelling (context: rückwärts ausfahren)", "high"),
          (278, "Dafür den Rückwärtsgang", "Dafür den Rückwärtsgang einlegen", "Completion of the elliptical phrase", "medium"), (322, "Oh oh Ah.", "(omitted)", "Outtake", "high")]:
    c.log(*a)
V = c.vocab
V("Motorhaube", "Nomen", "bonnet, hood", "Wir fangen mit der Motorhaube an.", "Öffne mal die Motorhaube!", article="die", plural="die Motorhauben", group="Auto außen")
V("Behälter", "Nomen", "container, tank", "In diesem Behälter hier ist das Scheibenwischwasser.", "Der Behälter ist fast leer.", article="der", plural="die Behälter", group="Motorraum")
V("Kühlwasser", "Nomen", "coolant", "In diesem Behälter ist das Kühlwasser.", "Prüf mal das Kühlwasser!", article="das", plural="(kein Plural)", level="extra", group="Motorraum")
V("nachfüllen", "Verb, trennbar", "to top up, to refill", "Und hier wird das Öl nachgefüllt und kontrolliert.", "Ich muss Wasser nachfüllen.", group="Wartung", forms="füllt nach – hat nachgefüllt")
V("Windschutzscheibe", "Nomen", "windscreen, windshield", "Das ist die Windschutzscheibe", "Die Windschutzscheibe ist schmutzig.", article="die", plural="die Windschutzscheiben", group="Auto außen")
V("Scheibenwischer", "Nomen", "windscreen wiper", "und das sind die Scheibenwischer", "Bei Regen braucht man die Scheibenwischer.", article="der", plural="die Scheibenwischer", group="Auto außen")
V("Spiegel", "Nomen", "mirror", "Das ist einer der Seitenspiegel", "Schau in den Spiegel, bevor du abbiegst.", article="der", plural="die Spiegel", group="Auto außen", note="der Seitenspiegel, der Rückspiegel")
V("Reifen", "Nomen", "tyre, tire", "Hier haben wir einen Reifen, eine Felge", "Im Winter braucht man Winterreifen.", article="der", plural="die Reifen", group="Auto außen")
V("tanken", "Verb", "to fill up (fuel)", "wo man dann entweder Benzin oder Diesel tankt", "Ich muss noch tanken.", group="Fahren", forms="tankt – hat getankt", note="die Tankstelle, der Tankdeckel")
V("Kofferraum", "Nomen", "boot, trunk", "und das ist der Kofferraum", "Die Koffer sind im Kofferraum.", article="der", plural="die Kofferräume", group="Auto außen")
V("Stoßstange", "Nomen", "bumper", "Das ist die Stoßstange", "Die Stoßstange hat einen Kratzer.", article="die", plural="die Stoßstangen", group="Auto außen")
V("Scheinwerfer", "Nomen", "headlight", "das ist ein Scheinwerfer", "Mach die Scheinwerfer an, es ist dunkel.", article="der", plural="die Scheinwerfer", group="Auto außen")
V("Blinker", "Nomen", "indicator, turn signal", "und das ist ein Blinker", "Du hast vergessen, den Blinker zu setzen.", article="der", plural="die Blinker", group="Fahren", note="blinken")
V("sich anschnallen", "Verb, trennbar", "to fasten one's seatbelt", "Immer schön anschnallen, damit es sicher ist.", "Bitte schnallen Sie sich an!", group="Sicherheit", forms="schnallt sich an – hat sich angeschnallt", note="der Sicherheitsgurt")
V("starten", "Verb", "to start", "Dann starten wir den Wagen.", "Das Auto startet nicht.", group="Fahren", forms="startet – hat gestartet")
V("Bremse", "Nomen", "brake", "Dann muss ich die Fußbremse lösen.", "Tritt auf die Bremse!", article="die", plural="die Bremsen", group="Fahren", note="bremsen")
V("abbiegen", "Verb, trennbar", "to turn (off)", "So, wir biegen jetzt nach rechts ab.", "An der Ampel links abbiegen.", group="Fahren", forms="biegt ab – ist abgebogen")
V("einparken", "Verb, trennbar", "to park", "jetzt müssen wir einen Parkplatz finden und einparken", "Einparken ist nicht so leicht.", group="Fahren", forms="parkt ein – hat eingeparkt", note="Gegenteil: ausparken")
V("Lenkrad", "Nomen", "steering wheel", "Wir haben hier das Lenkrad, die Hupe", "Halt das Lenkrad mit beiden Händen!", article="das", plural="die Lenkräder", group="Innenraum")
V("Hupe", "Nomen", "horn", "Wir haben hier das Lenkrad, die Hupe", "Er drückt auf die Hupe.", article="die", plural="die Hupen", group="Innenraum", note="hupen")
V("Anzeige", "Nomen", "display, gauge", "die verschiedenen Anzeigen", "Die Tankanzeige steht auf null.", article="die", plural="die Anzeigen", group="Innenraum")
V("Geschwindigkeit", "Nomen", "speed", "Hier ist zum Beispiel die Geschwindigkeitsanzeige", "Die Geschwindigkeit ist hier auf 50 begrenzt.", article="die", plural="die Geschwindigkeiten", group="Fahren")
V("Gangschaltung", "Nomen", "gearshift, gearbox", "Hier haben wir die Gangschaltung", "Mein Auto hat eine manuelle Gangschaltung.", article="die", plural="die Gangschaltungen", group="Innenraum", note="der Rückwärtsgang = reverse gear")
V("Gaspedal", "Nomen", "accelerator", "Daher gibt es hier nur das Gaspedal und die Bremse.", "Er tritt aufs Gaspedal.", article="das", plural="die Gaspedale", group="Innenraum", note="Gas geben")
V("Beifahrersitz", "Nomen", "passenger seat", "Das ist der Beifahrersitz mit einer Kopfstütze", "Setz dich auf den Beifahrersitz.", article="der", plural="die Beifahrersitze", group="Innenraum", note="der Beifahrer")
V("Besorgungen machen", "Ausdruck", "to run errands", "So, wir haben ein paar Besorgungen gemacht.", "Ich muss noch Besorgungen machen.", level="expression", group="Alltag")
V("rückwärts", "Adv.", "backwards, in reverse", "und rückwärts ausfahren", "Fahr langsam rückwärts!", group="Fahren", note="Gegenteil: vorwärts")
c.grammar_lib("passiv_modal", ["Und hier wird das Öl nachgefüllt und kontrolliert.", "Hier kann die Lüftung kontrolliert werden"],
 new=["Hier wird getankt.", "Das Öl muss regelmäßig kontrolliert werden.", "Die Heckscheibenheizung kann hier angestellt werden."],
 note="Passive for functions of machines: wird … kontrolliert; with modal verbs: kann … kontrolliert werden.", title_en="Passive with modal verbs: kann kontrolliert werden")
c.grammar_lib("bitten_damit", ["Immer schön anschnallen, damit es sicher ist."],
 new=["Schnall dich an, damit nichts passiert.", "Ich setze den Blinker, damit die anderen es sehen.", "Fahr langsam, damit die Kinder sicher sind."],
 note="damit + verb at the end gives a purpose, especially when the subject changes.", title_en="Purpose: damit")
c.grammar_new("komposita_auto", "Komposita: Kofferraum, Scheibenwischer", "Compound nouns: car vocabulary",
 "Car vocabulary is full of compound nouns. The last part is the main word and gives the article; the first part describes it: der Koffer + der Raum → der Kofferraum (room for suitcases); die Scheibe + der Wischer → der Scheibenwischer. Sometimes a linking -n-, -s- or -en- appears: Scheibe-n-wischer, Geschwindigkeit-s-anzeige. Many parts repeat: -anzeige (Tankanzeige, Geschwindigkeitsanzeige, Temperaturanzeige), Scheibe (Windschutzscheibe, Heckscheibe), Sitz (Beifahrersitz, Rücksitz).",
 {"head": ["Teile", "Kompositum", "Artikel"], "rows": [["der Koffer + der Raum", "der Kofferraum", "der"], ["die Scheibe + der Wischer", "der Scheibenwischer", "der"], ["der Tank + die Anzeige", "die Tankanzeige", "die"], ["die Geschwindigkeit + die Anzeige", "die Geschwindigkeitsanzeige", "die"], ["der Beifahrer + der Sitz", "der Beifahrersitz", "der"], ["das Gas + das Pedal", "das Gaspedal", "das"]]},
 ["Das ist die Windschutzscheibe, und das sind die Scheibenwischer.", "Hier ist zum Beispiel die Geschwindigkeitsanzeige, die Tankanzeige, die Temperaturanzeige", "Das ist der Beifahrersitz mit einer Kopfstütze"],
 ["Der Rückspiegel ist kaputt.", "Die Heckscheibenheizung funktioniert nicht.", "Im Kofferraum ist ein Ersatzreifen."],
 "The article always comes from the LAST word: das Glas + die Scheibe = die Glasscheibe.",
 [{"q": "Artikel: Kofferraum?", "a": "der (der Raum)"}, {"q": "Artikel: Tankanzeige?", "a": "die (die Anzeige)"}, {"q": "Was ist ein Beifahrersitz?", "a": "der Sitz neben dem Fahrer"}])
t = c.t
c.write(
 title_de="Wortschatz: Auto und Autofahren", title_en="German car vocabulary",
 hook="Bonnet, wipers, boot, indicator, steering wheel, accelerator: Cari takes you on a drive and names every part of the car – from the coolant under the bonnet to parking and reversing out again.",
 study_time_min=75,
 outcomes=[{"de": "Ich kenne die wichtigsten Teile eines Autos.", "en": "I know the main parts of a car."},
  {"de": "Ich kann eine Autofahrt beschreiben.", "en": "I can describe a car journey."},
  {"de": "Ich verstehe zusammengesetzte Nomen.", "en": "I understand compound nouns."},
  {"de": "Ich verwende das Passiv mit Modalverben.", "en": "I use the passive with modal verbs."}],
 toc={"kommunikation": ["ein Auto beschreiben", "eine Fahrt erklären", "Probleme melden"], "wortschatz": ["Auto außen", "Innenraum", "Fahren"], "grammatik": ["kann kontrolliert werden", "damit", "Komposita"], "aussprache": ["Wortakzent in Komposita"], "landeskunde": "Autofahren in Deutschland", "film": "German Car Vocabulary"},
 meet_episode={"intro": "Cari explains the parts of a car and takes the viewers on a short drive – starting, turning, parking and reversing.",
  "speakers": [{"name": "Cari", "role": "presenter"}], "format": "Vocabulary video.",
  "before_watch": ["Do you have a driving licence?", "Which car words do you know in German?", "Do you prefer automatic or manual cars?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the topic?", "options": ["Cars and driving", "Bikes", "Trains"], "answer": 0},
   {"q": "What kind of car is it?", "options": ["An automatic", "A manual", "An electric car"], "answer": 0},
   {"q": "What is the weather like?", "options": ["Hot", "Rainy", "Snowy"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What is in the containers under the bonnet?", "options": ["Wiper water and coolant", "Petrol", "Oil only"], "answer": 0, "t": t("Kühlwasser")},
   {"q": "What do you do first before driving?", "options": ["Fasten the seatbelt", "Turn on the radio", "Open the window"], "answer": 0, "t": t("Sicherheitsgurt")},
   {"q": "What must you do with a diesel engine?", "options": ["Pre-heat and wait", "Add water", "Push the car"], "answer": 0, "t": t("vorglühen")},
   {"q": "Why are there only two pedals?", "options": ["It is an automatic car", "One is broken", "It's a small car"], "answer": 0, "t": t("Automatikwagen")},
   {"q": "Which three functions does the lever have?", "options": ["Indicator, wipers/washer, full beam", "Horn, radio, light", "Gas, brake, gear"], "answer": 0, "t": t("Fernlicht")}]}},
 vocab_map={"title": "Das Auto", "groups": [
   {"label": "Außen und Motorraum", "items": ["die Motorhaube", "der Behälter", "das Kühlwasser", "die Windschutzscheibe", "der Scheibenwischer", "der Spiegel", "der Reifen", "der Kofferraum", "die Stoßstange", "der Scheinwerfer", "der Blinker"]},
   {"label": "Innenraum", "items": ["das Lenkrad", "die Hupe", "die Anzeige", "die Gangschaltung", "das Gaspedal", "die Bremse", "der Beifahrersitz"]},
   {"label": "Fahren", "items": ["nachfüllen", "tanken", "sich anschnallen", "starten", "abbiegen", "einparken", "rückwärts", "die Geschwindigkeit"]},
   {"label": "Sonstiges", "items": ["Besorgungen machen"]}]},
 pronunciation={"focus": "Wortakzent in Komposita", "explanation": "In compound nouns the first part carries the main stress: KOF-fer-raum, SCHEI-ben-wi-scher, LENK-rad, GAS-pe-dal, BEI-fah-rer-sitz. In very long compounds there is a secondary stress on the last part: Ge-SCHWIN-dig-keits-an-zei-ge.",
  "items": [{"de": "der Kofferraum", "note": "KOF-fer-raum"}, {"de": "das Lenkrad", "note": "LENK-rad"}, {"de": "die Windschutzscheibe", "note": "WIND-schutz-schei-be"}, {"de": "der Beifahrersitz", "note": "BEI-fah-rer-sitz"}],
  "task": "Sagen Sie laut: „Der Koffer ist im Kofferraum, und der Beifahrer sitzt auf dem Beifahrersitz.“"},
 real_life=[{"title": "In der Werkstatt", "context": "Sie bringen Ihr Auto in die Werkstatt. / At the garage.", "lines": [
   {"speaker": "Sie", "text": "Guten Tag, mein Blinker links funktioniert nicht mehr."}, {"speaker": "Mechaniker", "text": "Ich schaue mal. Soll auch das Öl kontrolliert werden?"},
   {"speaker": "Sie", "text": "Ja, bitte. Und können Sie das Scheibenwischwasser nachfüllen?"}, {"speaker": "Mechaniker", "text": "Klar. Das Auto kann morgen abgeholt werden."}]},
  {"title": "Fahrstunde", "context": "Eine Fahrlehrerin und ein Schüler. / A driving lesson.", "lines": [
   {"speaker": "Fahrlehrerin", "text": "Zuerst anschnallen und die Spiegel einstellen."}, {"speaker": "Ali", "text": "Okay. Jetzt starte ich den Motor."},
   {"speaker": "Fahrlehrerin", "text": "Gut. An der Kreuzung biegen wir rechts ab. Blinker nicht vergessen!"}, {"speaker": "Ali", "text": "Und dann einparken? Das finde ich am schwierigsten."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["das Lenkrad", "steering wheel"], ["der Kofferraum", "boot / trunk"], ["der Blinker", "indicator"], ["die Bremse", "brake"], ["der Reifen", "tyre"], ["die Motorhaube", "bonnet / hood"], ["der Scheibenwischer", "wiper"], ["die Hupe", "horn"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Die Fahrt", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was macht man am Tankdeckel?", "options": ["Benzin oder Diesel tanken", "Öl kontrollieren", "Wasser nachfüllen"], "answer": 0, "explain": "„… Benzin oder Diesel tankt.“", "t": t("Tankdeckel")},
   {"q": "In welche Richtung biegen sie ab?", "options": ["nach rechts", "nach links", "geradeaus"], "answer": 0, "explain": "„… nach rechts ab.“", "t": t("nach rechts ab")},
   {"q": "Warum ist Fahrtwind gut?", "options": ["Es ist heiß.", "Es regnet.", "Das Auto ist schmutzig."], "answer": 0, "explain": "„Juhu, es ist heiß.“", "t": t("es ist heiß")},
   {"q": "Was machen sie nach den Besorgungen?", "options": ["ausparken", "tanken", "das Öl wechseln"], "answer": 0, "explain": "„Jetzt wieder ausparken.“", "t": t("ausparken")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Das Auto hat ein Schiebedach.", "answer": True, "explain": "„Und das ist das Schiebedach.“", "t": t("Schiebedach")},
   {"q": "Cari schnallt sich nicht an.", "answer": False, "explain": "„Immer schön anschnallen …“", "t": t("anschnallen")},
   {"q": "Das Auto hat eine Kupplung.", "answer": False, "explain": "Automatik: nur Gaspedal und Bremse.", "t": t("nur das Gaspedal")},
   {"q": "Der Beifahrersitz hat eine Kopfstütze.", "answer": True, "explain": "„… mit einer Kopfstütze …“", "t": t("Kopfstütze")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Komposita und Artikel", "instruction_de": "Ergänzen Sie den Artikel.", "instruction_en": "Article.", "items": [
   {"q": "___ Kofferraum", "answers": ["der"], "explain": "der Raum."},
   {"q": "___ Tankanzeige", "answers": ["die"], "explain": "die Anzeige."},
   {"q": "___ Gaspedal", "answers": ["das"], "explain": "das Pedal."},
   {"q": "___ Windschutzscheibe", "answers": ["die"], "explain": "die Scheibe."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Passiv mit Modalverb", "instruction_de": "Ergänzen Sie werden oder wird.", "instruction_en": "werden / wird.", "items": [
   {"q": "Hier ___ das Öl nachgefüllt.", "answers": ["wird"], "explain": "Passiv Präsens."},
   {"q": "Hier kann die Lüftung kontrolliert ___.", "answers": ["werden"], "explain": "Modal + Partizip + werden."},
   {"q": "Die Heckscheibenheizung kann hier angestellt ___.", "answers": ["werden"], "explain": "Modal + Partizip + werden."}]},
  {"id": "6", "type": "gap", "skill": "Wortschatz", "title_de": "Beim Fahren", "instruction_de": "Ergänzen Sie das Verb.", "instruction_en": "Fill in the verb.", "items": [
   {"q": "Vor dem Fahren muss man sich ___.", "answers": ["anschnallen"], "explain": "der Sicherheitsgurt."},
   {"q": "Wir müssen einen Parkplatz finden und ___.", "answers": ["einparken"], "explain": "einparken."},
   {"q": "Der Tank ist fast leer, ich muss ___.", "answers": ["tanken"], "explain": "tanken."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["nach rechts ab.", "biegen", "Wir", "jetzt"], "answer": "Wir biegen jetzt nach rechts ab.", "alt": []},
   {"words": ["damit es sicher ist.", "Immer anschnallen,"], "answer": "Immer anschnallen, damit es sicher ist.", "alt": []},
   {"words": ["kontrolliert werden.", "Hier", "die Lüftung", "kann"], "answer": "Hier kann die Lüftung kontrolliert werden.", "alt": []},
   {"words": ["den Wagen.", "starten", "Dann", "wir"], "answer": "Dann starten wir den Wagen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Wozu braucht man das?", "instruction_de": "Wählen Sie das passende Teil.", "instruction_en": "Choose the part.", "items": [
   {"q": "Bei Regen braucht man …", "options": ["die Scheibenwischer", "die Hupe", "den Kofferraum"], "answer": 0, "explain": "Wasser von der Scheibe.", "t": t("Scheibenwischer")},
   {"q": "Wenn man abbiegt, benutzt man …", "options": ["den Blinker", "das Fernlicht", "die Antenne"], "answer": 0, "explain": "Richtung zeigen.", "t": t("den Blinker an")},
   {"q": "Die Koffer kommen in …", "options": ["den Kofferraum", "die Motorhaube", "die Stoßstange"], "answer": 0, "explain": "Kofferraum.", "t": t("Kofferraum")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Eine kurze Fahrt", "instruction_de": "Beschreiben Sie eine kurze Autofahrt Schritt für Schritt (60–80 Wörter): vom Einsteigen bis zum Einparken. Verwenden Sie mindestens acht Wörter aus dem Kapitel.", "instruction_en": "Describe a short drive.",
   "items": [{"q": "Meine kurze Fahrt"}],
   "model": "Zuerst steige ich ein und schnalle mich an. Dann stelle ich den Rückspiegel und die Seitenspiegel ein, damit ich alles gut sehe. Ich starte den Motor und löse die Bremse. An der ersten Kreuzung setze ich den Blinker und biege links ab. Weil es regnet, mache ich die Scheibenwischer an. Unterwegs muss ich noch tanken. Am Supermarkt suche ich einen Parkplatz und parke ein. Die Einkäufe lege ich danach in den Kofferraum."}],
 speaking_mission={"goal": "Autoteile-Quiz: Beschreiben Sie ein Autoteil, ohne das Wort zu sagen – Ihr Partner rät. / Describe a car part.",
  "prep": ["fünf Autoteile auswählen", "Funktion beschreiben"],
  "starters": ["Das braucht man, wenn …", "Damit kann man …", "Es ist vorne / hinten / innen.", "Hier wird … kontrolliert."],
  "checklist": ["I described five parts.", "I used the passive once.", "I used damit or wenn.", "I used the right articles."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Was ist der Kofferraum?", "a": "der Raum hinten im Auto für Gepäck"}, {"q": "Artikel von „Lenkrad“?", "a": "das"}, {"q": "Was macht man vor dem Losfahren?", "a": "sich anschnallen"},
   {"q": "Gegenteil von „einparken“?", "a": "ausparken"}, {"q": "Passiv: Hier ___ das Öl kontrolliert.", "a": "wird"}, {"q": "Welche Pedale hat ein Automatikauto?", "a": "Gaspedal und Bremse"}],
  "can_do": ["I know the main car parts.", "I can describe a drive.", "I understand compound nouns.", "I can use the passive with modal verbs."]},
 sprachmemo={"prompts": ["Fahren Sie Auto? Was für ein Auto?", "Beschreiben Sie den Innenraum Ihres (Traum-)Autos.", "Was finden Sie beim Autofahren schwierig?", "Automatik oder Schaltung – was ist besser?"]},
 culture_note={"title": "Autofahren in Deutschland", "text": "Germany is famous for its car industry and for motorways (Autobahnen), some sections of which still have no general speed limit – the recommended speed is 130 km/h. In towns the limit is usually 50 km/h, outside towns 100 km/h. A driving licence costs several thousand euros, because lessons and a theory and practical test at a driving school are compulsory. Most Germans drive manual cars, although automatics are becoming more common, especially with electric cars. Winter tyres are required in snowy or icy conditions."})
