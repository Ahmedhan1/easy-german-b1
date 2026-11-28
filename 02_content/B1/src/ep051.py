"""ep051 – Dana tries to pronounce difficult German words | Easy German 88"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(51, "4OAuZBHxZag", "Dana tries to pronounce difficult German words | Easy German 88", 539,
            ads=[(445, 472, "wenn ihr lust habt etwas mehr über das leben in deutschland … dana … channel"), (484, 539, "English language-learning tip at the end (not German)")])
H, D, P = "Cari", "Dana", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Zuschauer, und herzlich willkommen zurück zu einer neuen Episode von Easy German! Heute sind wir in Berlin mit der wunderbaren Dana. Willkommen, Dana!"), (D, "Hallo, danke schön!"),
 (H, "Dana kennt ihr noch aus einer der letzten Episoden von Easy German, nämlich der Episode aus München. Und dort hat Dana gefragt: Was ist typisch bayerisch? Und diese Episode ist jetzt schon ein bisschen älter, ein paar Monate. Es gab sehr viele Views, sehr viele Kommentare, und leider, leider auch einige nicht so schöne Kommentare, und sogar einige richtig fiese Kommentare, die sich über deine Aussprache beschwert haben, deinen amerikanischen Akzent."),
 (H, "Das war richtig fies. Aber wir lassen uns natürlich von so was nicht unterkriegen und sind deswegen heute zurück mit einer Sonderepisode, in der wir auf diese Kommentare reagieren. Dana, was hast du dir für heute ausgedacht?"),
 (D, "Also, ich weiß, ich weiß, ihr möchtet noch mehr von meinem super schönen amerikanischen Akzent hören. Aber sorry, heute mache ich, was ich auch oft mache: Ich probiere, mich zu verbessern. Manchmal ist es nicht so erfolgreich, aber ich probiere es. Und heute frage ich die Leute, wie ich die Wörter besser aussprechen könnte, die für mich am schwierigsten sind.", unc("Dana's learner German is kept close to the original; small corrections are logged")),
 (H, "Genau, wir versuchen heute mal, die schwierigsten deutschen Wörter auszusprechen, mit einem amerikanischen Akzent. Ich bin sehr gespannt auf die Episode. Dana, das ist dein Mikrofon."), (D, "Danke schön. Los geht's!"),
 (D, "Ich lerne Deutsch. Kann ich bitte eine Frage stellen? Also, ich probiere, Deutsch zu lernen, aber für mich sind manche Wörter schwierig zu sagen. Also zum Beispiel: „Krach“. Wie kann ich das besser machen?"),
 (P(1), "Denk an einen Löwen, der böse ist, oder eine Katze. Und dann sagst du: Krach, sozusagen."), (D, "Krach. Krach."), (P(1), "Viel besser!", unc("Part of this exchange is unclear (a joke about linguistics students)")),
 (D, "Aber zum Beispiel: „verrückt“. Wie kannst du das bitte sagen?"), (P(2), "Verrückt. Verrückt."), (D, "Also, wie kann ich das besser sagen?"),
 (P(2), "Vielleicht mit dem Ü: ü. Verrückt. Das Ü muss gespitzt sein. Also kein U, sondern ein Ü: verrückt."), (D, "Verrückt."), (P(2), "Ja, besser."),
 (P(3), "Das Wort besteht quasi aus zwei Wörtern, also „ver“ und „rückt“, und etwas verrücken. Also vielleicht die Betonung, ich weiß es gar nicht."), (D, "Verrückt."), (P(3), "Ja, besser, besser, besser."),
 (D, "Also zum Beispiel: Für mich ist „offensichtlich“ schwierig zu sagen. Kannst du das bitte sagen?"), (P(4), "Offensichtlich."), (D, "Also, wie kann ich es vielleicht besser sagen?"),
 (P(4), "Man muss verwandte Wörter vielleicht finden und diese dann trainieren, in den Silben."), (D, "Okay. Offensichtlich."), (P(4), "Das hört sich super an!"),
 (P(5), "Sag mal: Bratwurst."), (D, "Bratwurst. Bratwurst."), (P(5), "Ja, fast. Okay, aber du musst hier hinten das R machen: Brat. Kannst du das hier spüren? Brat-wurst."), (D, "Bratwurst."),
 (D, "Also es ist super schwierig, weil in den USA haben wir das Wort auch, aber wir sagen „Brot-wurst“."), (P(5), "Ihr benutzt das deutsche Wort und sprecht es falsch aus."), (D, "Ja, sieht so aus.", unc("ASR: 'wir sagen brst' – the American pronunciation is reconstructed")),
 (P(6), "Bratwurst. Eine Bratwurst."), (D, "Eine Bratwurst. Oder ein Steak!"), (P(6), "Ein Steak, das ist viel besser."),
 (P(6), "Okay, dann zeig jetzt mal, was du gelernt hast. Kauf mal eine Bratwurst."), (D, "Okay, ich mache es: Ich hätte gerne eine Bratwurst im Brötchen. Oh nein, das ist auch schwierig!"),
 (P(6), "Eine Bratwurst im Brötchen mit Senf oder Ketchup?"), (D, "Mit Ketchup."), (P(6), "Eine Bratwurst im Brötchen mit Ketchup. Richtig!"), (D, "Danke schön. Sehr cool. Ich komme dann mal nach Florida und esse eine Bratwurst mit dir."),
 (P(7), "Das war perfekt. Du kannst das sagen. B-R-O-T: Brot. Das muss man üben. Das ist mit jeder anderen Sprache so, dass man gewisse Wörter üben muss."),
 (P(7), "Und wenn „Brot“ … dann weiß ich: Das ist was Großes. Und „Brötchen“, das ist die kleine Tochter, der kleine Sohn von Brot, sozusagen. Das sagt man, weil es schon klein ist."), (D, "Süß! Brötchen. Brötchen."), (P(7), "Genau, so, ein bisschen von tiefer innen.", unc("ASR: 'das sagt manchen weil es schon klein ist süß'")),
 (P(8), "Aber „Trödel“ ist es noch etwas kurz. Trödel. Am besten so: Trödel."), (D, "Trödel.", unc("This short exchange is partly unclear")),
 (D, "Hast du noch einen Tipp für „offensichtlich“?"), (P(9), "Offen-sichtlich. Sichtlich. Sich-tlich."), (D, "Sichtlich."), (P(9), "Ja, genau. Aber du sprichst gut! Du sprichst gut. Und „Krach“ kannst du jetzt auch?"), (D, "Krach!"), (P(9), "Okay, perfekt.", unc("Several syllables are repeated; shortened")),
 (H, "Ja, Dana ist jetzt zurück. Dana, wie war's?"), (D, "Es war super. Also die Leute waren super freundlich und haben mir wirklich gut geholfen, und ja, es war eine ganz tolle Übung auch für mich. Also wirklich super."), (H, "Sehr cool. Kannst du jetzt „Bratwurst“ sagen?"), (D, "Bratwurst!"), (H, "Fast!"),
 (H, "Aber jetzt seid ihr dran, denn wir haben noch eine Übung für euch. Ihr habt bestimmt auch Schwierigkeiten bei bestimmten deutschen Wörtern, oder manchmal lest ihr etwas und fragt euch: Wie spricht man das eigentlich aus? Und das könnt ihr uns jetzt in die Kommentare schreiben."),
 (H, "Schickt uns bitte eure Wörter oder Sätze, von denen ihr schon immer wissen wolltet, wie die ausgesprochen werden, und wir werden die nächstes Mal für euch in die Kamera sprechen. Danke schön fürs Zuschauen! Wir hoffen, ihr seid nächste Woche wieder dabei, nächsten Sonntag bei Easy German. Auf Wiedersehen!"),
]
for a in [(0, "(whole video)", "(edited)", "Early Easy German episode; Dana is an American learner of German. Her learner language is kept close to the original; only small errors are corrected and logged.", "high"),
          (66, "wie ich besser Aussagen könnte die Wörte", "wie ich die Wörter besser aussprechen könnte", "ASR + learner grammar", "medium"), (101, "manche Wörte sind schwierig", "sind manche Wörter schwierig", "Learner word order corrected", "medium"),
          (108, "Krack", "Krach", "ASR", "high"), (198, "man muss Verwandte Worte vielleicht finden", "Man muss verwandte Wörter vielleicht finden", "Capitalisation", "high"),
          (275, "ich hätte gerne eine bratwürst eine bratw Brötchen", "Ich hätte gerne eine Bratwurst im Brötchen", "Learner self-correction shortened", "medium"), (330, "brotchen", "Brötchen", "Spelling", "high"),
          (363, "offens sichtlich sichtlich Gott sichtlich sich ja Tier Tier macht sich sichin ich einfach nicht sagen", "(shortened)", "Repeated syllables shortened", "medium")]:
    c.log(*a)
V = c.vocab
V("Zuschauer/in", "Nomen", "viewer, spectator", "Hallo, liebe Zuschauer", "Die Zuschauer haben laut geklatscht.", article="der/die", plural="die Zuschauer/innen", group="Medien", note="zuschauen")
V("Kommentar", "Nomen", "comment", "sehr viele Kommentare", "Schreibt uns einen Kommentar!", article="der", plural="die Kommentare", group="Medien", note="kommentieren")
V("fies", "Adj. (ugs.)", "nasty, mean", "einige richtig fiese Kommentare", "Das war echt fies von dir!", group="Persönlichkeit")
V("Aussprache", "Nomen", "pronunciation", "die sich über deine Aussprache beschwert haben", "Deine Aussprache ist sehr gut.", article="die", plural="(kein Plural)", group="Sprache", note="aussprechen")
V("Akzent", "Nomen", "accent", "deinen amerikanischen Akzent", "Sie spricht mit einem leichten Akzent.", article="der", plural="die Akzente", group="Sprache")
V("sich nicht unterkriegen lassen", "Redewendung", "not to let oneself be beaten / discouraged", "Aber wir lassen uns natürlich von so was nicht unterkriegen", "Lass dich nicht unterkriegen!", level="expression", group="Redewendungen")
V("reagieren auf", "Verb + Präp.", "to react to", "in der wir auf diese Kommentare reagieren", "Wie hat er auf die Nachricht reagiert?", group="Kommunikation", forms="reagiert – hat reagiert", note="die Reaktion")
V("sich verbessern", "Verb, refl.", "to improve (oneself)", "Ich probiere, mich zu verbessern.", "Mein Deutsch hat sich sehr verbessert.", group="Lernen", forms="verbessert sich – hat sich verbessert")
V("erfolgreich", "Adj.", "successful", "Manchmal ist es nicht so erfolgreich", "Sie ist eine erfolgreiche Sängerin.", group="Lernen", note="der Erfolg")
V("aussprechen", "Verb, trennbar", "to pronounce", "die schwierigsten deutschen Wörter auszusprechen", "Wie spricht man dieses Wort aus?", group="Sprache", forms="spricht aus – hat ausgesprochen")
V("gespannt sein auf", "Ausdruck", "to be curious / excited about", "Ich bin sehr gespannt auf die Episode.", "Ich bin gespannt auf deine Antwort.", level="expression", group="Gefühle")
V("Krach", "Nomen", "noise, racket; row", "Also zum Beispiel: „Krach“.", "Die Nachbarn machen viel Krach.", article="der", plural="(kein Plural)", group="Alltag", note="= Lärm (ugs.); Krach haben = to argue")
V("Löwe", "Nomen", "lion", "Denk an einen Löwen, der böse ist", "Der Löwe ist der König der Tiere.", article="der", plural="die Löwen", group="Tiere", note="n-Deklination: den Löwen")
V("verrückt", "Adj.", "crazy", "Aber zum Beispiel: „verrückt“.", "Du bist verrückt!", group="Persönlichkeit", note="Recycled from chapter 28")
V("Betonung", "Nomen", "stress, emphasis", "Also vielleicht die Betonung", "Die Betonung liegt auf der ersten Silbe.", article="die", plural="die Betonungen", group="Sprache", note="betonen")
V("offensichtlich", "Adj./Adv.", "obvious(ly)", "Für mich ist „offensichtlich“ schwierig zu sagen.", "Er ist offensichtlich müde.", group="Meinung")
V("verwandt", "Adj.", "related", "Man muss verwandte Wörter vielleicht finden", "Deutsch und Englisch sind verwandte Sprachen.", group="Sprache", note="der/die Verwandte = relative")
V("Silbe", "Nomen", "syllable", "und diese dann trainieren, in den Silben", "Das Wort hat drei Silben.", article="die", plural="die Silben", group="Sprache")
V("sich anhören", "Verb, refl., trennbar", "to sound", "Das hört sich super an!", "Das hört sich gut an.", group="Kommunikation", forms="hört sich an – hat sich angehört", note="= klingen")
V("spüren", "Verb", "to feel", "Kannst du das hier spüren?", "Ich spüre die Sonne auf der Haut.", group="Körper", forms="spürt – hat gespürt")
V("Senf", "Nomen", "mustard", "Eine Bratwurst im Brötchen mit Senf oder Ketchup?", "Ich esse meine Wurst immer mit Senf.", article="der", plural="(kein Plural)", group="Essen")
V("üben", "Verb", "to practise", "Das muss man üben.", "Ich übe jeden Tag Aussprache.", group="Lernen", forms="übt – hat geübt", note="die Übung")
V("gewiss", "Adj.", "certain", "dass man gewisse Wörter üben muss", "Bis zu einem gewissen Grad hast du recht.", level="extra", group="Sprache", note="gewisse = certain (some)")
V("Trödel", "Nomen", "junk, second-hand stuff", "Aber „Trödel“ ist es noch etwas kurz.", "Am Sonntag gehe ich auf den Trödelmarkt.", article="der", plural="(kein Plural)", level="extra", group="Einkaufen", note="der Trödelmarkt = flea market")
V("Schwierigkeit", "Nomen", "difficulty", "Ihr habt bestimmt auch Schwierigkeiten bei bestimmten deutschen Wörtern", "Ich habe Schwierigkeiten mit dem R.", article="die", plural="die Schwierigkeiten", group="Lernen", note="schwierig")
V("Übung", "Nomen", "exercise, practice", "es war eine ganz tolle Übung auch für mich", "Übung macht den Meister.", article="die", plural="die Übungen", group="Lernen")
V("Sonderepisode", "Nomen", "special episode", "mit einer Sonderepisode", "Zu Weihnachten gibt es eine Sonderepisode.", article="die", plural="die Sonderepisoden", level="extra", group="Medien", note="Sonder- = special")
c.grammar_lib("indirekte_fragen", ["Wie kann ich das besser machen?", "oder manchmal lest ihr etwas und fragt euch: Wie spricht man das eigentlich aus?", "heute frage ich die Leute, wie ich die Wörter besser aussprechen könnte"],
 new=["Können Sie mir sagen, wie man dieses Wort ausspricht?", "Ich frage mich, warum das Ü so schwierig ist.", "Weißt du, wo die Betonung liegt?"],
 note="Direct: Wie spricht man das aus? → Indirect: Ich frage mich, wie man das ausspricht. In the indirect question, the separable verb comes together at the end.",
 title_en="Review: Ich frage mich, wie man das ausspricht")
c.grammar_lib("lassen_veranlassen", ["Aber wir lassen uns natürlich von so was nicht unterkriegen"],
 new=["Lass dich nicht unterkriegen!", "Ich lasse mich von schlechten Kommentaren nicht ärgern.", "Er lässt sich nicht stressen."],
 note="sich (nicht) … lassen + infinitive means 'to (not) allow something to happen to oneself': Wir lassen uns nicht unterkriegen = we don't let ourselves be beaten.",
 title_en="sich nicht unterkriegen lassen – lassen with a reflexive")
c.grammar_new("diminutiv", "Verkleinerung: -chen und -lein", "Diminutives: Brot → Brötchen",
 "German makes things small or cute with -chen (and -lein in the south or in fairy tales). Diminutives are ALWAYS neuter (das), and the stem vowel usually gets an umlaut: das Brot → das Brötchen, die Katze → das Kätzchen, die Hand → das Händchen, der Bär → das Bärchen. The plural does not change: die Brötchen. Some words exist only as diminutives: das Mädchen, das Märchen, das Eichhörnchen.",
 {"head": ["Grundwort", "Diminutiv", "Bedeutung"], "rows": [["das Brot", "das Brötchen", "bread roll"], ["die Katze", "das Kätzchen", "kitten"], ["der Korb", "das Körbchen", "small basket"], ["die Stadt", "das Städtchen", "small town"], ["(die Magd)", "das Mädchen", "girl"]]},
 ["Und „Brötchen“, das ist die kleine Tochter, der kleine Sohn von Brot, sozusagen.", "Eine Bratwurst im Brötchen mit Senf oder Ketchup?"],
 ["Ich kaufe sechs Brötchen.", "Das Kätzchen schläft im Körbchen.", "Wir wohnen in einem kleinen Städtchen."],
 "The article always changes to das: der Bär → das Bärchen, die Katze → das Kätzchen. Words ending in -g/-ch often take -lein: das Büchlein (not *Büchchen*).",
 [{"q": "das Brot → das Br___chen", "a": "öt"}, {"q": "Artikel von „Kätzchen“?", "a": "das"}, {"q": "die Hand → das ___", "a": "Händchen"}])
t = c.t
c.write(
 title_de="Krach, verrückt, Bratwurst", title_en="Pronunciation challenges",
 hook="After nasty comments about her American accent, Dana from Florida doesn't give up: she asks Berliners how to pronounce 'Krach', 'verrückt', 'offensichtlich' and 'Bratwurst' – and finally orders a bratwurst in a bread roll with ketchup.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann nach der Aussprache eines Wortes fragen.", "en": "I can ask how to pronounce a word."},
  {"de": "Ich kenne Tipps für schwierige Laute (ü, ch, r).", "en": "I know tips for difficult sounds."},
  {"de": "Ich kann eine Bratwurst bestellen.", "en": "I can order a bratwurst."},
  {"de": "Ich kann Verkleinerungen mit -chen bilden.", "en": "I can form diminutives with -chen."},
  {"de": "Ich kann jemanden ermutigen (Lass dich nicht unterkriegen!).", "en": "I can encourage someone."}],
 toc={"kommunikation": ["nach Aussprache fragen", "Tipps geben", "an der Imbissbude bestellen"], "wortschatz": ["Sprache und Lernen", "Medien", "Essen"], "grammatik": ["Wie spricht man das aus? – indirekt", "sich nicht unterkriegen lassen", "Diminutiv: Brötchen"], "aussprache": ["ü, ch und r"], "landeskunde": "Die Bratwurst", "film": "Dana tries to pronounce difficult German words"},
 meet_episode={"intro": "In this early episode, Dana – an American who lives in Germany and runs her own YouTube channel – reacts to nasty comments about her accent. Instead of giving up, she asks people in Berlin for tips on how to pronounce difficult German words.",
  "speakers": ["Cari", "Dana"], "format": "Street interviews; a learner asks native speakers for pronunciation help.",
  "before_watch": ["Which German words are difficult for you to pronounce?", "What do you do when someone criticises your accent?", "Have you ever eaten a Bratwurst?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Why is Dana back?", "options": ["Because of nasty comments about her accent", "To show Munich", "To teach English"], "answer": 0},
   {"q": "How do the people in Berlin react?", "options": ["They are friendly and help her.", "They laugh at her.", "They don't talk to her."], "answer": 0},
   {"q": "What does Dana order at the end?", "options": ["A bratwurst in a roll with ketchup", "A steak", "A pretzel"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What should Dana think of to say 'Krach'?", "options": ["An angry lion or a cat", "A train", "A dog"], "answer": 0, "t": t("Denk an einen Löwen")},
   {"q": "What is important in 'verrückt'?", "options": ["The Ü must be pointed (not U).", "The R must be silent.", "The stress is on -rückt only."], "answer": 0, "t": t("Das Ü muss gespitzt sein")},
   {"q": "How do Americans say 'Bratwurst', according to Dana?", "options": ["Like 'Brot-wurst'", "Correctly", "Like 'Bratburst'"], "answer": 0, "t": t("Brot-wurst")},
   {"q": "What is a 'Brötchen', according to Person 7?", "options": ["The little son or daughter of 'Brot'", "A kind of cake", "A sausage"], "answer": 0, "t": t("die kleine Tochter")},
   {"q": "What should viewers write in the comments?", "options": ["Words they want to hear pronounced", "Their favourite food", "Their accent"], "answer": 0, "t": t("Schickt uns bitte eure Wörter")}]}},
 vocab_map={"title": "Aussprache lernen", "groups": [
   {"label": "Sprache", "items": ["die Aussprache", "der Akzent", "aussprechen", "die Betonung", "die Silbe", "verwandt", "gewiss"]},
   {"label": "Lernen", "items": ["sich verbessern", "erfolgreich", "üben", "die Übung", "die Schwierigkeit", "spüren", "sich anhören"]},
   {"label": "Medien und Gefühle", "items": ["der Zuschauer", "der Kommentar", "die Sonderepisode", "fies", "reagieren auf", "gespannt sein auf", "sich nicht unterkriegen lassen"]},
   {"label": "Wörter aus dem Video", "items": ["der Krach", "der Löwe", "verrückt", "offensichtlich", "der Senf", "der Trödel"]}]},
 pronunciation={"focus": "ü, ch und r", "explanation": "Ü: say 'i' and round your lips like for 'u' – gespitzte Lippen: verrückt, Brötchen (ö = 'e' with round lips). CH after a, o, u, au is rough, from the back of the throat [x]: Krach, Bauch – 'like an angry lion'. CH after e, i, ä, ö, ü and consonants is soft [ç]: sichtlich, Brötchen. R at the beginning of a syllable is made in the back of the throat (Bratwurst); at the end it often becomes a vowel-like sound (besser).",
  "items": [{"de": "Krach – Bach – Buch", "note": "back ch [x]"}, {"de": "sichtlich – Brötchen – ich", "note": "front ch [ç]"}, {"de": "verrückt – Brücke – müde", "note": "ü with round lips"}, {"de": "Bratwurst", "note": "BRAT-wurst, R in the throat"}],
  "task": "Sagen Sie: „Offensichtlich ist das verrückt: Ich hätte gern eine Bratwurst im Brötchen!“"},
 real_life=[{"title": "An der Imbissbude", "context": "Eine Touristin bestellt. / A tourist orders.", "lines": [
   {"speaker": "Verkäufer", "text": "Was darf's sein?"}, {"speaker": "Kate", "text": "Ich hätte gerne eine Bratwurst im Brötchen, bitte."},
   {"speaker": "Verkäufer", "text": "Mit Senf oder Ketchup?"}, {"speaker": "Kate", "text": "Mit Senf. Und eine Cola."},
   {"speaker": "Verkäufer", "text": "Das macht 4,50 Euro. Ihr Deutsch ist übrigens super!"}, {"speaker": "Kate", "text": "Danke! Ich übe jeden Tag."}]},
  {"title": "Nach dem Deutschkurs", "context": "Zwei Kursteilnehmende. / Two course participants.", "lines": [
   {"speaker": "Yuki", "text": "Ich habe solche Schwierigkeiten mit dem Ü. Alle lachen über meinen Akzent."}, {"speaker": "Marco", "text": "Lass dich nicht unterkriegen! Jeder hat einen Akzent."},
   {"speaker": "Yuki", "text": "Weißt du, wie man „Brötchen“ richtig ausspricht?"}, {"speaker": "Marco", "text": "Sag „e“ und mach die Lippen rund: Bröt-chen. Das hört sich schon gut an!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Aussprache", "pronunciation"], ["der Akzent", "accent"], ["die Betonung", "stress"], ["die Silbe", "syllable"], ["fies", "nasty"], ["üben", "to practise"], ["der Krach", "noise"], ["der Senf", "mustard"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Tipps", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Worüber haben sich manche Zuschauer beschwert?", "options": ["über Danas Aussprache", "über das Essen in München", "über die Musik"], "answer": 0, "explain": "„… die sich über deine Aussprache beschwert haben …“", "t": t("über deine Aussprache beschwert")},
   {"q": "Was empfiehlt Person 4 für „offensichtlich“?", "options": ["verwandte Wörter finden und Silben trainieren", "schneller sprechen", "laut sprechen"], "answer": 0, "explain": "„… verwandte Wörter … finden und … trainieren, in den Silben.“", "t": t("verwandte Wörter")},
   {"q": "Was sagt Person 3 über „verrückt“?", "options": ["Es besteht aus zwei Wörtern.", "Es ist ein englisches Wort.", "Man sagt es ohne R."], "answer": 0, "explain": "„Das Wort besteht quasi aus zwei Wörtern …“", "t": t("aus zwei Wörtern")},
   {"q": "Was möchte Dana lieber als eine Bratwurst?", "options": ["ein Steak", "eine Pizza", "einen Salat"], "answer": 0, "explain": "„Oder ein Steak!“", "t": t("Oder ein Steak!")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Dana kommt aus den USA.", "answer": True, "explain": "Sie hat einen amerikanischen Akzent und kommt aus Florida.", "t": t("amerikanischen Akzent")},
   {"q": "Die Leute in Berlin waren unfreundlich zu Dana.", "answer": False, "explain": "„… die Leute waren super freundlich …“", "t": t("super freundlich")},
   {"q": "Am Ende kann Dana „Bratwurst“ perfekt sagen.", "answer": False, "explain": "„Fast!“", "t": t("Fast!")},
   {"q": "Die Zuschauer sollen schwierige Wörter in die Kommentare schreiben.", "answer": True, "explain": "„Schickt uns bitte eure Wörter oder Sätze …“", "t": t("eure Wörter oder Sätze")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Indirekte Fragen", "instruction_de": "Ergänzen Sie das Verb am Ende.", "instruction_en": "Put the verb at the end.", "items": [
   {"q": "Ich frage mich, wie man das ___. (aussprechen)", "answers": ["ausspricht"], "explain": "trennbar, am Ende zusammen."},
   {"q": "Weißt du, wo die Betonung ___? (liegen)", "answers": ["liegt"], "explain": "Verb am Ende."},
   {"q": "Ich frage die Leute, wie ich das besser sagen ___. (können, Konj. II)", "answers": ["könnte"], "explain": "könnte am Ende."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "sich (nicht) … lassen", "instruction_de": "Ergänzen Sie lass, lassen oder lässt.", "instruction_en": "Fill in.", "items": [
   {"q": "Wir ___ uns nicht unterkriegen.", "answers": ["lassen"], "explain": "wir lassen."},
   {"q": "___ dich nicht unterkriegen! (du, Imperativ)", "answers": ["Lass"], "explain": "Imperativ: lass!"},
   {"q": "Dana ___ sich von fiesen Kommentaren nicht stoppen.", "answers": ["lässt"], "explain": "sie lässt."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Diminutiv", "instruction_de": "Bilden Sie die Verkleinerung mit -chen.", "instruction_en": "Form the diminutive.", "items": [
   {"q": "das Brot → das ___", "answers": ["Brötchen"], "explain": "mit Umlaut."},
   {"q": "die Katze → das ___", "answers": ["Kätzchen"], "explain": "mit Umlaut, ohne -e."},
   {"q": "der Korb → das ___", "answers": ["Körbchen"], "explain": "mit Umlaut."},
   {"q": "Welcher Artikel? ___ Häuschen", "answers": ["das"], "explain": "Diminutive sind immer neutral."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["eine Bratwurst", "Ich hätte gerne", "im Brötchen."], "answer": "Ich hätte gerne eine Bratwurst im Brötchen.", "alt": []},
   {"words": ["das", "Wie", "aus?", "man", "spricht"], "answer": "Wie spricht man das aus?", "alt": []},
   {"words": ["nicht unterkriegen!", "Lass", "dich"], "answer": "Lass dich nicht unterkriegen!", "alt": []},
   {"words": ["super an!", "Das", "sich", "hört"], "answer": "Das hört sich super an!", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„einige richtig fiese Kommentare“", "options": ["sehr gemeine Kommentare", "sehr lustige Kommentare", "sehr lange Kommentare"], "answer": 0, "explain": "fies = gemein.", "t": t("richtig fiese Kommentare")},
   {"q": "„Ich bin sehr gespannt auf die Episode.“", "options": ["Ich bin neugierig darauf.", "Ich habe Angst davor.", "Ich bin müde."], "answer": 0, "explain": "gespannt sein = neugierig sein.", "t": t("sehr gespannt")},
   {"q": "„Das Ü muss gespitzt sein.“", "options": ["Die Lippen müssen rund und vorne sein.", "Man muss laut sprechen.", "Man muss es weglassen."], "answer": 0, "explain": "gespitzte Lippen für ü.", "t": t("gespitzt")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine schwierigsten Wörter", "instruction_de": "Schreiben Sie einen Kommentar (60–90 Wörter) an Easy German: Welche deutschen Wörter sind für Sie schwierig auszusprechen? Warum? Was machen Sie, um Ihre Aussprache zu verbessern?", "instruction_en": "Write a comment about the German words that are hardest for you to pronounce.",
   "items": [{"q": "Wörter – Grund – Strategie"}],
   "model": "Hallo Easy German! Für mich sind Wörter mit „ü“ und „ch“ am schwierigsten, zum Beispiel „Brötchen“, „Eichhörnchen“ und „durchsichtig“. In meiner Muttersprache gibt es diese Laute nicht. Ich frage mich immer, wie man „ch“ nach „i“ richtig ausspricht. Um mich zu verbessern, höre ich viele Podcasts und spreche die Sätze nach. Manchmal nehme ich mich auch mit dem Handy auf. Am Anfang war ich oft frustriert, aber ich lasse mich nicht unterkriegen! Könnt ihr bitte „Eichhörnchen“ in die Kamera sprechen? Danke!"}],
 speaking_mission={"goal": "Machen Sie Danas Challenge: Fragen Sie Ihre Partnerin / Ihren Partner nach Tipps für drei schwierige Wörter. / Do Dana's challenge.",
  "prep": ["Wählen Sie drei Wörter, die für Sie schwierig sind.", "Fragen Sie: Wie spricht man das aus? Wie kann ich das besser sagen?", "Bestellen Sie zum Schluss eine Bratwurst im Brötchen."],
  "starters": ["Kann ich bitte eine Frage stellen?", "Wie spricht man … aus?", "Wie kann ich das besser sagen?", "Das hört sich gut an!", "Ich hätte gerne eine Bratwurst im Brötchen mit …"],
  "checklist": ["I asked indirect questions.", "I practised ü and ch.", "I gave my partner a compliment.", "I ordered politely."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Wie fragt man nach der Aussprache?", "a": "Wie spricht man das aus?"}, {"q": "Verkleinerung von „Brot“?", "a": "das Brötchen"}, {"q": "Artikel aller -chen-Wörter?", "a": "das"},
   {"q": "Was bedeutet „Lass dich nicht unterkriegen!“?", "a": "Gib nicht auf!"}, {"q": "Wie macht man das ü?", "a": "i sagen und die Lippen rund machen"}, {"q": "Bratwurst mit Senf oder ___?", "a": "Ketchup"}, {"q": "Was bedeutet „fies“?", "a": "gemein"}],
  "can_do": ["I can ask how to pronounce words.", "I know tips for ü, ch and r.", "I can form diminutives with -chen.", "I can order at a snack stand."]},
 sprachmemo={"prompts": ["Sprechen Sie: Krach, verrückt, offensichtlich, Bratwurst, Brötchen.", "Welche deutschen Wörter sind für Sie am schwierigsten?", "Bestellen Sie eine Bratwurst im Brötchen.", "Was machen Sie, um Ihre Aussprache zu verbessern?"]},
 culture_note={"title": "Die Bratwurst", "text": "The Bratwurst is one of Germany's most famous foods – there are said to be more than 1,500 kinds of sausage in Germany. The Thüringer Rostbratwurst and the small Nürnberger Rostbratwürstchen are protected regional specialities. At an 'Imbiss' (snack stand) you typically order 'eine Bratwurst im Brötchen' with mustard (Senf); in Berlin, the 'Currywurst' with curry ketchup is even more popular. In the USA, 'bratwurst' was brought by German immigrants, especially to Wisconsin – which is why many Americans know the word, but pronounce it differently, as Dana explains."})
