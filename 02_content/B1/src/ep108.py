"""ep108 – Je... desto | Super Easy German (94)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(108, "841N2loTCNw", "Je... desto | Super Easy German (94)", 309, ads=[(266, 296, "App plug")])
H, N = "Cari", "Sprecherin"
c.U = [
 (H, "Wir sind heute an einer High School im Silicon Valley in Kalifornien. Kathrin hat uns in ihren Unterricht eingeladen, und wir erklären euch heute, wie man Sätze mit „je … desto“ bildet. Los geht's!", unc("ASR: 'an der suntrust seiner high school in ciney valley'; school name omitted")),
 (N, "Je länger wir im Kreis laufen, desto schwindeliger werden wir.", unc("ASR: 'spindelegger'")),
 (N, "Je mehr Leute Janosch beim Gitarrespielen zuhören, desto glücklicher wird er.", unc("ASR: 'zu hören'")),
 (N, "Je mehr sie trainieren, desto stärker werden sie."),
 (H, "Die Konstruktion „je … desto“ benutzt man immer mit Komparativen, mit Adjektiven. Das heißt, man vergleicht zwei Dinge: Je lauter, desto besser. Je mehr Geld, desto besser. Man kann diese Sätze nur mit Adjektiven oder Nomen bilden, aber auch mit ganzen Sätzen: Je mehr Geld ich habe, desto unglücklicher bin ich. Der Je-Satz ist immer der Nebensatz, und der Desto-Satz ist der Hauptsatz."),
 (N, "Je mehr Mineralwasser er trinkt, desto besser wird er.", unc("Name unclear in the captions; omitted")),
 (N, "Je mehr deutschen Schlager wir hören, desto wilder tanzen wir."),
 (N, "Je lauter die Klasse ist, desto ungeduldiger wird die Lehrerin.", unc("ASR: 'mit die lehrerin'")),
 (N, "Je mehr Lena übt, desto besser wird ihr Spagat."),
 (N, "Je öfter sie sich schminkt, desto schneller wird sie beim Schminken.", unc("Name unclear; omitted")),
 (N, "Je besser Janoschs Witz ist, desto mehr lacht die Klasse.", unc("ASR: 'janisch'")),
 (N, "Je schneller Andrew rennt, desto eher ist er beim Mittagessen."),
 (N, "Je mehr „The Big Bang Theory“ Tobi guckt, desto schlauer wird er."),
 (N, "Wie laut soll ich singen?"), (N, "Je lauter, desto besser!", unc("ASR: 'die laut soll ich singen'")),
 (N, "Je länger wir in der Sonne sitzen, desto schlimmer wird unser Sonnenbrand."),
 (N, "Je mehr Stofftiere wir haben, desto weniger gestresst sind wir bei unserem Test."),
 (H, "„Je … desto“ ist die Standardkonstruktion, die man überall lernt. Man kann jedoch auch sagen: „je … umso“. Je lauter ich bin, umso mehr Leute hören mich. Und in der Umgangssprache hört man auch ganz oft „umso“ am Satzanfang: Umso lauter ich bin, desto mehr Leute hören mich.", unc("ASR: 'jedes tor ist'")),
 (N, "Je mehr ich nachdenke, desto weniger weiß ich."),
 (N, "Je länger wir den Hügel runterrollen, desto dreckiger werden wir.", unc("ASR: 'auf dem hügel rollen'")),
 (N, "Je mehr Easy-German-Videos, desto besser!"),
 (N, "Je höher wir springen, desto besser wird das Foto. Eins, zwei, drei!"),
 (H, "Tschüss und bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Example sentences acted out by a German class at a high school in California. Unclear student names are omitted.", "medium"),
          (0, "an der suntrust seiner high school in ciney valley", "an einer High School im Silicon Valley", "ASR; school name unclear, omitted", "low"), (8, "wie man setze", "wie man Sätze", "ASR", "high"),
          (17, "spindelegger", "schwindeliger", "ASR", "high"), (73, "mineralwasser schauen trinkt", "Mineralwasser er trinkt", "Name unclear", "low"),
          (93, "ungeduldiger mit die lehrerin hallo", "ungeduldiger wird die Lehrerin", "ASR", "medium"), (112, "neuer sich schminkt", "sie sich schminkt", "Name unclear", "low"),
          (120, "und der hase sagt plumps", "(omitted)", "Joke punchline, unclear", "low"), (148, "die laut soll ich singen", "Wie laut soll ich singen?", "ASR", "medium"),
          (166, "je schneller weg ist desto schlechter wird ihm das du emotional wird von apple", "(omitted)", "Unclear", "low"),
          (214, "jedes tor ist", "„Je … desto“ ist", "ASR", "high"), (221, "je umso lauter", "je … umso. Je lauter", "ASR", "medium"),
          (301, "das war mein erster konzert in meinem leben", "(omitted)", "Outtake after the credits", "medium")]:
    c.log(*a)
V = c.vocab
V("einladen", "Verb, trennbar", "to invite", "Kathrin hat uns in ihren Unterricht eingeladen", "Ich lade dich zu meinem Geburtstag ein.", group="Schule", forms="lädt ein – hat eingeladen")
V("im Kreis laufen", "Ausdruck", "to walk/run in circles", "Je länger wir im Kreis laufen", "Die Kinder laufen im Kreis.", level="expression", group="Bewegung")
V("schwindelig", "Adj.", "dizzy", "desto schwindeliger werden wir", "Mir ist schwindelig.", group="Körper", note="Mir ist schwindelig. (Dativ)")
V("zuhören", "Verb, trennbar + Dat.", "to listen to", "Je mehr Leute Janosch beim Gitarrespielen zuhören", "Hör mir bitte zu!", group="Kommunikation", forms="hört zu – hat zugehört")
V("trainieren", "Verb", "to train, to work out", "Je mehr sie trainieren, desto stärker werden sie.", "Ich trainiere dreimal pro Woche.", group="Sport", forms="trainiert – hat trainiert")
V("Komparativ", "Nomen", "comparative", "benutzt man immer mit Komparativen", "Der Komparativ von „gut“ ist „besser“.", article="der", plural="die Komparative", group="Grammatik")
V("vergleichen", "Verb", "to compare", "Das heißt, man vergleicht zwei Dinge", "Vergleich die Preise!", group="Denken", forms="vergleicht – verglich – hat verglichen")
V("unglücklich", "Adj.", "unhappy", "desto unglücklicher bin ich", "Sie sieht unglücklich aus.", group="Gefühle")
V("Nebensatz / Hauptsatz", "Nomen", "subordinate clause / main clause", "Der Je-Satz ist immer der Nebensatz, und der Desto-Satz ist der Hauptsatz.", "Im Nebensatz steht das Verb am Ende.", article="der", plural="die Nebensätze / die Hauptsätze", group="Grammatik")
V("Schlager", "Nomen", "German pop song (schlager)", "Je mehr deutschen Schlager wir hören", "Auf der Party lief Schlager.", article="der", plural="die Schlager", group="Musik")
V("wild", "Adj.", "wild", "desto wilder tanzen wir", "Die Party war ziemlich wild.", group="Freizeit")
V("ungeduldig", "Adj.", "impatient", "desto ungeduldiger wird die Lehrerin", "Sei nicht so ungeduldig!", group="Gefühle", note="Gegenteil: geduldig")
V("Spagat", "Nomen", "the splits", "desto besser wird ihr Spagat", "Kannst du einen Spagat?", article="der", plural="die Spagate", level="extra", group="Sport")
V("sich schminken", "Verb", "to put on make-up", "Je öfter sie sich schminkt", "Sie schminkt sich vor der Party.", group="Körper", forms="schminkt sich – hat sich geschminkt")
V("Witz", "Nomen", "joke", "Je besser Janoschs Witz ist, desto mehr lacht die Klasse.", "Erzähl mal einen Witz!", article="der", plural="die Witze", group="Humor")
V("eher", "Adv.", "sooner, earlier", "desto eher ist er beim Mittagessen", "Je eher, desto besser.", group="Zeit")
V("schlau", "Adj.", "clever, smart", "desto schlauer wird er", "Das war eine schlaue Idee.", group="Charakter")
V("Sonnenbrand", "Nomen", "sunburn", "desto schlimmer wird unser Sonnenbrand", "Ich habe einen Sonnenbrand.", article="der", plural="die Sonnenbrände", group="Körper")
V("Stofftier", "Nomen", "cuddly toy", "Je mehr Stofftiere wir haben", "Das Kind schläft mit seinem Stofftier.", article="das", plural="die Stofftiere", group="Alltag")
V("gestresst", "Adj.", "stressed", "desto weniger gestresst sind wir bei unserem Test", "Vor Prüfungen bin ich oft gestresst.", group="Gefühle", note="der Stress")
V("Umgangssprache", "Nomen", "colloquial language", "in der Umgangssprache hört man auch ganz oft „umso“", "„Kohle“ ist Umgangssprache für Geld.", article="die", plural="(kein Plural)", group="Sprache")
V("nachdenken", "Verb, trennbar", "to think (about), to reflect", "Je mehr ich nachdenke, desto weniger weiß ich.", "Ich muss darüber nachdenken.", group="Denken", forms="denkt nach – hat nachgedacht")
V("Hügel", "Nomen", "hill", "Je länger wir den Hügel runterrollen", "Hinter dem Haus ist ein kleiner Hügel.", article="der", plural="die Hügel", group="Natur")
V("dreckig", "Adj.", "dirty", "desto dreckiger werden wir", "Deine Schuhe sind ganz dreckig.", group="Alltag", note="= schmutzig")
V("springen", "Verb", "to jump", "Je höher wir springen", "Die Kinder springen ins Wasser.", group="Bewegung", forms="springt – sprang – ist gesprungen")
c.grammar_lib("je_desto", ["Je länger wir im Kreis laufen, desto schwindeliger werden wir.", "Je mehr Geld ich habe, desto unglücklicher bin ich.", "Je lauter, desto besser!"],
 new=["Je mehr ich übe, desto besser spreche ich.", "Je früher wir losfahren, desto weniger Stau gibt es.", "Je älter ich werde, desto ruhiger bin ich."],
 note="Short forms without verbs are common: Je eher, desto besser. Je … umso is also correct; 'umso … desto' at the start is only colloquial.", title_en="je … desto: the more …, the more …")
c.grammar_lib("vergleich", ["Je mehr sie trainieren, desto stärker werden sie.", "Je höher wir springen, desto besser wird das Foto."],
 new=["gut → besser, viel → mehr, gern → lieber, hoch → höher", "alt → älter, lang → länger, stark → stärker", "oft → öfter, bald → eher"],
 note="Irregular comparatives appear often in je … desto: gut – besser, viel – mehr, hoch – höher, bald – eher. Many one-syllable adjectives take an umlaut: stärker, länger, öfter.",
 title_en="Comparative forms (including irregular ones)")
c.grammar_lib("nebensatz_verbende", ["Je lauter die Klasse ist, desto ungeduldiger wird die Lehrerin.", "Je mehr ich nachdenke, desto weniger weiß ich."],
 new=["Je mehr Lena übt, desto besser wird ihr Spagat.", "Je schneller Andrew rennt, desto eher ist er beim Mittagessen."],
 note="je-clause: verb at the end. desto-clause: desto + comparative in position 1, then the verb (position 2), then the subject.", title_en="Word order in je … desto sentences")
t = c.t
c.write(
 title_de="Je … desto", title_en="The more …, the more …: je … desto",
 hook="The longer you run in circles, the dizzier you get; the more you practise, the better your splits. A German class at a high school in California acts out funny 'je … desto' sentences – including sunburn, cuddly toys and Big Bang Theory.",
 study_time_min=80,
 outcomes=[{"de": "Ich kann zwei Entwicklungen mit je … desto verbinden.", "en": "I can link two developments with je … desto."},
  {"de": "Ich bilde regelmäßige und unregelmäßige Komparative.", "en": "I form regular and irregular comparatives."},
  {"de": "Ich kenne die Wortstellung im je- und desto-Satz.", "en": "I know the word order in je and desto clauses."},
  {"de": "Ich kenne je … umso.", "en": "I know je … umso."}],
 toc={"kommunikation": ["Zusammenhänge ausdrücken", "Kurzformen: Je eher, desto besser"], "wortschatz": ["Gefühle und Körper", "Schule und Freizeit", "Bewegung"], "grammatik": ["je … desto / umso", "Komparativ", "Wortstellung"], "aussprache": ["Komparativ: -er am Wortende"], "landeskunde": "Deutsch an Schulen in den USA", "film": "Je … desto"},
 meet_episode={"intro": "Super Easy German visits teacher Kathrin's German class at a high school in California. The students act out je … desto sentences.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Students", "role": "example scenes"}], "format": "Grammar video with acted scenes.",
  "before_watch": ["Do you know the English 'the more …, the more …'?", "What gets better the more you practise?", "Do American schools teach German?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the video filmed?", "options": ["At a high school in California", "In Berlin", "In a university in Texas"], "answer": 0},
   {"q": "What kind of words come after je and desto?", "options": ["Comparatives", "Superlatives", "Verbs"], "answer": 0},
   {"q": "Which word can replace desto?", "options": ["umso", "dann", "als"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What happens when you run in circles?", "options": ["You get dizzy", "You get faster", "You get tired"], "answer": 0, "t": t("schwindeliger")},
   {"q": "What gets better the more Lena practises?", "options": ["Her splits", "Her singing", "Her German"], "answer": 0, "t": t("Spagat")},
   {"q": "What does Tobi watch to get smarter?", "options": ["The Big Bang Theory", "The news", "Easy German"], "answer": 0, "t": t("Big Bang Theory")},
   {"q": "What makes students less stressed in a test?", "options": ["Cuddly toys", "Music", "Coffee"], "answer": 0, "t": t("Stofftiere")},
   {"q": "Which clause is the subordinate clause?", "options": ["The je-clause", "The desto-clause", "Both"], "answer": 0, "t": t("Der Je-Satz")}]}},
 vocab_map={"title": "Je mehr, desto besser", "groups": [
   {"label": "Gefühle und Körper", "items": ["schwindelig", "unglücklich", "ungeduldig", "gestresst", "der Sonnenbrand", "sich schminken"]},
   {"label": "Bewegung und Sport", "items": ["im Kreis laufen", "trainieren", "der Spagat", "springen", "der Hügel"]},
   {"label": "Schule und Sprache", "items": ["einladen", "der Komparativ", "vergleichen", "Nebensatz / Hauptsatz", "die Umgangssprache", "nachdenken", "zuhören"]},
   {"label": "Sonstiges", "items": ["der Schlager", "wild", "der Witz", "eher", "schlau", "das Stofftier", "dreckig"]}]},
 pronunciation={"focus": "Komparativ: -er am Wortende", "explanation": "The comparative ending -er is not pronounced as a full 'er' but as a short, open [ɐ] – almost like the 'u' in English 'but': besser [ˈbɛsɐ], länger [ˈlɛŋɐ], schneller [ˈʃnɛlɐ]. Don't roll an r here.",
  "items": [{"de": "besser", "note": "BES-sa"}, {"de": "länger", "note": "LÄN-ga"}, {"de": "schwindeliger", "note": "SCHWIN-de-li-ga"}, {"de": "Je lauter, desto besser.", "note": "LAU-ta … BES-sa"}],
  "task": "Sagen Sie laut: „Je länger ich übe, desto schneller und besser spreche ich.“"},
 real_life=[{"title": "Beim Sport", "context": "Im Fitnessstudio. / At the gym.", "lines": [
   {"speaker": "Trainerin", "text": "Wie oft willst du trainieren?"}, {"speaker": "Max", "text": "Am liebsten jeden Tag. Je mehr, desto besser, oder?"},
   {"speaker": "Trainerin", "text": "Nicht ganz. Je öfter du trainierst, desto wichtiger sind Pausen."}, {"speaker": "Max", "text": "Also dreimal pro Woche?"},
   {"speaker": "Trainerin", "text": "Genau. Und je regelmäßiger du kommst, desto schneller siehst du Ergebnisse."}]},
  {"title": "Vor der Reise", "context": "Zwei Freundinnen planen. / Two friends planning.", "lines": [
   {"speaker": "Ana", "text": "Wann sollen wir losfahren?"}, {"speaker": "Kim", "text": "Je früher wir losfahren, desto weniger Stau gibt es."},
   {"speaker": "Ana", "text": "Um fünf Uhr? Je früher, desto müder bin ich!"}, {"speaker": "Kim", "text": "Dann schläfst du im Auto. Je eher, desto besser!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Grammatik", "title_de": "Je … desto", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match the halves.", "pairs": [["Je länger wir im Kreis laufen,", "desto schwindeliger werden wir."], ["Je mehr sie trainieren,", "desto stärker werden sie."], ["Je lauter die Klasse ist,", "desto ungeduldiger wird die Lehrerin."], ["Je mehr Lena übt,", "desto besser wird ihr Spagat."], ["Je schneller Andrew rennt,", "desto eher ist er beim Mittagessen."], ["Je länger wir in der Sonne sitzen,", "desto schlimmer wird unser Sonnenbrand."], ["Je mehr ich nachdenke,", "desto weniger weiß ich."], ["Je höher wir springen,", "desto besser wird das Foto."]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Regeln aus dem Video", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Womit benutzt man je … desto?", "options": ["mit Komparativen", "mit Superlativen", "mit Imperativen"], "answer": 0, "explain": "„… immer mit Komparativen …“", "t": t("Komparativen")},
   {"q": "Welcher Satz ist der Hauptsatz?", "options": ["der Desto-Satz", "der Je-Satz", "keiner"], "answer": 0, "explain": "„… der Desto-Satz ist der Hauptsatz.“", "t": t("Desto-Satz")},
   {"q": "Was hört man oft in der Umgangssprache?", "options": ["umso am Satzanfang", "desto am Satzanfang", "als am Satzende"], "answer": 0, "explain": "„… ganz oft „umso“ am Satzanfang …“", "t": t("Umgangssprache")},
   {"q": "Wo sind die Leute?", "options": ["in Kalifornien", "in Bayern", "in Mexiko"], "answer": 0, "explain": "„… in Kalifornien.“", "t": t("Kalifornien")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Je mehr Schlager sie hören, desto wilder tanzen sie.", "answer": True, "explain": "„… desto wilder tanzen wir.“", "t": t("Schlager")},
   {"q": "Je mehr Geld ich habe, desto glücklicher bin ich – sagt das Video.", "answer": False, "explain": "„… desto unglücklicher bin ich.“", "t": t("unglücklicher")},
   {"q": "Je lauter, desto besser.", "answer": True, "explain": "„Je lauter, desto besser!“", "t": t("Je lauter, desto besser")},
   {"q": "Man kann je … desto nur mit ganzen Sätzen bilden.", "answer": False, "explain": "auch mit Adjektiven oder Nomen", "t": t("Adjektiven oder Nomen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Komparativ", "instruction_de": "Ergänzen Sie den Komparativ.", "instruction_en": "Comparative.", "items": [
   {"q": "Je ___ (lang) wir laufen, desto müder werden wir.", "answers": ["länger"], "explain": "lang → länger."},
   {"q": "Je mehr Lena übt, desto ___ (gut) wird ihr Spagat.", "answers": ["besser"], "explain": "gut → besser."},
   {"q": "Je ___ (hoch) wir springen, desto besser wird das Foto.", "answers": ["höher"], "explain": "hoch → höher."},
   {"q": "Je ___ (viel) ich nachdenke, desto weniger weiß ich.", "answers": ["mehr"], "explain": "viel → mehr."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Wortstellung", "instruction_de": "Ergänzen Sie das Verb an der richtigen Stelle.", "instruction_en": "Put the verb in.", "items": [
   {"q": "Je mehr sie trainieren, desto stärker ___ sie. (werden)", "answers": ["werden"], "explain": "desto + Komparativ + Verb."},
   {"q": "Je lauter die Klasse ___, desto ungeduldiger wird die Lehrerin. (sein)", "answers": ["ist"], "explain": "je-Satz: Verb am Ende."},
   {"q": "Je schneller Andrew ___, desto eher ist er beim Mittagessen. (rennen)", "answers": ["rennt"], "explain": "Verb am Ende."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "desto oder umso?", "instruction_de": "Ergänzen Sie ein passendes Wort.", "instruction_en": "Fill in desto/umso/je.", "items": [
   {"q": "Je lauter ich bin, ___ mehr Leute hören mich.", "answers": ["desto", "umso"], "explain": "beides möglich."},
   {"q": "___ eher, desto besser.", "answers": ["Je"], "explain": "Je eher, desto besser."},
   {"q": "Je älter ich werde, ___ ruhiger bin ich.", "answers": ["desto", "umso"], "explain": "beides möglich."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["desto stärker werden sie.", "Je mehr sie trainieren,"], "answer": "Je mehr sie trainieren, desto stärker werden sie.", "alt": []},
   {"words": ["desto", "Je lauter,", "besser."], "answer": "Je lauter, desto besser.", "alt": []},
   {"words": ["ich nachdenke,", "Je mehr", "desto weniger weiß ich."], "answer": "Je mehr ich nachdenke, desto weniger weiß ich.", "alt": []},
   {"words": ["desto schlauer wird er.", "Je mehr Tobi guckt,"], "answer": "Je mehr Tobi guckt, desto schlauer wird er.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Grammatik", "title_de": "Welcher Satz ist richtig?", "instruction_de": "Wählen Sie den richtigen Satz.", "instruction_en": "Choose the correct sentence.", "items": [
   {"q": "Training", "options": ["Je mehr sie trainieren, desto stärker werden sie.", "Je mehr sie trainieren, desto werden sie stärker.", "Je mehr trainieren sie, desto stärker werden sie."], "answer": 0, "explain": "je … Verb am Ende; desto + Komparativ + Verb.", "t": t("stärker werden sie")},
   {"q": "Sonne", "options": ["Je länger wir in der Sonne sitzen, desto schlimmer wird unser Sonnenbrand.", "Je länger wir sitzen in der Sonne, desto schlimmer unser Sonnenbrand wird.", "Je lang wir in der Sonne sitzen, desto schlimm wird unser Sonnenbrand."], "answer": 0, "explain": "Komparativ + Wortstellung.", "t": t("Sonnenbrand")},
   {"q": "Was bedeutet „schwindelig“?", "options": ["Alles dreht sich im Kopf.", "sehr müde", "sehr hungrig"], "answer": 0, "explain": "dizzy.", "t": t("schwindeliger")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Je mehr …", "instruction_de": "Schreiben Sie sechs eigene je … desto-Sätze über Ihr Leben (Deutsch lernen, Sport, Schlaf, Kaffee, Handy, Wetter). Ein Satz darf eine Kurzform sein (Je …, desto …).", "instruction_en": "Write six je … desto sentences.",
   "items": [{"q": "Sechs Sätze mit je … desto"}],
   "model": "Je mehr ich Deutsch spreche, desto weniger Angst habe ich vor Fehlern. Je länger ich am Handy bin, desto schlechter schlafe ich. Je mehr Kaffee ich trinke, desto nervöser werde ich. Je wärmer das Wetter ist, desto öfter gehe ich spazieren. Je früher ich ins Bett gehe, desto fitter bin ich am Morgen. Und beim Schokoladenkuchen gilt: Je mehr, desto besser!"}],
 speaking_mission={"goal": "Kettenspiel: Eine Person beginnt einen je-Satz, die nächste beendet ihn und beginnt einen neuen. / Chain game.",
  "prep": ["Komparative sammeln: mehr, länger, besser, schneller …"],
  "starters": ["Je mehr ich …,", "desto …", "Je länger …,", "umso …", "Je eher, desto besser!"],
  "checklist": ["I used comparatives correctly.", "I put the verb at the end in the je-clause.", "I put the verb after desto + comparative.", "I used umso once."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Komparativ von „gut“?", "a": "besser"}, {"q": "Komparativ von „hoch“?", "a": "höher"}, {"q": "Je-Satz oder Desto-Satz: Wo steht das Verb am Ende?", "a": "im Je-Satz"},
   {"q": "Anderes Wort für „desto“?", "a": "umso"}, {"q": "Je eher, …", "a": "desto besser"}, {"q": "Was ist „schwindelig“ auf Englisch?", "a": "dizzy"}],
  "can_do": ["I can use je … desto.", "I can form comparatives.", "I know the word order.", "I know je … umso."]},
 sprachmemo={"prompts": ["Je mehr ich Deutsch lerne, desto …", "Was wird besser, je mehr man übt?", "Je älter man wird, desto …", "Je … das Wetter, desto …"]},
 culture_note={"title": "Deutsch an Schulen in den USA", "text": "German is one of the most popular foreign languages at American high schools after Spanish and French – partly because millions of Americans have German ancestors; German-Americans are one of the largest heritage groups in the USA. Many schools run exchange programmes with partner schools in Germany, such as the German American Partnership Program (GAPP). In class, games and acted scenes like the ones in this video are a popular way to practise grammar such as je … desto."})
