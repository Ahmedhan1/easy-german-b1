"""ep081 – Learning German with Music | Easy German 124"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(81, "loJO4wLCZIQ", "Learning German with Music | Easy German 124", 620)
H, G, P = "Host", "Gast", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Zuschauer, und herzlich willkommen zurück bei Easy German! Wir haben diese Woche wieder einen neuen Gastmoderator.", unc("Guest's name unclear in the captions")), (H, "Woher kommst du?"), (G, "Aus Amerika. Aus den Vereinigten Staaten von Amerika."),
 (H, "Was fragst du die Menschen hier auf der Straße in Berlin?"), (G, "Also, ich frage die Leute auf der Straße in Berlin nach guter Musik, guter deutscher Musik, und auch, welche Lieder gut sind, um Deutsch zu lernen.", unc("Non-native speaker; lightly smoothed")),
 (H, "Sehr interessant. Das werdet ihr mit Sicherheit auch spannend finden: Welche deutsche Musik gibt es überhaupt, und wie kann man damit Deutsch lernen? Wir freuen uns auf deine Antworten."),
 (G, "Also, ich lerne Deutsch, und ich suche ein neues Lied auf Deutsch, um mein Deutsch zu verbessern. Kennst du einen deutschen Künstler oder ein deutsches Lied, das du empfehlen kannst?"),
 (P(1), "Von Achim Reichel: „Aloha heja he“."), (G, "Warum empfiehlst du das?"), (P(1), "Es ist eines der wenigen deutschen Lieder, die ich seit klein auf kenne. Und es hat einen sehr schönen Refrain, einen schönen Text."),
 (P(1), "„Aloha heja he“ ist kein deutsches Wort. Also doch, es ist ein deutscher Text, aber der Refrain „Aloha heja he“, den kennen ganz viele Leute. Ein Seefahrersong.", unc("Answer partly unclear")),
 (P(2), "Lena, oder die Klassiker. Ein Beispiel: ein Lied von Nena, „99 Luftballons“.", unc("ASR: 'lena klassiker … von von ihren 99 luftballons'")),
 (P(3), "Ich tue dir einfach mal den Gefallen. Also, kleine Kinder gehen mit ihren Laternen durch die Straßen, und dann singen alle zusammen im Chor: „Ich geh mit meiner Laterne, und meine Laterne mit mir. Dort oben leuchten die Sterne, hier unten leuchten wir.“", unc("Traditional song; sung partly unclearly")),
 (G, "Was sind die Kinderlieder in Deutschland?"), (P(4), "„Alle meine Entchen“."), (G, "Wie geht das?"), (P(4), "„Alle meine Entchen schwimmen auf dem See, schwimmen auf dem See …“", unc("Traditional children's song")),
 (P(5), "Mein Lieblingslied auf Deutsch: „Wie schön, dass du geboren bist, wir hätten dich sonst sehr vermisst. Wie schön, dass wir beisammen sind, wir gratulieren dir, Geburtstagskind.“", unc("Birthday song (Rolf Zuckowski); sung with mistakes in the video")),
 (G, "Und warum ist Musik so wichtig für die Welt, für die Kultur?", unc("ASR: 'für die wälder für die kultur'")),
 (P(6), "Musik, so sehe ich das, ist wie ein Gateway, wie eine Tür zwischen unserem Leben hier und der geistigen Welt, der Geisterwelt, oder dem Jenseits, oder was die Leute sich vorstellen. Es ist einfach transzendent. Es ist mehr als das normale Jetzt, hier, der Alltag. Und deswegen sehnen sich Menschen immer schon danach, und deswegen ist es so besonders für uns."),
 (G, "Wovon handeln die Lieder?"), (P(7), "Viel über Liebe. Also ich kenne viele Lieder über Liebe. Und viel über Herzschmerz.", unc("Answer partly unclear")), (P(8), "„Junimond“: „Es ist vorbei …“", unc("Song quote unclear")),
 (P(9), "Es gibt ein relativ lustiges Lied von Udo Lindenberg, das hieß „Bunte Republik Deutschland“. Das war in den 80ern, also total lange her. Da gab es schon mal Fremdenfeindlichkeit, die mehr ausgebrochen ist als sonst, sagen wir mal, in Deutschland.", unc("ASR: 'in den 90er' – the song is from 1989"))
 ,
 (P(9), "Und Lindenberg hatte ein Lied gemacht, „Bunte Republik Deutschland“, wo es aber um die Vielfalt geht und so weiter, und er hat das auf seine Art, mit lustigen Texten, sehr witzig rübergebracht. Das Krasse ist, das Wahnsinnige ist, wie das alles immer wieder aktuell wird. Es ist gar nicht lange her, und jetzt haben wir wieder solche Probleme."),
 (P(10), "Er hat auch Texte, die sehr, sehr radikal sind. Also er bringt es auf den Punkt, auch politische Sachen.", unc("Answer partly unclear")),
 (H, "Ja, liebe Zuschauer, das war es auch schon mit unserer heutigen Episode. Unser Gast ist zurück von seiner Mission, und jetzt wollen wir natürlich von dir wissen: Du bist ja ein Experte, sprichst sechs Sprachen, richtig?"), (G, "Richtig, genau."),
 (H, "Und die meisten davon hast du über Musik gelernt. Kannst du unseren Zuschauern zum Beispiel einen Tipp geben, wie man das macht?"),
 (G, "Klar. Also, ein Tipp, wie man das macht: Du kannst eine kostenlose Software herunterladen, und damit kannst du die Musik langsam, langsam hören. Und dann wird es einfacher, die Texte und die Wörter und die Aussprache besser zu lernen, besser zu üben und zu trainieren.", unc("Name of the software unclear; non-native speaker")),
 (H, "Sehr spannende Herangehensweise. Und wir bedanken uns fürs Zuschauen bei euch und wollen natürlich am Ende auch von euch wissen: Was ist denn deutsche Musik, die ihr gerne hört? Und was findet ihr einen guten Tipp, um Deutsch zu lernen, für die anderen, die Deutsch lernen? Schreibt es uns in die Kommentare! Danke fürs Zuschauen, danke dir für die Gastmoderation, und bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode with an American guest presenter who learns languages through music. Lower-case auto captions are weak, and much of the video is singing; song lines are given only where clearly recognisable. Nothing invented.", "low"),
          (0, "easyjet", "Easy German", "ASR", "high"), (86, "bmwg.de die texte für das", "(omitted)", "ASR artefact", "low"),
          (167, "wir hätten dich sonst sehr fernseher vermischt wird ist für mist fortis-m vermisst und ändern … ag co", "(omitted)", "Garbled singing", "low"),
          (210, "gut dass er gute stimme … keine ahnung singen dank … perfekt und welchen lied von ihm passen sophie ist okay und warum warum machst du diese sätze", "(omitted)", "Unintelligible", "low"),
          (315, "viel war kehrt schweren herzens hast du jetzt herrscht herzberg hat matratzen herzschmerz", "Und viel über Herzschmerz.", "ASR; garbled song titles omitted", "low"), (338, "es ist bei 22 war sehr gute stimme", "(omitted)", "Unclear", "low"),
          (425, "singapur wie serbien und deutschland ist ist lustig … in seiner bodenlosen loden hose …", "(omitted)", "Garbled quotation of song lyrics", "low"),
          (527, "mimik method kam … viele kurses kurse für ausbrachen zu lernen", "(omitted)", "Guest's commercial website plug omitted", "high")]:
    c.log(*a)
V = c.vocab
V("Gastmoderation", "Nomen", "guest presenting", "danke dir für die Gastmoderation", "Danke für die tolle Gastmoderation!", article="die", plural="die Gastmoderationen", level="extra", group="Medien", note="der Gastmoderator (chapter 77)")
V("Lied", "Nomen", "song", "welche Lieder gut sind, um Deutsch zu lernen", "Kennst du ein deutsches Lied?", article="das", plural="die Lieder", group="Musik")
V("verbessern", "Verb", "to improve", "um mein Deutsch zu verbessern", "Ich möchte meine Aussprache verbessern.", group="Lernen", forms="verbessert – hat verbessert", note="die Verbesserung")
V("Künstler", "Nomen", "artist", "Kennst du einen deutschen Künstler", "Er ist ein bekannter Künstler.", article="der", plural="die Künstler", group="Musik", note="die Künstlerin")
V("seit klein auf", "Ausdruck", "since childhood", "die ich seit klein auf kenne", "Ich spiele seit klein auf Klavier.", level="expression", group="Zeit", note="auch: von klein auf")
V("Refrain", "Nomen", "chorus, refrain", "Und es hat einen sehr schönen Refrain", "Den Refrain kann jeder mitsingen.", article="der", plural="die Refrains", group="Musik")
V("jemandem einen Gefallen tun", "Ausdruck", "to do someone a favour", "Ich tue dir einfach mal den Gefallen.", "Kannst du mir einen Gefallen tun?", level="expression", group="Kommunikation")
V("Laterne", "Nomen", "lantern", "kleine Kinder gehen mit ihren Laternen durch die Straßen", "Im November basteln Kinder Laternen.", article="die", plural="die Laternen", group="Tradition")
V("Chor", "Nomen", "choir", "und dann singen alle zusammen im Chor", "Sie singt in einem Chor.", article="der", plural="die Chöre", group="Musik")
V("leuchten", "Verb", "to shine, to glow", "Dort oben leuchten die Sterne", "Die Lichter leuchten in der Nacht.", group="Tradition", forms="leuchtet – hat geleuchtet")
V("Kinderlied", "Nomen", "children's song", "Was sind die Kinderlieder in Deutschland?", "Dieses Kinderlied kennt jedes Kind.", article="das", plural="die Kinderlieder", group="Musik")
V("Entchen", "Nomen", "duckling", "„Alle meine Entchen“", "Auf dem Teich schwimmen Entchen.", article="das", plural="die Entchen", group="Tradition", note="die Ente + -chen")
V("beisammen", "Adv.", "together", "Wie schön, dass wir beisammen sind", "Die ganze Familie ist beisammen.", level="extra", group="Familie")
V("gratulieren", "Verb + Dat.", "to congratulate", "wir gratulieren dir, Geburtstagskind", "Ich gratuliere dir zum Geburtstag!", group="Familie", forms="gratuliert – hat gratuliert")
V("vermissen", "Verb", "to miss", "wir hätten dich sonst sehr vermisst", "Ich vermisse meine Familie.", group="Gefühle", forms="vermisst – hat vermisst")
V("Jenseits", "Nomen", "the afterlife, the beyond", "oder dem Jenseits", "Glaubst du an ein Jenseits?", article="das", plural="(kein Plural)", level="extra", group="Denken")
V("transzendent", "Adj.", "transcendent", "Es ist einfach transzendent.", "Musik kann eine transzendente Erfahrung sein.", level="extra", group="Denken")
V("sich sehnen nach", "Verb, reflexiv + Dat.", "to long for", "Und deswegen sehnen sich Menschen immer schon danach", "Ich sehne mich nach Sonne.", group="Gefühle", forms="sehnt sich – hat sich gesehnt", note="die Sehnsucht")
V("handeln von", "Verb + Dat.", "to be about", "Wovon handeln die Lieder?", "Der Film handelt von einer Familie.", group="Musik", forms="handelt – hat gehandelt")
V("Herzschmerz", "Nomen", "heartache", "Und viel über Herzschmerz.", "Das Lied ist voller Herzschmerz.", article="der", plural="(kein Plural)", group="Gefühle")
V("Fremdenfeindlichkeit", "Nomen", "xenophobia", "Da gab es schon mal Fremdenfeindlichkeit", "Wir müssen gegen Fremdenfeindlichkeit kämpfen.", article="die", plural="(kein Plural)", group="Gesellschaft", note="fremdenfeindlich")
V("ausbrechen", "Verb, trennbar", "to break out", "die mehr ausgebrochen ist als sonst", "Ein Feuer ist ausgebrochen.", group="Gesellschaft", forms="bricht aus – ist ausgebrochen")
V("rüberbringen", "Verb, trennbar (ugs.)", "to get across, to convey", "mit lustigen Texten, sehr witzig rübergebracht", "Sie kann komplizierte Themen gut rüberbringen.", group="Kommunikation", forms="bringt rüber – hat rübergebracht")
V("aktuell", "Adj.", "current, topical", "wie das alles immer wieder aktuell wird", "Das Thema ist sehr aktuell.", group="Gesellschaft", note="Achtung: aktuell ≠ actual")
V("auf den Punkt bringen", "Ausdruck", "to get to the point", "Also er bringt es auf den Punkt", "Kannst du es kurz auf den Punkt bringen?", level="expression", group="Kommunikation")
V("Aussprache", "Nomen", "pronunciation", "die Texte und die Wörter und die Aussprache besser zu lernen", "Deine Aussprache ist sehr gut.", article="die", plural="(kein Plural)", group="Lernen", note="aussprechen")
V("Herangehensweise", "Nomen", "approach", "Sehr spannende Herangehensweise.", "Jeder hat eine andere Herangehensweise.", article="die", plural="die Herangehensweisen", level="extra", group="Lernen")
V("herunterladen", "Verb, trennbar", "to download", "Du kannst eine kostenlose Software herunterladen", "Ich lade die App herunter.", group="Technik", forms="lädt herunter – hat heruntergeladen", note="ugs.: runterladen")
c.grammar_lib("um_zu", ["um mein Deutsch zu verbessern", "welche Lieder gut sind, um Deutsch zu lernen", "um Deutsch zu lernen"],
 new=["Ich höre deutsche Musik, um mein Hörverstehen zu verbessern.", "Sie singt mit, um die Aussprache zu üben.", "Ich lese die Texte, um die Wörter zu verstehen."],
 note="Learning goals with um … zu: Ich höre Lieder, um Deutsch zu lernen.",
 title_en="Review: Lieder hören, um Deutsch zu lernen")
c.grammar_new("handeln_von", "Inhalte beschreiben: handeln von, es geht um", "Describing content: handeln von, es geht um",
 "To say what a song, film or book is about: Das Lied handelt von + Dativ (… handelt von der Liebe). Es geht um + Akkusativ (In dem Lied geht es um die Vielfalt). Questions: Wovon handelt das Lied? Worum geht es? Also: Das Lied ist über … (colloquial), Der Text beschreibt …",
 {"head": ["Frage", "Antwort", "Kasus"], "rows": [["Wovon handelt das Lied?", "Es handelt von Herzschmerz.", "von + Dativ"], ["Worum geht es?", "Es geht um die Vielfalt.", "um + Akkusativ"], ["Was beschreibt der Text?", "Er beschreibt einen Laternenumzug.", "Akkusativ"]]},
 ["Wovon handeln die Lieder?", "wo es aber um die Vielfalt geht", "Und viel über Herzschmerz."],
 ["Das Lied handelt von einem Seefahrer.", "In dem Film geht es um eine Familie.", "Worum geht es in deinem Lieblingslied?"],
 "handeln von (no 'es'): Das Lied handelt von … / es geht um (always with 'es'): Es geht um …",
 [{"q": "Das Lied handelt ___ der Liebe.", "a": "von"}, {"q": "Es geht ___ die Vielfalt.", "a": "um"}, {"q": "___ handelt der Film?", "a": "Wovon"}])
c.grammar_lib("konj2_verg", ["wir hätten dich sonst sehr vermisst", "Und die meisten davon hast du über Musik gelernt."],
 new=["Ohne dich hätten wir keinen Spaß gehabt.", "Ich hätte das Lied gern früher gekannt.", "Ohne Musik hätte ich nie Spanisch gelernt."],
 note="hätte + Partizip II for unreal past: wir hätten dich sonst vermisst = otherwise we would have missed you.",
 title_en="Wir hätten dich sonst vermisst")
t = c.t
c.write(
 title_de="Deutsch lernen mit Musik", title_en="Learning German with music",
 hook="An American guest presenter who speaks six languages asks Berliners for German songs to learn with: sea shanties, '99 Luftballons', lantern songs for St Martin's Day, 'Alle meine Entchen', a birthday song – and Udo Lindenberg's political songs. One man explains why music is a door to 'something more than everyday life'.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann über Musik und Lieder sprechen.", "en": "I can talk about music and songs."},
  {"de": "Ich kann sagen, wovon ein Lied handelt.", "en": "I can say what a song is about."},
  {"de": "Ich kenne einige deutsche Kinderlieder und Traditionen.", "en": "I know some German children's songs and traditions."},
  {"de": "Ich kann Lerntipps geben.", "en": "I can give learning tips."}],
 toc={"kommunikation": ["Lieder empfehlen", "Inhalte beschreiben", "Lerntipps geben"], "wortschatz": ["Musik", "Tradition", "Gefühle"], "grammatik": ["um Deutsch zu lernen", "handeln von / es geht um", "hätten … vermisst"], "aussprache": ["Mit Liedern die Aussprache üben"], "landeskunde": "Sankt Martin und Laternenumzüge", "film": "Learning German with Music"},
 meet_episode={"intro": "An American polyglot, who learned most of his six languages through music, asks people in Berlin which German songs are good for learners. Many people sing for him.",
  "speakers": [], "format": "Street interviews with singing.",
  "before_watch": ["Do you listen to German music?", "Which children's songs do you know from your country?", "Can music help to learn a language?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the guest from?", "options": ["The USA", "England", "Australia"], "answer": 0},
   {"q": "What do many people do?", "options": ["They sing songs", "They play guitar", "They dance"], "answer": 0},
   {"q": "How many languages does the guest speak?", "options": ["Six", "Two", "Ten"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 1 recommend 'Aloha heja he'?", "options": ["Known since childhood, nice chorus", "It's new", "It's very political"], "answer": 0, "t": t("seit klein auf")},
   {"q": "When do children sing the lantern song?", "options": ["When they walk through the streets with lanterns", "At Christmas", "On birthdays"], "answer": 0, "t": t("Laternen")},
   {"q": "What is music, according to Person 6?", "options": ["A door to a spiritual world", "Just entertainment", "A business"], "answer": 0, "t": t("transzendent")},
   {"q": "What is Lindenberg's 'Bunte Republik Deutschland' about?", "options": ["Diversity, against xenophobia", "Love", "Football"], "answer": 0, "t": t("Vielfalt")},
   {"q": "What is the guest's learning tip?", "options": ["Use software to play music slowly", "Read grammar books", "Watch films without subtitles"], "answer": 0, "t": t("langsam, langsam")}]}},
 vocab_map={"title": "Musik", "groups": [
   {"label": "Musik", "items": ["das Lied", "der Künstler", "der Refrain", "der Chor", "das Kinderlied", "handeln von", "der Herzschmerz", "die Gastmoderation"]},
   {"label": "Tradition und Familie", "items": ["die Laterne", "leuchten", "das Entchen", "beisammen", "gratulieren", "vermissen", "seit klein auf"]},
   {"label": "Gefühle und Denken", "items": ["sich sehnen nach", "das Jenseits", "transzendent"]},
   {"label": "Gesellschaft und Lernen", "items": ["die Fremdenfeindlichkeit", "ausbrechen", "aktuell", "rüberbringen", "auf den Punkt bringen", "verbessern", "die Aussprache", "die Herangehensweise", "herunterladen", "jemandem einen Gefallen tun"]}]},
 pronunciation={"focus": "Mit Liedern die Aussprache üben", "explanation": "Songs help with rhythm and vowel length because sung syllables are stretched. In 'Alle meine Entchen schwimmen auf dem See', listen to the long e in See [zeː] and the short e in Entchen [ˈɛntçən]. In 'Laterne' and 'Sterne' the e at the end is a weak schwa [ə]. Sing slowly, then faster.",
  "items": [{"de": "See", "note": "long e [eː]"}, {"de": "Entchen", "note": "short e, ich-sound"}, {"de": "Laterne / Sterne", "note": "final -e = [ə]"}, {"de": "leuchten", "note": "eu = [ɔʏ̯]"}],
  "task": "Singen oder sprechen Sie langsam: „Ich geh mit meiner Laterne, und meine Laterne mit mir.“"},
 real_life=[{"title": "Musiktipp", "context": "Zwei Lernende im Sprachkurs. / Two learners.", "lines": [
   {"speaker": "Paolo", "text": "Kennst du ein deutsches Lied, das du empfehlen kannst?"}, {"speaker": "Yuki", "text": "Ja, „99 Luftballons“ von Nena. Den Refrain kann jeder mitsingen."},
   {"speaker": "Paolo", "text": "Wovon handelt das Lied?"}, {"speaker": "Yuki", "text": "Es geht um Luftballons, die einen Krieg auslösen. Es ist ein Lied gegen den Krieg."},
   {"speaker": "Paolo", "text": "Spannend! Ich höre es mir an, um meine Aussprache zu verbessern."}]},
  {"title": "Geburtstag", "context": "In der Familie. / In the family.", "lines": [
   {"speaker": "Oma", "text": "Wie schön, dass wir alle beisammen sind!"}, {"speaker": "Kind", "text": "Singen wir jetzt das Geburtstagslied?"},
   {"speaker": "Oma", "text": "Natürlich! Wir gratulieren dir! Ohne dich hätten wir heute keinen Grund zu feiern."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["das Lied", "song"], ["der Refrain", "chorus"], ["die Laterne", "lantern"], ["vermissen", "to miss"], ["gratulieren", "to congratulate"], ["die Aussprache", "pronunciation"], ["herunterladen", "to download"], ["der Herzschmerz", "heartache"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Lieder", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was sucht der Gast?", "options": ["deutsche Lieder zum Deutschlernen", "ein Konzert", "einen Gitarrenlehrer"], "answer": 0, "explain": "„… um mein Deutsch zu verbessern.“", "t": t("Deutsch zu verbessern")},
   {"q": "Welches Lied von Nena wird genannt?", "options": ["„99 Luftballons“", "„Junimond“", "„Aloha heja he“"], "answer": 0, "explain": "„… „99 Luftballons“.“", "t": t("99 Luftballons")},
   {"q": "Wovon handeln viele Lieder laut Person 7?", "options": ["von Liebe und Herzschmerz", "vom Wetter", "von Politik"], "answer": 0, "explain": "„Viel über Liebe …“", "t": t("über Liebe")},
   {"q": "Wie wurde der Gast mehrsprachig?", "options": ["vor allem über Musik", "durch Kurse", "durch Reisen"], "answer": 0, "explain": "„… die meisten davon hast du über Musik gelernt.“", "t": t("über Musik gelernt")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "„Aloha heja he“ ist ein Seefahrersong.", "answer": True, "explain": "„Ein Seefahrersong.“", "t": t("Seefahrersong")},
   {"q": "Person 6 sagt, Musik ist nur Unterhaltung.", "answer": False, "explain": "„… mehr als das normale Jetzt …“", "t": t("Alltag")},
   {"q": "Person 9 findet das Thema von Lindenberg heute wieder aktuell.", "answer": True, "explain": "„… wie das alles immer wieder aktuell wird.“", "t": t("aktuell")},
   {"q": "Der Gast empfiehlt, Musik schneller zu hören.", "answer": False, "explain": "Er empfiehlt: langsam hören.", "t": t("langsam, langsam")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "handeln von / es geht um", "instruction_de": "Ergänzen Sie von, um oder Wovon.", "instruction_en": "Fill in.", "items": [
   {"q": "___ handeln die Lieder?", "answers": ["Wovon"], "explain": "wo(r) + von."},
   {"q": "Das Lied handelt ___ einem Seefahrer.", "answers": ["von"], "explain": "handeln von + Dativ."},
   {"q": "In dem Lied geht es ___ die Vielfalt.", "answers": ["um"], "explain": "es geht um + Akkusativ."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "um … zu", "instruction_de": "Ergänzen Sie die Infinitivgruppe.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich höre Musik, um mein Deutsch zu ___. (verbessern)", "answers": ["verbessern"], "explain": "zu + Infinitiv."},
   {"q": "Ich lade die Software herunter, um die Musik langsam ___ hören.", "answers": ["zu"], "explain": "zu + Infinitiv."},
   {"q": "Sie singt mit, ___ die Aussprache zu üben.", "answers": ["um"], "explain": "um … zu."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II Vergangenheit", "instruction_de": "Ergänzen Sie hätten oder hätte.", "instruction_en": "Fill in.", "items": [
   {"q": "Wir ___ dich sonst sehr vermisst.", "answers": ["hätten"], "explain": "wir hätten."},
   {"q": "Ich ___ das Lied gern früher gekannt.", "answers": ["hätte"], "explain": "ich hätte."},
   {"q": "Ohne Musik ___ er nie sechs Sprachen gelernt.", "answers": ["hätte"], "explain": "er hätte."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["empfehlen?", "Kannst du", "ein Lied"], "answer": "Kannst du ein Lied empfehlen?", "alt": []},
   {"words": ["von Herzschmerz.", "Das Lied", "handelt"], "answer": "Das Lied handelt von Herzschmerz.", "alt": []},
   {"words": ["seit klein auf.", "Ich", "das Lied", "kenne"], "answer": "Ich kenne das Lied seit klein auf.", "alt": []},
   {"words": ["den Gefallen.", "Ich", "dir", "tue"], "answer": "Ich tue dir den Gefallen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Er bringt es auf den Punkt.“", "options": ["Er sagt es klar und direkt.", "Er schreibt einen Punkt.", "Er ist pünktlich."], "answer": 0, "explain": "= präzise sagen.", "t": t("auf den Punkt")},
   {"q": "„Er hat das witzig rübergebracht.“", "options": ["Er hat es lustig vermittelt.", "Er hat es getragen.", "Er hat es verkauft."], "answer": 0, "explain": "rüberbringen = vermitteln.", "t": t("rübergebracht")},
   {"q": "„aktuell“", "options": ["im Moment wichtig", "tatsächlich", "alt"], "answer": 0, "explain": "aktuell ≠ actual.", "t": t("aktuell")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Lied", "instruction_de": "Schreiben Sie 80–100 Wörter: Stellen Sie ein Lied vor (deutsch oder aus Ihrem Land). Wovon handelt es? Warum mögen Sie es? Hilft Musik Ihnen beim Lernen?", "instruction_en": "Write 80–100 words presenting a song.",
   "items": [{"q": "Lied – Inhalt – Gefühl – Lernen"}],
   "model": "Mein Lieblingslied auf Deutsch ist „Junimond“ von Rio Reiser. Ich habe es vor zwei Jahren im Radio gehört und war sofort begeistert. Das Lied handelt von Herzschmerz: Eine Liebe ist vorbei, und der Sänger beschreibt, wie sich alles verändert hat. Der Refrain ist einfach und schön, deshalb kann man ihn gut mitsingen. Ich höre das Lied oft, um meine Aussprache zu verbessern. Zuerst lese ich den Text, dann singe ich langsam mit. Ich glaube, mit Musik lernt man Wörter leichter, weil man sie mit Gefühlen verbindet."}],
 speaking_mission={"goal": "Musikrunde: Jede Person stellt ein Lied in einer Minute vor und erklärt, wovon es handelt. / Present a song.",
  "prep": ["Wie heißt das Lied? Wer singt es?", "Wovon handelt es?", "Warum magst du es?"],
  "starters": ["Ich möchte euch … vorstellen.", "Das Lied handelt von …", "Es geht um …", "Ich kenne es seit klein auf.", "Ich höre es, um … zu …"],
  "checklist": ["I used handeln von / es geht um.", "I used um … zu.", "I explained my feelings.", "I spoke for one minute."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Das Lied handelt ___ Liebe.", "a": "von"}, {"q": "Es geht ___ die Vielfalt.", "a": "um"}, {"q": "Was ist ein Refrain?", "a": "der Teil, der sich im Lied wiederholt"},
   {"q": "Wann gehen Kinder mit Laternen?", "a": "im November, an Sankt Martin"}, {"q": "Wir ___ dich sonst vermisst.", "a": "hätten"}, {"q": "Was bedeutet „aktuell“?", "a": "jetzt wichtig, gegenwärtig"}],
  "can_do": ["I can talk about songs.", "I can say what a song is about.", "I know German children's songs.", "I can give learning tips."]},
 sprachmemo={"prompts": ["Welches deutsche Lied kennen Sie?", "Wovon handelt Ihr Lieblingslied?", "Welche Kinderlieder gibt es in Ihrem Land?", "Hilft Ihnen Musik beim Sprachenlernen?"]},
 culture_note={"title": "Sankt Martin und Laternenumzüge", "text": "On or around 11 November, children all over Germany walk through the streets with home-made lanterns in the dark, singing songs such as 'Ich geh mit meiner Laterne' or 'Laterne, Laterne, Sonne, Mond und Sterne'. The tradition remembers Saint Martin, a Roman soldier who, according to legend, cut his cloak in half to share it with a freezing beggar. In many towns a rider on a horse dressed as Martin leads the procession, and afterwards there is a bonfire and sweet bread (Weckmann or Stutenkerl). Children's songs like these are a great way for learners to practise German rhythm and pronunciation."})
