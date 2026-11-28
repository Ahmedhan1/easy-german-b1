"""ep206 – What is a true friend? (street interviews) | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(206, "dkvBJernuKE", "What Is a True Friend? | Easy German", 906, ads=[(353, 429, "Membership offer")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Janusch, was ist für dich ein echter Freund?"), (J, "Ein echter Freund ist jemand, der einfach in meinem Leben da ist. Ich diskutiere mit ihm, ich erzähle ihm Sachen, wir planen Sachen, wir unternehmen etwas zusammen, wir streiten auch gerne und ärgern uns vielleicht auch, aber halt aus Spaß. Wir können uns vertrauen, und das ist ein Freund.", unc("Partly unclear")),
 (K, "Vertrauen, das ist ein schönes Stichwort. Wir wollen heute von den Leuten wissen, wie sie Freundschaft definieren. Los geht's!"),
 (K, "Was ist für euch ein echter Freund?"), (P, "Eine Person, auf die man sich verlassen kann und mit der man auch Stille genießen kann."), (P, "Ich würde auch sagen, Verlässlichkeit ist ganz wichtig. Dass man sich grundsätzlich als Mensch total schätzt. Und eine Freundschaft kann auch gut mal eine Krise überstehen."),
 (P, "Ein echter Freund ist jemand, dem ich mein wahres Selbst zeigen kann. Ich kann ehrlich und transparent sein und habe keine Angst, dieser Person meine echte Persönlichkeit, meine Schwächen und Stärken zu zeigen.", unc("Grammar smoothed")),
 (P, "Davon gibt es wenige. Aber tatsächlich die, die über lange Zeit mit einem gut in Kontakt sind und bei denen man das Gefühl hat: Den kann ich immer ansprechen."),
 (P, "Gute Frage. Den habe ich leider nicht gefunden."), (K, "Ist nicht einfach, oder?"), (P, "Ein echter Freund ist für mich jemand, auf den ich immer vertrauen kann. Egal, ob es etwas Schönes oder etwas Schwieriges ist: Ich kann diesen Freund anrufen, und er ist für mich da."),
 (P, "Jemand, der zu dir hält, wenn es dir vielleicht nicht so gut geht, aber auch jemand, mit dem du richtig viel Spaß haben kannst, in allen Lebenssituationen. Egal, ob man zusammen essen geht oder Sport macht: dass man sich immer wohlfühlt und gerne Zeit miteinander verbringt."),
 (P, "Ein echter Freund ist jemand, dem du alles anvertrauen kannst, der dich nicht verurteilt, der dir auch seine Meinung sagen kann, ohne dass man das persönlich nimmt. Jemand, der einem nichts Böses will und einem ein gutes Gefühl gibt. Mit dem man lachen kann und gerne Zeit verbringt."),
 (P, "Ein echter Freund ist für mich eine Person, auf die ich immer zählen kann, die ehrlich zu mir ist und immer für mich da ist. Und ich bin auch für den Freund da."),
 (P, "Für mich ist ein Freund oder eine Freundin jemand, mit dem ich, egal was für Probleme ich habe, auch zwanzigmal darüber sprechen kann. Dass man sich heulend in den Armen liegen kann, lachend in den Armen liegen kann. So wie bei uns."),
 (K, "Und wie viele echte Freunde habt ihr?"), (P, "Nicht so viele. Ich würde sagen, vielleicht drei, vier, fünf richtig gute Freunde."),
 (P, "Wenn ich jetzt zählen würde, würde ich vielleicht drei sagen. Richtige, echte Freunde. Aber viel mehr braucht man nicht."), (K, "Und wie viele Freunde hast du hier in Berlin?"), (P, "Wenig, würde ich sagen. Drei."),
 (P, "Der engste Kreis sind so sieben, acht: meine fünf Mädels und noch drei Jungs. Und dann habe ich noch welche, die ich zwei- bis dreimal im Jahr treffe. Also nicht mehr als zehn eigentlich."),
 (P, "Ich würde sagen, relativ viele sogar, weil ich zum Beispiel gerne mit verschiedenen Themen zu verschiedenen Freundinnen und Freunden gehe. Dementsprechend hat man vielleicht mehrere Stationen, zu denen man gehen möchte."),
 (K, "Und sind das Leute noch aus deiner Kindheit, aus deiner Schule?"), (P, "Einerseits drei Mädels, mit denen ich eng befreundet bin, seitdem ich fünf bin, und das hat auch gehalten. Dann ein paar Freundinnen aus dem Studium und jetzt aus der Zeit mit Baby. Also aus jedem Lebensabschnitt Freundinnen."),
 (P, "Das fällt mir schwer zu sagen, aber schon viele. Ich hatte gerade Geburtstag."), (K, "Alles Gute nachträglich!"), (P, "Ich habe bei mir zu Hause gefeiert, und es waren wirklich viele Leute da, bestimmt 40 bis 50 Gäste. Das sind alles meine Herzensmenschen. Teilweise sind Leute von weit angereist. Ein Freund aus Griechenland stand plötzlich völlig überraschend vor der Tür. Wir sind völlig ausgeflippt. Ich bin echt gesegnet und sehr dankbar, dass ich viele Freunde habe."),
 (K, "Was ist der Unterschied zwischen einem Freund und einem Bekannten?"), (P, "Einem Bekannten würde man nicht alles erzählen. Mit einem Bekannten macht man vielleicht Sachen zusammen, geht ins Kino oder zum Sport, aber es ist nicht so eine Vertrauensbasis da wie bei einem echten Freund."),
 (P, "Ein Freund ist wirklich immer für einen da. Eine Bekannte ist jemand, den man kennt, bei dem es vielleicht noch nicht so tiefgründig ist. Wenn man zusammensitzt und sich emotional austauscht, geht das nicht immer so tief."),
 (P, "Bekannte treffe ich ab und zu mal zufällig, und das ist dann auch nett. Aber bei Freunden ist es so: Wenn mir irgendwas Blödes passiert ist, dann weiß ich sofort, den kann ich anrufen, der kennt mich am besten."),
 (P, "Ich würde sagen, dass man mit einem Bekannten eher auf einer oberflächlichen Ebene bleibt. Man trifft sich vielleicht zum Essen, aber es wird nicht so tiefgründig. Mit engen Freunden spricht man wirklich über alles, über jede Gefühlslage. Bei Bekannten ist eher alles positiv, und mit Freunden darf es auch mal negativ sein."),
 (P, "Von einem Freund erwarte ich mehr. Ich habe andere Erwartungen an eine Freundschaft, und ich selbst bin auch mehr bereit, etwas für einen Freund zu tun, Zeit für ihn einzusetzen oder mich zu kümmern."),
 (P, "Bekannte trifft man mal alle paar Monate zum Kaffee, und dann ist es auch total schön. Und mit Freunden macht man auch mal so banale Dinge, wie zusammen ins Möbelhaus zu fahren.", unc("Brand generalised")),
 (K, "Man erzählt sich, dass man in Deutschland oft Schwierigkeiten hat, einen echten Freund zu finden, dass die Deutschen ein bisschen reserviert sind. Hast du so etwas Ähnliches erlebt?"),
 (P, "Ich merke das manchmal im Gegensatz zu meinem Freund, der Holländer ist: Das Verbindungaufbauen ist ein bisschen leichter, wenn man nicht deutsch ist, weil man als Deutscher manchmal diese Distanz hat. Aber ich glaube, wenn man einen deutschen Freund gewonnen hat, dann ist das sehr, sehr echt und sehr tief."),
 (K, "Viele, die neu nach Deutschland kommen, sagen, es ist schwer, in Deutschland Freunde zu finden. Woran liegt das?"),
 (P, "Ich glaube, das liegt daran, dass die Deutschen von der Mentalität her insgesamt nicht ganz so kommunikativ sind. Wir Deutschen sind ein bisschen eigenbrötlerisch, ein bisschen verkopft, und deswegen ist es manchmal schwierig, diese Mauer zu überwinden. Aber wenn sie überwunden ist, dann passt es meistens ganz gut.", unc("Anglicism paraphrased")),
 (P, "Ich glaube, ein großer Teil ist auch die Sprachbarriere. Ich habe in Lissabon gelebt und hatte meistens mit Deutschen zu tun, weil ich einfach kein Portugiesisch konnte. Dementsprechend war man meistens in deutschen Blasen. Wenn man sich bemüht, ein paar Wörter zu kennen, oder sagt: „Lass uns doch auf Englisch unterhalten“, dann kann das funktionieren."),
 (P, "Ich kann mich erinnern: Meine ersten Tage in Deutschland waren wirklich schwierig, wegen dieser sogenannten Kokosnuss. Die Kokosnuss hat eine harte Schale und ein süßes, weiches Inneres, und es dauert ein bisschen, bis man durch die harte Schale durchbricht.", unc("Learner German smoothed")), (K, "Und das sind die Deutschen, oder?"),
 (P, "Die Amerikaner dagegen haben eine weiche Außenseite und einen harten Kern in der Mitte. Bei beiden dauert es ein bisschen, bis man sie wirklich versteht. Das eine ist nicht besser als das andere. Man muss einfach den Prozess verstehen.", unc("Learner German smoothed")),
 (P, "Ich habe es nicht so empfunden, aber vielleicht liegt es an dem, was ich mache. Ich bin Künstler, ich bin Tänzer, ich habe lange am Theater gearbeitet und bin viel gereist. Ich glaube, man denkt immer, die anderen sind schuld, wenn etwas bei mir nicht passiert, anstatt bei sich zu schauen: Wie gebe ich mich, wie zeige ich mich? Natürlich kann es in einer neuen Stadt immer schwierig sein, aber das hat eine Wechselwirkung damit, wie ich mich selbst gebe."),
 (K, "Habt ihr noch einen Tipp für Leute, um Freunde zu finden?"), (P, "Einfach an Freundschaften dranbleiben und nicht so schnell aufgeben."), (P, "Ich würde sagen: versuchen, sich regelmäßig zu treffen und füreinander da zu sein. Auch da sein, wenn es mal unpraktisch ist. Am Anfang muss man vielleicht auch mehr geben als die andere Person."),
 (P, "Als ich frisch nach Berlin gezogen bin, habe ich eine App benutzt, die wie eine Dating-App ist, aber für Freundschaften. Und ansonsten einfach versuchen, ins kalte Wasser zu springen. Es gibt oft Veranstaltungen, bei denen sich Neue in einer Stadt treffen. Das würde ich empfehlen, wenn man sich das traut. Aber es ist auch verständlich, wenn nicht.", unc("App name omitted")),
 (P, "Freundschaft ist eine Form der Liebe. Sie kommt oder sie kommt nicht. Sie funktioniert oder sie funktioniert nicht.", unc("Shortened")), (P, "Das ist bei mir auch so. Ich komme aus Polen. Ich habe nie in meinem Leben Freunde gesucht. Die kamen mit dem Leben."),
 (P, "Einfach die Leute ansprechen und keine Angst haben. Ich rede mit jedem, egal mit wem."),
 (K, "Janusch, was ist dein Tipp, um einen neuen Freund zu finden?"), (J, "Ich weiß es nicht so wirklich, weil ich in meinem Leben noch nie nach einem Freund gesucht habe. Die ergaben sich einfach aus dem Leben heraus. Aber ich habe einmal einen sehr schönen Tipp gehört: Geh in einen Sportverein, mach Sport mit anderen Menschen, geh danach mit ihnen etwas essen, und es wird sich schon etwas ergeben.", unc("Alcohol reference softened")),
 (K, "Und habt keine Angst, neue Leute anzusprechen. Jetzt wollen wir von euch wissen: Was ist ein echter Freund? Schreibt es uns mal unten in die Kommentare."),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews about friendship. Passers-by are not named. Learner German smoothed where noted; brand and app names generalised; alcohol references softened; the membership segment is omitted.", "high"),
          (19, "beleidigen uns … schft", "ärgern uns … aus Spaß", "Softened / unclear", "medium"), (282, "aniebsamen z", "(omitted)", "Unintelligible", "low"), (562, "ikea", "Möbelhaus", "Brand generalised", "high"), (640, "firewall … matcht", "Mauer … passt", "Anglicisms paraphrased", "high"), (798, "bumble friends", "eine App", "Brand generalised", "high"), (830, "flasche wein kaufen", "(omitted)", "Alcohol reference omitted", "high"), (890, "saufen", "etwas essen", "Alcohol reference softened", "high")]:
    c.log(*a)
vocab(c, """
vertrauen | Verb | to trust | Wir können uns vertrauen | Ich vertraue dir. | g=Beziehungen | f=vertraut – hat vertraut
Stichwort | Nomen | keyword, cue | das ist ein schönes Stichwort | Gutes Stichwort! | a=das | p=die Stichwörter | g=Kommunikation
sich verlassen auf | Verb | to rely on | auf die man sich verlassen kann | Auf sie kann ich mich verlassen. | g=Beziehungen | f=verlässt sich – hat sich verlassen
Verlässlichkeit | Nomen | reliability | Verlässlichkeit ist ganz wichtig | Verlässlichkeit ist mir wichtig. | a=die | p=(kein Plural) | g=Charakter
schätzen | Verb | to value | dass man sich grundsätzlich als Mensch total schätzt | Ich schätze deine Ehrlichkeit. | g=Beziehungen | f=schätzt – hat geschätzt
überstehen | Verb | to survive, to get through | eine Krise überstehen | Wir haben die schwere Zeit überstanden. | g=Herausforderungen | f=übersteht – hat überstanden
zu jemandem halten | Ausdruck | to stand by sb | Jemand, der zu dir hält | Meine Familie hält immer zu mir. | l=expression | g=Beziehungen
anvertrauen | Verb, trennbar | to confide | dem du alles anvertrauen kannst | Sie hat mir ein Geheimnis anvertraut. | g=Beziehungen | f=vertraut an – hat anvertraut
verurteilen | Verb | to judge, to condemn | der dich nicht verurteilt | Man sollte niemanden vorschnell verurteilen. | g=Beziehungen | f=verurteilt – hat verurteilt
zählen auf | Verb | to count on | auf die ich immer zählen kann | Du kannst auf mich zählen. | g=Beziehungen | f=zählt – hat gezählt
Lebensabschnitt | Nomen | stage of life | aus jedem Lebensabschnitt Freundinnen | Das Studium war ein schöner Lebensabschnitt. | a=der | p=die Lebensabschnitte | g=Leben
Herzensmensch | Nomen | person close to one's heart | Das sind alles meine Herzensmenschen. | Sie ist mein Herzensmensch. | a=der | p=die Herzensmenschen | l=extra | g=Beziehungen
ausflippen | Verb, trennbar | to freak out (with joy) | Wir sind völlig ausgeflippt. | Als er die Nachricht hörte, ist er ausgeflippt. | g=Gefühle | f=flippt aus – ist ausgeflippt
gesegnet | Adj. | blessed | Ich bin echt gesegnet | Wir sind mit tollen Nachbarn gesegnet. | g=Gefühle
Bekannte | Nomen | acquaintance | Eine Bekannte ist jemand, den man kennt | Er ist nur ein Bekannter. | a=die | p=die Bekannten | g=Beziehungen
Vertrauensbasis | Nomen | basis of trust | nicht so eine Vertrauensbasis | Zwischen uns gibt es eine gute Vertrauensbasis. | a=die | p=die Vertrauensbasen | l=extra | g=Beziehungen
tiefgründig | Adj. | profound, deep | noch nicht so tiefgründig | Wir hatten ein tiefgründiges Gespräch. | g=Kommunikation
oberflächlich | Adj. | superficial | auf einer oberflächlichen Ebene | Das Gespräch blieb oberflächlich. | g=Kommunikation
reserviert | Adj. | reserved | dass die Deutschen ein bisschen reserviert sind | Am Anfang war sie etwas reserviert. | g=Charakter
eigenbrötlerisch | Adj. | solitary, keeping oneself to oneself | ein bisschen eigenbrötlerisch | Mein Nachbar ist ein bisschen eigenbrötlerisch. | l=extra | g=Charakter
verkopft | Adj. | overly cerebral | ein bisschen verkopft | Sei nicht so verkopft! | l=extra | g=Charakter
sich bemühen | Verb | to make an effort | Wenn man sich bemüht | Er bemüht sich sehr. | g=Lernen | f=bemüht sich – hat sich bemüht
Schale | Nomen | shell, peel | Die Kokosnuss hat eine harte Schale | Die Schale der Orange ist dick. | a=die | p=die Schalen | g=Natur
Wechselwirkung | Nomen | interaction, mutual effect | das hat eine Wechselwirkung | Es gibt eine Wechselwirkung zwischen Stress und Schlaf. | a=die | p=die Wechselwirkungen | l=extra | g=Denken
ins kalte Wasser springen | Ausdruck | to take the plunge | ins kalte Wasser zu springen | Beim neuen Job bin ich ins kalte Wasser gesprungen. | l=expression | g=Entscheidungen
""")
c.grammar_lib("relativ_akk_dat", ["Eine Person, auf die man sich verlassen kann", "jemand, dem du alles anvertrauen kannst", "Ein echter Freund ist jemand, dem ich mein wahres Selbst zeigen kann."],
 new=["Ein Freund ist jemand, den man immer anrufen kann.", "Das ist die Freundin, der ich alles erzähle.", "Er ist ein Mensch, mit dem man gut lachen kann."], title_en="jemand, dem / auf den …")
c.grammar_lib("zweiteilige_konjunktionen", ["Egal, ob es etwas Schönes oder etwas Schwieriges ist"],
 new=["Egal, ob es regnet oder nicht: Wir treffen uns.", "Sie ist nicht nur meine Kollegin, sondern auch meine Freundin.", "Entweder rufe ich dich an, oder ich schreibe dir."], note="'Egal, ob … oder …' = whether … or …", title_en="egal, ob … oder")
finish(c, title_de="Was ist ein echter Freund?", title_en="What is a true friend?",
 hook="Someone you can rely on, enjoy silence with, cry and laugh with: people in Berlin define true friendship, explain the difference between a friend and an acquaintance – and discuss whether Germans are 'coconuts' that are hard to crack.",
 outcomes=[("Ich definiere Freundschaft.", "I define friendship."), ("Ich erkläre den Unterschied zwischen Freund und Bekanntem.", "I explain the difference between a friend and an acquaintance."), ("Ich gebe Tipps, wie man Freunde findet.", "I give tips on finding friends."), ("Ich benutze Relativsätze mit Dativ und Präposition.", "I use relative clauses with dative and prepositions.")],
 komm=["definieren", "vergleichen", "Tipps geben"],
 intro="Cari asks people in Berlin what a true friend is, how many they have and how to find friends in Germany.", speakers=[("Cari", "interviewer"), ("Janusch", "Easy German"), ("Passant/in", "passers-by")], fmt="Street interviews.",
 before=["What is a true friend for you?", "How many close friends do you have?", "Is it easy to make friends in a new country?"],
 viewing=[("What can you do with a true friend, according to one woman?", "Enjoy silence together", "Borrow money", "Go shopping", "Stille genießen"),
          ("How many real friends does one man count?", "Three", "Ten", "Twenty", "drei"),
          ("How long has one woman known her three closest friends?", "Since she was five", "Since university", "Since last year", "seitdem ich fünf bin"),
          ("Who surprised one woman at her birthday?", "A friend from Greece", "Her parents", "Her boss", "Griechenland"),
          ("What is the 'coconut' image about?", "Hard shell, soft inside", "Sweet and soft", "Tropical friends", "harte Schale"),
          ("Where did one woman live in a 'German bubble'?", "Lisbon", "Rome", "Paris", "Lissabon"),
          ("What did one woman use to find friends in Berlin?", "A friendship app", "A language course", "A choir", "App"),
          ("What is Janusch's tip?", "Join a sports club", "Use the internet", "Learn languages", "Sportverein")],
 tf=[("Mit Bekannten spricht man über jede Gefühlslage.", False, "„… mit einem Bekannten eher auf einer oberflächlichen Ebene …“", "oberflächlichen Ebene"),
     ("Eine Frau hatte 40 bis 50 Gäste an ihrem Geburtstag.", True, "„… bestimmt 40 bis 50 Gäste.“", "40 bis 50 Gäste"),
     ("Der Tänzer hatte große Probleme, Freunde zu finden.", False, "„Ich habe es nicht so empfunden …“", "nicht so empfunden"),
     ("Janusch hat oft nach Freunden gesucht.", False, "„… noch nie nach einem Freund gesucht habe.“", "noch nie nach einem Freund gesucht")],
 dialogues=[("Neu in der Stadt", "Im Sprachkurs. / In a language course.", """Sofia: Ich wohne seit drei Monaten hier, aber ich habe noch keine Freunde.
