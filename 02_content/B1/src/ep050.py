"""ep050 – Genitive Case in German | Super Easy German (28)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(50, "tdIarhdlFsU", "Genitive Case in German | Super Easy German (28)", 225)
H, J, CA, L = "Cari", "Janusch", "Camilla", "Laura"
c.U = [
 (H, "Hallo! Wir sind heute in der Efterschule in Juelsminde, Dänemark. Wir zeigen euch heute den Genitiv.", unc("ASR: 'Hellebchule in Juls Minde' – Danish boarding school (efterskole); spelling of the place uncertain")),
 (H, "Der Genitiv ist ein Fall, der im Deutschen sehr selten benutzt wird. Er antwortet auf die Frage: Wessen? Wessen Schatten ist das? Das ist der Schatten des Baumes."),
 (H, "Das ist Tour. Das ist das Haus. Tour steht im Schatten des Hauses.", unc("Name of the student uncertain ('Tour')")),
 (H, "Das ist der Fitnessraum. Das sind die Fitnessgeräte. Wir benutzen die Geräte des Fitnessraums."),
 (H, "Das ist der Boxsack. Das ist Janusch. Janusch schlägt in die Seite des Boxsacks."),
 (H, "Das ist eine Hantel. Das Gewicht der Hantel ist 10 Kilo."),
 (H, "Das ist der Ball. Die Wucht des Balles haut Camilla um."),
 (H, "Wir sind in einer Schule. Das ist der Aufenthaltsraum. Das ist der Aufenthaltsraum der Schule. Das ist der Kickertisch der Schule."),
 (J, "Camilla und ich spielen Kicker. Der Punktestand des Spiels ist 1:0.", unc("ASR: 'Camilla und mir spielen Kicker' – corrected to 'ich'")),
 (H, "Das ist der Torwart des blauen Teams. Das war das erste Tor des roten Teams."),
 (H, "Das ist eine Magnettafel."), (J, "Laura und ich besprechen die Taktik des Spiels."),
 (H, "Das ist die Tischtennisplatte. Das ist die Tischtennisplatte der Schule. Das ist das Netz. Das ist das Netz der Tischtennisplatte."),
 (H, "Wessen Flasche ist das?"), (J, "Meine."), (CA, "Das ist Camillas Flasche."),
 (H, "Wessen Schlüsselbund ist das?"), (J, "Meiner."), (H, "Oh, das ist der Schlüsselbund der Lehrerin."),
 (H, "Das ist die Kantine. Das ist das Geschirr. Das ist das Geschirr der Kantine."),
 (H, "Das ist die Fußballmannschaft der Schule. Das ist die Fußballmannschaft. Das ist das Training. Das ist das Training der Fußballmannschaft."),
 (H, "Was ist das? Das ist der Eingang des Fußballplatzes."),
 (H, "Das ist die Flagge Dänemarks. Die schönste Flagge der Welt!"),
]
for a in [(0, "(whole video)", "(edited)", "Early Super Easy German episode filmed at a Danish boarding school; good captions. Two learner errors corrected (mir → ich) and logged.", "high"),
          (86, "Camilla und mir spielen Kicker", "Camilla und ich spielen Kicker", "Grammar (subject = nominative)", "high"),
          (120, "Laura und mir besprechen", "Laura und ich besprechen", "Grammar (subject = nominative)", "high"),
          (141, "Wen Flasche ist das?", "Wessen Flasche ist das?", "ASR / grammar", "high"), (166, "Geschier", "Geschirr", "ASR", "high"),
          (204, "เฮ", "(omitted)", "ASR noise", "high")]:
    c.log(*a)
V = c.vocab
V("Genitiv", "Nomen", "genitive (case)", "Wir zeigen euch heute den Genitiv.", "Der Genitiv zeigt Besitz.", article="der", plural="die Genitive", group="Grammatik")
V("selten", "Adj./Adv.", "rare(ly)", "der im Deutschen sehr selten benutzt wird", "Ich gehe selten ins Kino.", group="Häufigkeit", note="Gegenteil: oft, häufig")
V("wessen", "Fragewort", "whose", "Wessen Schatten ist das?", "Wessen Tasche ist das?", group="Grammatik", note="spoken: Wem gehört …?")
V("Schatten", "Nomen", "shadow, shade", "Das ist der Schatten des Baumes.", "Im Sommer sitze ich gern im Schatten.", article="der", plural="die Schatten", group="Natur")
V("Fitnessraum", "Nomen", "gym room", "Das ist der Fitnessraum.", "Unsere Schule hat einen Fitnessraum.", article="der", plural="die Fitnessräume", group="Schule")
V("Gerät", "Nomen", "device, apparatus, machine", "Wir benutzen die Geräte des Fitnessraums.", "Das Gerät ist kaputt.", article="das", plural="die Geräte", group="Sport", note="das Fitnessgerät, das Küchengerät")
V("Boxsack", "Nomen", "punchbag", "Das ist der Boxsack.", "Er trainiert jeden Tag am Boxsack.", article="der", plural="die Boxsäcke", level="extra", group="Sport")
V("schlagen", "Verb", "to hit, to punch", "Janusch schlägt in die Seite des Boxsacks.", "Man darf niemanden schlagen.", group="Sport", forms="schlägt – hat geschlagen")
V("Seite", "Nomen", "side; page", "in die Seite des Boxsacks", "Lies bitte Seite 20.", article="die", plural="die Seiten", group="Alltag")
V("Gewicht", "Nomen", "weight", "Das Gewicht der Hantel ist 10 Kilo.", "Wie viel Gewicht kannst du heben?", article="das", plural="die Gewichte", group="Sport")
V("Wucht", "Nomen", "force, impact", "Die Wucht des Balles haut Camilla um.", "Der Ball kam mit voller Wucht.", article="die", plural="(kein Plural)", level="extra", group="Sport")
V("umhauen", "Verb, trennbar", "to knock over; to amaze (ugs.)", "Die Wucht des Balles haut Camilla um.", "Die Nachricht hat mich umgehauen!", group="Sport", forms="haut um – hat umgehauen")
V("Aufenthaltsraum", "Nomen", "common room, lounge", "Das ist der Aufenthaltsraum der Schule.", "In der Pause sitzen wir im Aufenthaltsraum.", article="der", plural="die Aufenthaltsräume", group="Schule")
V("Punktestand", "Nomen", "score", "Der Punktestand des Spiels ist 1:0.", "Wie ist der Punktestand?", article="der", plural="die Punktestände", group="Sport")
V("Torwart", "Nomen", "goalkeeper", "Das ist der Torwart des blauen Teams.", "Unser Torwart hat drei Bälle gehalten.", article="der", plural="die Torwarte", group="Sport")
V("Tor", "Nomen", "goal; gate", "Das war das erste Tor des roten Teams.", "Wer hat das Tor geschossen?", article="das", plural="die Tore", group="Sport", colloc="ein Tor schießen")
V("besprechen", "Verb", "to discuss", "Laura und ich besprechen die Taktik des Spiels.", "Wir müssen das Problem besprechen.", group="Kommunikation", forms="bespricht – hat besprochen", note="die Besprechung = meeting")
V("Taktik", "Nomen", "tactics", "die Taktik des Spiels", "Der Trainer erklärt die Taktik.", article="die", plural="die Taktiken", group="Sport")
V("Netz", "Nomen", "net; network", "Das ist das Netz der Tischtennisplatte.", "Der Ball ging ins Netz.", article="das", plural="die Netze", group="Sport", note="also: das Internet = das Netz")
V("Schlüsselbund", "Nomen", "bunch of keys", "Wessen Schlüsselbund ist das?", "Ich habe meinen Schlüsselbund verloren.", article="der", plural="die Schlüsselbunde", group="Alltag")
V("Kantine", "Nomen", "canteen", "Das ist die Kantine.", "Mittags essen wir in der Kantine.", article="die", plural="die Kantinen", group="Schule")
V("Mannschaft", "Nomen", "team", "Das ist die Fußballmannschaft der Schule.", "Unsere Mannschaft hat gewonnen.", article="die", plural="die Mannschaften", group="Sport", note="= das Team")
V("Training", "Nomen", "training, practice", "Das ist das Training der Fußballmannschaft.", "Das Training beginnt um 17 Uhr.", article="das", plural="die Trainings", group="Sport", note="trainieren")
V("Eingang", "Nomen", "entrance", "Das ist der Eingang des Fußballplatzes.", "Wir treffen uns am Eingang.", article="der", plural="die Eingänge", group="Ort", note="Gegenteil: der Ausgang")
V("Flagge", "Nomen", "flag", "Das ist die Flagge Dänemarks.", "Die deutsche Flagge ist schwarz-rot-gold.", article="die", plural="die Flaggen", group="Länder")
c.grammar_new("genitiv", "Der Genitiv: des Baumes, der Schule, Camillas Flasche", "The genitive case: possession and relationships",
 "The genitive answers the question Wessen? (whose?) and shows possession or belonging. Articles: masculine and neuter des (+ -s or -es on the noun: des Baumes, des Hauses, des Spiels), feminine and plural der (no ending on the noun: der Schule, der Hantel, der Fitnessgeräte). ein-words: eines Baumes, einer Schule. Names and countries take -s without apostrophe: Camillas Flasche, die Flagge Dänemarks. The genitive usually comes AFTER the noun it describes.",
 {"head": ["", "maskulin", "neutral", "feminin", "Plural"], "rows": [["bestimmt", "des Ball(e)s", "des Hauses", "der Schule", "der Geräte"], ["unbestimmt", "eines Ball(e)s", "eines Hauses", "einer Schule", "–"], ["Beispiel", "die Wucht des Balles", "der Schatten des Hauses", "die Kantine der Schule", "das Gewicht der Hanteln"]]},
 ["Das ist der Schatten des Baumes.", "Das ist der Aufenthaltsraum der Schule.", "Das ist die Flagge Dänemarks."],
 ["Das ist das Auto meines Vaters.", "Das Ende des Films war traurig.", "Das ist Annas Wohnung."],
 "Short masculine and neuter nouns (one syllable) often take -es: des Baumes, des Balles (both forms possible: des Balls). No apostrophe with names: Camillas Flasche (not *Camilla's*).",
 [{"q": "der Schatten ___ Hauses", "a": "des"}, {"q": "das Netz ___ Tischtennisplatte", "a": "der"}, {"q": "Das ist Camilla___ Flasche.", "a": "s"}])
c.grammar_new("genitiv_vs_von", "Genitiv oder von + Dativ?", "Genitive or von + dative? Written vs. spoken German",
 "In spoken German, people often replace the genitive with von + dative: der Schlüsselbund von der Lehrerin instead of der Schlüsselbund der Lehrerin. Both are correct; the genitive sounds more written and elegant. With proper names, both are common: Camillas Flasche / die Flasche von Camilla. Questions: Wessen Flasche ist das? (formal) – Wem gehört die Flasche? (everyday).",
 {"head": ["Genitiv (geschrieben)", "von + Dativ (gesprochen)"], "rows": [["der Schlüsselbund der Lehrerin", "der Schlüsselbund von der Lehrerin"], ["das Training der Mannschaft", "das Training von der Mannschaft"], ["Camillas Flasche", "die Flasche von Camilla"], ["Wessen Flasche ist das?", "Wem gehört die Flasche?"]]},
 ["Oh, das ist der Schlüsselbund der Lehrerin.", "Das ist Camillas Flasche.", "Wessen Flasche ist das?"],
 ["Das ist das Fahrrad von meinem Bruder.", "Wem gehört der Schlüssel?", "Das Ende des Films / das Ende vom Film"],
 "Answer to Wessen?: Meine / Meiner – the possessive pronoun takes the ending of the thing: Wessen Flasche? – Meine (die Flasche). Wessen Schlüsselbund? – Meiner (der Schlüsselbund).",
 [{"q": "Wessen Flasche ist das? – ___. (meine/meiner)", "a": "Meine"}, {"q": "Wessen Schlüsselbund? – ___.", "a": "Meiner"}, {"q": "gesprochen: das Auto ___ meinem Vater", "a": "von"}])
c.grammar_lib("passiv", ["Der Genitiv ist ein Fall, der im Deutschen sehr selten benutzt wird."],
 new=["Der Genitiv wird vor allem in Texten benutzt.", "Die Kantine wird jeden Tag geputzt.", "Das Spiel wird um 15 Uhr angepfiffen."],
 note="A typical passive in explanations: X wird … benutzt / verwendet / gesagt.", title_en="Review: Der Genitiv wird selten benutzt")
t = c.t
c.write(
 title_de="Wessen? – Der Genitiv", title_en="The genitive case",
 hook="A sunny day at a Danish boarding school: in the gym, at the table football, at the ping-pong table and on the football pitch, Cari, Janusch and the students show the genitive – the shadow of the tree, the score of the game, the teacher's keys and 'the most beautiful flag in the world'.",
 study_time_min=120,
 outcomes=[{"de": "Ich kann mit „Wessen?“ nach dem Besitzer fragen.", "en": "I can ask 'whose?' with Wessen?"},
  {"de": "Ich kann den Genitiv mit des / der bilden.", "en": "I can form the genitive with des / der."},
  {"de": "Ich kann den Genitiv bei Namen benutzen (Camillas Flasche).", "en": "I can use the genitive with names."},
  {"de": "Ich kenne die Alternative von + Dativ.", "en": "I know the alternative von + dative."},
  {"de": "Ich kenne Wörter zu Schule und Sport.", "en": "I know words about school and sports."}],
 toc={"kommunikation": ["nach dem Besitzer fragen", "Dinge beschreiben", "über Sport sprechen"], "wortschatz": ["Schule", "Sport und Spiel", "Alltag"], "grammatik": ["Genitiv: des Baumes, der Schule", "Genitiv oder von + Dativ?", "wird benutzt"], "aussprache": ["-es und -s im Genitiv"], "landeskunde": "Der Genitiv – stirbt er aus?", "film": "Genitive Case in German"},
 meet_episode={"intro": "In one of the first Super Easy German episodes, Cari and Janusch visit a boarding school in Denmark (Efterschule). They walk through the gym, the common room, the canteen and the football pitch and explain the genitive with very simple sentences.",
  "speakers": ["Cari", "Janusch", "Camilla", "Laura"], "format": "Short grammar episode with many simple example sentences.",
  "before_watch": ["How do you say 'the teacher's keys' in German?", "What is a 'Kicker'?", "Which sports do you play?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where was the video filmed?", "options": ["At a school in Denmark", "In Berlin", "In a sports club in Austria"], "answer": 0},
   {"q": "Which question does the genitive answer?", "options": ["Wessen?", "Wem?", "Wohin?"], "answer": 0},
   {"q": "How often is the genitive used, according to Cari?", "options": ["Very rarely", "All the time", "Only in questions"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "How heavy is the dumbbell?", "options": ["10 kilos", "5 kilos", "20 kilos"], "answer": 0, "t": t("10 Kilo")},
   {"q": "What is the score of the table football game?", "options": ["1:0", "2:2", "3:1"], "answer": 0, "t": t("1:0")},
   {"q": "Whose bottle is it?", "options": ["Camilla's", "Janusch's", "The teacher's"], "answer": 0, "t": t("Camillas Flasche")},
   {"q": "Whose keys are they?", "options": ["The teacher's", "Janusch's", "Laura's"], "answer": 0, "t": t("der Lehrerin")},
   {"q": "Which flag is 'the most beautiful in the world'?", "options": ["Denmark's", "Germany's", "Sweden's"], "answer": 0, "t": t("Flagge Dänemarks")}]}},
 vocab_map={"title": "Schule und Sport", "groups": [
   {"label": "Schule", "items": ["der Aufenthaltsraum", "die Kantine", "der Fitnessraum", "der Schlüsselbund", "der Eingang", "die Seite"]},
   {"label": "Sport", "items": ["das Gerät", "der Boxsack", "schlagen", "das Gewicht", "die Wucht", "umhauen", "der Punktestand", "der Torwart", "das Tor", "die Taktik", "das Netz", "die Mannschaft", "das Training"]},
   {"label": "Grammatik", "items": ["der Genitiv", "wessen", "selten", "besprechen"]},
   {"label": "Sonstiges", "items": ["der Schatten", "die Flagge"]}]},
 pronunciation={"focus": "-es und -s im Genitiv", "explanation": "Masculine and neuter nouns get -s or -es in the genitive. After s, ß, x, z, sch you need -es: des Hauses [ˈhaʊzəs], des Fußes. Short words often have -es (des Baumes, des Balles), longer words -s (des Fitnessraums, des Fußballplatzes needs -es). The -es is an unstressed [əs].",
  "items": [{"de": "des Baumes", "note": "BAU-mes"}, {"de": "des Hauses", "note": "HAU-ses, s → [z]"}, {"de": "des Spiels", "note": "short -s"}, {"de": "des Fußballplatzes", "note": "after tz → -es"}],
  "task": "Bilden Sie fünf Genitive mit Dingen in Ihrem Raum: „die Farbe des Tisches“ …"},
 real_life=[{"title": "Fundsachen", "context": "In der Schule nach dem Sport. / At school after PE.", "lines": [
   {"speaker": "Lehrerin", "text": "Wessen Jacke ist das?"}, {"speaker": "Tom", "text": "Das ist Lauras Jacke."},
   {"speaker": "Lehrerin", "text": "Und wem gehört diese Flasche?"}, {"speaker": "Mia", "text": "Meine! Danke."},
   {"speaker": "Lehrerin", "text": "Und der Schlüsselbund? – Ach, das ist ja mein eigener!"}]},
  {"title": "Nach dem Spiel", "context": "Zwei Fans sprechen über ein Fußballspiel. / Two fans talk.", "lines": [
   {"speaker": "Ali", "text": "Hast du das erste Tor des Spiels gesehen?"}, {"speaker": "Jan", "text": "Ja, der Torwart der Gäste hatte keine Chance."},
   {"speaker": "Ali", "text": "Die Taktik des Trainers war einfach super."}, {"speaker": "Jan", "text": "Stimmt. Das war das beste Spiel der Saison."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Schule und Sport", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Schatten", "shadow"], ["das Gewicht", "weight"], ["der Torwart", "goalkeeper"], ["die Mannschaft", "team"], ["die Kantine", "canteen"], ["der Eingang", "entrance"], ["der Schlüsselbund", "bunch of keys"], ["die Flagge", "flag"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wessen …?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wo steht Tour?", "options": ["im Schatten des Hauses", "im Schatten des Baumes", "in der Kantine"], "answer": 0, "explain": "„Tour steht im Schatten des Hauses.“", "t": t("im Schatten des Hauses")},
   {"q": "Wohin schlägt Janusch?", "options": ["in die Seite des Boxsacks", "auf den Ball", "auf den Tisch"], "answer": 0, "explain": "„Janusch schlägt in die Seite des Boxsacks.“", "t": t("Seite des Boxsacks")},
   {"q": "Was besprechen Janusch und Laura?", "options": ["die Taktik des Spiels", "das Essen der Kantine", "das Training"], "answer": 0, "explain": "„… die Taktik des Spiels.“", "t": t("die Taktik des Spiels")},
   {"q": "Wessen erstes Tor war es?", "options": ["des roten Teams", "des blauen Teams", "der Lehrerin"], "answer": 0, "explain": "„Das war das erste Tor des roten Teams.“", "t": t("des roten Teams")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Der Genitiv wird im Deutschen sehr oft benutzt.", "answer": False, "explain": "„… sehr selten benutzt …“", "t": t("sehr selten benutzt")},
   {"q": "Der Ball haut Camilla um.", "answer": True, "explain": "„Die Wucht des Balles haut Camilla um.“", "t": t("haut Camilla um")},
   {"q": "Der Schlüsselbund gehört Janusch.", "answer": False, "explain": "Er gehört der Lehrerin.", "t": t("Schlüsselbund der Lehrerin")},
   {"q": "Die Schule hat eine Fußballmannschaft.", "answer": True, "explain": "„Das ist die Fußballmannschaft der Schule.“", "t": t("Fußballmannschaft der Schule")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "des oder der?", "instruction_de": "Ergänzen Sie des oder der.", "instruction_en": "Fill in des or der.", "items": [
   {"q": "der Schatten ___ Baumes (der Baum)", "answers": ["des"], "explain": "maskulin → des."},
   {"q": "die Kantine ___ Schule (die Schule)", "answers": ["der"], "explain": "feminin → der."},
   {"q": "die Geräte ___ Fitnessraums (der Fitnessraum)", "answers": ["des"], "explain": "maskulin → des."},
   {"q": "das Netz ___ Tischtennisplatte (die Platte)", "answers": ["der"], "explain": "feminin → der."},
   {"q": "das Training ___ Spieler (Plural)", "answers": ["der"], "explain": "Plural → der."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Endungen am Nomen", "instruction_de": "Ergänzen Sie -s, -es oder nichts (–).", "instruction_en": "Fill in -s, -es or nothing (–).", "items": [
   {"q": "das Ende des Spiel___", "answers": ["s"], "explain": "neutral → -s."},
   {"q": "der Eingang des Haus___", "answers": ["es"], "explain": "nach s → -es."},
   {"q": "das Gewicht der Hantel___", "answers": ["–", "-", ""], "explain": "feminin → keine Endung."},
   {"q": "die Flagge Dänemark___", "answers": ["s"], "explain": "Ländername → -s."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Wessen? – Meine/Meiner", "instruction_de": "Ergänzen Sie Meine, Meiner oder Meins.", "instruction_en": "Fill in Meine, Meiner or Meins.", "items": [
   {"q": "Wessen Flasche ist das? – ___.", "answers": ["Meine"], "explain": "die Flasche → meine."},
   {"q": "Wessen Schlüsselbund ist das? – ___.", "answers": ["Meiner"], "explain": "der Schlüsselbund → meiner."},
   {"q": "Wessen Handy ist das? – ___.", "answers": ["Meins", "Meines"], "explain": "das Handy → meins."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["des Baumes.", "Das ist", "der Schatten"], "answer": "Das ist der Schatten des Baumes.", "alt": []},
   {"words": ["Flasche", "Wessen", "das?", "ist"], "answer": "Wessen Flasche ist das?", "alt": []},
   {"words": ["ist", "Das Gewicht", "10 Kilo.", "der Hantel"], "answer": "Das Gewicht der Hantel ist 10 Kilo.", "alt": []},
   {"words": ["Flasche.", "Das ist", "Camillas"], "answer": "Das ist Camillas Flasche.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Grammatik", "title_de": "Gesprochen oder geschrieben?", "instruction_de": "Welche Form ist gesprochen (von + Dativ)?", "instruction_en": "Which form is spoken German (von + dative)?", "items": [
   {"q": "the teacher's keys", "options": ["der Schlüsselbund von der Lehrerin", "der Schlüsselbund der Lehrerin", "der Lehrerin Schlüsselbund"], "answer": 0, "explain": "von + Dativ = gesprochen.", "t": t("Schlüsselbund der Lehrerin")},
   {"q": "the team's training", "options": ["das Training von der Mannschaft", "das Training der Mannschaft", "der Mannschaft Training"], "answer": 0, "explain": "von + Dativ.", "t": t("Training der Fußballmannschaft")},
   {"q": "Camilla's bottle", "options": ["die Flasche von Camilla", "Camillas Flasche", "die Flasche Camilla"], "answer": 0, "explain": "von + Name = gesprochen.", "t": t("Camillas Flasche")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Schule / mein Arbeitsplatz", "instruction_de": "Beschreiben Sie Ihre Schule oder Ihren Arbeitsplatz wie im Video (80–100 Wörter). Benutzen Sie mindestens acht Genitive.", "instruction_en": "Describe your school or workplace with eight genitives.",
   "items": [{"q": "Räume – Dinge – Personen – Besitz"}],
   "model": "Das ist meine Sprachschule. Der Eingang der Schule ist in einer kleinen Straße. Im ersten Stock ist das Büro der Direktorin. Daneben liegt die Bibliothek der Schule mit vielen Büchern. Das Fenster des Klassenzimmers ist groß, und man sieht den Park der Stadt. Der Tisch unserer Lehrerin steht vorne. In der Pause trinken wir Kaffee in der Küche des Instituts. Gestern lag dort ein Handy. Wessen Handy war das? Es war das Handy meines Kollegen Omar. Die Atmosphäre der Schule gefällt mir sehr."}],
 speaking_mission={"goal": "Spiel: Wessen …? Sammeln Sie Gegenstände von allen Personen und fragen Sie, wem sie gehören. / Whose is it?",
  "prep": ["Jede Person legt einen Gegenstand auf den Tisch.", "Eine Person nimmt einen Gegenstand und fragt: Wessen … ist das?", "Antworten Sie mit Genitiv oder Possessivpronomen."],
  "starters": ["Wessen … ist das?", "Das ist …s …", "Meine! / Meiner! / Meins!", "Das ist der/die/das … der Lehrerin / des Lehrers.", "Wem gehört …?"],
  "checklist": ["I used Wessen?", "I used des / der correctly.", "I used a name + s.", "I answered with Meine/Meiner/Meins."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Welche Frage beantwortet der Genitiv?", "a": "Wessen?"}, {"q": "der Schatten ___ Baumes", "a": "des"}, {"q": "die Kantine ___ Schule", "a": "der"},
   {"q": "Camilla + Flasche (Genitiv)?", "a": "Camillas Flasche"}, {"q": "Gesprochene Alternative zum Genitiv?", "a": "von + Dativ"}, {"q": "Wessen Schlüsselbund? – ___", "a": "Meiner"}, {"q": "Genitiv von „das Haus“?", "a": "des Hauses"}],
  "can_do": ["I can ask Wessen?", "I can form the genitive with des/der and -s/-es.", "I can use names in the genitive.", "I know when people use von + dative instead."]},
 sprachmemo={"prompts": ["Beschreiben Sie fünf Dinge in Ihrem Zimmer mit Genitiv.", "Wessen Handy ist das neueste in Ihrer Familie?", "Beschreiben Sie den Eingang Ihres Hauses.", "Was ist die schönste Flagge der Welt für Sie? Warum?"]},
 culture_note={"title": "Der Genitiv – stirbt er aus?", "text": "The genitive has been in retreat in spoken German for centuries. In everyday speech, people say 'das Auto von meinem Vater' or, in some regions, 'meinem Vater sein Auto'. In 2004, the journalist Bastian Sick wrote a bestselling book with the title 'Der Dativ ist dem Genitiv sein Tod' (the dative is the death of the genitive), a joke that uses exactly this colloquial construction. In writing, however, the genitive is alive and well: in newspapers, official letters and after prepositions like wegen, trotz, während, innerhalb and außerhalb. For B1 learners it is important to understand it and to use it in written texts."})
