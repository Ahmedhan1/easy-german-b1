"""ep177 – Berliners Discuss Their All-Time Favourite Movies | Easy German 608"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(177, "T451mrJR0Sk", "Berliners Discuss Their All-Time Favourite Movies | Easy German 608", 813, ads=[(236, 293, "Membership plug"), (781, 813, "Membership plug / outro")])
K, J, G, P = "Cari", "Janusch", "Zuschauerin", "Passant/in"
c.U = [
 (K, "Hallo, Leute! Wir sind heute hier mit einer Easy-German-Zuschauerin. Was machst du in Deutschland, und woher kommst du?", unc("Viewer's name omitted")),
 (G, "Hallo! Ich komme eigentlich aus Indien, aber ich bin in Australien aufgewachsen, und jetzt bin ich in Deutschland, um hier Film zu studieren. Dafür habe ich seit zwei Jahren Deutsch gelernt, mit Easy German."),
 (K, "Du bist also ein absoluter Filmfan, und jetzt möchtest du deine Liebe zum Film auch mit Easy German teilen. Deshalb gehen wir heute raus auf die Straße und fragen Leute, ob sie einen Film haben, der ihr Leben beeinflusst hat. Janusch, bist du bereit? Los geht's!"),
 (G, "Können Sie sagen, welchen Film Sie als Letztes gesehen haben?"), (P, "Ich war tatsächlich mal wieder im Kino und habe „Der Brutalist“ gesehen."), (G, "Und hat er Ihnen gefallen?"), (P, "Ja, der hat mir sehr gut gefallen. Der war sehr, sehr lang, dreieinhalb Stunden, aber man hatte gar nicht das Gefühl, dass er so wahnsinnig lang ist, weil er sehr unterhaltsam war."),
 (P, "Was war der letzte Film, den ich gesehen habe? Stimmt, da waren wir zusammen im Kino: „Vaiana 2“. Das ist ein Disney-Film. Der spielt in Ozeanien, glaube ich, mit einem kleinen Mädchen, und es geht um irgendwelche Meereskräfte oder was auch immer."), (J, "Mit deinen Kindern?"), (P, "Ja, genau. Richtig."),
 (P, "Ich schaue gerade eine Serie, und zwar „The Big Bang Theory“."), (J, "Klassiker!"), (P, "Und ich glaube, der letzte Film war tatsächlich „Harry Potter“, mit meinen Kindern. „Der Stein der Weisen“."),
 (P, "Oh Gott, das ist schon lange her. Ich weiß es nicht mehr."),
 (P, "Ich habe „Konklave“ gesehen."), (G, "Worum geht es da?"), (P, "Um die Papstwahl."), (G, "Und hat Ihnen der Film gefallen?"), (P, "Ja, war gut. Ich fand es halt ein bisschen krass, dass man mal hinter die Mauern der katholischen Kirche gucken kann. Ich bin jetzt nicht gläubig, aber es war für mich trotzdem interessant."),
 (P, "Ich glaube, das war eine Serie, „Cum-Ex“. Es geht um Wirtschaftskriminalität. Ein schwieriges deutsches Wort. Es geht um Kriminalität von Leuten, die bei Banken arbeiten.", unc("Title as heard")),
 (P, "Der letzte Film, den ich gesehen habe, war „Star Wars Episode 2“, weil heute mit meiner Freundin „Star Wars Episode 3“ im Kino geschaut wird. Ich bin ein kleiner Nerd. Ich mag Star Wars sehr, seitdem ich ein Kind bin, und ich musste den mit ihr schauen, damit sie die Geschichte versteht. Und es hat mir umso mehr gefallen, ihn noch mal anschauen zu dürfen."),
 (P, "Der letzte Film, den ich gesehen habe, war „The Substance“, mit Demi Moore in der Hauptrolle. Den fand ich ganz gut, aber das Ende hat mich leider nicht so abgeholt. Aber an sich war es ein guter Film.", unc("Actress name reconstructed")),
 (P, "Wir haben „Paddington“ geguckt, und wir beide haben zusammen „Wunderschöner“ geguckt. Den können wir auch richtig empfehlen. „Wunderschöner“ hat uns richtig gut gefallen, weil es um ganz verschieden alte Frauen und junge Mädchen geht und sehr auch um das Thema Emanzipation. Das war wirklich ein ganz warmer Film. Und „Paddington“ war vor allem lustig."),
 (G, "Und gibt es einen Film in deinem Leben, den du immer wieder gerne anschaust?"), (P, "Ja: „Pulp Fiction“, von Tarantino. Als der damals rauskam, das war echt schon ein Erlebnis."),
 (G, "Kannst du einen anderen Film nennen, den du vielleicht immer wieder anschaust?"), (P, "Ja, „Interstellar“ finde ich ganz toll, mit Matthew McConaughey. Den finde ich hervorragend."), (G, "Und warum?"), (P, "Weil ich mich für den Weltraum interessiere. Ich habe nicht genau das studiert, aber ich bin Wissenschaftler, und mich interessieren der Weltraum und Wurmlöcher. Das ist sehr interessant für mich."),
 (P, "Es gibt viele Filme, die ich immer wieder anschauen kann, aber einer der Filme, die ich am häufigsten gesehen habe, ist „Forrest Gump“. Wenn ich den Fernseher anmache und der läuft, dann schaue ich ihn immer."), (G, "Und warum?"), (P, "Eine schöne Geschichte. Abwechslungsreich, schön erzählt, guter Humor, so ein gutes Gefühl. Es ist auch ein bisschen Zeitgeschichte, spielt ja so in den 60ern, 70ern, also auch die amerikanische, die westliche Kultur."),
 (P, "Ich bin kein großer Filmschauer, aber einer, der immer geht, wäre „The Wolf of Wall Street“, zum Beispiel. Der ist immer wieder witzig, auch wenn man die Story kennt, und hat gute Schauspieler."),
 (G, "Gibt es einen Film, den Sie immer wieder gucken können?"), (P, "Ja, haben wir heute noch drüber gesprochen: „Besser geht's nicht“."), (G, "Worum geht es in dem Film? Können Sie ein bisschen die Handlung beschreiben?"),
 (P, "Es geht um einen Mann, der das Herz einer Frau gewinnen will. Aber er ist am Anfang super grumpy und hat so viele Neurosen und lebt damit in New York. Und sie gewinnt sein Herz, und er wird dann im Laufe des Films auch weniger grumpy. Also sehr schön fürs Herz, einfach."),
 (G, "Gibt es eine Serie oder einen Film, den Sie immer wieder anschauen können?"), (P, "Also Film: Ich liebe „Matrix“. Den habe ich bestimmt schon 20-mal gesehen."), (G, "Und was mögen Sie an diesem Film?"),
 (P, "Als ich ihn das erste Mal geschaut habe – ich glaube, das war, als er rauskam, 1999 –, hat mir vor allen Dingen natürlich die Geschichte gefallen, dass es da eine Parallelwelt gibt, von der man gar nicht weiß, dass es sie gibt. Und was der Film irgendwo ausdrückt, ist, dass man irgendwie Opfer in einem System ist, und das hat, wenn man mal über Politik nachdenkt, eine gewisse Relevanz für die Welt, in der wir uns befinden. Und dann fand ich den Look ziemlich cool. Die Leute sind sehr cool angezogen, alles grün. Und die Kampfszenen sind der Hammer."),
 (G, "Kannst du sagen, dass Star Wars oder „The Wolf of Wall Street“ einen Einfluss auf dein Leben gehabt hat?"), (P, "Star Wars hatte insofern Einfluss auf mein Leben, als ich mich nach dem Film als Kind für Bücher begeistert habe und schon sehr früh angefangen habe, Fantasy- oder Science-Fiction-Bücher zu lesen. Und „The Wolf of Wall Street“ ist ein Klischee, weil ich BWL studiere, und dann fand ich den Film umso besser, weil er an der Wall Street spielt."),
 (G, "Und welchen Einfluss hat dieser Film auf dein Leben?"), (P, "Dass ich mir mehr Gedanken über den Weltraum mache. Jetzt wurde zum Beispiel ein neuer Planet entdeckt, auf dem vielleicht Leben sein könnte. Das interessiert mich: Das Universum ist ja riesig, und was könnte da sein?", unc("Planet name unclear")),
 (G, "Gibt es vielleicht einen Film, der Ihr Leben beeinflusst hat?"), (P, "Boah, beeinflusst – kurz überlegen. „Into the Wild“ fand ich richtig gut. Das ist ein Drama, das auf einer wahren Begebenheit basiert. Es geht um einen Aussteiger, und das fand ich interessant und einfach mutig, auch weil es ein Ende hatte, das ich nicht kommen sehen habe. Ich mag immer Filme, die am Ende eine Überraschung bringen."),
 (P, "Ein Film, der mich beeinflusst hat? Also ich bin ja ein Kind der 80er. Star Wars hat mich natürlich stark geprägt, also die alten Filme, dann wahrscheinlich so was wie die „Indiana Jones“-Reihe, in den 90ern so „Lethal Weapon“, „Stirb langsam“. Ich glaube, das hat mich auch vom Humor her stark geprägt."),
 (P, "„Star Trek“. Von vorne bis hinten. Ich habe alle Filme gesehen, alle Serien gesehen, und mich hat sehr fasziniert, dass es eine Gesellschaft geben kann, die besser ist, die nicht mehr das Gewinnstreben als Hauptziel hat, sondern wo es darum geht, sich weiterzuentwickeln."),
 (P, "Mir fällt „Sommer in Orange“ ein."), (G, "Und warum?"), (P, "Ich habe zum Thema Glauben und Spiritualität eine sehr lange Reise gemacht, viele Stationen. Und da werden viele Sachen thematisiert: Glauben und Community, auch Liebe, die Art, wie man liebt, wie man zusammenlebt, wie man Kinder großzieht. Das finde ich da auf lustige Weise dargestellt."),
 (G, "Was haben Sie von Forrest Gump am meisten gelernt?"), (P, "Na ja, wenn man sich die Figur anschaut, jemand mit so vielen Einschränkungen, wie viel er aus seinem Leben macht. Das ist natürlich eine Fantasiefigur, aber sie steht für: Wenn man sich für etwas interessiert und sich einsetzt, dann kann man tolle Dinge erreichen. Es ist schön erzählt."),
 (G, "Gab es einen Film, der dich negativ gestimmt hat, wo du später zum Beispiel nachts Ängste hattest?"), (P, "Ängste nicht, aber was mich immer wieder – „fasziniert“ ist ein schwieriges Wort in dem Zusammenhang – beeindruckt, ist „Schindlers Liste“. Das ist einfach ein Film über die dunkle Seite der deutschen Geschichte, und ich denke immer: Mein Gott, wozu ist der Mensch fähig gewesen?"),
 (K, "Wir haben heute viele verschiedene Filme gehört. Jetzt möchte ich aber von dir wissen: Welcher Film hat dein Leben beeinflusst?"), (G, "Es gab diesen Film aus Indien, der heißt „3 Idiots“, von 2009. Dieser Film ist mir besonders wichtig, weil ich wegen dieses Films meiner Leidenschaft folge."), (K, "Wow, das ist wirklich besonders! Und Janusch, gibt es bei dir einen Film?"),
 (J, "Es gibt ganz viele Filme, die mich beeinflusst haben, zum Beispiel „Rocky“, „Karate Kid“ und so weiter und so fort. Viele."),
 (K, "Und jetzt möchten wir es von euch wissen: Gibt es einen Film, der Einfluss auf euer Leben genommen hat? Schreibt es uns mal in die Kommentare. Bis zum nächsten Mal, tschüss, ciao!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin about films, co-hosted by an Easy German viewer whose name is omitted. Passers-by are not named. One unclear answer (578–596) is omitted. Membership plugs omitted.", "high"),
          (0, "cj", "(omitted)", "Viewer's name omitted (content policy)", "high"), (60, "vajana 2", "Vaiana 2", "Spelling (German film title)", "high"), (141, "comex", "Cum-Ex", "ASR (title)", "low"),
          (187, "mimy mofang", "Demi Moore", "ASR reconstruction", "low"), (320, "matthew mcconnery", "Matthew McConaughey", "Spelling", "high"), (578, "(unclear answer 578–596)", "(omitted)", "Unintelligible", "high"), (612, "leal weapon stirbt langsam", "„Lethal Weapon“, „Stirb langsam“", "Spelling", "high"), (733, "schintlass liste", "Schindlers Liste", "Spelling", "high")]:
    c.log(*a)
vocab(c, """
beeinflussen | Verb | to influence | ob sie einen Film haben, der ihr Leben beeinflusst hat | Dieser Film hat mich stark beeinflusst. | g=Medien | f=beeinflusst – hat beeinflusst
unterhaltsam | Adj. | entertaining | weil er sehr unterhaltsam war | Die Serie ist sehr unterhaltsam. | g=Medien
spielen in | Verb | to be set in | Der spielt in Ozeanien | Der Film spielt in New York. | g=Medien | f=spielt – hat gespielt
Klassiker | Nomen | classic | Klassiker! | „Casablanca“ ist ein Klassiker. | a=der | p=die Klassiker | g=Medien
gläubig | Adj. | religious, believing | Ich bin jetzt nicht gläubig | Meine Oma ist sehr gläubig. | g=Glauben
Wirtschaftskriminalität | Nomen | white-collar crime | Es geht um Wirtschaftskriminalität. | Wirtschaftskriminalität ist schwer zu beweisen. | a=die | p=(kein Plural) | l=extra | g=Gesellschaft
Hauptrolle | Nomen | leading role | mit Demi Moore in der Hauptrolle | Wer spielt die Hauptrolle? | a=die | p=die Hauptrollen | g=Medien
jemanden abholen | Ausdruck | to engage sb (colloquial: to win sb over) | aber das Ende hat mich leider nicht so abgeholt | Der Vortrag hat mich nicht abgeholt. | l=expression | g=Medien
Erlebnis | Nomen | experience | das war echt schon ein Erlebnis | Das Konzert war ein Erlebnis. | a=das | p=die Erlebnisse | g=Freizeit
hervorragend | Adj. | excellent | Den finde ich hervorragend. | Das Essen war hervorragend. | g=Bewertung
Weltraum | Nomen | (outer) space | Weil ich mich für den Weltraum interessiere | Ich möchte in den Weltraum fliegen. | a=der | p=(kein Plural) | g=Wissenschaft
abwechslungsreich | Adj. | varied | Abwechslungsreich, schön erzählt | Der Job ist abwechslungsreich. | g=Bewertung
Handlung | Nomen | plot | Können Sie ein bisschen die Handlung beschreiben? | Die Handlung ist spannend. | a=die | p=die Handlungen | g=Medien
im Laufe | Ausdruck | in the course of | im Laufe des Films | Im Laufe des Tages wird es wärmer. | l=expression | g=Zeit
Parallelwelt | Nomen | parallel world | dass es da eine Parallelwelt gibt | Der Roman spielt in einer Parallelwelt. | a=die | p=die Parallelwelten | l=extra | g=Medien
Opfer | Nomen | victim | dass man irgendwie Opfer in einem System ist | Er war Opfer eines Betrugs. | a=das | p=die Opfer | g=Gesellschaft
sich begeistern für | Verb, reflexiv | to be enthusiastic about | als ich mich nach dem Film als Kind für Bücher begeistert habe | Sie begeistert sich für Musik. | g=Interessen | f=begeistert sich – hat sich begeistert
auf einer wahren Begebenheit basieren | Ausdruck | to be based on a true story | das auf einer wahren Begebenheit basiert | Der Film basiert auf einer wahren Begebenheit. | l=expression | g=Medien
Aussteiger | Nomen | dropout (from society) | Es geht um einen Aussteiger | Er lebt als Aussteiger im Wald. | a=der | p=die Aussteiger | l=extra | g=Gesellschaft
prägen | Verb | to shape | Star Wars hat mich natürlich stark geprägt | Die Kindheit prägt uns. | g=Persönlichkeit | f=prägt – hat geprägt
Gewinnstreben | Nomen | pursuit of profit | die nicht mehr das Gewinnstreben als Hauptziel hat | Gewinnstreben allein macht nicht glücklich. | a=das | p=(kein Plural) | l=extra | g=Wirtschaft
thematisieren | Verb | to address (a topic) | Und da werden viele Sachen thematisiert | Der Film thematisiert Rassismus. | l=extra | g=Medien | f=thematisiert – hat thematisiert
Einschränkung | Nomen | limitation | jemand mit so vielen Einschränkungen | Er lebt mit körperlichen Einschränkungen. | a=die | p=die Einschränkungen | g=Gesundheit
fähig sein zu | Ausdruck | to be capable of | wozu ist der Mensch fähig gewesen? | Er ist zu allem fähig. | l=expression | g=Charakter
seiner Leidenschaft folgen | Ausdruck | to follow one's passion | weil ich wegen dieses Films meiner Leidenschaft folge | Folge deiner Leidenschaft! | l=expression | g=Ziele
""")
c.grammar_lib("relativ_akk_dat", ["Was war der letzte Film, den ich gesehen habe?", "Es geht um einen Mann, der das Herz einer Frau gewinnen will."],
 new=["Das ist ein Film, den ich immer wieder schaue.", "Es ist eine Serie, die in Berlin spielt.", "Der Schauspieler, dem ich auf Instagram folge, spielt mit."],
 note="Relative pronoun = gender/number of the noun, case = function in the relative clause (den = Akk., der = Nom., dem = Dat.).", title_en="Relative clauses for describing films")
c.grammar_new("filme_beschreiben", "Über Filme sprechen", "Talking about films",
 "Useful phrases: Der Film spielt in … (is set in) / Es geht um … (it's about) / Der Film basiert auf einer wahren Begebenheit / In der Hauptrolle: … / Der Film hat mir (nicht) gefallen, weil … / Das Ende hat mich (nicht) abgeholt / Der Film hat mich geprägt / beeinflusst / Ich kann ihn immer wieder schauen.",
 {"head": ["Funktion", "Redemittel"], "rows": [["Ort/Zeit", "Der Film spielt in New York in den 60ern."], ["Inhalt", "Es geht um einen Mann, der …"], ["Grundlage", "Er basiert auf einer wahren Begebenheit."], ["Bewertung", "Er war sehr unterhaltsam / hervorragend."], ["Wirkung", "Der Film hat mich stark geprägt."]]},
 ["Der spielt in Ozeanien", "Es geht um einen Aussteiger"],
 ["Der Film spielt im Zweiten Weltkrieg.", "Es geht um eine Familie, die auswandert.", "Das Ende hat mich überrascht."],
 "Note: 'Worum geht es?' (What is it about?) – answer with 'Es geht um + Akk.'",
 [{"q": "What is it about?", "a": "Worum geht es?"}, {"q": "It's set in Berlin.", "a": "Der Film spielt in Berlin."}, {"q": "based on a true story", "a": "basiert auf einer wahren Begebenheit"}])
finish(c, title_de="Filme, die unser Leben geprägt haben", title_en="Berliners discuss their all-time favourite movies",
 hook="Together with a viewer who studies film in Germany, Cari and Janusch ask Berliners about the last film they saw, films they can watch again and again – and the film that changed their life.",
 outcomes=[("Ich erzähle, worum es in einem Film geht.", "I say what a film is about."), ("Ich bewerte einen Film.", "I review a film."), ("Ich beschreibe den Einfluss eines Films auf mich.", "I describe a film's influence on me."), ("Ich benutze Relativsätze zur Beschreibung.", "I use relative clauses to describe.")],
 komm=["Inhalte zusammenfassen", "bewerten", "begründen"],
 intro="A viewer who studies film in Germany joins Cari and Janusch to ask Berliners about their favourite films.", speakers=[("Cari", "presenter"), ("Janusch", "interviewer"), ("Zuschauerin", "film student, co-host"), ("Passantinnen und Passanten", "Berlin")], fmt="Street interviews.",
 before=["What was the last film you saw?", "Which film can you watch again and again?", "Has a film ever changed your life?"],
 viewing=[("What does the guest study in Germany?", "Film", "Medicine", "Law", None), ("What is the main question?", "Which film has influenced your life?", "What is your favourite actor?", "How often do you go to the cinema?", None),
          ("Which film helped the guest follow her passion?", "'3 Idiots'", "'Titanic'", "'Matrix'", None),
          ("How long was 'The Brutalist'?", "Three and a half hours", "Two hours", "Ninety minutes", "dreieinhalb Stunden"),
          ("What is 'Konklave' about?", "The election of a pope", "A bank robbery", "Space travel", "Papstwahl"),
          ("Why does one man like 'Interstellar'?", "He is interested in space", "He likes the music", "He knows the director", "Weltraum"),
          ("What fascinates one man about 'Star Trek'?", "A better society without profit as the main aim", "The costumes", "The ships", "Gewinnstreben"),
          ("Which film shows 'the dark side of German history'?", "'Schindler's List'", "'Forrest Gump'", "'Rocky'", "Schindlers Liste")],
 tf=[("Die Zuschauerin ist in Australien aufgewachsen.", True, "„… in Australien aufgewachsen …“", "Australien"),
     ("Der Mann mit Star Wars hat den Film allein geschaut.", False, "„… mit ihr schauen …“", "mit ihr"),
     ("Eine Frau hat „Matrix“ bestimmt schon 20-mal gesehen.", True, "„… schon 20-mal gesehen.“", "20-mal"),
     ("Der BWL-Student fand „The Wolf of Wall Street“ langweilig.", False, "„… den Film umso besser …“", "umso besser")],
 dialogues=[("Filmabend", "In der WG. / In a flat share.", """Nina: Was schauen wir heute?
