"""ep022 – We Asked People At The Train Station… Where Are You Going? | Easy German 539"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(22, "HFfDfQxgJKU", "We Asked People At The Train Station… Where Are You Going? | Easy German 539", 896, ads=[(352, 447, "wenn ihr mal auf Reisen seid … nordvpn … ein gutes Angebot")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo Leute! Wir stehen gerade hier am Hauptbahnhof in Berlin, und wir wollen heute mal rausfinden, wo die ganzen Menschen mit den Koffern eigentlich hinwollen. Ja, los geht's!"),
 (I, "Magst du Bahn fahren?"), (P(1), "Ja, schon. Nicht so doll, weil es da immer so voll ist."),
 (I, "Fahren Sie jetzt mit dem Zug irgendwohin, oder sind Sie gerade gekommen mit dem Zug?"), (P(2), "Ich bin gerade gekommen."), (I, "Und wie war die Fahrt?"), (P(2), "Nett."),
 (I, "Fährst du irgendwohin, oder bist du gerade gekommen?"), (P(3), "Ich bringe sie tatsächlich gerade zum Bahnhof. Sie fährt jetzt zurück nach Polen."),
 (I, "Wo geht's hin?"), (P(4), "Nach Köln."), (I, "Und was machst du in Köln?"), (P(4), "Ich studiere Kunst."),
 (P(5), "Zum Hotel gehen wir jetzt."), (I, "Aha, das heißt, ihr seid jetzt angekommen?"), (P(5), "Ja."), (I, "Woher seid ihr gekommen?"), (P(5), "Aus Freiburg."), (I, "Und was habt ihr vor in Berlin?"), (P(5), "Also so sightseeing und bisschen Shopping.", unc("ASR: 'also so zeen und bisschen Shopping'")), (I, "Und wie war die Fahrt?"), (P(5), "Wunderbar."),
 (P(6), "Also ich komme gerade aus Bochum."), (I, "Aus Bochum. Ja, das heißt, du hast eine längere Reise hinter dir?"), (P(6), "Ja, es geht. Waren drei Stunden.", unc("ASR: 'ja es geht voll sind 3 Stunden'")),
 (I, "Wo fahrt ihr hin?"), (P(7), "Frankfurt am Main."), (I, "Und was erwartet euch dort?"),
 (P(7), "Ich treffe mich mit meinen Freunden aus dem Studium, und wir werden heute Abend essen gehen dort. Und dann schlafe ich bei einem Bruder von meinem Freund, und morgen geht das dann wieder nach Hause, nach Bayern."),
 (I, "Seid ihr jetzt gerade mit dem Zug angekommen?"), (P(8), "Nein, wir fahren gleich mit dem Zug nach Hause."), (I, "Was ist euer Zuhause?"), (P(8), "Wir kommen aus Braunschweig."),
 (I, "Wie lange fährt man von hier nach Braunschweig?"), (P(8), "Lass mich raten: zweieinhalb Stunden? Ein bisschen weniger. Zwei Stunden.", unc("ASR: 'lass mich Ratten zweieinhalb Stunden nur ein bisschen weniger Z Stunden'")),
 (I, "Und fahrt ihr regelmäßig? Pendelt ihr?"), (P(8), "Nee."),
 (I, "Woher seid ihr gekommen?"), (P(9), "Rathaus Spandau."), (I, "Ah, aus Spandau. Dann seid ihr so ungefähr eine halbe Stunde gefahren?"), (P(9), "Oder 35 Minuten, genau. Ja, 35 Minuten."), (I, "Und mögt ihr Zug fahren?"), (P(9), "Ja, bisschen, bisschen, ja."),
 (P(10), "Also wir kommen aus Hannover gerade und haben uns gedacht: Wir sind eine Woche in dem schönen Berlin und schauen uns alles an.", unc("ASR: 'aus hanhof gerade' – probably Hannover")),
 (I, "Und kennt ihr Berlin schon, oder ist das euer erstes Mal?"), (P(10), "Nee, ich war schon zweimal hier. Sie hat hier kurzzeitig gewohnt."),
 (P(11), "Ja, zu Besuch bei Freunden. Aus Rheine, das ist bisschen weiter weg."), (I, "Und wie war die Fahrt?"), (P(11), "Anstrengend."), (I, "Warum?"), (P(11), "Acht Stunden."), (I, "Na, lange! Acht Stunden, ja."),
 (I, "Wie findest du das Zugfahren? Gemütlich?"), (P(12), "Ja, gemütlich. Bisschen dreckig."), (I, "Ein bisschen dreckig, ne? Aber langweilst du dich manchmal während der Zugfahrt, oder hast du immer was dabei?"), (P(12), "Ja, ich habe immer was dabei: meinen Papa."), (I, "Deinen Papa! Das hilft natürlich, ja."),
 (I, "Fährst du gerne mit der Bahn?"),
 (P(13), "Einigermaßen. Ich muss sagen, die Züge sind toll. Der ICE ist ein toller Zug. Wenn man auf die SNCF in Frankreich schaut: Ich muss sagen, die Züge sind sehr modern in Deutschland. Wenn es funktioniert, ist es toll. Wenn es nicht funktioniert, ist es nicht toll."),
 (P(14), "Ja, ich fahre sehr selten Bahn, und wenn ich fahre, dann fahre ich in Richtung Ruhrgebiet. Und die erste Strecke geht von Berlin nach Hannover, und da fährt der Zug in einem durch, und er rauscht dahin, und es ist wunderbar. Das liebe ich."),
 (I, "Magst du Zugfahren?"), (P(15), "Ja, geht. Also man kommt schon gut überallhin, so."), (I, "Wo fährst du hin, wenn du Zug fährst?"), (P(15), "Nach Polen auch."), (I, "Nach Polen auch? Und was findest du in Polen so schön?"), (P(15), "Sie."),
 (I, "Und magst du Bahnfahren, oder ist das langweilig und unangenehm?"),
 (P(16), "Ich find es eigentlich noch angenehm, aber je nachdem: mit Verspätungen und wenn der Zug voll ist, ist das nicht mehr so angenehm. Aber sonst ist es eigentlich eine gute Fahrt, eigentlich meistens."),
 (I, "Wie gefiel dir die Zugreise?"), (P(17), "Die Zugreise war eigentlich ganz angenehm. Wir sind im Flixtrain gefahren. Kann ich auch empfehlen, weil die Deutsche Bahn hat massiv Probleme gerade, die Personen irgendwie pünktlich an die Orte zu bringen. Aber ja, Flixtrain super."),
 (P(18), "Ich finde, im Gegensatz zum Auto ist man halt gebunden. Man muss immer genau die Taktung haben, und ein sehr großer Vorteil im Auto ist, dass man unabhängig fahren kann. Deswegen: Die Bahn ist praktisch, aber nicht unbedingt die einzige Alternative.", unc("ASR: 'deswegen bin ich von der Bahn äh es ist praktisch' – start of the sentence unclear")),
 (I, "Wie läuft es mit der Deutschen Bahn?"), (P(19), "Ja, so bei Direktzügen hat man meistens Glück, aber so, wenn man umsteigen muss, muss man meistens bangen.", unc("ASR: 'muss man meistens Bang'")),
 (I, "Bist du öfter sauer auf die Deutsche Bahn, oder denkst du, die Deutsche Bahn geht eigentlich?"),
 (P(20), "Nee, in meinem Fall geht es. Es ist meistens pünktlich. Wenn es nicht pünktlich ist, dann gibt's immer eine Alternative. Also für mich ist es ja gut bisher."),
 (I, "Und wie findest du die Deutsche Bahn?"), (P(21), "Eigentlich ganz in Ordnung, aber halt diese Verspätungen sind manchmal sehr nervig."),
 (I, "Was hast du in letzter Zeit für Erfahrungen gemacht?"), (P(22), "Ich habe eigentlich hauptsächlich positive Erfahrungen gemacht. Zu Verspätungen kann es immer mal kommen."),
 (I, "Wie stehen Sie dazu, dass sich so viele Leute über die Deutsche Bahn beschweren?"), (P(23), "Die sollen doch ein bisschen entspannen. Oder wenn man warten muss, na und?", unc("ASR: 'oder wenn man Stunden muss na und'")),
 (P(24), "Ja, kann man sagen. Ich warte auch nicht so gerne, weil es gibt ja dramatische Situationen: dass man einen Anschluss hat, dass man eine Urlaubsreise machen möchte, dass man ein Flugzeug erreichen muss. Und dann kann es schon richtig schmerzen, wenn man da nicht ankommt."),
 (I, "Und was war die längste Zugfahrt, die du je gemacht hast?"), (P(11), "Acht Stunden."), (I, "Von wo bis wohin?"), (P(11), "Von Freiburg nach Hamburg-Altona."),
 (I, "Und schon mal irgendwann übernachtet im Zug?"), (P(11), "Ne. Habe ich in Russland, aber."), (I, "Ah, in Russland! Bist du von Moskau nach Peking gefahren?"), (P(11), "Nein, von Murmansk nach Moskau oder St. Petersburg.", unc("ASR: 'von Moral nach Moskau' – the city is uncertain")),
 (I, "Was ist die längste Strecke, die Sie mit einem Zug gemacht haben?"), (P(14), "Oh, das war, als Teenager, da bin ich von Bochum bis nach Lissabon gefahren, und nach zwei Tagen schon wieder zurück nach Amsterdam."), (I, "Fantastisch!"),
 (P(9), "Ja, von Schönefeld aus nach Spandau ist widerlich. Das sind gute zwei Stunden. Dann mit dem Bus von Schönefeld nach Rudow und dann von Rudow mit der 7 durch nach Spandau. Kann ich niemandem empfehlen."),
 (P(15), "Boah, also da war mal Zugverspätung. Da sollte es nach Warschau gehen, und da habe ich zwölf Stunden gebraucht."), (I, "Ai, ai! Das war schon sehr lange."), (P(15), "Es war nicht so cool."),
 (P(25), "Die längste Strecke: Berlin–Lissabon, Berlin–Budapest."), (I, "Hallo! Das ist schon einiges. Berlin–Lissabon fährt man wahrscheinlich zwölf Stunden oder so?"),
 (P(25), "Eher zwei Tage. Also erst mal nach Paris, und dann von Paris im Nachtzug. Das ist ein bisschen länger."),
 (P(26), "Also meine längste Fahrt war von hier bis nach Italien."), (P(13), "Ich bin schon in Peru, glaube ich, vier Tage mit dem Zug gefahren. Also ich kenne mich aus in der Welt.", unc("ASR: 'also ich k mich aus in der Welt es nicht'")),
 (I, "Ja? Und hat das Spaß gemacht, oder war es anstrengend?"), (P(13), "Mit dem Orient-Express gefahren, war auch schön."), (I, "Der Orient-Express, das heißt von Paris bis nach Istanbul?"), (P(13), "Ja, genau. Und der fährt immer noch."),
 (I, "Ich will den auch fahren. Der fährt immer noch?"), (P(13), "Ja."), (I, "Wow."), (P(13), "Ungefähr 140 € die Strecke.", unc("Price as stated by the speaker; not verified")), (I, "Gar nicht so viel."),
 (I, "Was war deine längste Zugreise?"), (P(27), "Oh, mit einem Liegewagen nach Paris. Also von Unterhaching nach Paris. Das war über Nacht. Ich denke, um die zehn bis zwölf Stunden.", unc("ASR: 'vonunsteig nach Paris' – the starting town is uncertain")),
 (P(28), "Oh ja, Tatsache, eigentlich nur nach Spanien, weil ich reise gerne mit dem Zug. Lieber Zug und Bus. Ist besser als Flugzeug. Ich hasse Flugzeug."),
 (P(29), "Vielleicht, keine Ahnung, vielleicht so zehn Stunden, ca., plus minus. Vielleicht von Zürich nach Hamburg."),
 (I, "Und dann, was machst du im Zug? Wie unterhältst du dich im Zug? Das ist manchmal langweilig, Zug zu fahren."), (P(12), "Also ich spreche eigentlich mit meiner Mama oder mit meinem Papa immer über etwas."),
 (I, "Das ist ein Glücksfall, dass du einen interessanten Papa hast."), (P(30), "Opa! Ach, ich bin Opa."), (I, "Ja, das ist ja toll!"),
 (I, "Wie unterhältst du dich im Zug? Wie verbringst du die Zeit?"), (P(14), "Gerade hatte ich ein zweistündiges Gespräch mit jemandem, den ich noch nicht kannte, im Restaurant. Das mache ich sehr häufig."),
 (I, "Ist ja toll! Ich habe immer das Gefühl, dass die Leute eher verschlossen sind, eher so: Lass mich in Ruhe."),
 (P(14), "Deswegen sitze ich immer im Restaurant beim Bierchen, und dann geht's. Genau, beim Bierchen oder beim Kaffee oder was auch immer, und dann ist eigentlich immer ein Gespräch drin, meiner Erfahrung nach."), (I, "Das ist echt ein guter Tipp."),
 (P(31), "Ich schaue Filme, lese, und ja, so was."), (P(32), "Also ich bin gerne alleine im Zug und schau aus dem Fenster, und manchmal habe ich auch einen Laptop dabei oder ein Buch zum Lesen. Aber das Gefühl, dahinzurauschen, das reicht schon manchmal."),
 (I, "Wenn du jetzt Bahn fährst: Wie unterhältst du dich, und was machst du da?"), (P(33), "Entweder bin ich mit Madame, oder ich habe halt Musik in den Ohren, ja, so."),
 (P(34), "Früher wurde mir gesagt, dass man sich auch mal so spontan irgendwie unterhalten hat in der Bahn. Aber ich kenne so was gar nicht, dass man sich jetzt mit seinen Sitznachbarn irgendwie über Gott und die Welt unterhält. Ich kenne das nicht."),
 (P(35), "Das kenne ich auch nicht. Ich fahre oft mit der Bahn, aber die Leute wollen alleine gelassen werden."), (P(34), "Ja, genau, genau. So kenne ich das auch."),
 (P(35), "Deswegen Musik. Und wenn ich mal keine Kopfhörer dabeihab, dann ärgere ich mich immer, weil ich keine Unterhaltung hab, dann in dem Fall. Aber so soll's sein."),
 (I, "Und plant ihr vielleicht eine Strecke, so eine richtig lange Strecke mit dem Zug?"), (P(36), "Mit dem Zug leider noch nicht. Aber so eine Europareise kann man ja auch super machen mit dem Zug."),
 (P(37), "Das kann man. Und man kann super schön zu den Nordlichtern fahren, Finnland, Schweden. Das ist total schön im Zug. Da gibt es auch tolle Züge, Schlafzüge. Kann ich auch empfehlen."),
 (P(37), "Stehst du morgens auf, bist in deinem Bett, kannst die Gardinen zur Seite ziehen und siehst schon die Schneelandschaft draußen. Das ist unheimlich schön."),
 (I, "Habt ihr Träume oder Pläne, irgendwo so eine längere Strecke mit dem Zug zu fahren?"), (P(38), "Paris–Berlin, ja. Ein Traum. Und Moskau, Sibirien, aber jetzt nicht möglich."), (I, "Jetzt nicht möglich. Es gibt auch Moskau–Peking. Das wäre unglaublich."),
 (P(13), "Aber ich habe das gemacht."), (I, "Du hast das gemacht?"), (P(13), "Los Angeles, New Orleans, Memphis, Chicago, New York, mit dem Zug."),
 (P(39), "Oh, im August sind wir von New York, New Orleans, Memphis, Chicago, Montreal, New York mit dem Auto gefahren."), (I, "Ihr mit dem Auto, aber ihr habt das gemacht! Wie fantastisch!"),
 (I, "Und machst du so Pläne, mit dem Zug durch die USA oder durch …?"),
 (P(40), "Ja, sehr gerne. Ja, ja. Ich würde sehr gerne längere Zugreisen machen, auch mit Nachtzügen. Ich finde es eine sehr viel schönere Art zu reisen, eben weil man mit Menschen in Kontakt kommt, weil man sehr viel beobachten kann, sowohl in der Landschaft als auch im Sozialen."),
 (P(40), "Also das gibt's ja schon in Berlin, wenn man in Berlin die Ringbahn fährt. Ich habe lange an der Universität gearbeitet, und meine Studierenden mussten im ersten Semester beobachten und aufschreiben, was sie sehen in der S-Bahn: wie sich die Menschen ändern, wie die Verhältnisse sich ändern. Und das finde ich sehr interessant.", unc("ASR: 'mussten im halt erstes beobachten'")),
 (P(41), "Ja, das ist ein schönes Erlebnis. Also geplant im Moment nicht. Aber was ich vielleicht mal machen würde: zum Beispiel in Finnland, von Helsinki ins Lappland, genau, um diese Auroras zu sehen."), (I, "Genau, ja, das wäre noch eine Idee."),
 (H, "Janusch, hast du jetzt auch Lust bekommen, in einen Zug einzusteigen? Nicht nur jetzt, sondern generell?"), (J, "Und zwar: Ich freue mich sehr darauf, im Februar nach Warschau zu fahren."), (H, "Wir beide fahren zusammen nach Warschau."),
 (H, "Wo fahrt ihr denn als Nächstes hin? Schreibt uns doch mal einen Kommentar! Wo fahrt ihr als Nächstes hin, freut ihr euch darauf, und habt ihr vielleicht auch lustige Geschichten beim Bahnfahren erlebt? Wir freuen uns auf eure Antworten."),
 (H, "Und ihr könnt natürlich weiterüben, auch mit unserem Material als Mitglied von Easy German. easygerman.org/membership ist unser Link, und dann bekommt ihr zu diesem Video interaktive Übungen, Vokabeln und vieles mehr. Wir freuen uns auf euch! Tschüss, und danke, Janusch!"), (J, "Ciao!"),
]
for a in [(103, "woher seid ihr g Rus Spannung Rathaus Spandau", "Woher seid ihr gekommen? – Rathaus Spandau.", "ASR", "high"), (184, "SNCF", "SNCF", "French railway company", "high"), (200, "Ruhrgebiet", "Ruhrgebiet", "Kept", "high"),
          (246, "im flixrain Gefahren … flixin", "im Flixtrain gefahren … Flixtrain", "Name of a private rail operator", "high"), (465, "Moral nach Moskau", "Murmansk nach Moskau", "City uncertain (flagged)", "low"), (493, "ist wiederlich … nach Rudo", "ist widerlich … nach Rudow", "ASR; Berlin district Rudow", "high"),
          (540, "mit or und Express gefahren war auch sch or", "Mit dem Orient-Express gefahren, war auch schön.", "ASR", "medium"), (821, "ins labland … diese Auras", "ins Lappland … diese Auroras", "Northern lights", "high"), (861, "easygerman. /membership", "easygerman.org/membership", "URL", "high")]:
    c.log(*a)
V = c.vocab
V("Hauptbahnhof", "Nomen", "central station", "Wir stehen gerade hier am Hauptbahnhof in Berlin", "Wir treffen uns am Hauptbahnhof.", article="der", plural="die Hauptbahnhöfe", group="Bahn", note="Abbreviation: Hbf")
V("Koffer", "Nomen", "suitcase", "wo die ganzen Menschen mit den Koffern eigentlich hinwollen", "Mein Koffer ist zu schwer.", article="der", plural="die Koffer", group="Reisen")
V("irgendwohin", "Adv.", "somewhere (direction)", "Fahren Sie jetzt mit dem Zug irgendwohin", "Lass uns am Wochenende irgendwohin fahren!", group="Reisen", note="irgendwo = somewhere (location)")
V("ankommen", "Verb, trennbar", "to arrive", "das heißt, ihr seid jetzt angekommen?", "Der Zug kommt um 14 Uhr an.", group="Reisen", forms="kommt an – ist angekommen", note="die Ankunft")
V("etwas vorhaben", "Verb, trennbar", "to plan, to have in mind", "Und was habt ihr vor in Berlin?", "Hast du am Wochenende schon etwas vor?", group="Reisen", forms="hat vor – hat vorgehabt")
V("pendeln", "Verb", "to commute", "Und fahrt ihr regelmäßig? Pendelt ihr?", "Ich pendle jeden Tag von Potsdam nach Berlin.", group="Bahn", forms="pendelt – ist gependelt", note="der Pendler / die Pendlerin")
V("anstrengend", "Adj.", "exhausting, tiring", "Anstrengend.", "Die Reise war lang und anstrengend.", group="Reisen")
V("gemütlich", "Adj.", "comfortable, cosy", "Ja, gemütlich. Bisschen dreckig.", "Im Nachtzug war es gemütlicher als gedacht.", group="Reisen", note="Recycled from chapter 6")
V("Strecke", "Nomen", "route, distance, line", "die erste Strecke geht von Berlin nach Hannover", "Die Strecke Berlin–Hamburg ist sehr schnell.", article="die", plural="die Strecken", group="Bahn")
V("Verspätung", "Nomen", "delay", "mit Verspätungen und wenn der Zug voll ist", "Der ICE hat 20 Minuten Verspätung.", article="die", plural="die Verspätungen", group="Bahn", note="Recycled from chapter 13")
V("gebunden sein", "Ausdruck", "to be tied (to), not free", "im Gegensatz zum Auto ist man halt gebunden", "Mit Kindern ist man zeitlich gebunden.", level="expression", group="Reisen")
V("Taktung", "Nomen", "schedule, frequency (of trains)", "Man muss immer genau die Taktung haben", "Die S-Bahn fährt in einer Taktung von zehn Minuten.", article="die", plural="die Taktungen", level="extra", group="Bahn", note="der Takt")
V("umsteigen", "Verb, trennbar", "to change (trains)", "wenn man umsteigen muss", "In Hannover müssen Sie umsteigen.", group="Bahn", forms="steigt um – ist umgestiegen")
V("Anschluss", "Nomen", "connection (train)", "dass man einen Anschluss hat", "Ich habe meinen Anschluss verpasst.", article="der", plural="die Anschlüsse", group="Bahn")
V("übernachten", "Verb", "to stay overnight", "Und schon mal irgendwann übernachtet im Zug?", "Wir übernachten in einem kleinen Hotel.", group="Reisen", forms="übernachtet – hat übernachtet", note="Recycled from chapter 10")
V("widerlich", "Adj.", "disgusting, horrible", "Ja, von Schönefeld aus nach Spandau ist widerlich.", "Das Essen war widerlich.", level="extra", group="Gefühle")
V("Nachtzug", "Nomen", "night train", "und dann von Paris im Nachtzug", "Mit dem Nachtzug fahren wir nach Wien.", article="der", plural="die Nachtzüge", group="Bahn")
V("Liegewagen", "Nomen", "couchette car", "mit einem Liegewagen nach Paris", "Im Liegewagen gibt es sechs Betten pro Abteil.", article="der", plural="die Liegewagen", level="extra", group="Bahn", note="der Schlafwagen = sleeping car")
V("sich unterhalten", "Verb, refl.", "to talk, to chat; to entertain oneself", "Wie unterhältst du dich im Zug?", "Wir haben uns lange über Politik unterhalten.", group="Kommunikation", forms="unterhält sich – hat sich unterhalten", note="die Unterhaltung = conversation; entertainment")
V("verschlossen", "Adj.", "reserved, closed", "dass die Leute eher verschlossen sind", "Er ist ein sehr verschlossener Mensch.", group="Persönlichkeit")
V("Sitznachbar", "Nomen", "person sitting next to you", "mit seinen Sitznachbarn", "Mein Sitznachbar hat die ganze Fahrt geschlafen.", article="der", plural="die Sitznachbarn", group="Bahn")
V("über Gott und die Welt reden", "Redewendung", "to talk about anything and everything", "irgendwie über Gott und die Welt unterhält", "Wir haben stundenlang über Gott und die Welt geredet.", level="expression", group="Redewendungen")
V("Kopfhörer", "Nomen", "headphones", "wenn ich mal keine Kopfhörer dabeihab", "Ohne Kopfhörer fahre ich nicht Bahn.", article="der", plural="die Kopfhörer", group="Alltag")
V("Nordlichter", "Nomen (Pl.)", "northern lights", "zu den Nordlichtern fahren", "In Lappland kann man im Winter Nordlichter sehen.", article="die", plural="(Plural)", level="extra", group="Reisen")
V("unheimlich", "Adv./Adj.", "incredibly; eerie", "Das ist unheimlich schön.", "Der Wald war nachts unheimlich.", group="Gefühle", note="As intensifier: unheimlich schön = really beautiful")
V("beobachten", "Verb", "to observe, to watch", "weil man sehr viel beobachten kann", "Ich beobachte gern die Leute im Café.", group="Reisen", forms="beobachtet – hat beobachtet")
V("einsteigen", "Verb, trennbar", "to get on, to board", "in einen Zug einzusteigen", "Bitte einsteigen und Türen schließen!", group="Bahn", forms="steigt ein – ist eingestiegen", note="aussteigen = to get off")
V("Erfahrung", "Nomen", "experience", "Ich habe eigentlich hauptsächlich positive Erfahrungen gemacht.", "Ich habe gute Erfahrungen mit der Bahn gemacht.", article="die", plural="die Erfahrungen", group="Reisen", colloc="Erfahrungen machen")
c.grammar_new("wohin_wo", "Wohin? Wo? Woher? – nach, zu, in, aus, von", "Direction and place: wohin, wo, woher with nach, zu, in, aus, von",
 "For directions (wohin?) use nach + cities/countries without article (nach Köln, nach Polen, nach Hause), zu + people/places/buildings (zum Bahnhof, zum Hotel, zu Freunden) and in + Akk. for countries with an article and closed spaces (in die Schweiz, in einen Zug). For places (wo?) use in + Dat., bei + people, zu Hause. For origin (woher?) use aus (aus Freiburg, aus dem Studium) or von (von hier, von Paris nach …).",
 {"head": ["Frage", "Präposition", "Beispiele aus dem Video"], "rows": [["Wohin?", "nach (Stadt/Land), nach Hause", "nach Köln, nach Polen, nach Hause"], ["Wohin?", "zu + Dat. (Person/Gebäude)", "zum Bahnhof, zum Hotel"], ["Wohin?", "in + Akk.", "in einen Zug einsteigen, ins Lappland"], ["Wo?", "in + Dat., bei, zu Hause", "im Zug, im Restaurant, bei einem Bruder"], ["Woher?", "aus / von", "aus Freiburg, aus Bochum, von Paris"]]},
 ["Sie fährt jetzt zurück nach Polen.", "Zum Hotel gehen wir jetzt.", "Also ich komme gerade aus Bochum."],
 ["Ich fahre am Wochenende nach Hamburg.", "Wir gehen jetzt zum Bahnhof.", "Sie kommt aus der Schweiz und fährt in die Türkei."],
 "nach Hause = (going) home; zu Hause = (being) at home. And: in die Schweiz / in die Türkei (countries with article) – not *nach die Schweiz*.",
 [{"q": "Ich fahre ___ Köln.", "a": "nach"}, {"q": "Wir gehen jetzt ___ Hotel. (zu + dem)", "a": "zum"}, {"q": "Er kommt gerade ___ Bochum.", "a": "aus"}])
c.grammar_new("relativ_akk_dat", "Relativsätze: der, den, dem, die, denen", "Relative clauses in the accusative and dative",
 "The relative pronoun takes its gender and number from the noun it refers to, but its CASE from its role in the relative clause. Accusative masculine: den; dative: dem (m./n.), der (f.), denen (plural). The verb goes to the end of the relative clause.",
 {"head": ["", "maskulin", "feminin", "neutral", "Plural"], "rows": [["Nominativ", "der", "die", "das", "die"], ["Akkusativ", "den", "die", "das", "die"], ["Dativ", "dem", "der", "dem", "denen"]]},
 ["Und was war die längste Zugfahrt, die du je gemacht hast?", "Gerade hatte ich ein zweistündiges Gespräch mit jemandem, den ich noch nicht kannte, im Restaurant.", "Was ist die längste Strecke, die Sie mit einem Zug gemacht haben?"],
 ["Der Zug, den ich nehme, fährt um acht.", "Die Freunde, mit denen ich reise, kommen aus Bonn.", "Das ist der Mann, dem ich meinen Platz gegeben habe."],
 "Don't use the nominative by default: der Mann, den ich kenne (Akkusativ – I know him), not *der ich kenne*. Dative plural is denen, not *den*: die Leute, mit denen ich spreche.",
 [{"q": "Das ist der Zug, ___ ich jeden Tag nehme.", "a": "den"}, {"q": "Die Kollegen, mit ___ ich pendle, sind nett.", "a": "denen"}, {"q": "Die Reise, ___ wir gemacht haben, war toll.", "a": "die"}])
c.grammar_lib("superlativ", ["Und was war die längste Zugfahrt, die du je gemacht hast?", "Was ist die längste Strecke, die Sie mit einem Zug gemacht haben?", "Also meine längste Fahrt war von hier bis nach Italien."],
 new=["Das war die schönste Reise meines Lebens.", "Der ICE ist der schnellste Zug in Deutschland.", "Meine längste Fahrt dauerte zwei Tage."],
 note="New combination: superlative + relative clause with je (ever): die längste Fahrt, die du je gemacht hast = the longest trip you have ever taken.", title_en="Review: der/die/das längste …, die du je …")
t = c.t
c.write(
 title_de="Wohin geht die Reise?", title_en="Trains, travel and the Deutsche Bahn",
 hook="At Berlin's main station, Easy German asks travellers where they are going, how they feel about the Deutsche Bahn – and about their longest train journeys: Lisbon, Istanbul on the Orient Express, Peru, Lapland and a two-hour odyssey from Schönefeld to Spandau.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann über Reisen mit dem Zug sprechen.", "en": "I can talk about travelling by train."},
  {"de": "Ich kann sagen, wohin ich fahre und woher ich komme.", "en": "I can say where I am going and where I come from."},
  {"de": "Ich kann Relativsätze im Akkusativ und Dativ bilden.", "en": "I can form relative clauses in the accusative and dative."},
  {"de": "Ich kann Vor- und Nachteile von Bahn und Auto vergleichen.", "en": "I can compare the pros and cons of train and car."},
  {"de": "Ich kann von meiner längsten Reise erzählen.", "en": "I can tell about my longest journey."}],
 toc={"kommunikation": ["Reisepläne beschreiben", "über die Bahn sprechen", "Reiseerlebnisse erzählen"], "wortschatz": ["Bahn und Reisen", "Unterwegs", "Gefühle"], "grammatik": ["wohin / wo / woher: nach, zu, in, aus", "Relativsätze: den, dem, denen", "Superlativ + Relativsatz"], "aussprache": ["Ortsnamen: Braunschweig, Spandau, Rudow"], "landeskunde": "Die Deutsche Bahn und das Deutschlandticket", "film": "We Asked People At The Train Station… Where Are You Going?"},
 meet_episode={"intro": "At Berlin Hauptbahnhof, Easy German asks people with suitcases where they are travelling to or coming from, what they think about the Deutsche Bahn, what their longest train trip was, how they pass the time on the train and which train journey they dream of. At the end, Janusch and the host reveal their own next trip – to Warsaw.",
  "speakers": ["Janusch"], "format": "Street interviews at a busy station; short questions and answers, many place names.",
  "before_watch": ["Do you like travelling by train? Why (not)?", "What was your longest journey?", "What do you do on long train rides?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where was the video filmed?", "options": ["At Berlin Hauptbahnhof", "At an airport", "At a bus station"], "answer": 0},
   {"q": "What do several people criticise about the Deutsche Bahn?", "options": ["Delays", "Prices of food", "The colour of the trains"], "answer": 0},
   {"q": "Where are Janusch and the host going in February?", "options": ["To Warsaw", "To Paris", "To Lapland"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 4 study in Cologne?", "options": ["Art", "Medicine", "Law"], "answer": 0, "t": t("Ich studiere Kunst.")},
   {"q": "How long did Person 11's trip from Rheine take?", "options": ["Eight hours", "Two hours", "Twelve hours"], "answer": 0, "t": t("Acht Stunden.")},
   {"q": "Which train company does Person 17 recommend?", "options": ["Flixtrain", "SNCF", "ÖBB"], "answer": 0, "t": t("Flixtrain")},
   {"q": "How long did Person 15's trip to Warsaw once take because of a delay?", "options": ["Twelve hours", "Five hours", "Two days"], "answer": 0, "t": t("zwölf Stunden gebraucht")},
   {"q": "What did Person 40's students have to do on the S-Bahn?", "options": ["Observe and write down what they see", "Sell tickets", "Interview the driver"], "answer": 0, "t": t("beobachten und aufschreiben")}]}},
 vocab_map={"title": "Mit der Bahn unterwegs", "groups": [
   {"label": "Bahn", "items": ["der Hauptbahnhof", "die Strecke", "umsteigen", "der Anschluss", "die Verspätung", "der Nachtzug", "der Liegewagen", "einsteigen"]},
   {"label": "Reisen", "items": ["der Koffer", "irgendwohin", "ankommen", "etwas vorhaben", "pendeln", "übernachten", "die Erfahrung"]},
   {"label": "Im Zug", "items": ["sich unterhalten", "der Sitznachbar", "die Kopfhörer", "über Gott und die Welt reden", "beobachten"]},
   {"label": "Bewertungen", "items": ["anstrengend", "gemütlich", "widerlich", "verschlossen", "unheimlich schön", "gebunden sein"]}]},
 pronunciation={"focus": "Ortsnamen: Braunschweig, Spandau, Rudow", "explanation": "German place names follow normal pronunciation rules: au [aʊ̯] (Spandau, Braunschweig), ei [aɪ̯] (Braunschweig, Freiburg), eu [ɔʏ̯]. Some names have special spellings: in Rudow and Pankow the final -w is silent (RU-do, PAN-ko); in Coesfeld the oe is a long o.",
  "items": [{"de": "Braunschweig", "note": "BRAUN-schweig [aʊ̯] [aɪ̯]"}, {"de": "Spandau", "note": "SPAN-dau"}, {"de": "Rudow", "note": "RU-do (w silent)"}, {"de": "Freiburg", "note": "FREI-burg"}],
  "task": "Sagen Sie: „Ich fahre von Spandau über Rudow nach Braunschweig.“ / Say the sentence."},
 real_life=[{"title": "Am Fahrkartenautomaten", "context": "Eine Touristin fragt einen Mann am Bahnhof. / A tourist asks a man at the station.", "lines": [
   {"speaker": "Touristin", "text": "Entschuldigung, ich muss nach Potsdam. Wissen Sie, wo der Zug abfährt?"}, {"speaker": "Mann", "text": "Der Regionalzug fährt von Gleis 14. Sie müssen nicht umsteigen."},
   {"speaker": "Touristin", "text": "Und wie lange dauert die Fahrt?"}, {"speaker": "Mann", "text": "Ungefähr 25 Minuten. Aber Achtung: Heute hat er oft Verspätung."},
   {"speaker": "Touristin", "text": "Kein Problem, ich habe es nicht eilig. Vielen Dank!"}]},
  {"title": "Im Nachtzug", "context": "Zwei Fremde im Liegewagen nach Wien. / Two strangers in a couchette to Vienna.", "lines": [
   {"speaker": "Anja", "text": "Fahren Sie auch bis Wien?"}, {"speaker": "Herr Toth", "text": "Ja, und dann weiter nach Budapest. Das ist die längste Reise, die ich dieses Jahr mache."},
   {"speaker": "Anja", "text": "Toll! Ich fahre zu einer Freundin, die in Wien studiert."}, {"speaker": "Herr Toth", "text": "Dann wünsche ich Ihnen eine gute Nacht. Morgen früh sind wir da."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Bahnwörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["umsteigen", "to change trains"], ["der Anschluss", "connection"], ["pendeln", "to commute"], ["die Strecke", "route"], ["der Liegewagen", "couchette car"], ["einsteigen", "to board"], ["die Verspätung", "delay"], ["der Koffer", "suitcase"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wohin fahren sie?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wohin fährt die Freundin von Person 3?", "options": ["Zurück nach Polen", "Nach Köln", "Nach Bayern"], "answer": 0, "explain": "„Sie fährt jetzt zurück nach Polen.“", "t": t("zurück nach Polen")},
   {"q": "Was macht Person 7 in Frankfurt?", "options": ["Sie trifft Freunde aus dem Studium.", "Sie hat ein Vorstellungsgespräch.", "Sie besucht ihre Eltern."], "answer": 0, "explain": "„Ich treffe mich mit meinen Freunden aus dem Studium …“", "t": t("Freunden aus dem Studium")},
   {"q": "Was findet Person 13 an deutschen Zügen gut?", "options": ["Sie sind sehr modern.", "Sie sind billig.", "Sie sind immer pünktlich."], "answer": 0, "explain": "„… die Züge sind sehr modern in Deutschland.“", "t": t("sehr modern in Deutschland")},
   {"q": "Mit welchem berühmten Zug ist Person 13 gefahren?", "options": ["Mit dem Orient-Express", "Mit dem Glacier Express", "Mit der Transsibirischen Eisenbahn"], "answer": 0, "explain": "„Mit dem Orient-Express gefahren …“", "t": t("Orient-Express gefahren")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 8 pendelt regelmäßig nach Braunschweig.", "answer": False, "explain": "„Nee.“", "t": t("Pendelt ihr?")},
   {"q": "Person 18 findet das Auto flexibler als die Bahn.", "answer": True, "explain": "„… dass man unabhängig fahren kann.“", "t": t("unabhängig fahren kann")},
   {"q": "Person 14 spricht im Zug oft mit fremden Menschen.", "answer": True, "explain": "„… ein zweistündiges Gespräch mit jemandem, den ich noch nicht kannte … Das mache ich sehr häufig.“", "t": t("zweistündiges Gespräch")},
   {"q": "Person 35 unterhält sich gern mit Sitznachbarn.", "answer": False, "explain": "Die Leute wollen alleine gelassen werden – deswegen Musik.", "t": t("die Leute wollen alleine gelassen werden")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wohin? Wo? Woher?", "instruction_de": "Ergänzen Sie nach, zum, aus, im oder in.", "instruction_en": "Fill in nach, zum, aus, im or in.", "items": [
   {"q": "Wir fahren morgen ___ Hause.", "answers": ["nach"], "explain": "Richtung nach Hause."},
   {"q": "Ich bringe dich ___ Bahnhof.", "answers": ["zum"], "explain": "zu + dem Bahnhof."},
   {"q": "Sie kommt gerade ___ Freiburg.", "answers": ["aus"], "explain": "Herkunft: aus."},
   {"q": "___ Zug lese ich meistens.", "answers": ["Im"], "explain": "Ort (wo?): in + Dativ = im."},
   {"q": "Wir fahren im Sommer ___ die Schweiz.", "answers": ["in"], "explain": "Land mit Artikel: in die Schweiz."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Relativpronomen", "instruction_de": "Ergänzen Sie den, dem, die, das oder denen.", "instruction_en": "Fill in the relative pronoun.", "items": [
   {"q": "Das war die längste Fahrt, ___ ich je gemacht habe.", "answers": ["die"], "explain": "die Fahrt (f), Akkusativ → die."},
   {"q": "Ich sprach mit einem Mann, ___ ich nicht kannte.", "answers": ["den"], "explain": "maskulin, Akkusativ → den."},
   {"q": "Das sind die Freunde, mit ___ ich reise.", "answers": ["denen"], "explain": "Plural, mit + Dativ → denen."},
   {"q": "Der Zug, mit ___ wir gefahren sind, war voll.", "answers": ["dem"], "explain": "maskulin, mit + Dativ → dem."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie den Superlativ.", "instruction_en": "Fill in the superlative.", "items": [
   {"q": "Was war die ___ Reise, die du je gemacht hast? (lang)", "answers": ["längste"], "explain": "die längste."},
   {"q": "Der ICE ist der ___ Zug in Deutschland. (schnell)", "answers": ["schnellste"], "explain": "der schnellste."},
   {"q": "Am ___ fahre ich mit dem Nachtzug. (gern)", "answers": ["liebsten"], "explain": "gern → am liebsten."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["umsteigen.", "In Hannover", "wir", "müssen"], "answer": "In Hannover müssen wir umsteigen.", "alt": ["Wir müssen in Hannover umsteigen."]},
   {"words": ["vor", "Was", "ihr", "in Berlin?", "habt"], "answer": "Was habt ihr in Berlin vor?", "alt": []},
   {"words": ["den", "Das ist der Zug,", "ich", "nehme.", "jeden Tag"], "answer": "Das ist der Zug, den ich jeden Tag nehme.", "alt": []},
   {"words": ["über Gott und die Welt.", "Wir", "uns", "unterhalten"], "answer": "Wir unterhalten uns über Gott und die Welt.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Ausdrücke", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„Wenn man umsteigen muss, muss man meistens bangen.“", "options": ["Man hat Angst, den Anschluss zu verpassen.", "Man muss viel bezahlen.", "Man muss laufen."], "answer": 0, "explain": "bangen = Angst haben, sich Sorgen machen.", "t": t("muss man meistens bangen")},
   {"q": "„Der Zug fährt in einem durch.“", "options": ["Er fährt ohne Halt.", "Er fährt im Kreis.", "Er ist kaputt."], "answer": 0, "explain": "in einem durchfahren = ohne Pause fahren.", "t": t("in einem durch")},
   {"q": "„über Gott und die Welt reden“", "options": ["über alles Mögliche reden", "über Religion streiten", "beten"], "answer": 0, "explain": "= über viele verschiedene Themen sprechen.", "t": t("über Gott und die Welt")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine längste Reise", "instruction_de": "Schreiben Sie 80–100 Wörter über Ihre längste (oder schönste) Reise. Wohin? Wie lange? Was haben Sie unterwegs gemacht? Benutzen Sie Präpositionen für Richtung und Ort und einen Relativsatz.", "instruction_en": "Write 80–100 words about your longest journey.",
   "items": [{"q": "Von wo nach wo? Wie? Wie lange? Was war besonders?"}],
   "model": "Die längste Reise, die ich je gemacht habe, war von München nach Istanbul – mit dem Zug! Ich bin zuerst nach Wien gefahren und dort in einen Nachtzug nach Budapest umgestiegen. Insgesamt war ich drei Tage unterwegs. Im Zug habe ich viel gelesen und aus dem Fenster geschaut. In Rumänien hat mich eine ältere Frau angesprochen, mit der ich lange über Gott und die Welt geredet habe. Sie hat mir sogar ihr Essen angeboten. Die Reise war anstrengend, aber unheimlich schön. Nächstes Jahr möchte ich mit dem Nachtzug nach Lappland fahren, um die Nordlichter zu sehen."}],
 speaking_mission={"goal": "Machen Sie ein Bahnhofs-Interview: Fragen Sie eine Person nach ihrer Reise. / Do a station interview.",
  "prep": ["Bereiten Sie fünf Fragen vor (Wohin? Woher? Wie lange? Wie war die Fahrt? Längste Reise?).", "Antworten Sie auch selbst.", "Benutzen Sie mindestens einen Relativsatz."],
  "starters": ["Wo geht's hin?", "Woher kommst du gerade?", "Wie war die Fahrt?", "Was war die längste Reise, die du je gemacht hast?", "Was machst du im Zug?"],
  "checklist": ["I used nach / zu / aus / in correctly.", "I used one relative clause (den/dem/denen).", "I used one superlative.", "I gave my opinion about the train."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Präposition: Ich fahre ___ Hause.", "a": "nach"}, {"q": "Relativpronomen: der Mann, ___ ich kenne (Akk.)", "a": "den"}, {"q": "Was bedeutet „umsteigen“?", "a": "den Zug wechseln"},
   {"q": "Wohin fahren Janusch und die Moderatorin im Februar?", "a": "nach Warschau"}, {"q": "Was ist ein Nachtzug?", "a": "ein Zug, der nachts fährt (mit Betten)"}, {"q": "Dativ Plural Relativpronomen?", "a": "denen"}, {"q": "Superlativ von „lang“ (die … Reise)?", "a": "die längste"}],
  "can_do": ["I can talk about train travel and my travel plans.", "I can use nach, zu, in, aus, von correctly.", "I can form relative clauses in the accusative and dative.", "I can tell about my longest journey."]},
 sprachmemo={"prompts": ["Fahren Sie gern Zug? Warum (nicht)?", "Was war Ihre längste Reise?", "Was machen Sie im Zug, um sich zu unterhalten?", "Von welcher Zugreise träumen Sie?"]},
 culture_note={"title": "Die Deutsche Bahn", "text": "The Deutsche Bahn (DB) is Germany's main railway company. Its high-speed ICE trains connect big cities, regional trains (RE, RB) and the S-Bahn serve shorter routes, and private operators like Flixtrain offer cheaper long-distance tickets. Germans complain a lot about delays and missed connections – long-distance punctuality has often been well below 70 percent in recent years. Since 2023, the 'Deutschlandticket', a monthly subscription, lets you use all local and regional public transport in Germany (but not ICE/IC trains). Night trains have become popular again: the Austrian ÖBB Nightjet, for example, connects Berlin with Vienna, Paris and other cities."})
