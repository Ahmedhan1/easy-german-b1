"""ep068 – What do you like about Berlin? | Easy German 35"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(68, "7ZIem4SQdFU", "What do you like about Berlin? | Easy German 35", 246)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo! Wir sind heute in Berlin für eine neue Folge Easy German, und wir werden jetzt durch das sommerliche Berlin spazieren und die Leute fragen, was sie an dieser Stadt lieben oder auch hassen."),
 (P(1), "Was ich an Berlin liebe? Ja, die ganzen Cafés, das kann ich sagen. Mit den ganzen tollen Torten und Kuchen."), (P(2), "Die Kultur, ganz einfach, und die Musik."), (P(3), "Die Flüsse, die Ufer und die Seen. Die Radwege.", unc("ASR: 'und die sehen die Radwege'")),
 (P(4), "Die Leute, die Menschen, die Stadt. Ja, und die ganzen kleinen Straßen und Cafés, und dass es in Berlin immer was zu entdecken gibt. Ich wohne jetzt schon so lange hier, und ich entdecke immer wieder neue Sachen."),
 (P(5), "Alles. Einfach alles."), (I, "Und was hasst du denn an Berlin?"), (P(5), "Nichts."), (I, "Und du, magst du Berlin?"), (P(6), "Ja, ja."), (I, "Und was ist besonders schön an Berlin?"), (P(6), "Der Sommer."),
 (P(7), "Der Sommer jetzt, das Wetter ist auch schön. Dieser Winter war hässlich, aber ja. Spaß, ganz viele interessante Leute, und es ist alles neu für mich. Mir gefällt Berlin.", unc("Non-native speaker; lightly smoothed")),
 (I, "Was magst du an Berlin?"), (P(8), "Na ja, das Potenzial der Stadt."), (I, "Was macht das aus?"), (P(8), "Die Diversität der Kultur. Das ist eine Multikulti-Stadt.", unc("ASR: 'ein Multikulti statt ist Wissen'")),
 (I, "Und gibt es was, was du nicht magst an Berlin?"), (P(8), "Eigentlich nicht. Vielleicht der Boden. Aber sonst nicht so.", unc("Answer partly unclear")), (P(9), "Der Hundedreck ist unglaublich. Es gibt bestimmt tonnenweise davon in Berlin.", unc("ASR: 'die hundecheiße ist unglaublich GI bestimmt tonnenweise'; vulgar word replaced")),
 (P(10), "Wenn ich weit, weit weg muss von Berlin, das finde ich nicht gut. Wenn ich zurückkomme, freue ich mich."),
 (P(11), "Was ich nicht mag, natürlich: den Winter in Berlin. Der ist echt übel. Das ist im Süden besser, da gibt es dann die Berge und richtig Schnee. Berlin hat keine Berge."),
 (P(11), "Und was ich auch nicht mag, ist, dass die Stadt aktuell sehr überlaufen ist, sehr trendy geworden ist, und alle wollen nach Berlin, und das nervt ein bisschen. Weil so ein bisschen Ausverkaufsstimmung ist: dass diese ganzen Refugien verloren gehen, jede Lücke zugebaut wird, das Geld immer mehr eine Rolle spielt, die Mieten steigen. Na ja, die Arbeitsverhältnisse, und so wenig Geld."),
 (I, "Und was macht ihr heute noch in Berlin?"), (P(12), "Ich gehe heute zu meinem Bruder, und einfach nur abhängen. Ja, ich schenke ihm was. Guck mal!"),
 (P(12), "Ich habe ihm gerade hier dieses Buch gekauft: „Wurzelbürste und Sodaseife – Haushaltspflege auf Großmutters Art“. Und da stehen Sachen drin wie: Pflanzen gehören nicht ins Schlafzimmer, denn viele Arten verschlechtern die Luft.", unc("Book title reconstructed from the captions")),
 (I, "Was mögen Sie an Berlin?"), (P(13), "Alles."), (I, "Alles? Und was besonders?"), (P(13), "Ja, diese Vielfalt hier, vor allen Dingen in Kreuzberg. Total toll, macht totalen Spaß."), (I, "Vielfältigkeit. Und was ist Vielfältigkeit?"),
 (P(13), "Einfach die vielen, vielen Angebote, die man wahrnehmen kann. Wenn man durch Paris geht, sind 300 Meter lang die Gebäude alle gleich. Hier ist alles anders.", unc("ASR: 'die Gebäude schauen alle gleich aus'")),
 (I, "Was magst du an Berlin?"), (P(14), "An Berlin? Die Musik."), (I, "Ja? Etwas, was du nicht magst?"), (P(14), "Nein. Alles ja perfekt."), (I, "Wo kommst du her?"), (P(14), "Dänemark."), (I, "Und welche Musik?"),
 (P(14), "So hier Techno, Deep House. Beim Techno bin ich nicht so der Fan von so hartem Stuff, aber so alles andere. Hip-Hop finde ich auch cool.", unc("ASR: 'so harten bergin stuff'")),
 (P(15), "Ich liebe eigentlich alles an Berlin."),
]
for a in [(0, "(whole video)", "(edited)", "Short summer episode in Berlin; auto-generated captions of mixed quality, unclear passages flagged.", "medium"),
          (17, "Kaffees", "Cafés", "ASR", "high"), (90, "die hundecheiße", "Der Hundedreck", "Vulgar word replaced by a neutral synonym", "high"),
          (126, "ausverkaufstimmung", "Ausverkaufsstimmung", "ASR", "high"), (174, "Merlin", "Berlin", "ASR", "high"),
          (237, "Berlin was geht sch guten Tag kriminalpizei alles klar", "(omitted)", "Unclear closing joke during music", "low")]:
    c.log(*a)
V = c.vocab
V("sommerlich", "Adj.", "summery", "durch das sommerliche Berlin spazieren", "Heute ist es richtig sommerlich.", group="Wetter", note="der Sommer")
V("hassen", "Verb", "to hate", "was sie an dieser Stadt lieben oder auch hassen", "Ich hasse Montage.", group="Meinung", forms="hasst – hat gehasst", note="der Hass")
V("Torte", "Nomen", "gateau, layered cake", "Mit den ganzen tollen Torten und Kuchen.", "Zum Geburtstag gibt es eine Schokoladentorte.", article="die", plural="die Torten", group="Essen")
V("Ufer", "Nomen", "bank, shore", "Die Flüsse, die Ufer und die Seen.", "Wir sitzen am Ufer der Spree.", article="das", plural="die Ufer", group="Natur")
V("Radweg", "Nomen", "cycle path", "Die Radwege.", "In Münster gibt es viele Radwege.", article="der", plural="die Radwege", group="Stadt")
V("entdecken", "Verb", "to discover", "und dass es in Berlin immer was zu entdecken gibt", "Ich habe ein neues Café entdeckt.", group="Stadt", forms="entdeckt – hat entdeckt", note="die Entdeckung")
V("hässlich", "Adj.", "ugly; (weather) horrible", "Dieser Winter war hässlich", "Das Gebäude ist ziemlich hässlich.", group="Meinung", note="Gegenteil: schön")
V("Potenzial", "Nomen", "potential", "Na ja, das Potenzial der Stadt.", "Die Idee hat großes Potenzial.", article="das", plural="die Potenziale", group="Stadt")
V("ausmachen", "Verb, trennbar", "to make up, to characterise", "Was macht das aus?", "Was macht eine gute Stadt aus?", group="Meinung", forms="macht aus – hat ausgemacht")
V("Diversität", "Nomen", "diversity", "Die Diversität der Kultur.", "Die Diversität in der Stadt ist groß.", article="die", plural="(kein Plural)", group="Gesellschaft", note="= die Vielfalt")
V("Multikulti", "Nomen (ugs.)", "multiculturalism", "Das ist eine Multikulti-Stadt.", "Unser Viertel ist sehr multikulti.", article="das", plural="(kein Plural)", group="Gesellschaft", note="multikulturell (chapter 62)")
V("tonnenweise", "Adv. (ugs.)", "tons of", "Es gibt bestimmt tonnenweise davon in Berlin.", "Er hat tonnenweise Bücher.", level="extra", group="Mengen")
V("übel", "Adj.", "bad, nasty", "Der ist echt übel.", "Mir ist übel. – Das ist echt übel!", group="Meinung", note="mir ist übel = I feel sick")
V("überlaufen", "Adj.", "overcrowded", "dass die Stadt aktuell sehr überlaufen ist", "Im Sommer ist der Strand völlig überlaufen.", group="Stadt")
V("nerven", "Verb (ugs.)", "to annoy, to get on one's nerves", "und das nervt ein bisschen", "Der Lärm nervt mich.", group="Meinung", forms="nervt – hat genervt")
V("Stimmung", "Nomen", "mood, atmosphere", "Weil so ein bisschen Ausverkaufsstimmung ist", "Die Stimmung auf dem Konzert war super.", article="die", plural="die Stimmungen", group="Gefühle", note="der Ausverkauf = sell-out")
V("verloren gehen", "Verb", "to get lost, to disappear", "dass diese ganzen Refugien verloren gehen", "Mein Koffer ist verloren gegangen.", group="Stadt", forms="geht verloren – ist verloren gegangen")
V("Lücke", "Nomen", "gap", "jede Lücke zugebaut wird", "Zwischen den Häusern ist eine Lücke.", article="die", plural="die Lücken", group="Stadt")
V("eine Rolle spielen", "Ausdruck", "to play a role, to matter", "das Geld immer mehr eine Rolle spielt", "Das Alter spielt keine Rolle.", level="expression", group="Gesellschaft")
V("steigen", "Verb", "to rise", "die Mieten steigen", "Die Preise steigen jedes Jahr.", group="Geld", forms="steigt – ist gestiegen", note="Gegenteil: sinken")
V("abhängen", "Verb, trennbar (ugs.)", "to hang out", "und einfach nur abhängen", "Am Wochenende hängen wir im Park ab.", group="Freizeit", forms="hängt ab – hat abgehangen")
V("schenken", "Verb", "to give (as a present)", "Ja, ich schenke ihm was.", "Was schenkst du deiner Mutter?", group="Freizeit", forms="schenkt – hat geschenkt", note="das Geschenk")
V("verschlechtern", "Verb", "to make worse", "denn viele Arten verschlechtern die Luft", "Das Wetter hat sich verschlechtert.", group="Natur", forms="verschlechtert – hat verschlechtert", note="Gegenteil: verbessern")
V("Vielfalt", "Nomen", "variety, diversity", "Ja, diese Vielfalt hier, vor allen Dingen in Kreuzberg.", "Ich liebe die Vielfalt der Restaurants.", article="die", plural="(kein Plural)", group="Gesellschaft", note="vielfältig; die Vielfältigkeit")
V("Angebot", "Nomen", "offer; range of things on offer", "Einfach die vielen, vielen Angebote", "Das kulturelle Angebot in Berlin ist riesig.", article="das", plural="die Angebote", group="Stadt")
V("wahrnehmen", "Verb, trennbar", "to take up (an offer); to perceive", "die man wahrnehmen kann", "Ich nehme das Angebot gern wahr.", group="Stadt", forms="nimmt wahr – hat wahrgenommen")
V("Gebäude", "Nomen", "building", "sind 300 Meter lang die Gebäude alle gleich", "Das Gebäude ist 100 Jahre alt.", article="das", plural="die Gebäude", group="Stadt")
V("Fan", "Nomen", "fan", "Beim Techno bin ich nicht so der Fan von so hartem Stuff", "Ich bin ein großer Fan von Hip-Hop.", article="der", plural="die Fans", group="Musik", note="nicht so der Fan von … sein (ugs.) = nicht so mögen")
c.grammar_lib("mehrdeutige_verben", ["Was macht das aus?", "die man wahrnehmen kann", "und einfach nur abhängen"],
 new=["Was macht für dich einen guten Freund aus?", "Mach bitte das Licht aus!", "Das hängt vom Wetter ab."],
 note="ausmachen: 1) characterise (Was macht Berlin aus?) 2) switch off (das Licht ausmachen) 3) arrange (einen Termin ausmachen). abhängen: 1) hang out (ugs.) 2) depend on (abhängen von).",
 title_en="Verbs with several meanings: ausmachen, abhängen")
c.grammar_lib("passiv", ["jede Lücke zugebaut wird", "dass diese ganzen Refugien verloren gehen"],
 new=["Überall wird gebaut.", "Alte Häuser werden renoviert.", "Die Mieten werden erhöht."],
 note="Process passive (werden + Partizip II) describes what is happening to the city without naming who does it: Jede Lücke wird zugebaut.",
 title_en="Review: the passive – Jede Lücke wird zugebaut")
c.grammar_new("mag_nicht_stoert", "Positives und Negatives über einen Ort sagen", "Saying what you like and dislike about a place",
 "Positive: Was ich an Berlin liebe, ist / sind … Mir gefällt … Besonders schön ist … Es gibt immer was zu entdecken. Negative: Was ich nicht mag, ist … Das nervt (ein bisschen). Der Winter ist echt übel. Ein Nachteil ist, dass … Notice the structure 'Was ich (nicht) mag, ist …' – a was-clause as the subject, followed by ist.",
 {"head": ["positiv", "negativ"], "rows": [["Was ich an Berlin liebe, ist die Vielfalt.", "Was ich nicht mag, ist der Winter."], ["Mir gefällt Berlin.", "Das nervt ein bisschen."], ["Besonders schön ist der Sommer.", "Der Winter ist echt übel."], ["Es gibt immer was zu entdecken.", "Die Stadt ist sehr überlaufen."]]},
 ["Was ich an Berlin liebe? Ja, die ganzen Cafés, das kann ich sagen.", "Was ich nicht mag, natürlich: den Winter in Berlin.", "und das nervt ein bisschen"],
 ["Was ich an meiner Stadt liebe, sind die Parks.", "Was mich stört, ist der Verkehr.", "Besonders schön finde ich die Altstadt."],
 "Was ich mag, ist … / sind … – the verb agrees with what follows: Was ich mag, sind die Cafés.",
 [{"q": "Was ich an Berlin liebe, ___ die Vielfalt.", "a": "ist"}, {"q": "Was ich mag, ___ die Cafés.", "a": "sind"}, {"q": "Der Lärm ___ mich. (nerven)", "a": "nervt"}])
t = c.t
c.write(
 title_de="Was magst du an Berlin?", title_en="What do you like about Berlin?",
 hook="Cafés with cakes, rivers and lakes, music and the diversity of Kreuzberg – but also dog dirt, an awful winter, rising rents and a city that has become 'too trendy'. A summer walk through Berlin.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann sagen, was ich an einer Stadt mag und nicht mag.", "en": "I can say what I like and dislike about a city."},
  {"de": "Ich kann über Probleme in Großstädten sprechen.", "en": "I can talk about problems in big cities."},
  {"de": "Ich kann Sätze mit „Was ich mag, ist …“ bilden.", "en": "I can form sentences with 'Was ich mag, ist …'."},
  {"de": "Ich kenne Verben mit mehreren Bedeutungen.", "en": "I know verbs with several meanings."}],
 toc={"kommunikation": ["eine Stadt bewerten", "über Veränderungen sprechen", "Geschenke beschreiben"], "wortschatz": ["Stadt", "Gesellschaft", "Meinung"], "grammatik": ["ausmachen, abhängen", "Passiv: Jede Lücke wird zugebaut", "Was ich mag, ist …"], "aussprache": ["Fremdwörter auf -tät und -al"], "landeskunde": "Gentrifizierung in Berlin", "film": "What do you like about Berlin?"},
 meet_episode={"intro": "A short episode on a summer day in Berlin: people say what they love – and hate – about the capital.",
  "speakers": [], "format": "Street interviews.",
  "before_watch": ["What do you like about your city?", "What do you dislike?", "Has your city changed in recent years?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What season is it?", "options": ["Summer", "Winter", "Autumn"], "answer": 0},
   {"q": "What do many people love about Berlin?", "options": ["Diversity, culture, cafés", "The mountains", "The quiet"], "answer": 0},
   {"q": "What is criticised?", "options": ["Winter, dog dirt, rising rents", "The food", "The public transport"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 4 still like Berlin after many years?", "options": ["There is always something new to discover", "The low rents", "The weather"], "answer": 0, "t": t("entdecke immer wieder")},
   {"q": "What does Person 11 miss in Berlin?", "options": ["Mountains and real snow", "The sea", "Good food"], "answer": 0, "t": t("Berlin hat keine Berge")},
   {"q": "What present did Person 12 buy for her brother?", "options": ["A book about old-fashioned housekeeping", "A plant", "A cake"], "answer": 0, "t": t("Großmutters Art")},
   {"q": "Why does Person 13 compare Berlin with Paris?", "options": ["In Paris buildings look the same; in Berlin everything is different", "Paris is cheaper", "Paris is bigger"], "answer": 0, "t": t("Paris")},
   {"q": "Where is Person 14 from?", "options": ["Denmark", "Sweden", "Norway"], "answer": 0, "t": t("Dänemark")}]}},
 vocab_map={"title": "Berlin", "groups": [
   {"label": "Stadt", "items": ["sommerlich", "das Ufer", "der Radweg", "entdecken", "das Potenzial", "überlaufen", "die Lücke", "das Angebot", "wahrnehmen", "das Gebäude"]},
   {"label": "Gesellschaft", "items": ["die Diversität", "das Multikulti", "die Vielfalt", "eine Rolle spielen", "steigen", "verloren gehen"]},
   {"label": "Meinung", "items": ["hassen", "hässlich", "ausmachen", "übel", "nerven", "die Stimmung", "tonnenweise", "der Fan"]},
   {"label": "Freizeit", "items": ["die Torte", "abhängen", "schenken", "verschlechtern"]}]},
 pronunciation={"focus": "Fremdwörter auf -tät, -al, -ial", "explanation": "Words from Latin are stressed at the end: Diversi-TÄT, Universi-TÄT, Potenzi-AL, Kapi-TAL, Ide-AL. In -zial/-tial, t or z sounds like [ts]: Potenzial [potɛnˈtsi̯aːl].",
  "items": [{"de": "Diversität", "note": "di-ver-si-TÄT"}, {"de": "Potenzial", "note": "po-ten-tsi-AL"}, {"de": "Multikulti", "note": "MUL-ti-KUL-ti"}, {"de": "Vielfalt", "note": "VIEL-falt"}],
  "task": "Sagen Sie: „Was Berlin ausmacht, ist die Diversität und das Potenzial der Stadt.“"},
 real_life=[{"title": "Neu in Berlin", "context": "Eine Austauschstudentin und ein Berliner. / An exchange student and a Berliner.", "lines": [
   {"speaker": "Ana", "text": "Was ich an Berlin liebe, sind die Seen und die vielen Cafés."}, {"speaker": "Jan", "text": "Und was nervt dich?"},
   {"speaker": "Ana", "text": "Der Winter! Der war echt übel. Und die Wohnungssuche."}, {"speaker": "Jan", "text": "Ja, die Mieten steigen jedes Jahr. Früher war das anders."}]},
  {"title": "Ein Geschenk", "context": "Zwei Geschwister. / Two siblings.", "lines": [
   {"speaker": "Lisa", "text": "Guck mal, ich schenke dir was!"}, {"speaker": "Paul", "text": "Ein Buch? „Haushaltspflege auf Großmutters Art“?"},
   {"speaker": "Lisa", "text": "Ja! Da steht drin, dass Pflanzen nicht ins Schlafzimmer gehören."}, {"speaker": "Paul", "text": "Ha, dann muss ich wohl umräumen. Danke!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["das Ufer", "bank, shore"], ["entdecken", "to discover"], ["überlaufen", "overcrowded"], ["die Vielfalt", "variety"], ["steigen", "to rise"], ["abhängen", "to hang out"], ["die Lücke", "gap"], ["hässlich", "ugly"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was mögen sie?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was liebt Person 1 an Berlin?", "options": ["die Cafés mit Torten und Kuchen", "die Clubs", "die Museen"], "answer": 0, "explain": "„… die ganzen Cafés …“", "t": t("Torten und Kuchen")},
   {"q": "Was findet Person 8 gut?", "options": ["das Potenzial und die Diversität", "die Ruhe", "den Winter"], "answer": 0, "explain": "„… das Potenzial der Stadt.“", "t": t("Potenzial")},
   {"q": "Wie fühlt sich Person 10, wenn sie nach Berlin zurückkommt?", "options": ["Sie freut sich.", "Sie ist traurig.", "Sie ist müde."], "answer": 0, "explain": "„Wenn ich zurückkomme, freue ich mich.“", "t": t("freue ich mich")},
   {"q": "Welche Musik mag Person 14 nicht so?", "options": ["harten Techno", "Hip-Hop", "Deep House"], "answer": 0, "explain": "„… nicht so der Fan von so hartem Stuff …“", "t": t("hartem Stuff")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 7 fand den letzten Winter schön.", "answer": False, "explain": "„Dieser Winter war hässlich …“", "t": t("hässlich")},
   {"q": "Person 11 sagt, die Mieten steigen.", "answer": True, "explain": "„… die Mieten steigen.“", "t": t("Mieten steigen")},
   {"q": "Person 12 besucht heute ihren Bruder.", "answer": True, "explain": "„Ich gehe heute zu meinem Bruder …“", "t": t("zu meinem Bruder")},
   {"q": "Person 14 mag nichts an Berlin.", "answer": False, "explain": "„Alles ja perfekt.“", "t": t("Alles ja perfekt")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Was ich mag, ist …", "instruction_de": "Ergänzen Sie ist oder sind.", "instruction_en": "Fill in ist or sind.", "items": [
   {"q": "Was ich an Berlin liebe, ___ die Vielfalt.", "answers": ["ist"], "explain": "Singular."},
   {"q": "Was ich nicht mag, ___ die vielen Touristen.", "answers": ["sind"], "explain": "Plural."},
   {"q": "Was mich nervt, ___ der Hundedreck.", "answers": ["ist"], "explain": "Singular."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Passiv", "instruction_de": "Ergänzen Sie wird oder werden.", "instruction_en": "Fill in wird or werden.", "items": [
   {"q": "Jede Lücke ___ zugebaut.", "answers": ["wird"], "explain": "Singular."},
   {"q": "Alte Häuser ___ renoviert.", "answers": ["werden"], "explain": "Plural."},
   {"q": "Überall ___ gebaut.", "answers": ["wird"], "explain": "unpersönlich: wird."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "ausmachen und abhängen", "instruction_de": "Ergänzen Sie aus oder ab.", "instruction_en": "Fill in aus or ab.", "items": [
   {"q": "Was macht eine gute Stadt ___?", "answers": ["aus"], "explain": "ausmachen = charakterisieren."},
   {"q": "Wir hängen heute im Park ___.", "answers": ["ab"], "explain": "abhängen (ugs.)."},
   {"q": "Das hängt vom Wetter ___.", "answers": ["ab"], "explain": "abhängen von."},
   {"q": "Mach bitte das Licht ___!", "answers": ["aus"], "explain": "ausmachen = ausschalten."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["immer was", "In Berlin", "zu entdecken.", "gibt es"], "answer": "In Berlin gibt es immer was zu entdecken.", "alt": []},
   {"words": ["ein bisschen.", "Das", "nervt"], "answer": "Das nervt ein bisschen.", "alt": []},
   {"words": ["eine Rolle.", "Geld", "immer mehr", "spielt"], "answer": "Geld spielt immer mehr eine Rolle.", "alt": []},
   {"words": ["keine Berge.", "Berlin", "hat"], "answer": "Berlin hat keine Berge.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Die Stadt ist sehr überlaufen.“", "options": ["Es sind zu viele Leute da.", "Die Stadt ist überschwemmt.", "Die Stadt ist leer."], "answer": 0, "explain": "überlaufen = zu voll.", "t": t("überlaufen")},
   {"q": "„Der Winter ist echt übel.“", "options": ["Der Winter ist sehr schlimm.", "Der Winter ist mild.", "Der Winter ist kurz."], "answer": 0, "explain": "übel = schlecht.", "t": t("echt übel")},
   {"q": "„Ausverkaufsstimmung“", "options": ["Gefühl, dass alles verkauft wird", "gute Laune beim Shoppen", "Weihnachtsstimmung"], "answer": 0, "explain": "Ausverkauf = alles wird verkauft.", "t": t("Ausverkaufsstimmung")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Stadt", "instruction_de": "Schreiben Sie 80–100 Wörter: Was lieben Sie an Ihrer Stadt? Was stört Sie? Hat sich die Stadt verändert?", "instruction_en": "Write 80–100 words about your city.",
   "items": [{"q": "lieben – stören – Veränderung"}],
   "model": "Ich wohne seit sechs Jahren in Leipzig. Was ich an Leipzig liebe, ist die Mischung aus Geschichte und jungem Leben: alte Gebäude, viele Cafés, Seen in der Umgebung und ein großes kulturelles Angebot. Es gibt immer was zu entdecken. Was mich stört, ist, dass die Stadt in den letzten Jahren sehr trendy geworden ist. Viele Leute ziehen her, jede Lücke wird zugebaut, und die Mieten steigen. Für Studenten ist das nicht leicht. Trotzdem möchte ich hier bleiben, denn die Stimmung ist offen und freundlich."}],
 speaking_mission={"goal": "Stadtporträt: Stellen Sie Ihre Stadt in einer Minute vor – positiv und negativ. / Present your city.",
  "prep": ["Was liebst du an deiner Stadt?", "Was nervt dich?", "Was hat sich verändert?"],
  "starters": ["Was ich an … liebe, ist …", "Was mich stört, ist …", "Es gibt immer was zu entdecken.", "Die Mieten steigen.", "Das spielt eine große Rolle."],
  "checklist": ["I used 'Was ich mag, ist …'.", "I used one passive sentence.", "I gave positive and negative points.", "I spoke for one minute."], "duration": "1–2 Minuten"},
 review={"quiz": [{"q": "Was ich mag, ___ die Cafés.", "a": "sind"}, {"q": "Jede Lücke ___ zugebaut.", "a": "wird"}, {"q": "Was macht Berlin ___?", "a": "aus"},
   {"q": "Gegenteil von „steigen“?", "a": "sinken"}, {"q": "Was bedeutet „abhängen“ (ugs.)?", "a": "Zeit locker verbringen"}, {"q": "Synonym für „Diversität“?", "a": "Vielfalt"}],
  "can_do": ["I can say what I like about a city.", "I can talk about city problems.", "I can use 'Was ich mag, ist …'.", "I can use the passive to describe change."]},
 sprachmemo={"prompts": ["Was lieben Sie an Ihrer Stadt?", "Was nervt Sie in Ihrer Stadt?", "Wie hat sich Ihre Stadt verändert?", "Waren Sie schon in Berlin? Was hat Ihnen gefallen?"]},
 culture_note={"title": "Gentrifizierung in Berlin", "text": "After reunification in 1990, Berlin had many empty buildings and cheap flats, which attracted artists, students and clubs – the city was 'poor but sexy', as a former mayor famously said. Since the 2000s, more and more people have moved to Berlin, rents have risen sharply and empty lots (Baulücken) have been built on. Many long-time residents complain that free spaces ('Refugien') are disappearing and that money plays an ever bigger role. In 2021, a majority of Berliners even voted in a referendum to expropriate large housing companies – a sign of how important the topic of rent is."})
