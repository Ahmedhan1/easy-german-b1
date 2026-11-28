"""ep054 – Easy German Grammar - Prepositions: in, an, auf, unter, über, vor..."""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(54, "G3MeDOYgeO4", "Easy German Grammar - Prepositions: in, an, auf, unter, über, vor...", 376)
S, IS = "Sprecherin", "Isabelle"
c.U = [
 (S, "Hallo Leute! Heute fangen wir an, mit euch die Präpositionen zu lernen. Ihr wisst: Wenn ihr ein Verb habt, dann müsst ihr unbedingt den passenden Fall dazu lernen. Wenn ihr Präpositionen lernt, ist es noch einfacher, weil nach jeder Präposition ein bestimmter Fall kommt."),
 (S, "Heute lernt ihr eure ersten Präpositionen: in, an, auf, unter, über, vor, hinter, neben und zwischen. Diese Präpositionen beschreiben die Relationen eines Gegenstandes zu einem anderen Gegenstand."),
 (S, "Diese Präpositionen gehen entweder mit dem Dativ oder mit dem Akkusativ. Das hängt davon ab, ob ein Gegenstand zum Beispiel auf einem Tisch steht oder ob er auf den Tisch hingelegt wird. Heute lernen wir die Präpositionen mit dem Dativ, und wir fangen jetzt erst mal mit „in“ an."),
 (S, "Justina ist in der Kirche. Wo ist Justina? Justina ist in der Kirche."),
 (S, "Justina ist in dem Geschäft. Justina ist im Geschäft. Wo ist Justina? Justina ist im Geschäft."),
 (S, "Justina ist in einem Café. Wo ist Justina? Justina ist in einem Café."),
 (S, "Justina lehnt an der Säule. Was macht Justina? Justina lehnt an der Säule."),
 (S, "Justina steht an dem Telefon. Justina steht am Telefon. Wo steht Justina? Justina steht am Telefon. Und was macht sie da? Justina telefoniert."),
 (S, "Justina sitzt an dem Tisch. Justina sitzt am Tisch. Wo ist Justina? Justina ist am Tisch."),
 (S, "Justina ist im Schrank. Wo ist Justina? Justina ist im Schrank."),
 (S, "Justina sitzt auf dem Tisch. Wo ist Justina? Justina sitzt auf dem Tisch."),
 (S, "Justina steht auf der Treppe. Wo ist Justina? Justina steht auf der Treppe."),
 (S, "Justina schläft auf der Bank. Wo schläft Justina? Justina schläft auf der Bank."),
 (S, "Justina liegt unter dem Tisch. Wo ist Justina? Justina liegt unter dem Tisch. Justina sitzt unter dem Tisch."),
 (S, "Justina steht unter der Treppe. Wo steht Justina? Justina steht unter der Treppe."),
 (S, "Justina steht über Isabelle. Wer steht über dir?"), (IS, "Justina steht über mir."),
 (S, "Der Korb schwebt über dem Mülleimer. Worüber schwebt der Korb? Der Korb schwebt über dem Mülleimer."),
 (S, "Justina hängt über dem Boden. Wo ist Justina? Justina hängt über dem Boden."),
 (S, "Justina steht vor dem Motorrad. Wo steht Justina? Justina steht vor dem Motorrad."),
 (S, "Justina steht vor dem Schaufenster. Wo steht Justina? Justina steht vor dem Schaufenster."),
 (S, "Justina steht vor der Tür. Wo steht Justina? Justina steht vor der Tür."),
 (S, "Justina steht hinter dem Schild. Wo steht Justina? Justina steht hinter dem Schild."),
 (S, "Justina steht hinter dem Tisch. Wo steht Justina? Justina steht hinter dem Tisch."),
 (S, "Justina versteckt sich hinter der Pflanze. Wo ist Justina? Justina versteckt sich hinter der Pflanze."),
 (S, "Justina steht zwischen den Fahrrädern. Wo steht Justina? Justina steht zwischen den Fahrrädern."),
 (S, "Justina steht zwischen den Büschen. Wo steht Justina? Justina steht zwischen den Büschen."),
 (S, "Justina steht zwischen den Polizeiautos. Wo steht Justina? Justina steht zwischen den Polizeiautos."),
 (S, "Justina steht neben dem Brunnen. Wo steht Justina? Justina steht neben dem Brunnen."),
 (S, "Justina steht neben dem Bus. Wo steht Justina? Justina steht neben dem Bus."),
]
for a in [(0, "(whole video)", "(edited)", "Early Easy German grammar drill; each sentence is repeated two or three times in the video. Repetitions are shortened in print.", "high"),
          (91, "in einem CFF … im CFE … in einem Kaffee", "in einem Café", "ASR", "high"), (233, "wo ist ja", "Wo ist Justina?", "ASR", "high"),
          (20, "eure ersten acht Präpositionen", "eure ersten Präpositionen", "The speaker says 'eight' but lists nine; the number is omitted", "high")]:
    c.log(*a)
