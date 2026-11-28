"""ep170 – Germans Explain Their Names | Easy German 598"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(170, "JX7ckCSBD1k", "Germans Explain Their Names | Easy German 598", 832, ads=[(336, 410, "Sponsor: tutoring platform"), (788, 832, "Outro")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Wie heißt du?"), (J, "Ich heiße Janusch. Und wie heißt du?"), (K, "Ich heiße Cari. Und wie heißt ihr? Schreibt uns in die Kommentare! Wir fragen jetzt Menschen, wie sie heißen. Los geht's!"),
 (J, "Wie heißt du?"), (P, "Juli."), (J, "Juli? Und was ist das für ein Name? Woher kommt das? Kommt das von einem Monatsnamen?"), (P, "Nein, es ist eine Abkürzung.", unc("Rest unclear")),
 (P, "Alina heiß ich, und ich glaube, der Name kommt aus dem Französischen."), (P, "Ich bin Sophie."), (P, "Mona."), (P, "Deniz."), (P, "Ich bin Tristan."), (P, "Ich bin Lilli."),
 (P, "Karsten."), (J, "Karsten ist ein gestandener deutscher Name, oder?"), (P, "Ja, ein nordischer Name auf jeden Fall."),
 (P, "Ich heiße Annika."), (J, "Ist Annika ein populärer Name in Deutschland?"), (P, "Ich würde sagen, schon, so aus den 90ern relativ populär. Aktuell nicht mehr so."),
 (P, "Pina."), (J, "Wie schön! Wo kommt dieser Name her?"), (P, "Ich glaube, aus Italien, aber ich bin mir nicht sicher. Das ist eine Verkleinerung von Josephina.", unc("Partly unclear")),
 (P, "Ich bin Josefina."), (P, "Ich bin Katharina."), (P, "Mein Name ist Chris."), (J, "Und was bedeutet Chris?"), (P, "Das ist der Schutzengel der Autofahrer.", unc("He means St. Christopher"))
 ,
 (P, "Ich heiße Mimi."), (J, "Erzähl mir etwas von deinem Namen."), (P, "Mein Vater ist Vietnamese, meine Mama ist Deutsche, und das sind eigentlich zwei vietnamesische Namen, und meine Eltern haben die quasi zusammengestellt: Mimi."), (J, "Ist doch wunderschön!"),
 (P, "Ben."), (J, "Ben hört sich ein bisschen amerikanisch an. Du bist aber Deutscher, oder?"), (P, "Fast."), (J, "Was heißt „fast“?"), (P, "Ich bin auch noch Franzose."),
 (P, "Ich heiße Nika."), (J, "Und du kommst aus Russland, habe ich schon erfahren. Ist Nika ein russischer Name?"), (P, "Nika ist ursprünglich ein griechischer Name, und in Russland trifft man ihn nicht so häufig."),
 (P, "Melina."), (P, "Und ich heiße Sandra."), (J, "Was bedeutet Melina? Wo kommt dieser Name her?"), (P, "Ich habe es ehrlich gesagt nie so richtig nachgeschaut, aber ich glaube, irgendwas Griechisches. Bin mir nicht ganz sicher."),
 (J, "Und Deniz, wo kommt dieser Name her?"), (P, "Der kommt aus dem Türkischen, tatsächlich."), (J, "Und was bedeutet er?"), (P, "Ozean, also Meer."),
 (J, "Und hat der Name Annika irgendeine Bedeutung? Was ist die Etymologie von dem Namen?"), (P, "Also ich glaube, der Name kommt aus dem Schwedischen und bedeutet so was wie „Gottes Gnade“. Aber ich bin auch nicht hundertprozentig sicher."), (J, "Etwas, was wir alle brauchen: Gottes Gnade."),
 (P, "Katharina heißt, glaube ich, „die Reine“ oder so, aber ich bin mir nicht sicher."), (P, "Josefina – die von Gott Gegebene.", unc("Partly unclear")),
 (J, "Und was haben sich deine Eltern gedacht, als sie dir diesen Namen gegeben haben?"), (P, "Ich sollte eigentlich ein Junge sein und Julian heißen."), (J, "Ah! Und woher weißt du das? Haben dir die Eltern das erzählt?"), (P, "Genau."), (J, "Und warst du nicht sauer, ein bisschen?"), (P, "Nö."),
 (J, "Warum haben dich deine Eltern Sophie genannt?"), (P, "Eigentlich sollte ich Lea heißen."), (J, "Auch ein schöner Name."), (P, "Auch ein schöner Name. Aber mein Papa hat dann kurz vor der Geburt das Buch „Sofies Welt“ gelesen, und darauf sind sie dann doch auf Sophie gekommen."),
 (P, "Die haben mich nach einer Tänzerin benannt. Die heißt Pina Bausch. Ich weiß nicht, ob Sie die kennen."),
 (J, "Warum haben dich deine Eltern Chris genannt?"), (P, "Die fanden den Namen schön, und es ist ein kurzer Name, weil ich noch einen Zweitnamen habe, und dann muss das so kurz wie möglich sein."), (J, "Was ist dein zweiter Name?"), (P, "Matthias."),
 (P, "Meine Mutter ist Britin, mein Vater ist Spanier."), (J, "Wow! Warum sprichst du so toll Deutsch?"), (P, "In Deutschland geboren und aufgewachsen. Lilli ist in England ganz gewöhnlich eigentlich, und ich glaube, die Lilie ist eine der ältesten Blumen, die es gab. Rosen und Lilien sind, glaube ich, die ersten Blumen, wenn ich mich nicht täusche. Wurde mir jedenfalls so erzählt, dass das die Inspiration meiner Eltern war."),
 (J, "Was haben sich deine Eltern gedacht, als sie dich Ben genannt haben?"), (P, "Dadurch, dass meine Familie aus Frankreich und Deutschland kommt und auch aus Amerika, brauchten wir einen Namen, der überall passt, den jeder aussprechen kann."),
 (P, "Also meine Mutter fand den Namen „Mai“ immer schon ganz schön. Deswegen wollte sie, dass es irgendwas mit „Mai“ ist. Und mein Vater wollte, dass „Mi“ mit drin ist, weil meine große Schwester Mina heißt, dass es dann auch zusammenpasst.", unc("Partly unclear")),
 (P, "Die wollten einen Namen, der sowohl auf Deutsch als auch auf Türkisch geht."), (J, "Sind deine Eltern türkisch?"), (P, "Mein Vater ja, meine Mutter nicht."), (J, "Ah, wie schön! Und sprichst du Türkisch?"), (P, "Ein bisschen, ja."),
 (J, "Hättest du gerne einen anderen Namen?"), (P, "Nein, eigentlich nicht. Und wenn ja, dann – meine Patentante ist Kiki, und das ist mein Zweitname, und den finde ich eigentlich auch ganz schön. Also dann Kiki."), (J, "Aber ist Kiki dann eine Abkürzung von einem Namen?"), (P, "Kirsten."), (J, "Ach, Kirsten, voll schön!"), (P, "Nicht so schön wie Kiki."),
 (P, "Ich finde zum Beispiel den alten deutschen Namen Fanny irgendwie schön. Das ist auch ein relativ alter weiblicher Name, aber ich find den irgendwie schön."), (P, "Das ist eine gute Frage. Johanna oder so."), (P, "James. James ist schön."), (J, "Ist sehr englisch, oder?"),
 (P, "Also als Kind wollte ich immer Kimberly heißen, tatsächlich. Ich hatte dann später eine Freundin, die Kimberly hieß, und das fand ich total cool."), (P, "Ich finde tatsächlich Emilia schön, aber ich bin ganz zufrieden mit meinem Namen. Es könnte schlimmer sein."),
 (P, "Ich weiß eigentlich überhaupt nicht, was für einen anderen Vornamen ich wählen würde. Aber wenn ich ihn ändern müsste, vielleicht irgendwas, was nicht so häufig ist, oder einen Unisex-Namen. Ich find es immer schade, wenn man zusammen zur Schule geht, und dann heißen in der Klasse drei Leute gleich. Was ja auch in Ordnung ist, aber ich finde es auch schön, wenn man da so ein bisschen seine eigene Sache hat."),
 (P, "Ich weiß, dass ich eigentlich Vanessa geheißen hätte. Aber die Katze aus dem Wohnhaus hieß Vanessa, und dann hat mein Papa gesagt: Meine Tochter heißt nicht wie die Katze aus dem Wohnhaus!"),
 (P, "Mein Sohn heißt Manuel. Aber ich wollte, dass er Emmanuel heißt, wie Immanuel Kant. Aber seine Mama hat gesagt: So einen Namen kann er nicht tragen. Und dann hat sie ihn Manuel genannt. Aber man gewöhnt sich an die Namen. Ich kann mir gar nicht vorstellen, wie er anders heißen könnte.", unc("Partly unclear")),
 (J, "Hattest du einen Spitznamen, als du jung warst?"), (P, "Ja, also am liebsten habe ich natürlich immer „Tristi“ gehört, von meinen Eltern und von meinem Onkel. Bei meinen Freunden heiße ich jetzt „Trissi“. Und ich hatte mal eine in der Kita, die hat mich immer „Trischi“ genannt, so berlinerisch halt."),
 (P, "Ich hatte Mitschüler früher, in der achten Klasse, die haben mich immer „Sunny Baby“ genannt. Das hat mir nicht so gefallen, aber rückblickend ist das auch lustig."),
 (P, "Bei mir „Melinski“ oder „Meli“. Das ist, glaube ich, von meinem polnischen Exfreund, tatsächlich. Da wird viel mit „-ski“ gearbeitet.", unc("Surname omitted")),
 (P, "Nee, Lilli ist schon so kurz und knapp. Das ist eigentlich immer bei Lilli geblieben. Manchmal „Lils“, wenn meine Freunde witzig sein wollen."),
 (P, "Kam so ein bisschen drauf an. Also ich bin bei München groß geworden, da hieß ich Jule. Dann habe ich in England ganz lange gewohnt, da hieß ich Julie. Und hier in Berlin habe ich mich dann irgendwann als Juli vorgestellt, weil es einfach war.", unc("Partly unclear")),
 (P, "Mich hat meine Nichte, als sie klein war, „Kaken“ genannt, weil sie das nicht richtig aussprechen konnte.", unc("Partly unclear")),
 (P, "Also ich habe einen Spitznamen, „Mimo“, aber ich werde von den meisten Leuten mit meinem ganzen Namen genannt. Ich habe eine Freundin, die mich gerne „Mimi“ nennt, aber das mag ich nicht so. Deswegen bleiben die meisten schon bei meinem Namen.", unc("Partly unclear")),
 (P, "Meine Mama nennt mich „Nikuschka“. Das finde ich auch richtig schön. Und was ich auch mag: Ich mag es, mit meinem Vatersnamen genannt zu werden. Im Russischen gibt es auch einen Vatersnamen, also mein voller Name wäre dann Nika Viktorowna. Ich habe in Russland als Lehrerin gearbeitet, und da nennt man die Lehrerin dann mit dem Vatersnamen.", unc("Partly unclear")),
 (J, "Ich mag das mit dem Vatersnamen. Ich würde dann heißen: Janusch Konradowitsch. Konrad ist mein Vater."),
 (J, "Versucht, euch an irgendeine Geschichte zu erinnern, die mit eurem Namen zu tun hat, wo ihr vielleicht Probleme hattet oder Vorteile hattet, oder es gab ein Missverständnis."),
 (P, "Also man kann ja sehen, ich bin Schwarz, und wenn ich meinen vollen Namen ausspreche – meinen Nachnamen möchte ich nicht sagen –, dann denken viele Leute, dass ich eine klassische deutsche weiße Person bin, und sind dann oft überrascht, wenn sie mich sehen. Bei Sandra. Da hatte eine Nachbarin bei mir geklingelt, sie kannte mich noch nicht und hatte nur meinen Nachnamen auf dem Klingelschild gesehen. Sie hat mir dann gesagt, sie hätte jetzt keine „exotische“ Person erwartet."),
 (P, "Ich habe einen großen Familienkreis und Freundeskreis, die Türken sind, und „ben“ heißt ja auf Türkisch „ich“. Dann habe ich mich halt immer angesprochen gefühlt, aber ich war halt nie gemeint."),
 (K, "Jetzt seid ihr dran. Wir freuen uns auf eure Kommentare. Schreibt mal: Wie ist euer Name, und woher kommt dieser Name? Ich freue mich auf all die Geschichten. Danke fürs Zusehen, ciao, tschüss!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin about first names. First names are kept because they are the topic of the video; surnames are omitted. The sponsor segment is omitted.", "high"),
          (39, "dennis", "Deniz", "Spelling (Turkish name meaning 'sea')", "high"), (87, "der schutzengel der autofahrer", "(kept)", "Refers to St. Christopher, patron saint of travellers", "medium"),
          (419, "partnentante", "Patentante", "ASR", "high"), (436, "funny", "Fanny", "Spelling", "high"), (597, "hamerskii", "(omitted)", "Surname omitted", "high"),
          (685, "n wiktor", "Nika Viktorowna", "Patronymic reconstructed", "low"), (703, "konradovit", "Konradowitsch", "Spelling", "medium")]:
    c.log(*a)
vocab(c, """
Abkürzung | Nomen | abbreviation, short form | Nein, es ist eine Abkürzung. | „Juli“ ist eine Abkürzung von „Julia“. | a=die | p=die Abkürzungen | g=Sprache
gestanden | Adj. | established, seasoned | Karsten ist ein gestandener deutscher Name | Er ist ein gestandener Mann. | l=extra | g=Bewertung
Verkleinerung | Nomen | diminutive | Das ist eine Verkleinerung von Josephina. | „Häuschen“ ist eine Verkleinerung von „Haus“. | a=die | p=die Verkleinerungen | g=Sprache
Schutzengel | Nomen | guardian angel | Das ist der Schutzengel der Autofahrer. | Du hattest einen Schutzengel! | a=der | p=die Schutzengel | g=Glauben
zusammenstellen | Verb, trennbar | to put together | und meine Eltern haben die quasi zusammengestellt | Ich stelle ein Menü zusammen. | g=Handlungen | f=stellt zusammen – hat zusammengestellt
ursprünglich | Adj. | originally | Nika ist ursprünglich ein griechischer Name | Ursprünglich komme ich aus Polen. | g=Herkunft
nachschauen | Verb, trennbar | to look up | Ich habe es ehrlich gesagt nie so richtig nachgeschaut | Ich schaue im Wörterbuch nach. | g=Wissen | f=schaut nach – hat nachgeschaut
Bedeutung | Nomen | meaning | Und hat der Name Annika irgendeine Bedeutung? | Was ist die Bedeutung von diesem Wort? | a=die | p=die Bedeutungen | g=Sprache
Gnade | Nomen | grace, mercy | bedeutet so was wie „Gottes Gnade“ | Er bat um Gnade. | a=die | p=(kein Plural) | l=extra | g=Glauben
sauer sein | Ausdruck | to be annoyed | Und warst du nicht sauer, ein bisschen? | Bist du sauer auf mich? | l=expression | g=Gefühle
Geburt | Nomen | birth | kurz vor der Geburt | Die Geburt war im Krankenhaus. | a=die | p=die Geburten | g=Familie
benennen nach | Verb | to name after | Die haben mich nach einer Tänzerin benannt. | Die Straße ist nach Goethe benannt. | g=Familie | f=benennt – hat benannt
Zweitname | Nomen | middle name | weil ich noch einen Zweitnamen habe | Mein Zweitname ist Maria. | a=der | p=die Zweitnamen | g=Familie
gewöhnlich | Adj. | common, ordinary | Lilli ist in England ganz gewöhnlich | Das ist ein ganz gewöhnlicher Tag. | g=Bewertung
sich täuschen | Verb, reflexiv | to be mistaken | wenn ich mich nicht täusche | Da täuschst du dich! | g=Denken | f=täuscht sich – hat sich getäuscht
aussprechen | Verb, trennbar | to pronounce | den jeder aussprechen kann | Wie spricht man deinen Namen aus? | g=Sprache | f=spricht aus – hat ausgesprochen
Patentante | Nomen | godmother | meine Patentante ist Kiki | Meine Patentante schenkt mir immer Bücher. | a=die | p=die Patentanten | g=Familie
zufrieden sein mit | Ausdruck | to be satisfied with | aber ich bin ganz zufrieden mit meinem Namen | Ich bin zufrieden mit meiner Arbeit. | l=expression | g=Gefühle
sich gewöhnen an | Verb, reflexiv | to get used to | Aber man gewöhnt sich an die Namen. | Ich habe mich an das Wetter gewöhnt. | g=Alltag | f=gewöhnt sich – hat sich gewöhnt
Spitzname | Nomen | nickname | Hattest du einen Spitznamen, als du jung warst? | Mein Spitzname ist Mo. | a=der | p=die Spitznamen | g=Familie
rückblickend | Adv. | looking back | aber rückblickend ist das auch lustig | Rückblickend war es eine gute Zeit. | l=extra | g=Zeit
Nichte | Nomen | niece | Mich hat meine Nichte, als sie klein war, „Kaken“ genannt | Meine Nichte ist fünf Jahre alt. | a=die | p=die Nichten | g=Familie
Vatersname | Nomen | patronymic | Im Russischen gibt es auch einen Vatersnamen | Im Isländischen gibt es Vatersnamen. | a=der | p=die Vatersnamen | l=extra | g=Familie
Missverständnis | Nomen | misunderstanding | oder es gab ein Missverständnis | Das war ein Missverständnis. | a=das | p=die Missverständnisse | g=Kommunikation
Klingelschild | Nomen | doorbell nameplate | auf dem Klingelschild gesehen | Mein Name steht auf dem Klingelschild. | a=das | p=die Klingelschilder | g=Wohnen
sich angesprochen fühlen | Ausdruck | to feel addressed | Dann habe ich mich halt immer angesprochen gefühlt | Fühl dich nicht angesprochen! | l=expression | g=Kommunikation
""")
c.grammar_lib("passiv", ["Wurde mir jedenfalls so erzählt", "ich werde von den meisten Leuten mit meinem ganzen Namen genannt"],
 new=["Ich wurde nach meiner Oma benannt.", "Sie wird von allen „Lili“ genannt.", "Der Name wird anders ausgesprochen."],
 note="Passive with nennen/benennen: Ich werde … genannt / Ich wurde nach … benannt.", title_en="Ich werde … genannt / Ich wurde nach … benannt")
c.grammar_lib("konj2_irreal_vergangenheit", ["Ich weiß, dass ich eigentlich Vanessa geheißen hätte."],
 new=["Als Junge hätte ich Julian geheißen.", "Wenn mein Vater das Buch nicht gelesen hätte, hätte ich Lea geheißen.", "Ich hätte gern einen anderen Namen gehabt."],
 note="hätte + participle for something that almost happened in the past.", title_en="Ich hätte … geheißen")
finish(c, title_de="Was bedeutet dein Name?", title_en="Germans explain their names",
 hook="Juli, Pina, Mimi, Deniz, Nika, Ben – people in Berlin explain where their names come from, why their parents chose them, which nicknames they have and what funny stories their names caused.",
 outcomes=[("Ich erkläre Herkunft und Bedeutung meines Namens.", "I explain the origin and meaning of my name."), ("Ich erzähle, warum meine Eltern den Namen gewählt haben.", "I tell why my parents chose my name."), ("Ich spreche über Spitznamen.", "I talk about nicknames."), ("Ich benutze „Ich werde … genannt“.", "I use 'Ich werde … genannt'.")],
 komm=["sich vorstellen", "erklären", "Geschichten erzählen"],
 intro="Cari and Janusch ask people in Berlin about their names, their meaning and their nicknames.", speakers=[("Cari", "presenter"), ("Janusch", "interviewer"), ("Passantinnen und Passanten", "Berlin")], fmt="Street interviews.",
 before=["What does your name mean?", "Why did your parents choose your name?", "Do you have a nickname?"],
 viewing=[("What is the topic?", "Names and their origins", "Birthdays", "Families", None), ("What do many people say about the meaning?", "They are not sure", "They know exactly", "Their name has no meaning", None),
          ("What else do they talk about?", "Nicknames and funny stories", "Their jobs", "Their pets", None),
          ("Where does Mimi's name come from?", "Two Vietnamese names", "A French film", "Her grandmother", "vietnamesische Namen"),
          ("What does 'Deniz' mean?", "Ocean / sea", "Sun", "Star", "Meer"),
          ("Why is Sophie called Sophie?", "Her father read 'Sophie's World'", "Her grandmother's name", "A film star", "Sofies Welt"),
          ("Why wasn't one woman called Vanessa?", "The cat in the building was called Vanessa", "Her mother didn't like it", "It was too long", "Katze"),
          ("What does 'ben' mean in Turkish?", "I", "you", "good", "„ich“")],
 tf=[("Annika war in den 90ern ein populärer Name.", True, "„… aus den 90ern relativ populär …“", "90ern"),
     ("Pina wurde nach einer Sängerin benannt.", False, "„… nach einer Tänzerin benannt.“", "Tänzerin"),
     ("Juli sollte eigentlich ein Junge sein und Julian heißen.", True, "„… Julian heißen.“", "Julian"),
     ("Im Russischen gibt es keinen Vatersnamen.", False, "„Im Russischen gibt es auch einen Vatersnamen …“", "Vatersnamen")],
 dialogues=[("Vorstellung", "Im neuen Job. / At a new job.", """Frau Okafor: Hallo, ich bin Adaeze. Aber alle nennen mich Ada.
