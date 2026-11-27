"""ep028 – The Weather in Germany | Easy German 177"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(28, "K09knvYldj4", "The Weather in Germany | Easy German 177", 493)
H, N, Jm, I, P = "Host", "Nicole", "Jamie", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo Leute, herzlich willkommen zurück bei einer neuen Episode! Bei uns sind heute Nicole aus Peru und Jamie aus Kapstadt in Südafrika zu Besuch. Ich wollte euch mal fragen: Wie findet ihr eigentlich das Wetter in Deutschland?"),
 (N, "Viel zu kalt. Das ist viel zu kalt für mich."), (H, "Wie findest du das Wetter?"), (Jm, "Verrückt. Verrücktes Wetter. Es ist zu kalt für mich. Zum Beispiel: Für mich ist Winter 17 Grad oder so."),
 (H, "Ja, für uns ist heute ein ganz normaler Wintertag hier im Januar in Berlin. Deswegen haben wir uns gedacht, weil die beiden bei uns sind, machen wir heute mal ein Thema zum Wetter. Das haben wir noch nie gemacht."),
 (H, "Und die beiden werden heute mal Menschen in Berlin fragen, wie das Wetter in Deutschland ist, wie es im Sommer ist, wie es im Winter ist, was sie als warm und was sie als kalt empfinden. Fangen wir mal an!"),
 (I, "Hallo! Wie gefällt dir das Wetter heute?"), (P(1), "Sehr gut, aber auch sehr schlecht. Es ist so schön, aber es ist arschkalt.", unc("Vulgar colloquial intensifier, kept as spoken")),
 (P(2), "Am Anfang hat es mir gut gefallen, weil es sonnig war und man noch so ein bisschen Schnee gesehen hat. Aber jetzt ist es einfach nur kalt. Also nicht so gut."),
 (P(3), "Es ist wunderschön, weil hinter den Wolken die Sonne scheint. Schön kalt, frisch, sonnig. Die Sonne scheint."),
 (P(4), "Es ist kalt, aber die Sonne scheint. Also ich mag es. Ich glaube, gestern hat es auch geschneit, aber heute ist es auf dem Boden geblieben. Und na ja, normalerweise mag ich keinen Winter, aber so mit Sonne und Schnee, ja, das geht schon."),
 (P(5), "Ist kalt. Ich bin der Sommermensch, auf jeden Fall."),
 (P(6), "Sehr gut. Ich bin froh, dass es endlich schneit. Das ist angenehm kalt."),
 (P(7), "Das Wetter heute ist toll. Aber es könnte noch ein bisschen kälter sein, dann würde der Schnee liegen bleiben.", unc("ASR: 'aber es könnte noch ein bisschen sein' – 'kälter' added from context")),
 (I, "Und was ist für dich eine kalte Temperatur?"), (P(8), "Jetzt. Jetzt ist es minus, schon."), (P(9), "Ja, also minus, ab null Grad wird es richtig kalt."),
 (P(10), "Ich war noch nie in Kanada, aber ich würde sagen: Minus zehn ist für mich kalt.", unc("ASR: 'minus ze ist'")),
 (P(11), "Alles unter zehn Grad, das ist Kälte."),
 (P(12), "Also am schönsten finde ich es, wenn es so eine klare, frische Luft ist, also, wie soll ich sagen, so beißend kalt, durchdringend kalt, so wie jetzt.", unc("ASR: 'beißen kalt durchdringlich kalt'")),
 (P(12), "Aber es geht noch kälter in Deutschland. Es kann manchmal auch minus zehn Grad sein oder mehr. Dann ist es noch kälter."),
 (I, "Und was ist dein Traumwetter?"), (P(13), "20 Grad und Sonnenschein."), (I, "20 Grad, okay. Und für dich?"), (P(14), "Noch wärmer! So, dass ich schwitze. Ich liebe Schwitzen. 30 Grad in der Sonne."),
 (I, "Okay. Also am Strand oder hier?"), (P(14), "Strand, auch hier. Aber generell warm."),
 (P(15), "Was warm für mich ist: über 25 Grad brauche ich schon. Deswegen fliege ich meistens im Januar, Februar irgendwohin, wo Traumwetter ist.", unc("ASR: 'deswegen muss ich wechseln meistens fliege ich auch dann über Januar Februar meistens irgendwo ins'")),
 (P(16), "Mein Traumwetter ist so 27 Grad, Sonne, leichter Wind."),
 (P(17), "Der Sommer in Deutschland ist so unterschiedlich. Also da, wo ich herkomme, in Münster, gibt es manchmal gar keinen richtigen Sommer. Es ist vielleicht einen Monat warm, und der Rest ist so geht so."),
 (P(17), "Aber hier in Berlin gibt es einen sehr langen Sommer, und es gibt ein mehr kontinentales Klima. Das heißt, im Sommer ist es wärmer und im Winter ist es kälter, und das gefällt mir sehr gut. Es gibt halt Sommer oder Winter. In Münster kann es manchmal im Dezember genauso aussehen wie im Juni."),
 (P(18), "Mein Traumwetter sind 20 bis 25 Grad, Sonne, ohne Wind und ohne Regen."),
 (P(19), "Mein Traumwetter sind so 20 Grad plus Sonne. Das reicht mir schon. Kein Regen, ja."), (P(20), "Es müssen keine 30 sein. So 20 Grad sind nett. Frühlingswetter.", unc("ASR: 'ja ja es müssen keine so 20° sind nett'")),
 (P(21), "Traumwetter: Ich mag den Herbst eigentlich am meisten. Ja, auch sonnig, aber halt auch so ein bisschen frischer, nicht so warm wie der Sommer. Gerade ist es mir ein bisschen zu kalt."),
 (P(22), "Jeden Tag gemütliche 20 Grad. Also dann hat man nicht das zu Kalte und das zu Warme. Also zu warm mag ich auch nicht, und zu kalt ist auch nicht schön. Mittelmaß."), (I, "Und magst du den Schnee so sehr?"), (P(22), "Nee, zu kalt. Ja, und er liegt im Weg."),
 (I, "Und wann habt ihr Regen?"), (P(17), "Regen haben wir immer. Das ist nicht so gut. Aber es kommt auch drauf an, wo man ist. Zum Beispiel in Norddeutschland und in Westdeutschland hat man mehr Regen. In Berlin habe ich das Gefühl, regnet es weniger als in Münster. Und in Süddeutschland, oder auch zum Beispiel in Köln, ist es auch sonniger als in Hamburg zum Beispiel."),
 (I, "Und was ist dein Traumwetter?"), (P(23), "Am liebsten eigentlich richtig warm, mit Sonne und allem."), (I, "Und was ist die beste Jahreszeit für dich?"), (P(23), "Sommer. Ja, wenn es lange hell ist und man viel draußen sein kann."),
 (I, "Und in Deutschland: Wie ist der Sommer normalerweise?"), (P(24), "Unterschiedlich. Manchmal richtig warm, manchmal nicht. Immer durchwachsen irgendwie. Es kommt drauf an."),
 (P(25), "Im Winter gibt es Schnee und es ist kalt, und im Sommer ist es warm und sonnig."), (I, "Also beides gefällt dir?"), (P(25), "Ja, beides gefällt mir, genau."),
 (H, "Ja, das war's schon mit unserer Episode für heute. Jetzt frage ich euch mal: Fandet ihr die Antworten überraschend?"),
 (Jm, "Ja. Ich kann nicht so leben, aber für alle ist es normal.", unc("ASR: 'ich kann nicht das U leben'")), (H, "Du findest es zu kalt hier."), (Jm, "Super kalt."),
 (H, "Und warst du auch überrascht von den Antworten?"),
 (N, "Nein, nicht so überrascht, weil meine Familie in Europa wohnt, in Österreich. Und für sie ist das Wetter nicht so kalt, und sie sagen immer, auch wenn es schneit, ist es nicht so kalt für sie. Also ja, das habe ich erwartet."),
 (H, "Und du persönlich: Findest du es kalt oder nicht?"), (N, "Für mich ist es sehr kalt. Der Schnee ist sehr schön, aber das ist viel zu kalt für mich."), (Jm, "Für mich sind auch 15 Grad sehr kalt."),
 (H, "Also nein, das geht nicht! Wir in Deutschland freuen uns schon auf 15 Grad."),
 (H, "Und jetzt wollen wir mal von euch wissen, wie das Wetter in eurem Land ist. Benutzt mal die Vokabeln, die ihr heute gehört habt. Schreibt uns in die Kommentare: Wie ist euer Wetter? Was ist für euch warm, was ist für euch kalt? Was ist euer Traumwetter?"),
 (H, "Und wenn ihr Lust habt, zu der Episode heute noch Übungen zu machen, dann werdet unbedingt ein Patron bei Easy German. Dort könnt ihr nämlich Übungen bekommen und auch die Texte zu den Episoden. Danke, dass ihr hier wart! Und viel Spaß noch im Winter!"),
]
for a in [(0, "(0:00–0:25)", "(omitted)", "Unclear studio banter before the greeting is not printed", "medium"),
          (0, "(whole video)", "(edited)", "Caption quality: older episode with weaker ASR; unclear words are flagged, nothing invented.", "medium"),
          (29, "Jamie aus kppstadt", "Jamie aus Kapstadt", "Cape Town", "high"),
          (90, "es ist arschkalt", "es ist arschkalt", "Vulgar intensifier kept and explained", "high"),
          (226, "über 25 bra ich schon", "über 25 Grad brauche ich schon", "ASR", "medium"),
          (269, "kontinental eres Klima", "ein mehr kontinentales Klima", "ASR", "high"),
          (483, "hallo hallo ja ich KNE aus den USA oh cool", "(omitted)", "Outtake after the outro not printed", "high")]:
    c.log(*a)
V = c.vocab
V("verrückt", "Adj.", "crazy", "Verrückt. Verrücktes Wetter.", "Das Wetter im April ist total verrückt.", group="Wetter")
V("empfinden", "Verb", "to feel, to perceive", "was sie als warm und was sie als kalt empfinden", "Ich empfinde 15 Grad als kalt.", group="Gefühle", forms="empfindet – hat empfunden", note="etwas als … empfinden")
V("sonnig", "Adj.", "sunny", "weil es sonnig war", "Morgen wird es sonnig und warm.", group="Wetter", note="die Sonne scheint")
V("Wolke", "Nomen", "cloud", "weil hinter den Wolken die Sonne scheint", "Heute ist keine Wolke am Himmel.", article="die", plural="die Wolken", group="Wetter", note="bewölkt = cloudy")
V("schneien", "Verb", "to snow", "Ich glaube, gestern hat es auch geschneit", "Im Winter schneit es oft in den Alpen.", group="Wetter", forms="es schneit – es hat geschneit", note="der Schnee")
V("angenehm", "Adj.", "pleasant", "Das ist angenehm kalt.", "Heute ist es angenehm warm.", group="Wetter", note="Gegenteil: unangenehm")
V("liegen bleiben", "Verb", "to settle, to stay (on the ground)", "dann würde der Schnee liegen bleiben", "Der Schnee bleibt heute nicht liegen.", group="Wetter", forms="bleibt liegen – ist liegen geblieben")
V("Temperatur", "Nomen", "temperature", "Und was ist für dich eine kalte Temperatur?", "Die Temperatur fällt heute Nacht unter null.", article="die", plural="die Temperaturen", group="Wetter", colloc="Die Temperatur steigt / fällt.")
V("Kälte", "Nomen", "cold(ness)", "Alles unter zehn Grad, das ist Kälte.", "Ich hasse die Kälte im Winter.", article="die", plural="(kein Plural)", group="Wetter", note="die Hitze = heat; die Wärme = warmth")
V("frisch", "Adj.", "fresh, cool, chilly", "Schön kalt, frisch, sonnig.", "Heute Morgen ist es ganz schön frisch.", group="Wetter", note="about weather: a bit cold")
V("beißend", "Adj./Partizip", "biting, bitter (cold)", "so beißend kalt, durchdringend kalt", "Draußen weht ein beißender Wind.", level="extra", group="Wetter")
V("Traumwetter", "Nomen", "perfect weather", "Und was ist dein Traumwetter?", "Am Wochenende hatten wir Traumwetter.", article="das", plural="(kein Plural)", group="Wetter")
V("schwitzen", "Verb", "to sweat", "So, dass ich schwitze.", "Im Sommer schwitze ich viel.", group="Körper", forms="schwitzt – hat geschwitzt")
V("Strand", "Nomen", "beach", "Also am Strand oder hier?", "Wir liegen den ganzen Tag am Strand.", article="der", plural="die Strände", group="Reisen")
V("leicht", "Adj.", "light, easy", "27 Grad, Sonne, leichter Wind", "Es weht ein leichter Wind.", group="Wetter", note="also: easy")
V("unterschiedlich", "Adj.", "different, varying", "Der Sommer in Deutschland ist so unterschiedlich.", "Die Preise sind sehr unterschiedlich.", group="Vergleich")
V("Klima", "Nomen", "climate", "es gibt ein mehr kontinentales Klima", "Das Klima in Spanien ist trocken und heiß.", article="das", plural="die Klimata / Klimas", group="Wetter", note="der Klimawandel = climate change")
V("Regen", "Nomen", "rain", "Sonne, ohne Wind und ohne Regen", "Morgen gibt es viel Regen.", article="der", plural="(kein Plural)", group="Wetter", note="es regnet; regnerisch = rainy")
V("Wind", "Nomen", "wind", "Sonne, ohne Wind und ohne Regen", "Heute ist es sehr windig.", article="der", plural="die Winde", group="Wetter", note="windig = windy")
V("Herbst", "Nomen", "autumn", "Ich mag den Herbst eigentlich am meisten.", "Im Herbst fallen die Blätter.", article="der", plural="die Herbste", group="Jahreszeiten", note="der Frühling, der Sommer, der Winter")
V("Mittelmaß", "Nomen", "the middle, average", "Mittelmaß.", "Sein Deutsch ist Mittelmaß.", article="das", plural="(kein Plural)", level="extra", group="Vergleich", note="often negative: mediocre")
V("im Weg liegen", "Ausdruck", "to be in the way", "Ja, und er liegt im Weg.", "Deine Schuhe liegen im Weg!", level="expression", group="Alltag")
V("es kommt darauf an", "Ausdruck", "it depends", "Aber es kommt auch drauf an, wo man ist.", "Kommst du mit? – Es kommt darauf an, wie das Wetter ist.", level="expression", group="Meinung", note="spoken: drauf")
V("Jahreszeit", "Nomen", "season", "Und was ist die beste Jahreszeit für dich?", "Der Herbst ist meine liebste Jahreszeit.", article="die", plural="die Jahreszeiten", group="Jahreszeiten")
V("hell", "Adj.", "light, bright", "wenn es lange hell ist", "Im Sommer ist es bis 22 Uhr hell.", group="Wetter", note="Gegenteil: dunkel")
V("durchwachsen", "Adj.", "mixed (weather), so-so", "Immer durchwachsen irgendwie.", "Das Wetter war im Urlaub eher durchwachsen.", group="Wetter", note="mix of sun and rain")
V("überrascht", "Adj./Partizip", "surprised", "Und warst du auch überrascht von den Antworten?", "Ich war überrascht, wie kalt es war.", group="Gefühle", note="überraschend = surprising")
V("erwarten", "Verb", "to expect", "Also ja, das habe ich erwartet.", "Ich habe mehr Sonne erwartet.", group="Gefühle", forms="erwartet – hat erwartet", note="die Erwartung")
c.grammar_new("es_wetter", "Das unpersönliche „es“: Wetter und Gefühle", "Impersonal 'es' with weather verbs and sensations",
 "Weather verbs only have the subject es: es regnet, es schneit, es hagelt, es donnert, es blitzt. Also with sein/werden + adjective: es ist kalt, es wird warm, es ist hell. When another element stands in position 1, es moves after the verb: Gestern hat es geschneit. With mir/dir: Mir ist kalt (I feel cold) – here es disappears: Mir ist kalt, NOT *Ich bin kalt*.",
 {"head": ["Struktur", "Beispiel"], "rows": [["es + Wetterverb", "Es schneit. Es hat geregnet."], ["es ist / wird + Adjektiv", "Es ist kalt. Ab null Grad wird es richtig kalt."], ["es gibt + Akk.", "In Berlin gibt es einen langen Sommer."], ["mir / dir ist + Adj.", "Mir ist kalt. Ist dir warm?"], ["Inversion", "Gestern hat es geschneit."]]},
 ["Ich glaube, gestern hat es auch geschneit", "Ich bin froh, dass es endlich schneit.", "Es ist kalt, aber die Sonne scheint."],
 ["Morgen soll es regnen.", "Im Winter wird es früh dunkel.", "Mir ist zu warm – kann ich das Fenster öffnen?"],
 "Ich bin kalt means 'I am a cold person' (unfriendly)! Say: Mir ist kalt. And: es must not be left out in normal word order: Es regnet (not *Regnet*), but: Heute regnet es.",
 [{"q": "Gestern hat ___ geschneit.", "a": "es"}, {"q": "___ ist kalt. (I feel cold)", "a": "Mir"}, {"q": "Im Sommer wird ___ spät dunkel.", "a": "es"}])
c.grammar_lib("konj2", ["Aber es könnte noch ein bisschen kälter sein, dann würde der Schnee liegen bleiben.", "Ich war noch nie in Kanada, aber ich würde sagen: Minus zehn ist für mich kalt."],
 new=["Es könnte wärmer sein.", "Wenn es schneien würde, würden wir Ski fahren.", "Bei 30 Grad würde ich am liebsten im See schwimmen."],
 note="Here the Konjunktiv II expresses a wish about the weather (es könnte kälter sein) and a polite, careful opinion (ich würde sagen …).",
 title_en="Review: Konjunktiv II – Es könnte kälter sein")
c.grammar_lib("vergleich", ["In Berlin habe ich das Gefühl, regnet es weniger als in Münster.", "nicht so warm wie der Sommer", "im Sommer ist es wärmer und im Winter ist es kälter"],
 new=["In Hamburg regnet es mehr als in München.", "Der Herbst ist nicht so warm wie der Sommer.", "Heute ist es genauso kalt wie gestern."],
 note="Equality: (genau)so + adjective + wie; inequality: comparative + als. Weather comparatives: wärmer, kälter (with umlaut), sonniger, mehr / weniger Regen.",
 title_en="Review: wärmer als, nicht so warm wie")
t = c.t
c.write(
 title_de="Wie ist das Wetter?", title_en="Weather and seasons in Germany",
 hook="On a sunny but freezing January day in Berlin, Nicole from Peru and Jamie from Cape Town ask Berliners about the weather: What counts as cold? What is their dream weather? And why is Münster rainier than Berlin?",
 study_time_min=180,
 outcomes=[{"de": "Ich kann das Wetter beschreiben.", "en": "I can describe the weather."},
  {"de": "Ich kann sagen, was ich als warm oder kalt empfinde.", "en": "I can say what I feel is warm or cold."},
  {"de": "Ich kann mein Traumwetter und meine Lieblingsjahreszeit beschreiben.", "en": "I can describe my dream weather and favourite season."},
  {"de": "Ich kann das Wetter in zwei Regionen vergleichen.", "en": "I can compare the weather in two regions."},
  {"de": "Ich kann „es“ und „mir ist kalt“ richtig benutzen.", "en": "I can use impersonal es and 'mir ist kalt' correctly."}],
 toc={"kommunikation": ["über das Wetter sprechen", "Vorlieben ausdrücken", "Regionen vergleichen"], "wortschatz": ["Wetter und Temperatur", "Jahreszeiten", "Gefühle"], "grammatik": ["unpersönliches es: es schneit, mir ist kalt", "Konjunktiv II: Es könnte kälter sein", "Vergleiche: wärmer als, so warm wie"], "aussprache": ["Grad, minus, Celsius – Zahlen und Temperaturen"], "landeskunde": "Klima und Wetter in Deutschland", "film": "The Weather in Germany"},
 meet_episode={"intro": "In an early Easy German episode, the hosts welcome Nicole from Peru and Jamie from Cape Town, who find German winter 'far too cold'. The two then ask people in Berlin how they like today's weather, what a cold temperature is for them, what their dream weather is and how German summers are.",
  "speakers": ["Nicole", "Jamie"], "format": "Older episode; two guests interview people in winter. Some answers are unclear in the captions.",
  "before_watch": ["What is the weather like in your country in January?", "What temperature is 'cold' for you?", "What is your favourite season?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where do the two guests come from?", "options": ["Peru and South Africa", "Spain and Italy", "Canada and the USA"], "answer": 0},
   {"q": "What is the weather like on the day of filming?", "options": ["Cold, sunny, a little snow", "Hot and sunny", "Rainy and warm"], "answer": 0},
   {"q": "What do the guests think about the weather?", "options": ["It is too cold.", "It is perfect.", "It is too hot."], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What would Person 7 like?", "options": ["It could be colder so the snow stays.", "It could be warmer.", "No snow at all."], "answer": 0, "t": t("noch ein bisschen kälter")},
   {"q": "What is Person 14's dream weather?", "options": ["30 degrees in the sun", "20 degrees", "Snow"], "answer": 0, "t": t("30 Grad in der Sonne")},
   {"q": "Why does Person 17 like Berlin's climate?", "options": ["It is continental: warmer summers, colder winters.", "It never rains.", "It is always mild."], "answer": 0, "t": t("kontinentales Klima")},
   {"q": "Which season does Person 21 like best?", "options": ["Autumn", "Spring", "Winter"], "answer": 0, "t": t("Herbst eigentlich am meisten")},
   {"q": "Why is Nicole not surprised?", "options": ["Her family lives in Austria.", "She has lived in Berlin for years.", "She read about it."], "answer": 0, "t": t("in Österreich")}]}},
 vocab_map={"title": "Das Wetter", "groups": [
   {"label": "Wetter", "items": ["sonnig", "die Wolke", "schneien", "der Regen", "der Wind", "frisch", "durchwachsen", "liegen bleiben"]},
   {"label": "Temperatur", "items": ["die Temperatur", "die Kälte", "beißend", "angenehm", "schwitzen", "hell"]},
   {"label": "Jahreszeiten und Klima", "items": ["der Herbst", "die Jahreszeit", "das Klima", "das Traumwetter", "der Strand", "leicht"]},
   {"label": "Meinung", "items": ["verrückt", "empfinden", "unterschiedlich", "das Mittelmaß", "im Weg liegen", "es kommt darauf an", "überrascht", "erwarten"]}]},
 pronunciation={"focus": "Grad, minus, Celsius – Temperaturen sprechen", "explanation": "Germans give temperatures in degrees Celsius: 20 Grad (zwanzig Grad), minus 10 Grad, null Grad. Grad does not take a plural -e. Note: 'Es sind 25 Grad' (plural verb) and 'Es ist ein Grad'. Decimal comma: 2,5 Grad = zwei Komma fünf Grad.",
  "items": [{"de": "minus zehn Grad", "note": "-10 °C"}, {"de": "null Grad", "note": "0 °C – Gefrierpunkt"}, {"de": "siebenundzwanzig Grad", "note": "27 °C"}, {"de": "Es sind 30 Grad im Schatten.", "note": "in the shade"}],
  "task": "Sagen Sie das Wetter in Ihrer Stadt heute: „Heute sind es … Grad, und es …“"},
 real_life=[{"title": "Small Talk an der Bushaltestelle", "context": "Zwei Nachbarn warten auf den Bus. / Two neighbours at the bus stop.", "lines": [
   {"speaker": "Herr Klein", "text": "Kalt heute, oder?"}, {"speaker": "Frau Yilmaz", "text": "Ja, minus fünf Grad! Mir ist richtig kalt."},
   {"speaker": "Herr Klein", "text": "Aber immerhin scheint die Sonne. Und morgen soll es schneien."}, {"speaker": "Frau Yilmaz", "text": "Schön! Wenn der Schnee liegen bleibt, gehe ich mit den Kindern rodeln."}]},
  {"title": "Urlaubsplanung", "context": "Ein Paar plant den Urlaub. / A couple plans a holiday.", "lines": [
   {"speaker": "Ben", "text": "Wohin fahren wir im Februar? Ich brauche Sonne!"}, {"speaker": "Mia", "text": "Auf den Kanaren sind es im Februar etwa 22 Grad. Das ist mein Traumwetter."},
   {"speaker": "Ben", "text": "Perfekt. Wärmer als hier ist es überall."}, {"speaker": "Mia", "text": "Stimmt. Dann buchen wir!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wetterwörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["sonnig", "sunny"], ["die Wolke", "cloud"], ["schneien", "to snow"], ["die Kälte", "cold(ness)"], ["schwitzen", "to sweat"], ["der Herbst", "autumn"], ["durchwachsen", "mixed (weather)"], ["die Jahreszeit", "season"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was sagen die Leute?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was ist für Jamie Winter?", "options": ["17 Grad", "null Grad", "minus 10 Grad"], "answer": 0, "explain": "„Für mich ist Winter 17 Grad oder so.“", "t": t("17 Grad")},
   {"q": "Was ist für Person 11 kalt?", "options": ["alles unter zehn Grad", "alles unter null Grad", "alles unter 20 Grad"], "answer": 0, "explain": "„Alles unter zehn Grad, das ist Kälte.“", "t": t("Alles unter zehn Grad")},
   {"q": "Was ist das Traumwetter von Person 16?", "options": ["27 Grad, Sonne, leichter Wind", "20 Grad und Regen", "Schnee"], "answer": 0, "explain": "„… 27 Grad, Sonne, leichter Wind.“", "t": t("leichter Wind")},
   {"q": "Wo ist es laut Person 17 sonniger als in Hamburg?", "options": ["in Köln", "in Münster", "in Kiel"], "answer": 0, "explain": "„… in Köln, ist es auch sonniger als in Hamburg.“", "t": t("sonniger als in Hamburg")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 5 ist ein Wintermensch.", "answer": False, "explain": "„Ich bin der Sommermensch.“", "t": t("Sommermensch")},
   {"q": "In Münster gibt es manchmal keinen richtigen Sommer.", "answer": True, "explain": "„… gibt es manchmal gar keinen richtigen Sommer.“", "t": t("keinen richtigen Sommer")},
   {"q": "Person 22 mag Schnee sehr.", "answer": False, "explain": "„Nee, zu kalt.“", "t": t("Nee, zu kalt.")},
   {"q": "Person 23 mag den Sommer, weil es lange hell ist.", "answer": True, "explain": "„… wenn es lange hell ist …“", "t": t("lange hell")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "es und mir", "instruction_de": "Ergänzen Sie es oder mir.", "instruction_en": "Fill in es or mir.", "items": [
   {"q": "Gestern hat ___ den ganzen Tag geregnet.", "answers": ["es"], "explain": "Wetterverb: es regnet."},
   {"q": "Kannst du die Heizung anmachen? ___ ist kalt.", "answers": ["Mir"], "explain": "Gefühl: mir ist kalt."},
   {"q": "Im Winter wird ___ früh dunkel.", "answers": ["es"], "explain": "es wird dunkel."},
   {"q": "Ich bin froh, dass ___ endlich schneit.", "answers": ["es"], "explain": "es schneit."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II", "instruction_de": "Ergänzen Sie könnte oder würde.", "instruction_en": "Fill in könnte or würde.", "items": [
   {"q": "Es ___ noch ein bisschen kälter sein.", "answers": ["könnte"], "explain": "Wunsch: es könnte."},
   {"q": "Dann ___ der Schnee liegen bleiben.", "answers": ["würde"], "explain": "würde + Infinitiv."},
   {"q": "Ich ___ sagen: Minus zehn ist kalt.", "answers": ["würde"], "explain": "höfliche Meinung."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Vergleiche", "instruction_de": "Ergänzen Sie als oder wie.", "instruction_en": "Fill in als or wie.", "items": [
   {"q": "In Berlin regnet es weniger ___ in Münster.", "answers": ["als"], "explain": "Komparativ + als."},
   {"q": "Der Herbst ist nicht so warm ___ der Sommer.", "answers": ["wie"], "explain": "so … wie."},
   {"q": "Im Dezember kann es genauso aussehen ___ im Juni.", "answers": ["wie"], "explain": "genauso … wie."},
   {"q": "Im Sommer ist es wärmer ___ im Winter.", "answers": ["als"], "explain": "Komparativ + als."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["geschneit.", "Gestern", "es", "hat"], "answer": "Gestern hat es geschneit.", "alt": ["Es hat gestern geschneit."]},
   {"words": ["kalt.", "Mir", "richtig", "ist"], "answer": "Mir ist richtig kalt.", "alt": []},
   {"words": ["darauf an,", "Es kommt", "wo", "man ist."], "answer": "Es kommt darauf an, wo man ist.", "alt": []},
   {"words": ["sind", "Mein Traumwetter", "20 Grad", "und Sonne."], "answer": "Mein Traumwetter sind 20 Grad und Sonne.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was passt?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Das Wetter ist durchwachsen.“", "options": ["mal Sonne, mal Regen", "immer Sonne", "sehr kalt"], "answer": 0, "explain": "durchwachsen = gemischt.", "t": t("durchwachsen")},
   {"q": "„Das ist angenehm kalt.“", "options": ["kalt, aber schön", "zu kalt", "warm"], "answer": 0, "explain": "angenehm = pleasant.", "t": t("angenehm kalt")},
   {"q": "„Er liegt im Weg.“ (der Schnee)", "options": ["Er stört.", "Er schmilzt.", "Er ist schön."], "answer": 0, "explain": "im Weg liegen = stören.", "t": t("liegt im Weg")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Das Wetter in meinem Land", "instruction_de": "Schreiben Sie 80–100 Wörter: Wie ist das Wetter in Ihrem Land im Sommer und im Winter? Was ist für Sie warm und kalt? Was ist Ihr Traumwetter? Vergleichen Sie mit Deutschland.", "instruction_en": "Write 80–100 words about the weather in your country.",
   "items": [{"q": "Sommer – Winter – warm/kalt – Traumwetter – Vergleich"}],
   "model": "In meiner Heimat, in Kairo, ist es im Sommer sehr heiß: Oft sind es über 35 Grad, und es regnet fast nie. Im Winter ist es angenehm, ungefähr 20 Grad am Tag. Für mich sind 15 Grad schon kalt, deshalb ist mir in Deutschland im Winter immer kalt. Hier wird es im Dezember schon um vier Uhr dunkel, und das Wetter ist oft durchwachsen. Mein Traumwetter sind 25 Grad, Sonne und ein leichter Wind. Am liebsten mag ich den Frühling, weil es nicht so heiß wie im Sommer und nicht so kalt wie im Winter ist."}],
 speaking_mission={"goal": "Machen Sie eine kleine Wetterumfrage. / Do a small weather survey.",
  "prep": ["Fragen Sie drei Personen: Was ist für dich kalt? Was ist dein Traumwetter? Welche Jahreszeit magst du am liebsten?", "Notieren Sie die Antworten.", "Berichten Sie: Wer mag es warm, wer kalt?"],
  "starters": ["Wie findest du das Wetter heute?", "Was ist für dich eine kalte Temperatur?", "Was ist dein Traumwetter?", "Welche Jahreszeit magst du am liebsten?", "Mir ist …"],
  "checklist": ["I used es + weather verbs.", "I said mir ist kalt / warm correctly.", "I compared with als or wie.", "I gave temperatures in Grad."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich fühle Kälte: ___ ist kalt.", "a": "Mir"}, {"q": "Perfekt von „es schneit“?", "a": "es hat geschneit"}, {"q": "Die vier Jahreszeiten?", "a": "Frühling, Sommer, Herbst, Winter"},
   {"q": "Was bedeutet „durchwachsen“?", "a": "gemischt, mal gut, mal schlecht"}, {"q": "Komparativ von „kalt“?", "a": "kälter"}, {"q": "Gegenteil von „hell“?", "a": "dunkel"}, {"q": "„Es kommt darauf an“ bedeutet …", "a": "it depends"}],
  "can_do": ["I can describe the weather and temperatures.", "I can say what I feel is warm or cold.", "I can describe my dream weather and favourite season.", "I can compare the weather of two places."]},
 sprachmemo={"prompts": ["Wie ist das Wetter heute bei Ihnen?", "Was ist für Sie kalt, was ist warm?", "Was ist Ihr Traumwetter und Ihre Lieblingsjahreszeit?", "Wie unterscheidet sich das Wetter in Ihrem Land vom Wetter in Deutschland?"]},
 culture_note={"title": "Klima und Wetter in Deutschland", "text": "Germany has a temperate climate: the north-west, near the sea, is milder and rainier (maritime climate), while the east and south-east have warmer summers and colder winters (more continental climate). Average temperatures are around 0 °C in January and 18–20 °C in July, but heatwaves of 35 °C and more have become more frequent with climate change. The weather is a classic small-talk topic, and Germans have many sayings about it, for example: 'Es gibt kein schlechtes Wetter, nur schlechte Kleidung' (There is no bad weather, only bad clothing) and 'April, April, der macht, was er will' for the changeable spring weather."})
