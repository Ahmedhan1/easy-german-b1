"""ep165 – Are You A Good Person? | Easy German 554"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(165, "fqtA8nASKRs", "Are You A Good Person? | Easy German 554", 817, ads=[(329, 416, "Membership plug"), (797, 817, "Outro")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Janusch, bist du ein guter Mensch?"), (J, "Ich bemühe mich."), (K, "Diese Antwort hat zu lange gebraucht! Ich hoffe, die Menschen auf der Straße sind schneller. Wir möchten heute mal fragen, ob die Menschen sich hier auf der Straße in Berlin für gute Menschen halten, und was ist das überhaupt, ein guter Mensch? Los geht's!", unc("Order of lines rearranged slightly")),
 (K, "Sind Sie ein guter Mensch?"), (P, "Ja."), (P, "Überwiegend, ich hoffe schon. An einigen Tagen wahrscheinlich mehr als an anderen."),
 (P, "Also ich glaube, es gibt überhaupt keine Guten. Es gibt immer Yin und Yang. Gut und Schlecht ist beieinander."),
 (P, "Ich weiß es gar nicht genau. Ich glaube schon. Also ich versuche auf jeden Fall, der beste Mensch zu sein, der ich sein kann."),
 (P, "Es kommt drauf an, wie du „gut“ definierst, aber ich bemühe mich, ein guter Mensch zu sein."),
 (P, "Ich würde sagen, das liegt an den Menschen, die mich kennen, ob sie denken, dass ich ein guter Mensch bin. Aber ich versuche auf jeden Fall immer, ein besserer Mensch zu werden."),
 (P, "Oh mein Gott! Ich versuche, ein guter Mensch zu sein. Ob ich ein guter Mensch bin, weiß ich nicht. Ich hoffe."),
 (P, "Was ist ein guter Mensch? Ein Kanadier! Dann bin ich ein guter Mensch.", unc("Learner, joking")),
 (P, "Das ist eine gute Frage, und ich weiß gar nicht, ob man selbst diese Frage beantworten kann, oder ob es vielleicht sogar fast besser wäre, andere Leute zu fragen, ob man ein guter Mensch ist. Aber ich hoffe, dass ich ein guter Mensch bin."),
 (K, "Ist sie ein guter Mensch?"), (P, "Ich muss überlegen …"), (K, "Zu lange überlegt – durchgefallen!"), (P, "Nein, ich glaube, sie ist ein Engel.", unc("Partly unclear")),
 (K, "Sind Sie ein guter Mensch?"), (P, "Ich glaube schon, ja."), (K, "Und was machen Sie dafür? Machen Sie was Aktives?"),
 (P, "Ja, ich engagiere mich im Verein. Ich bin 80 Jahre, und seit 25 Jahren mache ich die Männergymnastik im Verein."), (K, "Fantastisch! Das sieht man Ihnen an. Muss ich auch anfangen, jetzt langsam."),
 (K, "Versuchen Sie, ein guter Mensch zu sein?"), (P, "Ja, das versuche ich. Insbesondere wenn ich Auto fahre, lasse ich Leute über die Straße. Ich sage mir immer: die gute Tat des Tages, und Ähnliches."),
 (K, "Und was sind deine Strategien? Was machst du in diese Richtung?"), (P, "Ich würde sagen, ich versuche, aktiv höflich zu sein zu Leuten. Ich glaube, das habe ich früher nicht gemacht. Das kam auf jeden Fall dazu, je älter man wird. Und damit kommt man, glaube ich, schon ganz gut weiter."),
 (K, "Was tust du, um ein guter Mensch zu sein?"), (P, "Ich versuche, so nachhaltig wie möglich zu leben und eine positive Energie an meine Mitmenschen zu vermitteln."), (P, "Ich versuche, meinen Mitmenschen ihren Freiraum zu geben, dass sie ihr Leben so führen können, wie sie es führen möchten.", unc("Partly unclear")),
 (P, "Ich bin Rentnerin, und ich gehe jetzt wieder an die Schule und mache das umsonst und helfe Kindern beim Lesenlernen."), (K, "Das ist doch toll, oder?"),
 (P, "Ja, das ist doch toll. Unheimlich viel Spaß. Aber das ist nicht nur, weil ich jetzt ein guter Mensch bin, sondern ich habe Spaß dabei."), (K, "Ja, das ist doch die perfekte Situation, dass das, was ich tue, anderen Menschen nutzt und mir Spaß macht."),
 (K, "Welche Strategien verfolgt ihr auf diesem Weg, bei diesem Versuch?"), (P, "Erst mal zu gucken, dass es mir selber gut geht, Strategien zu entwickeln, um dann eben die Kraft und die Energie zu haben, auch anderen zu helfen und sie zu unterstützen."),
 (P, "Ich versuche, meine Zeit zu teilen, und ich engagiere mich zum Beispiel ehrenamtlich. Ich arbeite in einem Sozialunternehmen. Da geht's auch um die Natur, um Bildung, um Dinge weitergeben, also um wichtige Sachen, nicht nur um mich.", unc("Partly unclear")),
 (P, "Ich verbringe sehr viel Zeit mit Persönlichkeitsentwicklung. Es geht um Atmung, es geht um Meditation, und eine meiner größten Errungenschaften war, dass ich dieses Jahr mit einer schlechten Gewohnheit aufgehört habe. Und das macht mich definitiv zu einem besseren Mann und Menschen.", unc("Alcohol reference generalised")),
 (P, "Ich glaube, wenn man das Gute in anderen Menschen sieht, nicht nur immer Nachteile, sondern auch das Gute in anderen Menschen. Es gibt natürlich Menschen, die sind resistent gegen alles Gute. Das sind Kriminelle im wahrsten Sinne des Wortes, und sie werden sich nie ändern. Das ist vielleicht auch krankhaft.", unc("Partly unclear")),
 (K, "Und was ist ein guter Mensch?"),
 (P, "Ich denke, ein guter Mensch ist jemand, der auch seine Bedürfnisse mal hintenanstellen kann, der die Fähigkeit besitzt, sich in andere Menschen und ihre Gefühle hineinzuversetzen, und sich aber dabei auch selbst nicht vergisst. Ich glaube, ein guter Mensch kann nur jemand sein, der auch für sich selbst sorgen kann."),
 (P, "Dass man sich zurückstellt und andere respektiert."),
 (P, "Ein guter Mensch ist jemand, der hilfsbereit ist, zuvorkommend, seiner geregelten Arbeit nachgeht, sein Einkommen hat, seine Kinder versorgt, also Familie, wenn vorhanden, und sich so im Allgemeinen gesellschaftlich engagiert. Dass man nach den Grundprinzipien, die in allen Weltreligionen im Grunde vermittelt werden und die auch alle sehr ähnlich sind, sich daran hält und danach lebt.", unc("Partly unclear")),
 (P, "Ein guter Mensch ist der, der sich an die jeweilige Lebenssituation anpassen kann und eben auch an die Menschen, so unterschiedlich wie sie sind. Jeder Mensch ist anders, und mit all diesen Andersartigkeiten umzugehen und zu leben – das heißt nicht, dass ich immer alles gutheißen muss, aber dass ich den Menschen so, wie er ist, akzeptiere."),
 (K, "Was ist das eigentlich, ein guter Mensch? Macht dieser Begriff überhaupt Sinn? Bedeutet das etwas?"),
 (P, "Das kommt ganz drauf an, wem du folgst. Du kannst es in der aktuellen politischen Debatte als Schimpfwort sehen: „Gutmenschen“. Das sind Populisten, die das gerne benutzen und andere damit beschimpfen. Aber im Sinne der alten Philosophen und, sage ich mal, der alten deutschen Poeten ist das Gutmenschentum durchaus ein sinnvoller Beitrag zur Gesellschaft. Ich mache mir Gedanken über mich, ich mache mir Gedanken über meine Mitmenschen, und das ist durchaus sinnvoll.", unc("Partly unclear")),
 (K, "Was bedeutet dieser Begriff, ein guter Mensch? Ist das Blödsinn eigentlich, oder gibt es so was?"),
 (P, "Für mich ist das kein Blödsinn, weil ich finde, dass wir alle eine Verantwortung dafür tragen, dass wir sozial gut miteinander klarkommen, dass wir die Mutter Erde nicht zu sehr ausrauben, was wir gerade machen. Und eben die Verantwortung: Wenn wir selber in Frieden leben und ein Dach über dem Kopf haben, genug zu essen haben, finde ich, verpflichtet es schon dazu, auch der Gesellschaft was zurückzugeben. Und für mich persönlich bedeutet „guter Mensch“ auch, dass ich mir immer selber in die Augen schauen kann und dazu stehen kann, was ich mache."),
 (K, "Versuch bitte, uns eine Geschichte zu erzählen, wo du etwas Gutes getan hast, wo du selber gedacht hast: Ich bin stolz auf mich, das war gut."),
 (P, "Ich habe einen guten Freund, und der hat Depressionen, und den unterstütze ich regelmäßig in seinen schwierigen Phasen und probiere, für ihn da zu sein und ihn aufzubauen, ihn zu motivieren und da eine Hilfe zu sein."),
 (P, "Ach ja, genau: Sie war heute traurig, weil es ihr gestern nicht so gut ging, und da habe ich einen Strauß Blumen mitgebracht, Pfingstrosen."), (K, "Wunderschön, fantastisch! So eine kleine Sache und so viel Wirkung."),
 (K, "Was war eine gute Tat von Ihnen?"),
 (P, "Meine letzte gute Tat, denke ich, war der Umzug meiner Eltern ins barrierefreie Wohnen. Meine Eltern waren beide im Krankenhaus, alle beide krank, und wir als Kinder, also meine Schwester und ich, haben während der Zeit, als sie im Krankenhaus und in der Reha waren, den ganzen Umzug über die Bühne gebracht, sodass sie dann direkt in die neue Wohnung einziehen konnten, in das barrierefreie Wohnen. Sodass ich jetzt hoffe, dass sie noch ein paar schöne Jahre dort gemeinsam haben."),
 (P, "Ich glaube, so Kleinigkeiten, würde ich sagen: wenn man ab und zu mal jemandem hilft, einen Kinderwagen die U-Bahn-Treppe runterzutragen, so was zum Beispiel."),
 (P, "Ich habe lange Zeit Geflüchtete unterstützt und auch versucht, sie in ein Praktikum zu vermitteln und so weiter. Und das habe ich zweimal gemacht und auch sehr engen Kontakt gehabt mit diesen Menschen, und das hat mich total erfüllt, und es war für beide Seiten gut."),
 (P, "Mir fällt gerade eine Geschichte aus dem Urlaub ein. Da habe ich ein sehr heruntergekommenes Pferd entdeckt, und da habe ich halt alles dafür getan, um den Tierschutz zu aktivieren, dass sich um das Pferd gekümmert wird. Ich bin da jeden Tag hingefahren, habe es gefüttert und habe halt irgendwie versucht, dass diesem Pferd geholfen wird."), (K, "Ich hoffe, du hast es fleißig gefilmt und dann auf Instagram gepostet!"),
 (P, "Ich glaube, dass die aktuelle politische Lage durchaus von uns verlangt, dass wir Stellung beziehen, also zum Beispiel auf eine Demonstration gehen. Ich finde es auch ganz wichtig, auf die Straße zu gehen gegen die Klimakatastrophe. Da fühle ich auf jeden Fall, dass ich etwas tue. Und darüber hinaus habe ich mit meiner Firma wirklich Geld gespendet, und zwar einen vierstelligen Betrag, um ein YouTube-Projekt möglich zu machen, und das fand ich gut.", unc("Political details shortened")),
 (P, "Da gibt es vielleicht mehrere Geschichten, aber die letzte Geschichte ist von einem Freund, der an einem Gehirntumor gestorben ist, und den ich bis zu seinem Tod begleitet habe. Ich habe mit ihm im Bett Gymnastik gemacht, ich habe ihn nach Heidelberg zur Bestrahlung gebracht. Und das, glaube ich, war meine letzte gute Tat."),
 (K, "Jetzt wollen wir natürlich von euch wissen: Seid ihr gute Menschen? Schreibt uns einen Kommentar! Wir freuen uns, wir lesen eure Kommentare und diskutieren mit euch. Danke fürs Zusehen, tschüss, ciao!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin. Passers-by are not named. The membership plug is omitted. A reference to quitting alcohol is generalised and partisan details of a political answer are shortened (content policy).", "high"),
          (39, "jen und jaen", "Yin und Yang", "ASR", "high"), (117, "muse überlegt zu lange über so lange überlebt", "Ich muss überlegen … Zu lange überlegt", "ASR reconstruction", "low"),
          (286, "aufgehört habe alkohol zu trinken", "mit einer schlechten Gewohnheit aufgehört habe", "Alcohol reference generalised (content policy)", "high"), (465, "zu vorkommend", "zuvorkommend", "Spelling", "high"),
          (632, "pingstrosen", "Pfingstrosen", "Spelling", "high"), (649, "in reer", "in der Reha", "ASR", "medium"), (726, "proalestina oder gegen rechts", "(shortened)", "Partisan political detail shortened", "medium")]:
    c.log(*a)
vocab(c, """
sich bemühen | Verb, reflexiv | to make an effort | Ich bemühe mich. | Er bemüht sich sehr. | g=Charakter | f=bemüht sich – hat sich bemüht
sich halten für | Verb, reflexiv | to consider oneself | ob die Menschen sich hier auf der Straße in Berlin für gute Menschen halten | Er hält sich für sehr klug. | g=Meinung | f=hält sich – hat sich gehalten
überwiegend | Adv. | mainly, mostly | Überwiegend, ich hoffe schon. | Das Wetter war überwiegend sonnig. | g=Häufigkeit
es kommt darauf an | Ausdruck | it depends | Es kommt drauf an, wie du „gut“ definierst | Es kommt darauf an, wie viel Zeit wir haben. | l=expression | g=Meinung
sich engagieren | Verb, reflexiv | to get involved | ich engagiere mich im Verein | Sie engagiert sich für Tiere. | g=Gesellschaft | f=engagiert sich – hat sich engagiert
Verein | Nomen | club, association | ich engagiere mich im Verein | Ich bin im Sportverein. | a=der | p=die Vereine | g=Freizeit
die gute Tat | Ausdruck | the good deed | die gute Tat des Tages | Das war meine gute Tat für heute. | l=expression | g=Werte
nachhaltig | Adj. | sustainable | so nachhaltig wie möglich zu leben | Wir kaufen nachhaltige Produkte. | g=Umwelt
Mitmensch | Nomen | fellow human being | an meine Mitmenschen zu vermitteln | Respekt vor den Mitmenschen ist wichtig. | a=der | p=die Mitmenschen | g=Gesellschaft
Rentnerin | Nomen | pensioner (f.) | Ich bin Rentnerin | Meine Oma ist Rentnerin. | a=die | p=die Rentnerinnen | g=Arbeit | n=der Rentner
umsonst | Adv. | for free | und mache das umsonst | Der Eintritt ist umsonst. | g=Geld
ehrenamtlich | Adj. | voluntary | ich engagiere mich zum Beispiel ehrenamtlich | Sie arbeitet ehrenamtlich. | g=Arbeit
Errungenschaft | Nomen | achievement | eine meiner größten Errungenschaften | Das ist eine große Errungenschaft. | a=die | p=die Errungenschaften | l=extra | g=Erfolg
Bedürfnis | Nomen | need | der auch seine Bedürfnisse mal hintenanstellen kann | Jeder hat andere Bedürfnisse. | a=das | p=die Bedürfnisse | g=Gefühle
sich hineinversetzen in | Verb, trennbar, reflexiv | to put oneself in sb's shoes | sich in andere Menschen und ihre Gefühle hineinzuversetzen | Versetz dich mal in meine Lage! | l=extra | g=Gefühle | f=versetzt sich hinein – hat sich hineinversetzt
zuvorkommend | Adj. | courteous, obliging | zuvorkommend | Das Personal ist sehr zuvorkommend. | l=extra | g=Charakter
sich anpassen an | Verb, trennbar, reflexiv | to adapt to | der sich an die jeweilige Lebenssituation anpassen kann | Kinder passen sich schnell an. | g=Charakter | f=passt sich an – hat sich angepasst
gutheißen | Verb, trennbar | to approve of | dass ich immer alles gutheißen muss | Das kann ich nicht gutheißen. | l=extra | g=Meinung | f=heißt gut – hat gutgeheißen
Schimpfwort | Nomen | swear word, insult | als Schimpfwort sehen | „Idiot“ ist ein Schimpfwort. | a=das | p=die Schimpfwörter | g=Sprache
Verantwortung | Nomen | responsibility | dass wir alle eine Verantwortung dafür tragen | Ich übernehme die Verantwortung. | a=die | p=die Verantwortungen | g=Werte
ein Dach über dem Kopf | Ausdruck | a roof over one's head | ein Dach über dem Kopf haben | Viele Menschen haben kein Dach über dem Kopf. | l=expression | g=Wohnen
zu etwas stehen | Ausdruck | to stand by sth | und dazu stehen kann, was ich mache | Ich stehe zu meiner Entscheidung. | l=expression | g=Werte
über die Bühne bringen | Ausdruck | to get sth done | den ganzen Umzug über die Bühne gebracht | Wir haben das Projekt über die Bühne gebracht. | l=expression | g=Handlungen
barrierefrei | Adj. | accessible, step-free | in das barrierefreie Wohnen | Der Bahnhof ist barrierefrei. | g=Gesellschaft
Geflüchtete | Nomen | refugee | Ich habe lange Zeit Geflüchtete unterstützt | Die Stadt hilft Geflüchteten. | a=der/die | p=die Geflüchteten | g=Gesellschaft
erfüllen | Verb | to fulfil | das hat mich total erfüllt | Die Arbeit erfüllt mich. | g=Gefühle | f=erfüllt – hat erfüllt
""")
c.grammar_lib("je_desto", ["je älter man wird"],
 new=["Je älter man wird, desto höflicher wird man.", "Je mehr ich helfe, desto glücklicher bin ich.", "Je früher, desto besser."],
 note="je + comparative + verb at the end, desto + comparative + verb in position 2.", title_en="je älter, desto …")
c.grammar_lib("um_zu", ["um dann eben die Kraft und die Energie zu haben, auch anderen zu helfen", "um ein YouTube-Projekt möglich zu machen"],
 new=["Ich gehe an die Schule, um Kindern zu helfen.", "Sie spendet Geld, um Tiere zu schützen.", "Was tust du, um ein guter Mensch zu sein?"],
 note="um … zu + infinitive expresses purpose (same subject in both parts).", title_en="Purpose: um … zu")
finish(c, title_de="Bist du ein guter Mensch?", title_en="Are you a good person?",
 hook="'Ich bemühe mich' – Berliners answer a big question: Are you a good person? What do they do for it, what is a good person anyway, and what was their last good deed?",
 outcomes=[("Ich spreche über Werte und gutes Verhalten.", "I talk about values and good behaviour."), ("Ich erzähle von einer guten Tat.", "I tell about a good deed."), ("Ich definiere einen Begriff mit „jemand, der …“.", "I define a term with 'jemand, der …'."), ("Ich drücke Zweck mit „um … zu“ aus.", "I express purpose with 'um … zu'.")],
 komm=["Werte beschreiben", "definieren", "erzählen"],
 intro="Cari and Janusch ask people in Berlin whether they consider themselves good people and what they do for it.", speakers=[("Cari", "interviewer"), ("Janusch", "Easy German"), ("Passantinnen und Passanten", "Berlin")], fmt="Street interviews.",
 before=["Are you a good person?", "What was your last good deed?", "What makes someone a good person?"],
 viewing=[("What does Janusch answer?", "'Ich bemühe mich'", "'Ja, natürlich'", "'Nein'", None), ("What do many people say?", "They try to be good", "They are perfect", "They don't care", None),
          ("What is the last question?", "Tell a story about a good deed", "What is your job?", "Where do you live?", None),
          ("How old is the man who does gymnastics in a club?", "80", "60", "95", "80 Jahre"),
          ("What does the retired woman do?", "Helps children learn to read", "Works in a shop", "Teaches maths", "Lesenlernen"),
          ("What does 'Gutmensch' mean in political debate, according to one man?", "An insult", "A compliment", "A job", "Schimpfwort"),
          ("Which flowers did a man bring?", "Peonies", "Roses", "Tulips", "Pfingstrosen"),
          ("What did one woman do for her parents?", "Organised their move into accessible housing", "Bought them a car", "Took them on holiday", "barrierefreie")],
 tf=[("Eine Frau meint, man sollte vielleicht lieber andere fragen, ob man gut ist.", True, "„… besser wäre, andere Leute zu fragen …“", "andere Leute zu fragen"),
     ("Ein Autofahrer lässt Leute nie über die Straße.", False, "„… lasse ich Leute über die Straße.“", "lasse ich Leute"),
     ("Die Rentnerin hilft nur, weil sie ein guter Mensch ist.", False, "„… sondern ich habe Spaß dabei.“", "Spaß"),
     ("Eine Frau hat Geflüchtete in ein Praktikum vermittelt.", True, "„… im Praktikum zu vermitteln …“", "Praktikum")],
 dialogues=[("Die gute Tat", "Unter Freundinnen. / Between friends.", """Elif: Ich habe heute einer Frau mit dem Kinderwagen die Treppe runtergeholfen.
