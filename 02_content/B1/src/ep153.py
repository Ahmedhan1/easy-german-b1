"""ep153 – Family Relationships in Germany | Easy German 420"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(153, "ZmojDjk_AUs", "Family Relationships in Germany | Easy German 420", 839, ads=[(319, 353, "Membership plug"), (801, 839, "Membership plug / outro")])
M, V, P = "Manuel", "Vater", "Passant/in"
c.U = [
 (M, "Viele unserer Zuhörerinnen und Zuschauerinnen sind immer sehr überrascht, wenn sie erfahren, dass wir beide Vater und Sohn sind. Papa, wie würdest du unser Verhältnis heute beschreiben?"),
 (V, "Als ein sehr glückliches, weil ich das Glück habe, dass du nach Berlin gezogen bist und in meiner Nähe wohnst und dass wir zusammen arbeiten. Und das verändert natürlich komplett unsere Situation. Wir dürfen sehr eng zusammen leben und sogar arbeiten, und es ist einfach fantastisch."),
 (M, "Ja, und das ist eine große Veränderung für uns, denn ich bin nicht mit dir aufgewachsen. Ich bin bei meiner Mama aufgewachsen, und heute arbeiten wir zusammen. Und heute wollen wir mal auf die Straße gehen, hier in Berlin, und die Menschen fragen, wie oft sie mit ihren Eltern sprechen und was für ein Verhältnis sie haben. Los geht's!"),
 (V, "Wie häufig sprichst du mit deinen Eltern?"), (P, "Jeden Tag."), (P, "Minimum zweimal am Tag.", unc("Partly unclear")), (P, "Alle zwei Tage."), (P, "Jede Woche."),
 (P, "Meine Eltern sind in Brasilien. Ich telefoniere mit meiner Mutter jeden Tag oder zumindest jeden zweiten Tag.", unc("Partly unclear")),
 (P, "Zwei- bis dreimal in der Woche."), (V, "Ist das genau durchgetaktet, oder ergibt sich das?"), (P, "Das ergibt sich, ja. Aber so etwa zweimal die Woche."), (V, "Und wie kommt dieser Rhythmus zustande?"),
 (P, "Das ist ein Bedürfnis, sich gegenseitig zu melden, und das ist dann eben nicht so regelmäßig, dass man sagt: jeden Dienstag und Freitag, sondern das ergibt sich dann einfach. Aber das Bedürfnis ist da, sich zweimal in der Woche ungefähr zu unterhalten."),
 (P, "Ich rufe meine Eltern einmal pro Woche an."),
 (P, "Da meine Eltern schon sehr alt sind und jetzt gerade nach Berlin gezogen sind, spreche ich viel öfter mit ihnen, als ich das bislang getan habe, also dreimal die Woche. Besuchen tue ich sie einmal die Woche."),
 (V, "Wie oft sprichst du mit deinen Eltern?"), (P, "Alle drei, vier Tage, so."), (V, "Und glaubst du, dass das eher viel ist oder eher wenig oder normal?"), (P, "Normal, glaube ich."),
 (P, "Mit meiner Mutter fast jeden Tag."), (V, "Wieso sprechen Sie so häufig mit Ihrer Mutter?"), (P, "Wir haben ein sehr enges Verhältnis, also wir alle in der Familie."),
 (V, "Und worüber sprecht ihr, wenn ihr mit euren Eltern sprecht?"),
 (P, "Was gerade zu Hause so los ist, was der Freundeskreis der Eltern so macht, was die Verwandtschaft macht. Also genau so was: wie es den Eltern so geht, was sie gerade so machen. Klatsch und Tratsch.", unc("Partly unclear")),
 (P, "Es geht über die Arbeit, über das Enkelkind, über meine Frau, über die nächsten Tage, über all das, was so ansteht, und natürlich über das Thema Gesundheit.", unc("Partly unclear")),
 (P, "Es lebt nur noch meine Mutter, und mit der telefoniere ich fast täglich, weil ich glaube, dass sie sich oft einsam fühlt. Und ich höre meistens so, was sie zu erzählen hat, und wenn ich erzähle, dann erzähle ich viel von der Arbeit, weil ich viel arbeite."),
 (P, "Wir sprechen über ihr neues Leben, weil sie 60 Jahre lang in der Nähe von Paderborn gewohnt haben, und nun wohnen sie plötzlich in der Großstadt. Die Großstadt fanden sie immer schrecklich, und jetzt sind sie auf einmal da. Aber ich glaube, das war die richtige Entscheidung. Insofern sprechen wir darüber, wie sie jetzt zurechtkommen.", unc("Partly unclear")),
 (P, "Meine Mutter ist dement. Da geht es eher darum, dass sie die Stimme hört, dass man erzählt, was man macht. Zwei Fragen beantworten ist sehr schwer für sie.", unc("Partly unclear")),
 (P, "Über Gott und die Welt. Aktuell auch über Corona, wie die Situation in Brasilien ist, die wirtschaftliche Lage dort, mein Kind, wie es sich entwickelt, meine Arbeit, ihre Arbeit.", unc("Partly unclear")),
 (P, "Erst mal das Wetter, wie es ihm geht, wie es uns geht, was wir machen. Also sehr allgemeine Dinge."),
 (V, "Wann bist du zu Hause ausgezogen?"), (P, "Mit 18. Es kommt wie aus der Pistole geschossen, weil das das Alter war, wo ich raus konnte. Aber ich wollte auch.", unc("Partly unclear")),
 (P, "Ich glaube, so mit Anfang 20, 22 oder so."), (P, "Ich bin relativ früh von zu Hause ausgezogen, also schon mit 19 Jahren, weil ich angefangen habe zu studieren, in einer anderen Stadt."),
 (P, "Unmittelbar nach dem Abitur, so schnell ich konnte."), (P, "Vor acht Jahren, genau mit 20, bin ich von zu Hause ausgezogen.", unc("Partly unclear")),
 (V, "Und wann zieht man in Ecuador aus von zu Hause?"),
 (P, "Normalerweise niemals. Es ist billiger, als allein eine Miete zu bezahlen. Du bleibst da. Es gibt keine Regel. Ich kenne die USA: Da ziehst du mit 18 raus. Aber bei uns, wenn du bis 25 zu Hause wohnst, ist das okay.", unc("ASR very unclear; reconstructed")),
 (V, "Haben Sie das Gefühl, dass Sie komplett unabhängig sind von Ihren Eltern, oder irgendwo auch noch abhängig?"),
 (P, "Ich habe 20 Jahre oder mehr im Ausland gewohnt und finde es jetzt schön, dass ich wieder hier bin und wir ein engeres Verhältnis haben. Aber unter anderem deswegen fühle ich mich schon sehr unabhängig.", unc("Partly unclear")),
 (P, "Ich fühle mich schon abhängig von meiner Mutter, immer noch. Also ich würde nicht unbedingt jeden Tag anrufen wollen. Ich glaube, das ist so ein bisschen die Abhängigkeit, weil ich mich immer in ihrer Schuld fühle."),
 (P, "Seit Kurzem nicht mehr. Also davor war auch die finanzielle Abhängigkeit, während des Studiums. Aktuell fühle ich mich komplett unabhängig.", unc("Partly unclear")),
 (P, "Ich glaube, schon sehr unabhängig. Jeder lebt sein Leben und weiß auch, dass jeder sein Leben hat. Deshalb glaube ich, dass das alles so ist, wie es wahrscheinlich im Bundesdurchschnitt auch ist."),
 (P, "Ich fühle mich überhaupt nicht abhängig, sondern ich bin froh, dass wir den Kontakt haben und das Bedürfnis nach Nähe, obwohl die Distanz sehr groß ist.", unc("Partly unclear")),
 (P, "Schon unabhängig und frei, aber mit noch einer kleinen Portion Eingebundenheit, natürlich. Also es ist immer noch Familie. Zum Beispiel, wenn es darum geht, mal aufs Haus aufzupassen, wenn meine Mutter weg ist, oder wenn man zu Hause ist, wird man dann in die häuslichen Pflichten wieder eingebunden."),
 (P, "Komplett unabhängig. So bin ich erzogen worden. Man kann trotzdem Kontakt haben, aber man kann trotzdem auch unabhängig sein. Ich finde es ganz wichtig, dass die Eltern einem das mitgeben: unabhängig zu sein, auf eigenen Füßen zu stehen, aber trotzdem auch ein gutes familiäres Verhältnis zu pflegen.", unc("Partly unclear")),
 (V, "Habt ihr Konflikte, Konfliktpunkte mit euren Eltern gehabt oder aktuell noch?"),
 (P, "Ich glaube, dass es zum Erwachsenwerden und zum Unabhängigwerden auch dazugehört, eben eine gewisse Distanz zu schaffen. Und ich habe einfach gemerkt im Leben: Je unabhängiger ich mich fühlte, desto besser war es dann auch, desto offener und freier wurde es.", unc("Partly unclear")),
 (P, "Es gab sehr, sehr viele Streitpunkte, hauptsächlich bis zu meinem vierzehnten Lebensjahr, und auch bestimmte Streitpunkte gibt es bis heute. Zum Beispiel darüber, warum meine Eltern ihr Leben so gelebt haben, wie sie es gelebt haben, und ich vieles davon nicht verstehen konnte. Auch warum ihr Verhältnis zu mir so sehr davon geprägt war, was sie selber für Probleme hatten, die sie dann auf mich projiziert haben.", unc("Partly unclear")),
 (V, "Wie ist das in Deutschland verglichen mit anderen Ländern, wenn es um die Beziehung zu den eigenen Eltern geht?"),
 (P, "Also von meinem Gefühl her – ich habe Erfahrungen aus dem südeuropäischen Raum, also Spanien, Italien, Griechenland – habe ich das Gefühl, dass die Familienbande und das Familienleben einen sehr viel höheren Stellenwert haben als in Deutschland. Hier ist das meistens eher so reduziert auf die Kernfamilie. Eltern arbeiten, und Kinder gehen sehr früh in den Kindergarten und sind selbstständig. Ich finde es sehr schön in den anderen Ländern, wo ich merke, dass die Großfamilie einen höheren Wert hat."),
 (P, "Ich glaube, wir sind keine besonders leidenschaftliche, keine besonders herzliche Nation. Wir sind in unseren bürgerlichen Mustern verfangen, und da machen uns die Südländer wirklich was vor, im positiven Sinne, wo es große Familienzusammenhänge gibt. Am tollsten habe ich das in Indien erlebt, wo ganz große Clans vollkommen selbstverständlich bis ins höchste Alter zusammen gewachsene Familienstrukturen haben. Da finde ich, ist das bei uns schon eine recht einsame Veranstaltung.", unc("Partly unclear")),
 (P, "Ich würde sagen, in Deutschland sind die Kinder ein bisschen freier. Man geht weiter weg und führt eher ein unabhängiges Leben. In Brasilien ist alles ein bisschen näher, und die Eltern mischen sich auch ein bisschen mehr in das Leben von den Kindern ein, auch von erwachsenen Kindern. Aber auf der anderen Seite bekommt man dann auch mehr Unterstützung, wenn zum Beispiel die Oma häufiger auf das Enkelkind aufpasst.", unc("ASR: 'in berlin'; context suggests Brazil")),
 (V, "Und was findest du besser?"), (P, "Beide haben Vor- und Nachteile. Hier ist man ein bisschen unabhängiger und kann sein eigenes Leben führen, ohne dass Leute sich so doll einmischen. Auf der anderen Seite ist man manchmal ein bisschen alleine gelassen.", unc("Partly unclear")),
 (P, "Das liegt aber wahrscheinlich auch daran: Wenn ihr jetzt in Berlin auf der Straße Leute fragt, dann ist der Anteil von Leuten, die von weiter her kommen, sehr viel größer. Das heißt, die haben sich bewusst entschieden, ihre Heimat oder ihre Stadt zu verlassen, sodass der Kontakt mit den Eltern meistens nicht so eng ist, als wenn ihr jetzt in Bayern oder in Hessen auf dem Land nach dem Kontakt zu den Eltern fragen würdet."),
 (V, "Sehr guter Punkt."), (P, "Auf dem Dorf ist der Kontakt vielleicht viel enger. Gerade in diesem Viertel, aber auch in anderen, wohnen sehr viele Zugezogene, und da wird der Kontakt mit Sicherheit loser sein.", unc("Partly unclear")),
 (M, "Heute hatten wir jede Menge Quality Time, Papa und Sohn. Wir gehen jetzt nach Hause, und wir würden uns sehr freuen, eure Kommentare zu lesen: Wie ist das bei euch? Wie viel sprecht ihr mit euren Eltern? Worüber sprecht ihr? Wie ist das Verhältnis? Liebe Grüße und bis bald!", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Manuel and his father interview people in Berlin about their relationship with their parents. Passers-by are not named. Membership plug omitted. Some answers are reconstructed from poor auto captions and marked as unclear.", "high"),
          (84, "medientages übertrieben", "jeden zweiten Tag", "ASR reconstruction", "low"), (151, "trainieren einmal", "(omitted)", "Unintelligible", "high"),
          (281, "über krone", "über Corona", "ASR", "high"), (396, "(Ecuador answer)", "(reconstructed)", "ASR very poor", "low"),
          (480, "im bundestag im bundesdurchschnitt", "im Bundesdurchschnitt", "Self-correction removed", "high"), (702, "in berlin ist es alles ein bisschen näher", "In Brasilien ist alles ein bisschen näher", "Context: the speaker compares Germany with Brazil", "low"), (718, "die roma", "die Oma", "ASR", "high")]:
    c.log(*a)
vocab(c, """
Verhältnis | Nomen | relationship | wie würdest du unser Verhältnis heute beschreiben? | Ich habe ein gutes Verhältnis zu meiner Schwester. | a=das | p=die Verhältnisse | g=Familie
aufwachsen | Verb, trennbar | to grow up | ich bin nicht mit dir aufgewachsen | Ich bin auf dem Land aufgewachsen. | g=Familie | f=wächst auf – ist aufgewachsen
sich ergeben | Verb, reflexiv | to come about, to happen naturally | Das ergibt sich, ja. | Das ergibt sich dann spontan. | l=extra | g=Planung | f=ergibt sich – hat sich ergeben
Rhythmus | Nomen | rhythm | Und wie kommt dieser Rhythmus zustande? | Ich habe einen festen Rhythmus. | a=der | p=die Rhythmen | g=Zeit
zustande kommen | Ausdruck | to come about | Und wie kommt dieser Rhythmus zustande? | Wie ist der Kontakt zustande gekommen? | l=expression | g=Handlungen
Bedürfnis | Nomen | need | Das ist ein Bedürfnis, sich gegenseitig zu melden | Das ist ein menschliches Bedürfnis. | a=das | p=die Bedürfnisse | g=Gefühle
sich melden | Verb, reflexiv | to get in touch | sich gegenseitig zu melden | Melde dich, wenn du ankommst! | g=Kommunikation | f=meldet sich – hat sich gemeldet
bislang | Adv. | until now | als ich das bislang getan habe | Bislang hat alles geklappt. | l=extra | g=Zeit
eng | Adj. | close; narrow | Wir haben ein sehr enges Verhältnis | Wir sind eng befreundet. | g=Beziehungen
Verwandtschaft | Nomen | relatives | was die Verwandtschaft macht | Die ganze Verwandtschaft kommt zu Weihnachten. | a=die | p=(kein Plural) | g=Familie
Klatsch und Tratsch | Ausdruck | gossip | Klatsch und Tratsch. | Beim Kaffee gibt es viel Klatsch und Tratsch. | l=expression | g=Kommunikation
anstehen | Verb, trennbar | to be coming up (task, event) | über all das, was so ansteht | Was steht diese Woche an? | g=Planung | f=steht an – hat angestanden
einsam | Adj. | lonely | dass sie sich oft einsam fühlt | Im Winter fühle ich mich manchmal einsam. | g=Gefühle
zurechtkommen | Verb, trennbar | to cope, to get along | wie sie jetzt zurechtkommen | Kommst du mit dem neuen Handy zurecht? | g=Alltag | f=kommt zurecht – ist zurechtgekommen
über Gott und die Welt | Ausdruck | about everything under the sun | Über Gott und die Welt. | Wir haben über Gott und die Welt geredet. | l=expression | g=Kommunikation
ausziehen | Verb, trennbar | to move out | Wann bist du zu Hause ausgezogen? | Mit 19 bin ich ausgezogen. | g=Wohnen | f=zieht aus – ist ausgezogen
unabhängig | Adj. | independent | dass Sie komplett unabhängig sind | Ich bin finanziell unabhängig. | g=Familie | n=die Unabhängigkeit
abhängig | Adj. | dependent | Ich fühle mich schon abhängig von meiner Mutter | Er ist von seinen Eltern abhängig. | g=Familie | n=die Abhängigkeit
auf eigenen Füßen stehen | Ausdruck | to stand on one's own two feet | auf eigenen Füßen zu stehen | Mit 20 wollte ich auf eigenen Füßen stehen. | l=expression | g=Familie
pflegen | Verb | to maintain, to cultivate; to care for | ein gutes familiäres Verhältnis zu pflegen | Sie pflegt ihre Freundschaften. | g=Beziehungen | f=pflegt – hat gepflegt
Streitpunkt | Nomen | point of contention | Es gab sehr, sehr viele Streitpunkte | Geld war immer ein Streitpunkt. | a=der | p=die Streitpunkte | g=Konflikte
geprägt sein von | Ausdruck | to be shaped by | so sehr davon geprägt war | Meine Kindheit war von Musik geprägt. | l=expression | g=Familie
Stellenwert | Nomen | importance, status | einen sehr viel höheren Stellenwert haben | Familie hat bei uns einen hohen Stellenwert. | a=der | p=(selten Plural) | l=extra | g=Werte
Kernfamilie | Nomen | nuclear family | reduziert auf die Kernfamilie | Zur Kernfamilie gehören Eltern und Kinder. | a=die | p=die Kernfamilien | g=Familie
sich einmischen | Verb, trennbar, reflexiv | to interfere | und die Eltern mischen sich auch ein bisschen mehr in das Leben von den Kindern ein | Misch dich nicht ein! | g=Konflikte | f=mischt sich ein – hat sich eingemischt
Zugezogene | Nomen | newcomer (to a place) | wohnen sehr viele Zugezogene | Viele Zugezogene leben in Berlin. | a=der/die | p=die Zugezogenen | l=extra | g=Wohnen
""")
c.grammar_lib("je_desto", ["Je unabhängiger ich mich fühlte, desto besser war es dann auch"],
 new=["Je älter ich werde, desto öfter rufe ich meine Eltern an.", "Je weiter weg man wohnt, desto seltener sieht man sich.", "Je mehr wir reden, desto besser verstehen wir uns."],
 note="je + comparative … (verb at the end), desto + comparative + verb in position 2.", title_en="je … desto with family topics")
c.grammar_new("haeufigkeit_mal", "Häufigkeit: einmal pro Woche, alle zwei Tage", "Frequency: once a week, every two days",
 "To say how often: einmal / zweimal / dreimal + pro Woche / die Woche / im Monat; alle + number + plural (alle zwei Tage, alle drei, vier Tage); jeden Tag / jede Woche (accusative); fast täglich; jeden zweiten Tag.",
 {"head": ["Muster", "Beispiel"], "rows": [["… -mal pro / die Woche", "dreimal die Woche, einmal pro Woche"], ["alle + Zahl + Plural", "alle zwei Tage, alle drei Monate"], ["jeden / jede / jedes (Akk.)", "jeden Tag, jede Woche, jedes Jahr"], ["jeden zweiten …", "jeden zweiten Tag"], ["-lich", "täglich, wöchentlich, monatlich"]]},
 ["Alle zwei Tage.", "Ich rufe meine Eltern einmal pro Woche an."],
 ["Ich gehe jeden zweiten Tag joggen.", "Wir telefonieren alle drei Wochen.", "Sie besucht ihre Oma monatlich."],
 "alle takes the plural: alle zwei Tage (not *alle zwei Tag).",
 [{"q": "every two days", "a": "alle zwei Tage"}, {"q": "twice a week", "a": "zweimal pro Woche / die Woche"}, {"q": "every other day", "a": "jeden zweiten Tag"}])
finish(c, title_de="Familienbeziehungen in Deutschland", title_en="Family relationships in Germany",
 hook="Manuel and his father ask people in Berlin: How often do you talk to your parents? When did you move out? Do you feel independent? And are family ties weaker in Germany than in other countries?",
 outcomes=[("Ich sage, wie oft ich Kontakt mit meiner Familie habe.", "I say how often I'm in touch with my family."), ("Ich erzähle, wann und warum ich ausgezogen bin.", "I tell when and why I moved out."), ("Ich spreche über Unabhängigkeit und Abhängigkeit.", "I talk about independence and dependence."), ("Ich vergleiche Familienkulturen.", "I compare family cultures.")],
 komm=["über Familie sprechen", "Häufigkeit angeben", "Kulturen vergleichen"],
 intro="Manuel grew up with his mother; today he lives near his father and they work together. They ask people in Berlin about their relationship with their parents.", speakers=[("Manuel", "Easy German"), ("Manuels Vater", "Easy German"), ("Passantinnen und Passanten", "Berlin")], fmt="Street interviews.",
 before=["How often do you talk to your parents or family?", "At what age do young people move out in your country?", "Do you feel independent from your family?"],
 viewing=[("Why are viewers surprised?", "Manuel and his father work together", "They look alike", "They live in different cities", None), ("Who did Manuel grow up with?", "His mother", "His father", "His grandparents", None),
          ("What do they ask people first?", "How often they talk to their parents", "Where they live", "What they do for work", None),
          ("Why does one man phone his mother almost daily?", "She often feels lonely", "She needs money", "She is his boss", "einsam"),
          ("Where did the elderly parents live for 60 years?", "Near Paderborn", "In Munich", "In Brazil", "Paderborn"),
          ("When do people in Ecuador usually move out, according to one man?", "Often never", "At 16", "At 18", "niemals"),
          ("Where do family ties have a higher status, according to one man?", "In southern Europe", "In Scandinavia", "In Berlin", "südeuropäischen"),
          ("Why is contact with parents less close in Berlin?", "Many people moved there from elsewhere", "Berliners are unfriendly", "Phones are expensive", "Zugezogene")],
 tf=[("Manuels Vater ist glücklich über die Situation.", True, "„Als ein sehr glückliches …“", "glückliches"),
     ("Eine Frau ruft ihre Eltern einmal pro Woche an.", True, "„Ich rufe meine Eltern einmal pro Woche an.“", "einmal pro Woche"),
     ("Die alten Eltern fanden die Großstadt immer toll.", False, "„Die Großstadt fanden sie immer schrecklich …“", "schrecklich"),
     ("Auf dem Dorf ist der Kontakt zu den Eltern vielleicht enger.", True, "„Auf dem Dorf ist der Kontakt vielleicht viel enger.“", "Dorf")],
 dialogues=[("Telefonat mit Mama", "Am Sonntagabend. / On Sunday evening.", """Mutter: Schön, dass du dich meldest! Wie geht's dir?
