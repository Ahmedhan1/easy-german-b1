"""ep113 – How to make a phone call in German | Super Easy German (107)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(113, "mRgJCvcAFQU", "How to make a phone call in German | Super Easy German (107)", 446, ads=[(399, 424, "App plug")])
H, M, P = "Cari", "Maria", lambda n: f"Person {n}"
c.U = [
 (H, "In unserem Video heute zeigen wir euch, wie man in Deutschland jemanden anruft. Maria, welche Situationen zeigen wir?"),
 (M, "Gleich einmal, wie wir einen Arzt anrufen, dann einmal, wie wir einen Freund anrufen, einmal, wie man Pizza bestellt, und einmal, wie man in einem Restaurant einen Tisch bestellt."),
 (H, "Die wichtigsten Situationen, jetzt mit Maria. Los geht's!"),
 (P(1), "Ja, hallo?"), (M, "Hallo! Bin ich da richtig beim Lungenfacharzt Müller?"), (P(1), "Ja, richtig."),
 (M, "Sehr gut. Ich würde gerne einen Termin machen. Ist da heute noch was frei?"),
 (P(1), "Heute geht es leider nicht. Sie könnten aber gleich morgen in der Früh kommen. Morgen wäre noch ein Termin frei."),
 (M, "Ja, das wäre mir wichtig, weil ich gerade totale Schmerzen in der Lunge habe. Wenn ich einatme, dann tut's auch im Rücken weh."), (P(1), "Ist es sehr akut?", unc("Partly unclear")),
 (M, "Ja."), (P(1), "Das kann ich von hier aus jetzt nicht sagen. Haben Sie eine Überweisung vom Allgemeinarzt?"),
 (M, "Ja, genau. Da war ich heute Morgen, der hat mich an Sie weitergeleitet.", unc("Partly unclear")),
 (P(1), "Okay. Dann, wie gesagt, kann ich Ihnen morgen 9 Uhr 30 anbieten."), (M, "Perfekt. Das erleichtert mich total."),
 (P(1), "Und wie ist Ihr Name?", unc("The name given is omitted")), (M, "Perfekt. Dann sehen wir uns morgen um 9 Uhr 30. Vielen Dank! Auf Wiederhören!"),
 (M, "Hallo, Peter! Wie geht's dir?"), (P(2), "Mir geht's ganz gut."), (M, "Wo bist du gerade?"), (P(2), "In Berlin."),
 (M, "Wo genau?"), (P(2), "Am Kollwitzplatz.", unc("ASR: 'hat cassano li na'; place name uncertain")), (M, "Na ja, da bin ich jetzt auch gerade in der Nähe.", unc("Partly unclear")),
 (M, "Was hast du denn heute noch vor?"), (P(2), "Vielleicht noch ein bisschen basteln, kochen."), (M, "Was willst du denn kochen? Ich habe Hunger."),
 (P(2), "Na ja, mal sehen, was meine Frau so da hat.", unc("Partly unclear")), (M, "Deine Frau habe ich auch schon lange nicht mehr gesehen. Wollen wir nicht zusammen essen gehen?"),
 (P(2), "Ich weiß nicht, ob das heute so das Wahre ist."), (M, "Alles klar. Ja, gut, dann vielleicht an einem anderen Tag?"),
 (P(2), "Ja, machen wir vielleicht ein andermal. Pfingsten?"), (M, "Das passt mir auch. Da habe ich auch noch nichts vor. Okay, gut, dann rufe ich wann anders noch mal an."),
 (P(2), "Ja, mach das."), (M, "Dann melde ich mich noch mal."),
 (M, "Hey, wie geht's?"), (P(3), "Ja, gut."), (M, "Was machst du gerade so?"), (P(3), "Eigentlich bin ich gerade auf dem Weg in den Park. Ich wollte dort ein bisschen relaxen.", unc("ASR: 'in ein paar tagen'")),
 (M, "Okay. Ich wollte eigentlich was mit dir machen. Hättest du noch spontan Zeit?", unc("ASR: 'mit dem wachen'")), (P(3), "Wofür? Worum geht's?"),
 (M, "Ich wollte eigentlich zum See fahren, weil gerade noch so schönes Wetter ist. Aber ich könnte auch in den Park kommen. Was hältst du davon?", unc("ASR: 'kader'")),
 (P(3), "Wenn du mir ein Bier mitbringst, klar. Auf ein Bier kann ich dich immer einladen.", unc("Partly unclear")), (M, "Ja, dann warte auf mich."),
 (P(3), "Alles klar."), (M, "Dann sehen wir uns gleich. Ich freue mich."), (P(3), "Gut, bis gleich!"),
 (P(4), "Ja, hallo?"), (M, "Hallo! Ich würde gerne drei Pizzen bestellen und einen Salat."), (P(4), "Okay. Zum Liefern oder zum Selbstabholen?", unc("ASR: 'zur selben abend'")),
 (M, "Zum Liefern, bitte."), (P(4), "Okay. Welche Pizzen?"), (M, "Die Nummer 43, die 22 und die 7."),
 (M, "Und einen Salat, den hatte ich auch noch nicht genannt. Das war die Nummer 14.", unc("Partly unclear")), (P(4), "Nummer 14, okay."),
 (M, "Ist da Mozzarella drin oder Käse? Weil ich laktoseintolerant bin."), (P(4), "Ja, da ist Käse drin, kann ich aber rauslassen.", unc("Partly unclear")),
 (M, "Alles klar, perfekt. Vielen Dank!"), (P(4), "Joghurt- oder Balsamico-Dressing?"), (M, "Haben Sie auch Senf-Dressing?"), (P(4), "Nein, leider."),
 (M, "Alles klar, gut. Dann nehme ich Balsamico."), (P(4), "Okay, gut. Wohin soll die Lieferung gehen?", unc("ASR: 'wohin soll in die form wirkt'")),
 (M, "In die Müllerstraße.", unc("House number omitted")), (P(4), "Okay. Gute halbe Stunde."), (M, "Super, vielen Dank! Auf Wiederhören!"),
 (P(5), "Ja, hallo?"), (M, "Hallo! Ich würde gerne einen Tisch reservieren. Kann ich für heute Abend noch einen Tisch reservieren?"),
 (P(5), "Einen Tisch bei mir zu Hause?"), (M, "Ach nee, ich würde gern einen Tisch bestellen bei Ihnen, heute, in der Pizzeria.", unc("A joke by the actor")),
 (P(5), "Okay. Mit wie vielen Personen kommen Sie denn?", unc("ASR: 'million personen'")),
 (M, "Angedacht sind jetzt vier. Es könnte aber auch sein, dass noch ein Fünfter dazukommt. Wäre das ein Problem?"), (P(5), "Kein Problem. Dann machen wir mal sechs. Vielleicht kommt ja noch jemand."),
 (P(5), "Auf welchen Namen geht das?"), (M, "(Name)", unc("Name omitted")), (P(5), "Wie schreibt man das?"), (M, "(Buchstabiert)", unc("Spelling omitted")),
 (P(5), "Okay, also sechs Personen. Wann wollen Sie denn kommen?"), (M, "19 Uhr. Geht das noch? Ist da noch was frei?"),
 (P(5), "19 Uhr ist perfekt. Das ist vor unserer Rushhour."), (M, "Okay, also 19 Uhr. Auf Wiederhören, vielen Dank!"),
 (H, "Maria, wie war es?"), (M, "Total schön. Wir haben richtig tolle Schauspieler getroffen."),
 (H, "Wir hoffen, ihr konntet etwas lernen, und wenn ihr demnächst mal irgendwo anruft, dann wisst ihr, wie ihr das tun könnt."),
 (H, "Danke, Maria! Wir sehen uns ganz bald wieder, nämlich schon am Sonntag."),
]
for a in [(0, "(whole video)", "(edited)", "Role plays: Maria phones passers-by who improvise the other role. The captions often contain each line twice (spoken line plus on-screen repetition); duplicates are removed.", "medium"),
          (36, "bin ich da richtig bei lungenfacharzt müller", "(duplicate)", "On-screen repetition", "high"), (69, "bereisung", "Überweisung", "ASR (self-corrected in the video)", "high"),
          (77, "da ich heute morgen der hat nicht weitergeleitet an sie", "Da war ich heute Morgen, der hat mich an Sie weitergeleitet.", "ASR", "low"),
          (85, "39", "9 Uhr 30", "ASR", "high"), (93, "frau wallis", "(name omitted)", "Personal name", "high"),
          (132, "hat cassano li na", "Am Kollwitzplatz", "ASR; place name uncertain", "low"), (149, "meine frau ist sogar so da mal geklickt hat", "was meine Frau so da hat", "ASR", "low"),
          (174, "schönsten vielleicht ein andermal", "ein andermal", "ASR", "medium"), (188, "ja mag das und testen", "Ja, mach das.", "ASR", "low"),
          (199, "ja völlig zu hören es gibt mir", "Ja, gut.", "Unclear", "low"), (208, "in ein paar tagen", "in den Park", "ASR; context ('relaxen', 'in den Park kommen')", "low"),
          (216, "mit dem wachen", "mit dir machen", "ASR", "medium"), (226, "kader", "Park", "ASR; context", "low"),
          (226, "wenn du mich liebst klar auf ein bier kann ich immer kann ich immer ein laden", "Wenn du mir ein Bier mitbringst, klar. Auf ein Bier kann ich dich immer einladen.", "Garbled; low confidence", "low"),
          (261, "zur selben abend", "zum Selbstabholen", "ASR", "medium"), (270, "welche therapie zu sonst", "Welche Pizzen?", "ASR", "medium"),
          (279, "was es das vierte größten trapezen", "(omitted)", "Unclear", "low"), (286, "laktoseintoleranz … wir drehen kann ich aber raus lassen", "laktoseintolerant … kann ich aber rauslassen", "ASR", "medium"),
          (294, "rising joghurt … bei nico", "Joghurt- … Balsamico", "ASR", "medium"), (301, "müllerstraße neuen ministranten", "Müllerstraße", "House number omitted", "medium"),
          (339, "million personen", "Mit wie vielen Personen", "ASR", "high"), (356, "welche namen des aufwandes … wls", "(name and spelling omitted)", "Personal data", "high"),
          (431, "und meine telefonnummer ist 0 1 578 123456 …", "(omitted)", "Outtake with a phone number", "high")]:
    c.log(*a)
V = c.vocab
V("anrufen", "Verb, trennbar", "to call, to phone", "wie man in Deutschland jemanden anruft", "Ich rufe dich morgen an.", group="Telefon", forms="ruft an – hat angerufen", note="der Anruf")
V("Bin ich da richtig bei …?", "Redemittel", "Have I reached …?", "Bin ich da richtig beim Lungenfacharzt Müller?", "Bin ich da richtig bei der Firma Schmidt?", level="expression", group="Telefon")
V("Facharzt", "Nomen", "specialist (doctor)", "Bin ich da richtig beim Lungenfacharzt Müller?", "Ich brauche einen Termin beim Facharzt.", article="der", plural="die Fachärzte", group="Gesundheit", note="die Fachärztin")
V("einen Termin machen", "Ausdruck", "to make an appointment", "Ich würde gerne einen Termin machen.", "Ich möchte einen Termin beim Zahnarzt machen.", level="expression", group="Gesundheit")
V("in der Früh", "Ausdruck (süddt.)", "early in the morning", "Sie könnten aber gleich morgen in der Früh kommen.", "Ich stehe in der Früh um sechs auf.", level="expression", group="Zeit")
V("Schmerzen", "Nomen, Plural", "pain", "weil ich gerade totale Schmerzen in der Lunge habe", "Ich habe Schmerzen im Knie.", article="die", plural="die Schmerzen", group="Gesundheit")
V("einatmen", "Verb, trennbar", "to breathe in", "Wenn ich einatme, dann tut's auch im Rücken weh.", "Atmen Sie tief ein!", group="Körper", forms="atmet ein – hat eingeatmet", note="Gegenteil: ausatmen")
V("wehtun", "Verb, trennbar", "to hurt", "dann tut's auch im Rücken weh", "Mir tut der Kopf weh.", group="Gesundheit", forms="tut weh – hat wehgetan")
V("Überweisung", "Nomen", "referral (medical)", "Haben Sie eine Überweisung vom Allgemeinarzt?", "Für den Facharzt brauchen Sie eine Überweisung.", article="die", plural="die Überweisungen", group="Gesundheit", note="also: bank transfer")
V("Allgemeinarzt", "Nomen", "GP, family doctor", "Haben Sie eine Überweisung vom Allgemeinarzt?", "Zuerst gehe ich zum Allgemeinarzt.", article="der", plural="die Allgemeinärzte", group="Gesundheit", note="also: der Hausarzt")
V("anbieten", "Verb, trennbar", "to offer", "kann ich Ihnen morgen 9 Uhr 30 anbieten", "Kann ich Ihnen einen Kaffee anbieten?", group="Kommunikation", forms="bietet an – hat angeboten")
V("erleichtern", "Verb", "to relieve", "Das erleichtert mich total.", "Die Nachricht hat mich sehr erleichtert.", group="Gefühle", forms="erleichtert – hat erleichtert", note="erleichtert sein")
V("Auf Wiederhören!", "Redemittel", "Goodbye! (on the phone)", "Vielen Dank! Auf Wiederhören!", "Danke für Ihren Anruf. Auf Wiederhören!", level="expression", group="Telefon")
V("vorhaben", "Verb, trennbar", "to plan, to intend", "Was hast du denn heute noch vor?", "Hast du am Wochenende etwas vor?", group="Pläne", forms="hat vor – hat vorgehabt")
V("basteln", "Verb", "to do crafts, to tinker", "Vielleicht noch ein bisschen basteln, kochen.", "Die Kinder basteln Sterne.", group="Freizeit", forms="bastelt – hat gebastelt")
V("das Wahre sein", "Ausdruck, ugs.", "to be ideal, the real thing", "Ich weiß nicht, ob das heute so das Wahre ist.", "Regen im Urlaub ist nicht das Wahre.", level="expression", group="Bewertung")
V("ein andermal", "Adv.", "another time", "Ja, machen wir vielleicht ein andermal.", "Heute nicht, vielleicht ein andermal.", group="Pläne")
V("sich melden", "Verb", "to get in touch", "Dann melde ich mich noch mal.", "Melde dich, wenn du angekommen bist!", group="Telefon", forms="meldet sich – hat sich gemeldet")
V("spontan", "Adj.", "spontaneous(ly), at short notice", "Hättest du noch spontan Zeit?", "Wir sind spontan ans Meer gefahren.", group="Pläne")
V("Was hältst du davon?", "Redemittel", "What do you think (of that)?", "Aber ich könnte auch in den Park kommen. Was hältst du davon?", "Wir gehen ins Kino. Was hältst du davon?", level="expression", group="Vorschläge")
V("liefern", "Verb", "to deliver", "Zum Liefern, bitte.", "Die Pizzeria liefert bis 23 Uhr.", group="Bestellen", forms="liefert – hat geliefert", note="die Lieferung")
V("laktoseintolerant", "Adj.", "lactose intolerant", "Weil ich laktoseintolerant bin.", "Ich bin laktoseintolerant und trinke Hafermilch.", group="Gesundheit")
V("rauslassen", "Verb, trennbar, ugs.", "to leave out", "kann ich aber rauslassen", "Können Sie die Zwiebeln rauslassen?", group="Bestellen", forms="lässt raus – hat rausgelassen", note="= weglassen")
V("einen Tisch reservieren", "Ausdruck", "to book a table", "Ich würde gerne einen Tisch reservieren.", "Ich möchte für Samstag einen Tisch reservieren.", level="expression", group="Restaurant")
V("angedacht sein", "Ausdruck", "to be planned (provisionally)", "Angedacht sind jetzt vier.", "Angedacht ist ein Treffen im Mai.", level="extra", group="Pläne")
V("Auf welchen Namen?", "Redemittel", "Under what name?", "Auf welchen Namen geht das?", "Auf welchen Namen ist die Reservierung?", level="expression", group="Restaurant")
V("buchstabieren", "Verb", "to spell", "Wie schreibt man das?", "Können Sie das bitte buchstabieren?", group="Telefon", forms="buchstabiert – hat buchstabiert")
c.grammar_lib("hoefliche_bitten_konj2", ["Ich würde gerne einen Termin machen.", "Ich würde gerne drei Pizzen bestellen und einen Salat.", "Wäre das ein Problem?"],
 new=["Ich hätte gern einen Termin.", "Könnten Sie mich zurückrufen?", "Wäre morgen um zehn möglich?"],
 note="On the phone, polite requests use würde gern, hätte gern, könnten Sie, wäre … möglich.", title_en="Polite requests on the phone")
c.grammar_lib("konj2_modal", ["Sie könnten aber gleich morgen in der Früh kommen.", "Hättest du noch spontan Zeit?", "Aber ich könnte auch in den Park kommen."],
 new=["Hättest du morgen Zeit?", "Wir könnten ins Kino gehen.", "Sie könnten auch nächste Woche kommen."],
 note="Suggestions and offers: könnte(n) + infinitive; questions about availability: Hättest du / Hätten Sie Zeit?", title_en="Offers and suggestions: könnten, hättest")
c.grammar_new("telefon_redemittel", "Am Telefon: Redemittel", "Phone phrases",
 "Typical phone structure: 1) answer with your name (or 'Ja, hallo?'); 2) the caller greets and checks: Bin ich da richtig bei …? / Hier spricht …; 3) the request: Ich würde gern … / Ich rufe an, weil …; 4) details: Auf welchen Namen? Wie schreibt man das? 5) goodbye: Auf Wiederhören! (formal) / Tschüss, bis dann! (informal). With friends: Hey, wie geht's? Was machst du gerade? Hast du Zeit? Ich melde mich noch mal.",
 {"head": ["formell", "informell"], "rows": [["Bin ich da richtig bei …?", "Hey, wie geht's?"], ["Ich würde gern einen Termin machen.", "Hast du spontan Zeit?"], ["Auf welchen Namen?", "Was hältst du davon?"], ["Wie schreibt man das?", "Ich melde mich noch mal."], ["Auf Wiederhören!", "Bis gleich! / Tschüss!"]]},
 ["Bin ich da richtig beim Lungenfacharzt Müller?", "Auf welchen Namen geht das?", "Dann melde ich mich noch mal."],
 ["Guten Tag, hier spricht Anna Weber.", "Ich rufe an, weil ich einen Termin verschieben möchte.", "Können Sie mich bitte zurückrufen?"],
 "Auf Wiedersehen is for face-to-face goodbyes – on the phone, say Auf Wiederhören.",
 [{"q": "Abschied am Telefon (formell)?", "a": "Auf Wiederhören!"}, {"q": "Wie fragt man nach dem Namen für eine Reservierung?", "a": "Auf welchen Namen?"}, {"q": "Wie prüft man, ob man die richtige Nummer hat?", "a": "Bin ich da richtig bei …?"}])
t = c.t
c.write(
 title_de="Telefonieren auf Deutsch", title_en="Making phone calls in German",
 hook="Phoning in a foreign language is scary. Maria makes four typical calls – to a specialist doctor, to two friends and to a pizzeria (once to order, once to book a table) – and Berliners on the street play the other side, with lots of improvisation and humour.",
 study_time_min=100,
 outcomes=[{"de": "Ich kann einen Arzttermin am Telefon vereinbaren.", "en": "I can make a doctor's appointment by phone."},
  {"de": "Ich kann Essen bestellen und einen Tisch reservieren.", "en": "I can order food and book a table."},
  {"de": "Ich kann Freunde anrufen und mich verabreden.", "en": "I can call friends and arrange to meet."},
  {"de": "Ich kenne formelle und informelle Redemittel am Telefon.", "en": "I know formal and informal phone phrases."}],
 toc={"kommunikation": ["beim Arzt anrufen", "Essen bestellen, Tisch reservieren", "sich verabreden"], "wortschatz": ["Telefon", "Gesundheit", "Restaurant und Bestellen"], "grammatik": ["höfliche Bitten", "könnten, hättest", "Redemittel am Telefon"], "aussprache": ["Buchstabieren: das deutsche Alphabet"], "landeskunde": "Arzttermine und Überweisungen", "film": "How to make a phone call in German"},
 meet_episode={"intro": "Maria acts out four typical phone calls; passers-by play the doctor's receptionist, friends and pizzeria staff.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Maria", "role": "caller"}, {"name": "Passers-by", "role": "improvising actors"}], "format": "Role plays.",
  "before_watch": ["Do you find phoning in German difficult?", "Which calls do you make most often?", "How do you say goodbye on the phone in your language?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "How many situations does Maria show?", "options": ["Four", "Two", "Six"], "answer": 0},
   {"q": "Who plays the other person in the calls?", "options": ["People on the street", "Professional actors", "Cari"], "answer": 0},
   {"q": "Which call is NOT in the video?", "options": ["Calling the police", "Calling a doctor", "Ordering pizza"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What kind of doctor does Maria call?", "options": ["A lung specialist", "A dentist", "An eye doctor"], "answer": 0, "t": t("Lungenfacharzt")},
   {"q": "What time is the appointment?", "options": ["Tomorrow at 9:30", "Today at 3", "Tomorrow at 7"], "answer": 0, "t": t("9 Uhr 30 anbieten")},
   {"q": "When will Maria and Peter meet?", "options": ["Maybe at Whitsun (Pfingsten)", "Today", "Never"], "answer": 0, "t": t("Pfingsten")},
   {"q": "Why does Maria ask about cheese?", "options": ["She is lactose intolerant", "She loves cheese", "She is vegan"], "answer": 0, "t": t("laktoseintolerant")},
   {"q": "For how many people is the table?", "options": ["Six", "Four", "Two"], "answer": 0, "t": t("Dann machen wir mal sechs")}]}},
 vocab_map={"title": "Am Telefon", "groups": [
   {"label": "Telefon", "items": ["anrufen", "Bin ich da richtig bei …?", "Auf Wiederhören!", "sich melden", "buchstabieren", "Auf welchen Namen?"]},
   {"label": "Gesundheit", "items": ["der Facharzt", "der Allgemeinarzt", "die Überweisung", "einen Termin machen", "die Schmerzen", "einatmen", "wehtun", "laktoseintolerant"]},
   {"label": "Pläne und Verabredungen", "items": ["vorhaben", "basteln", "das Wahre sein", "ein andermal", "spontan", "Was hältst du davon?", "angedacht sein", "in der Früh"]},
   {"label": "Bestellen und Reservieren", "items": ["liefern", "rauslassen", "einen Tisch reservieren", "anbieten", "erleichtern"]}]},
 pronunciation={"focus": "Buchstabieren: das deutsche Alphabet", "explanation": "When you spell your name on the phone, some letters are tricky for learners: E [eː], I [iː], J [jɔt], V [faʊ], W [veː], Y [ˈʏpsilɔn], Z [tsɛt]. Umlauts: Ä [ɛː], Ö [øː], Ü [yː]; ß = 'Eszett'. Germans often use names to clarify: 'A wie Anton, B wie Berta'.",
  "items": [{"de": "W – V", "note": "Weh – Fau"}, {"de": "E – I", "note": "Eh – Ih"}, {"de": "J – Y", "note": "Jott – Ypsilon"}, {"de": "M wie Martha, A wie Anton", "note": "spelling with names"}],
  "task": "Buchstabieren Sie Ihren Vor- und Nachnamen laut, wie am Telefon."},
 real_life=[{"title": "Termin verschieben", "context": "Sie rufen in der Arztpraxis an. / Calling the doctor's practice.", "lines": [
   {"speaker": "Praxis", "text": "Praxis Dr. Klein, guten Tag."}, {"speaker": "Sie", "text": "Guten Tag, hier spricht Ali Demir. Ich habe morgen um 10 Uhr einen Termin, aber ich kann leider nicht kommen."},
   {"speaker": "Praxis", "text": "Kein Problem. Ich könnte Ihnen Donnerstag um 14 Uhr anbieten."}, {"speaker": "Sie", "text": "Das passt mir gut. Brauche ich eine Überweisung?"},
   {"speaker": "Praxis", "text": "Nein, wir sind eine Hausarztpraxis. Bis Donnerstag, auf Wiederhören!"}, {"speaker": "Sie", "text": "Vielen Dank, auf Wiederhören!"}]},
  {"title": "Verabredung", "context": "Sie rufen eine Freundin an. / Calling a friend.", "lines": [
   {"speaker": "Sie", "text": "Hey, Julia! Was machst du gerade?"}, {"speaker": "Julia", "text": "Nichts Besonderes. Warum?"},
   {"speaker": "Sie", "text": "Hättest du spontan Zeit? Wir könnten an den See fahren. Was hältst du davon?"}, {"speaker": "Julia", "text": "Gute Idee! In einer halben Stunde bei dir?"},
   {"speaker": "Sie", "text": "Super, bis gleich!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Formell oder informell?", "instruction_de": "Ordnen Sie die passende Antwort zu.", "instruction_en": "Match question and answer.", "pairs": [["Bin ich da richtig bei Dr. Müller?", "Ja, richtig."], ["Haben Sie eine Überweisung?", "Ja, vom Allgemeinarzt."], ["Zum Liefern oder zum Abholen?", "Zum Liefern, bitte."], ["Auf welchen Namen geht das?", "Auf den Namen Weber."], ["Wie schreibt man das?", "W-E-B-E-R."], ["Hast du spontan Zeit?", "Ja, worum geht's?"], ["Was hältst du davon?", "Gute Idee!"], ["Vielen Dank, auf Wiederhören!", "Auf Wiederhören!"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Die Anrufe", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wo hat Maria Schmerzen?", "options": ["in der Lunge und im Rücken", "im Kopf", "im Bauch"], "answer": 0, "explain": "„… Schmerzen in der Lunge … im Rücken weh.“", "t": t("im Rücken weh")},
   {"q": "Was will Peter heute noch machen?", "options": ["basteln und kochen", "arbeiten", "schwimmen"], "answer": 0, "explain": "„… basteln, kochen.“", "t": t("basteln")},
   {"q": "Wohin wollte Maria eigentlich fahren?", "options": ["zum See", "nach Hause", "ins Kino"], "answer": 0, "explain": "„… zum See fahren …“", "t": t("zum See")},
   {"q": "Wann wird das Essen geliefert?", "options": ["in einer guten halben Stunde", "sofort", "in zwei Stunden"], "answer": 0, "explain": "„Gute halbe Stunde.“", "t": t("Gute halbe Stunde")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Beim Facharzt ist heute noch ein Termin frei.", "answer": False, "explain": "„Heute geht es leider nicht.“", "t": t("Heute geht es leider nicht")},
   {"q": "Maria hat eine Überweisung vom Allgemeinarzt.", "answer": True, "explain": "„Ja, genau.“", "t": t("weitergeleitet")},
   {"q": "Die Pizzeria hat auch Senf-Dressing.", "answer": False, "explain": "„Nein, leider.“", "t": t("Senf-Dressing")},
   {"q": "19 Uhr ist vor der Rushhour im Restaurant.", "answer": True, "explain": "„Das ist vor unserer Rushhour.“", "t": t("Rushhour")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Höflich am Telefon", "instruction_de": "Ergänzen Sie würde, hätte, könnten oder wäre.", "instruction_en": "würde, hätte, könnten, wäre.", "items": [
   {"q": "Ich ___ gerne einen Termin machen.", "answers": ["würde"], "explain": "würde gern."},
   {"q": "Sie ___ aber morgen früh kommen.", "answers": ["könnten"], "explain": "Angebot: könnten."},
   {"q": "Es kommt vielleicht noch ein Fünfter. ___ das ein Problem?", "answers": ["Wäre"], "explain": "wäre."},
   {"q": "___ du spontan Zeit?", "answers": ["Hättest"], "explain": "du hättest."}]},
  {"id": "5", "type": "gap", "skill": "Wortschatz", "title_de": "Redemittel", "instruction_de": "Ergänzen Sie.", "instruction_en": "Fill in.", "items": [
   {"q": "Bin ich da ___ bei Dr. Müller?", "answers": ["richtig"], "explain": "Bin ich da richtig …?"},
   {"q": "Vielen Dank, auf ___!", "answers": ["Wiederhören"], "explain": "am Telefon."},
   {"q": "Auf welchen ___ geht die Reservierung?", "answers": ["Namen"], "explain": "Auf welchen Namen?"},
   {"q": "Dann ___ ich mich noch mal.", "answers": ["melde"], "explain": "sich melden."}]},
  {"id": "6", "type": "gap", "skill": "Wortschatz", "title_de": "Beim Arzt", "instruction_de": "Ergänzen Sie.", "instruction_en": "At the doctor's.", "items": [
   {"q": "Für den Facharzt brauchen Sie eine ___.", "answers": ["Überweisung"], "explain": "vom Allgemeinarzt."},
   {"q": "Wenn ich einatme, ___ es im Rücken weh.", "answers": ["tut"], "explain": "wehtun."},
   {"q": "Ich habe totale ___ in der Lunge.", "answers": ["Schmerzen"], "explain": "Plural."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["einen Tisch", "Ich würde gerne", "reservieren."], "answer": "Ich würde gerne einen Tisch reservieren.", "alt": []},
   {"words": ["heute noch", "vor?", "Was hast du"], "answer": "Was hast du heute noch vor?", "alt": []},
   {"words": ["anbieten.", "Ich kann Ihnen", "morgen um 9 Uhr 30"], "answer": "Ich kann Ihnen morgen um 9 Uhr 30 anbieten.", "alt": []},
   {"words": ["davon?", "Was", "hältst du"], "answer": "Was hältst du davon?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Das erleichtert mich total.“", "options": ["Ich bin froh, dass das Problem kleiner ist.", "Ich bin sehr müde.", "Ich habe Angst."], "answer": 0, "explain": "erleichtert = Sorgen sind weg.", "t": t("erleichtert mich")},
   {"q": "„Ich weiß nicht, ob das so das Wahre ist.“", "options": ["Ich finde die Idee nicht so gut.", "Ich weiß nicht, ob es stimmt.", "Ich finde es super."], "answer": 0, "explain": "nicht das Wahre = nicht ideal.", "t": t("das Wahre")},
   {"q": "„Zum Liefern oder zum Selbstabholen?“", "options": ["Bringen wir es, oder holen Sie es?", "Essen Sie hier?", "Zahlen Sie bar?"], "answer": 0, "explain": "Lieferung oder Abholung.", "t": t("Zum Liefern")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Telefongespräch", "instruction_de": "Schreiben Sie ein Telefongespräch (8–10 Zeilen): Sie rufen bei einer Ärztin an, weil Sie Schmerzen haben, oder Sie reservieren einen Tisch für eine Feier. Verwenden Sie die Redemittel aus dem Kapitel.", "instruction_en": "Write a phone dialogue.",
   "items": [{"q": "Telefongespräch"}],
   "model": "Praxis: Praxis Dr. Yilmaz, guten Tag. – Ich: Guten Tag, hier spricht Paula Brandt. Bin ich da richtig bei der Hautärztin? – Praxis: Ja, richtig. – Ich: Ich würde gern einen Termin machen. Ich habe seit einer Woche einen Ausschlag am Arm. – Praxis: Haben Sie eine Überweisung? – Ich: Ja, von meinem Hausarzt. – Praxis: Dann könnte ich Ihnen Mittwoch um 8 Uhr anbieten. – Ich: Das passt. Vielen Dank! – Praxis: Auf welchen Namen? – Ich: Brandt, B-R-A-N-D-T. Auf Wiederhören!"}],
 speaking_mission={"goal": "Rollenspiel am Telefon (Rücken an Rücken sitzen!): Machen Sie zwei Anrufe – einen formellen und einen informellen. / Two phone role plays.",
  "prep": ["Arzttermin oder Reservierung", "Verabredung mit einem Freund"],
  "starters": ["Bin ich da richtig bei …?", "Ich würde gern …", "Auf welchen Namen?", "Hast du spontan Zeit?", "Auf Wiederhören! / Bis gleich!"],
  "checklist": ["I opened and closed the call correctly.", "I used polite Konjunktiv II.", "I spelled my name.", "I switched between formal and informal."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Abschied am Telefon (formell)?", "a": "Auf Wiederhören!"}, {"q": "Was braucht man oft für einen Facharzt?", "a": "eine Überweisung"}, {"q": "Höflich: Ich ___ gern drei Pizzen bestellen.", "a": "würde"},
   {"q": "Was fragt das Restaurant bei einer Reservierung?", "a": "Für wie viele Personen? Auf welchen Namen? Um wie viel Uhr?"}, {"q": "Informell: Hast du ___ Zeit? (ohne Planung)", "a": "spontan"}, {"q": "Wie buchstabiert man „W“?", "a": "Weh"}],
  "can_do": ["I can make an appointment by phone.", "I can order and reserve by phone.", "I can call a friend and make plans.", "I know formal and informal phone phrases."]},
 sprachmemo={"prompts": ["Telefonieren Sie gern auf Deutsch? Warum (nicht)?", "Rufen Sie bei einem Restaurant an und reservieren Sie einen Tisch.", "Rufen Sie einen Freund an und schlagen Sie etwas vor.", "Buchstabieren Sie Ihren Namen."]},
 culture_note={"title": "Arzttermine und Überweisungen", "text": "In Germany you usually call a doctor's practice to make an appointment (einen Termin vereinbaren); online booking via platforms such as Doctolib is increasingly common. With statutory health insurance, many people first see their Hausarzt (GP), who writes an Überweisung (referral) to a specialist (Facharzt) – this is not always required, but it often makes it easier to get an appointment, and waiting times for specialists can be several weeks. Bring your health insurance card (Krankenversicherungskarte) to every visit. On the phone, Germans usually answer with their surname or the practice name, not with 'Hello'."})
