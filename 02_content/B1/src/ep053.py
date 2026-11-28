"""ep053 – Easy German Verbs - Irregular Verbs: ie-o-o"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(53, "wtLgcx2jQb4", "Easy German Verbs - Irregular Verbs: ie-o-o", 346)
S, L, PI = "Sprecherin", "Lisa", "Pia"
c.U = [
 (S, "Hallo! Heute drehen wir ein Video über unregelmäßige Verben. Eine italienische Deutschlehrerin hat uns gesagt, dass viele ihrer Schüler große Probleme mit den unregelmäßigen Verben haben. Wir haben die Verben in verschiedene Gruppen geteilt und fangen heute an mit der Gruppe ie – o – o. Viel Spaß!"),
 (S, "Bieten, bot, geboten."), (L, "Ich biete Pia einen Kaugummi an. Ich bot Pia einen Kaugummi an."), (PI, "Lisa hat mir einen Kaugummi angeboten."), (S, "Bieten, bot, geboten.", unc("Names in this scene are slightly unclear (Lisa / Pia)")),
 (S, "Biegen, bog, gebogen. Pia biegt die Kette. Pia bog die Kette. Pia hat die Kette gebogen. Biegen, bog, gebogen."),
 (S, "Fliegen, flog, geflogen. Pia fliegt. Pia flog. Pia ist geflogen. Fliegen, flog, geflogen."),
 (S, "Fließen, floss, geflossen. Das Wasser fließt. Das Wasser floss. Das Wasser ist geflossen. Fließen, floss, geflossen."),
 (S, "Frieren, fror, gefroren. Lisa friert. Lisa fror. Lisa hat gefroren. Frieren, fror, gefroren."),
 (S, "Kriechen, kroch, gekrochen. Lisa kriecht. Lisa kroch. Lisa ist gekrochen. Kriechen, kroch, gekrochen."),
 (S, "Schießen, schoss, geschossen."), (L, "Peng! Ich erschieße Pia. Ich erschoss Pia. Ich habe Pia erschossen."), (S, "Schießen, schoss, geschossen."),
 (S, "Riechen, roch, gerochen. Pia riecht an der Blume. Pia roch an der Blume. Pia hat an der Blume gerochen. Riechen, roch, gerochen."),
 (S, "Schieben, schob, geschoben."), (PI, "Ich schiebe Lisa."), (S, "Schieben, schob, geschoben.", unc("Short scene with music; the other forms are not spoken")),
 (S, "Ziehen, zog, gezogen."), (L, "Ich ziehe Pia. Ich zog Pia. Ich habe Pia gezogen."), (S, "Ziehen, zog, gezogen."),
 (S, "Schließen, schloss, geschlossen. Lisa schließt die Tür. Lisa schloss die Tür. Lisa hat die Tür geschlossen. Schließen, schloss, geschlossen."),
 (S, "Wiegen, wog, gewogen. Lisa wiegt die Müllsäcke. Lisa wog die Müllsäcke. Lisa hat die Müllsäcke gewogen. Wiegen, wog, gewogen."),
 (S, "Verlieren, verlor, verloren. Lisa verliert den Schlüssel. Lisa verlor den Schlüssel. Lisa hat den Schlüssel verloren. Verlieren, verlor, verloren."),
 (S, "Gießen, goss, gegossen. Pia gießt die Blumen. Pia goss die Blumen. Pia hat die Blumen gegossen. Gießen, goss, gegossen."),
 (S, "Genießen, genoss, genossen. Lisa genießt den Tee. Lisa genoss den Tee. Lisa hat den Tee genossen. Genießen, genoss, genossen."),
 (L, "So, der Tee ist jetzt auch schon fast zu Ende. Wir hoffen, das Video hat euch gefallen."), (PI, "Ja. Alles gesagt."),
 (S, "Bieten, bot, geboten. Biegen, bog, gebogen. Fliegen, flog, geflogen. Frieren, fror, gefroren. Fließen, floss, geflossen. Gießen, goss, gegossen. Genießen, genoss, genossen. Riechen, roch, gerochen. Kriechen, kroch, gekrochen. Schießen, schoss, geschossen. Schieben, schob, geschoben. Verlieren, verlor, verloren. Schließen, schloss, geschlossen. Ziehen, zog, gezogen. Wiegen, wog, gewogen."),
]
for a in [(0, "(whole video)", "(edited)", "One of the very first Easy German grammar videos: verb forms read aloud and acted out. ASR errors in the verb forms are corrected; the speakers' names are taken from the scenes.", "high"),
          (0, "unregelmäßige Werben", "unregelmäßige Verben", "ASR", "high"), (15, "Bieten Boot geboten", "Bieten, bot, geboten", "ASR", "high"),
          (22, "einkaugummi", "einen Kaugummi", "ASR", "high"), (46, "Pia bogt die Kette", "Pia bog die Kette", "Wrong Präteritum form corrected", "high"),
          (84, "Frieren, froher gefroren", "Frieren, fror, gefroren", "ASR", "high"), (107, "Lisa lacht. Lisa, Lisa ist gekrochen", "Lisa ist gekrochen", "Laughter in the scene omitted", "high"),
          (216, "Lisa wogt die Müllsäcke", "Lisa wog die Müllsäcke", "Wrong Präteritum form corrected", "high"), (225, "Verlieren. Lor verloren", "Verlieren, verlor, verloren", "ASR", "high"),
          (244, "Pia gieß … Pia gos", "Pia gießt … Pia goss", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("unregelmäßig", "Adj.", "irregular", "Heute drehen wir ein Video über unregelmäßige Verben.", "„Gehen“ ist ein unregelmäßiges Verb.", group="Grammatik", note="Gegenteil: regelmäßig")
V("teilen in", "Verb + Präp.", "to divide into", "Wir haben die Verben in verschiedene Gruppen geteilt", "Wir teilen die Klasse in zwei Gruppen.", group="Lernen", forms="teilt – hat geteilt", note="also: to share")
V("anbieten", "Verb, trennbar", "to offer", "Ich biete Pia einen Kaugummi an.", "Darf ich Ihnen einen Kaffee anbieten?", group="ie-o-o-Verben", forms="bietet an – bot an – hat angeboten", note="bieten, bot, geboten")
V("Kaugummi", "Nomen", "chewing gum", "einen Kaugummi", "Kaugummi im Unterricht ist verboten.", article="der/das", plural="die Kaugummis", group="Alltag", note="both der and das are used")
V("biegen", "Verb", "to bend", "Pia biegt die Kette.", "Er biegt das Metall mit der Hand.", group="ie-o-o-Verben", forms="biegt – bog – hat gebogen", note="abbiegen (chapter 44)")
V("Kette", "Nomen", "chain, necklace", "Pia hat die Kette gebogen.", "Sie trägt eine goldene Kette.", article="die", plural="die Ketten", group="Alltag", note="Recycled from chapter 45")
V("fliegen", "Verb", "to fly", "Pia ist geflogen.", "Wir fliegen im Sommer nach Spanien.", group="ie-o-o-Verben", forms="fliegt – flog – ist geflogen")
V("fließen", "Verb", "to flow", "Das Wasser fließt.", "Der Rhein fließt durch Köln.", group="ie-o-o-Verben", forms="fließt – floss – ist geflossen", note="fließend Deutsch sprechen = fluently")
V("frieren", "Verb", "to be cold, to freeze", "Lisa friert.", "Ich friere an den Händen.", group="ie-o-o-Verben", forms="friert – fror – hat gefroren", note="Recycled from chapter 31")
V("kriechen", "Verb", "to crawl", "Lisa kriecht.", "Das Baby kriecht durch die Wohnung.", group="ie-o-o-Verben", forms="kriecht – kroch – ist gekrochen")
V("schießen", "Verb", "to shoot", "Schießen, schoss, geschossen.", "Er hat ein Tor geschossen.", group="ie-o-o-Verben", forms="schießt – schoss – hat geschossen", note="erschießen = to shoot dead")
V("riechen", "Verb", "to smell", "Pia riecht an der Blume.", "Hier riecht es nach Kaffee.", group="ie-o-o-Verben", forms="riecht – roch – hat gerochen", note="riechen an + Dat. / riechen nach + Dat.")
V("Blume", "Nomen", "flower", "Pia roch an der Blume.", "Ich kaufe dir einen Strauß Blumen.", article="die", plural="die Blumen", group="Natur")
V("schieben", "Verb", "to push", "Ich schiebe Lisa.", "Er schiebt sein Fahrrad nach Hause.", group="ie-o-o-Verben", forms="schiebt – schob – hat geschoben")
V("ziehen", "Verb", "to pull; to move (house)", "Ich ziehe Pia.", "Wir ziehen nächsten Monat nach Hamburg.", group="ie-o-o-Verben", forms="zieht – zog – hat / ist gezogen", note="pull = haben; move = sein")
V("schließen", "Verb", "to close", "Lisa schließt die Tür.", "Der Laden schließt um 20 Uhr.", group="ie-o-o-Verben", forms="schließt – schloss – hat geschlossen")
V("wiegen", "Verb", "to weigh", "Lisa wiegt die Müllsäcke.", "Wie viel wiegst du?", group="ie-o-o-Verben", forms="wiegt – wog – hat gewogen")
V("Müllsack", "Nomen", "rubbish bag", "Lisa hat die Müllsäcke gewogen.", "Bring bitte den Müllsack raus.", article="der", plural="die Müllsäcke", group="Haushalt")
V("verlieren", "Verb", "to lose", "Lisa verliert den Schlüssel.", "Ich habe meine Brille verloren.", group="ie-o-o-Verben", forms="verliert – verlor – hat verloren", note="Recycled from chapter 44")
V("gießen", "Verb", "to water; to pour", "Pia gießt die Blumen.", "Gieß bitte die Blumen, wenn ich im Urlaub bin.", group="ie-o-o-Verben", forms="gießt – goss – hat gegossen", note="Recycled from chapter 49")
V("genießen", "Verb", "to enjoy", "Lisa genießt den Tee.", "Wir genießen die Sonne.", group="ie-o-o-Verben", forms="genießt – genoss – hat genossen")
V("Problem", "Nomen", "problem", "dass viele ihrer Schüler große Probleme mit den unregelmäßigen Verben haben", "Kein Problem!", article="das", plural="die Probleme", group="Lernen", colloc="Probleme haben mit + Dat.")
V("Gruppe", "Nomen", "group", "Wir haben die Verben in verschiedene Gruppen geteilt", "Wir arbeiten in Gruppen.", article="die", plural="die Gruppen", group="Lernen")
V("Tür", "Nomen", "door", "Lisa schließt die Tür.", "Mach bitte die Tür zu!", article="die", plural="die Türen", group="Haus")
V("Schlüssel", "Nomen", "key", "Lisa verliert den Schlüssel.", "Wo ist mein Schlüssel?", article="der", plural="die Schlüssel", group="Alltag", note="Recycled from chapter 45")
c.grammar_new("ablaut_ie_o_o", "Starke Verben: ie – o – o", "Irregular (strong) verbs of the group ie – o – o",
 "Many strong verbs change their stem vowel in the Präteritum and Partizip II. In the group ie – o – o, the infinitive has ie (or ie-like ü/ö/ä in a few verbs), the Präteritum and the Partizip have o: fliegen – flog – geflogen. Before ss/ß the o is short (fließen – floss – geflossen, schießen – schoss, schließen – schloss, gießen – goss, genießen – genoss); otherwise long (bog, flog, fror, kroch, roch, schob, zog, wog, verlor). The Partizip ends in -en. ziehen also changes the consonant: zog – gezogen.",
 {"head": ["Infinitiv", "Präteritum", "Partizip II", "Hilfsverb"], "rows": [["bieten", "bot", "geboten", "hat"], ["fliegen", "flog", "geflogen", "ist"], ["fließen", "floss", "geflossen", "ist"], ["frieren", "fror", "gefroren", "hat"], ["kriechen", "kroch", "gekrochen", "ist"], ["riechen", "roch", "gerochen", "hat"], ["schließen", "schloss", "geschlossen", "hat"], ["ziehen", "zog", "gezogen", "hat / ist"], ["verlieren", "verlor", "verloren", "hat"], ["genießen", "genoss", "genossen", "hat"]]},
 ["Pia fliegt. Pia flog. Pia ist geflogen.", "Lisa schließt die Tür. Lisa schloss die Tür.", "Lisa genießt den Tee. Lisa genoss den Tee. Lisa hat den Tee genossen."],
 ["Im Winter fror der See.", "Sie zog die Jacke an.", "Wir haben das Wochenende genossen."],
 "The Präteritum of strong verbs has no -te: *biegte, *wiegte are wrong – bog, wog. The ich- and er-forms are identical: ich flog, er flog.",
 [{"q": "Präteritum: Lisa ___ die Tür. (schließen)", "a": "schloss"}, {"q": "Partizip: Ich habe den Schlüssel ___. (verlieren)", "a": "verloren"}, {"q": "Präteritum: Wir ___ nach Rom. (fliegen)", "a": "flogen"}])
c.grammar_lib("perfekt_praeteritum", ["Pia ist geflogen.", "Das Wasser ist geflossen.", "Lisa hat gefroren."],
 new=["Wir sind nach Berlin geflogen.", "Das Baby ist durch das Zimmer gekrochen.", "Ich habe die Tür geschlossen."],
 note="Movement verbs from this group take sein: fliegen, fließen, kriechen (ist geflogen). Others take haben: hat gefroren, hat gerochen, hat geschlossen. ziehen: Ich habe an der Tür gezogen (pull) – Ich bin nach Hamburg gezogen (move).",
 title_en="Review: Perfekt with sein or haben – ist geflogen, hat geschlossen")
c.grammar_new("partizip_ohne_ge", "Partizip II ohne ge-: verloren, erschossen, angeboten", "Participles without ge- (inseparable prefixes) and with -ge- (separable)",
 "Verbs with an inseparable prefix (be-, ver-, er-, ent-, ge-, zer-, emp-, miss-) have no ge- in the Partizip II: verlieren → verloren, erschießen → erschossen, genießen → genossen, bekommen → bekommen. Separable verbs put -ge- after the prefix: anbieten → angeboten, abbiegen → abgebogen. Verbs on -ieren also have no ge-: probieren → probiert.",
 {"head": ["Typ", "Infinitiv", "Partizip II"], "rows": [["einfach", "fliegen", "geflogen"], ["untrennbar (ver-, er-, ge-)", "verlieren / erschießen / genießen", "verloren / erschossen / genossen"], ["trennbar (an-, ab-)", "anbieten / abbiegen", "angeboten / abgebogen"], ["-ieren", "probieren", "probiert"]]},
 ["Lisa hat den Schlüssel verloren.", "Ich habe Pia erschossen.", "Lisa hat mir einen Kaugummi angeboten."],
 ["Er hat das Spiel verloren.", "Wir haben den Urlaub sehr genossen.", "Sie hat mir Hilfe angeboten."],
 "Not *geverloren, *gegenossen – the prefix ver-/ge- already blocks ge-. But: angeboten has -ge- in the middle because an- is separable.",
 [{"q": "verlieren → Partizip: ___", "a": "verloren"}, {"q": "anbieten → Partizip: ___", "a": "angeboten"}, {"q": "genießen → Partizip: ___", "a": "genossen"}])
t = c.t
c.write(
 title_de="Flog, zog, verlor: ie – o – o", title_en="Strong verbs: the ie–o–o group",
 hook="An Italian German teacher told Easy German that her students struggle with irregular verbs. So Lisa and Pia act them out: offering chewing gum, bending a chain, flying, freezing, crawling, smelling a flower, weighing rubbish bags, losing keys and enjoying a cup of tea.",
 study_time_min=120,
 outcomes=[{"de": "Ich kenne 15 starke Verben der Gruppe ie – o – o.", "en": "I know 15 strong verbs of the ie–o–o group."},
  {"de": "Ich kann ihr Präteritum und Partizip II bilden.", "en": "I can form their Präteritum and Partizip II."},
  {"de": "Ich weiß, wann das Perfekt mit sein gebildet wird.", "en": "I know when the Perfekt uses sein."},
  {"de": "Ich kenne Partizipien ohne ge- (verloren, genossen).", "en": "I know participles without ge-."},
  {"de": "Ich kann einfache Handlungen in der Vergangenheit erzählen.", "en": "I can narrate simple actions in the past."}],
 toc={"kommunikation": ["Handlungen beschreiben", "in der Vergangenheit erzählen", "Verben lernen"], "wortschatz": ["ie-o-o-Verben", "Alltag", "Haushalt"], "grammatik": ["starke Verben ie – o – o", "Perfekt mit sein oder haben", "Partizip ohne ge-"], "aussprache": ["kurzes o vor ss: schloss, goss – langes o: flog, zog"], "landeskunde": "Starke und schwache Verben – warum?", "film": "Easy German Verbs - Irregular Verbs: ie-o-o"},
 meet_episode={"intro": "One of the very first Easy German grammar episodes: a narrator reads the three forms of 15 strong verbs, and Lisa and Pia act out every verb in a short scene with present, past and Perfekt.",
  "speakers": ["Lisa", "Pia"], "format": "Verb drill with acted scenes; very clear and slow.",
  "before_watch": ["Which irregular German verbs do you know?", "What is the Präteritum of 'fliegen'?", "How do you learn irregular verbs?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Why did Easy German make this video?", "options": ["An Italian teacher said her students have problems with irregular verbs.", "Viewers asked for songs.", "For an exam."], "answer": 0},
   {"q": "What do all verbs in the video have in common?", "options": ["The vowel pattern ie – o – o", "They are all regular.", "They all take sein."], "answer": 0},
   {"q": "What does Lisa drink at the end?", "options": ["Tea", "Coffee", "Water"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Lisa offer Pia?", "options": ["Chewing gum", "Tea", "Flowers"], "answer": 0, "t": t("Kaugummi")},
   {"q": "What does Pia smell?", "options": ["A flower", "Coffee", "The rubbish"], "answer": 0, "t": t("an der Blume")},
   {"q": "What does Lisa weigh?", "options": ["Rubbish bags", "Apples", "Books"], "answer": 0, "t": t("Müllsäcke")},
   {"q": "What does Lisa lose?", "options": ["The key", "Her phone", "Her bag"], "answer": 0, "t": t("den Schlüssel")},
   {"q": "Which auxiliary does 'fliegen' take in the Perfekt?", "options": ["sein", "haben", "werden"], "answer": 0, "t": t("Pia ist geflogen")}]}},
 vocab_map={"title": "ie – o – o", "groups": [
   {"label": "Bewegung (Perfekt mit sein)", "items": ["fliegen", "fließen", "kriechen", "ziehen (umziehen)"]},
   {"label": "Mit Objekt (Perfekt mit haben)", "items": ["anbieten", "biegen", "schießen", "schieben", "ziehen", "schließen", "wiegen", "verlieren", "gießen", "genießen"]},
   {"label": "Gefühle und Sinne", "items": ["frieren", "riechen"]},
   {"label": "Dinge", "items": ["der Kaugummi", "die Kette", "die Blume", "der Müllsack", "die Tür", "der Schlüssel", "die Gruppe", "das Problem", "unregelmäßig", "teilen in"]}]},
 pronunciation={"focus": "Kurzes und langes o", "explanation": "In this verb group the o is long when followed by one consonant (flog, zog, bog, fror, schob, wog, verlor: [oː]) and short when followed by ss or two consonants (floss, schloss, goss, genoss, schoss, kroch: [ɔ]). After a long vowel you write ß (fließen, gießen), after a short vowel ss (floss, goss).",
  "items": [{"de": "flog – floss", "note": "long o – short o"}, {"de": "zog – schloss", "note": "long – short"}, {"de": "fließen – floss", "note": "ß after long ie, ss after short o"}, {"de": "gießen – goss – gegossen", "note": "ß → ss"}],
  "task": "Lesen Sie die Reihe laut: fliegen – flog – geflogen; fließen – floss – geflossen; schließen – schloss – geschlossen."},
 real_life=[{"title": "Nach dem Urlaub", "context": "Zwei Kolleginnen am Montag. / Two colleagues on Monday.", "lines": [
   {"speaker": "Ina", "text": "Und, wie war Norwegen?"}, {"speaker": "Kim", "text": "Toll! Wir sind nach Oslo geflogen und haben die Natur genossen. Aber ich habe ganz schön gefroren!"},
   {"speaker": "Ina", "text": "Und das Hotel?"}, {"speaker": "Kim", "text": "Super. Nur am ersten Abend habe ich den Zimmerschlüssel verloren. Zum Glück hat die Rezeption sofort einen neuen angeboten."}]},
  {"title": "Zu Hause", "context": "Ein Paar nach dem Wochenende. / A couple after the weekend.", "lines": [
   {"speaker": "Ben", "text": "Hast du die Blumen gegossen?"}, {"speaker": "Lea", "text": "Ja, und ich habe die Fenster geschlossen. Hier roch es nach Farbe."},
   {"speaker": "Ben", "text": "Danke! Und wer hat die Müllsäcke rausgebracht?"}, {"speaker": "Lea", "text": "Ich. Die wogen bestimmt zehn Kilo!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Verben", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["fliegen", "to fly"], ["frieren", "to be cold"], ["kriechen", "to crawl"], ["riechen", "to smell"], ["schieben", "to push"], ["ziehen", "to pull"], ["wiegen", "to weigh"], ["genießen", "to enjoy"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was passiert?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was macht Pia mit der Kette?", "options": ["Sie biegt sie.", "Sie verliert sie.", "Sie wiegt sie."], "answer": 0, "explain": "„Pia biegt die Kette.“", "t": t("Pia biegt die Kette.")},
   {"q": "Was fließt?", "options": ["das Wasser", "der Tee", "die Milch"], "answer": 0, "explain": "„Das Wasser fließt.“", "t": t("Das Wasser fließt.")},
   {"q": "Was gießt Pia?", "options": ["die Blumen", "den Tee", "den Garten"], "answer": 0, "explain": "„Pia gießt die Blumen.“", "t": t("Pia gießt die Blumen.")},
   {"q": "Was schließt Lisa?", "options": ["die Tür", "das Fenster", "das Buch"], "answer": 0, "explain": "„Lisa schließt die Tür.“", "t": t("Lisa schließt die Tür.")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Die Deutschlehrerin kommt aus Italien.", "answer": True, "explain": "„Eine italienische Deutschlehrerin …“", "t": t("italienische Deutschlehrerin")},
   {"q": "Das Video zeigt die Gruppe ei – ie – ie.", "answer": False, "explain": "Die Gruppe ie – o – o.", "t": t("ie – o – o")},
   {"q": "Lisa genießt einen Tee.", "answer": True, "explain": "„Lisa genießt den Tee.“", "t": t("Lisa genießt den Tee.")},
   {"q": "Lisa hat gefroren.", "answer": True, "explain": "„Lisa hat gefroren.“", "t": t("Lisa hat gefroren.")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Präteritum", "instruction_de": "Ergänzen Sie das Präteritum.", "instruction_en": "Fill in the Präteritum.", "items": [
   {"q": "Pia ___ nach Rom. (fliegen)", "answers": ["flog"], "explain": "fliegen → flog."},
   {"q": "Lisa ___ die Tür. (schließen)", "answers": ["schloss"], "explain": "schließen → schloss."},
   {"q": "Lisa ___ den Schlüssel. (verlieren)", "answers": ["verlor"], "explain": "verlieren → verlor."},
   {"q": "Pia ___ an der Blume. (riechen)", "answers": ["roch"], "explain": "riechen → roch."},
   {"q": "Wir ___ den Tee. (genießen)", "answers": ["genossen"], "explain": "wir genossen."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Perfekt: haben oder sein?", "instruction_de": "Ergänzen Sie hat oder ist.", "instruction_en": "Fill in hat or ist.", "items": [
   {"q": "Pia ___ geflogen.", "answers": ["ist"], "explain": "Bewegung → sein."},
   {"q": "Das Wasser ___ geflossen.", "answers": ["ist"], "explain": "Bewegung → sein."},
   {"q": "Lisa ___ die Müllsäcke gewogen.", "answers": ["hat"], "explain": "mit Objekt → haben."},
   {"q": "Das Baby ___ durch das Zimmer gekrochen.", "answers": ["ist"], "explain": "Bewegung → sein."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Partizip II", "instruction_de": "Ergänzen Sie das Partizip II.", "instruction_en": "Fill in the Partizip II.", "items": [
   {"q": "Sie hat mir einen Kaugummi ___. (anbieten)", "answers": ["angeboten"], "explain": "trennbar: an-ge-boten."},
   {"q": "Ich habe meinen Schlüssel ___. (verlieren)", "answers": ["verloren"], "explain": "ver- → kein ge-."},
   {"q": "Wir haben den Urlaub ___. (genießen)", "answers": ["genossen"], "explain": "ge- (untrennbar) → kein zweites ge-."},
   {"q": "Er hat die Kette ___. (biegen)", "answers": ["gebogen"], "explain": "ge- + bogen."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["geflogen.", "Pia", "ist"], "answer": "Pia ist geflogen.", "alt": []},
   {"words": ["den Schlüssel", "Lisa", "verloren.", "hat"], "answer": "Lisa hat den Schlüssel verloren.", "alt": []},
   {"words": ["einen Kaugummi", "Ich", "Pia", "an.", "biete"], "answer": "Ich biete Pia einen Kaugummi an.", "alt": []},
   {"words": ["an der Blume.", "Pia", "roch"], "answer": "Pia roch an der Blume.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Grammatik", "title_de": "Welche Form ist richtig?", "instruction_de": "Wählen Sie die richtige Form.", "instruction_en": "Choose the correct form.", "items": [
   {"q": "Präteritum von „biegen“ (er):", "options": ["bog", "biegte", "bogte"], "answer": 0, "explain": "biegen – bog – gebogen.", "t": t("Pia bog die Kette")},
   {"q": "Präteritum von „wiegen“ (sie):", "options": ["wog", "wiegte", "wogte"], "answer": 0, "explain": "wiegen – wog – gewogen.", "t": t("Lisa wog die Müllsäcke")},
   {"q": "Partizip von „frieren“:", "options": ["gefroren", "gefriert", "gefrort"], "answer": 0, "explain": "frieren – fror – gefroren.", "t": t("Lisa hat gefroren")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Tag im Präteritum", "instruction_de": "Schreiben Sie eine kurze Geschichte (70–90 Wörter) im Präteritum. Benutzen Sie mindestens acht Verben aus dem Video.", "instruction_en": "Write a short story in the Präteritum with eight verbs from the video.",
   "items": [{"q": "Geschichte im Präteritum"}],
   "model": "Letzten Winter flog ich zu meiner Schwester nach Kanada. Es war so kalt, dass ich die ganze Zeit fror. Am ersten Tag verlor ich meine Handschuhe im Bus. Meine Schwester bot mir sofort ihre an. Abends schlossen wir alle Fenster, zogen dicke Pullover an und genossen heißen Tee. Draußen floss kein Wasser mehr im Fluss, alles war Eis. Am Morgen roch es in der Küche nach frischem Brot. Es war ein wunderbarer Urlaub – nur mein Koffer wog auf dem Rückweg viel mehr!"}],
 speaking_mission={"goal": "Pantomime: Spielen Sie ein Verb vor. Die anderen sagen alle drei Formen und einen Satz. / Mime a verb.",
  "prep": ["Ziehen Sie eine Karte mit einem ie-o-o-Verb.", "Spielen Sie das Verb ohne Worte.", "Die anderen sagen: Infinitiv – Präteritum – Partizip und einen Satz im Perfekt."],
  "starters": ["Fliegen – flog – geflogen!", "Du bist … geflogen.", "Du hast … gerochen.", "Präteritum: Er …", "Richtig!"],
  "checklist": ["I said all three forms.", "I chose haben or sein correctly.", "I used one participle without ge-.", "I pronounced short and long o."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "fliegen – ___ – geflogen", "a": "flog"}, {"q": "schließen – schloss – ___", "a": "geschlossen"}, {"q": "Perfekt: Pia ___ geflogen.", "a": "ist"},
   {"q": "Partizip von „verlieren“?", "a": "verloren"}, {"q": "Präteritum von „ziehen“?", "a": "zog"}, {"q": "Kurzes oder langes o in „goss“?", "a": "kurz"}, {"q": "Partizip von „anbieten“?", "a": "angeboten"}],
  "can_do": ["I know 15 ie-o-o verbs.", "I can form Präteritum and Partizip II.", "I choose sein or haben correctly.", "I know participles without ge-."]},
 sprachmemo={"prompts": ["Sprechen Sie alle 15 Verben mit drei Formen.", "Erzählen Sie im Präteritum: Wann sind Sie zuletzt geflogen?", "Was haben Sie zuletzt verloren?", "Was haben Sie letztes Wochenende genossen?"]},
 culture_note={"title": "Starke und schwache Verben", "text": "German has about 170 'strong' (irregular) verbs that change their stem vowel (fliegen – flog – geflogen) and thousands of 'weak' verbs with -te and -t (spielen – spielte – gespielt). The vowel change, called 'Ablaut', is very old – English has it too (fly – flew – flown, freeze – froze – frozen). Over the centuries, many strong verbs have become weak: today people say 'backte' instead of 'buk', and in spoken German some forms like 'frug' (fragte) have disappeared. New verbs, especially from English (googeln, chatten), are always weak. Learning strong verbs in groups with the same vowel pattern, as in this video, is one of the most efficient strategies."})
