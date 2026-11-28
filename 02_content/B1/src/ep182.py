"""ep182 – Düsseldorf, What Are You Doing Today? | Easy German 613"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(182, "UX4HnJue0fo", "Düsseldorf, What Are You Doing Today? | Easy German 613", 875, ads=[(391, 465, "Membership plug"), (844, 875, "Membership plug / outro")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Janusch, was hast du heute vor?"), (J, "Heute sind wir in Düsseldorf, und ich freue mich darauf, mit den Menschen zu plaudern. Wir fragen heute die Menschen in Düsseldorf: Was machst du heute? Was hast du vor? Los geht's!"),
 (J, "Was habt ihr heute schon gemacht?"), (P, "Wir waren am Rhein entlang spazieren, waren gerade eben im Café, haben Karten gespielt, und jetzt gehen wir wieder spazieren. Wir haben auch Früchte gekauft."), (J, "Toll! Und habt ihr gerade Ferien?"), (P, "Ja, genau, Semesterferien."), (J, "Was studierst du?"), (P, "Ich studiere Gesundheitsmanagement."), (P, "Und ich BWL."),
 (P, "Ich bin gerade erst in Düsseldorf angekommen. Davor waren wir Golf spielen bei Mettmann, und dann waren wir noch in Hattingen und haben die Altstadt besichtigt. Ich wohne in der Nähe von Frankfurt am Main.", unc("Partly unclear")),
 (J, "Was habt ihr heute schon gemacht?"), (P, "Geschlafen."), (J, "Bis wie viel Uhr?"), (P, "Bis 11 Uhr."), (J, "Das ist schon ordentlich."), (P, "Ich war heute Morgen einkaufen, in Drogerien und so."),
 (P, "Ich habe heute meine Wohnung geputzt und ein bisschen aufgeräumt."), (J, "Und warum?"), (P, "Damit es wieder sauber ist. Frühjahrsputz. Und ich habe mir was Leckeres gekocht: Kartoffeln mit Gemüse."),
 (P, "Wir waren im Museum und haben uns die Chagall-Ausstellung angeguckt. Das war sehr interessant. Dann haben wir uns den Medienhafen angeguckt, haben da einen Kaffee getrunken, und jetzt, bevor wir zurückfahren, wollten wir noch mal über die Kö laufen.", unc("A remark about bars is omitted")),
 (P, "Ich habe geschlafen, gefrühstückt, Mittag gegessen, und jetzt erledige ich eine Sache in der Stadt.", unc("Shop name omitted")),
 (J, "Was hast du heute erlebt? Wie hast du den Tag verbracht?"), (P, "Ich habe heute gearbeitet, und nach Feierabend bin ich mit dem Motorrad hergefahren zum Fortuna-Shop, und da habe ich meine Dauerkarte für die nächste Saison verlängert. Und jetzt mache ich mich wieder auf den Heimweg.", unc("A drink is omitted")),
 (J, "Ich dachte, du wärst auf dem Konzert von Guns N' Roses."), (P, "Nee, da habe ich keine Karten mehr gekriegt."), (J, "Wir haben gesehen, dass eine Menge Menschen vor einem Hotel warten, und ich habe nachgefragt, warum. „Guns N' Roses kommen gleich raus!“ Und wie steht Fortuna Düsseldorf? Dritte Liga? Vierte?"), (P, "Nee, zweite Liga, und in der nächsten Saison schaffen wir vielleicht den Aufstieg."),
 (J, "Was habt ihr heute gemacht?"), (P, "Bis jetzt eigentlich noch gar nichts. Gefrühstückt und hierhergefahren. Wir kommen aus Dortmund."), (J, "Und warum nach Düsseldorf?"), (P, "Ich hatte hier ein Vorstellungsgespräch."), (J, "Erzähl ein bisschen, nur das, was du erzählen kannst."), (P, "Ich wurde über meine ehemalige Chefin eingeladen. Es ist ein Job im Einzelhandel."), (J, "Und ist es gut gelaufen?"), (P, "Ich glaube, ja."),
 (P, "Wir sind aus Holland mit dem Auto gekommen. Wir sind um eins angekommen, haben im Hotel gegessen, und jetzt mache ich einen Spaziergang zu den Geschäften.", unc("Mix of Dutch and German, reconstructed")),
 (P, "Ich habe zuerst ein Fahrrad zurückgebracht und dann ein anderes gekauft."), (J, "Was bedeutet „zurückgebracht“?"), (P, "Ich habe es umgetauscht, denn es war nicht gut genug, es hat schon am Anfang ein bisschen Probleme gemacht. Dann habe ich es zurückgebracht, ein anderes ausgesucht, und dann bin ich nach Hause gefahren, am Standesamt vorbei, und da hat meine Nachbarin gerade geheiratet. Das war ein bisschen Zufall. Ich wusste, dass sie diese Woche heiraten würde, und dann habe ich sie dort getroffen, und wir haben noch ein bisschen gefeiert."),
 (P, "Ich war heute Morgen schwimmen, und danach bin ich ins Büro gefahren, habe den ganzen Tag gearbeitet, bis meine Freundin mich abgeholt hat, und jetzt gehen wir hier ein bisschen einkaufen und wahrscheinlich zum Stadtstrand."),
 (P, "Eigentlich nur Einkäufe, Essen und Trinken. Wir sind aus Belgien und sind heute einen Tag nach Düsseldorf gekommen."), (J, "Und wie kommt es, dass Sie quasi muttersprachlich Deutsch sprechen?"), (P, "Ich komme aus dem deutschsprachigen Teil von Belgien, und da ist meine Muttersprache Deutsch."),
 (P, "Also ich war heute in der Uni im Labor. Ich studiere Chemie und mache gerade meinen Bachelor in der organischen Chemie. Ich stelle Farbstoffe her, also Chemikalien, die noch nie jemand vorher hergestellt hat, und das ist faszinierend. Das klingt irgendwie besonderer, als es ist, denke ich."), (J, "Du findest das natürlich am aufregendsten, weil du sozusagen der Schöpfer bist."), (P, "Ja, eben. Niemand weiß, wie diese Chemikalie aussieht oder was sie macht, und es ist irgendwie toll, der Erste zu sein."), (J, "Das kann ich dir voll nachempfinden. Es ist magisch."),
 (J, "Und was gibt es hier in Düsseldorf? Was kann man hier erleben? Was kann man hier am besten machen?"), (P, "Düsseldorf ist eine lebendige Stadt. Man kann hier wirklich vieles unternehmen, besonders am Rhein, und gut essen. Außerdem haben wir hier einen schönen Turm, da kann man hochgehen.", unc("Beer recommendation omitted")),
 (P, "Ich würde Ihnen eine Rheinfahrt empfehlen. Nie falsch! Und dann sich die Museen anschauen. Da gibt es hier einige, die auch Qualität haben. Gerhard Richter war ja hier in Düsseldorf an der Kunstakademie, und noch andere gute Künstler. Das muss man gesehen haben, wenn man ein bisschen kunstaffin ist.", unc("Partly unclear")),
 (P, "Die Altstadt auf jeden Fall besuchen. Man nennt sie ja „die längste Theke der Welt“, weil da auf einem Quadratkilometer ganz viele Restaurants und Bars sind."),
 (P, "Also ich finde es immer schön, hier an der Rheinpromenade entweder zu sitzen oder einfach langzulaufen und spazieren zu gehen, und generell den Rheinturm und den Hofgarten. Und einfach ein bisschen in der Innenstadt rumlaufen, da entdeckt man eigentlich immer was Neues. Man kann einfach die Atmosphäre der Stadt aufnehmen."),
 (P, "Typisch für Düsseldorf: eine sehr saubere, schöne Stadt, die Hauptstadt von Nordrhein-Westfalen. Sehr angenehme Leute hier, alle sehr freundlich, sogar ausländerfreundlich."),
 (J, "Kann man in Düsseldorf gut shoppen?"), (P, "Ja, natürlich, schauen Sie selbst. Sehr elegant. Es kommt natürlich auf den eigenen Geschmack an. Es gibt Geschäfte mit Kundenberatung, und es gibt Geschäfte, wo Sie sich selbst bedienen können. Dann müssen Sie entscheiden, ob Sie sich, auch finanziell, bedienen lassen wollen.", unc("Partly unclear")),
 (J, "Gibt es in Düsseldorf eine Clubkultur?"), (P, "Ja, mit Sicherheit. Nicht ganz so wie vielleicht in der Nachbarstadt Köln, aber mit Sicherheit auch in Düsseldorf."), (J, "Wohin gehst du, wenn du entspannen und dich bewegen willst?"), (P, "Vielleicht in einen Jazzclub oder irgendwo in einen Technoclub. Also ich gehe eher nach Köln, die Düsseldorfer werden mich jetzt hassen. Ich finde, da ist die Party-Community ein bisschen geschützter und aufgeschlossener.", unc("Partly unclear")),
 (J, "Und was habt ihr heute noch vor? Es ist schon fast Abend."), (P, "Wir gehen noch shoppen."), (J, "Und wer von euch shoppt wirklich?"), (P, "Ich. Ich habe mir gerade noch mal die gleichen Schuhe gekauft. Ich habe ungefähr 30 Paar Schuhe zu Hause, laufe aber nur in diesen.", unc("Drink and shop names omitted")), (J, "Ich hoffe, du hast nicht 30-mal das gleiche Paar!"),
 (J, "Die Woche hat angefangen. Wie sieht Ihre Woche aus? Was werden Sie diese Woche unternehmen?"), (P, "Wir sind selbst Gastronomen in Ostbelgien, also wir haben jetzt nur Arbeit in der Gastronomie. Das ist jede Menge Arbeit, zumal bei dem Wetter, und bei uns ist es auch sehr touristisch.", unc("Names of their businesses omitted")),
 (P, "Jetzt fahre ich mit zu meiner Freundin, dann fahre ich nach Hause, dann gehe ich noch in ein Konzert, dann habe ich meine Enkel zu betreuen. Also, es ist alles voll."), (J, "Sie sind zwar Rentnerin, aber Sie langweilen sich nicht."), (P, "Nein."),
 (P, "Wir haben noch die ganze Woche Urlaub. Hier in Düsseldorf, dann fahren wir noch nach Neuss und dann Richtung Holland und besichtigen Sachen: Schlösser, Burgen, Klöster."),
 (P, "Ich ziehe diese Woche um."), (J, "Das ist ein Ereignis! Hast du viele Freunde, die dir dabei helfen?"), (P, "Viele Onkel! Und sonst bin ich noch ein paar Tage im Urlaub und mache wahrscheinlich was mit Freunden, jeden Tag an den See fahren."),
 (P, "Übermorgen ist Feiertag, da ist die Woche schon quasi vorbei. Ich genieße die ganze Woche das Wetter mit Freunden und Familie. Wir fahren zum See."), (J, "Voll schön!"),
 (K, "Zwei erfolgreiche Tage in Düsseldorf gehen zu Ende. Janusch, was nimmst du mit?"), (J, "Ich nehme viele schöne Erinnerungen mit.", unc("Reference to local beer omitted")),
 (K, "Und jetzt wollen wir von euch wissen: Was habt ihr heute noch vor? Was sind eure Pläne? Schreibt uns einen Kommentar auf Deutsch, das ist gut zum Deutschüben. Tschüss und bis nächstes Mal, ciao!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Düsseldorf about people's day. Passers-by are not named. References to beer (Altbier), cocktails and pubs and several shop names are omitted (content policy). The membership plug is omitted.", "high"),
          (22, "rein entlang", "am Rhein entlang", "ASR", "high"), (114, "schagalusstellung", "Chagall-Ausstellung", "ASR", "high"), (132, "über die köh", "über die Kö", "Spelling (Königsallee)", "high"),
          (137, "zu der längsten theke der welt", "(omitted)", "Bar reference omitted here", "medium"), (156, "zu saturn", "(omitted)", "Shop name omitted", "high"), (181, "im ürigen erfrischung genommen", "(omitted)", "Pub/drink reference omitted", "high"),
          (479, "gutes bier ... berühmte alt", "(omitted)", "Alcohol reference omitted", "high"), (686, "vielleicht ein cocktail trinken", "(omitted)", "Alcohol reference omitted", "high"), (702, "beim foodlocker", "(omitted)", "Shop name omitted", "high"), (838, "düsseldorfer altbier", "(omitted)", "Alcohol reference omitted", "high")]:
    c.log(*a)
vocab(c, """
vorhaben | Verb, trennbar | to plan, to intend | Janusch, was hast du heute vor? | Was hast du am Wochenende vor? | g=Planung | f=hat vor – hat vorgehabt
Semesterferien | Nomen (Pl.) | university holidays | Semesterferien. | In den Semesterferien arbeite ich. | a=die | p=(Plural) | g=Studium
besichtigen | Verb | to visit, to tour | und haben die Altstadt besichtigt | Wir besichtigen das Schloss. | g=Reisen | f=besichtigt – hat besichtigt
ordentlich | Adj. | proper, decent; tidy | Das ist schon ordentlich. | Sein Zimmer ist immer ordentlich. | g=Bewertung
Frühjahrsputz | Nomen | spring cleaning | Frühjahrsputz. | Am Samstag mache ich Frühjahrsputz. | a=der | p=(kein Plural) | g=Haushalt
nach Feierabend | Ausdruck | after work | nach Feierabend bin ich mit dem Motorrad hergefahren | Nach Feierabend gehe ich joggen. | l=expression | g=Arbeit
Dauerkarte | Nomen | season ticket | da habe ich meine Dauerkarte für die nächste Saison verlängert | Er hat eine Dauerkarte für den Verein. | a=die | p=die Dauerkarten | g=Sport
Aufstieg | Nomen | promotion (sport); rise | schaffen wir vielleicht den Aufstieg | Der Verein feiert den Aufstieg. | a=der | p=die Aufstiege | g=Sport
Vorstellungsgespräch | Nomen | job interview | Ich hatte hier ein Vorstellungsgespräch. | Wie war dein Vorstellungsgespräch? | a=das | p=die Vorstellungsgespräche | g=Arbeit
Einzelhandel | Nomen | retail | Es ist ein Job im Einzelhandel. | Sie arbeitet im Einzelhandel. | a=der | p=(kein Plural) | g=Arbeit
umtauschen | Verb, trennbar | to exchange (goods) | Ich habe es umgetauscht | Kann ich die Hose umtauschen? | g=Einkaufen | f=tauscht um – hat umgetauscht
Standesamt | Nomen | registry office | am Standesamt vorbei | Sie haben am Standesamt geheiratet. | a=das | p=die Standesämter | g=Behörden
Zufall | Nomen | coincidence | Das war ein bisschen Zufall. | Was für ein Zufall! | a=der | p=die Zufälle | g=Alltag
muttersprachlich | Adj. | native-speaker | dass Sie quasi muttersprachlich Deutsch sprechen | Sie spricht muttersprachlich Englisch. | l=extra | g=Sprache
Farbstoff | Nomen | dye | Ich stelle Farbstoffe her | Das Essen enthält keine Farbstoffe. | a=der | p=die Farbstoffe | l=extra | g=Wissenschaft
herstellen | Verb, trennbar | to produce, to manufacture | die noch nie jemand vorher hergestellt hat | Die Firma stellt Autos her. | g=Wirtschaft | f=stellt her – hat hergestellt
nachempfinden | Verb, trennbar | to relate to, to empathise | Das kann ich dir voll nachempfinden. | Ich kann deine Freude nachempfinden. | l=extra | g=Gefühle | f=empfindet nach – hat nachempfunden
Rheinfahrt | Nomen | boat trip on the Rhine | Ich würde Ihnen eine Rheinfahrt empfehlen. | Wir machen eine Rheinfahrt nach Köln. | a=die | p=die Rheinfahrten | g=Reisen
kunstaffin | Adj. | interested in art | wenn man ein bisschen kunstaffin ist | Sie ist sehr kunstaffin. | l=extra | g=Kultur
Theke | Nomen | counter, bar | „die längste Theke der Welt“ | Bestell an der Theke! | a=die | p=die Theken | g=Gastronomie
Promenade | Nomen | promenade | hier an der Rheinpromenade | Wir spazieren auf der Promenade. | a=die | p=die Promenaden | g=Stadt
sich bedienen | Verb, reflexiv | to help oneself | wo Sie sich selbst bedienen können | Bitte bedienen Sie sich! | g=Einkaufen | f=bedient sich – hat sich bedient
Gastronom | Nomen | restaurateur | Wir sind selbst Gastronomen | Mein Onkel ist Gastronom. | a=der | p=die Gastronomen | l=extra | g=Berufe
betreuen | Verb | to look after | dann habe ich meine Enkel zu betreuen | Sie betreut kleine Kinder. | g=Familie | f=betreut – hat betreut
Ereignis | Nomen | event | Das ist ein Ereignis! | Die Hochzeit war ein großes Ereignis. | a=das | p=die Ereignisse | g=Alltag
""")
c.grammar_lib("perfekt_praeteritum", ["Ich habe zuerst ein Fahrrad zurückgebracht und dann ein anderes gekauft.", "Ich war heute Morgen schwimmen"],
 new=["Ich war heute einkaufen.", "Wir haben die Altstadt besichtigt.", "Ich bin mit dem Motorrad hergefahren."],
 note="Perfekt with haben or sein (movement: gefahren, gegangen); war + infinitive for activities (schwimmen, einkaufen).", title_en="What I did today: Perfekt and war + infinitive")
c.grammar_lib("um_zu", ["Damit es wieder sauber ist."],
 new=["Ich putze, damit die Wohnung sauber ist.", "Ich fahre nach Düsseldorf, um ein Vorstellungsgespräch zu haben.", "Wir gehen früh, damit wir den Zug bekommen."],
 note="damit (different or same subject, verb at the end) vs. um … zu (same subject only).", title_en="damit vs. um … zu")
finish(c, title_de="Düsseldorf, was machst du heute?", title_en="Düsseldorf, what are you doing today?",
 hook="A walk along the Rhine, a Chagall exhibition, a job interview, a neighbour's wedding, a chemistry lab: Cari and Janusch ask people in Düsseldorf about their day – and what you should see in the city.",
 outcomes=[("Ich erzähle, was ich heute gemacht habe.", "I say what I did today."), ("Ich spreche über Pläne für den Tag und die Woche.", "I talk about plans for the day and week."), ("Ich empfehle Sehenswürdigkeiten.", "I recommend sights."), ("Ich unterscheide damit und um … zu.", "I distinguish damit and um … zu.")],
 komm=["vom Tag erzählen", "Pläne beschreiben", "empfehlen"],
 intro="The Easy German team spends two days in Düsseldorf, the capital of North Rhine-Westphalia, and asks people what they are doing today.", speakers=[("Cari", "presenter"), ("Janusch", "interviewer"), ("Passantinnen und Passanten", "Düsseldorf")], fmt="Street interviews.",
 before=["What have you done today?", "What do you plan this week?", "What do you know about Düsseldorf?"],
 viewing=[("In which city are they?", "Düsseldorf", "Cologne", "Dortmund", None), ("What does Janusch ask?", "What people are doing today", "Where they work", "How old they are", None),
          ("Which river is important in Düsseldorf?", "The Rhine", "The Elbe", "The Spree", None),
          ("Which exhibition did a couple visit?", "Chagall", "Picasso", "Monet", "Chagall"),
          ("Why did one man come from Dortmund?", "A job interview", "A concert", "A football match", "Vorstellungsgespräch"),
          ("What happened at the registry office?", "Her neighbour was getting married", "She got married", "She lost her bike", "geheiratet"),
          ("Why does the Belgian woman speak German?", "She is from the German-speaking part of Belgium", "She studied in Germany", "Her husband is German", "deutschsprachigen Teil"),
          ("What does the chemistry student make?", "New dyes", "Medicine", "Food", "Farbstoffe")],
 tf=[("Die zwei Studentinnen haben gerade Semesterferien.", True, "„Ja, genau, Semesterferien.“", "Semesterferien"),
     ("Fortuna Düsseldorf spielt in der ersten Liga.", False, "„… zweite Liga …“", "zweite Liga"),
     ("Die Rentnerin langweilt sich, weil sie nichts zu tun hat.", False, "„Also, es ist alles voll.“", "alles voll"),
     ("Düsseldorf ist die Hauptstadt von Nordrhein-Westfalen.", True, "„… die Hauptstadt von Nordrhein-Westfalen.“", "Hauptstadt")],
 dialogues=[("Tagesplan", "Am Telefon. / On the phone.", """Mia: Was hast du heute schon gemacht?
