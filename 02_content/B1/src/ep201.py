"""ep201 – What are you reading? (street interviews) | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(201, "fqjkVG4Ffas", "What Are Germans Reading? | Easy German", 829, ads=[(342, 442, "Book club offer"), (804, 829, "Book club plug and outro")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Hi Leute, wir sind heute vor einer Bibliothek, und wir gehen gleich auch noch zu einem Buchladen und fragen die Leute, was sie gerade lesen. Janusch, bist du bereit?"), (J, "Ich bin bereit, und ich freue mich drauf. Los geht's!"),
 (J, "Welches Buch lesen Sie gerade?"), (P, "Ich lese gerade „Am Ende der Einsamkeit“ von Benedict Wells."),
 (J, "Was liest du gerade?"), (P, "Gerade lese ich „Leo Berlin“. Es geht um einen Polizeikommissar in den 20er-Jahren in Berlin. Er versucht, Fälle zu lösen, und es gibt verschiedene Fälle, die vielleicht zusammenhängen, aber das weiß man nicht genau."), (J, "Es ist ein Krimi?"), (P, "Ja, es ist ein Kriminalroman."),
 (P, "Ich lese gerade viele Comics und Graphic Novels, und ein Sachbuch über Aktivismus in Verbindung mit der Klimakrise. Sehr interessant.", unc("Title omitted")), (J, "Liest du gerne Comics?"), (P, "Absolut. Mein ganzes Leben lang schon."),
 (P, "Ich versuche gerade, ein Buch zu lesen, was nicht so ganz erfolgreich ist: ein Buch auf Englisch über mehrere Generationen, über Kolonialismus und Reichtum in England.", unc("Title omitted")), (J, "Wow. Ein dickes Buch, oder?"),
 (P, "Ich lese gerade einen großen Sammelband von zwei Karikaturisten, die immer aktuelle Themen zeichnerisch umsetzen und das über die Jahre in einer großen Zeitung veröffentlicht haben. Der war so toll, da konnte ich nicht widerstehen.", unc("Names unclear; omitted")),
 (P, "Ich lese eine Biografie über Dschingis Khan und auch ein Buch über Qigong."), (J, "Das ist interessant. Machen Sie selbst Qigong oder wollen Sie anfangen?"), (P, "Ich mache auch Qigong, seit etwa einem Jahr."),
 (J, "Haben Sie gerade was gekauft? Ein Buch?"), (P, "Einen Gutschein zum Verschenken."), (J, "Was lesen Sie denn gerade?"), (P, "Die Reiseerzählungen von Alexandra David-Néel. Sie war die erste Frau, die Anfang des 20. Jahrhunderts nach Lhasa durch Tibet gelaufen ist. Die erste Frau, eine Französin."), (J, "Das hört sich sehr beeindruckend an."),
 (J, "Welches Buch lesen Sie aktuell?"), (P, "Gerade einen Krimi von der Schlei. Es geht da um Mord und Detektive."), (J, "Also ein Krimi. Lesen Sie gerne Krimis?"), (P, "Ja, sehr gerne."),
 (J, "Haben Sie gerade ein Buch gekauft?"), (P, "Ja. Ein Deutschkurs-Buch, A2, für eine Dame, die seit einem halben Jahr in Deutschland ist."), (J, "Sehr gut. Und was ist das letzte Buch, das Sie gelesen haben?"), (P, "Ich persönlich lese zurzeit Noten."), (J, "Noten? Für welches Instrument?"), (P, "Für Gitarre."),
 (J, "Haben Sie gerade ein Buch gekauft?"), (P, "Ja, Thomas Mann, „Königliche Hoheit“."), (J, "Ist das für Sie oder als Geschenk?"), (P, "Das ist für mich."),
 (P, "Ich lese nicht nur ein Buch, sondern immer drei, vier Bücher parallel. Insofern ist es ein bisschen schwierig, und es würde vielleicht die Aufzählung sprengen. Es sind immer mal Romane, Sachbücher und auch mal etwas ganz anderes, zum Beispiel in einer anderen Sprache. Also wirklich ganz bunt. Im Moment liegen tatsächlich vier bis fünf Titel auf meinem Nachttisch."),
 (P, "Witzigerweise habe ich gerade eben im Buchladen in ein Sachbuch reingelesen. Privat lese ich gerade zwei Bücher von Aristoteles, aber das ist für die Uni. Also nicht unbedingt das, was ich privat wirklich lesen würde.", unc("Shop and title omitted")), (J, "Was studierst du?"), (P, "Philosophie und Geschichte."), (J, "Dann macht das natürlich Sinn."),
 (J, "Was ist das letzte Buch, das Sie gelesen haben?"), (P, "Ein Buch über Kontemplation."), (J, "Ah, ich lese auch gerade so eins!", unc("Titles omitted")),
 (J, "Haben Sie gerade ein Buch gekauft?"), (P, "Ja, von Paulo Coelho „Veronika beschließt zu sterben“. Klingt ein bisschen depressiv, aber ich habe „Der Alchimist“ gelesen, und ich mag seinen Schreibstil. Ich bin in einem Buchclub. Das Buch ist auch sehr dünn, deshalb schafft man es hoffentlich in einem Monat. Aber es geht sehr tief ins Thema rein.", unc("Partly unclear")),
 (J, "Was bedeutet Lesen für Sie im Alltag?"), (P, "Alles! Also viel. Ich lese sehr viel und sehr gern."),
 (P, "Einfach runterkommen: dass man von der Hektik wieder ruhig wird und seinen Kopf nicht um die tausend Probleme kreisen lässt."),
 (P, "Lesen bedeutet für mich, den Kopf frei zu bekommen. Und auch selbst das Tempo zu bestimmen, wie schnell man Informationen aufnimmt. Und es ist für mich einfach die Möglichkeit, zu entspannen und mir für etwas Zeit zu nehmen."),
 (P, "Wenn ich mein Buch aufschlage, dann bin ich absolut drin in der Geschichte. Ich schaffe es irgendwie, alles auszublenden. Ich bin Erzieherin, dementsprechend ist mein Alltag super laut. Meine Freunde fragen: „Wie kannst du lesen, wenn neben dir jemand telefoniert oder wenn du in einem lauten Café bist?“ Aber ich schlage das Buch auf und bin sofort drin.", unc("Slang omitted")),
 (J, "Wie wichtig ist Ihnen das Lesen?"), (P, "Sehr wichtig. Ich bin keine Deutsch-Muttersprachlerin, aber ich versuche auch, in dieser Sprache zu lesen, weil mir das hilft. Ich muss auch gestehen: Seit es Handys gibt, lese ich nicht mehr so oft. Aber ich nutze gerne die Zeit in der Bahn, wenn ich unterwegs bin, um zu lesen. Ich finde es eigentlich sehr bereichernd.", unc("Grammar smoothed")),
 (P, "Lesen eröffnet auf jeden Fall neue Welten und regt die Fantasie an. Man erschließt sich Dinge und kann sie anders erleben, als wenn man sich etwas im Bild anschaut."),
 (P, "Eigentlich schon sehr wichtig. Deswegen frustriert es mich auch gerade, dass ich so wenig lese. Ich habe Literatur studiert."),
 (P, "Ich lese viel, drei bis vier Stunden am Tag. Für Welterfahrung muss ich nirgendwohin reisen.", unc("Partly unclear")), (J, "Das stimmt. Das ist praktisch, und manchmal ein bisschen günstiger als fliegen."),
 (P, "Für mich ist Lesen ganz, ganz wichtig. Ich habe Lesen im Krankenhaus gelernt. Ich konnte damals schon die Buchstaben zusammenziehen, aber nur zu kleinen Wörtern. Ich war damals wegen einer Blinddarmoperation im Krankenhaus, in einem Sechsbettzimmer."),
 (P, "Da war eine Mitpatientin, die war zehn Jahre alt. Ich fragte: „Was liest du denn da?“ – „Heidi.“ Und sie sagte: „Du brauchst gar nicht zu gucken, da sind keine Bilder drin.“ Dann ist sie zu einer Untersuchung gefahren worden, und ich bin ganz schnell auf ihr Bett gekrabbelt und habe mir das Buch geholt. Und so habe ich angefangen, lesen zu lernen."), (J, "Wow, was für eine schöne Geschichte!"),
 (J, "Gibt es ein Buch, das Ihr Leben verändert hat oder einen bestimmten Einfluss auf Ihr Leben genommen hat?"),
 (P, "Nicht wirklich. Ich merke aber: Je älter man wird, desto mehr erinnert man sich an die alten Kinderbücher. Das kommt jetzt hoch. Die hatten ja auch immer ein bisschen mit Moral und Tipps zu tun.", unc("Titles omitted")),
 (J, "Welches ist Ihr absolutes Lieblingsbuch?"), (P, "Es ist vielleicht ein bisschen Klischee, aber „Der kleine Prinz“. Das hat eine besondere Bedeutung für mich."),
 (J, "Gibt es ein Buch, das dein Leben beeinflusst hat?"), (P, "Ich würde sagen, „Die Leiden des jungen Werthers“ von Goethe. Dafür, dass das Buch so alt und manchmal auch ein bisschen schwer zu lesen ist, ist es doch sehr emotional und mitreißend, und in vielen Aspekten habe ich mich da auch wiedergefunden."), (J, "Das finde ich immer super spannend: Bücher, die schon so unfassbar alt sind, in denen man sich trotzdem wiederfindet."),
 (P, "Das ist eine schwere Frage. Es gibt ein Kunstbuch, das mir einen ganz leichten, pragmatischen Zugang zur Kunst ermöglicht hat. Dann waren historische Romane wichtig für mich, von Lion Feuchtwanger zum Beispiel.", unc("Partly unclear")),
 (P, "„Momo“ von Michael Ende ist, glaube ich, so ein Buch, das ich wirklich jedes Jahr immer mal wieder raushole. Ich lese es nicht komplett durch, aber ich blättere immer mal wieder drin. „Momo“ hat mich als Kind und jetzt auch als Erwachsene geprägt.", unc("Further titles omitted")),
 (K, "Janusch, welches Buch hat denn dein Leben beeinflusst?"), (J, "Ganz viele, aber wenn ich das auf ein Buch reduzieren soll, dann ist es „Der Meister und Margarita“ von Bulgakow. Ein absolut wunderbares Buch."),
 (K, "Welches Buch hat Einfluss auf euer Leben genommen? Schreibt es uns mal unten in die Kommentare."),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews outside a library and a bookshop. Passers-by are not named. Some book titles are omitted (unclear in the recording, or political); the book club plug is omitted.", "high"),
          (19, "venedik welst", "Benedict Wells", "ASR (name)", "high"), (59, "how to blow up a pipeline", "ein Sachbuch über Aktivismus", "Title generalised", "high"), (126, "gengis k / chigong", "Dschingis Khan / Qigong", "ASR", "high"), (159, "alexandra david neil … lazar", "Alexandra David-Néel … Lhasa", "ASR", "high"),
          (237, "königliche hohalt", "Königliche Hoheit", "ASR", "high"), (269, "dussmann", "im Buchladen", "Shop name generalised", "high"), (312, "paelio coelio", "Paulo Coelho", "ASR", "high"), (500, "bo lissy, alter", "(omitted)", "Name/slang omitted", "high"), (591, "blindernoperation", "Blinddarmoperation", "ASR", "high"), (689, "gte", "Goethe", "ASR", "high"), (792, "bulhakow", "Bulgakow", "ASR", "high")]:
    c.log(*a)
vocab(c, """
Fall | Nomen | case (crime) | Er versucht, Fälle zu lösen | Die Polizei hat den Fall gelöst. | a=der | p=die Fälle | g=Krimi
zusammenhängen | Verb, trennbar | to be connected | die vielleicht zusammenhängen | Die beiden Probleme hängen zusammen. | g=Denken | f=hängt zusammen – hat zusammengehangen
Kriminalroman | Nomen | crime novel | Ja, es ist ein Kriminalroman. | Im Urlaub lese ich gern Kriminalromane. | a=der | p=die Kriminalromane | g=Literatur
Sachbuch | Nomen | non-fiction book | ein Sachbuch über Aktivismus | Ich lese lieber Sachbücher als Romane. | a=das | p=die Sachbücher | g=Literatur
Sammelband | Nomen | anthology, collection | einen großen Sammelband | Der Sammelband enthält zwanzig Geschichten. | a=der | p=die Sammelbände | l=extra | g=Literatur
widerstehen | Verb | to resist | da konnte ich nicht widerstehen | Ich kann Schokolade nicht widerstehen. | g=Gefühle | f=widersteht – hat widerstanden
Gutschein | Nomen | voucher | Einen Gutschein zum Verschenken. | Ich schenke ihr einen Gutschein. | a=der | p=die Gutscheine | g=Einkaufen
beeindruckend | Adj. | impressive | Das hört sich sehr beeindruckend an. | Die Aussicht ist beeindruckend. | g=Bewertung
Noten | Nomen | sheet music | zurzeit Noten | Kannst du Noten lesen? | a=die | p=die Noten (Pl.) | g=Musik
parallel | Adv. | simultaneously | immer drei, vier Bücher parallel | Ich mache zwei Kurse parallel. | g=Zeit
sprengen | Verb | to burst, to go beyond | es würde vielleicht die Aufzählung sprengen | Das sprengt den Rahmen. | l=extra | g=Kommunikation | f=sprengt – hat gesprengt
Nachttisch | Nomen | bedside table | auf meinem Nachttisch | Das Buch liegt auf dem Nachttisch. | a=der | p=die Nachttische | g=Wohnen
reinlesen | Verb, trennbar | to dip into (a book) | in ein Sachbuch reingelesen | Ich habe kurz in das Buch reingelesen. | l=extra | g=Literatur | f=liest rein – hat reingelesen
runterkommen | Verb, trennbar | to calm down, to unwind | Einfach runterkommen | Nach der Arbeit muss ich erst mal runterkommen. | g=Gefühle | f=kommt runter – ist runtergekommen
Hektik | Nomen | rush, hectic pace | von der Hektik wieder ruhig wird | Ich mag keine Hektik am Morgen. | a=die | p=(kein Plural) | g=Alltag
den Kopf frei bekommen | Ausdruck | to clear one's head | den Kopf frei zu bekommen | Beim Joggen bekomme ich den Kopf frei. | l=expression | g=Gefühle
aufschlagen | Verb, trennbar | to open (a book) | Wenn ich mein Buch aufschlage | Schlagt bitte Seite 20 auf! | g=Literatur | f=schlägt auf – hat aufgeschlagen
ausblenden | Verb, trennbar | to block out | alles auszublenden | Ich kann den Lärm ausblenden. | g=Wahrnehmung | f=blendet aus – hat ausgeblendet
gestehen | Verb | to confess, to admit | Ich muss auch gestehen | Ich muss gestehen, ich habe das Buch nicht gelesen. | g=Kommunikation | f=gesteht – hat gestanden
bereichernd | Adj. | enriching | Ich finde es eigentlich sehr bereichernd. | Die Reise war sehr bereichernd. | g=Bewertung
die Fantasie anregen | Ausdruck | to stimulate the imagination | regt die Fantasie an | Märchen regen die Fantasie an. | l=expression | g=Literatur
krabbeln | Verb | to crawl | ich bin ganz schnell auf ihr Bett gekrabbelt | Das Baby krabbelt durch die Wohnung. | g=Bewegung | f=krabbelt – ist gekrabbelt
mitreißend | Adj. | gripping, rousing | sehr emotional und mitreißend | Der Film war mitreißend. | g=Bewertung
blättern | Verb | to leaf through | ich blättere immer mal wieder drin | Sie blättert in einer Zeitschrift. | g=Literatur | f=blättert – hat geblättert
prägen | Verb | to shape, to influence | hat mich als Kind und jetzt auch als Erwachsene geprägt | Die Zeit in Spanien hat mich geprägt. | g=Entwicklung | f=prägt – hat geprägt
""")
c.grammar_lib("relativ_tabelle", ["Was ist das letzte Buch, das Sie gelesen haben?", "Gibt es ein Buch, das Ihr Leben verändert hat", "die vielleicht zusammenhängen"],
 new=["Das ist der Roman, den ich gerade lese.", "Die Autorin, deren Bücher ich liebe, kommt aus Wien.", "Das ist ein Buch, in dem es um Freundschaft geht."],
 title_en="das Buch, das …")
c.grammar_lib("je_desto", ["Je älter man wird, desto mehr erinnert man sich an die alten Kinderbücher."],
 new=["Je mehr ich lese, desto besser wird mein Deutsch.", "Je spannender das Buch ist, desto später gehe ich ins Bett."], title_en="Je älter …, desto mehr …")
finish(c, title_de="Was liest du gerade?", title_en="What are Germans reading?",
 hook="Crime novels, comics, Goethe, Momo and Aristotle: outside a library and a bookshop in Berlin, people tell Janusch what they are reading, what reading means to them – and which book changed their life.",
 outcomes=[("Ich spreche über Bücher und Genres.", "I talk about books and genres."), ("Ich fasse den Inhalt eines Buches kurz zusammen.", "I briefly summarise a book."), ("Ich erkläre, was Lesen für mich bedeutet.", "I explain what reading means to me."), ("Ich benutze Relativsätze mit das/die/der.", "I use relative clauses.")],
 komm=["zusammenfassen", "empfehlen", "begründen"],
 intro="Cari and Janusch ask people outside a library and a bookshop what they are reading and which book shaped them.", speakers=[("Cari", "Easy German"), ("Janusch", "interviewer"), ("Passant/in", "passers-by")], fmt="Street interviews.",
 before=["What are you reading right now?", "Do you prefer novels or non-fiction?", "Is there a book that changed your life?"],
 viewing=[("What is 'Leo Berlin' about?", "A police inspector in the 1920s", "A love story", "A journey to Tibet", "Polizeikommissar"),
          ("What did one woman buy?", "A voucher as a gift", "A cookbook", "A map", "Gutschein"),
          ("What was Alexandra David-Néel the first woman to do?", "Walk through Tibet to Lhasa", "Sail around the world", "Fly a plane", "Tibet"),
          ("What does one man read 'currently'?", "Sheet music for guitar", "A newspaper", "Poems", "Gitarre"),
          ("How many books does one woman read in parallel?", "Three or four", "One", "Ten", "drei, vier"),
          ("Where can the nursery teacher read?", "Anywhere, even in a loud café", "Only at home", "Only in the library", "lauten Café"),
          ("Where did one woman learn to read?", "In hospital", "At school", "From her grandmother", "Krankenhaus"),
          ("Which book shaped Janusch?", "The Master and Margarita", "Momo", "Faust", "Margarita")],
 tf=[("Eine Frau liest jeden Tag drei bis vier Stunden.", True, "„… drei bis vier Stunden am Tag.“", "drei bis vier Stunden am Tag"),
     ("Seit es Handys gibt, liest eine Frau mehr.", False, "„Seit es Handys gibt, lese ich nicht mehr so oft.“", "nicht mehr so oft"),
     ("Im Buch „Heidi“ waren viele Bilder.", False, "„… da sind keine Bilder drin.“", "keine Bilder drin"),
     ("„Momo“ holt eine Frau jedes Jahr wieder raus.", True, "„… das ich wirklich jedes Jahr immer mal wieder raushole.“", "jedes Jahr")],
 dialogues=[("In der Buchhandlung", "Beratung. / Advice.", """Kundin: Ich suche ein Buch für meinen Vater. Er liest gern Krimis.
