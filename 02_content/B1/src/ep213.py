"""ep213 – How to start a conversation with strangers | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(213, "yv5ZHXAeN00", "How to Talk to Strangers in German | Easy German", 785, ads=[(399, 444, "Download offer"), (674, 785, "Role play in a bar (omitted) and outro")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Janusch, was haben wir heute vor?"), (J, "Heute wollen wir fremde Leute ansprechen und sie kennenlernen, und das Ganze sehr spontan."), (K, "Genau. Wir wollen herausfinden: Wie spricht man überhaupt jemanden auf Deutsch an? Und später im Video haben wir auch nützliche Ausdrücke für euch zusammengestellt, die ihr braucht, um neue Leute anzusprechen. Los geht's!"),
 (K, "Kannst du mir mal von einer Situation erzählen, in der du einen Menschen im echten Leben kennengelernt hast? Gerne auch im romantischen Kontext."),
 (P, "Da gibt es in Berlin täglich Situationen, in denen man Menschen kennenlernt. Ich habe einen Hund, und man wird ständig angequatscht, wenn man auf Menschen mit anderen Hunden trifft. Dann kommt man ins Gespräch. Das ist meistens nicht romantisch, aber eigentlich immer ganz cool."),
 (K, "Kannst du mir eine Situation erzählen, in der du jemanden in echt kennengelernt hast, also im Leben und nicht über soziale Medien oder eine Dating-App?", unc("App name generalised")),
 (P, "In Rom habe ich jemanden angesprochen und gesagt, dass er schöne Haare hat. Ich habe ihn auf Englisch angesprochen und dann seinen deutschen Akzent gehört. Am Ende haben wir Deutsch gesprochen, weil er witzigerweise auch aus Hamburg kam.", unc("Place name uncertain")),
 (P, "Ich bin ein recht wortkarger Mensch. Ich gehe nicht unbedingt auf Menschen zu und spreche sie einfach so an. Eher entsteht ein Gespräch aus dem Kontext heraus. Deswegen würde ich mich zuerst umgucken, was gerade los ist, das kommentieren und so ein Gespräch entstehen lassen. Aber wenn gerade nichts los ist, ist es ein bisschen schwierig.", unc("Partly unclear")),
 (P, "Ich bin eigentlich aus Wien. Da saßen wir auf einer Parkbank, eine ältere Dame und ich, und haben irgendwie angefangen, über die Enten zu reden, weil sie sie gefüttert hat. Irgendwie sind wir dann ins Gespräch gekommen und haben ein bisschen gequatscht."),
 (P, "Auf einer Party, einer 75-Jahr-Feier: Drei Freundinnen haben miteinander Geburtstag gefeiert, jede war 25. Da habe ich meinen jetzigen Partner kennengelernt. Wir wurden einander vorgestellt und sind dann eigentlich den ganzen Abend zusammengesessen."),
 (K, "Erinnerst du dich noch, wie du deinen letzten Partner kennengelernt hast?"), (P, "Das ist eine lange Geschichte, ich mache es kurz. Wir haben uns schon beim Jurastudium kennengelernt, aber damals kannten wir uns nicht so gut. Wir waren in der gleichen Bibliothek, und dann ist er reingekommen, und ich habe seine Energie total gespürt.", unc("Partly unclear")),
 (P, "Die üblichen Geschichten früher waren: Wenn man ausgegangen ist, hat man sich an den Tresen gestellt, sich ein Getränk bestellt, stand neben jemandem und hat gefragt: „Hallo, wie geht's dir? Wo kommst du denn her? Was machst du denn hier?“ Das waren die ersten Worte, die man mit jemandem gewechselt hat, und je nachdem, wie der reagiert hat, hat sich etwas entwickelt oder eben nicht."), (K, "Ich merke gerade, dass mich das total traurig macht, wenn ich das höre, weil es mal so war."),
 (K, "Sehr viele Menschen haben das Problem, dass sie nicht genau wissen, wie man Menschen anspricht. Wie ist überhaupt dieser erste Satz? Ich würde das super gerne mit Ihnen ausprobieren, als kleines Straßentheater. Stellen Sie sich vor, wir sind auf einer Party. Wie würden Sie das machen?"),
 (P, "Hey, du hast eine coole Tasche!"), (K, "Ja, danke. Die habe ich tatsächlich aus Kroatien, aus dem Urlaub."), (P, "Als Urlaubserinnerung? Das mache ich auch immer so, dass ich mir von einem bestimmten Ort irgendein Ding mitnehme."),
 (K, "Hallo! Ich bin gerade zu Besuch, ich besuche meinen Sohn, und ich wollte mal hören, wo man vielleicht etwas Schönes essen kann."), (P, "Essen kann man hier an jeder Ecke, besonders gut beim Vietnamesen. Hier an der Ecke gibt es ein Restaurant, das würde ich dir sofort empfehlen. Wo kommst du her?", unc("Restaurant name omitted")), (K, "Aus Flensburg."), (P, "Flensburg! Moin moin!"),
 (P, "Und wann willst du essen gehen?"), (K, "Ich dachte, vielleicht in der nächsten Stunde."), (P, "Hättest du was dagegen, wenn wir ein bisschen spazieren und dann zusammen etwas essen?"), (K, "Ja, gerne!"),
 (K, "Ein Ausdruck, der sehr hilfreich ist, wenn ihr zum ersten Mal mit einer Person sprechen möchtet, ist: „Du bist mir aufgefallen.“ Janusch, hast du diesen Satz schon mal benutzt, oder hat schon mal jemand diesen Satz zu dir gesagt?"),
 (J, "Nein, weder noch, und ich finde diesen Satz ein bisschen unbrauchbar. „Du bist mir aufgefallen“ – bist du jetzt ein Polizist, oder was?"), (K, "Na ja, im Positiven: „Du bist mir sympathisch aufgefallen. Du wirkst sympathisch.“"),
 (J, "Ich glaube, das würde eher eine Frau zu einem Mann sagen. Ich als Mann sage nie etwas zu einer Frau, ich traue mich nie."), (K, "Was würdest du denn sagen?"), (J, "Ich würde sagen: „Hey, bist du eine Touristin? Besuchst du Berlin? Was machst du in Berlin?“ Und dann würden wir wahrscheinlich kurz darüber reden. Oder es passiert auch, dass Leute mich ansprechen: „Easy German!“"), (K, "Das ist wohl eine andere Ausgangslage."),
 (P, "Hi, entschuldige, ich will dich eigentlich gar nicht stören, aber ich wollte fragen, ob du vielleicht Lust auf einen Kaffee hast."), (K, "Ah, hi! Wow, ich bin gerade voll überrascht. Wie heißt du?", unc("Names omitted")), (P, "Ich wohne hier um die Ecke. Und falls du jetzt Zeit hast oder ein anderes Mal: Du kannst meine Nummer nehmen."), (K, "Ich habe jetzt Zeit. Lass uns doch einen Kaffee trinken gehen!"),
 (P, "Hey, sorry, wenn ich gerade störe. Ich habe dich schon öfter hier gesehen, und ich dachte, du kommst mir sehr sympathisch vor. Ich dachte, ich spreche dich mal an."), (P, "Was ist heute dran? Arme, Beine, Rücken?"), (K, "Brust und Schultern, sagen wir. Und du?"), (P, "Beine."),
 (P, "Hast du heute noch viel vor?"), (K, "Ich muss nach dem Fitnessstudio noch arbeiten und bin später auch noch verabredet. Ich finde es wirklich toll, dass du mich ansprichst, aber ich muss sagen, ich habe kein Interesse."), (P, "Okay, verstehe."), (K, "Aber trotzdem, ich finde es richtig gut. Mach das weiter so!"), (P, "Okay, schön. Dann wünsche ich dir einen schönen Tag."),
 (P, "Schönen guten Tag. Ich bin hier in Berlin und suche ein schönes Café, um einen leckeren Kaffee zu trinken. Können Sie mir da etwas empfehlen?"), (K, "Hier gibt es alle 20 Meter ein Café. Da hinter der weißen Bank gibt es ein sehr gemütliches Café.", unc("Café name omitted")),
 (P, "Was hast du heute überhaupt vor?"), (K, "Ich werde hier noch ein bisschen bummeln."), (P, "Vielleicht essen wir was zusammen? Wir können uns ja später noch treffen, so gegen sieben."), (K, "Ja, 19 Uhr würde gehen."),
 (P, "Hey, du hast ein voll schönes Kleid, wollte ich nur sagen."), (K, "Ah, danke! Das ist tatsächlich von meiner Mama. Sie hat letztens ihren Kleiderschrank aussortiert. Und ich finde es voll witzig, dass du mich gerade ansprichst, weil du mir tatsächlich eben aufgefallen bist. Ich habe deine Haare gesehen: so eine schöne Haarfarbe!"),
 (P, "Danke! Wo fährst du hin?"), (K, "Ich bin gerade auf dem Weg nach Hamburg."), (P, "Wirklich? Ich auch! Ich fahre nach Hause. Vielleicht hast du lieber Lust, alleine im Zug zu sein, aber wenn du magst, können wir auch gerne zusammensitzen und ein bisschen quatschen."), (K, "Voll gerne. Ich brauche auch ein bisschen Zeit, um Musik zu hören, aber ein bisschen quatschen auch gerne."),
 (K, "Hallo! Kannst du mir vielleicht helfen? Wie komme ich zum Mauerpark?"), (P, "Das ist ganz einfach. Das sind ungefähr 70 Meter von hier geradeaus, und dann bist du automatisch da. Was willst du da machen?"), (K, "Ich dachte, ich gehe ein bisschen spazieren."), (P, "Dahinter ist ein leckerer Bäcker. Ich wohne nicht mehr in Berlin, sondern am Stadtrand, im Speckgürtel."),
 (K, "Darf ich mitkommen?"), (P, "Eigentlich nee. Ich habe meine Freundin lange nicht gesehen."), (K, "Ja, wenn du Zeit mit deiner Freundin brauchst, dann ist es was anderes."), (P, "Aber vielleicht sehen wir uns noch."),
 (K, "Und jetzt wollen wir von euch wissen: Wie würdet ihr jemanden zum allerersten Mal ansprechen? Schreibt es uns unten in die Kommentare."),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews and role plays about talking to strangers. Passers-by and role-play names are not given; app, restaurant and café names generalised; a role play in a bar about beer and the PDF plug are omitted.", "high"),
          (0, "janus", "Janusch", "ASR (name)", "high"), (63, "insta", "soziale Medien", "Brand generalised", "high"), (93, "wortk mensch", "wortkarger Mensch", "ASR", "high"), (278, "flying monkey restaurant", "ein Restaurant", "Name omitted", "high"), (452, "elisabeth / paulina / steffen / pauline", "(omitted)", "Names omitted", "high"), (547, "kauf dich glücklich", "ein Café", "Name omitted", "high"), (642, "speckgurtel", "Speckgürtel", "ASR", "high"), (674, "(bar role play: beer)", "(omitted)", "Alcohol theme omitted", "high")]:
    c.log(*a)
vocab(c, """
ansprechen | Verb, trennbar | to approach, to talk to | Heute wollen wir fremde Leute ansprechen | Er hat mich im Café angesprochen. | g=Kommunikation | f=spricht an – hat angesprochen
zusammenstellen | Verb, trennbar | to compile | nützliche Ausdrücke für euch zusammengestellt | Ich stelle eine Liste zusammen. | g=Organisation | f=stellt zusammen – hat zusammengestellt
anquatschen | Verb, trennbar | to chat up, to talk to (coll.) | man wird ständig angequatscht | Im Zug hat mich jemand angequatscht. | l=extra | g=Kommunikation | f=quatscht an – hat angequatscht
ins Gespräch kommen | Ausdruck | to get talking | Dann kommt man ins Gespräch. | Im Kurs bin ich mit ihr ins Gespräch gekommen. | l=expression | g=Kommunikation
wortkarg | Adj. | taciturn | ein recht wortkarger Mensch | Mein Opa ist sehr wortkarg. | l=extra | g=Charakter
füttern | Verb | to feed | weil sie sie gefüttert hat | Wir füttern die Enten. | g=Tiere | f=füttert – hat gefüttert
quatschen | Verb | to chat (coll.) | haben ein bisschen gequatscht | Wir haben stundenlang gequatscht. | g=Kommunikation | f=quatscht – hat gequatscht
vorstellen | Verb, trennbar | to introduce | Wir wurden einander vorgestellt | Darf ich dir meine Schwester vorstellen? | g=Kommunikation | f=stellt vor – hat vorgestellt
Tresen | Nomen | counter, bar | hat man sich an den Tresen gestellt | Er steht am Tresen. | a=der | p=die Tresen | g=Gastronomie
Worte wechseln | Ausdruck | to exchange words | die man mit jemandem gewechselt hat | Wir haben nur ein paar Worte gewechselt. | l=expression | g=Kommunikation
Urlaubserinnerung | Nomen | holiday souvenir | Als Urlaubserinnerung? | Das Foto ist eine schöne Urlaubserinnerung. | a=die | p=die Urlaubserinnerungen | g=Reisen
etwas dagegen haben | Ausdruck | to mind, to object | Hättest du was dagegen | Hast du was dagegen, wenn ich das Fenster öffne? | l=expression | g=Höflichkeit
auffallen | Verb, trennbar | to catch sb's eye | „Du bist mir aufgefallen.“ | Mir ist aufgefallen, dass du neue Schuhe hast. | g=Wahrnehmung | f=fällt auf – ist aufgefallen
unbrauchbar | Adj. | useless | ich finde diesen Satz ein bisschen unbrauchbar | Das alte Handy ist unbrauchbar. | g=Bewertung
sympathisch | Adj. | likeable, pleasant | Du wirkst sympathisch. | Deine Kollegin ist sehr sympathisch. | g=Charakter
wirken | Verb | to seem, to come across | Du wirkst sympathisch. | Du wirkst heute müde. | g=Wahrnehmung | f=wirkt – hat gewirkt
Ausgangslage | Nomen | starting point, situation | eine andere Ausgangslage | Die Ausgangslage ist schwierig. | a=die | p=die Ausgangslagen | l=extra | g=Situation
stören | Verb | to disturb | ich will dich eigentlich gar nicht stören | Störe ich? | g=Höflichkeit | f=stört – hat gestört
verabredet sein | Ausdruck | to have a date/appointment | bin später auch noch verabredet | Heute Abend bin ich mit Lisa verabredet. | l=expression | g=Freizeit
bummeln | Verb | to stroll | Ich werde hier noch ein bisschen bummeln. | Wir bummeln durch die Altstadt. | g=Freizeit | f=bummelt – ist gebummelt
aussortieren | Verb, trennbar | to sort out | ihren Kleiderschrank aussortiert | Ich sortiere alte Kleidung aus. | g=Haushalt | f=sortiert aus – hat aussortiert
Speckgürtel | Nomen | commuter belt | im Speckgürtel | Viele Familien ziehen in den Speckgürtel. | a=der | p=die Speckgürtel | l=extra | g=Wohnen
Stadtrand | Nomen | outskirts | am Stadtrand | Wir wohnen am Stadtrand. | a=der | p=die Stadtränder | g=Wohnen
""")
c.grammar_new("ansprechen_redemittel", "Jemanden ansprechen", "Starting a conversation",
 "To start a conversation with a stranger, Germans often (1) apologise for interrupting, (2) comment on the situation or pay a compliment, or (3) ask for help or a recommendation. A good follow-up is an open question. Politely declining is also part of it.",
 [["Funktion", "Redemittel"], ["Einstieg", "Entschuldige, ich will dich nicht stören, aber … / Sorry, wenn ich gerade störe …"], ["Kompliment", "Du hast eine coole Tasche! / Du hast ein schönes Kleid."], ["Hilfe / Tipp", "Kannst du mir helfen? / Können Sie mir etwas empfehlen?"], ["Weiterfragen", "Wo kommst du her? / Was machst du heute noch?"], ["Vorschlag", "Hättest du Lust auf einen Kaffee? / Hättest du was dagegen, wenn …?"], ["Ablehnen", "Ich finde es toll, dass du mich ansprichst, aber ich habe kein Interesse."]],
 ["ich will dich eigentlich gar nicht stören", "Hättest du was dagegen, wenn wir ein bisschen spazieren"],
 ["Entschuldigung, ist hier noch frei?", "Sorry, darf ich kurz fragen, wo du die Jacke her hast?", "Hättest du Lust, mal einen Kaffee zu trinken?"],
 "Use 'du' with people your age in informal places (parks, parties, gyms); with older people or in formal situations use 'Sie'.",
 [("Start politely: you want to ask a stranger for a café tip.", "Entschuldigung, können Sie mir ein Café empfehlen?"), ("Decline politely an invitation for coffee.", "Danke, das ist nett, aber ich habe leider keine Zeit.")])
c.grammar_lib("konj2_modal", ["Hättest du was dagegen", "Ich würde das super gerne mit Ihnen ausprobieren"],
 new=["Hättest du Lust auf einen Kaffee?", "Könntest du mir den Weg zeigen?", "Würdest du mir deine Nummer geben?"], title_en="Hättest du Lust …?")
finish(c, title_de="Fremde Leute ansprechen", title_en="How to talk to strangers in German",
 hook="How do you start a conversation with a stranger in German? People in Berlin tell how they met friends and partners in real life – at parties, in a library, on a park bench – and then Cari and Janusch try it out in role plays: compliments, café tips, a train to Hamburg and a polite 'no'.",
 outcomes=[("Ich spreche Fremde höflich an.", "I approach strangers politely."), ("Ich mache Komplimente und stelle offene Fragen.", "I pay compliments and ask open questions."), ("Ich schlage ein Treffen vor.", "I suggest meeting."), ("Ich lehne freundlich ab.", "I decline kindly.")],
 komm=["ansprechen", "Komplimente machen", "vorschlagen und ablehnen"],
 intro="Cari and Janusch ask people how they met others in real life and practise starting conversations in role plays.", speakers=[("Cari", "interviewer"), ("Janusch", "Easy German"), ("Passant/in", "passers-by")], fmt="Street interviews with role plays.",
 before=["Have you ever talked to a stranger?", "How did you meet your best friend?", "What's a good first sentence?"],
 viewing=[("Why do people often talk to the dog owner?", "Because of the dogs", "She's famous", "She sells things", "Hund"),
          ("Where was the man from Hamburg met?", "In Rome", "In Berlin", "In Vienna", "Rom"),
          ("What did the Viennese woman and the old lady talk about?", "The ducks", "The weather", "Books", "Enten"),
          ("Where did one woman meet her partner?", "At a 75th-anniversary party", "In a bar", "At work", "75-Jahr-Feier"),
          ("What does Janusch think of 'Du bist mir aufgefallen'?", "It sounds like a police officer", "It's perfect", "It's romantic", "Polizist"),
          ("What compliment is made first in the role play?", "A cool bag", "Nice shoes", "Beautiful eyes", "Tasche"),
          ("What does the woman at the gym say?", "She has no interest, but finds it great", "Yes, let's meet", "Go away", "kein Interesse"),
          ("Where are the two women travelling?", "To Hamburg", "To Munich", "To Flensburg", "Hamburg")],
 tf=[("Ein Mann findet, dass sich die Art des Kennenlernens verändert hat.", True, "„Die üblichen Geschichten früher waren …“", "früher"),
     ("Janusch spricht oft Frauen an.", False, "„Ich traue mich nie.“", "Ich traue mich nie."),
     ("Das Kleid ist von der Mutter.", True, "„Das ist tatsächlich von meiner Mama.“", "von meiner Mama"),
     ("Die Frau am Mauerpark nimmt Cari gerne mit.", False, "„Eigentlich nee.“", "Eigentlich nee.")],
 dialogues=[("Im Park", "Ansprechen. / Approaching.", """Jan: Entschuldige, ich will nicht stören, aber was ist das für ein Buch?
