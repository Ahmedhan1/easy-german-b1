"""ep106 – How Germans get around | Easy German 269"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(106, "zXYnnXnqtQE", "How Germans get around | Easy German 269", 596, ads=[(560, 581, "Membership exercises and subscribe plug")])
H, A, P = "Cari", "Alex", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Leute, willkommen zurück in Berlin! Wir haben heute einen besonderen Gast, nämlich unseren Zuschauer Alex aus den USA. Alex, wo kommst du her?"), (A, "Ich komme aus den USA."),
 (H, "Und wie bist du jetzt hierhergekommen, nach Berlin?"), (A, "Ich habe eine große Fahrradtour gemacht. Ich starte in München, und dann fahre ich nach Berlin.", unc("Learner German; ASR: 'ein großes fahrrad gemacht ich schaue in münchen'")),
 (H, "Und wie lange hat das gedauert?"), (A, "Zehn Tage, oder … ich habe vergessen."),
 (H, "Alex ist 650 Kilometer mit dem Fahrrad gefahren, von München nach Berlin. Und wo hast du übernachtet?"), (A, "Im Wald."),
 (H, "Gezeltet hat er dabei. Und das ist ganz schön krass, weil man muss wissen: Im Moment sind es in Berlin fünf Grad. Wir tragen schon Mützen und Handschuhe. Krasse Geschichte, Alex, danke schön!"),
 (H, "Und weil das so ein cooles Thema ist, haben wir gesagt: Heute fragen wir Menschen, wie sie sich in Deutschland fortbewegen. Fahren sie Fahrrad, fahren sie Bahn, fahren sie Bus, benutzen sie ein Auto? Das fragen wir jetzt die Menschen auf der Straße. Los geht's!"),
 (H, "Unser Thema ist Transportmittel. Wie kommst du zur Arbeit?"), (P(1), "Zur Arbeit hier mit dem Bus oder mit der Straßenbahn."), (H, "Also du benutzt fast immer öffentliche Verkehrsmittel?"), (P(1), "Ja."),
 (H, "Die Frage ist: Was ist dein Lieblingstransportmittel, und warum?"), (P(2), "Die Bahn. Das geht schnell, holpert nicht, man kann nicht abstürzen.", unc("Partly unclear")),
 (P(3), "Ich würde sagen, das Auto. Weil man, wenn man es hat, eigentlich überall hinkommt, und zu jeder Jahreszeit. Fahrrad ist zum Beispiel im Winter schwierig.", unc("Partly unclear")),
 (H, "Was für ein Fahrrad haben Sie?"), (P(4), "Ich habe es auf eBay Kleinanzeigen gekauft, also ich weiß überhaupt nicht, woher das kommt.", unc("Partly unclear")),
 (P(5), "Gute Frage. Ich glaube, die Tram."), (H, "Und warum die Tram?"), (P(5), "Weil sie mich schnell von A nach B bringt und ich kein Fahrrad besitze. Und die Tram ist trotzdem noch ein relativ grünes Fortbewegungsmittel.", unc("Partly unclear")),
 (P(6), "Also, mein Lieblingstransportmittel in der Stadt ist eigentlich zu Fuß laufen."), (H, "Zu Fuß?"), (P(6), "Genau. Am liebsten laufe ich einfach, außer wenn ich schnell irgendwohin muss. Dann nehme ich die Bahn.", unc("Partly unclear")),
 (H, "Die Frage ist: Was ist dein Lieblingstransportmittel?"), (P(7), "Ich würde sagen, die Berliner U-Bahn."), (H, "Und benutzt du ein Auto?"), (P(7), "Ich habe auch kein Auto."),
 (H, "Und denkst du, das Verkehrsnetz in Berlin ist gut?"), (P(7), "Ich finde es ziemlich gut. Aber manchmal gibt es einen Polizeieinsatz, und dann kommen natürlich Verspätungen. Aber sonst ist es im Allgemeinen sehr pünktlich und gut.", unc("Partly unclear")),
 (H, "Was ist das verrückteste Transportmittel, das du je benutzt hast?"),
 (P(8), "Und zwar: In meiner Jugend in Polen war das Fahren per Anhalter sehr populär. Es wurde sogar von offiziellen Stellen unterstützt, und so sind ganz viele junge Leute in den Ferien per Anhalter gefahren. Und ich habe dann eine Tour auch mitgemacht, mit einem Rucksack und mit einem Schlafsack, und es war fantastisch. Es war ein richtiges Abenteuer."),
 (P(8), "Weil in Deutschland ist das heutzutage einfach total ungewöhnlich, sich einfach an den Straßenrand zu stellen. Man fährt mit fremden Leuten, aber dann ist es vorher im Internet organisiert, als Mitfahrgelegenheit."),
 (P(9), "Ich bin zum ersten Mal nach Namibia gekommen, und als wir dann ohne Auto waren, auf den Dörfern, macht man das auch. Und für mich war das total ungewöhnlich, und am Anfang fand ich das total krass, dass wir per Anhalter fahren, mit fremden Leuten. Aber nach einer Zeit habe ich das so oft gemacht und so viele nette Erfahrungen gemacht mit Leuten. Ich bin hinten mit 20 Leuten auf einem Pick-up gefahren. Eine wunderschöne Erfahrung für mich.", unc("Partly unclear")),
 (P(10), "Und ich bin auch einmal per Anhalter in Deutschland gefahren, und der junge Mann, der uns mitgenommen hat, ist dann 240 Kilometer pro Stunde gefahren. Und ich dachte: Nicht gut, nicht gut. Das sind die negativen Seiten der deutschen Autobahn.", unc("Partly unclear")),
 (H, "Und wann benutzt ihr was?"), (P(11), "Zur Schule zurzeit noch ein Motorrad, weil ich 16 bin. Und wenn es jetzt kalt wird, dann wieder mit der Straßenbahn.", unc("Partly unclear")),
 (H, "Was für ein Fahrzeug haben Sie?"), (P(12), "Fahrrad. Ein Auto darf ich ja gar nicht. Kein eigenes. Ich benutze das von meiner Mama mit. Aber ich nutze das jetzt nicht so oft, nur wenn ich weitere Strecken habe.", unc("Partly unclear")),
 (P(13), "Jeden Tag zur Arbeit mit meinem Fahrrad."), (H, "Wo arbeiten Sie?"), (P(13), "An der Deutschen Oper."), (H, "Und wie weit ist der Weg?"), (P(13), "Ich brauche 35 Minuten."),
 (H, "Und fahren Sie auch im Winter mit dem Fahrrad?"), (P(13), "Ja, ja. Auch bei minus zehn Grad."),
 (H, "Oder hast du ein Fahrrad?"), (P(14), "Nein, es ist leider abgefackelt. Also kein Fahrrad mehr für mich."),
 (H, "Hast du ein Lieblingsverkehrsmittel?"), (P(15), "Mit der S-Bahn oder mit der Straßenbahn.", unc("ASR: 'eisbahn'")),
 (H, "Und wo kommst du ursprünglich her? Du sagst, aus Italien?"), (P(15), "Genau."), (H, "Wie ist in Italien der öffentliche Nahverkehr anders als in Deutschland?"),
 (P(15), "Na ja, da gibt es ganz kleine Dörfer, und die Busse kommen alle zwei Stunden oder jede Stunde."), (H, "Bei uns auf dem Dorf auch so."), (P(15), "Genau. Und hier ist das anders, also alles sehr schnell."),
 (P(16), "Also, ich fahre zur Arbeit mit dem Fahrrad und zum Sport mit dem Fahrrad. Wenn ich abends in der Bar arbeite, fahre ich mit dem Auto. Bei uns gibt's aber keine Bahn. Das muss man auch sagen: Wir haben keine Bahnen, und die Busse fahren nachts nicht. Also gibt es nur Auto oder Fahrrad oder Füße.", unc("Partly unclear")),
 (H, "Und ist Fahrradfahren dein Hobby?"), (P(16), "Ja, das ist mein Hobby. Also ich fahre sogar Downhill."), (H, "Fährst du auch lange Touren?"), (P(16), "Manchmal. Aber wirklich eher abwärts orientiert.", unc("Partly unclear")),
 (H, "Er kommt aus den USA und ist gerade von München nach Berlin gefahren. Würdest du das auch machen?"), (P(16), "Ich kann es probieren, aber dann mit dem Rennrad.", unc("Partly unclear")),
 (H, "Und wie ist das außerhalb von einer Stadt? Wie bewegt man sich? Zum Beispiel, wenn Sie jetzt von Berlin nach Hamburg fahren würden, was würden Sie dann nutzen?"),
 (P(17), "Da bin ich mit einem Flixbus gefahren, oder mit dem Zug auch schon mal, oder mit BlaBlaCar. Genau, es gibt verschiedene Möglichkeiten.", unc("ASR: 'blah blah kam'")),
 (P(18), "Wenn ich jetzt nach München muss, zum Studieren, fahre ich oft mit einer Mitfahrgelegenheit."), (H, "Was ist eine Mitfahrgelegenheit?"),
 (P(18), "Da gibt es einen Fahrer, der sich auf einer Webseite registriert, und da können dann andere Leute mitfahren, die sich auch auf dieser Webseite registriert haben. Und man kann sich dann auch untereinander bewerten. Und genau, dann kann man sozusagen andere mitnehmen und ein Auto teilen, um ans selbe Ziel zu kommen.", unc("Question added from context")),
 (H, "Das war unser Video für diese Woche. Danke, Alex, dass du uns besucht hast!"), (A, "Ja, bitte schön."),
 (H, "Und wenn ihr auch mal eine Fahrradtour durch Deutschland machen möchtet, schreibt uns. Wir können euch mit Alex in Kontakt bringen, und er kann euch auf jeden Fall beraten."),
 (H, "Wir gehen jetzt rein, denn es ist sehr, sehr, sehr kalt geworden. Tschüss und bis nächste Woche!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews plus a guest (Alex, a learner who appears on camera). Captions partly garbled; unclear passages reconstructed only where the meaning is clear, otherwise omitted.", "medium"),
          (0, "unsere zuschauer alex … wer hier gerade einkommen", "unseren Zuschauer Alex", "ASR", "medium"), (17, "ein großes fahrrad gemacht ich schaue in münchen", "eine große Fahrradtour gemacht. Ich starte in München", "Learner German; ASR", "low"),
          (47, "alessia dankeschön bringen", "Alex, danke schön", "ASR", "medium"), (55, "das fangen wir jetzt", "Das fragen wir jetzt", "ASR", "high"),
          (80, "jeden tag her benutzte auf dem fahrrad ja ich hab kein vater … eine rolle", "(omitted)", "Unclear", "low"), (123, "otto", "das Auto", "ASR", "medium"),
          (129, "fahrrad ist was war ein fahrer haben", "Was für ein Fahrrad haben Sie?", "ASR", "low"), (137, "eigenen charakter", "(omitted)", "Unclear", "low"),
          (145, "die trauben ist", "die Tram", "ASR", "medium"), (170, "davon ab sb … monstern eigentlich nämlich die die bahn", "außer wenn ich schnell irgendwohin muss. Dann nehme ich die Bahn.", "ASR", "low"),
          (187, "die berlin über", "(omitted)", "Repetition", "medium"), (196, "aber lässt polizeieinsatz gehen wir heute", "Aber manchmal gibt es einen Polizeieinsatz", "ASR", "low"),
          (220, "per anhalter gefallen", "per Anhalter gefahren", "ASR", "high"), (236, "das total teil weil", "(omitted)", "Unclear", "low"),
          (306, "zog wieder … schon ist er nicht auch rolle nun da haben sie einfach ein nein warum einfach einfacher mit plattem reifen", "(omitted)", "Unclear", "low"),
          (322, "was für ein fahrer", "Was für ein Fahrzeug", "ASR", "low"), (340, "die jeweilige autor ich nutze ist auch in meine mama ereignet", "(omitted)", "Unclear", "low"),
          (357, "nach ersatz um", "(omitted)", "Unclear", "low"), (370, "mit dem verraten", "mit dem Fahrrad", "ASR", "medium"), (377, "und haben sie einfach ob es nicht ein", "(omitted)", "Unclear", "low"),
          (393, "lieblings transport & verkehr mit dem", "Lieblingsverkehrsmittel", "ASR", "low"), (402, "wusste also keine u-bahn und so hängen", "(omitted)", "Unclear", "low"),
          (444, "die busse höheren umsätze aus", "die Busse fahren nachts nicht", "ASR; low confidence", "low"), (474, "fahrers ist das auch machen", "Würdest du das auch machen?", "ASR", "low"),
          (503, "das nicht die option also ich hoffe dass es klappt lag also etwas total autos mehr wird finde ich ganz kurz", "(omitted)", "Unclear", "low"), (519, "mit plakat", "(omitted)", "Unclear", "low"),
          (543, "danke für ausgleich und eines tages wieder mal kennen zusammen und ein großer faktor das wäre auch mein traum", "(omitted)", "Unclear", "low")]:
    c.log(*a)
V = c.vocab
V("Fahrradtour", "Nomen", "bike tour", "Ich habe eine große Fahrradtour gemacht.", "Wir machen eine Fahrradtour an der Elbe.", article="die", plural="die Fahrradtouren", group="Fahrrad")
V("übernachten", "Verb", "to stay the night", "Und wo hast du übernachtet?", "Wir übernachten in einer Jugendherberge.", group="Reisen", forms="übernachtet – hat übernachtet")
V("zelten", "Verb", "to camp (in a tent)", "Gezeltet hat er dabei.", "Im Sommer zelten wir am See.", group="Reisen", forms="zeltet – hat gezeltet", note="das Zelt")
V("sich fortbewegen", "Verb, trennbar", "to get around, to move", "wie sie sich in Deutschland fortbewegen", "In der Stadt bewege ich mich mit dem Rad fort.", group="Verkehr", forms="bewegt sich fort – hat sich fortbewegt", note="das Fortbewegungsmittel")
V("Transportmittel", "Nomen", "means of transport", "Unser Thema ist Transportmittel.", "Das Fahrrad ist mein liebstes Transportmittel.", article="das", plural="die Transportmittel", group="Verkehr", note="also: das Verkehrsmittel")
V("öffentliche Verkehrsmittel", "Ausdruck", "public transport", "Also du benutzt fast immer öffentliche Verkehrsmittel?", "In Berlin fahre ich nur mit öffentlichen Verkehrsmitteln.", level="expression", group="Verkehr", note="die Öffis (ugs.)")
V("Straßenbahn", "Nomen", "tram", "mit dem Bus oder mit der Straßenbahn", "Die Straßenbahn kommt alle zehn Minuten.", article="die", plural="die Straßenbahnen", group="Verkehr", note="also: die Tram")
V("holpern", "Verb", "to jolt, to bump", "Das geht schnell, holpert nicht", "Der Bus holpert über die Straße.", level="extra", group="Verkehr", forms="holpert – hat/ist geholpert")
V("abstürzen", "Verb, trennbar", "to crash (fall)", "man kann nicht abstürzen", "Das Flugzeug ist abgestürzt.", group="Verkehr", forms="stürzt ab – ist abgestürzt")
V("Jahreszeit", "Nomen", "season", "und zu jeder Jahreszeit", "Meine liebste Jahreszeit ist der Herbst.", article="die", plural="die Jahreszeiten", group="Zeit")
V("besitzen", "Verb", "to own", "und ich kein Fahrrad besitze", "Wir besitzen kein Auto.", group="Besitz", forms="besitzt – besaß – hat besessen")
V("zu Fuß", "Ausdruck", "on foot", "ist eigentlich zu Fuß laufen", "Ich gehe zu Fuß zur Arbeit.", level="expression", group="Verkehr")
V("Verkehrsnetz", "Nomen", "transport network", "das Verkehrsnetz in Berlin ist gut", "Das Verkehrsnetz in Wien ist sehr dicht.", article="das", plural="die Verkehrsnetze", group="Verkehr")
V("Verspätung", "Nomen", "delay", "und dann kommen natürlich Verspätungen", "Der Zug hat 20 Minuten Verspätung.", article="die", plural="die Verspätungen", group="Verkehr", note="sich verspäten")
V("per Anhalter fahren", "Ausdruck", "to hitchhike", "In meiner Jugend in Polen war das Fahren per Anhalter sehr populär.", "Früher sind viele Studenten per Anhalter gefahren.", level="expression", group="Reisen", note="trampen (ugs.)")
V("Abenteuer", "Nomen", "adventure", "Es war ein richtiges Abenteuer.", "Die Reise war ein großes Abenteuer.", article="das", plural="die Abenteuer", group="Reisen")
V("Straßenrand", "Nomen", "roadside", "sich einfach an den Straßenrand zu stellen", "Das Auto parkt am Straßenrand.", article="der", plural="die Straßenränder", group="Verkehr")
V("Mitfahrgelegenheit", "Nomen", "ride share, lift", "fahre ich oft mit einer Mitfahrgelegenheit", "Ich suche eine Mitfahrgelegenheit nach Hamburg.", article="die", plural="die Mitfahrgelegenheiten", group="Reisen")
V("jemanden mitnehmen", "Verb, trennbar", "to give someone a lift", "der junge Mann, der uns mitgenommen hat", "Kannst du mich zum Bahnhof mitnehmen?", group="Verkehr", forms="nimmt mit – hat mitgenommen")
V("Strecke", "Nomen", "distance, route", "nur wenn ich weitere Strecken habe", "Die Strecke ist 650 Kilometer lang.", article="die", plural="die Strecken", group="Verkehr")
V("abfackeln", "Verb, trennbar, ugs.", "to burn down, to set fire to", "Nein, es ist leider abgefackelt.", "Jemand hat das Auto abgefackelt.", level="extra", group="Kriminalität", forms="fackelt ab – hat abgefackelt")
V("ursprünglich", "Adv.", "originally", "Und wo kommst du ursprünglich her?", "Ursprünglich komme ich aus Italien.", group="Herkunft")
V("Nahverkehr", "Nomen", "local (public) transport", "Wie ist in Italien der öffentliche Nahverkehr anders als in Deutschland?", "Der Nahverkehr auf dem Land ist schlecht.", article="der", plural="(kein Plural)", group="Verkehr", note="Gegenteil: der Fernverkehr")
V("Rennrad", "Nomen", "racing bike, road bike", "aber dann mit dem Rennrad", "Mit dem Rennrad fährt sie 100 Kilometer.", article="das", plural="die Rennräder", group="Fahrrad")
V("sich registrieren", "Verb", "to register", "der sich auf einer Webseite registriert", "Registrieren Sie sich bitte online.", group="Internet", forms="registriert sich – hat sich registriert")
V("bewerten", "Verb", "to rate, to review", "Und man kann sich dann auch untereinander bewerten.", "Ich bewerte den Fahrer mit fünf Sternen.", group="Internet", forms="bewertet – hat bewertet", note="die Bewertung")
V("teilen", "Verb", "to share", "und ein Auto teilen, um ans selbe Ziel zu kommen", "Wir teilen uns eine Wohnung.", group="Besitz", forms="teilt – hat geteilt", note="das Carsharing")
V("beraten", "Verb", "to advise", "und er kann euch auf jeden Fall beraten", "Die Verkäuferin hat mich gut beraten.", group="Kommunikation", forms="berät – beriet – hat beraten")
c.grammar_lib("wohin_wo", ["Und wie bist du jetzt hierhergekommen, nach Berlin?", "Wie kommst du zur Arbeit?", "Wenn ich jetzt nach München muss, zum Studieren"],
 new=["Ich fahre mit dem Bus zur Arbeit.", "Wir fahren nach Hamburg.", "Ich gehe zu Fuß in die Stadt."],
 note="Means of transport: mit + dative (mit dem Bus, mit der Bahn), but zu Fuß. Destinations: nach (cities, countries), zu (people, places), in (+ Akk.).", title_en="Getting around: mit dem Bus, nach Berlin, zur Arbeit")
c.grammar_lib("um_zu", ["und ein Auto teilen, um ans selbe Ziel zu kommen"],
 new=["Ich fahre Rad, um fit zu bleiben.", "Er nimmt die Bahn, um Geld zu sparen.", "Wir stehen früh auf, um den Zug zu erreichen."],
 note="um … zu + infinitive expresses a purpose when the subject is the same.", title_en="Purpose: um … zu")
c.grammar_lib("superlativ", ["Was ist das verrückteste Transportmittel, das du je benutzt hast?", "Am liebsten laufe ich einfach"],
 new=["Das schnellste Verkehrsmittel ist das Flugzeug.", "Am liebsten fahre ich Rad.", "Das war die schönste Reise meines Lebens."],
 note="Attributive: der/die/das -ste (das verrückteste Transportmittel). Adverb: am -sten (am liebsten).", title_en="Superlative: das verrückteste, am liebsten")
t = c.t
c.write(
 title_de="Wie bewegen sich Deutsche fort?", title_en="How Germans get around",
 hook="A viewer from the USA cycled 650 kilometres from Munich to Berlin and slept in the forest. That inspired today's question: how do people get around? Tram, U-Bahn, bike at minus ten degrees, hitchhiking in Poland and Namibia – and ride sharing to Munich.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann über Verkehrsmittel sprechen.", "en": "I can talk about means of transport."},
  {"de": "Ich kann Vor- und Nachteile von Verkehrsmitteln nennen.", "en": "I can name pros and cons of transport."},
  {"de": "Ich verwende mit, nach, zu richtig.", "en": "I use mit, nach and zu correctly."},
  {"de": "Ich drücke einen Zweck mit um … zu aus.", "en": "I express purpose with um … zu."}],
 toc={"kommunikation": ["den Arbeitsweg beschreiben", "Verkehrsmittel vergleichen", "von einer Reise erzählen"], "wortschatz": ["Verkehr", "Reisen", "Fahrrad"], "grammatik": ["mit dem Bus, nach Berlin", "um … zu", "Superlativ"], "aussprache": ["ü und u: Straßenbahn, übernachten"], "landeskunde": "Mitfahrgelegenheit, Fernbus und Deutschlandticket", "film": "How Germans get around"},
 meet_episode={"intro": "Cari welcomes Alex, a viewer from the USA who cycled from Munich to Berlin. Then she asks Berliners how they get around.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Alex", "role": "guest"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Guest and street interviews.",
  "before_watch": ["How do you get to work or school?", "What is your favourite means of transport?", "Have you ever hitchhiked?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "How did Alex get to Berlin?", "options": ["By bike from Munich", "By train", "By plane"], "answer": 0},
   {"q": "What is the weather like?", "options": ["Cold – about five degrees", "Hot", "Rainy and warm"], "answer": 0},
   {"q": "Which transport is mentioned most?", "options": ["Bike and public transport", "Horse", "Boat"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where did Alex sleep?", "options": ["In the forest", "In hotels", "With friends"], "answer": 0, "t": t("Im Wald")},
   {"q": "Why does one man prefer the car?", "options": ["You can go everywhere in every season", "It's cheap", "It's green"], "answer": 0, "t": t("zu jeder Jahreszeit")},
   {"q": "Where was hitchhiking supported by official bodies?", "options": ["In Poland", "In Germany", "In Italy"], "answer": 0, "t": t("in Polen")},
   {"q": "How fast did the driver go on the Autobahn?", "options": ["240 km/h", "120 km/h", "180 km/h"], "answer": 0, "t": t("240 Kilometer")},
   {"q": "How long is the cyclist's ride to the Deutsche Oper?", "options": ["35 minutes", "10 minutes", "an hour"], "answer": 0, "t": t("35 Minuten")}]}},
 vocab_map={"title": "Unterwegs", "groups": [
   {"label": "Verkehrsmittel", "items": ["das Transportmittel", "öffentliche Verkehrsmittel", "die Straßenbahn", "das Rennrad", "die Fahrradtour", "zu Fuß", "die Mitfahrgelegenheit"]},
   {"label": "Verkehr", "items": ["sich fortbewegen", "das Verkehrsnetz", "der Nahverkehr", "die Verspätung", "die Strecke", "der Straßenrand", "holpern", "abstürzen", "jemanden mitnehmen"]},
   {"label": "Reisen", "items": ["übernachten", "zelten", "per Anhalter fahren", "das Abenteuer", "die Jahreszeit", "ursprünglich"]},
   {"label": "Sonstiges", "items": ["besitzen", "teilen", "abfackeln", "sich registrieren", "bewerten", "beraten"]}]},
 pronunciation={"focus": "ü und u: Straßenbahn, übernachten", "explanation": "ü is an i with rounded lips: say 'i' and round your lips without moving your tongue. Long ü [yː] in 'über', 'Bühne'; short ü [ʏ] in 'München', 'Rückfahrt'. Compare u [uː] in 'Zug', 'Fuß' – the tongue is at the back.",
  "items": [{"de": "übernachten", "note": "long ü"}, {"de": "München", "note": "short ü"}, {"de": "zu Fuß", "note": "long u"}, {"de": "Rückfahrt – Ruckeln", "note": "ü vs. u"}],
  "task": "Sagen Sie laut: „Ich fahre über München zurück und übernachte im Zelt.“"},
 real_life=[{"title": "Eine Mitfahrgelegenheit buchen", "context": "Am Telefon mit dem Fahrer. / Calling the driver.", "lines": [
   {"speaker": "Sie", "text": "Hallo, ich habe Ihr Angebot gesehen. Fahren Sie am Freitag nach Hamburg?"}, {"speaker": "Fahrer", "text": "Ja, um neun Uhr ab Berlin Südkreuz. Ein Platz ist noch frei."},
   {"speaker": "Sie", "text": "Super. Was kostet die Fahrt?"}, {"speaker": "Fahrer", "text": "15 Euro. Haben Sie viel Gepäck?"},
   {"speaker": "Sie", "text": "Nur einen Rucksack. Können Sie mich am Bahnhof mitnehmen?"}, {"speaker": "Fahrer", "text": "Klar, bis Freitag!"}]},
  {"title": "Der Arbeitsweg", "context": "Kolleginnen in der Pause. / Colleagues on a break.", "lines": [
   {"speaker": "Jana", "text": "Wie kommst du eigentlich zur Arbeit?"}, {"speaker": "Mehmet", "text": "Mit dem Fahrrad, auch im Winter. Ich brauche 25 Minuten."},
   {"speaker": "Jana", "text": "Respekt! Ich nehme die U-Bahn, um nicht nass zu werden."}, {"speaker": "Mehmet", "text": "Und wenn sie Verspätung hat?"},
   {"speaker": "Jana", "text": "Dann gehe ich zu Fuß. Das ist auch nicht viel langsamer."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Straßenbahn", "die Tram"], ["per Anhalter fahren", "trampen"], ["die Mitfahrgelegenheit", "mit jemandem im Auto mitfahren"], ["zelten", "im Zelt schlafen"], ["die Verspätung", "zu spät kommen"], ["der Nahverkehr", "Bus und Bahn in der Region"], ["besitzen", "haben, gehören"], ["holpern", "unruhig fahren"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer nimmt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie weit ist Alex gefahren?", "options": ["650 Kilometer", "65 Kilometer", "1650 Kilometer"], "answer": 0, "explain": "„Alex ist 650 Kilometer … gefahren“", "t": t("650 Kilometer")},
   {"q": "Wo hat Person 4 ihr Fahrrad gekauft?", "options": ["auf eBay Kleinanzeigen", "im Fahrradladen", "auf dem Flohmarkt"], "answer": 0, "explain": "„… auf eBay Kleinanzeigen gekauft …“", "t": t("eBay")},
   {"q": "Wo arbeitet die Radfahrerin?", "options": ["an der Deutschen Oper", "in einer Bar", "an der Uni"], "answer": 0, "explain": "„An der Deutschen Oper.“", "t": t("Deutschen Oper")},
   {"q": "Was ist mit dem Fahrrad von Person 14 passiert?", "options": ["Es ist abgefackelt.", "Es wurde geklaut.", "Es ist kaputt."], "answer": 0, "explain": "„… leider abgefackelt.“", "t": t("abgefackelt")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Die Tram ist laut Person 5 ein relativ grünes Verkehrsmittel.", "answer": True, "explain": "„… ein relativ grünes Fortbewegungsmittel.“", "t": t("relativ grünes")},
   {"q": "Per Anhalter fahren ist in Deutschland heute sehr normal.", "answer": False, "explain": "„… heutzutage einfach total ungewöhnlich …“", "t": t("total ungewöhnlich")},
   {"q": "Die Radfahrerin fährt auch bei minus zehn Grad.", "answer": True, "explain": "„Auch bei minus zehn Grad.“", "t": t("minus zehn Grad")},
   {"q": "Im Dorf von Person 16 gibt es eine Bahn.", "answer": False, "explain": "„Wir haben keine Bahnen …“", "t": t("keine Bahnen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "mit, nach, zu, zu Fuß", "instruction_de": "Ergänzen Sie.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich fahre ___ dem Bus zur Arbeit.", "answers": ["mit"], "explain": "mit + Dativ."},
   {"q": "Alex ist von München ___ Berlin gefahren.", "answers": ["nach"], "explain": "Stadt → nach."},
   {"q": "Wie kommst du ___ Arbeit?", "answers": ["zur"], "explain": "zu der → zur."},
   {"q": "Ich gehe zu ___ in die Stadt.", "answers": ["Fuß"], "explain": "zu Fuß."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "um … zu", "instruction_de": "Ergänzen Sie den Infinitiv mit zu.", "instruction_en": "um … zu.", "items": [
   {"q": "Man teilt ein Auto, um ans selbe Ziel ___. (kommen)", "answers": ["zu kommen"], "explain": "zu + Infinitiv."},
   {"q": "Ich fahre Rad, um fit ___. (bleiben)", "answers": ["zu bleiben"], "explain": "zu bleiben."},
   {"q": "Sie nimmt den Fernbus, um Geld ___. (sparen)", "answers": ["zu sparen"], "explain": "zu sparen."},
   {"q": "Er steht früh auf, um den Zug ___. (erreichen)", "answers": ["zu erreichen"], "explain": "zu erreichen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie den Superlativ.", "instruction_en": "Superlative.", "items": [
   {"q": "Das ist das ___ Transportmittel. (verrückt)", "answers": ["verrückteste"], "explain": "das -ste."},
   {"q": "Am ___ laufe ich zu Fuß. (gern)", "answers": ["liebsten"], "explain": "gern → am liebsten."},
   {"q": "Das Flugzeug ist am ___. (schnell)", "answers": ["schnellsten"], "explain": "am -sten."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["mit dem Fahrrad", "zur Arbeit.", "Ich fahre", "jeden Tag"], "answer": "Ich fahre jeden Tag mit dem Fahrrad zur Arbeit.", "alt": []},
   {"words": ["mitgenommen.", "Ein junger Mann", "uns", "hat"], "answer": "Ein junger Mann hat uns mitgenommen.", "alt": []},
   {"words": ["kein Fahrrad.", "besitze", "Ich"], "answer": "Ich besitze kein Fahrrad.", "alt": []},
   {"words": ["Verspätung.", "hat", "Die Bahn", "manchmal"], "answer": "Die Bahn hat manchmal Verspätung.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Das ist ganz schön krass.“", "options": ["Das ist sehr extrem / beeindruckend.", "Das ist schön.", "Das ist langweilig."], "answer": 0, "explain": "krass (ugs.) = extrem.", "t": t("ganz schön krass")},
   {"q": "„eher abwärts orientiert“", "options": ["lieber bergab fahren", "lieber bergauf fahren", "nur in der Stadt"], "answer": 0, "explain": "Downhill.", "t": t("abwärts")},
   {"q": "„von A nach B“", "options": ["von einem Ort zum anderen", "von Anfang bis Ende", "von Berlin nach Aachen"], "answer": 0, "explain": "Redewendung.", "t": t("von A nach B")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Lieblingsverkehrsmittel", "instruction_de": "Schreiben Sie 60–80 Wörter: Wie kommen Sie zur Arbeit oder zur Schule? Was ist Ihr Lieblingsverkehrsmittel und warum? Was ist das verrückteste Verkehrsmittel, das Sie je benutzt haben?", "instruction_en": "Write about how you get around.",
   "items": [{"q": "So bewege ich mich fort"}],
   "model": "Zur Arbeit fahre ich meistens mit der Straßenbahn, weil die Haltestelle direkt vor meinem Haus ist. Im Sommer nehme ich aber lieber das Fahrrad, um fit zu bleiben. Mein Lieblingsverkehrsmittel ist trotzdem der Zug: Man kann lesen, aus dem Fenster schauen und kommt entspannt an. Das verrückteste Verkehrsmittel, das ich je benutzt habe, war ein Tuk-Tuk in Bangkok. Der Fahrer ist sehr schnell gefahren, und ich hatte ein bisschen Angst, aber es war ein richtiges Abenteuer."}],
 speaking_mission={"goal": "Umfrage: Fragen Sie drei Personen, wie sie sich fortbewegen, und vergleichen Sie. / Survey three people.",
  "prep": ["Wie kommst du zur Arbeit?", "Lieblingsverkehrsmittel?", "Verrücktestes Verkehrsmittel?"],
  "starters": ["Wie kommst du zur Arbeit?", "Ich fahre mit …", "Am liebsten …", "…, um … zu …", "Das verrückteste Verkehrsmittel war …"],
  "checklist": ["I used mit + dative.", "I gave reasons.", "I used a superlative.", "I used um … zu."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich fahre ___ Bus.", "a": "mit dem"}, {"q": "Anderes Wort für „Straßenbahn“?", "a": "die Tram"}, {"q": "Was ist eine Mitfahrgelegenheit?", "a": "Man fährt bei jemandem im Auto mit und teilt die Kosten."},
   {"q": "Superlativ von „gern“?", "a": "am liebsten"}, {"q": "Gegenteil von „Nahverkehr“?", "a": "Fernverkehr"}, {"q": "Wie lange ist Alex ungefähr gefahren?", "a": "etwa zehn Tage"}],
  "can_do": ["I can talk about transport.", "I can compare means of transport.", "I can use mit/nach/zu.", "I can express purpose with um … zu."]},
 sprachmemo={"prompts": ["Wie kommen Sie zur Arbeit oder zur Schule?", "Was ist Ihr Lieblingsverkehrsmittel?", "Sind Sie schon einmal per Anhalter gefahren?", "Wie ist der Nahverkehr in Ihrer Stadt?"]},
 culture_note={"title": "Mitfahrgelegenheit, Fernbus und Deutschlandticket", "text": "Germans have many ways to travel between cities. Besides Deutsche Bahn, there are long-distance buses (Fernbusse, mostly FlixBus) and ride-sharing platforms such as BlaBlaCar, where drivers offer empty seats and passengers share the fuel costs. Hitchhiking (per Anhalter fahren, trampen) is legal but rare today. In cities, public transport – U-Bahn, S-Bahn, Straßenbahn and buses – is dense, and since 2023 the monthly Deutschlandticket has allowed travel on all local and regional transport in the whole country. Many people also cycle to work all year round."})
