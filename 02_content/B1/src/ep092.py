"""ep092 – Easy German Verbs - Machen: To Do"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(92, "NPbYXYcYCuk", "Easy German Verbs - Machen: To Do", 269)
S = "Sprecher"
c.U = [(S, x) for x in [
 "Was macht ihr da?", "Was machst du da?", "Sieh nur, was du gemacht hast!", "Machst du mit?", "Ich mach das schon.", "Das Leben ist das, was du daraus machst.", "Das macht es möglich.",
 "Ich habe nichts gemacht, ich schwör's!", "Ich mache, was mir gefällt.", "Was machst du so?", "Er macht keinen Finger krumm.", "Das habe ich selbst gemacht.", "Ich mach mit.", "Es macht Spaß.",
 "Morgen mache ich es besser.", "Du machst mich fertig.", "Es macht mich verrückt.", "Wir alle machen Fehler.", "Er macht lieber alles im Alleingang.", "Mach dich bereit!", "Ich mache es trotzdem.",
 "Er macht aus allem und jedem gleich ein Drama.", "Was hast du in letzter Zeit gemacht?", "Das mache ich nicht mit.", "Er macht sich immer zu viele Sorgen.", "Er macht es sich zur Aufgabe.", "Mach's gut!",
 "Du machst dir keine Vorstellung.", "Was macht er beruflich?", "Wie du es auch machst, es ist verkehrt.", "Das machen wir.", "Mach das nicht!", "Er hat das ganz hervorragend gemacht.", "Mach Platz!",
 "Er macht nicht viele Worte.", "Er macht erstaunlich schnell Fortschritte.", "Mach langsamer!", "Er macht mir viel Ärger.", "Sie macht große Augen.", "Es macht keinen Sinn.",
 "Er macht gute Miene zum bösen Spiel.", "Sie macht sich nur über sie lustig.", "Das mache ich im Schlaf.", "Das macht nichts.", "Machst du Witze?", "Macht es dir Freude?",
 "Sie hat ihn lächerlich gemacht.", "Ich mache mir Sorgen.", "Ich mache mir nichts daraus.", "Wem mache ich etwas vor?", "Was mache ich nur falsch?", "Machst du etwas Besonderes?",
 "Sie macht ihm das Leben zur Hölle.", "Ich habe nichts falsch gemacht.", "Wir machen keine halben Sachen.", "Ich habe dir einen Kuchen gemacht.", "Er macht ihr einen Heiratsantrag.",
 "Wir machten uns aus dem Staub.", "Ich mache es wieder gut.", "Er macht es auf die gemütliche Tour.", "Es macht sich bezahlt.", "Er hat nur Spaß gemacht.", "Ich mache Schluss für heute.",
 "Er hat blau gemacht.", "Er machte es mir klar."]]
for a in [(0, "(whole video)", "(edited)", "Montage of short film-like scenes, each with a sentence containing 'machen'. The transcript lists the clearly audible sentences once; repeated or garbled ones are omitted. Movie-quote fragments without clear meaning are not printed.", "medium"),
          (8, "ich ma das schon", "Ich mach das schon.", "ASR", "high"), (30, "was machen wir we du machst das wieder", "(omitted)", "Fragment", "low"), (38, "ich wünschte du würdest es tun", "(omitted)", "Sentence without 'machen'", "medium"),
          (47, "Mr Bond", "(omitted)", "Film quote fragment", "medium"), (55, "das macht er sich gar nicht gut das mach dich bereit", "Mach dich bereit!", "ASR", "low"), (64, "ein anderer an meiner Stelle würde es so machen", "(omitted)", "Partly unclear", "low"),
          (88, "du würdest eine Woche dazu brauchen", "(omitted)", "Sentence without 'machen'", "medium"), (96, "ich machte mir seinen Rat z nutze", "(omitted)", "Unclear", "low"), (114, "ich werde ihm die Hölle heiß machen", "(omitted)", "Threat; partly unclear", "low"),
          (124, "er macht gerne späe", "(omitted)", "Unclear (probably 'Späße')", "low"), (133, "er macht gute mene zum bösen Spiel", "Er macht gute Miene zum bösen Spiel.", "ASR", "high"), (143, "er macht sich Rah", "(omitted)", "Unclear", "low"),
          (164, "wie viel Macht das", "(omitted)", "Unclear", "low"), (204, "mache es nur wegen dem Geld", "(omitted)", "Fragment", "low"), (228, "magst du heute das Essen", "(omitted)", "Unclear", "low"),
          (234, "du machst nur Spaß oder … sie werden ihre Schwerter zu Pflugscharen … machen", "(omitted)", "Biblical quotation and fragment omitted", "medium")]:
    c.log(*a)
V = c.vocab
V("mitmachen", "Verb, trennbar", "to join in, to take part", "Machst du mit?", "Machst du beim Spiel mit?", group="machen", forms="macht mit – hat mitgemacht", note="Das mache ich nicht mit = I won't put up with that")
V("Ich mach das schon.", "Ausdruck", "I'll take care of it.", "Ich mach das schon.", "Lass nur, ich mach das schon.", level="expression", group="machen")
V("möglich machen", "Ausdruck", "to make possible", "Das macht es möglich.", "Das Internet macht vieles möglich.", level="expression", group="machen")
V("keinen Finger krumm machen", "Redewendung", "not to lift a finger", "Er macht keinen Finger krumm.", "Zu Hause macht er keinen Finger krumm.", level="expression", group="Redewendungen")
V("Spaß machen", "Ausdruck", "to be fun", "Es macht Spaß.", "Deutsch lernen macht Spaß!", level="expression", group="machen")
V("fertigmachen", "Verb, trennbar (ugs.)", "to wear out; to tell off", "Du machst mich fertig.", "Die Hitze macht mich fertig.", group="machen", forms="macht fertig – hat fertiggemacht")
V("verrückt machen", "Ausdruck", "to drive crazy", "Es macht mich verrückt.", "Der Lärm macht mich verrückt.", level="expression", group="Gefühle")
V("Fehler machen", "Ausdruck", "to make mistakes", "Wir alle machen Fehler.", "Jeder macht mal Fehler.", level="expression", group="machen")
V("Alleingang", "Nomen", "going it alone", "Er macht lieber alles im Alleingang.", "Das Projekt hat sie im Alleingang gemacht.", article="der", plural="die Alleingänge", level="extra", group="Arbeit")
V("ein Drama machen aus", "Ausdruck", "to make a drama out of", "Er macht aus allem und jedem gleich ein Drama.", "Mach doch kein Drama daraus!", level="expression", group="Gefühle")
V("sich Sorgen machen", "Ausdruck", "to worry", "Er macht sich immer zu viele Sorgen.", "Mach dir keine Sorgen!", level="expression", group="Gefühle")
V("sich keine Vorstellung machen", "Ausdruck", "to have no idea", "Du machst dir keine Vorstellung.", "Du machst dir keine Vorstellung, wie müde ich bin!", level="expression", group="Redewendungen")
V("verkehrt", "Adj.", "wrong, the wrong way round", "Wie du es auch machst, es ist verkehrt.", "Du hast den Pullover verkehrt herum an.", group="Meinung")
V("Platz machen", "Ausdruck", "to make room", "Mach Platz!", "Kannst du mir bitte Platz machen?", level="expression", group="machen")
V("Fortschritte machen", "Ausdruck", "to make progress", "Er macht erstaunlich schnell Fortschritte.", "Du machst große Fortschritte im Deutschen.", level="expression", group="Lernen")
V("große Augen machen", "Redewendung", "to be wide-eyed, amazed", "Sie macht große Augen.", "Die Kinder machten große Augen.", level="expression", group="Redewendungen")
V("Sinn machen / ergeben", "Ausdruck", "to make sense", "Es macht keinen Sinn.", "Das ergibt keinen Sinn.", level="expression", group="Meinung", note="standardsprachlich besser: Sinn ergeben")
V("gute Miene zum bösen Spiel machen", "Redewendung", "to grin and bear it", "Er macht gute Miene zum bösen Spiel.", "Sie hat gute Miene zum bösen Spiel gemacht.", level="expression", group="Redewendungen")
V("sich lustig machen über", "Ausdruck", "to make fun of", "Sie macht sich nur über sie lustig.", "Mach dich nicht über ihn lustig!", level="expression", group="Gefühle")
V("Das macht nichts.", "Ausdruck", "It doesn't matter.", "Das macht nichts.", "Ich habe den Kaffee verschüttet. – Das macht nichts.", level="expression", group="Höflichkeit")
V("Witze machen", "Ausdruck", "to joke", "Machst du Witze?", "Er macht immer Witze.", level="expression", group="machen")
V("jemandem etwas vormachen", "Ausdruck", "to fool someone", "Wem mache ich etwas vor?", "Mach dir nichts vor!", level="expression", group="Redewendungen")
V("keine halben Sachen machen", "Redewendung", "not to do things by halves", "Wir machen keine halben Sachen.", "Wenn wir feiern, machen wir keine halben Sachen.", level="expression", group="Redewendungen")
V("einen Heiratsantrag machen", "Ausdruck", "to propose (marriage)", "Er macht ihr einen Heiratsantrag.", "Er hat ihr am Strand einen Heiratsantrag gemacht.", level="expression", group="Beziehungen")
V("sich aus dem Staub machen", "Redewendung", "to make off, to run away", "Wir machten uns aus dem Staub.", "Der Dieb hat sich aus dem Staub gemacht.", level="expression", group="Redewendungen")
V("wiedergutmachen", "Verb, trennbar", "to make up for", "Ich mache es wieder gut.", "Wie kann ich das wiedergutmachen?", group="machen", forms="macht wieder gut – hat wiedergutgemacht")
V("Schluss machen", "Ausdruck", "to stop; to break up", "Ich mache Schluss für heute.", "Sie hat mit ihrem Freund Schluss gemacht.", level="expression", group="machen")
V("blaumachen", "Verb, trennbar (ugs.)", "to skip work/school", "Er hat blau gemacht.", "Heute mache ich blau.", group="Arbeit", forms="macht blau – hat blaugemacht")
c.grammar_new("machen_wendungen", "machen in festen Wendungen", "machen in fixed expressions",
 "machen is one of the most frequent German verbs. Besides 'do/make' (Was machst du? Ich mache einen Kuchen), it appears in many fixed expressions: Nomen + machen: Spaß machen, Fehler machen, Fortschritte machen, Sorgen machen (sich), Platz machen, Witze machen, Schluss machen. Adjektiv + machen (= make someone/something …): fertig machen, verrückt machen, möglich machen, lächerlich machen, klar machen. Reflexive: sich Sorgen machen, sich lustig machen über, sich aus dem Staub machen. Separable verbs: mitmachen, wiedergutmachen, blaumachen, vormachen.",
 {"head": ["Typ", "Beispiel", "Bedeutung"], "rows": [["Nomen + machen", "Ich mache Fehler.", "make mistakes"], ["etw. + Adjektiv + machen", "Das macht mich verrückt.", "drive me crazy"], ["sich + Nomen + machen", "Ich mache mir Sorgen.", "I worry"], ["trennbar", "Machst du mit?", "join in"], ["Redewendung", "Er macht keinen Finger krumm.", "doesn't lift a finger"]]},
 ["Er macht sich immer zu viele Sorgen.", "Es macht mich verrückt.", "Wir alle machen Fehler."],
 ["Mach dir keine Sorgen!", "Der Kurs macht mir Spaß.", "Die Musik macht mich glücklich."],
 "In English you 'take' a photo or 'have' a break – in German you 'machen': ein Foto machen, eine Pause machen.",
 [{"q": "Mach dir keine ___! (worry)", "a": "Sorgen"}, {"q": "Deutsch lernen macht ___. (fun)", "a": "Spaß"}, {"q": "Machst du ___? (join in)", "a": "mit"}])
c.grammar_lib("reflexiv", ["Er macht sich immer zu viele Sorgen.", "Sie macht sich nur über sie lustig.", "Wir machten uns aus dem Staub."],
 new=["Ich mache mir keine Sorgen.", "Macht euch nicht über ihn lustig!", "Er hat sich aus dem Staub gemacht."],
 note="Reflexive pronoun in the dative with an object (Ich mache mir Sorgen) and in the accusative without (Ich mache mich lustig über …).",
 title_en="Review: sich Sorgen machen, sich lustig machen")
c.grammar_lib("perfekt_praeteritum", ["Sieh nur, was du gemacht hast!", "Das habe ich selbst gemacht.", "Wir machten uns aus dem Staub."],
 new=["Was hast du in letzter Zeit gemacht?", "Er hat das hervorragend gemacht.", "Ich habe dir einen Kuchen gemacht."],
 note="machen is regular: machte – hat gemacht. Separable: mitgemacht, wiedergutgemacht, blaugemacht.",
 title_en="Review: hat gemacht, machte")
t = c.t
c.write(
 title_de="Das Verb „machen“", title_en="The verb 'machen'",
 hook="'Was machst du da?' – 'Ich mach das schon!' – 'Mach dir keine Sorgen!' – 'Er macht keinen Finger krumm.' A fast montage of short scenes shows just how many ways Germans use one little verb: machen.",
 study_time_min=110,
 outcomes=[{"de": "Ich kenne viele Ausdrücke mit „machen“.", "en": "I know many expressions with 'machen'."},
  {"de": "Ich kann über Gefühle mit „machen“ sprechen.", "en": "I can talk about feelings with 'machen'."},
  {"de": "Ich verstehe Redewendungen mit „machen“.", "en": "I understand idioms with 'machen'."},
  {"de": "Ich kann reflexive Wendungen mit „machen“ benutzen.", "en": "I can use reflexive expressions with 'machen'."}],
 toc={"kommunikation": ["fragen, was jemand macht", "Gefühle ausdrücken", "beruhigen"], "wortschatz": ["machen + Nomen", "machen + Adjektiv", "Redewendungen"], "grammatik": ["machen in festen Wendungen", "sich Sorgen machen", "hat gemacht"], "aussprache": ["Mach's gut! – Verkürzungen"], "landeskunde": "Blaumachen und Krankmeldung", "film": "Easy German Verbs – Machen"},
 meet_episode={"intro": "A montage of very short scenes: each one contains a sentence with the verb machen – from everyday questions to idioms.",
  "speakers": [], "format": "Montage of example sentences.",
  "before_watch": ["What do you 'make' and 'do' in English?", "Which expressions with machen do you know?", "Do you worry a lot?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which verb is in every sentence?", "options": ["machen", "tun", "sein"], "answer": 0},
   {"q": "How are the sentences presented?", "options": ["Short scenes, one after another", "As a lecture", "As a song"], "answer": 0},
   {"q": "What kind of expressions are there?", "options": ["Everyday phrases and idioms", "Only formal phrases", "Only questions"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Which sentence means 'Life is what you make of it'?", "options": ["Das Leben ist das, was du daraus machst.", "Das macht nichts.", "Es macht Spaß."], "answer": 0, "t": t("daraus machst")},
   {"q": "Which idiom means 'he doesn't lift a finger'?", "options": ["Er macht keinen Finger krumm.", "Er macht Platz.", "Er macht Witze."], "answer": 0, "t": t("Finger krumm")},
   {"q": "Which sentence means 'I worry'?", "options": ["Ich mache mir Sorgen.", "Ich mache mit.", "Ich mache Schluss."], "answer": 0, "t": t("mache mir Sorgen")},
   {"q": "What does 'Er hat blau gemacht' mean?", "options": ["He skipped work", "He painted blue", "He was drunk"], "answer": 0, "t": t("blau gemacht")},
   {"q": "Which sentence is a marriage proposal?", "options": ["Er macht ihr einen Heiratsantrag.", "Er macht ihr Ärger.", "Er macht es wieder gut."], "answer": 0, "t": t("Heiratsantrag")}]}},
 vocab_map={"title": "machen", "groups": [
   {"label": "machen + Nomen", "items": ["Spaß machen", "Fehler machen", "Platz machen", "Fortschritte machen", "Witze machen", "Schluss machen", "einen Heiratsantrag machen"]},
   {"label": "machen + Adjektiv / Gefühle", "items": ["möglich machen", "verrückt machen", "fertigmachen", "sich Sorgen machen", "sich lustig machen über", "ein Drama machen aus"]},
   {"label": "Redewendungen", "items": ["keinen Finger krumm machen", "große Augen machen", "gute Miene zum bösen Spiel machen", "keine halben Sachen machen", "sich aus dem Staub machen", "jemandem etwas vormachen", "sich keine Vorstellung machen"]},
   {"label": "Sonstiges", "items": ["mitmachen", "Ich mach das schon.", "der Alleingang", "verkehrt", "Sinn machen / ergeben", "Das macht nichts.", "wiedergutmachen", "blaumachen"]}]},
 pronunciation={"focus": "Mach's gut! – Verkürzungen mit machen", "explanation": "In speech, machen is often shortened: ich mach (ich mache), mach's (mach es), machste (machst du). The ch after a is the back 'ach-sound' [x]: machen [ˈmaxn̩], gemacht [ɡəˈmaxt].",
  "items": [{"de": "Ich mach das schon.", "note": "mach = mache"}, {"de": "Mach's gut!", "note": "= mach es"}, {"de": "Was machste?", "note": "= machst du"}, {"de": "gemacht", "note": "ach-Laut [x]"}],
  "task": "Sagen Sie schnell: „Was machste? – Ich mach das schon. – Mach's gut!“"},
 real_life=[{"title": "Unter Mitbewohnern", "context": "In der WG-Küche. / In the shared kitchen.", "lines": [
   {"speaker": "Ole", "text": "Was machst du da?"}, {"speaker": "Ida", "text": "Ich mache einen Kuchen für Paulas Geburtstag. Machst du mit?"},
   {"speaker": "Ole", "text": "Gern! Aber ich mache bestimmt Fehler."}, {"speaker": "Ida", "text": "Das macht nichts. Wir machen keine halben Sachen – drei Schichten Schokolade!"},
   {"speaker": "Ole", "text": "Du machst mich fertig. Aber es macht Spaß!"}]},
  {"title": "Am Telefon", "context": "Eine Mutter und ihre Tochter. / A mother and her daughter.", "lines": [
   {"speaker": "Mutter", "text": "Ich mache mir Sorgen. Du rufst nie an."}, {"speaker": "Tochter", "text": "Mach dir keine Sorgen, Mama! Ich mache gute Fortschritte im Studium."},
   {"speaker": "Mutter", "text": "Und dein Freund?"}, {"speaker": "Tochter", "text": "Ich habe Schluss gemacht. Aber das ist okay, ich mache kein Drama daraus."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["Spaß machen", "to be fun"], ["sich Sorgen machen", "to worry"], ["Schluss machen", "to break up / stop"], ["blaumachen", "to skip work"], ["mitmachen", "to join in"], ["Platz machen", "to make room"], ["wiedergutmachen", "to make up for"], ["Witze machen", "to joke"]]},
  {"id": "2", "type": "mc", "skill": "Wortschatz", "title_de": "Redewendungen", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Er macht keinen Finger krumm.“", "options": ["Er arbeitet gar nicht.", "Er hat einen kaputten Finger.", "Er arbeitet sehr viel."], "answer": 0, "explain": "= faul.", "t": t("Finger krumm")},
   {"q": "„Er macht gute Miene zum bösen Spiel.“", "options": ["Er tut so, als wäre alles okay.", "Er spielt gern.", "Er ist böse."], "answer": 0, "explain": "= akzeptiert etwas Schlechtes freundlich.", "t": t("Miene")},
   {"q": "„Wir machten uns aus dem Staub.“", "options": ["Wir sind schnell weggelaufen.", "Wir haben geputzt.", "Wir waren müde."], "answer": 0, "explain": "= schnell verschwinden.", "t": t("Staub")},
   {"q": "„Sie macht große Augen.“", "options": ["Sie ist sehr überrascht.", "Sie schminkt sich.", "Sie ist müde."], "answer": 0, "explain": "= staunen.", "t": t("große Augen")}]},
  {"id": "3", "type": "tf", "skill": "Wortschatz", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "„Das macht nichts“ bedeutet „Das ist nicht schlimm“.", "answer": True, "explain": "= kein Problem.", "t": t("Das macht nichts")},
   {"q": "„Du machst mich fertig“ ist ein Kompliment.", "answer": False, "explain": "= du strengst mich an / nervst.", "t": t("machst mich fertig")},
   {"q": "„Mach's gut!“ sagt man zum Abschied.", "answer": True, "explain": "= Tschüss.", "t": t("Mach's gut")},
   {"q": "„Wir machen keine halben Sachen“ heißt: Wir machen alles nur halb.", "answer": False, "explain": "= wir machen alles ganz.", "t": t("halben Sachen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "machen + Nomen", "instruction_de": "Ergänzen Sie Spaß, Fehler, Sorgen oder Fortschritte.", "instruction_en": "Fill in.", "items": [
   {"q": "Wir alle machen ___.", "answers": ["Fehler"], "explain": "Fehler machen."},
   {"q": "Es macht ___.", "answers": ["Spaß"], "explain": "Spaß machen."},
   {"q": "Er macht sich zu viele ___.", "answers": ["Sorgen"], "explain": "sich Sorgen machen."},
   {"q": "Er macht schnell ___.", "answers": ["Fortschritte"], "explain": "Fortschritte machen."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Reflexivpronomen", "instruction_de": "Ergänzen Sie mir, dir, sich oder uns.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich mache ___ Sorgen.", "answers": ["mir"], "explain": "Dativ: mir."},
   {"q": "Mach ___ keine Sorgen!", "answers": ["dir"], "explain": "Dativ: dir."},
   {"q": "Sie macht ___ über ihn lustig.", "answers": ["sich"], "explain": "sich lustig machen."},
   {"q": "Wir machten ___ aus dem Staub.", "answers": ["uns"], "explain": "wir – uns."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Perfekt", "instruction_de": "Ergänzen Sie das Partizip.", "instruction_en": "Fill in the participle.", "items": [
   {"q": "Das habe ich selbst ___. (machen)", "answers": ["gemacht"], "explain": "ge-mach-t."},
   {"q": "Hast du beim Spiel ___? (mitmachen)", "answers": ["mitgemacht"], "explain": "mit-ge-macht."},
   {"q": "Er hat heute ___. (blaumachen)", "answers": ["blaugemacht", "blau gemacht"], "explain": "blau-ge-macht."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["keine Sorgen!", "Mach", "dir"], "answer": "Mach dir keine Sorgen!", "alt": []},
   {"words": ["verrückt.", "Es", "mich", "macht"], "answer": "Es macht mich verrückt.", "alt": []},
   {"words": ["für heute.", "Ich", "Schluss", "mache"], "answer": "Ich mache Schluss für heute.", "alt": []},
   {"words": ["wieder gut.", "Ich", "es", "mache"], "answer": "Ich mache es wieder gut.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Situationen", "instruction_de": "Was sagt man?", "instruction_en": "What do you say?", "items": [
   {"q": "Jemand entschuldigt sich für ein kleines Problem.", "options": ["Das macht nichts.", "Mach Platz!", "Du machst mich fertig."], "answer": 0, "explain": "beruhigen.", "t": t("Das macht nichts")},
   {"q": "Sie wollen, dass jemand zur Seite geht.", "options": ["Mach Platz!", "Machst du mit?", "Mach's gut!"], "answer": 0, "explain": "Platz machen.", "t": t("Mach Platz")},
   {"q": "Sie glauben jemandem nicht.", "options": ["Machst du Witze?", "Ich mach das schon.", "Das machen wir."], "answer": 0, "explain": "Ungläubigkeit.", "t": t("Machst du Witze")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Eine Geschichte mit „machen“", "instruction_de": "Schreiben Sie eine kurze Geschichte (80–100 Wörter) mit mindestens acht Ausdrücken mit „machen“.", "instruction_en": "Write a short story with at least eight 'machen' expressions.",
   "items": [{"q": "mindestens acht Ausdrücke mit machen"}],
   "model": "Letzten Montag hat mein Kollege Ben blaugemacht. Natürlich musste ich seine Arbeit im Alleingang machen. Das hat mich fertiggemacht! Am Dienstag kam er ins Büro und hat Witze gemacht, als wäre nichts passiert. Ich habe gute Miene zum bösen Spiel gemacht, aber ich habe mir Sorgen gemacht, dass der Chef etwas merkt. Am Mittwoch hat Ben gesagt: „Es tut mir leid, ich mache es wieder gut.“ Und tatsächlich: Er hat mir einen Kuchen gemacht und den ganzen Tag mitgemacht. Jetzt macht die Arbeit wieder Spaß – und wir machen keine halben Sachen mehr."}],
 speaking_mission={"goal": "Reaktionsspiel: Eine Person nennt eine Situation, die andere reagiert mit einem passenden Ausdruck mit „machen“. / Reaction game.",
  "prep": ["Jemand ist sehr nervös.", "Jemand hat Kaffee verschüttet.", "Jemand will mitspielen."],
  "starters": ["Mach dir keine Sorgen!", "Das macht nichts.", "Machst du mit?", "Machst du Witze?", "Ich mach das schon."],
  "checklist": ["I used at least five 'machen' expressions.", "I used one reflexive expression.", "I reacted quickly.", "I explained one idiom."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich mache ___ Sorgen.", "a": "mir"}, {"q": "Was bedeutet „blaumachen“?", "a": "nicht zur Arbeit / Schule gehen"}, {"q": "„Das macht nichts“ = ?", "a": "Kein Problem."},
   {"q": "Partizip von „mitmachen“?", "a": "mitgemacht"}, {"q": "Was bedeutet „Schluss machen“ in einer Beziehung?", "a": "sich trennen"}, {"q": "Deutsch lernen macht ___!", "a": "Spaß"}],
  "can_do": ["I know many machen expressions.", "I can express feelings with machen.", "I understand idioms.", "I can use reflexive forms."]},
 sprachmemo={"prompts": ["Was machen Sie am Wochenende?", "Worüber machen Sie sich Sorgen?", "Was macht Ihnen Spaß?", "Welche Redewendung mit „machen“ gefällt Ihnen am besten?"]},
 culture_note={"title": "Blaumachen und Krankmeldung", "text": "'Blaumachen' means skipping work or school without a real reason. The expression probably comes from 'blauer Montag' – a day when dyers in the Middle Ages had to wait while the cloth turned blue in the air, so they had no work. In Germany, employees who are ill must inform their employer immediately and usually need a doctor's certificate (Arbeitsunfähigkeitsbescheinigung, colloquially 'gelber Schein') from the third day; since 2023 it is sent to the employer electronically. Many employers let you work from home or take short sick leave without a certificate, but real 'blaumachen' can lead to a warning or even dismissal."})
