"""ep093 – Things you read in the Streets | Super Easy German (44)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(93, "NafRXUWieG0", "Things you read in the Streets | Super Easy German (44)", 323)
H, J = "Cari", "Janusz"
c.U = [
 (H, "Janusz und ich gehen heute in Berlin spazieren. Wir zeigen euch Sprüche, Aufkleber und Graffitis, die wir auf der Straße lesen.", unc("ASR: 'aufkleber und wcities die wir auf der straße rené lohs'")),
 (H, "„Eine rauchfreie Haltestelle ist eine saubere Sache“, dachte auch der Typ, der mit der Graffitidose ins Gewicht der BVG-Beamten sprühte.", unc("Joke about a graffiti on a no-smoking sign; partly unclear")),
 (J, "Diesen Spruch unterstütze ich, denn ich habe gerade aufgehört zu rauchen."), (H, "„Helft einander, liebt einander!“", unc("Graffiti text partly unclear")),
 (H, "In sechs Wochen ist Bundestagswahl. Deshalb dürfen die Parteien Wahlwerbung auf der Straße machen. Diese mir unbekannte Partei sagt: „Krebs? Nein, danke.“ Die möchte Gesundheitsforschung betreiben."),
 (J, "„Seinen Senf dazugeben“ ist im Deutschen eine Redewendung für: seine Meinung sagen. Burger King hätte gerne, dass wir unsere Meinung hier lassen."),
 (H, "Wie in fast allen großen Städten gibt es auch in Berlin eine Umweltzone. Die Umweltzone heißt, dass man mit schadstoffreichen Autos dort nicht fahren darf. Hier ist die Umweltzone vorbei. Deshalb darf man dort wieder mit allen Autos fahren."),
 (H, "Echte Weisheiten von der Straße.", unc("Following sticker texts unclear")),
 (H, "Das ist Politik zum Anfassen, von der Partei „Die PARTEI“.", unc("Slogan of the satirical party unclear")),
 (J, "„Mehr als 800.000 Menschen feiern beim Bierfest in Berlin. Nur du warst nicht da.“", unc("Poster text reconstructed from weak captions")),
 (H, "Auch auf die Gefahr hin, dass ich mich jetzt lächerlich mache: Aber gibt es einen großen Unterschied zwischen verschiedenen Sorten?", unc("Context (a shop window) unclear")),
 (H, "Das ist Martin Schulz, der Kanzlerkandidat der SPD. Er ist der große Konkurrent von Angela Merkel.", unc("ASR: 'er ist der große moment von angela merkel'")),
 (H, "Dieses Plakat möchte darauf aufmerksam machen, dass rücksichtslose Fahrer unmöglich sind. Oder: Man fährt einfach ohne Rücksicht auf seine Mitmenschen.", unc("Poster text unclear")),
 (H, "Angela Merkel steht für ein Deutschland, in dem wir gut und gerne leben."),
 (J, "Das hier ist der Schuh des Monats: jetzt nur 74,95 statt 100 Euro. Wenn ihr demnächst auch den Schuh des Monats sehen wollt, dann folgt dem Schuhgeschäft auf Facebook."),
]
for a in [(0, "(whole video)", "(edited)", "Walk through Berlin shortly before the 2017 federal election, reading stickers, posters and graffiti. The lower-case auto captions are very weak; only clearly identifiable texts and comments are printed. Party slogans are reproduced neutrally as examples of street language.", "low"),
          (37, "alles jedes platz jeden lichtstrahl vergibt die hanfparade am zwölften august wirbt mit tollen sprüchen wie breit da kommen wir weiter", "(omitted)", "Unclear text; cannabis advertising omitted", "medium"),
          (80, "wann bekommen für einen roboter gratis", "(omitted)", "Unclear", "low"),
          (110, "treffe ist ein etwas ruhigeres wort für gesicht … halt die fresse … fresse janosch das würde ich niemals sagen ja mist tut mir leid", "(omitted)", "Explanation of a very rude expression ('Halt die Fresse' = shut up) omitted; see vocabulary note on register", "high"),
          (143, "ihr bier", "(omitted)", "Fragment", "low"), (171, "warum linke lieber alleine der hannes trinkl überall ein hier gibt es eine große auswahl an 47", "(omitted)", "Unintelligible", "low"),
          (193, "c7 jahres vermutlich als fehlen ich kenne ich mich für mich ist sie gleich", "(omitted)", "Unintelligible", "low"), (224, "sein wahlprogramm lautet martin schulz amtieren von vielen leuten spd wählen", "(omitted)", "Unclear", "low"),
          (251, "wie stets im vordergrund ich finde dieses verkannt nicht so gelungen", "(omitted)", "Unclear", "low"), (266, "neben ich auch welt mich", "leben", "ASR; CDU slogan 2017", "medium"),
          (296, "facebook.com flash rannersdorf 940883 …", "(omitted)", "Web address and numbers", "high")]:
    c.log(*a)
V = c.vocab
V("Spruch", "Nomen", "saying, slogan", "Wir zeigen euch Sprüche, Aufkleber und Graffitis", "Auf dem T-Shirt steht ein lustiger Spruch.", article="der", plural="die Sprüche", group="Straße", note="Recycled from chapter 79")
V("Aufkleber", "Nomen", "sticker", "Wir zeigen euch Sprüche, Aufkleber und Graffitis", "Auf dem Laternenpfahl kleben viele Aufkleber.", article="der", plural="die Aufkleber", group="Straße", note="aufkleben")
V("Graffiti", "Nomen", "graffiti", "Sprüche, Aufkleber und Graffitis", "An der Wand ist ein buntes Graffiti.", article="das", plural="die Graffitis", group="Straße")
V("rauchfrei", "Adj.", "smoke-free", "„Eine rauchfreie Haltestelle ist eine saubere Sache“", "Das Restaurant ist rauchfrei.", group="Regeln")
V("Haltestelle", "Nomen", "(bus/tram) stop", "Eine rauchfreie Haltestelle", "An der Haltestelle warten viele Leute.", article="die", plural="die Haltestellen", group="Verkehr")
V("unterstützen", "Verb", "to support", "Diesen Spruch unterstütze ich", "Ich unterstütze die Idee.", group="Meinung", forms="unterstützt – hat unterstützt")
V("aufhören", "Verb, trennbar", "to stop", "denn ich habe gerade aufgehört zu rauchen", "Ich höre mit dem Rauchen auf.", group="Gewohnheiten", forms="hört auf – hat aufgehört", note="aufhören zu + Inf. / mit + Dat.")
V("Bundestagswahl", "Nomen", "federal election", "In sechs Wochen ist Bundestagswahl.", "Die nächste Bundestagswahl ist in vier Jahren.", article="die", plural="die Bundestagswahlen", group="Politik")
V("Partei", "Nomen", "(political) party", "Deshalb dürfen die Parteien Wahlwerbung auf der Straße machen.", "Welche Partei wählst du?", article="die", plural="die Parteien", group="Politik")
V("Wahlwerbung", "Nomen", "election advertising", "Wahlwerbung auf der Straße machen", "Vor der Wahl sieht man überall Wahlwerbung.", article="die", plural="(kein Plural)", group="Politik")
V("Forschung", "Nomen", "research", "Die möchte Gesundheitsforschung betreiben.", "Sie arbeitet in der Forschung.", article="die", plural="die Forschungen", group="Wissenschaft", note="forschen")
V("seinen Senf dazugeben", "Redewendung", "to put in one's two cents", "„Seinen Senf dazugeben“ ist im Deutschen eine Redewendung", "Er muss immer seinen Senf dazugeben.", level="expression", group="Redewendungen")
V("Umweltzone", "Nomen", "low-emission zone", "Wie in fast allen großen Städten gibt es auch in Berlin eine Umweltzone.", "In der Umweltzone braucht man eine grüne Plakette.", article="die", plural="die Umweltzonen", group="Verkehr")
V("schadstoffreich", "Adj.", "high-emission, polluting", "dass man mit schadstoffreichen Autos dort nicht fahren darf", "Schadstoffreiche Autos dürfen nicht in die Stadt.", level="extra", group="Umwelt", note="der Schadstoff")
V("vorbei sein", "Ausdruck", "to be over", "Hier ist die Umweltzone vorbei.", "Der Sommer ist vorbei.", level="expression", group="Zeit")
V("Weisheit", "Nomen", "wisdom", "Echte Weisheiten von der Straße.", "Das ist eine alte Weisheit.", article="die", plural="die Weisheiten", group="Sprache", note="weise")
V("zum Anfassen", "Ausdruck", "hands-on, close to the people", "Das ist Politik zum Anfassen", "Ein Museum zum Anfassen.", level="expression", group="Politik")
V("sich lächerlich machen", "Ausdruck", "to make a fool of oneself", "Auch auf die Gefahr hin, dass ich mich jetzt lächerlich mache", "Ich will mich nicht lächerlich machen.", level="expression", group="Gefühle", note="Recycled from chapter 92")
V("Kanzlerkandidat", "Nomen", "candidate for chancellor", "der Kanzlerkandidat der SPD", "Jede große Partei hat einen Kanzlerkandidaten.", article="der", plural="die Kanzlerkandidaten", group="Politik", note="n-Deklination")
V("Konkurrent", "Nomen", "rival, competitor", "Er ist der große Konkurrent von Angela Merkel.", "Die Firma hat viele Konkurrenten.", article="der", plural="die Konkurrenten", group="Politik", note="die Konkurrenz")
V("Plakat", "Nomen", "poster", "Dieses Plakat möchte darauf aufmerksam machen", "Überall hängen Wahlplakate.", article="das", plural="die Plakate", group="Straße")
V("aufmerksam machen auf", "Ausdruck", "to draw attention to", "Dieses Plakat möchte darauf aufmerksam machen", "Ich möchte auf ein Problem aufmerksam machen.", level="expression", group="Kommunikation")
V("rücksichtslos", "Adj.", "inconsiderate, reckless", "dass rücksichtslose Fahrer unmöglich sind", "Er fährt sehr rücksichtslos.", group="Verkehr", note="die Rücksicht; Gegenteil: rücksichtsvoll")
V("Mitmensch", "Nomen", "fellow human being", "ohne Rücksicht auf seine Mitmenschen", "Wir sollten auf unsere Mitmenschen achten.", article="der", plural="die Mitmenschen", group="Gesellschaft")
V("Schuhgeschäft", "Nomen", "shoe shop", "dann folgt dem Schuhgeschäft auf Facebook", "Im Schuhgeschäft gibt es Rabatt.", article="das", plural="die Schuhgeschäfte", group="Einkaufen")
c.grammar_new("schilder_sprache", "Sprache auf Schildern und Plakaten", "The language of signs and posters",
 "Signs, stickers and posters use short forms: Nomen without verb (Rauchfreie Haltestelle), imperatives with ihr or Sie (Helft einander! Folgen Sie uns!), infinitives as instructions (Bitte nicht rauchen. Nicht hinauslehnen.), questions and puns. Prices are written 74,95 € (vierundsiebzig Euro fünfundneunzig). 'statt' introduces the old price: jetzt nur 74,95 statt 100 Euro.",
 {"head": ["Form", "Beispiel"], "rows": [["Nomen-Phrase", "Rauchfreie Haltestelle"], ["Imperativ ihr", "Helft einander, liebt einander!"], ["Infinitiv", "Bitte nicht rauchen."], ["Frage", "Krebs? Nein, danke."], ["Preis", "Jetzt nur 74,95 statt 100 Euro"]]},
 ["„Eine rauchfreie Haltestelle ist eine saubere Sache“", "„Helft einander, liebt einander!“", "Das hier ist der Schuh des Monats: jetzt nur 74,95 statt 100 Euro."],
 ["Bitte Rücksicht nehmen!", "Hunde bitte draußen lassen.", "Heute: Kaffee nur 1,50 statt 2,50 Euro."],
 "Imperative with ihr: helft (helfen), liebt (lieben), folgt (folgen) – same form as 'ihr helft'.",
 [{"q": "___ einander! (helfen, ihr)", "a": "Helft"}, {"q": "Jetzt nur 5 Euro ___ 10 Euro.", "a": "statt"}, {"q": "Bitte nicht ___. (rauchen, Infinitiv)", "a": "rauchen"}])
c.grammar_lib("inf_zu", ["denn ich habe gerade aufgehört zu rauchen", "Die möchte Gesundheitsforschung betreiben.", "Auch auf die Gefahr hin, dass ich mich jetzt lächerlich mache"],
 new=["Ich habe aufgehört, Fleisch zu essen.", "Er versucht, weniger zu rauchen.", "Es ist verboten, hier zu parken."],
 note="aufhören zu + infinitive; Es ist verboten/erlaubt, … zu …",
 title_en="Review: aufhören zu rauchen")
c.grammar_lib("modalverben_wollen_koennen", ["Deshalb dürfen die Parteien Wahlwerbung auf der Straße machen.", "dass man mit schadstoffreichen Autos dort nicht fahren darf", "Deshalb darf man dort wieder mit allen Autos fahren."],
 new=["Hier darf man nicht rauchen.", "In der Umweltzone darf man nur mit Plakette fahren.", "Vor der Wahl dürfen Parteien Plakate aufhängen."],
 note="dürfen = to be allowed to; nicht dürfen = must not. Signs and rules: Hier darf man (nicht) …",
 title_en="Rules: darf man / darf man nicht")
t = c.t
c.write(
 title_de="Was man auf der Straße liest", title_en="Things you read in the streets",
 hook="Cari and Janusz walk through Berlin six weeks before the 2017 federal election and read what is written on the streets: stickers, graffiti, election posters, a low-emission-zone sign, a burger chain's pun on 'Senf' – and the 'shoe of the month' in a shop window.",
 study_time_min=110,
 outcomes=[{"de": "Ich verstehe Schilder, Aufkleber und Plakate.", "en": "I understand signs, stickers and posters."},
  {"de": "Ich kann Regeln mit „dürfen“ erklären.", "en": "I can explain rules with 'dürfen'."},
  {"de": "Ich kenne Wörter rund um Wahlen.", "en": "I know words about elections."},
  {"de": "Ich verstehe Wortspiele und Redewendungen auf der Straße.", "en": "I understand street puns and idioms."}],
 toc={"kommunikation": ["Schilder verstehen", "Regeln erklären", "Werbung kommentieren"], "wortschatz": ["Straße und Verkehr", "Politik", "Redewendungen"], "grammatik": ["Sprache auf Schildern", "aufhören zu …", "darf man / darf man nicht"], "aussprache": ["Abkürzungen: BVG, SPD, CDU"], "landeskunde": "Wahlen und Wahlplakate in Deutschland", "film": "Things you read in the Streets"},
 meet_episode={"intro": "A Super Easy German walk through Berlin in summer 2017: Cari and Janusz read stickers, graffiti and election posters and explain what they mean.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Janusz", "role": "presenter"}], "format": "Walk with signs and posters; weak captions.",
  "before_watch": ["What kind of signs do you see in your street?", "Are there election posters in your country?", "Do you know a German idiom with food?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where are Cari and Janusz?", "options": ["In Berlin", "In Munich", "In Vienna"], "answer": 0},
   {"q": "What is coming up soon?", "options": ["A federal election", "Christmas", "A football final"], "answer": 0},
   {"q": "What do they read?", "options": ["Stickers, graffiti and posters", "Books", "Newspapers"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Janusz support the no-smoking slogan?", "options": ["He has just stopped smoking", "He never smoked", "He works for the BVG"], "answer": 0, "t": t("aufgehört zu rauchen")},
   {"q": "What does 'seinen Senf dazugeben' mean?", "options": ["To give one's opinion", "To eat mustard", "To cook"], "answer": 0, "t": t("Senf")},
   {"q": "What is not allowed in a low-emission zone?", "options": ["Driving polluting cars", "Cycling", "Parking"], "answer": 0, "t": t("schadstoffreichen")},
   {"q": "Who was the SPD's candidate for chancellor?", "options": ["Martin Schulz", "Angela Merkel", "Olaf Scholz"], "answer": 0, "t": t("Martin Schulz")},
   {"q": "How much does the 'shoe of the month' cost?", "options": ["74.95 euros", "100 euros", "47 euros"], "answer": 0, "t": t("74,95")}]}},
 vocab_map={"title": "Straße", "groups": [
   {"label": "Straße und Verkehr", "items": ["der Spruch", "der Aufkleber", "das Graffiti", "das Plakat", "die Haltestelle", "rauchfrei", "die Umweltzone", "schadstoffreich", "rücksichtslos"]},
   {"label": "Politik", "items": ["die Bundestagswahl", "die Partei", "die Wahlwerbung", "der Kanzlerkandidat", "der Konkurrent", "zum Anfassen", "die Forschung"]},
   {"label": "Redewendungen und Kommunikation", "items": ["seinen Senf dazugeben", "sich lächerlich machen", "aufmerksam machen auf", "die Weisheit", "unterstützen"]},
   {"label": "Sonstiges", "items": ["aufhören", "vorbei sein", "der Mitmensch", "das Schuhgeschäft"]}]},
 pronunciation={"focus": "Abkürzungen: BVG, SPD, CDU", "explanation": "Party and company abbreviations are spelled with German letter names and stressed on the last letter: SPD [ɛs peː ˈdeː], CDU [tseː deː ˈuː], BVG [beː faʊ̯ ˈɡeː] (Berlin public transport), FDP. Some are read as words: die PARTEI, die Grünen.",
  "items": [{"de": "SPD", "note": "es-pe-DE"}, {"de": "CDU", "note": "tse-de-U"}, {"de": "BVG", "note": "be-fau-GE"}, {"de": "Bundestagswahl", "note": "BUN-des-tags-wahl"}],
  "task": "Sagen Sie: „Vor der Bundestagswahl hängen überall Plakate von SPD und CDU.“"},
 real_life=[{"title": "An der Haltestelle", "context": "Zwei Wartende. / Two people waiting.", "lines": [
   {"speaker": "Frau", "text": "Entschuldigung, Sie dürfen hier nicht rauchen. Das ist eine rauchfreie Haltestelle."}, {"speaker": "Mann", "text": "Oh, das habe ich nicht gesehen. Tut mir leid."},
   {"speaker": "Frau", "text": "Kein Problem. Das Schild ist ja auch voller Aufkleber."}, {"speaker": "Mann", "text": "Eigentlich will ich sowieso aufhören zu rauchen."}]},
  {"title": "Wahlplakate", "context": "Zwei Freunde auf dem Weg zur Arbeit. / Two friends on the way to work.", "lines": [
   {"speaker": "Ali", "text": "Überall hängen Plakate. Wann ist denn die Wahl?"}, {"speaker": "Sven", "text": "In sechs Wochen ist Bundestagswahl. Kannst du eigentlich wählen?"},
   {"speaker": "Ali", "text": "Ja, ich bin seit letztem Jahr Deutscher. Aber ich weiß noch nicht, welche Partei."}, {"speaker": "Sven", "text": "Mach doch den Wahl-O-Mat. Der hilft beim Entscheiden."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Aufkleber", "sticker"], ["das Plakat", "poster"], ["die Haltestelle", "stop"], ["die Partei", "party"], ["die Umweltzone", "low-emission zone"], ["rücksichtslos", "inconsiderate"], ["unterstützen", "to support"], ["aufhören", "to stop"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Auf der Straße", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wann ist die Bundestagswahl?", "options": ["in sechs Wochen", "morgen", "in einem Jahr"], "answer": 0, "explain": "„In sechs Wochen …“", "t": t("sechs Wochen")},
   {"q": "Was möchte die unbekannte Partei?", "options": ["Gesundheitsforschung betreiben", "Steuern senken", "mehr Autos"], "answer": 0, "explain": "„… Gesundheitsforschung betreiben.“", "t": t("Gesundheitsforschung")},
   {"q": "Was ist nach dem Schild erlaubt?", "options": ["mit allen Autos fahren", "rauchen", "parken"], "answer": 0, "explain": "„… darf man dort wieder mit allen Autos fahren.“", "t": t("mit allen Autos")},
   {"q": "Wie viele Menschen feiern laut Plakat beim Bierfest?", "options": ["mehr als 800.000", "8.000", "80"], "answer": 0, "explain": "„Mehr als 800.000 …“", "t": t("800.000")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Janusz raucht noch.", "answer": False, "explain": "Er hat gerade aufgehört.", "t": t("aufgehört")},
   {"q": "Vor der Wahl dürfen Parteien auf der Straße werben.", "answer": True, "explain": "„… dürfen die Parteien Wahlwerbung … machen.“", "t": t("Wahlwerbung")},
   {"q": "Nur Berlin hat eine Umweltzone.", "answer": False, "explain": "„Wie in fast allen großen Städten …“", "t": t("fast allen großen Städten")},
   {"q": "Der Schuh kostete vorher 100 Euro.", "answer": True, "explain": "„… statt 100 Euro.“", "t": t("statt 100 Euro")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Imperativ ihr", "instruction_de": "Ergänzen Sie den Imperativ (ihr).", "instruction_en": "Fill in the imperative (ihr).", "items": [
   {"q": "___ einander! (helfen)", "answers": ["Helft"], "explain": "ihr helft → Helft!"},
   {"q": "___ einander! (lieben)", "answers": ["Liebt"], "explain": "Liebt!"},
   {"q": "___ uns auf Facebook! (folgen)", "answers": ["Folgt"], "explain": "Folgt!"}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "dürfen", "instruction_de": "Ergänzen Sie darf oder dürfen.", "instruction_en": "Fill in darf or dürfen.", "items": [
   {"q": "Hier ___ man nicht rauchen.", "answers": ["darf"], "explain": "man darf."},
   {"q": "Die Parteien ___ Wahlwerbung machen.", "answers": ["dürfen"], "explain": "Plural."},
   {"q": "In der Umweltzone ___ man nicht mit allen Autos fahren.", "answers": ["darf"], "explain": "man darf."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "aufhören zu", "instruction_de": "Ergänzen Sie zu oder mit.", "instruction_en": "Fill in zu or mit.", "items": [
   {"q": "Ich habe aufgehört ___ rauchen.", "answers": ["zu"], "explain": "aufhören zu + Infinitiv."},
   {"q": "Ich höre ___ dem Rauchen auf.", "answers": ["mit"], "explain": "aufhören mit + Dativ."},
   {"q": "Es ist verboten, hier ___ parken.", "answers": ["zu"], "explain": "verboten, … zu."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["zu rauchen.", "Ich", "aufgehört", "habe"], "answer": "Ich habe aufgehört zu rauchen.", "alt": []},
   {"words": ["Bundestagswahl.", "In sechs Wochen", "ist"], "answer": "In sechs Wochen ist Bundestagswahl.", "alt": []},
   {"words": ["seinen Senf dazu.", "Er", "immer", "gibt"], "answer": "Er gibt immer seinen Senf dazu.", "alt": []},
   {"words": ["nicht rauchen.", "Hier", "man", "darf"], "answer": "Hier darf man nicht rauchen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Politik zum Anfassen“", "options": ["Politik nah an den Menschen", "Politik mit den Händen", "langweilige Politik"], "answer": 0, "explain": "= bürgernah.", "t": t("zum Anfassen")},
   {"q": "„auf etwas aufmerksam machen“", "options": ["auf etwas hinweisen", "etwas verstecken", "etwas kaufen"], "answer": 0, "explain": "= hinweisen.", "t": t("aufmerksam")},
   {"q": "„rücksichtslos fahren“", "options": ["ohne an andere zu denken", "sehr langsam", "rückwärts"], "answer": 0, "explain": "Rücksicht = an andere denken.", "t": t("rücksichtslose")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Straße", "instruction_de": "Schreiben Sie 80–100 Wörter: Welche Schilder, Aufkleber oder Plakate sehen Sie auf dem Weg zur Arbeit oder Schule? Was steht darauf? Was finden Sie lustig oder interessant?", "instruction_en": "Write 80–100 words about signs in your street.",
   "items": [{"q": "Schilder – Plakate – Meinung"}],
   "model": "Auf meinem Weg zur Arbeit sehe ich jeden Tag viele Schilder und Plakate. An der Haltestelle hängt ein Schild: „Rauchfreie Haltestelle“ – leider ist es voller Aufkleber. An einer Hauswand gibt es ein buntes Graffiti mit dem Spruch „Helft einander!“. Das gefällt mir. Vor dem Bäcker steht eine Tafel: „Heute: Brötchen nur 30 Cent statt 50 Cent“. Gerade hängen auch überall Wahlplakate, weil bald Bundestagswahl ist. Manche Sprüche finde ich lustig, andere verstehe ich noch nicht. Am Ende meiner Straße beginnt die Umweltzone. Dort darf man nur mit grüner Plakette fahren."}],
 speaking_mission={"goal": "Fotospaziergang: Fotografieren Sie drei Schilder oder Plakate in Ihrer Umgebung und erklären Sie sie der Gruppe. / Photo walk.",
  "prep": ["Was steht auf dem Schild?", "Was bedeutet es?", "Ist es eine Regel, Werbung oder ein Witz?"],
  "starters": ["Auf diesem Schild steht …", "Das bedeutet, dass man … darf / nicht darf.", "Das ist Werbung für …", "Ich finde den Spruch lustig, weil …", "Hier ist die Umweltzone vorbei."],
  "checklist": ["I read the sign aloud.", "I explained a rule with dürfen.", "I gave my opinion.", "I used one new word from the chapter."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "___ einander! (helfen, ihr)", "a": "Helft"}, {"q": "Hier ___ man nicht rauchen.", "a": "darf"}, {"q": "Was ist eine Umweltzone?", "a": "ein Gebiet, in das nur saubere Autos fahren dürfen"},
   {"q": "Was bedeutet „seinen Senf dazugeben“?", "a": "seine Meinung sagen"}, {"q": "Ich habe aufgehört ___ rauchen.", "a": "zu"}, {"q": "Was ist ein Plakat?", "a": "ein großes Bild / eine Werbung an der Wand"}],
  "can_do": ["I understand signs and posters.", "I can explain rules.", "I know election words.", "I understand street idioms."]},
 sprachmemo={"prompts": ["Welches Schild in Ihrer Stadt finden Sie lustig?", "Wie funktionieren Wahlen in Ihrem Land?", "Geben Sie oft Ihren Senf dazu?", "Wann haben Sie mit etwas aufgehört?"]},
 culture_note={"title": "Wahlen und Wahlplakate in Deutschland", "text": "The Bundestag (federal parliament) is elected every four years. In the weeks before an election, towns allow parties to hang posters on lampposts – usually from about six weeks before election day, which is why the streets suddenly fill with faces and slogans. Every voter has two votes: one for a local candidate (Erststimme) and one for a party list (Zweitstimme). Besides the big parties such as CDU/CSU, SPD, the Greens and FDP, many small parties appear on the ballot, including the satirical 'Die PARTEI'. A popular online tool, the Wahl-O-Mat, helps voters compare their views with party programmes."})
