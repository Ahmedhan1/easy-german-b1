"""ep141 – German Adverbs That Intensify A Statement | Super Easy German 205"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(141, "Ha18hag8N98", "German Adverbs That Intensify A Statement | Super Easy German 205", 409, ads=[(212, 276, "Membership plug")])
H, M = "Cari", "Mitch"
c.U = [
 (H, "Hallo, Leute! Es ist total schön, dass ihr wieder bei unserem neuen Video dabei seid. Dieses „total“, das ich gerade benutzt habe, ist ein Adverb, das eine große Intensität ausdrückt. Es bedeutet: Wir freuen uns nicht nur ein bisschen, wir freuen uns sehr.", unc("Presenter assumed to be Cari")),
 (H, "Im Deutschen gibt es eine Menge Adverbien, um verschiedene Intensitäten auszudrücken, von „überhaupt nicht“ bis „total“. Solche sogenannten Gradadverbien hört man in der gesprochenen Sprache häufig, und diese zeigen wir euch heute mal. Los geht's!"),
 (M, "Ich arbeite heute im Garten. Hilfst du mir?", unc("Speaker name 'Mitch' from the captions; question partly unclear")),
 (H, "Nee, danke. Aber es ist so schönes Wetter. Ich bin überhaupt nicht motiviert. Ich möchte lieber Musik hören."),
 (H, "Ich bin überhaupt nicht motiviert, mit Mitch im Garten zu arbeiten. Ich möchte lieber Musik hören. In der Szene benutze ich „überhaupt nicht“. Das ist wie ein „nicht“, aber noch viel stärker. Ich verstärke also meine Aussage damit. Eine Alternative zu „überhaupt nicht“ ist „gar nicht“.", unc("Partly unclear")),
 (H, "„Gar nicht“ und „überhaupt nicht“ stehen ganz links auf einer Skala von sehr negativ bis sehr positiv. Wir zeigen euch jetzt die nächsten Adverbien auf der Skala, die nicht ganz so negativ sind, aber immer noch negativ."),
 (H, "Hey, Mitch, ich fahre jetzt in ein Einrichtungsgeschäft. Ich will einige neue Kissen kaufen. Kommst du mit?"), (M, "Das passt mir gerade nicht so gut."), (H, "Wieso? Was hast du denn vor?"), (M, "Konzerttickets buchen.", unc("Partly unclear")), (H, "Oh ja."), (M, "Das passt mir gerade nicht so gut."),
 (H, "Hier hat Mitch das Adverb „nicht so“ genutzt. Er sagt: „Das passt mir gerade nicht so gut.“ „Nicht so“ ist nicht so stark wie „überhaupt nicht“, aber es hat auch eine verneinende Bedeutung, und Mitch möchte damit sagen, dass er eigentlich gerade keine Zeit hat. Eine Alternative dazu ist „nicht besonders“. Das hat dieselbe Bedeutung, klingt aber etwas formeller.", unc("Partly unclear")),
 (H, "Wie ihr seht, stehen Gradadverbien meist vor einem Adjektiv, wie zum Beispiel gut, schlecht oder motiviert. Wir gehen weiter nach rechts auf unserer Skala und wechseln jetzt in den positiven Bereich."),
 (M, "Wohin gehst du?"), (H, "Ich gehe einkaufen. Willst du was?"), (M, "Die Idee ist ziemlich gut. Ja, ich habe ziemlich großen Hunger.", unc("Speaker assignment partly uncertain")),
 (H, "Hier sagt Mitch zweimal „ziemlich“: „Ich finde die Idee ziemlich gut“ und „Ich habe ziemlich großen Hunger.“ Hier sind wir im positiven Bereich der Skala. Es geht also nicht mehr um eine Verneinung wie bei „überhaupt nicht“ und „nicht besonders“. Diese positive Verstärkung kann man mit „ziemlich“ ausdrücken. Es geht aber noch eine Stufe stärker, und diese Gruppe der Adverbien zeigen wir euch zum Schluss.", unc("Partly unclear")),
 (M, "Alles Gute zum Geburtstag!"), (H, "Danke, danke! Es sind Konzerttickets! Vollständig?", unc("Partly unclear")), (M, "Ja."), (H, "Das ist richtig genial! Wann ist das?"), (M, "Am Mittwoch. Hast du da Zeit?", unc("Partly unclear")), (H, "Ja, das passt total gut."),
 (H, "„Das ist richtig genial“, „Das passt total gut“: Hier benutze ich zwei Adverbien, „richtig“ und „total“. Diese Adverbien stehen am positiven Ende der Skala, also ganz rechts. Es geht nicht positiver. Ich bin begeistert und zeige das mit diesen Adverbien."),
 (H, "Weitere Adverbien, die eine ähnlich starke Bedeutung haben, sind „richtig“, „wirklich“, „besonders“ und „absolut“. Im gesprochenen Deutsch hört man auch oft das informelle „wahnsinnig“: „War richtig schön, das Konzert.“ Oder: „Das war wirklich gut.“ Und: „Ich bin wahnsinnig müde.“"),
 (H, "Wir fassen die Adverbien aus dieser Episode für euch zusammen: Mit „überhaupt nicht“ und „gar nicht“ verneint man sehr stark. Dann kommen „nicht so“ und „nicht besonders“. Auch mit diesen Gradadverbien verneint man, aber nicht ganz so stark. Auf der positiven Seite zeigt „ziemlich“ schon eine relativ starke Zustimmung oder Bejahung. Am stärksten sind auf der positiven Seite „richtig“, „total“, „wahnsinnig“ und noch einige andere Adverbien."),
 (H, "Wir hoffen, dass ihr mit diesem Video etwas Neues gelernt habt. Probiert doch mal, diese Wörter im Alltag zu nutzen. Bis zum nächsten Mal!"),
]
for a in [(0, "(whole video)", "(edited)", "Grammar explanation with acted scenes; captions mostly clear. The scene partner's name is taken from the captions ('Mitch').", "medium"),
          (33, "ich arbeite heute in graden", "Ich arbeite heute im Garten.", "ASR", "medium"), (61, "mit möchte im garten arbeiten", "mit Mitch im Garten zu arbeiten", "ASR; low confidence", "low"),
          (107, "konzerttickets buch", "Konzerttickets buchen", "ASR", "medium"), (138, "verneinen de", "verneinende", "ASR", "high"), (138, "klickt aber etwas formeller", "klingt aber etwas formeller", "ASR", "high"),
          (156, "scala", "Skala", "Spelling", "high"), (281, "es sind konzerttickets vollständig", "(partly unclear)", "Unclear", "low"), (373, "bejagung", "Bejahung", "ASR", "high"),
          (389, "diese werden im alltag … die idee ist ziemlich und hallo", "diese Wörter im Alltag … (outtake omitted)", "ASR; outtake", "medium")]:
    c.log(*a)
vocab(c, """
Adverb | Nomen | adverb | ist ein Adverb, das eine große Intensität ausdrückt | „Sehr“ ist ein Adverb. | a=das | p=die Adverbien | g=Grammatik
Intensität | Nomen | intensity | das eine große Intensität ausdrückt | Die Intensität des Trainings ist hoch. | a=die | p=die Intensitäten | g=Grammatik
ausdrücken | Verb, trennbar | to express | um verschiedene Intensitäten auszudrücken | Wie drückt man das auf Deutsch aus? | g=Kommunikation | f=drückt aus – hat ausgedrückt
überhaupt nicht | Ausdruck | not at all | Ich bin überhaupt nicht motiviert. | Das gefällt mir überhaupt nicht. | l=expression | g=Gradadverbien
gar nicht | Ausdruck | not at all | Eine Alternative zu „überhaupt nicht“ ist „gar nicht“. | Ich bin gar nicht müde. | l=expression | g=Gradadverbien
motiviert | Adj. | motivated | Ich bin überhaupt nicht motiviert. | Heute bin ich sehr motiviert. | g=Gefühle
verstärken | Verb | to strengthen, to intensify | Ich verstärke also meine Aussage damit. | „Sehr“ verstärkt das Adjektiv. | g=Grammatik | f=verstärkt – hat verstärkt
Aussage | Nomen | statement | Ich verstärke also meine Aussage damit. | Die Aussage ist richtig. | a=die | p=die Aussagen | g=Kommunikation
Skala | Nomen | scale | auf einer Skala von sehr negativ bis sehr positiv | Auf einer Skala von 1 bis 10 … | a=die | p=die Skalen | g=Grammatik
Einrichtungsgeschäft | Nomen | furniture/interior shop | ich fahre jetzt in ein Einrichtungsgeschäft | Im Einrichtungsgeschäft gibt es schöne Lampen. | a=das | p=die Einrichtungsgeschäfte | l=extra | g=Einkaufen
Kissen | Nomen | cushion | Ich will einige neue Kissen kaufen. | Das Kissen ist weich. | a=das | p=die Kissen | g=Einrichtung
passen + Dat. | Verb | to suit (time) | Das passt mir gerade nicht so gut. | Passt dir Montag? | g=Termine | f=passt – hat gepasst
nicht so | Ausdruck | not so, not very | Das passt mir gerade nicht so gut. | Der Film war nicht so gut. | l=expression | g=Gradadverbien
nicht besonders | Ausdruck | not particularly | Eine Alternative dazu ist „nicht besonders“. | Das Essen war nicht besonders gut. | l=expression | g=Gradadverbien
verneinend | Adj. | negating | aber es hat auch eine verneinende Bedeutung | „Kein“ ist ein verneinendes Wort. | l=extra | g=Grammatik | n=verneinen, die Verneinung
formell | Adj. | formal | klingt aber etwas formeller | Das ist eine formelle Einladung. | g=Sprache
Bereich | Nomen | area, range | in den positiven Bereich | Im oberen Bereich der Skala … | a=der | p=die Bereiche | g=Grammatik
ziemlich | Adv. | quite, rather | Die Idee ist ziemlich gut. | Es ist ziemlich kalt heute. | g=Gradadverbien
Stufe | Nomen | level, step | Es geht aber noch eine Stufe stärker | Die nächste Stufe ist B2. | a=die | p=die Stufen | g=Grammatik
genial | Adj. | brilliant, awesome | Das ist richtig genial! | Die Idee ist genial! | g=Bewertung
total | Adv., ugs. | totally | Ja, das passt total gut. | Ich bin total müde. | g=Gradadverbien
begeistert | Adj. | enthusiastic, thrilled | Ich bin begeistert | Die Kinder sind begeistert. | g=Gefühle
wahnsinnig | Adv., ugs. | incredibly | Ich bin wahnsinnig müde. | Das ist wahnsinnig teuer. | g=Gradadverbien
zusammenfassen | Verb, trennbar | to summarise | Wir fassen die Adverbien aus dieser Episode für euch zusammen | Kannst du das kurz zusammenfassen? | g=Lernen | f=fasst zusammen – hat zusammengefasst
Zustimmung | Nomen | agreement | eine relativ starke Zustimmung | Nicken bedeutet Zustimmung. | a=die | p=(kein Plural) | g=Kommunikation
""")
c.grammar_new("gradadverbien", "Gradadverbien: von „überhaupt nicht“ bis „total“", "Degree adverbs: from 'not at all' to 'totally'",
 "Degree adverbs (Gradadverbien) make an adjective weaker or stronger. They usually stand directly before the adjective. From negative to positive: überhaupt nicht / gar nicht (not at all) – nicht so / nicht besonders (not very; nicht besonders is a bit more formal) – ziemlich (quite) – sehr – richtig / wirklich / besonders / absolut / total / wahnsinnig (very, really; total and wahnsinnig are informal). Example: Ich bin überhaupt nicht motiviert. Die Idee ist ziemlich gut. Das ist richtig genial.",
 {"head": ["Stärke", "Adverb", "Beispiel"], "rows": [["sehr negativ", "überhaupt nicht / gar nicht", "Ich bin gar nicht müde."], ["negativ", "nicht so / nicht besonders", "Das passt mir nicht so gut."], ["positiv", "ziemlich", "Die Idee ist ziemlich gut."], ["sehr positiv", "sehr / wirklich / richtig", "Das war wirklich gut."], ["extrem (ugs.)", "total / wahnsinnig", "Ich bin wahnsinnig müde."]]},
 ["Ich bin überhaupt nicht motiviert.", "Das passt mir gerade nicht so gut.", "Das ist richtig genial!"],
 ["Der Film war gar nicht schlecht.", "Das Wetter ist nicht besonders schön.", "Ich bin total begeistert!"],
 "ziemlich is positive in German (quite good), not 'pretty bad'. Don't combine two degree adverbs (not: sehr total gut).",
 [{"q": "Stärker als „nicht“: …", "a": "überhaupt nicht / gar nicht"}, {"q": "„Die Idee ist ___ gut.“ (quite)", "a": "ziemlich"}, {"q": "Informell sehr stark: …", "a": "total / wahnsinnig"}])
c.grammar_lib("adj_nomen", ["Ja, ich habe ziemlich großen Hunger."],
 new=["Ich habe großen Durst.", "Das ist ein ziemlich großes Problem.", "Wir hatten richtig gutes Wetter."],
 note="Degree adverbs also stand before adjectives with endings: ziemlich großen Hunger, richtig gutes Wetter (adverb has no ending).", title_en="Degree adverb + adjective with ending")
c.grammar_lib("verben_praep_freuen", ["Wir freuen uns nicht nur ein bisschen, wir freuen uns sehr."],
 new=["Ich freue mich total auf das Konzert.", "Wir freuen uns sehr über das Geschenk.", "Sie freut sich wahnsinnig."],
 note="Degree adverbs often go with verbs of feeling: sich sehr / total / wahnsinnig freuen.", title_en="sich freuen + Gradadverb")
finish(c, title_de="Gradadverbien", title_en="German adverbs that intensify a statement",
 hook="'Überhaupt nicht', 'nicht so', 'ziemlich', 'total', 'wahnsinnig': little words that turn 'gut' into 'not good at all' or 'absolutely brilliant'. In short scenes about gardening, cushion shopping and a birthday present, Cari puts them on a scale from very negative to very positive.",
 outcomes=[("Ich kann Aussagen verstärken und abschwächen.", "I can intensify and soften statements."), ("Ich kenne Gradadverbien von negativ bis positiv.", "I know degree adverbs from negative to positive."), ("Ich unterscheide formelle und informelle Gradadverbien.", "I distinguish formal and informal ones."), ("Ich kann Termine zu- oder absagen.", "I can accept or decline plans.")],
 komm=["verstärken und abschwächen", "zu- und absagen", "begeistert reagieren"],
 intro="Cari explains German degree adverbs with short acted scenes and puts them on a scale from 'überhaupt nicht' to 'total'.", speakers=[("Cari", "presenter"), ("Mitch", "scene partner")], fmt="Grammar video with acted scenes.",
 before=["How do you say 'not at all' in German?", "What is stronger: ziemlich or sehr?", "Which words do you use when you are excited?"],
 viewing=[("What is the topic?", "Adverbs that make statements stronger or weaker", "Prepositions", "The past tense", None), ("Where do degree adverbs usually stand?", "Before an adjective", "At the end of the sentence", "After the verb only", None),
          ("Which adverbs are at the positive end?", "richtig, total, wahnsinnig", "gar nicht, nicht so", "kaum, selten", None),
          ("Why doesn't Cari want to work in the garden?", "The weather is nice – she'd rather listen to music", "She is ill", "It's raining", "Musik hören"),
          ("What does 'nicht besonders' sound like compared to 'nicht so'?", "A bit more formal", "More informal", "Stronger", "formeller"),
          ("What does Mitch say about the idea of shopping?", "Ziemlich gut", "Überhaupt nicht gut", "Total schlecht", "ziemlich gut"),
          ("What is the birthday present?", "Concert tickets", "Cushions", "A garden chair", "Konzerttickets"),
          ("Which informal adverb is common in spoken German?", "wahnsinnig", "äußerst", "keineswegs", "wahnsinnig")],
 tf=[("„Total“ drückt eine große Intensität aus.", True, "„… ein Adverb, das eine große Intensität ausdrückt.“", "große Intensität"),
     ("„Gar nicht“ steht ganz rechts auf der Skala.", False, "„… stehen ganz links …“", "ganz links"),
     ("„Ziemlich“ ist im positiven Bereich.", True, "„Hier sind wir im positiven Bereich …“", "positiven Bereich"),
     ("„Nicht so“ ist stärker als „überhaupt nicht“.", False, "„… nicht so stark wie „überhaupt nicht“ …“", "nicht so stark")],
 dialogues=[("Wie war der Film?", "Freunde nach dem Kino. / After the cinema.", """Ali: Und, wie fandest du den Film?
