"""ep079 – In a German Pub | Easy German 123"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(79, "VcKz6Os6Dvg", "In a German Pub | Easy German 123", 540)
H, J, S, P = "Cari", "Janusz", "Simon", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Zuschauer, und herzlich willkommen zurück bei Easy German! Wir sind heute in Münster, und zwar in der Kreuzstraße, einer der bekanntesten Kneipenstraßen von Münster. Nachts ist hier immer sehr viel los, und es ist vor allem unter Studenten sehr beliebt. Hier haben wir eine Kneipe nach der anderen."),
 (H, "Und ihr habt uns ja schon mal gefragt: Könnt ihr denn nicht mal eine Episode machen in einer typisch deutschen Kneipe? Genau das machen wir heute für euch. Wir stehen hier vor dem „Himmel und Hölle“, einer stadtbekannten Studentenkneipe. Wir treffen gleich einen besonderen Gast."),
 (H, "Oh, da kommt ja auch schon unser Gastgeber des heutigen Tages!"), (S, "Hallo! Was macht ihr denn hier?"), (H, "Das ist ja der Simon! Überraschung! Simon, wir haben uns mit dir verabredet, beziehungsweise: Du hast uns eingeladen."), (S, "Das ist richtig."),
 (H, "Warum sind wir denn heute hier mit dir?"), (S, "Heute, habe ich gehört, gibt es einen super Sprachkurs über einen fundamentalen Aspekt der deutschen Sprache, nämlich das Biertrinken."), (H, "Richtig. Und wieso bist du dafür qualifiziert?"),
 (S, "Ihr habt es bestimmt schon angekündigt: In der „Himmel und Hölle“-Bar sind wir heute, und da arbeite ich."), (H, "Du arbeitest hier? Du machst das quasi neben dem Studium?"), (S, "Ja, genau. Damit finanziere ich mein Studium."), (H, "Nimmst du uns mit rein?"), (S, "Aber gern. Auf geht's!"),
 (J, "Ich muss ja sagen: Ich habe in meinem Leben schon viel Zeit in der Kneipe verbracht, sehr viel Zeit, und ich war noch nie hinter der Theke. Und ich habe auch noch nie mit jemandem über so Kneipen-Insider-Sachen gesprochen. Deswegen werde ich heute alle Fragen, die ich jemals zur Kneipe hatte, an Simon stellen."),
 (S, "Wir haben nur eine Größe."), (J, "Echt? Praktisch."),
 (H, "Man muss ja dazu sagen, das ist vielleicht auch ein Insider, wenn ihr noch nie in Deutschland wart: In unterschiedlichen Regionen Deutschlands sind die Biere unterschiedlich groß. Das zum Beispiel ist 0,4. 0,4 ist hier das größte. In Bayern ist 0,4 nicht mal existent, da ist das kleinste Bier nämlich 0,5."),
 (J, "Simon, ich hätte gern für Cari und für mich zwei Bier."), (S, "Zwei Bier. Eins ist schon fertig. Auf den wunderschönen Deckel. Eins kostet 2,80 Euro, folglich zwei: 5,60 Euro, bitte."), (J, "Bitte schön. Mach doch sechs."), (S, "Danke schön!"),
 (H, "Trinkgeld: wichtig. Das muss man natürlich auch erklären. In deutschen Kneipen gibt man Trinkgeld. Das ist ja von Land zu Land unterschiedlich. In Deutschland, was gibt man so an Trinkgeld, Simon?"),
 (S, "Ich würde sagen, so 7 Prozent ist immer ganz gut. 7 bis 10, hängt davon ab, wo man hingeht. Wenn's gehobener ist, gibt man natürlich ein bisschen mehr."), (J, "Und wenn ich jetzt 5,60 Euro zahlen muss und 6 Euro gebe, ist das gut?"), (S, "Ja, das ist so Standard."),
 (H, "Simon nimmt jetzt eine Bestellung entgegen."), (S, "Schönen guten Abend! Braucht ihr noch was?"), (P(1), "Ja, ich hätte gerne noch ein großes, bitte."), (S, "Alles klar, bringe ich euch."),
 (J, "Simon, was haben wir denn da?"), (S, "Den Höllenbrand. Das ist unser Hausschnaps. Den mixen wir selber."), (J, "Verrätst du uns, was da drin ist?"), (S, "Nein."),
 (H, "Auch das ist Kneipenkultur: Die Toiletten in der Kneipe sind ja traditionell immer sehr vollgeschrieben, mit Sprüchen. Auf der Männertoilette mögen vielleicht manchmal ein paar derbe Sprüche dabei sein. Auf der Frauentoilette ist das relativ harmlos."),
 (H, "Hier schreiben Leute zum Beispiel so was wie „Auf allerbeste Freunde“, oder sie kündigen ihre Hochzeit an. Sehr populär auf der Toilette in der Kneipe: „Hochzeit 31.10., S plus R gleich Love“."),
 (J, "Simon, was ist das denn?"), (S, "Das ist ein Meter Bier."), (J, "Dürfen wir das mitfilmen? Was habt ihr gerade bestellt?"), (P(2), "Das ist ein Meter Bier."), (J, "Und was ist das?"),
 (S, "Also, das Meter Bier ist einfach nur, weil die Tragehilfe einen Meter lang ist."), (J, "Aber ihr seid nur zu zweit!"), (S, "Das macht es halt einfacher. Sonst muss ich immer hin und her rennen."), (J, "Das ist schlau."),
 (S, "Es ist übrigens günstiger: Eins ist geschenkt."), (J, "Die Sparfüchse! Einen Meter Bier bestellen. Simon, das ist aber lecker, das Bier hier. Ich habe selten so ein leckeres Bier getrunken."),
 (H, "Wenn ihr aus dem Ausland kommt, fragt ihr euch sicher: Wie sind eigentlich so die Preise in Deutschland, in einer Kneipe? Hier habt ihr mal ein Beispiel: Schnäpse ab 1 Euro, Longdrinks ab 2,50 Euro, Flaschenbier, Pils vom Fass 2,80, Cocktails ab 3,90. Das ist auch für Deutschland relativ günstig. Das ist eine typische Studentenkneipe. In anderen Kneipen kann es auch leicht teurer sein."),
 (H, "Was habt ihr gerade bestellt?"), (P(3), "Ich habe gerade Pils bestellt."), (P(4), "Und ich habe ein Diesel bestellt."), (H, "Was ist denn ein Diesel?"), (P(4), "Ein Diesel ist Pils mit Cola gemischt."), (H, "Trinkst du das öfter?"),
 (P(4), "Das trinke ich immer, ja. Also, wenn ich Alkohol trinke, trinke ich immer Mischgetränke, weil ich Pils nicht so gut vertrage."),
 (H, "Wann fängt man eigentlich in Deutschland an zu trinken?"), (P(5), "Ich habe gehört, es fängt so zwischen 14, 15 an. Illegalerweise. Erlaubt ist Bier ab 16, harte Drinks ab 18."), (H, "Denkst du, das ist gut, dass man so früh anfängt, oder schlecht?"),
 (P(5), "Hängt vom Standpunkt ab. Also für die Teenager ist das ja gut, in Anführungsstrichen, weil sie ihren Spaß damit haben. Von der physiologischen Seite muss man sagen: Alkohol ist ein Nervengift."),
 (H, "So, liebe Leute, das war's mit unserer heutigen Episode. Ihr seht, mittlerweile ist die Kneipe voll. Als wir angefangen haben, war Simon noch ganz alleine, er hat hier die Kneipe aufgemacht. Wir haben mit ein paar Leuten gesprochen, wir hoffen, es hat euch gefallen."),
 (H, "Mittlerweile hast du gut zu tun, oder?"), (S, "Ja, es ist doch ein bisschen was los hier. Es wird noch voller heute."), (H, "Cool. Dann wünschen wir dir noch eine gute Schicht!"), (S, "Danke!"),
 (H, "Und wir verabschieden uns von euch. Danke fürs Zuschauen, danke für eure Unterstützung! Schreibt uns mal bitte eure Kommentare und eure Fragen, dann beantworten wir die nächste Woche bei „Cari antwortet“. Was gibt's noch für Fragen zur deutschen Kneipe, die wir heute nicht beantwortet haben? Danke fürs Zuschauen und bis zur nächsten Woche! Ciao!"),
]
for a in [(0, "(whole video)", "(edited)", "Münster pub episode with Cari, Janusz and barman Simon; auto-generated captions of fair quality. Alcohol is the topic; the chapter keeps the cultural information and adds a note on drinking age and health.", "high"),
          (9, "kneifenstraßen", "Kneipenstraßen", "ASR", "high"), (113, "nur eine Größe … das z.B ist 05 04 04", "0,4 … 0,5", "Numbers written as decimal amounts", "medium"),
          (269, "katrin ist die geilste Sau der Welt … Jasmin und Kara sind die schönsten Scheiße", "(omitted)", "Toilet graffiti with names and vulgar words omitted", "high"),
          (301, "trageilfe", "Tragehilfe", "ASR", "medium"), (323, "K ausrechnen guck mal tatsächlich ger ja dann guten dur ne", "(omitted)", "Unclear", "low"),
          (348, "Flaschenbier 23 Pilz vom fast 280 Cocktails ab 390", "Flaschenbier, Pils vom Fass 2,80, Cocktails ab 3,90", "ASR; prices", "medium"),
          (380, "mischp … ist zu stark oder gen und trinkst Bild ja", "Mischgetränke", "ASR; fragment omitted", "medium"), (443, "Bild gelaufen s du bist ins Bild gelaufen", "(omitted)", "Side remark", "low"),
          (492, "welc ger that … S+ R equ love … quick German language tip", "(omitted)", "English language tip at the end (about 'S + R = love')", "high")]:
    c.log(*a)
V = c.vocab
V("Kneipe", "Nomen", "pub, bar", "Hier haben wir eine Kneipe nach der anderen.", "Wir treffen uns in der Kneipe.", article="die", plural="die Kneipen", group="Kneipe", note="Recycled from chapter 64")
V("beliebt", "Adj.", "popular", "es ist vor allem unter Studenten sehr beliebt", "Das Café ist bei Studenten sehr beliebt.", group="Meinung")
V("stadtbekannt", "Adj.", "well known in town", "einer stadtbekannten Studentenkneipe", "Er ist ein stadtbekannter Musiker.", group="Kneipe")
V("Gastgeber", "Nomen", "host", "da kommt ja auch schon unser Gastgeber des heutigen Tages", "Der Gastgeber begrüßt die Gäste.", article="der", plural="die Gastgeber", group="Kneipe", note="die Gastgeberin")
V("einladen", "Verb, trennbar", "to invite; to treat", "Du hast uns eingeladen.", "Ich lade dich zum Essen ein.", group="Kneipe", forms="lädt ein – hat eingeladen", note="die Einladung")
V("qualifiziert", "Adj./Partizip", "qualified", "Und wieso bist du dafür qualifiziert?", "Sie ist sehr gut qualifiziert.", group="Arbeit")
V("ankündigen", "Verb, trennbar", "to announce", "Ihr habt es bestimmt schon angekündigt", "Sie kündigen ihre Hochzeit an.", group="Kommunikation", forms="kündigt an – hat angekündigt")
V("finanzieren", "Verb", "to finance", "Damit finanziere ich mein Studium.", "Wie finanzierst du dein Studium?", group="Geld", forms="finanziert – hat finanziert")
V("Theke", "Nomen", "bar counter", "ich war noch nie hinter der Theke", "Er steht hinter der Theke.", article="die", plural="die Theken", group="Kneipe", note="Recycled from chapter 78")
V("existent", "Adj.", "existent", "In Bayern ist 0,4 nicht mal existent", "Das Problem ist nicht existent.", level="extra", group="Sprache")
V("Deckel", "Nomen", "lid; beer mat (tab)", "Auf den wunderschönen Deckel.", "Schreib es bitte auf meinen Deckel.", article="der", plural="die Deckel", group="Kneipe", note="auf den Deckel = auf die Rechnung (in Kneipen)")
V("folglich", "Adv.", "consequently", "folglich zwei: 5,60 Euro", "Es regnet, folglich bleiben wir drinnen.", group="Sprache")
V("Trinkgeld", "Nomen", "tip", "In deutschen Kneipen gibt man Trinkgeld.", "Wie viel Trinkgeld gibt man in Deutschland?", article="das", plural="die Trinkgelder", group="Geld")
V("Mach doch sechs.", "Ausdruck", "Make it six (keep the change).", "Mach doch sechs.", "Das macht 18,50. – Machen Sie 20.", level="expression", group="Geld", note="So rundet man beim Bezahlen auf.")
V("gehoben", "Adj.", "upmarket, upscale", "Wenn's gehobener ist, gibt man natürlich ein bisschen mehr.", "Das ist ein gehobenes Restaurant.", group="Geld")
V("Bestellung", "Nomen", "order", "Simon nimmt jetzt eine Bestellung entgegen.", "Ihre Bestellung kommt sofort.", article="die", plural="die Bestellungen", group="Kneipe", note="bestellen")
V("entgegennehmen", "Verb, trennbar", "to take, to accept", "Simon nimmt jetzt eine Bestellung entgegen.", "Die Kellnerin nimmt die Bestellung entgegen.", group="Kneipe", forms="nimmt entgegen – hat entgegengenommen")
V("Hausschnaps", "Nomen", "house schnapps", "Das ist unser Hausschnaps.", "Probieren Sie unseren Hausschnaps!", article="der", plural="die Hausschnäpse", level="extra", group="Kneipe")
V("Spruch", "Nomen", "saying, slogan", "mit Sprüchen", "An der Wand stehen lustige Sprüche.", article="der", plural="die Sprüche", group="Kneipe")
V("derb", "Adj.", "crude, coarse", "ein paar derbe Sprüche", "Er hat einen derben Humor.", group="Sprache")
V("harmlos", "Adj.", "harmless", "Auf der Frauentoilette ist das relativ harmlos.", "Der Hund ist harmlos.", group="Meinung")
V("Sparfuchs", "Nomen (ugs.)", "bargain hunter, someone careful with money", "Die Sparfüchse!", "Als Sparfuchs kaufe ich nur im Angebot.", article="der", plural="die Sparfüchse", level="extra", group="Geld")
V("vom Fass", "Ausdruck", "on tap, draught", "Pils vom Fass 2,80", "Ein Bier vom Fass, bitte!", level="expression", group="Kneipe")
V("Mischgetränk", "Nomen", "mixed drink", "trinke ich immer Mischgetränke", "Radler ist ein Mischgetränk.", article="das", plural="die Mischgetränke", group="Kneipe")
V("vertragen", "Verb", "to tolerate (food, drink)", "weil ich Pils nicht so gut vertrage", "Ich vertrage keine Milch.", group="Gesundheit", forms="verträgt – hat vertragen")
V("Standpunkt", "Nomen", "point of view", "Hängt vom Standpunkt ab.", "Von meinem Standpunkt aus ist das richtig.", article="der", plural="die Standpunkte", group="Meinung")
V("in Anführungsstrichen", "Ausdruck", "in inverted commas, so-called", "ist das ja gut, in Anführungsstrichen", "Er ist ein „Experte“ in Anführungsstrichen.", level="expression", group="Sprache")
V("Schicht", "Nomen", "shift (work)", "Dann wünschen wir dir noch eine gute Schicht!", "Ich habe heute die Nachtschicht.", article="die", plural="die Schichten", group="Arbeit")
c.grammar_new("bestellen_bezahlen", "In der Kneipe bestellen und bezahlen", "Ordering and paying in a pub",
 "Ordering: Ich hätte gern … / Ich hätte gerne noch ein großes (Bier), bitte. / Zwei Bier, bitte. / Was kann ich euch bringen? – Braucht ihr noch was? Paying: Zahlen, bitte! / Zusammen oder getrennt? / Das macht 5,60. – Mach doch / Machen Sie sechs. (= the rest is a tip) / Stimmt so. (= keep the change). Prices are spoken: 2,80 € = zwei Euro achtzig; 0,4 = null Komma vier (Liter).",
 {"head": ["Situation", "Ausdruck"], "rows": [["bestellen", "Ich hätte gern zwei Bier, bitte."], ["noch eins", "Noch ein großes, bitte."], ["bezahlen", "Zahlen, bitte! – Zusammen oder getrennt?"], ["Trinkgeld", "Machen Sie sechs. / Stimmt so."], ["Preis sagen", "2,80 € = zwei Euro achtzig"]]},
 ["Simon, ich hätte gern für Cari und für mich zwei Bier.", "Bitte schön. Mach doch sechs.", "Ja, ich hätte gerne noch ein großes, bitte."],
 ["Ich hätte gern ein Radler, bitte.", "Zahlen, bitte! – Das macht 8,40. – Machen Sie neun.", "Getrennt, bitte. Ich zahle das Bier."],
 "In Germany you tell the waiter the total including the tip when you pay ('Machen Sie neun'), instead of leaving coins on the table.",
 [{"q": "Ich ___ gern ein Bier. (Konj. II)", "a": "hätte"}, {"q": "Das macht 5,60. – ___ doch sechs.", "a": "Mach"}, {"q": "Keep the change = ___ so.", "a": "Stimmt"}])
c.grammar_lib("haeufigkeit", ["Trinkst du das öfter?", "Das trinke ich immer, ja.", "Ich habe selten so ein leckeres Bier getrunken."],
 new=["Wir gehen oft in diese Kneipe.", "Ich trinke selten Alkohol.", "Am Freitag ist es immer voll."],
 note="Frequency adverbs: immer, meistens, oft, öfter, manchmal, selten, nie.",
 title_en="Review: immer, oft, selten")
c.grammar_lib("passiv_modal", ["Erlaubt ist Bier ab 16, harte Drinks ab 18.", "Das muss man natürlich auch erklären."],
 new=["Bier darf ab 16 getrunken werden.", "Das Trinkgeld wird direkt beim Bezahlen gegeben.", "Hier darf nicht geraucht werden."],
 note="Rules are often expressed with man or the passive with modal verbs: Bier darf ab 16 gekauft werden. Erlaubt ist … / Verboten ist …",
 title_en="Rules: erlaubt ist …, darf … werden")
t = c.t
c.write(
 title_de="In einer deutschen Kneipe", title_en="In a German pub",
 hook="Cari and Janusz visit the 'Himmel und Hölle', a well-known student pub in Münster, where Simon finances his studies behind the bar. They learn about glass sizes in different regions, tipping, the house schnapps, a 'metre of beer', graffiti on toilet walls and the drinking age.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann in einer Kneipe bestellen und bezahlen.", "en": "I can order and pay in a pub."},
  {"de": "Ich weiß, wie man in Deutschland Trinkgeld gibt.", "en": "I know how to tip in Germany."},
  {"de": "Ich kann Preise und Mengen sagen.", "en": "I can say prices and quantities."},
  {"de": "Ich kann über Regeln sprechen (erlaubt ist …).", "en": "I can talk about rules."}],
 toc={"kommunikation": ["bestellen", "bezahlen und Trinkgeld", "nach Regeln fragen"], "wortschatz": ["Kneipe", "Geld", "Meinung"], "grammatik": ["bestellen und bezahlen", "immer, oft, selten", "erlaubt ist … / darf … werden"], "aussprache": ["Preise und Kommazahlen"], "landeskunde": "Kneipenkultur und Jugendschutz", "film": "In a German Pub"},
 meet_episode={"intro": "Viewers asked for an episode in a typical German pub. Cari and Janusz go behind the bar with Simon, a student who works in a pub in Münster's Kreuzviertel.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Janusz", "role": "presenter"}, {"name": "Simon", "role": "barman and student"}], "format": "Reportage in a pub.",
  "before_watch": ["Are there pubs in your country? What are they like?", "How much do you tip?", "From what age can you drink alcohol in your country?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the pub?", "options": ["In Münster", "In Berlin", "In Munich"], "answer": 0},
   {"q": "Why does Simon work in the pub?", "options": ["To finance his studies", "It's his own pub", "For fun"], "answer": 0},
   {"q": "How is the pub at the end?", "options": ["Full", "Empty", "Closed"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What is the smallest beer in Bavaria?", "options": ["0.5 litres", "0.3 litres", "0.4 litres"], "answer": 0, "t": t("0,5")},
   {"q": "How much tip does Simon recommend?", "options": ["7 to 10 percent", "20 percent", "Nothing"], "answer": 0, "t": t("7 Prozent")},
   {"q": "What is the 'Höllenbrand'?", "options": ["The house schnapps", "A cocktail", "A beer"], "answer": 0, "t": t("Hausschnaps")},
   {"q": "Why is it called 'Meter Bier'?", "options": ["The holder is one metre long", "It's very strong", "It costs one euro"], "answer": 0, "t": t("Tragehilfe")},
   {"q": "What is a 'Diesel'?", "options": ["Pils mixed with cola", "Beer with lemonade", "A schnapps"], "answer": 0, "t": t("Pils mit Cola")}]}},
 vocab_map={"title": "Kneipe", "groups": [
   {"label": "Kneipe", "items": ["die Kneipe", "stadtbekannt", "der Gastgeber", "die Theke", "der Deckel", "die Bestellung", "entgegennehmen", "der Hausschnaps", "vom Fass", "das Mischgetränk", "der Spruch"]},
   {"label": "Geld", "items": ["finanzieren", "das Trinkgeld", "Mach doch sechs.", "gehoben", "folglich", "der Sparfuchs"]},
   {"label": "Meinung und Sprache", "items": ["beliebt", "harmlos", "derb", "der Standpunkt", "in Anführungsstrichen", "existent", "ankündigen"]},
   {"label": "Arbeit und Gesundheit", "items": ["einladen", "qualifiziert", "vertragen", "die Schicht"]}]},
 pronunciation={"focus": "Preise und Kommazahlen", "explanation": "Prices: 2,80 € = zwei Euro achtzig (not 'zwei Komma achtzig Euro'). 5,60 € = fünf Euro sechzig. 1 € = ein Euro. Quantities with a comma: 0,4 l = null Komma vier (Liter); 0,5 = null Komma fünf, often just 'ein Halber'. Percentages: 7 % = sieben Prozent.",
  "items": [{"de": "2,80 €", "note": "zwei Euro achtzig"}, {"de": "0,4 l", "note": "null Komma vier"}, {"de": "3,90 €", "note": "drei Euro neunzig"}, {"de": "10 %", "note": "zehn Prozent"}],
  "task": "Sagen Sie: „Ein Pils vom Fass, null Komma vier, kostet zwei Euro achtzig.“"},
 real_life=[{"title": "Am Tresen", "context": "Zwei Freunde bestellen. / Two friends order.", "lines": [
   {"speaker": "Gast", "text": "Hallo! Ich hätte gern zwei Pils, bitte."}, {"speaker": "Barkeeper", "text": "Kommt sofort. Groß oder klein?"},
   {"speaker": "Gast", "text": "Groß, bitte. Und ein Wasser."}, {"speaker": "Barkeeper", "text": "Das macht 8,40 Euro."},
   {"speaker": "Gast", "text": "Machen Sie neun. Stimmt so."}, {"speaker": "Barkeeper", "text": "Danke schön! Schönen Abend noch."}]},
  {"title": "Am Tisch", "context": "Die Kellnerin kommt. / The waitress comes.", "lines": [
   {"speaker": "Kellnerin", "text": "Braucht ihr noch was?"}, {"speaker": "Lea", "text": "Ja, ich hätte gern noch ein Radler. Pils vertrage ich nicht so gut."},
   {"speaker": "Kellnerin", "text": "Alles klar. Und zahlen? Zusammen oder getrennt?"}, {"speaker": "Lea", "text": "Getrennt, bitte. Schreiben Sie es auf meinen Deckel."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Kneipe", "pub"], ["das Trinkgeld", "tip"], ["die Theke", "bar counter"], ["die Bestellung", "order"], ["vom Fass", "on tap"], ["die Schicht", "shift"], ["beliebt", "popular"], ["vertragen", "to tolerate"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "In der Kneipe", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was ist die Kreuzstraße?", "options": ["eine bekannte Kneipenstraße", "eine Einkaufsstraße", "eine Autobahn"], "answer": 0, "explain": "„… einer der bekanntesten Kneipenstraßen …“", "t": t("Kneipenstraßen")},
   {"q": "Wie viel kostet ein Bier?", "options": ["2,80 Euro", "4 Euro", "1 Euro"], "answer": 0, "explain": "„Eins kostet 2,80 Euro …“", "t": t("2,80 Euro")},
   {"q": "Was schreiben Leute auf der Frauentoilette?", "options": ["harmlose Sprüche, z. B. Hochzeiten", "Preise", "nichts"], "answer": 0, "explain": "„… kündigen ihre Hochzeit an.“", "t": t("Hochzeit an")},
   {"q": "Ab wann ist Bier in Deutschland erlaubt?", "options": ["ab 16", "ab 14", "ab 21"], "answer": 0, "explain": "„Erlaubt ist Bier ab 16 …“", "t": t("ab 16")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Janusz war schon oft hinter der Theke.", "answer": False, "explain": "„… ich war noch nie hinter der Theke …“", "t": t("noch nie hinter")},
   {"q": "Simon verrät, was im Hausschnaps ist.", "answer": False, "explain": "„Nein.“", "t": t("Verrätst du")},
   {"q": "Beim Meter Bier ist eins geschenkt.", "answer": True, "explain": "„Eins ist geschenkt.“", "t": t("geschenkt")},
   {"q": "Die Preise sind für Deutschland relativ günstig.", "answer": True, "explain": "„… relativ günstig.“", "t": t("relativ günstig")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Bestellen und bezahlen", "instruction_de": "Ergänzen Sie hätte, macht, Mach oder Stimmt.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich ___ gern zwei Bier.", "answers": ["hätte"], "explain": "höflich: hätte gern."},
   {"q": "Das ___ 5,60 Euro.", "answers": ["macht"], "explain": "Das macht …"},
   {"q": "___ doch sechs.", "answers": ["Mach"], "explain": "Imperativ du."},
   {"q": "___ so! (keep the change)", "answers": ["Stimmt"], "explain": "Stimmt so."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Häufigkeit", "instruction_de": "Ergänzen Sie immer, öfter oder selten.", "instruction_en": "Fill in.", "items": [
   {"q": "Trinkst du das ___? (more often)", "answers": ["öfter"], "explain": "öfter = oft (Komparativ)."},
   {"q": "Das trinke ich ___. (always)", "answers": ["immer"], "explain": "immer."},
   {"q": "Ich habe ___ so ein leckeres Bier getrunken. (rarely)", "answers": ["selten"], "explain": "selten."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Regeln", "instruction_de": "Ergänzen Sie erlaubt, darf oder werden.", "instruction_en": "Fill in.", "items": [
   {"q": "___ ist Bier ab 16.", "answers": ["Erlaubt"], "explain": "Erlaubt ist …"},
   {"q": "Hier ___ nicht geraucht werden.", "answers": ["darf"], "explain": "darf + Passiv."},
   {"q": "Schnaps darf erst ab 18 getrunken ___.", "answers": ["werden"], "explain": "Passiv-Infinitiv."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["zwei Bier.", "Ich", "gern", "hätte"], "answer": "Ich hätte gern zwei Bier.", "alt": []},
   {"words": ["Trinkgeld.", "In deutschen Kneipen", "man", "gibt"], "answer": "In deutschen Kneipen gibt man Trinkgeld.", "alt": []},
   {"words": ["mein Studium.", "Damit", "ich", "finanziere"], "answer": "Damit finanziere ich mein Studium.", "alt": []},
   {"words": ["vom Standpunkt", "Das", "ab.", "hängt"], "answer": "Das hängt vom Standpunkt ab.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Auf den Deckel.“", "options": ["auf die Rechnung (später bezahlen)", "auf den Topf", "auf den Tisch"], "answer": 0, "explain": "Deckel = Bierdeckel mit Strichen.", "t": t("Deckel")},
   {"q": "„Die Sparfüchse!“", "options": ["Leute, die Geld sparen", "Füchse im Wald", "reiche Leute"], "answer": 0, "explain": "Sparfuchs = sparsamer Mensch.", "t": t("Sparfüchse")},
   {"q": "„in Anführungsstrichen gut“", "options": ["nicht wirklich gut", "sehr gut", "schriftlich gut"], "answer": 0, "explain": "= sogenannt, ironisch.", "t": t("Anführungsstrichen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Kneipen und Cafés bei mir", "instruction_de": "Schreiben Sie 80–100 Wörter: Wie sind Kneipen, Bars oder Cafés in Ihrem Land? Was bestellt man? Wie bezahlt man? Gibt man Trinkgeld?", "instruction_en": "Write 80–100 words about pubs or cafés in your country.",
   "items": [{"q": "Ort – bestellen – bezahlen – Trinkgeld"}],
   "model": "In meiner Heimatstadt in Ägypten gibt es keine Kneipen wie in Deutschland, aber sehr viele Cafés, die bis spät in die Nacht geöffnet sind. Dort trinkt man Tee oder Kaffee, spielt Backgammon und sieht Fußball. Man bestellt direkt beim Kellner, und meistens bezahlt man erst am Ende. Trinkgeld gibt man auch, aber man lässt es oft einfach auf dem Tisch liegen. In Deutschland war ich überrascht, dass man dem Kellner sagt: „Machen Sie zehn.“ Inzwischen finde ich das praktisch. In der Kneipe bestelle ich meistens ein Radler, weil ich Bier nicht so gut vertrage."}],
 speaking_mission={"goal": "Rollenspiel in der Kneipe: Bestellen Sie, fragen Sie nach Getränken und bezahlen Sie mit Trinkgeld. / Pub role-play.",
  "prep": ["Was möchtest du trinken?", "Wie viel kostet das?", "Zusammen oder getrennt?"],
  "starters": ["Ich hätte gern …", "Was ist denn ein …?", "Zahlen, bitte!", "Das macht …", "Machen Sie … / Stimmt so."],
  "checklist": ["I ordered politely.", "I asked about a drink.", "I said a price correctly.", "I gave a tip the German way."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich ___ gern ein Wasser.", "a": "hätte"}, {"q": "2,80 € sagt man: …", "a": "zwei Euro achtzig"}, {"q": "Was ist ein Diesel?", "a": "Bier mit Cola"},
   {"q": "Wie viel Trinkgeld in Deutschland?", "a": "etwa 5–10 %"}, {"q": "Was bedeutet „vom Fass“?", "a": "frisch gezapft"}, {"q": "Ab wann ist Bier erlaubt?", "a": "ab 16"}],
  "can_do": ["I can order and pay.", "I know how to tip.", "I can say prices.", "I can talk about rules."]},
 sprachmemo={"prompts": ["Wie bestellen Sie in einem Café oder einer Kneipe?", "Wie viel Trinkgeld geben Sie?", "Gibt es in Ihrem Land typische Mischgetränke?", "Was halten Sie von Alkohol ab 16?"]},
 culture_note={"title": "Kneipenkultur und Jugendschutz", "text": "The Kneipe is a traditional meeting place in Germany, especially in student towns. Many pubs keep a tab on a beer mat (Deckel), marking each drink with a line. Glass sizes vary by region: 0.2 l or 0.3 l in Cologne (Kölsch), 0.4 l in many northern pubs, and 0.5 l or even 1 l (Maß) in Bavaria. Tipping is usually about 5–10 % and is added when paying. Under the Youth Protection Act (Jugendschutzgesetz), beer and wine may be bought from 16, spirits only from 18. Health experts warn that alcohol is a nerve poison, and many young Germans now drink less than previous generations or choose alcohol-free beer."})
