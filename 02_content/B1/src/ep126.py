"""ep126 – What's Your Guilty Pleasure? | Easy German 370"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(126, "HOmVMBJrl48", "What's Your Guilty Pleasure? | Easy German 370", 569, ads=[(545, 569, "Membership plug")])
H, P = "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "Auf Englisch gibt es diesen Begriff „guilty pleasure“, und tatsächlich hat Easy English letztens eine Episode zu diesem Thema gemacht. Ich weiß gar nicht, wie man „guilty pleasure“ am besten auf Deutsch sagt, wahrscheinlich so ein kleines Laster oder eine schlechte Angewohnheit. Jedenfalls werde ich die Leute heute mal fragen, was sie für ein Guilty Pleasure haben, für eine schlechte Angewohnheit, und dann schauen wir mal, was dabei rauskommt. Los geht's!", unc("Presenter identified from the video")),
 (H, "So, das war überhaupt nicht geplant, aber ganz zufällig läuft gerade hier, als wir diese schöne Anmoderation aufgenommen haben, eine Bekannte über die Brücke. Heute wollen wir die Leute fragen, was sie für ein Laster haben oder für eine schlechte Angewohnheit.", unc("Partly unclear")),
 (P(1), "Ja, das ist ein gutes Thema, tatsächlich. Also, ich würde bei mir spontan sagen, dass ich jemand bin, der gerne im Bett liegt und auch manchmal ein bisschen zu lange im Bett liegt, weil ich die Decke dann immer so kuschelig finde. Das Kissen ist so weich, und eigentlich müsste ich wahrscheinlich aufstehen und meinen Tagesplan beginnen, aber das schaffe ich nicht immer.", unc("Partly unclear")),
 (H, "Haben Sie irgendeine Angewohnheit, bei der Sie sich dann immer so ein bisschen schuldig fühlen, oder so ein kleines Laster, so ein tägliches Laster?"),
 (P(2), "Oh ja, die gibt es: bei Videos auf YouTube. Man klickt sich durch.", unc("Partly unclear")), (H, "Genau. Und wieso ist das ein Laster, und wieso machst du das gerne?"), (P(2), "So dummer Humor, irgendwie. Aber es ist entspannt.", unc("Partly unclear")),
 (H, "Und warum hast du das Gefühl, dass das eine schlechte Angewohnheit ist?", unc("Question to Person 1")),
 (P(1), "Na ja, es kommt darauf an. Aber ich denke, dass man ja sehr viele Pläne häufig hat und sich die auch selber so setzt, weil man sagt, man möchte gerne was erreichen im Leben, oder man möchte irgendwie gerne vielleicht auch mithalten, weil man immer so hört, dass andere so produktiv sind. Und dann fühle ich mich manchmal nicht gut damit und denke mir: Warum bin ich jetzt eine, die so gern im Bett liegt und faul ist?", unc("Partly unclear")),
 (P(3), "Morgens ganz pünktlich aufstehen, um mich tatsächlich hinzusetzen und zu meditieren. Und das schaffe ich nicht immer. Großteils schon, aber manchmal eben nicht. Dieser innere Schweinehund, der dann wieder sagt: Ach komm, dreh dich noch einmal um!", unc("Partly unclear")),
 (P(4), "Kaffee. Ja, eindeutig Kaffee."), (H, "Und wieso ist das eine schlechte Angewohnheit? Ist doch eigentlich auch gesund."),
 (P(4), "Aber ich weiß, dass Kaffee mir eigentlich gar nicht guttut. Dann werde ich viel zu hibbelig und unruhig, und eigentlich wäre es besser für mich, wenn ich keinen Kaffee trinken würde. Aber ich weiß, es schmeckt einfach so lecker.", unc("Partly unclear")),
 (H, "Hast du irgendein kleines Laster oder irgendeine Angewohnheit, die du oft machst, wo du aber eigentlich sagst: Oh, ich sollte das lieber nicht machen?"),
 (P(5), "Ich gebe zu viel Geld aus.", unc("Partly unclear")), (H, "Das heißt, das Geld rinnt dir so durch die Finger, und du weißt gar nicht, wo es bleibt?"), (P(5), "Ganz genau."),
 (H, "Darf ich dir vielleicht eine App empfehlen, um seine Ausgaben zu checken?", unc("Partly unclear")), (P(5), "Genau darauf habe ich gewartet."),
 (P(6), "Ja, wahrscheinlich irgendwie shoppen gehen, zu viel shoppen gehen, obwohl man es nicht nötig hätte. Das passiert, glaube ich, ziemlich oft.", unc("Partly unclear")),
 (H, "Okay. Also man redet ja nicht über Geld, aber wie viel Geld gibst du dann im Monat für Klamotten aus, so im Schnitt?"), (P(6), "Tatsächlich weiß ich das nicht. Auch gut so. Das könnte ich noch runterschrauben, dann wäre ich zufrieden.", unc("Partly unclear")),
 (P(7), "Oder auch, wenn man in den Urlaub fährt und doch das Flugzeug nimmt. Das ist ja vielleicht auch ein großes Laster. Wo ich aber persönlich schon darauf achte, Bahn zu fahren, wenn es irgendwie geht. Aber übers Meer fahren ist natürlich sehr aufwendig. Also ich glaube, bei mir ist es, was mir spontan als Erstes einfällt, viel mit Umwelt verbunden.", unc("Partly unclear")),
 (H, "Der zweite Zufall des Tages, auch nicht abgesprochen: Steffi! Hier sind viele bekannte Gesichter im Mauerpark. Steffi, wir reden heute über Guilty Pleasures, so kleine Laster, Dinge, die man später bereut. Hast du da etwas?", unc("Partly unclear")),
 (P(8), "Kleine Laster … Die Klassiker sind Süßigkeiten, zu viel Geld ausgeben. Ich knacke immer mit den Fingern.", unc("A drug reference is omitted; partly unclear")), (H, "Wie geht das? Kannst du das noch mal zeigen?"),
 (P(8), "Nervosität. Sobald ich nervös werde. Und statt etwas zu machen, was ich machen wollte, mache ich was anderes.", unc("Partly unclear")), (H, "Hast du ein Beispiel?"),
 (P(8), "Heute wollte ich zum Beispiel rausgehen und habe stattdessen den Abfluss von der Spüle gereinigt. Also klassische Prokrastination.", unc("ASR: 'unseren abschluss'")),
 (P(9), "Das wäre auf jeden Fall, dass ich ein Pokémon-Fan bin. Ich habe gerne alle Spiele gespielt und kaufe sie mir auch immer noch, wenn sie herauskommen. Aber das ist jetzt gerade keine schlechte Angewohnheit, weil ich Pokémon ja liebe.", unc("Partly unclear")),
 (P(9), "Aber tatsächlich liebe ich es einfach so, Süßigkeiten zu essen. Es fällt mir schwer, davon Abstand zu nehmen.", unc("Partly unclear")), (H, "Was denn am liebsten für Süßigkeiten?"), (P(9), "Kinder Bueno.", unc("Partly unclear")),
 (P(10), "Tatsächlich wollte ich mal aufhören, Süßigkeiten zu essen, und jetzt habe ich wieder angefangen.", unc("Partly unclear")),
 (P(11), "Also da muss ich jetzt sagen: Das ist nicht mein Ding. Das ist doch doof, wenn man sich dann nachher darüber ärgert. Ich habe doch ganz viele Sachen, die ich gerne mache, und dann freue ich mich darüber.", unc("Partly unclear")), (H, "Sag mal ein Beispiel."),
 (P(11), "Keine Ahnung, wenn man ein halbes Kilo Eis isst, weil man gerade Bock drauf hat. Das ist jetzt nichts, wofür ich mich schäme. Ich freue mich, dass ich ein halbes Kilo Eis gegessen habe.", unc("Partly unclear")),
 (H, "Okay. Das eine ist ein Zuckerlaster mit der Schokolade, das andere ist das Rauchen, was natürlich auch ein Laster ist. Genießt du das Rauchen dann trotzdem noch, oder ist es nur noch Schuldgefühl?"),
 (P(12), "Mittlerweile ist das kein Schuldgefühl mehr. Also ich glaube, wenn ich Lust habe, eine Zigarette zu rauchen, ja, aber nicht ultra regelmäßig. Bei einem schönen Glas Wein zum Beispiel.", unc("Partly unclear")),
 (H, "Was ist denn deine Lieblingseissorte?"), (P(11), "Weiße Schokolade, Vanille, hauptsächlich."),
 (P(13), "Ich liebe Käse. Ich esse einfach zu viel Käse manchmal, und dann sage ich mir: Das hätte ich wirklich nicht machen sollen."),
 (H, "Das ist jetzt nicht so exciting, aber mein persönliches Guilty Pleasure ist Lakritz. Kennt ihr das? Das ist so eine schwarze Süßigkeit, gibt es in salzig und in süß, ist sehr beliebt in Deutschland und in Skandinavien, glaube ich. In vielen anderen Ländern kennt man das, glaube ich, gar nicht so. Aber müsst ihr mal probieren. Ich esse davon zu viel."),
 (H, "Und jetzt interessiert mich natürlich: Was ist euer Guilty Pleasure, euer kleines Alltagslaster? Schreibt uns einen Kommentar. Vielen Dank, bis zum nächsten Mal!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin (incl. Mauerpark); captions partly garbled. Unclear passages reconstructed where the meaning is clear, otherwise omitted.", "medium"),
          (83, "bei videos auf youtube klickst du dich dich", "bei Videos auf YouTube. Man klickt sich durch.", "ASR", "low"), (149, "ach komm du dich noch einmal um", "Ach komm, dreh dich noch einmal um!", "ASR", "medium"),
          (157, "kaufe mir eigentlich", "Kaffee mir eigentlich", "ASR", "high"), (186, "es gibt so viel geld aus schlecht wofür gibt zu viel geld dass", "Ich gebe zu viel Geld aus.", "ASR", "low"),
          (203, "um seine ausgaben zu decken", "um seine Ausgaben zu checken", "ASR", "low"), (240, "großes flasche", "großes Laster", "ASR", "low"),
          (326, "kiffen", "(omitted)", "Drug reference omitted (content policy)", "high"), (326, "knüpfen … finger kriegen … fingerschnipsen", "Ich knacke immer mit den Fingern.", "ASR; low confidence", "low"),
          (362, "unseren abschluss von der spüle bereinigt", "den Abfluss von der Spüle gereinigt", "ASR", "medium"), (370, "bei uns im freundeskreis guilty pleasure … ein teaser zu dem bild passt", "(omitted)", "Unclear", "low"),
          (419, "du darfst alles ist ja unser projekt", "(omitted)", "Unclear", "low"), (491, "war noch mal zu pannen", "(omitted)", "Unclear", "low"), (506, "was ist denn dein lieblings käse ist", "(omitted)", "Unclear", "low")]:
    c.log(*a)
vocab(c, """
Laster | Nomen | vice, bad habit | wahrscheinlich so ein kleines Laster oder eine schlechte Angewohnheit | Rauchen ist ein teures Laster. | a=das | p=die Laster | g=Gewohnheiten
Angewohnheit | Nomen | habit | eine schlechte Angewohnheit | Ich habe die Angewohnheit, zu spät zu kommen. | a=die | p=die Angewohnheiten | g=Gewohnheiten | n=sich etwas angewöhnen
kuschelig | Adj. | cosy, snug | weil ich die Decke dann immer so kuschelig finde | Das Sofa ist sehr kuschelig. | g=Alltag
Kissen | Nomen | pillow, cushion | Das Kissen ist so weich | Ich brauche ein zweites Kissen. | a=das | p=die Kissen | g=Alltag
sich schuldig fühlen | Ausdruck | to feel guilty | bei der Sie sich dann immer so ein bisschen schuldig fühlen | Ich fühle mich schuldig, wenn ich nicht trainiere. | l=expression | g=Gefühle | n=die Schuld, das Schuldgefühl
entspannt | Adj. | relaxed, relaxing | Aber es ist entspannt. | Der Abend war sehr entspannt. | g=Gefühle
erreichen | Verb | to achieve, to reach | man möchte gerne was erreichen im Leben | Sie hat viel erreicht. | g=Ziele | f=erreicht – hat erreicht
mithalten | Verb, trennbar | to keep up | man möchte irgendwie gerne vielleicht auch mithalten | Beim Laufen kann ich nicht mithalten. | g=Ziele | f=hält mit – hat mitgehalten
produktiv | Adj. | productive | weil man immer so hört, dass andere so produktiv sind | Morgens bin ich am produktivsten. | g=Arbeit
faul | Adj. | lazy | die so gern im Bett liegt und faul ist | Am Sonntag bin ich gern faul. | g=Charakter
der innere Schweinehund | Ausdruck | one's weaker self | Dieser innere Schweinehund | Ich muss meinen inneren Schweinehund überwinden. | l=expression | g=Gewohnheiten
guttun | Verb, trennbar + Dat. | to be good for | dass Kaffee mir eigentlich gar nicht guttut | Ein Spaziergang tut dir gut. | g=Gesundheit | f=tut gut – hat gutgetan
unruhig | Adj. | restless | Dann werde ich viel zu hibbelig und unruhig | Vor Prüfungen bin ich unruhig. | g=Gefühle | n=hibbelig (ugs.) = nervös, zappelig
Geld ausgeben | Ausdruck | to spend money | Ich gebe zu viel Geld aus. | Wie viel Geld gibst du für Essen aus? | l=expression | g=Geld
Ausgaben | Nomen, Plural | expenses | um seine Ausgaben zu checken | Ich schreibe alle Ausgaben auf. | a=die | p=die Ausgaben | g=Geld | n=Gegenteil: die Einnahmen
nötig | Adj. | necessary | obwohl man es nicht nötig hätte | Das ist wirklich nicht nötig. | g=Bewertung
im Schnitt | Ausdruck | on average | wie viel Geld gibst du dann im Monat für Klamotten aus, so im Schnitt? | Im Schnitt schlafe ich sieben Stunden. | l=expression | g=Geld
runterschrauben | Verb, trennbar, ugs. | to cut down, to reduce | Das könnte ich noch runterschrauben | Ich muss meinen Kaffeekonsum runterschrauben. | l=extra | g=Gewohnheiten | f=schraubt runter – hat runtergeschraubt
achten auf | Verb + Akk. | to pay attention to | darauf achte, Bahn zu fahren | Ich achte auf meine Gesundheit. | g=Umwelt | f=achtet – hat geachtet
Zufall | Nomen | coincidence | Der zweite Zufall des Tages | Was für ein Zufall! | a=der | p=die Zufälle | g=Alltag | n=zufällig
bereuen | Verb | to regret | Dinge, die man später bereut | Ich bereue nichts. | g=Gefühle | f=bereut – hat bereut
Süßigkeiten | Nomen, Plural | sweets | Die Klassiker sind Süßigkeiten | Kinder lieben Süßigkeiten. | a=die | p=die Süßigkeiten | g=Essen
Nervosität | Nomen | nervousness | Nervosität. Sobald ich nervös werde. | Vor dem Auftritt spüre ich Nervosität. | a=die | p=(kein Plural) | g=Gefühle | n=nervös
Prokrastination | Nomen | procrastination | Also klassische Prokrastination. | Prokrastination ist mein größtes Problem. | a=die | p=(kein Plural) | l=extra | g=Gewohnheiten
Abstand nehmen von | Ausdruck | to refrain from, to distance oneself | Es fällt mir schwer, davon Abstand zu nehmen. | Ich nehme Abstand von diesem Plan. | l=expression | g=Gewohnheiten
aufhören | Verb, trennbar | to stop | Tatsächlich wollte ich mal aufhören, Süßigkeiten zu essen | Hör auf damit! | g=Gewohnheiten | f=hört auf – hat aufgehört
sich schämen | Verb | to be ashamed | Das ist jetzt nichts, wofür ich mich schäme. | Du musst dich nicht schämen. | g=Gefühle | f=schämt sich – hat sich geschämt
Lakritz | Nomen | liquorice | mein persönliches Guilty Pleasure ist Lakritz | Magst du salziges Lakritz? | a=das/der | p=(kein Plural) | g=Essen
""")
c.grammar_lib("inf_zu", ["Tatsächlich wollte ich mal aufhören, Süßigkeiten zu essen", "Es fällt mir schwer, davon Abstand zu nehmen.", "wenn ich Lust habe, eine Zigarette zu rauchen"],
 new=["Ich versuche, weniger Kaffee zu trinken.", "Es fällt mir schwer, früh aufzustehen.", "Ich habe aufgehört, Süßigkeiten zu essen."],
 note="aufhören, versuchen, Lust haben, es fällt mir schwer + zu-Infinitiv.", title_en="Habits with zu-infinitives: aufhören, … zu …")
c.grammar_lib("konj2_irreal_vergangenheit", ["Das hätte ich wirklich nicht machen sollen."],
 new=["Ich hätte nicht so viel Eis essen sollen.", "Ich hätte früher aufstehen sollen.", "Du hättest mehr sparen sollen."],
 note="Regret: hätte + infinitive + sollen (double infinitive) = should have done.", title_en="Regret: Das hätte ich nicht machen sollen")
c.grammar_lib("konj2", ["und eigentlich wäre es besser für mich, wenn ich keinen Kaffee trinken würde", "eigentlich müsste ich wahrscheinlich aufstehen"],
 new=["Es wäre besser, wenn ich weniger Geld ausgeben würde.", "Eigentlich müsste ich mehr Sport machen.", "Ich sollte lieber früher ins Bett gehen."],
 note="Talking about what you should do but don't: eigentlich müsste/sollte ich …, es wäre besser, wenn …", title_en="eigentlich müsste ich … / es wäre besser, wenn …")
finish(c, title_de="Kleine Laster", title_en="Guilty pleasures",
 hook="Staying in bed too long, YouTube rabbit holes, too much coffee, shopping, sweets – or a whole half kilo of ice cream without regret? Janusch asks Berliners about their 'guilty pleasures' and reveals his own: liquorice.",
 outcomes=[("Ich kann über Gewohnheiten und kleine Laster sprechen.", "I can talk about habits and small vices."), ("Ich kann ausdrücken, was ich bereue.", "I can say what I regret."), ("Ich verwende eigentlich müsste ich … und es wäre besser, wenn …", "I use 'eigentlich müsste ich' and 'es wäre besser, wenn'."), ("Ich verwende aufhören / versuchen + zu.", "I use aufhören/versuchen + zu.")],
 komm=["über Gewohnheiten sprechen", "Reue ausdrücken", "Tipps geben"],
 intro="Janusch asks people in Berlin about their guilty pleasures – small habits they enjoy but feel a bit bad about.", speakers=[("Janusch", "interviewer"), ("Passers-by", "interviewees")], fmt="Street interviews.",
 before=["What is your guilty pleasure?", "Which habit would you like to stop?", "Do you feel guilty about it?"],
 viewing=[("What is the topic?", "Small vices and bad habits", "Hobbies", "Jobs", None), ("What is Janusch's own guilty pleasure?", "Liquorice", "Coffee", "Shopping", None),
          ("How do most people feel about their habits?", "A little guilty, but they enjoy them", "Very ashamed", "Proud", None),
          ("Why does Person 1 stay in bed too long?", "The blanket and pillow are so cosy", "She is ill", "She works at night", "kuschelig"),
          ("What does coffee do to Person 4?", "She gets restless and jittery", "She sleeps better", "Nothing", "unruhig"),
          ("What did Steffi do instead of going out?", "She cleaned the sink drain", "She slept", "She went shopping", "Spüle"),
          ("What does Person 9 still buy?", "Pokémon games", "Shoes", "Books", "Pokémon"),
          ("Why doesn't Person 11 feel guilty?", "She enjoys what she does", "She never eats sweets", "She is on a diet", "nicht mein Ding")],
 tf=[("Janusch weiß genau, wie man „guilty pleasure“ auf Deutsch sagt.", False, "„Ich weiß gar nicht, wie man … sagt.“", "Ich weiß gar nicht"),
     ("Person 3 möchte morgens meditieren.", True, "„… hinzusetzen und zu meditieren.“", "meditieren"),
     ("Person 6 weiß genau, wie viel Geld sie für Klamotten ausgibt.", False, "„Tatsächlich weiß ich das nicht.“", "weiß ich das nicht"),
     ("Lakritz gibt es salzig und süß.", True, "„… gibt es in salzig und in süß …“", "salzig und in süß")],
 dialogues=[("Gute Vorsätze", "Zwei Freunde im Januar. / New Year's resolutions.", """Lena: Hast du gute Vorsätze fürs neue Jahr?