Herr Brandt: Schöner Name! Woher kommt er?
Frau Okafor: Aus Nigeria. Er bedeutet „Tochter des Königs“.
Herr Brandt: Toll! Ich heiße Florian – und werde meistens Flo genannt."""),
  ("Der Babyname", "Ein Paar. / A couple.", """Tina: Wie wollen wir das Baby nennen?
Paul: Wie wäre es mit Emil? Nach meinem Opa.
Tina: Schön! Und wenn es ein Mädchen wird?
Paul: Dann vielleicht Lea. Kurz und überall aussprechbar.""")],
 open_task="Schreiben Sie über Ihren Namen: Woher kommt er? Was bedeutet er? Warum haben Ihre Eltern ihn gewählt? Haben Sie einen Spitznamen? Gibt es eine lustige Geschichte?",
 model="Ich heiße Leonie. Der Name kommt aus dem Lateinischen und bedeutet „Löwin“. Meine Eltern haben ihn gewählt, weil meine Oma Leonore hieß. Eigentlich hätte ich Marie heißen sollen, aber meine Schwester hatte eine Puppe mit diesem Namen. Meine Freunde nennen mich „Leo“. Einmal hat ein Lehrer gedacht, dass ich ein Junge bin, weil auf der Liste nur „Leo“ stand.",
 mission="Stellen Sie sich in der Gruppe mit Ihrem Namen vor und erzählen Sie eine kurze Geschichte dazu.", starters=["Ich heiße …, aber alle nennen mich …", "Mein Name kommt aus dem …", "Er bedeutet …", "Ich wurde nach … benannt.", "Eigentlich hätte ich … geheißen."],
 memo=["Was bedeutet Ihr Name?", "Warum haben Ihre Eltern ihn gewählt?", "Haben Sie einen Spitznamen?", "Hätten Sie gern einen anderen Namen?"],
 culture=("Namen in Deutschland", "In Germany parents must choose a name that clearly identifies the child and does not harm it; registry offices ('Standesamt') can refuse unusual names. Popular names change over time: in recent years names like Emilia, Sophia, Mia, Noah, Matteo and Leon have been at the top. Many Germans have one or two middle names, often from grandparents or godparents ('Paten'). Nicknames are frequently formed by shortening a name and adding -i (Tristan → Tristi, Katharina → Kathi), which sounds affectionate."),
 pron="umlaut", pron_items=[("ursprünglich", "short ü"), ("die Verkleinerung", "ver-KLEI-ne-rung"), ("der Spitzname", "SPITZ-na-me"), ("gewöhnlich", "long ö")])
