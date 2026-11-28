"""ep140 – What Berliners like about their apartments | Easy German 298"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(140, "DsFcOjFUgBU", "What Berliners like about their apartments | Easy German 298", 500, ads=[(455, 500, "Membership plug")])
H, M, P = "Cari", "Maria", lambda n: f"Person {n}"
c.U = [
 (H, "Heute möchten wir darüber reden, wie Menschen in Deutschland und speziell in Berlin wohnen. Was fragen wir gleich auf der Straße, Maria?"),
 (M, "Also, zuerst würde ich erst mal fragen, wo du dich am liebsten in deiner Wohnung aufhältst, wie deine Wohnung aussieht, ob du etwas verändern möchtest und wie deine Traumwohnung aussieht.", unc("Partly unclear")),
 (H, "Das sind doch gute Fragen. Ich gebe dir das Mikrofon, und los geht's!"),
 (M, "Was mögen Sie an Ihrer Wohnung am liebsten?"), (P(1), "An meiner Wohnung mag ich am liebsten die knarrenden Dielenböden. So viel zum Thema Deutschlernen.", unc("Partly unclear")),
 (P(2), "In meiner Wohnung: mein Laptop und meine Couch und mein Bett."), (P(3), "Ich glaube, meine Bücher mag ich am liebsten."), (M, "Wie sieht das aus?"), (P(3), "Es ist halt ein Bücherregal. Sie stehen über Eck und sind voll."),
 (P(4), "Meine Couch."), (M, "Warum?"), (P(4), "Weil ich da einfach am besten entspannen kann."),
 (P(5), "Mein Bett."), (M, "Warum?"), (P(5), "Weil es gemütlich ist.", unc("Partly unclear")), (P(6), "Meine Katze.", unc("Partly unclear")),
 (P(7), "Meine Küche."), (M, "Warum?"), (P(7), "Weil ich die selber hingebaut habe. Das ist eine Hightech-Küche für Köche, mit Kombidämpfer.", unc("Partly unclear")),
 (M, "Können Sie die Wohnung noch ein kleines bisschen beschreiben?"),
 (P(1), "Ja, es ist eine Altbauwohnung, und genau, überall sind halt in den Zimmern diese großen, alten, breiten Dielenböden, mit so großen Lücken zwischen den einzelnen Brettern. Hohe Decken, also richtig schöne Altbauwohnung, mit diesem alten Berliner Charme."),
 (M, "Kannst du deine Wohnung ein bisschen beschreiben?"), (P(8), "Also, ich habe zurzeit noch keine eigene Wohnung, aber ich wohne im Studentenwohnheim, und da besteht mein Zimmer aus einem Schreibtisch, einem Bett und einem Kleiderschrank und dem Kleiderständer.", unc("ASR: 'im schlimmen wohnheim'")),
 (M, "Und was magst du da am liebsten?"), (P(8), "Das Bett.", unc("Partly unclear")),
 (M, "Und wie sieht eine Traumwohnung aus?"), (P(9), "Schwierige Frage. Ich kann mich, glaube ich, gar nicht so festlegen. Ich glaube, es ist eher so ein Gefühl, also vielleicht schön hell, und dass man ein Gemütlichkeitsgefühl hat. Ja, dann ist es auch egal, ob das jetzt am Wasser ist oder irgendwo in einem Hochhaus oder was weiß ich. Wenn das Feeling stimmt.", unc("Partly unclear")),
 (M, "Können Sie Ihr Wohnzimmer ein bisschen genauer beschreiben?"), (P(10), "Also, wir haben einen Fernseher drin, einen kleinen Balkon dran und einen kleinen Porzellanhund, weil wir keinen richtigen Hund haben dürfen.", unc("Partly unclear")),
 (M, "Ihr Lieblingsort in Ihrer Wohnung?"), (P(11), "Die Wohnung besteht eigentlich nur aus Schlafzimmer, Wohnzimmer und Küche, und ich glaube, das Wohnzimmer, das ist schon am gemütlichsten.", unc("Partly unclear")),
 (M, "Deine Traumwohnung?"), (P(12), "Viel Platz, hohe Wände, Fenster.", unc("Partly unclear")), (M, "Wenn du was verändern kannst, was wäre das?"), (P(12), "Einen Hund in der Wohnung zu haben. Ich glaube, dafür ist erst Platz nötig.", unc("Partly unclear")),
 (P(13), "Mein Lieblingsplatz in unserer Wohnung: im Wohnzimmer."), (M, "Warum?"), (P(13), "Da ist es am bequemsten."), (M, "Können Sie das Wohnzimmer ein bisschen beschreiben?"), (P(13), "Fernsehecke, große Couch, viele Fenster, viele Pflanzen.", unc("Partly unclear")),
 (P(14), "Wo ich mich am liebsten aufhalte? In der warmen Küche, Wohnküche. Also da können die Kinder spielen, kann ich kochen. Da halte ich mich am liebsten auf. Also ein großer Raum: In einer Ecke sind die Kinder, dann ist das Sofa, Fernseher, Küchentisch, Küche, große Fenster, viel Licht und viele bunte Farben.", unc("Partly unclear")),
 (P(15), "Am liebsten draußen.", unc("Partly unclear")), (P(15), "Ich habe eine Wohnung, und ich habe da ein Bett, und da halte ich mich nachts auf, und tagsüber gern draußen. Im Winter lieber im Bett. Kommt drauf an.", unc("Partly unclear")),
 (P(16), "Am liebsten schon in meinem Zimmer, oder in der Küche, um mit anderen zusammenzusitzen. Ich wohne in einer WG.", unc("Partly unclear")),
 (P(17), "Im Wohnzimmer."), (M, "Warum?"), (P(17), "Weil da die meisten Menschen sind, mit denen wir zusammen sind, mit meiner Familie.", unc("Partly unclear")),
 (P(18), "Im Studentenwohnheim wohnten einfach noch andere Studenten oder auch noch andere Leute, ganz unterschiedliche Nationen, komplett gemixt.", unc("Partly unclear")),
 (M, "Können Sie Ihre Wohnung ein bisschen beschreiben?"), (P(19), "Zwei Zimmer, Küche, Bad. Die Wohnung war sehr klein, aber ich hatte so ein Wohn-Schlafzimmer als einen Raum und eine große Küche. Das war sehr schön. Ich mag die Küche gerne, mit einem schönen Küchentisch, wo alle zusammensitzen können, abends zusammen essen können.", unc("Partly unclear")),
 (M, "Wie sieht deine Wohnung aus? Kannst du sie ein bisschen beschreiben?"), (P(20), "Also, wir haben eine Dreiraumwohnung: große Küche, großes Wohnzimmer und dann quasi die beiden Schlafzimmer.", unc("Partly unclear")),
 (M, "Meinen Sie, Ihre Wohnung ist typisch für Berlin?"), (P(21), "Ich glaube schon. Es ist ein schöner Altbau, relativ puristisch eingerichtet, aber mit so ein paar alten und neuen Akzenten. Ich glaube schon."),
 (M, "Meinen Sie, Ihre Wohnung ist typisch für Berlin?"), (P(22), "Ja. Ich habe letztens einen Fernsehbericht gesehen. Da ging es um typische Wohnzimmer in Berlin, und jeder hatte in der Ecke das gleiche Regal von IKEA.", unc("Partly unclear")),
 (M, "Meinst du, deine Wohnung ist typisch für Berlin?"), (P(23), "Ja, ich denke schon. So ein typischer Berliner Schnitt, so ein schmaler Gang, so von der Form. Ich denke schon, dass es eine typische Berliner Wohnung ist.", unc("Partly unclear")),
 (M, "Wie sieht deine Traumwohnung aus?"), (P(24), "Traumwohnung: Altbauwohnung, hohe Decken, Stuck, alles in Weiß und Schwarz, große Couch, großes Bett.", unc("Partly unclear")),
 (M, "Und wie sieht eine Traumwohnung aus?"), (P(25), "Ich kann ihr nur zustimmen. Also auf jeden Fall viel Licht, gemütlich, auf jeden Fall viel Platz für Bücherregale, und viel Platz, um sich auch mit den Büchern irgendwohin zu setzen.", unc("Partly unclear")),
 (M, "Und wenn Sie was verändern könnten, was würden Sie verändern?"), (P(26), "Ein Haus bauen und dahin ziehen, ins Grüne."),
 (M, "Und du, Cari, wo hältst du dich am liebsten in deiner Wohnung auf?", unc("ASR: 'caribo'")),
 (H, "Das ist gar nicht so schwierig zu beantworten, denn wir haben nur zwei Zimmer, und eins ist Janusch' Zimmer, und eins ist mein Zimmer. Deswegen bin ich natürlich immer in meinem.", unc("Partly unclear")), (M, "Und was ist da dein Lieblingsplatz?"), (H, "Der Schreibtisch, wo ich eure Kommentare beantworte und den ganzen Tag auf YouTube surfe.", unc("Partly unclear")),
 (M, "Okay, cool. Was können denn jetzt noch unsere Zuschauer machen?"), (H, "Ihr könnt uns erzählen, wie eure Wohnung aussieht, was ihr an eurer Wohnung mögt, wie eure Wohnsituation ist. Schreibt uns dazu einen Kommentar."),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews by Maria in Berlin; captions partly garbled. Unclear passages reconstructed only where clear.", "medium"),
          (8, "woher du dich am liebsten in einer wohnung auf", "wo du dich am liebsten in deiner Wohnung aufhältst", "ASR", "medium"), (37, "dielen bögen böden", "Dielenböden", "ASR (self-correction)", "high"),
          (67, "war ich mich da requiem nämlich selber", "(omitted)", "Unclear", "low"), (82, "ist das so nachhaltig oder ist das meer ist", "(omitted)", "Unclear", "low"),
          (114, "im schlimmen wohnheim", "im Studentenwohnheim", "ASR", "medium"), (130, "ein deutsches wird mit dem monster zusammen und auf uns alle meint", "(omitted)", "Unclear", "low"),
          (161, "wunder dass ein fernseher", "einen Fernseher", "ASR", "low"), (192, "eine wohnung wissen schreiben", "Deine Traumwohnung?", "ASR; low confidence", "low"), (205, "ich glaube ja erst platz", "dafür ist erst Platz nötig", "ASR; low confidence", "low"),
          (228, "fernseher ecke es ergibt coach", "Fernsehecke, große Couch", "ASR", "medium"), (268, "überall lange", "(omitted)", "Unclear", "low"), (277, "mit anderen worten laden 19 rwg", "Ich wohne in einer WG.", "ASR; low confidence", "low"),
          (296, "da wurden nur stimmten also dass sie mal begeht sich", "(omitted)", "Unclear", "low"), (363, "jeder hatte den zeitpunkt von ikea und jeder hatte weil sie was noch dabei war", "jeder hatte in der Ecke das gleiche Regal von IKEA", "ASR; low confidence", "low"),
          (378, "berliner schnitt moment so ein schmales band", "Berliner Schnitt, so ein schmaler Gang", "ASR", "low"), (386, "ich hätte gerne willkommen", "(omitted)", "Unclear", "low"), (394, "wird stück alles", "Stuck, alles", "ASR", "medium"),
          (440, "1 des jahres zimmer", "eins ist Janusch' Zimmer", "ASR; low confidence", "low"), (440, "der lyxor zusammen schreibtisch", "Der Schreibtisch", "ASR", "low")]:
    c.log(*a)
vocab(c, """
sich aufhalten | Verb, trennbar | to stay, to spend time | wo du dich am liebsten in deiner Wohnung aufhältst | Wo hältst du dich am liebsten auf? | g=Wohnen | f=hält sich auf – hat sich aufgehalten
Traumwohnung | Nomen | dream flat | und wie deine Traumwohnung aussieht | Meine Traumwohnung hat einen Balkon. | a=die | p=die Traumwohnungen | g=Wohnen
knarren | Verb | to creak | die knarrenden Dielenböden | Die Tür knarrt. | g=Wohnen | f=knarrt – hat geknarrt
Dielenboden | Nomen | floorboards | die knarrenden Dielenböden | Wir haben schöne alte Dielenböden. | a=der | p=die Dielenböden | g=Wohnen
über Eck | Ausdruck | across the corner | Sie stehen über Eck und sind voll. | Das Sofa steht über Eck. | l=expression | g=Einrichtung
gemütlich | Adj. | cosy | Weil es gemütlich ist. | Das Café ist sehr gemütlich. | g=Wohnen | n=die Gemütlichkeit
Altbauwohnung | Nomen | flat in an old building | es ist eine Altbauwohnung | Altbauwohnungen haben hohe Decken. | a=die | p=die Altbauwohnungen | g=Wohnen
Lücke | Nomen | gap | mit so großen Lücken zwischen den einzelnen Brettern | Zwischen den Zähnen ist eine Lücke. | a=die | p=die Lücken | g=Wohnen
Decke | Nomen | ceiling | Hohe Decken, also richtig schöne Altbauwohnung | Die Decke ist drei Meter hoch. | a=die | p=die Decken | g=Wohnen | n=also: blanket
Charme | Nomen | charm | mit diesem alten Berliner Charme | Die Stadt hat viel Charme. | a=der | p=(kein Plural) | g=Bewertung
Studentenwohnheim | Nomen | student hall of residence | aber ich wohne im Studentenwohnheim | Im Studentenwohnheim ist es laut. | a=das | p=die Studentenwohnheime | g=Wohnen
bestehen aus | Verb + Dat. | to consist of | da besteht mein Zimmer aus einem Schreibtisch, einem Bett und einem Kleiderschrank | Die Wohnung besteht aus drei Zimmern. | g=Wohnen | f=besteht – bestand – hat bestanden
Kleiderschrank | Nomen | wardrobe | einem Bett und einem Kleiderschrank | Der Kleiderschrank ist voll. | a=der | p=die Kleiderschränke | g=Einrichtung
sich festlegen | Verb, trennbar | to commit oneself | Ich kann mich, glaube ich, gar nicht so festlegen. | Ich will mich noch nicht festlegen. | g=Denken | f=legt sich fest – hat sich festgelegt
hell | Adj. | bright, light | also vielleicht schön hell | Die Wohnung ist schön hell. | g=Wohnen | n=Gegenteil: dunkel
Hochhaus | Nomen | high-rise | irgendwo in einem Hochhaus | Wir wohnen im 12. Stock eines Hochhauses. | a=das | p=die Hochhäuser | g=Wohnen
bequem | Adj. | comfortable | Da ist es am bequemsten. | Das Sofa ist sehr bequem. | g=Wohnen
Pflanze | Nomen | plant | viele Fenster, viele Pflanzen | Ich habe viele Pflanzen auf dem Balkon. | a=die | p=die Pflanzen | g=Einrichtung
Wohnküche | Nomen | kitchen-living room | In der warmen Küche, Wohnküche. | Wir essen in der Wohnküche. | a=die | p=die Wohnküchen | g=Wohnen
WG | Nomen | shared flat | Ich wohne in einer WG. | In meiner WG wohnen vier Leute. | a=die | p=die WGs | g=Wohnen | n=die Wohngemeinschaft
Dreiraumwohnung | Nomen | three-room flat | wir haben eine Dreiraumwohnung | Sie suchen eine Dreiraumwohnung. | a=die | p=die Dreiraumwohnungen | g=Wohnen | n=also: Dreizimmerwohnung
puristisch | Adj. | minimalist | relativ puristisch eingerichtet | Das Zimmer ist puristisch eingerichtet. | l=extra | g=Einrichtung
einrichten | Verb, trennbar | to furnish | relativ puristisch eingerichtet | Wir richten die neue Wohnung ein. | g=Einrichtung | f=richtet ein – hat eingerichtet
Schnitt | Nomen | layout | So ein typischer Berliner Schnitt | Die Wohnung hat einen guten Schnitt. | a=der | p=die Schnitte | g=Wohnen
Stuck | Nomen | stucco (ceiling decoration) | Altbauwohnung, hohe Decken, Stuck | Im Altbau gibt es oft Stuck an der Decke. | a=der | p=(kein Plural) | l=extra | g=Wohnen
zustimmen | Verb, trennbar + Dat. | to agree | Ich kann ihr nur zustimmen. | Ich stimme dir zu. | g=Kommunikation | f=stimmt zu – hat zugestimmt
ins Grüne | Ausdruck | to the countryside | Ein Haus bauen und dahin ziehen, ins Grüne. | Am Wochenende fahren wir ins Grüne. | l=expression | g=Natur
""")
c.grammar_lib("wechselpraep_dativ", ["Wo hältst du dich am liebsten in deiner Wohnung auf?", "Mein Lieblingsplatz in unserer Wohnung: im Wohnzimmer.", "In der warmen Küche, Wohnküche."],
 new=["Ich sitze am liebsten auf dem Sofa.", "Die Bücher stehen im Regal.", "Wir essen in der Küche."],
 note="wo? → Dativ: in der Küche, im Wohnzimmer, auf dem Balkon.", title_en="Where? in der Küche, im Wohnzimmer")
c.grammar_lib("superlativ", ["An meiner Wohnung mag ich am liebsten die knarrenden Dielenböden.", "Da ist es am bequemsten.", "das ist schon am gemütlichsten"],
 new=["Am liebsten bin ich auf dem Balkon.", "Die Küche ist am hellsten.", "Mein Bett ist am gemütlichsten."],
 note="am liebsten, am bequemsten, am gemütlichsten (am + -sten).", title_en="am liebsten, am gemütlichsten")
c.grammar_lib("adj_unbest_artikel", ["eine Hightech-Küche für Köche", "einen kleinen Balkon dran und einen kleinen Porzellanhund", "ein schöner Altbau"],
 new=["Wir haben einen großen Balkon.", "Es ist eine helle Wohnung.", "Ich wünsche mir ein großes Bett."],
 note="Describing a flat: adjective endings after ein/eine/einen (Nom. and Akk.).", title_en="Describing rooms: einen kleinen Balkon")
finish(c, title_de="Meine Wohnung", title_en="What Berliners like about their apartments",
 hook="Creaky floorboards, high ceilings with stucco, a porcelain dog because real dogs aren't allowed, a kitchen-living room full of children and plants – Maria asks Berliners what they love about their flats and what their dream flat would look like.",
 outcomes=[("Ich kann meine Wohnung beschreiben.", "I can describe my flat."), ("Ich kann sagen, wo ich mich am liebsten aufhalte.", "I can say where I like to spend time."), ("Ich beschreibe meine Traumwohnung.", "I describe my dream flat."), ("Ich verwende Adjektivendungen und am liebsten.", "I use adjective endings and am liebsten.")],
 komm=["eine Wohnung beschreiben", "Vorlieben nennen", "Wünsche äußern"],
 intro="Maria asks people in Berlin what they like about their flats, where they spend most time and what their dream flat looks like.", speakers=[("Cari", "host"), ("Maria", "interviewer"), ("Passers-by", "interviewees")], fmt="Street interviews.",
 before=["Describe your flat or room.", "Where do you spend most time at home?", "What does your dream flat look like?"],
 viewing=[("What is the topic?", "Flats and living in Berlin", "Holidays", "Work", None), ("What do many people like?", "A cosy place, like the sofa or the bed", "The neighbours", "The rent", None),
          ("What is typical for Berlin flats?", "Old buildings with high ceilings", "Small modern flats only", "Houses with gardens", None),
          ("What does Person 1 love about her flat?", "The creaky floorboards", "The view", "The bathroom", "Dielenböden"),
          ("Why does Person 7 love his kitchen?", "He built it himself – a high-tech kitchen", "It's big", "It's old", "selber hingebaut"),
          ("Why does Person 10 have a porcelain dog?", "Real dogs aren't allowed", "It's a present", "She hates dogs", "Porzellanhund"),
          ("What did Person 22 see on TV?", "Everyone had the same IKEA shelf", "Expensive flats", "Empty rooms", "IKEA"),
          ("Where does Cari spend most time?", "At her desk in her room", "In the kitchen", "On the balcony", "Schreibtisch")],
 tf=[("Person 3 mag ihre Bücher am liebsten.", True, "„… meine Bücher mag ich am liebsten.“", "meine Bücher"),
     ("Person 8 hat schon eine eigene große Wohnung.", False, "„… ich habe zurzeit noch keine eigene Wohnung …“", "keine eigene Wohnung"),
     ("Für Person 9 ist das Gefühl wichtiger als der Ort.", True, "„Wenn das Feeling stimmt.“", "Feeling stimmt"),
     ("Person 26 möchte in der Stadt bleiben.", False, "„Ein Haus bauen … ins Grüne.“", "ins Grüne")],
 dialogues=[("Wohnungsbesichtigung", "Eine Interessentin besichtigt eine Wohnung. / Viewing a flat.", """Vermieter: Das ist das Wohnzimmer. Es ist ein Altbau mit hohen Decken.
