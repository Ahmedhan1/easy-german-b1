"""ep018 – Do Berliners Complain About Their Neighbors? | Easy German 399"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(18, "HsqV5qmpOQs", "Do Berliners Complain About Their Neighbors? | Easy German 399", 739, ads=[(307, 358, "unser projekt … dank unserer mitglieder finanziert … (Easy German membership promotion)")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.log(0, "(caption quality)", "(note)", "Older episode with low-quality automatic captions. Unrecoverable passages are left out and logged; uncertain readings are flagged.", "medium")
c.U = [
 (H, "Heute fragen wir die Leute hier auf der Straße in Berlin, ob sie schon mal Stress mit ihren Nachbarn hatten. Janusch, hat sich bei dir schon mal ein Nachbar beschwert?", unc("ASR: 'ja nun schätze ich denn bei der es schon mal ein nachbar beschwert'")),
 (J, "Ja, viele Male. Ich spiele gerne nachts laut Gitarre. Es ist schon sogar Polizei gekommen. Ich muss aber sagen: Beide, sowohl die Nachbarn als auch die Polizei, waren immer super nett."),
 (H, "Okay, das macht Hoffnung für die folgenden Geschichten. Wir fragen nämlich jetzt die Leute, was sie schon für Nachbarschaftsstress oder Beschwerden hatten. Los geht's!"),
 (I, "Haben sich Ihre Nachbarn schon mal über Sie beschwert?"), (P(1), "Wo ich jetzt wohne, nicht mehr. Und früher ja, wegen zu lauter Musik."),
 (P(2), "Als Kind vermutlich öfter. So in der Pubertät habe ich die Musik vielleicht mal zu laut gehabt, oder ich habe auch Musik produziert, und dabei war es auch manchmal ein bisschen zu laut. Aber war nie dramatisch.", unc("ASR: 'also für mich aber gott sei dank weil die ja als kind' – start unclear")),
 (P(3), "Meine Nachbarn haben sich schon immer beschwert, weil ich zu laut Musik gehört habe."),
 (P(4), "Und sie haben sich schon über mich beschwert, weil ich jetzt immer in meinem Zimmer Sport machen muss, und man das hört, wenn ich da so herumhüpfe."),
 (I, "Haben sich Ihre Nachbarn über Sie beschwert?"),
 (P(5), "Nicht, dass ich wüsste. Also in den letzten Wochen, in den letzten Monaten auch nicht. Also nicht direkt bei mir. Ich weiß natürlich nicht, ob sie der Hausverwaltung irgendwas über mich erzählt haben. Aber ich glaube auch nicht, dass ich so sehr laut bin."),
 (P(6), "Vielleicht gestern Abend. Gestern Abend habe ich über Zoom Deutschunterricht gegeben. Ja, das ist manchmal ein bisschen laut."),
 (P(7), "Aber selbstverständlich, über zu laute Musik."), (I, "Und was war Ihre Reaktion darauf?"), (P(7), "Ist er weggegangen, weil es vor 22 Uhr war.", unc("ASR: 'ist er weg geben weil es vor 22 uhr war'")),
 (P(8), "Doch, auch die Nachbarn in der Wohnung, wo ich gerade lebe. Aber sie haben sich nur einmal beschwert, das war letztes Jahr. Und inzwischen ist alles bei uns bestens. Wir verstehen uns wunderbar. Wir haben auch beide Kinder und sind dieses Jahr sehr gut miteinander ausgekommen."),
 (P(8), "Der Grund war, dass ich mich letztes Jahr mit freiem Oberkörper auf der Terrasse gesonnt habe, und das hat gereicht."),
 (P(8), "Und deswegen hat sie sich nicht bei der Verwaltung beschwert, sondern mir einen Zettel geschrieben, dass ich das doch besser unterlassen solle.", unc("ASR: 'und deswegen nazis jahr also habe ich nicht mit der verwaltung beschwert sondern sie also jahr mehr ein zettel geschrieben'")),
 (I, "Warum? Der männliche Oberkörper ist ja nicht anstößig.", unc("ASR: 'ist ja nicht anschließen' – 'anstößig' (offensive) fits the context")),
 (P(8), "Ich habe mich auch gefragt, warum. Andererseits kann ich sie auch verstehen. Ich hatte mich da auch etwas verlegen dabei gefühlt. Ich kann beide Seiten verstehen."),
 (P(9), "Ja, garantiert. Als ich jünger war, wegen lauter Musik, offene Fenster im Winter. Da gibt es verschiedene Aspekte."),
 (P(9), "Wenn man nicht oft zu Hause ist und dann nach Hause kommt, macht man viel Krach. Ich glaube, das ist dann so. Um es kurz zu fassen: Ja, die Leute haben sich aufgeregt.", unc("ASR: 'er aber noch nicht wie zu hause ist deshalb fängt natürlich dann fällt mir auf' – partly omitted")),
 (I, "Haben Sie sich über Ihre Nachbarn bei der Polizei oder irgendwo beschwert?"), (P(10), "Das habe ich tatsächlich schon mal gemacht."),
 (P(10), "Ich wohne in einem relativ alten Haus. Ich weiß gar nicht, wann das gebaut ist, aber das ist halt sehr hellhörig."),
 (P(10), "Und ich habe meinem Nachbarn über mir schon öfter mal gesagt, dass es sehr laut ist, wenn er einfach mit normalen Schuhen, also nicht mit Hausschuhen, sondern mit den Straßenschuhen, wenn die eine feste Sohle haben, durch die Wohnung geht."),
 (P(10), "Oder wenn er zum Beispiel auf seinem Schreibtischstuhl, der Rollen hat, so kleine Rädchen, durch die Gegend fährt. Also nur so ein bisschen, so eine leichte Bewegung, das höre ich alles ziemlich genau bei mir."),
 (I, "Und was war die Reaktion von Ihrem Nachbarn?"),
 (P(10), "Einmal konnte ich mit ihm darüber reden. Und als ich dann aber innerhalb von kürzerer Zeit noch einmal zu ihm gegangen bin, hat er mir einfach die Tür vor der Nase zugeknallt."),
 (I, "Und haben Sie sich schon über Ihre Nachbarn beschwert?"), (P(11), "Ja, weil sie nachts mit Hackenschuhen laufen oder mit dem Staubsauger saugen. Und ein vier Monate altes Kind schreit. Da muss man Rücksicht nehmen.", unc("ASR: 'mit hacken schule laufen oder mit dem staubsauger machen um in vier monaten kind schreibt da muss rückhalt war hoch halt' – reconstructed")),
 (I, "Haben Sie sich über Ihre Nachbarn schon beschwert?"), (P(12), "Manchmal ist es zu laut. Aber wenn man davon ausgeht: Es sind alles junge Leute, und die haben auch die eine oder andere Dame da, die man manchmal hört. Ja, mit ein bisschen Freundlichkeit geht es immer besser.", unc("ASR: 'kumpels vor mich hin winzeln zu laut ist …' – start unintelligible")),
 (I, "Waren Sie schon in so einer Situation, wo Sie sich über Ihre Nachbarn beschweren mussten?"),
 (P(13), "Ich glaube, es gibt im Leben eine große Zäsur. Das ist, wenn man ein Kind kriegt. Da wird man auf einmal wunderlich. Und wenn das Kind einmal schläft, und unten kracht es, dann geht man noch mal runter und sagt: Hey Leute, nee. Also habe ich auch schon mal gemacht, aber nicht so häufig."),
 (P(14), "Also eigentlich ist es mir fast wurscht, was die Leute machen. Also ich wohne in einer WG, und da hatten wir jetzt noch nichts.", unc("ASR: 'also ich unterlagen in einer wg'")),
 (P(14), "Aber ich glaube, so früher als Kind, mit meinem Dad bestimmt. Ich bin auf dem Land groß geworden, und dann so dieses Typische: Der Gartenzaun reicht schon wieder rüber, oder die Büsche sind schon wieder zu groß, so was. Aber absolut nichts Großes, glaube ich.", unc("ASR: 'dieses typische ort ein gartenzaun reicht schon wieder oder die büsche sind schon wieder zu'")),
 (I, "Gab es eine Situation, wo ihr euch über eure Nachbarn beschwert habt?"), (P(15), "Gab es durchaus. Wir wohnen in einem Mehrfamilienhaus, und unter uns wird dann öfters mal gegrillt oder sonstiges halt."),
 (P(15), "Und wenn man dann eben oben drüber im Sommer in der Dachgeschosswohnung die Fenster offen lassen will, dann zieht da ordentlich der Rauch rein. Mit Absprache wäre es kein Problem."),
 (P(15), "Aber ich sag mal so: Wenn du jeden Tag … Das hat schon ordentlich gestunken. Und im Sommer in seiner Dachgeschosswohnung bei 40 Grad oder so …", unc("ASR between 431 and 446 largely unintelligible ('dass man kennt die deutschen weil wir jetzt mal gegrillt … dürfte doch lieber mal im sommer durch')")),
 (P(16), "Nein, noch nie. Ich bin extra in einen sehr lauten Stadtteil gezogen, und würde ich mich da jetzt beschweren … Ich war mir bewusst, worauf ich mich einlasse."),
 (I, "Du siehst schon, dass es laut um dich herum ist, aber du denkst: Okay, das gehört dazu."), (P(16), "Ja. Ich habe sehr tiefen Schlaf.", unc("ASR: 'das gehört zu dem die juroren live'")),
 (I, "Was würden Sie sagen zu Ihrem Nachbarn, wenn der zu laut Musik macht? Sie klopfen an die Tür, er macht auf, und was sagen Sie dann?"),
 (P(17), "Dann würde ich sagen: Entschuldigung, ich habe so ein bisschen ein Problem mit der lauten Musik. Ich verstehe, dass du sie gerne hören möchtest, aber ich brauche ein bisschen Ruhe. Kannst du sie vielleicht ein bisschen runterdrehen? Keine Ahnung, so was in der Art."),
 (I, "Und wenn der Nachbar sagt: Gehen Sie weg, es ist vor 22 Uhr, ich kann machen, was ich will?"), (P(17), "Keine Ahnung. Weiß ich nicht. Also ich bin noch nie in der Situation drin gewesen."),
 (P(18), "Ich würde es bis zu einem gewissen Grad ertragen. Und wenn ich aber in der unglücklichen Position wäre, dass ich so furchtbare Nachbarn hätte – was nicht so ist und was bisher nie so war –, dann höchstens die Polizei rufen."),
 (I, "Du klopfst an die Tür des Nachbarn, er ist zu laut, und was sagst du?"),
 (P(19), "Ja, also ich würde sagen: Ja, hallo, guten Abend oder gute Nacht, ich bin hier Ihre Nachbarin nebenan, und Sie sind gerade ein bisschen laut. Ich kann leider nicht schlafen, ich muss morgen zur Arbeit."),
 (P(19), "Ich würde Sie bitten, die Musik etwas leiser zu machen, damit wir alle schlafen können."),
 (P(20), "Dann sage ich: Entschuldigung, die Musik ist sehr laut. Können Sie das vielleicht ein bisschen leiser machen? Das wäre sehr nett."),
 (I, "Und der Nachbar ist aber überhaupt nicht nett und sagt: Liebe Frau, wir müssen ein bisschen aushalten können. Wenn es Ihnen zu laut ist, können Sie nach Hamburg umziehen."),
 (P(20), "Dann sage ich ihm, dass ich dann noch zweimal wiederkomme, und nach dem dritten Mal dann die Polizei anrufe. Und die können dann feststellen, ob das jetzt tatsächlich zu laut ist oder ob ich das aushalten muss."),
 (P(21), "Also erst mal natürlich klopfen. Ich glaube, ich würde echt ganz anfangen: Ja, guten Tag, ich weiß nicht, ob es euch aufgefallen ist, bei uns ist es mega laut. Wir müssen alle morgen früh raus. Könnt ihr bitte ein bisschen leiser sein?"),
 (P(21), "Ich würde ungern noch mal kommen und euch noch einmal irgendwie stören. Also bitte, reduziert einfach, und lang lebe … und keine Probleme.", unc("ASR: 'ich würde gern ich noch mal kommen und da ich noch einmal irgendwie stören … und lang lebe'")),
 (I, "Und was ist, wenn der Nachbar kein angenehmer Mensch ist und sagt: Geh weg, das ist meine Wohnung, die Musik ist nicht zu laut?", unc("ASR: 'sagt er der weg ist meine wohnung die ich hier den musik ist nicht zu lange zu laut'")),
 (P(22), "Entschuldigung, ich habe eine große Bitte an Sie: Könnten Sie leiser machen? Wir haben morgen viel zu tun, ich muss früh aufstehen. Das wäre total nett. Ganz lieben Dank!", unc("ASR before: 'ich habe wirklich darum gebeten wenn sie hat sich sofort auf wenn profis die polizei erstmal' – unintelligible")),
 (I, "Und wenn der Mensch aber kein netter Mensch ist?"), (P(22), "Willkommen in Berlin! Da muss man damit leben."),
 (P(23), "Leute, ich muss morgen arbeiten. Es ist ein bisschen zu laut. Könntet ihr das ein bisschen runterdrehen?", unc("Role-play between two passers-by (656–675); the answers are only partly intelligible")),
 (P(24), "Man muss auch ein bisschen leben! Wir machen das in Bayern so. Du müsstest rüberkommen!", unc("ASR: 'ja arbeiten man muss auch ein bisschen leben wir machen das in bayern müsste rüberkommen kann sachen wir haben'")),
 (H, "Okay, wir haben das sehr, sehr romantisch gelöst. Jetzt seid ihr dran! Wir wollen gerne von euch wissen: Wie ist das bei euch? Hattet ihr in Deutschland schon mal Stress mit euren Nachbarn, oder lebt ihr in einem anderen Land, und da läuft das alles ganz anders?"),
 (H, "Schreibt uns mal eure lustigsten Nachbarschaftsgeschichten und Nachbarschaftsstreits hier in die Kommentare. Das ist auch eine gute Übung für euch zum Deutschlernen."),
 (H, "Und wenn ihr noch mehr üben möchtet mit dieser Episode, dann werdet doch ein Mitglied von Easy German. Bei Patreon könnt ihr das machen, und dann erhaltet ihr zu diesem Video zum Beispiel das Transkript zum Mitlesen und unsere interaktiven Übungen. Tschüss und bis zum Mittwoch!"),
]
for a in [(153, "gesandt habe", "gesonnt habe", "ASR (sich sonnen = to sunbathe)", "high"), (179, "etwas verlegen dabei gefühlt", "etwas verlegen dabei gefühlt", "Kept (verlegen = embarrassed)", "high"),
          (215, "sehr hellhörig", "sehr hellhörig", "Kept (hellhörig = poorly soundproofed)", "high"), (263, "die tür vor der nase zugeknallt", "die Tür vor der Nase zugeknallt", "Idiom", "high"),
          (365, "eine große zäsur", "eine große Zäsur", "Kept (Zäsur = turning point)", "high"), (381, "fast wurscht", "fast wurscht", "Colloquial: it's all the same to me", "high"),
          (416, "wir wohnen mehrfamilienhaus", "Wir wohnen in einem Mehrfamilienhaus", "ASR", "high"), (424, "dachgeschosswohnung … dann sitzt da ordentlich rein", "Dachgeschosswohnung … dann zieht da ordentlich der Rauch rein", "Context: barbecue smoke", "medium"),
          (572, "können sie nach hamburg umziehen", "können Sie nach Hamburg umziehen", "Kept (joke in the role-play)", "high"), (716, "bei petrol … schuss und bis zum mittwoch", "Bei Patreon … Tschüss und bis zum Mittwoch!", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("Nachbar", "Nomen (n-Dekl.)", "neighbour", "ob sie schon mal Stress mit ihren Nachbarn hatten", "Unser Nachbar gießt im Urlaub unsere Blumen.", article="der", plural="die Nachbarn", group="Nachbarschaft", note="n-declension: den/dem/des Nachbarn; die Nachbarin")
V("sich beschweren", "Verb, refl.", "to complain", "Haben sich Ihre Nachbarn schon mal über Sie beschwert?", "Ich habe mich beim Vermieter über die Heizung beschwert.", group="Konflikte", forms="beschwert sich – hat sich beschwert", colloc="sich beschweren über + Akk. / bei + Dat.", note="die Beschwerde = complaint")
V("Pubertät", "Nomen", "puberty", "So in der Pubertät habe ich die Musik vielleicht mal zu laut gehabt", "In der Pubertät streiten viele Jugendliche mit ihren Eltern.", article="die", plural="–", group="Lebensphasen")
V("herumhüpfen", "Verb, trennbar", "to jump around", "wenn ich da so herumhüpfe", "Die Kinder hüpfen auf dem Bett herum.", level="extra", group="Alltag", forms="hüpft herum – ist herumgehüpft")
V("nicht, dass ich wüsste", "Ausdruck", "not that I know of", "Nicht, dass ich wüsste.", "Hat jemand angerufen? – Nicht, dass ich wüsste.", level="expression", group="Kommunikation")
V("Hausverwaltung", "Nomen", "property management", "ob sie der Hausverwaltung irgendwas über mich erzählt haben", "Ich habe der Hausverwaltung eine E-Mail geschrieben.", article="die", plural="die Hausverwaltungen", group="Wohnen", note="Recycled from chapter 15")
V("auskommen mit", "Verb, trennbar", "to get along with", "sind dieses Jahr sehr gut miteinander ausgekommen", "Ich komme gut mit meinen Nachbarn aus.", group="Nachbarschaft", forms="kommt aus – ist ausgekommen")
V("sich sonnen", "Verb, refl.", "to sunbathe", "dass ich mich letztes Jahr mit freiem Oberkörper auf der Terrasse gesonnt habe", "Im Sommer sonnen sich viele Leute im Park.", group="Freizeit", forms="sonnt sich – hat sich gesonnt")
V("unterlassen", "Verb", "to refrain from, to stop doing", "dass ich das doch besser unterlassen solle", "Bitte unterlassen Sie das Rauchen im Treppenhaus.", level="extra", group="Konflikte", forms="unterlässt – hat unterlassen")
V("verlegen", "Adj.", "embarrassed, sheepish", "Ich hatte mich da auch etwas verlegen dabei gefühlt.", "Er lächelte verlegen.", level="extra", group="Gefühle")
V("Krach", "Nomen", "noise, racket", "macht man viel Krach", "Die Baustelle macht furchtbaren Krach.", article="der", plural="–", group="Lärm", note="also: Krach haben = to have a row")
V("sich aufregen", "Verb, refl., trennbar", "to get worked up, to get upset", "Ja, die Leute haben sich aufgeregt.", "Reg dich nicht so auf!", group="Konflikte", forms="regt sich auf – hat sich aufgeregt", colloc="sich aufregen über + Akk.")
V("hellhörig", "Adj.", "poorly soundproofed; alert", "aber das ist halt sehr hellhörig", "Die Wohnung ist so hellhörig, dass ich die Nachbarn husten höre.", level="extra", group="Wohnen")
V("Hausschuhe", "Nomen (Pl.)", "slippers", "also nicht mit Hausschuhen, sondern mit den Straßenschuhen", "In Deutschland ziehen viele Gäste Hausschuhe an.", article="die", plural="die Hausschuhe", group="Wohnen")
V("die Tür vor der Nase zuknallen", "Redewendung", "to slam the door in sb.'s face", "hat er mir einfach die Tür vor der Nase zugeknallt", "Sie hat mir die Tür vor der Nase zugeknallt.", level="expression", group="Konflikte")
V("Staubsauger", "Nomen", "vacuum cleaner", "oder mit dem Staubsauger saugen", "Der Staubsauger ist kaputt.", article="der", plural="die Staubsauger", group="Wohnen")
V("Rücksicht nehmen auf", "Ausdruck", "to be considerate of", "Da muss man Rücksicht nehmen.", "Nimm bitte Rücksicht auf die Nachbarn!", level="expression", group="Nachbarschaft")
V("wurscht", "Adj. (ugs.)", "all the same, doesn't matter", "Also eigentlich ist es mir fast wurscht, was die Leute machen.", "Das ist mir wurscht.", level="recognition", group="Kommunikation", note="Neutral: egal")
V("Mehrfamilienhaus", "Nomen", "apartment building", "Wir wohnen in einem Mehrfamilienhaus", "In unserem Mehrfamilienhaus wohnen zwölf Parteien.", article="das", plural="die Mehrfamilienhäuser", group="Wohnen")
V("Absprache", "Nomen", "agreement, arrangement", "Mit Absprache wäre es kein Problem.", "Nach Absprache mit der Chefin darf ich früher gehen.", article="die", plural="die Absprachen", group="Nachbarschaft", note="sich absprechen (chapter 1)")
V("sich einlassen auf", "Verb, refl., trennbar", "to get involved in, to accept", "Ich war mir bewusst, worauf ich mich einlasse.", "Auf so einen Deal lasse ich mich nicht ein.", level="extra", group="Wohnen", forms="lässt sich ein – hat sich eingelassen")
V("runterdrehen", "Verb, trennbar (ugs.)", "to turn down", "Kannst du sie vielleicht ein bisschen runterdrehen?", "Dreh bitte die Musik runter!", group="Lärm", forms="dreht runter – hat runtergedreht")
V("ertragen", "Verb", "to bear, to endure", "Ich würde es bis zu einem gewissen Grad ertragen.", "Ich kann den Lärm nicht mehr ertragen.", group="Konflikte", forms="erträgt – hat ertragen")
V("leiser machen", "Ausdruck", "to turn down (the volume)", "die Musik etwas leiser zu machen", "Kannst du den Fernseher leiser machen?", level="expression", group="Lärm")
V("aushalten", "Verb, trennbar", "to stand, to put up with", "wir müssen ein bisschen aushalten können", "Diese Hitze halte ich nicht aus.", group="Konflikte", forms="hält aus – hat ausgehalten")
V("feststellen", "Verb, trennbar", "to determine, to establish", "Und die können dann feststellen, ob das jetzt tatsächlich zu laut ist", "Der Arzt hat nichts Schlimmes festgestellt.", group="Konflikte", forms="stellt fest – hat festgestellt")
V("stören", "Verb", "to disturb", "euch noch einmal irgendwie stören", "Entschuldigung, darf ich kurz stören?", group="Lärm", forms="stört – hat gestört")
V("Bitte", "Nomen", "request", "ich habe eine große Bitte an Sie", "Ich habe eine Bitte: Kannst du mir helfen?", article="die", plural="die Bitten", group="Kommunikation", colloc="eine Bitte an jdn. haben")
c.grammar_new("verben_konflikt", "Verben für Konflikte: sich beschweren über/bei, sich aufregen über", "Verbs for conflicts: sich beschweren, sich aufregen, sich ärgern",
 "Many verbs for complaining and conflicts are reflexive and need a preposition: sich beschweren über + Akk. (about sth./sb.) bei + Dat. (to sb.), sich aufregen über + Akk., sich ärgern über + Akk., auskommen mit + Dat., sich verstehen mit + Dat. For a thing, use da-/wo-compounds: Worüber hast du dich beschwert? – Darüber, dass …",
 {"head": ["Verb", "Präposition + Kasus", "Beispiel"], "rows": [["sich beschweren", "über + Akk. / bei + Dat.", "Sie hat sich bei der Hausverwaltung über die Musik beschwert."], ["sich aufregen", "über + Akk.", "Die Leute haben sich über den Krach aufgeregt."], ["sich ärgern", "über + Akk.", "Ich ärgere mich über die Nachbarn."], ["auskommen", "mit + Dat.", "Wir kommen gut miteinander aus."], ["sich verstehen", "mit + Dat.", "Wir verstehen uns wunderbar."]]},
 ["Haben sich Ihre Nachbarn schon mal über Sie beschwert?", "Ja, die Leute haben sich aufgeregt.", "sind dieses Jahr sehr gut miteinander ausgekommen"],
 ["Ich habe mich beim Vermieter über die kaputte Heizung beschwert.", "Reg dich nicht über so etwas auf!", "Worüber ärgerst du dich? – Über den Lärm."],
 "über + Akkusativ: sich beschweren über den Lärm (not: *über dem Lärm*). And the reflexive pronoun is needed: Ich beschwere MICH.",
 [{"q": "Er hat sich ___ den Krach beschwert.", "a": "über"}, {"q": "Sie hat sich ___ der Hausverwaltung beschwert.", "a": "bei"}, {"q": "Wir kommen gut ___ unseren Nachbarn aus.", "a": "mit"}])
c.grammar_new("bitten_damit", "Höflich bitten: jdn. bitten, … zu …; damit", "Polite complaints: jdn. bitten, … zu …; damit-clauses",
 "A polite request in a conflict often combines three steps: greeting + problem (Sie sind gerade ein bisschen laut), a request with Konjunktiv II or bitten + zu-infinitive (Ich würde Sie bitten, die Musik leiser zu machen), and a reason/purpose with damit (…, damit wir alle schlafen können). damit introduces a purpose clause with the verb at the end; use it especially when the subject changes.",
 {"head": ["Schritt", "Redemittel"], "rows": [["Problem nennen", "Entschuldigung, die Musik ist sehr laut."], ["bitten", "Ich würde Sie bitten, … zu … / Könnten Sie bitte …?"], ["Zweck", "…, damit wir schlafen können."], ["freundlich abschließen", "Das wäre sehr nett. Vielen Dank!"]]},
 ["Ich würde Sie bitten, die Musik etwas leiser zu machen, damit wir alle schlafen können.", "Können Sie das vielleicht ein bisschen leiser machen? Das wäre sehr nett.", "ich habe eine große Bitte an Sie"],
 ["Ich möchte Sie bitten, Ihr Fahrrad nicht im Flur abzustellen.", "Wir schließen die Tür, damit die Katze nicht rausläuft.", "Könnten Sie bitte nach 22 Uhr leiser sein? Das wäre sehr freundlich."],
 "After bitten the person is in the accusative (Ich bitte Sie / dich), and the request follows with zu + infinitive: Ich bitte dich, leise zu sein (not: *dir*).",
 [{"q": "Ich bitte ___, leiser zu sein. (du)", "a": "dich"}, {"q": "Ich würde Sie bitten, das Fenster ___ schließen.", "a": "zu"}, {"q": "Mach die Musik leiser, ___ das Baby schlafen kann.", "a": "damit"}])
c.grammar_lib("sowohl_als_auch", ["Beide, sowohl die Nachbarn als auch die Polizei, waren immer super nett."],
 new=["Sowohl die Nachbarn oben als auch die Nachbarn unten sind laut.", "Ich habe mich sowohl beim Hausmeister als auch bei der Verwaltung beschwert."],
 note="Here sowohl … als auch connects two subjects, so the verb is plural: Sowohl die Nachbarn als auch die Polizei WAREN nett.", title_en="Review: sowohl … als auch with two subjects")
t = c.t
c.write(
 title_de="Stress mit den Nachbarn", title_en="Neighbours, noise and complaints",
 hook="Guitar at night, sunbathing without a shirt, street shoes on old floorboards and barbecue smoke drifting into the attic flat: Berliners talk about complaints from and about their neighbours – and act out what they would say if the neighbour's music is too loud.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über Konflikte mit Nachbarn sprechen.", "en": "I can talk about conflicts with neighbours."},
  {"de": "Ich kann mich höflich beschweren und um etwas bitten.", "en": "I can complain politely and make requests."},
  {"de": "Ich kann Verben wie sich beschweren über / bei richtig verwenden.", "en": "I can use verbs like sich beschweren über / bei correctly."},
  {"de": "Ich kann Zweck mit damit ausdrücken.", "en": "I can express purpose with damit."},
  {"de": "Ich kann Regeln im Haus (Ruhezeiten) verstehen.", "en": "I can understand house rules (quiet hours)."}],
 toc={"kommunikation": ["sich beschweren", "höflich bitten", "auf Beschwerden reagieren"], "wortschatz": ["Nachbarschaft", "Lärm", "Wohnen"], "grammatik": ["sich beschweren über / bei, sich aufregen über", "jdn. bitten, … zu …; damit", "sowohl … als auch (Wiederholung)"], "aussprache": ["Höflichkeit durch Intonation"], "landeskunde": "Ruhezeiten und Hausordnung", "film": "Do Berliners Complain About Their Neighbors?"},
 meet_episode={"intro": "Janusch admits that he likes to play the guitar loudly at night – the police have even come, but they and the neighbours were always nice. Then Easy German asks Berliners whether their neighbours have complained about them, whether they have complained about their neighbours, and what they would say if the music next door were too loud. Several people act it out in short role-plays.",
  "speakers": ["Janusch"], "format": "Street interviews and role-plays; older episode with low-quality automatic captions (flagged passages).",
  "before_watch": ["Have you ever had problems with neighbours?", "What makes a good neighbour?", "What would you say if your neighbour's music were too loud at midnight?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the main topic?", "options": ["Complaints between neighbours", "Moving house", "Buying furniture"], "answer": 0},
   {"q": "What is the most common reason for complaints?", "options": ["Noise, especially loud music", "Dogs", "Parking"], "answer": 0},
   {"q": "What happens at the end of the video?", "options": ["Role-plays: asking a neighbour to be quieter", "A party", "A visit to the police"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why did Person 8's neighbour write a note?", "options": ["She sunbathed without a top on the terrace.", "Her children were loud.", "She played music."], "answer": 0, "t": t("mit freiem Oberkörper")},
   {"q": "What does Person 10 hear from the flat above?", "options": ["Street shoes and an office chair with wheels", "A dog barking", "A TV"], "answer": 0, "t": t("Schreibtischstuhl")},
   {"q": "How did the neighbour react the second time?", "options": ["He slammed the door in her face.", "He apologised.", "He called the police."], "answer": 0, "t": t("die Tür vor der Nase zugeknallt")},
   {"q": "What annoys Person 15's family in summer?", "options": ["Barbecue smoke from below", "Children playing", "Loud music"], "answer": 0, "t": t("unter uns wird dann öfters mal gegrillt")},
   {"q": "Why doesn't Person 16 complain?", "options": ["She moved into a loud district on purpose.", "She works at night.", "She has no neighbours."], "answer": 0, "t": t("extra in einen sehr lauten Stadtteil gezogen")}]}},
 vocab_map={"title": "Nachbarschaft", "groups": [
   {"label": "Konflikte", "items": ["sich beschweren", "sich aufregen", "ertragen", "aushalten", "unterlassen", "die Tür vor der Nase zuknallen"]},
   {"label": "Lärm", "items": ["der Krach", "stören", "leiser machen", "runterdrehen", "hellhörig"]},
   {"label": "Wohnen", "items": ["das Mehrfamilienhaus", "die Hausverwaltung", "die Hausschuhe", "der Staubsauger", "sich einlassen auf"]},
   {"label": "Gute Nachbarschaft", "items": ["auskommen mit", "Rücksicht nehmen", "die Absprache", "die Bitte"]}]},
 pronunciation={"focus": "Höflichkeit durch Intonation", "explanation": "A request sounds polite when the voice is soft and goes up at the end of a question: Könnten Sie die Musik etwas leiser machen? ↗ A falling, hard intonation sounds like an order: Machen Sie die Musik leiser! ↘ Words like vielleicht, bitte, etwas and ein bisschen soften the request.",
  "items": [{"de": "Könnten Sie vielleicht etwas leiser sein? ↗", "note": "polite, rising"}, {"de": "Das wäre sehr nett.", "note": "warm, stress on nett"}, {"de": "Machen Sie die Musik leiser! ↘", "note": "order, falling"}, {"de": "Entschuldigung, darf ich kurz stören?", "note": "soft start"}],
  "task": "Sagen Sie denselben Satz einmal sehr höflich und einmal sehr unhöflich: „Machen Sie bitte die Musik leiser.“ / Say the same sentence politely and rudely."},
 real_life=[{"title": "An der Nachbarstür", "context": "Es ist 23 Uhr. Eine Mieterin klingelt beim Nachbarn. / It is 11 pm. A tenant rings the neighbour's bell.", "lines": [
   {"speaker": "Frau Yilmaz", "text": "Guten Abend, entschuldigen Sie die Störung. Ich wohne direkt unter Ihnen."}, {"speaker": "Herr Brandt", "text": "Guten Abend. Was gibt's?"},
   {"speaker": "Frau Yilmaz", "text": "Ihre Musik ist leider sehr laut, und ich muss morgen um fünf aufstehen. Ich würde Sie bitten, sie etwas leiser zu machen, damit ich schlafen kann."},
   {"speaker": "Herr Brandt", "text": "Oh, das tut mir leid! Das war mir nicht bewusst. Ich drehe sie sofort runter."}, {"speaker": "Frau Yilmaz", "text": "Vielen Dank, das ist sehr nett. Gute Nacht!"}]},
  {"title": "Ein Zettel im Treppenhaus", "context": "Ein Nachbar liest einen Zettel. / A neighbour reads a note.", "lines": [
   {"speaker": "Zettel", "text": "Liebe Nachbarinnen und Nachbarn, bitte stellen Sie keine Fahrräder in den Hausflur. Der Fluchtweg muss frei bleiben. Vielen Dank für Ihr Verständnis! Familie Krüger, 2. OG"},
   {"speaker": "Jonas", "text": "Hm, das ist wohl für mich. Ich stelle mein Rad ab heute in den Hof."}, {"speaker": "Mitbewohnerin", "text": "Gute Idee. Mit den Krügers wollen wir doch gut auskommen."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["sich beschweren", "to complain"], ["der Krach", "noise"], ["hellhörig", "poorly soundproofed"], ["stören", "to disturb"], ["aushalten", "to put up with"], ["der Staubsauger", "vacuum cleaner"], ["auskommen mit", "to get along with"], ["die Bitte", "request"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer hat was erlebt?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum ist sogar die Polizei zu Janusch gekommen?", "options": ["Er spielt nachts laut Gitarre.", "Er hat gegrillt.", "Er hat getanzt."], "answer": 0, "explain": "„Ich spiele gerne nachts laut Gitarre.“", "t": t("nachts laut Gitarre")},
   {"q": "Warum haben sich die Nachbarn von Person 4 beschwert?", "options": ["Sie macht Sport im Zimmer und hüpft herum.", "Sie hat einen Hund.", "Sie singt."], "answer": 0, "explain": "„… weil ich jetzt immer in meinem Zimmer Sport machen muss …“", "t": t("herumhüpfe")},
   {"q": "Was hat Person 6 gestern Abend gemacht?", "options": ["Deutschunterricht über Zoom gegeben", "Eine Party gefeiert", "Gekocht"], "answer": 0, "explain": "„… habe ich über Zoom Deutschunterricht gegeben.“", "t": t("über Zoom Deutschunterricht gegeben")},
   {"q": "Was würde Person 20 nach dem dritten Mal tun?", "options": ["Die Polizei anrufen", "Ausziehen", "Mitfeiern"], "answer": 0, "explain": "„… nach dem dritten Mal dann die Polizei anrufe.“", "t": t("nach dem dritten Mal")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 8 versteht sich heute gut mit ihrer Nachbarin.", "answer": True, "explain": "„Wir verstehen uns wunderbar.“", "t": t("Wir verstehen uns wunderbar.")},
   {"q": "Das Haus von Person 10 ist ganz neu.", "answer": False, "explain": "Sie wohnt in einem relativ alten Haus.", "t": t("in einem relativ alten Haus")},
   {"q": "Person 13 sagt: Wenn man ein Kind hat, wird man empfindlicher.", "answer": True, "explain": "„… wenn man ein Kind kriegt. Da wird man auf einmal wunderlich.“", "t": t("wenn man ein Kind kriegt")},
   {"q": "Person 16 hat einen sehr leichten Schlaf.", "answer": False, "explain": "„Ich habe sehr tiefen Schlaf.“", "t": t("Ich habe sehr tiefen Schlaf.")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Präpositionen bei Konflikten", "instruction_de": "Ergänzen Sie über, bei oder mit.", "instruction_en": "Fill in über, bei or mit.", "items": [
   {"q": "Die Nachbarn haben sich ___ die laute Musik beschwert.", "answers": ["über"], "explain": "sich beschweren über + Akk."},
   {"q": "Ich habe mich ___ der Hausverwaltung beschwert.", "answers": ["bei"], "explain": "sich beschweren bei + Dat."},
   {"q": "Reg dich nicht ___ so eine Kleinigkeit auf!", "answers": ["über"], "explain": "sich aufregen über + Akk."},
   {"q": "Kommst du gut ___ deinen Nachbarn aus?", "answers": ["mit"], "explain": "auskommen mit + Dat."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "bitten, zu, damit", "instruction_de": "Ergänzen Sie Sie, dich, zu oder damit.", "instruction_en": "Fill in Sie, dich, zu or damit.", "items": [
   {"q": "Ich würde ___ bitten, etwas leiser zu sein. (formell)", "answers": ["Sie"], "explain": "bitten + Akkusativ: Sie."},
   {"q": "Ich bitte ___, die Tür zu schließen. (informell)", "answers": ["dich"], "explain": "bitten + Akkusativ: dich."},
   {"q": "Könnten Sie die Musik leiser machen, ___ wir schlafen können?", "answers": ["damit"], "explain": "Purpose with a different subject → damit."},
   {"q": "Ich bitte Sie, Ihr Fahrrad nicht im Flur ab___stellen.", "answers": ["zu"], "explain": "Separable verb: abzustellen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "sowohl … als auch", "instruction_de": "Ergänzen Sie.", "instruction_en": "Fill in.", "items": [
   {"q": "Sowohl die Nachbarn ___ ___ die Polizei waren nett.", "answers": ["als", "auch"], "explain": "sowohl … als auch."},
   {"q": "___ der Hausmeister als auch die Verwaltung haben geantwortet.", "answers": ["Sowohl"], "explain": "Sowohl … als auch."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["beschwert.", "Die Nachbarn", "über mich", "haben sich"], "answer": "Die Nachbarn haben sich über mich beschwert.", "alt": []},
   {"words": ["bitten,", "Ich würde Sie", "leiser zu machen.", "die Musik"], "answer": "Ich würde Sie bitten, die Musik leiser zu machen.", "alt": []},
   {"words": ["dass", "Nicht,", "wüsste.", "ich"], "answer": "Nicht, dass ich wüsste.", "alt": []},
   {"words": ["Rücksicht", "Man", "muss", "nehmen."], "answer": "Man muss Rücksicht nehmen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Ausdrücke", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„Das Haus ist sehr hellhörig.“", "options": ["Man hört alles von den Nachbarn.", "Das Haus ist sehr hell.", "Das Haus ist leise."], "answer": 0, "explain": "hellhörig = schlecht schallgedämmt.", "t": t("sehr hellhörig")},
   {"q": "„Es ist mir fast wurscht.“", "options": ["Es ist mir fast egal.", "Ich habe Hunger.", "Ich finde es wichtig."], "answer": 0, "explain": "wurscht (ugs.) = egal.", "t": t("fast wurscht")},
   {"q": "„Willkommen in Berlin! Da muss man damit leben.“", "options": ["In Berlin muss man Lärm akzeptieren.", "Berlin ist sehr leise.", "Man muss nach Berlin ziehen."], "answer": 0, "explain": "Ironisch: In Berlin ist es eben laut.", "t": t("Willkommen in Berlin!")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Zettel an die Nachbarn", "instruction_de": "Schreiben Sie einen freundlichen Zettel (60–80 Wörter) an Ihre Nachbarn wegen eines Problems (Lärm, Fahrräder im Flur, Müll …). Benutzen Sie: jdn. bitten, … zu …; damit; Konjunktiv II.", "instruction_en": "Write a friendly note (60–80 words) to your neighbours.",
   "items": [{"q": "Anrede – Problem – Bitte – Zweck – Dank"}],
   "model": "Liebe Nachbarinnen und Nachbarn, leider ist es in den letzten Wochen nach 22 Uhr oft sehr laut im Haus. Wir haben ein kleines Baby, das nachts schlafen muss. Wir möchten Sie deshalb freundlich bitten, ab 22 Uhr etwas leiser zu sein, damit unsere Tochter durchschlafen kann. Das wäre sehr nett! Falls Sie einmal eine Party feiern, sagen Sie uns gern vorher Bescheid. Vielen Dank für Ihr Verständnis! Familie Nowak, 3. Stock"}],
 speaking_mission={"goal": "Spielen Sie die Szene: Ihr Nachbar ist um Mitternacht zu laut. / Role-play: your neighbour is too loud at midnight.",
  "prep": ["Entscheiden Sie: Ist der Nachbar nett oder unfreundlich?", "Bereiten Sie drei höfliche Sätze vor.", "Überlegen Sie, was Sie tun, wenn er nicht reagiert."],
  "starters": ["Entschuldigen Sie die Störung, …", "Ich würde Sie bitten, … zu …", "…, damit ich schlafen kann.", "Das wäre sehr nett.", "Sonst muss ich mich leider bei der Hausverwaltung beschweren."],
  "checklist": ["I greeted politely and named the problem.", "I used bitten + zu or Könnten Sie …?", "I used damit.", "I reacted to the neighbour's answer."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Ab wann ist in Deutschland meistens Nachtruhe?", "a": "ab 22 Uhr"}, {"q": "Präposition: sich beschweren ___ den Lärm", "a": "über"}, {"q": "Was bedeutet „hellhörig“?", "a": "man hört viel von den Nachbarn"},
   {"q": "Ergänzen Sie: Mach leiser, ___ ich schlafen kann.", "a": "damit"}, {"q": "Was hat Janusch nachts gemacht?", "a": "laut Gitarre gespielt"}, {"q": "Plural von „der Nachbar“?", "a": "die Nachbarn"}, {"q": "Höflich: Ich würde Sie ___, leiser zu sein.", "a": "bitten"}],
  "can_do": ["I can talk about problems with neighbours.", "I can complain politely and ask for something.", "I can use sich beschweren über/bei and damit.", "I know German quiet hours."]},
 sprachmemo={"prompts": ["Welche Geschichte aus dem Video fanden Sie am lustigsten?", "Hatten Sie schon einmal Stress mit Nachbarn? Erzählen Sie.", "Wie löst man in Ihrem Land Konflikte mit Nachbarn?", "Was macht für Sie einen guten Nachbarn aus?"]},
 culture_note={"title": "Ruhezeiten und Hausordnung", "text": "Several speakers mention '22 Uhr'. In Germany, Nachtruhe (night-time quiet hours) usually applies from 10 pm to 6 am; many house rules (Hausordnung) and local regulations also protect a Mittagsruhe (around 1–3 pm) and Sundays and public holidays, when loud activities like drilling or mowing the lawn are not allowed. Before 10 pm, music is not automatically 'allowed' either – noise must still be reasonable. Typical first steps in a conflict are talking to the neighbour, leaving a friendly note in the stairwell, and only then contacting the Hausverwaltung or, in extreme cases, the police (Ruhestörung)."})
