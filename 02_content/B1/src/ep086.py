"""ep086 – Duzen und Siezen | Easy German 133"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(86, "R7DKffk25_g", "Duzen und Siezen | Easy German 133", 595, ads=[(560, 592, "Contact address and Patreon support plug")])
H, M, P = "Cari", "Matt", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Leute! Wir sind heute in unserem Büro hier in Berlin, und bei uns ist Matt. Hi, Matt!"), (M, "Hallo!"),
 (H, "Matt ist selber mal ein Easy-German-Zuschauer gewesen, so wie ihr. Mittlerweile ist Matt ja Teil von unserem Team geworden, kann man sagen. Matt hat schon die ersten Videos in Amerika produziert, Easy English, vielleicht habt ihr das gesehen. Und er hat sich überlegt, diese Woche mal eine Easy-German-Episode zu drehen. Matt, was fragst du denn die Leute in Berlin?"),
 (M, "Unser Thema heute ist Duzen und Siezen. Als Amerikaner und Anfänger ist es ein schwieriges Thema für mich. Also habe ich die Frage den Leuten gestellt.", unc("Non-native speaker; lightly smoothed")),
 (H, "Ja, super schwieriges Thema, sogar für Deutsche. Wir sind gespannt. In vielen Sprachen gibt's das ja gar nicht, diesen Unterschied mit der Anrede. Und wir freuen uns jetzt auf deine Antworten. Hier ist ein Mikrofon. Los geht's, viel Spaß!"),
 (M, "Wir drehen einen Sprachkurs, und wir haben eine Frage. Für Anfänger ist es ein bisschen schwierig, Duzen und Siezen zu verstehen. Können Sie mir das erklären?"),
 (P(1), "Also, siezen würde ich jemanden, wenn du Respekt bewahren möchtest. Du kennst denjenigen ja noch gar nicht, dann musst du siezen. Duzen, wenn du schon mit jemandem vertraut bist, wenn du den schon kennst, wie deine Freunde oder so, dann darfst du duzen. Außer: Derjenige bietet es dir an, ihn zu duzen. Dann darfst du.", unc("ASR: 'wenn du P mit jemanden bist'")),
 (P(2), "Das ist eben nicht wie in England. Unter jungen Leuten ist es üblich, dass man sich duzt, aber zu älteren Leuten sagt man „Sie“. Wenn er dir anbietet oder selber „du“ sagt, dann kann man „du“ sagen. Aber es ist immer eine Frage von Achtung des älteren, des würdigeren Menschen. Insoweit kann man da keine feste Regelung treffen. Dieses Duzen wird immer üblicher, aber es ist auch immer ein bisschen plump."),
 (P(3), "Also „Sie“ sagt man normalerweise zu etwas älteren Menschen. „Du“ kann man zu diesen Menschen auch sagen, wenn es dir angeboten wird. Also wenn diese Menschen sagen: Kannst mich duzen, dann ist es okay. Und bei jüngeren Menschen sagt man „du“. Wir sind Berlin, da darfst du alles."),
 (P(4), "Also im Deutschen ist „Sie“ die Höflichkeitsform, wenn man Leute nicht kennt zum Beispiel und respektvoll ist. Dann siezt man. Bei Freunden duzt man, und Fremde siezt man."),
 (P(5), "Ältere Leute nehmen das manchmal ganz übel. Also ältere Leute würde ich erst mal siezen, und jüngere Leute kann man ruhig duzen.", unc("Answer partly unclear")),
 (P(6), "Personen, die man gut kennt, Bekannte, Freunde, die duzt man. Und fremde Leute, die siezt man in der Regel. Förmlicher."), (M, "Zum Beispiel die Polizei: Muss man duzen oder siezen?"), (P(6), "Die siezt man. Das sind Beamte. Wenn man die duzt, ist das schlecht."),
 (P(7), "Siezen ist normalerweise für eine Respektperson. Lehrer oder Eltern oder so, die werden gesiezt, vor allem ältere Leute. Und duzen: Sie können Freunde duzen, Leute, mit denen Sie schon vertraut sind.", unc("Partly unclear; in some families parents are addressed with 'Sie'")),
 (P(8), "Meistens ist es dann okay: Wenn Sie fragen „Kann ich dich duzen?“, dann sagen die meisten Ja."),
 (P(9), "Na ja, Siezen ist ja so eine Respektform. Das macht man bei Leuten, die man nicht kennt. Und Leute, mit denen man ziemlich, sage ich mal, eng ist, die könnte man duzen. Also oft sagt jemand von selbst heraus: Du darfst mich duzen."),
 (P(10), "Interessante Frage. Normalerweise, also ich wurde so erzogen, dass ich Menschen, die älter sind, Autoritätspersonen zum Beispiel, wenn du bei einem Termin bist, beim Arzt oder wo auch immer, da wird gesiezt. Vor allem Leute, die älter sind als du, die siezt du."),
 (P(10), "Ich bin jetzt zum Beispiel eine Person, ich bin sehr offen, sehr kommunikativ, und ich habe immer das Gefühl: Wenn man siezt, baut man automatisch irgendwie eine Wand auf. Also es ist sehr viel formeller, und ich mag es lieber informeller. Darum duze ich meistens alle Leute, egal ob das Menschen sind in meinem Alter oder ob das ältere Menschen sind."),
 (P(11), "Also als ich jung war, wurde nur geduzt, wer mein Freund, meine Freundin war, Klassenkameraden. Die anderen, auch von meinem Alter oder etwas älter, die mir aber nicht näher dran waren, die wurden gesiezt. Die Großen auch. Als mein Sohn studierte – der ist jetzt 42 –, da wurde alles geduzt."),
 (M, "Ist es eine gute Idee zu fragen, oder nur zu duzen?"), (P(11), "Nein, du fängst immer an, wenn du denjenigen nicht kennst, zu siezen. Immer."),
 (M, "Gibt es eine peinliche Situation, wenn man Duzen oder Siezen benutzt?"),
 (P(11), "Es kann dazu kommen, wenn du anfängst zu duzen, dass du doch schon angeranzt wirst: Seit wann kennen wir uns? Beispielsweise: Ich gehe zum Arzt, der duzt mich. Da bin ich sehr vorsichtig, dass ich ihn auch duze. Oder ich bin in Behandlung bei einem alten Professor. Der duzt mich, aber das wäre so eine Gleichstellung, als ob ich mich ihm anbiedere, und das macht man nicht. Wenn er dann sagt: Na gut, ich heiße Fritz oder Mohamed, dann kann man natürlich darauf eingehen.", unc("ASR: 'dass du doch schon angerempelt wirst'; partly unclear")),
 (P(12), "Mich würde es jetzt nicht sauer machen, vor allem nicht, wenn ich einen ausländischen Akzent hören würde dabei. Aber vielleicht so offizielle Termine, an der Bank oder irgendwie so was, oder Polizisten: Das ist so ein Zeichen von einem gewissen Abstand voneinander, ne?"),
 (P(13), "Wenn man da jetzt schüchtern ist, dann denkt man so: Das ist jetzt aber unangenehm. Oder man sagt: Hey, okay, fangen wir noch mal von vorne an, dann halt mit „Sie“.", unc("Start of the answer unclear")),
 (P(14), "Wenn ich jetzt auf der Straße jemanden anspreche, dann sieze ich den auch in der Regel. Es sei denn, das sind ganz junge Leute."),
 (P(15), "Also mein Vater zum Beispiel duzt jeden. Und da kam es öfter vor, dass Leute gesagt haben: Sie müssen mich mit „Sie“ ansprechen. Und ja, das war peinlich."), (P(16), "Wenn ich zum Beispiel meinen Lehrer duze, das ist peinlich. Oder wenn ich einen Polizisten duze, macht man auch nicht."),
 (P(17), "Zum Beispiel in der Schule früher. Das ist eine ganz witzige Sache, weil in der Oberstufe – das ist die 11., 12., 13. Klasse im Gymnasium –, da wird man auf einmal gesiezt, weil dann bist du 18. Und wie gesagt, ab 18 siezt man meistens die Jugendlichen, die Halberwachsenen."),
 (P(17), "Und auch Lehrer, die ich seit der fünften Klasse zum Beispiel hatte und die mich immer mit Vornamen und „du“ angesprochen haben, die mussten mich dann siezen und „Frau …“ sagen. Und das war dann doch irgendwie nicht unangenehm, aber ein sehr, sehr komisches Gefühl. Zum Beispiel, wenn man im Unterricht sitzt, und dann plötzlich: „Kannst du mir mal kurz erklären …“ – und dann: „Ah, können Sie mir kurz erklären …“"),
 (H, "Ja, Matt, das war deine Episode für heute. Was mich jetzt interessiert: Bist du denn jetzt schlauer geworden?"), (M, "Nicht wirklich. Ich habe so viele verschiedene Antworten bekommen, und ich denke, die Deutschen sind sich selbst nicht so sicher."),
 (H, "Das ist nämlich leider der Fall beim Duzen und Siezen. Dieses Thema ist, na ja, ein Thema, das auch sehr unterschiedlich ist in Deutschland. Verschiedene Generationen behandeln das anders, in verschiedenen Städten wird das anders gehandhabt, in verschiedenen sozialen Schichten auch. In Firmen kann das anders sein: In manchen Firmen duzt sich jeder, jeder duzt den Chef, in manchen anderen Firmen ist das unmöglich."),
 (H, "Also, wir hoffen, dass ihr vielleicht einen kleinen Einblick bekommen habt. Danke, Matt, dass du dabei warst!"), (M, "Ja, danke!"), (H, "Danke fürs Zuschauen und bis zur nächsten Woche bei Easy German! Tschüss!"),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode with guest presenter Matt (USA). Auto-generated captions of fair quality with many spelling variants of duzen/siezen ('dutzen', 'sizen', 'sieen') – normalised.", "medium"),
          (67, "dutzen und sizen", "Duzen und Siezen", "ASR (systematic)", "high"), (133, "sagen sie immer du nein im cooler nein", "(omitted)", "Unclear fragment", "low"),
          (175, "das ist so eine Frage nutze ich manche Leute und ich sag kannst mir auch nutzen", "(omitted)", "Garbled ('nutzen' for 'duzen')", "low"), (207, "förmlicher so z. die Polizei", "Förmlicher. – Zum Beispiel die Polizei", "ASR segmentation", "medium"),
          (236, "ja so soll man siez immer benutzen und dann wenn man bet dann ist es okay vol dzen", "(omitted)", "Unclear", "low"), (343, "angerempelt … ind dem kennen wir uns", "angeranzt … Seit wann kennen wir uns?", "ASR; meaning from context", "low"),
          (368, "als ob ich ihm ich mich ihm anbietere", "als ob ich mich ihm anbiedere", "ASR", "medium"), (409, "hey kannst du mir eine Zigarette geben sage ich das ist meine letzte Schl", "(omitted)", "Unclear anecdote", "low"),
          (423, "wenn man jetzt z.B vorgicht ist oder irgendwo anders die Leute sollte man in der Regel sizen", "(omitted)", "Unclear", "low")]:
    c.log(*a)
V = c.vocab
V("duzen", "Verb", "to address with 'du'", "dann darfst du duzen", "Wir duzen uns.", group="Anrede", forms="duzt – hat geduzt")
V("siezen", "Verb", "to address with 'Sie'", "dann musst du siezen", "Ich sieze meine Chefin.", group="Anrede", forms="siezt – hat gesiezt")
V("Anrede", "Nomen", "form of address", "diesen Unterschied mit der Anrede", "Welche Anrede ist hier richtig?", article="die", plural="die Anreden", group="Anrede", note="ansprechen")
V("Respekt bewahren", "Ausdruck", "to maintain respect", "wenn du Respekt bewahren möchtest", "Auch im Streit sollte man Respekt bewahren.", level="expression", group="Höflichkeit")
V("vertraut sein mit", "Ausdruck", "to be familiar/close with", "wenn du schon mit jemandem vertraut bist", "Ich bin mit dem Thema vertraut.", level="expression", group="Beziehungen")
V("anbieten", "Verb, trennbar", "to offer", "Derjenige bietet es dir an, ihn zu duzen.", "Darf ich Ihnen das Du anbieten?", group="Anrede", forms="bietet an – hat angeboten", note="das Du anbieten")
V("üblich", "Adj.", "usual, customary", "Unter jungen Leuten ist es üblich, dass man sich duzt", "Das ist in Deutschland so üblich.", group="Regeln")
V("Achtung", "Nomen", "respect; attention", "Aber es ist immer eine Frage von Achtung", "Achtung vor älteren Menschen ist wichtig.", article="die", plural="(kein Plural)", group="Höflichkeit", note="auch: Achtung! = Attention!")
V("plump", "Adj.", "clumsy, crude, too familiar", "aber es ist auch immer ein bisschen plump", "Das war ein plumper Versuch.", level="extra", group="Höflichkeit")
V("Höflichkeitsform", "Nomen", "polite form", "Also im Deutschen ist „Sie“ die Höflichkeitsform", "„Sie“ ist die Höflichkeitsform im Deutschen.", article="die", plural="die Höflichkeitsformen", group="Anrede")
V("respektvoll", "Adj.", "respectful", "wenn man Leute nicht kennt zum Beispiel und respektvoll ist", "Sie spricht immer respektvoll mit Kunden.", group="Höflichkeit")
V("übel nehmen", "Verb", "to take offence", "Ältere Leute nehmen das manchmal ganz übel.", "Nimm es mir nicht übel!", group="Gefühle", forms="nimmt übel – hat übel genommen")
V("förmlich", "Adj.", "formal", "Förmlicher.", "Der Brief ist sehr förmlich.", group="Anrede", note="Gegenteil: locker, informell")
V("Beamte", "Nomen (Adj.)", "civil servant, official", "Das sind Beamte.", "Ein Beamter hat mir geholfen.", article="der", plural="die Beamten", group="Staat", note="ein Beamter, der Beamte; die Beamtin")
V("erziehen", "Verb", "to bring up, to educate", "Also ich wurde so erzogen", "Sie hat ihre Kinder streng erzogen.", group="Familie", forms="erzieht – hat erzogen", note="die Erziehung")
V("Autoritätsperson", "Nomen", "authority figure", "Autoritätspersonen zum Beispiel", "Lehrer sind für Kinder Autoritätspersonen.", article="die", plural="die Autoritätspersonen", level="extra", group="Gesellschaft")
V("eine Wand aufbauen", "Ausdruck", "to put up a wall (distance)", "baut man automatisch irgendwie eine Wand auf", "Mit „Sie“ baut man eine Wand auf.", level="expression", group="Beziehungen")
V("Klassenkamerad", "Nomen", "classmate", "Klassenkameraden", "Mein Klassenkamerad wohnt neben mir.", article="der", plural="die Klassenkameraden", group="Schule")
V("peinlich", "Adj.", "embarrassing", "Und ja, das war peinlich.", "Das ist mir total peinlich!", group="Gefühle")
V("sich anbiedern", "Verb, reflexiv", "to curry favour, to be overly familiar", "als ob ich mich ihm anbiedere", "Er biedert sich beim Chef an.", level="extra", group="Höflichkeit", forms="biedert sich an – hat sich angebiedert")
V("eingehen auf", "Verb, trennbar + Akk.", "to respond to, to go along with", "dann kann man natürlich darauf eingehen", "Sie ist auf meinen Vorschlag eingegangen.", group="Kommunikation", forms="geht ein – ist eingegangen")
V("Abstand", "Nomen", "distance", "ein Zeichen von einem gewissen Abstand voneinander", "Bitte halten Sie Abstand.", article="der", plural="die Abstände", group="Beziehungen")
V("schüchtern", "Adj.", "shy", "Wenn man da jetzt schüchtern ist", "Als Kind war ich sehr schüchtern.", group="Eigenschaften")
V("unangenehm", "Adj.", "unpleasant, awkward", "Das ist jetzt aber unangenehm.", "Die Situation war mir unangenehm.", group="Gefühle")
V("ansprechen", "Verb, trennbar", "to address, to speak to", "Wenn ich jetzt auf der Straße jemanden anspreche", "Darf ich Sie kurz ansprechen?", group="Kommunikation", forms="spricht an – hat angesprochen")
V("Oberstufe", "Nomen", "upper school (years 11–13)", "da wird man auf einmal gesiezt, weil dann bist du 18", "In der Oberstufe wählt man Leistungskurse.", article="die", plural="die Oberstufen", group="Schule")
V("handhaben", "Verb", "to handle, to deal with", "in verschiedenen Städten wird das anders gehandhabt", "Wie handhabt ihr das in eurer Firma?", group="Regeln", forms="handhabt – hat gehandhabt")
V("Schicht", "Nomen", "class (social); layer; shift", "in verschiedenen sozialen Schichten auch", "Alle sozialen Schichten sind betroffen.", article="die", plural="die Schichten", group="Gesellschaft", note="Recycled from chapter 79 (shift)")
c.grammar_new("du_sie_regeln", "Duzen oder siezen? Regeln und Formen", "du or Sie? Rules and forms",
 "Sie (formal): strangers, adults you don't know, officials (police, bank, authorities), doctors, teachers (from Oberstufe, teachers also say Sie to pupils), older people, most business contacts. du (informal): family, friends, children, young people among themselves, many start-ups and some companies, online. The switch: the older or higher-ranking person offers the du (das Du anbieten): 'Wollen wir uns duzen?' / 'Sie können mich gern duzen.' Forms: Sie + 3rd person plural verb (Sie kommen), possessive Ihr, dative Ihnen; du + -st (du kommst), dein, dir/dich; plural informal: ihr (ihr kommt), euer, euch.",
 {"head": ["", "formell", "informell (Sg.)", "informell (Pl.)"], "rows": [["Nominativ", "Sie kommen", "du kommst", "ihr kommt"], ["Akkusativ", "Ich sehe Sie.", "Ich sehe dich.", "Ich sehe euch."], ["Dativ", "Ich helfe Ihnen.", "Ich helfe dir.", "Ich helfe euch."], ["Possessiv", "Ihr Auto", "dein Auto", "euer Auto"], ["Imperativ", "Kommen Sie!", "Komm!", "Kommt!"]]},
 ["Also im Deutschen ist „Sie“ die Höflichkeitsform", "Kann ich dich duzen?", "Derjenige bietet es dir an, ihn zu duzen."],
 ["Darf ich Ihnen das Du anbieten?", "Wollen wir uns duzen?", "Entschuldigung, können Sie mir helfen?"],
 "When in doubt, start with Sie. It is easy to switch to du – but switching back is awkward.",
 [{"q": "Ich helfe ___. (Sie)", "a": "Ihnen"}, {"q": "Wer bietet das Du an?", "a": "die ältere oder höhere Person"}, {"q": "Beim Arzt: du oder Sie?", "a": "Sie"}])
c.grammar_lib("passiv", ["da wird gesiezt", "in verschiedenen Städten wird das anders gehandhabt", "die wurden gesiezt"],
 new=["In unserer Firma wird geduzt.", "Lehrer werden in der Schule gesiezt.", "Früher wurde viel mehr gesiezt."],
 note="Impersonal passive without subject describes customs: Hier wird geduzt. Da wird gesiezt. Past: wurde geduzt.",
 title_en="Review: Hier wird geduzt.")
c.grammar_lib("als_ob", ["als ob ich mich ihm anbiedere", "Das ist eben nicht wie in England."],
 new=["Er tut so, als ob wir alte Freunde wären.", "Es wirkt, als ob du keinen Respekt hättest.", "Sie spricht mit mir, als wäre ich ihr Kind."],
 note="als ob + Konjunktiv (or indicative in speech): it would seem as if …",
 title_en="Review: als ob …")
t = c.t
c.write(
 title_de="Duzen und Siezen", title_en="du or Sie?",
 hook="American guest presenter Matt asks Berliners the question every learner struggles with: when do you say 'du' and when 'Sie'? The answers are surprisingly different – from 'always start with Sie' to 'I say du to everyone' – and even Germans aren't sure. Plus: the strange moment when your teacher suddenly says 'Sie' to you at 18.",
 study_time_min=150,
 outcomes=[{"de": "Ich weiß, wann man duzt und wann man siezt.", "en": "I know when to use du and when Sie."},
  {"de": "Ich kann das Du anbieten oder fragen, ob man sich duzt.", "en": "I can offer or ask about using du."},
  {"de": "Ich kann die Formen von Sie, du und ihr richtig verwenden.", "en": "I can use the forms of Sie, du and ihr."},
  {"de": "Ich kann über Höflichkeit und Abstand sprechen.", "en": "I can talk about politeness and distance."}],
 toc={"kommunikation": ["die richtige Anrede wählen", "das Du anbieten", "peinliche Situationen lösen"], "wortschatz": ["Anrede", "Höflichkeit", "Gefühle"], "grammatik": ["du oder Sie? Formen und Regeln", "Hier wird geduzt.", "als ob …"], "aussprache": ["Sie, sie und Sie – Betonung"], "landeskunde": "Das Du anbieten", "film": "Duzen und Siezen"},
 meet_episode={"intro": "Matt, a former Easy German viewer from the USA who now works with the team, asks people in Berlin to explain the difference between duzen and siezen.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Matt", "role": "guest presenter from the USA"}], "format": "Street interviews.",
  "before_watch": ["Is there a polite form in your language?", "Do you say du or Sie to your teacher?", "Have you ever used the wrong form?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is Matt from?", "options": ["The USA", "England", "Canada"], "answer": 0},
   {"q": "Is there one clear rule, according to the answers?", "options": ["No, people answer very differently", "Yes, everyone agrees", "Only for children"], "answer": 0},
   {"q": "What does Matt think at the end?", "options": ["The Germans themselves aren't sure", "It's very easy", "Only du is used today"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "When may you say du to someone you don't know well, according to Person 1?", "options": ["When they offer it", "Always", "Never"], "answer": 0, "t": t("bietet es dir an")},
   {"q": "Why does Person 10 say du to almost everyone?", "options": ["Sie builds a wall; she prefers informal", "She doesn't know Sie", "She is very young"], "answer": 0, "t": t("Wand auf")},
   {"q": "Who should you always say Sie to, according to Person 6?", "options": ["The police – they are officials", "Friends", "Children"], "answer": 0, "t": t("Beamte")},
   {"q": "What happened to Person 15's father?", "options": ["People told him to say Sie", "He got a fine", "Nothing"], "answer": 0, "t": t("mein Vater")},
   {"q": "When do teachers start saying Sie to pupils?", "options": ["In the upper school, at about 18", "In year 5", "Never"], "answer": 0, "t": t("Oberstufe")}]}},
 vocab_map={"title": "du oder Sie", "groups": [
   {"label": "Anrede", "items": ["duzen", "siezen", "die Anrede", "anbieten", "die Höflichkeitsform", "förmlich", "ansprechen"]},
   {"label": "Höflichkeit und Abstand", "items": ["Respekt bewahren", "die Achtung", "respektvoll", "plump", "sich anbiedern", "der Abstand", "eine Wand aufbauen", "vertraut sein mit"]},
   {"label": "Gefühle", "items": ["übel nehmen", "peinlich", "schüchtern", "unangenehm", "eingehen auf"]},
   {"label": "Gesellschaft", "items": ["üblich", "der Beamte", "erziehen", "die Autoritätsperson", "der Klassenkamerad", "die Oberstufe", "handhaben", "die Schicht"]}]},
 pronunciation={"focus": "Sie, sie und Sie", "explanation": "In speech, formal Sie (you) and sie (she/they) sound the same [ziː]. Context and the verb ending help: Sie kommen (you/they), sie kommt (she). In writing, formal Sie and Ihr/Ihnen are always capitalised. When offering du, the stress is on DU: Wollen wir uns DUzen?",
  "items": [{"de": "Kommen Sie?", "note": "formal you"}, {"de": "Kommt sie?", "note": "she"}, {"de": "Wollen wir uns duzen?", "note": "DU-zen"}, {"de": "siezen", "note": "SIE-zen"}],
  "task": "Sagen Sie höflich: „Frau Berger, wollen wir uns nicht duzen? Ich heiße Tom.“"},
 real_life=[{"title": "Neue Kollegin", "context": "Im Büro. / In the office.", "lines": [
   {"speaker": "Herr Lang", "text": "Guten Morgen, Frau Novak. Wie war Ihr erster Tag?"}, {"speaker": "Frau Novak", "text": "Sehr gut, danke! Alle sind so nett."},
   {"speaker": "Herr Lang", "text": "Bei uns im Team duzen sich eigentlich alle. Ich bin Michael. Darf ich Ihnen das Du anbieten?"}, {"speaker": "Frau Novak", "text": "Gern! Ich bin Ivana."},
   {"speaker": "Herr Lang", "text": "Schön, Ivana. Dann sag Bescheid, wenn du Hilfe brauchst."}]},
  {"title": "Peinlicher Moment", "context": "Ein Student beim Arzt. / A student at the doctor's.", "lines": [
   {"speaker": "Student", "text": "Hallo! Kannst du mir was gegen Halsschmerzen geben?"}, {"speaker": "Ärztin", "text": "Guten Tag. Hier sagt man eigentlich „Sie“."},
   {"speaker": "Student", "text": "Oh, Entschuldigung, das ist mir peinlich. Können Sie mir bitte etwas geben?"}, {"speaker": "Ärztin", "text": "Kein Problem. Fangen wir noch mal von vorne an."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["duzen", "to say du"], ["siezen", "to say Sie"], ["die Anrede", "form of address"], ["peinlich", "embarrassing"], ["förmlich", "formal"], ["übel nehmen", "to take offence"], ["der Abstand", "distance"], ["schüchtern", "shy"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer sagt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was ist laut Person 2 der Unterschied zu England?", "options": ["Junge Leute duzen sich, Ältere werden gesiezt.", "Alle sagen du.", "Alle sagen Sie."], "answer": 0, "explain": "„Unter jungen Leuten ist es üblich …“", "t": t("wie in England")},
   {"q": "Was sagt Person 3 über Berlin?", "options": ["Da darfst du alles.", "Da siezt man alle.", "Da spricht man Englisch."], "answer": 0, "explain": "„Wir sind Berlin, da darfst du alles.“", "t": t("Wir sind Berlin")},
   {"q": "Was rät Person 11?", "options": ["Immer mit „Sie“ anfangen, wenn man jemanden nicht kennt.", "Immer duzen.", "Nie fragen."], "answer": 0, "explain": "„… zu siezen. Immer.“", "t": t("Immer.")},
   {"q": "Wie war es für Person 17, plötzlich gesiezt zu werden?", "options": ["ein sehr komisches Gefühl", "sehr schön", "egal"], "answer": 0, "explain": "„… ein sehr, sehr komisches Gefühl.“", "t": t("komisches Gefühl")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Matt war früher Easy-German-Zuschauer.", "answer": True, "explain": "„… selber mal ein Easy-German-Zuschauer …“", "t": t("Zuschauer gewesen")},
   {"q": "Person 8 sagt, die meisten sagen Nein, wenn man fragt.", "answer": False, "explain": "„… dann sagen die meisten Ja.“", "t": t("die meisten Ja")},
   {"q": "Person 12 wäre bei einem ausländischen Akzent nicht sauer.", "answer": True, "explain": "„… nicht sauer machen …“", "t": t("ausländischen Akzent")},
   {"q": "In allen Firmen duzt man den Chef.", "answer": False, "explain": "„… in manchen anderen Firmen ist das unmöglich.“", "t": t("unmöglich")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Sie, du, ihr", "instruction_de": "Ergänzen Sie Ihnen, dir, euch oder Ihr.", "instruction_en": "Fill in.", "items": [
   {"q": "Kann ich ___ helfen, Frau Weber?", "answers": ["Ihnen"], "explain": "formell, Dativ."},
   {"q": "Kann ich ___ helfen, Tom?", "answers": ["dir"], "explain": "informell, Dativ."},
   {"q": "Kann ich ___ helfen, Kinder?", "answers": ["euch"], "explain": "ihr → euch."},
   {"q": "Ist das ___ Auto, Herr Kaya?", "answers": ["Ihr"], "explain": "formell, Possessiv."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Unpersönliches Passiv", "instruction_de": "Ergänzen Sie wird oder wurde.", "instruction_en": "Fill in wird or wurde.", "items": [
   {"q": "Beim Arzt ___ gesiezt. (heute)", "answers": ["wird"], "explain": "Präsens."},
   {"q": "Als ich jung war, ___ nur unter Freunden geduzt.", "answers": ["wurde"], "explain": "Präteritum."},
   {"q": "In unserer Firma ___ geduzt.", "answers": ["wird"], "explain": "Präsens."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Imperativ", "instruction_de": "Ergänzen Sie den Imperativ von kommen.", "instruction_en": "Fill in the imperative of kommen.", "items": [
   {"q": "Frau Kim, ___ Sie bitte herein!", "answers": ["kommen"], "explain": "formell: Kommen Sie!"},
   {"q": "Lisa, ___ bitte herein!", "answers": ["komm", "komme"], "explain": "du: Komm!"},
   {"q": "Kinder, ___ bitte herein!", "answers": ["kommt"], "explain": "ihr: Kommt!"}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["uns duzen?", "Wollen", "wir"], "answer": "Wollen wir uns duzen?", "alt": []},
   {"words": ["das Du", "Darf ich", "anbieten?", "Ihnen"], "answer": "Darf ich Ihnen das Du anbieten?", "alt": []},
   {"words": ["peinlich.", "Das", "mir", "ist"], "answer": "Das ist mir peinlich.", "alt": []},
   {"words": ["gesiezt.", "Beim Arzt", "wird"], "answer": "Beim Arzt wird gesiezt.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Das Duzen ist ein bisschen plump.“", "options": ["zu direkt, zu vertraut", "sehr höflich", "sehr schwierig"], "answer": 0, "explain": "plump = ungeschickt, zu direkt.", "t": t("plump")},
   {"q": "„Mit „Sie“ baut man eine Wand auf.“", "options": ["„Sie“ schafft Distanz.", "Man baut ein Haus.", "„Sie“ ist falsch."], "answer": 0, "explain": "= Abstand schaffen.", "t": t("Wand auf")},
   {"q": "„Ältere Leute nehmen das übel.“", "options": ["Sie sind beleidigt.", "Sie finden es gut.", "Sie verstehen es nicht."], "answer": 0, "explain": "übel nehmen = beleidigt sein.", "t": t("übel")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Anrede in meiner Kultur", "instruction_de": "Schreiben Sie 80–100 Wörter: Gibt es in Ihrer Sprache eine Höflichkeitsform? Wann benutzt man sie? Hatten Sie schon eine peinliche Situation mit du/Sie?", "instruction_en": "Write 80–100 words about forms of address.",
   "items": [{"q": "meine Sprache – Regeln – peinliche Situation"}],
   "model": "In meiner Muttersprache Türkisch gibt es auch eine Höflichkeitsform: „siz“. Man benutzt sie bei Fremden, älteren Menschen und im Beruf – ziemlich ähnlich wie im Deutschen. Trotzdem finde ich Duzen und Siezen schwierig. Am Anfang habe ich in Deutschland meine Nachbarin geduzt, weil sie jung aussah. Sie hat es mir nicht übel genommen, aber es war mir sehr peinlich. Heute fange ich immer mit „Sie“ an und warte, bis mir jemand das Du anbietet. In meiner Firma duzen sich alle, sogar mit dem Chef. Das finde ich angenehm, weil es keinen so großen Abstand gibt."}],
 speaking_mission={"goal": "Rollenspiele: Wählen Sie die richtige Anrede (Bank, WG-Party, neue Kollegin, Polizist). Üben Sie auch, das Du anzubieten. / Role-plays.",
  "prep": ["Wer ist die Person?", "du oder Sie?", "Wer bietet das Du an?"],
  "starters": ["Entschuldigen Sie, …", "Darf ich Ihnen das Du anbieten?", "Wollen wir uns duzen?", "Sie können mich gern duzen.", "Oh, Entschuldigung – fangen wir noch mal an."],
  "checklist": ["I chose the right form.", "I used Ihnen/Ihr correctly.", "I offered the du politely.", "I repaired a mistake politely."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Polizist: du oder Sie?", "a": "Sie"}, {"q": "Wer bietet das Du an?", "a": "die ältere / höhere Person"}, {"q": "Ich helfe ___. (Sie)", "a": "Ihnen"},
   {"q": "Imperativ formell von „kommen“?", "a": "Kommen Sie!"}, {"q": "Was bedeutet „peinlich“?", "a": "unangenehm, man schämt sich"}, {"q": "In der Oberstufe sagen Lehrer zu Schülern oft …?", "a": "Sie"}],
  "can_do": ["I know when to use du or Sie.", "I can offer the du.", "I can use the forms.", "I can talk about politeness."]},
 sprachmemo={"prompts": ["Wann sagen Sie „du“, wann „Sie“?", "Gibt es in Ihrer Sprache eine Höflichkeitsform?", "Erzählen Sie von einer peinlichen Situation mit der Anrede.", "Wie ist es in Ihrer Firma oder Schule?"]},
 culture_note={"title": "Das Du anbieten", "text": "The switch from Sie to du is a small ritual in German. Traditionally, the older or higher-ranking person, or the woman, offers the du ('Wollen wir uns duzen?'). In the past, people sometimes marked it with a drink ('Brüderschaft trinken'). Today, the rules vary: young people, students, sports clubs, start-ups, IKEA shops and most online communities use du almost automatically, while banks, authorities, doctors and many traditional companies stay with Sie. If you are unsure, start with Sie – no one will be offended, and the other person can still offer the du."})
