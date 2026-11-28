"""ep171 – Is This Berlin's Most Alternative District? | Easy German 600"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(171, "JOJ2HhNkA_E", "Is This Berlin’s Most Alternative District? | Easy German 600", 842, ads=[(334, 405, "Membership plug"), (822, 842, "Outro")])
J, P = "Janusch", "Passant/in"
c.U = [
 (J, "Endlich haben wir ein bisschen schönes Wetter, und so haben wir Lust bekommen, Berlin neu zu entdecken. Und das erste Viertel, das wir neu entdecken, heißt Friedrichshain. Es ist ein berühmtes Viertel. Man sagt, es ist ein Künstlerviertel, und wir wollen von den Menschen hören, warum dieses Viertel so gut ist. Was kann man hier unternehmen? Was kann man hier erleben? Let's go!"),
 (J, "Lebst du in Friedrichshain?"), (P, "Ja."), (J, "Und wie lange schon?"), (P, "Seit anderthalb Jahren."), (J, "Und wie findest du Friedrichshain?"), (P, "Ich mag es sehr gerne durch die Vielfalt. Viele Möglichkeiten. Man kann gut essen gehen, gut feiern gehen."),
 (J, "Wie lange wohnst du schon in Friedrichshain?"), (P, "Quasi, seit ich geboren bin."), (J, "Toll! Eine Einheimische – das ist gar nicht so einfach zu finden hier. Und wie wohnt es sich in Friedrichshain?", unc("Partly unclear")),
 (P, "Es wird aktuell immer hipper, aber dementsprechend auch ein bisschen teurer. Aber sonst eigentlich ganz entspannt. Eine sehr gute Clubszene, Bars sind in Ordnung. Wir sind ja gerade in der Simon-Dach-Straße. Das war früher noch ein bisschen runtergekommen, das wird jetzt ein bisschen besser, und sonst eigentlich sehr weltoffen.", unc("Slang softened")),
 (J, "Wohnst du in Friedrichshain?"), (P, "Ja, in der Rigaer Straße."), (J, "Und deine Telefonnummer?"), (P, "Nein, nein, natürlich nicht!"), (J, "Und wohnst du schon lange in Friedrichshain?"), (P, "Seit dreieinhalb Jahren ungefähr."), (J, "Und wie gefällt's dir?"),
 (P, "Ganz gut. Ich habe sehr lange gebraucht, mit dem Kiez warm zu werden. Es ist sehr durchmischt, es ist sehr touristisch, und wie ihr wisst, alle Berliner hassen Touristen. Aber jetzt liebe ich ihn sehr, und paradoxerweise ziehe ich in zwei Monaten um, und ich bin jetzt schon traurig, weil ich glaube, ich werde ihn vermissen.", unc("Partly unclear")),
 (J, "Wie lebt es sich in Friedrichshain?"), (P, "Also, wenn die Sonne scheint: gut."), (P, "Na ja, für mich ist es ganz normal. Ich bin ja hier aufgewachsen, quasi. Normales Leben halt."),
 (P, "Oh, ich finde es sehr angenehm. Also ich bin ein Freund von Friedrichshain. Das ist sehr lebendig, sehr bunt. Gefällt mir sehr gut."),
 (J, "Wie findest du die Leute in Friedrichshain?"), (P, "Sehr cool. Sehr lockere Leute, sehr junge Leute, sehr viele internationale Leute auch."), (J, "Was gegen alte Leute?"), (P, "Nein, auf gar keinen Fall!"),
 (J, "Wie lange wohnst du schon in Friedrichshain?"), (P, "Seit einem Jahr."), (J, "Und wie gefällt es dir in Friedrichshain?"), (P, "Wunderschön. Friedrichshain ist mein Lieblingsbezirk. Ich wohne hier sehr gerne."),
 (J, "Wie lange wohnst du in Friedrichshain?"), (P, "Jetzt elf Jahre."), (J, "Man erzählt sich, dass Friedrichshain etwas Spezielles hat, dass Friedrichshain ein Künstlerviertel ist. Was ist dieses Spezielle an Friedrichshain?"),
 (P, "Also ich würde sagen, in Friedrichshain kannst du sein, wer du bist. Also wenn man sich hier umschaut: wie ich angezogen bin, wie Leute in den Cafés angezogen sind. Jeder hat so seinen Stil, und keiner fühlt sich schlecht oder besser deswegen, sondern jeder ist gleichwertig. Man kann sich ausleben."),
 (J, "Wohnen Sie in Friedrichshain?"), (P, "Nein, ich wohne in Hohenschönhausen. Ich fahre mit der Straßenbahn ca. eine Dreiviertelstunde."), (J, "Und was führt Sie in dieses Viertel?"),
 (P, "Der Wochenmarkt, der dort ist, und morgen auch der Flohmarkt, weil eben viele Leute dort sind, sagen wir mal internationale. Und das ist eben schön, auf sämtliche Leute dort zu treffen. Man kann sämtliches Essen dort probieren, und das ist eben eine sehr gemütliche Atmosphäre. Und das treibt mich hier eben immer wieder her."),
 (J, "Wie findet ihr Friedrichshain?"), (P, "Ganz cool."), (J, "Fühlt ihr euch hier schon zu Hause?"), (P, "Ja."), (J, "Und was ist speziell an Friedrichshain? Wie würdest du Friedrichshain beschreiben?"), (P, "Multikulti. Für Kunst, für Musik. Die Atmosphäre ist ganz gut. Die Menschen sind sympathisch, also offene Menschen."),
 (P, "Also ich glaube, in Friedrichshain sind einfach so viele Leute, die aus aller Welt herkommen und sich niederlassen, sei es mit Restaurants oder Shops oder so was, und da kommt einfach eine Menge Kultur zusammen. Und ich glaube, deswegen ist Friedrichshain so besonders, weil man hier so viel erleben kann und teilweise so viel Neues sehen kann."),
 (P, "Ich finde, Friedrichshain hat einen sehr offenen Vibe – vielleicht schon wieder so doof Englisch und nicht Deutsch. Es fühlt sich einfach an wie eine sehr offene Gesellschaft, gerade im Vergleich mit anderen Bezirken in Berlin. Kreuzberg ist auch ganz angenehm und schön, aber da sind die Leute mehr so geschlossen."),
 (J, "Warum ist Friedrichshain speziell?"), (P, "Friedrichshain ist speziell wegen der Mischung an Menschen hier. Früher waren ja vor allem Leute hier, die günstige Wohnungen gebraucht haben, also Studierende, und die haben jetzt eben die ganze Kreativität mitgebracht, und dadurch ist es immer populärer geworden, und dadurch ist die Mischung immer größer."),
 (J, "Hast du das auch mitbekommen, dass Friedrichshain so ein besonderes Viertel ist? Was gibt es hier?"), (P, "Wir sind hier meistens für die Bars und die Restaurants, und weil hier auch immer am Boxhagener Platz der Flohmarkt ist und alles. Also hier ist so unser Mittelpunkt, quasi."),
 (P, "Es ist immer viel los. Es gibt viele Parks, und man kann es ja sehen: Sobald die Sonne draußen ist, sind irgendwie Hunderte Grüppchen unterwegs, und das macht es irgendwie sehr entspannt, weil man merkt: Hier leben Leute."),
 (P, "Also wenn du jetzt zum Beispiel meine Mutter fragst, die sehr oft zu Besuch kommt aus Krefeld, dann findet sie hier die Leute am nettesten. Sie findet, dass in Friedrichshain im Vergleich zu anderen Stadtteilen die Menschen relativ heterogen sind, im Vergleich jetzt zu Mitte oder dem Prenzlauer Berg."),
 (P, "Also in Friedrichshain ist es besonders für mich, dass es ein bisschen mehr politisch ist, und es gibt so eine Kultur, die es nicht so in anderen Teilen von Berlin gibt. Prenzlauer Berg ist quasi apolitisch, mehr Yuppies. Und hier kann man Rockcafés finden und dann auch Familiencafés. Es ist eine Mischung, und ich fühle mich hier wohl.", unc("Learner German, lightly corrected")),
 (J, "Was macht Friedrichshain zu einem besonderen Viertel in Berlin? Man sagt, das ist hier ein Künstlerviertel."), (P, "Also ich mag's hier gar nicht, ich bin ehrlich. Ich arbeite nur hier, mehr auch nicht. Ich bin privat nie hier."),
 (J, "Wenn wir Friedrichshain besuchen wollen, was würdest du uns empfehlen?"), (P, "Oh, auf jeden Fall das RAW-Gelände."), (J, "Erzähl mal ein bisschen mehr, weil dort gibt es nicht nur den Flohmarkt, der so anders aussieht als der Flohmarkt im Mauerpark, sondern dort gibt es auch gute Konzerte, oder?"),
 (P, "Oh, sehr viele gute Konzerte. Da gehe ich sehr gerne hin. Ganz viele verschiedene Locations, sehr viel Alternatives und wirklich auch jede Musikrichtung, die man sich wünscht, also von Techno über Hardrock gibt's dort wirklich alles.", unc("Venue names omitted")),
 (J, "Wenn ich jetzt dieses Viertel besuche, was kann ich unternehmen? Was könnte man hier gut machen?"), (P, "Also Friedrichshain-Kreuzberg ist sehr bekannt für das Berghain. Das ist immer einen Besuch wert, auf jeden Fall."), (J, "Und das Berghain ist ein Club?"), (P, "Genau, ein Techno-Club. Das ist so der Spot, wo am meisten los ist, würde ich sagen."),
 (P, "Ansonsten hat Friedrichshain sehr viele unterschiedliche Ecken. Hier ist immer Markt am Sonntag. Hier kann man Plunder kaufen oder in einem von den ganzen tausend Restaurants sitzen. Also hier ist immer was los."),
 (P, "Also direkt in Friedrichshain, da gibt's den Volkspark Friedrichshain, der eigentlich sehr schön ist. Da ist am Ende auch ein Märchenbrunnen. Das ist eigentlich eher etwas für Kinder, aber der Park ist eigentlich auch sehr schön. Und wie gesagt, hier der Wochenmarkt. Und am RAW-Gelände ist sonntags auch immer Flohmarkt, der sehr interessant ist, auch mit verschiedenem Essen dort."),
 (P, "Ich finde den Wochenmarkt am Samstag sehr schön. Da wollten wir eigentlich auch hin, aber der ist heute nicht, denn heute ist Feiertag."), (J, "Wegen Frauentag, oder?"), (P, "Genau."), (J, "Herzlichen Glückwunsch!"), (P, "Danke schön! Eigentlich sind wir auch gerade demonstrieren – für Frauen."),
 (J, "Gibt es Kinos zum Beispiel?"), (P, "Ja, es gibt Kinos. Eins – ich weiß nicht, wie man das ausspricht: „Intimes“. Irgendwer hat mal gesagt „In Times“. Ich weiß es bis heute nicht. Ich sage immer irgendwas dazwischen, und dann sollen die Leute sich das aussuchen, was cooler klingt."),
 (P, "Vielleicht würde ich euch empfehlen, so ein bisschen Richtung Samariterviertel noch zu gehen, also Frankfurter Allee. Ich glaube, da könnt ihr auch sehr interessante Gespräche führen mit Leuten, die vielleicht schon sehr, sehr lange in Friedrichshain wohnen. Ich wohne nämlich zum Beispiel auch gar nicht in Friedrichshain, sondern gehe jetzt hier nur was essen."), (J, "Wo wohnst du?"),
 (P, "Ich wohne in Charlottenburg."), (J, "Und Charlottenburg ist mehr so eine Wohngegend, oder?"), (P, "Ja, und auch deutlich konservativer als Friedrichshain. Und ich wohne da jetzt auch nicht, weil ich das genauso empfinde, sondern einfach, weil ich eine Wohnung gesucht habe und es da eine Wohnung gab.", unc("Party names in a further remark omitted")),
 (J, "Was ist mit Clubs oder Konzerten? Welche Clubs und welche Konzertsäle gibt es?"), (P, "Ich mag eine kleine Tanzbar ganz gern. Da kommt man auch immer rein, weil das ist in Berlin ja auch manchmal so ein Ding, dass man nicht reinkommt.", unc("Venue names omitted")), (J, "Wem erzählst du das? Ich komme nirgendwo rein!"),
 (P, "Konzerte gibt es natürlich immer viele, auch in der großen Arena. Da war ich zum Beispiel am Montag auch beim Basketball. Kann ich auch sehr empfehlen.", unc("Venue name generalised")),
 (P, "Also was sehr zu empfehlen ist: im Sommer unten an der Spree. Da kann man Leuten beim Tangotanzen zuschauen, auf einem künstlichen Parkett, das dann aufgebaut wird, mit schöner Tangomusik. Das ist auch einen Besuch wert, auf jeden Fall."), (J, "Absolut. Und mitmachenswert. Also warum nicht?"),
 (J, "Okay, Leute, jetzt sind wir am Ende, und ich freue mich selber, dass ich diesen Platz hier endlich entdeckt habe. Und das ist tatsächlich typisch, dass Berlin so vielfältig ist, dass es manchmal gar nicht so einfach ist, diese Vielfältigkeit sofort zu entdecken. Und wir werden euch weiter dabei helfen. Ich freue mich auf die nächsten Episoden!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin-Friedrichshain. Passers-by are not named. Names of individual bars and venues are generalised, and remarks about voting results of specific parties are omitted (neutrality). The membership plug is omitted.", "high"),
          (9, "friedrichsheim / friedrichschein / friedrich hein", "Friedrichshain", "ASR (place name)", "high"), (50, "ein lock locks, ein lokaler", "Eine Einheimische", "ASR", "low"), (66, "sehr geile clubszene", "Eine sehr gute Clubszene", "Slang softened", "medium"),
          (101, "touri", "touristisch / Touristen", "Colloquial word replaced", "medium"), (207, "hohen schönhhausen lenberg", "Hohenschönhausen", "ASR", "medium"), (729, "(AfD / CDU remark)", "(omitted)", "Party-political remark omitted (neutrality)", "high"),
          (760, "das süß war gestern / die dachkammer", "eine kleine Tanzbar", "Bar names omitted", "high"), (775, "uber arena", "die große Arena", "Venue name generalised", "medium")]:
    c.log(*a)
vocab(c, """
entdecken | Verb | to discover | Berlin neu zu entdecken | Wir haben ein tolles Café entdeckt. | g=Reisen | f=entdeckt – hat entdeckt
Künstlerviertel | Nomen | artists' quarter | Man sagt, es ist ein Künstlerviertel | Montmartre ist ein Künstlerviertel. | a=das | p=die Künstlerviertel | g=Stadt
unternehmen | Verb | to do (activities) | Was kann man hier unternehmen? | Was unternehmen wir am Wochenende? | g=Freizeit | f=unternimmt – hat unternommen
Vielfalt | Nomen | diversity | Ich mag es sehr gerne durch die Vielfalt. | Die Vielfalt der Stadt ist toll. | a=die | p=(kein Plural) | g=Gesellschaft
dementsprechend | Adv. | accordingly | aber dementsprechend auch ein bisschen teurer | Es war kalt, und dementsprechend war es leer. | l=extra | g=Logik
weltoffen | Adj. | cosmopolitan, open-minded | und sonst eigentlich sehr weltoffen | Hamburg gilt als weltoffen. | g=Gesellschaft
Kiez | Nomen | neighbourhood (Berlin) | mit dem Kiez warm zu werden | Ich liebe meinen Kiez. | a=der | p=die Kieze | g=Stadt
warm werden mit | Ausdruck | to warm to | Ich habe sehr lange gebraucht, mit dem Kiez warm zu werden. | Mit ihm bin ich nie richtig warm geworden. | l=expression | g=Beziehungen
durchmischt | Adj. | mixed | Es ist sehr durchmischt | Das Viertel ist sozial durchmischt. | l=extra | g=Gesellschaft
paradoxerweise | Adv. | paradoxically | und paradoxerweise ziehe ich in zwei Monaten um | Paradoxerweise war es im Sommer kälter. | l=extra | g=Logik
lebendig | Adj. | lively | Das ist sehr lebendig, sehr bunt. | Die Altstadt ist sehr lebendig. | g=Stadt
gleichwertig | Adj. | of equal value | sondern jeder ist gleichwertig | Alle Menschen sind gleichwertig. | l=extra | g=Gesellschaft
sich ausleben | Verb, trennbar, reflexiv | to live life to the full, to express oneself | Man kann sich ausleben. | Hier können sich Kinder ausleben. | l=extra | g=Freizeit | f=lebt sich aus – hat sich ausgelebt
Wochenmarkt | Nomen | weekly market | Der Wochenmarkt, der dort ist | Samstags gehe ich auf den Wochenmarkt. | a=der | p=die Wochenmärkte | g=Einkaufen
Flohmarkt | Nomen | flea market | und morgen auch der Flohmarkt | Auf dem Flohmarkt habe ich eine Lampe gekauft. | a=der | p=die Flohmärkte | g=Einkaufen
sich niederlassen | Verb, trennbar, reflexiv | to settle | die aus aller Welt herkommen und sich niederlassen | Viele Künstler haben sich hier niedergelassen. | l=extra | g=Wohnen | f=lässt sich nieder – hat sich niedergelassen
Bezirk | Nomen | district | Friedrichshain ist mein Lieblingsbezirk. | Berlin hat zwölf Bezirke. | a=der | p=die Bezirke | g=Stadt
günstig | Adj. | cheap, affordable | die günstige Wohnungen gebraucht haben | Hier kann man günstig essen. | g=Geld
Mittelpunkt | Nomen | centre, focal point | Also hier ist so unser Mittelpunkt, quasi. | Die Familie ist der Mittelpunkt meines Lebens. | a=der | p=die Mittelpunkte | g=Orte
heterogen | Adj. | heterogeneous, diverse | die Menschen relativ heterogen sind | Die Gruppe ist sehr heterogen. | l=extra | g=Gesellschaft
sich wohlfühlen | Verb, trennbar, reflexiv | to feel comfortable | und ich fühle mich hier wohl | Fühlst du dich in Berlin wohl? | g=Gefühle | f=fühlt sich wohl – hat sich wohlgefühlt
einen Besuch wert | Ausdruck | worth a visit | Das ist immer einen Besuch wert | Das Museum ist einen Besuch wert. | l=expression | g=Reisen
Plunder | Nomen | junk, odds and ends | Hier kann man Plunder kaufen | Auf dem Dachboden liegt viel Plunder. | a=der | p=(kein Plural) | l=extra | g=Einkaufen
Märchenbrunnen | Nomen | fairy-tale fountain | Da ist am Ende auch ein Märchenbrunnen. | Der Märchenbrunnen ist über 100 Jahre alt. | a=der | p=die Märchenbrunnen | l=extra | g=Stadt
Wohngegend | Nomen | residential area | Und Charlottenburg ist mehr so eine Wohngegend, oder? | Das ist eine ruhige Wohngegend. | a=die | p=die Wohngegenden | g=Wohnen
""")
c.grammar_lib("komparativ_attributiv", ["deutlich konservativer als Friedrichshain", "Es wird aktuell immer hipper"],
 new=["Friedrichshain wird immer teurer.", "Kreuzberg ist ruhiger als Friedrichshain.", "Die Mischung wird immer größer."],
 note="immer + comparative = more and more (immer hipper, immer populärer, immer größer).", title_en="immer + comparative: immer hipper")
c.grammar_lib("passiv", ["das dann aufgebaut wird"],
 new=["Am Sonntag wird ein Flohmarkt aufgebaut.", "Hier wird viel getanzt.", "Das Viertel wird immer mehr besucht."],
 note="Process passive: werden + participle (aufgebaut, getanzt).", title_en="Passive in descriptions")
finish(c, title_de="Friedrichshain – Berlins alternativstes Viertel?", title_en="Is this Berlin's most alternative district?",
 hook="Flea markets, the RAW-Gelände, the Volkspark, tango by the Spree – Janusch explores Friedrichshain and asks locals and visitors what makes the district so special.",
 outcomes=[("Ich beschreibe ein Stadtviertel.", "I describe a neighbourhood."), ("Ich gebe Empfehlungen für Besucher.", "I give recommendations for visitors."), ("Ich vergleiche Bezirke.", "I compare districts."), ("Ich benutze „immer + Komparativ“.", "I use 'immer + comparative'.")],
 komm=["Orte beschreiben", "empfehlen", "vergleichen"],
 intro="With the first sunny days Janusch rediscovers Berlin, starting with Friedrichshain, known as an artists' quarter.", speakers=[("Janusch", "interviewer"), ("Passantinnen und Passanten", "Berlin-Friedrichshain")], fmt="Street interviews.",
 before=["Which district of your city do you like best?", "What makes a neighbourhood special?", "Do you like flea markets?"],
 viewing=[("Which district does Janusch explore?", "Friedrichshain", "Kreuzberg", "Charlottenburg", None), ("How do most people describe it?", "Diverse, open and lively", "Boring", "Very quiet", None),
          ("What is a disadvantage, according to one woman?", "It is getting more expensive", "There are no parks", "It's far away", None),
          ("How long has one man lived there?", "Since he was born", "One week", "20 years", "seit ich geboren bin"),
          ("Why is one woman sad?", "She is moving away soon", "Her café closed", "She lost her job", "ziehe ich in zwei Monaten um"),
          ("Why did Friedrichshain become popular?", "Students brought creativity", "A new airport", "A football team", "Studierende"),
          ("What does one woman recommend?", "The RAW-Gelände", "The zoo", "The TV tower", "RAW-Gelände"),
          ("Why is the market not open today?", "It's a public holiday (Women's Day)", "It's raining", "It's Monday", "Frauentag")],
 tf=[("Eine Frau wohnt in der Rigaer Straße.", True, "„Ja, in der Rigaer Straße.“", "Rigaer Straße"),
     ("Laut einer Frau sind die Leute in Kreuzberg offener.", False, "„… da sind die Leute mehr so geschlossen.“", "geschlossen"),
     ("Eine Frau mag Friedrichshain gar nicht und arbeitet nur dort.", True, "„Ich arbeite nur hier …“", "arbeite nur hier"),
     ("Charlottenburg ist laut einer Frau progressiver als Friedrichshain.", False, "„… deutlich konservativer …“", "konservativer")],
 dialogues=[("Wochenendtipps", "Unter Freunden. / Among friends.", """Kai: Ich habe Besuch aus München. Was kann man in Friedrichshain unternehmen?
