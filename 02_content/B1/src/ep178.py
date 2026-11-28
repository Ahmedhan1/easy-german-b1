"""ep178 – At the Pharmacy in Slow German | Super Easy German 280"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(178, "CtxKpeYfKvw", "At the Pharmacy in Slow German | Super Easy German 280", 862, ads=[(363, 407, "Membership plug"), (838, 862, "Outro")])
K, J, A = "Cari", "Janusch", "Apothekerin"
c.U = [
 (K, "Wir gehen heute in eine Apotheke. Janusch, wo sind wir?"), (J, "Wir sind in Berlin, in einer Apotheke. Wir zeigen euch jetzt, wie eine typisch deutsche Apotheke aussieht. Los geht's!", unc("Pharmacy name omitted")),
 (K, "Janusch, alle Apotheken in Deutschland erkennt man an diesem Zeichen: das rote A. Immer wenn ihr dieses Zeichen seht, wisst ihr: Da ist eine Apotheke. Und was ist das andere Zeichen?"), (J, "Das grüne Kreuz. Das ist ein internationales Zeichen, und das gilt quasi überall."),
 (K, "Gucken wir uns die Öffnungszeiten an. Diese Apotheke hat jeden Tag von 8 bis 24 Uhr auf. Janusch, ist das normal?"), (J, "Nein, das ist überhaupt nicht normal. Das ist sehr speziell, und ich wusste es selber nicht. Ich freue mich sehr, dass ich das entdeckt habe."),
 (K, "Jetzt kannst du jeden Tag zur Apotheke gehen."), (J, "Ja, es ist schon oft genug bei uns passiert, dass wir sonntags gesucht haben, welche Apotheke gerade Dienst hat. Jetzt komme ich einfach hierher."),
 (K, "Normalerweise haben Apotheken am Sonntag und am Feiertag geschlossen. Es gibt aber immer Notdienste. Janusch, wir gehen rein."),
 (K, "Guck mal, Janusch, das ist eine große Apotheke."), (J, "Wow, guck dir das an! Das habe ich noch nicht gesehen. Hier hat man durch die Decke einen Blick in das Labor."),
 (K, "Janusch, in der Apotheke gibt es zwei Bereiche. Es gibt den Tresen. Und alles, was hinter dem Tresen ist, sind typische Medikamente aus einer Apotheke. Alles, was davor ist, sind andere nette Produkte. Schauen wir uns mal um. Was kannst du hier kaufen, Janusch?"),
 (J, "Ich weiß es nicht ganz genau, aber für mich ist immer die Feuchtigkeitscreme wichtig."), (K, "Janusch liebt Feuchtigkeitscremes. Hier sehen wir vor allem Sonnencremes. Hast du eine gute Sonnencreme?"), (J, "Ja, 50 plus hört sich schon sehr gut an."),
 (K, "Janusch, erzähl uns: Was gibt es noch in der Apotheke?"), (J, "In der Apotheke gibt es sehr viele nützliche Sachen. Wenn man zum Beispiel Husten hat, kann man ein Salbeibonbon kaufen."), (K, "Ja, das hilft tatsächlich. Was siehst du hinter dir?"), (J, "Hier sehe ich Zahnbürsten, Zahnseide und Kondome. Das Wort, das ich sonst benutze, ist „Präservative“."), (K, "Das kann man auch sagen."),
 (K, "Guck mal, Janusch, das wäre gut für dich: ein Wärmepflaster. Das kann man zum Beispiel auf den Rücken tun, wenn man Rückenschmerzen hat. Janusch, hast du Rückenschmerzen?"), (J, "Ja, immer noch. Aber es wird von Tag zu Tag besser."), (K, "Vielleicht ja mit einem Wärmepflaster."), (J, "Ich benutze gerade eine Salbe dagegen, aber deine Mama hat mir auch so ein Pflaster geschenkt."),
 (K, "Janusch, jetzt wollen wir mal ein richtiges Medikament bestellen. Dafür gehen wir an den Tresen. Hier treffen wir eine echte Apothekerin."), (A, "Hallo, herzlich willkommen!"), (K, "Wir zeigen euch jetzt einige echte Szenen, in denen wir Medikamente bestellen, damit sie für euch hilfreich sind."),
 (K, "Ein Medikament kaufen. Das Medikament. Die Schmerzen. Haben Sie etwas gegen Kopfschmerzen?"),
 (J, "Hallo, ich habe Schmerzen. Haben Sie etwas dagegen?"), (A, "Ja, wir haben etwas gegen Schmerzen. Welche Art von Schmerzen haben Sie?"), (J, "Ich habe Kopfschmerzen."), (A, "Okay. Da haben wir zwei verschiedene Sachen: Ibuprofen gegen alle Arten von Schmerzen oder Paracetamol gegen Kopfschmerzen und Fieber."),
 (J, "Das habe ich schon mal genommen."), (A, "Dann bleiben wir dabei. Davon nehmen Sie maximal drei Tabletten am Tag."), (J, "Muss ich sonst noch etwas beachten?"), (A, "Zwei bis drei Liter trinken, damit es durch die Nieren wieder ausgeschleust wird."), (J, "Okay, dann nehme ich das."), (A, "Das sind 4,70 Euro. Mit Karte oder bar?"), (J, "Mit Karte, bitte."), (A, "Dann dürfen Sie einmal auflegen. Gute Besserung!"), (J, "Danke schön, tschüss!"),
 (K, "Ich brauche ein Rezept. Ich brauche, oder: Ich bräuchte. Ich brauche ein Antibiotikum. Das Rezept. Das Antibiotikum ist rezeptpflichtig."),
 (A, "Guten Tag! Wie kann ich Ihnen helfen?"), (J, "Ich habe eine entzündete Stelle, und ich glaube, ich brauche ein Antibiotikum."), (A, "Okay. Das Antibiotikum ist in Deutschland rezeptpflichtig."), (J, "Was bedeutet rezeptpflichtig?"),
 (A, "Das bedeutet, Sie brauchen ein Rezept von einem Arzt oder einer Ärztin aus einer Praxis, und dann bekommen Sie es von mir."), (J, "Und wo kann ich das machen?"), (A, "Sie sollten also zu einer Praxis gehen oder in die Notfallklinik und sich ein Rezept ausstellen lassen."), (J, "Und ist das weit von hier?"), (A, "Hier ist es einfach um die Ecke, in der Charité. Dann setzt man sich hin und wartet meistens so ein bis drei Stunden."), (J, "Ah ja, okay. Prima, danke sehr!"),
 (K, "Ein Rezept einlösen. Die Krankenkasse. Die Krankenkassenkarte."),
 (J, "Hallo! Ich möchte gerne ein Rezept einlösen."), (A, "Sehr gerne. Haben Sie Ihre Gesundheitskarte dabei?"), (J, "Ja."), (A, "Dann gucken wir mal, was da drauf ist. So, das ist ein Schmerzsaft. Kennen Sie die Dosierung und die Anwendung?"), (J, "Nee."),
 (A, "Der wird je nach Gewicht dosiert. Man guckt, wie viel die Person wiegt, und dann, wie viel die Person davon trinken muss. Brauchen Sie sonst noch etwas?"), (J, "Nein, das wär's."), (A, "Dann sind das 5 Euro Zuzahlung. Mit Karte, bitte. Brauchen Sie den Beleg?"), (J, "Den brauche ich nicht. Danke schön!"), (A, "Gute Besserung!"),
 (K, "Ich habe Bauchschmerzen. Das Symptom, die Symptome. Die Bauchschmerzen. Das Rumoren. Aufstoßen."),
 (J, "Guten Tag! Ich habe ein kleines Problem, und zwar habe ich Bauchschmerzen."), (A, "Okay. Wissen Sie, wo die Bauchschmerzen herkommen?"), (J, "Ich vermute, ich habe einen Joghurt gegessen, der schon schlecht war. Er schmeckte auch leicht säuerlich."),
 (A, "Okay. Und müssen Sie eher säuerlich aufstoßen, oder rumort es im Bauch, und Sie wollen gerne auf die Toilette gehen?"), (J, "Ich glaube, Aufstoßen ja, und Rumoren auch."),
 (A, "Okay, dann habe ich einen Tipp. Einen Moment. Dann nehmen wir Magentropfen. Die beruhigen den Magen, egal, was es ist. Sie nehmen immer eine Kappe voll, 30 Tropfen, dreimal am Tag, und dann beruhigt sich der Magen."), (J, "Oh, gut. Das wird mir wahrscheinlich helfen."), (A, "Dann sind das 14,80 Euro. Mit Karte oder bar?"), (J, "Ich zahle mit Karte."), (A, "Wollen Sie den Beleg haben?"), (J, "Brauche ich nicht. Vielen Dank, schönen Tag noch!"),
 (K, "Du hast die Szene nicht nur gespielt, du bist echte Apothekerin."), (A, "Ja, das bin ich."), (K, "Und jetzt habe ich noch ein paar Fragen für dich, die für unsere Zuschauerinnen interessant sind. Zum Beispiel: Was ist in einer deutschen Apotheke anders als im Ausland?"),
 (A, "Ich denke, zwei wichtige Sachen. Es gibt nicht so viel Freiverkäufliches wie woanders. Freiverkäuflich heißt, dass es das ohne Rezept gibt, sozusagen wirklich einfach so über den Tresen, „over the counter“. Das sind in anderen Ländern Antibiotika, hochdosierte Schmerzmittel und manchmal auch Augentropfen mit einem antibiotischen Wirkstoff. Die gibt es bei uns nur mit Rezept. Das heißt, man muss erst zum Arzt gehen und eine Diagnose haben."),
 (A, "Was auch anders ist: Es gibt in anderen Ländern zum Beispiel Schmerzmittel im Supermarkt oder in der Drogerie. Bei uns nicht."), (K, "Warum?"),
 (A, "Weil wir in Deutschland ein sehr strenges Arzneimittelrecht haben und der Qualitätsstandard so hoch ist, dass man sagt: Nur nach einer guten Beratung bekommt man ein Medikament. Denn ein Medikament soll im Körper eine Wirkung erzielen, und die kann natürlich auch negativ sein, wenn man nicht gut beraten wird. Zu viel von dem Schmerzmittel kann Leberschäden und Nierenschäden hervorrufen. Wenn ich es im Supermarkt kaufe und nicht weiß, wie ich es anwenden soll, kann ich am Ende mehr Nachteile als Vorteile haben."),
 (K, "Ihr habt hier viele internationale Kunden. Was sind häufige Missverständnisse, die ihr im Alltag erlebt?"),
 (A, "Viele Menschen denken, dass sie die Sachen einfach so bekommen, ohne Beratung, ohne Rezept, oder dass sie nur eine Tablette bekommen und nicht die ganze Packung bezahlen müssen. Das gibt es wohl in anderen Ländern, dass man nur eine oder zwei Tabletten bezahlt. In Deutschland kriegt man mindestens drei Tabletten in einer Packung, meistens fängt es aber ab zehn an."),
 (K, "Was sollten unsere Zuschauerinnen noch wissen, wenn sie in die Apotheke kommen?"), (A, "Bitte gerne freundlich sein und klar kommunizieren, was man hat und was man braucht. Ein Bitte ist immer schön, ein Danke ist schön. Wir geben unser Bestes. Wir können aber auch nicht alles heilen, und wir können auch nicht die Politik oder die Gesetze von jetzt auf gleich verändern."),
 (K, "Habt ihr noch Fragen zur Apotheke in Deutschland? Dann schreibt uns einen Kommentar, und ich werde eure Fragen an die Apothekerin weiterleiten. Janusch, du gehst sowieso gerne in die Apotheke, oder?"), (J, "Total. Es ist ein Ort, der verspricht, dir zu helfen."), (K, "Tschüss, liebe Leute, und bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Super Easy German episode in slow German: a visit to a Berlin pharmacy with role plays. The pharmacist (an Easy German team member) is not named; the pharmacy name is omitted. The membership plug is omitted.", "high"),
          (4, "medius apotheke", "einer Apotheke", "Business name omitted", "high"), (172, "seilbeibonbon", "Salbeibonbon", "ASR", "high"), (316, "iboprophen", "Ibuprofen", "Spelling", "high"),
          (436, "in deutend", "in Deutschland", "ASR", "high"), (498, "ein schmerzhaft", "ein Schmerzsaft", "ASR", "high"), (687, "erzeimittelrecht", "Arzneimittelrecht", "ASR", "high"), (704, "eine wirkung erziehen", "eine Wirkung erzielen", "ASR", "high")]:
    c.log(*a)
vocab(c, """
Apotheke | Nomen | pharmacy | Wir gehen heute in eine Apotheke. | Die Apotheke ist um die Ecke. | a=die | p=die Apotheken | g=Gesundheit
Öffnungszeiten | Nomen (Pl.) | opening hours | Gucken wir uns die Öffnungszeiten an. | Wie sind die Öffnungszeiten? | a=die | p=(Plural) | g=Alltag
Dienst haben | Ausdruck | to be on duty | welche Apotheke gerade Dienst hat | Welcher Arzt hat am Wochenende Dienst? | l=expression | g=Arbeit
Notdienst | Nomen | emergency service | Es gibt aber immer Notdienste. | Am Sonntag hat eine Apotheke Notdienst. | a=der | p=die Notdienste | g=Gesundheit
Tresen | Nomen | counter | Es gibt den Tresen. | Das Medikament liegt hinter dem Tresen. | a=der | p=die Tresen | g=Einkaufen
Feuchtigkeitscreme | Nomen | moisturiser | für mich ist immer die Feuchtigkeitscreme wichtig | Im Winter brauche ich Feuchtigkeitscreme. | a=die | p=die Feuchtigkeitscremes | g=Körperpflege
Husten | Nomen | cough | Wenn man zum Beispiel Husten hat | Ich habe seit Tagen Husten. | a=der | p=(kein Plural) | g=Gesundheit
Salbe | Nomen | ointment | Ich benutze gerade eine Salbe dagegen | Trag die Salbe zweimal täglich auf. | a=die | p=die Salben | g=Gesundheit
Pflaster | Nomen | plaster | ein Wärmepflaster | Hast du ein Pflaster? | a=das | p=die Pflaster | g=Gesundheit
Fieber | Nomen | fever | gegen Kopfschmerzen und Fieber | Das Kind hat hohes Fieber. | a=das | p=(kein Plural) | g=Gesundheit
beachten | Verb | to observe, to pay attention to | Muss ich sonst noch etwas beachten? | Bitte beachten Sie die Dosierung. | g=Gesundheit | f=beachtet – hat beachtet
Gute Besserung! | Ausdruck | Get well soon! | Gute Besserung! | Gute Besserung, ich hoffe, es geht dir bald besser! | l=expression | g=Gesundheit
Rezept | Nomen | prescription | Ich brauche ein Rezept. | Der Arzt stellt ein Rezept aus. | a=das | p=die Rezepte | g=Gesundheit
rezeptpflichtig | Adj. | prescription-only | Das Antibiotikum ist in Deutschland rezeptpflichtig. | Dieses Medikament ist rezeptpflichtig. | g=Gesundheit
entzündet | Adj. | inflamed | Ich habe eine entzündete Stelle | Mein Hals ist entzündet. | g=Gesundheit
ein Rezept einlösen | Ausdruck | to fill a prescription | Ich möchte gerne ein Rezept einlösen. | Ich löse das Rezept in der Apotheke ein. | l=expression | g=Gesundheit
Gesundheitskarte | Nomen | health insurance card | Haben Sie Ihre Gesundheitskarte dabei? | Vergessen Sie Ihre Gesundheitskarte nicht! | a=die | p=die Gesundheitskarten | g=Gesundheit
Dosierung | Nomen | dosage | Kennen Sie die Dosierung und die Anwendung? | Die Dosierung steht auf der Packung. | a=die | p=die Dosierungen | g=Gesundheit
Zuzahlung | Nomen | co-payment | Dann sind das 5 Euro Zuzahlung. | Für Medikamente gibt es eine Zuzahlung. | a=die | p=die Zuzahlungen | l=extra | g=Gesundheit
Beleg | Nomen | receipt | Brauchen Sie den Beleg? | Ich brauche einen Beleg für die Steuer. | a=der | p=die Belege | g=Einkaufen
aufstoßen | Verb, trennbar | to burp | Und müssen Sie eher säuerlich aufstoßen | Nach dem Essen muss ich aufstoßen. | l=extra | g=Gesundheit | f=stößt auf – hat aufgestoßen
beruhigen | Verb | to calm, to soothe | Die beruhigen den Magen | Tee beruhigt den Magen. | g=Gesundheit | f=beruhigt – hat beruhigt
freiverkäuflich | Adj. | over-the-counter | Es gibt nicht so viel Freiverkäufliches wie woanders. | Dieses Mittel ist freiverkäuflich. | l=extra | g=Gesundheit
Beratung | Nomen | advice, consultation | Nur nach einer guten Beratung bekommt man ein Medikament. | Danke für die Beratung! | a=die | p=die Beratungen | g=Gesundheit
hervorrufen | Verb, trennbar | to cause | kann Leberschäden und Nierenschäden hervorrufen | Stress kann Kopfschmerzen hervorrufen. | l=extra | g=Gesundheit | f=ruft hervor – hat hervorgerufen
""")
c.grammar_lib("hoefliche_bitten_konj2", ["Ich brauche ein Rezept. Ich brauche, oder: Ich bräuchte.", "Haben Sie etwas gegen Kopfschmerzen?"],
 new=["Ich bräuchte etwas gegen Husten.", "Hätten Sie etwas gegen Bauchschmerzen?", "Könnten Sie mir die Dosierung erklären?"],
 note="In shops and at the pharmacy, Konjunktiv II (bräuchte, hätten, könnten) sounds more polite.", title_en="Polite requests at the pharmacy")
c.grammar_new("apotheke_redemittel", "In der Apotheke", "At the pharmacy",
 "Customer: Haben Sie etwas gegen …? / Ich habe Kopf-/Bauch-/Halsschmerzen. / Ich möchte ein Rezept einlösen. / Muss ich noch etwas beachten? / Wie oft muss ich das nehmen? Pharmacist: Welche Art von Schmerzen haben Sie? / Das ist rezeptpflichtig. / Nehmen Sie dreimal täglich … / Haben Sie Ihre Gesundheitskarte dabei? / Mit Karte oder bar? / Gute Besserung!",
 {"head": ["Situation", "Kunde", "Apothekerin"], "rows": [["Medikament", "Haben Sie etwas gegen Fieber?", "Ich empfehle Ihnen …"], ["Rezept", "Ich möchte ein Rezept einlösen.", "Haben Sie Ihre Gesundheitskarte dabei?"], ["Anwendung", "Wie oft muss ich das nehmen?", "Dreimal täglich nach dem Essen."], ["Bezahlen", "Mit Karte, bitte.", "Brauchen Sie den Beleg?"]]},
 ["Haben Sie etwas dagegen?", "Muss ich sonst noch etwas beachten?"],
 ["Ich hätte gern etwas gegen Halsschmerzen.", "Ist das rezeptpflichtig?", "Wie viele Tabletten darf ich am Tag nehmen?"],
 "gegen + Akk.: etwas gegen Kopfschmerzen / gegen den Husten.",
 [{"q": "Ask for something for a cough", "a": "Haben Sie etwas gegen Husten?"}, {"q": "Fill a prescription", "a": "Ich möchte ein Rezept einlösen."}, {"q": "Get well soon!", "a": "Gute Besserung!"}])
finish(c, title_de="In der Apotheke", title_en="At the pharmacy in slow German",
 hook="The red A, opening hours, emergency service, the counter, prescriptions and the co-payment: Cari and Janusch visit a Berlin pharmacy, act out typical scenes and ask a real pharmacist what is different in Germany.",
 outcomes=[("Ich frage in der Apotheke nach einem Medikament.", "I ask for medicine at the pharmacy."), ("Ich verstehe Dosierung und Anwendung.", "I understand dosage and use."), ("Ich löse ein Rezept ein.", "I fill a prescription."), ("Ich kenne Unterschiede zu Apotheken in anderen Ländern.", "I know differences from pharmacies in other countries.")],
 komm=["Symptome beschreiben", "um Rat fragen", "bezahlen"],
 intro="A Super Easy German episode in slow German: Cari and Janusch show what a German pharmacy looks like and act out real conversations at the counter with a pharmacist.", speakers=[("Cari", "presenter"), ("Janusch", "customer"), ("Apothekerin", "pharmacist")], fmt="Explainer with role plays (slow German).",
 before=["What do you buy at a pharmacy?", "Do you need a prescription for antibiotics in your country?", "What do you say when you have a headache?"],
 viewing=[("How do you recognise a German pharmacy?", "The red A", "A green leaf", "A blue cross", None), ("What is special about this pharmacy?", "It is open every day from 8 to 24", "It is free", "It has no counter", None),
          ("What is different in Germany, according to the pharmacist?", "Fewer medicines without prescription", "Medicines are in supermarkets", "No advice is given", None),
          ("What helps against a cough, according to Janusch?", "A sage sweet", "Sun cream", "A plaster", "Salbeibonbon"),
          ("How many tablets a day maximum?", "Three", "Six", "One", "maximal drei"),
          ("Where can Janusch get a prescription quickly?", "At the Charité emergency clinic", "At the pharmacy", "Online", "Charité"),
          ("What does Janusch think caused his stomach ache?", "An old yoghurt", "Coffee", "Stress", "Joghurt"),
          ("What is a common misunderstanding?", "That you can buy just one tablet", "That pharmacies are closed", "That cards aren't accepted", "nur eine Tablette")],
 tf=[("Normalerweise haben Apotheken sonntags geschlossen.", True, "„… am Sonntag und am Feiertag geschlossen.“", "geschlossen"),
     ("Antibiotika bekommt man in Deutschland ohne Rezept.", False, "„… rezeptpflichtig.“", "rezeptpflichtig"),
     ("Für das Rezept zahlt Janusch 5 Euro Zuzahlung.", True, "„… 5 Euro Zuzahlung.“", "Zuzahlung"),
     ("In Deutschland gibt es Schmerzmittel im Supermarkt.", False, "„Bei uns nicht.“", "Bei uns nicht")],
 dialogues=[("Halsschmerzen", "In der Apotheke. / At the pharmacy.", """Kundin: Guten Tag, hätten Sie etwas gegen Halsschmerzen?
