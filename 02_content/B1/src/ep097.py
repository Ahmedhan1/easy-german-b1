"""ep097 – What do you like about your profession? | Easy German 205"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(97, "qFDZu0CDHYs", "What do you like about your profession? | Easy German 205", 619, ads=[(587, 619, "Patreon and subscribe plug")])
H, S, J, P = "Cari", "Susanne", "Janusz", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, Leute! Wir sind wieder in Berlin, und bei uns ist heute Susanne. Ihr erinnert euch: Vor Kurzem waren wir in Norwegen. Dort haben wir Susanne besucht, eine Deutschlehrerin. Sie ist jetzt bei uns zu Gast in Berlin. Und was fragen wir heute die Menschen in Berlin?"),
 (S, "Was magst du an deinem Beruf?"), (H, "Und Susanne wird das heute zusammen mit Janusz die Menschen jetzt auf der Straße fragen. Los geht's, Susanne!"), (S, "Gut, ich freue mich."),
 (J, "Oh Mensch, ist heute schönes Wetter, Susanne!"), (S, "Oh, es ist wieder Sonne, wie ich das erwartet habe in Berlin."),
 (S, "Was mögen Sie an Ihrem Beruf?"), (P(1), "Er ist abwechslungsreich und bunt."), (S, "Was machen Sie denn?"),
 (P(2), "Na ja, ich liebe meinen Beruf, weil er sehr flexibel ist und weil es so viele verschiedene Möglichkeiten gibt und ich sehr interessante Leute dabei kennenlerne.", unc("Job title unclear in the captions")),
 (S, "Was mögt ihr an eurem Beruf?"), (P(3), "Ach so, also ich bin Opernsängerin. Also ich freue mich, so eine Künstlerin zu sein. Das ist eigentlich am besten: Musikerin zu sein."), (P(4), "Ich bin Gesangspädagogin."),
 (P(5), "Wir sind leider schon Rentner. Aber wir waren ziemlich aktiv in unserem Beruf. Wir waren im Außenhandel."), (S, "Was genau?"), (P(5), "Chemie-Export-Import war meine Profession, aber das ist schon jetzt einige Jahre her. Wir sind jetzt seit fünf Jahren schon im Rentenalter."),
 (J, "Was ist das, was dich wirklich glücklich macht mit dem Beruf?"), (P(6), "Na, mit den Menschen zusammenzuarbeiten, immer im Lauf zu sein.", unc("End of the answer unclear")),
 (P(7), "Ich mag an meinem Beruf, dass er zugleich mein Hobby und meine Leidenschaft ist. Ich bin nämlich Musiker."),
 (S, "Was ist dein Beruf?"), (P(8), "Ich bin Journalistin."), (S, "Wo arbeitest du als Journalistin?"), (P(8), "Deutsche Welle."), (S, "Und was machst du in deinem Berufsalltag?"),
 (P(8), "Also zurzeit bin ich in Elternzeit, ich gehe im September wieder zurück. Aber ich mag die redaktionelle Tätigkeit."),
 (P(9), "Kreativ sein, einfach Ideen, die es davor nur im Kopf gibt, in Bilder umwandeln und Geschichten erzählen."), (S, "Was bist du von Beruf?"), (P(9), "Produzentin im Animationsfilmbereich."),
 (S, "Was ist das Allerliebste, was du magst an diesem Beruf?"), (P(3), "Also, auf der Bühne zu sein und so. Ich habe gerade so eine Oper gemacht, in der Nähe von hier, im Süden. Ich komme aus den USA, und deswegen ist es wirklich toll, eine andere Kultur zu erfahren und in einem anderen Land zu singen.", unc("Name of the town unclear")),
 (J, "Was macht dir an deinem Beruf am meisten Spaß?"), (P(10), "An meinem Beruf? Internationales Flair. Ich habe sehr viele internationale Kollegen. Und den richtigen Mix aus Herausforderung und entspanntem Arbeiten."), (J, "Und verrate mir jetzt auch, was du arbeitest."), (P(10), "Ich bin im Marketing. Ich arbeite als Marketing-Consultant."),
 (S, "Was genießen Sie an Ihrem Beruf?"), (P(11), "Das viele Geld."), (S, "Was müssen Sie dafür tun?"), (P(11), "Zähne bohren."), (J, "Oh, ich liebe Zahnärzte! Immer tolle Erfahrungen. Aber die zahnärztliche Technik ist richtig besser geworden, oder?"), (P(11), "Natürlich. Der Fortschritt ist nicht zu stoppen."),
 (P(12), "Also ich mag, glaube ich, daran, dass hier sehr viele verschiedene Menschen hinkommen, aus verschiedenen Ländern. Es ist ja ein Hostel. Und man kriegt dadurch ein bisschen Abwechslung. Obwohl man die ganze Zeit monotone Arbeit macht, kriegt man ein bisschen Abwechslung durch die Leute."),
 (P(13), "Ja, der Umgang und der Kontakt mit Menschen, auf jeden Fall. Und Storys, die sie manchmal zu erzählen haben, wenn sie aus irgendwelchen anderen Ländern kommen und uns hier irgendwas Witziges erzählen."),
 (P(14), "Ich habe zwei Berufe: Ich bin Dolmetscherin beim Gericht, und ich bin Theaterpädagogin. Und was ich über alles liebe am Theater: dass ich die ganze Zeit was lerne.", unc("Partly unclear")),
 (P(15), "Die unterschiedlichen Menschen und das Geld. Ich bin Kellner, also Trinkgeld: großartige Erfindung."),
 (P(16), "Ich studiere gerade Produktdesign. Momentan mag ich sehr die unterschiedlichen Bereiche, in die man forschen oder gehen kann, was jetzt auch nicht mehr Produktdesign sein muss. Aber einfach das Lernen im Studium und die Kreativität, weil das alles sehr frei ist."),
 (P(17), "Ich studiere BWL mit Spezialisierung auf Marketing. Und am Marketing finde ich besonders interessant, dass man das Kundenverhalten untersuchen und verstehen kann."),
 (S, "Und was ist deine Lieblingsoper?"), (P(3), "Eigentlich ist meine Lieblingsoper „Le nozze di Figaro“. Aber ich habe neulich „Die Fledermaus“ von Johann Strauss gemacht. Das ist auch typisch deutsch, so eine deutschsprachige Operette, und das ist auch gut.", unc("ASR: 'Leno City Figaro … deutsche Operator'")),
 (S, "Mochten Sie Ihren Beruf?"), (P(5), "Ja, ich mochte meinen Beruf sehr. Oder: Wir mochten unseren Beruf sehr."), (S, "Was mochten Sie am liebsten an Ihrem Beruf?"), (P(5), "Tja, dass man auch viel reisen konnte. So hat man die Welt kennengelernt. Das war auch was sehr, sehr Schönes."),
 (J, "Welchen Beruf strebst du an? Was willst du werden?"), (P(18), "Ich glaube, Ramp-Manager."), (J, "Wow, was ist das? Erzähl etwas davon."), (P(18), "Da verfrachtest du quasi die ganze Luftfracht an den Flughäfen."), (J, "Hört sich gut an. Wie kommst du zu der Idee?"),
 (P(18), "Ich studiere in den Niederlanden International Tourism Management. Deswegen also Flughäfen, Luftfracht, das kommt dann von der Logistik irgendwann zusammen."),
 (J, "Kurze Frage, bitte: Was genießen Sie an Ihrem Beruf?"), (P(19), "Ich genieße gar nichts mehr an meinem Beruf, weil ich seit drei Monaten Rentner bin."), (J, "Was genießen Sie an Ihrem Rentnersein?"), (P(19), "Dass ich einfach hier auf der Straße sitzen, eine gute Zigarre rauchen und den Leuten zugucken kann."),
 (P(20), "Ich bin Rentnerin."), (S, "Was genießen Sie an Ihrem Rentnerinnensein?"), (P(20), "Oh, zum Beispiel, dass ich immer noch in die Schule gehe und Kindern Handarbeit beibringe."), (S, "Was bringen Sie den Kindern bei?"), (P(20), "Häkeln, stricken, nähen."),
 (J, "Welchen Beruf strebst du an?"), (P(21), "Wahrscheinlich Schauspielerin. Ich bin mir aber noch nicht sicher."),
 (P(22), "Ich mache Projektmanagement. Also ich arbeite mit Designern zusammen, mit mehr künstlerischen Leuten, als auch mit Technikern, die dann eher technisch affin sind, logischerweise, und die sind dann auch unterschiedlich vom Charakter her."),
 (S, "Und was war das Beste an Ihrem Beruf?"), (P(23), "Das Beste an meinem Beruf waren meine Kollegen. Früher. Später nicht mehr."),
 (P(24), "Man weiß nie, was kommt. Es könnte total langweilig sein, und dann geht es plötzlich richtig los. Und außerdem arbeite ich mit Kollegen, die aus der ganzen Welt kommen, und ich finde das interessant.", unc("Non-native speaker; lightly smoothed")),
 (J, "Ich habe noch den Zahnarzt in Polen erlebt, vor 30 Jahren, wo er mit so einer langsamen Maschine mir hier vorne ein Loch gebohrt hat. Ja, es hat wehgetan."), (P(11), "Mit dem Presslufthammer hat er gebohrt? Mache ich auch manchmal.", unc("Joke; partly unclear")),
 (P(13), "Gestern war hier ein Typ, der ist einfach nicht mehr gegangen und hat uns die ganze Schicht begleitet. Wir haben so drei Stunden mit ihm gequatscht, und wir haben uns vorher noch nie gesehen, aber es war halt voll so eine schöne Verbindung."),
 (P(14), "Und ich war früher in Frankfurt, und in Frankfurt hatte ich eine internationale Gruppe, und wir haben „Nathan der Weise“ gespielt. Und dann haben wir auf Festspielen in Mauritius gespielt, in Litauen und auch in Tunesien, weil da bin ich auch geboren, aber als Französin. Schon lange her, eine lange Geschichte.", unc("ASR: 'Natan an den Weisen'")),
 (S, "Und da du dich dazu entschlossen hast, Erzieher zu werden: Was interessiert dich da am meisten?"), (P(25), "Kinder und die Zukunft. Gute Erziehung, ordentliche Werte, gesunde Menschen. Das ist so mein Interesse an den Kindern. Und dass ich von denen lerne und die von mir lernen können."),
 (S, "Und wie ist es, vor dem Publikum zu stehen?"), (P(3), "Es ist super. Es macht viel Spaß. Also, wenn es Stress ist und keinen Spaß macht, dann ist es nicht der richtige Beruf. Also am besten ist es, wenn du dich freust, auf der Bühne zu sein, und keinen Stress hast."),
 (H, "Ja, das war's schon wieder. Susanne und Janusz sind zurück. Susanne, was war denn der spannendste Beruf, den du getroffen hast?"), (S, "Da war ja sehr viel Spannendes. Also, Postbote ist sehr interessant. Da laufe ich viel, da kann ich viele Leute treffen, bisschen hektisch vielleicht. Opernsängerin wäre auch gut."),
 (H, "Und wer war am glücklichsten mit seinem Beruf? Was dachtest du?"), (S, "Ich glaube, der Zahnarzt. Der wollte so richtig loshämmern mit seinem Presslufthammer."), (H, "Okay, alles klar! Danke, dass du hier warst, für uns in Berlin."), (S, "War mir eine Freude. Ich komme gerne wieder."), (H, "Bis nächste Woche bei Easy German! Tschüss!"),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode with guest presenter Susanne, a German teacher from Norway. Auto-generated captions are punctuated and fairly good.", "high"),
          (40, "Sie sind ein Mer. Richtig.", "(omitted)", "Unclear guess of the job", "low"), (115, "Deutsche Valle", "Deutsche Welle", "ASR", "high"), (122, "in Eltern Zeit", "in Elternzeit", "ASR", "high"),
          (153, "so ein Opa gemacht in Müllim", "so eine Oper gemacht", "ASR; town name unclear", "medium"), (172, "internationales FLIR … relaxes Arbeiten", "Internationales Flair … entspanntem Arbeiten", "ASR", "medium"),
          (195, "Geh ein Kommentar.", "(omitted)", "Unclear", "low"), (204, "Yay. Gut. Jupid. Jupid.", "(omitted)", "Interjections", "low"), (213, "Zähne boern", "Zähne bohren", "ASR", "high"),
          (462, "ein Loch gebucht", "ein Loch gebohrt", "ASR", "high"), (538, "vor dem Publikum zu stabilen", "vor dem Publikum zu stehen", "ASR", "medium")]:
    c.log(*a)
V = c.vocab
V("Beruf", "Nomen", "profession, job", "Was magst du an deinem Beruf?", "Was sind Sie von Beruf?", article="der", plural="die Berufe", group="Arbeit")
V("abwechslungsreich", "Adj.", "varied", "Er ist abwechslungsreich und bunt.", "Mein Job ist sehr abwechslungsreich.", group="Arbeit", note="Recycled from chapter 89")
V("flexibel", "Adj.", "flexible", "weil er sehr flexibel ist", "Ich habe flexible Arbeitszeiten.", group="Arbeit")
V("Gesangspädagogin", "Nomen", "singing teacher (f)", "Ich bin Gesangspädagogin.", "Die Gesangspädagogin übt mit dem Chor.", article="die", plural="die Gesangspädagoginnen", level="extra", group="Berufe")
V("Außenhandel", "Nomen", "foreign trade", "Wir waren im Außenhandel.", "Er hat 30 Jahre im Außenhandel gearbeitet.", article="der", plural="(kein Plural)", level="extra", group="Arbeit")
V("Rentenalter", "Nomen", "retirement age", "Wir sind jetzt seit fünf Jahren schon im Rentenalter.", "Das Rentenalter liegt bei 67.", article="das", plural="(kein Plural)", group="Arbeit", note="die Rente, der Rentner")
V("Leidenschaft", "Nomen", "passion", "dass er zugleich mein Hobby und meine Leidenschaft ist", "Musik ist meine Leidenschaft.", article="die", plural="die Leidenschaften", group="Gefühle", note="leidenschaftlich (chapter 62)")
V("Berufsalltag", "Nomen", "everyday working life", "Und was machst du in deinem Berufsalltag?", "Mein Berufsalltag ist sehr stressig.", article="der", plural="(kein Plural)", group="Arbeit")
V("Elternzeit", "Nomen", "parental leave", "Also zurzeit bin ich in Elternzeit", "Er nimmt sechs Monate Elternzeit.", article="die", plural="(kein Plural)", group="Arbeit")
V("redaktionell", "Adj.", "editorial", "Aber ich mag die redaktionelle Tätigkeit.", "Sie hat redaktionelle Erfahrung.", level="extra", group="Medien", note="die Redaktion")
V("umwandeln", "Verb, trennbar", "to convert, to transform", "Ideen, die es davor nur im Kopf gibt, in Bilder umwandeln", "Sie wandelt Ideen in Bilder um.", group="Kreativität", forms="wandelt um – hat umgewandelt")
V("Herausforderung", "Nomen", "challenge", "den richtigen Mix aus Herausforderung und entspanntem Arbeiten", "Der neue Job ist eine Herausforderung.", article="die", plural="die Herausforderungen", group="Arbeit")
V("genießen", "Verb", "to enjoy", "Was genießen Sie an Ihrem Beruf?", "Ich genieße meine Freizeit.", group="Gefühle", forms="genießt – hat genossen", note="Recycled from chapter 73")
V("bohren", "Verb", "to drill", "Zähne bohren.", "Der Zahnarzt muss bohren.", group="Berufe", forms="bohrt – hat gebohrt")
V("monoton", "Adj.", "monotonous", "Obwohl man die ganze Zeit monotone Arbeit macht", "Die Arbeit am Fließband ist monoton.", group="Arbeit")
V("Dolmetscherin", "Nomen", "interpreter (f)", "Ich bin Dolmetscherin beim Gericht", "Die Dolmetscherin übersetzt im Gericht.", article="die", plural="die Dolmetscherinnen", group="Berufe", note="der Dolmetscher; dolmetschen")
V("Gericht", "Nomen", "court; dish", "Ich bin Dolmetscherin beim Gericht", "Der Fall kommt vor Gericht.", article="das", plural="die Gerichte", group="Berufe", note="zwei Bedeutungen!")
V("Erfindung", "Nomen", "invention", "Trinkgeld: großartige Erfindung.", "Das Internet ist eine tolle Erfindung.", article="die", plural="die Erfindungen", group="Allgemein", note="erfinden")
V("Kundenverhalten", "Nomen", "customer behaviour", "dass man das Kundenverhalten untersuchen und verstehen kann", "Wir analysieren das Kundenverhalten.", article="das", plural="(kein Plural)", level="extra", group="Arbeit")
V("anstreben", "Verb, trennbar", "to aim for", "Welchen Beruf strebst du an?", "Sie strebt eine Karriere als Ärztin an.", group="Arbeit", forms="strebt an – hat angestrebt")
V("Luftfracht", "Nomen", "air freight", "Da verfrachtest du quasi die ganze Luftfracht an den Flughäfen.", "Die Luftfracht ist teuer.", article="die", plural="(kein Plural)", level="extra", group="Arbeit")
V("Handarbeit", "Nomen", "needlework, crafts; manual work", "und Kindern Handarbeit beibringe", "In der Schule hatten wir Handarbeit.", article="die", plural="die Handarbeiten", group="Freizeit")
V("häkeln / stricken / nähen", "Verb", "to crochet / to knit / to sew", "Häkeln, stricken, nähen.", "Meine Oma strickt Socken.", group="Freizeit")
V("technisch affin", "Ausdruck", "tech-savvy", "die dann eher technisch affin sind", "Die junge Generation ist technisch affin.", level="expression", group="Eigenschaften")
V("wehtun", "Verb, trennbar", "to hurt", "Ja, es hat wehgetan.", "Mein Zahn tut weh.", group="Gesundheit", forms="tut weh – hat wehgetan")
V("Schicht", "Nomen", "shift", "und hat uns die ganze Schicht begleitet", "Ich arbeite heute die Spätschicht.", article="die", plural="die Schichten", group="Arbeit", note="Recycled from chapter 79")
V("Erzieher", "Nomen", "nursery teacher, educator", "dazu entschlossen hast, Erzieher zu werden", "Er arbeitet als Erzieher im Kindergarten.", article="der", plural="die Erzieher", group="Berufe", note="die Erziehung")
V("Werte", "Nomen, Plural", "values", "Gute Erziehung, ordentliche Werte, gesunde Menschen.", "Welche Werte sind dir wichtig?", article="die", plural="die Werte", group="Werte", note="Sg.: der Wert")
c.grammar_new("an_meinem_beruf", "Was magst du an …? – an + Dativ und Possessivartikel", "What do you like about …? – an + dative",
 "To ask what someone likes about something: Was magst du an deinem Beruf? Was mögen Sie an Ihrem Beruf? Was mögt ihr an eurem Beruf? an + dative, so the possessive article takes -em (masculine/neuter) or -er (feminine): an meinem Beruf, an meinem Studium, an meiner Arbeit. Answers: Ich mag an meinem Beruf, dass … / Am meisten gefällt mir … / Das Beste an meinem Beruf ist / war …",
 {"head": ["Person", "Frage", "Dativ"], "rows": [["du", "Was magst du an deinem Beruf?", "deinem"], ["Sie", "Was mögen Sie an Ihrem Beruf?", "Ihrem"], ["ihr", "Was mögt ihr an eurem Beruf?", "eurem"], ["ich", "Ich mag an meiner Arbeit, dass …", "meiner (f.)"]]},
 ["Was magst du an deinem Beruf?", "Ich mag an meinem Beruf, dass er zugleich mein Hobby und meine Leidenschaft ist.", "Was mögt ihr an eurem Beruf?"],
 ["Was gefällt dir an deiner Arbeit?", "Am meisten mag ich an meinem Job die Kollegen.", "Das Beste an meinem Studium ist die Freiheit."],
 "eurem (not: euerem) – the e is dropped: euer → eurem, eurer.",
 [{"q": "Was mögen Sie an ___ Beruf? (Ihr)", "a": "Ihrem"}, {"q": "Was magst du an ___ Arbeit? (dein)", "a": "deiner"}, {"q": "Was mögt ihr an ___ Job? (euer)", "a": "eurem"}])
c.grammar_lib("perfekt_praeteritum", ["Ja, ich mochte meinen Beruf sehr.", "Was mochten Sie am liebsten an Ihrem Beruf?", "dass man auch viel reisen konnte"],
 new=["Ich mochte meine Kollegen sehr.", "Früher konnte man viel reisen.", "Das Beste an meinem Beruf war das Team."],
 note="Retired people talk about their job in the Präteritum, especially with modal verbs and mögen: ich mochte, ich konnte, es war.",
 title_en="Review: ich mochte, ich konnte, es war")
c.grammar_lib("dass_saetze", ["dass er zugleich mein Hobby und meine Leidenschaft ist", "dass man das Kundenverhalten untersuchen und verstehen kann", "dass ich die ganze Zeit was lerne"],
 new=["Ich mag an meinem Job, dass ich viel reise.", "Mir gefällt, dass die Arbeitszeiten flexibel sind.", "Das Beste ist, dass ich mit Menschen arbeite."],
 note="Ich mag (an …), dass … / Mir gefällt, dass … – verb at the end.",
 title_en="Review: Ich mag, dass …")
t = c.t
c.write(
 title_de="Was magst du an deinem Beruf?", title_en="What do you like about your job?",
 hook="Susanne, a German teacher from Norway, and Janusz ask Berliners what they like about their jobs: an American opera singer enjoys singing in another country, a dentist loves 'the money', a hostel worker values travellers' stories, a waiter praises tips – and retirees enjoy cigars in the sun or teach children to knit.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann sagen, was ich an meinem Beruf mag.", "en": "I can say what I like about my job."},
  {"de": "Ich kann Berufe und Tätigkeiten beschreiben.", "en": "I can describe jobs and activities."},
  {"de": "Ich kann über Berufsziele sprechen.", "en": "I can talk about career goals."},
  {"de": "Ich kann an + Dativ mit Possessivartikeln verwenden.", "en": "I can use an + dative with possessives."}],
 toc={"kommunikation": ["über den Beruf sprechen", "Berufsziele nennen", "über früher erzählen"], "wortschatz": ["Berufe", "Arbeit", "Freizeit und Werte"], "grammatik": ["an meinem / deiner / Ihrem", "ich mochte, ich konnte", "Ich mag, dass …"], "aussprache": ["Berufsbezeichnungen mit -in"], "landeskunde": "Elternzeit und Rente in Deutschland", "film": "What do you like about your profession?"},
 meet_episode={"intro": "Susanne, whom Easy German visited in Norway, comes to Berlin as guest presenter. With Janusz she asks people what they like about their jobs.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Susanne", "role": "guest presenter, German teacher in Norway"}, {"name": "Janusz", "role": "presenter"}], "format": "Street interviews.",
  "before_watch": ["What do you like about your job or studies?", "What would be your dream job?", "What do you think retired people enjoy?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where does Susanne live?", "options": ["In Norway", "In Austria", "In the USA"], "answer": 0},
   {"q": "What do many people like about their jobs?", "options": ["Contact with people, variety, creativity", "Only money", "Long holidays"], "answer": 0},
   {"q": "Who was the happiest with his job, according to Susanne?", "options": ["The dentist", "The waiter", "The journalist"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What did the retired couple do?", "options": ["Foreign trade – chemicals", "Teaching", "Medicine"], "answer": 0, "t": t("Außenhandel")},
   {"q": "Where does the journalist work?", "options": ["Deutsche Welle", "A local newspaper", "Radio Berlin"], "answer": 0, "t": t("Deutsche Welle")},
   {"q": "What does the hostel worker like?", "options": ["People from many countries", "The money", "The quiet"], "answer": 0, "t": t("Hostel")},
   {"q": "What does the retired woman teach children?", "options": ["Crocheting, knitting, sewing", "Maths", "Music"], "answer": 0, "t": t("Häkeln")},
   {"q": "What job does Person 18 want?", "options": ["Ramp manager at airports", "Pilot", "Teacher"], "answer": 0, "t": t("Ramp-Manager")}]}},
 vocab_map={"title": "Beruf", "groups": [
   {"label": "Berufe", "items": ["der Beruf", "die Gesangspädagogin", "die Dolmetscherin", "der Erzieher", "bohren", "das Gericht"]},
   {"label": "Arbeit", "items": ["abwechslungsreich", "flexibel", "der Außenhandel", "das Rentenalter", "der Berufsalltag", "die Elternzeit", "redaktionell", "die Herausforderung", "monoton", "das Kundenverhalten", "anstreben", "die Luftfracht", "die Schicht"]},
   {"label": "Gefühle und Werte", "items": ["die Leidenschaft", "genießen", "die Werte", "technisch affin", "wehtun"]},
   {"label": "Kreativität und Freizeit", "items": ["umwandeln", "die Erfindung", "die Handarbeit", "häkeln / stricken / nähen"]}]},
 pronunciation={"focus": "Berufsbezeichnungen mit -in", "explanation": "Feminine job titles add -in, unstressed: der Dolmetscher – die DOLmetscherin, der Journalist – die JournaLIStin, der Pädagoge – die PädaGOgin. Plural -innen: die Sängerinnen. Some forms change the vowel: der Arzt – die Ärztin. Many speakers now use gender-neutral forms in writing (Journalist:innen) and pronounce them with a short pause: Journalist‑innen.",
  "items": [{"de": "Opernsängerin", "note": "O-pern-sän-ge-rin"}, {"de": "Journalistin", "note": "jour-na-LIS-tin"}, {"de": "Gesangspädagogin", "note": "ge-SANGS-pä-da-go-gin"}, {"de": "Zuschauer:innen", "note": "short pause before -innen"}],
  "task": "Sagen Sie: „Sie ist Journalistin, er ist Dolmetscher, und ihre Tochter will Opernsängerin werden.“"},
 real_life=[{"title": "Beim Netzwerktreffen", "context": "Zwei Teilnehmende lernen sich kennen. / Two people at a networking event.", "lines": [
   {"speaker": "Ana", "text": "Was machen Sie beruflich?"}, {"speaker": "Herr Lenz", "text": "Ich bin Dolmetscher beim Gericht. Und Sie?"},
   {"speaker": "Ana", "text": "Ich arbeite im Marketing. Was mögen Sie an Ihrem Beruf?"}, {"speaker": "Herr Lenz", "text": "Dass er so abwechslungsreich ist. Jeder Tag ist eine neue Herausforderung."},
   {"speaker": "Ana", "text": "Bei mir ist es das internationale Flair. Ich habe Kollegen aus der ganzen Welt."}]},
  {"title": "Im Ruhestand", "context": "Eine Enkelin fragt ihren Opa. / A granddaughter asks her grandfather.", "lines": [
   {"speaker": "Enkelin", "text": "Opa, was mochtest du an deinem Beruf?"}, {"speaker": "Opa", "text": "Dass ich viel reisen konnte. So habe ich die Welt kennengelernt."},
   {"speaker": "Enkelin", "text": "Und was genießt du jetzt als Rentner?"}, {"speaker": "Opa", "text": "Die Zeit! Ich bringe Kindern in der Schule Handarbeit bei."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Leidenschaft", "passion"], ["die Herausforderung", "challenge"], ["die Elternzeit", "parental leave"], ["monoton", "monotonous"], ["die Dolmetscherin", "interpreter"], ["anstreben", "to aim for"], ["die Erfindung", "invention"], ["stricken", "to knit"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Berufe", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum liebt Person 2 ihren Beruf?", "options": ["flexibel, viele Möglichkeiten, interessante Leute", "viel Geld", "wenig Arbeit"], "answer": 0, "explain": "„… sehr flexibel …“", "t": t("flexibel")},
   {"q": "Was mag der Musiker (Person 7)?", "options": ["Beruf, Hobby und Leidenschaft zugleich", "das Reisen", "das Geld"], "answer": 0, "explain": "„… zugleich mein Hobby und meine Leidenschaft …“", "t": t("Leidenschaft")},
   {"q": "Was findet der Kellner großartig?", "options": ["Trinkgeld", "die Arbeitszeiten", "das Essen"], "answer": 0, "explain": "„… Trinkgeld: großartige Erfindung.“", "t": t("großartige Erfindung")},
   {"q": "Was war für Person 23 das Beste?", "options": ["die Kollegen – früher", "das Geld", "der Chef"], "answer": 0, "explain": "„… meine Kollegen. Früher.“", "t": t("meine Kollegen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Die Opernsängerin kommt aus den USA.", "answer": True, "explain": "„Ich komme aus den USA …“", "t": t("aus den USA")},
   {"q": "Die Journalistin arbeitet gerade sehr viel.", "answer": False, "explain": "Sie ist in Elternzeit.", "t": t("Elternzeit")},
   {"q": "Person 19 ist seit drei Jahren Rentner.", "answer": False, "explain": "„… seit drei Monaten …“", "t": t("drei Monaten")},
   {"q": "Person 21 ist sich noch nicht sicher.", "answer": True, "explain": "„Ich bin mir aber noch nicht sicher.“", "t": t("noch nicht sicher")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "an + Dativ", "instruction_de": "Ergänzen Sie die Endung.", "instruction_en": "Fill in the ending.", "items": [
   {"q": "Was magst du an dein___ Beruf?", "answers": ["em"], "explain": "der Beruf → deinem."},
   {"q": "Was mögen Sie an Ihr___ Arbeit?", "answers": ["er"], "explain": "die Arbeit → Ihrer."},
   {"q": "Was mögt ihr an eur___ Job?", "answers": ["em"], "explain": "eurem."},
   {"q": "Ich mag an mein___ Studium die Freiheit.", "answers": ["em"], "explain": "das Studium → meinem."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Präteritum", "instruction_de": "Ergänzen Sie mochte, konnte oder war.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich ___ meinen Beruf sehr.", "answers": ["mochte"], "explain": "mögen → mochte."},
   {"q": "Man ___ viel reisen.", "answers": ["konnte"], "explain": "können → konnte."},
   {"q": "Das Beste ___ das Team.", "answers": ["war"], "explain": "sein → war."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "dass-Sätze", "instruction_de": "Ergänzen Sie das Verb am Ende.", "instruction_en": "Put the verb at the end.", "items": [
   {"q": "Ich mag, dass ich viele Leute ___. (kennenlernen)", "answers": ["kennenlerne"], "explain": "trennbar, im Nebensatz zusammen."},
   {"q": "Mir gefällt, dass er flexibel ___. (sein)", "answers": ["ist"], "explain": "Verb am Ende."},
   {"q": "Das Beste ist, dass ich die ganze Zeit was ___. (lernen)", "answers": ["lerne"], "explain": "Verb am Ende."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["an deinem Beruf?", "Was", "du", "magst"], "answer": "Was magst du an deinem Beruf?", "alt": []},
   {"words": ["strebst du an?", "Welchen Beruf"], "answer": "Welchen Beruf strebst du an?", "alt": []},
   {"words": ["in Elternzeit.", "Ich", "zurzeit", "bin"], "answer": "Ich bin zurzeit in Elternzeit.", "alt": ["Zurzeit bin ich in Elternzeit."]},
   {"words": ["meinen Beruf", "Ich", "sehr.", "mochte"], "answer": "Ich mochte meinen Beruf sehr.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„technisch affin“", "options": ["gut mit Technik", "gegen Technik", "kaputt"], "answer": 0, "explain": "affin = mit Neigung zu.", "t": t("affin")},
   {"q": "„Der Fortschritt ist nicht zu stoppen.“", "options": ["Die Entwicklung geht immer weiter.", "Man muss stoppen.", "Es gibt keinen Fortschritt."], "answer": 0, "explain": "= es entwickelt sich weiter.", "t": t("Fortschritt")},
   {"q": "„internationales Flair“", "options": ["internationale Atmosphäre", "internationaler Flughafen", "internationales Essen"], "answer": 0, "explain": "Flair = Atmosphäre.", "t": t("Flair")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Beruf", "instruction_de": "Schreiben Sie 80–100 Wörter: Was sind Sie von Beruf (oder was studieren Sie / was möchten Sie werden)? Was mögen Sie daran? Was ist eine Herausforderung?", "instruction_en": "Write 80–100 words about your job.",
   "items": [{"q": "Beruf – was ich mag – Herausforderung – Zukunft"}],
   "model": "Ich arbeite seit vier Jahren als Krankenpflegerin in einem Krankenhaus in Hamburg. Was ich an meinem Beruf am meisten mag, ist der Kontakt mit Menschen. Jeder Tag ist anders, also ist die Arbeit sehr abwechslungsreich. Mir gefällt auch, dass ich ein tolles Team habe – meine Kolleginnen kommen aus der ganzen Welt. Eine Herausforderung sind die Schichten: Manchmal arbeite ich nachts, und das ist anstrengend. Trotzdem ist der Beruf meine Leidenschaft. In Zukunft strebe ich eine Weiterbildung zur Stationsleiterin an. Und im Rentenalter möchte ich viel reisen."}],
 speaking_mission={"goal": "Berufe-Interview: Fragen Sie drei Personen, was sie an ihrem Beruf oder Studium mögen und welchen Beruf sie anstreben. / Job interview round.",
  "prep": ["Was bist du von Beruf?", "Was magst du an deinem Beruf?", "Was ist schwierig?"],
  "starters": ["Was magst du an deinem Beruf?", "Ich mag an meiner Arbeit, dass …", "Das Beste ist …", "Eine Herausforderung ist …", "Ich strebe … an."],
  "checklist": ["I used an + dative correctly.", "I used a dass-clause.", "I asked about goals.", "I reported others' answers."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Was magst du an ___ Beruf?", "a": "deinem"}, {"q": "Präteritum von „mögen“ (ich)?", "a": "mochte"}, {"q": "Was ist Elternzeit?", "a": "Zeit, in der Eltern für ihr Kind zu Hause bleiben"},
   {"q": "Was macht eine Dolmetscherin?", "a": "sie übersetzt mündlich"}, {"q": "Was bedeutet „anstreben“?", "a": "als Ziel haben"}, {"q": "„Gericht“ – zwei Bedeutungen?", "a": "Gericht (court) und Gericht (dish)"}],
  "can_do": ["I can say what I like about my job.", "I can describe jobs.", "I can talk about career goals.", "I can use an + dative."]},
 sprachmemo={"prompts": ["Was mögen Sie an Ihrem Beruf oder Studium?", "Welchen Beruf streben Sie an?", "Was ist eine Herausforderung in Ihrem Job?", "Was möchten Sie im Rentenalter machen?"]},
 culture_note={"title": "Elternzeit und Rente in Deutschland", "text": "In Germany, both parents can take up to three years of parental leave (Elternzeit) per child, during which their job is protected. For up to 14 months together, the state pays parental allowance (Elterngeld), usually about 65 % of previous net income. Many fathers now take at least two months. At the other end of working life, the statutory retirement age (Rentenalter) is gradually rising to 67. Many pensioners stay active – volunteering in schools, sports clubs or as reading mentors – which is exactly what the retired lady in this episode does when she teaches children to knit and sew."})
