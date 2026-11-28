"""ep130 – Are You Typical German? | Easy German 394"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(130, "2YrvT07tixI", "Are You Typical German? | Easy German 394", 700, ads=[(389, 406, "Membership plug"), (676, 700, "Comment request and outro")])
H, J, P = "Cari", "Janusch", lambda n: f"Person {n}"
c.U = [
 (J, "Cari, denkst du, dass du typisch deutsch bist?"), (H, "Interessanterweise ja."), (J, "Und woran merkst du das?"),
 (H, "Das habe ich gemerkt nach vielen Reisen in andere Länder. Ich habe so ein paar Eigenschaften, die Leute vielleicht als typisch deutsch beschreiben würden, die mich tatsächlich mit anderen Leuten aus Deutschland verbinden. Ich will immer, dass alles ganz deutlich ist. Ich bin immer sehr direkt und manchmal nervig vielleicht auch mit dieser Art und ecke an.", unc("Partly unclear")),
 (J, "Ja, und ich fand diese Frage so interessant, dass wir uns entschlossen haben, heute die Leute auf der Straße dazu zu befragen. Los geht's!"),
 (J, "Glauben Sie, dass Sie typisch deutsch sind?"), (P(1), "Wenn es um Ordnung geht und so was, bestimmt, ja. Aber ansonsten, um Gottes willen! Was soll typisch deutsch sein? Typisch Mensch!", unc("Partly unclear")), (J, "Zum Beispiel. Das wäre eine typische Berliner Antwort."),
 (P(2), "In manchen Richtungen bestimmt. Aber ich glaube nicht, dass es ein Typisch-Deutsch gibt. Und ich sehe jetzt auch nicht so typisch deutsch aus, würde ich sagen, hoffe ich jedenfalls. Und ich versuche, mich so ein bisschen herauszuheben. Also nein, ich glaube nicht.", unc("Partly unclear")),
 (P(3), "Ich glaube nicht. Also, ich bin nicht ordentlich, besonders pünktlich bin ich auch nicht. Was ist deutsch? Vielleicht noch eine Strukturiertheit. Vielleicht kommt es später noch mal.", unc("Partly unclear")),
 (P(4), "Nein, nein. Erstens, weil ich auch Migrationshintergrund habe, aber weil es viele Sachen gibt, wo ich mich nicht als typisch deutsch sehe, weil ich keine Sprichwörter beherrsche oder so.", unc("Partly unclear")),
 (P(5), "In vieler Hinsicht wahrscheinlich."), (J, "Und woran hast du das gemerkt?"), (P(5), "An meinem starken Ordnungssinn.", unc("ASR: 'an meinem starke marsch'; low confidence")),
 (P(6), "Ich glaube, ich bin nicht sehr deutsch, und ich finde das schwierig zu sagen, dass man deutsch ist. Ich kann sagen, ich komme aus der und der Stadt, oder ich wohne dort, oder ja, ich bin so und so groß, und ich spreche die Sprache. Aber was deutsch ist, das verändert sich ständig.", unc("Partly unclear")),
 (P(7), "Ich habe Migrationshintergrund. Ich bin nicht typisch deutsch."),
 (P(8), "Ich habe mich schon öfters gefragt, was an mir typisch deutsch sein könnte. Mir fällt nicht wirklich was ein, muss ich sagen.", unc("Partly unclear")),
 (J, "Denken Sie, dass Sie typisch deutsch sind?"), (P(9), "Ich fürchte, ja."), (J, "Woran merken Sie das?"),
 (P(9), "Also, ich habe etliche Freunde, die so aus dem englischen Bereich kommen, und ich merke, dass denen so ein paar Witze leichter auf den Lippen liegen. Ich bin noch ein bisschen ernsthafter. Und außerdem bin ich ziemlich perfektionistisch. Ja, ich mag die Ordnung nicht, aber sie verfolgt mich.", unc("Partly unclear")),
 (J, "Was ist denn typisch deutsch?"), (P(10), "Na ja, was man so mit dem Deutschtum verbindet: Ordnung, Sachlichkeit, Präzision, Pünktlichkeit.", unc("Partly unclear")),
 (P(11), "Pünktlich, bürokratisch.", unc("Partly unclear")), (P(12), "Vielleicht auch pünktlich sein, organisiert sein, ernst, seriös und verschlossen, distanziert.", unc("Partly unclear")),
 (P(13), "Manchmal sind die Deutschen, glaube ich, ein bisschen voreingenommen vor Fremden.", unc("Partly unclear")),
 (P(14), "Manchmal finde ich, dass viele ein bisschen zu steif sind. Also ich finde, ein bisschen Temperament würde uns ein bisschen zugutekommen.", unc("A vulgar expression is softened to 'zu steif'")),
 (P(15), "Und ich glaube, deutsch ist auch sehr exklusiv. Ich glaube fast, dass es ein bisschen diese Hochnäsigkeit mit sich trägt, weil man Deutsche mit Migrationshintergrund oder mit Akzent auch oft als weniger gut einschätzt. Dann kommen immer diese Kommentare: „Wir sind in Deutschland, sprechen Sie Deutsch!“ und so was. Und ja, deswegen habe ich, glaube ich, einfach auch nicht so ein positives Bild von Deutschland.", unc("Partly unclear")),
 (P(16), "Biertrinker. Ich glaube, Currywurst für Berlin, dann Weißwurst oder so. Ich glaube, das sind die typisch deutschen Vorurteile.", unc("Partly unclear")),
 (P(17), "Und ich glaube, dass wir laut sind.", unc("Partly unclear; the rest of the answer is omitted")),
 (J, "Und merken Sie im Ausland, dass Sie doch ziemlich deutsch sind?"), (P(18), "Ja."), (J, "Erzählen Sie uns davon."),
 (P(18), "Das war in Indien, und es war sehr schwierig, eine Zugfahrkarte zu kaufen. Auf der einen Seite war es sehr bürokratisch, hat aber überhaupt nicht funktioniert. Oder auch der Straßenverkehr in Südamerika. Da ist man froh, wenn man dann wieder hier ist, weil man es so gewohnt ist. Und Ordnung gehört, glaube ich, auch dazu, zum Deutschen, also zu den Vorteilen. Ja, das habe ich dann wieder schätzen gelernt.", unc("Partly unclear")),
 (P(19), "Ja, ich habe auch schon eine Zeit im Ausland gelebt und habe auch gemerkt: So eine gewisse Grundordnung, oder wie die Sachen hier organisiert sind, daran ist man schon gewöhnt. Also die Pünktlichkeit von der Bahn: Darüber wird sich hier gerne aufgeregt, aber das ist im Ausland noch mal ein bisschen anders. Ich glaube, in der Hinsicht sind wir schon ein bisschen verwöhnt hier, und auch, wie Prozesse ablaufen. Das ist hier doch alles richtig strukturiert.", unc("Partly unclear")),
 (P(20), "Was die Pünktlichkeit angeht, auch Sorgfältigkeit: Ich bin halt ein sehr pünktlicher und sorgfältiger Mensch. Und ich bin auch selbstständig. Was diese ganze Buchhaltung und Bürokratie angeht, da lege ich schon selber viel Wert drauf. Und da höre ich schon eher: „Oh mein Gott, du bist echt so deutsch!“ Von Verwandten, die jetzt nicht in Deutschland leben, oder von Freunden, wo das dann lockerer ist.", unc("Partly unclear")),
 (P(21), "Na ja, ich glaube, ich bin deutsch geworden, oder deutscher als deutsch, weil wir nicht auffallen durften. Wir durften nicht mal schwarzfahren. Wir hatten immer Angst, dass wir unsere Aufenthaltsgenehmigung verlieren. Und deswegen sind wir pünktlicher als pünktlich, ordentlicher als ordentlich. Wir machen unsere Steuererklärung immer sofort, und so weiter und so weiter."),
 (J, "Und welche Eigenschaften, die du von anderen Nationen kennst, hättest du gerne selber?"),
 (P(22), "Vielleicht ein bisschen offener sein, so wie die Italiener, ein bisschen herzlicher, lebensfroher. Das sind die Italiener, würde ich sagen, so wie ich sie kenne. Ich habe Bekannte dort. Aber ich bin ein Mensch, der nicht so an Vorurteile glaubt.", unc("Partly unclear")),
 (J, "Und welche Eigenschaften genießen Sie, die Sie von zu Hause mitgebracht haben? Darf ich fragen, aus welchem Land?"), (P(23), "Aus Bosnien."),
 (P(23), "Was schätze ich da? Jeden Tag was Gutes kochen. Und vielleicht das, was ich von meinen Großeltern auch habe: Aufrichtigkeit, Ehrlichkeit, Hilfsbereitschaft, Zugewandtheit, Wärme, so was.", unc("Partly unclear")),
 (P(24), "Ja, ich finde bei den Spaniern und Italienern dieses Gesellige und dieses Gemeinschaftliche schön. Manchmal sind Deutsche vielleicht zu sehr individualistisch. Das finde ich irgendwie schöner, mehr in der Gemeinschaft zu leben.", unc("Partly unclear")),
 (H, "Janusch, bist du eigentlich nach über 30 Jahren in Deutschland ein bisschen ein typischer Deutscher geworden?"),
 (J, "Ich bin gar kein typischer Deutscher geworden. Allerdings war ich auch in Polen gar kein typischer polnischer Jugendlicher. Und ich freue mich, dass ich von diesen typischen Sachen verschont wurde.", unc("Partly unclear")),
 (H, "Wir benutzen natürlich immer so ein bisschen Stereotype und Pauschalisierungen, und es kommt natürlich immer auf die Perspektive an, was man überhaupt als typisch betrachtet."),
]
for a in [(0, "(whole video)", "(edited)", "Conversation between Cari and Janusch plus street interviews; captions partly garbled. Unclear passages reconstructed only where clear, otherwise omitted.", "medium"),
          (48, "wenn es um ordnung und keine trans kate", "Wenn es um Ordnung geht und so was", "ASR", "low"), (84, "was ist sie besteuert", "(omitted)", "Unclear", "low"),
          (116, "wo ich mich nicht als typisch deutsch sehr weil ich habe keine sprichwörter beherrsche", "wo ich mich nicht als typisch deutsch sehe, weil ich keine Sprichwörter beherrsche", "ASR", "medium"),
          (142, "an meinem starke marsch … diesen ausdruck um dann die ganze zu beschimpfen du hast einen strommast", "(omitted except first sentence)", "Unclear", "low"),
          (192, "alles andere und sie freuen sich darüber … von gebote außen", "(omitted)", "Unclear", "low"), (256, "es gibt sofort eilen", "(omitted)", "Unclear", "low"),
          (282, "der liebe gigantisch so", "(omitted)", "Unclear", "low"), (317, "so harten stock im arsch haben", "zu steif sind", "Vulgar expression softened (content policy)", "high"),
          (365, "alkoholiker … überall wird geschossen", "(omitted)", "Unclear; stereotype about alcohol omitted", "low"), (413, "dass sie doch zu ziehen deutsch sind", "dass Sie doch ziemlich deutsch sind", "ASR", "medium"),
          (542, "von anderen reaktionen kennst würdest du gerne selber", "die du von anderen Nationen kennst, hättest du gerne selber", "ASR", "medium"),
          (564, "an vorteile glaubt … alle immer fall gemein", "nicht so an Vorurteile glaubt", "ASR; low confidence", "low"), (642, "und jetzt bin ich auch gar kein typischer 60 jähriger mensch …", "(omitted)", "Unclear", "low")]:
    c.log(*a)
vocab(c, """
typisch | Adj. | typical | Cari, denkst du, dass du typisch deutsch bist? | Das ist typisch für ihn! | g=Eigenschaften
Eigenschaft | Nomen | quality, characteristic | Ich habe so ein paar Eigenschaften | Geduld ist eine gute Eigenschaft. | a=die | p=die Eigenschaften | g=Eigenschaften
deutlich | Adj. | clear | Ich will immer, dass alles ganz deutlich ist. | Sprich bitte deutlich! | g=Eigenschaften
anecken | Verb, trennbar | to rub people the wrong way | Ich bin immer sehr direkt und manchmal nervig vielleicht auch mit dieser Art und ecke an. | Mit seiner Meinung eckt er oft an. | l=extra | g=Verhalten | f=eckt an – ist angeeckt
sich entschließen | Verb | to decide | dass wir uns entschlossen haben | Ich habe mich entschlossen, Deutsch zu lernen. | g=Denken | f=entschließt sich – hat sich entschlossen
Ordnung | Nomen | order, tidiness | Wenn es um Ordnung geht und so was, bestimmt, ja. | Ordnung muss sein! | a=die | p=(kein Plural) | g=Eigenschaften | n=ordentlich
sich herausheben | Verb, trennbar | to stand out | Und ich versuche, mich so ein bisschen herauszuheben. | Sie hebt sich von den anderen heraus. | l=extra | g=Verhalten | f=hebt sich heraus – hat sich herausgehoben
Migrationshintergrund | Nomen | migration background | weil ich auch Migrationshintergrund habe | Viele Berliner haben Migrationshintergrund. | a=der | p=(kein Plural) | g=Gesellschaft
beherrschen | Verb | to master, to have a command of | weil ich keine Sprichwörter beherrsche | Sie beherrscht drei Sprachen. | g=Sprache | f=beherrscht – hat beherrscht
in vieler Hinsicht | Ausdruck | in many respects | In vieler Hinsicht wahrscheinlich. | In vieler Hinsicht hast du recht. | l=expression | g=Bewertung
sich verändern | Verb | to change | das verändert sich ständig | Die Stadt verändert sich schnell. | g=Wandel | f=verändert sich – hat sich verändert
ernsthaft | Adj. | serious | Ich bin noch ein bisschen ernsthafter. | Lass uns ernsthaft darüber sprechen. | g=Charakter
perfektionistisch | Adj. | perfectionist | außerdem bin ich ziemlich perfektionistisch | Er ist sehr perfektionistisch. | g=Charakter
verfolgen | Verb | to follow, to pursue, to haunt | ich mag die Ordnung nicht, aber sie verfolgt mich | Die Polizei verfolgt den Dieb. | g=Verhalten | f=verfolgt – hat verfolgt
Sachlichkeit | Nomen | objectivity, matter-of-factness | Ordnung, Sachlichkeit, Präzision, Pünktlichkeit | In Diskussionen ist Sachlichkeit wichtig. | a=die | p=(kein Plural) | l=extra | g=Eigenschaften | n=sachlich
bürokratisch | Adj. | bureaucratic | Pünktlich, bürokratisch. | Das Verfahren ist sehr bürokratisch. | g=Eigenschaften | n=die Bürokratie
verschlossen | Adj. | reserved, closed | ernst, seriös und verschlossen, distanziert | Er ist ein verschlossener Mensch. | g=Charakter | n=Gegenteil: offen
voreingenommen | Adj. | prejudiced, biased | ein bisschen voreingenommen vor Fremden | Sei nicht so voreingenommen! | l=extra | g=Gesellschaft
zugutekommen | Verb, trennbar + Dat. | to benefit | ein bisschen Temperament würde uns ein bisschen zugutekommen | Die Erfahrung kommt dir zugute. | l=extra | g=Bewertung | f=kommt zugute – ist zugutegekommen
Vorurteil | Nomen | prejudice, stereotype | das sind die typisch deutschen Vorurteile | Das ist nur ein Vorurteil. | a=das | p=die Vorurteile | g=Gesellschaft
schätzen lernen | Ausdruck | to come to appreciate | das habe ich dann wieder schätzen gelernt | Im Ausland habe ich deutsches Brot schätzen gelernt. | l=expression | g=Gefühle
verwöhnt | Adj. | spoiled | in der Hinsicht sind wir schon ein bisschen verwöhnt hier | Das Kind ist verwöhnt. | g=Eigenschaften
sorgfältig | Adj. | careful, thorough | ein sehr pünktlicher und sorgfältiger Mensch | Sie arbeitet sehr sorgfältig. | g=Charakter | n=die Sorgfalt
Wert legen auf | Ausdruck | to attach importance to | da lege ich schon selber viel Wert drauf | Ich lege viel Wert auf Pünktlichkeit. | l=expression | g=Werte
auffallen | Verb, trennbar | to stand out, to attract attention | weil wir nicht auffallen durften | Mit roten Haaren fällt man auf. | g=Verhalten | f=fällt auf – ist aufgefallen
schwarzfahren | Verb, trennbar | to ride without a ticket | Wir durften nicht mal schwarzfahren. | Schwarzfahren kostet 60 Euro Strafe. | g=Verkehr | f=fährt schwarz – ist schwarzgefahren
Aufenthaltsgenehmigung | Nomen | residence permit | dass wir unsere Aufenthaltsgenehmigung verlieren | Ich muss meine Aufenthaltsgenehmigung verlängern. | a=die | p=die Aufenthaltsgenehmigungen | g=Behörden
Hilfsbereitschaft | Nomen | helpfulness | Aufrichtigkeit, Ehrlichkeit, Hilfsbereitschaft | Ihre Hilfsbereitschaft ist toll. | a=die | p=(kein Plural) | g=Werte | n=hilfsbereit
Stereotyp | Nomen | stereotype | Wir benutzen natürlich immer so ein bisschen Stereotype und Pauschalisierungen | Das ist ein typisches Stereotyp. | a=das | p=die Stereotype | g=Gesellschaft
""")
c.grammar_lib("vorurteile_ausdruecken", ["Wir benutzen natürlich immer so ein bisschen Stereotype und Pauschalisierungen", "Ich glaube, das sind die typisch deutschen Vorurteile."],
 new=["Man sagt, die Deutschen seien pünktlich.", "Das ist ein Klischee.", "Nicht alle Deutschen sind so."],
 note="Distance yourself from stereotypes: Man sagt …, Es heißt …, Das ist ein Vorurteil / Klischee, Nicht alle …", title_en="Talking about stereotypes")
c.grammar_lib("komparativ_attributiv", ["Und deswegen sind wir pünktlicher als pünktlich, ordentlicher als ordentlich.", "Vielleicht ein bisschen offener sein, so wie die Italiener, ein bisschen herzlicher, lebensfroher."],
 new=["Ich bin deutscher als deutsch.", "Ich wäre gern ein bisschen lockerer.", "Die Italiener sind herzlicher als wir."],
 note="Comparative + als; 'pünktlicher als pünktlich' is an emphatic play on words.", title_en="Comparatives: pünktlicher als pünktlich")
c.grammar_lib("dass_saetze", ["Cari, denkst du, dass du typisch deutsch bist?", "Glauben Sie, dass Sie typisch deutsch sind?", "Wir hatten immer Angst, dass wir unsere Aufenthaltsgenehmigung verlieren."],
 new=["Ich glaube, dass ich ziemlich deutsch bin.", "Denkst du, dass Klischees stimmen?", "Ich habe gemerkt, dass ich sehr pünktlich bin."],
 note="Opinion verbs (denken, glauben, finden, merken) + dass + verb at the end.", title_en="Glauben Sie, dass …?")
finish(c, title_de="Bist du typisch deutsch?", title_en="Are you typical German?",
 hook="Order, punctuality, directness – or 'typisch Mensch'? Cari admits she is quite German. Then Janusch asks Berliners whether they are typically German, what that even means, and which qualities from other cultures they would like to have.",
 outcomes=[("Ich kann über typische Eigenschaften sprechen.", "I can talk about typical characteristics."), ("Ich kann Vorurteile und Klischees relativieren.", "I can put stereotypes into perspective."), ("Ich verwende Komparative zum Vergleichen.", "I use comparatives to compare."), ("Ich drücke Meinungen mit „Ich glaube, dass …“ aus.", "I give opinions with 'Ich glaube, dass …'.")],
 komm=["Eigenschaften beschreiben", "Klischees relativieren", "Kulturen vergleichen"],
 intro="Cari says she is quite typically German. Janusch then asks people on the street in Berlin whether they think they are typically German.", speakers=[("Cari", "host"), ("Janusch", "interviewer"), ("Passers-by", "interviewees")], fmt="Conversation and street interviews.",
 before=["What is 'typically German' for you?", "Are you typical for your country?", "Which stereotypes about your country do you know?"],
 viewing=[("Does Cari think she is typically German?", "Yes", "No", "She doesn't know", None), ("What do many people name as typically German?", "Order and punctuality", "Spontaneity", "Loud music", None),
          ("Is Janusch a typical German?", "No, he says", "Yes", "Only on Sundays", None),
          ("How does Cari notice she is German?", "On trips abroad", "At work", "At school", "Reisen"),
          ("What does Person 9 say about her friends from English-speaking countries?", "Jokes come to them more easily", "They are more serious", "They are always late", "Witze"),
          ("Where was it difficult to buy a train ticket?", "In India", "In Spain", "In the USA", "Indien"),
          ("Why did Person 21's family become 'more German than German'?", "They were afraid to lose their residence permit", "They liked rules", "They had German parents", "Aufenthaltsgenehmigung"),
          ("What does Person 23 bring from Bosnia?", "Good cooking, honesty, warmth", "Punctuality", "Bureaucracy", "Bosnien")],
 tf=[("Cari ist immer sehr direkt.", True, "„Ich bin immer sehr direkt …“", "sehr direkt"),
     ("Person 3 ist sehr ordentlich und pünktlich.", False, "„… ich bin nicht ordentlich …“", "nicht ordentlich"),
     ("Person 19 findet, die Deutschen sind bei der Bahn verwöhnt.", True, "„… sind wir schon ein bisschen verwöhnt …“", "verwöhnt"),
     ("Person 24 findet die Deutschen zu gesellig.", False, "„… zu sehr individualistisch.“", "individualistisch")],
 dialogues=[("Typisch deutsch?", "Austauschstudenten sprechen. / Exchange students talk.", """Lucía: Mein Mitbewohner trennt sogar den Teebeutel – Papier, Bio, Restmüll. Typisch deutsch!
