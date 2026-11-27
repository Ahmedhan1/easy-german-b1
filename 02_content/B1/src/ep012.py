"""ep012 – What Is Your Biggest Wish? | Easy German 439"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(12, "UHJ3_4mWock", "What Is Your Biggest Wish? | Easy German 439", 723, ads=[(0, 30, "Teaser (Ausschnitte aus späteren Antworten)"), (310, 412, "jetzt ist es zeit für eine kleine pause … nord vpn … gratismonat")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.log(0, "(caption quality)", "(note)", "Older episode with low-quality automatic captions (no capitalisation, many garbled passages). Unrecoverable passages are left out and logged; uncertain readings are flagged.", "medium")
c.U = [
 (H, "Janusch, was ist eigentlich dein größter Wunsch?", unc("ASR: 'ich habe größere besonders janisch' – start unclear")),
 (J, "Mein größter Wunsch, unter vielen anderen natürlich, wäre, eine Episode zu produzieren für euch, die so lustig wäre, dass ihr alle auf dem Boden vor Lachen liegen würdet.", unc("ASR: 'dass er alle auf dem boden vor lachen den würde was das war im talar'")),
 (H, "Probieren wir's mal heute! Wir fragen jetzt auf der Straße: Was ist dein größter Wunsch? Los geht's!"),
 (I, "Was wäre dein größter Wunsch?"), (P(1), "Ich glaube, ich würde mir wünschen, in der Zeit zu reisen."),
 (P(2), "Ich glaube, eine heruntergekommene Burg in Schottland zu kaufen und die komplett zu renovieren."),
 (I, "Was wäre dein größter Wunsch? Ich bin ein goldener Fisch, und ich geb dir einen Wunsch frei."),
 (P(3), "Das ist mein großer Wunsch: dass wir gesund bleiben und keinen Krieg mehr erleben müssen. Weltfrieden, das wäre mein größter Wunsch.", unc("ASR: 'das ist morgen sommer ist ja mein großer wunsch'")),
 (P(4), "Ich würde gerne, dass die Leute mehr auf Tierrechte achten."),
 (P(5), "Tja, finanzielle Unabhängigkeit. Das ist einfach so, für den Rest des Lebens."),
 (P(6), "Eine Wohnung mit Dachterrasse.", unc("ASR before: 'das wird sich nicht cool aber'")), (I, "Toll!"),
 (P(7), "Ja, ich glaube, ein Haus im Wald."), (P(8), "Eine Stadt ohne Autos."),
 (I, "Ja, und wollt ihr uns euren größten Wunsch verraten?", unc("ASR: 'ja das wird ja komm ja unser größter wunsch folgen verraten ja das war jetzt weitergehen yahoo sei für dich' – largely unintelligible")),
 (P(9), "Gesund. Wenn man alt ist, ist es der Wunsch, den man hat: weiterhin gesund bleiben."),
 (P(9), "Nur die Einfallslosen. Die anderen wünschen sich lieber Millionen, damit sie auch mal zu den Reichen gehören.", unc("ASR: 'januar nur die einfallslosen die anderen wünschen sich lieber notieren damit sie auch mal zu den reichen hören' – 'Millionen' and 'gehören' reconstructed")),
 (I, "Was wäre Ihr größter Wunsch?"), (P(10), "Mein größter Wunsch? Moment. Jetzt steht die Elfe vor mir, und ich habe einen Wunsch frei, im Moment …"),
 (P(10), "Ich würde vielleicht ein Jahr irgendwo sitzen am Strand und von dort aus arbeiten, müsste mir um nichts Gedanken machen, die Sonne scheint, es sind 30 Grad im Schatten, und zehn Meter bis zum Meer.", unc("ASR: 'lieber liege laut sehr gerne ich darf ein jahr … und herben tag cm bis zum meer' – partly reconstructed")),
 (P(11), "Mein größter Wunsch ist tatsächlich Gesundheit, und dass alles sehr gut weitergeht.", unc("ASR afterwards: 'und eine leine auch hier sind halt das waren gesund bleibt wollen wir den coupon überzeugt' – unintelligible")),
 (I, "Was wäre dein größter Wunsch?"), (P(12), "Mein größter Wunsch wäre die Gesundheit meiner Familie, oder einfach generell Gesundheit für die ganze Welt, am besten für alle Zivilisationen, auch draußen. Keine Krankheiten."),
 (P(13), "Mein Wunsch: mich frei zu fühlen, im Allgemeinen, mich frei zu fühlen."), (I, "Was bedeutet das?"),
 (P(13), "Das ist doch ein ganzes philosophisches Problem. Da müsste ich sehr weit ausholen. Aber ich sag mal so: Jeder Mensch hat so seine Schwierigkeiten im Leben, und man muss damit einen Umgang finden."),
 (P(13), "Und ich arbeite sehr stark daran, dass es irgendwann so gut ist, dass ich mich sehr selbstbewusst im Leben bewegen kann."),
 (P(14), "Sag einfach: viel Geld!"), (P(15), "Ich müsste jetzt eigentlich genau dasselbe sagen: Gesundheit für alle, Weltfrieden."), (P(14), "Gesundheit alleine tut's nicht, du musst noch Geld haben."), (P(15), "Also, hast du recht."),
 (P(16), "Dann hoffe ich, dass ich den Job meiner Träume finde und glücklich werde."),
 (P(17), "Ich glaube, dass der Klimawandel nicht so schnell vonstattengeht, also dass wir einfach noch lange auf der Erde leben können."),
 (I, "Das ist toll, weil dein Wunsch bezieht sich jetzt nicht nur auf dich, sondern auch auf die zukünftigen Generationen.", unc("ASR: 'bezieht sich jetzt nicht nur optisch sondern auch die zukünftige generation'")),
 (I, "Was wäre dein größter Wunsch?"),
 (P(18), "Im Moment wäre mein größter Wunsch, nach Hawaii zu fliegen. Leider kann ich mir das nicht leisten, weil es sehr teuer ist, nach Hawaii zu fliegen.", unc("ASR: 'nach arbeit zu fliegen' – second 'Hawaii' reconstructed")),
 (P(19), "Mein größter Wunsch wäre die Erlösung von allem Weltlichen, von allen Anhaftungen: mein Körper, meine Sorgen. Freiheit, das wäre mein größter Wunsch.", unc("ASR: 'meinen körper meine sorgen nokia freiheiten'")),
 (I, "Was wäre dein größter Wunsch?"), (P(20), "Ausschlafen.", unc("ASR afterwards: 'oder einfach gar keine 1' – unclear")),
 (P(21), "Dass der Sommer wiederkommt, dass die Pandemie vorbei ist."),
 (P(22), "Ja, mein größter Wunsch wäre, wenn wir endlich über diese Pandemie hinwegkommen würden."),
 (P(23), "Mein größter: Liebe für alle."), (P(24), "Ja, bin ich auch dafür. Frieden auf der Welt."), (P(25), "Würde ich auch mitgehen."),
 (P(26), "Was ich wirklich toll fände, wäre, heilen zu können."), (I, "Was bedeutet das? Andere Menschen gesund zu machen?"),
 (I, "Würden Sie die Menschen heilen mit Gesprächen oder Handauflegen oder bunten Steinen?"),
 (P(26), "Ganz spontane Idee. Ich habe keinen gesundheitlichen Beruf, ich habe nichts mit Steinen zu tun. Es war einfach etwas, was mir spontan einfiel."),
 (P(27), "Mein größter Wunsch wäre, dass ich bei meiner nächsten Arbeit, die jetzt in zwei Wochen anfängt, glücklich werde und mir die noch lange, lange vorstellen kann, und einfach einen schönen Job habe."),
 (P(27), "Und dementsprechend sich auch mein Leben ändert und ich glücklich bin, im Arbeitsleben und im privaten Leben.", unc("ASR: 'ist arbeit so gleich beide ins arbeitsleben und private leben dadurch bekomme'")),
 (P(28), "Mein größter Wunsch: irgendwo Warmes zu leben, wo die Sonne immer scheint."),
 (P(29), "Liebe, vor allem."), (I, "Ich habe dich nicht verstanden."), (P(29), "Liebe, vor allem. Liebe für alle. Dass jeder Mensch Liebe erfahren kann.", unc("ASR: 'und der von allen meine deine liebe für alle ist das jeden mann liebe erfahren kann jede tür'")),
 (I, "Und was werden Sie als Erstes machen, wenn die Pandemie offiziell vorbei ist?"),
 (P(30), "Dann mache ich auf jeden Fall eine große Feier zu meinem 50. Geburtstag dieses Jahr, mit allen Freunden, mit viel Musik, mit Tanzen, Lachen, Anfassen, Trinken."),
 (I, "Ja, dann können Sie schon anfangen, Lieder zu singen oder so.", unc("ASR afterwards (593–620): song and unintelligible fragments – not printed")),
 (P(31), "Ich würde gerne in der Zeit reisen. Oder andersrum: Ich würde gerne ein Buch schreiben, Fantasy, Science-Fiction.", unc("ASR: 'sonst an der fantasie science fiction'")),
 (P(31), "Und es würde so anfangen, dass die Wissenschaftler ein Teilchen finden, ein ganz kleines Teilchen, und dieses Teilchen bewegt sich immer nach innen."),
 (P(31), "Und dieses Teilchen bildet auch unsere Bilder, die wir sehen. Das heißt, Leute können dieses Teilchen nachholen, und Leute können Bilder sehen von der Vergangenheit. Aber wir können nichts mehr verändern, aber wir können es sehen, erfahren.", unc("ASR: 'bildet auch unseres bilder uns etwas wir sehen … nachholen' – learner speech, partly reconstructed")),
 (H, "Jetzt wollen wir unbedingt von euch wissen, was euer größter Wunsch ist. Schreibt uns das noch mal in die Kommentare, und übt gerne weiter Deutsch mit uns!"),
 (H, "Wir haben nämlich auch zu diesem Video wieder interaktive Übungen für euch vorbereitet. Und wenn ihr euch als Mitglied von Easy German anmeldet, unterstützt ihr unsere Arbeit und könnt gleichzeitig etwas für euer Deutsch tun und mit diesem Video noch weiter üben. Danke fürs Zuschauen!"),
 (H, "Danke, dass du wieder im Winter hier draußen auf der Straße die besten Antworten geholt hast!"), (J, "Ja, ich bedanke mich bei all den Menschen, die mitgemacht haben, und bis bald!"),
]
for a in [(81, "heruntergekommene burg in schottland", "heruntergekommene Burg in Schottland", "Capitalisation", "high"), (89, "ich bin eine goldene ein goldener fisch", "Ich bin ein goldener Fisch", "Self-correction; allusion to the fairy tale of the golden fish", "high"),
          (178, "jetzt steht die elfe vor mir", "Jetzt steht die Elfe vor mir", "Kept (fairy / genie granting a wish)", "medium"), (290, "nicht so schnell vonstatten geht", "nicht so schnell vonstattengeht", "Spelling", "high"),
          (437, "die erlösung von allem weltlichen von aller anhaftungen", "die Erlösung von allem Weltlichen, von allen Anhaftungen", "Buddhist vocabulary; dative plural", "medium"), (463, "dort ist der sommer wieder kommt dass die pandemie vorbei sie", "Dass der Sommer wiederkommt, dass die Pandemie vorbei ist.", "ASR", "medium"),
          (488, "wäre heilen zu können", "wäre, heilen zu können", "Punctuation", "high"), (503, "menschen eilen mit gesprächen oder handauflegen oder bunte steine", "die Menschen heilen mit Gesprächen oder Handauflegen oder bunten Steinen", "ASR", "medium"),
          (578, "zum einen fünfzigsten geburtstag", "zu meinem 50. Geburtstag", "ASR", "medium")]:
    c.log(*a)
V = c.vocab
V("Wunsch", "Nomen", "wish", "Was wäre dein größter Wunsch?", "Hast du einen Wunsch zum Geburtstag?", article="der", plural="die Wünsche", group="Wünsche", colloc="einen Wunsch frei haben; jdm. einen Wunsch erfüllen")
V("sich etwas wünschen", "Verb, refl. (+ Dat.)", "to wish for sth.", "ich würde mir wünschen, in der Zeit zu reisen", "Ich wünsche mir ein ruhiges Wochenende.", group="Wünsche", forms="wünscht sich – hat sich gewünscht", note="Recycled from chapter 3")
V("heruntergekommen", "Adj.", "run-down, dilapidated", "eine heruntergekommene Burg in Schottland zu kaufen", "Das Haus war total heruntergekommen.", level="extra", group="Wohnen")
V("renovieren", "Verb", "to renovate", "und die komplett zu renovieren", "Wir renovieren gerade unsere Küche.", group="Wohnen", forms="renoviert – hat renoviert")
V("einen Wunsch frei haben", "Ausdruck", "to be granted a wish", "und ich habe einen Wunsch frei", "Du hast drei Wünsche frei!", level="expression", group="Wünsche")
V("Weltfrieden", "Nomen", "world peace", "Weltfrieden, das wäre mein größter Wunsch.", "Viele wünschen sich Weltfrieden.", article="der", plural="–", group="Gesellschaft")
V("achten auf", "Verb", "to pay attention to", "dass die Leute mehr auf Tierrechte achten", "Achte auf den Verkehr!", group="Gesellschaft", forms="achtet – hat geachtet")
V("Unabhängigkeit", "Nomen", "independence", "Tja, finanzielle Unabhängigkeit.", "Finanzielle Unabhängigkeit ist mein Ziel.", article="die", plural="–", group="Wünsche", note="Recycled from chapters 2 and 4")
V("Dachterrasse", "Nomen", "roof terrace", "Eine Wohnung mit Dachterrasse.", "Im Sommer frühstücken wir auf der Dachterrasse.", article="die", plural="die Dachterrassen", group="Wohnen")
V("einfallslos", "Adj.", "unimaginative", "Nur die Einfallslosen.", "Das Geschenk war ziemlich einfallslos.", level="extra", group="Persönlichkeit", note="der Einfall = idea")
V("im Schatten", "Ausdruck", "in the shade", "es sind 30 Grad im Schatten", "Setzen wir uns lieber in den Schatten.", level="expression", group="Wetter")
V("Gesundheit", "Nomen", "health", "Mein größter Wunsch ist tatsächlich Gesundheit", "Gesundheit ist das Wichtigste.", article="die", plural="–", group="Wünsche", note="Gesundheit! = Bless you! (after sneezing)")
V("Krankheit", "Nomen", "illness, disease", "Keine Krankheiten.", "Er hat eine seltene Krankheit.", article="die", plural="die Krankheiten", group="Gesundheit")
V("ausholen", "Verb, trennbar", "(fig.) to go far back / into detail", "Da müsste ich sehr weit ausholen.", "Um das zu erklären, muss ich etwas weiter ausholen.", level="extra", group="Kommunikation", forms="holt aus – hat ausgeholt")
V("Umgang", "Nomen", "way of dealing (with)", "man muss damit einen Umgang finden", "Der Umgang mit Stress ist nicht leicht.", article="der", plural="–", group="Umgang", colloc="der Umgang mit + Dat.", note="Recycled from chapter 8 (umgehen mit)")
V("Klimawandel", "Nomen", "climate change", "dass der Klimawandel nicht so schnell vonstattengeht", "Der Klimawandel ist ein globales Problem.", article="der", plural="–", group="Gesellschaft")
V("vonstattengehen", "Verb, trennbar", "to take place, to proceed", "dass der Klimawandel nicht so schnell vonstattengeht", "Die Bauarbeiten gehen schnell vonstatten.", level="recognition", group="Gesellschaft", forms="geht vonstatten – ist vonstattengegangen")
V("sich beziehen auf", "Verb, refl.", "to refer to, to relate to", "weil dein Wunsch bezieht sich jetzt nicht nur auf dich", "Meine Frage bezieht sich auf Ihre E-Mail.", group="Kommunikation", forms="bezieht sich – hat sich bezogen")
V("sich etwas leisten können", "Ausdruck", "to be able to afford sth.", "Leider kann ich mir das nicht leisten", "Ein neues Auto kann ich mir nicht leisten.", level="expression", group="Geld")
V("Freiheit", "Nomen", "freedom", "Freiheit, das wäre mein größter Wunsch.", "Für mich bedeutet Reisen Freiheit.", article="die", plural="die Freiheiten", group="Wünsche")
V("ausschlafen", "Verb, trennbar", "to sleep in, to have a lie-in", "Ausschlafen.", "Am Sonntag schlafe ich immer aus.", group="Alltag", forms="schläft aus – hat ausgeschlafen")
V("hinwegkommen über", "Verb, trennbar", "to get over", "wenn wir endlich über diese Pandemie hinwegkommen würden", "Sie ist über die Trennung hinweggekommen.", group="Umgang", forms="kommt hinweg – ist hinweggekommen")
V("heilen", "Verb", "to heal, to cure", "Was ich wirklich toll fände, wäre, heilen zu können.", "Die Wunde ist gut geheilt.", group="Gesundheit", forms="heilt – hat/ist geheilt")
V("einfallen", "Verb, trennbar (+ Dat.)", "to occur to sb., to come to mind", "Es war einfach etwas, was mir spontan einfiel.", "Mir fällt sein Name nicht ein.", group="Kommunikation", forms="fällt ein – ist eingefallen")
V("sich vorstellen können", "Ausdruck", "to be able to imagine", "und mir die noch lange, lange vorstellen kann", "Ich kann mir vorstellen, in Wien zu leben.", level="expression", group="Wünsche", note="Dative pronoun: Ich kann MIR das vorstellen.")
V("Feier", "Nomen", "celebration, party", "Dann mache ich auf jeden Fall eine große Feier", "Zu meiner Feier lade ich 30 Leute ein.", article="die", plural="die Feiern", group="Freizeit", note="feiern = to celebrate")
V("Teilchen", "Nomen", "particle", "dass die Wissenschaftler ein Teilchen finden", "Atome bestehen aus kleineren Teilchen.", article="das", plural="die Teilchen", level="extra", group="Wissenschaft")
V("Vergangenheit", "Nomen", "past", "Leute können Bilder sehen von der Vergangenheit", "In der Vergangenheit war vieles anders.", article="die", plural="–", group="Zeit", note="die Gegenwart = present; die Zukunft = future")
c.grammar_new("wenn_konj2", "Irreale Bedingungen: wenn … würde / wäre / hätte", "Unreal conditions: wenn + Konjunktiv II",
 "To talk about an imagined (unreal) situation and its consequence, both parts use the Konjunktiv II: Wenn ich Zeit hätte, würde ich reisen. In the wenn-clause the verb goes to the end. If the wenn-clause comes first, the main clause starts with the verb. Typical wish structures: Mein größter Wunsch wäre, wenn …; Was würden Sie machen, wenn …?",
 {"head": ["wenn-Satz (Bedingung)", "Hauptsatz (Folge)"], "rows": [["Wenn ich viel Geld hätte,", "würde ich eine Burg kaufen."], ["Wenn die Pandemie vorbei wäre,", "würde ich eine große Feier machen."], ["Wenn ich heilen könnte,", "würde ich allen helfen."], ["(Ich würde reisen,)", "wenn ich Zeit hätte."]]},
 ["mein größter Wunsch wäre, wenn wir endlich über diese Pandemie hinwegkommen würden", "Mein größter Wunsch, unter vielen anderen natürlich, wäre, eine Episode zu produzieren", "Was ich wirklich toll fände, wäre, heilen zu können."],
 ["Wenn ich einen Wunsch frei hätte, würde ich die Zeit anhalten.", "Wenn es keine Autos gäbe, wäre die Stadt viel ruhiger.", "Was würdest du machen, wenn du im Lotto gewinnen würdest?"],
 "Don't mix tenses: Wenn ich Zeit hätte, würde ich kommen (not: *Wenn ich Zeit habe, würde ich kommen*). Avoid würde twice with sein/haben: wenn ich reich wäre (not: *sein würde*).",
 [{"q": "Wenn ich Zeit ___, würde ich nach Hawaii fliegen. (haben)", "a": "hätte"}, {"q": "Wenn es nicht so teuer ___, würde ich es kaufen. (sein)", "a": "wäre"}, {"q": "Was ___ du machen, wenn du reich wärst?", "a": "würdest"}])
c.grammar_lib("inf_zu", ["Ich glaube, ich würde mir wünschen, in der Zeit zu reisen.", "Im Moment wäre mein größter Wunsch, nach Hawaii zu fliegen.", "Mein Wunsch: mich frei zu fühlen"],
 new=["Mein größter Wunsch wäre, eine Weltreise zu machen.", "Ich wünsche mir, mehr Zeit mit meiner Familie zu verbringen.", "Sein Traum ist, ein Buch zu schreiben."],
 note="Contrast in this chapter: Mein Wunsch ist, … zu + Infinitiv (same person) vs. Mein Wunsch ist, dass … (other people or the world: dass wir gesund bleiben; dass die Leute mehr auf Tierrechte achten).", title_en="Wishes: Mein Wunsch ist, … zu … / dass …")
c.grammar_new("superlativ", "Superlativ vor dem Nomen: mein größter Wunsch", "Superlatives before nouns: der größte Wunsch, mein größter Wunsch",
 "The superlative before a noun has the form -(e)st- + adjective ending: der größte Wunsch, die schönste Zeit, das beste Video. After mein/dein/kein (no ending on the article in the nominative masculine/neuter) the adjective shows the gender: mein größter Wunsch, mein liebstes Buch. On its own after sein, use am …-sten: Dieser Wunsch ist am größten.",
 {"head": ["Artikel", "maskulin (der Wunsch)", "feminin (die Zeit)", "neutral (das Video)"], "rows": [["der/die/das", "der größte Wunsch", "die schönste Zeit", "das beste Video"], ["mein/meine/mein", "mein größter Wunsch", "meine schönste Zeit", "mein bestes Video"], ["prädikativ", "am größten", "am schönsten", "am besten"]]},
 ["Was wäre dein größter Wunsch?", "Weltfrieden, das wäre mein größter Wunsch.", "Mein größter Wunsch wäre die Gesundheit meiner Familie"],
 ["Das war der schönste Tag meines Lebens.", "Mein bester Freund wohnt in Graz.", "Welches Geschenk hat dir am besten gefallen?"],
 "Irregular forms: gut → der/die/das beste, am besten; viel → am meisten; gern → am liebsten. And groß → größte (no -e- before -st).",
 [{"q": "Was ist dein ___ Wunsch? (groß, Superlativ)", "a": "größter"}, {"q": "Das ist das ___ Restaurant der Stadt. (gut)", "a": "beste"}, {"q": "Am ___ trinke ich Tee. (gern)", "a": "liebsten"}])
t = c.t
c.write(
 title_de="Mein größter Wunsch", title_en="Wishes and dreams in difficult times",
 hook="Travelling in time, renovating a castle in Scotland, a flat with a roof terrace, a city without cars – or simply health and peace. Filmed in a winter during the pandemic, this episode asks Berliners about their biggest wish and what they will do first when everything is back to normal.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über meine Wünsche sprechen.", "en": "I can talk about my wishes."},
  {"de": "Ich kann irreale Bedingungen mit wenn + Konjunktiv II ausdrücken.", "en": "I can express unreal conditions with wenn + Konjunktiv II."},
  {"de": "Ich kann Wünsche mit zu + Infinitiv oder mit dass formulieren.", "en": "I can express wishes with zu + infinitive or dass."},
  {"de": "Ich kann den Superlativ vor Nomen verwenden.", "en": "I can use the superlative before nouns."},
  {"de": "Ich kann über persönliche und globale Wünsche diskutieren.", "en": "I can discuss personal and global wishes."}],
 toc={"kommunikation": ["Wünsche äußern", "Bedingungen vorstellen", "Prioritäten nennen"], "wortschatz": ["Wünsche", "Gesundheit", "Gesellschaft"], "grammatik": ["wenn + Konjunktiv II", "Wunsch: zu + Inf. / dass", "Superlativ: mein größter Wunsch"], "aussprache": ["ü und ö: Wünsche, größte"], "landeskunde": "Wünsche im Märchen: der goldene Fisch", "film": "What Is Your Biggest Wish?"},
 meet_episode={"intro": "Janusch's biggest wish is to make an episode so funny that everybody falls on the floor laughing. Then Easy German asks people in Berlin – in winter, during the pandemic – what their biggest wish would be. Some want money or a house in the forest, many wish for health, peace or an end to the pandemic, and one learner tells the beginning of a science-fiction story.",
  "speakers": ["Janusch"], "format": "Street interviews in winter; older episode with low-quality automatic captions (flagged passages).",
  "before_watch": ["What is your biggest wish? Write it in one sentence.", "Are your wishes more personal (house, travel) or global (peace, health)?", "In which fairy tales can people make wishes?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the question in the video?", "options": ["What is your biggest wish?", "What did you do last weekend?", "What is your job?"], "answer": 0},
   {"q": "Which wish is mentioned most often?", "options": ["Health and peace", "A new car", "More holidays"], "answer": 0},
   {"q": "When was the video filmed?", "options": ["In winter during the pandemic", "In summer at the beach", "At Christmas markets"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What would Person 2 like to buy?", "options": ["A run-down castle in Scotland", "A house in the forest", "A boat"], "answer": 0, "t": t("heruntergekommene Burg in Schottland")},
   {"q": "Why can't Person 18 fly to Hawaii?", "options": ["It is too expensive.", "She is afraid of flying.", "She has no time."], "answer": 0, "t": t("Leider kann ich mir das nicht leisten")},
   {"q": "What would Person 26 like to be able to do?", "options": ["Heal people", "Fly", "Speak all languages"], "answer": 0, "t": t("heilen zu können")},
   {"q": "What will Person 30 do when the pandemic is over?", "options": ["Have a big party for her 50th birthday", "Travel to Hawaii", "Go back to work"], "answer": 0, "t": t("50. Geburtstag")},
   {"q": "What is the book idea of Person 31 about?", "options": ["A particle that lets people see the past", "A trip to the moon", "A love story"], "answer": 0, "t": t("ein ganz kleines Teilchen")}]}},
 vocab_map={"title": "Wünsche", "groups": [
   {"label": "Wünsche", "items": ["der Wunsch", "einen Wunsch frei haben", "sich etwas wünschen", "sich etwas leisten können", "sich vorstellen können", "die Freiheit"]},
   {"label": "Wohnen", "items": ["heruntergekommen", "renovieren", "die Dachterrasse", "im Schatten"]},
   {"label": "Gesundheit", "items": ["die Gesundheit", "die Krankheit", "heilen", "hinwegkommen über"]},
   {"label": "Welt und Gesellschaft", "items": ["der Weltfrieden", "der Klimawandel", "achten auf", "die Vergangenheit"]}]},
 pronunciation={"focus": "ü und ö: Wünsche, größte", "explanation": "Wunsch – Wünsche and groß – größer – am größten show the umlauts ü and ö. ü = i with rounded lips; ö = e with rounded lips. Keep the lips rounded through the whole vowel.",
  "items": [{"de": "der Wunsch – die Wünsche", "note": "u → ü"}, {"de": "groß – größer – am größten", "note": "o → ö"}, {"de": "wünschen", "note": "short ü"}, {"de": "Gesundheit", "note": "no umlaut: u"}],
  "task": "Sprechen Sie: „Mein größter Wunsch wäre … – Ich wünsche mir …“ / Say the sentences with clear ö and ü."},
 real_life=[{"title": "Drei Wünsche", "context": "Zwei Freunde spielen ein Spiel. / Two friends play a game.", "lines": [
   {"speaker": "Mehmet", "text": "Stell dir vor, du hättest drei Wünsche frei. Was würdest du dir wünschen?"}, {"speaker": "Clara", "text": "Erstens würde ich mir wünschen, dass meine Familie gesund bleibt."},
   {"speaker": "Mehmet", "text": "Das ist der wichtigste Wunsch, finde ich. Und zweitens?"}, {"speaker": "Clara", "text": "Wenn ich genug Geld hätte, würde ich ein kleines Haus am Meer kaufen."},
   {"speaker": "Mehmet", "text": "Und der dritte?"}, {"speaker": "Clara", "text": "Mein größter Traum ist es, einmal in der Zeit zu reisen. Ins alte Rom!"}]},
  {"title": "Nach der Krise", "context": "Zwei Nachbarinnen im Treppenhaus. / Two neighbours on the stairs.", "lines": [
   {"speaker": "Frau Arslan", "text": "Was werden Sie als Erstes machen, wenn alles wieder normal ist?"}, {"speaker": "Frau Weber", "text": "Ich werde meine Enkel besuchen. Die habe ich so lange nicht gesehen."},
   {"speaker": "Frau Arslan", "text": "Das kann ich mir vorstellen. Ich würde am liebsten sofort eine große Feier machen."}, {"speaker": "Frau Weber", "text": "Dann laden Sie mich bitte ein!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Wunsch", "wish"], ["renovieren", "to renovate"], ["heilen", "to heal"], ["ausschlafen", "to sleep in"], ["der Klimawandel", "climate change"], ["die Dachterrasse", "roof terrace"], ["die Vergangenheit", "past"], ["einfallslos", "unimaginative"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer wünscht sich was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was wünscht sich Person 1?", "options": ["In der Zeit zu reisen", "Ein Haus im Wald", "Weltfrieden"], "answer": 0, "explain": "„… in der Zeit zu reisen.“", "t": t("ich würde mir wünschen, in der Zeit zu reisen")},
   {"q": "Worauf sollen die Leute laut Person 4 mehr achten?", "options": ["Auf Tierrechte", "Auf ihre Gesundheit", "Auf das Geld"], "answer": 0, "explain": "„… dass die Leute mehr auf Tierrechte achten.“", "t": t("Tierrechte")},
   {"q": "Was sagt Person 14 über Gesundheit?", "options": ["Gesundheit allein reicht nicht, man braucht auch Geld.", "Gesundheit ist unwichtig.", "Geld macht krank."], "answer": 0, "explain": "„Gesundheit alleine tut's nicht, du musst noch Geld haben.“", "t": t("Gesundheit alleine tut's nicht")},
   {"q": "Wann beginnt die neue Arbeit von Person 27?", "options": ["In zwei Wochen", "Morgen", "Im Sommer"], "answer": 0, "explain": "„… die jetzt in zwei Wochen anfängt …“", "t": t("in zwei Wochen anfängt")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Janusch wünscht sich eine sehr lustige Episode.", "answer": True, "explain": "„… eine Episode zu produzieren …, die so lustig wäre …“", "t": t("eine Episode zu produzieren")},
   {"q": "Person 8 wünscht sich eine Stadt mit mehr Autos.", "answer": False, "explain": "„Eine Stadt ohne Autos.“", "t": t("Eine Stadt ohne Autos.")},
   {"q": "Person 26 arbeitet im Gesundheitsbereich.", "answer": False, "explain": "„Ich habe keinen gesundheitlichen Beruf.“", "t": t("keinen gesundheitlichen Beruf")},
   {"q": "Person 30 wird dieses Jahr 50.", "answer": True, "explain": "„… zu meinem 50. Geburtstag dieses Jahr …“", "t": t("50. Geburtstag")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "wenn + Konjunktiv II", "instruction_de": "Ergänzen Sie die Formen.", "instruction_en": "Fill in the forms.", "items": [
   {"q": "Wenn ich viel Geld ___, würde ich eine Burg kaufen. (haben)", "answers": ["hätte"], "explain": "haben → hätte."},
   {"q": "Wenn die Pandemie vorbei ___, würden wir feiern. (sein)", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Was ___ du machen, wenn du heilen könntest?", "answers": ["würdest"], "explain": "würde + Infinitiv."},
   {"q": "Wenn ich Zeit hätte, ___ ich nach Hawaii fliegen.", "answers": ["würde"], "explain": "Main clause: würde + Infinitiv."},
   {"q": "Wenn es keine Autos ___, wäre die Stadt ruhiger. (geben)", "answers": ["gäbe"], "explain": "geben → gäbe."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "zu oder dass?", "instruction_de": "Ergänzen Sie zu oder dass.", "instruction_en": "Fill in zu or dass.", "items": [
   {"q": "Mein größter Wunsch wäre, nach Hawaii ___ fliegen.", "answers": ["zu"], "explain": "Same subject → zu + Infinitiv."},
   {"q": "Ich wünsche mir, ___ meine Familie gesund bleibt.", "answers": ["dass"], "explain": "Different subject (meine Familie) → dass."},
   {"q": "Sein Wunsch ist, ein Buch ___ schreiben.", "answers": ["zu"], "explain": "zu + Infinitiv."},
   {"q": "Wir hoffen, ___ der Sommer bald wiederkommt.", "answers": ["dass"], "explain": "dass + full clause."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie den Superlativ mit der richtigen Endung.", "instruction_en": "Fill in the superlative with the correct ending.", "items": [
   {"q": "Das ist mein ___ Wunsch. (groß)", "answers": ["größter"], "explain": "mein + mask. Nom.: größter."},
   {"q": "Das war die ___ Zeit meines Lebens. (schön)", "answers": ["schönste"], "explain": "die + fem.: schönste."},
   {"q": "Gesundheit ist das ___. (wichtig)", "answers": ["Wichtigste"], "explain": "Superlative as a noun: das Wichtigste."},
   {"q": "Welcher Wunsch gefällt dir am ___? (gut)", "answers": ["besten"], "explain": "gut → am besten."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["Wunsch", "Was", "dein", "größter?", "wäre"], "answer": "Was wäre dein größter Wunsch?", "alt": []},
   {"words": ["Zeit hätte,", "Wenn ich", "ich", "reisen.", "würde"], "answer": "Wenn ich Zeit hätte, würde ich reisen.", "alt": []},
   {"words": ["leisten.", "Ich", "das", "mir", "nicht", "kann"], "answer": "Ich kann mir das nicht leisten.", "alt": []},
   {"words": ["dass", "Ich hoffe,", "gesund", "wir", "bleiben."], "answer": "Ich hoffe, dass wir gesund bleiben.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Ausdrücke", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„Da müsste ich sehr weit ausholen.“", "options": ["Das ist eine lange Erklärung.", "Ich muss weit laufen.", "Ich muss etwas holen."], "answer": 0, "explain": "weit ausholen = von weit vorne anfangen zu erklären.", "t": t("sehr weit ausholen")},
   {"q": "„Gesundheit alleine tut's nicht.“", "options": ["Gesundheit allein reicht nicht.", "Gesundheit tut weh.", "Gesundheit ist schlecht."], "answer": 0, "explain": "Es tut's nicht (ugs.) = es reicht nicht.", "t": t("Gesundheit alleine tut's nicht")},
   {"q": "„Würde ich auch mitgehen.“", "options": ["Da stimme ich zu.", "Ich gehe auch spazieren.", "Ich komme mit nach Hause."], "answer": 0, "explain": "mitgehen (fig.) = zustimmen.", "t": t("Würde ich auch mitgehen.")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Wenn ich drei Wünsche frei hätte …", "instruction_de": "Schreiben Sie 80–100 Wörter: Welche drei Wünsche hätten Sie? Benutzen Sie wenn + Konjunktiv II, zu + Infinitiv, dass und einen Superlativ.", "instruction_en": "Write 80–100 words about three wishes.",
   "items": [{"q": "Ein persönlicher Wunsch, ein Wunsch für Ihre Familie, ein Wunsch für die Welt."}],
   "model": "Wenn ich drei Wünsche frei hätte, würde ich lange überlegen. Mein erster Wunsch wäre, eine Weltreise zu machen, denn ich war noch nie in Asien. Mein zweiter Wunsch: dass meine Eltern noch lange gesund bleiben und wir mehr Zeit zusammen haben. Das ist mir am wichtigsten. Und mein größter Wunsch für die Welt wäre, wenn der Klimawandel langsamer würde und alle Kinder in Frieden aufwachsen könnten. Wenn ich nur einen Wunsch hätte, würde ich wahrscheinlich Gesundheit wählen – denn ohne Gesundheit ist alles andere nicht so wichtig."}],
 speaking_mission={"goal": "Fragen Sie drei Personen nach ihrem größten Wunsch und berichten Sie. / Ask three people about their biggest wish and report.",
  "prep": ["Bereiten Sie die Frage vor: Was wäre dein größter Wunsch?", "Notieren Sie die Antworten.", "Vergleichen Sie: Wer hat persönliche, wer globale Wünsche?"],
  "starters": ["Was wäre dein größter Wunsch?", "Wenn du einen Wunsch frei hättest, …?", "Ihr größter Wunsch ist, … zu …", "Er wünscht sich, dass …", "Am wichtigsten finde ich …"],
  "checklist": ["I used wenn + Konjunktiv II.", "I reported wishes with zu or dass.", "I used a superlative.", "I compared the answers."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Plural von „der Wunsch“?", "a": "die Wünsche"}, {"q": "Wenn ich Zeit ___, würde ich reisen. (haben)", "a": "hätte"}, {"q": "Superlativ: mein ___ Wunsch (groß)", "a": "größter"},
   {"q": "zu oder dass: Ich hoffe, ___ es dir gut geht.", "a": "dass"}, {"q": "Was bedeutet „sich etwas leisten können“?", "a": "genug Geld für etwas haben"}, {"q": "Wann wurde das Video gedreht?", "a": "im Winter, während der Pandemie"}, {"q": "Was ist Janusch' größter Wunsch?", "a": "eine sehr lustige Episode zu produzieren"}],
  "can_do": ["I can talk about my wishes.", "I can express unreal conditions with wenn + Konjunktiv II.", "I can use zu + infinitive and dass for wishes.", "I can use superlatives before nouns."]},
 sprachmemo={"prompts": ["Welcher Wunsch aus dem Video gefällt Ihnen am besten?", "Was wäre Ihr größter Wunsch?", "Was würden Sie machen, wenn Sie einen Tag in der Zeit reisen könnten?", "Sind persönliche oder globale Wünsche wichtiger? Warum?"]},
 culture_note={"title": "Wünsche im Märchen", "text": "The interviewer plays a fairy-tale role: 'Ich bin ein goldener Fisch, und ich geb dir einen Wunsch frei.' This alludes to the Grimm fairy tale 'Vom Fischer und seiner Frau', in which a magic fish (in the Grimm version a flounder, der Butt) grants the fisherman's wife one wish after another until she wants to be like God and loses everything. In German, 'einen Wunsch frei haben' is a common expression from such stories. Another speaker imagines a fairy (die Elfe) – in German fairy tales the 'gute Fee' usually grants three wishes."})