Buchhändler: Da kann ich „Leo Berlin“ empfehlen. Es spielt in den 20er-Jahren.
Kundin: Klingt gut. Haben Sie es auch als Geschenk verpackt?
Buchhändler: Natürlich. Oder möchten Sie lieber einen Gutschein?"""),
  ("Lieblingsbuch", "Unter Freunden. / Among friends.", """Nina: Welches Buch hat dich geprägt?
Paul: „Momo“ von Michael Ende. Das ist ein Buch, das ich immer wieder lese.
Nina: Worum geht es da?
Paul: Um ein Mädchen, das gegen Zeitdiebe kämpft. Es regt total die Fantasie an.""")],
 open_task="Stellen Sie ein Buch vor, das Sie geprägt hat. Worum geht es? Warum ist es wichtig für Sie? Wem würden Sie es empfehlen?",
 model="Ein Buch, das mich sehr geprägt hat, ist „Der kleine Prinz“. Es geht um einen kleinen Jungen, der von seinem Planeten aus durch das Universum reist und verschiedene Erwachsene trifft. Ich habe es zum ersten Mal mit zwölf gelesen und dann noch einmal mit dreißig – und es war jedes Mal ein anderes Buch. Je älter ich werde, desto mehr verstehe ich es. Ich würde es allen empfehlen, die gern über das Leben nachdenken.",
 mission="Lesen Sie zehn Minuten in einem deutschen Buch oder Text. Notieren Sie fünf neue Wörter und fassen Sie den Inhalt in drei Sätzen zusammen.", starters=["Ich lese gerade …", "Es geht um …", "Das ist ein Buch, das …", "Lesen bedeutet für mich …", "Ich würde es … empfehlen, weil …"],
 memo=["Was lesen Sie gerade?", "Was bedeutet Lesen für Sie?", "Welches Buch hat Sie geprägt?", "Lesen Sie lieber auf Papier oder digital?"],
 culture=("Lesen in Deutschland", "Germany has a strong book culture: there are around 3,000 bookshops, and the Frankfurt Book Fair (Frankfurter Buchmesse) is the largest book fair in the world. Thanks to the 'Buchpreisbindung' (fixed book prices), a new book costs the same everywhere, which protects small bookshops. Classics often read at school include Goethe's 'Die Leiden des jungen Werthers', and Michael Ende's 'Momo' and 'Die unendliche Geschichte' are beloved children's books. Crime novels set in specific regions ('Regionalkrimis') are especially popular."),
 pron="fremd", pron_items=[("die Biografie", "Bi-o-gra-FIE"), ("der Krimi", "KRI-mi"), ("die Graphic Novel", "englisch"), ("die Fantasie", "Fan-ta-SIE")])
