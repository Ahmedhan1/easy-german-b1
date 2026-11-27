"""ep020 – Asking Berliners What They Just Thought of | Easy German 542"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(20, "TIZ074_bL9Y", "Asking Berliners What They Just Thought of | Easy German 542", 891, ads=[(423, 531, "wisst ihr woran ich gerade gedacht habe … GLS … tolles Angebot")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, woran denkst du gerade?"), (J, "Ah, ich will heute Abend kochen, und ich will etwas Experimentelles kochen, und daran denke ich."),
 (H, "Ich habe gerade gedacht: Wie cool wäre das, wenn wir von all den Menschen hier auf der Straße wissen könnten, woran sie gerade denken?"),
 (J, "Ja, pass auf, lass uns das doch machen!"), (H, "Ja, wir fragen das jetzt einfach mal. Los geht's!"),
 (I, "Was denkst du gerade?"), (P(1), "Dass es wärmer sein könnte."),
 (I, "An was denkst du gerade?"), (P(2), "Dass ich hoffentlich gut Deutsch spreche. Und ja, eigentlich laufe ich nur hier so rum. Ich bin in Berlin nur zu Besuch bei meinem Bruder."),
 (P(3), "An die Arbeit denke ich."), (I, "Ja? Das heißt, du gehst arbeiten, und jetzt im Kopf überlegst du schon, was zu tun ist?"), (P(3), "Ja. Wird vielleicht nicht so viel los sein, aber ja.", unc("ASR: 'wir vi ja vielleicht nicht so viel los sein'")),
 (P(4), "Ich denke jetzt gerade, dass ich nach Hause gehe mit meinen Hunden und mich erst mal hinsetze, eine Tasse Kaffee trinke, und dann geht's wieder weiter, und dann kann das Wochenende beginnen."),
 (I, "Woran denkst du gerade?"), (P(5), "An Shopping."), (P(6), "Ja, ich auch. Wir müssen noch ein paar Dinge kaufen, bevor wir nach Hause gehen."),
 (I, "Woran denkst du gerade?"), (P(7), "An die Winterferien. Wir haben in Berlin Winterferien jetzt ab nächster Woche. Heute ist Zeugnistag, und dann geht's nächste Woche in den Urlaub."),
 (I, "Und du bist Lehrerin und freust dich auf den Urlaub?"), (P(7), "Ich bin Mutter und freue mich auf die freie Zeit mit dem Kind."),
 (P(8), "Ich habe gerade an Beckenbodengymnastik gedacht, weil ich gerade schwanger bin."), (I, "Ja."), (P(8), "Und nicht mehr in meinen Mantel reinpasse."), (J, "Ich auch nicht. Allerdings sind die Gründe anders."),
 (I, "Was denkst du gerade?"), (P(9), "Dass ich es einen lustigen Zufall finde, dass du hier vorbeikommst, wo ich neulich endlich mal geschafft habe, eure Seite anzuschauen."), (I, "Fantastisch! Das freut mich so sehr."),
 (P(10), "Also, ich denke jetzt gerade auf jeden Fall daran, dass ich nach Hause gehen muss, und dann muss ich auf jeden Fall noch ein bisschen zu Hause aufräumen, und ich werde nachher noch ins Gym gehen, weil ich auf jeden Fall trainieren möchte, weil ich diese Woche noch nicht gegangen bin."),
 (P(10), "Und ich habe mir eigentlich das Ziel gesetzt fürs neue Jahr, dreimal die Woche zu gehen. Und anschließend muss ich mich noch um meine Vögel kümmern, weil ich habe zwei Wellensittiche, die wohnen bei mir. Und genau, das war's erst mal."),
 (P(11), "Dass mein Backup endlich läuft."),
 (P(12), "Ja, aber ehrlich gesagt denke ich an so viel und an nichts, dass man da gar nicht hinterherkommt."), (I, "Also sehr philosophisch. Was denken Sie gerade im Augenblick?"),
 (P(13), "Über die Welt oder über mich selbst?"), (I, "Eher so über Sie selbst."),
 (P(13), "Weil über die Welt kann ich nichts mehr hören. Also na ja, aber das hängt nun leider zusammen, weil ich in dieser lebe. Keine bessere Zeit: Kriege."),
 (P(13), "Und ich bin ja 1941 geboren, mitten im Krieg, war verschüttet, wurde gerettet und habe gedacht, das war's jetzt mit Kriegen. Und dann muss ich heute erleben, dass all der Mist wiederkommt."),
 (P(13), "Ich wusste, dass es in der Bundesrepublik nicht so gut ist. Wir hatten Herrn Filbinger, Herrn Kiesinger, Herrn Globke, all die alten Nazis. Aber dass es so kommen würde, wie es jetzt ist, das betrifft mich persönlich, ja."),
 (P(14), "Also ich war beschäftigt mit diesen Gedanken: Palästina und Israel, wie die Debatte nicht zu einem Dialog geführt wird, sondern zu Monologen von den Leuten von unterschiedlichen Seiten. Dass die miteinander nicht kommunizieren, sondern jeder einfach seine Meinung schreit."),
 (P(14), "Also ich war beschäftigt mit den Gedanken, wie man einen Ort schaffen kann, wo man sich gegenseitig verstehen kann und auch Platz nehmen kann, einfach seine Gedanken und Probleme in der Welt zu reflektieren.", unc("ASR: 'dass man gegenseitig verstehen konnte und auch Platz nehmen einfach an seine Gedanken' – non-native speaker, partly reconstructed")),
 (I, "Ja, das war eine schwierige Frage. Und was beschäftigt dich momentan am meisten?"),
 (P(15), "Ich bin gerade nach Kopenhagen umgezogen. Also ja, halt neue Freunde finden und mich da so einwohnen und die Gegend kennenlernen. Ja, so das."),
 (I, "Und was beschäftigt Sie so im Kopf in der letzten Zeit?"), (P(16), "Ja, das ist Krankheit. Mein Mann, der ist im Krankenhaus, und der kommt morgen wahrscheinlich wieder raus."),
 (P(16), "Und na ja, da ist diese ganze … was alles noch drum und dran ist, diese Nachuntersuchung und so und alles. Also das ist eine schwierige Zeit immer."),
 (P(17), "Ja, genau, am meisten: die politische Situation, in der wir momentan hier so leben, in Deutschland, speziell in Deutschland, und natürlich Europa, und dann auch AfD, auch die ganze Welt. Ich glaube, der Krieg und der Klimawandel beschäftigen mich sehr."), (I, "Ja. Jetzt fühle ich mich gerade schlecht."),
 (P(18), "Bei mir sind die Prüfungen geschrieben, aber natürlich, das schwebt immer ein bisschen im Hinterkopf. Aber im Moment habe ich gerade meine Prüfungsphase hinter mir und bekomme bald Bescheid. Darum ist das ein bisschen in den Vordergrund gerückt."),
 (I, "Was beschäftigt dich momentan am meisten?"),
 (P(19), "Also momentan beschäftigt mich eigentlich am meisten, dass ich noch Abitur schreiben muss jetzt, und das wird sehr stressig, gerade weil ich Italienisch und Biologie Leistungskurs hab. Ist richtig viel zu lernen, da kommt richtig viel auf mich zu."),
 (P(19), "Und eigentlich ist das das Hauptthema gerade momentan. Also für viel anderes ist gerade kein Platz in meinem Leben."),
 (P(20), "Geld, Geld, ja. Also ich bin zwischen Jobs und versuche einfach, mein finanzielles Leben ein bisschen umzustrukturieren. Daher ist das bisschen das große Problem, wenn man auch freiberuflich arbeitet. Ja, das ist die nervige Frage gerade."),
 (P(20), "Also das beschäftigt mich viel, und auch die politischen Sachen, die gerade überall, auch in Deutschland, passieren. Also das nervt mich, ja."),
 (I, "Ich schätze, das beschäftigt dich jetzt am meisten, oder?"), (P(8), "Ja, genau. Weil ich zu spät angefangen habe, Sport zu machen, und jetzt ein bisschen Panik habe, dass ich dann in zwei Monaten sehr erschöpft sein werde, wenn es zur Geburt kommt.", unc("ASR: 'in Z D Monaten' – number not certain; 'zwei' assumed")),
 (I, "Ah, wir drücken dir die Daumen!"), (P(8), "Ja, vielen Dank!"),
 (P(8), "Und ich habe vor zwei Tagen Sport gemacht, und ich habe davon jetzt immer noch Muskelkater."),
 (P(21), "Ich bin eigentlich sehr glücklich und zufrieden, sodass ich keine großen Probleme habe, um die Welt zu verändern."),
 (P(21), "Natürlich gibt uns der Alltag genügend Sorgen, auch mal nach unten zu schauen, nicht nur mal nach oben. Und gerade die jetzige Situation mit der Auseinandersetzung in der Ukraine sowie im Nahen Osten: Natürlich macht man sich da Gedanken drüber."),
 (I, "Bist du so ein Typ, der viel nachdenkt, viel grübelt, oder machst du dir gar nicht so viele Gedanken?"),
 (P(22), "Ja, also ich bin Psychotherapeutin, deswegen kenne ich mich mit Nachdenken und Grübeln sehr gut aus. Und ich würde auch sagen, dass ich manchmal selbst dazu neige, etwas zu überanalysieren."),
 (P(22), "Und dann weiß ich aber, dass das nichts bringt und dass man ja einfach aufhören muss damit und sich ablenkt. Und ich habe so ein paar Mind-Hacks sozusagen, die ich dann anwenden kann."),
 (P(16), "Nee, ich denke viel nach, aber weil ich zwei Kinder habe und in was für einer Welt die leben. Aber ich bin trotzdem ein fröhlicher Mensch und viel am Quatschen, und laute Musik."),
 (P(13), "Also, da ich in der Kultur zugange war, viel mit Kunst zu tun hatte und immer überlegt habe, wie die Welt reflektiert wird, ist es auch mein Job von morgens bis abends, und manchmal nachts, weil ich nicht schlafen kann."),
 (P(13), "Nach dem Motto: Es gab ja einen Kabarettisten, der hat gesagt: Heute mach ich mir kein Abendbrot, heute mach ich mir Gedanken.", unc("ASR: 'heute ma ich mir kein Abendbrot heute ma ich mir bedanken' – the well-known joke (Heinz Erhardt / Loriot tradition) is 'Gedanken'")),
 (I, "Bist du so ein Typ, der viel nachdenkt, viel grübelt, oder verschwendest du wenig Zeit zum Nachdenken?"),
 (P(23), "Ich muss sagen, ich verschwende eigentlich ein bisschen zu wenig Zeit zum Nachdenken. Also ich bin ein sehr offener, sehr spontaner Mensch, und dadurch denke ich eigentlich nicht viel nach, bevor ich handle. Also auch jetzt zum Beispiel, keine Ahnung, ich denke nicht viel nach, ich mache einfach so."),
 (P(24), "Ja, ich würde sagen, ich habe beide Anteile in mir. Ich mache mir schon viele Gedanken über die Welt, über auch meine eigene Familie, meine eigene Lebenssituation."),
 (P(24), "Ich bin alleinerziehend mit zwei Kindern. Das heißt, ich muss für die da sein als Mensch und auch für sie sorgen, natürlich wirtschaftlich."),
 (P(24), "Aber ich versuche, mir viele schöne Momente auch im Leben zu schaffen, weil ich glaube, wenn man nicht auch eine positive Seite hat und das Leben genießt, dann kann ich auch nichts in der Welt positiv bewegen.", unc("ASR: 'das W die Höle kann ich auch nichts in der Welt bewegen positiv'")),
 (I, "Dann können Sie Ihren Kindern auch nicht helfen."), (P(24), "Genau."),
 (I, "Führen Sie manchmal Gespräche mit sich selbst im Kopf?"), (P(16), "Ja, das bleibt nicht aus."),
 (P(21), "Doch, eigentlich schon, möchte ich meinen. Und ich glaube, ohne sich Gedanken zu machen und ohne Gedanken im Kopf zu bearbeiten und zu verarbeiten, würde die Welt nicht funktionieren. Dann würde man als Mensch nicht mehr, ich sag's mal so locker, normal ticken."),
 (P(25), "Nee, nicht unbedingt. Ich glaube, drüber nachdenken ja, aber ich führe keinen inneren Dialog."), (I, "Ja, das endet manchmal schlecht."), (I, "Dann haben Sie es echt einfacher.", unc("ASR between: 'wenn man dannel recht nee nee' – unclear")),
 (P(25), "Mein Mann macht das. Wenn wir im Garten sind, da spricht der manchmal, und dann denke ich: Da ist noch jemand da. Aber das soll ja gesund sein, eigentlich.", unc("ASR: 'ja eigentlich hat man mein Mann macht das'")),
 (P(26), "Ja, bestimmt. Eigentlich über alles halt. Als ob man manchmal so ein YouTube-Vlogger wäre und man so, keine Ahnung, zum Spiegel spricht, zu sich selbst oder zu der Kamera. Aber eigentlich ist da ja keiner. Also so was, manchmal."),
 (I, "Führst du manchmal Gespräche in deinem Kopf? Erzähl mal!"),
 (P(27), "Ich führe sie im Kopf, ich rede aber auch mit mir selber und lach dann auch. Und finde, das ist auch kein Zeichen von Einsamkeit, sondern man setzt sich mal mit was auseinander, und ich muss es jetzt mal laut sagen, dann verändert sich vielleicht was."),
 (P(28), "Also, es kommt auf das Thema an, muss ich sagen. Aber schon eher eine Diskussion, eine gepflegte, ja, respektvolle. Wie eine Chefetage, genau: Projekte vorstellen und entscheiden.", unc("ASR: 'eine gepflichte ja respektvoll eine Chefetage'")),
 (P(29), "Tatsächlich spreche ich sogar selbst, also nicht nur im Kopf, sondern ich spreche auch so mit mir selbst. Das klingt vielleicht ein bisschen gruselig, aber es sind manchmal interessante Konversationen."),
 (P(22), "Jeder hat ja irgendwie so ein paar verschiedene Stimmen in sich drin."), (I, "Ist diese Stimme freundlich zu dir, oder ist sie manchmal nicht immer nett?"), (P(22), "Ja, da gibt's immer die Version und die Version.", unc("ASR before: 'ob ich da jetzt streite diskutiere ich ist dieser deine Stimme freundlich' – speaker change uncertain")),
 (P(22), "Und ich habe mir so ein paar Strategien zurechtgelegt: Wenn ich merke, dass ich dreimal denselben Gedanken habe und nicht ins Handeln gekommen bin, dann muss ich jetzt endlich aktiv werden, damit ich rauskomme aus dieser Gedankenspirale."),
 (P(22), "Weil sonst geht die Gedankenspirale weiter und weiter und weiter, und das führt ja zu nichts. Da sitzt man dann drei Stunden lang auf der Couch und fragt sich: Was habe ich den ganzen Tag gemacht? Ich habe einfach nur sinnlos nachgedacht. Es war nicht lösungsorientiert."),
 (H, "Jetzt seid ihr dran! Wir wollen von euch wissen: Was beschäftigt euch denn gerade? Worüber denkt ihr nach? Worüber grübelt ihr im Moment? Schreibt uns mal einen Kommentar hier unter das Video!"),
 (J, "Ja, ja, das möchte ich auch wissen."), (H, "Janusch wird eure Kommentare lesen. Und ihr könnt weiter Deutsch lernen mit uns: Ihr könnt entweder nach Berlin kommen und hier in der GLS einen Sprachkurs machen, oder ihr könnt auch interaktive Übungen machen, und zwar mit der Easy-German-Mitgliedschaft."),
 (H, "Das ist vielleicht noch ein guter Tipp zum Schluss. Klickt mal hier oben: Easy-German-Mitgliedschaft. Dann gibt's zu allen unseren Videos Vokabeln und interaktive Übungen. Bis nächste Woche!"), (J, "Ciao!"),
]
for a in [(24, "dass es wärmer sein könn", "Dass es wärmer sein könnte.", "ASR cut-off", "high"), (81, "an die winterfäen … winterfeen", "An die Winterferien … Winterferien", "ASR", "high"), (99, "Beckenbodengymnastik", "Beckenbodengymnastik", "Kept (pelvic floor exercises)", "high"),
          (124, "ins streym gehen", "ins Gym gehen", "ASR", "medium"), (139, "Wellensittiche", "Wellensittiche", "Kept (budgerigars)", "high"), (188, "Herrn Filbinger Herrn Kiesinger Herrn glopke", "Herrn Filbinger, Herrn Kiesinger, Herrn Globke", "Names of post-war West German politicians with a Nazi past", "high"),
          (204, "wie den Debatte nicht zu eine Dialog geft wde sondern zu Monologs", "wie die Debatte nicht zu einem Dialog geführt wird, sondern zu Monologen", "Non-native speaker; ASR", "medium"), (290, "AFD", "AfD", "Party name", "high"),
          (324, "italienischenchen biologie leistungskurs", "Italienisch und Biologie Leistungskurs", "ASR", "medium"), (548, "überanalysieren", "überanalysieren", "Kept", "high"), (604, "nicht viel nach bevor ich Hand", "nicht viel nach, bevor ich handle", "ASR", "high"),
          (831, "Lösungs orientiert", "lösungsorientiert", "Spelling", "high")]:
    c.log(*a)
V = c.vocab
V("denken an", "Verb", "to think of / about", "Janusch, woran denkst du gerade?", "Ich denke oft an meine Familie.", group="Gedanken", forms="denkt – hat gedacht", colloc="denken an + Akk.; daran / woran")
V("Zufall", "Nomen", "coincidence", "Dass ich es einen lustigen Zufall finde", "Was für ein Zufall, dass wir uns hier treffen!", article="der", plural="die Zufälle", group="Alltag")
V("aufräumen", "Verb, trennbar", "to tidy up", "dann muss ich auf jeden Fall noch ein bisschen zu Hause aufräumen", "Am Samstag räume ich meine Wohnung auf.", group="Alltag", forms="räumt auf – hat aufgeräumt")
V("sich ein Ziel setzen", "Ausdruck", "to set oneself a goal", "Und ich habe mir eigentlich das Ziel gesetzt fürs neue Jahr", "Ich habe mir das Ziel gesetzt, jeden Tag zu lesen.", level="expression", group="Ziele", note="Recycled from chapter 2 (das Ziel)")
V("hinterherkommen", "Verb, trennbar", "to keep up", "dass man da gar nicht hinterherkommt", "Bei so vielen E-Mails komme ich nicht hinterher.", level="extra", group="Gedanken", forms="kommt hinterher – ist hinterhergekommen")
V("zusammenhängen", "Verb, trennbar", "to be connected", "aber das hängt nun leider zusammen", "Die beiden Probleme hängen zusammen.", group="Gedanken", forms="hängt zusammen – hat zusammengehangen", note="der Zusammenhang")
V("retten", "Verb", "to rescue, to save", "war verschüttet, wurde gerettet", "Die Feuerwehr hat die Katze gerettet.", group="Geschichte", forms="rettet – hat gerettet")
V("betreffen", "Verb", "to concern, to affect", "das betrifft mich persönlich", "Die neue Regel betrifft alle Mitarbeiter.", group="Gedanken", forms="betrifft – hat betroffen", note="betroffen sein von (ch. 8)")
V("sich gegenseitig verstehen", "Ausdruck", "to understand each other", "wo man sich gegenseitig verstehen kann", "Wir müssen lernen, uns gegenseitig zu verstehen.", level="expression", group="Kommunikation")
V("beschäftigen", "Verb", "to occupy (one's mind), to preoccupy", "Und was beschäftigt dich momentan am meisten?", "Die Frage beschäftigt mich schon lange.", group="Gedanken", forms="beschäftigt – hat beschäftigt", note="sich beschäftigen mit = to deal with")
V("umziehen", "Verb, trennbar", "to move (house)", "Ich bin gerade nach Kopenhagen umgezogen.", "Wir ziehen nächsten Monat nach Köln um.", group="Leben", forms="zieht um – ist umgezogen", note="der Umzug")
V("Nachuntersuchung", "Nomen", "follow-up examination", "diese Nachuntersuchung und so", "Nach der Operation hat er eine Nachuntersuchung.", article="die", plural="die Nachuntersuchungen", level="extra", group="Gesundheit")
V("im Hinterkopf", "Ausdruck", "at the back of one's mind", "das schwebt immer ein bisschen im Hinterkopf", "Die Prüfung habe ich immer im Hinterkopf.", level="expression", group="Gedanken")
V("Bescheid bekommen", "Ausdruck", "to be informed, to hear back", "und bekomme bald Bescheid", "Wann bekomme ich Bescheid, ob ich die Stelle habe?", level="expression", group="Kommunikation", note="Bescheid sagen (ch. 13)")
V("Abitur", "Nomen", "school-leaving exam (A levels)", "dass ich noch Abitur schreiben muss jetzt", "Nach dem Abitur möchte sie studieren.", article="das", plural="die Abiture", group="Schule", note="informal: das Abi")
V("umstrukturieren", "Verb", "to restructure", "mein finanzielles Leben ein bisschen umzustrukturieren", "Die Firma will ihre Abteilungen umstrukturieren.", level="extra", group="Geld", forms="strukturiert um – hat umstrukturiert")
V("erschöpft", "Adj.", "exhausted", "dass ich dann in zwei Monaten sehr erschöpft sein werde", "Nach dem Marathon war ich völlig erschöpft.", group="Gesundheit")
V("jdm. die Daumen drücken", "Redewendung", "to keep one's fingers crossed for sb.", "Ah, wir drücken dir die Daumen!", "Morgen ist meine Prüfung. – Ich drücke dir die Daumen!", level="expression", group="Redewendungen")
V("Muskelkater", "Nomen", "sore muscles", "ich habe davon jetzt immer noch Muskelkater", "Nach dem Training hatte ich drei Tage Muskelkater.", article="der", plural="–", group="Gesundheit")
V("sich Gedanken machen über", "Ausdruck", "to think about, to worry about", "Natürlich macht man sich da Gedanken drüber.", "Mach dir keine Gedanken, das klappt schon.", level="expression", group="Gedanken")
V("grübeln", "Verb", "to brood, to ponder", "viel nachdenkt, viel grübelt", "Er grübelt die ganze Nacht über das Problem.", group="Gedanken", forms="grübelt – hat gegrübelt")
V("sich auskennen mit", "Verb, refl., trennbar", "to know a lot about", "deswegen kenne ich mich mit Nachdenken und Grübeln sehr gut aus", "Kennst du dich mit Computern aus?", group="Wissen", forms="kennt sich aus – hat sich ausgekannt")
V("neigen zu", "Verb", "to tend to", "dass ich manchmal selbst dazu neige, etwas zu überanalysieren", "Er neigt zu Übertreibungen.", level="extra", group="Persönlichkeit", forms="neigt – hat geneigt")
V("alleinerziehend", "Adj.", "single (parent)", "Ich bin alleinerziehend mit zwei Kindern.", "Viele Alleinerziehende brauchen Unterstützung.", group="Familie", note="der/die Alleinerziehende")
V("genießen", "Verb", "to enjoy", "und das Leben genießt", "Wir genießen die Sonne auf dem Balkon.", group="Gefühle", forms="genießt – hat genossen")
V("Einsamkeit", "Nomen", "loneliness", "das ist auch kein Zeichen von Einsamkeit", "Im Alter leiden viele Menschen unter Einsamkeit.", article="die", plural="–", group="Gefühle", note="einsam = lonely")
V("gruselig", "Adj.", "creepy, spooky", "Das klingt vielleicht ein bisschen gruselig", "Der Film war ziemlich gruselig.", group="Gefühle")
V("Gedankenspirale", "Nomen", "spiral of thoughts, overthinking loop", "damit ich rauskomme aus dieser Gedankenspirale", "Sport hilft mir, aus der Gedankenspirale herauszukommen.", article="die", plural="die Gedankenspiralen", level="extra", group="Gedanken")
c.grammar_lib("da_woerter", ["Janusch, woran denkst du gerade?", "und daran denke ich", "Worüber denkt ihr nach?"],
 new=["Woran denkst du? – An meinen Urlaub. / Daran, dass ich bald Urlaub habe.", "Worüber machst du dir Sorgen? – Über die Prüfung.", "Womit beschäftigst du dich gerade? – Mit meinem Umzug."],
 note="This chapter focuses on questions: wo(r)- + preposition asks about things (Woran? Worüber? Womit?); for people use the preposition + wen/wem (An wen denkst du?). The answer can be a noun (An die Arbeit) or da(r)- + dass-clause (Daran, dass ich nach Hause gehen muss).", title_en="Asking about thoughts: Woran denkst du? Worüber grübelst du?")
c.grammar_lib("als_ob", ["Als ob man manchmal so ein YouTube-Vlogger wäre"],
 new=["Ich rede manchmal mit mir, als ob jemand neben mir wäre.", "Sie tut so, als hätte sie keine Sorgen.", "Es fühlt sich an, als würde die Zeit stehen bleiben."],
 note="Here als ob introduces a comparison on its own, without so tun / aussehen: (Es ist,) als ob man ein Vlogger wäre.", title_en="Review: als ob + Konjunktiv II")
c.grammar_lib("futur1", ["und ich werde nachher noch ins Gym gehen", "dass ich dann in zwei Monaten sehr erschöpft sein werde", "Janusch wird eure Kommentare lesen."],
 new=["Ich werde morgen früh aufstehen.", "Du wirst sehen, alles wird gut.", "Sie wird wohl noch schlafen. (Vermutung)"],
 note="New angle: Futur I for predictions and fears (Ich werde erschöpft sein) and for promises (Janusch wird eure Kommentare lesen). In a dass-clause, werden comes at the very end: …, dass ich erschöpft sein werde.", title_en="Futur I for plans, predictions and promises")
t = c.t
c.write(
 title_de="Woran denkst du gerade?", title_en="Thoughts, worries and inner voices",
 hook="Warmer weather, the gym, two budgies, the Abitur, money, a husband in hospital, war and politics – or a conversation with your inner voices. Easy German asks Berliners what they were just thinking about and whether they brood a lot. An honest snapshot of what goes on in people's heads.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann sagen, woran ich denke und was mich beschäftigt.", "en": "I can say what I'm thinking about and what's on my mind."},
  {"de": "Ich kann mit woran / worüber nach Gedanken fragen.", "en": "I can ask about thoughts with woran / worüber."},
  {"de": "Ich kann Sorgen und Pläne mit dem Futur I ausdrücken.", "en": "I can express worries and plans with the Futur I."},
  {"de": "Ich kann über das Grübeln und Strategien dagegen sprechen.", "en": "I can talk about overthinking and strategies against it."},
  {"de": "Ich kann jemandem Glück wünschen (die Daumen drücken).", "en": "I can wish someone luck."}],
 toc={"kommunikation": ["über Gedanken sprechen", "Sorgen äußern", "Glück wünschen"], "wortschatz": ["Gedanken und Sorgen", "Alltag", "Gesundheit"], "grammatik": ["Woran? Worüber? – daran, darüber", "als ob (Wiederholung)", "Futur I: Pläne und Vorhersagen"], "aussprache": ["Wortakzent bei wo(r)-Wörtern"], "landeskunde": "Abitur und Leistungskurse", "film": "Asking Berliners What They Just Thought of"},
 meet_episode={"intro": "Janusch is thinking about an experimental dinner. Then Easy German asks people in Berlin what they were just thinking about, what is on their mind at the moment, whether they brood a lot and whether they talk to themselves. The answers range from shopping, winter holidays and a pregnancy to exams, money worries, politics and war – and strategies against endless thought spirals.",
  "speakers": ["Janusch"], "format": "Street interviews with people of all ages, including a psychotherapist, a pregnant woman, a student before her Abitur and a woman born in 1941.",
  "before_watch": ["What are you thinking about right now?", "What is on your mind at the moment?", "Do you sometimes talk to yourself?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the first question?", "options": ["What are you thinking about right now?", "Where are you going?", "What did you eat?"], "answer": 0},
   {"q": "Which bigger topics worry several speakers?", "options": ["War, politics, climate change", "Football", "Fashion"], "answer": 0},
   {"q": "What is the last part of the video about?", "options": ["Brooding and inner conversations", "Holidays", "Jobs"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why is Person 7 happy?", "options": ["The winter holidays start next week.", "She got a new job.", "It is her birthday."], "answer": 0, "t": t("An die Winterferien")},
   {"q": "Which pets does Person 10 have?", "options": ["Two budgies", "Two dogs", "A cat"], "answer": 0, "t": t("Wellensittiche")},
   {"q": "When was Person 13 born?", "options": ["In 1941, during the war", "In 1961", "In 1981"], "answer": 0, "t": t("1941 geboren")},
   {"q": "Which subjects does Person 19 take as advanced courses?", "options": ["Italian and biology", "Maths and physics", "English and art"], "answer": 0, "t": t("Italienisch und Biologie")},
   {"q": "What is the psychotherapist's strategy (Person 22)?", "options": ["After the same thought three times, take action", "Sleep more", "Never think about problems"], "answer": 0, "t": t("dreimal denselben Gedanken")}]}},
 vocab_map={"title": "Gedanken", "groups": [
   {"label": "Denken", "items": ["denken an", "grübeln", "beschäftigen", "sich Gedanken machen über", "im Hinterkopf", "die Gedankenspirale", "hinterherkommen"]},
   {"label": "Alltag und Pläne", "items": ["aufräumen", "umziehen", "sich ein Ziel setzen", "das Abitur", "Bescheid bekommen"]},
   {"label": "Gesundheit", "items": ["erschöpft", "der Muskelkater", "die Nachuntersuchung"]},
   {"label": "Gefühle", "items": ["genießen", "die Einsamkeit", "gruselig", "jdm. die Daumen drücken"]}]},
 pronunciation={"focus": "Wortakzent bei wo(r)- und da(r)-Wörtern", "explanation": "In questions, the stress is on the preposition part: woRAN, woRÜber, woMIT. As a pronoun in the middle of a sentence, da(r)-words are often unstressed (Ich denke daran, dass …); stressed at the beginning, they point: DArüber möchte ich nicht sprechen.",
  "items": [{"de": "Woran denkst du?", "note": "wo-RAN"}, {"de": "Worüber grübelst du?", "note": "wo-RÜ-ber"}, {"de": "Daran denke ich.", "note": "DA-ran (pointing)"}, {"de": "Ich denke daran, dass …", "note": "da-RAN, weak"}],
  "task": "Fragen Sie Ihre Partnerin / Ihren Partner: Woran denkst du gerade? Worüber machst du dir Sorgen? / Ask your partner."},
 real_life=[{"title": "In der Mittagspause", "context": "Zwei Kolleginnen in der Kantine. / Two colleagues in the canteen.", "lines": [
   {"speaker": "Jule", "text": "Du bist so still heute. Woran denkst du?"}, {"speaker": "Aylin", "text": "An die Präsentation morgen. Ich mache mir Sorgen, dass ich zu nervös sein werde."},
   {"speaker": "Jule", "text": "Ach, du wirst das super machen. Du kennst dich doch mit dem Thema aus."}, {"speaker": "Aylin", "text": "Danke. Ich grübele trotzdem die ganze Zeit darüber."},
   {"speaker": "Jule", "text": "Dann lenk dich heute Abend ab. Und morgen drücke ich dir die Daumen!"}]},
  {"title": "Gute Vorsätze", "context": "Zwei Freunde im Fitnessstudio. / Two friends at the gym.", "lines": [
   {"speaker": "Max", "text": "Ich habe mir das Ziel gesetzt, dreimal pro Woche zu trainieren."}, {"speaker": "Ole", "text": "Und? Klappt das?"},
   {"speaker": "Max", "text": "Diese Woche zum ersten Mal. Ich werde morgen bestimmt Muskelkater haben."}, {"speaker": "Ole", "text": "Das gehört dazu. Hauptsache, du bleibst dran!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["grübeln", "to brood"], ["der Zufall", "coincidence"], ["erschöpft", "exhausted"], ["der Muskelkater", "sore muscles"], ["umziehen", "to move house"], ["die Einsamkeit", "loneliness"], ["genießen", "to enjoy"], ["gruselig", "creepy"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Woran denken die Leute?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Woran denkt Janusch am Anfang?", "options": ["An ein experimentelles Abendessen", "An die Arbeit", "An Sport"], "answer": 0, "explain": "„… ich will etwas Experimentelles kochen.“", "t": t("etwas Experimentelles kochen")},
   {"q": "Warum passt Person 8 nicht mehr in ihren Mantel?", "options": ["Sie ist schwanger.", "Der Mantel ist eingelaufen.", "Sie hat zu viel gegessen."], "answer": 0, "explain": "„… weil ich gerade schwanger bin.“", "t": t("weil ich gerade schwanger bin")},
   {"q": "Wohin ist Person 15 gerade umgezogen?", "options": ["Nach Kopenhagen", "Nach Berlin", "Nach Wien"], "answer": 0, "explain": "„Ich bin gerade nach Kopenhagen umgezogen.“", "t": t("nach Kopenhagen umgezogen")},
   {"q": "Was beschäftigt Person 20?", "options": ["Geld, weil er zwischen Jobs ist", "Die Liebe", "Das Wetter"], "answer": 0, "explain": "„Geld, Geld, ja. Also ich bin zwischen Jobs …“", "t": t("ich bin zwischen Jobs")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 9 hat die Easy-German-Seite schon angeschaut.", "answer": True, "explain": "„… wo ich neulich endlich mal geschafft habe, eure Seite anzuschauen.“", "t": t("eure Seite anzuschauen")},
   {"q": "Der Mann von Person 16 kommt morgen wahrscheinlich aus dem Krankenhaus.", "answer": True, "explain": "„… der kommt morgen wahrscheinlich wieder raus.“", "t": t("der kommt morgen wahrscheinlich wieder raus")},
   {"q": "Person 23 denkt immer lange nach, bevor sie handelt.", "answer": False, "explain": "„… denke ich eigentlich nicht viel nach, bevor ich handle.“", "t": t("bevor ich handle")},
   {"q": "Person 27 findet Selbstgespräche ein Zeichen von Einsamkeit.", "answer": False, "explain": "„… das ist auch kein Zeichen von Einsamkeit.“", "t": t("kein Zeichen von Einsamkeit")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "wo- und da-Wörter", "instruction_de": "Ergänzen Sie woran, worüber, daran oder darüber.", "instruction_en": "Fill in woran, worüber, daran or darüber.", "items": [
   {"q": "___ denkst du gerade? – An die Arbeit.", "answers": ["Woran"], "explain": "denken an → woran."},
   {"q": "___ machst du dir Sorgen? – Über die Prüfung.", "answers": ["Worüber"], "explain": "sich Sorgen machen über → worüber."},
   {"q": "Ich denke ___, dass ich noch einkaufen muss.", "answers": ["daran"], "explain": "denken an + dass-Satz → daran."},
   {"q": "Über Politik? ___ möchte ich heute nicht sprechen.", "answers": ["Darüber"], "explain": "sprechen über → darüber."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "als ob", "instruction_de": "Ergänzen Sie die Konjunktiv-II-Form.", "instruction_en": "Fill in the Konjunktiv II form.", "items": [
   {"q": "Er spricht mit sich, als ob er ein Vlogger ___. (sein)", "answers": ["wäre"], "explain": "als ob + wäre."},
   {"q": "Sie tut so, als ob sie keine Sorgen ___. (haben)", "answers": ["hätte"], "explain": "als ob + hätte."},
   {"q": "Es fühlt sich an, als ___ die Zeit stehen bleiben. (werden)", "answers": ["würde"], "explain": "als + würde (verb directly after als)."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Futur I", "instruction_de": "Ergänzen Sie die Form von werden.", "instruction_en": "Fill in the form of werden.", "items": [
   {"q": "Ich ___ nachher noch ins Gym gehen.", "answers": ["werde"], "explain": "ich → werde."},
   {"q": "Janusch ___ eure Kommentare lesen.", "answers": ["wird"], "explain": "er → wird."},
   {"q": "Ich habe Angst, dass ich sehr erschöpft sein ___.", "answers": ["werde"], "explain": "dass-Satz: werde at the end."},
   {"q": "___ ihr morgen kommen?", "answers": ["Werdet"], "explain": "ihr → werdet."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["denkst", "Woran", "gerade?", "du"], "answer": "Woran denkst du gerade?", "alt": []},
   {"words": ["drücke", "Ich", "die Daumen.", "dir"], "answer": "Ich drücke dir die Daumen.", "alt": []},
   {"words": ["mich", "Das", "am meisten.", "beschäftigt"], "answer": "Das beschäftigt mich am meisten.", "alt": []},
   {"words": ["werde", "Ich", "ins Gym", "gehen.", "nachher"], "answer": "Ich werde nachher ins Gym gehen.", "alt": ["Nachher werde ich ins Gym gehen."]}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Redewendungen", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„Wir drücken dir die Daumen!“", "options": ["Wir wünschen dir Glück.", "Wir tun dir weh.", "Wir zählen bis zehn."], "answer": 0, "explain": "jdm. die Daumen drücken = viel Glück wünschen.", "t": t("wir drücken dir die Daumen")},
   {"q": "„Das schwebt immer im Hinterkopf.“", "options": ["Man denkt immer ein bisschen daran.", "Man hat Kopfschmerzen.", "Man hat es vergessen."], "answer": 0, "explain": "im Hinterkopf = nicht ganz vergessen.", "t": t("im Hinterkopf")},
   {"q": "„Dann würde man nicht mehr normal ticken.“", "options": ["Man wäre nicht mehr normal.", "Die Uhr ginge falsch.", "Man wäre schneller."], "answer": 0, "explain": "nicht richtig ticken (ugs.) = verrückt sein.", "t": t("normal ticken")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Kopf heute", "instruction_de": "Schreiben Sie 80–100 Wörter: Woran denken Sie heute? Was beschäftigt Sie im Moment? Was werden Sie dagegen tun? Benutzen Sie da-/wo-Wörter und das Futur I.", "instruction_en": "Write 80–100 words about what is on your mind.",
   "items": [{"q": "Gedanken heute – Sorgen – Pläne"}],
   "model": "Heute denke ich vor allem an meine Deutschprüfung nächste Woche. Darüber mache ich mir ziemlich viele Gedanken, weil ich die Prüfung für meine Arbeit brauche. Manchmal grübele ich abends lange und kann nicht einschlafen. Was hilft mir dagegen? Ich werde jeden Abend eine halbe Stunde spazieren gehen und mein Handy um 22 Uhr ausschalten. Außerdem beschäftigt mich mein Umzug im nächsten Monat. Ich werde viele Kisten packen müssen! Aber ich freue mich auch darauf, weil die neue Wohnung einen Balkon hat. Drückt mir die Daumen!"}],
 speaking_mission={"goal": "Machen Sie eine Mini-Umfrage: Fragen Sie drei Personen, woran sie gerade denken. / Mini survey: ask three people what they are thinking about.",
  "prep": ["Notieren Sie die Fragen: Woran denkst du gerade? Was beschäftigt dich?", "Bereiten Sie eine Reaktion vor (Ich drücke dir die Daumen!).", "Fassen Sie die Antworten zusammen."],
  "starters": ["Woran denkst du gerade?", "Was beschäftigt dich momentan am meisten?", "Ich denke gerade daran, dass …", "Ich mache mir Gedanken über …", "Sie denkt an … / Er wird …"],
  "checklist": ["I asked with woran / worüber.", "I answered with daran / darüber + dass.", "I used the Futur I.", "I reacted with an expression from the chapter."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Frage: denken an + Sache → ___?", "a": "Woran"}, {"q": "Was bedeutet „grübeln“?", "a": "lange und intensiv (oft sorgenvoll) nachdenken"}, {"q": "Futur I: Ich ___ erschöpft sein.", "a": "werde"},
   {"q": "Was sagt man, wenn man jemandem Glück wünscht?", "a": "Ich drücke dir die Daumen!"}, {"q": "Was ist das Abitur?", "a": "die Abschlussprüfung am Gymnasium"}, {"q": "Was ist Muskelkater?", "a": "Muskelschmerzen nach dem Sport"}, {"q": "Wer ist Person 22 von Beruf?", "a": "Psychotherapeutin"}],
  "can_do": ["I can say what I am thinking about.", "I can ask questions with woran / worüber.", "I can express worries and plans with the Futur I.", "I can wish someone luck."]},
 sprachmemo={"prompts": ["Woran haben Sie heute Morgen als Erstes gedacht?", "Was beschäftigt Sie im Moment am meisten?", "Grübeln Sie viel? Was hilft Ihnen dagegen?", "Führen Sie manchmal Gespräche mit sich selbst?"]},
 culture_note={"title": "Abitur und Leistungskurse", "text": "One speaker is busy with her 'Abitur' and mentions her 'Leistungskurse' in Italian and biology. The Abitur (often 'Abi') is the final exam at a German Gymnasium after 12 or 13 school years and qualifies students for university. In the last two years (Oberstufe), students choose subjects at a higher level – called Leistungskurse or 'Fächer auf erhöhtem Anforderungsniveau' – plus other subjects at a basic level. The final grade (Abiturnote) combines exams and course results and is important for subjects with limited places, like medicine. Another speaker mentions 'Zeugnistag' – the day pupils get their school reports before the holidays."})
