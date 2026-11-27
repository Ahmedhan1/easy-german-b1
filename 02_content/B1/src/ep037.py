"""ep037 – We Asked People in Frankfurt What They Earn | Easy German 527"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(37, "ITP1VyDnpQc", "We Asked People in Frankfurt What They Earn | Easy German 527", 824,
            ads=[(392, 467, "hier in Frankfurt geht es um investments … nordvpn … 30 Tage Geld-zurück-Garantie")])
H, M, I, P = "Cari", "Manuel", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Frankfurt ist die Finanzhauptstadt Deutschlands. Hier gibt es super viele Banken, es gibt die Börse, und es ist, glaube ich, die einzige Stadt in Deutschland mit echten Hochhäusern."),
 (H, "Und jetzt wollen wir mal eine Frage stellen, die bei Easy German schon populär ist, nämlich: Wie viel verdienen Sie? Wie viel verdienen die Leute in Frankfurt? Verdienen sie mehr, weil hier die Finanzmetropole ist? Und was kostet das Leben hier? Das finden wir jetzt raus. Los geht's!"),
 (I, "Wie viel verdienen Sie? Brutto oder netto: Was haben Sie raus am Ende des Monats?"), (P(1), "Boah, das möchte ich jetzt im Fernsehen nicht sagen."), (I, "Dann sagen Sie brutto."), (P(1), "Das sage ich auch nicht."),
 (I, "Wie viel verdienen Sie?"), (P(2), "Das disclose ich nicht."), (I, "Das disclosen Sie nicht. Warum nicht?"), (P(2), "Das ist privat."),
 (I, "Wie viel Geld verdienst du?"), (P(3), "Über 300.000 im Jahr."), (I, "Und darf ich fragen, was du beruflich machst?"), (P(3), "Ich bin selbstständiger Vermögensberater."),
 (P(4), "Ja, das darf ich natürlich so in direkten Zahlen nicht sagen. Das steht leider in unserem Vertrag. Aber sechsstellig, auf jeden Fall."), (I, "In welchem Beruf?"), (P(4), "Im Immobilienbereich, für eine Bank hier."),
 (P(5), "Wie viel verdiene ich? 60.000 im Jahr."), (I, "Brutto oder netto?"), (P(5), "Brutto."), (I, "Und in welchem Beruf ist das?"), (P(5), "Im Vertrieb."),
 (P(6), "3700."), (I, "Brutto oder netto?"), (P(6), "Netto."),
 (I, "Wie viel Geld verdienst du?"), (P(7), "Oh, ich verdiene nicht so viel, weil ich neu bin. Ich verdiene 70.000 Euro im Jahr."),
 (I, "Was verdienen Sie?"), (P(8), "Ich verdiene genug, dass ich gut leben kann."), (I, "Und in welchem Beruf?"), (P(8), "Ich bin im Finanzbereich. Ich bin eigentlich Banker und arbeite bei einem großen Asset-Manager aus den USA.", unc("ASR: 'eiglich gebänker und AR be großen Asset Manager'")),
 (I, "Wie viel verdienen Sie?"), (P(9), "So viel, dass ich gut zurechtkomme."), (I, "In welchem Beruf?"), (P(9), "Ich bin Copywriter."),
 (P(10), "Also ich bin selbstständig, ich arbeite als Tätowierer, und es ist immer unterschiedlich. Ich kann es nicht so genau einschätzen. Im Schnitt vielleicht 2000 netto, bisschen mehr. Es kommt immer ein bisschen drauf an, sage ich mal, wie viel los ist."),
 (I, "Was verdienen Sie?"), (P(11), "4000."), (I, "Brutto oder netto?"), (P(11), "Netto."), (I, "Und wie kommen Sie mit dem Geld aus?"), (P(11), "Super.", unc("ASR: 'auf super C 3000' – the following figure belongs to the next speaker")),
 (P(12), "3000."), (I, "Und kommst du gut klar damit?"), (P(12), "Ja, manchmal ja, manchmal nein."),
 (P(13), "Eigentlich verdiene ich aktuell gar nichts, weil ich auf Weltreise bin und hier gerade zu Besuch wieder in Deutschland. Das heißt, ich verdiene gerade aktuell nichts. Ich kann dir erzählen, was ich davor verdient habe."), (I, "Gerne, ja. Brutto, netto, was hast du raus?"), (P(13), "Netto 3000."), (I, "In welchem Beruf?"), (P(13), "Vertrieb, also Sales."),
 (I, "Okay, und du?"), (P(14), "Ja, wir haben zusammen gearbeitet, mehr oder weniger. Ich mache auch gerade Sales und habe dann dementsprechend auch gleich verdient.", unc("ASR: 'ich mache auch geradebeicle'")),
 (M, "Die gleiche Frage haben wir übrigens schon in Berlin, München und Wien gestellt. Alle drei Videos verlinken wir euch unten. Und falls ihr euch fragt, wo der Unterschied zwischen Brutto- und Nettogehalt ist: Das habe ich ausführlich erklärt in dem Video aus München."),
 (I, "Sie wollen mir Ihr Gehalt nicht verraten. Ist das eine Tabufrage in Deutschland oder speziell in Frankfurt?"),
 (P(15), "Wie ist das? In Deutschland spricht man nicht so gern drüber. In Amerika ist das was anderes. Stellt sich vor, sagt Guten Tag, ich heiße so und so, und ich verdiene so und so viel Dollar im Monat. Aber in Deutschland ist das was anderes. Und bei einem Freiberufler, der ist dann sowieso noch ein bisschen vorsichtiger."),
 (P(15), "Wenn mich einer fest anstellen will, frage ich immer, ob er mich ruinieren will. Das ist einfach so.", unc("ASR: 'und da ich mich fest angestellt bin' – start unclear")),
 (P(16), "Ähm, weiß ich nicht. Man spricht da nicht drüber. Das macht man nicht in Deutschland."),
 (P(17), "Das ist so, weil wir zu viele Neider haben. In Amerika wird das anerkannt, dass man erfolgreich ist, und hier wird das den Leuten geneidet, weil sie nicht sehen, was man arbeitet. Die sehen nur, was man verdient."),
 (P(4), "Ja, glaube ich schon. In Deutschland … in Amerika oder so ist es ja ganz anders. Aber in Deutschland ist es ganz, auch innerhalb der Firmen, teilweise ein hochgehandeltes Geheimnis. Auch so bei uns, und wir kriegen es extra immer wieder gesagt, wenn wir eine Gehaltserhöhung kriegen: Also bitte für sich behalten und so weiter. Und insofern ist das so ein bisschen ein Tabuthema."),
 (I, "Und darf man das überhaupt in Verträgen ausklammern? Also ich habe das zum ersten Mal heute hier in dieser Stadt erfahren, dass das alle in ihren Verträgen haben."),
 (P(4), "Ich bin jetzt kein Jurist, deswegen weiß ich das nicht genau, ob man das offiziell darf. Aber es steht auf jeden Fall bei uns drin."), (I, "Und warum steht das da drin, weißt du das?"),
 (P(4), "Ich glaube, eigentlich ist die Idee, dass natürlich unter den Mitarbeitern auch nicht so viel drüber geredet werden soll. Also ich glaube gar nicht mal, um das nach außen zu tragen."),
 (I, "Aber verdienen doch alle genug, dass sich niemand beschweren muss, oder?"), (P(4), "Ah, das denkt man immer. Also egal, in welchem Bereich man unterwegs ist: Ich glaube, da möchte dann trotzdem niemand der sein, der am wenigsten verdient."),
 (P(10), "Ich denke, also für mich ist das nicht unbedingt in dem Sinne ein Tabuthema. Ich teile es gerne mit Leuten, die vielleicht ein bisschen enger in meinem Freundeskreis sind, damit ich denen auch helfen kann, vielleicht da hinzukommen, oder zumindest ein Gefühl dafür zu bekommen."),
 (P(10), "Mittlerweile gibt's ja auch online, glaube ich, ganz viel, wo man so ein bisschen vergleichen kann. Man kann ja auch erfahren, was andere verdienen oder was man vielleicht als Tätowierer verdient. Ich persönlich finde es jetzt nicht so interessant, aber ich habe da auch kein Problem, mit jemandem offen drüber zu reden."),
 (P(18), "Ich glaube, vor allem denen, die halt mehr verdienen, ist es vielleicht auch unangenehm, weil man weiß, dass viele nicht mit dem Gehalt klarkommen, in so einer Stadt wie Frankfurt."),
 (I, "Ja. Was könnte die Lösung sein? Mehr Gehalt für alle, oder weniger für die, die sich für ihr Gehalt schon schämen, weil sie so viel haben?"),
 (P(3), "Na ja, wenn sie halt selbstständig sind … Also ich würde mir jetzt nicht weniger Gehalt auszahlen, wenn ich selbstständig wäre. Wenn es verdient ist, dann ist es ja auch gerechtfertigt.", unc("ASR: 'dann es glaubbe mich'")),
 (I, "Ich habe ganz viele Leute, die einen Anzug tragen, versucht anzusprechen. Die geben mir aber keine Interviews, die bleiben gar nicht stehen, die laufen direkt weiter. Woran liegt das?"),
 (P(19), "Die haben so viel zu tun und sind so wichtig. Und darum kann das ein sehr, sehr guter Grund sein."), (I, "Und ist das wirklich so? Sind die wirklich so busy? Ist das so wichtig, diese Berufe, die in diesen Hochhäusern stattfinden?"), (P(19), "Nein. Aber es ist wichtig, dass du anderen Leuten klarmachst, dass du busy bist."),
 (I, "Können Sie mir mal so eine grobe Richtlinie sagen: Was verdienen denn die meisten Anzugträger, die hier so auf und ab laufen?"),
 (P(20), "Ich glaube, da gibt's keine Richtlinie. Ich glaube, das liegt irgendwo zwischen 50.000 und 500.000 Euro. Ganz breit."), (I, "Im Jahr?"), (P(20), "Im Jahr, ja. Aber es gibt ein paar darüber, aber ganz wenige."),
 (P(21), "Es kommt halt wirklich auf das Unternehmen drauf an. Zum Beispiel die Deutsche Bundesbank geht ja nach Entgeltgruppen, das ist wahrscheinlich eher niedriger. Aber wenn man jetzt bei der Deutschen Bank arbeitet oder bei PwC, das sind wahrscheinlich schon andere Gehälter. Also ich würde mal sagen, so durchschnittlich vier netto."), (P(22), "Hätte ich jetzt auch gesagt."),
 (I, "Und was braucht man als Gehalt, um in Frankfurt überhaupt leben zu können?"),
 (P(23), "Ich glaube, es wird für viele Leute enger mittlerweile. Ich vermute mal, wenn man hier vernünftig leben will, 80.000 wahrscheinlich schon mittlerweile. Und die ganzen Normalverdiener haben es in Großstädten leider viel zu schwer."),
 (P(24), "Gute Frage. Gerade im Moment, mit der Inflation, glaube ich, dass das normale Durchschnittseinkommen … ich habe es mal gelesen, es liegt irgendwie bei 3500 Euro brutto. Ich weiß nicht, ob davon eine Familie leben kann. Glaube ich nicht."),
 (P(25), "Es kommt natürlich ein bisschen auf die Familiensituation an, würde ich sagen: Für wie viele Leute muss man das Geld nach Hause bringen? Aber ich glaube, wenn man für sich alleine hier nicht allzu große Ansprüche hat, dann kann man auch gut mit 60.000, 70.000 im Jahr brutto hier zurechtkommen."),
 (I, "Wie viel Geld braucht man tatsächlich in Frankfurt, um gut zu leben?"), (P(26), "Ich sage: Minimum 3500 Euro netto in Frankfurt. Ich lebe tatsächlich nicht mehr in Frankfurt, weil mir das viel zu viel geworden ist von den Kosten her.", unc("ASR: 'Minimum 3in5000' – the figure is uncertain")),
 (P(27), "Aber ich würde sagen, man braucht als Single mindestens einen Verdienst von 3500, damit man hier eine einigermaßen gute Wohnung bekommt und zumindest ein bisschen Unterhalt und Luxus, und sich vielleicht noch gönnen kann, mal hier einen Kaffee oder da einen Kaffee.", unc("ASR: 'mindestens ein Verdienst von 35 vi' – the figure is uncertain")),
 (P(28), "Ich wohne im Umland, insofern kann ich das schlecht sagen. Ich glaube, die Mieten sind schon exorbitant hoch. Also ich kenne zum Beispiel viele, die in der Altenpflege arbeiten. Die können in Frankfurt nicht überleben. Die haben netto 1200 Euro raus, wenn es hochkommt. Das kann man in Frankfurt vergessen."),
 (I, "Warum ist die Stadt so teuer?"), (P(29), "Keine Ahnung. Die Investmentbanken, ja, wahrscheinlich, zum Teil."), (P(30), "Ich würde abraten, nach Frankfurt zu ziehen. Ganz klar.", unc("ASR: 'vermutlich einfach würde ich abraten nach Frankfurt zu ziehen ganz'")),
 (I, "Sollten wir mehr über dieses Thema Gehälter sprechen, öffentlich?"), (P(31), "Da ich es gar nicht anders kenne, wüsste ich jetzt nicht, was ich sagen kann. Also mich interessiert es ehrlich gesagt auch von den anderen nicht. Und insofern würde ich privat sagen: nein."),
 (I, "Sollten wir offener sein mit diesem Thema in Deutschland?"),
 (P(10), "Ich finde schon. Man kann schon gerne darüber reden. Aber es ist, glaube ich, einfach nur schwierig für Leute, es neutral zu sehen und nicht auf sich irgendwie zu beziehen, sodass man dann auf einmal in so eine Missgunst kommt oder Neid oder so was."),
 (P(10), "Ich gönne jedem das Gehalt, was er verdient. Es hat immer irgendwo seinen Grund, warum die so viel verdienen oder so wenig verdienen. Viele Jobs sollten vielleicht sogar besser bezahlt werden und andere vielleicht ein bisschen weniger, damit das ausgeglichen ist. Aber wir leben halt leider in einer Welt, wo das noch nicht so der Fall ist."),
 (P(13), "Ich war jetzt neun Monate in Südamerika unterwegs, und da zum Beispiel gehen sie extrem locker damit um. Also die Gesellschaft drüben geht extrem locker mit dem Thema Gehalt um: was man verdient, in den Berufen A, B, C."),
 (P(32), "Ich finde, wir sind schon besser geworden, was das angeht, in Deutschland. Das war vor 30, 40 Jahren noch mal ein anderes Thema. Aber ich glaube, da kann man noch ein bisschen offener, lockerer werden in Deutschland."),
 (H, "Ja, das war unser erstes Video aus Frankfurt. Wir hatten das Gefühl, die Leute sind hier ein bisschen noch mehr verschlossen als sonst. Und Manuel, was ist jetzt dein Eindruck? Verdienen die Menschen in Frankfurt mehr als in anderen Städten?"),
 (M, "Es gibt Leute, die hier arbeiten, die sehr, sehr viel Geld verdienen. Die möchten das aber nicht vor der Kamera sagen. In der Mittagspause hat uns jemand von seinem Gehalt erzählt, das sehr hoch war, aber ohne Kamera. Es gibt aber auch viele Menschen, die wenig oder sehr wenig verdienen und dann gleichzeitig trotzdem hier die Miete zahlen müssen."),
 (H, "Wir zahlen die Miete dank unserer Mitglieder."), (M, "Was für eine Überleitung, oder?"), (H, "Mega! Ihr könnt nämlich mit uns Deutsch üben, auch nach den Videos: Als Mitglied von Easy German könnt ihr interaktive Übungen machen, mit uns chatten und sogar jede Woche mit uns zoomen und Deutsch sprechen üben. Der Link ist hier unten. Danke fürs Zusehen!"), (M, "Bis bald, ciao!"),
]
for a in [(0, "finanzhauptstadt", "Finanzhauptstadt", "Capitalised compound", "high"), (40, "das disclose ich nicht", "Das disclose ich nicht", "English verb used in German, kept", "high"),
          (66, "unsum Vertrag … sechstellig", "in unserem Vertrag … sechsstellig", "ASR", "high"), (108, "eiglich gebänker", "eigentlich Banker", "ASR (flagged)", "medium"),
          (242, "zu viel neiter", "zu viele Neider", "ASR", "high"), (265, "Gehalt er höung", "Gehaltserhöhung", "ASR", "high"),
          (312, "interbu Thema", "Tabuthema", "ASR", "high"), (499, "zwischen 500000 50.000 und 500.000", "zwischen 50.000 und 500.000", "Self-correction of the speaker kept in its final form", "high"),
          (516, "entgeldgruppen", "Entgeltgruppen", "Spelling", "high"), (629, "in der alten Pflege", "in der Altenpflege", "ASR", "high"),
          (645, "mindestens ein Nettolohn von 2 zinhb", "(omitted)", "Unclear figure omitted", "low"), (692, "nightid", "Neid", "ASR", "medium"),
          (731, "vor den den Jahren unserer terung", "(omitted)", "Unclear fragment omitted", "low")]:
    c.log(*a)
V = c.vocab
V("Börse", "Nomen", "stock exchange", "es gibt die Börse", "Die Frankfurter Börse ist die größte in Deutschland.", article="die", plural="die Börsen", group="Wirtschaft")
V("Hochhaus", "Nomen", "high-rise, skyscraper", "die einzige Stadt in Deutschland mit echten Hochhäusern", "Er arbeitet im 40. Stock eines Hochhauses.", article="das", plural="die Hochhäuser", group="Stadt")
V("verdienen", "Verb", "to earn; to deserve", "Wie viel verdienen Sie?", "Sie verdient 3000 Euro im Monat.", group="Geld", forms="verdient – hat verdient", note="der Verdienst = earnings")
V("brutto / netto", "Adv.", "gross / net", "Brutto oder netto", "Netto bleiben mir 2100 Euro.", group="Geld", note="das Brutto- / Nettogehalt")
V("Gehalt", "Nomen", "salary", "Sie wollen mir Ihr Gehalt nicht verraten.", "Ich bekomme mein Gehalt am Monatsende.", article="das", plural="die Gehälter", group="Geld", note="der Lohn = wage (often hourly)")
V("selbstständig", "Adj.", "self-employed", "Ich bin selbstständiger Vermögensberater.", "Seit zwei Jahren bin ich selbstständig.", group="Arbeit", note="die Selbstständigkeit; Gegenteil: angestellt")
V("Vertrag", "Nomen", "contract", "Das steht leider in unserem Vertrag.", "Ich habe den Vertrag unterschrieben.", article="der", plural="die Verträge", group="Arbeit")
V("sechsstellig", "Adj.", "six-figure", "Aber sechsstellig, auf jeden Fall.", "Er hat ein sechsstelliges Gehalt.", level="extra", group="Geld")
V("Vertrieb", "Nomen", "sales (department)", "Im Vertrieb.", "Sie arbeitet im Vertrieb einer großen Firma.", article="der", plural="(kein Plural)", group="Arbeit")
V("zurechtkommen", "Verb, trennbar", "to manage, to get by", "So viel, dass ich gut zurechtkomme.", "Mit 1500 Euro komme ich kaum zurecht.", group="Geld", forms="kommt zurecht – ist zurechtgekommen", note="also: klarkommen (ugs.)")
V("einschätzen", "Verb, trennbar", "to estimate, to assess", "Ich kann es nicht so genau einschätzen.", "Wie schätzt du die Situation ein?", group="Meinung", forms="schätzt ein – hat eingeschätzt")
V("im Schnitt", "Ausdruck", "on average", "Im Schnitt vielleicht 2000 netto", "Im Schnitt arbeite ich 40 Stunden pro Woche.", level="expression", group="Geld", note="= durchschnittlich")
V("verraten", "Verb", "to reveal, to give away", "Sie wollen mir Ihr Gehalt nicht verraten.", "Verrat mir dein Geheimnis!", group="Kommunikation", forms="verrät – hat verraten")
V("Tabu", "Nomen", "taboo", "Ist das eine Tabufrage in Deutschland", "Über Geld zu sprechen ist ein Tabu.", article="das", plural="die Tabus", group="Gesellschaft", note="das Tabuthema")
V("Freiberufler/in", "Nomen", "freelancer", "bei einem Freiberufler", "Als Freiberuflerin arbeitet sie von zu Hause.", article="der/die", plural="die Freiberufler/innen", group="Arbeit")
V("anstellen", "Verb, trennbar", "to employ, to hire", "Wenn mich einer fest anstellen will", "Die Firma hat zehn neue Leute angestellt.", group="Arbeit", forms="stellt an – hat angestellt", note="fest angestellt = permanently employed")
V("Neid", "Nomen", "envy", "oder Neid oder so was", "Neid ist ein schlechtes Gefühl.", article="der", plural="(kein Plural)", group="Gefühle", note="neidisch; jemandem etwas neiden; der Neider")
V("anerkennen", "Verb, trennbar", "to recognise, to acknowledge", "In Amerika wird das anerkannt", "Ihre Arbeit wird nicht anerkannt.", group="Gesellschaft", forms="erkennt an – hat anerkannt", note="die Anerkennung")
V("Gehaltserhöhung", "Nomen", "pay rise", "wenn wir eine Gehaltserhöhung kriegen", "Ich möchte um eine Gehaltserhöhung bitten.", article="die", plural="die Gehaltserhöhungen", group="Arbeit")
V("für sich behalten", "Ausdruck", "to keep to oneself", "Also bitte für sich behalten", "Kannst du das bitte für dich behalten?", level="expression", group="Kommunikation")
V("sich schämen", "Verb, refl.", "to be ashamed", "die sich für ihr Gehalt schon schämen", "Ich schäme mich für meinen Fehler.", group="Gefühle", forms="schämt sich – hat sich geschämt", note="sich schämen für + Akk.")
V("gerechtfertigt", "Adj./Partizip", "justified", "dann ist es ja auch gerechtfertigt", "Die Kritik ist gerechtfertigt.", group="Meinung")
V("Durchschnittseinkommen", "Nomen", "average income", "dass das normale Durchschnittseinkommen", "Das Durchschnittseinkommen ist gestiegen.", article="das", plural="die Durchschnittseinkommen", group="Geld")
V("Anspruch", "Nomen", "demand, expectation; claim", "nicht allzu große Ansprüche hat", "Sie hat hohe Ansprüche an ihre Wohnung.", article="der", plural="die Ansprüche", group="Leben", note="anspruchsvoll (chapter 29)")
V("Umland", "Nomen", "surrounding area", "Ich wohne im Umland", "Viele Pendler wohnen im Umland.", article="das", plural="(kein Plural)", group="Wohnen")
V("Altenpflege", "Nomen", "care for the elderly", "die in der Altenpflege arbeiten", "In der Altenpflege fehlen Fachkräfte.", article="die", plural="(kein Plural)", group="Arbeit")
V("abraten", "Verb, trennbar", "to advise against", "Ich würde abraten, nach Frankfurt zu ziehen.", "Ich rate dir davon ab.", group="Meinung", forms="rät ab – hat abgeraten", note="Gegenteil: raten zu, empfehlen")
V("gönnen", "Verb", "not to begrudge; to treat", "Ich gönne jedem das Gehalt", "Ich gönne dir deinen Erfolg.", group="Gefühle", forms="gönnt – hat gegönnt", note="sich etwas gönnen = treat oneself (chapter 24)")
c.grammar_lib("indirekte_fragen", ["Und darf ich fragen, was du beruflich machst?", "Ich bin jetzt kein Jurist, deswegen weiß ich das nicht genau, ob man das offiziell darf.", "wo der Unterschied zwischen Brutto- und Nettogehalt ist"],
 new=["Darf ich fragen, wie viel Sie verdienen?", "Ich weiß nicht, ob ich mehr Geld verlangen kann.", "Können Sie mir sagen, wann das Gehalt kommt?"],
 note="Polite questions about sensitive topics are often indirect: Darf ich fragen, …? / Ich wollte fragen, ob … The verb goes to the end.", title_en="Review: polite indirect questions – Darf ich fragen, was …?")
c.grammar_new("passiv_modal", "Passiv mit Modalverb: soll geredet werden, muss bezahlt werden", "Passive with modal verbs",
 "The passive can combine with modal verbs: modal verb (conjugated) + Partizip II + werden (infinitive at the end). Präsens: Das muss bezahlt werden. Viele Jobs sollten besser bezahlt werden. In a subordinate clause, the modal goes to the very end: …, dass nicht so viel geredet werden soll. Without a subject (impersonal), es may be left out: Hier darf nicht geraucht werden.",
 {"head": ["Modalverb", "Passiv-Infinitiv", "Beispiel"], "rows": [["muss", "bezahlt werden", "Die Miete muss bezahlt werden."], ["sollte", "besser bezahlt werden", "Viele Jobs sollten besser bezahlt werden."], ["soll (Nebensatz)", "geredet werden soll", "…, dass nicht so viel geredet werden soll."], ["kann", "gelöst werden", "Das Problem kann gelöst werden."], ["darf", "verraten werden", "Das Gehalt darf nicht verraten werden."]]},
 ["Viele Jobs sollten vielleicht sogar besser bezahlt werden", "dass natürlich unter den Mitarbeitern auch nicht so viel drüber geredet werden soll", "In Amerika wird das anerkannt"],
 ["Pflegekräfte sollten besser bezahlt werden.", "Das Gehalt darf nicht öffentlich gemacht werden.", "Die Rechnung muss bis Freitag bezahlt werden."],
 "Order at the end: Partizip + werden + (modal in subordinate clauses): bezahlt werden muss – not *werden bezahlt muss*. In the main clause, the modal is in position 2.",
 [{"q": "Die Miete muss pünktlich bezahlt ___.", "a": "werden"}, {"q": "Viele Jobs ___ besser bezahlt werden. (sollen, Konj. II)", "a": "sollten"}, {"q": "…, dass das Gehalt nicht verraten werden ___. (dürfen)", "a": "darf"}])
c.grammar_lib("dativ_verben", ["Ich gönne jedem das Gehalt", "und hier wird das den Leuten geneidet", "damit ich denen auch helfen kann"],
 new=["Ich gönne dir den Erfolg.", "Kannst du mir erklären, was netto bedeutet?", "Ich rate dir davon ab."],
 note="Verbs about attitudes to others often take the person in the dative: jemandem etwas gönnen / neiden, jemandem helfen, jemandem (von etwas) abraten.",
 title_en="Review: dative verbs – jemandem etwas gönnen")
t = c.t
c.write(
 title_de="Über Geld spricht man nicht?", title_en="Salaries and the cost of living in Frankfurt",
 hook="In Germany's financial capital, Easy German asks the taboo question: How much do you earn? Some answer with exact figures (from 2000 to over 300,000 euros), others refuse – it's in their contract. Why do Germans not talk about money, and what do you need to live in Frankfurt?",
 study_time_min=180,
 outcomes=[{"de": "Ich kann über Gehalt und Lebenskosten sprechen.", "en": "I can talk about salary and the cost of living."},
  {"de": "Ich kann Brutto und Netto unterscheiden und Beträge nennen.", "en": "I can distinguish gross and net and say amounts."},
  {"de": "Ich kann höflich indirekt fragen.", "en": "I can ask polite indirect questions."},
  {"de": "Ich kann das Passiv mit Modalverben benutzen.", "en": "I can use the passive with modal verbs."},
  {"de": "Ich kann meine Meinung zu einem Tabuthema sagen.", "en": "I can give my opinion on a taboo topic."}],
 toc={"kommunikation": ["über Geld sprechen", "höflich nachfragen", "Meinung zu Tabus"], "wortschatz": ["Gehalt und Arbeit", "Wirtschaft", "Gefühle: Neid, Scham"], "grammatik": ["Darf ich fragen, was …?", "Passiv mit Modalverb: sollte bezahlt werden", "jemandem etwas gönnen"], "aussprache": ["Große Zahlen: 3500, 70.000, 300.000"], "landeskunde": "Gehalt – ein Tabuthema in Deutschland", "film": "We Asked People in Frankfurt What They Earn"},
 meet_episode={"intro": "Cari and Manuel go to Frankfurt, Germany's financial centre with the stock exchange and skyscrapers. They ask people how much they earn, why salaries are a taboo in Germany, how much money you need to live in the expensive city and whether Germans should talk about salaries more openly.",
  "speakers": ["Cari", "Manuel"], "format": "Street interviews in the banking district; many numbers.",
  "before_watch": ["Do people in your country talk about their salaries?", "What is the difference between gross and net?", "How much money do you need to live well in your city?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Why did Easy German go to Frankfurt?", "options": ["It is the financial capital of Germany.", "It is the capital of Germany.", "It is the cheapest city."], "answer": 0},
   {"q": "How do many people react to the question?", "options": ["Some refuse to answer – it's private or in their contract.", "Everyone answers happily.", "Nobody answers."], "answer": 0},
   {"q": "What is Manuel's conclusion?", "options": ["Some earn very much, but many earn little and still pay high rents.", "Everybody in Frankfurt is rich.", "Salaries are the same as in Berlin."], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What is Person 3's job?", "options": ["Self-employed financial adviser", "Tattoo artist", "Copywriter"], "answer": 0, "t": t("Vermögensberater")},
   {"q": "How much does the tattoo artist earn on average?", "options": ["About 2000 net", "About 4000 net", "About 300,000 a year"], "answer": 0, "t": t("Im Schnitt vielleicht 2000 netto")},
   {"q": "Why, according to Person 17, do Germans not talk about salaries?", "options": ["Because of envy", "Because it is illegal", "Because nobody is interested"], "answer": 0, "t": t("zu viele Neider")},
   {"q": "Why don't men in suits give interviews?", "options": ["They want to show they are busy.", "They don't speak German.", "They are shy."], "answer": 0, "t": t("dass du busy bist")},
   {"q": "How much do many people in elderly care earn net, according to Person 28?", "options": ["1200 euros", "3500 euros", "2000 euros"], "answer": 0, "t": t("netto 1200 Euro")}]}},
 vocab_map={"title": "Geld und Arbeit", "groups": [
   {"label": "Gehalt", "items": ["verdienen", "brutto / netto", "das Gehalt", "sechsstellig", "im Schnitt", "das Durchschnittseinkommen", "die Gehaltserhöhung"]},
   {"label": "Arbeit", "items": ["selbstständig", "der Freiberufler", "anstellen", "der Vertrag", "der Vertrieb", "die Altenpflege"]},
   {"label": "Stadt und Leben", "items": ["die Börse", "das Hochhaus", "das Umland", "zurechtkommen", "der Anspruch", "abraten"]},
   {"label": "Gefühle und Gesellschaft", "items": ["das Tabu", "verraten", "für sich behalten", "der Neid", "gönnen", "sich schämen", "anerkennen", "gerechtfertigt", "einschätzen"]}]},
 pronunciation={"focus": "Große Zahlen sprechen", "explanation": "German numbers are written as one word and spoken from the thousands down, with the units before the tens: 3700 = dreitausendsiebenhundert; 3500 = dreitausendfünfhundert; 70.000 = siebzigtausend; 300.000 = dreihunderttausend. In writing, a dot separates thousands (70.000) and a comma separates decimals.",
  "items": [{"de": "3700", "note": "dreitausendsiebenhundert"}, {"de": "60.000", "note": "sechzigtausend"}, {"de": "300.000", "note": "dreihunderttausend"}, {"de": "1200 €", "note": "tausendzweihundert Euro / zwölfhundert Euro"}],
  "task": "Sagen Sie: „Sie verdient 3500 Euro brutto im Monat, das sind 42.000 Euro im Jahr.“"},
 real_life=[{"title": "Gehaltsgespräch", "context": "Eine Mitarbeiterin spricht mit ihrem Chef. / An employee talks to her boss.", "lines": [
   {"speaker": "Frau Kern", "text": "Herr Wolf, darf ich fragen, ob wir über mein Gehalt sprechen können?"}, {"speaker": "Herr Wolf", "text": "Natürlich. Worum geht es genau?"},
   {"speaker": "Frau Kern", "text": "Ich arbeite seit drei Jahren hier und habe viele neue Aufgaben. Ich finde, meine Arbeit sollte besser bezahlt werden."}, {"speaker": "Herr Wolf", "text": "Ihre Arbeit wird sehr anerkannt. Wir können über eine Gehaltserhöhung von fünf Prozent sprechen."},
   {"speaker": "Frau Kern", "text": "Danke, das freut mich."}]},
  {"title": "Unter Freunden", "context": "Zwei Freunde nach einem Jobwechsel. / Two friends after a job change.", "lines": [
   {"speaker": "Tom", "text": "Und, verdienst du im neuen Job mehr?"}, {"speaker": "Lisa", "text": "Ja, netto etwa 400 Euro mehr. Aber bitte behalt das für dich."},
   {"speaker": "Tom", "text": "Klar. Ich gönne es dir! Kommst du jetzt besser zurecht?"}, {"speaker": "Lisa", "text": "Viel besser. Aber die Miete in München ist trotzdem verrückt."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Geld und Arbeit", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["das Gehalt", "salary"], ["brutto", "gross"], ["netto", "net"], ["selbstständig", "self-employed"], ["der Vertrag", "contract"], ["die Gehaltserhöhung", "pay rise"], ["der Neid", "envy"], ["das Umland", "surrounding area"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer verdient was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum sagt Person 4 keine genaue Zahl?", "options": ["Das steht in ihrem Vertrag.", "Sie weiß es nicht.", "Sie verdient nichts."], "answer": 0, "explain": "„Das steht leider in unserem Vertrag.“", "t": t("in unserem Vertrag")},
   {"q": "Wie viel verdient Person 7, die neu im Job ist?", "options": ["70.000 Euro im Jahr", "7000 Euro im Monat", "17.000 Euro im Jahr"], "answer": 0, "explain": "„Ich verdiene 70.000 Euro im Jahr.“", "t": t("70.000 Euro im Jahr")},
   {"q": "Warum verdient Person 13 gerade nichts?", "options": ["Sie ist auf Weltreise.", "Sie ist arbeitslos.", "Sie studiert."], "answer": 0, "explain": "„… weil ich auf Weltreise bin …“", "t": t("auf Weltreise")},
   {"q": "Was braucht man laut Person 23 in Frankfurt?", "options": ["80.000 im Jahr", "30.000 im Jahr", "200.000 im Jahr"], "answer": 0, "explain": "„… 80.000 wahrscheinlich schon mittlerweile.“", "t": t("80.000")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "In Amerika spricht man laut Person 15 offener über Geld.", "answer": True, "explain": "„In Amerika ist das was anderes.“", "t": t("In Amerika ist das was anderes.")},
   {"q": "Person 4 darf mit Kollegen frei über ihr Gehalt sprechen.", "answer": False, "explain": "„Also bitte für sich behalten …“", "t": t("bitte für sich behalten")},
   {"q": "Person 28 wohnt in Frankfurt.", "answer": False, "explain": "„Ich wohne im Umland …“", "t": t("Ich wohne im Umland")},
   {"q": "In Südamerika spricht man laut Person 13 locker über Gehälter.", "answer": True, "explain": "„… gehen sie extrem locker damit um.“", "t": t("extrem locker")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Indirekte Fragen", "instruction_de": "Ergänzen Sie ob, was, wie viel oder wo.", "instruction_en": "Fill in.", "items": [
   {"q": "Darf ich fragen, ___ Sie beruflich machen?", "answers": ["was"], "explain": "W-Frage → was."},
   {"q": "Ich weiß nicht, ___ man das offiziell darf.", "answers": ["ob"], "explain": "Ja/Nein-Frage → ob."},
   {"q": "Darf ich fragen, ___ Sie verdienen?", "answers": ["wie viel"], "explain": "Betrag → wie viel."},
   {"q": "Ich erkläre, ___ der Unterschied zwischen brutto und netto ist.", "answers": ["wo", "was"], "explain": "wo/was der Unterschied ist."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Passiv mit Modalverb", "instruction_de": "Ergänzen Sie werden, sollten oder soll.", "instruction_en": "Fill in.", "items": [
   {"q": "Viele Jobs sollten besser bezahlt ___.", "answers": ["werden"], "explain": "Partizip + werden."},
   {"q": "Pflegekräfte ___ besser bezahlt werden. (sollen, Konj. II)", "answers": ["sollten"], "explain": "Ratschlag → sollten."},
   {"q": "…, dass darüber nicht geredet werden ___.", "answers": ["soll"], "explain": "Modalverb am Ende."},
   {"q": "Die Miete muss jeden Monat bezahlt ___.", "answers": ["werden"], "explain": "muss … bezahlt werden."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Verben mit Dativ", "instruction_de": "Ergänzen Sie das Pronomen im Dativ.", "instruction_en": "Fill in the dative pronoun.", "items": [
   {"q": "Ich gönne ___ deinen Erfolg. (du)", "answers": ["dir"], "explain": "du → dir."},
   {"q": "Ich rate ___ davon ab, nach Frankfurt zu ziehen. (Sie)", "answers": ["Ihnen"], "explain": "Sie → Ihnen."},
   {"q": "Ich will ___ helfen. (sie, Plural)", "answers": ["ihnen"], "explain": "sie (Pl.) → ihnen."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["was", "Darf ich fragen,", "Sie beruflich", "machen?"], "answer": "Darf ich fragen, was Sie beruflich machen?", "alt": []},
   {"words": ["besser", "Viele Jobs", "bezahlt werden.", "sollten"], "answer": "Viele Jobs sollten besser bezahlt werden.", "alt": []},
   {"words": ["gut zurecht.", "Mit meinem Gehalt", "ich", "komme"], "answer": "Mit meinem Gehalt komme ich gut zurecht.", "alt": ["Ich komme mit meinem Gehalt gut zurecht."]},
   {"words": ["für sich.", "Er", "sein Gehalt", "behält"], "answer": "Er behält sein Gehalt für sich.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Was haben Sie raus am Ende des Monats?“", "options": ["Wie viel Geld bekommen Sie netto?", "Wann haben Sie frei?", "Was kaufen Sie?"], "answer": 0, "explain": "rausbekommen = netto bekommen.", "t": t("Was haben Sie raus")},
   {"q": "„Ich gönne jedem sein Gehalt.“", "options": ["Ich bin nicht neidisch.", "Ich zahle allen Gehalt.", "Ich will mehr Geld."], "answer": 0, "explain": "gönnen = sich freuen, dass jemand etwas hat.", "t": t("Ich gönne jedem")},
   {"q": "„… wenn es hochkommt“", "options": ["höchstens", "mindestens", "manchmal"], "answer": 0, "explain": "= im besten Fall, maximal.", "t": t("wenn es hochkommt")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Sollten wir über Geld sprechen?", "instruction_de": "Schreiben Sie 80–100 Wörter: Sollte man offen über Gehälter sprechen? Wie ist das in Ihrem Land? Benutzen Sie ein Passiv mit Modalverb und eine indirekte Frage.", "instruction_en": "Write 80–100 words: should people talk openly about salaries?",
   "items": [{"q": "Ihre Meinung – Ihr Land – Argumente – Fazit"}],
   "model": "In meinem Land fragt man oft direkt: „Wie viel verdienst du?“ In Deutschland ist das dagegen ein Tabuthema, und viele behalten ihr Gehalt für sich. Ich finde, man sollte offener darüber sprechen. Wenn man weiß, was Kollegen verdienen, kann man besser einschätzen, ob das eigene Gehalt gerechtfertigt ist. Besonders Frauen und Menschen in der Pflege sollten besser bezahlt werden. Natürlich gibt es auch Neid. Trotzdem glaube ich: Mehr Transparenz muss erlaubt werden. Ich frage mich manchmal, warum wir Angst vor diesem Thema haben."}],
 speaking_mission={"goal": "Diskutieren Sie: Sollten Gehälter öffentlich sein? / Should salaries be public?",
  "prep": ["Sammeln Sie Argumente dafür (Transparenz, Gerechtigkeit) und dagegen (Privatsphäre, Neid).", "Vergleichen Sie Deutschland mit Ihrem Land.", "Benutzen Sie das Passiv mit Modalverb."],
  "starters": ["Ich finde, Gehälter sollten …", "In meinem Land spricht man …", "Darf ich fragen, was du darüber denkst?", "… sollte(n) besser bezahlt werden.", "Ich gönne jedem …, aber …"],
  "checklist": ["I gave two arguments.", "I used an indirect question.", "I used a passive with a modal verb.", "I said a large number correctly."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Was bleibt nach Steuern: brutto oder netto?", "a": "netto"}, {"q": "Darf ich fragen, ___ Sie verdienen?", "a": "wie viel"}, {"q": "Viele Jobs sollten besser bezahlt ___.", "a": "werden"},
   {"q": "Was ist die Börse?", "a": "der Ort, an dem Aktien gehandelt werden"}, {"q": "Gegenteil von „selbstständig“?", "a": "angestellt"}, {"q": "Wie spricht man 70.000?", "a": "siebzigtausend"}, {"q": "Ich gönne ___ das. (du)", "a": "dir"}],
  "can_do": ["I can talk about salaries and the cost of living.", "I can ask polite indirect questions.", "I can use the passive with modal verbs.", "I can discuss why money is a taboo topic in Germany."]},
 sprachmemo={"prompts": ["Spricht man in Ihrem Land offen über Gehälter?", "Was braucht man in Ihrer Stadt, um gut zu leben?", "Welche Berufe sollten besser bezahlt werden?", "Würden Sie nach Frankfurt ziehen? Warum (nicht)?"]},
 culture_note={"title": "Gehalt – ein Tabuthema", "text": "Most Germans find it impolite to ask about someone's salary, and many employment contracts contain a confidentiality clause – although German courts have ruled that such clauses are often not enforceable, because employees may talk about pay to find out whether they are treated fairly. Since 2018, the Pay Transparency Act (Entgelttransparenzgesetz) allows employees in larger companies to ask how colleagues of the other gender in similar jobs are paid. Frankfurt am Main, home of the European Central Bank, the Bundesbank and the stock exchange, has some of Germany's highest salaries – and some of its highest rents, which makes life hard for people in low-paid jobs such as elderly care."})