V = c.vocab
V("Präposition", "Nomen", "preposition", "Heute fangen wir an, mit euch die Präpositionen zu lernen.", "„Auf“ ist eine Präposition.", article="die", plural="die Präpositionen", group="Grammatik")
V("passend", "Adj.", "matching, suitable", "dann müsst ihr unbedingt den passenden Fall dazu lernen", "Ich suche passende Schuhe zum Kleid.", group="Grammatik", note="passen")
V("Gegenstand", "Nomen", "object, thing", "die Relationen eines Gegenstandes zu einem anderen Gegenstand", "Auf dem Tisch liegen viele Gegenstände.", article="der", plural="die Gegenstände", group="Grammatik")
V("hinlegen", "Verb, trennbar", "to put down, to lay down", "ob er auf den Tisch hingelegt wird", "Leg das Buch bitte auf den Tisch hin.", group="Positionsverben", forms="legt hin – hat hingelegt", note="sich hinlegen = to lie down")
V("Kirche", "Nomen", "church", "Justina ist in der Kirche.", "Die Kirche ist sehr alt.", article="die", plural="die Kirchen", group="Stadt")
V("Geschäft", "Nomen", "shop; business", "Justina ist im Geschäft.", "Das Geschäft öffnet um neun.", article="das", plural="die Geschäfte", group="Stadt")
V("lehnen an", "Verb + Präp.", "to lean against", "Justina lehnt an der Säule.", "Das Fahrrad lehnt an der Wand.", group="Positionsverben", forms="lehnt – hat gelehnt")
V("Säule", "Nomen", "pillar, column", "Justina lehnt an der Säule.", "Das Gebäude hat viele Säulen.", article="die", plural="die Säulen", group="Stadt", note="Recycled from chapter 29")
V("Schrank", "Nomen", "cupboard, wardrobe", "Justina ist im Schrank.", "Die Teller sind im Schrank.", article="der", plural="die Schränke", group="Möbel")
V("Treppe", "Nomen", "stairs", "Justina steht auf der Treppe.", "Er sitzt auf der Treppe.", article="die", plural="die Treppen", group="Haus", note="Recycled from chapter 49")
V("Bank", "Nomen", "bench; bank", "Justina schläft auf der Bank.", "Wir sitzen auf einer Bank im Park.", article="die", plural="die Bänke / die Banken", group="Stadt", note="die Bänke (benches) – die Banken (banks)")
V("schweben", "Verb", "to float, to hover", "Der Korb schwebt über dem Mülleimer.", "Der Ballon schwebt über der Stadt.", group="Positionsverben", forms="schwebt – hat geschwebt")
V("Korb", "Nomen", "basket", "Der Korb schwebt über dem Mülleimer.", "Im Korb liegen Äpfel.", article="der", plural="die Körbe", group="Alltag", note="Körbchen (chapter 45)")
V("Mülleimer", "Nomen", "bin, rubbish bin", "über dem Mülleimer", "Wirf das in den Mülleimer!", article="der", plural="die Mülleimer", group="Haushalt")
V("hängen", "Verb", "to hang", "Justina hängt über dem Boden.", "Das Bild hängt an der Wand.", group="Positionsverben", forms="hängt – hat gehangen", note="hängen (wo?) – hing – gehangen / hängen (wohin?) – hängte – gehängt")
V("Boden", "Nomen", "floor, ground", "Justina hängt über dem Boden.", "Die Tasche liegt auf dem Boden.", article="der", plural="die Böden", group="Haus")
V("Schaufenster", "Nomen", "shop window", "Justina steht vor dem Schaufenster.", "Im Schaufenster sind schöne Schuhe.", article="das", plural="die Schaufenster", group="Stadt")
V("Schild", "Nomen", "sign", "Justina steht hinter dem Schild.", "Auf dem Schild steht „Ausgang“.", article="das", plural="die Schilder", group="Stadt")
V("sich verstecken", "Verb, refl.", "to hide", "Justina versteckt sich hinter der Pflanze.", "Die Katze versteckt sich unter dem Bett.", group="Positionsverben", forms="versteckt sich – hat sich versteckt", note="das Versteck")
V("Pflanze", "Nomen", "plant", "hinter der Pflanze", "Die Pflanze braucht viel Licht.", article="die", plural="die Pflanzen", group="Natur")
V("Busch", "Nomen", "bush", "Justina steht zwischen den Büschen.", "Hinter dem Busch ist ein Vogel.", article="der", plural="die Büsche", group="Natur")
V("Polizeiauto", "Nomen", "police car", "Justina steht zwischen den Polizeiautos.", "Vor der Bank stehen zwei Polizeiautos.", article="das", plural="die Polizeiautos", group="Verkehr")
V("Brunnen", "Nomen", "fountain; well", "Justina steht neben dem Brunnen.", "Wir treffen uns am Brunnen.", article="der", plural="die Brunnen", group="Stadt")
V("telefonieren", "Verb", "to make a phone call", "Justina telefoniert.", "Ich telefoniere gerade mit meiner Mutter.", group="Kommunikation", forms="telefoniert – hat telefoniert")
V("Relation", "Nomen", "relation, relationship", "Diese Präpositionen beschreiben die Relationen eines Gegenstandes", "Die Präposition zeigt die Relation zwischen zwei Dingen.", article="die", plural="die Relationen", level="extra", group="Grammatik")
c.grammar_new("wechselpraep_dativ", "Wechselpräpositionen: Wo? → Dativ", "Two-way prepositions: Wo? → dative",
 "Nine prepositions can take the dative or the accusative: in, an, auf, unter, über, vor, hinter, neben, zwischen. When they describe a LOCATION (Wo?), they take the dative: Justina ist in der Kirche / sitzt auf dem Tisch / steht zwischen den Fahrrädern. Contractions: in dem → im, an dem → am. Dative plural nouns get -n: zwischen den Büschen, den Fahrrädern.",
 {"head": ["Präposition", "Beispiel (Wo? + Dativ)"], "rows": [["in", "in der Kirche, im Geschäft"], ["an", "an der Säule, am Telefon"], ["auf", "auf dem Tisch, auf der Bank"], ["unter", "unter dem Tisch, unter der Treppe"], ["über", "über dem Mülleimer"], ["vor", "vor dem Motorrad, vor der Tür"], ["hinter", "hinter dem Schild, hinter der Pflanze"], ["neben", "neben dem Brunnen, neben dem Bus"], ["zwischen", "zwischen den Fahrrädern"]]},
 ["Justina ist in der Kirche.", "Justina sitzt auf dem Tisch.", "Justina steht zwischen den Fahrrädern."],
 ["Das Handy liegt neben dem Laptop.", "Die Katze schläft unter dem Sofa.", "Wir warten vor dem Kino."],
 "Wo? (location) → Dativ: Ich bin in der Küche. Wohin? (direction) → Akkusativ: Ich gehe in die Küche. Don't forget the dative plural -n: zwischen den Büschen.",
 [{"q": "Justina ist in ___ Kirche. (die)", "a": "der"}, {"q": "Er sitzt ___ Tisch. (an + dem)", "a": "am"}, {"q": "zwischen den Fahrräd___", "a": "ern"}])
