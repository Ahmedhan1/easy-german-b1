"""ep111 – The Berlin Wall | Super Easy German (100)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(111, "Ink_bw4cjQg", "The Berlin Wall | Super Easy German (100)", 357, ads=[(308, 330, "Membership plug")])
H, Y = "Cari", "Yasu"
c.U = [
 (H, "Hallo, Leute! Wir haben heute Besuch von unserem Freund Yasu aus Japan. Willkommen in Berlin!"), (Y, "Ja, danke schön. Diesmal bin ich mit den Studenten gekommen, die jetzt Deutsch lernen.", unc("ASR: 'sind wir so mit den Studenten gekommen'")),
 (H, "Schön, dass ihr uns besucht. Und wir haben uns überlegt, dass wir heute einen Spaziergang an der Berliner Mauer machen. Und zwar sind wir gerade an der Gedenkstätte an der Bernauer Straße, und wir zeigen der Gruppe jetzt hier, wie hier die Mauer ausgesehen hat. Und wir dachten, wir machen auch darüber ein Video für euch. Los geht's!"),
 (H, "Die Berliner Mauer hat Berlin für insgesamt 28 Jahre geteilt. Nach dem Zweiten Weltkrieg wurde Deutschland in zwei Länder geteilt, in Ostdeutschland und Westdeutschland. Und Berlin lag zwar im Osten von Deutschland, aber die Besatzungsmächte haben damals entschieden, dass sie auch Berlin in vier Zonen teilen möchten."),
 (H, "Und aus diesen vier Zonen wurde irgendwann diese Zweiteilung: der Ostteil, der sowjetische Teil, und der Westteil, der von Amerikanern, Briten und Franzosen kontrolliert wurde. Und da immer mehr Leute in der Stadt schwer zu kontrollieren waren, hat sich Ostberlin irgendwann entschieden, diese Mauer zu bauen, damit die Menschen nicht mehr von dem Osten in den Westen fliehen können."),
 (H, "Die Gedenkstätte hier an der Bernauer Straße ist der bekannteste Ort in Berlin, um die Mauer zu sehen. Und wenn ihr mal nach Berlin kommt, solltet ihr unbedingt auch hierhin kommen. Hier kann man die Mauer noch im Originalzustand sehen. Es ist wie ein Open-Air-Museum, aber es ist eben auch eine Gedenkstätte. Das heißt, hier gedenkt man der Menschen, die auch unter der Mauer gelitten haben."),
 (H, "Diesen Ort hinter mir nennt man das Fenster des Gedenkens. Man sieht hier Fotos von den Personen, die erschossen wurden, als sie versucht haben, die Mauer zu überwinden, also ihr Land zu verlassen. Und heute kann man sich auch hier die Geschichten von diesen Menschen anhören oder durchlesen."),
 (H, "Dieses Bild ist eines der bekanntesten Bilder aus der Zeit des Mauerbaus. Es zeigt einen jungen, 19-jährigen Soldaten, der mitten im Dienst, also während er selbst die Mauer bewacht, aus seinem Land flieht."),
 (H, "Ich finde die ganze Geschichte der Teilung Berlins und auch Deutschlands irgendwie faszinierend. Denn heutzutage wohne ich ganz in der Nähe von der Mauer, und ich fahre hier einfach vorbei. Es ist ein normaler Ort für mich. Aber ich weiß auch, dass vor nur 30 Jahren alles anders war.", unc("Beginning partly covered by music")),
 (H, "Als die Mauer gefallen ist, war ich erst sechs Jahre alt, und ich erinnere mich noch ganz genau, dass an diesem Abend mein Vater zu mir kam und mich aufgeweckt hat und mir unter Tränen erzählt hat, dass etwas ganz Besonderes passiert ist. Und ich habe damals überhaupt nicht verstanden, was das bedeutet."),
 (H, "Heute verstehe ich natürlich die Geschichte, und ich finde es immer noch faszinierend, zu sehen, dass sich so schnell ein Ort ändern kann. Berlin war vor 30 Jahren geteilt, und Menschen starben dabei, das Land zu verlassen oder in den anderen Stadtteil zu gehen. Und heutzutage ist es eine offene Stadt, die ganz anders ist und ganz frei ist."),
 (H, "Und das macht mir auch irgendwie Hoffnung für viele andere Situationen, die vielleicht heute sehr bedrohlich wirken mögen. Aber vielleicht verändern sich in der Zukunft die Dinge schneller, als man denkt."),
 (H, "Das war unser Video über die Berliner Mauer. Wir hoffen, es hat euch gefallen, und wenn ihr mal in Berlin seid, dann solltet ihr unbedingt diesen Ort auch besuchen. Danke schön, dass ihr da wart! Wir gehen jetzt zusammen noch einen Kaffee trinken.", unc("ASR: 'da wartön'")),
 (H, "Danke schön und bis bald. Tschüss!"),
]
for a in [(0, "(whole video)", "(edited)", "Cari's explanation at the Berlin Wall Memorial with a visiting learner group. Captions mostly good; punctuation and a few words corrected.", "high"),
          (0, "jasu", "Yasu", "Name spelling (as said later)", "high"), (8, "sind wir so mit den studenten gekommen die jetzt deutch lernen", "Diesmal bin ich mit den Studenten gekommen, die jetzt Deutsch lernen.", "ASR; perspective", "medium"),
          (16, "gedenkstckte", "Gedenkstätte", "ASR", "high"), (42, "nach dem zten weltkrieg", "Nach dem Zweiten Weltkrieg", "ASR", "high"), (65, "britten", "Briten", "Spelling", "high"),
          (82, "von dem in den westen", "von dem Osten in den Westen", "ASR (word missing)", "high"), (208, "ganze geschichte", "Ich finde die ganze Geschichte", "Beginning covered by music", "medium"),
          (271, "die aber die vielleicht in der zukunft ja vielleicht verändern sich", "Aber vielleicht verändern sich in der Zukunft", "Spoken self-correction smoothed", "medium"),
          (302, "da wartön", "da wart", "ASR", "high"), (319, "yasu ist auch ein mitglied bei easy german", "(ads)", "Membership plug", "high"), (343, "tchü ist ein video video okay okay it okay", "(omitted)", "Outtake", "high")]:
    c.log(*a)
V = c.vocab
V("Besuch haben", "Ausdruck", "to have visitors", "Wir haben heute Besuch von unserem Freund Yasu aus Japan.", "Am Wochenende haben wir Besuch.", level="expression", group="Alltag")
V("Spaziergang", "Nomen", "walk", "dass wir heute einen Spaziergang an der Berliner Mauer machen", "Nach dem Essen machen wir einen Spaziergang.", article="der", plural="die Spaziergänge", group="Freizeit")
V("Mauer", "Nomen", "wall", "an der Berliner Mauer", "Die Mauer stand von 1961 bis 1989.", article="die", plural="die Mauern", group="Geschichte", note="der Mauerbau, der Mauerfall")
V("Gedenkstätte", "Nomen", "memorial (site)", "an der Gedenkstätte an der Bernauer Straße", "Die Gedenkstätte ist kostenlos.", article="die", plural="die Gedenkstätten", group="Geschichte")
V("teilen", "Verb", "to divide", "Die Berliner Mauer hat Berlin für insgesamt 28 Jahre geteilt.", "Der Fluss teilt die Stadt.", group="Geschichte", forms="teilt – hat geteilt", note="die Teilung")
V("Weltkrieg", "Nomen", "world war", "Nach dem Zweiten Weltkrieg wurde Deutschland in zwei Länder geteilt", "Der Zweite Weltkrieg endete 1945.", article="der", plural="die Weltkriege", group="Geschichte")
V("Besatzungsmacht", "Nomen", "occupying power", "aber die Besatzungsmächte haben damals entschieden", "Die vier Besatzungsmächte teilten Berlin.", article="die", plural="die Besatzungsmächte", level="extra", group="Geschichte")
V("Zone", "Nomen", "zone, sector", "dass sie auch Berlin in vier Zonen teilen möchten", "Berlin hatte vier Zonen.", article="die", plural="die Zonen", group="Geschichte")
V("kontrollieren", "Verb", "to control, to check", "der von Amerikanern, Briten und Franzosen kontrolliert wurde", "An der Grenze wurden alle kontrolliert.", group="Politik", forms="kontrolliert – hat kontrolliert")
V("fliehen", "Verb", "to flee, to escape", "damit die Menschen nicht mehr von dem Osten in den Westen fliehen können", "Viele Menschen fliehen vor dem Krieg.", group="Geschichte", forms="flieht – floh – ist geflohen", note="die Flucht, der Flüchtling")
V("Originalzustand", "Nomen", "original condition", "Hier kann man die Mauer noch im Originalzustand sehen.", "Das Haus ist im Originalzustand.", article="der", plural="(kein Plural)", level="extra", group="Geschichte")
V("gedenken", "Verb + Gen.", "to commemorate, to remember", "hier gedenkt man der Menschen", "Wir gedenken der Opfer.", level="extra", group="Geschichte", forms="gedenkt – hat gedacht", note="das Gedenken")
V("leiden unter", "Verb + Dat.", "to suffer from/under", "die auch unter der Mauer gelitten haben", "Viele Familien litten unter der Teilung.", group="Gefühle", forms="leidet – litt – hat gelitten")
V("erschießen", "Verb", "to shoot dead", "Fotos von den Personen, die erschossen wurden", "An der Mauer wurden viele Menschen erschossen.", group="Geschichte", forms="erschießt – erschoss – hat erschossen")
V("überwinden", "Verb", "to overcome, to get over", "als sie versucht haben, die Mauer zu überwinden", "Sie hat ihre Angst überwunden.", group="Geschichte", forms="überwindet – überwand – hat überwunden")
V("Soldat", "Nomen", "soldier", "Es zeigt einen jungen, 19-jährigen Soldaten", "Der Soldat bewacht die Grenze.", article="der", plural="die Soldaten", group="Geschichte", note="n-Deklination: den Soldaten")
V("bewachen", "Verb", "to guard", "während er selbst die Mauer bewacht", "Ein Hund bewacht das Haus.", group="Geschichte", forms="bewacht – hat bewacht")
V("im Dienst", "Ausdruck", "on duty", "der mitten im Dienst", "Der Polizist ist heute im Dienst.", level="expression", group="Arbeit")
V("faszinierend", "Adj.", "fascinating", "Ich finde die ganze Geschichte der Teilung Berlins und auch Deutschlands irgendwie faszinierend.", "Das Museum ist faszinierend.", group="Bewertung")
V("in der Nähe von", "Ausdruck + Dat.", "near", "heutzutage wohne ich ganz in der Nähe von der Mauer", "Ich wohne in der Nähe vom Bahnhof.", level="expression", group="Orte")
V("fallen", "Verb", "to fall", "Als die Mauer gefallen ist, war ich erst sechs Jahre alt", "Die Mauer fiel am 9. November 1989.", group="Geschichte", forms="fällt – fiel – ist gefallen", note="der Mauerfall")
V("sich erinnern an", "Verb + Akk.", "to remember", "und ich erinnere mich noch ganz genau", "Ich erinnere mich gut an diesen Tag.", group="Gedächtnis", forms="erinnert sich – hat sich erinnert")
V("aufwecken", "Verb, trennbar", "to wake (someone) up", "dass an diesem Abend mein Vater zu mir kam und mich aufgeweckt hat", "Weck mich bitte um sieben auf!", group="Alltag", forms="weckt auf – hat aufgeweckt")
V("unter Tränen", "Ausdruck", "in tears", "und mir unter Tränen erzählt hat", "Sie hat unter Tränen gelacht.", level="expression", group="Gefühle")
V("Hoffnung", "Nomen", "hope", "das macht mir auch irgendwie Hoffnung", "Wir haben noch Hoffnung.", article="die", plural="die Hoffnungen", group="Gefühle", note="hoffen")
V("bedrohlich", "Adj.", "threatening", "die vielleicht heute sehr bedrohlich wirken mögen", "Die Situation wirkt bedrohlich.", group="Gefühle", note="die Bedrohung")
V("wirken", "Verb", "to seem, to appear", "die vielleicht heute sehr bedrohlich wirken mögen", "Er wirkt müde.", group="Wahrnehmung", forms="wirkt – hat gewirkt")
c.grammar_lib("passiv", ["Nach dem Zweiten Weltkrieg wurde Deutschland in zwei Länder geteilt", "der von Amerikanern, Briten und Franzosen kontrolliert wurde", "Fotos von den Personen, die erschossen wurden"],
 new=["Die Mauer wurde 1961 gebaut.", "Berlin wurde in vier Zonen geteilt.", "Die Grenze wurde 1989 geöffnet."],
 note="History is often told in the past passive: wurde + Partizip II. The agent is introduced with von + dative (von Amerikanern).", title_en="Passive in history: wurde geteilt")
c.grammar_lib("bitten_damit", ["diese Mauer zu bauen, damit die Menschen nicht mehr von dem Osten in den Westen fliehen können"],
 new=["Die DDR baute die Mauer, damit niemand fliehen konnte.", "Ich erkläre es langsam, damit alle es verstehen.", "Wir gehen früh los, damit wir pünktlich sind."],
 note="damit introduces a purpose clause with its own subject (verb at the end). If the subject is the same, um … zu is also possible.", title_en="Purpose with damit")
c.grammar_lib("perfekt_praeteritum", ["Als die Mauer gefallen ist, war ich erst sechs Jahre alt", "dass an diesem Abend mein Vater zu mir kam und mich aufgeweckt hat", "Berlin war vor 30 Jahren geteilt, und Menschen starben dabei"],
 new=["Als ich klein war, wohnten wir in Ostberlin.", "Am 9. November 1989 fiel die Mauer.", "Mein Vater hat mich geweckt und mir alles erzählt."],
 note="In personal memories, speakers mix Perfekt (ist gefallen, hat aufgeweckt) and Präteritum (war, kam, starben).", title_en="Telling memories: Perfekt and Präteritum")
t = c.t
c.write(
 title_de="Die Berliner Mauer", title_en="The Berlin Wall",
 hook="At the Berlin Wall Memorial on Bernauer Straße, Cari shows a visiting learner group from Japan how the wall divided the city for 28 years – and tells how her father woke her, in tears, on the night it fell.",
 study_time_min=100,
 outcomes=[{"de": "Ich kann die Geschichte der Berliner Mauer kurz erklären.", "en": "I can briefly explain the history of the Berlin Wall."},
  {"de": "Ich kann von einer Erinnerung erzählen.", "en": "I can tell a personal memory."},
  {"de": "Ich verwende das Passiv im Präteritum.", "en": "I use the past passive."},
  {"de": "Ich drücke einen Zweck mit damit aus.", "en": "I express purpose with damit."}],
 toc={"kommunikation": ["Geschichte erzählen", "sich erinnern", "einen Ort empfehlen"], "wortschatz": ["Geschichte und Politik", "Gefühle", "Gedenken"], "grammatik": ["Passiv: wurde geteilt", "damit", "Perfekt und Präteritum"], "aussprache": ["Jahreszahlen: neunzehnhunderteinundsechzig"], "landeskunde": "Mauerbau und Mauerfall", "film": "The Berlin Wall"},
 meet_episode={"intro": "Cari and Yasu, a friend from Japan visiting with his German learners, walk along the Berlin Wall Memorial. Cari explains the history and shares a memory from 1989.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Yasu", "role": "guest"}], "format": "Explanation on location.",
  "before_watch": ["What do you know about the Berlin Wall?", "When did it fall?", "Have you visited a memorial site?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where are Cari and the group?", "options": ["At the Berlin Wall Memorial", "At the Brandenburg Gate", "In a museum"], "answer": 0},
   {"q": "How long did the wall divide Berlin?", "options": ["28 years", "45 years", "10 years"], "answer": 0},
   {"q": "Why does the history give Cari hope?", "options": ["Things can change faster than you think", "The wall is still there", "Berlin is small"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Into how many zones was Berlin divided?", "options": ["Four", "Two", "Three"], "answer": 0, "t": t("vier Zonen")},
   {"q": "Why was the wall built?", "options": ["So people could not flee to the West", "To protect the city", "To mark a park"], "answer": 0, "t": t("fliehen können")},
   {"q": "What is the 'Window of Remembrance'?", "options": ["Photos of people killed at the wall", "A real window", "A café"], "answer": 0, "t": t("Fenster des Gedenkens")},
   {"q": "What does the famous photo show?", "options": ["A 19-year-old soldier fleeing", "A party on the wall", "Building the wall"], "answer": 0, "t": t("19-jährigen Soldaten")},
   {"q": "How old was Cari when the wall fell?", "options": ["Six", "Nineteen", "Thirty"], "answer": 0, "t": t("sechs Jahre alt")}]}},
 vocab_map={"title": "Die Berliner Mauer", "groups": [
   {"label": "Geschichte", "items": ["die Mauer", "der Weltkrieg", "die Besatzungsmacht", "die Zone", "teilen", "kontrollieren", "fliehen", "der Soldat", "bewachen", "erschießen", "überwinden", "fallen"]},
   {"label": "Gedenken", "items": ["die Gedenkstätte", "gedenken", "der Originalzustand", "leiden unter", "sich erinnern an"]},
   {"label": "Gefühle", "items": ["unter Tränen", "die Hoffnung", "bedrohlich", "wirken", "faszinierend"]},
   {"label": "Alltag", "items": ["Besuch haben", "der Spaziergang", "in der Nähe von", "aufwecken", "im Dienst"]}]},
 pronunciation={"focus": "Jahreszahlen: neunzehnhunderteinundsechzig", "explanation": "Years before 2000 are read in hundreds: 1961 = neunzehnhunderteinundsechzig, 1989 = neunzehnhundertneunundachtzig. From 2000: zweitausend, 2019 = zweitausendneunzehn. Don't say 'im' before a year: Die Mauer fiel 1989 (or: im Jahr 1989).",
  "items": [{"de": "1945", "note": "neunzehnhundertfünfundvierzig"}, {"de": "1961", "note": "neunzehnhunderteinundsechzig"}, {"de": "1989", "note": "neunzehnhundertneunundachtzig"}, {"de": "1990", "note": "neunzehnhundertneunzig"}],
  "task": "Sagen Sie laut: „Die Mauer wurde 1961 gebaut und fiel 1989.“"},
 real_life=[{"title": "In der Gedenkstätte", "context": "Eine Führung. / A guided tour.", "lines": [
   {"speaker": "Guide", "text": "Hier sehen Sie die Mauer im Originalzustand."}, {"speaker": "Besucherin", "text": "Wann wurde sie gebaut?"},
   {"speaker": "Guide", "text": "Am 13. August 1961. Die DDR baute sie, damit die Menschen nicht in den Westen fliehen konnten."},
   {"speaker": "Besucherin", "text": "Und wie viele Menschen sind hier gestorben?"}, {"speaker": "Guide", "text": "An der Berliner Mauer wurden mindestens 140 Menschen getötet."}]},
  {"title": "Erinnerungen", "context": "Eine Enkelin fragt ihre Oma. / A granddaughter asks her grandma.", "lines": [
   {"speaker": "Lina", "text": "Oma, wo warst du, als die Mauer gefallen ist?"}, {"speaker": "Oma", "text": "Zu Hause in Ostberlin. Ich habe es im Fernsehen gesehen."},
   {"speaker": "Lina", "text": "Was hast du gemacht?"}, {"speaker": "Oma", "text": "Ich habe deinen Vater aufgeweckt, und wir sind zur Grenze gegangen. Alle haben unter Tränen gefeiert."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Gedenkstätte", "Ort zur Erinnerung"], ["fliehen", "schnell weggehen, um sich zu retten"], ["bewachen", "aufpassen, dass niemand kommt oder geht"], ["überwinden", "über ein Hindernis kommen"], ["die Besatzungsmacht", "ein Land, das ein anderes Land kontrolliert"], ["unter Tränen", "weinend"], ["bedrohlich", "gefährlich wirkend"], ["aufwecken", "jemanden wach machen"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Geschichte", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wer kontrollierte den Westteil Berlins?", "options": ["Amerikaner, Briten und Franzosen", "die Sowjetunion", "die DDR"], "answer": 0, "explain": "„… von Amerikanern, Briten und Franzosen …“", "t": t("Franzosen")},
   {"q": "Was ist die Gedenkstätte an der Bernauer Straße?", "options": ["der bekannteste Ort, um die Mauer zu sehen", "ein Bahnhof", "ein Café"], "answer": 0, "explain": "„… der bekannteste Ort in Berlin …“", "t": t("bekannteste Ort")},
   {"q": "Was kann man am Fenster des Gedenkens tun?", "options": ["Geschichten anhören oder lesen", "Kaffee trinken", "Souvenirs kaufen"], "answer": 0, "explain": "„… anhören oder durchlesen.“", "t": t("anhören oder durchlesen")},
   {"q": "Wer hat Cari in der Nacht des Mauerfalls geweckt?", "options": ["ihr Vater", "ihre Mutter", "ihre Schwester"], "answer": 0, "explain": "„… mein Vater … hat mich aufgeweckt …“", "t": t("aufgeweckt")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Berlin lag im Westen Deutschlands.", "answer": False, "explain": "„… lag zwar im Osten …“", "t": t("im Osten von Deutschland")},
   {"q": "An der Bernauer Straße sieht man die Mauer im Originalzustand.", "answer": True, "explain": "„… im Originalzustand sehen.“", "t": t("Originalzustand")},
   {"q": "Cari hat 1989 sofort verstanden, was passiert war.", "answer": False, "explain": "„… überhaupt nicht verstanden …“", "t": t("überhaupt nicht verstanden")},
   {"q": "Cari wohnt heute in der Nähe der Mauer.", "answer": True, "explain": "„… ganz in der Nähe von der Mauer …“", "t": t("in der Nähe von der Mauer")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Passiv im Präteritum", "instruction_de": "Ergänzen Sie wurde/wurden + Partizip.", "instruction_en": "Past passive.", "items": [
   {"q": "Deutschland ___ in zwei Länder geteilt.", "answers": ["wurde"], "explain": "Singular."},
   {"q": "Viele Menschen ___ an der Mauer erschossen.", "answers": ["wurden"], "explain": "Plural."},
   {"q": "Die Mauer wurde 1961 ___. (bauen)", "answers": ["gebaut"], "explain": "Partizip II."},
   {"q": "Der Westteil wurde von den Alliierten ___. (kontrollieren)", "answers": ["kontrolliert"], "explain": "ohne ge-."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "damit oder um … zu?", "instruction_de": "Ergänzen Sie damit oder um.", "instruction_en": "damit or um.", "items": [
   {"q": "Die DDR baute die Mauer, ___ die Menschen nicht fliehen konnten.", "answers": ["damit"], "explain": "anderes Subjekt."},
   {"q": "Wir kommen hierher, ___ die Mauer zu sehen.", "answers": ["um"], "explain": "gleiches Subjekt + zu."},
   {"q": "Cari erklärt alles langsam, ___ die Gruppe es versteht.", "answers": ["damit"], "explain": "anderes Subjekt."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Präteritum", "instruction_de": "Ergänzen Sie das Präteritum.", "instruction_en": "Simple past.", "items": [
   {"q": "Als die Mauer fiel, ___ ich sechs Jahre alt. (sein)", "answers": ["war"], "explain": "sein → war."},
   {"q": "Mein Vater ___ zu mir. (kommen)", "answers": ["kam"], "explain": "kommen → kam."},
   {"q": "Menschen ___ an der Grenze. (sterben)", "answers": ["starben"], "explain": "sterben → starben."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["geteilt.", "Berlin", "in vier Zonen", "wurde"], "answer": "Berlin wurde in vier Zonen geteilt.", "alt": []},
   {"words": ["war ich", "Als die Mauer fiel,", "sechs Jahre alt."], "answer": "Als die Mauer fiel, war ich sechs Jahre alt.", "alt": []},
   {"words": ["noch ganz genau.", "mich", "Ich erinnere"], "answer": "Ich erinnere mich noch ganz genau.", "alt": []},
   {"words": ["unbedingt", "Ihr solltet", "besuchen.", "diesen Ort"], "answer": "Ihr solltet diesen Ort unbedingt besuchen.", "alt": ["Ihr solltet unbedingt diesen Ort besuchen."]}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Hier gedenkt man der Menschen.“", "options": ["Man erinnert sich an die Menschen.", "Man denkt an die Zukunft.", "Man trifft Menschen."], "answer": 0, "explain": "gedenken = sich respektvoll erinnern.", "t": t("gedenkt man")},
   {"q": "„mitten im Dienst“", "options": ["während der Arbeit", "nach der Arbeit", "im Urlaub"], "answer": 0, "explain": "Dienst = Arbeit (Soldat, Polizei).", "t": t("mitten im Dienst")},
   {"q": "„Das macht mir Hoffnung.“", "options": ["Ich bin optimistischer.", "Ich habe Angst.", "Ich bin traurig."], "answer": 0, "explain": "Hoffnung = positiver Blick in die Zukunft.", "t": t("Hoffnung")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Eine Erinnerung", "instruction_de": "Erzählen Sie von einem historischen oder persönlichen Ereignis, an das Sie sich gut erinnern (60–80 Wörter). Wo waren Sie? Was ist passiert? Was haben Sie gefühlt? Verwenden Sie Perfekt und Präteritum.", "instruction_en": "Tell a memory.",
   "items": [{"q": "Ich erinnere mich noch genau …"}],
   "model": "Ich erinnere mich noch genau an das Finale der Fußball-WM 2014. Ich war damals zwölf Jahre alt und wohnte mit meinen Eltern in Hamburg. Wir haben das Spiel mit den Nachbarn im Garten gesehen. Als Deutschland das Tor schoss, sprangen alle auf und schrien. Nach dem Spiel sind wir in die Stadt gefahren, und überall haben Menschen gefeiert. Ich habe damals nicht ganz verstanden, warum Erwachsene unter Tränen lachten, aber heute weiß ich: Das war etwas ganz Besonderes."}],
 speaking_mission={"goal": "Stadtführung: Erklären Sie in zwei Minuten einen historischen Ort in Ihrer Stadt oder in Berlin. / Give a short tour.",
  "prep": ["Was ist der Ort?", "Was ist dort passiert? (Passiv)", "Warum ist er wichtig?"],
  "starters": ["Hier sehen Sie …", "… wurde … gebaut.", "…, damit …", "Ich erinnere mich, dass …", "Sie sollten unbedingt …"],
  "checklist": ["I used the past passive.", "I used damit.", "I said at least one year correctly.", "I gave a recommendation."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Wie lange hat die Mauer Berlin geteilt?", "a": "28 Jahre"}, {"q": "Passiv: Man teilte Berlin. →", "a": "Berlin wurde geteilt."}, {"q": "„damit“ oder „um … zu“: verschiedenes Subjekt?", "a": "damit"},
   {"q": "Präteritum von „fliehen“?", "a": "floh"}, {"q": "Wo ist die bekannteste Mauer-Gedenkstätte?", "a": "an der Bernauer Straße"}, {"q": "Lies laut: 1989", "a": "neunzehnhundertneunundachtzig"}],
  "can_do": ["I can explain the Berlin Wall briefly.", "I can tell a memory.", "I can use the past passive.", "I can use damit."]},
 sprachmemo={"prompts": ["Was wissen Sie über die Berliner Mauer?", "Gibt es in Ihrem Land einen wichtigen Gedenkort?", "An welches historische Ereignis erinnern Sie sich?", "Welche Hoffnung haben Sie für die Zukunft?"]},
 culture_note={"title": "Mauerbau und Mauerfall", "text": "On 13 August 1961 the GDR (East Germany) began building the Berlin Wall to stop its citizens from fleeing to West Berlin; by then, millions had already left. The wall, around 155 km long including the border with Brandenburg, divided families and streets for 28 years. At least 140 people were killed trying to cross it. On the evening of 9 November 1989, after weeks of peaceful protests, the border was opened unexpectedly, and thousands of Berliners crossed and celebrated. Less than a year later, on 3 October 1990, Germany was reunified; this date is now a national holiday, the Tag der Deutschen Einheit."})
