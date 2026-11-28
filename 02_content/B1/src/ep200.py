"""ep200 – Winter in Berlin (street interviews) | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(200, "jUjV9oxd_AE", "How Do Berliners Cope with Winter? | Easy German", 870, ads=[(361, 461, "Sponsor segment (tutoring platform)")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Es ist Winter in Berlin, und es ist sehr kalt. Und das ist jetzt der Moment, wo wir wissen wollen, wie die Berliner mit dem Winter klarkommen."), (J, "Genau. Wir fragen jetzt mal wieder auf der Straße für euch die Menschen nach dem Winter in Berlin und in Deutschland. Los geht's!"),
 (K, "Wie fühlt ihr euch im Winter in Berlin?"), (P, "Kalt."), (K, "Und wie ist eure Stimmung im Winter?"), (P, "Nicht so munter wie im Sommer, sage ich mal so."),
 (P, "Ich mag den Winter. Endlich schneit's mal! Man kann rausgucken, wenn man im Warmen sitzt, und das ist super.", unc("Slang omitted")),
 (P, "Vor allem jetzt im Winter, wenn der Himmel die ganze Zeit so grau ist, finde ich es sehr deprimierend und kalt."),
 (P, "Wenn es so schneit wie im Augenblick, fühlen wir uns gut. Wir haben sogar schon Schneeflocken auf den Haaren."),
 (P, "Eigentlich, wenn es so ist wie jetzt, ganz schön, weil endlich mal ein bisschen Schnee liegt. Wenn es rutschig ist, ist das jetzt nicht so meins, aber sonst ist es eigentlich schön."),
 (P, "Genauso, wie ich mich im Sommer fühle. Gar kein Unterschied. Na ja, schon, dass es ein bisschen kalt ist, aber ansonsten ist es nicht anders. Also, mir ist das wurscht."),
 (P, "Der Winter in Berlin kann etwas sehr Graues haben, aber heute nicht. Deswegen bin ich auch draußen spazieren. Aber ich war diese Woche nicht so viel draußen."),
 (P, "Jetzt beim Schnee fühle ich mich wunderbar, aber ich glaube, ich bin eine Minderheit, weil ich ursprünglich aus Sankt Petersburg komme. Für mich sind 60 Zentimeter Schnee am Tag normal."),
 (P, "In erster Linie ist es kalt, aber man kennt ja kein schlechtes Wetter. Es ist eine Frage der Kleidung. Ich habe eine Skihose an und eine dicke Jacke. Man muss ausgerüstet sein."), (K, "Sie sind richtig gut eingepackt."),
 (P, "Ich fühle mich sehr kalt. Und ein bisschen mehr alleine als sonst, weil man nicht so viele Leute sieht."),
 (P, "Ich fühle mich nicht gut. Es ist sehr kalt, und ich komme nicht aus Deutschland. Ich bin die Kälte nicht gewohnt.", unc("Learner German smoothed")), (K, "Und aus welchem Teil von Amerika kommst du?"), (P, "Ich komme aus Arizona."), (K, "Sehr heiß!"),
 (P, "Dieses Jahr haben wir auch einen richtigen Winter. Also, gut eigentlich. Aber ich verstehe jeden, der zu dieser Winterdepression neigt, weil die Sonne nicht mehr ganz so viel da ist. Ich fühle mich gut, aber viele nicht."),
 (K, "Was magst du am meisten am Winter in Berlin, und was kannst du gar nicht leiden?"),
 (P, "Am meisten mag ich auf jeden Fall den Schnee, wenn er da ist, und ich mag es total, durch den Park zu spazieren, wenn es schneit. Gar nicht mag ich, wenn es nicht schneit und sehr stark windet. Vor allem windig und grau."),
 (P, "Ich finde es schlimm, dass es in manchen Jahren in Berlin nur grau ist, nur Hochnebel. Wir hatten diesen Winter schon kalte Tage, aber auch Sonne. Das hebt das Gemüt. Aber wenn es monatelang nur grau ist, drückt das wirklich auf die Stimmung.", unc("Partly unclear")),
 (P, "Es ist auch schön, wenn man sich mit den Kindern zum Spielen trifft und, wie morgen auch, rodeln geht. Im Schnee ein bisschen Zeit zu verbringen, ist auch mal was Schönes."),
 (P, "Ich finde es schön, wenn man draußen spazieren gehen kann: klare Luft, Schnee und Sonne. Schneemann bauen, auf jeden Fall, und Mandarinen essen."),
 (P, "Was ich nicht mag, ist, dass es so schnell dunkel wird. Dann fühlt sich der Tag immer sehr kurz an, als ob man nicht so viel machen kann."),
 (P, "Im Winter spielt man mit Freunden mehr zu Hause. Gesellschaftsspiele. Das macht man im Winter mehr."),
 (P, "Ich mag den Winter nicht so. Ich bin eher zu Hause, und wenn ich mal draußen bin, dann gehe ich mit Freunden Schlitten fahren. Schlitten fahren mag ich."), (K, "Hast du gesehen, wie die Kinder da runterkommen? Wie sie über den Bordstein gesprungen sind? Das sah heftig aus."),
 (P, "Was ich im Winter am meisten mag: mir den Hund zu schnappen und durch den Schnee spazieren zu gehen. Ich versuche auch, im Winter wenig in Berlin zu sein, sondern viel auf dem Land in meiner Heimat bei der Familie."), (K, "Was ist deine Heimat?"), (P, "Die Lüneburger Heide in Niedersachsen. Kann ich jedem nur empfehlen."),
 (P, "Was ich an Berlin im Winter mag, ist, wenn es so richtig kalt ist und der Himmel blau ist. Dann mache ich sehr gerne einen langen Spaziergang, vielleicht am Stadtrand um einen See, wenn er zugefroren ist und man Menschen beim Schlittschuhlaufen zugucken kann."),
 (P, "Es gibt aber auch Tage in Berlin, da ist alles sehr grau. Man fährt abends aus dem Büro nach Hause, und es ist vielleicht sogar glatt, oder es ist um 0 Grad, der Schnee schmilzt, und man kriegt alles an die Hose. Aber dann freut man sich, dass man gleich zu Hause ist."),
 (K, "Beeinflusst der Winter deine Stimmung?"), (P, "Auf jeden Fall. Ich merke: Im Winter bin ich generell den ganzen Tag über viel müder und auch erschöpfter. Im Gegensatz dazu bin ich im Sommer irgendwie viel glücklicher, so von innen."),
 (P, "Die Stadt ist ruhiger, und mit Schnee ist sowieso alles gedämpft. Was nervt, sind der Matsch und das Salz auf den Straßen und Gehwegen."),
 (P, "Im Sommer geht man natürlich viel raus. Im Winter bin ich auch gerne mal zu Hause und mache mir Tee, wenn es so kalt ist. Die letzten Tage war blitzblauer Himmel. Dann zieht man sich warm an, geht schön spazieren und hat gute Laune."),
 (P, "Wenn Sonne ist und ein bisschen Schnee, dann ist die Stimmung genauso gut wie im Sommer. Aber wenn es so regnerisch und nasskalt ist, dann mummelt man sich ein und muss einfach durch.", unc("Partly unclear")),
 (P, "Wenn es so früh dunkel wird, ist man schon müder, finde ich. Und morgens ist es auch schwerer aufzustehen."),
 (K, "Du bist also wetterfühlig."), (P, "Ja, ich bin etwas wetterfühlig. Aber was hilft, ist, dass man sich mit Freunden trifft, dass man versucht, nicht so viel allein zu sein, und den Kontakt zu anderen Menschen sucht."),
 (P, "Man kann ja in die Sauna gehen, da hebt sich auch die Stimmung. Ich singe im Chor, das hebt auch die Stimmung und zieht mich immer raus. Und ich muss jeden Tag zur Arbeit, wenn ich nicht gerade Ferien habe. Dann hat man gar keine Zeit, schlecht gelaunt zu sein.", unc("Slang paraphrased")),
 (P, "Bei mir gilt: Je kälter, desto besser. Ich habe noch nie minus 40 Grad erlebt, vielleicht liegt da die Grenze. Aber bei minus 35, wenn es nicht feucht ist, ist es eigentlich ganz angenehm.", unc("Slang omitted")),
 (P, "Ich bin ein bisschen betrübter, gedrückter, weil man eben nicht so viel raus kann und weil ich das Sonnenlicht sehr vermisse."), (K, "Ich habe irgendwo gehört, dass am Ende des Winters alle Berliner zu wenig Vitamin D haben."),
 (K, "Haben Sie manchmal Lust, im Winter Berlin zu verlassen? Und wenn ja, wohin?"),
 (P, "Nicht dauerhaft. Es ist immer schön, mal ins Warme zu kommen. Das Warme kann entweder das geheizte Wohnzimmer sein oder ein Kurzurlaub, wobei man im Winter schon wirklich weit fliegen muss. Südeuropa reicht ja noch nicht mal. Insofern bleiben wir im Winter eher hier."),
 (P, "Wir haben Berlin einen Monat lang verlassen. Wir waren in Thailand, das war auch schön. Aber ich würde nicht den ganzen Winter überspringen."),
 (P, "Ich würde gerne ins Wärmere, aber dann würde ich, glaube ich, diesen ganzen Trubel hier vermissen. Dass die Leute so sind, wie sie sind. Das hat man nur in Berlin."),
 (P, "Ich bin mit Berlin verbunden. Ich bin in Berlin geboren und aufgewachsen. Ich fliege auch in den Urlaub, aber ich fühle mich mit Berlin sehr verbunden, gerade mit dem Prenzlauer Berg."),
 (P, "Das kann ich leider nicht, ich arbeite an der Schule. Für eine Woche kann ich Berlin verlassen. Skiurlaub haben wir mit den Kindern immer in Italien gemacht. Aber nicht ins Warme."),
 (P, "Ich würde das sehr gerne machen. Ich habe das einmal gemacht: Da war ich ein halbes Jahr in Südostasien reisen. Da bin ich dem Winter sehr gut entkommen. Finanziell reicht's leider gerade nicht, aber ich träume auf jeden Fall davon."),
 (P, "Es gibt ein gewisses Klischee über Berliner um die 30, dass sie die richtigen Jobs haben, um einen ganzen Monat aus Portugal oder Kapstadt zu arbeiten. Ich habe das noch nicht gemacht, aber attraktiv ist es schon."),
 (P, "Ich liebe die vier Jahreszeiten, die wir in Deutschland haben. Das ist so abwechslungsreich und facettenreich. Und irgendwie wartet man immer auf die nächste Jahreszeit. Ich glaube, auch der Winter kann viel Gutes mit sich bringen.", unc("Partly unclear")),
 (K, "Janusch, was ist deine Erkenntnis zum Winter in Berlin nach all den Interviews?"), (J, "Meine Erkenntnis ist eindeutig: Die Leute kommen sehr gut mit dem Winter klar, die Leute genießen den Winter. Und die Jahreszeiten machen Spaß, aber mir nicht genug. Ich möchte mehr Sommer. Deshalb fahren wir beide bald in den Urlaub nach Australien und Neuseeland."),
 (K, "Genau. Wir sind dann ein paar Wochen weg, aber ansonsten genießen wir noch den Winter."),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin in the snow. Passers-by are not named. Slang and repetitions smoothed; the sponsor segment is omitted.", "high"),
          (34, "total geil", "(omitted)", "Slang omitted", "high"), (242, "rudeln", "rodeln", "ASR", "high"), (521, "murmelt man sich ein", "mummelt man sich ein", "ASR", "medium"), (579, "depri zu schieben", "schlecht gelaunt zu sein", "Slang paraphrased", "high"), (596, "ist geil", "(omitted)", "Slang omitted", "high"), (709, "prinz lauerberg", "Prenzlauer Berg", "ASR", "high")]:
    c.log(*a)
vocab(c, """
munter | Adj. | lively, cheerful | nicht so munter wie im Sommer | Am Morgen bin ich nicht sehr munter. | g=Gefühle
deprimierend | Adj. | depressing | finde ich es sehr deprimierend | Das Wetter ist deprimierend. | g=Gefühle
Schneeflocke | Nomen | snowflake | Schneeflocken auf den Haaren | Die ersten Schneeflocken fallen. | a=die | p=die Schneeflocken | g=Wetter
rutschig | Adj. | slippery | Wenn es rutschig ist | Vorsicht, die Straße ist rutschig! | g=Wetter
wurscht | Adj. | all the same (coll.) | mir ist das wurscht | Das ist mir wurscht. | l=extra | g=Meinung
Minderheit | Nomen | minority | ich bin eine Minderheit | Wir sind hier in der Minderheit. | a=die | p=die Minderheiten | g=Gesellschaft
ausgerüstet | Adj. | equipped | Man muss ausgerüstet sein. | Wir sind gut ausgerüstet. | g=Kleidung
eingepackt | Adj. | wrapped up | richtig gut eingepackt | Das Kind ist warm eingepackt. | g=Kleidung
gewohnt sein | Ausdruck | to be used to | Ich bin die Kälte nicht gewohnt. | Ich bin frühes Aufstehen gewohnt. | l=expression | g=Alltag
neigen zu | Verb | to tend to | der zu dieser Winterdepression neigt | Er neigt zu Übertreibungen. | g=Gefühle | f=neigt – hat geneigt
Hochnebel | Nomen | high fog | nur Hochnebel | Heute gibt es viel Hochnebel. | a=der | p=(kein Plural) | l=extra | g=Wetter
auf die Stimmung drücken | Ausdruck | to dampen the mood | drückt das wirklich auf die Stimmung | Das graue Wetter drückt auf die Stimmung. | l=expression | g=Gefühle
rodeln | Verb | to go sledging | rodeln geht | Die Kinder rodeln den Berg hinunter. | g=Freizeit | f=rodelt – ist gerodelt
Gesellschaftsspiel | Nomen | board game | Gesellschaftsspiele | Am Wochenende spielen wir Gesellschaftsspiele. | a=das | p=die Gesellschaftsspiele | g=Freizeit
Schlittschuhlaufen | Nomen | ice skating | beim Schlittschuhlaufen zugucken | Schlittschuhlaufen macht Spaß. | a=das | p=(kein Plural) | g=Sport
glatt | Adj. | icy, slippery | es ist vielleicht sogar glatt | Die Straßen sind heute glatt. | g=Wetter
schmelzen | Verb | to melt | der Schnee schmilzt | Das Eis schmilzt in der Sonne. | g=Wetter | f=schmilzt – ist geschmolzen
erschöpft | Adj. | exhausted | erschöpfter | Nach der Arbeit bin ich erschöpft. | g=Gefühle
Matsch | Nomen | slush, mud | Was nervt, sind der Matsch und das Salz | Nach dem Regen ist überall Matsch. | a=der | p=(kein Plural) | g=Wetter
nasskalt | Adj. | cold and damp | so regnerisch und nasskalt | Im November ist es oft nasskalt. | g=Wetter
wetterfühlig | Adj. | sensitive to the weather | Du bist also wetterfühlig. | Viele ältere Menschen sind wetterfühlig. | l=extra | g=Gesundheit
überspringen | Verb | to skip | nicht den ganzen Winter überspringen | Ich überspringe das Frühstück. | g=Zeit | f=überspringt – hat übersprungen
Trubel | Nomen | hustle and bustle | diesen ganzen Trubel hier vermissen | Ich mag den Trubel der Großstadt. | a=der | p=(kein Plural) | g=Stadt
entkommen | Verb | to escape | Da bin ich dem Winter sehr gut entkommen. | Der Dieb ist entkommen. | g=Reisen | f=entkommt – ist entkommen
abwechslungsreich | Adj. | varied | Das ist so abwechslungsreich | Mein Job ist abwechslungsreich. | g=Bewertung
""")
c.grammar_lib("je_desto", ["Je kälter, desto besser."],
 new=["Je dunkler es ist, desto müder bin ich.", "Je mehr Schnee, desto schöner!", "Je öfter ich rausgehe, desto besser ist meine Stimmung."],
 note="Short form without verb: Je kälter, desto besser.", title_en="Je kälter, desto besser")
c.grammar_new("als_ob", "Vergleichssätze mit als ob", "Comparative clauses with als ob",
 "'als ob' introduces an unreal comparison ('as if'). The verb goes to the end, usually in Konjunktiv II: als ob ich krank wäre. In everyday speech, the indicative is also used: als ob man nicht so viel machen kann.",
 [["Hauptsatz", "als ob + …", "Verb am Ende"], ["Es fühlt sich an,", "als ob der Tag kurz", "wäre."], ["Er tut so,", "als ob er nichts", "wüsste."], ["Es sieht aus,", "als ob es gleich", "schneien würde."]],
 ["als ob man nicht so viel machen kann"],
 ["Es ist so kalt, als ob wir in Sibirien wären.", "Sie tut so, als ob sie den Winter lieben würde.", "Es fühlt sich an, als ob es schon Abend wäre."],
 "With 'als' alone, the verb comes directly after 'als': als wäre der Tag kurz.",
 [("Es fühlt sich an, als ob es schon dunkel ___ (sein).", "wäre"), ("Er tut so, als ob er keine Zeit ___ (haben).", "hätte")])
finish(c, title_de="Winter in Berlin", title_en="How do Berliners cope with winter?",
 hook="Grey skies, slush, early darkness – or snow, sledging and blue skies? People in Berlin tell Janusch how winter affects their mood, what they love and hate about it and whether they'd like to escape to somewhere warmer.",
 outcomes=[("Ich beschreibe das Wetter im Winter genau.", "I describe winter weather precisely."), ("Ich spreche darüber, wie das Wetter meine Stimmung beeinflusst.", "I talk about how the weather affects my mood."), ("Ich sage, was ich mag und nicht leiden kann.", "I say what I like and can't stand."), ("Ich benutze 'als ob' und 'je … desto'.", "I use 'als ob' and 'je … desto'.")],
 komm=["beschreiben", "Vorlieben äußern", "vergleichen"],
 intro="On a snowy day, Janusch asks people in Berlin how they feel in winter and how they cope with the cold and the darkness.", speakers=[("Cari", "Easy German"), ("Janusch", "interviewer"), ("Passant/in", "passers-by")], fmt="Street interviews.",
 before=["How do you feel in winter?", "What do you like doing when it snows?", "Would you like to escape the winter?"],
 viewing=[("Why does one woman feel fine in the snow?", "She comes from St Petersburg", "She loves skiing", "She has a warm jacket", "Sankt Petersburg"),
          ("What does the man from Arizona think?", "It's too cold for him", "He loves the snow", "It's like at home", "Arizona"),
          ("What does one woman not like?", "That it gets dark so quickly", "Snow", "Christmas", "dunkel"),
          ("What annoys one person?", "Slush and salt", "Children", "Music", "Matsch"),
          ("What helps against the winter mood?", "Meeting friends, sauna, choir", "Sleeping a lot", "Eating chocolate", "Chor"),
          ("At what temperature is it still pleasant for one man?", "Minus 35, if it's dry", "Minus 5", "Zero", "minus 35"),
          ("Where did one couple go for a month?", "Thailand", "Portugal", "Italy", "Thailand"),
          ("Where are Cari and Janusch going soon?", "Australia and New Zealand", "Thailand", "Spain", "Australien")],
 tf=[("Viele Leute im Video genießen den Winter.", True, "„… die Leute genießen den Winter.“", "die Leute genießen den Winter"),
     ("Für eine Frau sind 60 Zentimeter Schnee am Tag normal.", True, "„Für mich sind 60 Zentimeter Schnee am Tag normal.“", "60 Zentimeter"),
     ("Eine Lehrerin fährt jeden Winter einen Monat nach Thailand.", False, "„Das kann ich leider nicht, ich arbeite an der Schule.“", "ich arbeite an der Schule"),
     ("Eine Frau würde den Berliner Trubel vermissen.", True, "„… diesen ganzen Trubel hier vermissen.“", "Trubel")],
 dialogues=[("Wintertief", "Im Büro. / At the office.", """Sara: Ich bin so müde in letzter Zeit.
