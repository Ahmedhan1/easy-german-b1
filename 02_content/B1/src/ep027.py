"""ep027 – Germany's Friendliest City? | Easy German 485"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(27, "nMtzEgBuDHk", "Germany’s Friendliest City? | Easy German 485", 744,
            ads=[(259, 338, "wenn ihr Deutsch lernt dann ist es wichtig … italky … go.italky.com/easygerman")])
H, I, P = "Host", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Die Stadt Köln hat einige wunderschöne und auch einige nicht so schöne Seiten. Aber eines hat sie ganz bestimmt, nämlich freundliche Menschen. Manche Menschen sagen sogar, Köln sei die freundlichste Stadt Deutschlands. Und das wollen wir heute mal untersuchen, ob das wirklich stimmt. Los geht's!"),
 (I, "Ist Köln die freundlichste Stadt Deutschlands?"), (P(1), "Ja, laut Tippel aus dem FC-Stadion: ja!", unc("ASR: 'laut Tippel aus dem FC Stadion' – a joke about the football club, unclear")),
 (P(2), "Ich komme viel in Deutschland rum, und ich würde sagen, Köln gehört da auf jeden Fall ganz vorne dazu."),
 (P(3), "Ich würde ja sagen. Also alle sind sehr offen hier."), (I, "Freundlicher als Berlin?"), (P(3), "Ich bin ehrlich: ja."),
 (P(4), "Also ich kann es bestätigen. Wenn wir hier sind, haben wir immer gute Bekanntschaften gemacht."),
 (P(5), "Ist Köln die freundlichste Stadt Deutschlands? Da würde ich ein ganz klares Ja sagen. Jeder kennt unseren Karneval. Köln ist schon immer eine Einwandererstadt gewesen. Die römische Geschichte kennen, glaube ich, alle."),
 (P(5), "Und über die Jahrhunderte hinweg war Köln ja immer von der Stadtmauer umgeben und hat sich aus allem, was in Deutschland passiert ist, mehr oder weniger rausgehalten. Und so war es immer eine Einwanderer-, Zuwandererstadt."),
 (P(6), "Also das werden wir ausprobieren, würde ich sagen."), (I, "Sind Sie zum ersten Mal hier?"), (P(6), "Nee, ich war schon hier. Mein Mann ist Amerikaner, und er ist zum ersten Mal zum Karneval hier. Und da werden wir die Freundlichkeit testen.", unc("ASR: 'nee ich war schon mein Mann ist Amerikaner und aber zum ersten Mal'")),
 (P(7), "Ja, doch, schon. Also wenn ich das jetzt so vergleiche, dann würde ich schon sagen, dass Köln schon so eine tolerantere Stadt ist, auch so gegenüber Flüchtlingen, Homosexuellen. Da würde ich schon eher sagen: ja."),
 (P(8), "Weiß ich nicht. Kann ich ja nicht beurteilen, die anderen Städte. Also Hamburg finde ich genauso freundlich. München weiß ich nicht so. Aber Köln ist natürlich freundlicher als Düsseldorf."),
 (I, "Unsere Frage lautet: Ist Köln die freundlichste Stadt Deutschlands?"), (P(9), "Ich denke, die Menschen in Köln sind tatsächlich die freundlichsten Menschen in Deutschland. Ja."),
 (P(10), "Also ich liebe Köln. Ich bin hier aufgewachsen. Und also freundlich ist sie halt schon. Also die Menschen sind ja halt eher lustig drauf. Ich war jetzt noch nicht so viel in anderen Städten, aber ich liebe auf jeden Fall die Stadt hier."),
 (P(11), "Stimmt eigentlich. Die sind aufgeschlossen und freundlich. Außer im Brauhaus: Die Bedienungen sind in der Regel nicht freundlich.", unc("ASR: 'Auer ein Brauhaus'")),
 (I, "Viele Leute sagen: Köln ist die freundlichste Stadt Deutschlands. Stimmt das?"),
 (P(12), "Ja, schon. Ja, auf jeden Fall. Weil egal wo man ist, in Hamburg oder in Berlin oder auch jetzt unten in Koblenz, München: Da sind die nicht so freundlich wie hier. Da merkt man schon, dass man sich hier eigentlich sehr gut connecten kann. Also man kann hier auf jeden Fall direkt Anschluss finden, anstatt wie in anderen Städten, finde ich persönlich.", unc("ASR: 'direkt Anstoß finden' – probably 'Anschluss'")),
 (P(13), "Ja, also ich bin nicht aus Köln, aber ich bin aus Solingen, und hier sind die Menschen auf jeden Fall offener als bei uns, muss ich sagen. Hier ist jeder ein bisschen warmherziger."),
 (I, "Und woran liegt das denn, dass die Kölner so offen sind?"),
 (P(14), "Ja, wahrscheinlich in der Natur. Weiß ich nicht. Weil man so aufgewachsen ist, weil man so erzogen wird, weil sich das so entwickelt. Vielleicht, weil hier so viele Kulturen gemischt sind und es sehr viele Menschen gibt."),
 (P(5), "Ja, die Emotion. Der Kölner zeigt gerne seine tatsächliche Emotion, und die ist meist positiv. Zumindest versucht er, das positiv zu sehen. Wir haben die elf Grundgesetze: „Et hätt noch immer jot jejange“, „Kölle is wie Kölle“, und das sagt ja auch schon viel aus, was er so für ein Mindset hat.", unc("Kölsch sayings reconstructed from the ASR ('hätte schon immer jegange Kü wie Kü'); the speaker says '12 Grundgesetze' – the well-known list has eleven")),
 (P(5), "Und dementsprechend geht der Kölner auch so morgens vor die Tür. Wenn man das mit Berlin vergleicht: Da ecken wir Kölner ab und zu an, wenn wir mal nach Berlin fahren. Wir merken das auch immer relativ schnell, dass wir mit unserer fröhlichen Art schon an der Tankstelle gegen eine Wand laufen. So kann man es vielleicht ganz gut beschreiben."),
 (I, "Woran macht ihr das aus? Wo sind die Kölner vielleicht anders, als man das in anderen Städten erlebt?"),
 (P(15), "Dass man eher ins Gespräch kommt, dass sie auch ein bisschen Small Talk machen. Small Talk ist in Deutschland ja nicht so verbreitet."), (P(16), "Sie haben weniger Distanz, ja. Also sind schon direkt sehr offen, und es wird schneller persönlich."), (P(15), "Das stimmt."),
 (I, "Und wie merkt man das im Alltag? Haben Sie ein Beispiel?"),
 (P(17), "Die Menschen sind halt sehr offen, und man fühlt sich eigentlich nicht blöd, wenn man irgendeine Frage hat oder so, und wird eigentlich offen empfangen. Also, wo ich hingezogen bin, kann ich eigentlich nichts anderes sagen."),
 (P(18), "Also Sie hatten uns ja hier von der Treppe abgefischt. Wenn ich da jetzt oben mit dem schweren Koffer stehen würde und drei Tage älter aussehen würde, dann würde mit Sicherheit jemand kommen und fragen, ob er mir helfen kann."),
 (P(19), "Ja, an so alltäglichen Szenen: im Umgang im Supermarkt, wenn man mal Hilfe braucht, irgendwen nach dem Weg fragen muss, bei Bahntickets oder halt eben bei Großveranstaltungen wie dem Karneval."),
 (P(20), "Mir ist eben im Parkhaus passiert, dass ich mich nicht zurechtfand, und die Dame sagt: „Ich fahre weg“, und dann hat sie mir den Parkplatz gezeigt und so. Das ist also eine nette Kommunikation, auch mit fremden Leuten. Das sieht man in anderen Städten Deutschlands nicht so."),
 (P(21), "Ja, also wir haben beide die Sprache in Leipzig gelernt, und da war es anders. Ja, also die Leute sind hier freundlicher, in NRW, also generell, würde ich sagen."),
 (P(22), "Ja, so eine gewisse Toleranz, das schon. Also ich kann mich erinnern: Als ich nach Köln gekommen bin – das ist fast 50 Jahre her – war ich erstaunt, wie die Leute auf jeden zugehen und sich auch in alles einmischen. Das ist heute nicht mehr so. Und es ist schon, denke ich mir, eine gewisse rheinische Zugewandtheit da."),
 (P(23), "Ich merke, dass man hier schneller ins Gespräch kommt. Die Leute sind nicht so verschlossen, sei es beim Einkaufen oder wenn man jetzt irgendwo sitzt. Man kommt halt schneller ins Gespräch als bei uns."),
 (P(24), "Gerade eben: Wir sind jetzt einfach mal für einen Tag hier, und wir waren gerade eben essen, und dann haben sich einfach Leute neben uns gesetzt. Und dann kam man halt ins Gespräch: was sie so gemacht haben, was sie heute so machen, halt allgemeines Gerede. War schön."),
 (I, "Und das erlebt man in anderen Städten nicht so?"), (P(24), "Nee, eigentlich nicht. Da setzen sich die Leute eigentlich nicht einfach so neben dich, nicht mal auf eine Parkbank.", unc("Remainder of this answer unclear and omitted")),
 (P(25), "Man ist schneller per du, man macht schneller Witze. Ich denke, es liegt aber auch an der Karnevalsmentalität. Wenn man irgendwo hinkommt, wo es voll ist, dann wird zusammengerutscht. Dann wird einfach zusammengerutscht, dann wird sich eingehakt, und dann geht das weiter. Und das kenne ich aus nicht vielen Städten.", unc("ASR: 'man ist schneller perd'")),
 (P(26), "Ja, das stimmt. Wenn man irgendwo ist und da sind zwei Plätze frei, dann rückst du, und dann setzt man sich dazu, und dann passt das. Bei einem Kölsch geht alles. Das macht man in anderen Städten in Deutschland eh nicht."),
 (P(27), "Kann ich so nicht sagen. Also in unserer Richtung nicht, nein. Da ist jeder für sich. Und in Westfalen, Richtung Bocholt, Münsterland, auch nicht. Wie sagt man bei uns so schön in Bocholt: Da hängst du eher tot über dem Zaun oder über der Theke, bevor du jemanden kennenlernst.", unc("ASR: 'im bochel häkst du eher tot über ein Zaun'")),
 (I, "Ist das wirklich so?"), (P(27), "Ja, ja. Da kann man den ganzen Abend an der Kneipe stehen und lernt niemanden kennen."),
 (I, "Und hat Köln auch irgendwelche Nachteile?"),
 (P(28), "Köln ist jetzt nicht die attraktivste Stadt, was Architektur und Gebäude angeht. Also jetzt nicht so viele Sightseeing-Highlights, nicht zwingend, würde ich sagen."),
 (P(29), "Wie bei jeder anderen Großstadt gibt es so diese Vor- und Nachteile, die man eben so hat: mit viel Armut, aber eben auch viel Tourismus, und so ein bisschen den Gap dazwischen. Aber das, finde ich, hat man in jeder Großstadt."),
 (P(30), "Keine grüne Welle beim Fahren. Radwege."), (I, "Ja, genau."), (P(30), "Ja, also die Ampeln sind nicht optimal geschaltet, sagen wir.", unc("ASR: 'keine rote Welle beim Fahren' – the expression is 'grüne Welle'; a swear word is omitted")),
 (P(31), "Es ist ziemlich schmutzig, würde ich sagen. Und es ist halt auch verkehrstechnisch schwierig. Aber in so einer alten Stadt ist das natürlich wahrscheinlich auch nicht so leicht zu lösen."),
 (I, "Und gibt's auch irgendwelche Nachteile an Köln? Ist dir schon irgendwas aufgefallen?"),
 (P(32), "Also wenn ich jetzt arbeitstechnisch denke – ich habe ja hier auch beruflich gearbeitet: Die sind ein bisschen unzuverlässig. Also die sind nicht immer pünktlich, sag ich mal so. Also ich hatte ehrlich gesagt meistens immer ein bisschen Probleme arbeitsmäßig. Dann kommen die quasi immer ein bisschen zu spät oder gar nicht."),
 (P(32), "Oder wenn du jetzt Freunde fragst, zum Umzug zum Beispiel oder irgendwas Spezielles, dann heißt es erst mal: „Ja, wir kommen“, und dann sind die doch nicht da und haben es verpennt oder verschlafen oder sind dann quasi gar nicht aufgetaucht. Das passiert dann auch. Aber mit Bier ist das dann meistens okay."),
 (P(33), "Also mir wird immer gesagt, dass die Stadt total hässlich ist und dass man lange braucht, um reinzukommen. Aber wenn man drin ist, will man nicht mehr raus."),
 (I, "Hat Köln auch irgendwelche Nachteile?"),
 (P(5), "Ich sag mal so: Wir sind natürlich dadurch, dass wir so gerne Besucher aufnehmen, eine sehr lebendige Stadt. Und wenn man sich hier die Altstadt mal nach dem Wochenende anschaut, sieht's hier schon manchmal aus, als ob hier wirklich ein Karnevalszug durchgegangen ist."),
 (P(5), "Aber das sind wir auch gewohnt, das räumen wir schnell wieder auf, und dann dürfen die Nächsten kommen. Vielleicht würde ich das als Nachteil sehen. Aber ansonsten sind wir froh, dass es so ist, denn es bringt immer frischen Wind in die Stadt, und das macht Köln aus.", unc("ASR: 'das sindmer auch geübt das räum schnell wieder auf'")),
 (I, "Also wenn Sie jetzt neu wären in Deutschland: Würden Sie jemandem empfehlen, nach Köln zu ziehen?"),
 (P(34), "Das ist wieder eine andere Frage, weil Köln nicht ganz billig ist. Wenn man gut wohnen möchte, dann wird es hier sehr teuer. Und Köln ist auch eine sehr große Stadt, das muss man mögen. Aber ansonsten würde ich sagen: ja."),
 (H, "Jetzt wollen wir mal von euch wissen: Was sagt ihr denn? Was ist denn die freundlichste Stadt in Deutschland, wenn es so was gibt? Ist das Köln oder vielleicht eine andere Stadt? Wir freuen uns auf eure Erfahrungen. Schreibt uns gerne mal einen Kommentar auf Deutsch, dann übt ihr gleichzeitig euer Deutsch."),
 (H, "Und natürlich könnt ihr weiterüben, auch mit unseren interaktiven Übungen. Das Ganze gibt's als Mitglied von Easy German unter easygerman.org/membership. Danke fürs Zusehen, und ich freue mich schon wieder auf nächste Woche. Bis bald!"),
]
for a in [(53, "einwandererstadt", "Einwandererstadt", "Capitalised compound", "high"), (93, "kann ich ja nicht beteilen", "Kann ich ja nicht beurteilen", "ASR", "high"),
          (142, "kölnind eigentlich ein freundliches fök", "(omitted)", "Unclear fragment omitted", "low"), (207, "Et hätt noch immer jot jejange", "Et hätt noch immer jot jejange", "Kölsch saying from the 'Kölsches Grundgesetz' (flagged)", "medium"),
          (215, "da Ecken wir", "Da ecken wir … an", "anecken = to cause offence", "medium"), (402, "in NW", "in NRW", "Nordrhein-Westfalen", "high"),
          (433, "reinische Zugewandtheit", "rheinische Zugewandtheit", "Spelling", "high"), (514, "westwalen Richtung Bochold", "Westfalen, Richtung Bocholt", "Place names", "high"),
          (565, "wir scheiße", "(omitted)", "Swear word omitted", "high"), (652, "karnevalszucht", "Karnevalszug", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("untersuchen", "Verb", "to examine, to investigate", "Und das wollen wir heute mal untersuchen", "Die Ärztin untersucht den Patienten.", group="Kommunikation", forms="untersucht – hat untersucht", note="die Untersuchung")
V("rumkommen", "Verb, trennbar (ugs.)", "to get around, to travel a lot", "Ich komme viel in Deutschland rum", "Als Journalist kommt man viel rum.", group="Reisen", forms="kommt rum – ist rumgekommen")
V("bestätigen", "Verb", "to confirm", "Also ich kann es bestätigen.", "Können Sie den Termin bestätigen?", group="Meinung", forms="bestätigt – hat bestätigt", note="Recycled from chapter 26: sich bestätigen")
V("Bekanntschaft", "Nomen", "acquaintance", "haben wir immer gute Bekanntschaften gemacht", "Im Urlaub habe ich eine nette Bekanntschaft gemacht.", article="die", plural="die Bekanntschaften", group="Beziehungen", colloc="eine Bekanntschaft machen")
V("sich raushalten", "Verb, refl., trennbar", "to stay out of (something)", "hat sich aus allem, was in Deutschland passiert ist, mehr oder weniger rausgehalten", "Halt dich da raus!", group="Kommunikation", forms="hält sich raus – hat sich rausgehalten")
V("tolerant", "Adj.", "tolerant", "dass Köln schon so eine tolerantere Stadt ist", "Meine Eltern sind sehr tolerant.", group="Persönlichkeit", note="die Toleranz")
V("Flüchtling", "Nomen", "refugee", "auch so gegenüber Flüchtlingen, Homosexuellen", "Die Stadt hat viele Flüchtlinge aufgenommen.", article="der", plural="die Flüchtlinge", group="Gesellschaft", note="also: der/die Geflüchtete")
V("beurteilen", "Verb", "to judge, to assess", "Kann ich ja nicht beurteilen, die anderen Städte.", "Das kann ich nicht beurteilen.", group="Meinung", forms="beurteilt – hat beurteilt")
V("aufwachsen", "Verb, trennbar", "to grow up", "Ich bin hier aufgewachsen.", "Sie ist auf dem Land aufgewachsen.", group="Leben", forms="wächst auf – ist aufgewachsen")
V("aufgeschlossen", "Adj.", "open-minded, outgoing", "Die sind aufgeschlossen und freundlich.", "Er ist neuen Ideen gegenüber aufgeschlossen.", group="Persönlichkeit", note="Gegenteil: verschlossen (chapter 22)")
V("Anschluss finden", "Ausdruck", "to make friends, to fit in", "man kann hier auf jeden Fall direkt Anschluss finden", "In einem Verein findet man schnell Anschluss.", level="expression", group="Beziehungen", note="der Anschluss also = train connection (chapter 22)")
V("warmherzig", "Adj.", "warm-hearted", "Hier ist jeder ein bisschen warmherziger.", "Meine Oma ist ein sehr warmherziger Mensch.", group="Persönlichkeit")
V("erziehen", "Verb", "to raise, to bring up", "weil man so erzogen wird", "Sie haben ihre Kinder streng erzogen.", group="Familie", forms="erzieht – hat erzogen", note="die Erziehung")
V("anecken", "Verb, trennbar", "to cause offence, to rub people the wrong way", "Da ecken wir Kölner ab und zu an", "Mit seiner direkten Art eckt er oft an.", level="extra", group="Kommunikation", forms="eckt an – ist angeeckt")
V("gegen eine Wand laufen", "Redewendung", "to hit a brick wall", "dass wir mit unserer fröhlichen Art schon an der Tankstelle gegen eine Wand laufen", "Mit meinen Ideen bin ich gegen eine Wand gelaufen.", level="expression", group="Redewendungen")
V("ins Gespräch kommen", "Ausdruck", "to get talking, to start a conversation", "Dass man eher ins Gespräch kommt", "Im Zug bin ich mit einer Frau ins Gespräch gekommen.", level="expression", group="Kommunikation")
V("verbreitet", "Adj.", "widespread, common", "Small Talk ist in Deutschland ja nicht so verbreitet.", "Diese Meinung ist weit verbreitet.", group="Gesellschaft")
V("sich zurechtfinden", "Verb, refl., trennbar", "to find one's way, to cope", "dass ich mich nicht zurechtfand", "In der neuen Stadt finde ich mich gut zurecht.", group="Alltag", forms="findet sich zurecht – hat sich zurechtgefunden")
V("erstaunt", "Adj.", "astonished, amazed", "war ich erstaunt, wie die Leute auf jeden zugehen", "Ich war erstaunt über die vielen Menschen.", group="Gefühle", note="das Erstaunen")
V("auf jemanden zugehen", "Ausdruck", "to approach someone", "wie die Leute auf jeden zugehen", "Sie geht offen auf neue Kollegen zu.", level="expression", group="Kommunikation")
V("sich einmischen", "Verb, refl., trennbar", "to interfere, to get involved", "und sich auch in alles einmischen", "Misch dich bitte nicht ein!", group="Kommunikation", forms="mischt sich ein – hat sich eingemischt")
V("per du sein", "Ausdruck", "to be on first-name terms (use 'du')", "Man ist schneller per du", "Im Team sind wir alle per du.", level="expression", group="Kommunikation", note="duzen ↔ siezen")
V("zusammenrücken", "Verb, trennbar", "to move closer together, to make room", "dann wird zusammengerutscht", "Können wir ein bisschen zusammenrücken?", group="Alltag", forms="rückt zusammen – ist zusammengerückt", note="In the video: zusammenrutschen (coll.)")
V("sich einhaken", "Verb, refl., trennbar", "to link arms", "dann wird sich eingehakt", "Beim Schunkeln hakt man sich ein.", level="extra", group="Karneval", forms="hakt sich ein – hat sich eingehakt")
V("Nachteil", "Nomen", "disadvantage", "Und hat Köln auch irgendwelche Nachteile?", "Der Nachteil ist der lange Weg.", article="der", plural="die Nachteile", group="Meinung", note="Gegenteil: der Vorteil")
V("unzuverlässig", "Adj.", "unreliable", "Die sind ein bisschen unzuverlässig.", "Der Bus ist total unzuverlässig.", group="Persönlichkeit", note="Gegenteil: zuverlässig")
V("auftauchen", "Verb, trennbar", "to show up, to appear", "sind dann quasi gar nicht aufgetaucht", "Er ist erst um zehn aufgetaucht.", group="Alltag", forms="taucht auf – ist aufgetaucht")
V("lebendig", "Adj.", "lively, alive", "eine sehr lebendige Stadt", "Die Altstadt ist abends sehr lebendig.", group="Stadt")
c.grammar_new("konj1_redewiedergabe", "Indirekte Rede mit Konjunktiv I: sei, habe", "Reported speech with Konjunktiv I (sei, habe, könne)",
 "In written German and in the news, reported statements often use the Konjunktiv I to show 'this is what others say': Manche sagen, Köln sei die freundlichste Stadt. The most common forms are er/sie/es sei (sein), habe (haben), könne (können), werde (werden) – formed from the infinitive stem + -e. In spoken German, people usually use the indicative (dass Köln … ist) or würde instead.",
 {"head": ["Infinitiv", "Indikativ", "Konjunktiv I (er/sie/es)"], "rows": [["sein", "ist", "sei"], ["haben", "hat", "habe"], ["können", "kann", "könne"], ["werden", "wird", "werde"], ["kommen", "kommt", "komme"]]},
 ["Manche Menschen sagen sogar, Köln sei die freundlichste Stadt Deutschlands."],
 ["Er sagt, er habe keine Zeit.", "Die Zeitung schreibt, der Zug sei ausgefallen.", "Sie meint, sie könne morgen nicht kommen."],
 "The Konjunktiv I does not mean the statement is false – it only marks that someone else said it. In everyday speech: Er sagt, dass er keine Zeit hat – perfectly correct.",
 [{"q": "Man sagt, Köln ___ freundlich. (sein)", "a": "sei"}, {"q": "Er sagt, er ___ keinen Hunger. (haben)", "a": "habe"}, {"q": "Sie sagt, sie ___ nicht kommen. (können)", "a": "könne"}])
c.grammar_lib("passiv", ["dann wird zusammengerutscht", "dann wird sich eingehakt", "Also mir wird immer gesagt, dass die Stadt total hässlich ist"],
 new=["Am Sonntag wird nicht gearbeitet.", "Hier wird viel gelacht.", "Im Karneval wird getanzt und gesungen."],
 note="Impersonal passive (subjektloses Passiv): es wird + Partizip II without a subject describes what people generally do: Dann wird zusammengerückt (then everyone moves closer). If nothing else is in position 1, es fills it: Es wird viel gefeiert.",
 title_en="Review: impersonal passive – Hier wird gefeiert")
c.grammar_lib("da_woerter", ["Und woran liegt das denn, dass die Kölner so offen sind?", "Ich denke, es liegt aber auch an der Karnevalsmentalität.", "Woran macht ihr das aus?"],
 new=["Woran liegt es, dass du so müde bist?", "Das liegt an dem schlechten Wetter.", "Es liegt daran, dass ich zu wenig schlafe."],
 note="liegen an + Dativ = to be because of: Woran liegt das? – Das liegt an … / Es liegt daran, dass … Question word for things: wo(r) + preposition (woran, worüber, wofür).",
 title_en="Review: Woran liegt das? – Das liegt daran, dass …")
t = c.t
c.write(
 title_de="Die freundlichste Stadt Deutschlands?", title_en="Cologne and its people",
 hook="Is Cologne really Germany's friendliest city? People at the cathedral steps talk about carnival, the 'Kölsches Grundgesetz', small talk with strangers, linking arms in the pub – and the city's downsides: dirt, traffic lights and friends who oversleep on moving day.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann Menschen und Mentalitäten beschreiben.", "en": "I can describe people and mentalities."},
  {"de": "Ich kann Vor- und Nachteile einer Stadt nennen.", "en": "I can name pros and cons of a city."},
  {"de": "Ich kann Gründe mit „Das liegt daran, dass …“ erklären.", "en": "I can explain reasons with Das liegt daran, dass …"},
  {"de": "Ich kann den Konjunktiv I in Texten verstehen (sei, habe).", "en": "I can understand Konjunktiv I in texts."},
  {"de": "Ich kann mit dem unpersönlichen Passiv sagen, was man allgemein macht.", "en": "I can say what people generally do with the impersonal passive."}],
 toc={"kommunikation": ["Mentalitäten beschreiben", "Gründe nennen", "Vor- und Nachteile abwägen"], "wortschatz": ["Persönlichkeit", "Kontakt mit Fremden", "Stadtleben"], "grammatik": ["Konjunktiv I: Köln sei …", "Unpersönliches Passiv: Dann wird zusammengerückt", "Woran liegt das? – Das liegt daran, dass …"], "aussprache": ["Kölsch: Et hätt noch immer jot jejange"], "landeskunde": "Köln, Kölsch und das Kölsche Grundgesetz", "film": "Germany's Friendliest City?"},
 meet_episode={"intro": "Many people say Cologne is the friendliest city in Germany. Easy German goes there during carnival time and asks locals and visitors whether this is true, why Cologne people are so open, how you notice it in everyday life – and what the city's disadvantages are.",
  "speakers": [], "format": "Street interviews in Cologne's old town; some Rhineland dialect and colloquial language.",
  "before_watch": ["Which city in your country is known as friendly?", "Do you talk to strangers in cafés or on trains?", "What do you know about Cologne?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What do most people answer?", "options": ["Yes, Cologne is very friendly.", "No, Cologne is unfriendly.", "They don't know Cologne."], "answer": 0},
   {"q": "Which famous event in Cologne is mentioned often?", "options": ["Carnival", "Oktoberfest", "The Berlinale"], "answer": 0},
   {"q": "Which disadvantages are mentioned?", "options": ["Dirt, traffic and expensive flats", "Bad weather and no culture", "Too few people"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where are the waiters not friendly, according to Person 11?", "options": ["In the Brauhaus", "In cafés", "At the station"], "answer": 0, "t": t("Brauhaus")},
   {"q": "Where is Person 13 from?", "options": ["Solingen", "Düsseldorf", "Bonn"], "answer": 0, "t": t("aus Solingen")},
   {"q": "What happens to Cologne people at a petrol station in Berlin?", "options": ["Their cheerful manner hits a wall.", "They get free coffee.", "Nobody understands their dialect."], "answer": 0, "t": t("gegen eine Wand laufen")},
   {"q": "Where did Person 21 learn German?", "options": ["In Leipzig", "In Cologne", "In Munich"], "answer": 0, "t": t("in Leipzig gelernt")},
   {"q": "What does Person 32 criticise?", "options": ["People are unreliable and often late.", "People are too quiet.", "The beer is bad."], "answer": 0, "t": t("unzuverlässig")}]}},
 vocab_map={"title": "Freundlich, offen, kölsch", "groups": [
   {"label": "Persönlichkeit", "items": ["tolerant", "aufgeschlossen", "warmherzig", "unzuverlässig", "erstaunt", "lebendig"]},
   {"label": "Kontakt", "items": ["die Bekanntschaft", "Anschluss finden", "ins Gespräch kommen", "auf jemanden zugehen", "per du sein", "sich einmischen", "anecken", "gegen eine Wand laufen"]},
   {"label": "Im Alltag", "items": ["rumkommen", "sich zurechtfinden", "zusammenrücken", "sich einhaken", "auftauchen", "aufwachsen", "erziehen"]},
   {"label": "Meinung", "items": ["untersuchen", "bestätigen", "beurteilen", "verbreitet", "der Nachteil", "sich raushalten", "der Flüchtling"]}]},
 pronunciation={"focus": "Kölsch: Et hätt noch immer jot jejange", "explanation": "Kölsch is both the dialect and the beer of Cologne. Typical features: g at the start of a syllable often becomes j (gut → jot, gegangen → jejange), das/es → dat/et, ist → is. Final -n is often dropped. You don't need to speak it, but recognising it helps in the Rhineland.",
  "items": [{"de": "Et hätt noch immer jot jejange.", "note": "= Es ist noch immer gut gegangen."}, {"de": "Et es wie et es.", "note": "= Es ist, wie es ist."}, {"de": "Kölle", "note": "= Köln"}, {"de": "jot", "note": "= gut"}],
  "task": "Übersetzen Sie ins Hochdeutsche: „Et kütt wie et kütt.“ (= Es kommt, wie es kommt.)"},
 real_life=[{"title": "Im Brauhaus", "context": "Ein Paar sucht einen Platz. / A couple looks for a seat.", "lines": [
   {"speaker": "Lisa", "text": "Entschuldigung, ist hier noch frei?"}, {"speaker": "Mann", "text": "Klar! Wir rücken ein bisschen zusammen. Setzt euch!"},
   {"speaker": "Lisa", "text": "Danke! Wir sind zum ersten Mal in Köln."}, {"speaker": "Mann", "text": "Dann herzlich willkommen! Probiert mal ein Kölsch."}]},
  {"title": "Neu in der Stadt", "context": "Zwei Kolleginnen in der Mittagspause. / Two colleagues at lunch.", "lines": [
   {"speaker": "Nadia", "text": "Wie gefällt es dir in Köln?"}, {"speaker": "Eva", "text": "Super! Ich habe schnell Anschluss gefunden. Die Leute gehen hier offen auf einen zu."},
   {"speaker": "Nadia", "text": "Woran liegt das, glaubst du?"}, {"speaker": "Eva", "text": "Ich glaube, es liegt am Karneval. Da wird zusammen gefeiert, und man ist sofort per du."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Persönlichkeit", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["aufgeschlossen", "open-minded"], ["warmherzig", "warm-hearted"], ["unzuverlässig", "unreliable"], ["aufwachsen", "to grow up"], ["auftauchen", "to show up"], ["der Nachteil", "disadvantage"], ["sich einmischen", "to interfere"], ["erstaunt", "astonished"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was sagen die Leute?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum war Köln immer eine Zuwandererstadt, laut Person 5?", "options": ["römische Geschichte und Stadtmauer", "wegen der Universität", "wegen der Industrie"], "answer": 0, "explain": "Römische Geschichte, Stadtmauer, man hat sich rausgehalten.", "t": t("römische Geschichte")},
   {"q": "Wem gegenüber ist Köln laut Person 7 toleranter?", "options": ["Flüchtlingen und Homosexuellen", "Touristen", "Fußballfans"], "answer": 0, "explain": "„… gegenüber Flüchtlingen, Homosexuellen.“", "t": t("Flüchtlingen")},
   {"q": "Was ist Person 20 im Parkhaus passiert?", "options": ["Eine Frau hat ihr den Parkplatz gezeigt.", "Ihr Auto wurde gestohlen.", "Sie hat sich gestritten."], "answer": 0, "explain": "„… dann hat sie mir den Parkplatz gezeigt.“", "t": t("Parkhaus")},
   {"q": "Was ist in Bocholt anders, laut Person 27?", "options": ["Man lernt in der Kneipe niemanden kennen.", "Es gibt keine Kneipen.", "Alle sind sehr laut."], "answer": 0, "explain": "„… den ganzen Abend an der Kneipe stehen und lernt niemanden kennen.“", "t": t("lernt niemanden kennen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 8 findet Hamburg genauso freundlich.", "answer": True, "explain": "„Also Hamburg finde ich genauso freundlich.“", "t": t("Hamburg finde ich genauso freundlich")},
   {"q": "Small Talk ist in Deutschland sehr verbreitet.", "answer": False, "explain": "„… nicht so verbreitet.“", "t": t("nicht so verbreitet")},
   {"q": "Person 22 ist vor fast 50 Jahren nach Köln gekommen.", "answer": True, "explain": "„… das ist fast 50 Jahre her.“", "t": t("fast 50 Jahre her")},
   {"q": "Person 34 findet Köln billig.", "answer": False, "explain": "„… weil Köln nicht ganz billig ist.“", "t": t("nicht ganz billig")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv I", "instruction_de": "Ergänzen Sie sei, habe oder könne.", "instruction_en": "Fill in the Konjunktiv I.", "items": [
   {"q": "Viele sagen, Köln ___ die freundlichste Stadt.", "answers": ["sei"], "explain": "sein → sei."},
   {"q": "Er erzählt, er ___ in Köln schnell Freunde gefunden.", "answers": ["habe"], "explain": "haben → habe."},
   {"q": "Sie meint, man ___ dort leicht ins Gespräch kommen.", "answers": ["könne"], "explain": "können → könne."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Unpersönliches Passiv", "instruction_de": "Ergänzen Sie wird und das Partizip.", "instruction_en": "Fill in the passive.", "items": [
   {"q": "Im Karneval ___ viel gefeiert.", "answers": ["wird"], "explain": "es wird gefeiert."},
   {"q": "Dann wird ___. (zusammenrücken)", "answers": ["zusammengerückt"], "explain": "Partizip II: zusammengerückt."},
   {"q": "Im Brauhaus wird viel ___. (lachen)", "answers": ["gelacht"], "explain": "lachen → gelacht."},
   {"q": "Am Sonntag ___ nicht gearbeitet.", "answers": ["wird"], "explain": "es wird nicht gearbeitet."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Woran liegt das?", "instruction_de": "Ergänzen Sie woran, an, am oder daran.", "instruction_en": "Fill in.", "items": [
   {"q": "___ liegt es, dass die Kölner so offen sind?", "answers": ["Woran"], "explain": "Frage: woran."},
   {"q": "Es liegt ___, dass hier viele Kulturen gemischt sind.", "answers": ["daran"], "explain": "Platzhalter + dass."},
   {"q": "Das liegt ___ Karneval.", "answers": ["am"], "explain": "an + dem = am."},
   {"q": "Das liegt ___ der Mentalität.", "answers": ["an"], "explain": "an + Dativ."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["schneller", "Man", "ins Gespräch.", "kommt", "hier"], "answer": "Man kommt hier schneller ins Gespräch.", "alt": ["Hier kommt man schneller ins Gespräch."]},
   {"words": ["daran,", "Das liegt", "dass", "viele Kulturen gemischt sind.", "hier"], "answer": "Das liegt daran, dass hier viele Kulturen gemischt sind.", "alt": []},
   {"words": ["aufgewachsen.", "bin", "Ich", "in Köln"], "answer": "Ich bin in Köln aufgewachsen.", "alt": []},
   {"words": ["sei", "Man sagt,", "freundlich.", "die Stadt"], "answer": "Man sagt, die Stadt sei freundlich.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Ausdrücke", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„Man ist schneller per du.“", "options": ["Man duzt sich schneller.", "Man ist schneller fertig.", "Man ist allein."], "answer": 0, "explain": "per du sein = sich duzen.", "t": t("per du")},
   {"q": "„Man kann hier direkt Anschluss finden.“", "options": ["Man findet schnell Kontakt zu Menschen.", "Man findet schnell einen Zug.", "Man findet schnell Arbeit."], "answer": 0, "explain": "Anschluss finden = Freunde finden.", "t": t("Anschluss finden")},
   {"q": "„… haben es verpennt“", "options": ["… haben verschlafen", "… haben es vergessen", "… haben es kaputt gemacht"], "answer": 0, "explain": "verpennen (ugs.) = verschlafen.", "t": t("verpennt")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Die freundlichste Stadt", "instruction_de": "Schreiben Sie 80–100 Wörter: Welche Stadt finden Sie besonders freundlich (oder unfreundlich)? Woran liegt das? Nennen Sie auch einen Nachteil.", "instruction_en": "Write 80–100 words about a friendly (or unfriendly) city.",
   "items": [{"q": "Welche Stadt? Ein Beispiel. Woran liegt es? Ein Nachteil."}],
   "model": "Für mich ist Porto die freundlichste Stadt, die ich kenne. Als ich dort zum ersten Mal war, habe ich mich in der Altstadt nicht zurechtgefunden. Sofort ist eine ältere Frau auf mich zugegangen und hat mir den Weg gezeigt. Im Restaurant kommt man schnell mit anderen Gästen ins Gespräch, und abends wird auf den Plätzen gesungen und gelacht. Ich glaube, das liegt daran, dass die Menschen dort viel Zeit draußen verbringen. Ein Nachteil ist, dass die Stadt sehr touristisch geworden ist und die Wohnungen teurer werden."}],
 speaking_mission={"goal": "Stellen Sie eine Stadt vor: Wie sind die Menschen dort? / Present a city and its people.",
  "prep": ["Wählen Sie eine Stadt, die Sie gut kennen.", "Nennen Sie zwei Beispiele aus dem Alltag.", "Erklären Sie einen Grund mit „Das liegt daran, dass …“.", "Nennen Sie einen Nachteil."],
  "starters": ["Die Menschen in … sind sehr …", "Man kommt dort schnell ins Gespräch, zum Beispiel …", "Das liegt daran, dass …", "Ein Nachteil ist, dass …", "Man sagt, … sei …"],
  "checklist": ["I described people with two adjectives.", "I gave an example from everyday life.", "I explained a reason with daran, dass.", "I mentioned a disadvantage."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Konjunktiv I von „ist“?", "a": "sei"}, {"q": "Woran liegt das? – Das liegt ___, dass …", "a": "daran"}, {"q": "Unpersönliches Passiv: Im Karneval ___ gefeiert.", "a": "wird"},
   {"q": "Was ist Kölsch?", "a": "der Dialekt und das Bier von Köln"}, {"q": "Gegenteil von „Vorteil“?", "a": "Nachteil"}, {"q": "„per du sein“ bedeutet …", "a": "sich duzen"}, {"q": "Gegenteil von „zuverlässig“?", "a": "unzuverlässig"}],
  "can_do": ["I can describe the mentality of people in a city.", "I can give reasons with Das liegt daran, dass …", "I can recognise Konjunktiv I in reported speech.", "I can use the impersonal passive."]},
 sprachmemo={"prompts": ["Welche Stadt finden Sie besonders freundlich? Warum?", "Kommen Sie leicht mit Fremden ins Gespräch?", "Was sind Vor- und Nachteile Ihrer Stadt?", "Würden Sie gern in Köln wohnen? Warum (nicht)?"]},
 culture_note={"title": "Köln, Kölsch und das Kölsche Grundgesetz", "text": "Cologne, Germany's fourth-largest city, was founded by the Romans as Colonia almost 2,000 years ago. Its Gothic cathedral (Kölner Dom) is a UNESCO World Heritage site. 'Kölsch' is both the local dialect and the light beer served in small 0.2-litre glasses (Stangen) by waiters called 'Köbes' – famous for their rough charm. The unofficial 'Kölsches Grundgesetz' (Cologne constitution) lists eleven sayings that sum up the local attitude, for example 'Et es wie et es' (It is what it is), 'Et kütt wie et kütt' (What will be, will be) and 'Et hätt noch immer jot jejange' (It has always turned out fine). The street carnival starts on 'Weiberfastnacht', the Thursday before Lent, and hundreds of thousands of people celebrate in costume."})
