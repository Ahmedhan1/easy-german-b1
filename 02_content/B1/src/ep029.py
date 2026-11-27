"""ep029 – How Do Germans Stay in Shape? | Easy German 424"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(29, "nN63KkZwWn0", "How Do Germans Stay in Shape? | Easy German 424", 694,
            ads=[(378, 452, "übrigens wenn ihr euch auch sprachlich fit halten möchte … italki … 10 dollar credit")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Heute sind wir in Berlin unterwegs, und wir wollen heute mal von den Menschen hier in Berlin wissen, wie sie sich fit halten. Los geht's!"),
 (I, "Wie hältst du dich fit?"), (P(1), "Täglich mit dem Fahrrad durch die Gegend fahren."),
 (P(2), "Ich halte mich fit durch Bewegung, gesunde Ernährung, Wasser trinken und viel schlafen."),
 (P(3), "Ach so, ja: Ich gehe sehr viel laufen, regelmäßig laufen, und ich gehe hier und da noch ins Fitnessstudio. Das ist jetzt im Moment ein bisschen schwierig wegen Corona. Deswegen hauptsächlich laufen.", unc("ASR: 'den crooner deswegen glaube ich dass eigentlich passiert gern'")),
 (P(4), "Ich fahre Fahrrad. In der Stadt ist man damit richtig schnell überall, wo man hinmuss. Das ist mein Hauptverkehrsmittel.", unc("ASR: 'ich fahre erfahren aber einmal warum in der stadt alle richtig schnell überall wo ich muss aus hauptverkehrsmittel'")),
 (I, "Und was bringt es dir?"), (P(4), "Ich habe dadurch mehr Energie, und ich lerne Berlin kennen, wenn ich durch die Straßen fahre. Und wenn ich in der Natur bin, dann fühle ich mich gut.", unc("ASR: 'als ich verfiel durch die straßen'")),
 (P(5), "Wie halte ich mich fit? Indem ich morgens zur Arbeit laufe, tatsächlich 20 Minuten zu Fuß. Also nicht richtig laufen, sondern spazieren, also ganz normal gehen. Aber das ist schon mal so ein bisschen Fitness, sozusagen.", unc("ASR: 'richtig richtig laufen und respektiere spazieren'")),
 (P(5), "Ansonsten: Ich bin während Corona nach Berlin gezogen. Das macht es ein bisschen schwierig mit Sportvereinen, ehrlich gesagt. Also genau: durch viel Spazierengehen, zum Beispiel mit guten Freunden.", unc("Part of this answer is unclear in the captions and is shortened")), (I, "Das ist eine gute Idee."),
 (P(6), "Ich fahre am liebsten Fahrrad. Nicht elektrisch, sondern normal: ein Rennrad. Mit Rennrad, ohne Strom. Die sind nämlich wahre … elektrische Fahrräder sind viel langsamer als die anderen.", unc("ASR: 'elektrischer dennoch normal ein rennrad … die sind nämlich wahre'")),
 (P(7), "Spazierengehen, Kajakfahren, Stand-up-Paddleboard, Wandern, Fahrradfahren."), (I, "Und sind das spontane Aktivitäten, oder macht ihr das richtig regelmäßig?"),
 (P(7), "Beides eigentlich. Wenn das Wetter schön ist, aufs Wasser, und auch, wenn es schön ist, wandern. Also dass man die Freizeit dafür nutzt, sich fit zu halten."),
 (P(8), "Ich fahre jeden Tag zweimal 13 Kilometer zur Arbeit mit dem Fahrrad. Das heißt, regelmäßig. Und gesunde Ernährung gehört für mich auch zum Fitsein dazu."), (P(9), "Total, ja."),
 (I, "Wie hältst du dich fit?"), (P(10), "Wie halte ich mich fit, sportlich gesehen und körperlich? Ich mache gerne Sport. Also ich gehe gerne joggen."),
 (J, "Übrigens: Das Wort „fit“ ist so etwas wie ein False Friend zwischen dem Englischen und dem Deutschen. Es existiert in beiden Sprachen, aber ich glaube, im Englischen ist dieses Wort „fit“ viel spezifischer. Ich benutze das selbst oft falsch."),
 (J, "Wenn man im Englischen „fit“ sagt, dann meint man, dass jemand trainiert hat. Wenn man im Deutschen „fit“ sagt, dann meint man eigentlich nur generell das Gegenteil von krank."),
 (J, "Ich kann zum Beispiel fragen: „Hältst du dich fit?“ Und das kann sein, dass du einfach nur spazieren gehst, um fit zu bleiben, um aktiv zu bleiben. Oder ich kann sogar sagen: „Hey Manuel, du warst doch letzte Woche krank. Bist du wieder fit?“ Und er sagt: „Ja, ich bin wieder fit.“ Und damit heißt das einfach, dass er wieder gesund ist."),
 (I, "Wie halten Sie sich fit?"),
 (P(11), "Ich halte mich fit mit viel Bewegung an der frischen Luft, immer wieder frische Luft, und mit Wasser, nach den Methoden von Sebastian Kneipp."),
 (P(11), "Sebastian Kneipp hat fünf Säulen: die Säule der Bewegung, die Säule der Ernährung, die Säule der Ordnung, die Säule der Kräuter und die Säule des Wassers. Und mit diesen fünf Säulen versuche ich, mein Leben zu gestalten.", unc("ASR: 'die säule der kräuter das fällt mir die füße' – order of the pillars as heard")),
 (P(12), "Ich gehe zum Yoga, und ich gehe ins Fitnessstudio. Und mental fit halte ich mich, indem ich meditiere."),
 (I, "Wie halten Sie sich fit? Im Sport, was machen Sie denn so?"), (P(13), "Muckibude, wie man so schön sagt. Ja, und Fahrradfahren, im Wesentlichen."), (I, "Und machen Sie das regelmäßig? Haben Sie richtig Termine?"), (P(13), "Zweimal die Woche."),
 (P(14), "Ich gehe manchmal Radfahren, Schwimmen, und mache ansonsten ja Kraftsportübungen, teilweise zu Hause, teilweise im Fitnessstudio."),
 (P(15), "Wie ich mich fit halte? Ich ernähre mich gesund, und ich mache jeden Tag Sport. Und ich versuche, jeden Tag irgendwie aktiv zu sein. Ein super tolles Gefühl danach!", unc("ASR: 'ich schreibe jeden tag sport und steve'")),
 (I, "Und was machst du hier? Was ist das für eine Art von Training?"), (P(15), "Du trainierst mit deinem eigenen Körpergewicht. Ja, genau: Du benutzt dein Gewicht, nichts mehr.", unc("ASR: 'was ist das für eine art von spielen … calisthenics'? – the name of the sport is unclear")),
 (I, "Und wie lange hast du gebraucht, um so fit zu sein, wie du jetzt bist?", unc("ASR: 'wie widerstands zu können'")), (P(15), "Ich mache das jeden Tag. Es zählt einfach. Zwei, drei Jahre vielleicht, genau. Und so aktiv war ich immer. Ich habe früher Basketball gespielt.", unc("Answer partly unclear; shortened")),
 (I, "Und wie hältst du dich geistig fit?"), (P(16), "Geistig fit? Ich spiele Musik, ich diskutiere gerne. Ich bin Lehrerin, mit Kindern.", unc("ASR: 'ich spiele mein spiel musik'")),
 (P(17), "Geistig fit halte ich mich, indem ich Strategiespiele mit meinen Freunden spiele oder beispielsweise Bücher lese."),
 (P(18), "Ich habe einen relativ anspruchsvollen Beruf, tatsächlich, und dementsprechend halte ich mich darüber fit. Ich arbeite im Projektmanagement, wo man sehr viele verschiedene Dinge bedenken muss, sozusagen."),
 (P(18), "Am wichtigsten ist eher so eine Art Vorstellung von der Struktur, wie die Sachen organisiert sind. Dass man nicht unbedingt weiß, wo was liegt, aber man kennt die Struktur, in der man sich zurechtfindet, sozusagen.", unc("Long answer partly unclear; shortened to its main point")),
 (P(19), "Viel lesen, auch online lesen. Und ich versuche, zwischendrin immer wieder neue Dinge zu lernen. Das macht richtig Spaß. Lernen ist das, was gerade in unserem Alter noch jung hält.", unc("ASR: 'zu wenig gelesen' – probably 'viel lesen'")),
 (P(20), "Also ich studiere noch, deswegen fühle ich mich geistig gut vorbereitet. Und ich meditiere auch gerne."),
 (I, "Und wie halten Sie sich geistig fit?"), (P(21), "Geistig halte ich mich fit durch viel Lesen. Sonst kann ich da jetzt nicht viel sagen."), (P(22), "Sprechen und lesen. Mehr nicht. Musik, ja. Lesen."),
 (P(23), "Diskutieren mit Freunden über alle möglichen Themen, also nicht nur Small Talk. Auch die Arbeit: Arbeit mit Menschen, mit Sprachen. Gerade wenn es ums Lernen von Sprachen geht: Es ist auch ein Vergnügen, andere Sprachen zu lernen und da auch fit zu bleiben.", unc("ASR: 'auch gerade wenn zieren lernen von sprachen geht'")),
 (P(24), "Lernen, eigentlich. Lernen von Dingen macht zufrieden."),
 (P(25), "Ja, ich arbeite viel, ich lese auch regelmäßig, und ich versuche, mich immer intellektuell mit vielen Sachen auseinanderzusetzen. Deswegen glaube ich, dass das auf jeden Fall hilft."),
 (P(26), "Ich versuche, offen zu sein für Neues, und rede gern mit Menschen und frage gern Dinge, so wie du vielleicht ja auch."),
 (P(27), "Durch die Arbeit: ständige Weiterbildung, neue Interessengebiete, die man sich erobert. Lesen, Radio hören, viel."), (I, "Und was ist der Lohn dieser geistigen Beschäftigung? Was kriegst du zurück?"), (P(27), "Das Wissen, irgendwie. Auch Erweiterung. Grenzen überwinden."),
 (H, "Jetzt seid ihr dran, denn jetzt könnt ihr trainieren, und zwar auf Deutsch! Auch zu diesem Video bereiten wir wieder ein interaktives Übungsblatt vor. Damit könnt ihr das Vokabular und auch die Ausdrücke und die Grammatik aus der Episode noch einmal vertiefen und üben, damit euer Deutsch besser wird."),
 (H, "Und diese Übungsblätter bekommt ihr für nur 5 Euro im Monat als Mitglied von Easy German. Damit unterstützt ihr auch unsere Arbeit. Und hier unten in der Infobox, da findet ihr den Link zu unserer Mitgliedschaft. Janusch, trainierst du jetzt auch noch?"),
 (J, "Ja, ich halte mich fit, indem ich weiter spazieren gehe. Wir haben noch den ganzen Weg zurück nach Hause, und das sind, glaube ich, mindestens zwei Stunden laufen."),
]
for a in [(0, "(whole video)", "(edited)", "Caption quality: lower-case ASR captions of weaker quality; unclear passages are flagged or shortened, never invented.", "medium"),
          (177, "falls friend", "False Friend", "English term", "high"), (233, "sebastian kneipp", "Sebastian Kneipp", "Name (19th-century priest, hydrotherapy)", "high"),
          (272, "muckibude", "Muckibude", "Colloquial for gym", "high"), (429, "go.de punkt com / german", "(omitted)", "Part of sponsor segment", "high"),
          (628, "werden easy und eric wieder ein interaktives übungsplatz", "bereiten wir wieder ein interaktives Übungsblatt vor", "ASR; speaker names unclear", "medium")]:
    c.log(*a)
V = c.vocab
V("sich fit halten", "Verb, refl.", "to keep fit", "wie sie sich fit halten", "Wie hältst du dich fit?", group="Sport", forms="hält sich fit – hat sich fit gehalten", note="fit bleiben = to stay fit")
V("durch die Gegend fahren", "Ausdruck", "to ride around", "Täglich mit dem Fahrrad durch die Gegend fahren.", "Am Sonntag fahren wir einfach durch die Gegend.", level="expression", group="Freizeit")
V("Bewegung", "Nomen", "exercise, movement", "Ich halte mich fit durch Bewegung", "Bewegung an der frischen Luft ist gesund.", article="die", plural="die Bewegungen", group="Gesundheit", note="sich bewegen")
V("Ernährung", "Nomen", "nutrition, diet", "gesunde Ernährung", "Eine gesunde Ernährung ist wichtig.", article="die", plural="(kein Plural)", group="Gesundheit", note="sich ernähren")
V("regelmäßig", "Adj./Adv.", "regular(ly)", "regelmäßig laufen", "Ich gehe regelmäßig schwimmen.", group="Zeit")
V("Fitnessstudio", "Nomen", "gym", "ich gehe hier und da noch ins Fitnessstudio", "Ich gehe dreimal pro Woche ins Fitnessstudio.", article="das", plural="die Fitnessstudios", group="Sport", note="ugs.: die Muckibude")
V("hauptsächlich", "Adv.", "mainly", "Deswegen hauptsächlich laufen.", "Ich esse hauptsächlich Gemüse.", group="Meinung")
V("Verkehrsmittel", "Nomen", "means of transport", "Das ist mein Hauptverkehrsmittel.", "Ich benutze öffentliche Verkehrsmittel.", article="das", plural="die Verkehrsmittel", group="Verkehr")
V("zu Fuß", "Ausdruck", "on foot", "tatsächlich 20 Minuten zu Fuß", "Ich gehe zu Fuß zur Arbeit.", level="expression", group="Verkehr")
V("Verein", "Nomen", "club, association", "mit Sportvereinen", "Ich spiele Fußball im Verein.", article="der", plural="die Vereine", group="Sport", note="Recycled from chapter 11")
V("Rennrad", "Nomen", "road bike, racing bike", "ein Rennrad", "Mit dem Rennrad fahre ich 30 km/h.", article="das", plural="die Rennräder", level="extra", group="Sport")
V("wandern", "Verb", "to hike", "Spazierengehen, Kajakfahren, Stand-up-Paddleboard, Wandern, Fahrradfahren.", "Im Sommer wandern wir in den Alpen.", group="Sport", forms="wandert – ist gewandert")
V("spontan", "Adj.", "spontaneous", "Und sind das spontane Aktivitäten", "Wir sind spontan ans Meer gefahren.", group="Freizeit")
V("dazugehören", "Verb, trennbar", "to be part of", "gesunde Ernährung gehört für mich auch zum Fitsein dazu", "Streit gehört in einer Beziehung dazu.", group="Meinung", forms="gehört dazu – hat dazugehört")
V("körperlich", "Adj.", "physical(ly)", "sportlich gesehen und körperlich", "Die Arbeit ist körperlich anstrengend.", group="Gesundheit", note="der Körper; geistig = mental(ly)")
V("Gegenteil", "Nomen", "opposite", "das Gegenteil von krank", "Das Gegenteil von groß ist klein.", article="das", plural="die Gegenteile", group="Sprache")
V("gesund", "Adj.", "healthy", "dass er wieder gesund ist", "Obst ist gesund.", group="Gesundheit", note="die Gesundheit; Gegenteil: krank")
V("Säule", "Nomen", "pillar", "Sebastian Kneipp hat fünf Säulen", "Bildung ist eine Säule der Demokratie.", article="die", plural="die Säulen", level="extra", group="Gesundheit")
V("meditieren", "Verb", "to meditate", "indem ich meditiere", "Ich meditiere jeden Morgen zehn Minuten.", group="Gesundheit", forms="meditiert – hat meditiert")
V("Kraftsport", "Nomen", "strength training", "Kraftsportübungen", "Kraftsport macht die Muskeln stark.", article="der", plural="(kein Plural)", group="Sport")
V("sich ernähren", "Verb, refl.", "to eat, to feed oneself", "Ich ernähre mich gesund", "Sie ernährt sich vegetarisch.", group="Gesundheit", forms="ernährt sich – hat sich ernährt")
V("geistig", "Adj.", "mental(ly)", "Und wie hältst du dich geistig fit?", "Rätsel halten geistig fit.", group="Gesundheit")
V("anspruchsvoll", "Adj.", "demanding, challenging", "einen relativ anspruchsvollen Beruf", "Das ist eine anspruchsvolle Aufgabe.", group="Arbeit")
V("bedenken", "Verb", "to consider, to bear in mind", "wo man sehr viele verschiedene Dinge bedenken muss", "Bedenke, dass der Laden um 20 Uhr schließt.", group="Arbeit", forms="bedenkt – hat bedacht", note="die Bedenken = concerns (chapter 23)")
V("Vergnügen", "Nomen", "pleasure", "Es ist auch ein Vergnügen, andere Sprachen zu lernen", "Viel Vergnügen!", article="das", plural="die Vergnügen", group="Gefühle")
V("sich auseinandersetzen mit", "Verb, refl. + Präp.", "to deal with, to engage with", "mich immer intellektuell mit vielen Sachen auseinanderzusetzen", "Wir müssen uns mit dem Problem auseinandersetzen.", level="extra", group="Lernen", forms="setzt sich auseinander – hat sich auseinandergesetzt")
V("Weiterbildung", "Nomen", "further training", "ständige Weiterbildung", "Die Firma bezahlt meine Weiterbildung.", article="die", plural="die Weiterbildungen", group="Arbeit", note="sich weiterbilden")
V("Grenzen überwinden", "Ausdruck", "to overcome limits / borders", "Grenzen überwinden.", "Sport hilft mir, meine Grenzen zu überwinden.", level="expression", group="Lernen")
c.grammar_new("haeufigkeit", "Wie oft? Häufigkeitsangaben", "Frequency: täglich, regelmäßig, zweimal die Woche",
 "To say how often you do something, German has adverbs (immer, meistens, oft, manchmal, selten, nie), adjectives in -lich (täglich, wöchentlich, monatlich) and phrases with Mal: einmal, zweimal + die Woche / pro Woche / im Monat. jeden Tag / jede Woche (Akkusativ, no preposition). These time expressions usually come early in the middle field: Ich fahre jeden Tag zweimal 13 Kilometer.",
 {"head": ["Typ", "Beispiele"], "rows": [["Adverbien", "immer – meistens – oft – manchmal – selten – nie"], ["-lich", "täglich, wöchentlich, monatlich, jährlich"], ["… Mal", "einmal / zweimal die Woche, dreimal pro Monat"], ["jede/r/s + Akk.", "jeden Tag, jede Woche, jedes Jahr"], ["andere", "regelmäßig, ab und zu, hier und da, ständig"]]},
 ["Täglich mit dem Fahrrad durch die Gegend fahren.", "Ich fahre jeden Tag zweimal 13 Kilometer zur Arbeit mit dem Fahrrad.", "Zweimal die Woche."],
 ["Ich gehe zweimal pro Woche ins Fitnessstudio.", "Am Wochenende wandere ich manchmal.", "Ich esse fast nie Fleisch."],
 "jeden Tag (Akkusativ) – not *an jedem Tag* in everyday speech. And: einmal is one word (einmal, zweimal), but: ein paar Mal, jedes Mal (two words).",
 [{"q": "Ich gehe ___ Tag joggen. (every)", "a": "jeden"}, {"q": "Er trainiert zwei___ die Woche.", "a": "mal"}, {"q": "Jeden Tag = ___", "a": "täglich"}])
c.grammar_lib("indem_statt", ["Indem ich morgens zur Arbeit laufe", "Und mental fit halte ich mich, indem ich meditiere.", "um fit zu bleiben, um aktiv zu bleiben"],
 new=["Ich halte mich fit, indem ich Rad fahre.", "Sie entspannt sich, indem sie meditiert.", "Ich gehe zu Fuß, um aktiv zu bleiben."],
 note="Typical answer pattern to 'Wie hältst du dich fit?': … indem ich … (+ verb at the end). Alternative: durch + Akkusativ with a noun – durch Bewegung, durch viel Spazierengehen.",
 title_en="Review: indem / durch + noun, um … zu")
c.grammar_lib("reflexiv", ["Wie hältst du dich fit?", "Ich ernähre mich gesund", "Und wenn ich in der Natur bin, dann fühle ich mich gut."],
 new=["Ich halte mich mit Yoga fit.", "Wir ernähren uns vegetarisch.", "Nach dem Sport fühle ich mich wohl."],
 note="Many health verbs are reflexive: sich fit halten, sich ernähren, sich bewegen, sich fühlen, sich entspannen, sich ausruhen.",
 title_en="Review: reflexive verbs – sich fit halten, sich ernähren")
t = c.t
c.write(
 title_de="Wie hältst du dich fit?", title_en="Staying fit – body and mind",
 hook="Cycling 26 kilometres a day, kayaking, Kneipp's five pillars, the 'Muckibude', meditation and strategy games: Berliners explain how they keep their bodies and minds fit – and Janusch explains why 'fit' is a false friend.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann sagen, wie ich mich fit halte.", "en": "I can say how I keep fit."},
  {"de": "Ich kann sagen, wie oft ich etwas mache.", "en": "I can say how often I do something."},
  {"de": "Ich kann mit „indem“ und „durch“ Methoden beschreiben.", "en": "I can describe methods with indem and durch."},
  {"de": "Ich kann über körperliche und geistige Fitness sprechen.", "en": "I can talk about physical and mental fitness."},
  {"de": "Ich kenne den Unterschied zwischen „fit“ im Deutschen und Englischen.", "en": "I know the difference between German and English 'fit'."}],
 toc={"kommunikation": ["über Sport und Gesundheit sprechen", "Häufigkeit angeben", "Methoden beschreiben"], "wortschatz": ["Sport und Bewegung", "Gesundheit und Ernährung", "geistige Fitness"], "grammatik": ["Häufigkeit: täglich, zweimal die Woche", "indem / durch / um … zu", "reflexive Verben: sich fit halten"], "aussprache": ["Wortakzent bei Komposita: Fitnessstudio, Kraftsport"], "landeskunde": "Sebastian Kneipp und die Sportvereine", "film": "How Do Germans Stay in Shape?"},
 meet_episode={"intro": "During the Corona period, Easy German asks people in Berlin how they stay fit – physically and mentally. Answers range from cycling and running to yoga, meditation and Kneipp's water cures. In between, Janusch explains that the German word 'fit' often just means 'healthy'.",
  "speakers": ["Janusch"], "format": "Street interviews; older episode with weaker captions in parts.",
  "before_watch": ["How do you keep fit?", "How often do you do sport?", "What do you do to keep your mind fit?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What are the two main questions?", "options": ["How do you stay physically and mentally fit?", "What do you eat and drink?", "Where do you work and live?"], "answer": 0},
   {"q": "What does 'fit' often mean in German, according to Janusch?", "options": ["Healthy, not ill", "Very muscular", "Thin"], "answer": 0},
   {"q": "Which activity is mentioned most often?", "options": ["Cycling", "Football", "Skiing"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "How many kilometres does Person 8 cycle to work (one way)?", "options": ["13", "30", "3"], "answer": 0, "t": t("zweimal 13 Kilometer")},
   {"q": "How many pillars does Kneipp's method have?", "options": ["Five", "Three", "Seven"], "answer": 0, "t": t("fünf Säulen")},
   {"q": "How often does Person 13 go to the gym?", "options": ["Twice a week", "Every day", "Once a month"], "answer": 0, "t": t("Zweimal die Woche.")},
   {"q": "Where does Person 18 work?", "options": ["In project management", "In a school", "In a hospital"], "answer": 0, "t": t("Projektmanagement")},
   {"q": "How will Janusch keep fit after the video?", "options": ["Walking home for two hours", "Going to the gym", "Cycling"], "answer": 0, "t": t("mindestens zwei Stunden laufen")}]}},
 vocab_map={"title": "Fit an Körper und Geist", "groups": [
   {"label": "Sport", "items": ["sich fit halten", "das Fitnessstudio", "der Kraftsport", "das Rennrad", "wandern", "der Verein"]},
   {"label": "Gesundheit", "items": ["die Bewegung", "die Ernährung", "sich ernähren", "gesund", "körperlich", "meditieren", "die Säule"]},
   {"label": "Alltag", "items": ["regelmäßig", "hauptsächlich", "spontan", "zu Fuß", "das Verkehrsmittel", "durch die Gegend fahren", "dazugehören", "das Gegenteil"]},
   {"label": "Geistig fit", "items": ["geistig", "anspruchsvoll", "bedenken", "das Vergnügen", "sich auseinandersetzen mit", "die Weiterbildung", "Grenzen überwinden"]}]},
 pronunciation={"focus": "Wortakzent bei Komposita", "explanation": "In German compound nouns, the main stress is on the first part: das FITnessstudio, der KRAFTsport, das RENNrad, das VERkehrsmittel, die WEITERbildung. The last part determines the gender: das Fitness|studio (das Studio).",
  "items": [{"de": "das Fitnessstudio", "note": "FIT-ness-stu-di-o"}, {"de": "der Kraftsport", "note": "KRAFT-sport"}, {"de": "das Hauptverkehrsmittel", "note": "HAUPT-ver-kehrs-mit-tel"}, {"de": "die Weiterbildung", "note": "WEI-ter-bil-dung"}],
  "task": "Sagen Sie: „Ich gehe zweimal die Woche ins Fitnessstudio und mache Kraftsport.“"},
 real_life=[{"title": "Neujahrsvorsatz", "context": "Zwei Freunde im Januar. / Two friends in January.", "lines": [
   {"speaker": "Paul", "text": "Ich will dieses Jahr endlich fitter werden."}, {"speaker": "Sina", "text": "Wie oft machst du denn Sport?"},
   {"speaker": "Paul", "text": "Ehrlich gesagt fast nie. Ich fahre mit dem Auto zur Arbeit."}, {"speaker": "Sina", "text": "Fang doch klein an: Fahr zweimal die Woche mit dem Rad. So halte ich mich fit."},
   {"speaker": "Paul", "text": "Gute Idee. Und am Wochenende könnten wir zusammen wandern."}]},
  {"title": "Wieder fit?", "context": "Im Büro nach einer Krankheit. / At the office after an illness.", "lines": [
   {"speaker": "Kollegin", "text": "Hallo Manuel! Du warst letzte Woche krank. Bist du wieder fit?"}, {"speaker": "Manuel", "text": "Ja, danke, ich bin wieder ganz gesund."},
   {"speaker": "Kollegin", "text": "Schön! Dann schaffst du heute die Präsentation?"}, {"speaker": "Manuel", "text": "Klar, ich fühle mich topfit."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Sport und Gesundheit", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Bewegung", "exercise"], ["die Ernährung", "diet"], ["das Fitnessstudio", "gym"], ["wandern", "to hike"], ["regelmäßig", "regularly"], ["geistig", "mentally"], ["anspruchsvoll", "demanding"], ["die Weiterbildung", "further training"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wie halten sie sich fit?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was ist für Person 4 das Hauptverkehrsmittel?", "options": ["das Fahrrad", "die U-Bahn", "das Auto"], "answer": 0, "explain": "„Ich fahre Fahrrad … mein Hauptverkehrsmittel.“", "t": t("Hauptverkehrsmittel")},
   {"q": "Wie lange geht Person 5 morgens zu Fuß?", "options": ["20 Minuten", "eine Stunde", "fünf Minuten"], "answer": 0, "explain": "„… tatsächlich 20 Minuten zu Fuß.“", "t": t("20 Minuten zu Fuß")},
   {"q": "Wie hält sich Person 12 mental fit?", "options": ["Sie meditiert.", "Sie spielt Schach.", "Sie liest Zeitung."], "answer": 0, "explain": "„… indem ich meditiere.“", "t": t("indem ich meditiere")},
   {"q": "Womit trainiert Person 15?", "options": ["mit dem eigenen Körpergewicht", "mit Maschinen", "mit einem Trainer"], "answer": 0, "explain": "„Du trainierst mit deinem eigenen Körpergewicht.“", "t": t("Körpergewicht")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 6 fährt ein Elektrofahrrad.", "answer": False, "explain": "Ein Rennrad, ohne Strom.", "t": t("ohne Strom")},
   {"q": "Für Person 8 gehört gesunde Ernährung zum Fitsein.", "answer": True, "explain": "„… gehört für mich auch zum Fitsein dazu.“", "t": t("zum Fitsein dazu")},
   {"q": "„Fit“ bedeutet im Deutschen immer „sehr sportlich“.", "answer": False, "explain": "Oft nur: nicht krank.", "t": t("das Gegenteil von krank")},
   {"q": "Person 19 findet, dass Lernen jung hält.", "answer": True, "explain": "„Lernen ist das, was … noch jung hält.“", "t": t("jung hält")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wie oft?", "instruction_de": "Ergänzen Sie jeden, täglich, zweimal oder nie.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich fahre ___ Tag mit dem Rad zur Arbeit.", "answers": ["jeden"], "explain": "jeden Tag (Akk.)."},
   {"q": "Er geht ___ die Woche ins Fitnessstudio.", "answers": ["zweimal"], "explain": "zweimal die Woche."},
   {"q": "Sie trinkt ___ zwei Liter Wasser. (= jeden Tag)", "answers": ["täglich"], "explain": "täglich = jeden Tag."},
   {"q": "Ich esse ___ Fast Food. (0 %)", "answers": ["nie"], "explain": "nie = 0 %."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "indem, durch, um … zu", "instruction_de": "Ergänzen Sie indem, durch oder um.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich halte mich fit, ___ ich jeden Tag laufe.", "answers": ["indem"], "explain": "indem + Verb am Ende."},
   {"q": "Ich halte mich fit ___ viel Bewegung.", "answers": ["durch"], "explain": "durch + Nomen."},
   {"q": "Ich gehe spazieren, ___ aktiv zu bleiben.", "answers": ["um"], "explain": "Ziel: um … zu."},
   {"q": "Geistig fit bleibe ich, ___ ich Bücher lese.", "answers": ["indem"], "explain": "indem + Verb am Ende."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Reflexivpronomen", "instruction_de": "Ergänzen Sie mich, dich, sich oder uns.", "instruction_en": "Fill in the reflexive pronoun.", "items": [
   {"q": "Wie hältst du ___ fit?", "answers": ["dich"], "explain": "du → dich."},
   {"q": "Ich ernähre ___ gesund.", "answers": ["mich"], "explain": "ich → mich."},
   {"q": "Wir bewegen ___ zu wenig.", "answers": ["uns"], "explain": "wir → uns."},
   {"q": "Sie fühlt ___ nach dem Yoga gut.", "answers": ["sich"], "explain": "sie → sich."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["indem", "Ich halte mich fit,", "Rad fahre.", "ich"], "answer": "Ich halte mich fit, indem ich Rad fahre.", "alt": []},
   {"words": ["zweimal", "Ich gehe", "die Woche", "ins Fitnessstudio."], "answer": "Ich gehe zweimal die Woche ins Fitnessstudio.", "alt": []},
   {"words": ["gehört", "Gesunde Ernährung", "dazu.", "auch"], "answer": "Gesunde Ernährung gehört auch dazu.", "alt": []},
   {"words": ["wieder", "Bist", "fit?", "du"], "answer": "Bist du wieder fit?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Muckibude“ (ugs.)", "options": ["Fitnessstudio", "Kneipe", "Schwimmbad"], "answer": 0, "explain": "Mucki(s) = Muskeln.", "t": t("Muckibude")},
   {"q": "„Bist du wieder fit?“ (nach einer Krankheit)", "options": ["Bist du wieder gesund?", "Hast du trainiert?", "Bist du dünn?"], "answer": 0, "explain": "fit = gesund.", "t": t("Bist du wieder fit?")},
   {"q": "„hier und da“", "options": ["manchmal", "immer", "nie"], "answer": 0, "explain": "= ab und zu.", "t": t("hier und da")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "So halte ich mich fit", "instruction_de": "Schreiben Sie 80–100 Wörter: Wie halten Sie sich körperlich und geistig fit? Wie oft? Was bringt es Ihnen? Benutzen Sie indem und zwei Häufigkeitsangaben.", "instruction_en": "Write 80–100 words about how you keep fit.",
   "items": [{"q": "körperlich – geistig – wie oft – was bringt es"}],
   "model": "Körperlich halte ich mich fit, indem ich jeden Tag mit dem Fahrrad zur Arbeit fahre. Das sind zweimal acht Kilometer. Außerdem gehe ich zweimal die Woche schwimmen, und am Wochenende wandere ich manchmal mit Freunden. Ich ernähre mich auch ziemlich gesund, aber Schokolade gehört für mich dazu! Geistig fit bleibe ich durch Lesen und durch Sprachen: Ich lerne seit zwei Jahren Deutsch, und das ist manchmal anspruchsvoll, aber auch ein Vergnügen. Nach dem Sport fühle ich mich wohl und habe mehr Energie. Das ist für mich der Lohn."}],
 speaking_mission={"goal": "Machen Sie ein Fitness-Interview mit einer Partnerin oder einem Partner. / Do a fitness interview.",
  "prep": ["Fragen Sie: Wie hältst du dich fit? Wie oft? Was bringt es dir?", "Fragen Sie auch nach geistiger Fitness.", "Vergleichen Sie Ihre Antworten."],
  "starters": ["Wie hältst du dich fit?", "Ich halte mich fit, indem …", "Wie oft machst du das?", "Und wie hältst du dich geistig fit?", "Was bringt dir das?"],
  "checklist": ["I used indem or durch.", "I used two frequency expressions.", "I used reflexive verbs correctly.", "I talked about body and mind."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Wie hältst du ___ fit?", "a": "dich"}, {"q": "jeden Tag = ___", "a": "täglich"}, {"q": "Ich halte mich fit, ___ ich laufe.", "a": "indem"},
   {"q": "Was bedeutet „fit“ oft im Deutschen?", "a": "gesund, nicht krank"}, {"q": "Was ist eine Muckibude?", "a": "ein Fitnessstudio (ugs.)"}, {"q": "Gegenteil von „körperlich“ (hier)?", "a": "geistig"}, {"q": "Wer war Sebastian Kneipp?", "a": "ein Pfarrer, bekannt für Wasserkuren / gesunde Lebensweise"}],
  "can_do": ["I can say how I keep fit, physically and mentally.", "I can say how often I do something.", "I can describe methods with indem and durch.", "I know what 'fit' means in German."]},
 sprachmemo={"prompts": ["Wie halten Sie sich körperlich fit?", "Wie oft machen Sie Sport?", "Wie halten Sie sich geistig fit?", "Was bringt Ihnen Sport oder Lernen?"]},
 culture_note={"title": "Sebastian Kneipp und die Sportvereine", "text": "Sebastian Kneipp (1821–1897) was a Bavarian priest who became famous for his natural healing method based on five pillars: water, exercise, nutrition, herbs and a balanced life ('Ordnung'). Typical Kneipp treatments are cold-water foot baths, still found in many German parks and spa towns (Kurorte). Sport in Germany is strongly organised in clubs: about 27 million people are members of one of roughly 87,000 Sportvereine – the German Football Association (DFB) alone has more than seven million members. In big cities, cycling is not only sport but also the main means of transport for many people."})
