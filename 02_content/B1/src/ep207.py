"""ep207 – A day in Halle | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(207, "_PAuIE14B7s", "What Are People in Halle Up To? | Easy German", 945, ads=[(453, 523, "Membership offer")])
K, J, L, P = "Cari", "Janusch", "Lisa", "Passant/in"
c.U = [
 (K, "Wir sind gerade in Halle angekommen und möchten heute von den Leuten wissen, was sie noch so vorhaben. Und das Besondere ist: Lisa aus dem Easy German Team ist mit dabei. Lisa, du kommst aus Halle."),
 (L, "Ich komme aus Halle. Ich bin hier aufgewachsen und zur Schule gegangen, und heute will ich euch ein paar schöne Ecken der Stadt zeigen. Ich freue mich schon. Janusch, bist du bereit?"), (J, "Ich freue mich auch, und ich bin bereit. Los geht's!"),
 (J, "Jetzt stehen wir hier gerade vor einem Stadtmodell von Halle. Zeig mal: Wo sind wir denn gerade?"),
 (L, "Es ist wirklich ein super Modell. Man kann hier richtig gut sehen, wo die Gebäude sind. Wir sind neben dem Roten Turm, also ungefähr hier auf dem Marktplatz, und hier sieht man auch die Marktkirche, die hinter uns ist. Und das sind die fünf Türme von Halle, das typische Postkartenmotiv, die typische Silhouette. Wenn man viel Zeit hat und shoppen gehen möchte, könnte man hier die Straße weitergehen, den Boulevard entlang. Da gibt es ganz viele Läden und viele schöne alte Häuser, die man sich anschauen kann."),
 (J, "Was habt ihr heute noch vor?"), (P, "Döner essen gehen."), (J, "Gute Wahl!", unc("A remark about drugs omitted")),
 (P, "Ich baue heute mit einem Kumpel zusammen mein Atelier auf. Wir machen ein bisschen Kunst und haben seit zwei Wochen ein Zimmer in der Südstadt bekommen."), (J, "Und was für Kunst macht ihr?"), (P, "So in die Graffiti-Richtung, ein bisschen Street-Art, Character-Design und solche Sachen."),
 (P, "Ich fahre jetzt nach Leipzig und werde mit einer Freundin Fahrrad fahren und noch ein bisschen die Sonne genießen."), (P, "Ich fahre noch nach Leipzig zu einer Freundin, und wir gucken einen Film."), (J, "Wie lange fährt man denn von hier nach Leipzig?"), (P, "Wenn die Züge pünktlich fahren, meistens etwa eine halbe Stunde. Also, es geht."),
 (P, "Ich gehe noch zu meinem Vater und dann entspanne ich, denke ich. Ich besuche ihn nur in seinem Laden und helfe ein bisschen.", unc("Shop name omitted")),
 (P, "Wir wollten jetzt eigentlich nur noch in die Drogerie, aber die ist zu. Wir kommen gerade aus der Mensa, und für mich geht's heute noch in die Heimat, weil es danach in den Urlaub geht.", unc("Brand generalised")), (J, "Ach, wie schön. Wo ist die Heimat?"), (P, "Wittenberg."), (J, "Und wohin in den Urlaub?"), (P, "Es geht nach Prag."),
 (P, "Ich habe heute Abend noch Chorprobe."), (J, "Sehr schön. Und welche Lieder probt ihr gerade?"), (P, "Wir proben gerade eine Kantate von einem zeitgenössischen Künstler mit dem Titel „Wahrheiten“.", unc("Composer's name omitted")),
 (P, "Ich treffe mich später noch mit einer Freundin, und dann rufe ich noch meine Mama an und erzähle ihr, was in den letzten Wochen so passiert ist."),
 (P, "Wir wollen heute noch ein Geschenk einpacken, weil sie zu einem Kindergeburtstag geht."), (J, "Wie alt wird deine Freundin?"), (P, "Neun."), (J, "Und willst du uns verraten, was ihr für ein Geschenk habt?"), (P, "Einen Schminkspiegel und einen Stift."),
 (P, "Training, und dann suche ich noch ein Outfit für eine Mottoparty."), (J, "Was für ein Training?"), (P, "Ich mache Pole-Dance.", unc("Uncertain")),
 (P, "Das ist eine Geburtstagsparty, und das Motto ist: Anfangsbuchstaben vom Namen. Ich heiße Charlie, und ich gehe als Chili. Deshalb suche ich jetzt noch einen roten Rock, weil der noch fehlt."), (J, "Ich dachte gerade: Wie verkleidet man sich als C?"),
 (P, "Ich gehe gleich zu einem Freund, der mir die Haare schneidet, und dann Haare waschen und wahrscheinlich früh ins Bett gehen."), (J, "Schneiden dir immer Kumpels die Haare, oder gehst du auch zum Friseur?"), (P, "Er schneidet nur die Seiten, aber oben mache ich es meistens beim Friseur."),
 (J, "Was haben Sie heute noch vor?"), (P, "Englisch und anschließend abends schwimmen."), (J, "Ist das in einer Klasse oder privat?"), (P, "Das ist privat."), (J, "Und warum lernen Sie Englisch?"), (P, "Ich hatte in der Schule Englisch, und damit ich nicht völlig einroste und damit ich etwas zu tun habe in meiner Freizeit, mache ich Englisch."), (J, "Das ist super. Und es hält auch fit, im Kopf."), (P, "Ich hoffe doch. Und ich bin im Schwimmverein in Halle-Neustadt."),
 (P, "Eigentlich nur noch für mich und eine Freundin kochen und noch ein bisschen für die Uni machen."), (J, "Was studierst du?"), (P, "Pharmazie."), (J, "Ist das viel Arbeit?"), (P, "Ja, schon viel Arbeit, aber es macht mir auch sehr viel Spaß, deswegen ist es das Richtige für mich."),
 (P, "Ich gehe jetzt gleich zu meinem neuen Job. Es ist kein Bewerbungsgespräch, sondern ein kleines Gespräch, um noch ein paar Formalitäten abzuklären. Ansonsten gehe ich noch zu meinen Schwiegereltern, und heute Abend gehe ich noch ins Kino."), (J, "Herzlichen Glückwunsch zum neuen Job! Was machst du?"), (P, "Ich arbeite in einem Restaurant."),
 (J, "Und was schaust du dir heute Abend im Kino an?"), (P, "Irgendeinen Horrorfilm."), (J, "Oh je. Magst du Horrorfilme?"), (P, "Nee, aber das ist so ein Gruppenevent in unserer Freundesgruppe, deswegen gehe ich mit."),
 (J, "Was haben Sie heute noch vor?"), (P, "Ich drehe nur meine Runde. Ich bin schon ein paar Tage älter als 15, und da muss ich meine Schritte vollkriegen. 4500 Schritte reichen nicht. Ich gehe eine Runde einfach kreuz und quer durch Halle."), (J, "Und dann schauen Sie, was passiert?"), (P, "Ja, ob ich Menschen treffe, zum Beispiel welche, die Fragen stellen."),
 (L, "Das ist der Marktplatz von Halle, und wie ihr seht, finden hier regelmäßig Wochenmärkte statt. Da kann man regionale Sachen kaufen, zum Beispiel Obst, Gemüse, Fleisch."), (J, "Gehst du hier manchmal einkaufen?"), (L, "Selten. Aber es sieht sehr lecker aus. Vielleicht hole ich mir ein paar Erdbeeren."),
 (J, "Wer ist das denn hier hinter uns, Lisa?"), (L, "Das ist Georg Friedrich Händel. Man sagt auch: der Sohn Halles. Händel wurde in Halle geboren, hat hier gelebt, gewirkt und komponiert. Er ist ein ganz berühmter deutscher Komponist. Und dieses Denkmal ist auch ein Wahrzeichen der Stadt. Typischerweise treffen sich Leute hier: „Wir treffen uns heute Abend am Händel.“"),
 (J, "Was haben Sie heute schon gemacht?"), (P, "Die übliche Hausarbeit, gut gefrühstückt, und jetzt bin ich durch die Stadt gebummelt."),
 (P, "Heute habe ich mir hier in der Stadt alles angesehen, was es anzusehen gibt. Zuletzt war ich auf der Moritzburg. Ich habe sie mir von außen angesehen, innen ist ja ein Museum."),
 (P, "Ich habe Spargel und Erdbeeren aus der Region verkauft."), (J, "Und wie läuft das Geschäft?"), (P, "Wetterbedingt geht es noch. Es könnte besser sein, aber das Wetter ist unser Hauptfeind."), (J, "Und ist der Spargel aus der Region Halle besser?"), (P, "Das muss ich schon mit Ja beantworten. Das ist einer der besten Spargel hier in Sachsen-Anhalt."),
 (P, "Ich bin heute ganz früh aus Leipzig nach Halle gekommen und hatte in einer Schule einen Projekttag. Bei dem Projekt können Schülerinnen und Schüler mit Menschen sprechen, die Diskriminierungserfahrungen gemacht haben."),
 (P, "Ich war gerade beim Friseur und gehe jetzt meinen Opa besuchen."), (J, "Tolle Haarfarbe!"), (P, "Danke. Selbst gemacht."),
 (P, "Ich war in der Uni und hatte schon zwei oder drei Vorlesungen, und dann war ich gerade „mensen“, also Mittagessen in der Mensa."), (J, "„Mensen“, das habe ich ja noch nie gehört."), (P, "Das nennt man hier so."), (J, "Lustig. Und was hast du „gemenst“?"), (P, "Eine Soja-Lasagne."),
 (P, "Ich hatte heute ein Vorstellungsgespräch für einen neuen Job."), (J, "Und wie lief es?"), (P, "Ganz gut. Einfacher als gedacht. Ich war vorher sehr nervös, aber dann war es irgendwie ganz entspannt. Ich könnte da mehr oder weniger anfangen, aber ich weiß noch nicht, ob ich möchte.", unc("Slang softened")),
 (P, "Ich habe heute mein Bett frisch bezogen."), (J, "Das ist anstrengend, besonders das Bettlaken."), (P, "Ja, aber ich habe es geschafft. Danach war ich ein bisschen platt. Ich laufe in der Stadt fast alles ab."),
 (J, "Ich bin heute zum ersten Mal in Halle. Gibt es irgendwas, was ich mir unbedingt anschauen sollte?"), (P, "Ich würde sagen: auf die Peißnitzinsel und an der Saale spazieren gehen."), (J, "Peißnitzinsel? Was ist das?"), (P, "Das ist ein Park an der Saale. Die Saale ist der Fluss, der durch Halle fließt. Da kann man schön sitzen, und da stehen schöne Weidenbäume."),
 (P, "Das Händelhaus. Händel hat dort gewohnt. Der Botanische Garten. Und ansonsten Kultur: Wenn hier ein Orgelkonzert ist, könnten Sie reingehen."),
 (J, "Was ist dein Lieblingsplatz in Halle?"), (P, "Der Bergzoo. Der ist schön, und da gibt es viele Tiere. Und die Peißnitz: Wenn das Wetter schön ist, lohnt es sich auf jeden Fall, da Zeit zu verbringen."),
 (P, "Was man nicht verpassen sollte, ist das Schokoladenmuseum mit dem Fabrikgeschäft. Das sollte man sich auf jeden Fall angucken."),
 (J, "Ich muss euch ehrlich sagen: Ich habe mich schon ein bisschen in Halle verliebt. Ich hatte keine hohen Erwartungen, aber es ist wirklich schön hier. Was isst du da eigentlich?"), (L, "Das sind die berühmten Hallorenkugeln."), (J, "Okay, ich probiere eine. Lecker!"),
 (K, "Janusch, wie hat dir Halle heute gefallen?"), (J, "Halle hat mir total gefallen. Die Stadt ist wunderschön, die Menschen sind super nett, sie leben offensichtlich sehr entspannt und haben gerne erzählt. Das hat mich gefreut."),
 (K, "Und Lisa, hat dich heute irgendwas überrascht?"), (L, "Mich hat ein bisschen überrascht, wie viele Leute die Peißnitzinsel als Tipp erwähnt haben. Mir war klar, dass sie beliebt ist, aber so beliebt? Wow."), (K, "Jetzt wollen wir von euch wissen: Welche Stadt sollen wir als Nächstes besuchen? Schreibt uns einen Kommentar."),
]
for a in [(0, "(whole video)", "(edited)", "City visit and street interviews in Halle (Saale) with Lisa from the Easy German team. Passers-by are not named. A reference to drugs, shop and brand names and a question about an AI chatbot are omitted; the membership segment is omitted.", "high"),
          (96, "ein kiffen gehen", "(omitted)", "Drug reference omitted", "high"), (157, "teleshop lara", "(omitted)", "Shop name omitted", "high"), (166, "dm", "die Drogerie", "Brand generalised", "high"), (193, "oliver gieß", "(composer)", "Name omitted", "medium"), (244, "pullins", "Pole-Dance", "ASR (uncertain)", "low"), (346, "chgpt", "(omitted)", "Brand question omitted", "high"), (582, "gebelt", "gebummelt", "ASR", "medium"), (784, "peissnetzinsel", "Peißnitzinsel", "ASR", "high")]:
    c.log(*a)
vocab(c, """
aufwachsen | Verb, trennbar | to grow up | Ich bin hier aufgewachsen | Ich bin auf dem Land aufgewachsen. | g=Leben | f=wächst auf – ist aufgewachsen
Ecke | Nomen | corner, spot | ein paar schöne Ecken der Stadt | Kennst du eine ruhige Ecke im Park? | a=die | p=die Ecken | g=Stadt
Postkartenmotiv | Nomen | picture-postcard view | das typische Postkartenmotiv | Die Brücke ist ein beliebtes Postkartenmotiv. | a=das | p=die Postkartenmotive | l=extra | g=Stadt
Atelier | Nomen | studio | mein Atelier auf | Die Malerin arbeitet in ihrem Atelier. | a=das | p=die Ateliers | g=Kunst
Chorprobe | Nomen | choir rehearsal | Ich habe heute Abend noch Chorprobe. | Die Chorprobe ist jeden Dienstag. | a=die | p=die Chorproben | g=Musik
zeitgenössisch | Adj. | contemporary | von einem zeitgenössischen Künstler | Sie mag zeitgenössische Kunst. | l=extra | g=Kunst
Mottoparty | Nomen | theme party | ein Outfit für eine Mottoparty | Das Motto der Party ist „80er“. | a=die | p=die Mottopartys | g=Freizeit
sich verkleiden | Verb | to dress up | Wie verkleidet man sich als C? | Zu Fasching verkleide ich mich als Pirat. | g=Freizeit | f=verkleidet sich – hat sich verkleidet
einrosten | Verb, trennbar | to get rusty | damit ich nicht völlig einroste | Mein Französisch ist eingerostet. | g=Lernen | f=rostet ein – ist eingerostet
Formalitäten | Nomen | formalities | um noch ein paar Formalitäten abzuklären | Die Formalitäten dauern lange. | a=die | p=die Formalitäten (Pl.) | g=Arbeit
abklären | Verb, trennbar | to clarify | um noch ein paar Formalitäten abzuklären | Das muss ich erst mit dem Chef abklären. | g=Arbeit | f=klärt ab – hat abgeklärt
Schwiegereltern | Nomen | parents-in-law | zu meinen Schwiegereltern | Am Sonntag besuchen wir die Schwiegereltern. | a=die | p=die Schwiegereltern (Pl.) | g=Familie
eine Runde drehen | Ausdruck | to go for a walk/spin | Ich drehe nur meine Runde. | Ich drehe noch eine Runde mit dem Hund. | l=expression | g=Freizeit
kreuz und quer | Ausdruck | all over the place | kreuz und quer durch Halle | Wir sind kreuz und quer durch die Stadt gefahren. | l=expression | g=Bewegung
Wochenmarkt | Nomen | weekly market | finden hier regelmäßig Wochenmärkte statt | Samstags gehe ich auf den Wochenmarkt. | a=der | p=die Wochenmärkte | g=Einkaufen
Denkmal | Nomen | monument | dieses Denkmal ist auch ein Wahrzeichen der Stadt | Vor dem Rathaus steht ein Denkmal. | a=das | p=die Denkmäler | g=Stadt
Wahrzeichen | Nomen | landmark, symbol | ein Wahrzeichen der Stadt | Das Brandenburger Tor ist das Wahrzeichen Berlins. | a=das | p=die Wahrzeichen | g=Stadt
bummeln | Verb | to stroll | durch die Stadt gebummelt | Am Samstag bummeln wir durch die Altstadt. | g=Freizeit | f=bummelt – ist gebummelt
Spargel | Nomen | asparagus | Ich habe Spargel und Erdbeeren aus der Region verkauft. | Im Mai gibt es frischen Spargel. | a=der | p=die Spargel | g=Essen
wetterbedingt | Adj. | weather-related | Wetterbedingt geht es noch. | Das Spiel fällt wetterbedingt aus. | l=extra | g=Wetter
Vorlesung | Nomen | lecture | hatte schon zwei oder drei Vorlesungen | Die Vorlesung beginnt um neun. | a=die | p=die Vorlesungen | g=Studium
Vorstellungsgespräch | Nomen | job interview | Ich hatte heute ein Vorstellungsgespräch | Morgen habe ich ein Vorstellungsgespräch. | a=das | p=die Vorstellungsgespräche | g=Arbeit
platt | Adj. | worn out (coll.) | Danach war ich ein bisschen platt. | Nach dem Umzug war ich total platt. | g=Gefühle
Weide | Nomen | willow | da stehen schöne Weidenbäume | Am Fluss stehen alte Weiden. | a=die | p=die Weiden | g=Natur
sich lohnen | Verb | to be worth it | lohnt es sich auf jeden Fall | Der Ausflug lohnt sich. | g=Bewertung | f=lohnt sich – hat sich gelohnt
""")
c.grammar_lib("futur1", ["Ich fahre jetzt nach Leipzig und werde mit einer Freundin Fahrrad fahren", "Ich gehe gleich zu einem Freund"],
 new=["Heute Abend gehe ich ins Kino.", "Morgen werde ich meine Oma besuchen.", "Am Wochenende fahre ich nach Prag."],
 note="For plans, German often uses the present tense with a time expression (gleich, heute Abend, morgen). 'werden + infinitive' sounds more formal or emphasises intention.", title_en="Was hast du heute noch vor?")
c.grammar_lib("relativ_tabelle", ["die Marktkirche, die hinter uns ist", "Die Saale ist der Fluss, der durch Halle fließt.", "Ich gehe gleich zu einem Freund, der mir die Haare schneidet"],
 new=["Halle ist eine Stadt, die viele Parks hat.", "Händel ist ein Komponist, den alle kennen.", "Das ist der Platz, auf dem der Markt stattfindet."], title_en="der Fluss, der …")
finish(c, title_de="Ein Tag in Halle", title_en="What are people in Halle up to?",
 hook="Lisa from the Easy German team shows Janusch her hometown Halle (Saale): the five towers, the Händel monument, the market – and people tell them about their plans for the day, from choir rehearsals to themed parties, and their favourite places in the city.",
 outcomes=[("Ich spreche über Pläne für den Tag.", "I talk about plans for the day."), ("Ich erzähle, was ich heute schon gemacht habe.", "I say what I've already done today."), ("Ich gebe Tipps für eine Stadt.", "I give tips for a city."), ("Ich beschreibe Sehenswürdigkeiten mit Relativsätzen.", "I describe sights with relative clauses.")],
 komm=["Pläne nennen", "berichten", "empfehlen"],
 intro="Janusch and Lisa, who grew up in Halle, ask people what they're doing today and what visitors should see.", speakers=[("Cari", "Easy German"), ("Janusch", "interviewer"), ("Lisa", "Easy German team, from Halle"), ("Passant/in", "passers-by")], fmt="City visit with street interviews.",
 before=["What are you doing later today?", "Do you know any cities in eastern Germany?", "What would you show a visitor in your city?"],
 viewing=[("What is the typical postcard view of Halle?", "The five towers", "The river", "The zoo", "fünf Türme"),
          ("How long does the train take to Leipzig?", "About half an hour", "Two hours", "Ten minutes", "halbe Stunde"),
          ("What is one woman going as to a theme party?", "Chili", "A cat", "A queen", "Chili"),
          ("Why does one woman learn English?", "So she doesn't get rusty", "For work", "For a trip", "einroste"),
          ("Who was born in Halle?", "Georg Friedrich Händel", "Goethe", "Bach", "Händel"),
          ("What is 'the main enemy' of the market seller?", "The weather", "The supermarket", "Prices", "Hauptfeind"),
          ("What does 'mensen' mean?", "To eat lunch in the university canteen", "To study", "To sleep", "Mensa"),
          ("Which place was recommended most?", "The Peißnitz island park", "The cathedral", "The station", "Peißnitzinsel")],
 tf=[("Lisa ist in Halle aufgewachsen.", True, "„Ich bin hier aufgewachsen …“", "Ich bin hier aufgewachsen"),
     ("Ein Mann geht ins Kino, weil er Horrorfilme liebt.", False, "„Nee, aber das ist so ein Gruppenevent …“", "Gruppenevent"),
     ("Ein älterer Mann will heute noch mehr Schritte laufen.", True, "„4500 Schritte reichen nicht.“", "4500 Schritte reichen nicht"),
     ("Janusch hatte vorher sehr hohe Erwartungen an Halle.", False, "„Ich hatte keine hohen Erwartungen …“", "keine hohen Erwartungen")],
 dialogues=[("Was hast du vor?", "Am Telefon. / On the phone.", """Lea: Was hast du heute noch vor?
