"""ep073 – What makes you happy? | Easy German 64"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(73, "gYxP0QMoU7Q", "What makes you happy? | Easy German 64", 326)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, ihr Lieben! Wir sind zurück bei Easy German, und heute in dem wunderschönen Münster. Ich möchte wissen, was die Leute glücklich macht, und ich gehe auch direkt los und frage. Let's go!"),
 (I, "Was macht euch glücklich?"), (P(1), "Wir beide uns gegenseitig."), (I, "Ihr euch gegenseitig. Das ist schön."),
 (I, "Was macht dich glücklich?"), (P(2), "Ich habe wunderbare Weihnachtsbriefe verschickt, und jetzt bin ich ganz happy. Und jetzt gehe ich zum Weihnachtsmarkt und verkaufe wieder Tiroler Würste, Tiroler Käse. Ihr kennt es ja.", unc("Name of the square unclear")),
 (I, "Wir möchten von Ihnen gerne wissen, was Sie glücklich macht. Das Erste, was in den Kopf kommt."), (P(3), "Ja, wenn ich andere glücklich machen kann."),
 (P(4), "Glücklich macht mich Freundschaft, Tee und lange Gespräche."), (P(5), "Was mich glücklich macht? Beruf, Freizeit, Freunde, Geld."), (P(6), "Die Beziehung zu meinem Mann."), (I, "Wie heißt dein Mann?"), (P(6), "Jens."), (I, "Hallo, Jens!"),
 (I, "Was macht Sie glücklich?"), (P(7), "Mein Mann."), (I, "Ist das Ihr Mann?"), (P(7), "Ja."), (I, "Und was macht Sie glücklich?"), (P(8), "Meine Frau."), (I, "Das ergänzt sich ja besonders gut!"),
 (P(7), "Wenn ich mit meinem Mann zusammen durch Münster gehen kann. Jetzt ist er weggelaufen. Nichts wie schnell hinterher!", unc("ASR: 'wenn ich B meine man zusammen … nemer schnell hinterher'")), (I, "Danke schön, schönen Tag noch!"),
 (I, "Was macht euch glücklich?"), (P(9), "Das ist aber eine sehr philosophische Frage."),
 (I, "Kann ich dir mal kurz eine Frage stellen? Was macht dich glücklich?"), (P(10), "Boah, was macht mich glücklich? Gute Frage. Gutes Essen."), (I, "Was isst du denn am liebsten?"), (P(10), "Sushi."), (I, "Das macht mich auch glücklich."),
 (I, "Das sind ja schon mal ganz schön viele Sachen."), (P(10), "Ja, ich bin halt ein lebenslustiger Mensch, und ich genieße das Leben. Denke von Tag zu Tag, mache mir keinen Kopf und genieße meine Hobbys halt. Freizeit, Hobbys, Freunde, feiern."),
 (I, "Dann sorgst du ja eigentlich ganz gut dafür, dass du immer glücklich bist."), (P(10), "Ja, eigentlich schon. Also es gibt sehr, sehr wenige Tage im Jahr, wo ich unglücklich bin."),
 (I, "Hallo, kann ich euch kurz eine Frage stellen?"), (P(11), "Mein Name: Ich heiße Felix. Das heißt „der Glückliche“."), (I, "Ach, schön! Und was macht euch glücklich?"),
 (P(11), "Zeit mit meiner Familie zu verbringen."), (P(12), "Und mich: schönes Wetter, gutes Essen."), (I, "Bist du gerade glücklich?"), (P(12), "Ja."), (I, "Findest du das Wetter schön?"), (P(12), "Nein."),
 (P(13), "Freundschaft und Bücher lesen."), (P(14), "Schokolade macht mich glücklich. Und Sonne, Wärme."),
 (I, "Also ihr würdet von euch sagen, ihr seid rundum glücklich?"), (P(15), "Ja. Mit der Familie so schön Weihnachten feiern, nur untereinander. Schöner Weihnachtsbaum. Ja, das macht uns glücklich."), (I, "Also die Familie ist das Wichtigste?"), (P(15), "Familie, Freunde, vor allen Dingen, ja."),
 (I, "Was fehlt dir noch zum absolut großen Weihnachtsglück?"), (P(16), "Zum absolut großen Weihnachtsglück? Da fehlen meine Frau, meine Enkelkinder und meine Kinder."),
 (P(17), "Es geht nicht so ums Materielle. Es geht ums Zusammen-Zeit-Verbringen, und das Herz ganz besonders in dieser Zeit öffnen für den Gegenüber. Unsere Zeit ist so schnelllebig geworden."),
 (P(17), "Gerade zu Weihnachten: Ja klar, es steht zwar auf dem Kalender, es wirkt relativ nüchtern, aber trotzdem öffnet das das Herz doch noch mal so ein Türchen weiter, so einen Spalt weiter auf. Und es ist eine schöne Gelegenheit, einfach mal zu überlegen, tatsächlich, was einem wichtig ist und was einen glücklich macht."),
 (I, "Darf ich euch eine kurze Frage stellen? Was macht dich glücklich?"), (P(18), "Lachen. Einfach mit anderen Leuten zu lachen. Essen, Liebe, Sport. Gibt's vieles."), (I, "Und ein bisschen konkreter: Welches Essen?"),
 (P(18), "Welches Essen? Natürlich die ungesunden Sachen, das ist ja klar."), (I, "Komm, hau auf die Pauke!"), (P(18), "So ein Hamburger, der wäre toll. Zum Beispiel, das würde mich glücklich machen.", unc("ASR: 'auf die Kacke hauen'; standard idiom is 'auf die Pauke hauen'")),
 (I, "Okay, dann viel Glück bei der Suche nach dem Hamburger!"), (P(18), "Danke dir! Ciao!"),
 (I, "Also, ein erfolgreicher Easy-German-Tag geht zu Ende. Wir haben viele Antworten bekommen auf die Frage, was glücklich macht. Es war Liebe dabei, es war gutes Essen dabei, Hamburger, und die Freunde, die Familie, das Weihnachtsfest."),
 (I, "Aber ich bin mir sicher, dass ihr, während ihr dieses Video gesehen habt, auch einige Ideen hattet, was euch besonders glücklich macht. Teilt es mit uns, postet es unten in unserem Kanal, und wir sehen uns wieder bei der nächsten Episode von Easy German!"),
]
for a in [(0, "(whole video)", "(edited)", "Münster at Christmas time; auto-generated captions of fair quality.", "medium"),
          (25, "das istön wgang", "Das ist schön", "ASR", "medium"), (34, "zum Gidi Platz", "(omitted)", "Name of square unclear", "low"),
          (71, "und dich natürlich die Beziehung zu gernut", "(omitted)", "Unclear fragment", "low"), (215, "schnellbig", "schnelllebig", "ASR", "high"),
          (256, "komm hau auf die Kacke auf die Kacke hauen", "Komm, hau auf die Pauke!", "Vulgar variant replaced by the standard idiom; logged", "medium"), (263, "der wä geil", "der wäre toll", "Colloquial word softened", "medium")]:
    c.log(*a)
V = c.vocab
V("glücklich machen", "Ausdruck", "to make happy", "Ich möchte wissen, was die Leute glücklich macht", "Was macht dich glücklich?", level="expression", group="Glück")
V("gegenseitig", "Adj./Adv.", "mutual(ly), each other", "Wir beide uns gegenseitig.", "Wir helfen uns gegenseitig.", group="Beziehungen")
V("verschicken", "Verb", "to send (out)", "Ich habe wunderbare Weihnachtsbriefe verschickt", "Wir verschicken die Einladungen morgen.", group="Weihnachten", forms="verschickt – hat verschickt")
V("Freundschaft", "Nomen", "friendship", "Glücklich macht mich Freundschaft", "Unsere Freundschaft ist mir sehr wichtig.", article="die", plural="die Freundschaften", group="Beziehungen")
V("Gespräch", "Nomen", "conversation", "Tee und lange Gespräche", "Wir hatten ein langes Gespräch.", article="das", plural="die Gespräche", group="Beziehungen")
V("Beziehung", "Nomen", "relationship", "Die Beziehung zu meinem Mann.", "Sie hat eine gute Beziehung zu ihren Eltern.", article="die", plural="die Beziehungen", group="Beziehungen")
V("sich ergänzen", "Verb, reflexiv", "to complement each other", "Das ergänzt sich ja besonders gut!", "Die beiden ergänzen sich perfekt.", group="Beziehungen", forms="ergänzt sich – hat sich ergänzt")
V("hinterher", "Adv.", "after, behind; afterwards", "Nichts wie schnell hinterher!", "Lauf ihm hinterher!", group="Bewegung")
V("philosophisch", "Adj.", "philosophical", "Das ist aber eine sehr philosophische Frage.", "Er stellt immer philosophische Fragen.", group="Denken", note="die Philosophie")
V("lebenslustig", "Adj.", "fun-loving, full of life", "ich bin halt ein lebenslustiger Mensch", "Meine Oma ist sehr lebenslustig.", group="Eigenschaften", note="die Lebenslust")
V("genießen", "Verb", "to enjoy", "und ich genieße das Leben", "Ich genieße die Sonne.", group="Glück", forms="genießt – hat genossen", note="der Genuss")
V("sich keinen Kopf machen", "Ausdruck (ugs.)", "not to worry", "mache mir keinen Kopf", "Mach dir keinen Kopf, das wird schon!", level="expression", group="Glück")
V("sorgen für", "Verb + Akk.", "to make sure, to take care of", "Dann sorgst du ja eigentlich ganz gut dafür, dass du immer glücklich bist.", "Wer sorgt für die Getränke?", group="Glück", forms="sorgt – hat gesorgt")
V("unglücklich", "Adj.", "unhappy", "wo ich unglücklich bin", "Er ist unglücklich in seinem Job.", group="Glück", note="Gegenteil: glücklich")
V("Zeit verbringen", "Ausdruck", "to spend time", "Zeit mit meiner Familie zu verbringen", "Ich verbringe gern Zeit in der Natur.", level="expression", group="Freizeit")
V("rundum", "Adv.", "completely, all round", "ihr seid rundum glücklich?", "Ich bin rundum zufrieden.", group="Glück")
V("untereinander", "Adv.", "among ourselves/themselves", "nur untereinander", "Das klären wir untereinander.", group="Beziehungen")
V("Enkelkind", "Nomen", "grandchild", "meine Enkelkinder und meine Kinder", "Sie hat drei Enkelkinder.", article="das", plural="die Enkelkinder", group="Familie", note="der Enkel, die Enkelin")
V("materiell", "Adj.", "material", "Es geht nicht so ums Materielle.", "Materielle Dinge sind mir nicht so wichtig.", group="Werte")
V("Gegenüber", "Nomen", "the person opposite, counterpart", "in dieser Zeit öffnen für den Gegenüber", "Hör deinem Gegenüber gut zu.", article="das/der", plural="die Gegenüber", level="extra", group="Beziehungen", note="standardsprachlich: das Gegenüber")
V("schnelllebig", "Adj.", "fast-moving", "Unsere Zeit ist so schnelllebig geworden.", "Die Modewelt ist sehr schnelllebig.", group="Werte")
V("nüchtern", "Adj.", "sober, matter-of-fact", "es wirkt relativ nüchtern", "Er sieht die Sache sehr nüchtern.", group="Werte")
V("Spalt", "Nomen", "gap, crack", "so einen Spalt weiter auf", "Die Tür ist einen Spalt offen.", article="der", plural="die Spalte", level="extra", group="Werte")
V("Gelegenheit", "Nomen", "opportunity, occasion", "es ist eine schöne Gelegenheit", "Das ist eine gute Gelegenheit, Deutsch zu üben.", article="die", plural="die Gelegenheiten", group="Werte")
V("konkret", "Adj.", "concrete, specific", "Und ein bisschen konkreter: Welches Essen?", "Kannst du ein konkretes Beispiel geben?", group="Kommunikation")
V("ungesund", "Adj.", "unhealthy", "Natürlich die ungesunden Sachen", "Fast Food ist ungesund.", group="Essen", note="Gegenteil: gesund")
V("auf die Pauke hauen", "Ausdruck (ugs.)", "to go all out, to celebrate wildly", "Komm, hau auf die Pauke!", "Am Wochenende hauen wir richtig auf die Pauke.", level="expression", group="Freizeit")
V("teilen", "Verb", "to share", "Teilt es mit uns", "Teilst du das Foto mit mir?", group="Kommunikation", forms="teilt – hat geteilt")
c.grammar_new("was_macht_dich_gluecklich", "Was macht dich glücklich? – Subjekt am Satzende", "What makes you happy? – subject at the end",
 "In 'Was macht dich glücklich?', was is the subject and dich is the accusative object. In the answer, the thing that makes you happy is the subject, and it can come first or later: Freundschaft macht mich glücklich. / Glücklich macht mich Freundschaft. Also with infinitive phrases: Zeit mit der Familie zu verbringen (macht mich glücklich). With wenn-clauses: Es macht mich glücklich, wenn ich andere glücklich machen kann. Note the verb agrees with the subject: Bücher machen mich glücklich.",
 {"head": ["Satz", "Subjekt", "Objekt"], "rows": [["Was macht dich glücklich?", "was", "dich"], ["Schokolade macht mich glücklich.", "Schokolade", "mich"], ["Glücklich macht mich Freundschaft.", "Freundschaft", "mich"], ["Bücher machen mich glücklich.", "Bücher (Plural!)", "mich"]]},
 ["Was macht dich glücklich?", "Glücklich macht mich Freundschaft, Tee und lange Gespräche.", "Schokolade macht mich glücklich."],
 ["Was macht euch glücklich?", "Gute Gespräche machen mich glücklich.", "Mich macht Musik glücklich."],
 "With a plural subject, the verb is plural: Freunde machen mich glücklich (not: macht).",
 [{"q": "Was macht ___ glücklich? (du)", "a": "dich"}, {"q": "Bücher ___ mich glücklich.", "a": "machen"}, {"q": "Was macht ___ glücklich? (Sie)", "a": "Sie"}])
c.grammar_lib("reziprok", ["Wir beide uns gegenseitig.", "Das ergänzt sich ja besonders gut!"],
 new=["Wir helfen uns gegenseitig.", "Die beiden ergänzen sich perfekt.", "Sie kennen sich seit der Schule."],
 note="Reciprocal meaning ('each other') with uns/euch/sich, often reinforced with gegenseitig: Wir machen uns gegenseitig glücklich.",
 title_en="Review: uns gegenseitig – each other")
c.grammar_lib("inf_zu", ["Zeit mit meiner Familie zu verbringen.", "Einfach mit anderen Leuten zu lachen.", "eine schöne Gelegenheit, einfach mal zu überlegen"],
 new=["Es macht mich glücklich, mit Freunden zu kochen.", "Ich habe keine Gelegenheit, Sport zu machen.", "Es ist schön, Zeit zu haben."],
 note="Infinitive phrases with zu can be the subject: (Es macht mich glücklich,) Zeit mit der Familie zu verbringen. After Gelegenheit, Zeit, Lust: … zu + infinitive.",
 title_en="Review: Zeit mit der Familie zu verbringen")
t = c.t
c.write(
 title_de="Was macht dich glücklich?", title_en="What makes you happy?",
 hook="Friendship, tea and long conversations, sushi, chocolate, a partner – or simply a hamburger. At Christmas time in Münster, people share what makes them happy, and one man reflects on how the holiday 'opens the heart a little wider' in a fast-moving time.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann sagen, was mich glücklich macht.", "en": "I can say what makes me happy."},
  {"de": "Ich kann Sätze mit „Was macht dich glücklich?“ richtig bilden.", "en": "I can form 'Was macht dich glücklich?' sentences."},
  {"de": "Ich kann über Werte (Familie, Freundschaft, Zeit) sprechen.", "en": "I can talk about values."},
  {"de": "Ich kann „gegenseitig“ und reziproke Verben benutzen.", "en": "I can use 'gegenseitig' and reciprocal verbs."}],
 toc={"kommunikation": ["über Glück sprechen", "Werte nennen", "nachfragen: konkreter?"], "wortschatz": ["Glück und Gefühle", "Beziehungen", "Werte"], "grammatik": ["Was macht dich glücklich?", "uns gegenseitig", "zu + Infinitiv als Subjekt"], "aussprache": ["Das lange und kurze ü"], "landeskunde": "Weihnachten in der Familie", "film": "What makes you happy?"},
 meet_episode={"intro": "Just before Christmas, Easy German asks people in Münster a simple but 'very philosophical' question: what makes you happy?",
  "speakers": [], "format": "Street interviews in the Christmas season.",
  "before_watch": ["What makes you happy?", "Is happiness more about things or about people?", "How do you spend Christmas or other holidays?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "When is the video filmed?", "options": ["Before Christmas", "In summer", "At Easter"], "answer": 0},
   {"q": "What is mentioned most often?", "options": ["Family, friends, love, food", "Money and cars", "Work"], "answer": 0},
   {"q": "What does the host ask viewers to do at the end?", "options": ["Share what makes them happy in the comments", "Buy a book", "Visit Münster"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 2 sell at the Christmas market?", "options": ["Tyrolean sausages and cheese", "Mulled wine", "Christmas trees"], "answer": 0, "t": t("Tiroler")},
   {"q": "What does Person 10 like to eat?", "options": ["Sushi", "Pizza", "Pasta"], "answer": 0, "t": t("Sushi")},
   {"q": "What does the name Felix mean?", "options": ["The happy one", "The strong one", "The clever one"], "answer": 0, "t": t("der Glückliche")},
   {"q": "Who is missing for Person 16's perfect Christmas?", "options": ["His wife, children and grandchildren", "His friends", "His dog"], "answer": 0, "t": t("Enkelkinder")},
   {"q": "Which food would make Person 18 happy?", "options": ["A hamburger", "Salad", "Chocolate"], "answer": 0, "t": t("Hamburger")}]}},
 vocab_map={"title": "Glück", "groups": [
   {"label": "Glück und Gefühle", "items": ["glücklich machen", "unglücklich", "genießen", "rundum", "lebenslustig", "sich keinen Kopf machen", "sorgen für"]},
   {"label": "Beziehungen", "items": ["gegenseitig", "die Freundschaft", "das Gespräch", "die Beziehung", "sich ergänzen", "untereinander", "das Enkelkind", "das Gegenüber"]},
   {"label": "Werte", "items": ["materiell", "schnelllebig", "nüchtern", "der Spalt", "die Gelegenheit", "philosophisch"]},
   {"label": "Alltag", "items": ["verschicken", "hinterher", "Zeit verbringen", "konkret", "ungesund", "auf die Pauke hauen", "teilen"]}]},
 pronunciation={"focus": "Das lange und kurze ü", "explanation": "ü is pronounced like i with rounded lips. Long ü: glücklich has a SHORT ü [ʏ] (before two consonants: ck), while früh, Tür, natürlich have a LONG ü [yː]. Practise: Glück – grün – Stück – Gemüse – Türchen.",
  "items": [{"de": "glücklich", "note": "short ü [ʏ]"}, {"de": "Türchen", "note": "long ü [yː]"}, {"de": "natürlich", "note": "long ü"}, {"de": "unglücklich", "note": "short ü"}],
  "task": "Sagen Sie: „Natürlich macht mich ein Stück Kuchen glücklich – früh am Morgen!“"},
 real_life=[{"title": "Beim Kaffee", "context": "Zwei Freundinnen. / Two friends.", "lines": [
   {"speaker": "Nina", "text": "Was macht dich eigentlich glücklich?"}, {"speaker": "Paula", "text": "Boah, das ist eine philosophische Frage! Lange Gespräche mit Freunden, glaube ich."},
   {"speaker": "Nina", "text": "Und ein bisschen konkreter?"}, {"speaker": "Paula", "text": "Ein Abend wie heute: Tee, Kuchen und Zeit, ohne an die Arbeit zu denken."},
   {"speaker": "Nina", "text": "Dann sorgen wir dafür, dass wir das öfter machen!"}]},
  {"title": "Vor Weihnachten", "context": "Ein Großvater am Telefon. / A grandfather on the phone.", "lines": [
   {"speaker": "Opa", "text": "Kommt ihr dieses Jahr alle zu Weihnachten?"}, {"speaker": "Tochter", "text": "Ja, mit den Kindern! Wir freuen uns schon."},
   {"speaker": "Opa", "text": "Wunderbar. Weißt du, es geht nicht ums Materielle. Zeit mit euch zu verbringen, das macht mich glücklich."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["genießen", "to enjoy"], ["gegenseitig", "mutually"], ["die Gelegenheit", "opportunity"], ["schnelllebig", "fast-moving"], ["das Enkelkind", "grandchild"], ["lebenslustig", "fun-loving"], ["ungesund", "unhealthy"], ["teilen", "to share"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was macht glücklich?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was macht Person 3 glücklich?", "options": ["andere glücklich zu machen", "Geld", "Sport"], "answer": 0, "explain": "„… wenn ich andere glücklich machen kann.“", "t": t("andere glücklich")},
   {"q": "Was macht Person 4 glücklich?", "options": ["Freundschaft, Tee und lange Gespräche", "Schokolade", "Reisen"], "answer": 0, "explain": "„… Freundschaft, Tee und lange Gespräche.“", "t": t("lange Gespräche")},
   {"q": "Wie oft ist Person 10 unglücklich?", "options": ["an sehr wenigen Tagen im Jahr", "jeden Montag", "oft"], "answer": 0, "explain": "„… sehr, sehr wenige Tage im Jahr …“", "t": t("wenige Tage")},
   {"q": "Was ist laut Person 17 an Weihnachten wichtig?", "options": ["Zeit zusammen und das Herz öffnen", "Geschenke", "gutes Essen"], "answer": 0, "explain": "„Es geht nicht so ums Materielle.“", "t": t("Materielle")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Das Ehepaar (Person 7 und 8) macht sich gegenseitig glücklich.", "answer": True, "explain": "„Mein Mann.“ – „Meine Frau.“", "t": t("Mein Mann")},
   {"q": "Person 12 findet das Wetter schön.", "answer": False, "explain": "„Nein.“", "t": t("Findest du das Wetter schön")},
   {"q": "Person 14 macht Schokolade glücklich.", "answer": True, "explain": "„Schokolade macht mich glücklich.“", "t": t("Schokolade")},
   {"q": "Person 18 möchte etwas Gesundes essen.", "answer": False, "explain": "„Natürlich die ungesunden Sachen …“", "t": t("ungesunden")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Was macht dich glücklich?", "instruction_de": "Ergänzen Sie macht oder machen.", "instruction_en": "Fill in macht or machen.", "items": [
   {"q": "Freundschaft ___ mich glücklich.", "answers": ["macht"], "explain": "Singular."},
   {"q": "Bücher ___ mich glücklich.", "answers": ["machen"], "explain": "Plural."},
   {"q": "Was ___ euch glücklich?", "answers": ["macht"], "explain": "was = Singular."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Akkusativpronomen", "instruction_de": "Ergänzen Sie mich, dich, euch oder uns.", "instruction_en": "Fill in.", "items": [
   {"q": "Was macht ___ glücklich? (du)", "answers": ["dich"], "explain": "du → dich."},
   {"q": "Was macht ___ glücklich? (ihr)", "answers": ["euch"], "explain": "ihr → euch."},
   {"q": "Die Familie macht ___ glücklich. (wir)", "answers": ["uns"], "explain": "wir → uns."},
   {"q": "Sushi macht ___ glücklich. (ich)", "answers": ["mich"], "explain": "ich → mich."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "zu + Infinitiv", "instruction_de": "Ergänzen Sie zu.", "instruction_en": "Fill in zu.", "items": [
   {"q": "Zeit mit meiner Familie ___ verbringen.", "answers": ["zu"], "explain": "zu + Infinitiv."},
   {"q": "Eine schöne Gelegenheit, mal ___ überlegen.", "answers": ["zu"], "explain": "Gelegenheit + zu."},
   {"q": "Es macht mich glücklich, mit anderen ___ lachen.", "answers": ["zu"], "explain": "es …, zu + Infinitiv."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["glücklich?", "Was", "dich", "macht"], "answer": "Was macht dich glücklich?", "alt": []},
   {"words": ["das Leben.", "Ich", "genieße"], "answer": "Ich genieße das Leben.", "alt": []},
   {"words": ["keinen Kopf.", "Ich", "mir", "mache"], "answer": "Ich mache mir keinen Kopf.", "alt": []},
   {"words": ["gegenseitig.", "Wir", "uns", "helfen"], "answer": "Wir helfen uns gegenseitig.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Ich mache mir keinen Kopf.“", "options": ["Ich mache mir keine Sorgen.", "Ich habe Kopfschmerzen.", "Ich denke viel nach."], "answer": 0, "explain": "= sich keine Sorgen machen.", "t": t("keinen Kopf")},
   {"q": "„Das ergänzt sich ja besonders gut!“", "options": ["Das passt sehr gut zusammen.", "Das ist sehr unterschiedlich.", "Das ist komisch."], "answer": 0, "explain": "sich ergänzen = zusammenpassen.", "t": t("ergänzt sich")},
   {"q": "„Hau auf die Pauke!“", "options": ["Gönn dir etwas, feiere richtig!", "Spiel Trommel!", "Sei leise!"], "answer": 0, "explain": "= ausgelassen feiern.", "t": t("Pauke")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Glück", "instruction_de": "Schreiben Sie 80–100 Wörter: Was macht Sie glücklich? Nennen Sie konkrete Beispiele. Ist Glück für Sie eher materiell oder nicht?", "instruction_en": "Write 80–100 words about what makes you happy.",
   "items": [{"q": "Menschen – Dinge – Momente – Werte"}],
   "model": "Was macht mich glücklich? Das ist eine philosophische Frage, aber ich versuche, konkret zu antworten. Am glücklichsten bin ich, wenn ich Zeit mit meinen Freunden verbringe – bei langen Gesprächen und einer Tasse Tee. Auch kleine Dinge machen mich glücklich: ein gutes Buch, Sonne im Gesicht oder ein Stück Schokolade. Materielle Dinge sind mir nicht so wichtig. Unsere Zeit ist sehr schnelllebig, deshalb genieße ich ruhige Momente besonders. Und wenn ich andere Menschen glücklich machen kann, zum Beispiel mit einem selbst gekochten Essen, bin ich rundum zufrieden."}],
 speaking_mission={"goal": "Umfrage: Was macht dich glücklich? Fragen Sie drei Personen und fragen Sie immer nach: „Ein bisschen konkreter?“ / Survey with follow-up.",
  "prep": ["Was macht dich glücklich?", "Kannst du ein konkretes Beispiel geben?", "Was fehlt dir noch zum großen Glück?"],
  "starters": ["Was macht dich glücklich?", "Glücklich macht mich …", "Ein bisschen konkreter?", "Es geht nicht ums Materielle.", "Ich genieße …"],
  "checklist": ["I used Was macht dich glücklich? correctly.", "I asked for concrete examples.", "I used zu + infinitive.", "I talked about values."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Was macht ___ glücklich? (du)", "a": "dich"}, {"q": "Bücher ___ mich glücklich.", "a": "machen"}, {"q": "Wir helfen uns ___.", "a": "gegenseitig"},
   {"q": "Gegenteil von „gesund“?", "a": "ungesund"}, {"q": "Partizip von „genießen“?", "a": "genossen"}, {"q": "Was bedeutet „schnelllebig“?", "a": "alles ändert sich schnell"}],
  "can_do": ["I can say what makes me happy.", "I can form 'Was macht dich glücklich?'.", "I can talk about values.", "I can use reciprocal meaning."]},
 sprachmemo={"prompts": ["Was macht Sie glücklich? Geben Sie drei Beispiele.", "Wann waren Sie zuletzt richtig glücklich?", "Ist Glück für Sie materiell?", "Wie verbringen Sie Feiertage am liebsten?"]},
 culture_note={"title": "Weihnachten in der Familie", "text": "For many Germans, Christmas is above all a family celebration. The main evening is Heiligabend (24 December): families decorate the tree, often go to church, have a simple dinner (sausages and potato salad are a classic) and exchange presents. The 25th and 26th December are public holidays, used for visiting grandparents and other relatives. In the weeks before, people send Christmas cards, visit Christmas markets and open the doors of their Advent calendars (Adventskalender) – the 'Türchen' the man in the video uses as a metaphor for opening one's heart."})
