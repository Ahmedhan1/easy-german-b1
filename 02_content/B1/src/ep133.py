"""ep133 – What Berliners Like And Dislike About Their Partners | Easy German 403"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(133, "mPrA1NJ42nw", "What Berliners Like And Dislike About Their Partners | Easy German 403", 698, ads=[(332, 380, "Membership plug"), (643, 698, "Membership plug and outro")])
H, J, P = "Cari", "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, gibt es eigentlich irgendwas, was du an mir nicht magst?"),
 (J, "Nicht mögen eigentlich nicht. Aber manchmal bin ich natürlich ein bisschen, ganz kleines bisschen genervt, wenn mir von irgendetwas zu viel kommt. Aber es ist nie was Schlimmes.", unc("Partly unclear")), (H, "Ja? Zum Beispiel?"),
 (J, "Du hast so eine Angewohnheit, morgens immer zu singen, mit deiner ungewohnt tiefen Stimme, und ich denke so: Okay, ich halte es aus, ich halte es aus, ich halte es aus. Aber irgendwann denke ich auch: Nein, jetzt ist genug. Und dann fange ich auch an zu singen, auch mit schiefer Stimme. Aber irgendwann sind wir beide quasi bedient und denken: Okay, jetzt ist Schluss damit.", unc("Partly unclear")),
 (H, "Gut. Wir wollen heute mal auf der Straße hier in Berlin wissen, was du an deinem Partner nicht magst oder magst. Los geht's!"),
 (J, "Seid ihr ein Pärchen? Seid ihr in einer Beziehung?"), (P(1), "Ja."), (J, "Und was findest du an deinem Partner am tollsten?"), (P(1), "Natürlich der Körper.", unc("The rest of the answer is unclear")),
 (J, "Bist du in einer festen Beziehung?"), (P(2), "Ja, ich bin seit sechs Jahren in einer festen Beziehung mit einem anderen Mann.", unc("A joke ('Nein, das ist mein Chef') is shortened")),
 (J, "Bist du in einer festen Beziehung?"), (P(3), "Ja, bin ich. Sehr glücklich sogar, mit einem Deutschlernenden."), (J, "Genau. Ich muss noch ein bisschen Deutsch lernen, ein bisschen mehr. Aber glücklich, sehr glücklich.", unc("The partner answers; speaker assignment uncertain")),
 (J, "Und was findest du an deiner Frau am tollsten?"), (P(4), "Ihr Lachen, ihr Humor. Das hilft. Das ist die Basis. Und die Freundschaft.", unc("Partly unclear")), (J, "Wie lange bist du mit ihr zusammen?"), (P(4), "Vier Jahre."),
 (J, "Was gefällt dir an deinem Mann?"), (P(5), "An meinem Mann seine Intelligenz und seine spontanen Ideen. Genau, ich finde seinen Charakter sehr toll, weil wir wie Yin und Yang sind. Wir sind zwei Unterschiede, die sich gut ergänzen.", unc("Partly unclear")),
 (P(6), "Was ich an ihr toll finde, ist, dass sie wahrscheinlich anders als alle anderen Frauen ist. Sie ist mehr als einzigartig.", unc("Partly unclear")),
 (P(7), "Eigentlich alles. Also, es passt alles, es ist super. Wir verstehen uns gut, und ja, eigentlich sind wir auf die Welt gekommen, um zueinander zu finden.", unc("Partly unclear")),
 (P(8), "Ich finde, dass meine Frau charmant ist, mutig und klug.", unc("Partly unclear")),
 (P(9), "Ganz wichtig ist auf jeden Fall auch, dass sie Humor hat. Und ich liebe ihr Lachen, also jetzt besonders in den schweren Zeiten. Das ist einfach total schön, wenn jemand an deiner Seite ist, der lacht. Also wir versuchen uns gegenseitig die Leichtigkeit irgendwie noch so beizubehalten.", unc("Partly unclear")),
 (P(10), "Wir haben den gleichen Humor."),
 (J, "Was findest du bei deinem Partner oder deiner Partnerin toll?"),
 (P(11), "Das jetzt in einen Satz zu packen, ist natürlich gar nicht so einfach. Ich würde sagen, einfach diese enge Freundschaft, dieses Verstanden-Fühlen, und ja, die Nähe, die Kommunikation. Also einfach, man ist ein gutes Team, und das ist halt, finde ich, am wichtigsten, also dieser freundschaftliche Part. Auch, weil wir zusammen leben, dass man sich auch gut aushält.", unc("Partly unclear")),
 (J, "Und was findest du nicht so toll an deinem Partner?"), (P(12), "Dass er leider rauchen muss.", unc("Partly unclear")),
 (J, "Gibt es Sachen, die dich an deinem Mann nerven?"), (P(13), "Sauberkeit, zum Beispiel. Er ist nicht so gut von seiner Mama erzogen worden, wie man ein Haus sauber macht.", unc("Partly unclear")),
 (J, "Und was finden Sie an Ihrer Frau nicht so toll?"), (P(14), "Ihr Charakter ist nicht immer angenehm. Aber ich bin es gewöhnt, damit umzugehen.", unc("Partly unclear")),
 (J, "Und was findest du nicht so toll an ihm?"), (P(15), "Eigentlich ist alles toll.", unc("Partly unclear")),
 (P(16), "Schwierige Frage. Nicht so viel, weil sonst wären wir nicht zusammen. Auf jeden Fall: Er ist vielleicht manchmal ein bisschen zu festgefahren. Er mag es nicht gerne, wenn sich die Situation jetzt radikal verändert. Er ist weniger spontan als ich. Aber es führt nicht zu großen Konflikten.", unc("Partly unclear")),
 (P(17), "Dass er mich manchmal kritisiert, und das mag ich überhaupt nicht. Aber außerdem gibt es nicht so viel, das ich nervig finde.", unc("Partly unclear")),
 (P(18), "Ach, manchmal explodiert sie so leicht. Ja, also sie ist sehr temperamentvoll, was ja gut ist. Aber auf der anderen Seite bringt einen das manchmal in eine schwierige Situation, also dass sie dann schnell an die Decke geht, wegen Kleinigkeiten auch manchmal.", unc("Partly unclear")), (J, "Das gibt eine bestimmte Spannung in der Beziehung."), (P(18), "Genau, das ist die Würze vielleicht.", unc("Partly unclear")),
 (J, "Was ist deine Vorstellung von einem Partner? Was wären die besten Eigenschaften, die du dir wünschen würdest?"),
 (P(19), "Humor auf jeden Fall, ganz viel Humor. Loyalität, Zuverlässigkeit, aber auch eine gewisse Spontaneität."),
 (P(20), "Dass man ehrlich zueinander ist, dass man füreinander da ist, und dass man auch offen und ehrlich kommunizieren kann."),
 (P(21), "Viel Freiheit, und dass man gemeinsam wachsen kann und sich nicht irgendwie die ganze Zeit aufeinander einstellt und sich dann nicht weiterentwickelt.", unc("Partly unclear")),
 (P(22), "Und ich glaube, man darf keine Erwartungen haben, sondern einfach nur zufällig ins Glück reinstolpern."),
 (P(23), "Ehrlichkeit, Vertrauen, Humor und Offenheit."),
 (P(24), "Offen sein ist super wichtig. Dann Humor und Intelligenz. Also ich könnte nicht mit jemandem sein, der nicht auf dem gleichen Niveau ist wie ich. Man müsste Sarkasmus verstehen können, auf alle Fälle.", unc("Partly unclear")),
 (P(25), "Zuneigung, Aufmerksamkeit, Ehrlichkeit ganz weit oben. Ja, einfach, dass man füreinander da ist.", unc("Partly unclear")),
 (P(26), "Ich finde auch Ehrlichkeit eines der wichtigsten Dinge, und auch, dass man auf derselben Kommunikationsebene ist, definitiv. Und ich finde sehr, sehr wichtig, dass man miteinander lachen kann."),
 (J, "Welche Eigenschaften sind für dich unangenehm und würden dich mit Sicherheit nerven?"),
 (P(27), "Wenn man nichts Neues erleben möchte, weil dann wird es irgendwann langweilig.", unc("Partly unclear")),
 (P(28), "Das hat ja wieder auch was mit Vertrauen zu tun. Man sollte sich nicht belügen. Man sollte eigentlich keine Regeln haben, weil es so selbstverständlich sein sollte, was okay ist und was nicht.", unc("Partly unclear")),
 (P(29), "Schlechte Manieren. Also, wenn man nicht weiß, wie man mit anderen umgehen soll, oder wenn man die Eltern schlecht behandelt. Das kann ich auch nicht ab.", unc("Partly unclear")),
 (P(30), "Und wenn er so viel redet. Also wenn er mich die ganze Zeit vollquatschen würde, nur monologisieren würde, wäre das für mich untragbar.", unc("Partly unclear")),
 (H, "Jetzt seid ihr dran: Schreibt uns mal einen Kommentar auf Deutsch hier unten. Was mögt ihr an eurem Partner, und was nervt euch total? Das ist für euch eine gute Übung. Danke, Janusch, für diese wunderbare Episode. Ciao!", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Conversation between Cari and Janusch and street interviews with couples; captions partly garbled. Unclear passages reconstructed only where clear.", "medium"),
          (0, "janus", "Janusch", "ASR (name)", "high"), (25, "mit seiner gewohnt tiefen stimme", "mit deiner ungewohnt tiefen Stimme", "ASR; low confidence", "low"), (32, "auch mit schiffen stimme", "auch mit schiefer Stimme", "ASR", "low"),
          (75, "haben wir gerade trainer gary locke also wie sie gerade … klar zu hingegen spricht", "(omitted)", "Unclear", "low"), (140, "eine plötzliche seine regierung", "(omitted)", "Unclear", "low"),
          (158, "wie gegen & young", "wie Yin und Yang", "ASR", "medium"), (197, "an mutig", "mutig", "ASR", "medium"), (204, "die homo hatte", "dass sie Humor hat", "ASR", "medium"),
          (264, "dass man sich auch gut aushalten gehandelt wurde hatte auch schaffen", "dass man sich auch gut aushält", "ASR", "low"), (299, "er ist ein sehr gut und mama knie im erzogen", "Er ist nicht so gut von seiner Mama erzogen worden", "ASR; low confidence", "low"),
          (315, "iro charakter", "Ihr Charakter", "ASR", "medium"), (386, "vielleicht will den ball … rasiert … sixt", "(omitted)", "Unclear", "low"), (425, "von des absoluten roja", "(omitted)", "Unclear", "low"),
          (440, "ich hätte eine starke frau zu sehen manchmal sei es ein bisschen kauzig … hassel", "(omitted)", "Unclear", "low"), (553, "der nicht auf dem nervös wie ich", "der nicht auf dem gleichen Niveau ist wie ich", "ASR", "low"),
          (560, "wollen wir zum optischen müsste er größer sein und sie ungefähr meine größe haben", "(omitted)", "Unclear", "low"), (597, "stuhr kürzlich kite", "(omitted)", "Unclear", "low"),
          (627, "und tragbar", "untragbar", "ASR", "high"), (635, "ich mag die alu mitreder auch gerne …", "(omitted)", "Unclear", "low")]:
    c.log(*a)
vocab(c, """
Angewohnheit | Nomen | habit | Du hast so eine Angewohnheit, morgens immer zu singen | Das ist eine schlechte Angewohnheit. | a=die | p=die Angewohnheiten | g=Gewohnheiten
aushalten | Verb, trennbar | to bear, to stand | Okay, ich halte es aus | Ich halte die Hitze nicht aus. | g=Gefühle | f=hält aus – hat ausgehalten
bedient sein | Ausdruck, ugs. | to have had enough | irgendwann sind wir beide quasi bedient | Nach dem Streit war ich bedient. | l=expression | g=Gefühle
Pärchen | Nomen | couple | Seid ihr ein Pärchen? | Das Pärchen sitzt im Café. | a=das | p=die Pärchen | g=Beziehung
feste Beziehung | Ausdruck | steady relationship | Bist du in einer festen Beziehung? | Sie ist seit drei Jahren in einer festen Beziehung. | l=expression | g=Beziehung
Basis | Nomen | basis, foundation | Das ist die Basis. | Vertrauen ist die Basis jeder Beziehung. | a=die | p=die Basen | g=Beziehung
sich ergänzen | Verb | to complement each other | Wir sind zwei Unterschiede, die sich gut ergänzen. | Die beiden ergänzen sich perfekt. | g=Beziehung | f=ergänzt sich – hat sich ergänzt
einzigartig | Adj. | unique | Sie ist mehr als einzigartig. | Jeder Mensch ist einzigartig. | g=Eigenschaften
charmant | Adj. | charming | dass meine Frau charmant ist, mutig und klug | Er ist sehr charmant. | g=Eigenschaften
mutig | Adj. | brave | charmant ist, mutig und klug | Das war sehr mutig von dir. | g=Eigenschaften | n=der Mut
Leichtigkeit | Nomen | lightness, ease | die Leichtigkeit irgendwie noch so beizubehalten | Sie tanzt mit großer Leichtigkeit. | a=die | p=(kein Plural) | l=extra | g=Gefühle
Nähe | Nomen | closeness | und ja, die Nähe, die Kommunikation | Ich brauche Nähe. | a=die | p=(kein Plural) | g=Beziehung
erziehen | Verb | to raise, to bring up | Er ist nicht so gut von seiner Mama erzogen worden | Sie erziehen ihre Kinder zweisprachig. | g=Familie | f=erzieht – erzog – hat erzogen | n=die Erziehung
festgefahren | Adj. | set in one's ways | Er ist vielleicht manchmal ein bisschen zu festgefahren. | Die Situation ist festgefahren. | l=extra | g=Charakter
kritisieren | Verb | to criticise | Dass er mich manchmal kritisiert | Sie kritisiert alles. | g=Konflikt | f=kritisiert – hat kritisiert | n=die Kritik
temperamentvoll | Adj. | spirited, fiery | sie ist sehr temperamentvoll | Die Tänzerin ist sehr temperamentvoll. | g=Charakter | n=das Temperament
an die Decke gehen | Ausdruck, ugs. | to hit the roof | dass sie dann schnell an die Decke geht | Wenn er das hört, geht er an die Decke. | l=expression | g=Konflikt
Würze | Nomen | spice | das ist die Würze vielleicht | Streit ist die Würze der Liebe. | a=die | p=die Würzen | l=extra | g=Beziehung
Loyalität | Nomen | loyalty | Loyalität, Zuverlässigkeit | Loyalität ist mir wichtig. | a=die | p=(kein Plural) | g=Werte | n=loyal
füreinander da sein | Ausdruck | to be there for each other | dass man füreinander da ist | In der Familie ist man füreinander da. | l=expression | g=Beziehung
sich weiterentwickeln | Verb, trennbar | to develop further | und sich dann nicht weiterentwickelt | Ich möchte mich beruflich weiterentwickeln. | g=Leben | f=entwickelt sich weiter – hat sich weiterentwickelt
Erwartung | Nomen | expectation | man darf keine Erwartungen haben | Meine Erwartungen waren zu hoch. | a=die | p=die Erwartungen | g=Gefühle | n=erwarten
Vertrauen | Nomen | trust | Ehrlichkeit, Vertrauen, Humor und Offenheit. | Ohne Vertrauen geht es nicht. | a=das | p=(kein Plural) | g=Werte | n=vertrauen + Dat.
Zuneigung | Nomen | affection | Zuneigung, Aufmerksamkeit, Ehrlichkeit | Kinder brauchen viel Zuneigung. | a=die | p=(kein Plural) | l=extra | g=Gefühle
belügen | Verb | to lie to | Man sollte sich nicht belügen. | Er hat mich belogen. | g=Werte | f=belügt – belog – hat belogen
Manieren | Nomen, Plural | manners | Schlechte Manieren. | Er hat gute Manieren. | a=die | p=die Manieren | g=Verhalten
vollquatschen | Verb, trennbar, ugs. | to talk someone's ear off | wenn er mich die ganze Zeit vollquatschen würde | Quatsch mich nicht voll! | l=extra | g=Kommunikation | f=quatscht voll – hat vollgequatscht
untragbar | Adj. | unbearable, unacceptable | wäre das für mich untragbar | Die Situation ist untragbar. | l=extra | g=Bewertung
""")
c.grammar_lib("adj_nomen", ["Ihr Lachen, ihr Humor.", "diese enge Freundschaft, dieses Verstanden-Fühlen"],
 new=["Ich liebe sein Lachen.", "Ehrlichkeit ist mir wichtig.", "Seine Zuverlässigkeit gefällt mir."],
 note="Qualities as nouns: das Lachen (verb), die Ehrlichkeit, Zuverlässigkeit, Offenheit (-heit/-keit), die Loyalität (-ität).", title_en="Qualities as nouns")
c.grammar_lib("gefuehle_machen", ["Gibt es Sachen, die dich an deinem Mann nerven?", "Was gefällt dir an deinem Mann?"],
 new=["Mich nervt an ihm, dass er nie aufräumt.", "Mir gefällt an ihr ihr Humor.", "Was stört dich an deiner Partnerin?"],
 note="mögen/finden an + Dativ: Was magst du an ihr? – nerven/stören + Akk.: Das nervt mich. – gefallen + Dat.: Das gefällt mir.", title_en="Was magst du an …? Was nervt dich an …?")
c.grammar_lib("konj2", ["wenn er mich die ganze Zeit vollquatschen würde, nur monologisieren würde, wäre das für mich untragbar", "Was wären die besten Eigenschaften, die du dir wünschen würdest?"],
 new=["Mein Traumpartner wäre humorvoll.", "Es würde mich nerven, wenn er immer zu spät käme.", "Ich würde mir mehr Spontaneität wünschen."],
 note="Hypothetical partner: wäre, würde + Infinitiv, sich wünschen würde.", title_en="Konjunktiv II: the ideal partner")
finish(c, title_de="Was magst du an deinem Partner?", title_en="What Berliners like and dislike about their partners",
 hook="Her laugh, his spontaneous ideas, 'we are like yin and yang' – but also smoking, untidiness and a partner who 'hits the roof' over small things. Janusch asks couples in Berlin what they love and what annoys them about each other, and what makes the ideal partner.",
 outcomes=[("Ich kann über Partnerschaft und Eigenschaften sprechen.", "I can talk about relationships and qualities."), ("Ich sage, was ich an jemandem mag oder nicht mag.", "I say what I like or dislike about someone."), ("Ich beschreibe meinen Traumpartner im Konjunktiv II.", "I describe my ideal partner in Konjunktiv II."), ("Ich verwende Nomen für Eigenschaften.", "I use nouns for qualities.")],
 komm=["Komplimente machen", "Kritik höflich äußern", "Wünsche ausdrücken"],
 intro="After Cari and Janusch talk about what annoys them about each other at work, Janusch asks couples in Berlin what they like and dislike about their partners.", speakers=[("Cari", "host"), ("Janusch", "interviewer"), ("Passers-by", "interviewees")], fmt="Conversation and street interviews.",
 before=["What is most important in a relationship?", "What annoys you about people close to you?", "Describe your ideal partner."],
 viewing=[("What annoys Janusch about Cari?", "Her singing in the morning", "Her coffee", "Her phone calls", None), ("Whom does Janusch interview?", "Couples and people in relationships", "Only children", "Tourists", None),
          ("What do many people find most important?", "Humour and honesty", "Money", "Looks only", None),
          ("How long has Person 2 been in a steady relationship?", "Six years", "Six months", "Twenty years", "sechs Jahren"),
          ("How does Person 5 describe her relationship?", "Like yin and yang", "Like brother and sister", "Like boss and employee", "Yin und Yang"),
          ("What annoys Person 12?", "Her partner smokes", "He talks too much", "He is untidy", "rauchen"),
          ("What does Person 18 say about his wife's temper?", "She explodes easily – it's the spice", "She is always calm", "She never laughs", "Würze"),
          ("What would be 'untragbar' for Person 30?", "A partner who only monologues", "A partner who cooks", "A partner who travels", "untragbar")],
 tf=[("Janusch singt auch, wenn Cari singt.", True, "„Und dann fange ich auch an zu singen …“", "fange ich auch an zu singen"),
     ("Person 3 ist mit einem Deutschlernenden zusammen.", True, "„… mit einem Deutschlernenden.“", "Deutschlernenden"),
     ("Person 16 findet ihren Partner sehr spontan.", False, "„Er ist weniger spontan als ich.“", "weniger spontan"),
     ("Person 22 meint, man sollte große Erwartungen haben.", False, "„… keine Erwartungen haben …“", "keine Erwartungen")],
 dialogues=[("Kompliment und Kritik", "Ein Paar spricht ehrlich. / A couple talks honestly.", """Jana: Weißt du, was ich an dir besonders mag? Deinen Humor.