Tom: Ich gehe gleich zum Training, und danach treffe ich mich mit Jan.
Lea: Und morgen?
Tom: Morgen fahre ich nach Leipzig. Kommst du mit?"""),
  ("Tipp für Touristen", "Auf dem Marktplatz. / On the market square.", """Tourist: Entschuldigung, was sollte ich mir in Halle unbedingt anschauen?
Hallenserin: Gehen Sie auf die Peißnitzinsel, das ist ein Park, der direkt an der Saale liegt.
Tourist: Und sonst?
Hallenserin: Das Händelhaus! Und probieren Sie unbedingt eine Hallorenkugel.""")],
 open_task="Stellen Sie Ihre Heimatstadt oder eine Stadt, die Sie gut kennen, vor. Was sollte man unbedingt sehen? Wo treffen sich die Leute? Was ist Ihr Lieblingsplatz?",
 model="Ich komme aus Graz, das ist die zweitgrößte Stadt Österreichs. Das Wahrzeichen der Stadt ist der Uhrturm, der auf dem Schlossberg steht. Von dort hat man einen tollen Blick über die roten Dächer der Altstadt. Die Leute treffen sich gern am Hauptplatz oder an der Mur, dem Fluss, der durch Graz fließt. Mein Lieblingsplatz ist ein kleines Café in einer ruhigen Ecke der Altstadt. Wer nach Graz kommt, sollte unbedingt Kürbiskernöl probieren!",
 mission="Recherchieren Sie eine deutsche Stadt, die Sie noch nicht kennen. Notieren Sie drei Sehenswürdigkeiten und eine regionale Spezialität.", starters=["Heute habe ich noch vor, …", "Ich gehe gleich …", "Man sollte unbedingt …", "Das Wahrzeichen der Stadt ist …", "Mein Lieblingsplatz ist …, weil …"],
 memo=["Was haben Sie heute noch vor?", "Was haben Sie heute schon gemacht?", "Was ist Ihr Lieblingsplatz in Ihrer Stadt?", "Was sollte man in Ihrer Stadt sehen?"],
 culture=("Halle an der Saale", "Halle (Saale) in Saxony-Anhalt has about 240,000 inhabitants and lies only about 35 km from Leipzig. It is the birthplace of the composer Georg Friedrich Händel (1685–1759), whose house is now a museum. Halle has one of the oldest universities in Germany (founded 1694) and is home to the oldest chocolate factory in Germany, which makes 'Hallorenkugeln'. The city's wealth came from salt – the 'Halloren' were the salt workers. In student slang, 'mensen' means 'to eat in the Mensa' (university canteen)."),
 pron="st", pron_items=[("die Stadt", "SCHTADT"), ("der Spargel", "SCHPAR-gel"), ("das Stadtmodell", "SCHTADT-mo-dell"), ("die Street-Art", "englisch: striit")])
