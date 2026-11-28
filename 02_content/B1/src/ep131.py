"""ep131 – Finding Excuses in German | Easy German 395"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(131, "1BSf_BK5o3I", "Finding Excuses in German | Easy German 395", 634, ads=[(244, 283, "Membership plug"), (598, 634, "Comment request and membership plug")])
H, J, P = "Cari", "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, du willst heute mal was ganz Neues ausprobieren hier bei Easy German?", unc("Partly unclear")),
 (J, "Ja, und zwar möchte ich die Leute bitten, dass sie mit mir eine improvisierte Szene mitspielen. Wir machen ein kleines Improvisationstheater."),
 (H, "Und Janusch wird diesmal eine ungewohnte Rolle spielen: Er wird den sauren Boss spielen.", unc("Partly unclear")), (J, "Ja, so einen fiesen Boss, der mit seinen Mitarbeitern streitet. Und das Thema der heutigen Episode sind Ausreden. Los geht's!", unc("Partly unclear")),
 (J, "Ich bin dein Chef, und du kommst zu spät, und ich bin verärgert. Und du suchst eine Ausrede, weil das Thema von der Episode Ausreden ist.", unc("Partly unclear")),
 (J, "Ja, okay. Also, das geht gar nicht! Die ganze Gruppe hat auf dich gewartet, und jetzt sind sie weg. Warum kommst du zu spät?"),
 (P(1), "Es tut mir leid, aber mein Hund hat meine Hausaufgaben gefressen, und dann musste ich die Hausaufgaben noch mal schreiben. Und ja, mein Bus hatte Verspätung. Und dann habe ich auch noch mein Handy zu Hause vergessen, und damit ich erreichbar bin, musste ich natürlich zurückgehen und mein Handy holen. Tut mir leid!", unc("Partly unclear")),
 (P(2), "Ja, die Tram kam zu spät, und dann konnte ich nicht einsteigen, weil eine Frau mit Kinderwagen vor mir war. Und es tut mir echt leid, aber es kommt echt nicht wieder vor, und ich versuche, das wieder gutzumachen. Wirklich!", unc("Partly unclear")),
 (P(3), "Das tut mir total leid, aber da sind gerade Bauarbeiten, und deshalb … Ich konnte da gar nichts dafür, weil das nicht in meiner Macht war. Das tut mir total leid. Ich bin auch pünktlich losgefahren, und es kommt auch nicht noch mal vor.", unc("Partly unclear")),
 (P(4), "Der Bus ist schon wieder ausgefallen, und dann mussten wir den ganzen Weg laufen."), (P(5), "Und dann hast du die Schlüssel vergessen, und ich musste wieder hoch in die Wohnung und die Schlüssel holen.", unc("Partly unclear")),
 (J, "Aber die ganze Gruppe hat auf euch gewartet, und jetzt sind sie weg. Was machen wir jetzt?"), (P(4), "Genau, das tut uns so leid, das tut uns wirklich leid. Aber wir können ja nicht ohne Schlüssel. Wir brauchten die ganz dringend.", unc("Partly unclear")),
 (J, "Ja, ihr müsst euch irgendwie absichern. Also, ich kann es für euch nicht ausbaden."), (P(5), "Nächstes Mal sind wir gründlicher. Wir geben uns ganz viel Mühe, wir versprechen das.", unc("Partly unclear")),
 (P(6), "Ja, ich werde es auf jeden Fall wiedergutmachen. Also, ich habe auch unterwegs jemanden getroffen, und das wäre ein möglicher neuer Auftraggeber für uns. Und vielleicht ist es dann ja ein Wink des Schicksals gewesen, dass ich zu spät gekommen bin.", unc("Partly unclear")),
 (P(7), "Guten Morgen erst einmal! Ich finde, im Geschäft kann man trotzdem freundlich bleiben. Wenn du mich anmeckerst … Du müsstest mich vielleicht auch fragen, was passiert ist, weshalb ich zu spät komme.", unc("Partly unclear")),
 (J, "Okay, du hast recht. Aber ich habe auch ein bisschen recht: Die ganze Gruppe hat auf dich gewartet, jetzt sind sie alle weg. Jetzt können wir das nicht mehr gutmachen, nicht mehr rückgängig machen.", unc("Partly unclear")),
 (P(8), "Entschuldigung, ich bin zehn Minuten zu spät. Wenn nach zehn Minuten schon alle weg sind, kann ich da auch nichts dafür."), (J, "Zehn Minuten? Du bist eine Stunde zu spät gekommen!"),
 (P(8), "Meine Uhr ist stehen geblieben. Entschuldigung, ich dachte, das wären nur zehn Minuten."),
 (P(9), "Mein Hund ist gestorben."), (J, "Das tut mir leid. Aber konnte er damit nicht warten?"), (P(9), "Nein, der war schon sehr alt, leider. 22 Jahre.", unc("Partly unclear")),
 (P(10), "Sorry, ich habe total verpennt."), (J, "Ja, aber ich sehe, dass du das nicht mal ernst nimmst. Also, das ist nicht lustig. Die Menschen sind nach Hause gegangen."),
 (P(10), "Aber ich habe gestern Geburtstag gehabt, und ich hatte ein paar Freunde zu Besuch, und irgendwie …", unc("The rest of the scene is omitted")),
 (J, "Du hast auch versprochen, die Präsentation zu machen. Und die ist auch nicht fertig?"), (P(11), "Doch! Ich habe sie auf meinem Zettel hier in der Tasche. Ich habe es ja gemacht, nur halt nicht auf dem Computer. Ich habe es schriftlich. Analog, genau. Deswegen brauche ich ein Flipchart.", unc("Partly unclear")),
 (J, "Du solltest mir was schicken. Das ist bei mir nicht angekommen."), (P(12), "Haben Sie in Ihrem Spam-Ordner geguckt?", unc("Partly unclear")),
 (P(13), "Also, die ist ja schon quasi fast fertig. Es fehlt nur noch die eine Folie, wo ich das Projekt kurz vorstelle. Aber die Vorstellung vom Team habe ich fertig.", unc("Partly unclear")),
 (P(14), "Wir hatten gestern einen technischen Ausfall. Das Internet ging nicht, aber richtig lange."), (J, "Wirklich? Im ganzen Haus?"), (P(14), "Ja, es ist so verrückt. Das tut mir so leid. Noch nie ist das passiert, noch nie. Das Internet war tot.", unc("Partly unclear")),
 (P(15), "Die ist nicht fertig geworden, weil mein Computer leider kaputtgegangen ist. Ich war gestern noch beim Service. Die haben versucht, ihn zu reparieren, aber irgendwie ist die Festplatte kaputtgegangen. Ich weiß nicht, warum. Und ich habe nur meinen Laptop.", unc("Partly unclear")),
 (P(16), "Tut mir leid, ich hatte die letzten Tage so viel Stress. Ich bin leider auch nicht mehr dazu gekommen, weil ich noch meine Oma pflegen musste. Und ja, also es wird auf jeden Fall nächste Woche Montag fertig. Da kann ich das dann abgeben.", unc("Partly unclear")),
 (J, "Wenn du jetzt sagst, mein Hund hat die PowerPoint-Präsentation gefressen, funktioniert das nicht. Ich gebe dir die Chance, es wiedergutzumachen. Heute Abend mache ich eine Party bei mir. Komm vorbei!", unc("Partly unclear")),
 (P(17), "Ich würde super gerne eigentlich kommen, aber ich habe gerade Besuch von einer Freundin."), (J, "Dann bring sie mit!"),
 (P(17), "Wir trinken beide gar keinen Alkohol. Und sie hat eigentlich auch ihren Hund mitgebracht, und deshalb wollten wir auf den Hund aufpassen. Mit dem Hund kann man nicht so gut unter Leute gehen. Es geht leider einfach nicht. Tut mir leid! Nächstes Mal bin ich natürlich super gerne dabei.", unc("Partly unclear")),
 (P(18), "Ich bin schon verabredet, leider. Ich habe schon etwas vor."), (J, "Ich hoffe, du hast irgendwann vor, was für die Firma zu machen.", unc("Partly unclear")),
 (P(19), "Ich glaube nicht, dass ich das schaffe. Ich muss ja leider dann nach Hause, weil meine Oma noch was zu essen bekommen muss. Sie ist 95. Ich habe leider keine Zeit dazu, tut mir leid.", unc("Partly unclear")),
 (P(20), "Das ist mir eigentlich ehrlich gesagt nicht so lieb, weil ich Privates nicht so gerne mit meiner Arbeit vermische. Das wäre mir nicht so recht. Also, seid mir nicht böse.", unc("Partly unclear")),
 (P(21), "Ich würde lieber noch mal an der PowerPoint arbeiten und es wieder richtig gut machen.", unc("Partly unclear")),
 (P(22), "Ich würde gerne, aber meine Schwester kommt heute zu Besuch, und ich habe sie jetzt schon seit ein paar Monaten nicht mehr gesehen.", unc("Partly unclear")), (J, "Dann bring sie doch mit!"),
 (P(22), "Das könnte ich natürlich machen, aber sie hat ein bisschen Angst vor neuen Menschen, und sie muss erst mal ein bisschen in der Stadt ankommen. Deswegen würde ich erst mal alleine mit ihr ein bisschen Zeit verbringen.", unc("Partly unclear")),
 (P(23), "Das geht leider nicht. Meine Tante ist in der Stadt, nur für eine halbe Stunde. Wenn ich sie mitbringen darf, dann gerne.", unc("Partly unclear")),
 (H, "Okay, Janusch, ich war ganz überrascht, dass du so fies und böse sein kannst."),
 (J, "Ja, ich war auch überrascht, und ich war auch ein bisschen beschämt, dass es mir so leichtfällt, einen fiesen Menschen zu spielen. Und ab und zu wurde die Situation auch so unangenehm für uns alle. Es ist einfach unangenehm, wenn jemand sich so unangenehm benimmt."),
 (H, "Ja, richtig. Die Leute auf der Straße haben auf jeden Fall mitgespielt. Und wir wollen jetzt mal von euch wissen: Was ist denn die beste Ausrede, die ihr parat habt, wenn ihr zu spät zur Arbeit oder in die Schule kommt, wenn ihr eure Hausaufgaben nicht gemacht habt oder nicht zu einer Party gehen wollt? Schreibt uns mal einen Kommentar auf Deutsch.", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Improvised scenes: Janusch plays an unpleasant boss, passers-by invent excuses. Captions partly garbled; unclear passages reconstructed only where clear.", "medium"),
          (0, "hierbei sie german yanar und energisch", "hier bei Easy German", "ASR", "medium"), (17, "den saueren boss … sollen fließen bus", "den sauren Boss … so einen fiesen Boss", "ASR", "medium"),
          (47, "ausleben … ausgehen", "eine Ausrede … Ausreden", "ASR", "high"), (103, "und deshalb für mich", "und deshalb …", "Unclear", "low"),
          (119, "die hohen … ja mutlos aber", "(omitted)", "Unclear", "low"), (135, "ja das ist manche passen", "(omitted)", "Unclear", "low"), (151, "in wink des schicksals", "ein Wink des Schicksals", "ASR", "high"),
          (168, "ich finde geschäft und können es trotzdem … an makers", "Ich finde, im Geschäft kann man trotzdem … anmeckerst", "ASR", "low"), (201, "zubereiten", "(omitted)", "ASR noise", "low"),
          (228, "jetzt bist du immer noch besoffen oder was ja so sieht es aus wie ein kleines bisschen vielleicht", "(omitted)", "Alcohol reference omitted (content policy)", "medium"),
          (285, "und dies auch nicht wert logisch ist sie nicht fertig", "Und die ist auch nicht fertig?", "ASR", "low"), (308, "das hätte ich mir den gruppe ist die nicht angekommen", "Das ist bei mir nicht angekommen.", "ASR", "low"),
          (351, "beim beim beim sound hat versucht uns zu reparieren", "beim Service. Die haben versucht, ihn zu reparieren", "ASR", "low"), (404, "jetzt bringt sie mit ja wie ein bierchen com", "Dann bring sie mit!", "ASR", "low"),
          (434, "wer ein bierchen sage ich nein dann verschieben wir das auf morgen das geht wirklich nicht ich muss die beerdigung von meinem und organisieren jan", "(omitted)", "Unclear", "low"),
          (471, "also ich würde auch weil 5 … mein name ist casino noch mal alles so", "(omitted)", "Unclear", "low"), (495, "abend bin ich total verkatert und will einfach nur schlafen ein bierchen man das ist doch wie medizin", "(omitted)", "Alcohol reference omitted (content policy)", "medium"),
          (535, "auch ich verstehe dass das geht leider nicht meine tante ist in der stadt kaum für eine halbe stunde bringt", "Das geht leider nicht. Meine Tante ist in der Stadt, nur für eine halbe Stunde.", "ASR", "low"),
          (544, "ok ich sagen ein bisschen anstrengend ja ich bin auch ein bisschen auswahl und zielen", "(omitted)", "Unclear", "low")]:
    c.log(*a)
vocab(c, """
improvisieren | Verb | to improvise | eine improvisierte Szene mitspielen | Wir mussten improvisieren. | g=Theater | f=improvisiert – hat improvisiert | n=die Improvisation
ungewohnt | Adj. | unusual, unfamiliar | Janusch wird diesmal eine ungewohnte Rolle spielen | Die neue Arbeit ist noch ungewohnt. | g=Bewertung
fies | Adj., ugs. | nasty, mean | so einen fiesen Boss | Das war echt fies von dir. | g=Charakter
Ausrede | Nomen | excuse | Und das Thema der heutigen Episode sind Ausreden. | Das ist doch nur eine Ausrede! | a=die | p=die Ausreden | g=Ausreden
verärgert | Adj. | annoyed, angry | und ich bin verärgert | Der Kunde war sehr verärgert. | g=Gefühle
fressen | Verb | to eat (animals) | mein Hund hat meine Hausaufgaben gefressen | Die Katze frisst gerade. | g=Tiere | f=frisst – fraß – hat gefressen
erreichbar | Adj. | reachable | damit ich erreichbar bin | Ich bin ab acht Uhr erreichbar. | g=Kommunikation
Kinderwagen | Nomen | pram, stroller | weil eine Frau mit Kinderwagen vor mir war | Mit dem Kinderwagen ist die Treppe schwierig. | a=der | p=die Kinderwagen | g=Alltag
wiedergutmachen | Verb, trennbar | to make up for | ich versuche, das wieder gutzumachen | Wie kann ich das wiedergutmachen? | g=Entschuldigung | f=macht wieder gut – hat wiedergutgemacht
Bauarbeiten | Nomen, Plural | construction work | da sind gerade Bauarbeiten | Wegen Bauarbeiten fährt die S-Bahn nicht. | a=die | p=die Bauarbeiten | g=Verkehr
nichts dafür können | Ausdruck | not to be one's fault | Ich konnte da gar nichts dafür | Ich kann nichts dafür, dass es regnet! | l=expression | g=Entschuldigung
ausfallen | Verb, trennbar | to be cancelled | Der Bus ist schon wieder ausgefallen | Der Unterricht fällt heute aus. | g=Verkehr | f=fällt aus – ist ausgefallen
dringend | Adj. | urgent(ly) | Wir brauchten die ganz dringend. | Ich muss dringend telefonieren. | g=Zeit
ausbaden | Verb, trennbar, ugs. | to take the rap for | ich kann es für euch nicht ausbaden | Ich muss deine Fehler ausbaden. | l=extra | g=Konflikt | f=badet aus – hat ausgebadet
gründlich | Adj. | thorough | Nächstes Mal sind wir gründlicher. | Sie putzt sehr gründlich. | g=Arbeit
sich Mühe geben | Ausdruck | to make an effort | Wir geben uns ganz viel Mühe | Gib dir mehr Mühe! | l=expression | g=Arbeit
Auftraggeber | Nomen | client | das wäre ein möglicher neuer Auftraggeber für uns | Der Auftraggeber ist zufrieden. | a=der | p=die Auftraggeber | g=Arbeit
rückgängig machen | Ausdruck | to undo, to reverse | nicht mehr rückgängig machen | Das kann man nicht rückgängig machen. | l=expression | g=Handeln
stehen bleiben | Verb | to stop (clock), to stand still | Meine Uhr ist stehen geblieben. | Bleib stehen! | g=Zeit | f=bleibt stehen – ist stehen geblieben
verpennen | Verb, ugs. | to oversleep | Sorry, ich habe total verpennt. | Ich habe heute verpennt. | g=Ausreden | f=verpennt – hat verpennt | n=neutral: verschlafen
ernst nehmen | Ausdruck | to take seriously | dass du das nicht mal ernst nimmst | Nimm das bitte ernst! | l=expression | g=Kommunikation
Ausfall | Nomen | failure, breakdown, cancellation | Wir hatten gestern einen technischen Ausfall. | Es gab einen Stromausfall. | a=der | p=die Ausfälle | g=Technik
pflegen | Verb | to care for, to nurse | weil ich noch meine Oma pflegen musste | Sie pflegt ihre kranke Mutter. | g=Familie | f=pflegt – hat gepflegt
abgeben | Verb, trennbar | to hand in | Da kann ich das dann abgeben. | Bis Freitag müsst ihr die Arbeit abgeben. | g=Arbeit | f=gibt ab – hat abgegeben
verabredet sein | Ausdruck | to have an appointment, to have plans | Ich bin schon verabredet, leider. | Heute Abend bin ich verabredet. | l=expression | g=Ausreden
vermischen | Verb | to mix | weil ich Privates nicht so gerne mit meiner Arbeit vermische | Man sollte Arbeit und Privates nicht vermischen. | g=Arbeit | f=vermischt – hat vermischt
beschämt | Adj. | ashamed | ich war auch ein bisschen beschämt | Sie sah beschämt zu Boden. | g=Gefühle
parat haben | Ausdruck | to have ready | die beste Ausrede, die ihr parat habt | Er hat immer eine Antwort parat. | l=expression | g=Ausreden
""")
c.grammar_lib("kausal", ["dann konnte ich nicht einsteigen, weil eine Frau mit Kinderwagen vor mir war", "weil ich noch meine Oma pflegen musste", "weil ich Privates nicht so gerne mit meiner Arbeit vermische"],
 new=["Ich komme zu spät, weil der Bus ausgefallen ist.", "Ich kann nicht kommen, denn ich bin schon verabredet.", "Wegen der Bauarbeiten bin ich zu spät."],
 note="Excuses give reasons: weil (verb at the end), denn (main clause), deshalb (verb second), wegen + Genitiv/Dativ.", title_en="Giving reasons: weil, denn, deshalb, wegen")
c.grammar_lib("konj2_modal", ["Ich würde super gerne eigentlich kommen, aber ich habe gerade Besuch von einer Freundin.", "Das könnte ich natürlich machen", "Ich würde lieber noch mal an der PowerPoint arbeiten"],
 new=["Ich würde gern kommen, aber ich bin krank.", "Ich könnte morgen vorbeikommen.", "Ich würde lieber zu Hause bleiben."],
 note="Polite refusals: Ich würde gern …, aber … / Das könnte ich machen, aber …", title_en="Polite refusals: Ich würde gern …, aber …")
c.grammar_lib("bitten_damit", ["damit ich erreichbar bin, musste ich natürlich zurückgehen"],
 new=["Ich habe das Handy geholt, damit du mich erreichen kannst.", "Ich stelle zwei Wecker, damit ich nicht verpenne.", "Sie schickt die Datei noch einmal, damit der Chef sie bekommt."],
 note="damit + verb at the end: the purpose of an action.", title_en="Purpose: damit")
finish(c, title_de="Ausreden finden", title_en="Finding excuses in German",
 hook="'My dog ate my homework', 'the internet was dead in the whole building', 'my grandma is 95 and needs her dinner': Janusch plays a nasty boss, and Berliners improvise excuses for being late, for an unfinished presentation and for skipping his party.",
 outcomes=[("Ich kann mich entschuldigen und Gründe nennen.", "I can apologise and give reasons."), ("Ich kann eine Einladung höflich ablehnen.", "I can politely decline an invitation."), ("Ich verwende weil, denn, deshalb und damit.", "I use weil, denn, deshalb and damit."), ("Ich kann auf Ausreden reagieren.", "I can react to excuses.")],
 komm=["sich entschuldigen", "Ausreden finden", "eine Einladung ablehnen"],
 intro="In improvised scenes, Janusch plays an unpleasant boss, and people on the street have to invent excuses.", speakers=[("Cari", "host"), ("Janusch", "boss (improv)"), ("Passers-by", "employees (improv)")], fmt="Improvised street scenes.",
 before=["What is your best excuse for being late?", "How do you politely decline an invitation?", "Do you find it easy to say no?"],
 viewing=[("What is new in this episode?", "Improvised scenes", "A cooking show", "An interview with a boss", None), ("What role does Janusch play?", "A nasty boss", "A teacher", "A police officer", None),
          ("What are the three situations?", "Being late, an unfinished presentation, a party invitation", "Holiday, shopping, sport", "Exams, travel, food", None),
          ("What did Person 1's dog eat?", "Her homework", "Her phone", "Her keys", "Hausaufgaben gefressen"),
          ("Why couldn't Person 2 get on the tram?", "A woman with a pram was in front", "It was full", "No ticket", "Kinderwagen"),
          ("How late was Person 8 really?", "An hour", "Ten minutes", "Two hours", "eine Stunde"),
          ("Where is Person 11's presentation?", "On a piece of paper in her bag", "On a USB stick", "In the cloud", "Zettel"),
          ("Why won't Person 22 come to the party?", "Her sister is visiting", "She's ill", "She has to work", "Schwester")],
 tf=[("Die Gruppe hat nicht gewartet.", False, "„Die ganze Gruppe hat auf dich gewartet …“", "gewartet"),
     ("Person 6 hat unterwegs einen möglichen neuen Auftraggeber getroffen.", True, "„… ein möglicher neuer Auftraggeber …“", "Auftraggeber"),
     ("Person 14 sagt, das Internet ging im ganzen Haus nicht.", True, "„Das Internet war tot.“", "Internet war tot"),
     ("Janusch fand es leicht und angenehm, fies zu sein.", False, "„… ein bisschen beschämt … unangenehm …“", "beschämt")],
 dialogues=[("Zu spät zur Arbeit", "Eine Mitarbeiterin entschuldigt sich. / Apologising at work.", """Frau Roth: Guten Morgen! Sie sind schon wieder zu spät.