Jonas: Das ist das Wetter. Es wird so früh dunkel – es fühlt sich an, als ob der Tag nur fünf Stunden hätte.
Sara: Genau! Was machst du dagegen?
Jonas: Ich gehe mittags spazieren und nehme Vitamin D."""),
  ("Schnee!", "Am Telefon. / On the phone.", """Opa: Hier liegen 20 Zentimeter Schnee!
Mila: Super! Können wir morgen rodeln gehen?
Opa: Klar. Aber zieh dich warm an – es ist glatt draußen.
Mila: Je mehr Schnee, desto besser!""")],
 open_task="Beschreiben Sie den Winter in Ihrer Stadt oder Region. Wie ist das Wetter? Was mögen Sie, was können Sie gar nicht leiden? Wie beeinflusst der Winter Ihre Stimmung, und was hilft Ihnen?",
 model="In meiner Stadt ist der Winter meistens nasskalt und grau. Schnee gibt es nur selten, und wenn, dann schmilzt er schnell, und überall ist Matsch. Was ich gar nicht leiden kann, ist, dass es schon um 16 Uhr dunkel wird. Dann fühle ich mich, als ob der Tag vorbei wäre. Was mir hilft: Ich treffe mich oft mit Freunden zu Gesellschaftsspielen und gehe am Wochenende in die Sauna. Je mehr ich mich bewege, desto besser ist meine Stimmung.",
 mission="Machen Sie eine Liste: fünf Dinge, die Ihnen im Winter guttun. Vergleichen Sie sie mit einer anderen Person.", starters=["Im Winter fühle ich mich …", "Am meisten mag ich …", "Gar nicht leiden kann ich …", "Es fühlt sich an, als ob …", "Was mir hilft, ist …"],
 memo=["Wie fühlen Sie sich im Winter?", "Was mögen Sie am Winter?", "Sind Sie wetterfühlig?", "Wohin würden Sie im Winter gern fahren?"],
 culture=("Es gibt kein schlechtes Wetter …", "A popular German saying is 'Es gibt kein schlechtes Wetter, nur schlechte Kleidung' – there is no bad weather, only the wrong clothes. Germans like to go for a 'Winterspaziergang' even in the cold. Typical winter pleasures are sledging ('rodeln'), ice skating on frozen lakes, Christmas markets, sauna and board game evenings. Because the days in northern Germany are very short in December (sunset around 4 pm in Berlin), many people take vitamin D and talk about the 'Winterblues'."),
 pron="umlaut", pron_items=[("rutschig", "u kurz"), ("müde", "ü lang"), ("schmelzen / schmilzt", "e → i"), ("erschöpft", "ö kurz")])