Tom: Ich war schwimmen und dann im Büro. Und du?
Mia: Ich habe Frühjahrsputz gemacht, damit die Wohnung wieder sauber ist.
Tom: Super! Hast du heute Abend schon was vor?"""),
  ("Tipps für Düsseldorf", "Im Hotel. / At the hotel.", """Gast: Was kann man in Düsseldorf unternehmen?
Rezeption: Ich empfehle eine Rheinfahrt und einen Spaziergang an der Promenade.
Gast: Und Museen?
Rezeption: Unbedingt! Wenn Sie kunstaffin sind, gibt es hier tolle Ausstellungen.""")],
 open_task="Beschreiben Sie Ihren heutigen Tag (oder gestern) und Ihre Pläne für den Rest der Woche. Empfehlen Sie Besuchern drei Dinge in Ihrer Stadt.",
 model="Heute Morgen war ich joggen, und danach habe ich gefrühstückt. Dann bin ich ins Büro gefahren und habe bis fünf gearbeitet. Nach Feierabend war ich noch einkaufen. Morgen habe ich ein Vorstellungsgespräch, und am Wochenende fahre ich zu meinen Eltern. Wenn Sie meine Stadt besuchen, empfehle ich Ihnen die Altstadt, das Kunstmuseum und eine Bootsfahrt auf dem Fluss.",
 mission="Machen Sie eine Mini-Umfrage: Fragen Sie drei Personen „Was hast du heute schon gemacht?“ und „Was hast du heute noch vor?“", starters=["Heute Morgen war ich …", "Danach habe ich …", "Nach Feierabend …", "Diese Woche werde ich …", "Ich empfehle Ihnen …"],
 memo=["Was haben Sie heute schon gemacht?", "Was haben Sie heute noch vor?", "Was planen Sie diese Woche?", "Was empfehlen Sie in Ihrer Stadt?"],
 culture=("Düsseldorf", "Düsseldorf on the Rhine is the capital of North Rhine-Westphalia, Germany's most populous state. It is known for fashion and luxury shopping on the Königsallee ('Kö'), modern architecture in the MedienHafen, its famous art academy (Joseph Beuys and Gerhard Richter taught or studied there) and a large Japanese community. The old town is nicknamed 'die längste Theke der Welt' because of its many restaurants and bars. Like Cologne, Düsseldorf celebrates Carnival – and the two cities have a friendly rivalry."),
 pron="ue", pron_items=[("Düsseldorf", "DÜS-sel-dorf, short ü"), ("das Vorstellungsgespräch", "VOR-stel-lungs-ge-spräch"), ("der Frühjahrsputz", "FRÜH-jahrs-putz"), ("muttersprachlich", "MUT-ter-sprach-lich")])
