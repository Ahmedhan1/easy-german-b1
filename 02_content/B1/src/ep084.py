"""ep084 – German Verbs: Stellen and its Prefix-Combinations | Super Easy German (150)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(84, "CcWkEP3Dw8E", "German Verbs: Stellen and its Prefix-Combinations | Super Easy German (150)", 368,
            ads=[(244, 266, "Easy German podcast and membership plug"), (331, 353, "Vocabulary app plug")])
H, J = "Cari", "Janusz"
c.U = [
 (H, "Hallo, Leute! Heute drehen wir wieder ein Video aus unserer Reihe über die wichtigsten deutschen Verben für euch. Es geht heute um das Verb „stellen“. Mit dem Verb „stellen“ werden auch viele weitere Verben durch das Hinzufügen eines Präfixes gebildet, wie zum Beispiel „hinstellen“ oder „ausstellen“."),
 (H, "Daher stellen wir euch zunächst das Verb „stellen“ mit der Präsens-Konjugation vor und werden euch danach noch einige Beispiele von Verben zeigen, die aus dem Verb „stellen“ und einem Präfix gebildet werden. Los geht's! Habt ihr gerade gemerkt, dass ich in dem Intro sogar schon eine Kombination mit dem Verb „stellen“ genutzt habe? „Vorstellen“. Dann geht's jetzt los!"),
 (H, "Ich stelle, du stellst, er, sie, es stellt, wir stellen, ihr stellt, sie stellen."),
 (H, "Janusz stellt die Milch auf den Tisch. Neben die Milch stellt er zwei Tassen.", unc("Scene descriptions partly unclear in the captions")), (J, "Stellst du die Milch bitte in den Kühlschrank?"), (H, "Ich stelle den Kaktus auf die Fensterbank."),
 (H, "Seit wann stellen wir die dreckigen Schuhe auf den Tisch? Stell sie auf den Boden!", unc("ASR: 'stellen ihm auf dem boden oder werfe sie auf dem boden'")),
 (H, "Vorstellen: Ich möchte mich noch bei den neuen Nachbarn vorstellen."),
 (H, "Abstellen und wegstellen: Janusz stellt die Möbel auf der Palette ab. Aber so komme ich ja an gar nichts mehr dran! Kannst du das bitte wieder wegstellen?", unc("ASR: 'mal so komme ich ja an gar nichts mehr dran kannst du dir immer wieder weg stellen'")),
 (H, "Zusammenstellen: Wir sind jetzt am Strand, und ich habe unser kleines Picknick zusammengestellt."),
 (H, "Ein Bein stellen: Hast du mir gerade ein Bein gestellt?"), (H, "Hinstellen: Aber erst mal muss ich das Bier hinstellen.", unc("Context sentence unclear")),
 (H, "Aufstellen: Jetzt müssen wir erst mal den Strandschirm aufstellen.", unc("ASR: 'das strand so vor aufstellen'")),
 (H, "Unterstellen: Es soll gleich regnen, also stelle ich mich lieber unter."),
 (H, "Sich anstellen: Janusz ist offensichtlich kalt, dabei ist es überhaupt nicht kalt. Der soll sich mal nicht so anstellen!", unc("ASR: 'mit ist offensichtlich kalt'")),
 (H, "Anstellen: Ich stelle das Radio an."),
 (H, "Sich anstellen: Es gibt Mittagessen. Ich stelle mich an."),
 (H, "Bestellen und durchstellen: Hallo, ich würde gerne zwei Pizzen bestellen. Zweimal Margherita. Können Sie die zum Strand bringen? Wie, das geht nicht? Also, wenn das nicht geht, dann stellen Sie mich mal bitte zu Ihrem Manager durch!", unc("Phone sketch partly unclear")),
 (H, "Darstellen und nachstellen: Was soll das denn darstellen?"), (J, "Ich glaube, wir stellen einen Film nach.", unc("ASR: 'ich glaube mit in einem film nachstellen'")),
 (H, "So, das war unsere kleine Episode über das Verb „stellen“ und die vielen Kombinationen mit diesem Verb. Ihr habt euch sicher gefragt: Kann man nicht in vielen Situationen auch das Wort „legen“ benutzen? Wie zum Beispiel: Janusz legt die Milch auf den Tisch. Dazu werden wir bald noch ein weiteres Video veröffentlichen, also seid gespannt!"),
 (H, "Übrigens: „Janusz legt die Milch auf den Tisch“ wäre nicht richtig. Dann würde die Milch nämlich auslaufen."),
]
for a in [(0, "(whole video)", "(edited)", "Super Easy German verb episode with short sketches. Lower-case auto captions are weak ('werk/werben' for Verb/Verben); example sentences are restored only where the meaning is clear from the scene and the verb shown on screen; uncertain ones are flagged.", "medium"),
          (0, "werben … werk", "Verben … Verb", "ASR (systematic)", "high"), (81, "das boot auf meinen kopf", "(omitted)", "Unintelligible fragment", "low"),
          (162, "eigentlich ist", "(omitted)", "Fragment", "low"), (176, "es ist super wenn ich am strand muss mir mal gemalt zusammenbinden", "(omitted)", "Unintelligible", "low"),
          (240, "hallo hallo karin anel hadzic im podcast im radio nein …", "(omitted)", "Sketch leading into the podcast plug", "medium"),
          (266, "wir stellen und durch", "(omitted)", "Fragment", "low"), (324, "mit schlägt sie mich auf den tisch", "Janusz legt die Milch auf den Tisch", "ASR; the joke is about 'legen' vs 'stellen'", "medium")]:
    c.log(*a)
V = c.vocab
V("stellen", "Verb", "to put (upright), to place", "Janusz stellt die Milch auf den Tisch.", "Ich stelle die Flasche in den Kühlschrank.", group="Verben", forms="stellt – hat gestellt", note="Position: stehen (wo?) – stellen (wohin?)")
V("hinzufügen", "Verb, trennbar", "to add", "durch das Hinzufügen eines Präfixes", "Füge noch etwas Salz hinzu.", group="Grammatik", forms="fügt hinzu – hat hinzugefügt")
V("bilden", "Verb", "to form", "die aus dem Verb „stellen“ und einem Präfix gebildet werden", "Bilden Sie einen Satz.", group="Grammatik", forms="bildet – hat gebildet")
V("hinstellen", "Verb, trennbar", "to put down (somewhere)", "Aber erst mal muss ich das Bier hinstellen.", "Stell die Tasche einfach da hin.", group="Verben", forms="stellt hin – hat hingestellt")
V("ausstellen", "Verb, trennbar", "to exhibit; to issue; to switch off", "wie zum Beispiel „hinstellen“ oder „ausstellen“", "Das Museum stellt moderne Kunst aus.", group="Verben", forms="stellt aus – hat ausgestellt", note="die Ausstellung")
V("sich vorstellen", "Verb, reflexiv, trennbar", "to introduce oneself", "Ich möchte mich noch bei den neuen Nachbarn vorstellen.", "Darf ich mich kurz vorstellen?", group="Verben", forms="stellt sich vor – hat sich vorgestellt", note="Recycled from chapter 72 (sich etwas vorstellen = imagine)")
V("Fensterbank", "Nomen", "windowsill", "Ich stelle den Kaktus auf die Fensterbank.", "Auf der Fensterbank stehen Pflanzen.", article="die", plural="die Fensterbänke", group="Wohnen")
V("Kühlschrank", "Nomen", "fridge", "Stellst du die Milch bitte in den Kühlschrank?", "Der Kühlschrank ist leer.", article="der", plural="die Kühlschränke", group="Wohnen")
V("abstellen", "Verb, trennbar", "to put down, to park, to store", "Janusz stellt die Möbel auf der Palette ab.", "Du kannst dein Fahrrad im Hof abstellen.", group="Verben", forms="stellt ab – hat abgestellt")
V("wegstellen", "Verb, trennbar", "to put away", "Kannst du das bitte wieder wegstellen?", "Stell das Geschirr bitte weg.", group="Verben", forms="stellt weg – hat weggestellt")
V("zusammenstellen", "Verb, trennbar", "to put together, to compile", "und ich habe unser kleines Picknick zusammengestellt", "Ich stelle eine Liste zusammen.", group="Verben", forms="stellt zusammen – hat zusammengestellt")
V("jemandem ein Bein stellen", "Ausdruck", "to trip someone up", "Hast du mir gerade ein Bein gestellt?", "Er hat mir im Fußball ein Bein gestellt.", level="expression", group="Verben", note="auch übertragen: jemandem schaden")
V("aufstellen", "Verb, trennbar", "to set up, to put up", "Jetzt müssen wir erst mal den Strandschirm aufstellen.", "Wir stellen das Zelt auf.", group="Verben", forms="stellt auf – hat aufgestellt")
V("sich unterstellen", "Verb, reflexiv, trennbar", "to take shelter", "also stelle ich mich lieber unter", "Bei Regen stellen wir uns unter.", group="Verben", forms="stellt sich unter – hat sich untergestellt")
V("offensichtlich", "Adj./Adv.", "obviously", "Janusz ist offensichtlich kalt", "Er ist offensichtlich müde.", group="Sprache")
V("sich anstellen", "Verb, reflexiv, trennbar", "to queue; to make a fuss", "Der soll sich mal nicht so anstellen!", "Ich stelle mich an der Kasse an.", group="Verben", forms="stellt sich an – hat sich angestellt", note="zwei Bedeutungen: Schlange stehen / sich zieren")
V("anstellen", "Verb, trennbar", "to switch on; to employ", "Ich stelle das Radio an.", "Stell bitte die Heizung an.", group="Verben", forms="stellt an – hat angestellt", note="angestellt sein = employed")
V("bestellen", "Verb", "to order", "Hallo, ich würde gerne zwei Pizzen bestellen.", "Ich bestelle eine Pizza.", group="Verben", forms="bestellt – hat bestellt", note="untrennbar: be-")
V("durchstellen", "Verb, trennbar", "to put through (on the phone)", "dann stellen Sie mich mal bitte zu Ihrem Manager durch", "Können Sie mich zur Buchhaltung durchstellen?", group="Verben", forms="stellt durch – hat durchgestellt")
V("darstellen", "Verb, trennbar", "to represent, to depict", "Was soll das denn darstellen?", "Das Bild stellt eine Landschaft dar.", group="Verben", forms="stellt dar – hat dargestellt")
V("nachstellen", "Verb, trennbar", "to re-enact; to adjust", "Ich glaube, wir stellen einen Film nach.", "Die Kinder stellen eine Szene nach.", group="Verben", forms="stellt nach – hat nachgestellt")
V("legen", "Verb", "to lay (flat)", "Janusz legt die Milch auf den Tisch.", "Ich lege das Buch auf den Tisch.", group="Verben", forms="legt – hat gelegt", note="liegen (wo?) – legen (wohin?)")
V("auslaufen", "Verb, trennbar", "to leak", "Dann würde die Milch nämlich auslaufen.", "Die Flasche ist ausgelaufen.", group="Alltag", forms="läuft aus – ist ausgelaufen", note="Recycled from chapter 71")
V("veröffentlichen", "Verb", "to publish", "Dazu werden wir bald noch ein weiteres Video veröffentlichen", "Sie veröffentlicht ein neues Buch.", group="Medien", forms="veröffentlicht – hat veröffentlicht")
V("Strandschirm", "Nomen", "beach umbrella", "Jetzt müssen wir erst mal den Strandschirm aufstellen.", "Unter dem Strandschirm ist es kühl.", article="der", plural="die Strandschirme", level="extra", group="Freizeit")
c.grammar_lib("positionsverben", ["Janusz stellt die Milch auf den Tisch.", "Ich stelle den Kaktus auf die Fensterbank.", "Janusz legt die Milch auf den Tisch."],
 new=["Ich stelle die Vase auf den Tisch. – Die Vase steht auf dem Tisch.", "Ich lege das Handy auf das Sofa. – Es liegt auf dem Sofa.", "Wir stellen die Flaschen in den Kühlschrank."],
 note="stellen (upright, wohin? + Akk.) → stehen (wo? + Dat.); legen (flat, wohin? + Akk.) → liegen (wo? + Dat.). A milk carton stands – if you 'lay' it, it leaks!",
 title_en="stellen or legen?")
c.grammar_new("stellen_praefixe", "stellen mit Präfixen", "stellen with prefixes",
 "The verb stellen combines with many prefixes. Separable (stressed prefix): hinstellen, abstellen, wegstellen, aufstellen, anstellen, ausstellen, vorstellen, zusammenstellen, darstellen, nachstellen, durchstellen, sich unterstellen, sich anstellen. Inseparable: bestellen (no ge- in the participle: bestellt), verstellen, herstellen (separable: hergestellt). Reflexive meanings change: sich vorstellen (introduce oneself), sich anstellen (queue / make a fuss), sich unterstellen (take shelter).",
 {"head": ["Verb", "Bedeutung", "Beispiel"], "rows": [["vorstellen", "introduce / imagine", "Ich stelle mich vor."], ["anstellen", "switch on / employ", "Ich stelle das Radio an."], ["sich anstellen", "queue / make a fuss", "Stell dich nicht so an!"], ["abstellen", "put down / park", "Stell das Fahrrad hier ab."], ["bestellen", "order", "Ich bestelle eine Pizza."], ["durchstellen", "put through (phone)", "Ich stelle Sie durch."]]},
 ["Ich möchte mich noch bei den neuen Nachbarn vorstellen.", "Ich stelle das Radio an.", "Der soll sich mal nicht so anstellen!"],
 ["Kannst du den Fernseher ausstellen?", "Ich stelle mich an der Kasse an.", "Einen Moment, ich stelle Sie durch."],
 "Separable: Ich stelle das Radio an. – Ich habe das Radio angestellt. Inseparable: Ich bestelle. – Ich habe bestellt.",
 [{"q": "Ich ___ das Radio an. (stellen)", "a": "stelle"}, {"q": "Ich habe zwei Pizzen ___. (bestellen)", "a": "bestellt"}, {"q": "Er soll sich nicht so ___! (anstellen)", "a": "anstellen"}])
c.grammar_lib("wechselpraep_dativ", ["Janusz stellt die Milch auf den Tisch.", "Stellst du die Milch bitte in den Kühlschrank?", "Janusz stellt die Möbel auf der Palette ab."],
 new=["Ich stelle den Kaktus auf die Fensterbank. (wohin? Akk.)", "Der Kaktus steht auf der Fensterbank. (wo? Dat.)", "Ich stelle das Fahrrad in den Hof."],
 note="Two-way prepositions: with stellen/legen (movement, wohin?) accusative: auf den Tisch, in den Kühlschrank. Note 'abstellen auf der Palette' (dative) – the focus is on the place where something is left.",
 title_en="Review: auf den Tisch (wohin?) – auf dem Tisch (wo?)")
t = c.t
c.write(
 title_de="Das Verb „stellen“ und seine Präfixe", title_en="The verb 'stellen' and its prefixes",
 hook="Milk on the table, a cactus on the windowsill, a picnic on the beach, a beach umbrella, a radio, a queue for lunch, a pizza order and a film scene: Cari and Janusz act out more than fifteen verbs built with 'stellen' – and explain why you shouldn't 'legen' a milk carton.",
 study_time_min=120,
 outcomes=[{"de": "Ich kann „stellen“ konjugieren und richtig benutzen.", "en": "I can conjugate and use 'stellen'."},
  {"de": "Ich kenne viele Verben mit „stellen“ und Präfix.", "en": "I know many prefix verbs with 'stellen'."},
  {"de": "Ich kann „stellen“ und „legen“ unterscheiden.", "en": "I can distinguish 'stellen' and 'legen'."},
  {"de": "Ich kann Wechselpräpositionen mit Akkusativ verwenden.", "en": "I can use two-way prepositions with the accusative."}],
 toc={"kommunikation": ["Gegenstände platzieren", "um etwas bitten", "telefonisch bestellen"], "wortschatz": ["stellen + Präfix", "Wohnung", "Alltag"], "grammatik": ["stellen oder legen?", "stellen mit Präfixen", "auf den Tisch – auf dem Tisch"], "aussprache": ["Betonung: AN-stellen, be-STEL-len"], "landeskunde": "Schlange stehen in Deutschland", "film": "Stellen and its prefix combinations"},
 meet_episode={"intro": "A Super Easy German episode from the series on the most important German verbs: first the conjugation of 'stellen', then short sketches for many prefix verbs.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Janusz", "role": "actor"}], "format": "Explanation and sketches.",
  "before_watch": ["Which verbs with 'stellen' do you know?", "What is the difference between stellen and legen?", "Do you queue patiently?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which verb is the topic?", "options": ["stellen", "legen", "setzen"], "answer": 0},
   {"q": "Where do many sketches take place?", "options": ["At the beach", "In an office", "At school"], "answer": 0},
   {"q": "Which verb will be the topic of a future video?", "options": ["legen", "sitzen", "hängen"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where does Cari put the cactus?", "options": ["On the windowsill", "On the table", "In the fridge"], "answer": 0, "t": t("Fensterbank")},
   {"q": "Who does Cari want to introduce herself to?", "options": ["The new neighbours", "Her boss", "A teacher"], "answer": 0, "t": t("Nachbarn")},
   {"q": "Why does Cari take shelter?", "options": ["It is going to rain", "It is too sunny", "It is windy"], "answer": 0, "t": t("regnen")},
   {"q": "What does Cari order?", "options": ["Two pizzas Margherita", "Two beers", "A salad"], "answer": 0, "t": t("Margherita")},
   {"q": "Why would 'legen' be wrong for the milk?", "options": ["The milk would leak", "Milk is heavy", "It's grammatically impossible"], "answer": 0, "t": t("auslaufen")}]}},
 vocab_map={"title": "stellen", "groups": [
   {"label": "stellen + Präfix", "items": ["stellen", "hinstellen", "ausstellen", "sich vorstellen", "abstellen", "wegstellen", "zusammenstellen", "aufstellen", "sich unterstellen", "sich anstellen", "anstellen", "bestellen", "durchstellen", "darstellen", "nachstellen", "jemandem ein Bein stellen"]},
   {"label": "Wohnung und Alltag", "items": ["die Fensterbank", "der Kühlschrank", "der Strandschirm", "legen", "auslaufen"]},
   {"label": "Sprache und Medien", "items": ["hinzufügen", "bilden", "offensichtlich", "veröffentlichen"]}]},
 pronunciation={"focus": "Betonung: AN-stellen, be-STEL-len", "explanation": "Separable prefixes carry the stress: ANstellen, ABstellen, VORstellen, ZUsammenstellen, DARstellen. Inseparable be- is unstressed: beSTELlen. This helps you hear whether the verb splits in the sentence: Ich stelle das Radio AN. – Ich beSTELle eine Pizza.",
  "items": [{"de": "anstellen", "note": "AN-stel-len"}, {"de": "bestellen", "note": "be-STEL-len"}, {"de": "vorstellen", "note": "VOR-stel-len"}, {"de": "darstellen", "note": "DAR-stel-len"}],
  "task": "Sagen Sie: „Ich stelle das Radio an, stelle mich an und bestelle eine Pizza.“"},
 real_life=[{"title": "Neue Nachbarn", "context": "Im Treppenhaus. / In the stairwell.", "lines": [
   {"speaker": "Frau Demir", "text": "Guten Tag! Ich möchte mich kurz vorstellen: Ich bin Ihre neue Nachbarin, Ayse Demir."}, {"speaker": "Herr Wolf", "text": "Herzlich willkommen! Ich heiße Peter Wolf. Brauchen Sie Hilfe?"},
   {"speaker": "Frau Demir", "text": "Darf ich meine Kisten kurz hier im Flur abstellen?"}, {"speaker": "Herr Wolf", "text": "Natürlich. Stellen Sie sie einfach neben die Tür."}]},
  {"title": "Am Telefon", "context": "Eine Kundin ruft beim Lieferdienst an. / A customer calls a delivery service.", "lines": [
   {"speaker": "Kundin", "text": "Hallo, ich würde gern zwei Pizzen bestellen."}, {"speaker": "Mitarbeiter", "text": "Gern. Leider liefern wir heute nicht in Ihren Stadtteil."},
   {"speaker": "Kundin", "text": "Wie bitte? Können Sie mich zu Ihrem Chef durchstellen?"}, {"speaker": "Mitarbeiter", "text": "Einen Moment, ich stelle Sie durch."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "stellen + Präfix", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["anstellen", "to switch on"], ["bestellen", "to order"], ["sich vorstellen", "to introduce oneself"], ["aufstellen", "to set up"], ["wegstellen", "to put away"], ["durchstellen", "to put through"], ["darstellen", "to depict"], ["sich unterstellen", "to take shelter"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Szenen", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was stellt Janusz neben die Milch?", "options": ["zwei Tassen", "zwei Teller", "eine Flasche"], "answer": 0, "explain": "„Neben die Milch stellt er zwei Tassen.“", "t": t("zwei Tassen")},
   {"q": "Was hat Cari am Strand zusammengestellt?", "options": ["ein Picknick", "eine Playlist", "eine Liste"], "answer": 0, "explain": "„… unser kleines Picknick zusammengestellt.“", "t": t("Picknick")},
   {"q": "Was macht Cari mit dem Radio?", "options": ["Sie stellt es an.", "Sie stellt es weg.", "Sie bestellt es."], "answer": 0, "explain": "„Ich stelle das Radio an.“", "t": t("Radio an")},
   {"q": "Was macht Cari, weil es Mittagessen gibt?", "options": ["Sie stellt sich an.", "Sie stellt sich vor.", "Sie stellt sich unter."], "answer": 0, "explain": "„Ich stelle mich an.“", "t": t("stelle mich an")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Im Intro hat Cari schon „vorstellen“ benutzt.", "answer": True, "explain": "„… sogar schon eine Kombination …“", "t": t("Intro")},
   {"q": "Es ist wirklich sehr kalt am Strand.", "answer": False, "explain": "„… dabei ist es überhaupt nicht kalt.“", "t": t("überhaupt nicht kalt")},
   {"q": "Cari möchte die Pizzen zum Strand geliefert bekommen.", "answer": True, "explain": "„Können Sie die zum Strand bringen?“", "t": t("zum Strand bringen")},
   {"q": "„Janusz legt die Milch auf den Tisch“ ist richtig.", "answer": False, "explain": "„… wäre nicht richtig.“", "t": t("wäre nicht richtig")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "stellen konjugieren", "instruction_de": "Ergänzen Sie die richtige Form von stellen.", "instruction_en": "Fill in stellen.", "items": [
   {"q": "Du ___ die Milch in den Kühlschrank.", "answers": ["stellst"], "explain": "du stellst."},
   {"q": "Er ___ zwei Tassen auf den Tisch.", "answers": ["stellt"], "explain": "er stellt."},
   {"q": "Wir ___ den Schirm auf.", "answers": ["stellen"], "explain": "wir stellen."},
   {"q": "Ihr ___ das Radio an.", "answers": ["stellt"], "explain": "ihr stellt."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "stellen oder legen?", "instruction_de": "Ergänzen Sie stelle oder lege.", "instruction_en": "Fill in stelle or lege.", "items": [
   {"q": "Ich ___ die Flasche in den Kühlschrank. (upright)", "answers": ["stelle"], "explain": "aufrecht: stellen."},
   {"q": "Ich ___ das Buch auf den Tisch. (flat)", "answers": ["lege"], "explain": "flach: legen."},
   {"q": "Ich ___ den Kaktus auf die Fensterbank.", "answers": ["stelle"], "explain": "Topf steht: stellen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Wohin? – Akkusativ", "instruction_de": "Ergänzen Sie den oder die.", "instruction_en": "Fill in den or die.", "items": [
   {"q": "Ich stelle die Milch auf ___ Tisch.", "answers": ["den"], "explain": "der Tisch → den (Akk.)."},
   {"q": "Stell die Milch in ___ Kühlschrank.", "answers": ["den"], "explain": "der Kühlschrank → den."},
   {"q": "Ich stelle den Kaktus auf ___ Fensterbank.", "answers": ["die"], "explain": "die Fensterbank → die."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["das Radio an.", "Ich", "stelle"], "answer": "Ich stelle das Radio an.", "alt": []},
   {"words": ["vorstellen.", "Ich möchte", "bei den Nachbarn", "mich"], "answer": "Ich möchte mich bei den Nachbarn vorstellen.", "alt": []},
   {"words": ["nicht so an!", "Stell", "dich"], "answer": "Stell dich nicht so an!", "alt": []},
   {"words": ["zwei Pizzen", "Ich", "bestellen.", "würde gerne"], "answer": "Ich würde gerne zwei Pizzen bestellen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Der soll sich nicht so anstellen!“", "options": ["Er soll nicht so empfindlich sein.", "Er soll sich nicht anstellen (Schlange).", "Er soll nicht arbeiten."], "answer": 0, "explain": "sich anstellen = sich zieren.", "t": t("nicht so anstellen")},
   {"q": "„Hast du mir ein Bein gestellt?“", "options": ["Hast du mich stolpern lassen?", "Hast du mir geholfen?", "Hast du mein Bein verletzt?"], "answer": 0, "explain": "= jemanden zu Fall bringen.", "t": t("Bein gestellt")},
   {"q": "„Was soll das darstellen?“", "options": ["Was soll das zeigen?", "Wo soll das stehen?", "Wer hat das bestellt?"], "answer": 0, "explain": "darstellen = zeigen, repräsentieren.", "t": t("darstellen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Umzug", "instruction_de": "Schreiben Sie 80–100 Wörter über einen Umzug oder ein Picknick. Benutzen Sie mindestens fünf Verben mit „stellen“ und einmal „legen“.", "instruction_en": "Write 80–100 words using at least five 'stellen' verbs.",
   "items": [{"q": "stellen, abstellen, aufstellen, vorstellen, bestellen, legen …"}],
   "model": "Letzte Woche bin ich umgezogen. Am Morgen haben meine Freunde und ich die Kisten vor dem Haus abgestellt. Dann haben wir die Möbel in die Wohnung getragen und das Bett im Schlafzimmer aufgestellt. Ich habe meine Pflanzen auf die Fensterbank gestellt und die Bücher auf den Boden gelegt, weil das Regal noch fehlte. Am Mittag haben wir Pizza bestellt, und ich habe das Radio angestellt. Am Abend habe ich mich bei den neuen Nachbarn vorgestellt. Sie waren sehr nett und haben mir sogar eine Flasche Wein in den Kühlschrank gestellt."}],
 speaking_mission={"goal": "Pantomime: Eine Person spielt eine Szene mit einem „stellen“-Verb, die anderen raten das Verb. / Mime game.",
  "prep": ["anstellen, abstellen, aufstellen …", "sich anstellen, sich vorstellen …", "bestellen, durchstellen …"],
  "starters": ["Du stellst … an!", "Du stellst dich … vor!", "Du bestellst …", "Nein, das ist legen, nicht stellen!", "Was soll das darstellen?"],
  "checklist": ["I used at least five 'stellen' verbs.", "I separated the prefix correctly.", "I used wohin + accusative.", "I distinguished stellen and legen."], "duration": "5 Minuten"},
 review={"quiz": [{"q": "Ich ___ das Radio an.", "a": "stelle"}, {"q": "Partizip von „bestellen“?", "a": "bestellt"}, {"q": "Partizip von „anstellen“?", "a": "angestellt"},
   {"q": "stellen oder legen: das Buch flach auf den Tisch?", "a": "legen"}, {"q": "Ich stelle die Milch auf ___ Tisch.", "a": "den"}, {"q": "Was bedeutet „sich anstellen“?", "a": "Schlange stehen / sich zieren"}],
  "can_do": ["I can use 'stellen'.", "I know many prefix verbs.", "I can distinguish stellen and legen.", "I can use wohin + accusative."]},
 sprachmemo={"prompts": ["Beschreiben Sie Ihr Zimmer: Was steht wo?", "Was bestellen Sie gern?", "Wie stellen Sie sich in einer neuen Gruppe vor?", "Wann müssen Sie sich oft anstellen?"]},
 culture_note={"title": "Schlange stehen in Deutschland", "text": "Germans queue (sich anstellen, Schlange stehen) at bakeries, supermarket tills and canteens – but the queue is not always as orderly as in the UK. At supermarkets, when a new till opens, people often rush to it; a customer with only one or two items is sometimes allowed to go first ('Gehen Sie ruhig vor!'). Many offices and authorities use numbered tickets (Wartenummern) instead of queues. And if someone complains too much about cold, waiting or small problems, Germans may say: 'Stell dich nicht so an!' – Don't make such a fuss!"})