Tom: Ha, das ist ein Klischee. Nicht alle Deutschen sind so.
Lucía: Aber er ist auch immer pünktlicher als pünktlich.
Tom: Okay, in vieler Hinsicht hast du recht. Aber ich zum Beispiel komme oft zu spät!"""),
  ("Zurück aus dem Urlaub", "Eine Freundin erzählt. / Back from holiday.", """Jana: In Italien war alles so entspannt. Ich glaube, ich bin ziemlich deutsch.
Mehmet: Warum?
Jana: Ich habe gemerkt, dass ich Pläne brauche. Und ich lege viel Wert auf Pünktlichkeit.
Mehmet: Ein bisschen italienische Lockerheit würde dir guttun!""")],
 open_task="Was ist für Sie typisch deutsch – und was typisch für Ihr Land? Sind Sie selbst „typisch“? Schreiben Sie 60–80 Wörter und relativieren Sie Klischees (Man sagt …, aber …).",
 model="Man sagt, die Deutschen seien pünktlich, ordentlich und sehr direkt. In vieler Hinsicht stimmt das, finde ich: Meine Kollegen kommen nie zu spät. Aber nicht alle Deutschen sind so – mein Nachbar ist sehr chaotisch! In meinem Land, Brasilien, sagt man, wir seien immer fröhlich und spontan. Ich glaube, dass ich nicht ganz typisch bin: Ich plane gern und lege viel Wert auf Pünktlichkeit. Vielleicht bin ich deutscher als viele Deutsche!",
 mission="Diskussion: Welche Klischees über Deutschland und über Ihr Land kennen Sie? Stimmen sie? Geben Sie Beispiele.", starters=["Man sagt, dass …", "Das ist ein Klischee, aber …", "In vieler Hinsicht stimmt das.", "Ich glaube, dass ich (nicht) typisch … bin.", "Ich wäre gern ein bisschen …er."],
 memo=["Sind Sie typisch für Ihr Land?", "Was finden Sie typisch deutsch?", "Welche Eigenschaft anderer Kulturen hätten Sie gern?", "Welches Klischee stimmt nicht?"],
 culture=("Was ist „typisch deutsch“?", "Surveys about German stereotypes regularly name punctuality, order, bureaucracy, directness, beer and sausages. Many Germans find these clichés partly true and partly annoying – and Germany itself has changed: about a quarter of the population has a migration background, and big cities like Berlin are very diverse. The word 'Deutschtum' sounds old-fashioned and nationalistic today; people prefer to talk about 'typisch deutsch' with a wink. Directness, by the way, is often seen positively in Germany: saying clearly what you think is considered honest rather than rude."),
 pron="umlaut", pron_items=[("pünktlich", "short ü"), ("ordentlich", "o – no umlaut"), ("verwöhnt", "long ö"), ("die Eigenschaft", "ei")])