Ole: Wie wäre es mit „Forrest Gump“? Den kann ich immer wieder sehen.
Nina: Worum geht es da noch mal?
Ole: Um einen Mann, der trotz vieler Einschränkungen Unglaubliches erlebt."""),
  ("Nach dem Kino", "Vor dem Kino. / Outside the cinema.", """Lea: Wie fandest du den Film?
Tim: Unterhaltsam, aber das Ende hat mich nicht abgeholt.
Lea: Mich schon! Ich mag Filme mit einer Überraschung am Ende.
Tim: Na ja, Geschmackssache.""")],
 open_task="Stellen Sie einen Film vor, der Sie geprägt hat: Wo und wann spielt er? Worum geht es? Warum ist er für Sie wichtig?",
 model="Ein Film, der mich stark geprägt hat, ist „Good Bye, Lenin!“. Er spielt 1989/90 in Ost-Berlin, kurz nach dem Fall der Mauer. Es geht um einen jungen Mann, dessen Mutter nach einem Herzinfarkt nichts von der Wende erfahren darf. Deshalb spielt er ihr vor, dass die DDR noch existiert. Der Film ist lustig und traurig zugleich. Er hat mein Interesse an deutscher Geschichte geweckt, und ich habe danach angefangen, Deutsch zu lernen.",
 mission="Machen Sie eine Filmempfehlung im Kurs (1 Minute): Titel, Handlung ohne Spoiler, warum man ihn sehen sollte.", starters=["Der Film spielt in …", "Es geht um …", "Mir hat besonders gefallen, dass …", "Der Film hat mich geprägt, weil …", "Ich kann ihn immer wieder schauen."],
 memo=["Welchen Film haben Sie zuletzt gesehen?", "Welchen Film schauen Sie immer wieder?", "Welcher Film hat Sie geprägt?", "Lieber Kino oder Streaming?"],
 culture=("Kino in Deutschland", "Germany has a long film history – from silent classics like 'Metropolis' (1927) to international successes such as 'Das Leben der Anderen' (Oscar 2007) and 'Im Westen nichts Neues' (Oscar 2023). The Berlinale in February is one of the world's most important film festivals. Most foreign films in German cinemas are dubbed ('synchronisiert'); if you want the original version, look for 'OV' (Originalversion) or 'OmU' (original with German subtitles) – both are great for language learners too."),
 pron="r", pron_items=[("unterhaltsam", "UN-ter-halt-sam"), ("hervorragend", "her-VOR-ra-gend"), ("der Weltraum", "WELT-raum"), ("abwechslungsreich", "AB-wechs-lungs-reich")])