c.grammar_new("positionsverben", "Liegen/legen, stehen/stellen, sitzen/setzen, hängen", "Position verbs: state (Wo? + Dativ) vs. action (Wohin? + Akkusativ)",
 "German distinguishes position (state, Wo? + Dativ) and putting something somewhere (action, Wohin? + Akkusativ): liegen – legen, stehen – stellen, sitzen – setzen, hängen – hängen. State verbs are strong (liegen, lag, gelegen), action verbs are weak (legen, legte, gelegt). As the video says: it depends whether something stands ON a table (dative) or is put ONTO the table (accusative).",
 {"head": ["Wo? (Zustand + Dativ)", "Wohin? (Handlung + Akkusativ)"], "rows": [["Das Buch liegt auf dem Tisch.", "Ich lege das Buch auf den Tisch."], ["Die Flasche steht im Schrank.", "Ich stelle die Flasche in den Schrank."], ["Sie sitzt auf der Bank.", "Sie setzt sich auf die Bank."], ["Das Bild hängt an der Wand.", "Ich hänge das Bild an die Wand."]]},
 ["Das hängt davon ab, ob ein Gegenstand zum Beispiel auf einem Tisch steht oder ob er auf den Tisch hingelegt wird.", "Justina liegt unter dem Tisch.", "Justina hängt über dem Boden."],
 ["Der Schlüssel liegt auf dem Regal.", "Leg den Schlüssel bitte auf das Regal!", "Wir setzen uns neben den Brunnen."],
 "legen, stellen, setzen, hängen (action) always have an object (or a reflexive pronoun: sich setzen). liegen, stehen, sitzen, hängen (state) have no object.",
 [{"q": "Das Buch ___ auf dem Tisch. (state)", "a": "liegt"}, {"q": "Ich ___ das Buch auf den Tisch. (action)", "a": "lege"}, {"q": "Sie setzt sich auf ___ Bank. (die, Wohin?)", "a": "die"}])
