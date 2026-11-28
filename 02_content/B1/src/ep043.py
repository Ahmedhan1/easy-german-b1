"""ep043 – Berlin, What Are You Doing Today? | Easy German 390"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(43, "Md0LHGVgFIY", "Berlin, What Are You Doing Today? | Easy German 390", 698,
            ads=[(284, 304, "übrigens wenn ihr mit dem material von heute … mitglied … easy german")])
J, I, P = "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (J, "Ich bin Janusch, und ich frage jetzt die Leute in Berlin, was sie heute machen wollen. Los geht's!", unc("ASR: 'ich bin ja noch'")),
 (I, "Was haben Sie heute vor?"), (P(1), "Jetzt im Moment? Ja, einen guten Wein kaufen, etwas zum Kochen, und dann einen schönen Nachmittag verbringen."),
 (I, "Was ist das?"), (P(2), "Das hat meine Freundin im Keller gefunden.", unc("Conversation about an unusual bike; partly unclear")), (I, "Was für ein Fahrgefühl ist das?"), (P(2), "Ein sehr unsicheres. Gewöhnungsbedürftig."),
 (I, "Was habt ihr geplant?"), (P(3), "Was haben wir geplant? Zusammen kochen. Ja, zusammen kochen, dann schauen wir zusammen einen Film, und dann spielen wir etwas zusammen, ein Spiel.", unc("ASR: 'schauen wir zusammen eine viel'")),
 (P(4), "Ich möchte gerne das Wochenende genießen. Ich habe frei und habe bis gestern fleißig gearbeitet, und jetzt gehe ich spazieren. Heute werde ich noch kochen, schön essen und die Zeit genießen."),
 (I, "Was hast du heute gemacht?"),
 (P(5), "Ich habe heute Morgen erst an meiner Bachelorarbeit gearbeitet, und dann habe ich selber Brot gebacken, und dann sind wir rausgegangen und haben Pizza gegessen und Kuchen gegessen und Kaffee getrunken.", unc("ASR: 'und kuchen backt welchen gegessen'")),
 (I, "Ihr habt uns heute den Tee rausgebracht. Also zuerst vielen Dank, war super lecker, genau zur richtigen Zeit. Und was habt ihr heute gemacht?"), (P(6), "Ich kann natürlich hier die ganze Zeit backen und Leute begrüßen. Das ist es meistens von meiner Seite her.", unc("ASR: 'ich kann natürlich hier so ganz zeit backen'")),
 (P(7), "Ich bin aufgestanden und habe gefrühstückt, und dann bin ich mit meinem Freund raus in die Natur, an die schöne Luft.", unc("ASR: 'raus an die natur nach die schöne luft gelassen'")),
 (P(8), "Ja, ich bin auch aufgestanden, dann haben wir gefrühstückt, dann waren wir noch kurz in meinem Zimmer, und jetzt haben wir einen langen Spaziergang durch die Stadt gemacht.", unc("Part of this answer is unclear in the captions")),
 (P(9), "Erst mal geschlafen, dann so alles Mögliche in der Wohnung, und jetzt machen wir noch einen Spaziergang."),
 (P(10), "Ich bin heute Morgen aufgestanden, habe gefrühstückt, habe dann eine Stunde Workout gemacht und habe mich dann an meinen PC gesetzt. Dann hat mich ein Freund angerufen, und ich bin in den Mauerpark gegangen. Wir haben Bier getrunken, und jetzt bin ich auf dem Heimweg."),
 (P(11), "Ich war heute spazieren."), (I, "Und ihr habt einfach die Sonne genossen."),
 (I, "Was hast du heute gemacht?"), (P(12), "Gelernt. Den ganzen Tag gelernt."), (I, "Was?"), (P(12), "Innovation und Technologie. Innovation and Technology, also auf Englisch."),
 (P(13), "Ich habe heute Sport gemacht, ich war einkaufen, und dann war ich auch spazieren und habe Kaffee getrunken."), (I, "Welche Art von Sport?"), (P(13), "Home-Workouts, genau. Mehr kann man zurzeit wegen Corona leider nicht machen."),
 (I, "Was hast du heute gemacht?"), (P(14), "Nix."), (I, "Das ist eine tolle Antwort."), (P(14), "Nein, ich war halt nur zu Hause und habe ein bisschen eingekauft, aber ansonsten nichts. Ich warte auf morgen. Morgen soll es ganz schön sein."),
 (I, "Und was wollen Sie heute Abend machen?"),
 (P(15), "Da sind wir im Moment etwas eingeschränkt. Wir müssen uns also mit uns selbst befassen, und wir werden es uns etwas gemütlich machen: kochen und essen, mit meinem Partner erzählen. Wir haben uns die Woche nicht gesehen und erzählen uns, was wir in den vergangenen Tagen erlebt haben. Wein trinken."),
 (P(16), "Wir wollten eigentlich noch ein bisschen malen oder so, Collagen basteln, weil wir Zeug dafür gesammelt haben. Aber heute Abend sind wir ganz coronakonform mit einer anderen Person verabredet und essen Sushi.", unc("ASR: 'mal oder so collagen rasseln'")),
 (P(17), "Wir haben absolut nichts vor. Wir geben unser Bestes. Aber kein Wein, tatsächlich, weil sie bald eine Operation hat, und deshalb darf sie keinen Wein trinken.", unc("Answer partly unclear; shortened")),
 (P(18), "Ich habe mich mit meinem Freund verabredet. Wir machen viel zusammen, zum Beispiel Yoga.", unc("ASR: 'müssen yoga zeit zusammen'")),
 (I, "Und was habt ihr heute Abend vor?"), (P(19), "Wir schauen die Serie „Modern Family“. Das ist so eine Sitcom, Comedy und lustige Familiengeschichten."),
 (I, "Und was hast du heute Abend vor?"), (P(20), "Zusammen essen. Vielleicht helfe ich Papa noch beim Kochen, und ja, dann gucken wir noch einen Film oder vielleicht etwas anderes."),
 (I, "Was habt ihr heute Abend vor?"), (P(21), "Noch nichts Großartiges. Kochen. Ich wollte noch einkaufen gehen, und wir wollten auch noch mal an den PC, also PC-Spiele spielen."),
 (P(22), "Ich gehe jetzt nach Hause, dann koche ich mir was Schönes."), (P(23), "Ich gehe jetzt auch nach Hause, und dann besucht mich noch eine Freundin."),
 (I, "Und was würden Sie am liebsten machen, wenn es jetzt Corona nicht gäbe? Was wäre Ihr Wunsch?"),
 (P(24), "Ich würde gerne Menschen lächeln sehen. Ich würde gerne mit Menschen zusammen tanzen, sie umarmen, zusammen schwitzen, feiern, alles, was das Menschsein ausmacht."), (P(25), "Das Gleiche, mit mehr Menschen. Ja, was will man mehr?"),
 (P(26), "Ich würde tatsächlich einfach alle meine Freunde zusammen zu einem riesengroßen Essen, zum gemeinsamen Trinken und Tanzen bei uns zu Hause einladen, auf dem Balkon und in der Wohnung."),
 (I, "Und wenn es Corona gar nicht gäbe, welchen Wunsch würdet ihr euch erfüllen?"), (P(27), "Die Abizeit genießen. Wir können als Klasse nicht sehr viel machen. Keine Abifahrt, das fällt leider alles aus. Das ist traurig.", unc("ASR: 'denn die abi zeit zu genießen gemacht genau wie sein genau zuhört klasse'")), (I, "Das ist sehr traurig."),
 (I, "Und gäbe es Corona nicht, was würdet ihr dann machen?"), (P(28), "Samstagabend? Wahrscheinlich irgendwo in einen Club gehen oder so was. Aber das ist jetzt nicht möglich."),
 (P(29), "Ich glaube, dann würden wir ausgehen. Dann würden wir wahrscheinlich irgendwo essen gehen, ein Glas Wein trinken gehen, vielleicht tanzen gehen. Ja, aber jetzt machen wir alles zu Hause."),
 (P(30), "Ausgehen und trinken und lecker essen gehen, ins Restaurant. Das ist ein schöner Traum."), (P(31), "Wahrscheinlich das Gleiche. Oder vielleicht würden wir in eine Bar gehen, trinken gehen, oder eben in einen Club, genau. Vielleicht dann auch anschließend noch in einen Club oder ein Konzert."),
 (I, "Wie lange warst du schon nicht mehr auf einem Konzert?"), (P(31), "Seit zwei Jahren.", unc("ASR: 'hätte ich ja zwei jahren'")),
 (I, "Und wenn es Corona nicht gäbe, was würdest du dann machen?"), (P(32), "Also mit Freunden treffen, ein bisschen feiern. Also es fehlt mir schon ein bisschen. Aber ich meine, man hat sich schon ganz schön daran gewöhnt, und deshalb ist es halt jetzt die Routine. Ich treffe mich auch schon ein bisschen mit Freunden, also nur in einer kleineren Gruppe, und dann eher draußen spazieren gehen. Und dann halt nur arbeiten."),
 (J, "Jetzt seid ihr dran! Jetzt wollen wir von euch wissen: Was macht ihr heute noch? Was sind eure Pläne, und was wären eure Pläne, wenn es Corona nicht gäbe? Damit könnt ihr auch noch den Konjunktiv II üben. Schreibt uns mal auf Deutsch, das ist eine gute Übung für euch!"),
 (J, "Wenn ihr mehr üben möchtet mit dem Vokabular von heute, dann werdet unbedingt Mitglied von Easy German. Dann bekommt ihr zu diesem Video und zu allen anderen Videos Transkripte, Vokabeln und interaktive Übungen. Danke fürs Zusehen und bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Caption quality: older episode (Corona period) with weak lower-case ASR captions; many answers are shortened or flagged, nothing is invented.", "medium"),
          (25, "der genau so toll weil gerade das wollte ich euch fragen", "(omitted)", "Unclear exchange about a bicycle shortened", "low"), (58, "ja ich mit acht ja was hast du heute wo einkaufen gehen und dann spaß mit mir haben also ich wie tiere", "(omitted)", "Unclear exchange with a child omitted", "low"),
          (201, "ich bin mauerpark gegangen", "ich bin in den Mauerpark gegangen", "Grammar (preposition added)", "high"), (227, "wadern der wohnungen finden aus spazierten", "(omitted)", "Unclear fragment omitted", "low"),
          (249, "von kona", "wegen Corona", "ASR", "high"), (395, "die serie alisa ist modern family", "die Serie „Modern Family“", "Series title", "high"),
          (427, "eine klausur mir ist zu werden … ingenieur für die wirtschaft", "(omitted)", "Unclear exchange about studies omitted", "low"), (461, "wir haben jetzt ein abend also war ja nix", "(omitted)", "Unclear fragment omitted", "low"),
          (544, "seit wir 18 hat mich wirklich was gemacht", "(omitted)", "Unclear fragment omitted", "low"), (666, "the german", "Easy German", "Name", "high")]:
    c.log(*a)
V = c.vocab
V("vorhaben", "Verb, trennbar", "to have planned", "Was haben Sie heute vor?", "Was hast du am Wochenende vor?", group="Planen", forms="hat vor – hat vorgehabt", note="Recycled from chapters 22, 26 and 42")
V("verbringen", "Verb", "to spend (time)", "und dann einen schönen Nachmittag verbringen", "Wir verbringen den Abend zu Hause.", group="Freizeit", forms="verbringt – hat verbracht", note="Recycled from chapter 24")
V("gewöhnungsbedürftig", "Adj.", "takes some getting used to", "Ein sehr unsicheres. Gewöhnungsbedürftig.", "Der neue Chef ist etwas gewöhnungsbedürftig.", level="extra", group="Meinung", note="sich gewöhnen an + Akk.")
V("genießen", "Verb", "to enjoy", "Ich möchte gerne das Wochenende genießen.", "Genieß die Sonne!", group="Freizeit", forms="genießt – hat genossen", note="Recycled from chapter 25")
V("fleißig", "Adj.", "hard-working, diligent", "habe bis gestern fleißig gearbeitet", "Sie ist eine fleißige Studentin.", group="Arbeit", note="Gegenteil: faul")
V("Bachelorarbeit", "Nomen", "bachelor's thesis", "erst an meiner Bachelorarbeit gearbeitet", "Ich schreibe meine Bachelorarbeit über Bienen.", article="die", plural="die Bachelorarbeiten", group="Bildung")
V("backen", "Verb", "to bake", "und dann habe ich selber Brot gebacken", "Am Sonntag backe ich einen Kuchen.", group="Essen", forms="backt / bäckt – hat gebacken")
V("begrüßen", "Verb", "to greet, to welcome", "backen und Leute begrüßen", "Der Gastgeber begrüßt die Gäste.", group="Kommunikation", forms="begrüßt – hat begrüßt", note="die Begrüßung")
V("frühstücken", "Verb", "to have breakfast", "Ich bin aufgestanden und habe gefrühstückt", "Wir frühstücken um acht.", group="Alltag", forms="frühstückt – hat gefrühstückt")
V("Spaziergang", "Nomen", "walk, stroll", "einen langen Spaziergang durch die Stadt gemacht", "Lass uns einen Spaziergang machen.", article="der", plural="die Spaziergänge", group="Freizeit", note="spazieren gehen")
V("Heimweg", "Nomen", "way home", "und jetzt bin ich auf dem Heimweg", "Auf dem Heimweg habe ich Brot gekauft.", article="der", plural="die Heimwege", group="Alltag")
V("einkaufen", "Verb, trennbar", "to shop, to go shopping", "ich war einkaufen", "Ich muss noch einkaufen.", group="Alltag", forms="kauft ein – hat eingekauft", note="einkaufen gehen")
V("zurzeit", "Adv.", "at the moment, currently", "Mehr kann man zurzeit wegen Corona leider nicht machen.", "Zurzeit arbeite ich von zu Hause.", group="Zeit", note="= im Moment, momentan")
V("eingeschränkt", "Adj./Partizip", "restricted", "Da sind wir im Moment etwas eingeschränkt.", "Der Verkehr ist eingeschränkt.", group="Alltag", note="Recycled from chapter 24")
V("es sich gemütlich machen", "Ausdruck", "to make oneself comfortable", "wir werden es uns etwas gemütlich machen", "Heute machen wir es uns auf dem Sofa gemütlich.", level="expression", group="Freizeit", note="Recycled from chapter 24")
V("erleben", "Verb", "to experience", "was wir in den vergangenen Tagen erlebt haben", "Im Urlaub haben wir viel erlebt.", group="Leben", forms="erlebt – hat erlebt", note="das Erlebnis")
V("vergangen", "Adj./Partizip", "past, last", "in den vergangenen Tagen", "In der vergangenen Woche war ich krank.", group="Zeit", note="die Vergangenheit")
V("basteln", "Verb", "to make (crafts), to tinker", "Collagen basteln", "Die Kinder basteln Weihnachtssterne.", group="Freizeit", forms="bastelt – hat gebastelt")
V("sich verabreden", "Verb, refl.", "to arrange to meet", "mit einer anderen Person verabredet", "Ich habe mich mit Anna zum Kino verabredet.", group="Freizeit", forms="verabredet sich – hat sich verabredet", note="die Verabredung; verabredet sein")
V("sein Bestes geben", "Ausdruck", "to do one's best", "Wir geben unser Bestes.", "Ich gebe mein Bestes!", level="expression", group="Verhalten")
V("großartig", "Adj.", "great, special", "Noch nichts Großartiges.", "Das war ein großartiger Abend.", group="Meinung")
V("umarmen", "Verb", "to hug", "sie umarmen, zusammen schwitzen, feiern", "Sie umarmt ihre Mutter.", group="Gefühle", forms="umarmt – hat umarmt", note="die Umarmung")
V("ausmachen", "Verb, trennbar", "to make up, to constitute; to switch off", "alles, was das Menschsein ausmacht", "Was macht eine gute Freundschaft aus?", group="Meinung", forms="macht aus – hat ausgemacht", note="also: Mach das Licht aus!")
V("ausfallen", "Verb, trennbar", "to be cancelled", "das fällt leider alles aus", "Der Unterricht fällt heute aus.", group="Planen", forms="fällt aus – ist ausgefallen")
V("ausgehen", "Verb, trennbar", "to go out", "Ich glaube, dann würden wir ausgehen.", "Am Samstag gehen wir aus.", group="Freizeit", forms="geht aus – ist ausgegangen")
V("anschließend", "Adv.", "afterwards", "Vielleicht dann auch anschließend noch in einen Club", "Wir essen und gehen anschließend ins Kino.", group="Zeit", note="= danach")
V("fehlen", "Verb + Dat.", "to be missing; to miss", "Also es fehlt mir schon ein bisschen.", "Du fehlst mir!", group="Gefühle", forms="fehlt – hat gefehlt", note="Mir fehlt … = I miss …")
V("sich gewöhnen an", "Verb, refl. + Präp.", "to get used to", "man hat sich schon ganz schön daran gewöhnt", "Ich habe mich an das Wetter gewöhnt.", group="Gewohnheiten", forms="gewöhnt sich – hat sich gewöhnt")
c.grammar_lib("perfekt_praeteritum", ["Ich bin heute Morgen aufgestanden, habe gefrühstückt, habe dann eine Stunde Workout gemacht", "und dann habe ich selber Brot gebacken", "Ich habe heute Sport gemacht, ich war einkaufen"],
 new=["Ich bin um sieben aufgestanden und habe Kaffee getrunken.", "Dann bin ich in den Park gegangen.", "Am Nachmittag war ich einkaufen."],
 note="Telling your day in order: Perfekt with haben for most verbs, sein for movement and change (aufstehen, gehen, rausgehen). With sein and haben, the Präteritum is normal even in speech: Ich war einkaufen / spazieren.",
 title_en="Review: telling your day in the Perfekt")
c.grammar_new("reihenfolge", "Reihenfolge: erst, dann, danach, anschließend, zum Schluss", "Sequencing words: erst (mal), dann, danach, anschließend",
 "To tell events in order, German uses time adverbs: erst / zuerst / erst mal (first), dann (then), danach (after that), anschließend (afterwards, slightly more formal), später (later), zum Schluss / am Ende (finally). When they stand in position 1, the verb follows immediately: Dann bin ich in den Park gegangen. Danach haben wir gegessen.",
 {"head": ["Wort", "Bedeutung", "Beispiel"], "rows": [["zuerst / erst (mal)", "first", "Erst mal habe ich geschlafen."], ["dann", "then", "Dann bin ich spazieren gegangen."], ["danach", "after that", "Danach haben wir gekocht."], ["anschließend", "afterwards", "Anschließend gehen wir in einen Club."], ["zum Schluss", "finally", "Zum Schluss haben wir einen Film geschaut."]]},
 ["Erst mal geschlafen, dann so alles Mögliche in der Wohnung", "Dann hat mich ein Freund angerufen, und ich bin in den Mauerpark gegangen.", "Vielleicht dann auch anschließend noch in einen Club oder ein Konzert."],
 ["Zuerst habe ich gefrühstückt, dann habe ich gearbeitet.", "Danach sind wir ins Kino gegangen.", "Zum Schluss haben wir noch Eis gegessen."],
 "Inversion! After dann / danach in position 1, the verb comes next: Dann bin ich gegangen – NOT *Dann ich bin gegangen*. danach is an adverb; nachdem is a conjunction (verb at the end).",
 [{"q": "Zuerst habe ich gegessen, dann ___ ich spazieren gegangen.", "a": "bin"}, {"q": "Wir essen und gehen ___ ins Kino. (afterwards)", "a": "anschließend"}, {"q": "___ mal habe ich geschlafen. (first)", "a": "Erst"}])
c.grammar_lib("wenn_konj2", ["was würden Sie am liebsten machen, wenn es jetzt Corona nicht gäbe?", "Ich würde gerne mit Menschen zusammen tanzen", "Ich glaube, dann würden wir ausgehen."],
 new=["Wenn ich Zeit hätte, würde ich ein Konzert besuchen.", "Gäbe es keine Regeln, würden wir alle tanzen.", "Wenn das Wetter schön wäre, würde ich im See baden."],
 note="The video's question pattern: Was würdest du machen, wenn es … nicht gäbe? gäbe = Konjunktiv II of es gibt. Without wenn, the verb comes first: Gäbe es Corona nicht, …",
 title_en="Review: Was würdest du machen, wenn es … nicht gäbe?")
t = c.t
c.write(
 title_de="Was machst du heute?", title_en="Plans, routines and wishes",
 hook="On a sunny weekend during the Corona period, Janusch asks Berliners what they have done today, what they plan for the evening – and what they would do if there were no pandemic: hugging people, dancing, a huge dinner with all their friends.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann erzählen, was ich heute gemacht habe.", "en": "I can tell what I did today."},
  {"de": "Ich kann Ereignisse mit erst, dann, danach ordnen.", "en": "I can order events with erst, dann, danach."},
  {"de": "Ich kann über meine Pläne für heute Abend sprechen.", "en": "I can talk about my plans for tonight."},
  {"de": "Ich kann Wünsche mit Konjunktiv II ausdrücken.", "en": "I can express wishes with Konjunktiv II."},
  {"de": "Ich kann sagen, was mir fehlt.", "en": "I can say what I miss."}],
 toc={"kommunikation": ["den Tag erzählen", "Pläne nennen", "Wünsche äußern"], "wortschatz": ["Alltag und Freizeit", "Zeit", "Gefühle"], "grammatik": ["Perfekt: Ich bin aufgestanden, habe gefrühstückt …", "erst, dann, danach, anschließend", "Was würdest du machen, wenn …?"], "aussprache": ["Das Perfekt verbinden: ich hab' gefrühstückt"], "landeskunde": "Berlin in der Pandemie", "film": "Berlin, What Are You Doing Today?"},
 meet_episode={"intro": "Janusch walks through Berlin on a sunny day during the Corona period and asks people three questions: What have you done today? What are you doing tonight? And what would you do if there were no Corona?",
  "speakers": ["Janusch"], "format": "Street interviews; older episode with weak captions, many short answers.",
  "before_watch": ["What did you do today?", "What are your plans for tonight?", "What do you miss when you can't go out?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "When was the video filmed?", "options": ["During the Corona pandemic", "At Christmas", "During a heatwave"], "answer": 0},
   {"q": "What do many people do today?", "options": ["Go for walks and cook", "Go to clubs", "Travel abroad"], "answer": 0},
   {"q": "What do people wish for without Corona?", "options": ["Meeting friends, dancing, going out", "Working more", "Staying at home"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What did Person 5 bake?", "options": ["Bread", "Pizza", "Cookies"], "answer": 0, "t": t("Brot gebacken")},
   {"q": "Where did Person 10 go with a friend?", "options": ["To the Mauerpark", "To a museum", "To a club"], "answer": 0, "t": t("Mauerpark")},
   {"q": "What did Person 12 study all day?", "options": ["Innovation and technology", "Medicine", "German"], "answer": 0, "t": t("Innovation und Technologie")},
   {"q": "Which series do Person 19 and friends watch?", "options": ["Modern Family", "Friends", "Dark"], "answer": 0, "t": t("Modern Family")},
   {"q": "What is cancelled for Person 27's class?", "options": ["The Abi trip", "Their exams", "Their holidays"], "answer": 0, "t": t("Keine Abifahrt")}]}},
 vocab_map={"title": "Mein Tag", "groups": [
   {"label": "Was ich gemacht habe", "items": ["frühstücken", "backen", "einkaufen", "der Spaziergang", "der Heimweg", "begrüßen", "die Bachelorarbeit", "fleißig", "erleben"]},
   {"label": "Pläne", "items": ["vorhaben", "verbringen", "sich verabreden", "basteln", "es sich gemütlich machen", "ausgehen", "anschließend", "großartig"]},
   {"label": "Zeit", "items": ["zurzeit", "vergangen", "eingeschränkt", "ausfallen"]},
   {"label": "Wünsche und Gefühle", "items": ["genießen", "umarmen", "ausmachen", "fehlen", "sich gewöhnen an", "gewöhnungsbedürftig", "sein Bestes geben"]}]},
 pronunciation={"focus": "Perfekt im gesprochenen Deutsch", "explanation": "In fast spoken German, habe is often shortened to hab' and ich habe becomes ich hab': Ich hab' gefrühstückt. The ge- of the participle is unstressed [ɡə]; the stress is on the stem: geFRÜHstückt, geBAcken, geGANgen. Many Germans also drop the final -t in ist before consonants in fast speech.",
  "items": [{"de": "Ich hab' gefrühstückt.", "note": "ge-FRÜH-stückt"}, {"de": "Ich bin aufgestanden.", "note": "AUF-ge-stan-den"}, {"de": "Wir haben Brot gebacken.", "note": "ge-BA-cken"}],
  "task": "Erzählen Sie in vier Sätzen Ihren Vormittag im Perfekt – schnell und natürlich."},
 real_life=[{"title": "Am Telefon", "context": "Zwei Freundinnen am Samstagnachmittag. / Two friends on Saturday afternoon.", "lines": [
   {"speaker": "Eva", "text": "Na, was hast du heute schon gemacht?"}, {"speaker": "Rana", "text": "Erst mal lange geschlafen, dann habe ich gefrühstückt und danach Brot gebacken."},
   {"speaker": "Eva", "text": "Lecker! Und was hast du heute Abend vor?"}, {"speaker": "Rana", "text": "Noch nichts Großartiges. Hast du Lust, vorbeizukommen? Wir könnten kochen und anschließend einen Film schauen."},
   {"speaker": "Eva", "text": "Super Idee! Ich bringe Wein mit."}]},
  {"title": "Ein Wunsch", "context": "Zwei Kollegen in der Pause. / Two colleagues on a break.", "lines": [
   {"speaker": "Paul", "text": "Wenn ich heute frei hätte, würde ich an den See fahren."}, {"speaker": "Ali", "text": "Und ich würde den ganzen Tag im Park liegen und die Sonne genießen."},
   {"speaker": "Paul", "text": "Mir fehlt der Urlaub so sehr."}, {"speaker": "Ali", "text": "Nur noch zwei Wochen. Dann geben wir hier unser Bestes und fahren weg!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Alltag", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["vorhaben", "to have planned"], ["genießen", "to enjoy"], ["frühstücken", "to have breakfast"], ["der Heimweg", "way home"], ["sich verabreden", "to arrange to meet"], ["ausfallen", "to be cancelled"], ["umarmen", "to hug"], ["anschließend", "afterwards"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was haben sie gemacht?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was möchte Person 1 kaufen?", "options": ["einen guten Wein", "ein Fahrrad", "Blumen"], "answer": 0, "explain": "„… einen guten Wein kaufen …“", "t": t("einen guten Wein kaufen")},
   {"q": "Was macht Person 4 heute?", "options": ["Sie genießt ihr freies Wochenende.", "Sie arbeitet.", "Sie zieht um."], "answer": 0, "explain": "„Ich habe frei … jetzt gehe ich spazieren.“", "t": t("das Wochenende genießen")},
   {"q": "Welchen Sport macht Person 13?", "options": ["Home-Workouts", "Fußball", "Schwimmen"], "answer": 0, "explain": "„Home-Workouts, genau.“", "t": t("Home-Workouts")},
   {"q": "Was würde Person 26 ohne Corona machen?", "options": ["alle Freunde zu einem großen Essen einladen", "eine Weltreise machen", "mehr arbeiten"], "answer": 0, "explain": "„… alle meine Freunde zusammen zu einem riesengroßen Essen …“", "t": t("riesengroßen Essen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 14 hat heute viel gemacht.", "answer": False, "explain": "„Nix.“", "t": t("Nix.")},
   {"q": "Person 15 hat den Partner die Woche nicht gesehen.", "answer": True, "explain": "„Wir haben uns die Woche nicht gesehen …“", "t": t("die Woche nicht gesehen")},
   {"q": "Person 16 isst heute Abend Pizza.", "answer": False, "explain": "Sie essen Sushi.", "t": t("essen Sushi")},
   {"q": "Person 32 hat sich an die Situation gewöhnt.", "answer": True, "explain": "„… man hat sich schon ganz schön daran gewöhnt …“", "t": t("daran gewöhnt")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Perfekt", "instruction_de": "Ergänzen Sie habe oder bin.", "instruction_en": "Fill in habe or bin.", "items": [
   {"q": "Ich ___ heute Morgen aufgestanden.", "answers": ["bin"], "explain": "aufstehen → sein."},
   {"q": "Dann ___ ich gefrühstückt.", "answers": ["habe"], "explain": "frühstücken → haben."},
   {"q": "Danach ___ ich in den Park gegangen.", "answers": ["bin"], "explain": "gehen → sein."},
   {"q": "Am Abend ___ ich Brot gebacken.", "answers": ["habe"], "explain": "backen → haben."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Reihenfolge", "instruction_de": "Ergänzen Sie Erst, dann, danach oder anschließend.", "instruction_en": "Fill in.", "items": [
   {"q": "___ mal habe ich geschlafen.", "answers": ["Erst"], "explain": "first."},
   {"q": "Ich habe gefrühstückt, ___ habe ich gearbeitet.", "answers": ["dann", "danach"], "explain": "then / after that."},
   {"q": "Wir essen und gehen ___ in einen Club.", "answers": ["anschließend", "danach", "dann"], "explain": "afterwards."},
   {"q": "Dann ___ mich ein Freund angerufen. (haben)", "answers": ["hat"], "explain": "Inversion: Verb nach dann."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Wünsche", "instruction_de": "Ergänzen Sie würde, würden, gäbe oder hätte.", "instruction_en": "Fill in.", "items": [
   {"q": "Was würden Sie machen, wenn es Corona nicht ___?", "answers": ["gäbe"], "explain": "es gibt → es gäbe."},
   {"q": "Ich ___ gerne mit Menschen tanzen.", "answers": ["würde"], "explain": "ich würde."},
   {"q": "Dann ___ wir ausgehen.", "answers": ["würden"], "explain": "wir würden."},
   {"q": "Wenn ich frei ___, würde ich an den See fahren.", "answers": ["hätte"], "explain": "haben → hätte."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["Was", "heute", "Sie", "haben", "vor?"], "answer": "Was haben Sie heute vor?", "alt": []},
   {"words": ["bin", "Dann", "in den Park", "ich", "gegangen."], "answer": "Dann bin ich in den Park gegangen.", "alt": []},
   {"words": ["gemütlich.", "Wir", "es uns", "machen"], "answer": "Wir machen es uns gemütlich.", "alt": []},
   {"words": ["mir", "Das", "ein bisschen.", "fehlt"], "answer": "Das fehlt mir ein bisschen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Gewöhnungsbedürftig“", "options": ["Man muss sich erst daran gewöhnen.", "Es ist sehr bequem.", "Es ist gefährlich."], "answer": 0, "explain": "= ungewohnt am Anfang.", "t": t("Gewöhnungsbedürftig")},
   {"q": "„Noch nichts Großartiges.“", "options": ["Nichts Besonderes.", "Etwas sehr Tolles.", "Etwas Großes."], "answer": 0, "explain": "= nichts Spezielles.", "t": t("Noch nichts Großartiges")},
   {"q": "„Das fällt leider alles aus.“", "options": ["Es findet nicht statt.", "Es geht kaputt.", "Es wird teurer."], "answer": 0, "explain": "ausfallen = nicht stattfinden.", "t": t("das fällt leider alles aus")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Tag und mein Traum", "instruction_de": "Schreiben Sie 80–100 Wörter: Was haben Sie heute gemacht (Perfekt, mit erst/dann/danach)? Was haben Sie heute Abend vor? Was würden Sie am liebsten machen, wenn Sie frei hätten?", "instruction_en": "Write 80–100 words about your day, your plans and a wish.",
   "items": [{"q": "heute – heute Abend – Wunsch"}],
   "model": "Heute bin ich erst um neun aufgestanden, weil Samstag ist. Zuerst habe ich in Ruhe gefrühstückt, dann bin ich mit meiner Schwester einkaufen gegangen. Danach haben wir zusammen Brot gebacken – es war ein bisschen gewöhnungsbedürftig, aber lecker! Heute Abend habe ich mich mit zwei Freunden verabredet. Wir kochen zusammen und schauen anschließend einen Film. Wenn ich eine Woche frei hätte, würde ich ans Meer fahren und jeden Tag am Strand liegen. Das Meer fehlt mir sehr, weil ich in einer großen Stadt wohne."}],
 speaking_mission={"goal": "Machen Sie Janusch' Umfrage: Drei Fragen an drei Personen. / Do Janusch's survey.",
  "prep": ["Frage 1: Was hast du heute gemacht?", "Frage 2: Was hast du heute Abend vor?", "Frage 3: Was würdest du machen, wenn du einen Tag ganz frei hättest?"],
  "starters": ["Was hast du heute schon gemacht?", "Erst mal …, dann …, danach …", "Was hast du heute Abend vor?", "Was würdest du machen, wenn …?", "Ich würde gerne …"],
  "checklist": ["I used the Perfekt with haben and sein.", "I used erst/dann/danach.", "I used Konjunktiv II for a wish.", "I asked follow-up questions."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Perfekt von „aufstehen“?", "a": "ich bin aufgestanden"}, {"q": "Dann ___ ich gegangen. (sein)", "a": "bin"}, {"q": "Konjunktiv II von „es gibt“?", "a": "es gäbe"},
   {"q": "Was bedeutet „anschließend“?", "a": "danach"}, {"q": "Was hast du heute Abend ___?", "a": "vor"}, {"q": "Was bedeutet „ausfallen“?", "a": "nicht stattfinden"}, {"q": "„Du fehlst mir“ bedeutet …", "a": "I miss you"}],
  "can_do": ["I can tell my day in the Perfekt.", "I can order events with erst, dann, danach.", "I can talk about my plans.", "I can express wishes with Konjunktiv II."]},
 sprachmemo={"prompts": ["Erzählen Sie: Was haben Sie heute gemacht?", "Was haben Sie heute Abend vor?", "Was würden Sie machen, wenn Sie einen Tag ganz frei hätten?", "Was hat Ihnen in der Corona-Zeit am meisten gefehlt?"]},
 culture_note={"title": "Berlin in der Pandemie", "text": "During the Corona pandemic (2020–2022), Berlin's famous nightlife came to a standstill: clubs were closed for many months, restaurants and bars repeatedly shut down, and there were contact restrictions on how many people could meet. Berliners moved their social life outdoors – into parks like the Mauerpark or Tempelhofer Feld, onto balconies and along the canals. School leavers lost their traditional 'Abifahrt' (graduation trip) and Abi balls. Many people discovered new hobbies like baking bread, home workouts and long walks – activities you hear about in this video."})
