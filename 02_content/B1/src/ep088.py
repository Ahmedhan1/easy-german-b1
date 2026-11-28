"""ep088 – What do Germans like about Poland? | Easy German 145"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(88, "FHy2r-PjeWQ", "What do Germans like about Poland? | Easy German 145", 567, ads=[(538, 567, "Subscribe and support plug")])
H, J, P = "Cari", "Janusz", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Zuschauer, und willkommen aus Krakau! Wir sind dieses Wochenende in Polen, auf den Deutsch-Polnischen Medientagen, und wir haben uns heute mal für euch etwas ganz Besonderes ausgedacht. Bei uns ist Justyna, die Moderatorin von Easy Polish.", unc("ASR: 'in polen freien deutsch polnischen medien wirtschaft'")),
 (H, "Wir machen nämlich heute die erste Doppelepisode, Easy Polish und Easy German, hier in Krakau. Und zwar werden wir die Menschen hier auf der Straße fragen, was sie am jeweils anderen Land mögen. Das heißt, Justyna fragt gleich Menschen auf Polnisch, was sie an Deutschland mögen, und wir fragen mal deutsche Touristen hier in der Stadt, was sie an Polen mögen."),
 (H, "Ihr wisst, es gibt natürlich auch viele schlechte Zeiten in unserer gemeinsamen Geschichte zwischen unseren beiden Ländern. Aber wir möchten euch heute mal zeigen, dass es so viele positive Seiten gibt und viele Menschen sich auch einander mögen, sich einander besuchen. Und das fragen wir jetzt mal die Menschen hier auf der Straße in Krakau."),
 (J, "Wir warten einfach auf die Touristen. Die werden hier so durchgeschleust, um Souvenirs zu kaufen, und wir warten jetzt einfach mal hier am Ende, und wenn jemand Deutsch spricht, sprechen wir ihn an.", unc("Partly unclear")),
 (J, "Das übliche Klischee vom deutschen Touristen wäre natürlich: weiße Socken in Sandalen, vielleicht noch ein Hawaiihemd, mit Sonnencreme, so weiß im Gesicht von der Sonnencreme. Und immer mit dem Stadtplan voraus laufen.", unc("ASR: 'wirklich stolz mit weißen socken … na wai hemd'")),
 (P(1), "Ich bin ja aus Dänemark. Ich spreche ja nicht perfekt."), (H, "Doch, doch! Das hätte ich jetzt nicht gehört, dass Sie aus Dänemark sind. Sehr gut Deutsch!"), (P(1), "Ich bin hier mit zwei alten Kollegen in Krakau.", unc("ASR: 'cacau zum beobachten hier ausland holen macht'")),
 (P(2), "Die sind alle sehr sympathisch und offen. Sie sind in der Regel sehr freundlich und zuvorkommend. Das Lebensgefühl ist langsamer als in Deutschland, nicht so stressig."),
 (P(3), "Wir wissen, dass es eine sehr schöne Stadt ist und den größten europäischen Marktplatz hat, und diese schönen alten Häuser. Und weil Polen jetzt auch ein aufstrebendes Land ist, ist es sehr schön, hier zu sein.", unc("Partly unclear")),
 (P(4), "Und ich bin wirklich schwer beeindruckt, wie toll sich hier das Land entwickelt hat, so von der Infrastruktur. Was ich hier erlebe, finde ich einfach toll. Die Kultur hier erschlägt einen. Das ist einfach sensationell, und es ist auf jeden Fall eine Stadt, wo ich wieder hinfahren würde.", unc("End of the sentence unclear")),
 (P(5), "Wir fahren noch nach Breslau, und wahrscheinlich noch nach Auschwitz. Das wollen wir uns diesmal ansehen, und dann geht es im Bus weiter nach Berlin.", unc("ASR: 'sex up breslau also klappen hier wahrscheinlich noch auschwitz ab'")), (H, "Warum nach Auschwitz?"),
 (P(5), "Weil wir das in der Schule immer durchgenommen haben und viel darüber wissen. Und Freunde von mir waren auch selber schon mal dort und meinen, man sollte halt einfach hingehen, sich das anschauen und sich selber ein Bild davon machen."),
 (P(6), "Nach Auschwitz, da muss man auch hin. Gerade als Deutscher muss man hin, aber auch als Weltbürger muss man da hin, weil das der Ort ist, wahrscheinlich, des schlimmsten Verbrechens, das Menschen sich ausdenken können.", unc("ASR partly unclear")),
 (H, "Wir haben jetzt gerade alte Bekannte getroffen. Du bist Deutschlehrer hier in Krakau und Easy-German-Zuschauer. Stimmt das?"), (P(7), "Das stimmt auf jeden Fall. Ich lebe hier seit vier Jahren."),
 (P(7), "Ich mag Krakau zum Beispiel wegen dem Rynek, also wegen dem Hauptmarktplatz. Das Wetter ist fantastisch."), (H, "Das kannst du vergessen!"), (P(7), "So ist es leider. Und die Leute sind offen, warmherzig, wirklich sehr freundlich."),
 (P(8), "Ich finde diese ganzen Geschichten, zum Beispiel über den Drachen, oder diese ganzen Geschichten, die man hier hört, auch mit dem Trompetenspieler auf dem Turm, sehr interessant und schön zu hören."),
 (P(9), "Auch die Architektur finde ich sehr, sehr beeindruckend. Die alten Gebäude sind sehr schön anzusehen. Und ich finde dieses Gebäck, Obwarzanki, super. An jeder Ecke stehen die, super lecker. Und die ganze Altstadt ist supersüß, mit dem kleinen Park an der Seite.", unc("ASR: 'diese gebäck kriegel super-spiel jeder ecke'; name of the pastry reconstructed")),
 (P(10), "In Deutschland hat man schon noch ein paar Vorurteile gegenüber Polen. Da schiebt jeder seine dummen Vorurteile: Autoklau und die Witze, die es gibt. Aber letztendlich passiert so was immer aus Unwissenheit.", unc("ASR: 'mitglied autoklau rey'")),
 (H, "Was hat dich am meisten überrascht?"), (P(11), "Dass die – ich will mal sagen – die deutschen Klischees von Polen überhaupt nicht stimmen. Überhaupt nicht."),
 (P(11), "Ich glaube einfach, dass Deutsche Barrieren haben: dass Polen ein bisschen ärmer ist, dass hier alles noch ein bisschen, vielleicht, wenn man das so sagen kann, zurückgebliebener ist. Aber es ist gar nicht so. Schöne Landschaften, auch die Städte sind sehr modern.", unc("Partly unclear")),
 (H, "Hast du dich schon ein bisschen in Polen verliebt?"), (P(12), "Ich habe mich schon ein bisschen in die Stadt verliebt, auf jeden Fall.", unc("ASR: 'wie stadt verlegt'")),
 (H, "Es gibt hier sehr viele Verbindungen zwischen Deutschland und Polen. Wenn man so in die Medien guckt, sieht man immer die Unterschiede, aber in Wirklichkeit leben so viele Polen in Deutschland, und viele Deutsche haben polnische Familienteile, Polen haben deutsche Familienteile. Also es gibt sehr viele Verknüpfungen zwischen beiden Kulturen, und ich glaube, dass die meisten Leute sich sehr, sehr gut verstehen."),
 (H, "Wenn jetzt Freunde Sie fragen: Wo kann man da mal hin? Was würden Sie denn unbedingt empfehlen, jemandem, der noch nie hier war?"),
 (P(13), "Also, Polen hat ja unglaublich tolle Landschaften, sei es die Ostsee, sei es auch das Gebirge, sei es aber auch die Städte. Aber Krakau ist natürlich nicht zu toppen."),
 (P(14), "Ich habe mehrere Empfehlungen. Ich bin sehr gerne in jedem Viertel oder auch hier auf dem Marktplatz, einfach das Leben beobachten und den Leuten zuschauen. Und auf jeden Fall Pierogi essen.", unc("ASR: 'auf jeden fall die robbie ich habe morgen gegessen'; dish name reconstructed")),
 (H, "Ihr habt uns ja eingeladen, mal bei euch eine Kochepisode zu drehen, richtig?"), (P(14), "Ja, richtig, sehr gerne.", unc("Following planning dialogue largely unintelligible")),
 (H, "Ja, liebe Leute, das war's mit unserer heutigen Episode aus Krakau. Wir hoffen, ihr habt viel erfahren über die deutsch-polnische Freundschaft und natürlich über unser Nachbarland Polen. Kommt gerne mal zu Besuch! Und wir danken euch auf jeden Fall fürs Zuschauen."),
]
for a in [(0, "(whole video)", "(edited)", "Joint episode with Easy Polish in Kraków. The lower-case auto captions are very weak in places; unclear passages are flagged, a few names (Rynek, Obwarzanki, Pierogi) are restored from context, and unintelligible parts are omitted. Nothing invented beyond that.", "low"),
          (8, "esi polnisch tschechisch sinaloa", "Easy Polish", "ASR", "medium"), (61, "bevor den totalen und das möchte ich ganz einfach", "(omitted)", "Unintelligible", "low"),
          (84, "kein deutsch rand in einigen deutschen touristen noch", "(omitted)", "Fragment", "low"), (105, "vielleicht sogar koschorz wichtigsten utensilien", "(omitted)", "Unintelligible", "low"),
          (113, "laufen dann auch so die leute rein irgendwie genau die tour ist ja schon mal gar nicht wir sind ja hier auf der arbeit eher gut dann suchen wir nach dem nachdem das lassen wir den typisch deutscher tourist", "(omitted)", "Unclear banter", "low"),
          (213, "west-berlin", "Berlin", "ASR", "medium"), (260, "um den kakao", "(omitted)", "ASR artefact ('Krakau')", "low"),
          (371, "was ich persönlich noch nie gesehene bahn diese vielen fronleichnam züge …", "(omitted)", "Unclear remark about Corpus Christi processions", "low"),
          (379, "wir sind jetzt hier eingeladen worden … coaching … die schönsten elektromobil stecken polens", "(omitted)", "Unintelligible", "low"),
          (475, "ganz viel kühlwasser probieren", "(omitted)", "Unclear (possibly a drink)", "low"), (490, "martin klaus-peter … fünf-gänge-menü alles typisch ball ist überschuldet", "(omitted)", "Unintelligible planning dialogue", "low")]:
    c.log(*a)
V = c.vocab
V("sich etwas ausdenken", "Verb, reflexiv, trennbar", "to think up, to devise", "und wir haben uns heute mal für euch etwas ganz Besonderes ausgedacht", "Wir haben uns ein Spiel ausgedacht.", group="Planen", forms="denkt sich aus – hat sich ausgedacht")
V("jeweils", "Adv.", "each, respectively", "was sie am jeweils anderen Land mögen", "Wir treffen uns jeweils am Montag.", group="Sprache")
V("gemeinsam", "Adj.", "common, shared", "in unserer gemeinsamen Geschichte", "Wir haben ein gemeinsames Hobby.", group="Geschichte")
V("einander", "Pronomen", "each other", "und viele Menschen sich auch einander mögen", "Sie helfen einander.", group="Beziehungen", note="= sich gegenseitig")
V("Souvenir", "Nomen", "souvenir", "um Souvenirs zu kaufen", "Ich kaufe ein Souvenir für meine Mutter.", article="das", plural="die Souvenirs", group="Reisen")
V("Klischee", "Nomen", "cliché, stereotype", "Das übliche Klischee vom deutschen Touristen", "Das ist doch nur ein Klischee!", article="das", plural="die Klischees", group="Meinung", note="Recycled from chapter 62")
V("sympathisch", "Adj.", "likeable, nice", "Die sind alle sehr sympathisch und offen.", "Ich finde ihn sehr sympathisch.", group="Eigenschaften", note="Achtung: ≠ sympathetic (mitfühlend)")
V("zuvorkommend", "Adj.", "obliging, courteous", "Sie sind in der Regel sehr freundlich und zuvorkommend.", "Das Personal war sehr zuvorkommend.", level="extra", group="Eigenschaften")
V("aufstrebend", "Adj.", "up-and-coming, emerging", "weil Polen jetzt auch ein aufstrebendes Land ist", "Sie ist eine aufstrebende Künstlerin.", level="extra", group="Land")
V("beeindruckt", "Adj./Partizip", "impressed", "Und ich bin wirklich schwer beeindruckt", "Ich bin beeindruckt von deinem Deutsch.", group="Gefühle", note="beeindruckend")
V("sich entwickeln", "Verb, reflexiv", "to develop", "wie toll sich hier das Land entwickelt hat", "Die Stadt hat sich sehr entwickelt.", group="Land", forms="entwickelt sich – hat sich entwickelt")
V("erschlagen", "Verb", "to overwhelm (fig.); to kill", "Die Kultur hier erschlägt einen.", "Die vielen Informationen erschlagen mich.", group="Gefühle", forms="erschlägt – hat erschlagen")
V("durchnehmen", "Verb, trennbar", "to cover (in class)", "Weil wir das in der Schule immer durchgenommen haben", "Heute nehmen wir den Konjunktiv durch.", group="Schule", forms="nimmt durch – hat durchgenommen")
V("sich ein Bild machen", "Ausdruck", "to form an impression", "und sich selber ein Bild davon machen", "Ich möchte mir selbst ein Bild machen.", level="expression", group="Meinung")
V("Weltbürger", "Nomen", "citizen of the world", "aber auch als Weltbürger muss man da hin", "Er sieht sich als Weltbürger.", article="der", plural="die Weltbürger", level="extra", group="Gesellschaft")
V("Verbrechen", "Nomen", "crime", "des schlimmsten Verbrechens", "Das war ein schweres Verbrechen.", article="das", plural="die Verbrechen", group="Geschichte")
V("warmherzig", "Adj.", "warm-hearted", "Und die Leute sind offen, warmherzig", "Meine Großmutter ist sehr warmherzig.", group="Eigenschaften")
V("Turm", "Nomen", "tower", "mit dem Trompetenspieler auf dem Turm", "Vom Turm hat man einen tollen Blick.", article="der", plural="die Türme", group="Stadt")
V("Gebäck", "Nomen", "pastry, baked goods", "Und ich finde dieses Gebäck, Obwarzanki, super.", "In der Bäckerei gibt es leckeres Gebäck.", article="das", plural="(kein Plural)", group="Essen")
V("Vorurteil", "Nomen", "prejudice", "In Deutschland hat man schon noch ein paar Vorurteile gegenüber Polen.", "Wir müssen Vorurteile abbauen.", article="das", plural="die Vorurteile", group="Gesellschaft", note="Recycled from chapter 77")
V("Unwissenheit", "Nomen", "ignorance", "Aber letztendlich passiert so was immer aus Unwissenheit.", "Viele Fehler passieren aus Unwissenheit.", article="die", plural="(kein Plural)", group="Gesellschaft", note="unwissend")
V("überraschen", "Verb", "to surprise", "Was hat dich am meisten überrascht?", "Das Ergebnis hat mich überrascht.", group="Gefühle", forms="überrascht – hat überrascht", note="Recycled from chapter 64")
V("sich verlieben in", "Verb, reflexiv + Akk.", "to fall in love with", "Ich habe mich schon ein bisschen in die Stadt verliebt", "Ich habe mich in Krakau verliebt.", group="Gefühle", forms="verliebt sich – hat sich verliebt")
V("Verknüpfung", "Nomen", "link, connection", "Also es gibt sehr viele Verknüpfungen zwischen beiden Kulturen", "Es gibt viele Verknüpfungen zwischen den Ländern.", article="die", plural="die Verknüpfungen", level="extra", group="Gesellschaft")
V("sei es … sei es", "Ausdruck", "whether … or", "sei es die Ostsee, sei es auch das Gebirge", "Sei es im Sommer, sei es im Winter – die Stadt ist schön.", level="expression", group="Sprache")
V("Gebirge", "Nomen", "mountains, mountain range", "sei es auch das Gebirge", "Im Gebirge liegt viel Schnee.", article="das", plural="die Gebirge", group="Natur")
V("nicht zu toppen", "Ausdruck (ugs.)", "unbeatable", "Aber Krakau ist natürlich nicht zu toppen.", "Omas Kuchen ist nicht zu toppen.", level="expression", group="Meinung")
V("Viertel", "Nomen", "quarter, neighbourhood", "Ich bin sehr gerne in jedem Viertel", "In welchem Viertel wohnst du?", article="das", plural="die Viertel", group="Stadt")
c.grammar_new("reziprok_einander", "einander und sich gegenseitig", "einander and sich gegenseitig",
 "To express 'each other', German uses the reflexive pronoun (uns, euch, sich), often with gegenseitig, or the more formal einander: Wir helfen uns (gegenseitig). = Wir helfen einander. With prepositions, einander joins the preposition: miteinander, voneinander, nebeneinander, füreinander. In speech, people sometimes combine both ('sich einander mögen'), but standard German uses only one of them.",
 {"head": ["Form", "Beispiel"], "rows": [["sich (gegenseitig)", "Die Menschen mögen sich (gegenseitig)."], ["einander", "Die Menschen mögen einander."], ["Präposition + einander", "Wir sprechen miteinander. Sie lernen voneinander."], ["ugs. Doppelform", "sich einander mögen (nicht Standard)"]]},
 ["und viele Menschen sich auch einander mögen, sich einander besuchen", "dass die meisten Leute sich sehr, sehr gut verstehen"],
 ["Deutsche und Polen besuchen einander oft.", "Wir lernen viel voneinander.", "Die Nachbarn helfen sich gegenseitig."],
 "Standard: Sie besuchen sich. / Sie besuchen einander. – not both at once.",
 [{"q": "Wir sprechen ___. (with each other)", "a": "miteinander"}, {"q": "Sie lernen ___. (from each other)", "a": "voneinander"}, {"q": "Die Länder verstehen ___ gut.", "a": "sich"}])
c.grammar_lib("superlativ", ["den größten europäischen Marktplatz", "des schlimmsten Verbrechens", "Was hat dich am meisten überrascht?"],
 new=["Krakau hat einen der größten Marktplätze Europas.", "Das war der schönste Tag unserer Reise.", "Am meisten hat mich die Architektur beeindruckt."],
 note="Superlative with endings before nouns (den größten Marktplatz, des schlimmsten Verbrechens) and am meisten after verbs.",
 title_en="Review: der größte Marktplatz, am meisten")
c.grammar_lib("genitiv", ["des schlimmsten Verbrechens", "die Moderatorin von Easy Polish", "an der Seite"],
 new=["Die Geschichte des Landes ist interessant.", "Der Marktplatz der Stadt ist riesig.", "Das ist die Moderatorin von Easy Polish."],
 note="Genitive in written or careful speech (des Verbrechens, des Landes); von + dative in everyday speech (die Moderatorin von Easy Polish).",
 title_en="Review: des Landes / von Easy Polish")
t = c.t
c.write(
 title_de="Was mögen Deutsche an Polen?", title_en="What Germans like about Poland",
 hook="In Kraków, Easy German and Easy Polish film their first joint episode: German tourists praise the friendly people, the huge market square, the dragon legend and the trumpeter on the tower, local pastries – and admit that many German clichés about Poland are simply wrong. Some also plan a visit to Auschwitz: 'as a German, you have to go there.'",
 study_time_min=150,
 outcomes=[{"de": "Ich kann Eindrücke von einem Nachbarland beschreiben.", "en": "I can describe impressions of a neighbouring country."},
  {"de": "Ich kann über Vorurteile und Klischees sprechen.", "en": "I can talk about prejudices and clichés."},
  {"de": "Ich kann Reiseempfehlungen geben.", "en": "I can give travel recommendations."},
  {"de": "Ich kann einander und sich gegenseitig verwenden.", "en": "I can use einander and sich gegenseitig."}],
 toc={"kommunikation": ["Eindrücke schildern", "Klischees hinterfragen", "Empfehlungen geben"], "wortschatz": ["Eigenschaften", "Geschichte und Gesellschaft", "Stadt und Natur"], "grammatik": ["einander / sich gegenseitig", "der größte Marktplatz", "des Landes / von …"], "aussprache": ["Polnische Namen auf Deutsch"], "landeskunde": "Deutschland und Polen – Nachbarn mit Geschichte", "film": "What do Germans like about Poland?"},
 meet_episode={"intro": "Cari and Janusz (who was born in Poland) are at German-Polish media days in Kraków. Together with Justyna from Easy Polish, they ask Poles about Germany and German tourists about Poland.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Janusz", "role": "presenter"}], "format": "Street interviews with tourists.",
  "before_watch": ["What do you know about Poland?", "Which clichés exist about your neighbour country?", "Have you ever visited a memorial site?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is the episode filmed?", "options": ["In Kraków", "In Warsaw", "In Berlin"], "answer": 0},
   {"q": "Who is asked in this video?", "options": ["German-speaking tourists", "Polish students", "Politicians"], "answer": 0},
   {"q": "What is the general message?", "options": ["Many clichés are wrong; people like each other", "Poland is boring", "Germans don't travel"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where is Person 1 from?", "options": ["Denmark", "Austria", "Switzerland"], "answer": 0, "t": t("Dänemark")},
   {"q": "How does Person 2 describe life in Poland?", "options": ["Slower, less stressful", "Faster", "More expensive"], "answer": 0, "t": t("langsamer")},
   {"q": "What impresses Person 4?", "options": ["How the country has developed", "The weather", "The prices"], "answer": 0, "t": t("entwickelt")},
   {"q": "How long has Person 7 lived in Kraków?", "options": ["Four years", "One year", "Ten years"], "answer": 0, "t": t("seit vier Jahren")},
   {"q": "What does Person 13 recommend?", "options": ["Baltic Sea, mountains and cities", "Only Warsaw", "Nothing"], "answer": 0, "t": t("Ostsee")}]}},
 vocab_map={"title": "Polen", "groups": [
   {"label": "Eigenschaften und Gefühle", "items": ["sympathisch", "zuvorkommend", "warmherzig", "beeindruckt", "erschlagen", "überraschen", "sich verlieben in"]},
   {"label": "Geschichte und Gesellschaft", "items": ["gemeinsam", "einander", "das Klischee", "das Vorurteil", "die Unwissenheit", "die Verknüpfung", "das Verbrechen", "der Weltbürger", "durchnehmen", "sich ein Bild machen"]},
   {"label": "Land, Stadt, Natur", "items": ["aufstrebend", "sich entwickeln", "der Turm", "das Viertel", "das Gebirge", "das Souvenir", "das Gebäck"]},
   {"label": "Sprache", "items": ["sich etwas ausdenken", "jeweils", "sei es … sei es", "nicht zu toppen"]}]},
 pronunciation={"focus": "Polnische Namen auf Deutsch", "explanation": "Many Polish cities have German names: Kraków = Krakau [ˈkraːkaʊ̯], Wrocław = Breslau, Gdańsk = Danzig, Warszawa = Warschau. In German texts, both are used; historical German names are common in everyday speech. Polish dishes keep their names: Pierogi, Obwarzanki.",
  "items": [{"de": "Krakau", "note": "KRA-kau"}, {"de": "Breslau", "note": "BRES-lau"}, {"de": "Warschau", "note": "WAR-schau"}, {"de": "Danzig", "note": "DAN-zig"}],
  "task": "Sagen Sie: „Wir fahren von Krakau über Breslau nach Berlin.“"},
 real_life=[{"title": "Nach dem Urlaub", "context": "Zwei Kollegen. / Two colleagues.", "lines": [
   {"speaker": "Nils", "text": "Wie war Krakau?"}, {"speaker": "Bea", "text": "Ich habe mich in die Stadt verliebt! Der Marktplatz ist riesig und die Leute sind so warmherzig."},
   {"speaker": "Nils", "text": "Und die Klischees?"}, {"speaker": "Bea", "text": "Stimmen überhaupt nicht. Polen hat sich sehr entwickelt. Man sollte sich selbst ein Bild machen."},
   {"speaker": "Nils", "text": "Was würdest du empfehlen?"}, {"speaker": "Bea", "text": "Sei es die Altstadt, sei es das Essen – alles! Und Pierogi sind nicht zu toppen."}]},
  {"title": "Klassenfahrt", "context": "Eine Lehrerin und ein Schüler. / A teacher and a pupil.", "lines": [
   {"speaker": "Schüler", "text": "Warum fahren wir nach Auschwitz?"}, {"speaker": "Lehrerin", "text": "Wir haben das Thema im Unterricht durchgenommen. Aber man muss den Ort sehen, um es wirklich zu verstehen."},
   {"speaker": "Schüler", "text": "Ist das nicht sehr schwer?"}, {"speaker": "Lehrerin", "text": "Ja. Aber gerade als Deutsche müssen wir uns erinnern."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["sympathisch", "likeable"], ["warmherzig", "warm-hearted"], ["das Vorurteil", "prejudice"], ["das Gebirge", "mountains"], ["das Viertel", "neighbourhood"], ["beeindruckt", "impressed"], ["die Unwissenheit", "ignorance"], ["sich verlieben", "to fall in love"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Eindrücke", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was ist das Klischee vom deutschen Touristen?", "options": ["weiße Socken, Sonnencreme, Stadtplan", "Anzug und Krawatte", "Rucksack und Gitarre"], "answer": 0, "explain": "„… weiße Socken in Sandalen …“", "t": t("weiße Socken")},
   {"q": "Was hat Krakau laut Person 3?", "options": ["den größten europäischen Marktplatz", "den höchsten Turm", "den ältesten Flughafen"], "answer": 0, "explain": "„… den größten europäischen Marktplatz …“", "t": t("Marktplatz")},
   {"q": "Was gefällt Person 8?", "options": ["die Geschichten vom Drachen und vom Trompetenspieler", "die Clubs", "das Wetter"], "answer": 0, "explain": "„… über den Drachen …“", "t": t("Drachen")},
   {"q": "Woher kommen Vorurteile laut Person 10?", "options": ["aus Unwissenheit", "aus Erfahrung", "aus Büchern"], "answer": 0, "explain": "„… immer aus Unwissenheit.“", "t": t("Unwissenheit")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Es ist die erste Doppelepisode mit Easy Polish.", "answer": True, "explain": "„… die erste Doppelepisode …“", "t": t("Doppelepisode")},
   {"q": "Person 5 will Auschwitz sehen, weil sie in der Schule viel darüber gelernt hat.", "answer": True, "explain": "„… in der Schule immer durchgenommen …“", "t": t("durchgenommen")},
   {"q": "Person 11 findet, die deutschen Klischees stimmen.", "answer": False, "explain": "„… überhaupt nicht stimmen.“", "t": t("überhaupt nicht stimmen")},
   {"q": "Person 7 findet das Wetter in Krakau fantastisch.", "answer": False, "explain": "Ironisch – „So ist es leider.“", "t": t("Das Wetter ist fantastisch")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "einander", "instruction_de": "Ergänzen Sie einander, miteinander oder voneinander.", "instruction_en": "Fill in.", "items": [
   {"q": "Deutsche und Polen besuchen ___ oft.", "answers": ["einander"], "explain": "= sich gegenseitig."},
   {"q": "Wir sprechen viel ___.", "answers": ["miteinander"], "explain": "mit + einander."},
   {"q": "Die Kulturen lernen ___.", "answers": ["voneinander"], "explain": "von + einander."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie die Superlativform.", "instruction_en": "Fill in the superlative.", "items": [
   {"q": "Krakau hat den ___ Marktplatz. (groß)", "answers": ["größten"], "explain": "den größten."},
   {"q": "Was hat dich am ___ überrascht? (viel)", "answers": ["meisten"], "explain": "am meisten."},
   {"q": "der Ort des ___ Verbrechens (schlimm)", "answers": ["schlimmsten"], "explain": "Genitiv: des schlimmsten."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Genitiv", "instruction_de": "Ergänzen Sie des oder der.", "instruction_en": "Fill in des or der.", "items": [
   {"q": "die Geschichte ___ Landes", "answers": ["des"], "explain": "das Land → des Landes."},
   {"q": "der Marktplatz ___ Stadt", "answers": ["der"], "explain": "die Stadt → der Stadt."},
   {"q": "die Kultur ___ Nachbarlandes", "answers": ["des"], "explain": "das Nachbarland → des."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["in die Stadt verliebt.", "Ich", "mich", "habe"], "answer": "Ich habe mich in die Stadt verliebt.", "alt": []},
   {"words": ["ein Bild machen.", "Man sollte", "selbst", "sich"], "answer": "Man sollte sich selbst ein Bild machen.", "alt": []},
   {"words": ["nicht zu toppen.", "Krakau", "ist"], "answer": "Krakau ist nicht zu toppen.", "alt": []},
   {"words": ["entwickelt.", "Das Land", "sich", "sehr", "hat"], "answer": "Das Land hat sich sehr entwickelt.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Die Kultur hier erschlägt einen.“", "options": ["Es gibt so viel Kultur, dass man überwältigt ist.", "Die Kultur ist gefährlich.", "Es gibt keine Kultur."], "answer": 0, "explain": "erschlagen (fig.) = überwältigen.", "t": t("erschlägt")},
   {"q": "„zuvorkommend“", "options": ["höflich und hilfsbereit", "unhöflich", "schnell"], "answer": 0, "explain": "= hilfsbereit.", "t": t("zuvorkommend")},
   {"q": "„ein aufstrebendes Land“", "options": ["ein Land, das sich positiv entwickelt", "ein armes Land", "ein Land in den Bergen"], "answer": 0, "explain": "aufstrebend = wachsend.", "t": t("aufstrebendes")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Nachbarland", "instruction_de": "Schreiben Sie 80–100 Wörter über ein Nachbarland Ihres Landes: Welche Klischees gibt es? Welche Erfahrungen haben Sie gemacht? Was würden Sie empfehlen?", "instruction_en": "Write 80–100 words about a neighbouring country.",
   "items": [{"q": "Klischees – Erfahrungen – Empfehlungen"}],
   "model": "Ich komme aus Österreich, und unser Nachbarland ist Tschechien. Früher hatte ich viele Vorurteile: Ich dachte, das Land ist ärmer und nicht so modern. Letzten Sommer war ich dann eine Woche in Prag und Brünn, und ich war schwer beeindruckt. Die Altstädte sind wunderschön, und die Menschen waren sehr zuvorkommend und warmherzig. Ich habe gemerkt: Viele Vorurteile entstehen aus Unwissenheit. Man sollte sich selbst ein Bild machen. Ich empfehle vor allem Prag – sei es im Sommer, sei es zur Weihnachtszeit. Und das tschechische Bier ist natürlich nicht zu toppen!"}],
 speaking_mission={"goal": "Klischee-Check: Nennen Sie ein Klischee über ein Land und diskutieren Sie, ob es stimmt. / Discuss a cliché.",
  "prep": ["Welches Klischee kennst du?", "Stimmt es nach deiner Erfahrung?", "Woher kommt das Klischee?"],
  "starters": ["Das übliche Klischee ist …", "Das stimmt überhaupt nicht.", "Ich war schwer beeindruckt von …", "Man sollte sich selbst ein Bild machen.", "Vorurteile entstehen aus Unwissenheit."],
  "checklist": ["I named a cliché.", "I gave my own experience.", "I used a superlative.", "I gave a recommendation."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Krakau auf Polnisch?", "a": "Kraków"}, {"q": "Wir sprechen ___. (with each other)", "a": "miteinander"}, {"q": "den ___ Marktplatz (groß)", "a": "größten"},
   {"q": "Was bedeutet „sympathisch“?", "a": "nett, angenehm"}, {"q": "Was ist ein Vorurteil?", "a": "eine Meinung ohne Erfahrung"}, {"q": "Was bedeutet „nicht zu toppen“?", "a": "unschlagbar, das Beste"}],
  "can_do": ["I can describe a neighbouring country.", "I can talk about clichés.", "I can give recommendations.", "I can use einander."]},
 sprachmemo={"prompts": ["Was wissen Sie über Polen?", "Welche Klischees gibt es über Ihr Land?", "Welche Stadt in Europa hat Sie besonders beeindruckt?", "Warum ist es wichtig, Gedenkstätten zu besuchen?"]},
 culture_note={"title": "Deutschland und Polen – Nachbarn mit Geschichte", "text": "Germany and Poland share a long and often painful history: in 1939 Nazi Germany invaded Poland, and during the occupation millions of Polish citizens were murdered, including about three million Polish Jews. Auschwitz, today a memorial and museum near Kraków, is visited by many German school classes. Since the end of the Cold War, the two countries have grown much closer: Poland joined the EU in 2004, around two million people with Polish roots live in Germany, and there are hundreds of town twinnings and youth exchanges. Kraków's Rynek Główny is one of the largest medieval market squares in Europe."})
