"""ep107 – How to form sentences with "Um... zu" | Super Easy German (93)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(107, "xttZMYQ4HFE", "How to form sentences with \"Um... zu\" | Super Easy German (93)", 194, ads=[(161, 186, "App plug")])
H, N = "Cari", "Sprecherin"
c.U = [
 (H, "Hallo, Leute! Wir begrüßen euch heute aus Mexiko-Stadt, und weil wir an einer Sprachschule sind, drehen wir ein neues Video für euch. Heute geht es um das Thema „um … zu“. Wir zeigen euch, wie man Sätze im Deutschen bildet mit „um … zu“. Los geht's!", unc("ASR: 'am central engpass extraklasse und tomaten elite doppel die technik kann das ja nicht'; this passage is omitted")),
 (N, "Er spielt Gitarre, um Geld zu verdienen.", unc("Name unclear in the captions; omitted")),
 (N, "Sie putzt ihre Brille, um die Tafel besser zu sehen.", unc("Name unclear; omitted")),
 (N, "Er zeigt seinen Studentenausweis, um in die Schule zu kommen.", unc("Name unclear; omitted")),
 (N, "Sie fährt jeden Morgen mit dem Fahrrad, um zur Schule zu kommen.", unc("Name unclear; omitted")),
 (N, "Sie tanzen, um Spaß zu haben."),
 (N, "Sie zieht sich eine Jacke an, um nicht zu frieren.", unc("Name unclear; omitted")),
 (N, "Daniel steigt auf einen Stuhl, um den Beamer anzumachen."),
 (N, "Christian liest ein Buch, um neue Vokabeln zu lernen."),
 (N, "Sie üben „O Tannenbaum“, um nächste Woche beim Weihnachtsfest zu singen."),
 (N, "Sie haben ein Plakat aufgehängt, um Werbung für ihre Workshops zu machen.", unc("Spoken: 'aufgehangen'; ASR: 'unseren workshops'")),
 (N, "Sie rennen, um nicht zu spät zum Unterricht zu kommen."),
 (N, "Oskar isst im Unterricht, um nicht zu verhungern.", unc("ASR: 'ist im unterricht'")),
 (N, "Die Studenten geben ihre Hausaufgaben ab, um einen Stempel zu bekommen."),
 (N, "Man lernt Deutsch, um einen Master in Deutschland zu machen."),
 (N, "Er guckt auf sein Handy, um die Nachrichten zu lesen.", unc("Name unclear; omitted")),
 (H, "Danke schön, dass ihr heute zugeschaltet habt, und wir freuen uns auf bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Example sentences filmed at a language school in Mexico City. Names in the captions are often garbled (jahre, da lila, israel, die bahn, kenia, klavier); where unclear, the sentence is printed with a pronoun.", "medium"),
          (0, "am central engpass extraklasse und tomaten elite doppel die technik kann das ja nicht", "(omitted)", "Unclear", "low"), (17, "wie man setze", "wie man Sätze", "ASR", "high"),
          (85, "an zu machen", "anzumachen", "Spelling", "high"), (103, "o tannebaum", "„O Tannenbaum“", "Song title", "high"),
          (118, "aufgehangen … unseren workshops", "aufgehängt … ihre Workshops", "Standard form; perspective of the narrator", "medium"),
          (125, "oskar ist im unterricht um nicht zu verhungern", "Oskar isst im Unterricht", "ASR; isst fits 'verhungern'", "medium")]:
    c.log(*a)
V = c.vocab
V("Sprachschule", "Nomen", "language school", "weil wir an einer Sprachschule sind", "Ich lerne Deutsch an einer Sprachschule.", article="die", plural="die Sprachschulen", group="Schule")
V("drehen", "Verb", "to film, to shoot", "drehen wir ein neues Video für euch", "Sie drehen einen Film in Berlin.", group="Medien", forms="dreht – hat gedreht")
V("Sätze bilden", "Ausdruck", "to form sentences", "wie man Sätze im Deutschen bildet", "Bilden Sie Sätze mit „um … zu“.", level="expression", group="Sprache")
V("Geld verdienen", "Ausdruck", "to earn money", "Er spielt Gitarre, um Geld zu verdienen.", "Im Sommer verdiene ich Geld als Kellner.", level="expression", group="Arbeit")
V("putzen", "Verb", "to clean", "Sie putzt ihre Brille", "Ich putze mir die Zähne.", group="Alltag", forms="putzt – hat geputzt")
V("Tafel", "Nomen", "board (classroom)", "um die Tafel besser zu sehen", "Die Lehrerin schreibt an die Tafel.", article="die", plural="die Tafeln", group="Schule")
V("Studentenausweis", "Nomen", "student ID card", "Er zeigt seinen Studentenausweis", "Mit dem Studentenausweis bekommst du Rabatt.", article="der", plural="die Studentenausweise", group="Schule")
V("Spaß haben", "Ausdruck", "to have fun", "Sie tanzen, um Spaß zu haben.", "Wir hatten viel Spaß auf der Party.", level="expression", group="Freizeit")
V("sich anziehen", "Verb, trennbar, reflexiv", "to put on (clothes), to get dressed", "Sie zieht sich eine Jacke an", "Zieh dich warm an!", group="Kleidung", forms="zieht sich an – hat sich angezogen")
V("frieren", "Verb", "to be cold, to freeze", "um nicht zu frieren", "Ich friere, mach bitte das Fenster zu.", group="Wetter", forms="friert – fror – hat gefroren")
V("steigen auf", "Verb + Akk.", "to climb onto", "Daniel steigt auf einen Stuhl", "Die Katze steigt auf den Tisch.", group="Bewegung", forms="steigt – ist gestiegen")
V("Beamer", "Nomen", "projector", "um den Beamer anzumachen", "Der Beamer funktioniert nicht.", article="der", plural="die Beamer", group="Technik", note="false friend: English 'beamer' = BMW")
V("anmachen", "Verb, trennbar", "to switch on", "um den Beamer anzumachen", "Mach bitte das Licht an!", group="Technik", forms="macht an – hat angemacht", note="Gegenteil: ausmachen")
V("Vokabeln", "Nomen, Plural", "vocabulary (words)", "um neue Vokabeln zu lernen", "Ich lerne jeden Tag zehn Vokabeln.", article="die", plural="die Vokabeln", group="Sprache", note="Singular: die Vokabel")
V("üben", "Verb", "to practise", "Sie üben „O Tannenbaum“", "Ich übe jeden Tag Klavier.", group="Lernen", forms="übt – hat geübt")
V("Weihnachtsfest", "Nomen", "Christmas party/celebration", "um nächste Woche beim Weihnachtsfest zu singen", "Das Weihnachtsfest feiern wir mit der Familie.", article="das", plural="die Weihnachtsfeste", group="Feste")
V("Plakat", "Nomen", "poster", "Sie haben ein Plakat aufgehängt", "An der Wand hängt ein Plakat.", article="das", plural="die Plakate", group="Werbung")
V("aufhängen", "Verb, trennbar", "to hang up", "Sie haben ein Plakat aufgehängt", "Ich hänge die Wäsche auf.", group="Alltag", forms="hängt auf – hat aufgehängt", note="ugs. Partizip oft: aufgehangen")
V("Werbung machen für", "Ausdruck", "to advertise, to promote", "um Werbung für ihre Workshops zu machen", "Wir machen Werbung für unser Café.", level="expression", group="Werbung")
V("rennen", "Verb", "to run", "Sie rennen, um nicht zu spät zum Unterricht zu kommen.", "Ich muss rennen, sonst verpasse ich den Bus.", group="Bewegung", forms="rennt – rannte – ist gerannt")
V("Unterricht", "Nomen", "lessons, class", "um nicht zu spät zum Unterricht zu kommen", "Der Unterricht beginnt um acht.", article="der", plural="(kein Plural)", group="Schule")
V("verhungern", "Verb", "to starve", "um nicht zu verhungern", "Ich verhungere gleich! (ugs. = Ich habe großen Hunger.)", group="Essen", forms="verhungert – ist verhungert")
V("Hausaufgaben abgeben", "Ausdruck", "to hand in homework", "Die Studenten geben ihre Hausaufgaben ab", "Bitte gebt die Hausaufgaben bis Freitag ab.", level="expression", group="Schule")
V("Stempel", "Nomen", "stamp", "um einen Stempel zu bekommen", "Im Pass ist ein Stempel.", article="der", plural="die Stempel", group="Schule")
V("einen Master machen", "Ausdruck", "to do a master's degree", "um einen Master in Deutschland zu machen", "Sie macht einen Master in Informatik.", level="expression", group="Studium")
V("zuschalten", "Verb, trennbar", "to tune in, to join (online)", "dass ihr heute zugeschaltet habt", "Viele Zuschauer haben sich live zugeschaltet.", level="extra", group="Medien", forms="schaltet zu – hat zugeschaltet")
c.grammar_lib("um_zu", ["Er spielt Gitarre, um Geld zu verdienen.", "Christian liest ein Buch, um neue Vokabeln zu lernen.", "Man lernt Deutsch, um einen Master in Deutschland zu machen."],
 new=["Ich lerne Deutsch, um in Deutschland zu studieren.", "Sie spart Geld, um eine Reise zu machen.", "Wir stehen früh auf, um den Sonnenaufgang zu sehen."],
 note="The um-clause can come after or before the main clause: Um Geld zu verdienen, spielt er Gitarre. (Then the main-clause verb comes first.)", title_en="Purpose: um … zu + infinitive")
c.grammar_new("um_zu_trennbar_nicht", "um … zu: trennbare Verben und Verneinung", "um … zu with separable verbs and negation",
 "With separable verbs, zu goes between prefix and verb and is written as one word: anmachen → um den Beamer anzumachen, aufstehen → um früh aufzustehen. To say what you want to avoid, put nicht before zu: um nicht zu frieren, um nicht zu spät zu kommen. Reflexive verbs keep sich: um sich anzuziehen.",
 {"head": ["Verb", "um … zu"], "rows": [["verdienen", "um Geld zu verdienen"], ["anmachen", "um den Beamer anzumachen"], ["abgeben", "um die Hausaufgaben abzugeben"], ["frieren (nicht)", "um nicht zu frieren"], ["kommen (nicht zu spät)", "um nicht zu spät zu kommen"]]},
 ["Daniel steigt auf einen Stuhl, um den Beamer anzumachen.", "Sie zieht sich eine Jacke an, um nicht zu frieren.", "Sie rennen, um nicht zu spät zum Unterricht zu kommen."],
 ["Ich stelle den Wecker, um früh aufzustehen.", "Er nimmt einen Schirm mit, um nicht nass zu werden.", "Sie ruft an, um den Termin abzusagen."],
 "Not: um an zu machen / um zu anmachen. Correct: um anzumachen.",
 [{"q": "um … (aufräumen)", "a": "um aufzuräumen"}, {"q": "Ich esse, um nicht … (verhungern)", "a": "um nicht zu verhungern"}, {"q": "um … (einkaufen)", "a": "um einzukaufen"}])
c.grammar_lib("reflexiv", ["Sie zieht sich eine Jacke an, um nicht zu frieren."],
 new=["Ich ziehe mich schnell an.", "Zieh dir eine Jacke an!", "Wir ziehen uns warm an."],
 note="sich anziehen: with an object (eine Jacke) the reflexive pronoun is dative: Ich ziehe mir eine Jacke an. Without an object it is accusative: Ich ziehe mich an.",
 title_en="Reflexive verbs: sich anziehen")
t = c.t
c.write(
 title_de="Sätze mit „um … zu“", title_en="Sentences with 'um … zu'",
 hook="Why do people do things? At a language school in Mexico City, students act out short scenes: one plays guitar to earn money, one climbs on a chair to switch on the projector, one eats in class so as not to starve. Every scene is an 'um … zu' sentence.",
 study_time_min=75,
 outcomes=[{"de": "Ich kann mit um … zu ein Ziel ausdrücken.", "en": "I can express a goal with um … zu."},
  {"de": "Ich bilde um … zu mit trennbaren Verben (anzumachen).", "en": "I use um … zu with separable verbs."},
  {"de": "Ich verneine mit um nicht zu.", "en": "I use um nicht zu."},
  {"de": "Ich kenne Wörter aus dem Unterricht.", "en": "I know classroom words."}],
 toc={"kommunikation": ["Ziele und Gründe nennen", "Alltag in der Sprachschule beschreiben"], "wortschatz": ["Schule und Unterricht", "Alltag", "Freizeit"], "grammatik": ["um … zu", "anzumachen, um nicht zu", "sich anziehen"], "aussprache": ["Satzmelodie mit Komma"], "landeskunde": "Deutsch lernen weltweit: Goethe-Institute und Sprachschulen", "film": "How to form sentences with 'Um … zu'"},
 meet_episode={"intro": "Super Easy German visits a language school in Mexico City. Students act out scenes, and each one is described with an um … zu sentence.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Narrator", "role": "example sentences"}], "format": "Grammar video with acted scenes.",
  "before_watch": ["Why are you learning German?", "Why do people go to a language school?", "What do you do so as not to be late?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the video filmed?", "options": ["At a language school in Mexico City", "In Berlin", "At a university in Vienna"], "answer": 0},
   {"q": "What is the grammar topic?", "options": ["um … zu", "weil", "Perfekt"], "answer": 0},
   {"q": "Who acts out the scenes?", "options": ["Students at the school", "Actors", "Children"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does she clean her glasses?", "options": ["To see the board better", "Because they are new", "To read a book"], "answer": 0, "t": t("Tafel besser zu sehen")},
   {"q": "Why does Daniel climb on a chair?", "options": ["To switch on the projector", "To hang a poster", "To sing"], "answer": 0, "t": t("Beamer anzumachen")},
   {"q": "Why are they practising 'O Tannenbaum'?", "options": ["For the Christmas party", "For an exam", "For a video"], "answer": 0, "t": t("Weihnachtsfest")},
   {"q": "Why do the students hand in their homework?", "options": ["To get a stamp", "To go home", "To get money"], "answer": 0, "t": t("Stempel")},
   {"q": "Why does someone learn German?", "options": ["To do a master's in Germany", "To travel", "To work in Mexico"], "answer": 0, "t": t("einen Master")}]}},
 vocab_map={"title": "In der Sprachschule", "groups": [
   {"label": "Schule und Unterricht", "items": ["die Sprachschule", "die Tafel", "der Studentenausweis", "der Unterricht", "die Vokabeln", "üben", "Hausaufgaben abgeben", "der Stempel", "einen Master machen", "Sätze bilden"]},
   {"label": "Alltag", "items": ["putzen", "sich anziehen", "frieren", "steigen auf", "rennen", "verhungern", "aufhängen", "anmachen", "der Beamer"]},
   {"label": "Freizeit und Medien", "items": ["Geld verdienen", "Spaß haben", "das Weihnachtsfest", "das Plakat", "Werbung machen für", "drehen", "zuschalten"]}]},
 pronunciation={"focus": "Satzmelodie mit Komma", "explanation": "In a sentence with an um-clause, the voice goes slightly up at the comma (the sentence is not finished) and down at the end: Er spielt Gitarre ↗, um Geld zu verdienen ↘. Stress the important new word in each part: GiTARre … GELD.",
  "items": [{"de": "Er spielt Gitarre, ↗ um Geld zu verdienen. ↘", "note": "up – down"}, {"de": "Sie rennen, ↗ um nicht zu spät zu kommen. ↘", "note": "up – down"}, {"de": "um den Beamer anzumachen", "note": "AN-zu-ma-chen"}],
  "task": "Sagen Sie drei Sätze mit um … zu über Ihren Alltag und achten Sie auf die Melodie."},
 real_life=[{"title": "In der Sprachschule", "context": "Anmeldung für einen Kurs. / Signing up for a course.", "lines": [
   {"speaker": "Sekretärin", "text": "Warum möchten Sie Deutsch lernen?"}, {"speaker": "Diego", "text": "Ich lerne Deutsch, um in Deutschland einen Master zu machen."},
   {"speaker": "Sekretärin", "text": "Dann empfehle ich den Intensivkurs. Er beginnt um acht Uhr."}, {"speaker": "Diego", "text": "So früh? Dann muss ich um sechs aufstehen, um pünktlich zu sein."},
   {"speaker": "Sekretärin", "text": "Bringen Sie bitte Ihren Studentenausweis mit, um Rabatt zu bekommen."}]},
  {"title": "Morgens vor dem Unterricht", "context": "Zwei Mitbewohner. / Two flatmates.", "lines": [
   {"speaker": "Lea", "text": "Warum rennst du denn so?"}, {"speaker": "Tom", "text": "Um nicht zu spät zum Unterricht zu kommen!"},
   {"speaker": "Lea", "text": "Zieh dir eine Jacke an, um nicht zu frieren. Es ist kalt."}, {"speaker": "Tom", "text": "Keine Zeit! Ich nehme ein Brötchen mit, um nicht zu verhungern."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Grammatik", "title_de": "Wer macht was – und warum?", "instruction_de": "Ordnen Sie Handlung und Ziel zu.", "instruction_en": "Match action and goal.", "pairs": [["Er spielt Gitarre,", "um Geld zu verdienen."], ["Sie putzt ihre Brille,", "um die Tafel besser zu sehen."], ["Sie tanzen,", "um Spaß zu haben."], ["Sie zieht sich eine Jacke an,", "um nicht zu frieren."], ["Daniel steigt auf einen Stuhl,", "um den Beamer anzumachen."], ["Christian liest ein Buch,", "um neue Vokabeln zu lernen."], ["Sie rennen,", "um nicht zu spät zu kommen."], ["Oskar isst im Unterricht,", "um nicht zu verhungern."]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Szenen", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie kommt eine Studentin jeden Morgen zur Schule?", "options": ["mit dem Fahrrad", "mit dem Bus", "zu Fuß"], "answer": 0, "explain": "„… mit dem Fahrrad, um zur Schule zu kommen.“", "t": t("mit dem Fahrrad")},
   {"q": "Wofür machen sie Werbung?", "options": ["für Workshops", "für ein Konzert", "für ein Café"], "answer": 0, "explain": "„… Werbung für ihre Workshops …“", "t": t("Workshops")},
   {"q": "Warum guckt jemand auf sein Handy?", "options": ["um die Nachrichten zu lesen", "um zu telefonieren", "um ein Foto zu machen"], "answer": 0, "explain": "„… um die Nachrichten zu lesen.“", "t": t("Nachrichten")},
   {"q": "Was zeigt jemand, um in die Schule zu kommen?", "options": ["den Studentenausweis", "den Pass", "ein Ticket"], "answer": 0, "explain": "„… seinen Studentenausweis …“", "t": t("Studentenausweis")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Das Video wurde in Berlin gedreht.", "answer": False, "explain": "„… aus Mexiko-Stadt …“", "t": t("Mexiko-Stadt")},
   {"q": "Sie üben ein Weihnachtslied.", "answer": True, "explain": "„O Tannenbaum“", "t": t("Tannenbaum")},
   {"q": "Die Studenten geben die Hausaufgaben ab, um nach Hause zu gehen.", "answer": False, "explain": "„… um einen Stempel zu bekommen.“", "t": t("Stempel")},
   {"q": "Sie haben ein Plakat aufgehängt.", "answer": True, "explain": "„Sie haben ein Plakat aufgehängt …“", "t": t("Plakat")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "um … zu", "instruction_de": "Ergänzen Sie den Infinitiv mit zu.", "instruction_en": "Infinitive with zu.", "items": [
   {"q": "Er spielt Gitarre, um Geld ___. (verdienen)", "answers": ["zu verdienen"], "explain": "zu + Infinitiv."},
   {"q": "Sie tanzen, um Spaß ___. (haben)", "answers": ["zu haben"], "explain": "zu haben."},
   {"q": "Ich lerne Deutsch, um in Wien ___. (studieren)", "answers": ["zu studieren"], "explain": "zu studieren."},
   {"q": "Er liest, um neue Vokabeln ___. (lernen)", "answers": ["zu lernen"], "explain": "zu lernen."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Trennbare Verben", "instruction_de": "Schreiben Sie das Verb mit zu in einem Wort.", "instruction_en": "Separable verbs.", "items": [
   {"q": "um den Beamer ___ (anmachen)", "answers": ["anzumachen"], "explain": "an-zu-machen."},
   {"q": "um die Hausaufgaben ___ (abgeben)", "answers": ["abzugeben"], "explain": "ab-zu-geben."},
   {"q": "um früh ___ (aufstehen)", "answers": ["aufzustehen"], "explain": "auf-zu-stehen."},
   {"q": "um im Supermarkt ___ (einkaufen)", "answers": ["einzukaufen"], "explain": "ein-zu-kaufen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "um nicht zu", "instruction_de": "Ergänzen Sie mit um nicht zu.", "instruction_en": "um nicht zu.", "items": [
   {"q": "Sie zieht eine Jacke an, um ___ ___ frieren.", "answers": ["nicht", "zu"], "explain": "um nicht zu frieren."},
   {"q": "Oskar isst, um nicht ___ verhungern.", "answers": ["zu"], "explain": "um nicht zu verhungern."},
   {"q": "Ich nehme einen Schirm mit, um nicht nass ___ ___.", "answers": ["zu", "werden"], "explain": "um nicht nass zu werden."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["um Geld", "Er spielt Gitarre,", "zu verdienen."], "answer": "Er spielt Gitarre, um Geld zu verdienen.", "alt": []},
   {"words": ["anzumachen.", "Daniel steigt auf einen Stuhl,", "um den Beamer"], "answer": "Daniel steigt auf einen Stuhl, um den Beamer anzumachen.", "alt": []},
   {"words": ["zu frieren.", "um nicht", "Sie zieht sich eine Jacke an,"], "answer": "Sie zieht sich eine Jacke an, um nicht zu frieren.", "alt": []},
   {"words": ["lerne ich Deutsch.", "Um in Deutschland zu studieren,"], "answer": "Um in Deutschland zu studieren, lerne ich Deutsch.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Grammatik", "title_de": "Richtig oder falsch gebaut?", "instruction_de": "Welcher Satz ist richtig?", "instruction_en": "Which sentence is correct?", "items": [
   {"q": "Beamer anmachen", "options": ["um den Beamer anzumachen", "um den Beamer zu anmachen", "um zu den Beamer anmachen"], "answer": 0, "explain": "zu zwischen Präfix und Verb.", "t": t("anzumachen")},
   {"q": "nicht frieren", "options": ["um nicht zu frieren", "um zu nicht frieren", "um zu frieren nicht"], "answer": 0, "explain": "nicht vor zu.", "t": t("nicht zu frieren")},
   {"q": "Satzanfang mit um", "options": ["Um Geld zu verdienen, spielt er Gitarre.", "Um Geld zu verdienen, er spielt Gitarre.", "Um zu Geld verdienen, spielt er Gitarre."], "answer": 0, "explain": "Nach dem um-Satz: Verb zuerst.", "t": t("um Geld zu verdienen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Ziele", "instruction_de": "Warum machen Sie diese Dinge? Schreiben Sie sechs Sätze mit um … zu (mindestens einen mit um nicht zu und einen mit trennbarem Verb). Themen: Deutsch lernen, Sport, Arbeit, Wochenende, Morgenroutine.", "instruction_en": "Write six um … zu sentences.",
   "items": [{"q": "Sechs Sätze über meine Ziele"}],
   "model": "Ich lerne Deutsch, um in Deutschland zu arbeiten. Ich gehe dreimal pro Woche joggen, um fit zu bleiben. Ich stelle zwei Wecker, um nicht zu verschlafen. Am Sonntag koche ich viel, um unter der Woche Zeit zu sparen. Ich rufe meine Eltern jeden Freitag an, um ihnen von meiner Woche zu erzählen. Ich gehe abends früh ins Bett, um morgens früh aufzustehen."}],
 speaking_mission={"goal": "Pantomime: Spielen Sie eine Handlung vor. Die anderen raten mit einem um … zu-Satz, warum Sie das tun. / Act it out and guess.",
  "prep": ["eine Handlung wählen", "das Ziel überlegen"],
  "starters": ["Du …, um … zu …", "Du …, um nicht zu …", "Um … zu …, …"],
  "checklist": ["I used um … zu correctly.", "I used one separable verb.", "I used um nicht zu.", "I started one sentence with Um."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "anmachen + um … zu = ?", "a": "um anzumachen"}, {"q": "Er isst, um nicht … (verhungern)", "a": "zu verhungern"}, {"q": "Wo steht das Verb nach „Um … zu …,“?", "a": "direkt danach (Position 1 im Hauptsatz)"},
   {"q": "Was ist ein Beamer?", "a": "ein Projektor"}, {"q": "Gegenteil von „anmachen“?", "a": "ausmachen"}, {"q": "Wo wurde das Video gedreht?", "a": "in Mexiko-Stadt"}],
  "can_do": ["I can express goals with um … zu.", "I can use separable verbs with zu.", "I can say um nicht zu.", "I know classroom words."]},
 sprachmemo={"prompts": ["Warum lernen Sie Deutsch?", "Was machen Sie, um nicht zu spät zu kommen?", "Was tun Sie, um neue Vokabeln zu lernen?", "Was machen Sie, um Spaß zu haben?"]},
 culture_note={"title": "Deutsch lernen weltweit: Goethe-Institute und Sprachschulen", "text": "About 15 million people around the world are learning German as a foreign language. The Goethe-Institut, Germany's cultural institute, has around 150 branches in more than 90 countries – including Mexico City – and offers courses and the internationally recognised exams from A1 to C2. Many learners study German to do a degree in Germany, where most public universities charge no tuition fees, or to work there; German is also widely taught in schools in Poland, Russia and France. Private language schools and online courses complement this offer."})