Lisa: Ehrlich gesagt nicht besonders gut. Die Story war ziemlich langweilig.
Ali: Echt? Ich fand ihn total spannend!
Lisa: Na ja, die Musik war wirklich schön, das stimmt."""),
  ("Eine Einladung", "Kollegen planen. / Colleagues making plans.", """Jonas: Hast du am Freitag Zeit für ein Bier nach der Arbeit?
Mia: Freitag passt mir nicht so gut. Ich bin wahnsinnig müde am Ende der Woche.
Jonas: Und Donnerstag?
Mia: Donnerstag passt total gut. Super Idee!""")],
 open_task="Bewerten Sie fünf Dinge aus Ihrem Alltag (Arbeit, Essen, Wetter, ein Film, Ihre Stadt) mit verschiedenen Gradadverbien – von „überhaupt nicht“ bis „total“. Schreiben Sie 60–80 Wörter.",
 model="Heute bin ich überhaupt nicht motiviert, weil es draußen grau und kalt ist. Meine Arbeit finde ich normalerweise ziemlich interessant, aber diese Woche ist sie nicht besonders spannend. Gestern habe ich einen Film gesehen, der war richtig gut – ich war total begeistert! Das Essen in der Kantine ist leider gar nicht lecker. Meine Stadt mag ich wahnsinnig gern, besonders im Sommer, wenn alle draußen sitzen.",
 mission="Bewertungs-Spiel: Eine Person nennt ein Thema (z. B. Montagmorgen, Pizza, Regen), die andere bewertet es mit einem Gradadverb. Danach tauschen.", starters=["Das finde ich überhaupt nicht …", "Das passt mir nicht so gut.", "Das ist ziemlich …", "Das ist richtig / total …", "Ich bin wahnsinnig …"],
 memo=["Worauf haben Sie heute gar keine Lust?", "Was finden Sie total genial?", "Was ist in Ihrer Stadt ziemlich gut?", "Was war zuletzt nicht besonders gut?"],
 culture=("Untertreibung und Übertreibung", "Germans are often said to understate: 'nicht schlecht' (not bad) can be real praise, and 'ganz gut' may mean 'good'. At the same time, younger people use strong informal intensifiers all the time – total, voll, mega, krass, wahnsinnig, richtig. In formal writing these sound too casual; there you would use sehr, äußerst, besonders or ausgesprochen. Listening for degree adverbs helps you understand how strongly someone really feels."),
 pron="melodie", pron_items=[("überHAUPT nicht", "stress on the adverb"), ("ZIEMlich gut", "ZIEM-"), ("TOtal genial", "TO-tal"), ("WAHNsinnig müde", "WAHN-")])
