"""ep071 – German Swearwords (2) | Easy German 42"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(71, "DJM0wQlcGhc", "German Swearwords (2) | Easy German 42", 393)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Liebe Zuschauer von Easy German, wir sind heute wieder in der Stadt, wir fragen Leute für euch, und unser heutiges Thema ist das Wort „Schimpfwörter“. Wir gucken mal, wie Leute fluchen, welche Schimpfwörter sie im Deutschen benutzen. Und dafür haben wir heute ein ganzes Team mit dabei: Wir sind heute hier mit Anna und mit Jasi, und die beiden werden ihr eigenes Team bilden."),
 (I, "Wir haben also zwei Kameras, zwei Mikrofone, zwei Interviewer, und wir gucken mal, wer heute die besten Schimpfwörter mit nach Hause bringt."), (P(1), "Wir, auf jeden Fall! Wir gewinnen."), (I, "Wieso?"), (P(1), "Wir sind einfach schlauer als ihr."), (I, "Ach so. Das werden wir mal sehen. Okay, dann geht's los!"),
 (I, "Lieblingsschimpfwort?"), (P(2), "Scheiße. Ich fluche zu oft."), (I, "Was kommt denn da dann bei dir so raus, wenn du fluchst?"), (P(2), "Ja, so was wie „verdammt“ oder „wie dumm das jetzt war“.", unc("Answer partly unclear")),
 (I, "Und wie oft sagst du das dann so?"), (P(3), "Oh, nicht so oft. Es geht."), (P(4), "Ich glaube, das Erste, was mir einfällt: Mist. Mist."), (I, "Geht's noch schlimmer?"), (P(4), "Nein. Wenn man Kinder hat, versucht man, sich das andere Wort abzugewöhnen."),
 (I, "Also, was sind eure Lieblingsschimpfwörter?"), (P(5), "Auf Englisch."), (I, "Glaubt ihr, das ist nicht so schlimm, wie wenn man das auf Deutsch sagt?"), (P(5), "Ich glaube, das hat die gleiche Bedeutung."),
 (P(6), "Also ich bin zu alt dafür, das ist das Problem."), (I, "Ah, und deswegen flucht man dann nicht mehr in dem Alter?"), (P(6), "Richtig. Keinen Plan.", unc("Joke about age (140) omitted")),
 (I, "Was ist das schlimmste Wort, was ihr kennt?"),
 (P(7), "Also das schlimmste Wort ist, wenn jemand zu mir ein Schimpfwort über meine Mutter sagt. Weil das geht gegen meine Familie, gegen meine Mutter, die mich zur Welt gebracht hat. Du könntest mich die ganze Zeit beschimpfen, aber das geht gegen meine Mutter und nicht gegen mich. Und das ist wirklich ein verletzendes Wort.", unc("The insult itself is not reproduced; ASR partly unclear")),
 (I, "Wenn du jetzt schon „Scheiße“ sagst, was sagst du denn dann, wenn du richtig sauer bist? Wenn du gerade durch eine Scherbe gefahren bist und dein Reifen wird platt, und du musst dringend wohin?"), (P(8), "Ja, „verdammte Kacke“."),
 (I, "Was gibt's noch für typische Sachen?"), (P(9), "Manchmal sagen auch viele so „behindert“, quasi. So: Das ist behindert.", unc("Discriminatory use, see culture note")), (I, "Sag mal eine Situation, wo du das das letzte Mal gesagt hast."), (P(9), "Ich glaube, auf der Arbeit."), (I, "Was muss da passieren auf der Arbeit, dass du dich richtig aufregst?"),
 (P(9), "Neulich wollte ich zum Beispiel eine Dienstreise genehmigt bekommen. Das ging dann nicht, und da wollte ich gerne hin. Und ja, da habe ich mich geärgert, und da habe ich ein bisschen vor mich hin geflucht.", unc("ASR: 'ein bisschen V michchen geflucht'")),
 (I, "Fluchen Sie oft?"), (P(10), "Sehr oft, ja."), (I, "Und wie oft kommt das vor?"), (P(10), "Ganz normaler Sprachgebrauch. Also auch aus Spaß, just for fun.", unc("Frequency in the answer unclear")),
 (I, "Und wie ist das so bei euch in der Familie? Fluchen da alle so?"), (P(11), "Ja, meine Mutter schon."), (I, "Hast du von ihr alles gelernt?"), (P(11), "Die hat mir alles beigebracht, die gute Frau."), (I, "Und was sagt die dann so, wenn die sich aufregt?"), (P(11), "Keine Ahnung. „Die Waschmaschine ist wieder ausgelaufen“ – alles Mögliche.", unc("Insults in the answer omitted")),
 (P(12), "Also ich muss ganz ehrlich sagen, dass ich da relativ stumpf bin und eigentlich oft irgendwie so was wie „du Affe“ sage."),
 (I, "Und wenn du fluchst und dich über was aufregst, was kommt dann so?"), (P(13), "„So eine beschissene Kacke.“"), (I, "Okay. Und was ist so eine typische Situation, wo dann so was kommt?"),
 (P(13), "Meistens, wenn irgendwas nicht hinhaut. Also ich bin sehr ungeduldig, und dann, immer wenn ich irgendwie keine Geduld habe und irgendwas nicht klappt, dann drehe ich durch."), (I, "Kommt dann auch mal was auf Englisch oder nur Deutsch?"), (P(13), "Teilweise auch auf Englisch oder auch auf Spanisch."),
 (I, "Glaubst du, du fluchst mehr als deine Eltern zum Beispiel?"), (P(14), "Nee, ich glaube nicht."), (I, "Glaubst du, du fluchst mehr als deine Eltern?"), (P(15), "Ja, ja, ja, auf jeden Fall."), (I, "Fluchen die überhaupt nicht?"), (P(15), "Ich weiß nicht. Ich denke mal, die fluchen nicht oft, glaube ich."),
 (I, "Und was ist das Letzte, was ihr vielleicht erlebt habt, als ihr euch richtig aufgeregt habt?"), (P(16), "Das war letzte Woche, auf einer Party. Da gab's ein bisschen Stress, und dann hat der Türsteher mich rausgetragen. Ein Monat Hausverbot: Du kommst da nicht mehr rein.", unc("Story shortened; insults omitted")),
]
for a in [(0, "(whole video)", "(edited)", "Second episode about swear words with many strong insults. Mild and common expressions are kept as the topic; sexual, misogynist and family insults are omitted and logged. Nothing has been invented.", "high"),
          (56, "scheiße [ __ ] das auf ja bestimmt WM am Tag scheiße", "(omitted)", "Censored/unclear fragment", "low"), (70, "das arscht", "(omitted)", "Vulgar fragment", "medium"),
          (78, "[ __ ] you okay Flucht", "(omitted)", "English swear word", "high"), (94, "schimpwerter ja du hurens ja du darfst dir gerne alles auspacken", "(omitted)", "Insult omitted", "high"),
          (103, "ich bin schon 140 … Arschloch verdammt und sagt ihr das oft ja schon schimwetter ja äh äh [ __ ] alles klar zu wem sagst du das …", "(omitted)", "Insults and unclear passage omitted", "high"),
          (129, "hurentochter [ __ ] hurentochter", "ein Schimpfwort über meine Mutter", "Insult not reproduced; meaning paraphrased in the speaker's own framing", "high"),
          (159, "ja aber ich sag das selber zu jeden ach ne", "(omitted)", "Fragment", "medium"),
          (247, "alles V k fickesicht k ich z.B fickgesicht oder pissgesicht Lieblingswörter", "(omitted)", "Vulgar insults omitted", "high"),
          (265, "Arschloch oder [ __ ] solche Sachen", "(omitted)", "Insults omitted", "high"), (304, "Pud de madre oder irgendwie what the [ __ ] … ich habe mal zu zu einem Mädchen aus meiner Klasse [ __ ] gesagt", "(omitted)", "Insults omitted", "high"),
          (345, "in wiron auf Party … ihr kleinen [ __ ] … warum immer die schwarz warum nicht die blonde", "(shortened)", "Story with insults and stereotypes shortened", "high")]:
    c.log(*a)
V = c.vocab
V("Team bilden", "Ausdruck", "to form a team", "und die beiden werden ihr eigenes Team bilden", "Wir bilden zwei Teams.", level="expression", group="Arbeit")
V("schlau", "Adj.", "clever, smart", "Wir sind einfach schlauer als ihr.", "Sie ist sehr schlau.", group="Eigenschaften")
V("dumm", "Adj.", "stupid", "„wie dumm das jetzt war“", "Das war eine dumme Idee.", group="Eigenschaften", note="Gegenteil: klug")
V("sich etwas abgewöhnen", "Verb, reflexiv, trennbar", "to break a habit", "versucht man, sich das andere Wort abzugewöhnen", "Ich will mir das Rauchen abgewöhnen.", group="Gewohnheiten", forms="gewöhnt sich ab – hat sich abgewöhnt", note="Gegenteil: sich angewöhnen")
V("Bedeutung", "Nomen", "meaning", "das hat die gleiche Bedeutung", "Was ist die Bedeutung dieses Wortes?", article="die", plural="die Bedeutungen", group="Sprache", note="bedeuten")
V("keinen Plan haben", "Ausdruck (ugs.)", "to have no idea", "Keinen Plan.", "Keinen Plan, wo er ist.", level="expression", group="Umgangssprache", note="= keine Ahnung")
V("zur Welt bringen", "Ausdruck", "to give birth to", "gegen meine Mutter, die mich zur Welt gebracht hat", "Sie hat Zwillinge zur Welt gebracht.", level="expression", group="Familie")
V("beschimpfen", "Verb", "to insult, to call names", "Du könntest mich die ganze Zeit beschimpfen", "Er hat den Schiedsrichter beschimpft.", group="Sprache", forms="beschimpft – hat beschimpft", note="+ Akk.")
V("verletzend", "Adj.", "hurtful", "Und das ist wirklich ein verletzendes Wort.", "Seine Worte waren sehr verletzend.", group="Gefühle", note="verletzen")
V("Scherbe", "Nomen", "shard, piece of broken glass", "Wenn du gerade durch eine Scherbe gefahren bist", "Pass auf, da liegen Scherben!", article="die", plural="die Scherben", group="Alltag")
V("Reifen", "Nomen", "tyre", "und dein Reifen wird platt", "Mein Fahrrad hat einen platten Reifen.", article="der", plural="die Reifen", group="Verkehr")
V("platt", "Adj.", "flat", "und dein Reifen wird platt", "Der Reifen ist platt.", group="Verkehr", note="ugs. auch: müde (Ich bin platt.)")
V("dringend", "Adj.", "urgent(ly)", "und du musst dringend wohin", "Ich muss dringend telefonieren.", group="Zeit")
V("sich aufregen", "Verb, reflexiv, trennbar", "to get upset, to get worked up", "dass du dich richtig aufregst", "Reg dich nicht so auf!", group="Gefühle", forms="regt sich auf – hat sich aufgeregt", note="sich aufregen über + Akk.")
V("Dienstreise", "Nomen", "business trip", "Neulich wollte ich zum Beispiel eine Dienstreise genehmigt bekommen.", "Nächste Woche habe ich eine Dienstreise nach Wien.", article="die", plural="die Dienstreisen", group="Arbeit")
V("genehmigen", "Verb", "to approve", "eine Dienstreise genehmigt bekommen", "Der Chef hat meinen Urlaub genehmigt.", group="Arbeit", forms="genehmigt – hat genehmigt", note="die Genehmigung")
V("sich ärgern", "Verb, reflexiv", "to be annoyed", "da habe ich mich geärgert", "Ich ärgere mich über den Stau.", group="Gefühle", forms="ärgert sich – hat sich geärgert", note="sich ärgern über + Akk.; der Ärger")
V("vor sich hin", "Ausdruck", "to oneself, under one's breath", "da habe ich ein bisschen vor mich hin geflucht", "Er summt vor sich hin.", level="expression", group="Sprache")
V("Sprachgebrauch", "Nomen", "usage, language use", "Ganz normaler Sprachgebrauch.", "Im heutigen Sprachgebrauch ist das Wort selten.", article="der", plural="(kein Plural)", group="Sprache")
V("auslaufen", "Verb, trennbar", "to leak", "„Die Waschmaschine ist wieder ausgelaufen“", "Die Milch ist ausgelaufen.", group="Alltag", forms="läuft aus – ist ausgelaufen")
V("stumpf", "Adj.", "blunt, dull; unimaginative", "dass ich da relativ stumpf bin", "Das Messer ist stumpf.", group="Eigenschaften", note="Gegenteil: scharf")
V("Affe", "Nomen", "monkey, ape", "so was wie „du Affe“ sage", "Im Zoo gibt es viele Affen.", article="der", plural="die Affen", group="Tiere", note="n-Deklination; als Schimpfwort mild")
V("hinhauen", "Verb, trennbar (ugs.)", "to work out", "Meistens, wenn irgendwas nicht hinhaut.", "Hoffentlich haut das mit dem Termin hin.", group="Umgangssprache", forms="haut hin – hat hingehauen", note="= klappen")
V("ungeduldig", "Adj.", "impatient", "Also ich bin sehr ungeduldig", "Sei nicht so ungeduldig!", group="Eigenschaften", note="die Geduld")
V("klappen", "Verb (ugs.)", "to work, to succeed", "und irgendwas nicht klappt", "Hat es mit der Wohnung geklappt?", group="Umgangssprache", forms="klappt – hat geklappt")
V("durchdrehen", "Verb, trennbar (ugs.)", "to lose it, to go crazy", "dann drehe ich durch", "Bei dem Lärm drehe ich durch!", group="Gefühle", forms="dreht durch – ist durchgedreht")
V("Türsteher", "Nomen", "bouncer", "dann hat der Türsteher mich rausgetragen", "Der Türsteher lässt uns nicht rein.", article="der", plural="die Türsteher", group="Freizeit")
V("Hausverbot", "Nomen", "ban (from a place)", "Ein Monat Hausverbot", "Er hat Hausverbot im Club.", article="das", plural="die Hausverbote", level="extra", group="Freizeit")
c.grammar_new("sich_aergern_aufregen", "Ärger ausdrücken: sich ärgern, sich aufregen, durchdrehen", "Expressing annoyance",
 "Reflexive verbs for anger: sich ärgern über + Akk. (Ich ärgere mich über den Chef), sich aufregen über + Akk. (Reg dich nicht auf!), sauer sein auf + Akk. Colloquial: durchdrehen (Ich drehe durch!), die Nerven verlieren. When something doesn't work: Das klappt nicht. Das haut nicht hin. Das läuft schief. Calming someone: Reg dich ab! Bleib ruhig! Ganz ruhig!",
 {"head": ["Ausdruck", "Struktur", "Beispiel"], "rows": [["sich ärgern", "über + Akk.", "Ich habe mich über die Absage geärgert."], ["sich aufregen", "über + Akk.", "Er regt sich über alles auf."], ["durchdrehen", "(ugs.)", "Wenn nichts klappt, drehe ich durch."], ["Das klappt nicht.", "(ugs.)", "= Das haut nicht hin."], ["Reg dich ab!", "Imperativ", "Ganz ruhig!"]]},
 ["da habe ich mich geärgert", "dass du dich richtig aufregst", "dann drehe ich durch"],
 ["Ich ärgere mich über den Stau.", "Warum regst du dich so auf?", "Bleib ruhig, das klappt schon!"],
 "sich ärgern = inner annoyance; sich aufregen = visibly getting worked up. Both are reflexive: ich ärgere mich, du regst dich auf.",
 [{"q": "Ich ärgere ___ über den Stau.", "a": "mich"}, {"q": "Reg ___ nicht so auf! (du)", "a": "dich"}, {"q": "Er regt sich ___ alles auf.", "a": "über"}])
c.grammar_lib("inf_zu", ["versucht man, sich das andere Wort abzugewöhnen", "Neulich wollte ich zum Beispiel eine Dienstreise genehmigt bekommen."],
 new=["Ich versuche, mir das Fluchen abzugewöhnen.", "Es ist schwer, ruhig zu bleiben.", "Er hat vergessen, die Tür abzuschließen."],
 note="After versuchen, vergessen, anfangen, aufhören: zu + infinitive. Separable verbs put zu in the middle: abzugewöhnen, aufzuhören.",
 title_en="Review: versuchen, … zu (abzugewöhnen)")
c.grammar_lib("komparativ_attributiv", ["Wir sind einfach schlauer als ihr.", "Glaubst du, du fluchst mehr als deine Eltern zum Beispiel?", "Geht's noch schlimmer?"],
 new=["Meine Schwester flucht mehr als ich.", "Auf Englisch klingt es weniger schlimm.", "Er ist ungeduldiger als sein Bruder."],
 note="Comparisons: Komparativ + als (schlauer als ihr, mehr als deine Eltern). Irregular: viel – mehr, gut – besser, gern – lieber.",
 title_en="Review: schlauer als, mehr als")
t = c.t
c.write(
 title_de="Deutsche Schimpfwörter (2)", title_en="German swear words (2)",
 hook="Part two of the swear-word challenge: parents who try to stop swearing because of their children, a flat tyre on the way to an urgent appointment, a business trip that wasn't approved – and the one insult that really hurts: anything against someone's mother.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann sagen, worüber ich mich ärgere.", "en": "I can say what annoys me."},
  {"de": "Ich verstehe, welche Wörter verletzend sind.", "en": "I understand which words are hurtful."},
  {"de": "Ich kann sich ärgern, sich aufregen und durchdrehen benutzen.", "en": "I can use sich ärgern, sich aufregen and durchdrehen."},
  {"de": "Ich kann Gewohnheiten beschreiben (sich etwas abgewöhnen).", "en": "I can describe habits."}],
 toc={"kommunikation": ["Ärger ausdrücken", "über Sprache und Respekt sprechen", "von Situationen erzählen"], "wortschatz": ["Gefühle", "Alltagsprobleme", "Umgangssprache"], "grammatik": ["sich ärgern, sich aufregen", "versuchen, … zu", "schlauer als, mehr als"], "aussprache": ["Umgangssprachliche Verkürzungen"], "landeskunde": "Diskriminierende Wörter vermeiden", "film": "German Swearwords (2)"},
 meet_episode={"intro": "The second part of the swear-word episode: two teams compete to collect the 'best' swear words. This chapter keeps the everyday expressions and leaves out the most offensive insults.",
  "speakers": [], "format": "Street interviews; contains vulgar language (strong insults removed).",
  "before_watch": ["When do you get really annoyed?", "Which words are hurtful in your culture?", "Do you swear more or less than your parents?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "How many teams are filming?", "options": ["Two", "One", "Three"], "answer": 0},
   {"q": "Which insult is the worst for one speaker?", "options": ["Anything against his mother", "Anything about his job", "Being called stupid"], "answer": 0},
   {"q": "Who swears more – young people or their parents?", "options": ["Mostly young people", "Mostly parents", "Nobody swears"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 4 try to stop swearing?", "options": ["Because of her children", "Because of her job", "Because of her partner"], "answer": 0, "t": t("Kinder hat")},
   {"q": "What happened to Person 8's bike in the example?", "options": ["A flat tyre from broken glass", "It was stolen", "The chain broke"], "answer": 0, "t": t("Scherbe")},
   {"q": "Why was Person 9 annoyed at work?", "options": ["A business trip wasn't approved", "The boss shouted", "A colleague was late"], "answer": 0, "t": t("Dienstreise")},
   {"q": "Who taught Person 11 to swear?", "options": ["Her mother", "Her friends", "Her teacher"], "answer": 0, "t": t("beigebracht")},
   {"q": "When does Person 13 lose patience?", "options": ["When something doesn't work", "In the morning", "In traffic"], "answer": 0, "t": t("ungeduldig")}]}},
 vocab_map={"title": "Ärger", "groups": [
   {"label": "Gefühle", "items": ["sich aufregen", "sich ärgern", "durchdrehen", "ungeduldig", "verletzend", "beschimpfen"]},
   {"label": "Alltagsprobleme", "items": ["die Scherbe", "der Reifen", "platt", "dringend", "auslaufen", "die Dienstreise", "genehmigen", "der Türsteher", "das Hausverbot"]},
   {"label": "Umgangssprache", "items": ["keinen Plan haben", "hinhauen", "klappen", "vor sich hin", "der Affe", "stumpf"]},
   {"label": "Sprache und Gewohnheiten", "items": ["die Bedeutung", "der Sprachgebrauch", "sich etwas abgewöhnen", "das Team bilden", "schlau", "dumm", "zur Welt bringen"]}]},
 pronunciation={"focus": "Umgangssprachliche Verkürzungen", "explanation": "In fast colloquial speech, endings and small words are shortened: Geht's (geht es), gibt's (gibt es), hab (habe), nich (nicht), 'n (ein/einen), ne? (nicht wahr?). Recognising these helps you understand street interviews – but in writing, use the full forms.",
  "items": [{"de": "Geht's noch?", "note": "= Geht es noch?"}, {"de": "Ich hab 'n Problem.", "note": "= Ich habe ein Problem."}, {"de": "Das klappt nich.", "note": "= nicht"}, {"de": "…, ne?", "note": "= nicht wahr?"}],
  "task": "Sagen Sie schnell und umgangssprachlich: „Ich hab 'n platten Reifen, das klappt heut nich, ne?“"},
 real_life=[{"title": "Platter Reifen", "context": "Am Telefon mit einer Kollegin. / On the phone with a colleague.", "lines": [
   {"speaker": "Mia", "text": "Hallo Sven, ich komme später. Ich bin durch eine Scherbe gefahren, und jetzt ist mein Reifen platt."}, {"speaker": "Sven", "text": "Oh nein! Ärgere dich nicht. Das Meeting fängt eh erst um zehn an."},
   {"speaker": "Mia", "text": "Ich muss aber dringend vorher noch was drucken."}, {"speaker": "Sven", "text": "Kein Problem, das mache ich für dich. Reg dich nicht auf!"}]},
  {"title": "Zu Hause", "context": "Ein Vater und seine Tochter. / A father and his daughter.", "lines": [
   {"speaker": "Lina", "text": "Papa, warum fluchst du eigentlich nie?"}, {"speaker": "Vater", "text": "Ich habe es mir abgewöhnt, als du geboren wurdest."},
   {"speaker": "Lina", "text": "Und wenn die Waschmaschine wieder ausläuft?"}, {"speaker": "Vater", "text": "Dann sage ich ganz ruhig: Mist. Und dann rufe ich den Techniker."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Scherbe", "shard"], ["platt", "flat"], ["dringend", "urgent"], ["genehmigen", "to approve"], ["ungeduldig", "impatient"], ["verletzend", "hurtful"], ["durchdrehen", "to lose it"], ["klappen", "to work out"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer sagt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was ist das Lieblingsschimpfwort von Person 2?", "options": ["Scheiße", "Mist", "Affe"], "answer": 0, "explain": "„Scheiße. Ich fluche zu oft.“", "t": t("fluche zu oft")},
   {"q": "Was fällt Person 4 zuerst ein?", "options": ["Mist", "verdammt", "Kacke"], "answer": 0, "explain": "„… Mist. Mist.“", "t": t("Mist. Mist.")},
   {"q": "Was sagt Person 12 oft?", "options": ["du Affe", "du Trottel", "Idiot"], "answer": 0, "explain": "„… so was wie „du Affe“ …“", "t": t("du Affe")},
   {"q": "In welchen Sprachen flucht Person 13 auch?", "options": ["Englisch und Spanisch", "Französisch", "Türkisch"], "answer": 0, "explain": "„… auch auf Englisch oder auch auf Spanisch.“", "t": t("Spanisch")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Anna und Jasi bilden ein eigenes Team.", "answer": True, "explain": "„… die beiden werden ihr eigenes Team bilden.“", "t": t("Team bilden")},
   {"q": "Person 5 glaubt, englische Flüche sind viel schwächer.", "answer": False, "explain": "„… das hat die gleiche Bedeutung.“", "t": t("gleiche Bedeutung")},
   {"q": "Person 10 flucht sehr oft, auch aus Spaß.", "answer": True, "explain": "„Sehr oft, ja.“", "t": t("Sehr oft")},
   {"q": "Person 14 glaubt, sie flucht mehr als ihre Eltern.", "answer": False, "explain": "„Nee, ich glaube nicht.“", "t": t("ich glaube nicht")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Reflexivpronomen", "instruction_de": "Ergänzen Sie mich, dich oder sich.", "instruction_en": "Fill in.", "items": [
   {"q": "Da habe ich ___ geärgert.", "answers": ["mich"], "explain": "ich – mich."},
   {"q": "Warum regst du ___ so auf?", "answers": ["dich"], "explain": "du – dich."},
   {"q": "Er regt ___ über alles auf.", "answers": ["sich"], "explain": "er – sich."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "zu + Infinitiv", "instruction_de": "Ergänzen Sie die Infinitivform mit zu.", "instruction_en": "Fill in the zu-infinitive.", "items": [
   {"q": "Man versucht, sich das Wort ___. (abgewöhnen)", "answers": ["abzugewöhnen"], "explain": "ab-zu-gewöhnen."},
   {"q": "Es ist schwer, ruhig ___. (bleiben)", "answers": ["zu bleiben"], "explain": "zu + Infinitiv."},
   {"q": "Ich habe vergessen, die Tür ___. (abschließen)", "answers": ["abzuschließen"], "explain": "ab-zu-schließen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Vergleiche", "instruction_de": "Ergänzen Sie den Komparativ.", "instruction_en": "Fill in the comparative.", "items": [
   {"q": "Wir sind ___ als ihr. (schlau)", "answers": ["schlauer"], "explain": "schlau – schlauer."},
   {"q": "Fluchst du ___ als deine Eltern? (viel)", "answers": ["mehr"], "explain": "viel – mehr."},
   {"q": "Geht's noch ___? (schlimm)", "answers": ["schlimmer"], "explain": "schlimm – schlimmer."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["geärgert.", "Da", "ich", "mich", "habe"], "answer": "Da habe ich mich geärgert.", "alt": []},
   {"words": ["platt.", "Mein Reifen", "ist"], "answer": "Mein Reifen ist platt.", "alt": []},
   {"words": ["sehr ungeduldig.", "Ich", "bin"], "answer": "Ich bin sehr ungeduldig.", "alt": []},
   {"words": ["dringend", "Ich", "wohin.", "muss"], "answer": "Ich muss dringend wohin.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„wenn irgendwas nicht hinhaut“", "options": ["wenn etwas nicht klappt", "wenn man jemanden schlägt", "wenn etwas fällt"], "answer": 0, "explain": "hinhauen (ugs.) = klappen.", "t": t("hinhaut")},
   {"q": "„Keinen Plan.“", "options": ["Keine Ahnung.", "Kein Termin.", "Keine Lust."], "answer": 0, "explain": "= Ich weiß es nicht.", "t": t("Keinen Plan")},
   {"q": "„Dann drehe ich durch.“", "options": ["Dann verliere ich die Nerven.", "Dann tanze ich.", "Dann gehe ich nach Hause."], "answer": 0, "explain": "durchdrehen = die Kontrolle verlieren.", "t": t("drehe ich durch")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein ärgerlicher Tag", "instruction_de": "Schreiben Sie 80–100 Wörter: Erzählen Sie von einer Situation, in der Sie sich richtig geärgert haben. Was ist passiert? Was haben Sie gesagt oder gemacht?", "instruction_en": "Write 80–100 words about a situation that annoyed you.",
   "items": [{"q": "Situation – Gefühl – Reaktion – Ende"}],
   "model": "Letzte Woche hatte ich einen richtig ärgerlichen Tag. Ich musste dringend zu einem Vorstellungsgespräch, aber auf dem Weg bin ich mit dem Fahrrad durch eine Scherbe gefahren, und der Reifen war sofort platt. Ich bin sehr ungeduldig, und in solchen Momenten drehe ich fast durch. Ich habe ein bisschen vor mich hin geflucht – zum Glück nur „Mist“! Dann habe ich ein Taxi genommen. Ich bin zehn Minuten zu spät gekommen, aber es hat trotzdem geklappt: Ich habe den Job bekommen. Jetzt ärgere ich mich nicht mehr über die Scherbe."}],
 speaking_mission={"goal": "Erzählen Sie einem Partner von einer ärgerlichen Situation. Der Partner reagiert und beruhigt Sie. / Tell and calm down.",
  "prep": ["Worüber hast du dich zuletzt geärgert?", "Was ist passiert?", "Wie hast du reagiert?"],
  "starters": ["Ich habe mich total geärgert, weil …", "Da bin ich fast durchgedreht.", "Es hat einfach nicht geklappt.", "Reg dich nicht auf!", "Ganz ruhig, das wird schon."],
  "checklist": ["I used sich ärgern / sich aufregen.", "I used colloquial words (klappen, hinhauen).", "I calmed my partner down.", "I avoided hurtful words."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich ärgere ___ über den Stau.", "a": "mich"}, {"q": "Was bedeutet „hinhauen“ (ugs.)?", "a": "klappen"}, {"q": "Gegenteil von „ungeduldig“?", "a": "geduldig"},
   {"q": "sich etwas ___gewöhnen (= aufhören)", "a": "ab"}, {"q": "Was ist ein Türsteher?", "a": "jemand, der am Eingang von einem Club kontrolliert"}, {"q": "Komparativ von „viel“?", "a": "mehr"}],
  "can_do": ["I can say what annoys me.", "I know which words are hurtful.", "I can use reflexive verbs of anger.", "I can talk about habits."]},
 sprachmemo={"prompts": ["Worüber ärgern Sie sich im Alltag?", "Wann verlieren Sie die Geduld?", "Welche Wörter finden Sie verletzend?", "Haben Sie sich schon einmal etwas abgewöhnt?"]},
 culture_note={"title": "Diskriminierende Wörter vermeiden", "text": "Some words that people use casually in this video are considered discriminatory today. 'Behindert' as an insult ('Das ist behindert' = that's stupid) hurts people with disabilities and is widely criticised; schools and organisations campaign against it. Insults about someone's mother, sexual insults and insults about origin or skin colour are especially offensive in German too, and in Germany insulting someone (Beleidigung, §185 StGB) can lead to a fine. As a learner, it is useful to recognise these words – but to use mild expressions of annoyance such as 'Mist', 'So ein Ärger!' or 'Das gibt's doch nicht!'."})
