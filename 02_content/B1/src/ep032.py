"""ep032 – Do Köln and Düsseldorf Really Hate Each Other? | Easy German 481"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(32, "pkJosHXwvj8", "Do Köln and Düsseldorf Really Hate Each Other? | Easy German 481", 774,
            ads=[(305, 398, "guckt ihr auch gerne Videos mit Untertiteln … Lingopie … 55% Rabatt")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Köln und Düsseldorf sind zwei bekannte Städte im Westen Deutschlands, in Nordrhein-Westfalen. Sie sind beide sehr populär, und sie sind ein bisschen verfeindet – so sagt man zumindest. Ob das wirklich stimmt, wollen wir heute rausfinden. Wir sind heute in Köln und in Düsseldorf und fragen die Leute, was sie übereinander denken. Los geht's!"),
 (I, "Was denken Sie über Köln?"), (P(1), "Ich bin Düsseldorfer. Köln ist nicht meins. Da bin ich zweimal vielleicht im Leben gewesen, das war's."),
 (I, "Was halten Sie von Köln?"), (P(2), "Gar nichts. Ich habe einen Kölner Schwiegersohn."),
 (P(3), "Dreckig. Soll ich ehrlich sein? Ist ja schön, natürlich, aber in Düsseldorf sag ich das nicht.", unc("ASR: 'dreckig sollte ich hören ist ja schön natürlich sag ich das nicht'")),
 (P(4), "Ja, ich finde Köln auch gut, aber Düsseldorf ist viel, viel schöner."), (P(5), "Das ist die einzige Stadt, wo der Kirchturm keine Uhr hat.", unc("Joke about Cologne Cathedral, which has no clock")),
 (P(6), "Von Köln? Das fragen Sie mich in Düsseldorf? Na ja, Köln ist Köln."),
 (I, "Was hältst du von Köln?"), (P(7), "Nichts. Ich sag mal so: Die Kölner denken, nur sie können Karneval, und die Kölner sind einfach unsympathisch.", unc("ASR: 'so die Stadt die versucht ich sag mal so nur wir können Karneval'")),
 (P(8), "Ich muss sagen, ich habe sehr gute Freunde in Köln. Von daher finde ich Köln auch sehr gut."),
 (P(9), "Ich liebe Köln."), (P(10), "Ich auch."), (I, "Warum?"), (P(9), "Köln ist cooler, und es gibt viel mehr jüngere Menschen in Köln."), (I, "Und ihr kommt aber nicht aus Düsseldorf, oder doch?"), (P(9), "Wir kommen aus Düsseldorf."), (I, "Ich bin sprachlos!"),
 (I, "Was hältst du von Düsseldorf?"), (P(11), "Gar nichts, muss ich sagen. Als Kölnerin nicht viel."), (P(12), "Als Kölner nicht viel. Nee. Reiche Rentner."),
 (P(13), "Also als Autofahrer: unübersichtlich."), (P(14), "Eine sehr gepflegte Stadt mit einem schönen Hafen, netten Menschen, aber manchmal etwas langweilig. Köln ist romantischer, sage ich immer."),
 (P(15), "Düsseldorf ist für mich steif."), (I, "Was hältst du von Düsseldorf?"),
 (P(16), "Ich bin da jetzt nicht so streng mit Düsseldorf und dieser Antipathie gegen Düsseldorf. Also ich bin auch gerne da. Schöne Stadt, kein Problem."),
 (I, "Und was gefällt Ihnen an Köln?"), (P(17), "Der Dom, der Kölner Dom, und die Schokoladenfabrik."), (P(18), "Die Menschen sind klasse, gut gelaunt, immer Stimmung."),
 (P(19), "Bodenständigere Menschen. Die Lebensart, die Lebenszugewandtheit, die Fröhlichkeit."), (P(20), "Die Museen, die Galerien. Das Woher: Köln kommt aus der Zeit 70 vor Christus. Also die Entwicklung.", unc("Date as stated by the speaker; Cologne's Roman foundation is usually dated to the 1st century BC/AD")),
 (P(21), "Die Ringe."), (I, "Was sind die Ringe?"), (P(21), "Partymeile, Restaurants, Clubs. Kann man alles machen."),
 (I, "Und warst du in Düsseldorf schon mal? Was hat dir dort gefallen?"), (P(22), "Ich kann mich nicht erinnern. Es ist schon eine Weile her. Ich war in einem Museum, das war ganz cool, und ich glaube, die Stadt ist auch ganz schön.", unc("ASR: 'es ist schon mal sehr'")),
 (P(23), "In Düsseldorf hat mir die Promenade gefallen, ganz klar. Die Museen sind wunderbar, und die Altstadt ist auch ganz nett, ähnlich wie in Köln."),
 (P(24), "Die Rheinpromenade. Eine schöne Rheinpromenade haben die da. Ja, das Rheinufer. Das ist okay, aber das war's dann auch."),
 (P(25), "Die Uferpromenade, das haben sie echt ganz gut hingekriegt. Ja, damit geben sie aber auch schrecklich an. Und das ist so stadtnah: Wenn Sie hier irgendwie ans Ufer wollen, dann sind Sie ja gleich im Urlaub, in der Altstadt."),
 (I, "Und was gefällt dir nicht so gut in Köln?"), (P(26), "Köln: der ganze Kreisverkehr und dass man nicht links abbiegen kann."), (P(27), "Ich mag da nicht so gerne Bahn fahren, ehrlich gesagt."),
 (P(28), "Deren Sprache finde ich unfassbar anstrengend. Also wir haben ja auch Düsseldorfer Platt, aber ich finde das Kölsche dann noch ein bisschen anstrengender als unseres."),
 (P(29), "Manchmal die Menschen."), (P(30), "Die Innenstadt finde ich sehr zugebaut, und sie ist nicht so schön wie in Düsseldorf."),
 (P(31), "Also nicht so toll in Köln finde ich, dass ich nicht so schön am Wasser sitzen kann, wie man es hier in Düsseldorf kann. Die Rheinpromenade ist da sehr, sehr schlecht gemacht worden. Also wenn Sie hier sehen, was hier los ist, ne?", unc("ASR: 'die reinkommen sehr sehr schlecht gemacht worden'")),
 (I, "Und was gefällt Ihnen nicht an Düsseldorf?"), (P(32), "Die Königsallee, mit den unpersönlichen Leuten. Die sind sehr auf sich bezogen.", unc("ASR: 'die Königstraße'; the famous shopping street is the Königsallee ('Kö')")),
 (P(33), "Sehr viel Verkehr. Es war unglaublich. Wir mussten mit dem Auto durch die Stadt durch, das waren teilweise vier Spuren voll."),
 (P(34), "Der Bahnhof ist so weit weg von der Innenstadt. Also wenn man mit dem Zug hinfährt, ist es so ein bisschen unpraktisch."),
 (P(35), "Ich glaube, was mir im Vergleich zu Köln nicht gefallen hat, ist tatsächlich, dass es nicht so groß ist. Also zum Ausgehen abends gibt es nur die Altstadt. Das heißt, alle sind in der Altstadt und trinken Alt und kein Kölsch, und das gefällt mir nicht."),
 (I, "Was ist der kulturelle Unterschied zwischen den Kölnern und den Düsseldorfern?"), (P(36), "Leider führt kein Weg dran vorbei: Köln spielt erste Liga, wir zweite Liga.", unc("ASR: 'leider gibt nur keinen Weg dran vorbei'")),
 (I, "Was sind die kulturellen Unterschiede zwischen Düsseldorf und Köln?"),
 (P(37), "Die Bierkulturen. In Düsseldorf gibt es Alt, das schmeckt, und Pils, das schmeckt. Und Kölsch schmeckt wie Wasser. Also wenn man mal aufs Örtchen muss, dann kommt es gleich wieder raus.", unc("ASR: 'ob's Örtchen muss ne da könnte dann wieder raus'")),
 (P(38), "Obwohl ich kein Bier trinke: Das Kölner Bier schmeckt mir besser. Ich traue mich gar nicht, das zu sagen, aber es ist so. Unser Bier ist sehr herb und das Kölner süßlich. Und das ist unser klarer kultureller Unterschied."),
 (I, "Was sind die kulturellen Unterschiede zwischen Köln und Düsseldorf?"),
 (P(39), "Die Kölner sind verwurzelt, irgendwie einfacher und uriger. Die Düsseldorfer sind ja zugereist, Landeshauptstadt, meinen, sie wären was Besseres, ein bisschen.", unc("ASR: 'Landeshauptstadt meine zu werden was besseres'")), (P(40), "Die Düsseldorfer sind arrogant."), (P(39), "Genau, ein bisschen Schickimicki. So sagt man das, genau."),
 (P(41), "Ich meine, in Düsseldorf sind die Menschen etwas feiner."), (P(42), "Ach ja, ich glaube, Köln gibt sich lockerer, offener. Das glaube ich schon, ja. Und Düsseldorf ist ja Regierungshauptstadt."),
 (P(43), "Die Leute in Köln sind ein bisschen lockerer, und in Düsseldorf sehr spießig, würde ich mal sagen."), (P(44), "Reicher sind sie auch."), (P(43), "Ja, das stimmt."),
 (P(45), "Man kommt schnell ins Gespräch, das ist Köln. Der Kölner ist sofort per du: Trinkst du ein Kölsch mit? Und das passiert in Düsseldorf nicht. Also ich selber bin Düsseldorfer, habe aber auch mal in Köln gewohnt."),
 (P(46), "Die Kölner haben mehr kölsche Lieder. Das stimmt, das ist für mich ein kultureller Unterschied. Aber ansonsten sind sie sich ähnlicher, als sie sich das gerne wünschen würden."),
 (I, "Und welche Stadt ist lebenswerter?"), (P(47), "Natürlich Düsseldorf, weil kleiner, grüner, aufgeräumter."), (P(48), "Düsseldorf ist ein bisschen gemütlicher, weil nicht so viele Menschen da sind. Köln ist natürlich auch sehr groß."),
 (P(49), "Ich wohne ganz gerne in Köln. Für mich Köln, glaube ich. Es ist einfach: Die Leute sind netter. Und das sind alles Generalisierungen, aber vom Gefühl her. Und es ist sehr bunt. Das hat Düsseldorf vielleicht auch nicht, so viele vegane Restaurants und so."),
 (P(50), "Für mich ist es eine Gefühlssache, wo ich wohne. Wenn ich zwischen Düsseldorf und Köln wählen muss, dann auf jeden Fall Köln."), (P(51), "Düsseldorf, definitiv."),
 (P(52), "Ich denke mir: je nachdem, was man möchte und wie viel Geld man in der Tasche hat. Genau, das kommt nämlich dazu: In Düsseldorf muss man mindestens schon ein bisschen mehr bezahlen, für alles."),
 (P(53), "Ich glaube, das hängt von der Lebensphase ab. Also ich glaube, als Student ist Köln spannender, und wenn man ein bisschen älter ist, ist, glaube ich, Düsseldorf lebenswerter als Köln."),
 (P(54), "Ich würde auch gerne nach Köln ziehen, wenn ich ehrlich bin."), (I, "Also zwei Verräterinnen hier mit uns!"),
 (P(55), "Ich glaube, da würde ich tatsächlich Köln sagen, weil Düsseldorf sich in so einem Wandel befindet, der mir nicht so ganz gut gefällt. Weil es halt hier immer gehobener wird, sage ich mal. Und das, was für uns normal ist, wird halt immer schwieriger.", unc("Answer partly unclear in the captions")),
 (H, "Janusch, was hast du gelernt?"), (J, "Ich habe nicht so viel gelernt, sondern ich habe bestätigt bekommen, dass die beiden Städte sehr freundlich und sehr lieb sind und die Menschen total gut drauf sind. Und der ganze Zwist zwischen den beiden Städten ist einfach nur ein laufender Scherz."),
 (H, "Was denkt ihr? Wart ihr schon mal in Köln oder Düsseldorf? Schreibt uns mal einen Kommentar, wir freuen uns darauf! Und ihr könnt natürlich auch diese Woche wieder weiterlernen mit diesem Video und mit allen anderen Videos: Ihr könnt nämlich Mitglied von Easy German werden."),
 (H, "Dann könnt ihr mit uns chatten auf Discord, ihr könnt interaktive Übungen zu all unseren Videos machen, und in der Conversation Membership könnt ihr sogar mehrmals pro Woche mit uns sprechen üben. Checkt das mal aus! Der Link wird jetzt hier gleich eingeblendet, und wir sagen: Bis zum nächsten Mal, ciao!"),
]
for a in [(148, "steif stark", "steif", "ASR", "medium"), (179, "lebenszugewandtheit", "Lebenszugewandtheit", "Capitalised noun", "high"), (231, "rheinpromen", "Rheinpromenade", "ASR", "high"),
          (271, "Düsseldorfer platt", "Düsseldorfer Platt", "Dialect name", "high"), (416, "Königstraße", "Königsallee", "Probable ASR error (flagged)", "medium"),
          (482, "pilzt", "Pils", "Beer type", "high"), (531, "Schickimicki", "Schickimicki", "Kept: colloquial for posh, trendy", "high"),
          (548, "Regierungshauptstadt ja genau ja Präsident", "Regierungshauptstadt", "ASR fragment shortened", "medium"),
          (715, "der ganze Twist zwischen den beiden Städten", "der ganze Zwist zwischen den beiden Städten", "ASR (Zwist = quarrel)", "high"), (723, "ein laufende Scherz", "ein laufender Scherz", "Grammar", "high")]:
    c.log(*a)
V = c.vocab
V("verfeindet", "Adj.", "hostile, at odds", "und sie sind ein bisschen verfeindet", "Die beiden Familien sind seit Jahren verfeindet.", group="Beziehungen", note="der Feind = enemy")
V("übereinander", "Adv.", "about each other", "was sie übereinander denken", "Sie reden schlecht übereinander.", group="Kommunikation", note="miteinander, voneinander …")
V("halten von", "Verb + Präp.", "to think of, to have an opinion about", "Was halten Sie von Köln?", "Was hältst du von dem neuen Chef?", group="Meinung", forms="hält – hat gehalten", note="viel / nichts halten von")
V("Schwiegersohn", "Nomen", "son-in-law", "Ich habe einen Kölner Schwiegersohn.", "Mein Schwiegersohn kommt aus Bonn.", article="der", plural="die Schwiegersöhne", group="Familie", note="die Schwiegermutter, die Schwiegertochter")
V("unsympathisch", "Adj.", "unpleasant, dislikeable", "die Kölner sind einfach unsympathisch", "Der Mann war mir sofort unsympathisch.", group="Persönlichkeit", note="Gegenteil: sympathisch (= likeable, NOT 'sympathetic')")
V("sprachlos", "Adj.", "speechless", "Ich bin sprachlos!", "Nach der Nachricht war ich sprachlos.", group="Gefühle")
V("unübersichtlich", "Adj.", "confusing, hard to navigate", "Also als Autofahrer: unübersichtlich.", "Der Plan ist sehr unübersichtlich.", group="Stadt", note="Gegenteil: übersichtlich")
V("gepflegt", "Adj.", "well-kept, neat", "Eine sehr gepflegte Stadt", "Der Garten ist sehr gepflegt.", group="Stadt", note="pflegen = to look after")
V("steif", "Adj.", "stiff, formal", "Düsseldorf ist für mich steif.", "Die Atmosphäre auf der Feier war steif.", group="Persönlichkeit")
V("streng", "Adj.", "strict", "Ich bin da jetzt nicht so streng mit Düsseldorf", "Meine Lehrerin war sehr streng.", group="Persönlichkeit")
V("gut gelaunt", "Adj.", "in a good mood", "Die Menschen sind klasse, gut gelaunt", "Heute bist du aber gut gelaunt!", group="Gefühle", note="die Laune (chapter 25)")
V("bodenständig", "Adj.", "down-to-earth", "Bodenständigere Menschen.", "Sie ist trotz ihres Erfolgs bodenständig geblieben.", group="Persönlichkeit")
V("hinkriegen", "Verb, trennbar (ugs.)", "to manage, to pull off", "das haben sie echt ganz gut hingekriegt", "Keine Sorge, das kriegen wir hin!", group="Alltag", forms="kriegt hin – hat hingekriegt", note="= schaffen")
V("angeben", "Verb, trennbar", "to show off, to brag", "damit geben sie aber auch schrecklich an", "Er gibt immer mit seinem Auto an.", group="Persönlichkeit", forms="gibt an – hat angegeben", note="der Angeber = show-off; angeben mit + Dat.")
V("Kreisverkehr", "Nomen", "roundabout", "der ganze Kreisverkehr", "Am Kreisverkehr die zweite Ausfahrt nehmen.", article="der", plural="die Kreisverkehre", group="Verkehr")
V("abbiegen", "Verb, trennbar", "to turn (left/right)", "dass man nicht links abbiegen kann", "Biegen Sie an der Ampel rechts ab.", group="Verkehr", forms="biegt ab – ist abgebogen")
V("unfassbar", "Adj./Adv.", "unbelievable, incredibly", "Deren Sprache finde ich unfassbar anstrengend.", "Das ist unfassbar teuer!", group="Meinung")
V("zugebaut", "Adj./Partizip", "built-up, cramped", "Die Innenstadt finde ich sehr zugebaut", "Das Ufer ist leider total zugebaut.", level="extra", group="Stadt")
V("Spur", "Nomen", "lane; trace", "das waren teilweise vier Spuren voll", "Auf der linken Spur ist Stau.", article="die", plural="die Spuren", group="Verkehr", note="Spuren hinterlassen = leave traces (chapter 23)")
V("herb", "Adj.", "bitter, dry (taste)", "Unser Bier ist sehr herb und das Kölner süßlich.", "Ich mag herben Wein.", level="extra", group="Essen", note="süßlich = slightly sweet")
V("verwurzelt", "Adj./Partizip", "rooted", "Die Kölner sind verwurzelt", "Sie ist in ihrer Heimat tief verwurzelt.", level="extra", group="Herkunft")
V("arrogant", "Adj.", "arrogant", "Die Düsseldorfer sind arrogant.", "Er wirkt arrogant, ist aber eigentlich schüchtern.", group="Persönlichkeit")
V("locker", "Adj.", "relaxed, easy-going", "Köln gibt sich lockerer, offener.", "Unser Chef ist ganz locker.", group="Persönlichkeit")
V("spießig", "Adj.", "conventional, petty-bourgeois, square", "und in Düsseldorf sehr spießig", "Meine Nachbarn sind ein bisschen spießig.", group="Persönlichkeit", note="der Spießer")
V("lebenswert", "Adj.", "worth living in, liveable", "Und welche Stadt ist lebenswerter?", "Wien gilt als eine der lebenswertesten Städte der Welt.", group="Stadt")
V("je nachdem", "Konj./Ausdruck", "depending on", "je nachdem, was man möchte", "Wir fahren mit dem Rad oder dem Bus, je nachdem, wie das Wetter ist.", level="expression", group="Meinung")
V("Wandel", "Nomen", "change", "weil Düsseldorf sich in so einem Wandel befindet", "Die Stadt ist im Wandel.", article="der", plural="(kein Plural)", group="Stadt", note="sich wandeln; der Klimawandel")
V("Scherz", "Nomen", "joke", "ist einfach nur ein laufender Scherz", "Das war doch nur ein Scherz!", article="der", plural="die Scherze", group="Kommunikation", note="= der Witz; ein laufender Scherz = a running joke")
c.grammar_new("komparativ_attributiv", "Komparativ vor dem Nomen: die jüngeren Menschen, eine schönere Stadt", "Comparatives before nouns – with adjective endings",
 "A comparative used before a noun gets the normal adjective ending on top of -er: jung → jünger → die jüngeren Menschen, eine schönere Stadt, bodenständigere Menschen. Without an article, it takes the strong ending (bodenständigere Menschen). After the noun or with sein, no ending: Köln ist cooler. Irregular: gut – besser – der bessere Ort; viel – mehr (no ending: mehr jüngere Menschen).",
 {"head": ["", "Komparativ", "vor dem Nomen"], "rows": [["jung", "jünger", "viel mehr jüngere Menschen"], ["schön", "schöner", "eine schönere Stadt"], ["bodenständig", "bodenständiger", "bodenständigere Menschen"], ["lebenswert", "lebenswerter", "die lebenswertere Stadt"], ["gut", "besser", "das bessere Bier"]]},
 ["Köln ist cooler, und es gibt viel mehr jüngere Menschen in Köln.", "Bodenständigere Menschen.", "Und welche Stadt ist lebenswerter?"],
 ["Düsseldorf hat die schönere Promenade.", "Ich suche eine günstigere Wohnung.", "Köln ist die größere Stadt."],
 "Don't forget the ending: eine schönere Stadt (not *eine schöner Stadt*). And: mehr never changes – mehr Menschen, mehr Geld.",
 [{"q": "Köln ist die größ___ Stadt. (groß)", "a": "größere"}, {"q": "Ich suche eine billig___ Wohnung.", "a": "billigere"}, {"q": "Das Kölsch ist das bess___ Bier! (gut)", "a": "bessere"}])
c.grammar_new("obwohl_trotzdem", "Gegensätze: obwohl, trotzdem, aber", "Concession: obwohl (although) and trotzdem (nevertheless)",
 "obwohl introduces a subordinate clause (verb at the end) with an unexpected contrast: Obwohl ich kein Bier trinke, schmeckt mir das Kölner Bier besser. trotzdem is an adverb in the main clause (verb in position 2 right after it): Ich trinke kein Bier. Trotzdem schmeckt mir das Kölner Bier besser. aber connects two main clauses without changing the word order.",
 {"head": ["Konnektor", "Wortstellung", "Beispiel"], "rows": [["obwohl", "Nebensatz – Verb am Ende", "Obwohl ich Düsseldorfer bin, liebe ich Köln."], ["trotzdem", "Hauptsatz – Verb direkt danach", "Ich bin Düsseldorfer. Trotzdem liebe ich Köln."], ["aber", "Hauptsatz – normale Stellung", "Ich bin Düsseldorfer, aber ich liebe Köln."]]},
 ["Obwohl ich kein Bier trinke: Das Kölner Bier schmeckt mir besser.", "Ja, ich finde Köln auch gut, aber Düsseldorf ist viel, viel schöner.", "Wir kommen aus Düsseldorf."],
 ["Obwohl es regnet, gehen wir spazieren.", "Es regnet. Trotzdem gehen wir spazieren.", "Er wohnt in Düsseldorf, aber er arbeitet in Köln."],
 "If the obwohl-clause comes first, the main clause starts with the verb: Obwohl ich müde bin, gehe ich aus. Don't mix: *Obwohl ich müde bin, trotzdem gehe ich aus* is wrong.",
 [{"q": "___ er aus Köln kommt, mag er Alt.", "a": "Obwohl"}, {"q": "Es ist teuer. ___ wohne ich gern hier.", "a": "Trotzdem"}, {"q": "Obwohl es spät ist, ___ wir noch ein Kölsch. (trinken)", "a": "trinken"}])
c.grammar_lib("konj2", ["Aber ansonsten sind sie sich ähnlicher, als sie sich das gerne wünschen würden.", "Ich würde auch gerne nach Köln ziehen, wenn ich ehrlich bin."],
 new=["Wenn ich wählen müsste, würde ich in Köln wohnen.", "Ich würde gerne am Rhein wohnen.", "Sie sind netter, als man denken würde."],
 note="würde + Infinitiv for wishes (Ich würde gerne …) and in comparisons with als (… als sie sich wünschen würden).", title_en="Review: würde gerne – wishes and hypotheses")
t = c.t
c.write(
 title_de="Köln oder Düsseldorf?", title_en="A famous rivalry on the Rhine",
 hook="Cologne and Düsseldorf, just 40 km apart on the Rhine, are said to hate each other. Easy German asks people in both cities: dirty or charming? Stiff or relaxed? Kölsch or Alt? The answers are full of jokes – and two 'traitors' from Düsseldorf who love Cologne.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann meine Meinung über eine Stadt sagen.", "en": "I can give my opinion about a city."},
  {"de": "Ich kann zwei Städte und ihre Menschen vergleichen.", "en": "I can compare two cities and their people."},
  {"de": "Ich kann den Komparativ vor dem Nomen benutzen.", "en": "I can use comparatives before nouns."},
  {"de": "Ich kann Gegensätze mit obwohl und trotzdem ausdrücken.", "en": "I can express contrasts with obwohl and trotzdem."},
  {"de": "Ich kenne Adjektive, um Menschen zu beschreiben.", "en": "I know adjectives to describe people."}],
 toc={"kommunikation": ["Meinungen über Städte", "Vor- und Nachteile", "Klischees diskutieren"], "wortschatz": ["Persönlichkeit", "Stadt und Verkehr", "Meinung"], "grammatik": ["Komparativ vor dem Nomen", "obwohl / trotzdem / aber", "würde gerne"], "aussprache": ["Kölsch und Alt – zwei Biere, zwei Städte"], "landeskunde": "Köln und Düsseldorf – eine Rivalität am Rhein", "film": "Do Köln and Düsseldorf Really Hate Each Other?"},
 meet_episode={"intro": "Easy German visits Cologne and Düsseldorf and asks people what they think about the other city, what they like and dislike, what the cultural differences are and which city is more liveable. At the end, Janusch sums up what he learned about this famous rivalry.",
  "speakers": ["Janusch"], "format": "Street interviews in two cities; lots of humour and clichés.",
  "before_watch": ["Are there two rival cities in your country?", "Which adjectives describe people from your city?", "What makes a city 'liveable' for you?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "In which German state are both cities?", "options": ["North Rhine-Westphalia", "Bavaria", "Hesse"], "answer": 0},
   {"q": "Which typical beer belongs to Düsseldorf?", "options": ["Alt", "Kölsch", "Weißbier"], "answer": 0},
   {"q": "What is Janusch's conclusion?", "options": ["The rivalry is just a running joke.", "They really hate each other.", "Düsseldorf is better."], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 2 not like Cologne?", "options": ["Her son-in-law is from Cologne.", "It is too dirty.", "It is too big."], "answer": 0, "t": t("Schwiegersohn")},
   {"q": "What does Person 17 like about Cologne?", "options": ["The cathedral and the chocolate factory", "The airport", "The prices"], "answer": 0, "t": t("Schokoladenfabrik")},
   {"q": "What do the 'Ringe' in Cologne offer?", "options": ["Bars, restaurants and clubs", "Shops for jewellery", "Parks"], "answer": 0, "t": t("Partymeile")},
   {"q": "What is the problem with Düsseldorf's station, according to Person 34?", "options": ["It is far from the city centre.", "It is too small.", "It is always closed."], "answer": 0, "t": t("so weit weg von der Innenstadt")},
   {"q": "Which city is better for students, according to Person 53?", "options": ["Cologne", "Düsseldorf", "Neither"], "answer": 0, "t": t("als Student ist Köln spannender")}]}},
 vocab_map={"title": "Köln gegen Düsseldorf", "groups": [
   {"label": "Menschen beschreiben", "items": ["unsympathisch", "steif", "streng", "gut gelaunt", "bodenständig", "arrogant", "locker", "spießig", "verwurzelt"]},
   {"label": "Die Stadt", "items": ["gepflegt", "unübersichtlich", "zugebaut", "lebenswert", "der Wandel", "der Kreisverkehr", "abbiegen", "die Spur"]},
   {"label": "Meinung", "items": ["halten von", "unfassbar", "je nachdem", "hinkriegen", "angeben", "der Scherz", "sprachlos"]},
   {"label": "Beziehungen", "items": ["verfeindet", "übereinander", "der Schwiegersohn", "herb"]}]},
 pronunciation={"focus": "Kölsch und Alt – Bier und Dialekt", "explanation": "Both cities have their own dialect and their own beer. In Cologne you drink Kölsch (light, top-fermented, in 0.2-litre 'Stangen'); in Düsseldorf you drink Alt (dark, more bitter, 'herb'). The dialects are similar: dat (das), wat (was), jot (gut). Locals speak Kölsch or Düsseldorfer Platt.",
  "items": [{"de": "ein Kölsch, bitte", "note": "KÖLSCH – ö like in schön"}, {"de": "ein Alt", "note": "short a"}, {"de": "Düsseldorfer Platt", "note": "Platt = Dialekt"}, {"de": "Wat is dat?", "note": "= Was ist das?"}],
  "task": "Bestellen Sie im Brauhaus: „Ein Kölsch, bitte!“ – und in Düsseldorf: „Ein Alt, bitte!“"},
 real_life=[{"title": "Im Büro", "context": "Ein Kölner und eine Düsseldorferin arbeiten zusammen. / Colleagues from both cities.", "lines": [
   {"speaker": "Tim", "text": "Kommst du am Samstag mit nach Köln? Da ist ein tolles Konzert."}, {"speaker": "Lea", "text": "Nach Köln? Obwohl ich Düsseldorferin bin … na gut, ich komme mit."},
   {"speaker": "Tim", "text": "Siehst du! Köln hat einfach die besseren Partys."}, {"speaker": "Lea", "text": "Aber Düsseldorf hat die schönere Promenade. Und das bessere Bier!"}]},
  {"title": "Umzug", "context": "Zwei Freunde sprechen über einen Umzug. / Two friends talk about moving.", "lines": [
   {"speaker": "Max", "text": "Ich habe einen Job in Düsseldorf. Was hältst du von der Stadt?"}, {"speaker": "Ida", "text": "Sie ist gepflegter und ruhiger als Köln, aber die Mieten sind höher."},
   {"speaker": "Max", "text": "Trotzdem würde ich gern dort wohnen. Es ist so grün."}, {"speaker": "Ida", "text": "Dann mach es! Und am Wochenende kommst du nach Köln."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Menschen beschreiben", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["locker", "relaxed"], ["spießig", "square, conventional"], ["steif", "stiff"], ["bodenständig", "down-to-earth"], ["gepflegt", "well-kept"], ["angeben", "to show off"], ["der Scherz", "joke"], ["lebenswert", "liveable"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was sagen die Leute?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was ist an der Kölner Kirche besonders, laut Person 5?", "options": ["Der Kirchturm hat keine Uhr.", "Sie ist sehr klein.", "Sie ist neu."], "answer": 0, "explain": "„… wo der Kirchturm keine Uhr hat.“", "t": t("keine Uhr")},
   {"q": "Was finden Kölner an Düsseldorf schlecht, laut Person 12?", "options": ["reiche Rentner", "zu viele Studenten", "zu viel Karneval"], "answer": 0, "explain": "„Reiche Rentner.“", "t": t("Reiche Rentner.")},
   {"q": "Was gefällt Person 26 in Köln nicht?", "options": ["der Kreisverkehr", "die Museen", "das Bier"], "answer": 0, "explain": "„… der ganze Kreisverkehr …“", "t": t("Kreisverkehr")},
   {"q": "Wie schmeckt Kölsch laut Person 37?", "options": ["wie Wasser", "sehr herb", "süß wie Saft"], "answer": 0, "explain": "„Kölsch schmeckt wie Wasser.“", "t": t("wie Wasser")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 9 und 10 kommen aus Köln.", "answer": False, "explain": "Sie kommen aus Düsseldorf.", "t": t("Wir kommen aus Düsseldorf.")},
   {"q": "Person 25 findet die Uferpromenade in Düsseldorf gut.", "answer": True, "explain": "„… das haben sie echt ganz gut hingekriegt.“", "t": t("hingekriegt")},
   {"q": "Person 38 trinkt viel Bier.", "answer": False, "explain": "„Obwohl ich kein Bier trinke …“", "t": t("Obwohl ich kein Bier trinke")},
   {"q": "In Düsseldorf muss man laut Person 52 mehr bezahlen.", "answer": True, "explain": "„… mehr bezahlen, für alles.“", "t": t("mehr bezahlen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Komparativ vor dem Nomen", "instruction_de": "Ergänzen Sie den Komparativ mit Endung.", "instruction_en": "Fill in the comparative with ending.", "items": [
   {"q": "Köln hat viel mehr ___ Menschen. (jung)", "answers": ["jüngere"], "explain": "jünger + e."},
   {"q": "Düsseldorf ist die ___ Stadt. (klein)", "answers": ["kleinere"], "explain": "die kleinere."},
   {"q": "Ich suche eine ___ Wohnung. (groß)", "answers": ["größere"], "explain": "eine größere."},
   {"q": "Das ist das ___ Bier! (gut)", "answers": ["bessere"], "explain": "gut → besser → das bessere."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "obwohl oder trotzdem?", "instruction_de": "Ergänzen Sie obwohl oder trotzdem.", "instruction_en": "Fill in obwohl or trotzdem.", "items": [
   {"q": "___ ich aus Düsseldorf komme, liebe ich Köln.", "answers": ["Obwohl"], "explain": "Nebensatz → obwohl."},
   {"q": "Köln ist dreckig. ___ wohne ich gern dort.", "answers": ["Trotzdem"], "explain": "Hauptsatz → trotzdem."},
   {"q": "Er mag Kölsch, ___ er Düsseldorfer ist.", "answers": ["obwohl"], "explain": "Verb am Ende → obwohl."},
   {"q": "Die Mieten sind hoch. Sie ziehen ___ nach Düsseldorf.", "answers": ["trotzdem"], "explain": "Adverb im Mittelfeld."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "würde gerne", "instruction_de": "Ergänzen Sie würde, würdest oder würden.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich ___ gerne nach Köln ziehen.", "answers": ["würde"], "explain": "ich würde."},
   {"q": "___ du lieber in Köln oder in Düsseldorf wohnen?", "answers": ["Würdest"], "explain": "du würdest."},
   {"q": "Sie sind sich ähnlicher, als sie sich das wünschen ___.", "answers": ["würden"], "explain": "sie (Pl.) würden."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["schmeckt", "Obwohl ich kein Bier trinke,", "mir", "Kölsch."], "answer": "Obwohl ich kein Bier trinke, schmeckt mir Kölsch.", "alt": []},
   {"words": ["halten", "Was", "von Köln?", "Sie"], "answer": "Was halten Sie von Köln?", "alt": []},
   {"words": ["die schönere", "Düsseldorf", "Promenade.", "hat"], "answer": "Düsseldorf hat die schönere Promenade.", "alt": []},
   {"words": ["gerne", "Ich", "nach Köln ziehen.", "würde"], "answer": "Ich würde gerne nach Köln ziehen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Köln ist nicht meins.“", "options": ["Ich mag Köln nicht so.", "Köln gehört mir nicht.", "Ich wohne nicht in Köln."], "answer": 0, "explain": "nicht meins = gefällt mir nicht.", "t": t("nicht meins")},
   {"q": "„Damit geben sie schrecklich an.“", "options": ["Sie sind sehr stolz und zeigen es.", "Sie geben viel Geld.", "Sie sagen nichts."], "answer": 0, "explain": "angeben = prahlen.", "t": t("schrecklich an")},
   {"q": "„ein bisschen Schickimicki“", "options": ["etwas zu fein und modisch", "etwas schmutzig", "etwas langweilig"], "answer": 0, "explain": "Schickimicki = übertrieben schick.", "t": t("Schickimicki")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Zwei Städte", "instruction_de": "Schreiben Sie 80–100 Wörter: Vergleichen Sie zwei Städte, die Sie kennen. Benutzen Sie zwei Komparative vor dem Nomen, obwohl oder trotzdem und „Ich würde gerne …“.", "instruction_en": "Write 80–100 words comparing two cities.",
   "items": [{"q": "Stadt A – Stadt B – Menschen – Vor- und Nachteile – Ihre Wahl"}],
   "model": "Ich kenne München und Berlin ziemlich gut. München ist die sauberere und gepflegtere Stadt, und die Menschen sind etwas bodenständiger. Berlin hat dagegen die buntere Kulturszene und viel mehr jüngere Menschen. Obwohl München sehr schön ist, finde ich es ein bisschen spießig, und die Mieten sind unfassbar hoch. Berlin ist chaotischer und manchmal dreckig. Trotzdem fühle ich mich dort wohler, weil die Leute lockerer sind. Je nachdem, wie alt man ist, ist die eine oder andere Stadt lebenswerter. Im Moment würde ich gerne in Berlin wohnen."}],
 speaking_mission={"goal": "Diskutieren Sie: Welche Stadt ist lebenswerter? / Discuss: which city is more liveable?",
  "prep": ["Wählen Sie zwei Städte (in Ihrem Land oder in Deutschland).", "Sammeln Sie Argumente: Menschen, Preise, Kultur, Verkehr.", "Jede Person verteidigt eine Stadt."],
  "starters": ["Was hältst du von …?", "… ist die schönere / lebenswertere Stadt, weil …", "Obwohl …, finde ich …", "Trotzdem würde ich lieber …", "Je nachdem, was man möchte …"],
  "checklist": ["I used comparatives before nouns.", "I used obwohl or trotzdem.", "I described people with adjectives.", "I reacted to my partner's arguments."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Welches Bier trinkt man in Düsseldorf?", "a": "Alt"}, {"q": "Komparativ vor Nomen: eine schön___ Stadt", "a": "schönere"}, {"q": "___ es regnet, gehen wir raus.", "a": "Obwohl"},
   {"q": "Gegenteil von „sympathisch“?", "a": "unsympathisch"}, {"q": "Was bedeutet „spießig“?", "a": "sehr konventionell, kleinbürgerlich"}, {"q": "Was halten Sie ___ Köln?", "a": "von"}, {"q": "Wie weit liegen Köln und Düsseldorf auseinander?", "a": "ca. 40 Kilometer"}],
  "can_do": ["I can give my opinion about cities and their people.", "I can use comparatives before nouns.", "I can express contrasts with obwohl and trotzdem.", "I can discuss clichés about cities."]},
 sprachmemo={"prompts": ["Gibt es in Ihrem Land zwei rivalisierende Städte? Erzählen Sie.", "Was halten Sie von Ihrer Nachbarstadt?", "Welche Stadt ist für Sie lebenswerter und warum?", "Würden Sie lieber in Köln oder in Düsseldorf wohnen?"]},
 culture_note={"title": "Köln und Düsseldorf – eine Rivalität am Rhein", "text": "Cologne (about 1.1 million inhabitants) and Düsseldorf (about 620,000) are only 40 km apart, but their rivalry is legendary. Düsseldorf has been the capital of North Rhine-Westphalia since 1946 – something many Cologne people still find unfair, since Cologne is bigger and older. The rivalry shows in beer (Kölsch vs. Alt), in carnival (both claim to celebrate best), in football and in countless jokes: in Düsseldorf you never order a 'Kölsch', and in Cologne nobody says 'Düsseldorf' – they say 'the forbidden city'. Most people agree, however, that it is a friendly, joking rivalry."})