c.grammar_lib("da_woerter", ["Das hängt davon ab, ob ein Gegenstand zum Beispiel auf einem Tisch steht", "Worüber schwebt der Korb?"],
 new=["Wo liegt das Handy? – Daneben.", "Worauf sitzt du? – Auf dem Stuhl.", "Wovor steht sie? – Vor der Tür."],
 note="Questions about things with prepositions: wo(r) + Präposition (worüber, worauf, wovor). Answers can use da-words: darüber, darauf, davor, daneben, dahinter, dazwischen.",
 title_en="Worüber? Worauf? – darüber, daneben, dazwischen")
t = c.t
c.write(
 title_de="Wo ist Justina?", title_en="Two-way prepositions with the dative",
 hook="Justina is in a church, leans against a pillar, sits on a table, sleeps on a bench, hangs above the ground, hides behind a plant and stands between police cars: a classic Easy German drill for the nine two-way prepositions – and the B1 key to them: Wo? or Wohin?",
 study_time_min=120,
 outcomes=[{"de": "Ich kenne die neun Wechselpräpositionen.", "en": "I know the nine two-way prepositions."},
  {"de": "Ich kann mit Wo? + Dativ Orte beschreiben.", "en": "I can describe locations with Wo? + dative."},
  {"de": "Ich unterscheide liegen/legen, stehen/stellen, sitzen/setzen.", "en": "I distinguish position verbs."},
  {"de": "Ich kann einen Raum beschreiben.", "en": "I can describe a room."},
  {"de": "Ich kann mit worüber, darauf usw. fragen und antworten.", "en": "I can ask and answer with wo(r)-/da(r)-words."}],
 toc={"kommunikation": ["Orte beschreiben", "Dinge suchen und finden", "einen Raum beschreiben"], "wortschatz": ["Stadt", "Haus und Möbel", "Positionsverben"], "grammatik": ["Wechselpräpositionen + Dativ", "liegen/legen, stehen/stellen …", "worauf? – darauf"], "aussprache": ["im, am – Verschmelzungen"], "landeskunde": "Wo ist was? Wegbeschreibungen in Deutschland", "film": "Easy German Grammar - Prepositions"},
 meet_episode={"intro": "In one of the earliest Easy German grammar videos, Justina shows the nine two-way prepositions all over the city: in a church, at a phone, on a bench, under the stairs, in front of a motorbike, behind a plant, between bikes and next to a fountain. Every sentence is followed by the question 'Wo ist Justina?'.",
  "speakers": ["Justina", "Isabelle"], "format": "Grammar drill with many repetitions; ideal for listening and repeating.",
  "before_watch": ["Where is your phone right now?", "Which prepositions of place do you know?", "What is the difference between 'liegen' and 'legen'?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which question is repeated after each example?", "options": ["Wo ist Justina?", "Wohin geht Justina?", "Wer ist Justina?"], "answer": 0},
   {"q": "Which case is used in all examples?", "options": ["Dative", "Accusative", "Genitive"], "answer": 0},
   {"q": "What does the case depend on?", "options": ["Whether something is somewhere or is put somewhere", "The gender of the person", "The tense"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Justina lean against?", "options": ["A pillar", "A wall", "A tree"], "answer": 0, "t": t("lehnt an der Säule")},
   {"q": "Where does Justina sleep?", "options": ["On a bench", "In a bed", "Under the table"], "answer": 0, "t": t("auf der Bank")},
   {"q": "What floats above the bin?", "options": ["A basket", "A ball", "A bag"], "answer": 0, "t": t("Der Korb schwebt")},
   {"q": "Where does Justina hide?", "options": ["Behind a plant", "Behind a car", "In the cupboard"], "answer": 0, "t": t("hinter der Pflanze")},
   {"q": "What is Justina standing between?", "options": ["Bikes, bushes and police cars", "Trees and houses", "People"], "answer": 0, "t": t("zwischen den Polizeiautos")}]}},
 vocab_map={"title": "Wo ist was?", "groups": [
   {"label": "In der Stadt", "items": ["die Kirche", "das Geschäft", "die Säule", "die Bank", "das Schaufenster", "das Schild", "der Brunnen", "das Polizeiauto"]},
   {"label": "Haus und Dinge", "items": ["der Schrank", "die Treppe", "der Boden", "der Korb", "der Mülleimer", "die Pflanze", "der Busch", "der Gegenstand"]},
   {"label": "Position", "items": ["lehnen an", "hängen", "schweben", "sich verstecken", "hinlegen", "telefonieren"]},
   {"label": "Grammatik", "items": ["die Präposition", "passend", "die Relation"]}]},
 pronunciation={"focus": "Verschmelzungen: im, am, ins, ans", "explanation": "Some prepositions merge with the article: in dem → im, an dem → am, in das → ins, an das → ans. In speech these short forms are normal; the long forms are used for emphasis (in DEM Geschäft, nicht in dem anderen). Note: zum, zur, beim, vom work the same way.",
  "items": [{"de": "im Geschäft", "note": "= in dem Geschäft (Wo?)"}, {"de": "am Telefon", "note": "= an dem Telefon"}, {"de": "ins Geschäft", "note": "= in das Geschäft (Wohin?)"}, {"de": "ans Telefon", "note": "= an das Telefon"}],
  "task": "Sagen Sie: „Ich bin im Café. – Ich gehe ins Café. Ich stehe am Fenster. – Ich gehe ans Fenster.“"},
 real_life=[{"title": "Wo ist mein Schlüssel?", "context": "Ein Paar sucht etwas. / A couple looks for something.", "lines": [
   {"speaker": "Tom", "text": "Hast du meinen Schlüssel gesehen?"}, {"speaker": "Ana", "text": "Liegt er nicht auf dem Tisch neben der Tür?"},
   {"speaker": "Tom", "text": "Nein, da liegt nur die Post."}, {"speaker": "Ana", "text": "Vielleicht steckt er in der Jacke. Die hängt an der Garderobe."},
   {"speaker": "Tom", "text": "Ah, da ist er! Zwischen den Handschuhen."}]},
  {"title": "Der Treffpunkt", "context": "Zwei Freunde am Telefon. / Two friends on the phone.", "lines": [
   {"speaker": "Lisa", "text": "Wo bist du? Ich stehe vor dem Kino."}, {"speaker": "Max", "text": "Ich sitze auf der Bank neben dem Brunnen."},
   {"speaker": "Lisa", "text": "Welcher Brunnen? Ich sehe nur einen Bus."}, {"speaker": "Max", "text": "Hinter dem Bus! Ich winke. – Siehst du mich jetzt?"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Säule", "pillar"], ["die Bank", "bench"], ["der Korb", "basket"], ["das Schaufenster", "shop window"], ["das Schild", "sign"], ["der Brunnen", "fountain"], ["sich verstecken", "to hide"], ["schweben", "to float"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wo ist Justina?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wo telefoniert Justina?", "options": ["am Telefon", "im Café", "auf der Treppe"], "answer": 0, "explain": "„Justina steht am Telefon … Justina telefoniert.“", "t": t("Justina telefoniert")},
   {"q": "Wo steht Justina über Isabelle?", "options": ["über ihr", "neben ihr", "hinter ihr"], "answer": 0, "explain": "„Justina steht über mir.“", "t": t("Justina steht über mir.")},
   {"q": "Wovor steht Justina?", "options": ["vor dem Motorrad", "vor dem Brunnen", "vor dem Schrank"], "answer": 0, "explain": "„Justina steht vor dem Motorrad.“", "t": t("vor dem Motorrad")},
   {"q": "Neben welchem Fahrzeug steht Justina am Ende?", "options": ["neben dem Bus", "neben dem Polizeiauto", "neben dem Fahrrad"], "answer": 0, "explain": "„Justina steht neben dem Bus.“", "t": t("neben dem Bus")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Nach jeder Präposition kommt ein bestimmter Fall.", "answer": True, "explain": "„… weil nach jeder Präposition ein bestimmter Fall kommt.“", "t": t("ein bestimmter Fall")},
   {"q": "Heute lernen wir die Präpositionen mit dem Akkusativ.", "answer": False, "explain": "Mit dem Dativ.", "t": t("mit dem Dativ")},
   {"q": "Justina ist im Schrank.", "answer": True, "explain": "„Justina ist im Schrank.“", "t": t("im Schrank")},
   {"q": "Justina versteckt sich hinter dem Bus.", "answer": False, "explain": "Hinter der Pflanze.", "t": t("hinter der Pflanze")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wo? + Dativ", "instruction_de": "Ergänzen Sie den Artikel im Dativ.", "instruction_en": "Fill in the dative article.", "items": [
   {"q": "Justina ist in ___ Kirche. (die)", "answers": ["der"], "explain": "die → der."},
   {"q": "Justina sitzt auf ___ Tisch. (der)", "answers": ["dem"], "explain": "der → dem."},
   {"q": "Justina steht zwischen ___ Fahrrädern. (die, Pl.)", "answers": ["den"], "explain": "Plural → den + -n."},
   {"q": "Justina steht vor ___ Schaufenster. (das)", "answers": ["dem"], "explain": "das → dem."},
   {"q": "Justina steht ___ Telefon. (an + dem)", "answers": ["am"], "explain": "an + dem = am."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Wo? oder Wohin?", "instruction_de": "Ergänzen Sie dem, den, der oder die.", "instruction_en": "Fill in.", "items": [
   {"q": "Das Buch liegt auf ___ Tisch. (Wo?)", "answers": ["dem"], "explain": "Wo? → Dativ."},
   {"q": "Ich lege das Buch auf ___ Tisch. (Wohin?)", "answers": ["den"], "explain": "Wohin? → Akkusativ."},
   {"q": "Sie sitzt auf ___ Bank. (Wo?)", "answers": ["der"], "explain": "die Bank → der (Dativ)."},
   {"q": "Sie setzt sich auf ___ Bank. (Wohin?)", "answers": ["die"], "explain": "Akkusativ."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "liegen oder legen?", "instruction_de": "Ergänzen Sie liegt/legt, steht/stellt, hängt.", "instruction_en": "Fill in.", "items": [
   {"q": "Das Handy ___ neben dem Laptop. (state)", "answers": ["liegt"], "explain": "Zustand → liegen."},
   {"q": "Er ___ das Handy neben den Laptop. (action)", "answers": ["legt"], "explain": "Handlung → legen."},
   {"q": "Die Flasche ___ im Kühlschrank. (state)", "answers": ["steht"], "explain": "Zustand → stehen."},
   {"q": "Das Bild ___ an der Wand. (state)", "answers": ["hängt"], "explain": "Zustand → hängen."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["an der Säule.", "Justina", "lehnt"], "answer": "Justina lehnt an der Säule.", "alt": []},
   {"words": ["sich", "Justina", "hinter der Pflanze.", "versteckt"], "answer": "Justina versteckt sich hinter der Pflanze.", "alt": []},
   {"words": ["über dem Mülleimer.", "Der Korb", "schwebt"], "answer": "Der Korb schwebt über dem Mülleimer.", "alt": []},
   {"words": ["Justina?", "Wo", "steht"], "answer": "Wo steht Justina?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Grammatik", "title_de": "Welche Präposition?", "instruction_de": "Wählen Sie die passende Präposition.", "instruction_en": "Choose the right preposition.", "items": [
   {"q": "Justina schläft ___ der Bank.", "options": ["auf", "unter", "zwischen"], "answer": 0, "explain": "auf der Bank.", "t": t("schläft auf der Bank")},
   {"q": "Justina liegt ___ dem Tisch.", "options": ["unter", "an", "in"], "answer": 0, "explain": "unter dem Tisch.", "t": t("liegt unter dem Tisch")},
   {"q": "Justina steht ___ dem Brunnen.", "options": ["neben", "in", "über"], "answer": 0, "explain": "neben dem Brunnen.", "t": t("neben dem Brunnen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Zimmer", "instruction_de": "Beschreiben Sie Ihr Zimmer (70–90 Wörter). Benutzen Sie mindestens sieben verschiedene Wechselpräpositionen mit Dativ und die Verben liegen, stehen, hängen.", "instruction_en": "Describe your room with seven two-way prepositions.",
   "items": [{"q": "Möbel – Dinge – wo?"}],
   "model": "Mein Zimmer ist klein, aber gemütlich. Das Bett steht an der Wand neben dem Fenster. Über dem Bett hängt ein großes Foto von meiner Familie. Vor dem Fenster steht mein Schreibtisch, und auf dem Schreibtisch liegen mein Laptop und viele Bücher. Unter dem Schreibtisch steht ein Korb für Papier. Zwischen dem Schrank und der Tür steht eine große Pflanze. Hinter der Tür hängen meine Jacken. Und im Schrank? Dort ist leider viel Chaos!"}],
 speaking_mission={"goal": "Spiel: „Wo ist …?“ – Verstecken Sie einen Gegenstand im Raum, die anderen raten mit Ja/Nein-Fragen. / Hide and guess.",
  "prep": ["Eine Person versteckt (gedanklich) einen Gegenstand.", "Die anderen fragen: Ist er unter dem Tisch? Liegt er im Schrank?", "Antworten nur mit Ja oder Nein."],
  "starters": ["Ist er/sie/es unter dem …?", "Liegt er auf der …?", "Steht es zwischen den …?", "Hängt es an der …?", "Ja! / Nein, aber du bist nah dran."],
  "checklist": ["I used the dative after the preposition.", "I used liegen, stehen, hängen correctly.", "I used im / am.", "I used six different prepositions."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Nenne die neun Wechselpräpositionen.", "a": "in, an, auf, unter, über, vor, hinter, neben, zwischen"}, {"q": "Wo? → welcher Fall?", "a": "Dativ"}, {"q": "Wohin? → welcher Fall?", "a": "Akkusativ"},
   {"q": "in + dem = ?", "a": "im"}, {"q": "Das Buch ___ auf dem Tisch. (liegen/legen)", "a": "liegt"}, {"q": "zwischen den Büsch___", "a": "en"}, {"q": "Worüber schwebt der Korb?", "a": "über dem Mülleimer"}],
  "can_do": ["I know the nine two-way prepositions.", "I use the dative for locations.", "I distinguish position verbs.", "I can describe a room."]},
 sprachmemo={"prompts": ["Beschreiben Sie, wo die Dinge auf Ihrem Schreibtisch liegen und stehen.", "Wo sind Sie gerade? Beschreiben Sie den Ort.", "Wo treffen Sie Freunde in Ihrer Stadt? Beschreiben Sie den Treffpunkt.", "Verstecken Sie etwas und beschreiben Sie, wo es ist."]},
 culture_note={"title": "Wegbeschreibungen in Deutschland", "text": "When Germans describe where something is, they are usually very precise: 'Die Apotheke ist neben der Bank, gegenüber vom Brunnen, zwischen dem Bäcker und dem Café.' Typical landmarks in German towns are the church (Kirche), the town hall (Rathaus), the market square (Marktplatz) with its fountain (Brunnen) and the main station. Many meeting points are named after such landmarks, for example 'unter der Uhr' at the station or 'am Brunnen' in the old town. The two-way prepositions in this video are therefore among the most frequently used words in everyday German."})