Herr Ünal: Es tut mir wirklich leid. Die S-Bahn ist wegen Bauarbeiten ausgefallen.
Frau Roth: Dann fahren Sie bitte früher los.
Herr Ünal: Sie haben recht. Ich gebe mir Mühe, es kommt nicht wieder vor."""),
  ("Eine Einladung ablehnen", "Ein Freund lädt zum Grillen ein. / Declining an invitation.", """Luca: Hast du Samstag Zeit? Wir grillen im Park.
Mira: Ich würde super gerne kommen, aber ich bin schon verabredet.
Luca: Schade! Bring die Person doch mit.
Mira: Das könnte ich machen, aber wir wollten eigentlich ins Theater. Nächstes Mal bin ich dabei!""")],
 open_task="Schreiben Sie eine kurze Entschuldigungs-Nachricht (60–80 Wörter) an Ihre Chefin oder Lehrerin: Sie kommen zu spät oder haben eine Aufgabe nicht fertig. Nennen Sie einen Grund (weil/denn), bieten Sie eine Lösung an und versprechen Sie etwas.",
 model="Liebe Frau Schneider, leider werde ich heute etwa 30 Minuten später kommen, denn meine S-Bahn ist wegen einer Störung ausgefallen. Es tut mir wirklich leid. Ich bin pünktlich losgefahren, aber ich konnte nichts dafür. Die Präsentation für das Meeting habe ich gestern Abend fertig gemacht und Ihnen gerade per E-Mail geschickt, damit Sie schon mal hineinschauen können. Ich gebe mir Mühe, dass es nicht wieder vorkommt. Viele Grüße, Tarek Hassan",
 mission="Improvisationstheater wie im Video: Eine Person ist der strenge Chef, die andere erfindet Ausreden. Danach tauschen Sie die Rollen.", starters=["Es tut mir wirklich leid, aber …", "Ich konnte nichts dafür, weil …", "Das kommt nicht wieder vor.", "Ich würde gern …, aber …", "Wie kann ich das wiedergutmachen?"],
 memo=["Was ist Ihre beste Ausrede?", "Wann sind Sie zuletzt zu spät gekommen? Warum?", "Wie sagen Sie höflich Nein?", "Glauben Sie Ausreden?"],
 culture=("Pünktlichkeit und Entschuldigungen", "In Germany, being on time is considered a sign of respect, especially at work and for appointments. Ten minutes late without warning is already impolite; it is expected that you send a short message if you are delayed. A good apology names the reason briefly, takes responsibility ('Es tut mir leid') and offers a solution. Classic excuses include train delays ('Die Bahn hatte Verspätung' – very believable in Germany), traffic jams and roadworks. 'Akademisches Viertel' – starting 15 minutes later – only applies to some university lectures ('c.t.')."),
 pron="melodie", pron_items=[("Es tut mir leid! ↘", "sincere, falling"), ("Warum kommst du zu spät? ↘", "W-question"), ("Zehn Minuten? ↗", "surprised echo question"), ("Ich würde gern kommen, aber … →", "level before aber")])
