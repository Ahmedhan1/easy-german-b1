"""ep066 – What do you do here? | Easy German 30"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(66, "mR_E_DKbX5Y", "What do you do here? | Easy German 30", 380)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, Leute! Kamerafrau Chantal und ich kommen aus Thüringen, und wir sind hier in Münster am Schillergymnasium und machen einen Medienworkshop. Und wir gehen jetzt auf die Straße und wollen Leute kennenlernen. Es regnet zwar, aber wir hoffen, wir treffen trotzdem ein paar Leute.", unc("ASR: 'Kameramann Chantal … mit the global experience'; workshop organiser name omitted")),
 (I, "Was machen Sie denn hier? Arbeiten Sie hier, wohnen Sie hier? Wo kommen Sie her?"), (P(1), "Aus Warendorf.", unc("ASR: 'warnhof' – probably Warendorf, about 25 km from Münster")), (I, "Das liegt wo?"), (P(1), "20 Kilometer von hier."),
 (I, "Ach so, dann ist es ja gar nicht so weit weg. Und haben Sie heute noch was vor?"), (P(1), "Nichts Besonderes."), (I, "Also machen Sie frei. Schön! Dann viel Spaß noch und danke schön!"),
 (I, "Sie kommen auch nicht aus Münster? Wo kommen Sie denn her? Das liegt wo?"), (P(2), "Zwischen Münster und Dortmund.", unc("Place name unclear")), (I, "Ach so. Und Sie sind hier zu Besuch oder zum Einkaufen? Das ist schön. Viel Spaß noch!"),
 (I, "Hallo! Wir sind von außerhalb, aber wir vertreten das Schillergymnasium und wollen die Leute ein bisschen kennenlernen. Kommst du aus Münster?"), (P(3), "Nein, ich komme aus Dortmund."), (I, "Aus Dortmund! Was machst du dann hier?"),
 (P(3), "Wir wollten einfach Weihnachten mal ein bisschen feiern, und deswegen sind wir mit Freunden hier.", unc("ASR: 'wir wollten einfach weihnachtsm mal ein bisschen feiern'")), (I, "Und wie lange bleibt ihr hier?"), (P(3), "Bis halb fünf."), (I, "Und dann fahrt ihr wieder nach Hause?"), (P(3), "Ja, genau."),
 (I, "Und gefällt euch Münster?"), (P(3), "Ja, geht einigermaßen. Bei uns in Dortmund gibt es eine große Galerie, ein Einkaufszentrum, das hat einfach alles. Und hier suchen wir jetzt einfach, was wir machen sollen, weil uns langweilig ist.", unc("ASR: 'tiergalerie … das hat einfach alles Saturn alles Alf einfach reingeschmissen'; shop names omitted")),
 (I, "Ach so, dann kommen wir ja ganz gelegen."), (P(3), "Ja, genau."),
 (I, "Kommen Sie aus Münster?"), (P(4), "Nein, aber ich bin öfters hier."), (I, "Ach so, und Sie gehen hier shoppen?"), (P(4), "Ja, weil da, wo ich jetzt herkomme, das ist jetzt nicht so groß wie Münster, und da kann man nicht so gut shoppen.", unc("Place name unclear ('alten Berge')")),
 (I, "Und es gefällt Ihnen hier in Münster?"), (P(4), "Ja, ja, gefällt mir gut."),
 (I, "Du kommst nicht aus Münster?"), (P(5), "Nein, aus Recklinghausen."), (I, "Das liegt wo?"), (P(5), "Eine Dreiviertelstunde von hier mit dem Zug entfernt."), (I, "Ach so, was macht ihr dann hier?"),
 (P(5), "Exkursion. Beziehungsweise: Eigentlich, offiziell sind wir auf einer Mathevorlesung mit dem Mathe-LK. Unser Lehrer hat einfach spontan gesagt: Kommt, wir gehen auf den Weihnachtsmarkt!"),
 (I, "Und euer Lehrer, der geht jetzt irgendwo trinken, oder?"), (P(5), "Wahrscheinlich. Keine Ahnung, wo der ist."), (I, "Und was macht ihr dann heute noch so?"),
 (P(5), "In einer Stunde geht's schon wieder zurück, und bis dahin sind wir jetzt noch auf der Suche nach diversen Läden und schauen uns die Stadt an."), (I, "Das ist schön. Dann viel Spaß noch und danke schön!"),
 (I, "Sie heißen wie?"), (P(6), "Felix."), (I, "Felix. Und wohnen Sie in Münster?"), (P(6), "Ja."), (I, "Und Sie sind hier auf dem Weihnachtsmarkt. Gefällt Ihnen das hier?"), (P(6), "Das ist super."),
 (P(6), "Das ist mein Bruder, der nicht weiß, wie alt ich bin.", unc("Exchange about age partly unclear")), (I, "Das ist aber schlecht. Arbeiten Sie hier, oder gehen Sie noch zur Schule?"),
 (P(7), "Ich studiere hier."), (I, "Was studieren Sie denn?"), (P(7), "Sport und Religion."), (I, "Und das wollen Sie dann auf Lehramt? Das ist schön. Okay, danke schön!", unc("ASR: 'und das wollen sie dann auf leer'")),
 (I, "Und Sie kommen aus Holland, haben Sie gesagt?"), (P(8), "Ja, stimmt."), (I, "Wo genau aus Holland?"), (P(8), "In der Mitte. Woerden. Das ist eine Käsestadt, zwischen Utrecht und Den Haag, im Zentrum von Holland.", unc("ASR: 'wurden wurden ist eine käestadt'")),
 (I, "Ach so. Und was machen Sie dann hier in Deutschland?"), (P(8), "Wir besuchen den Weihnachtsmarkt hier in Münster. Es ist sehr gemütlich, es ist schön, und die Leute sind nett. Sehr nett."),
 (I, "Und haben Sie auch schon Weihnachtsgeschenke gekauft?"), (P(8), "Ja, wir haben zwei Dinge gekauft, aber die haben wir im Laden liegen lassen. Sonst müssten wir mit all den Dingen herumlaufen."), (I, "Also, Sie holen sie noch ab?"),
 (P(8), "Ja. Wir übernachten hier und holen die Dinge morgen ab."), (I, "Ah, okay. Wo übernachten Sie denn?"), (P(8), "In einem Hotel in der Stadt."), (I, "Und fahren Sie dann wieder nach Hause zu Weihnachten?"), (P(8), "Morgen fahren wir zurück."), (I, "Okay, schön. Dann wünsche ich noch viel Spaß und danke schön!"),
 (I, "Wir haben in der Zwischenzeit viele nette Leute getroffen und sind jetzt wieder zurückgegangen zu dem Glühweinstand von vorhin, um mit Felix und seinem netten Bruder zu reden. Allerdings sind die nicht mehr da. Jetzt stehen da drei Frauen, und jetzt wollen wir mit denen reden."),
 (I, "Ich wollte Sie fragen, wie Sie heißen, zu allererst."), (P(9), "Ich bin Amelie.", unc("Surname unclear")), (I, "Okay. Also Sie haben diesen Glühweinstand, und das ist Ihrer?"), (P(9), "Kaffee."), (I, "Ach so, und Sie arbeiten, und Sie bekommen da Geld. Das ist schön."),
 (I, "Feiern Sie Weihnachten mit der Familie zusammen?"), (P(9), "Ja."), (I, "Sie sind aber nicht verwandt, oder?"), (P(9), "Nein."),
 (I, "Und gehen Sie in die Kirche? Also, sind Sie gläubig?"), (P(10), "Ja, an Weihnachten gehen wir meistens schon zur Kirche."), (I, "Also sind Sie katholisch, wie die meisten hier, oder evangelisch?"), (P(10), "Evangelisch."),
 (I, "Kommen Sie aus Münster?"), (P(10), "Also ich wohne in der Nähe von Münster, in Telgte, aber ich komme aus Berlin."), (I, "Aus Berlin! Das ist cool."),
 (I, "Wir haben uns jetzt verlaufen. Wir wissen nicht, wo wir hinmüssen, aber wir wissen, dass wir genau in die Richtung müssen. Also gehen wir da jetzt lang."),
 (I, "Da vorne ist ein Ritter in so einer Rüstung, der uns den Weg gezeigt hat, und wir sind wieder da. Denn da vorne ist der Spielplatz, und dann müssen wir noch um die Ecke, und dann sind wir wieder da. Also, wir haben es geschafft!", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Episode made by two pupils from Thuringia during a school media workshop in Münster, at the Christmas market. Repeated introductions shortened; captions are auto-generated.", "medium"),
          (0, "medienworshop mit the global experience", "Medienworkshop", "ASR; organiser name omitted", "medium"),
          (51, "wir sind von außerhalb aber wir vertreten das schülergymnasium und wollen die Leute ein bisschen kennenlernen (repeated 6 times)", "(kept once or twice)", "Repetition shortened", "high"),
          (84, "Saturn alles Alf einfach reingeschmissen", "(omitted)", "Shop names and unclear fragment", "low"), (129, "dreivierel Stunde", "Dreiviertelstunde", "ASR", "high"),
          (223, "käestadt und ist schwizen", "Käsestadt, zwischen", "ASR", "medium"), (253, "wir habe zwei Dinger gekauft", "wir haben zwei Dinge gekauft", "Non-native speaker; lightly smoothed", "medium"),
          (341, "telchte", "Telgte", "ASR; town near Münster", "high")]:
    c.log(*a)
V = c.vocab
V("Workshop", "Nomen", "workshop", "und machen einen Medienworkshop", "Am Wochenende gibt es einen Fotoworkshop.", article="der", plural="die Workshops", group="Schule")
V("es regnet zwar, aber …", "Ausdruck", "it is raining, but …", "Es regnet zwar, aber wir hoffen, wir treffen trotzdem ein paar Leute.", "Das Hotel ist zwar teuer, aber sehr schön.", level="expression", group="Sprache", note="zwar … aber = Einschränkung")
V("liegen", "Verb", "to be situated", "Das liegt wo?", "Münster liegt in Nordrhein-Westfalen.", group="Orte", forms="liegt – hat gelegen")
V("frei machen", "Ausdruck", "to take time off", "Also machen Sie frei.", "Morgen mache ich frei.", level="expression", group="Freizeit", note="frei haben, freinehmen")
V("von außerhalb", "Ausdruck", "from out of town", "Wir sind von außerhalb", "Viele Kunden kommen von außerhalb.", level="expression", group="Orte")
V("vertreten", "Verb", "to represent", "aber wir vertreten das Schillergymnasium", "Sie vertritt die Firma auf der Messe.", group="Schule", forms="vertritt – hat vertreten")
V("einigermaßen", "Adv.", "reasonably, more or less", "Ja, geht einigermaßen.", "Mir geht's einigermaßen gut.", group="Meinung")
V("Einkaufszentrum", "Nomen", "shopping centre, mall", "ein Einkaufszentrum, das hat einfach alles", "Das Einkaufszentrum hat 100 Geschäfte.", article="das", plural="die Einkaufszentren", group="Einkaufen")
V("langweilig", "Adj.", "boring", "weil uns langweilig ist", "Mir ist langweilig.", group="Gefühle", note="mir ist langweilig = I'm bored")
V("gelegen kommen", "Ausdruck", "to come at the right time", "dann kommen wir ja ganz gelegen", "Dein Anruf kommt mir gerade gelegen.", level="expression", group="Sprache")
V("öfters", "Adv. (ugs.)", "quite often", "Nein, aber ich bin öfters hier.", "Wir gehen öfters ins Kino.", group="Zeit", note="standard: öfter")
V("Dreiviertelstunde", "Nomen", "three quarters of an hour", "Eine Dreiviertelstunde von hier mit dem Zug entfernt.", "Ich warte schon eine Dreiviertelstunde.", article="die", plural="die Dreiviertelstunden", group="Zeit")
V("entfernt", "Adj.", "away, distant", "mit dem Zug entfernt", "Das Dorf ist 20 Kilometer entfernt.", group="Orte", note="die Entfernung")
V("Exkursion", "Nomen", "field trip, excursion", "Exkursion.", "Die Klasse macht eine Exkursion ins Museum.", article="die", plural="die Exkursionen", group="Schule")
V("Vorlesung", "Nomen", "lecture", "Eigentlich, offiziell sind wir auf einer Mathevorlesung", "Die Vorlesung beginnt um zehn.", article="die", plural="die Vorlesungen", group="Schule")
V("spontan", "Adj.", "spontaneous(ly)", "Unser Lehrer hat einfach spontan gesagt", "Wir sind spontan ans Meer gefahren.", group="Eigenschaften")
V("auf der Suche nach", "Ausdruck + Dat.", "looking for", "auf der Suche nach diversen Läden", "Ich bin auf der Suche nach einer Wohnung.", level="expression", group="Einkaufen")
V("Lehramt", "Nomen", "teaching (degree)", "Und das wollen Sie dann auf Lehramt?", "Sie studiert Lehramt für Grundschulen.", article="das", plural="(kein Plural)", group="Schule")
V("gemütlich", "Adj.", "cosy", "Es ist sehr gemütlich", "Das Café ist richtig gemütlich.", group="Gefühle", note="die Gemütlichkeit (chapter 62)")
V("liegen lassen", "Verb", "to leave (behind)", "aber die haben wir im Laden liegen lassen", "Ich habe meinen Schirm im Bus liegen lassen.", group="Einkaufen", forms="lässt liegen – hat liegen lassen")
V("abholen", "Verb, trennbar", "to pick up, to collect", "Also, Sie holen sie noch ab?", "Ich hole dich um acht am Bahnhof ab.", group="Einkaufen", forms="holt ab – hat abgeholt")
V("übernachten", "Verb", "to stay the night", "Wir übernachten hier", "Wir übernachten in einer Jugendherberge.", group="Reisen", forms="übernachtet – hat übernachtet", note="die Übernachtung")
V("Glühweinstand", "Nomen", "mulled-wine stall", "zu dem Glühweinstand von vorhin", "Wir treffen uns am Glühweinstand.", article="der", plural="die Glühweinstände", group="Weihnachten", note="der Glühwein")
V("verwandt", "Adj.", "related (family)", "Sie sind aber nicht verwandt, oder?", "Wir sind nicht miteinander verwandt.", group="Familie", note="die Verwandten")
V("gläubig", "Adj.", "religious, believing", "Also, sind Sie gläubig?", "Meine Oma ist sehr gläubig.", group="Religion", note="der Glaube")
V("katholisch / evangelisch", "Adj.", "Catholic / Protestant", "Also sind Sie katholisch, wie die meisten hier, oder evangelisch?", "Münster ist eher katholisch.", group="Religion")
V("sich verlaufen", "Verb, reflexiv", "to get lost (on foot)", "Wir haben uns jetzt verlaufen.", "Ohne Karte verlaufe ich mich immer.", group="Orte", forms="verläuft sich – hat sich verlaufen", note="mit dem Auto: sich verfahren")
V("es schaffen", "Ausdruck", "to make it, to manage", "Also, wir haben es geschafft!", "Wir haben es geschafft – wir sind da!", level="expression", group="Sprache")
c.grammar_new("ortsangaben_herkunft", "Herkunft und Entfernung angeben", "Saying where you are from and how far away it is",
 "Questions: Wo kommen Sie her? / Woher kommst du? – Ich komme aus Dortmund. Das liegt wo? / Wo liegt das? – Das liegt zwischen Münster und Dortmund / in der Nähe von Münster / 20 Kilometer von hier. Distance in time: eine Dreiviertelstunde mit dem Zug (entfernt). Being an outsider: Wir sind von außerhalb. Note the prepositions: aus (origin), in (city), in der Nähe von, zwischen + Dativ, von hier.",
 {"head": ["Frage", "Antwort", "Präposition"], "rows": [["Wo kommen Sie her?", "Aus Recklinghausen.", "aus + Dat."], ["Wo liegt das?", "Zwischen Münster und Dortmund.", "zwischen + Dat."], ["Wo wohnen Sie?", "In der Nähe von Münster, in Telgte.", "in der Nähe von"], ["Wie weit ist das?", "20 Kilometer / eine Stunde von hier.", "von hier (entfernt)"]]},
 ["Wo kommen Sie denn her?", "Zwischen Münster und Dortmund.", "Also ich wohne in der Nähe von Münster, in Telgte, aber ich komme aus Berlin."],
 ["Ich komme aus einem kleinen Dorf in der Nähe von Köln.", "Das liegt zwischen Hamburg und Bremen.", "Mein Büro ist zehn Minuten zu Fuß entfernt."],
 "wohnen in (where you live now) vs. kommen aus (where you are from): Ich wohne in Telgte, aber ich komme aus Berlin.",
 [{"q": "Ich komme ___ Dortmund.", "a": "aus"}, {"q": "Das liegt ___ Münster und Dortmund.", "a": "zwischen"}, {"q": "Ich wohne in der Nähe ___ Münster.", "a": "von"}])
c.grammar_lib("reflexiv", ["Wir haben uns jetzt verlaufen."],
 new=["Ich habe mich in Münster verlaufen.", "Hast du dich gut erholt?", "Wir freuen uns auf den Weihnachtsmarkt."],
 note="Reflexive verbs from this chapter: sich verlaufen (on foot), sich verfahren (by car), sich freuen, sich ansehen.",
 title_en="Review: sich verlaufen")
c.grammar_lib("zeitangaben", ["Bis halb fünf.", "In einer Stunde geht's schon wieder zurück", "Morgen fahren wir zurück."],
 new=["Wir bleiben bis Sonntag.", "In zehn Minuten fährt der Zug.", "Seit einer Dreiviertelstunde warte ich."],
 note="bis (until), in (in … time), seit (since/for). Clock times: halb fünf = 4:30, Viertel nach / vor, eine Dreiviertelstunde = 45 minutes.",
 title_en="Review: bis, in, seit + time")
t = c.t
c.write(
 title_de="Was machen Sie hier?", title_en="What do you do here?",
 hook="Two pupils from Thuringia take over the microphone at the Christmas market in Münster: they meet shoppers from out of town, a maths class whose teacher spontaneously went to the market, Dutch visitors from a 'cheese town' – and they get lost on the way back.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann fragen und sagen, woher jemand kommt.", "en": "I can ask and say where someone is from."},
  {"de": "Ich kann Entfernungen in Kilometern und Zeit angeben.", "en": "I can give distances in km and time."},
  {"de": "Ich kann über einen Besuch auf dem Weihnachtsmarkt sprechen.", "en": "I can talk about a visit to a Christmas market."},
  {"de": "Ich kann sagen, dass ich mich verlaufen habe.", "en": "I can say that I am lost."}],
 toc={"kommunikation": ["Herkunft erfragen", "Entfernungen angeben", "Smalltalk auf dem Markt"], "wortschatz": ["Orte und Wege", "Schule und Studium", "Weihnachten und Religion"], "grammatik": ["Herkunft und Entfernung", "sich verlaufen", "bis, in, seit"], "aussprache": ["Ortsnamen in Westfalen"], "landeskunde": "Weihnachtsmärkte in Deutschland", "film": "What do you do here?"},
 meet_episode={"intro": "An unusual episode: two school students from Thuringia, taking part in a media workshop in Münster, interview people at the Christmas market on a rainy day.",
  "speakers": [], "format": "Street interviews by pupils; very repetitive introductions.",
  "before_watch": ["Where are you from? How far is it from here?", "Have you ever been to a Christmas market?", "Have you ever got lost in a city?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Who does the interviews?", "options": ["Two pupils from Thuringia", "A TV journalist", "A teacher"], "answer": 0},
   {"q": "Where are most people?", "options": ["At the Christmas market", "At the university", "At the station"], "answer": 0},
   {"q": "Where do most people come from?", "options": ["From out of town", "All from Münster", "From Berlin"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why are the pupils from Recklinghausen in Münster?", "options": ["Their teacher spontaneously took them to the market", "For a football match", "To visit family"], "answer": 0, "t": t("spontan gesagt")},
   {"q": "What does Person 7 study?", "options": ["Sport and religion", "Maths", "Law"], "answer": 0, "t": t("Sport und Religion")},
   {"q": "What did the Dutch visitors do with their presents?", "options": ["Left them in the shop to collect tomorrow", "Sent them home", "Lost them"], "answer": 0, "t": t("liegen lassen")},
   {"q": "Is Person 10 Catholic or Protestant?", "options": ["Protestant", "Catholic", "Neither"], "answer": 0, "t": t("Evangelisch.")},
   {"q": "Who showed the pupils the way back?", "options": ["A knight in armour", "A police officer", "A taxi driver"], "answer": 0, "t": t("Ritter")}]}},
 vocab_map={"title": "Was machen Sie hier?", "groups": [
   {"label": "Orte und Wege", "items": ["liegen", "von außerhalb", "entfernt", "die Dreiviertelstunde", "sich verlaufen", "es schaffen", "übernachten"]},
   {"label": "Schule und Studium", "items": ["der Workshop", "vertreten", "die Exkursion", "die Vorlesung", "das Lehramt", "spontan"]},
   {"label": "Einkaufen und Weihnachten", "items": ["das Einkaufszentrum", "auf der Suche nach", "liegen lassen", "abholen", "der Glühweinstand", "gemütlich"]},
   {"label": "Sonstiges", "items": ["es regnet zwar, aber", "frei machen", "einigermaßen", "langweilig", "gelegen kommen", "öfters", "verwandt", "gläubig", "katholisch / evangelisch"]}]},
 pronunciation={"focus": "Ortsnamen in Westfalen", "explanation": "Many place names in Westphalia have unusual spellings: the e after a vowel can make it long, as in the Dutch tradition: Coesfeld [ˈkoːsfɛlt], Soest [zoːst]. Some names end in -dorf, -hausen, -heim, -feld. The stress is usually on the first part: RECK-ling-hau-sen, WA-ren-dorf, TELG-te.",
  "items": [{"de": "Recklinghausen", "note": "RECK-ling-hau-sen"}, {"de": "Warendorf", "note": "WA-ren-dorf"}, {"de": "Telgte", "note": "TELG-te"}, {"de": "Soest", "note": "[zoːst] – long o"}],
  "task": "Sagen Sie: „Ich komme aus Recklinghausen. Das liegt eine Dreiviertelstunde von Münster entfernt.“"},
 real_life=[{"title": "Auf dem Weihnachtsmarkt", "context": "Smalltalk am Glühweinstand. / Small talk at a mulled-wine stall.", "lines": [
   {"speaker": "Tom", "text": "Sind Sie aus Münster?"}, {"speaker": "Frau Berg", "text": "Nein, wir sind von außerhalb. Wir kommen aus Warendorf."},
   {"speaker": "Tom", "text": "Wo liegt das denn?"}, {"speaker": "Frau Berg", "text": "Etwa 25 Kilometer von hier, eine halbe Stunde mit dem Bus."},
   {"speaker": "Tom", "text": "Und wie gefällt Ihnen der Markt?"}, {"speaker": "Frau Berg", "text": "Sehr gemütlich! Nur unsere Geschenke haben wir im Laden liegen lassen. Die holen wir gleich ab."}]},
  {"title": "Verlaufen", "context": "Eine Touristin fragt nach dem Weg. / A tourist asks the way.", "lines": [
   {"speaker": "Touristin", "text": "Entschuldigung, ich habe mich verlaufen. Wo ist der Dom?"}, {"speaker": "Passant", "text": "Gehen Sie hier geradeaus, dann um die Ecke. Das ist fünf Minuten entfernt."},
   {"speaker": "Touristin", "text": "Vielen Dank! Das kommt mir sehr gelegen – ich habe nicht viel Zeit."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Exkursion", "field trip"], ["die Vorlesung", "lecture"], ["übernachten", "to stay overnight"], ["abholen", "to pick up"], ["verwandt", "related"], ["gläubig", "religious"], ["sich verlaufen", "to get lost"], ["einigermaßen", "reasonably"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Woher? Was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie weit ist Person 1 von zu Hause entfernt?", "options": ["20 Kilometer", "200 Kilometer", "2 Kilometer"], "answer": 0, "explain": "„20 Kilometer von hier.“", "t": t("20 Kilometer")},
   {"q": "Bis wann bleibt Person 3 in Münster?", "options": ["bis halb fünf", "bis morgen", "bis acht Uhr"], "answer": 0, "explain": "„Bis halb fünf.“", "t": t("Bis halb fünf")},
   {"q": "Warum kauft Person 4 in Münster ein?", "options": ["Ihr Ort ist zu klein zum Shoppen.", "Es ist billiger.", "Sie arbeitet hier."], "answer": 0, "explain": "„… nicht so groß wie Münster …“", "t": t("nicht so gut shoppen")},
   {"q": "Wo übernachten die Niederländer?", "options": ["in einem Hotel", "bei Freunden", "im Zelt"], "answer": 0, "explain": "„In einem Hotel in der Stadt.“", "t": t("In einem Hotel")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Die Schülerinnen kommen aus Thüringen.", "answer": True, "explain": "„… kommen aus Thüringen …“", "t": t("aus Thüringen")},
   {"q": "Recklinghausen liegt drei Stunden von Münster entfernt.", "answer": False, "explain": "„Eine Dreiviertelstunde …“", "t": t("Dreiviertelstunde")},
   {"q": "Den Niederländern gefällt der Weihnachtsmarkt.", "answer": True, "explain": "„Es ist sehr gemütlich …“", "t": t("sehr gemütlich")},
   {"q": "Person 10 kommt ursprünglich aus Münster.", "answer": False, "explain": "„… aber ich komme aus Berlin.“", "t": t("aus Berlin")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Herkunft und Lage", "instruction_de": "Ergänzen Sie aus, in, zwischen oder von.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich komme ___ Dortmund.", "answers": ["aus"], "explain": "Herkunft: aus."},
   {"q": "Das liegt ___ Münster und Dortmund.", "answers": ["zwischen"], "explain": "zwischen + Dativ."},
   {"q": "Ich wohne ___ Telgte.", "answers": ["in"], "explain": "Wohnort: in."},
   {"q": "Das ist 20 Kilometer ___ hier.", "answers": ["von"], "explain": "von hier."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Reflexivpronomen", "instruction_de": "Ergänzen Sie uns, mich oder dich.", "instruction_en": "Fill in.", "items": [
   {"q": "Wir haben ___ verlaufen.", "answers": ["uns"], "explain": "wir – uns."},
   {"q": "Ich habe ___ in der Altstadt verlaufen.", "answers": ["mich"], "explain": "ich – mich."},
   {"q": "Hast du ___ verlaufen?", "answers": ["dich"], "explain": "du – dich."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Zeit", "instruction_de": "Ergänzen Sie bis, in oder seit.", "instruction_en": "Fill in bis, in or seit.", "items": [
   {"q": "Wir bleiben ___ halb fünf.", "answers": ["bis"], "explain": "Endpunkt: bis."},
   {"q": "___ einer Stunde geht's zurück.", "answers": ["In"], "explain": "Zukunft: in."},
   {"q": "Ich warte schon ___ einer Dreiviertelstunde.", "answers": ["seit"], "explain": "seit + Dativ."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["her?", "Wo", "Sie", "kommen"], "answer": "Wo kommen Sie her?", "alt": []},
   {"words": ["von außerhalb.", "Wir", "sind"], "answer": "Wir sind von außerhalb.", "alt": []},
   {"words": ["im Laden", "Wir", "liegen lassen.", "die Geschenke", "haben"], "answer": "Wir haben die Geschenke im Laden liegen lassen.", "alt": []},
   {"words": ["verlaufen.", "Wir", "uns", "haben"], "answer": "Wir haben uns verlaufen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Dann kommen wir ja ganz gelegen.“", "options": ["Wir kommen zur richtigen Zeit.", "Wir kommen zu spät.", "Wir liegen im Bett."], "answer": 0, "explain": "gelegen kommen = passend sein.", "t": t("gelegen")},
   {"q": "„Wir sind von außerhalb.“", "options": ["Wir kommen nicht aus dieser Stadt.", "Wir sind draußen.", "Wir sind Ausländer."], "answer": 0, "explain": "= von einem anderen Ort.", "t": t("von außerhalb")},
   {"q": "„Geht einigermaßen.“", "options": ["Es ist okay, nicht super.", "Es ist fantastisch.", "Es ist ganz schlecht."], "answer": 0, "explain": "einigermaßen = ziemlich, mittelmäßig.", "t": t("einigermaßen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Ausflug in die Stadt", "instruction_de": "Schreiben Sie 80–100 Wörter über einen Ausflug in eine andere Stadt: Woher kommen Sie? Wie weit ist das? Was haben Sie gemacht?", "instruction_en": "Write 80–100 words about a trip to another town.",
   "items": [{"q": "Herkunft – Entfernung – Aktivitäten – Rückweg"}],
   "model": "Letzten Samstag bin ich mit zwei Freundinnen nach Münster gefahren. Wir wohnen in Telgte, das liegt nur etwa 15 Kilometer von Münster entfernt, eine halbe Stunde mit dem Bus. Zuerst waren wir auf dem Weihnachtsmarkt und haben Glühwein getrunken. Danach waren wir auf der Suche nach Geschenken für unsere Familien. Ich habe ein Buch gekauft, aber im Café liegen lassen! Zum Glück konnte ich es eine Stunde später abholen. Auf dem Rückweg haben wir uns in der Altstadt verlaufen, aber wir haben den Bus gerade noch geschafft."}],
 speaking_mission={"goal": "Interview-Spiel: Sie sind Reporter auf einem Markt. Fragen Sie drei Personen, woher sie kommen und was sie hier machen. / Be a reporter.",
  "prep": ["Woher kommen Sie?", "Wo liegt das? Wie weit ist das?", "Was machen Sie heute hier?"],
  "starters": ["Wir sind von außerhalb und …", "Wo kommen Sie her?", "Das liegt wo?", "Wie lange bleiben Sie?", "Viel Spaß noch und danke schön!"],
  "checklist": ["I asked about origin and distance.", "I used aus / in / zwischen / von.", "I used bis / in / seit with time.", "I said thank you and goodbye."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich komme ___ Berlin.", "a": "aus"}, {"q": "Wie viele Minuten sind eine Dreiviertelstunde?", "a": "45"}, {"q": "Wir haben ___ verlaufen.", "a": "uns"},
   {"q": "Was ist eine Vorlesung?", "a": "ein Vortrag an der Uni"}, {"q": "Was bedeutet „verwandt“?", "a": "zur gleichen Familie gehörend"}, {"q": "Partizip von „liegen lassen“?", "a": "liegen lassen"}],
  "can_do": ["I can ask where people are from.", "I can give distances.", "I can talk about a Christmas market visit.", "I can say I'm lost."]},
 sprachmemo={"prompts": ["Woher kommen Sie und wo liegt das?", "Wie weit ist Ihre Arbeit oder Schule entfernt?", "Waren Sie schon einmal auf einem Weihnachtsmarkt?", "Haben Sie sich schon einmal verlaufen?"]},
 culture_note={"title": "Weihnachtsmärkte in Deutschland", "text": "From the end of November until shortly before Christmas, almost every German town has a Christmas market (Weihnachtsmarkt). The oldest ones, in Dresden, Nuremberg and Frankfurt, go back to the 14th and 15th centuries. People meet after work at a mulled-wine stall (Glühweinstand), eat bratwurst, roasted almonds or potato pancakes and buy small presents. Many visitors come from out of town or from neighbouring countries – Dutch tourists are very common in Münster and other cities near the border. Münster even has several Christmas markets at once in its old town."})