Jana: Wie nett! Die gute Tat des Tages.
Elif: Und du? Was machst du, um anderen zu helfen?
Jana: Ich engagiere mich ehrenamtlich in der Bibliothek."""),
  ("Was ist ein guter Mensch?", "Im Philosophiekurs. / In a philosophy class.", """Lehrer: Was ist für Sie ein guter Mensch?
Ana: Jemand, der sich in andere hineinversetzen kann.
Ben: Und jemand, der zu seinen Fehlern steht.
Lehrer: Je mehr wir darüber nachdenken, desto schwieriger wird es, oder?""")],
 open_task="Was ist für Sie ein guter Mensch? Schreiben Sie eine Definition mit „Ein guter Mensch ist jemand, der …“ und erzählen Sie von einer guten Tat (von Ihnen oder von jemandem, den Sie kennen).",
 model="Ein guter Mensch ist für mich jemand, der ehrlich ist, anderen hilft und sich in andere hineinversetzen kann. Er muss nicht perfekt sein, aber er sollte zu seinen Fehlern stehen. Letzten Winter hat mein Nachbar jeden Morgen den Schnee vor dem Haus einer älteren Frau weggeräumt, ohne dass sie ihn darum gebeten hat. Das finde ich eine wunderbare gute Tat.",
 mission="Machen Sie diese Woche jeden Tag eine kleine gute Tat und erzählen Sie am Ende im Kurs davon.", starters=["Ein guter Mensch ist jemand, der …", "Ich bemühe mich, … zu …", "Meine letzte gute Tat war …", "Ich engagiere mich …", "Es kommt darauf an, …"],
 memo=["Sind Sie ein guter Mensch?", "Was tun Sie für andere?", "Was war Ihre letzte gute Tat?", "Was ist für Sie ein guter Mensch?"],
 culture=("Ehrenamt in Deutschland", "Volunteering ('Ehrenamt') is very important in Germany: around 29 million people – more than a third of the population – volunteer in some way. They coach children in sports clubs, help in libraries, food banks ('Tafeln'), refugee support, the volunteer fire brigade ('Freiwillige Feuerwehr') or as reading mentors ('Lesepaten') in schools, like the retired woman in the video. Clubs ('Vereine') are the backbone of this culture: Germany has over 600,000 registered clubs."),
 pron="h", pron_items=[("hilfsbereit", "h is pronounced"), ("sich hineinversetzen", "h at the start"), ("ehrenamtlich", "h after e = long e, silent"), ("die Verantwortung", "ver-ANT-wor-tung")])