Lea: Am Sonntag auf jeden Fall auf den Flohmarkt am RAW-Gelände!
Kai: Und wenn das Wetter schön ist?
Lea: Dann in den Volkspark – der ist einen Besuch wert."""),
  ("Neu im Kiez", "Im Café. / In a café.", """Nina: Wie lange wohnst du schon hier?
Ole: Erst seit drei Monaten. Ich werde langsam warm mit dem Kiez.
Nina: Und wie gefällt's dir?
Ole: Sehr gut! Es ist so bunt und lebendig – aber es wird immer teurer.""")],
 open_task="Beschreiben Sie Ihr Lieblingsviertel (in Ihrer Stadt oder einer anderen): Was ist besonders? Wer wohnt dort? Was kann man unternehmen? Was empfehlen Sie Besuchern?",
 model="Mein Lieblingsviertel ist die Neustadt in Dresden. Dort wohnen viele junge Leute und Studierende, und es gibt unzählige Cafés, Bars und kleine Läden. Die Atmosphäre ist sehr locker, und jeder kann sein, wer er ist. Allerdings wird das Viertel immer teurer. Besuchern empfehle ich die Kunsthofpassage und einen Spaziergang am Elbufer – das ist auf jeden Fall einen Besuch wert.",
 mission="Erstellen Sie einen kleinen Stadtteilführer: drei Tipps für Ihr Viertel (Essen, Kultur, Natur) mit je einem Satz Begründung.", starters=["Mein Lieblingsviertel ist …", "Was mir besonders gefällt, ist …", "Man kann dort …", "… ist einen Besuch wert.", "Es wird immer …"],
 memo=["Wie lange wohnen Sie schon in Ihrem Viertel?", "Was ist besonders an Ihrem Viertel?", "Was empfehlen Sie Besuchern?", "Wie verändert sich Ihr Viertel?"],
 culture=("Friedrichshain", "Friedrichshain was part of East Berlin. After reunification in 1990, many empty old buildings were occupied or rented cheaply by students and artists, which gave the district its alternative character. Today it is known for the East Side Gallery (the longest remaining section of the Berlin Wall, painted by artists), the RAW-Gelände (a former railway repair yard turned cultural venue), Boxhagener Platz with its markets and the Volkspark Friedrichshain, Berlin's oldest public park. Like many popular areas, it faces gentrification and rising rents."),
 pron="z", pron_items=[("der Kiez", "z = [ts]"), ("der Bezirk", "be-ZIRK"), ("der Märchenbrunnen", "MÄR-chen-brun-nen"), ("Friedrichshain", "FRIED-richs-hain")])
