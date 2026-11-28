"""ep134 – We Asked Berliners How Much They Earn | Easy German 406"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(134, "TLZB7vRqpfU", "We Asked Berliners How Much They Earn | Easy German 406", 733, ads=[(499, 531, "Membership plug"), (679, 733, "Comment request and membership plug")])
H, J, P = "Cari", "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "In Deutschland ist es ein echtes Tabuthema, darüber zu sprechen, was man verdient. Und genau deshalb gehen wir halt mal auf die Straße und fragen einfach diese provokante Frage: Was verdienst du? Ich freue mich schon auf die Antworten. Los geht's!"),
 (H, "Wie viel verdienst du?"), (P(1), "Das ist wirklich eine ziemlich typische Frage. Da muss ich jetzt erst mal kurz überlegen, ob ich da so geradeaus reagiere.", unc("Partly unclear")),
 (P(2), "Es ist schwer zu sagen. Das schwankt immer sehr, je nachdem, wie viel ich arbeite. Aber zwischen so 1000 und 2000 Euro im Monat.", unc("Partly unclear")),
 (P(3), "Für mich genug und ausreichend. Doch so viel, dass ich happy bin und hier in Berlin leben kann.", unc("Partly unclear")),
 (P(4), "Ich verdiene immer unterschiedlich viel Geld, aber auch Wertschätzung.", unc("Partly unclear")),
 (P(5), "Okay, aber beantworte ich gerne. Also, mittlerweile genug. Und wenn man von netto redet, dann sind es, lass mich nachdenken, 2000 Euro. Das ist zwar nicht die Welt, aber mir reicht das.", unc("Partly unclear")),
 (P(6), "Das ist tatsächlich bei mir unterschiedlich, weil ich einen Job habe, aber ich bekomme noch zusätzliche Leistungen. Genau deswegen variiert das bei mir tatsächlich.", unc("Partly unclear")),
 (P(7), "Ich verdiene gemäß TV-L 13. Ich bin wissenschaftlicher Mitarbeiter, und da gibt es Tarifverträge.", unc("Partly unclear")),
 (P(8), "Im Moment gar kein Geld."), (H, "Wieso, gar kein Job? Wie überlebst du denn?"), (P(8), "Ich kriege ein bisschen Support von meiner Familie und habe noch einiges Angespartes vom Arbeiten."),
 (P(9), "Ich habe tatsächlich heute meinen Job gekündigt. Oder heute war mein letzter Arbeitstag. Und ich war die ganze Zeit im Vertrieb tätig und habe sehr gut verdient, da ich Software verkauft habe. Und deswegen gibt es die nächsten zwei, drei Monate frei, von meinem Ersparten vom letzten Jahr.", unc("ASR: 'mein erster arbeitstag'")),
 (H, "Wie viel verdienen Sie?"), (P(10), "Das ist unregelmäßig, weil ich selbstständig bin. Ja, ich weiß gar nicht, runtergebrochen ist es vielleicht 10.000 im Jahr.", unc("Partly unclear")),
 (P(11), "Ganz unterschiedlich. Es geht von 17 Euro bis 1800 die Stunde.", unc("Partly unclear")), (H, "1800 die Stunde? Respekt!"),
 (P(11), "Das ist nicht so die höchste Summe … Die kommt halt sehr selten vor, aber das kann passieren. Also, die Spanne von 17 bis fast 1800 ist durchaus möglich. Ich rede jetzt von einem Einzelbeispiel. Aber ich sage mal so, grundlegend von 17 bis 80 Euro, so ist der Schnitt, letztendlich je nachdem, was ich mache.", unc("Partly unclear")),
 (H, "Während wir hier über Gehälter reden, oder auch nicht reden – denn es ist ja immer noch ein Tabuthema in Deutschland –, fragt ihr euch bestimmt: Was ist denn eigentlich ein gutes Gehalt in Deutschland, und wie viel verdienen die Leute eigentlich in Deutschland? Dazu habe ich euch mal ein paar Zahlen mitgebracht."),
 (H, "Das Durchschnittsgehalt in Deutschland liegt ungefähr bei 3000 Euro brutto. Brutto heißt: Man zieht dann noch Steuern und Versicherungen ab, zum Beispiel Krankenversicherung, und dann hat man das Nettogehalt übrig. Und das ist das Geld, was man dann tatsächlich am Ende des Monats hat. Das durchschnittliche Nettogehalt beträgt in Deutschland circa 2000 Euro. Und der Mindestlohn in Deutschland, der beträgt 9 Euro 50 pro Stunde."),
 (H, "Jetzt variieren die Gehälter allerdings sehr stark, je nachdem, in welcher Branche man arbeitet. Wenn man zum Beispiel kellnert oder Verkäufer in einem Supermarkt ist, dann verdient man so zwischen 1800 und 2000 Euro im Monat. Wenn man aber zum Beispiel Ingenieur oder Arzt oder Ärztin ist, dann kann das auch schon schnell über 5000 Euro sein. Ihr seht, hier gibt es eine riesige Spanne."),
 (H, "Warum ist diese Frage ein Tabu in Deutschland? Warum stellt man nicht gerne diese Frage?"),
 (P(12), "Ich glaube, dass Deutschland gesellschaftlich ein sehr sozialer Staat ist, und für manche Leute ist viel Geld haben nichts, womit man angeben sollte, sondern es geht darum, dass alles gleich verteilt ist.", unc("Partly unclear")),
 (P(13), "In der Türkei, wo ich herkomme, sprechen die Leute viel über Geld.", unc("Partly unclear")),
 (P(14), "Finde ich auch nicht gut. Es ist auch zu viel Vergleichen, sich zu vergleichen, sich einzuordnen: Ist man irgendwie besser oder schlechter dran als der andere?", unc("Partly unclear")),
 (P(15), "Ich glaube, es gibt die Vorbehalte, dass man dann komisch beäugt wird, weil man entweder zu viel oder zu wenig verdient, gemessen daran, was man eigentlich tut. Also ich glaube, das ist einfach so historisch gewachsen, dass das ein bisschen tabuisiert worden ist. Aber eigentlich finde ich es gut, wenn man transparent redet. Also ich bin auch ein bisschen hin- und hergerissen.", unc("Partly unclear")),
 (P(16), "Geld ist ja generell immer so ein bisschen ein Tabuthema. Manchmal wollen die Leute nicht so richtig sagen, wie viel sie eigentlich haben, um sich danach nicht rechtfertigen zu müssen, wieso sie so mit ihrem Geld haushalten, wie sie damit haushalten.", unc("Partly unclear")),
 (P(17), "Das ist ja auch vom Arbeitgeber gewollt, weil der Arbeitgeber nicht will, dass sich die Arbeitnehmer untereinander unterhalten und austauschen. Weil jeder hat vielleicht einen anderen Stundenlohn, und wenn die sich dann austauschen und sehen: Die arbeiten das Gleiche und verdienen aber unterschiedlich, dann gibt es Ärger.", unc("Partly unclear")),
 (P(18), "Das ist schon richtig, es gibt überall Neider. Und die sagen dann auch: Der ist voll blöd, der verdient mehr, und sehen vielleicht auch nicht das komplette Spektrum, was derjenige zum Beispiel übernimmt, warum er vielleicht mehr verdient. Aber wenn es genau das Gleiche ist, ist es gut, sich auszutauschen.", unc("Partly unclear")),
 (P(19), "Es ist einfach nicht freundlich, quasi jedem auf die Nase zu binden, was man verdient, weil die Gehaltsunterschiede in Deutschland auch schon durchaus hoch sein können. Die Schere zwischen Arm und Reich wächst in Deutschland, und nicht jeder Beruf wird adäquat bezahlt. Wir kennen das: Soziale Berufe werden schlecht bezahlt, andere Berufe werden sehr gut bezahlt. Und von daher ist es respektvoll, zurückhaltend zu sein.", unc("Partly unclear")),
 (P(19), "Und das muss man auch sagen: Gehalt ist ja auch nicht alles. Menschen in Deutschland haben Geld mit Vermögen, mit Häusern, mit Einkommen, mit Erbschaften. Manche verdienen vielleicht wenig, haben aber viel Geld auf dem Konto. Und ich glaube, deswegen sind Menschen in Deutschland auch geneigt, dieser Frage erst mal auszuweichen und sie eher im engeren, wohlwollenden Freundeskreis konkret zu diskutieren.", unc("Partly unclear")),
 (H, "Denken Sie, dass die Bezahlung angemessen ist für das, was Sie leisten müssen?"), (P(20), "Gerade momentan habe ich sehr viel Arbeit, und das könnte, glaube ich, dementsprechend ein bisschen mehr sein, vom Gefühl her.", unc("Partly unclear")),
 (H, "Und war deine Bezahlung angemessen an dem, was du leisten musstest?"), (P(9), "Wenn überhaupt, dann war es zu viel.", unc("Partly unclear")),
 (H, "Sind Sie zufrieden mit dem, was Sie verdienen?"),
 (P(21), "Ich bin zufrieden, weil ich ein genügsamer Mensch bin. Also, ich habe früher schon mal mehr verdient, nicht viel mehr, aber ein bisschen mehr, und da war ich tatsächlich unzufriedener, weil mir die Arbeit keinen Spaß gemacht hat. Und jetzt arbeite ich in einem Kiosk, ganz einfach als Verkäufer, und es gibt mir mehr als vorher. Vorher hatte ich mehr Stress.", unc("Partly unclear")),
 (P(22), "Ich denke, der Mindestlohn sollte zum Beispiel erhöht werden.", unc("Partly unclear")),
 (P(23), "Für die Musik, die ich mache, wenn ich auflege, da könnte ich ein bisschen mehr Geld verdienen. Es ist in Ordnung, aber es ist noch Luft nach oben.", unc("Partly unclear")),
 (H, "Bist du zufrieden damit, was du verdienst?"),
 (P(24), "Ja, weil der Großteil meines Lebens mich so glücklich macht: meine Freunde, meine Familie, mein Mindset, so wie ich denke. Das andere läuft nebenbei. Also Hauptsache, es reicht, um sich das eine oder andere zu finanzieren. Aber ich glaube, das Wichtigste ist, dass man zufrieden mit seinem Leben ist, und Geld ist nicht das Leben. Der Alltag, Freunde, Familie sind für mich wichtig.", unc("Partly unclear")),
 (H, "Das ist sehr schön. Jetzt interessiert uns mal, was Janusch verdient."),
 (J, "Ja, ich verdiene genug. Aber mich interessiert am meisten, was davon übrig bleibt für mein Taschengeld, weil das gebe ich dann wirklich mit Freude aus, für neue Gitarren oder neue Verstärker oder neue Unterrichtsstunden.", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews by Cari in Berlin plus her short explanation with statistics; captions partly garbled. Figures are given as stated in the video (2021).", "medium"),
          (22, "eine ziemliche und typische verlage", "eine ziemlich typische Frage", "ASR", "low"), (48, "was verdienen die ich für wenig genug … wirklichkeit hin berlin", "Für mich genug und ausreichend … hier in Berlin leben kann", "ASR", "low"),
          (57, "dass wir nicht schön", "(omitted)", "Unclear", "low"), (95, "tv l 13 ich bin wissenschaftler mitarbeiter", "TV-L 13. Ich bin wissenschaftlicher Mitarbeiter", "ASR", "medium"),
          (126, "heute war mein erster arbeitstag", "heute war mein letzter Arbeitstag", "Context: he has just quit", "medium"), (176, "1000 aktuelle stunde dann respekt man", "1800 die Stunde? Respekt!", "ASR", "low"),
          (313, "ist das nicht ein thema web sicherheit in der türkei … sprechen leute viele bargeld", "In der Türkei … sprechen die Leute viel über Geld", "ASR; low confidence", "low"),
          (377, "gelten sie wirklich verdienen um danach nicht rechtfertigen zu müssen", "um sich danach nicht rechtfertigen zu müssen", "ASR", "medium"),
          (393, "deshalb revolte oder ähnlich wie auch mehr und so deswegen ist es eigentlich nur vom arbeitgeber geworden … night erzeugt", "dann gibt es Ärger.", "Unclear; summarised", "low"),
          (443, "die geschirre zwischen arm und reich", "Die Schere zwischen Arm und Reich", "ASR", "high"), (458, "seine gehaltshöhe seien geheilt check für die nase zu halten", "(omitted)", "Unclear", "low"),
          (548, "das ist teil lud der aussage prima", "(omitted)", "Unclear", "low"), (603, "da kann sich auch ein bisschen mehr geld viel verdienen", "da könnte ich ein bisschen mehr Geld verdienen", "ASR", "low")]:
    c.log(*a)
vocab(c, """
Tabuthema | Nomen | taboo subject | In Deutschland ist es ein echtes Tabuthema | Geld ist oft ein Tabuthema. | a=das | p=die Tabuthemen | g=Gesellschaft | n=das Tabu
verdienen | Verb | to earn | darüber zu sprechen, was man verdient | Wie viel verdienst du? | g=Geld | f=verdient – hat verdient | n=der Verdienst
provokant | Adj. | provocative | diese provokante Frage | Das war eine provokante Bemerkung. | l=extra | g=Kommunikation
schwanken | Verb | to fluctuate | Das schwankt immer sehr | Die Preise schwanken stark. | g=Geld | f=schwankt – hat geschwankt
ausreichend | Adj. | sufficient | Für mich genug und ausreichend. | Das Geld ist ausreichend. | g=Bewertung
Wertschätzung | Nomen | appreciation, esteem | aber auch Wertschätzung | Ich wünsche mir mehr Wertschätzung. | a=die | p=(kein Plural) | g=Arbeit
netto / brutto | Adj. | net / gross | Und wenn man von netto redet | Mein Gehalt ist 3000 Euro brutto. | g=Geld
variieren | Verb | to vary | Genau deswegen variiert das bei mir tatsächlich. | Die Preise variieren je nach Saison. | g=Geld | f=variiert – hat variiert
Tarifvertrag | Nomen | collective wage agreement | und da gibt es Tarifverträge | Die Gewerkschaft verhandelt den Tarifvertrag. | a=der | p=die Tarifverträge | l=extra | g=Arbeit
kündigen | Verb | to quit, to give notice | Ich habe tatsächlich heute meinen Job gekündigt. | Sie hat die Wohnung gekündigt. | g=Arbeit | f=kündigt – hat gekündigt | n=die Kündigung
das Ersparte | Nomen | savings | von meinem Ersparten vom letzten Jahr | Ich lebe von meinem Ersparten. | a=das | p=(kein Plural) | g=Geld | n=sparen
selbstständig | Adj. | self-employed | weil ich selbstständig bin | Er ist als Fotograf selbstständig. | g=Arbeit
Spanne | Nomen | range, span | die Spanne von 17 bis fast 1800 | Die Preisspanne ist groß. | a=die | p=die Spannen | g=Geld
Gehalt | Nomen | salary | Was ist denn eigentlich ein gutes Gehalt in Deutschland | Mein Gehalt kommt am Monatsende. | a=das | p=die Gehälter | g=Geld
Durchschnitt | Nomen | average | Das Durchschnittsgehalt in Deutschland | Im Durchschnitt arbeite ich 40 Stunden. | a=der | p=die Durchschnitte | g=Statistik | n=durchschnittlich
Steuern | Nomen, Plural | taxes | Man zieht dann noch Steuern und Versicherungen ab | In Deutschland zahlt man viele Steuern. | a=die | p=die Steuern | g=Geld
Mindestlohn | Nomen | minimum wage | Und der Mindestlohn in Deutschland | Der Mindestlohn wurde erhöht. | a=der | p=die Mindestlöhne | g=Arbeit
Branche | Nomen | industry, sector | je nachdem, in welcher Branche man arbeitet | Sie arbeitet in der IT-Branche. | a=die | p=die Branchen | g=Arbeit
angeben | Verb, trennbar | to show off | nichts, womit man angeben sollte | Er gibt mit seinem Auto an. | g=Verhalten | f=gibt an – hat angegeben
sich vergleichen | Verb | to compare oneself | sich zu vergleichen, sich einzuordnen | Vergleich dich nicht mit anderen! | g=Verhalten | f=vergleicht sich – hat sich verglichen
hin- und hergerissen | Ausdruck | torn | Also ich bin auch ein bisschen hin- und hergerissen. | Ich bin hin- und hergerissen. | l=expression | g=Gefühle
sich rechtfertigen | Verb | to justify oneself | um sich danach nicht rechtfertigen zu müssen | Du musst dich nicht rechtfertigen. | g=Kommunikation | f=rechtfertigt sich – hat sich gerechtfertigt
Neider | Nomen | envious person | es gibt überall Neider | Erfolg bringt Neider. | a=der | p=die Neider | l=extra | g=Gefühle | n=der Neid, neidisch
jemandem etwas auf die Nase binden | Ausdruck, ugs. | to tell sb. sth. (unnecessarily) | quasi jedem auf die Nase zu binden, was man verdient | Das muss ich nicht jedem auf die Nase binden. | l=expression | g=Kommunikation
angemessen | Adj. | appropriate, adequate | Denken Sie, dass die Bezahlung angemessen ist | Der Preis ist angemessen. | g=Bewertung
genügsam | Adj. | modest, undemanding | weil ich ein genügsamer Mensch bin | Sie lebt sehr genügsam. | l=extra | g=Charakter
Luft nach oben | Ausdruck | room for improvement | es ist noch Luft nach oben | Bei meinem Deutsch ist noch Luft nach oben. | l=expression | g=Bewertung
zufrieden | Adj. | satisfied | Sind Sie zufrieden mit dem, was Sie verdienen? | Ich bin mit meiner Arbeit zufrieden. | g=Gefühle | n=die Zufriedenheit
""")
c.grammar_lib("passiv", ["und nicht jeder Beruf wird adäquat bezahlt", "Soziale Berufe werden schlecht bezahlt, andere Berufe werden sehr gut bezahlt.", "Ich denke, der Mindestlohn sollte zum Beispiel erhöht werden."],
 new=["Pflegekräfte werden oft schlecht bezahlt.", "Das Gehalt wird am Monatsende überwiesen.", "Die Steuern müssen bezahlt werden."],
 note="Passive for general facts and demands: wird bezahlt / sollte erhöht werden.", title_en="Passive: wird bezahlt, sollte erhöht werden")
c.grammar_lib("relativ_was", ["Sind Sie zufrieden mit dem, was Sie verdienen?", "Denken Sie, dass die Bezahlung angemessen ist für das, was Sie leisten müssen?", "was davon übrig bleibt"],
 new=["Ich bin zufrieden mit dem, was ich habe.", "Das, was ich verdiene, reicht.", "Ich spare alles, was übrig bleibt."],
 note="Preposition + dem/das + was: mit dem, was …; für das, was …", title_en="mit dem, was …; für das, was …")
c.grammar_lib("vergleich", ["Also, ich habe früher schon mal mehr verdient, nicht viel mehr, aber ein bisschen mehr, und da war ich tatsächlich unzufriedener"],
 new=["Ich verdiene weniger als früher, bin aber glücklicher.", "Ärzte verdienen mehr als Kellner.", "Heute habe ich weniger Stress als vorher."],
 note="mehr / weniger / Komparativ + als; früher – heute.", title_en="Comparing then and now")
finish(c, title_de="Was verdienst du?", title_en="We asked Berliners how much they earn",
 hook="In Germany, talking about your salary is a real taboo – so Cari simply asks Berliners 'What do you earn?'. You'll hear honest numbers, polite dodges, the difference between brutto and netto, and why many people think money isn't the most important thing.",
 outcomes=[("Ich kann über Gehalt und Geld sprechen.", "I can talk about salary and money."), ("Ich verstehe brutto, netto und Mindestlohn.", "I understand gross, net and minimum wage."), ("Ich verwende das Passiv für Fakten und Forderungen.", "I use the passive for facts and demands."), ("Ich kann einer unangenehmen Frage höflich ausweichen.", "I can politely dodge an awkward question.")],
 komm=["über Geld sprechen", "einer Frage ausweichen", "Zufriedenheit ausdrücken"],
 intro="Cari asks Berliners the 'provocative' question how much they earn and why salaries are a taboo topic in Germany. She also explains some salary statistics.", speakers=[("Cari", "interviewer"), ("Janusch", "co-host"), ("Passers-by", "interviewees")], fmt="Street interviews with explanation.",
 before=["Do people talk about salaries in your country?", "What is the difference between gross and net?", "Is money important for happiness?"],
 viewing=[("Why is the question 'provocative'?", "Salaries are a taboo topic in Germany", "It is rude in all countries", "It's illegal", None), ("Do most people answer?", "Many answer, some dodge politely", "Nobody answers", "Everybody shows their payslip", None),
          ("What is most important for many?", "Being satisfied with life", "Earning a lot", "Owning a car", None),
          ("What is the average gross salary, according to Cari?", "About 3000 euros", "About 1000 euros", "About 8000 euros", "3000 Euro brutto"),
          ("What was the minimum wage at the time of the video?", "9.50 euros per hour", "15 euros", "5 euros", "9 Euro 50"),
          ("Why does Person 9 have no income right now?", "He quit his job and lives on savings", "He is ill", "He is a student", "gekündigt"),
          ("Why is Person 21 happier now with less money?", "His work is less stressful", "He won the lottery", "He works less", "Stress"),
          ("What does Janusch spend his pocket money on?", "Guitars, amplifiers and lessons", "Travel", "Clothes", "Gitarren")],
 tf=[("Person 2 verdient zwischen 1000 und 2000 Euro im Monat.", True, "„… zwischen so 1000 und 2000 Euro im Monat.“", "1000 und 2000"),
     ("Netto ist das Geld vor Steuern und Versicherungen.", False, "Netto ist das Geld, das man am Ende hat.", "Nettogehalt"),
     ("Laut Person 19 werden soziale Berufe gut bezahlt.", False, "„Soziale Berufe werden schlecht bezahlt …“", "schlecht bezahlt"),
     ("Person 24 findet Geld nicht das Wichtigste.", True, "„… Geld ist nicht das Leben.“", "Geld ist nicht das Leben")],
 dialogues=[("Gehaltsgespräch", "Mit der Chefin über das Gehalt. / A salary talk.", """Herr Kaya: Frau Lenz, ich möchte gern über mein Gehalt sprechen.
