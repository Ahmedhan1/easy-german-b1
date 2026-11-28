"""ep195 – Leipzig, What Are You Doing Today? | Easy German 638"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(195, "YEjnqLtuLCA", "Leipzig, What Are You Doing Today? | Easy German 638", 896, ads=[(303, 404, "Sponsor: rail pass")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Janusch, wo sind wir denn heute?"), (J, "Wir sind heute in Leipzig."), (K, "Was machen wir denn in Leipzig?"), (J, "Wir wollen uns in der Stadt umschauen, und wir wollen auch die Menschen fragen, was sie heute in Leipzig so machen. Leipzig, was machst du heute?"),
 (K, "Was macht ihr heute?"), (P, "Ich fahre jetzt nur zum Sport, ins Fitnessstudio."), (K, "Machst du es regelmäßig?"), (P, "Ich versuche es mittlerweile wieder."),
 (P, "Ich gehe mit einer Kollegin und Freundin hier essen."), (K, "Und haben Sie danach noch was vor?"), (P, "Ja, danach hole ich die Kinder aus der Kita und aus der Schule ab."),
 (P, "Wir wollen jetzt vielleicht auf den Uniriesen, auf das Hochhaus, und dann gehen wir was essen und Kaffee trinken, spazieren."),
 (P, "Ich gehe heute zum Radio hier von der Uni und mache da ein bisschen was.", unc("A remark about drinks in the evening omitted")), (K, "Was machst du im Radio? Ist das so ein offenes Radio oder ein Studentensender?"), (P, "Das ist so ein Ausbildungsradio an der Uni. Da rede ich über Filme, über Bücher, über Veranstaltungen, so was."),
 (P, "Tatsächlich noch arbeiten. Ich bin Musikerin. Also Musik schreiben."), (K, "Was machst du für Musik?"), (P, "Von Rock bis Pop ist bei mir eigentlich alles dabei. Ich habe eine Band, aber ich bin auch selbst Musikerin, mit meinem eigenen Projekt."),
 (P, "Ich habe heute noch vor, in ein Seminar in Englisch zu gehen. Und dann würde ich wahrscheinlich gerne mit Mama zu Abend essen und einfach eine schöne Zeit verbringen, wahrscheinlich mit einem Buch. Ich lese abends sehr gerne."),
 (P, "Mit dem Typen da eine Runde spazieren gehen, und danach habe ich noch Fußballtraining. Also heute nicht so viel. Sonst mache ich immer viel für die Uni, aber heute ist mal ein freier Tag."),
 (P, "Ich gehe gleich noch zum Holländischkurs und lerne Holländisch."), (K, "Wofür lernst du Holländisch?"), (P, "Mein Freund ist Holländer, und ich möchte seine Muttersprache sprechen."), (K, "Sehr schön, für die Liebe!"),
 (P, "Ich gehe jetzt zum Friseur."), (K, "Freuen Sie sich?"), (P, "Ja, total."), (K, "Wie oft gehen Sie zum Friseur?"), (P, "Ungefähr alle drei Monate. Und heute lasse ich mir auch die Haare färben."),
 (P, "Wir kommen gerade von einem Spaziergang mit Einkauf."), (K, "Ja, ich sehe schon. Was haben Sie denn da?"), (P, "Gesunde Sachen: Tomaten, Brokkoli, und Käse haben wir gekauft."), (K, "Wird das heute noch verkocht?"), (P, "Genau. Es gibt einen Salat mit warmen Komponenten."),
 (P, "Ich treffe mich mit einer Freundin in einem Café, und wir gehen zusammen dahin spazieren. Es ist ein vietnamesisches Café hier an der Ecke. Da gibt es sehr leckeres Bánh mì, veganen Kuchen und sehr guten Kaffee.", unc("Café name omitted")),
 (P, "Ich muss jetzt noch arbeiten, und danach gehe ich noch mit meinem kleinen Hund und meiner Freundin Gassi. Das war's dann eigentlich auch schon."), (K, "Wie lange musst du jetzt arbeiten?"), (P, "Noch bis ca. 17 Uhr. Ich komme gerade aus dem Büro und gehe ins Homeoffice."),
 (P, "Wir wollen tatsächlich gleich in einen Plattenladen gehen und nach ein paar Schallplatten schauen."), (K, "Sehr cool. Und danach?"), (P, "Danach gehen wir vielleicht noch ein Käffchen trinken. Also ein ganz entspannter Nachmittag."),
 (P, "Wir wollen hier einen Stadtrundgang machen und uns die ganzen historischen Gebäude in der Innenstadt angucken. Wir sind gerade auf einem Kongress, und danach müssen wir noch zum Opening."),
 (P, "Ich bin auf einer Weiterbildung und habe den Tag damit verbracht, den Abschlussbericht dieser sechswöchigen Weiterbildung zu schreiben."), (K, "Was für eine Weiterbildung?"), (P, "Eine Seelsorgeweiterbildung."), (K, "Ah, toll. Das heißt, Sie sind Pastorin?"), (P, "Ja, ich bin Pfarrerin."),
 (P, "Wir wollen jetzt noch ein bisschen shoppen gehen, und heute Abend wollen wir uns mit ein paar Freunden treffen, die wir schon länger nicht mehr gesehen haben. Wir haben morgen beide nichts in der Uni.", unc("Drinking references omitted")),
 (K, "Und was habt ihr heute bis jetzt schon gemacht?"), (P, "Heute nicht so viel. Gefrühstückt und etwas zu lange auf Instagram Reels gescrollt."), (P, "Ich war mit meinem Hund draußen, und ich habe mich angezogen."), (K, "Das ist doch schon mal was!"),
 (P, "Ich war heute im Zoo und habe die Giraffen und die Nashörner beobachtet.", unc("Partly unclear")), (K, "Ich habe schon gehört, dass ihr hier einen wahnsinnig tollen Zoo habt."), (P, "Ja, ich bin hier aufgewachsen, und der Zoo ist richtig toll. Man kann es auch kritisch sehen, aber ich finde den Zoo Leipzig echt schön."),
 (K, "Und was hast du heute schon gemacht?"), (P, "Bis jetzt gemütlich ausgeschlafen, am freien Tag. Dann habe ich kurz was für die Uni gemacht, mein neues Tablet eingerichtet, das ich mir gestern geholt habe, und Mittag gekocht."), (K, "Was hast du gekocht?"), (P, "Nudeln mit Pesto. Das war sehr anspruchsvoll. Typisches Studentenessen."),
 (P, "Ich hatte ein Praktikum im Chemielabor, und jetzt werde ich mich noch mit Lernen beschäftigen, weil ich morgen eine Klausur schreibe."), (K, "Wow, das ist toll."), (P, "Na ja, nicht toll. Aber zumindest fleißig, sinnvoll."),
 (K, "Was haben Sie bis jetzt schon gemacht?"), (P, "Heute ist ein ganz schlechter Tag für diese Frage. Heute noch gar nicht viel. Ich war schwimmen und habe ein bisschen was zu Hause gemacht. Sonst arbeite ich natürlich vormittags."), (K, "Aber das ist doch schön. Besonders, dass Sie schwimmen waren!"),
 (P, "Ich habe erst mal ein bisschen ausgeschlafen. Wir studieren beide Musik. Ich hatte meinen ersten Unterricht relativ entspannt um 11:15 Uhr, und dann waren wir was essen."), (K, "Welches Instrument?"), (P, "Hauptfach Orgel. Der Studiengang heißt Kirchenmusik."), (K, "Wunderschön!"),
 (P, "Wir waren vorhin Kaffee trinken, dann waren wir einkaufen, und jetzt geht's wieder zurück. Das Wetter noch ein bisschen genießen."), (K, "Ja, schön heute, nicht so kalt. Was hast du gekauft?"), (P, "Ganz viel Gemüse, Nudeln, Joghurt, Zitronen."),
 (P, "Heute Morgen war ich mit dem Hund Gassi, und dann bin ich in die Innenstadt gelaufen. Ich laufe gern zur Arbeit. Das sind ca. 30 Minuten, schön, um den Kopf freizubekommen. Und dann habe ich halt meinen Job gemacht. Ich arbeite für ein IT-Unternehmen im Personalbereich."),
 (P, "Wir haben im Hotel eingecheckt, dann waren wir auf dem Kongress in einem Seminar, und jetzt haben wir die freie Zeit genutzt, um uns hier ein bisschen umzugucken, und haben was Schönes entdeckt: das Café mit dem Elefantenkopf. Wenn man hochguckt, gibt es immer wieder wunderschöne Fassaden, die man gar nicht sieht, wenn man einfach geradeaus durch die Straßen läuft.", unc("Partly unclear")),
 (P, "Ich habe heute einen Tag Urlaub. Ich hatte eine Anreise von viereinhalb Stunden. Ich liebe Leipzig."), (J, "Wir auch. Hier sind auch manche Gebäude mit Gold verziert."), (P, "Damals, zur Wende, war das Geld nicht vorhanden, um sie abzureißen. Zum Glück, muss man heute sagen, denn sie sind alle instand gesetzt worden. Es ist einfach eine tolle Stadt.", unc("Partly unclear")),
 (K, "Wir sind heute zum ersten Mal in Leipzig. Können Sie uns noch was empfehlen, was man unbedingt gesehen haben muss?"), (P, "Oh, essen Sie ein Stück Eierschecke! Die gibt's vielleicht besser in Dresden, aber Eierschecke ist eine klassische sächsische Spezialität."), (K, "Was ist das genau?"), (P, "Das ist ein Kuchen mit Eimasse. Ich kann ihn nicht zubereiten, aber essen!"),
 (P, "Ich war gestern zum ersten Mal im Arabischen Coffe Baum. Das ist ein ganz altes Kaffeehaus in Leipzig, und oben gibt es eine Ausstellung zum Thema Kaffee und Kaffeehandel, auch zur Kolonialzeit, wie der Kaffee zu uns gekommen ist und wie sich die Leipziger Kaffeekultur entwickelt hat. Das ist sehr spannend, und ich glaube, es ist auch kostenlos."),
 (P, "Die Innenstadt lohnt sich auf jeden Fall. Dort gibt es das Museum der bildenden Künste oder das Zeitgeschichtliche Forum. Da geht es eher um die Geschichte der DDR, also der neuen Bundesländer. Da kann man kostenlos was Schönes Geschichtliches erleben. Ansonsten wird gerade der Weihnachtsmarkt aufgebaut."),
 (P, "Mein Lieblingsmuseum ist das Stadtgeschichtliche Museum hier vorne, so ein rotes Haus. Da gibt es gerade eine Ausstellung zum Sandmännchen und zur Geschichte des Sandmännchens."), (J, "Ich kenne das Sandmännchen aus meiner Kindheit, stell dir vor!"), (P, "Genau. Da kann man sich in ein bis zwei Stunden die Ausstellung angucken."),
 (P, "Leipzig ist eine geschichtsreiche Stadt. Man kann sehr gut einen Rundgang durch die Stadt machen, um die Geschichte kennenzulernen. Oder wenn man hier runtergeht, die Karli: Das ist so eine Studentenmeile mit Essen und kleinen Geschäften. Das ist auch interessant."),
 (J, "Gibt es auch ein Bachmuseum?"), (P, "Ja, es gibt ein Bachmuseum direkt an der Thomaskirche. Leipzig ist die Musikstadt. Mendelssohn war auch hier, einer der Komponisten, die überhaupt dafür gesorgt haben, dass wir heute Bach hören. Mendelssohn hat Bach wiederentdeckt. Bach wurde lange nicht gespielt, und Mendelssohn hat hier als Kapellmeister des Gewandhauses gearbeitet. Viele große Verlage haben sich hier gegründet."), (J, "Oh Mann, ich komme hier auf jeden Fall wieder!"),
 (K, "Was könnten Sie uns noch empfehlen?"), (P, "Den Zoo auf jeden Fall, speziell das Gondwanaland, eine riesengroße Glaskuppel. Das kann man eigentlich mit nichts vergleichen. Das Ding ist riesig. Da gibt es Gastronomie, Wasserfälle, frei lebende Tiere, und oben Brücken, wo man hautnah an die Affen kommt. Auch schwarze Mambas – nicht frei laufend, das wäre tragisch!"),
 (K, "Jetzt sind wir gespannt: Was habt ihr heute noch vor? Schreibt es uns in die Kommentare. Und Janusch, wie hat's dir heute in Leipzig gefallen?"), (J, "Total! Ich bin wirklich geflasht von der Stadt und von den Menschen, und ich habe mir schon versprochen, noch mal nach Leipzig zu kommen."), (K, "Bevor wir das machen, fahren wir erst mal wieder zurück nach Berlin. Bis zum nächsten Mal, tschüss!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Leipzig. Passers-by are not named. Several references to drinking alcohol (including a joke about students and Karl Marx) and a café name are omitted (content policy). The sponsor segment (rail pass) is omitted.", "high"),
          (63, "dann vielleicht noch was trinken abends", "(omitted)", "Alcohol reference omitted", "high"), (192, "kaffee carvo", "(omitted)", "Business name omitted", "high"), (252, "sechs wirkigen", "sechswöchigen", "ASR", "high"), (261, "pfahrerin", "Pfarrerin", "Spelling", "high"),
          (266, "was trinken gehen", "(omitted)", "Alcohol reference omitted", "high"), (283, "(beer joke 283–303)", "(omitted)", "Alcohol reference omitted", "high"), (427, "ich hab getrunken", "(omitted)", "Alcohol reference omitted", "high"),
          (439, "im rosental beim zuschaufenster", "im Zoo", "ASR reconstruction", "low"), (475, "ipad", "Tablet", "Brand generalised", "medium"), (682, "arabischen koffeaum", "Arabischen Coffe Baum", "Name of a historic coffee house", "medium"), (822, "gondwan land / glaskuppe", "Gondwanaland / Glaskuppel", "ASR", "high")]:
    c.log(*a)
vocab(c, """
sich umschauen | Verb, trennbar, reflexiv | to look around | Wir wollen uns in der Stadt umschauen | Darf ich mich mal umschauen? | g=Reisen | f=schaut sich um – hat sich umgeschaut
regelmäßig | Adj. | regularly | Machst du es regelmäßig? | Ich gehe regelmäßig schwimmen. | g=Häufigkeit
abholen | Verb, trennbar | to pick up | danach hole ich die Kinder aus der Kita und aus der Schule ab | Kannst du mich vom Bahnhof abholen? | g=Alltag | f=holt ab – hat abgeholt
Veranstaltung | Nomen | event | über Veranstaltungen, so was | Die Veranstaltung beginnt um acht. | a=die | p=die Veranstaltungen | g=Freizeit
sich die Haare färben lassen | Ausdruck | to have one's hair dyed | Und heute lasse ich mir auch die Haare färben. | Sie lässt sich die Haare blond färben. | l=expression | g=Aussehen
Schallplatte | Nomen | vinyl record | nach ein paar Schallplatten schauen | Mein Vater sammelt Schallplatten. | a=die | p=die Schallplatten | g=Musik
Stadtrundgang | Nomen | city walk, walking tour | Wir wollen hier einen Stadtrundgang machen | Der Stadtrundgang dauert zwei Stunden. | a=der | p=die Stadtrundgänge | g=Reisen
Kongress | Nomen | congress, conference | Wir sind gerade auf einem Kongress | Der Kongress findet in Leipzig statt. | a=der | p=die Kongresse | g=Arbeit
Abschlussbericht | Nomen | final report | den Abschlussbericht dieser sechswöchigen Weiterbildung zu schreiben | Ich schreibe den Abschlussbericht. | a=der | p=die Abschlussberichte | l=extra | g=Arbeit
Seelsorge | Nomen | pastoral care | Eine Seelsorgeweiterbildung. | Die Seelsorge hilft Menschen in Krisen. | a=die | p=(kein Plural) | l=extra | g=Religion
Pfarrerin | Nomen | pastor (f.) | ich bin Pfarrerin | Die Pfarrerin hält den Gottesdienst. | a=die | p=die Pfarrerinnen | g=Berufe
einrichten | Verb, trennbar | to set up | mein neues Tablet eingerichtet | Ich richte mein neues Handy ein. | g=Technik | f=richtet ein – hat eingerichtet
anspruchsvoll | Adj. | demanding, sophisticated | Das war sehr anspruchsvoll. | Die Aufgabe ist anspruchsvoll. | g=Bewertung
Klausur | Nomen | (written) exam | weil ich morgen eine Klausur schreibe | Die Klausur war schwer. | a=die | p=die Klausuren | g=Studium
Hauptfach | Nomen | major subject | Hauptfach Orgel | Mein Hauptfach ist Biologie. | a=das | p=die Hauptfächer | g=Studium
den Kopf freibekommen | Ausdruck | to clear one's head | schön, um den Kopf freizubekommen | Beim Joggen bekomme ich den Kopf frei. | l=expression | g=Gesundheit
Personalbereich | Nomen | HR department | im Personalbereich | Sie arbeitet im Personalbereich. | a=der | p=die Personalbereiche | l=extra | g=Arbeit
Fassade | Nomen | façade | wunderschöne Fassaden | Die Fassade wurde renoviert. | a=die | p=die Fassaden | g=Stadt
instand setzen | Ausdruck | to restore, to repair | sie sind alle instand gesetzt worden | Das Haus wurde instand gesetzt. | l=expression | g=Stadt
Spezialität | Nomen | speciality | eine klassische sächsische Spezialität | Was ist die Spezialität des Hauses? | a=die | p=die Spezialitäten | g=Essen
Kolonialzeit | Nomen | colonial period | auch zur Kolonialzeit | Das Museum zeigt die Kolonialzeit kritisch. | a=die | p=(kein Plural) | l=extra | g=Geschichte
geschichtsreich | Adj. | steeped in history | Leipzig ist eine geschichtsreiche Stadt. | Rom ist sehr geschichtsreich. | l=extra | g=Geschichte
Glaskuppel | Nomen | glass dome | eine riesengroße Glaskuppel | Auf dem Reichstag ist eine Glaskuppel. | a=die | p=die Glaskuppeln | l=extra | g=Stadt
hautnah | Adj. | at close quarters | wo man hautnah an die Affen kommt | Hier erlebt man die Natur hautnah. | l=extra | g=Erlebnisse
geflasht sein | Ausdruck | to be blown away (colloquial) | Ich bin wirklich geflasht von der Stadt | Ich war total geflasht vom Konzert. | l=expression | g=Gefühle
""")
c.grammar_lib("lassen_veranlassen", ["Und heute lasse ich mir auch die Haare färben."],
 new=["Ich lasse mir die Haare schneiden.", "Wir lassen das Auto reparieren.", "Sie lässt sich ein Kleid nähen."],
 note="sich etwas machen lassen: someone else does it for you.", title_en="Ich lasse mir die Haare färben")
c.grammar_lib("passiv", ["sie sind alle instand gesetzt worden", "Bach wurde lange nicht gespielt"],
 new=["Die Häuser sind renoviert worden.", "Der Weihnachtsmarkt wird gerade aufgebaut.", "Bach wurde von Mendelssohn wiederentdeckt."],
 note="Perfect passive: sind … worden (not geworden); present: wird aufgebaut.", title_en="Passive: sind … instand gesetzt worden")
finish(c, title_de="Leipzig, was machst du heute?", title_en="Leipzig, what are you doing today?",
 hook="Gym, Dutch lessons for love, a hairdresser, organ studies, a chemistry exam and a pastor's training: Cari and Janusch ask people in Leipzig about their day – and get tips: Eierschecke, the old coffee house, the Sandmännchen exhibition and the zoo.",
 outcomes=[("Ich erzähle, was ich heute mache und gemacht habe.", "I say what I'm doing and have done today."), ("Ich empfehle Sehenswürdigkeiten und Spezialitäten.", "I recommend sights and specialities."), ("Ich benutze „sich etwas machen lassen“.", "I use 'sich etwas machen lassen'."), ("Ich verstehe das Passiv im Perfekt.", "I understand the passive in the perfect tense.")],
 komm=["vom Tag erzählen", "empfehlen", "Pläne beschreiben"],
 intro="Cari and Janusch spontaneously take the train to Leipzig and ask people what they are doing today.", speakers=[("Cari", "presenter"), ("Janusch", "Easy German"), ("Passantinnen und Passanten", "Leipzig")], fmt="Street interviews.",
 before=["What are you doing today?", "What do you know about Leipzig?", "What would you recommend in your city?"],
 viewing=[("Where are Cari and Janusch?", "In Leipzig", "In Dresden", "In Erfurt", None), ("What do they ask?", "What people are doing today", "Where people work", "What people earn", None),
          ("What do several people recommend?", "Museums, the zoo and Eierschecke", "Shopping centres", "Nightclubs", None),
          ("Why is one woman learning Dutch?", "Her boyfriend is Dutch", "For work", "For a holiday", "Freund ist Holländer"),
          ("How often does one woman go to the hairdresser?", "Every three months", "Every week", "Once a year", "drei Monate"),
          ("What do the two music students study?", "Church music with organ", "Piano", "Jazz", "Orgel"),
          ("What is 'Eierschecke'?", "A Saxon cake with egg custard", "A soup", "A sausage", "Kuchen"),
          ("What is the Gondwanaland?", "A huge glass dome in the zoo", "A museum", "A park", "Glaskuppel")],
 tf=[("Eine Frau holt nach dem Essen die Kinder ab.", True, "„… hole ich die Kinder aus der Kita und aus der Schule ab.“", "Kinder"),
     ("Der Student hat zum Mittag aufwendig gekocht.", False, "„Nudeln mit Pesto.“", "Nudeln"),
     ("Die Frau aus dem IT-Unternehmen läuft gern zur Arbeit.", True, "„Ich laufe gern zur Arbeit.“", "laufe gern"),
     ("Mendelssohn hat Bach vergessen gemacht.", False, "„Mendelssohn hat Bach wiederentdeckt.“", "wiederentdeckt")],
 dialogues=[("Tipps für Leipzig", "Im Hotel. / At the hotel.", """Gast: Was sollte man in Leipzig unbedingt sehen?