Max: Ja, ich will aufhören, so viel Geld für Klamotten auszugeben.
Lena: Und ich versuche, weniger Süßigkeiten zu essen. Aber mein innerer Schweinehund ist stark!
Max: Eigentlich müsste ich auch mehr Sport machen …
Lena: Fangen wir zusammen an? Samstag joggen?"""),
  ("Nach dem Wochenende", "Kollegen im Büro. / Colleagues on Monday.", """Ali: Wie war dein Wochenende?
Jana: Ich habe den ganzen Sonntag Serien geguckt. Das hätte ich nicht machen sollen – ich wollte eigentlich lernen.
Ali: Ach, das tut doch auch mal gut.
Jana: Stimmt. Ich fühle mich trotzdem ein bisschen schuldig.""")],
 open_task="Was ist Ihr Guilty Pleasure? Schreiben Sie einen Kommentar (60–80 Wörter): Was machen Sie gern, obwohl Sie wissen, dass es nicht ideal ist? Fühlen Sie sich schuldig? Möchten Sie damit aufhören?",
 model="Mein Guilty Pleasure sind Kochvideos auf YouTube. Eigentlich müsste ich abends lernen oder früh ins Bett gehen, aber dann klicke ich mich stundenlang durch Videos – und koche danach trotzdem nur Nudeln! Manchmal fühle ich mich ein bisschen schuldig, weil ich so viel Zeit verliere. Es wäre besser, wenn ich nur zwanzig Minuten schauen würde. Ganz aufhören möchte ich aber nicht, denn es entspannt mich total.",
 mission="Ehrlichkeitsrunde: Erzählen Sie von zwei kleinen Lastern. Die anderen fragen nach und geben Tipps.", starters=["Mein kleines Laster ist …", "Eigentlich müsste ich …", "Ich hätte gestern nicht … sollen.", "Ich versuche, … zu …", "Es wäre besser, wenn …"],
 memo=["Was ist Ihr kleines Laster?", "Was bereuen Sie manchmal?", "Wie besiegen Sie Ihren inneren Schweinehund?", "Haben Sie schon Lakritz probiert?"],
 culture=("Der innere Schweinehund", "Germans have a special animal for laziness: the 'innerer Schweinehund' (inner pig-dog), the voice that tells you to stay on the sofa instead of going jogging. People talk about 'den inneren Schweinehund überwinden' (overcoming your inner pig-dog). Another very German topic is liquorice (Lakritz): salty liquorice (Salmiak) is especially popular in northern Germany and Scandinavia, while many foreigners find it strange. And typical New Year's resolutions (gute Vorsätze) – more sport, less sugar, less phone – are broken by many people by February."),
 pron="ch", pron_items=[("die Gewohnheit", "[ç] nach i"), ("ich möchte", "[ç]"), ("auch", "[x] nach au"), ("Schuldgefühl", "kein ch – aber: das Schuldgefühl")])