Frau Lenz: Gern. Was haben Sie sich vorgestellt?
Herr Kaya: Ich arbeite seit zwei Jahren hier und habe mehr Verantwortung. Ich finde, 300 Euro mehr wären angemessen.
Frau Lenz: Das kann ich verstehen. Ab Januar wird Ihr Gehalt um 200 Euro erhöht.
Herr Kaya: Danke, das ist ein guter Kompromiss."""),
  ("Eine unangenehme Frage", "Auf einer Party. / At a party.", """Ralf: Und, was verdient man so als Lehrerin?
Mira: Ach, das muss ich ja nicht jedem auf die Nase binden.
Ralf: Sorry, war eine blöde Frage.
Mira: Kein Problem. Sagen wir so: Ich bin zufrieden, aber es ist noch Luft nach oben.""")],
 open_task="Spricht man in Ihrem Land über Gehälter? Ist das Thema ein Tabu? Wie wichtig ist Ihnen Geld im Vergleich zu anderen Dingen? Schreiben Sie einen Kommentar (60–80 Wörter).",
 model="In meinem Land, den Niederlanden, spricht man ein bisschen offener über Geld als in Deutschland, aber auch nicht mit jedem. Mit meinen engen Freunden rede ich über mein Gehalt, mit Kollegen eher nicht. Ich finde Transparenz eigentlich gut, damit Frauen und Männer gleich bezahlt werden. Für mich ist Geld wichtig, aber nicht das Wichtigste. Ich bin zufrieden mit dem, was ich verdiene, weil mir meine Arbeit Spaß macht.",
 mission="Diskussion: Sollte man offen über Gehälter sprechen? Sammeln Sie Argumente dafür und dagegen und diskutieren Sie.", starters=["Ich finde, man sollte offen …, weil …", "Andererseits …", "Das muss man nicht jedem auf die Nase binden.", "Soziale Berufe sollten besser bezahlt werden.", "Für mich ist … wichtiger als Geld."],
 memo=["Ist Gehalt in Ihrem Land ein Tabuthema?", "Sind Sie zufrieden mit dem, was Sie verdienen?", "Welche Berufe sollten besser bezahlt werden?", "Wofür geben Sie Ihr Geld am liebsten aus?"],
 culture=("Gehalt, brutto und netto", "In Germany, a large part of gross salary (brutto) goes to income tax and social insurance (health, pension, unemployment and long-term care). As a rule of thumb, single employees keep roughly 60–65 % as net pay (netto). The statutory minimum wage was 9.50 euros when this video was filmed; it has risen several times since then (12.82 euros per hour in 2025). Many public-sector jobs are paid according to collective agreements such as TV-L, so salaries there are public. Since 2018, employees in larger companies have a legal right to ask how colleagues of the other gender are paid (Entgelttransparenzgesetz)."),
 pron="zahlen", pron_items=[("3000 Euro", "dreitausend Euro"), ("9,50 €", "neun Euro fünfzig"), ("1800", "tausendachthundert / achtzehnhundert"), ("10.000", "zehntausend")])