Tim: Gut, viel Arbeit. Und euch?
Mutter: Alles gut. Kommst du am Wochenende vorbei?
Tim: Ich versuche es. Spätestens in zwei Wochen, versprochen!"""),
  ("Ausziehen", "Zwei Freundinnen. / Two friends.", """Lina: Wann bist du eigentlich zu Hause ausgezogen?
Defne: Mit 19, wegen des Studiums. Und du?
Lina: Erst mit 25. Bei uns ist das normal.
Defne: Je länger man zu Hause wohnt, desto mehr Geld spart man, oder?""")],
 open_task="Schreiben Sie einen kurzen Text über Ihre Familie: Wie oft haben Sie Kontakt? Worüber sprechen Sie? Wann sind Sie (oder wann zieht man in Ihrem Land) von zu Hause ausgezogen? Fühlen Sie sich unabhängig?",
 model="Ich telefoniere ungefähr zweimal pro Woche mit meinen Eltern. Meistens sprechen wir über die Arbeit, das Wetter und die Verwandtschaft. Ich bin mit 22 ausgezogen, weil ich in einer anderen Stadt einen Job gefunden habe. In meinem Land wohnen viele junge Leute länger bei ihren Eltern, weil die Mieten hoch sind. Heute fühle ich mich unabhängig, aber die Familie hat bei mir immer noch einen hohen Stellenwert.",
 mission="Vergleichen Sie mit einer Partnerin / einem Partner: Wie oft telefonieren Sie mit Ihrer Familie, und wann zieht man in Ihren Ländern aus?", starters=["Ich telefoniere … mit …", "Alle … Tage …", "Ich bin mit … ausgezogen, weil …", "Bei uns ist es normal, dass …", "Je …, desto …"],
 memo=["Wie oft sprechen Sie mit Ihrer Familie?", "Worüber sprechen Sie?", "Wann sind Sie ausgezogen?", "Was ist in Ihrem Land anders als in Deutschland?"],
 culture=("Ausziehen in Deutschland", "Young people in Germany move out of their parents' home relatively early – on average at about 24, compared with over 30 in countries like Italy, Spain or Croatia (Eurostat). Many move to another city to study or start an apprenticeship and live in a 'WG' (Wohngemeinschaft, flat share). Students can get financial support through BAföG. Family is still important, but the focus is often on the nuclear family; big family gatherings tend to happen at Christmas, birthdays or weddings."),
 pron="r", pron_items=[("das Verhältnis", "-er = vocalic r"), ("die Verwandtschaft", "ver- weak"), ("der Streitpunkt", "tr after S"), ("aufwachsen", "AUF-wach-sen")])