Lara: Oh, die Dielenböden sind wunderschön! Und es ist so hell.
Vermieter: Hier ist noch ein kleiner Balkon.
Lara: Perfekt. Darf man hier Haustiere haben?
Vermieter: Eine Katze ja, einen Hund leider nicht."""),
  ("Neue Wohnung", "Freunde am Telefon. / Friends on the phone.", """Tim: Und, wie ist deine neue Wohnung?
Ece: Klein, aber gemütlich. Am liebsten bin ich in der Wohnküche.
Tim: Und wie sieht deine Traumwohnung aus?
Ece: Ein großes Bücherregal, viel Licht und ein Garten im Grünen.""")],
 open_task="Beschreiben Sie Ihre Wohnung oder Ihr Zimmer (60–80 Wörter): Wie sieht sie aus? Wo halten Sie sich am liebsten auf und warum? Wie sähe Ihre Traumwohnung aus?",
 model="Ich wohne in einer kleinen Zweizimmerwohnung in einem Altbau. Die Wohnung hat hohe Decken, alte Dielenböden und einen kleinen Balkon nach Süden. Am liebsten halte ich mich im Wohnzimmer auf, weil dort mein bequemes Sofa und viele Pflanzen stehen. Die Küche ist leider sehr klein. Meine Traumwohnung wäre hell und ruhig, mit einer großen Wohnküche, einem Garten und viel Platz für Bücher – am besten im Grünen, aber nicht zu weit von der Stadt.",
 mission="Wohnungsrundgang: Beschreiben Sie Ihre Wohnung so genau, dass Ihr Partner einen Grundriss zeichnen kann.", starters=["Wenn man reinkommt, …", "Links ist …, rechts ist …", "Am liebsten halte ich mich … auf, weil …", "Wir haben einen großen …", "Meine Traumwohnung hätte …"],
 memo=["Wie sieht Ihre Wohnung aus?", "Wo halten Sie sich am liebsten auf?", "Was würden Sie verändern?", "Wie sieht Ihre Traumwohnung aus?"],
 culture=("Wohnen in Deutschland", "More than half of Germans rent rather than own their home – in Berlin over 80 % are tenants. Berlin's typical 'Altbau' flats were built around 1900: high ceilings (often over 3 metres), stucco, wooden floorboards and tiled stoves, often around a courtyard. Flats are described by the number of rooms excluding kitchen and bathroom (a 'Zweizimmerwohnung' has a living room and a bedroom); in East Germany people often say 'Zweiraumwohnung'. Rental contracts often forbid dogs without the landlord's permission – hence the porcelain dog in the video."),
 pron="umlaut", pron_items=[("die Dielenböden", "ö"), ("gemütlich", "ü"), ("die Lücke", "short ü"), ("die Küche", "short ü")])