Rezeption: Das Bachmuseum an der Thomaskirche und den Zoo.
Gast: Und was soll ich essen?
Rezeption: Unbedingt ein Stück Eierschecke!"""),
  ("Beim Friseur", "Telefon. / On the phone.", """Kundin: Ich möchte einen Termin. Ich möchte mir die Haare schneiden und färben lassen.
Friseur: Passt Ihnen Donnerstag um zehn?
Kundin: Ja, perfekt.
Friseur: Gut, dann bis Donnerstag!""")],
 open_task="Beschreiben Sie Ihren heutigen Tag (gemacht und geplant) und empfehlen Sie Besuchern Ihrer Stadt drei Dinge: ein Museum, eine Spezialität und einen Ort.",
 model="Heute Morgen war ich schwimmen und habe dann ein bisschen für die Uni gelernt. Mittags habe ich Nudeln gekocht. Heute Nachmittag lasse ich mir die Haare schneiden, und abends treffe ich eine Freundin. Wenn Sie nach Dresden kommen, empfehle ich Ihnen das Grüne Gewölbe, ein Stück Eierschecke und einen Spaziergang an der Elbe.",
 mission="Machen Sie eine Umfrage im Kurs: „Was machst du heute noch?“ und „Was empfiehlst du in deiner Stadt?“", starters=["Heute habe ich schon …", "Gleich gehe ich …", "Danach …", "Ich lasse mir …", "Ich empfehle Ihnen …"],
 memo=["Was machen Sie heute noch?", "Was haben Sie heute schon gemacht?", "Was empfehlen Sie in Ihrer Stadt?", "Welche Spezialität gibt es dort?"],
 culture=("Leipzig", "Leipzig in Saxony is known as a city of music, trade fairs and books. Johann Sebastian Bach worked for 27 years as cantor of the Thomaskirche, and the Gewandhaus Orchestra is one of the oldest in the world. In autumn 1989, the 'Monday demonstrations' in Leipzig were a key step towards the peaceful revolution and the fall of the Berlin Wall. Today Leipzig is one of Germany's fastest-growing cities and is sometimes called 'the new Berlin'. 'Zum Arabischen Coffe Baum' is one of the oldest coffee houses in Europe."),
 pron="ue", pron_items=[("die Eierschecke", "EI-er-sche-cke"), ("der Stadtrundgang", "STADT-rund-gang"), ("anspruchsvoll", "AN-spruchs-voll"), ("hautnah", "HAUT-nah")])