Apotheker: Haben Sie auch Fieber?
Kundin: Nein, nur Halsschmerzen.
Apotheker: Dann empfehle ich Lutschtabletten. Alle zwei Stunden eine. Gute Besserung!"""),
  ("Rezept einlösen", "In der Apotheke. / At the pharmacy.", """Kunde: Ich möchte dieses Rezept einlösen.
Apothekerin: Gern. Haben Sie Ihre Gesundheitskarte dabei?
Kunde: Ja, hier. Wie oft muss ich das nehmen?
Apothekerin: Zweimal täglich nach dem Essen. Das macht 5 Euro Zuzahlung.""")],
 open_task="Schreiben Sie einen Dialog in der Apotheke: Sie haben ein Symptom, fragen nach einem Medikament, nach der Dosierung und bezahlen.",
 model="Kunde: Guten Tag, ich habe seit gestern starke Kopfschmerzen. Hätten Sie etwas dagegen?\nApothekerin: Haben Sie auch Fieber?\nKunde: Nein, nur Kopfschmerzen.\nApothekerin: Dann empfehle ich Paracetamol. Nehmen Sie maximal drei Tabletten am Tag und trinken Sie viel Wasser.\nKunde: Muss ich sonst noch etwas beachten?\nApothekerin: Wenn es nach drei Tagen nicht besser ist, gehen Sie bitte zum Arzt.\nKunde: Vielen Dank! Ich zahle mit Karte.\nApothekerin: Gerne. Gute Besserung!",
 mission="Spielen Sie zu zweit drei Apotheken-Szenen: Kopfschmerzen, Rezept einlösen, Bauchschmerzen.", starters=["Haben Sie etwas gegen …?", "Ich habe seit … Schmerzen.", "Muss ich noch etwas beachten?", "Ich möchte ein Rezept einlösen.", "Gute Besserung!"],
 memo=["Wann waren Sie zuletzt in einer Apotheke?", "Was ist in Ihrem Land anders?", "Was hilft Ihnen gegen Kopfschmerzen?", "Wie erklären Sie Ihre Symptome?"],
 culture=("Apotheken in Deutschland", "German pharmacies ('Apotheken') are always run by trained pharmacists and are recognisable by the red Gothic A. Many medicines that are sold in supermarkets elsewhere are only available in pharmacies, and antibiotics always require a prescription. Outside opening hours, one pharmacy in each area provides an emergency service ('Notdienst'); a list is posted on every pharmacy door and online. For prescription medicines, people with statutory health insurance pay a co-payment ('Zuzahlung') of 5 to 10 euros; children are exempt. Since 2024, most prescriptions are electronic ('E-Rezept') and stored on the health insurance card."),
 pron="z", pron_items=[("die Zuzahlung", "ZU-zah-lung"), ("rezeptpflichtig", "re-ZEPT-pflich-tig"), ("die Dosierung", "do-SIE-rung"), ("die Apotheke", "a-po-THE-ke")])