Ben: Das kenne ich. Geh doch in einen Verein!
Sofia: Gute Idee. Ich spiele gern Volleyball.
Ben: Super. Da findest du bestimmt Leute, mit denen du dich gut verstehst."""),
  ("Freund oder Bekannter?", "Beim Kaffee. / Over coffee.", """Mia: Ist Tom ein Freund von dir?
Jonas: Eher ein Bekannter. Wir gehen manchmal zusammen ins Kino.
Mia: Und wem erzählst du alles?
Jonas: Lukas. Das ist ein Freund, auf den ich mich immer verlassen kann.""")],
 open_task="Beschreiben Sie einen echten Freund oder eine echte Freundin. Wie haben Sie sich kennengelernt? Was macht diese Freundschaft besonders? Was ist für Sie der Unterschied zwischen Freunden und Bekannten?",
 model="Meine beste Freundin heißt Laura. Wir haben uns im ersten Semester an der Uni kennengelernt, weil wir beide zu spät zur Vorlesung gekommen sind. Laura ist ein Mensch, dem ich alles anvertrauen kann. Sie verurteilt mich nie, aber sie sagt mir ehrlich ihre Meinung. Egal, ob es mir gut oder schlecht geht: Ich kann sie immer anrufen. Mit Bekannten rede ich eher über oberflächliche Themen, mit Laura über alles.",
 mission="Schreiben Sie einer Freundin oder einem Freund eine kurze Nachricht auf Deutsch (oder in Ihrer Sprache) und sagen Sie, warum diese Freundschaft für Sie wichtig ist.", starters=["Ein echter Freund ist jemand, der …", "Auf … kann ich mich verlassen.", "Mit Bekannten …, mit Freunden …", "Um Freunde zu finden, …", "Egal, ob …"],
 memo=["Was ist ein echter Freund?", "Wie viele enge Freunde haben Sie?", "Wo haben Sie Ihre Freunde kennengelernt?", "Ist es schwer, in Deutschland Freunde zu finden?"],
 culture=("Kokosnuss und Pfirsich", "Intercultural trainers like to compare cultures to fruits: 'coconut cultures' (such as Germany) have a hard shell – people are reserved with strangers and slow to open up – but once you are inside, friendships are deep and long-lasting. 'Peach cultures' (such as the USA) are soft on the outside – people are friendly and open quickly – but have a hard core of privacy. In German, the word 'Freund' is used more carefully than 'friend' in English; many acquaintances are called 'Bekannte'. Joining a 'Verein' (club) is a classic way to make friends in Germany."),
 pron="r", pron_items=[("der Freund", "Reibe-r am Anfang"), ("die Freundschaft", "FROINT-schaft"), ("verlassen", "fer-LAS-sen"), ("vertrauen", "fer-TRAU-en")])
