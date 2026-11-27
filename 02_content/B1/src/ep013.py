"""ep013 – How Punctual Are Germans? | Easy German 458"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(13, "Yydu1FrTYT0", "How Punctual Are Germans? | Easy German 458", 684, ads=[(234, 318, "wisst ihr wozu ich nie zu spät komme … vokabel übung … app")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.log(0, "(caption quality)", "(note)", "Older episode with low-quality automatic captions; garbled passages are flagged or left out (see entries).", "medium")
c.U = [
 (H, "Seid ihr auch immer fünf bis zehn Minuten zu spät, so wie ich? Oder seid ihr vielleicht sogar 25 Minuten zu spät, so wie Janusch, fast jeden Tag?"),
 (H, "Wir wollen jetzt mal auf der Straße hier in Berlin herausfinden, ob die Deutschen wirklich so pünktlich sind, wie man es ihnen nachsagt. Los geht's!", unc("ASR before: a short teaser of the role-play at the end ('wieso kommst du zu spät, schon wieder? …') – repeated later, not printed twice")),
 (I, "Sind Sie pünktlich?"), (P(1), "Überpünktlich. Ich komme meistens fünf Minuten vorher."),
 (I, "Bist du pünktlich?"), (P(2), "Bin ich. Meine Frau sagt das andere."),
 (I, "Bist du pünktlich?"), (P(3), "Leider oft nicht.", unc("ASR before/after: 'ja wissen punkt oft … endlich jemanden wirklich möglich ist' – unintelligible")),
 (I, "Seid ihr pünktlich?"), (P(4), "Also ich bin eigentlich gar nicht pünktlich, komme immer zu spät, generell. Aber heute war ich auf die Minute pünktlich."), (I, "Erzählt uns diese Situation!"),
 (P(4), "Ich habe einen Freund seit zwei Jahren das erste Mal wieder gesehen, und wir hatten uns für 18:30 Uhr verabredet."),
 (P(4), "Ich wäre wahrscheinlich zu spät gekommen, war dann aber zu faul, die öffentlichen Verkehrsmittel zu benutzen, habe ein Taxi genommen und kam um 18:29 Uhr vor seiner Haustür an."),
 (P(5), "Ob ich pünktlich bin? Selten, ehrlich gesagt. Ich bin immer ein bisschen spät dran und komme dann so in der letzten Minute irgendwo an."),
 (I, "Sind die Deutschen pünktlich? Wo kommst du her?"), (P(6), "Aus Pakistan."), (I, "Sind die Leute in Pakistan auch so?", unc("ASR: 'es kam dass pakistan sind leute in pakistan auch sein ja so' – partly reconstructed")),
 (P(6), "Das Problem ist halt mein Zeitmanagement. Ich versuche immer, pünktlich zu sein, aber ich schaffe es oft nicht."),
 (P(6), "Weil ich denke: Okay, ich mache jetzt noch mal das und das, und dann fahre ich los. Und dann fahre ich zu spät los."),
 (I, "Wann ist es noch pünktlich, und wann ist es schon zu spät?"), (P(7), "Bis zu fünf Minuten ist noch pünktlich, und danach ist zu spät."),
 (P(8), "15 Minuten sind okay. Also bis eine Viertelstunde nach dem vereinbarten Moment ist es eigentlich noch okay. Das akademische Viertel. Danach ist es schwierig.", unc("ASR: 'danach es schmerze' – last word uncertain")),
 (P(9), "15 Minuten ist für mich in Ordnung. Danach wird es so ein bisschen unhöflich."),
 (P(10), "Zehn Minuten Verspätung ist im Rahmen, über eine Viertelstunde nicht so. Und pünktlich ist einfach, dann da zu sein, wenn man sich verabredet hat.", unc("ASR: 'zehn minuten verspätung ist jemand unguten über viertelstunde so'")),
 (P(11), "Ich bin immer eine Viertelstunde vorher da, normalerweise. Und ich würde sagen, eine Viertelstunde danach ist es zu spät."),
 (P(12), "Also wenn ich irgendwo pünktlich sein will und es ist was Offizielles, Wichtiges, dann bin ich schon fünf Minuten vorher da.", unc("ASR: 'wenn ich irgendwo endlich sein will und es ist nichts offizielles wichtiges' – 'nichts' contradicts the rest; reading uncertain")),
 (P(12), "Wenn es nicht so offiziell ist, dann bin ich mal 20 Minuten zu spät oder so. Also es kommt darauf an, wo man hingeht.", unc("ASR: 'ein wenig offiziell bist dann bist du mir halten er 20 minuten oder so'")),
 (P(13), "Also jetzt bei einem Freund ist es entspannt. Da ist es nicht schlimm, wenn man halt auch mal länger zu spät kommt, wenn man einen Grund dafür hatte vielleicht."),
 (P(13), "Aber sonst, also im Zeitrahmen: Eine Stunde ist schon nicht so angenehm, weil dann wartet ja jemand so lange."),
 (P(14), "Also wir sind Menschen, die die Pünktlichkeit lieben. Unpünktlichkeit kann ich auch von anderen Leuten überhaupt nicht haben. Wir sind lieber ein bisschen früher als zu spät.", unc("ASR: 'die pünktlichkeit liegen um pünktlichkeit kann ich auch von andere leute überhaupt nicht habe' – reconstructed")),
 (I, "Und stell dir vor, du wartest auf deinen Freund, und der ist zehn Minuten, 15 Minuten, 20 Minuten zu spät. Was geht in deinem Kopf vor?", unc("ASR: 'du wartest auf deinen traurig und das ist in zehn minuten 15 minuten 20 minuten 22 minuten'")),
 (P(10), "Also, wie gesagt, so ab zehn, 15 Minuten würde ich erwarten, dass er sich mal meldet und Bescheid sagt, warum er zu spät kommt oder wann er kommt. Und wenn er das nicht macht, dann würde ich schnell etwas ungeduldig werden.", unc("ASR: 'dass es sich mal mädels ja und bescheid sagt … oder wasser kommt'")),
 (P(5), "Ich würde halt abhauen, wenn niemand kommt und ich niemanden erreiche.", unc("ASR: 'ich wird halt abbauen wenn niemand kommt und ich niemandem bereich'")),
 (P(15), "Ich würde vielleicht ein bisschen warten, würde mir Sorgen machen, ob etwas passiert ist, oder würde mich melden bei der Person."),
 (P(16), "Ja, dann ärgere ich mich. Aber es kommt dann eben darauf an, ob es eine Erklärung gibt fürs Zuspätkommen, oder ob es einfach, ja, wie soll ich sagen, Schlamperei ist."),
 (P(16), "Wenn es einen richtigen Grund gibt, zu spät zu kommen, zum Beispiel, weil die Bahn nicht rechtzeitig gekommen ist, dann kann man ja nichts dafür. Dann ist es okay."),
 (P(17), "Ja, Warten fällt einem immer schwer. Aber meistens, wenn ich dann noch da bin, dann habe ich die Person sehr gerne, und dann verzeihe ich diesem Menschen auch."),
 (P(18), "Kommt auf den Freund drauf an. Also, man kennt ja seine Pappenheimer, und dann weiß man halt: Okay, der kommt immer zu spät."),
 (P(18), "Also ich habe auch ein paar Freunde, da sage ich halt immer so: Hey, komm eine halbe Stunde vorher. Also man sagt einfach: Wir treffen uns um halb, und dann weißt du, dass er eine halbe Stunde später da ist.", unc("ASR: 'also man sagt einfach betreffen und zum halb' – reconstructed")),
 (P(18), "Aber es kommt wirklich auf den Freund drauf an. Wenn ich weiß, der ist normalerweise pünktlich, dann denke ich: Entweder ist was passiert, ruf irgendwann mal an. Aber meistens kennt man ja eigentlich seine Freunde."),
 (P(19), "Ich weiß es schon, weil ich ihn kenne. Aber ja, es ist gut, wenn man vorher Bescheid sagt.", unc("ASR before: 'und weist die kommt wirklich die kann mich glücklich wenn er eine halbe stunde zu spät kommt' – unintelligible")),
 (J, "Dann lass uns ganz kurz ein kleines Theater spielen. Ich komme zu spät, und du bist sauer, und wir gucken, wie sich das entwickelt. Du fängst an mit dem Satz: Warum kommst du zu spät?", unc("ASR: 'ein im kurtheater spielen dh … mitnehmen'")),
 (P(20), "Warum bist du so spät gekommen?"), (J, "Wieso zu spät? Es ist 20:05 Uhr."), (P(20), "Ja, wir waren aber um sieben verabredet. Das sind 65 Minuten!", unc("ASR: 'wir waren aber um heizung verabredet das sind 50 minuten' – time and number uncertain")),
 (J, "Oh ja. Aber du hast dich nicht gelangweilt, weil du konntest was lesen oder Kaffee trinken oder so.", unc("ASR: 'aber du hast nicht durch nicht gelang weil du könntest was lesen oder kaffee trinken oder kim'")),
 (P(20), "Okay, das ist jetzt mein dritter Kaffee, und inzwischen habe ich keine mobilen Daten mehr, und zum Lesen hatte ich nichts."), (J, "Aber zumindest hast du eine gute Lebenserfahrung: zu warten."),
 (P(21), "Wo kommst du jetzt her? Mein Gott, ich warte seit einer Ewigkeit! Sag mal, geht's dir noch gut?"), (J, "Ja, wieso? Was hast du denn?"),
 (P(21), "Das ist eine Stunde! Habe ich nichts Besseres zu tun, als hier herumzustehen, oder was glaubst du überhaupt? Warum hast du kein Bier mitgebracht, wenn du so spät bist, Alter?"),
 (J, "Schade, dass ich nicht daran gedacht habe. Nächstes Mal denke ich dran."), (P(21), "Du hättest aber wenigstens beim Späti vorbeigehen können, wenn ich schon so lange warte!", unc("ASR: 'also hätte sich aber später vorbeigehen können wenigstens warte ich schon so lange' – 'Späti' (Berlin corner shop) is a reconstruction")),
 (P(22), "Okay. Wieso kommst du zu spät, schon wieder?"), (J, "Ja, aber komm, es ist zwanzig nach fünf."), (P(22), "Wir hatten zwanzig nach vier."),
 (J, "Ja, das stimmt. Aber pass auf: Ich habe jemanden getroffen, und wir haben die Zeit vergessen.", unc("ASR: 'ich habe jemanden getroffen und wir haben nicht vergessen ich habe diesen erreger gehst'")),
 (J, "Ich dachte, du bist eine Persönlichkeit, die sich auch selber unterhalten kann. Du kannst lesen, du kannst Kaffee trinken. Mein Gott, du kannst einmal so ein bisschen warten auf andere Leute."),
 (P(22), "Aber doch nicht, wenn ich jetzt hier mitten im Regen stehe!"), (J, "Ja, das stimmt."),
 (P(23), "Ja, also nächstes Mal bitte wirklich ein bisschen pünktlicher. Du hast ja gesagt, du kommst in zwei Minuten, und dann wollten wir los, und dann kommst du halt doch später. Man denkt so, du wartest …"),
 (J, "Ja, es tut mir leid. Ich habe jemanden getroffen, den ich lange nicht gesehen habe, und dann haben wir ein bisschen gequatscht. Und dann habe ich euch die Message geschickt, und dann habe ich noch einen getroffen, mit dem ich wieder ein bisschen gequatscht habe."),
 (J, "Ja, es tut mir leid. Aber was willst du machen?"), (P(23), "Na ja, aber das ist jetzt eine Erklärung. Das ist eine Erklärung. Also das würde ich jetzt nicht mehr so schlimm finden. Das passiert mir auch."), (J, "Und das ist schön. Danke sehr! Wir kommen gut miteinander aus."),
 (H, "Wart ihr überrascht, dass die Deutschen gar nicht so pünktlich sind, wie man immer sagt? Aber auch, dass sie so pünktlich sind, wie wir es annehmen? Ach doch, beides. Hängt nämlich davon ab, was man eigentlich für pünktlich hält und was nicht."),
 (H, "Ich glaube, in Deutschland ist es so: Alles, was fünf Minuten zu spät ist, ist noch in Ordnung. Aber ich denke, in anderen Ländern ist das ein bisschen anders, und das wollen wir jetzt von euch hören."),
 (H, "Was ist denn für euch pünktlich und was nicht? Wenn ihr euch verabredet: Was wäre für euch normal? Wenn dann eure Freundin eine halbe Stunde später kommt, ist das okay oder nicht? Schreibt uns mal einen Kommentar, gerne auf Deutsch!"),
 (H, "Und natürlich laden wir euch wieder ein, ein Mitglied zu werden im Easy German Club. Als Mitglied könnt ihr zum Beispiel mit mir sonntagabends zum Tatort chatten, oder ihr kriegt auch interaktive Übungen zu dieser Episode und zu allen anderen. Danke, Janusch, für diese tollen Interviews!"),
]
for a in [(89, "uns für 18.30 verabredet", "uns für 18:30 Uhr verabredet", "Time format", "high"), (96, "kam um 18 29 vor seiner haustür", "kam um 18:29 Uhr vor seiner Haustür an", "Time format", "high"),
          (151, "das akademische viertel", "Das akademische Viertel", "Fixed term (15 minutes' grace at German universities)", "high"), (379, "schlamperei", "Schlamperei", "Capitalisation", "high"),
          (397, "man kennt ja seine pappenheimer", "man kennt ja seine Pappenheimer", "Idiom", "high"), (581, "die messe geschickt", "die Message geschickt", "ASR", "medium"),
          (655, "sonntags abends zum tatort chatten", "sonntagabends zum Tatort chatten", "TV series 'Tatort'", "high")]:
    c.log(*a)
V = c.vocab
V("pünktlich", "Adj.", "punctual, on time", "Sind Sie pünktlich?", "Der Zug ist pünktlich angekommen.", group="Zeit", note="die Pünktlichkeit; unpünktlich")
V("jdm. etwas nachsagen", "Ausdruck", "to say sth. about sb. (a reputation)", "ob die Deutschen wirklich so pünktlich sind, wie man es ihnen nachsagt", "Man sagt den Berlinern nach, dass sie direkt sind.", level="expression", group="Kommunikation")
V("überpünktlich", "Adj.", "extremely punctual, early", "Überpünktlich.", "Meine Oma ist immer überpünktlich.", level="extra", group="Zeit")
V("sich verabreden", "Verb, refl.", "to arrange to meet", "wir hatten uns für 18:30 Uhr verabredet", "Wollen wir uns für Samstag verabreden?", group="Zeit", forms="verabredet sich – hat sich verabredet", note="die Verabredung = appointment, date")
V("öffentliche Verkehrsmittel", "Nomen (Pl.)", "public transport", "die öffentlichen Verkehrsmittel zu benutzen", "In Berlin nutze ich nur öffentliche Verkehrsmittel.", article="die", plural="(Plural)", level="expression", group="Verkehr")
V("spät dran sein", "Ausdruck (ugs.)", "to be running late", "Ich bin immer ein bisschen spät dran", "Beeil dich, wir sind spät dran!", level="expression", group="Zeit")
V("Zeitmanagement", "Nomen", "time management", "Das Problem ist halt mein Zeitmanagement.", "Gutes Zeitmanagement ist im Studium wichtig.", article="das", plural="–", group="Zeit")
V("schaffen", "Verb", "to manage (to do)", "aber ich schaffe es oft nicht", "Schaffst du es bis acht Uhr?", group="Zeit", forms="schafft – hat geschafft")
V("Viertelstunde", "Nomen", "quarter of an hour", "Also bis eine Viertelstunde nach dem vereinbarten Moment", "Der Bus kommt in einer Viertelstunde.", article="die", plural="die Viertelstunden", group="Zeit")
V("vereinbart", "Adj. (Partizip)", "agreed, arranged", "nach dem vereinbarten Moment", "Wir treffen uns am vereinbarten Ort.", group="Zeit", note="vereinbaren = to agree on")
V("unhöflich", "Adj.", "impolite, rude", "Danach wird es so ein bisschen unhöflich.", "Es ist unhöflich, ständig aufs Handy zu schauen.", group="Verhalten")
V("Verspätung", "Nomen", "delay, lateness", "Zehn Minuten Verspätung ist im Rahmen", "Der Zug hat 20 Minuten Verspätung.", article="die", plural="die Verspätungen", group="Zeit", colloc="Verspätung haben")
V("es kommt darauf an", "Ausdruck", "it depends", "Also es kommt darauf an, wo man hingeht.", "Ob wir grillen? Es kommt aufs Wetter an.", level="expression", group="Kommunikation")
V("Grund", "Nomen", "reason", "wenn man einen Grund dafür hatte vielleicht", "Gibt es einen Grund für deine Verspätung?", article="der", plural="die Gründe", group="Kommunikation", note="Recycled from chapter 1")
V("sich melden", "Verb, refl.", "to get in touch", "würde mich melden bei der Person", "Melde dich, wenn du angekommen bist!", group="Kommunikation", forms="meldet sich – hat sich gemeldet")
V("Bescheid sagen", "Ausdruck", "to let sb. know", "es ist gut, wenn man vorher Bescheid sagt", "Sag mir bitte Bescheid, wenn du später kommst.", level="expression", group="Kommunikation")
V("ungeduldig", "Adj.", "impatient", "dann würde ich schnell etwas ungeduldig werden", "Die Kunden wurden langsam ungeduldig.", group="Verhalten", note="die Ungeduld (chapter 7)")
V("sich Sorgen machen", "Ausdruck", "to worry", "würde mir Sorgen machen, ob etwas passiert ist", "Mach dir keine Sorgen!", level="expression", group="Gefühle", colloc="sich Sorgen machen um + Akk.")
V("sich ärgern", "Verb, refl.", "to be annoyed", "Ja, dann ärgere ich mich.", "Ich ärgere mich über den Stau.", group="Gefühle", forms="ärgert sich – hat sich geärgert", colloc="sich ärgern über + Akk.")
V("Schlamperei", "Nomen (ugs.)", "sloppiness", "oder ob es einfach, ja, wie soll ich sagen, Schlamperei ist", "Diese Fehler sind reine Schlamperei.", article="die", plural="–", level="extra", group="Verhalten")
V("rechtzeitig", "Adj.", "in time, on time", "weil die Bahn nicht rechtzeitig gekommen ist", "Ich bin rechtzeitig zum Film gekommen.", group="Zeit")
V("nichts dafür können", "Ausdruck", "not to be to blame", "dann kann man ja nichts dafür", "Ich kann nichts dafür, dass der Bus zu spät war.", level="expression", group="Kommunikation")
V("schwerfallen", "Verb, trennbar (+ Dat.)", "to be difficult for sb.", "Ja, Warten fällt einem immer schwer.", "Früh aufzustehen fällt mir schwer.", group="Gefühle", forms="fällt schwer – ist schwergefallen")
V("verzeihen", "Verb (+ Dat.)", "to forgive", "und dann verzeihe ich diesem Menschen auch", "Kannst du mir verzeihen?", group="Gefühle", forms="verzeiht – hat verziehen")
V("seine Pappenheimer kennen", "Redewendung", "to know one's people (and their habits)", "man kennt ja seine Pappenheimer", "Ich kenne meine Pappenheimer – die kommen nie pünktlich.", level="expression", group="Redewendungen")
V("seit einer Ewigkeit", "Ausdruck", "for ages", "ich warte seit einer Ewigkeit!", "Wir haben uns seit einer Ewigkeit nicht gesehen.", level="expression", group="Zeit")
V("quatschen", "Verb (ugs.)", "to chat", "und dann haben wir ein bisschen gequatscht", "Wir haben stundenlang gequatscht.", group="Kommunikation", forms="quatscht – hat gequatscht")
V("miteinander auskommen", "Ausdruck", "to get along (with each other)", "Wir kommen gut miteinander aus.", "Die Nachbarn kommen gut miteinander aus.", level="expression", group="Beziehungen", forms="kommt aus – ist ausgekommen")
c.grammar_new("indirekte_fragen", "Indirekte Fragen: ob, wann, warum, wo", "Indirect questions: ob and question words",
 "An indirect question is a question inside another sentence, often after: Es kommt darauf an, …; Ich weiß nicht, …; Wir wollen herausfinden, …; Sag mir, … Yes/no questions become ob-clauses; W-questions keep their question word. In both cases the conjugated verb goes to the END.",
 {"head": ["direkte Frage", "indirekte Frage"], "rows": [["Sind die Deutschen pünktlich?", "Wir wollen herausfinden, ob die Deutschen pünktlich sind."], ["Gibt es eine Erklärung?", "Es kommt darauf an, ob es eine Erklärung gibt."], ["Wohin geht man?", "Es kommt darauf an, wo man hingeht."], ["Warum kommt er zu spät?", "Er soll Bescheid sagen, warum er zu spät kommt."]]},
 ["ob die Deutschen wirklich so pünktlich sind, wie man es ihnen nachsagt", "Aber es kommt dann eben darauf an, ob es eine Erklärung gibt fürs Zuspätkommen", "Also es kommt darauf an, wo man hingeht."],
 ["Weißt du, wann der Film anfängt?", "Ich frage mich, ob er noch kommt.", "Kannst du mir sagen, wo der Bahnhof ist?"],
 "No question word order in indirect questions: Weißt du, wann der Zug kommt? (not: *wann kommt der Zug*). And ob (whether), not wenn, for yes/no questions.",
 [{"q": "Ich weiß nicht, ___ er heute kommt. (yes/no)", "a": "ob"}, {"q": "Kannst du mir sagen, wann der Kurs ___? (anfangen)", "a": "anfängt"}, {"q": "Es kommt darauf an, ___ wir uns treffen. (where)", "a": "wo"}])
c.grammar_new("kausal", "Gründe nennen: weil, denn, deshalb, deswegen", "Giving reasons: weil, denn, deshalb, deswegen",
 "To give a reason, use weil (verb at the end), denn (normal word order, position 0) or a main clause with deshalb/deswegen (consequence; verb directly after it). In spoken German you often hear weil with main-clause word order (weil dann wartet ja jemand) – this is very common in speech but not correct in writing.",
 {"head": ["Wort", "Wortstellung", "Beispiel"], "rows": [["weil", "Verb am Ende", "…, weil die Bahn nicht rechtzeitig gekommen ist."], ["denn", "Position 0 – normale Stellung", "…, denn die Bahn ist nicht gekommen."], ["deshalb / deswegen", "Position 1 – Verb danach", "Die Bahn war spät, deshalb bin ich zu spät."], ["gesprochen", "weil + Hauptsatz (nur mündlich)", "…, weil dann wartet ja jemand."]]},
 ["zum Beispiel, weil die Bahn nicht rechtzeitig gekommen ist", "Ich weiß es schon, weil ich ihn kenne.", "weil dann wartet ja jemand so lange"],
 ["Ich habe ein Taxi genommen, weil ich keine Zeit hatte.", "Ich komme später, denn mein Bus hat Verspätung.", "Er kommt immer zu spät, deshalb sage ich ihm eine frühere Uhrzeit."],
 "deshalb is followed by the verb: Deshalb bin ich zu spät (not: *Deshalb ich bin zu spät*).",
 [{"q": "Ich bin spät, ___ der Zug Verspätung hatte. (verb at the end)", "a": "weil"}, {"q": "Es regnet, ___ nehme ich den Bus.", "a": "deshalb"}, {"q": "Ich warte, ___ ich habe Zeit.", "a": "denn"}])
c.grammar_new("zeitangaben", "Zeitangaben: vorher, danach, seit, um, halb", "Time expressions: vorher, danach, seit, um, halb",
 "Useful time expressions: um 18:30 Uhr (exact time), eine Viertelstunde vorher (before) / danach (after), seit + Dativ (since, for – still ongoing: seit einer Ewigkeit, seit zwei Jahren), vor + Dativ (ago: vor zwei Jahren). Informal clock times: halb sieben = 6:30; zwanzig nach vier = 4:20; Viertel vor acht = 7:45.",
 {"head": ["Ausdruck", "Bedeutung", "Beispiel"], "rows": [["um + Uhrzeit", "at", "Wir sind um 18:30 Uhr verabredet."], ["vorher / danach", "before / after", "Ich bin fünf Minuten vorher da."], ["seit + Dativ", "for (still now)", "Ich warte seit einer Ewigkeit."], ["vor + Dativ", "ago", "Ich habe ihn vor zwei Jahren gesehen."], ["halb / Viertel nach / vor", "clock times", "halb fünf = 4:30; zwanzig nach vier = 4:20"]]},
 ["Ich komme meistens fünf Minuten vorher.", "ich warte seit einer Ewigkeit!", "Ja, aber komm, es ist zwanzig nach fünf."],
 ["Der Kurs beginnt um Viertel nach neun.", "Ich lerne seit drei Monaten Deutsch.", "Wir treffen uns um halb acht – also um 7:30 Uhr."],
 "halb acht = 7:30, not 8:30! German counts towards the next hour.",
 [{"q": "Ich wohne ___ fünf Jahren in Berlin. (still now)", "a": "seit"}, {"q": "halb neun = ___ Uhr", "a": "8:30"}, {"q": "Ich war ___ zwei Wochen in Wien. (ago)", "a": "vor"}])
t = c.t
c.write(
 title_de="Wie pünktlich sind die Deutschen?", title_en="Punctuality, lateness and excuses",
 hook="Five minutes early, the 'academic quarter' or one hour late? Germans are famous for punctuality – but are they really? Berliners talk about their time management, what counts as late, how they react when friends keep them waiting, and Janusch acts out a very late arrival in a funny role-play.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über Pünktlichkeit und Verspätung sprechen.", "en": "I can talk about punctuality and lateness."},
  {"de": "Ich kann mich entschuldigen und Gründe nennen (weil, denn, deshalb).", "en": "I can apologise and give reasons."},
  {"de": "Ich kann indirekte Fragen mit ob und Fragewörtern bilden.", "en": "I can form indirect questions with ob and question words."},
  {"de": "Ich kann Uhrzeiten und Zeitangaben sicher verwenden.", "en": "I can use clock times and time expressions confidently."},
  {"de": "Ich kann ausdrücken, wie ich mich beim Warten fühle.", "en": "I can express how I feel when I have to wait."}],
 toc={"kommunikation": ["sich entschuldigen", "Gründe nennen", "sich beschweren"], "wortschatz": ["Zeit und Pünktlichkeit", "Gefühle beim Warten", "Kommunikation"], "grammatik": ["indirekte Fragen (ob, wo, warum)", "weil, denn, deshalb", "Zeitangaben"], "aussprache": ["Uhrzeiten sprechen"], "landeskunde": "Das akademische Viertel", "film": "How Punctual Are Germans?"},
 meet_episode={"intro": "The host admits she is often five to ten minutes late – and Janusch often 25. Easy German asks people in Berlin whether they are punctual, from when on it counts as late, and how they react when a friend keeps them waiting. At the end Janusch plays the late friend in a role-play with several passers-by.",
  "speakers": ["Janusch"], "format": "Street interviews and improvised role-plays; older episode with low-quality automatic captions (flagged passages).",
  "before_watch": ["Are you usually punctual?", "From how many minutes is it 'late' in your culture?", "What do you say when you arrive late?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the main question?", "options": ["Are Germans punctual?", "What time do Germans eat?", "Do Germans like trains?"], "answer": 0},
   {"q": "What happens at the end of the video?", "options": ["Role-plays: Janusch arrives late", "A train arrives", "An interview with a teacher"], "answer": 0},
   {"q": "What is the host's conclusion?", "options": ["It depends on what you consider punctual.", "All Germans are always on time.", "Germans are always late."], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "How did Person 4 manage to be on time today?", "options": ["She took a taxi.", "She ran.", "She left very early."], "answer": 0, "t": t("habe ein Taxi genommen")},
   {"q": "What is Person 6's problem?", "options": ["His time management", "His bike", "His job"], "answer": 0, "t": t("mein Zeitmanagement")},
   {"q": "Up to how many minutes is still OK for Person 8?", "options": ["A quarter of an hour", "Five minutes", "One hour"], "answer": 0, "t": t("eine Viertelstunde nach dem vereinbarten Moment")},
   {"q": "What trick does Person 18 use with late friends?", "options": ["He tells them an earlier time.", "He leaves after five minutes.", "He calls them every minute."], "answer": 0, "t": t("komm eine halbe Stunde vorher")},
   {"q": "What is Janusch's excuse in the last role-play?", "options": ["He met people and chatted.", "His train was late.", "He was ill."], "answer": 0, "t": t("dann haben wir ein bisschen gequatscht")}]}},
 vocab_map={"title": "Pünktlich oder zu spät?", "groups": [
   {"label": "Zeit", "items": ["pünktlich", "überpünktlich", "die Verspätung", "rechtzeitig", "die Viertelstunde", "spät dran sein", "seit einer Ewigkeit"]},
   {"label": "Verabredungen", "items": ["sich verabreden", "vereinbart", "Bescheid sagen", "sich melden", "das Zeitmanagement", "schaffen"]},
   {"label": "Gefühle beim Warten", "items": ["ungeduldig", "sich ärgern", "sich Sorgen machen", "schwerfallen", "verzeihen"]},
   {"label": "Ausreden", "items": ["der Grund", "nichts dafür können", "die Schlamperei", "quatschen", "es kommt darauf an"]}]},
 pronunciation={"focus": "Uhrzeiten sprechen", "explanation": "Official times are read with Uhr: 18:30 = achtzehn Uhr dreißig. In everyday speech people use halb, Viertel and nach/vor: halb sieben (6:30), Viertel nach fünf (5:15), zwanzig nach vier (4:20), Viertel vor acht (7:45). Stress the number: ZWANzig nach VIER.",
  "items": [{"de": "18:29 Uhr", "note": "achtzehn Uhr neunundzwanzig"}, {"de": "halb sieben", "note": "6:30"}, {"de": "zwanzig nach vier", "note": "4:20"}, {"de": "Viertel vor acht", "note": "7:45"}],
  "task": "Lesen Sie die Uhrzeiten auf zwei Arten: 8:15, 9:30, 17:45, 20:05. / Read the times in two ways."},
 real_life=[{"title": "Ich komme später", "context": "Eine Freundin ruft an. / A friend calls.", "lines": [
   {"speaker": "Aylin", "text": "Hallo Ben, ich bin spät dran. Tut mir leid! Meine Bahn hat 20 Minuten Verspätung."}, {"speaker": "Ben", "text": "Kein Problem, danke, dass du Bescheid sagst. Weißt du, wann du ungefähr da bist?"},
   {"speaker": "Aylin", "text": "Ich denke, um Viertel nach sieben. Ich kann leider nichts dafür."}, {"speaker": "Ben", "text": "Alles gut. Ich trinke schon mal einen Kaffee."}]},
  {"title": "Im Büro", "context": "Ein Mitarbeiter kommt zu spät zur Besprechung. / An employee is late for a meeting.", "lines": [
   {"speaker": "Chefin", "text": "Herr Novak, die Besprechung hat um neun angefangen."}, {"speaker": "Herr Novak", "text": "Entschuldigung, es tut mir sehr leid. Auf der Autobahn war ein Unfall, deshalb stand ich im Stau."},
   {"speaker": "Chefin", "text": "Das kann passieren. Aber bitte melden Sie sich nächstes Mal, wenn Sie später kommen."}, {"speaker": "Herr Novak", "text": "Natürlich. Kann ich kurz fragen, ob ich etwas Wichtiges verpasst habe?"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["pünktlich", "on time"], ["die Verspätung", "delay"], ["sich verabreden", "to arrange to meet"], ["Bescheid sagen", "to let sb. know"], ["ungeduldig", "impatient"], ["verzeihen", "to forgive"], ["rechtzeitig", "in time"], ["quatschen", "to chat"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was sagen die Leute?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was sagt die Frau von Person 2?", "options": ["Dass er nicht pünktlich ist", "Dass er immer zu früh ist", "Nichts"], "answer": 0, "explain": "„Meine Frau sagt das andere.“", "t": t("Meine Frau sagt das andere.")},
   {"q": "Um wie viel Uhr kam Person 4 an?", "options": ["Um 18:29 Uhr", "Um 18:45 Uhr", "Um 19:00 Uhr"], "answer": 0, "explain": "„… kam um 18:29 Uhr vor seiner Haustür an.“", "t": t("um 18:29 Uhr")},
   {"q": "Wann ist es für Person 9 unhöflich?", "options": ["Nach 15 Minuten", "Nach fünf Minuten", "Nach einer Stunde"], "answer": 0, "explain": "„15 Minuten ist für mich in Ordnung. Danach wird es … unhöflich.“", "t": t("Danach wird es so ein bisschen unhöflich")},
   {"q": "Wann ist Zuspätkommen für Person 16 okay?", "options": ["Wenn es einen richtigen Grund gibt, z. B. die Bahn", "Nie", "Immer"], "answer": 0, "explain": "„… weil die Bahn nicht rechtzeitig gekommen ist, dann kann man ja nichts dafür.“", "t": t("weil die Bahn nicht rechtzeitig gekommen ist")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 1 kommt meistens fünf Minuten zu früh.", "answer": True, "explain": "„Ich komme meistens fünf Minuten vorher.“", "t": t("fünf Minuten vorher")},
   {"q": "Person 11 ist normalerweise eine Viertelstunde zu spät.", "answer": False, "explain": "Er ist eine Viertelstunde vorher da.", "t": t("Ich bin immer eine Viertelstunde vorher da")},
   {"q": "Bei Freunden ist es für Person 13 entspannter.", "answer": True, "explain": "„… bei einem Freund ist es entspannt.“", "t": t("bei einem Freund ist es entspannt")},
   {"q": "Im Rollenspiel steht Person 22 im Regen.", "answer": True, "explain": "„… wenn ich jetzt hier mitten im Regen stehe!“", "t": t("mitten im Regen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Indirekte Fragen", "instruction_de": "Ergänzen Sie ob, wo, wann oder warum.", "instruction_en": "Fill in ob, wo, wann or warum.", "items": [
   {"q": "Wir wollen herausfinden, ___ die Deutschen pünktlich sind.", "answers": ["ob"], "explain": "Yes/no question → ob."},
   {"q": "Er soll Bescheid sagen, ___ er zu spät kommt.", "answers": ["warum"], "explain": "Reason → warum."},
   {"q": "Weißt du, ___ der Zug ankommt?", "answers": ["wann"], "explain": "Time → wann."},
   {"q": "Es kommt darauf an, ___ man hingeht.", "answers": ["wo"], "explain": "Place → wo (+ hin)."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "weil, denn, deshalb", "instruction_de": "Ergänzen Sie weil, denn oder deshalb.", "instruction_en": "Fill in weil, denn or deshalb.", "items": [
   {"q": "Ich habe ein Taxi genommen, ___ ich zu faul war.", "answers": ["weil"], "explain": "Verb at the end (war) → weil."},
   {"q": "Die Bahn hatte Verspätung, ___ bin ich zu spät gekommen.", "answers": ["deshalb"], "explain": "Verb directly after → deshalb."},
   {"q": "Ich komme später, ___ ich muss noch arbeiten.", "answers": ["denn"], "explain": "Normal word order → denn."},
   {"q": "Er kommt immer zu spät, ___ sage ich ihm eine frühere Zeit.", "answers": ["deshalb"], "explain": "Consequence → deshalb."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Zeitangaben", "instruction_de": "Ergänzen Sie um, seit, vor oder vorher.", "instruction_en": "Fill in um, seit, vor or vorher.", "items": [
   {"q": "Wir sind ___ halb sieben verabredet.", "answers": ["um"], "explain": "Exact time → um."},
   {"q": "Ich warte ___ einer Stunde!", "answers": ["seit"], "explain": "Still waiting → seit."},
   {"q": "Ich habe ihn ___ zwei Jahren zuletzt gesehen.", "answers": ["vor"], "explain": "ago → vor."},
   {"q": "Ich bin immer fünf Minuten ___ da.", "answers": ["vorher"], "explain": "before (adverb) → vorher."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["darauf an,", "Es kommt", "man hingeht.", "wo"], "answer": "Es kommt darauf an, wo man hingeht.", "alt": []},
   {"words": ["spät dran.", "Ich", "ein bisschen", "bin", "immer"], "answer": "Ich bin immer ein bisschen spät dran.", "alt": []},
   {"words": ["deshalb", "Die Bahn war spät,", "zu spät.", "bin", "ich"], "answer": "Die Bahn war spät, deshalb bin ich zu spät.", "alt": []},
   {"words": ["Bescheid,", "Sag", "wenn", "später kommst.", "du"], "answer": "Sag Bescheid, wenn du später kommst.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Redewendungen", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„Man kennt ja seine Pappenheimer.“", "options": ["Man kennt die Gewohnheiten seiner Leute.", "Man kennt alle Nachbarn.", "Man kennt die Stadt Pappenheim."], "answer": 0, "explain": "= Man weiß, wie die eigenen Freunde/Kollegen sind.", "t": t("seine Pappenheimer")},
   {"q": "„das akademische Viertel“", "options": ["15 Minuten später als angegeben", "ein Stadtteil mit Universität", "eine Prüfung"], "answer": 0, "explain": "An der Uni beginnt eine Vorlesung oft 15 Minuten später (c. t.).", "t": t("Das akademische Viertel")},
   {"q": "„Ich warte seit einer Ewigkeit.“", "options": ["Ich warte schon sehr lange.", "Ich warte für immer.", "Ich warte seit einem Jahr."], "answer": 0, "explain": "Übertreibung: sehr lange.", "t": t("seit einer Ewigkeit")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Eine Entschuldigung", "instruction_de": "Sie kommen 40 Minuten zu spät zu einem Treffen mit einer Freundin. Schreiben Sie eine Nachricht (60–80 Wörter): Entschuldigen Sie sich, nennen Sie einen Grund (weil/denn/deshalb) und fragen Sie indirekt, ob sie noch wartet.", "instruction_en": "Write an apology message (60–80 words).",
   "items": [{"q": "Entschuldigung – Grund – neue Uhrzeit – Frage"}],
   "model": "Liebe Mia, es tut mir wahnsinnig leid! Ich bin heute total spät dran, weil meine S-Bahn wegen einer Störung 30 Minuten stand. Ich kann leider nichts dafür, und mein Handy-Akku war auch noch leer – deshalb konnte ich dir nicht früher Bescheid sagen. Ich bin jetzt am Alexanderplatz und komme um Viertel nach sieben. Kannst du mir sagen, ob du noch im Café bist? Der nächste Kaffee geht natürlich auf mich! Bis gleich, Jana"}],
 speaking_mission={"goal": "Spielen Sie wie Janusch: Eine Person kommt zu spät, die andere ist sauer. / Role-play like Janusch: one person is late, the other is annoyed.",
  "prep": ["Entscheiden Sie: Wer kommt zu spät? Wie spät?", "Sammeln Sie Ausreden und Gründe.", "Überlegen Sie, wie die wartende Person reagiert."],
  "starters": ["Wo kommst du jetzt her? Ich warte seit …!", "Tut mir leid, ich bin zu spät, weil …", "Ich kann nichts dafür, denn …", "Du hättest wenigstens Bescheid sagen können!", "Okay, ich verzeihe dir."],
  "checklist": ["I used weil, denn or deshalb.", "I used at least one time expression (seit, um, vorher).", "I apologised or reacted to an apology.", "I used one indirect question."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Was ist das akademische Viertel?", "a": "15 Minuten Toleranz, z. B. an der Uni"}, {"q": "halb acht = ?", "a": "7:30 Uhr"}, {"q": "Indirekte Frage: Ich weiß nicht, ___ er kommt. (ja/nein)", "a": "ob"},
   {"q": "Ergänzen Sie: Ich war krank, ___ bin ich nicht gekommen.", "a": "deshalb"}, {"q": "Was bedeutet „spät dran sein“?", "a": "zu spät sein / sich verspäten"}, {"q": "Seit oder vor: Ich lerne ___ zwei Jahren Deutsch.", "a": "seit"}, {"q": "Wie viele Minuten ist laut Video meistens noch okay?", "a": "etwa 5 bis 15 Minuten"}],
  "can_do": ["I can say if I am punctual and what counts as late.", "I can apologise and give reasons with weil/denn/deshalb.", "I can ask indirect questions with ob and question words.", "I can use clock times and time expressions."]},
 sprachmemo={"prompts": ["Sind Sie pünktlich? Erzählen Sie ein Beispiel.", "Ab wann ist es in Ihrem Land „zu spät“?", "Wie reagieren Sie, wenn jemand zu spät kommt?", "Was war Ihre beste Ausrede fürs Zuspätkommen?"]},
 culture_note={"title": "Das akademische Viertel", "text": "One speaker mentions 'das akademische Viertel' – the academic quarter of an hour. At German universities a lecture marked 'c. t.' (cum tempore, with time) starts 15 minutes after the full hour: 10:00 c. t. means 10:15. A lecture marked 's. t.' (sine tempore, without time) starts exactly on time. The tradition goes back to times when people had no watches and waited for the church bells. In everyday life, being a few minutes late is usually fine, but for job interviews, appointments with doctors or authorities, Germans expect you to be on time – or a few minutes early."})