Felix: Danke! Und ich liebe deine Spontaneität.
Jana: Aber eine Sache nervt mich: dass du nie die Spülmaschine ausräumst.
Felix: Okay, okay, ich gebe mir Mühe. Wir ergänzen uns eben!"""),
  ("Der Traumpartner", "Zwei Freundinnen im Café. / Two friends in a café.", """Sara: Wie wäre dein Traumpartner?
Lina: Ehrlich, zuverlässig und mit viel Humor. Er müsste auch gern reisen.
Sara: Und was wäre ein No-Go?
Lina: Schlechte Manieren. Und wenn jemand mich die ganze Zeit vollquatschen würde.""")],
 open_task="Was mögen Sie an einer Person, die Ihnen wichtig ist (Partner, Freund, Familie), und was nervt Sie manchmal? Wie wäre Ihr idealer Partner oder Ihre ideale Partnerin? Schreiben Sie 60–80 Wörter.",
 model="An meiner Partnerin mag ich vor allem ihren Humor und ihre Ehrlichkeit. Wir lachen jeden Tag zusammen, auch in schweren Zeiten. Außerdem ergänzen wir uns gut: Sie ist spontan, ich plane gern. Manchmal nervt es mich aber, dass sie beim Essen ständig aufs Handy schaut. Mein idealer Partner wäre ehrlich, loyal und neugierig auf die Welt. Untragbar wären für mich schlechte Manieren und fehlendes Vertrauen.",
 mission="Interview zu zweit: Fragen Sie nach drei Eigenschaften, die Ihr Partner an einem Menschen mag, und drei, die ihn nerven. Berichten Sie dann.", starters=["Was magst du an …?", "Mich nervt an ihm/ihr, dass …", "Mein Traumpartner wäre …", "Für mich ist … die Basis.", "Wir ergänzen uns, weil …"],
 memo=["Was mögen Sie an Ihrem besten Freund?", "Was nervt Sie an anderen Menschen?", "Was ist die Basis einer guten Beziehung?", "Wie wäre Ihr Traumpartner?"],
 culture=("Beziehungen in Deutschland", "Many couples in Germany live together for years before marrying – or never marry at all; around a third of children are born to unmarried parents. Same-sex marriage has been legal since 2017, and the man in the video mentions his relationship with another man quite casually. When Germans list what matters in a relationship, surveys usually show honesty (Ehrlichkeit), trust (Vertrauen), loyalty and humour at the top – just like the answers on the street. Directness is valued too: criticising your partner openly is often seen as part of an honest relationship."),
 pron="fremd", pron_items=[("die Loyalität", "lo-ya-li-TÄT"), ("die Intelligenz", "in-tel-li-GENZ"), ("die Spontaneität", "spon-ta-ne-i-TÄT"), ("kritisieren", "kri-ti-SIE-ren")])