Lea: Ein Krimi aus Hamburg. Total spannend!
Jan: Ich lese auch gern Krimis. Kannst du ihn empfehlen?
Lea: Auf jeden Fall! Wenn du willst, leihe ich ihn dir mal."""),
  ("Nein, danke", "Im Café. / In a café.", """Max: Hättest du Lust, mal einen Kaffee mit mir zu trinken?
Sara: Das ist nett, dass du fragst, aber ich habe leider kein Interesse.
Max: Okay, kein Problem.
Sara: Trotzdem einen schönen Tag noch!""")],
 open_task="Erzählen Sie, wie Sie einen wichtigen Menschen (Freund, Partnerin, Kollegin) kennengelernt haben. Wer hat wen angesprochen? Was war der erste Satz? Was hat sich daraus entwickelt?",
 model="Meinen besten Freund habe ich in einem Zug von Wien nach München kennengelernt. Der Zug hatte eine Stunde Verspätung, und er hat gesagt: „Entschuldigung, wissen Sie, ob wir den Anschluss noch schaffen?“ Wir sind ins Gespräch gekommen und haben gemerkt, dass wir beide Gitarre spielen. Am Ende hat er gefragt: „Hättest du was dagegen, wenn wir Nummern austauschen?“ Seitdem sind wir befreundet – seit zehn Jahren!",
 mission="Sprechen Sie diese Woche eine fremde Person an – auf Deutsch, wenn möglich: Fragen Sie nach dem Weg, einer Empfehlung oder machen Sie ein Kompliment.", starters=["Entschuldigung, darf ich kurz fragen …?", "Du hast ein(e) schöne(n) …!", "Können Sie mir … empfehlen?", "Hättest du Lust auf …?", "Danke, aber …"],
 memo=["Wie haben Sie Ihren besten Freund kennengelernt?", "Sprechen Sie oft Fremde an?", "Was ist ein guter erster Satz?", "Wie lehnen Sie höflich ab?"],
 culture=("Kennenlernen in Deutschland", "Many Germans are reserved with strangers, especially in public transport, where people rarely talk to each other. Conversations start more easily in specific contexts: with dogs and children, in clubs ('Vereine'), at parties, in courses or at work. A friendly compliment is usually accepted, but it should be casual and not too personal. In northern Germany, a short 'Moin!' (hello) is a typical greeting at any time of day – the guest from Flensburg in the video uses it."),
 pron="melodie", pron_items=[("Entschuldigung, …", "steigend, Pause"), ("Hättest du Lust auf einen Kaffee?", "steigend am Ende"), ("Moin moin!", "fallend, freundlich"), ("Ich habe kein Interesse.", "fallend, ruhig")])
