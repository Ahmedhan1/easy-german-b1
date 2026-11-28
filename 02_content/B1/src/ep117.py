"""ep117 – German Verbs with "ENT-" | Super Easy German (130)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(117, "cm9Tfq3D4RQ", "German Verbs with \"ENT-\" | Super Easy German (130)", 292, ads=[(252, 292, "App plug")])
H, J = "Cari", "Janusch"
c.U = [
 (H, "Wir sind zurück mit einem neuen Video zum Thema Verben und Präfixe. Wir haben euch schon Verben mit „ver-“ und Verben mit „zer-“ erklärt. Die Links findet ihr hier unten. Und in diesem Video geht es um das Präfix „ent-“. Los geht's!", unc("ASR: 'werben mit fair und werben mit c'")),
 (H, "Verben, die mit „ent-“ anfangen, sind keine trennbaren Verben. Das heißt, sie werden auch immer zusammengeschrieben, in jeglicher Kommunikation. Und dieses „ent-“ ist auch ein Wort, was man ein bisschen intuitiv verstehen kann im Deutschen. Es hat keine direkte Übersetzung, aber in fast allen Verben transportiert es eine Bedeutung, und diese Bedeutung ist eigentlich: mit etwas aufhören oder etwas stoppen.", unc("ASR: 'werben' = Verben throughout")),
 (H, "Wir zeigen euch jetzt mal ein paar Beispiele, mit Janusch. Unser erstes Verb ist „entspannen“. Entspannen ist quasi das Gegenteil von spannen. Janusch sieht man hier: Er spannt dieses Band, und er ist angespannt. Das Gegenteil ist entspannt. Also wenn etwas nicht mehr gespannt ist, wenn etwas nicht mehr anstrengend ist, dann kann man entspannen. Hier sehen wir ihn jetzt sehr entspannt."),
 (H, "Entfernen: Wenn jemand fern ist, dann ist er weit weg. Und wenn sich jemand entfernt, dann geht er immer weiter weg. Janusch entfernt sich von mir."),
 (H, "Unser nächstes Verb ist „enthüllen“. Wenn etwas eine Hülle hat, dann ist es zugedeckt. Verhüllen heißt, dass man etwas zudeckt, und das Gegenteil davon ist enthüllen: Man nimmt die Hülle weg. Janusch enthüllt sein Gesicht.", unc("ASR: 'die amish'")),
 (H, "Entfremden: Wenn sich zwei Menschen fremd sind, dann kennen sie sich nicht so gut. Und wenn sich jemand entfremdet, dann ist das der Prozess, dass man sich plötzlich nicht mehr so gut kennt wie früher."), (J, "Wer bist du denn?"),
 (H, "Entfallen: Janusch erzählt uns eine Geschichte, aber ihm ist ein wichtiges Wort entfallen. Wenn einem etwas entfällt, heißt das, dass einem etwas nicht mehr einfällt. Man kann sich nicht mehr erinnern. Janusch ist das Wort entfallen.", unc("An exclamation ('verdammt') is omitted")),
 (H, "Entwaffnen: Janusch hat eine Waffe. Wenn ich jemanden entwaffne, heißt das, dass ich jemandem die Waffe wegnehme."),
 (H, "Entdecken: Janusch guckt, was unter dem Tuch ist. Er entdeckt eine Flasche Kaffee."), (J, "Der ist ja noch warm. Lecker!", unc("Partly unclear")),
 (H, "Also, eine Decke ist wortwörtlich eine Decke, wie ihr gesehen habt. Also, man kann etwas bedecken, das heißt, man verhüllt etwas, oder es ist eine Decke über etwas. Und entdecken wird dafür benutzt, dass man etwas findet oder etwas Neues findet."),
 (H, "Unser nächstes Verb ist „entlaufen“. Der Normalzustand ist laufen: Janusch läuft. Wenn man aber das Wort entlaufen benutzt, dann heißt das, dass jemand wegläuft, also sich für immer trennt von einem Ort. Das benutzt man zum Beispiel mit Tieren, die aus dem Zoo entlaufen."), (J, "Da ist schon wieder ein Löwe aus dem Zoo entlaufen!"),
 (H, "Wir werden auch in Zukunft wieder Videos für euch machen, auch zum Thema Präfixe. Wir freuen uns auf euch nächste Woche. Schaltet wieder ein!"),
]
for a in [(0, "(whole video)", "(edited)", "Grammar explanation by Cari, acted out by Janusch. The auto-captions systematically write 'werben' for 'Verben' and garble names; corrected.", "high"),
          (0, "werben mit fair und werben mit c", "Verben mit „ver-“ und Verben mit „zer-“", "ASR", "high"), (9, "das präfix endlos", "das Präfix „ent-“. Los", "ASR", "high"),
          (18, "and", "„ent-“", "ASR", "high"), (25, "diese cent", "dieses „ent-“", "ASR", "high"), (62, "jannis / janisch / die amish", "Janusch", "ASR (name)", "high"),
          (147, "aber verdammt ihm ist", "aber ihm ist", "Mild swear word omitted (content policy)", "high"), (174, "entwaffnen das heißt dass ich jemandem die waffe wegnehmen", "entwaffne … wegnehme", "Grammar normalised", "high"),
          (209, "verfüllt", "verhüllt", "ASR", "medium"), (228, "web", "Verb", "ASR", "high"), (237, "sich trend", "sich trennt", "ASR", "high"),
          (284, "bei siemens", "(omitted)", "ASR garble of the channel name", "medium")]:
    c.log(*a)
V = c.vocab
V("Präfix", "Nomen", "prefix", "Und in diesem Video geht es um das Präfix „ent-“.", "„Ent-“ ist ein untrennbares Präfix.", article="das", plural="die Präfixe", group="Grammatik")
V("trennbar", "Adj.", "separable", "Verben, die mit „ent-“ anfangen, sind keine trennbaren Verben.", "„Anrufen“ ist trennbar.", group="Grammatik", note="Gegenteil: untrennbar")
V("intuitiv", "Adj.", "intuitive(ly)", "was man ein bisschen intuitiv verstehen kann im Deutschen", "Die App ist intuitiv.", group="Denken")
V("Bedeutung", "Nomen", "meaning", "in fast allen Verben transportiert es eine Bedeutung", "Was ist die Bedeutung dieses Wortes?", article="die", plural="die Bedeutungen", group="Sprache")
V("entspannen", "Verb", "to relax", "dann kann man entspannen", "Am Wochenende entspanne ich mich.", group="ent-Verben", forms="entspannt – hat entspannt", note="also reflexive: sich entspannen; Gegenteil: anspannen")
V("angespannt", "Adj.", "tense", "Er spannt dieses Band, und er ist angespannt.", "Die Situation ist angespannt.", group="Gefühle")
V("anstrengend", "Adj.", "exhausting, strenuous", "wenn etwas nicht mehr anstrengend ist", "Die Arbeit war sehr anstrengend.", group="Gefühle")
V("sich entfernen", "Verb", "to move away", "Janusch entfernt sich von mir.", "Bitte entfernen Sie sich nicht vom Gepäck.", group="ent-Verben", forms="entfernt sich – hat sich entfernt", note="also: entfernen = to remove; fern")
V("enthüllen", "Verb", "to reveal, to unveil", "Janusch enthüllt sein Gesicht.", "Der Bürgermeister enthüllt das Denkmal.", group="ent-Verben", forms="enthüllt – hat enthüllt", note="die Hülle; Gegenteil: verhüllen")
V("zudecken", "Verb, trennbar", "to cover up", "dann ist es zugedeckt", "Ich decke das Baby zu.", group="Alltag", forms="deckt zu – hat zugedeckt")
V("Gegenteil", "Nomen", "opposite", "und das Gegenteil davon ist enthüllen", "Das Gegenteil von „heiß“ ist „kalt“.", article="das", plural="die Gegenteile", group="Sprache")
V("sich entfremden", "Verb", "to become estranged", "Und wenn sich jemand entfremdet", "Nach dem Umzug haben wir uns entfremdet.", level="extra", group="ent-Verben", forms="entfremdet sich – hat sich entfremdet", note="fremd")
V("fremd", "Adj.", "strange, unfamiliar, foreign", "Wenn sich zwei Menschen fremd sind", "Ich bin hier fremd.", group="Beziehungen", note="der/die Fremde")
V("entfallen", "Verb + Dat.", "to slip one's mind", "aber ihm ist ein wichtiges Wort entfallen", "Der Name ist mir entfallen.", group="ent-Verben", forms="entfällt – ist entfallen")
V("einfallen", "Verb, trennbar + Dat.", "to occur to, to come to mind", "dass einem etwas nicht mehr einfällt", "Mir fällt keine Lösung ein.", group="Denken", forms="fällt ein – ist eingefallen")
V("sich erinnern", "Verb", "to remember", "Man kann sich nicht mehr erinnern.", "Erinnerst du dich an mich?", group="Denken", forms="erinnert sich – hat sich erinnert")
V("entwaffnen", "Verb", "to disarm", "Wenn ich jemanden entwaffne", "Die Polizei entwaffnete den Mann.", level="extra", group="ent-Verben", forms="entwaffnet – hat entwaffnet", note="die Waffe")
V("wegnehmen", "Verb, trennbar", "to take away", "dass ich jemandem die Waffe wegnehme", "Nimm mir nicht mein Handy weg!", group="Handeln", forms="nimmt weg – hat weggenommen")
V("entdecken", "Verb", "to discover", "Er entdeckt eine Flasche Kaffee.", "Wir haben ein tolles Café entdeckt.", group="ent-Verben", forms="entdeckt – hat entdeckt", note="die Entdeckung; die Decke")
V("Tuch", "Nomen", "cloth", "Janusch guckt, was unter dem Tuch ist.", "Leg ein Tuch über den Korb.", article="das", plural="die Tücher", group="Alltag")
V("wortwörtlich", "Adj.", "literally", "Also, eine Decke ist wortwörtlich eine Decke", "Er hat das wortwörtlich genommen.", group="Sprache")
V("bedecken", "Verb", "to cover", "Also, man kann etwas bedecken", "Schnee bedeckt die Straße.", group="Alltag", forms="bedeckt – hat bedeckt")
V("entlaufen", "Verb", "to run away, to escape (animals)", "die aus dem Zoo entlaufen", "Unser Hund ist entlaufen.", group="ent-Verben", forms="entläuft – ist entlaufen")
V("Normalzustand", "Nomen", "normal state", "Der Normalzustand ist laufen", "Nach dem Urlaub kehrt der Normalzustand zurück.", article="der", plural="(kein Plural)", level="extra", group="Sprache")
V("sich trennen von", "Verb + Dat.", "to separate from, to part with", "also sich für immer trennt von einem Ort", "Ich trenne mich nicht gern von alten Büchern.", group="Beziehungen", forms="trennt sich – hat sich getrennt")
c.grammar_new("praefix_ent", "Verben mit „ent-“", "Verbs with the prefix ent-",
 "ent- is an inseparable prefix: it always stays on the verb and is unstressed (entDEcken, entSPANnen). Its basic meaning is 'away from, stopping or removing something': spannen → entspannen (stop tension), fern → sich entfernen (move away), die Hülle → enthüllen (take the cover off), die Decke → entdecken (uncover = discover), die Waffe → entwaffnen (take the weapon away), laufen → entlaufen (run away). The Partizip II has no ge-: entdeckt, entspannt, entlaufen.",
 {"head": ["Basis", "ent-Verb", "Bedeutung"], "rows": [["spannen", "entspannen", "Spannung weg → relaxen"], ["fern", "sich entfernen", "weggehen"], ["die Hülle", "enthüllen", "Hülle wegnehmen"], ["die Decke", "entdecken", "finden"], ["die Waffe", "entwaffnen", "Waffe wegnehmen"], ["laufen", "entlaufen", "weglaufen"], ["fallen", "entfallen", "vergessen"]]},
 ["Janusch entfernt sich von mir.", "Er entdeckt eine Flasche Kaffee.", "Da ist schon wieder ein Löwe aus dem Zoo entlaufen!"],
 ["Ich entspanne mich in der Badewanne.", "Kolumbus hat Amerika nicht als Erster entdeckt.", "Unsere Katze ist gestern entlaufen."],
 "ent- is never separated: Ich entdecke … (not: Ich decke … ent). Partizip without ge-: hat entdeckt.",
 [{"q": "Partizip II von „entdecken“?", "a": "entdeckt"}, {"q": "Was bedeutet „entfallen“?", "a": "vergessen / nicht mehr einfallen"}, {"q": "Gegenteil von „verhüllen“?", "a": "enthüllen"}])
c.grammar_lib("partizip_ohne_ge", ["Hier sehen wir ihn jetzt sehr entspannt.", "Da ist schon wieder ein Löwe aus dem Zoo entlaufen!", "Janusch ist das Wort entfallen."],
 new=["Ich habe ein neues Café entdeckt.", "Der Hund ist entlaufen.", "Sie hat das Bild enthüllt."],
 note="Verbs with inseparable prefixes (be-, ent-, er-, ver-, zer-, ge-, emp-, miss-) form the Partizip II without ge-.", title_en="Partizip II without ge-: entdeckt, entlaufen")
c.grammar_lib("dativ_verben", ["aber ihm ist ein wichtiges Wort entfallen", "dass einem etwas nicht mehr einfällt"],
 new=["Mir ist sein Name entfallen.", "Dir fällt bestimmt etwas ein.", "Ihm ist das Passwort entfallen."],
 note="entfallen and einfallen take the person in the dative; the thing forgotten is the subject: Mir (Dat.) ist das Wort (Nom.) entfallen.", title_en="Dative verbs: mir ist … entfallen")
t = c.t
c.write(
 title_de="Verben mit „ent-“", title_en="Verbs with 'ent-'",
 hook="Relax, move away, unveil, discover, run away: Janusch acts out German verbs with the prefix 'ent-', and Cari explains the common idea behind them – taking something away or stopping it.",
 study_time_min=75,
 outcomes=[{"de": "Ich verstehe die Grundbedeutung von „ent-“.", "en": "I understand the basic meaning of 'ent-'."},
  {"de": "Ich kenne acht wichtige ent-Verben.", "en": "I know eight important ent- verbs."},
  {"de": "Ich bilde das Partizip II ohne ge-.", "en": "I form the Partizip II without ge-."},
  {"de": "Ich verwende „mir ist … entfallen“.", "en": "I use 'mir ist … entfallen'."}],
 toc={"kommunikation": ["sagen, dass man etwas vergessen hat", "Gegensätze beschreiben"], "wortschatz": ["ent-Verben", "Gefühle", "Alltag"], "grammatik": ["Präfix ent-", "Partizip ohne ge-", "Dativ: mir ist … entfallen"], "aussprache": ["Untrennbare Präfixe sind unbetont"], "landeskunde": "Wortbildung im Deutschen", "film": "German Verbs with 'ENT-'"},
 meet_episode={"intro": "Cari explains verbs with the inseparable prefix ent-; Janusch acts them out in short scenes.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Janusch", "role": "actor"}], "format": "Grammar video with acted scenes.",
  "before_watch": ["Which German verbs with prefixes do you know?", "What does 'entspannen' mean?", "Do prefixes in your language change meaning?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Are ent- verbs separable?", "options": ["No", "Yes", "Sometimes"], "answer": 0},
   {"q": "What is the basic meaning of ent-?", "options": ["Stopping or taking away", "Doing again", "Doing together"], "answer": 0},
   {"q": "Who acts out the verbs?", "options": ["Janusch", "Cari", "Students"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Janusch do with the band?", "options": ["He stretches it", "He cuts it", "He throws it"], "answer": 0, "t": t("Er spannt dieses Band")},
   {"q": "What does Janusch reveal?", "options": ["His face", "A present", "A book"], "answer": 0, "t": t("enthüllt sein Gesicht")},
   {"q": "What does he discover under the cloth?", "options": ["A bottle of coffee", "A cat", "A phone"], "answer": 0, "t": t("Flasche Kaffee")},
   {"q": "What runs away from the zoo?", "options": ["A lion", "A monkey", "A dog"], "answer": 0, "t": t("Löwe")},
   {"q": "What does 'entfallen' mean?", "options": ["You can't remember something", "Something falls down", "Something is cancelled"], "answer": 0, "t": t("nicht mehr erinnern")}]}},
 vocab_map={"title": "ent-Verben", "groups": [
   {"label": "ent-Verben", "items": ["entspannen", "sich entfernen", "enthüllen", "sich entfremden", "entfallen", "entwaffnen", "entdecken", "entlaufen"]},
   {"label": "Grundwörter und Gegenteile", "items": ["angespannt", "anstrengend", "zudecken", "fremd", "einfallen", "wegnehmen", "bedecken", "sich trennen von", "das Tuch"]},
   {"label": "Sprache", "items": ["das Präfix", "trennbar", "intuitiv", "die Bedeutung", "das Gegenteil", "wortwörtlich", "der Normalzustand", "sich erinnern"]}]},
 pronunciation={"focus": "Untrennbare Präfixe sind unbetont", "explanation": "Inseparable prefixes like ent-, be-, ver-, zer- are never stressed – the stress is on the verb stem: ent-DE-cken, ent-SPAN-nen, ent-FER-nen. Separable prefixes are stressed: AN-spannen, ZU-decken, WEG-nehmen. This helps you hear whether a verb is separable.",
  "items": [{"de": "entdecken – zudecken", "note": "ent-DE-cken – ZU-de-cken"}, {"de": "entspannen – anspannen", "note": "ent-SPAN-nen – AN-span-nen"}, {"de": "entlaufen – weglaufen", "note": "ent-LAU-fen – WEG-lau-fen"}],
  "task": "Sagen Sie laut und achten Sie auf die Betonung: „Ich decke den Tisch zu und entdecke eine Flasche.“"},
 real_life=[{"title": "Ein vergessener Name", "context": "Auf einer Party. / At a party.", "lines": [
   {"speaker": "Mia", "text": "Wie heißt noch mal dein Kollege? Sein Name ist mir entfallen."}, {"speaker": "Jonas", "text": "Markus. Den hast du letzten Monat kennengelernt."},
   {"speaker": "Mia", "text": "Ach ja! Und habt ihr inzwischen ein gutes Restaurant entdeckt?"}, {"speaker": "Jonas", "text": "Ja, einen kleinen Italiener. Dort kann man super entspannen."}]},
  {"title": "Katze entlaufen", "context": "Nachbarn sprechen. / Neighbours talking.", "lines": [
   {"speaker": "Frau Kaya", "text": "Haben Sie meine Katze gesehen? Sie ist gestern entlaufen."}, {"speaker": "Herr Lenz", "text": "Nein, leider nicht. Haben Sie schon einen Zettel aufgehängt?"},
   {"speaker": "Frau Kaya", "text": "Ja, mit Foto. Sie entfernt sich normalerweise nie weit vom Haus."}, {"speaker": "Herr Lenz", "text": "Ich sage Bescheid, wenn ich sie entdecke."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Basis und ent-Verb", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match base and ent- verb.", "pairs": [["spannen", "entspannen"], ["fern", "sich entfernen"], ["die Hülle", "enthüllen"], ["fremd", "sich entfremden"], ["fallen", "entfallen"], ["die Waffe", "entwaffnen"], ["die Decke", "entdecken"], ["laufen", "entlaufen"]]},
  {"id": "2", "type": "mc", "skill": "Wortschatz", "title_de": "Bedeutungen", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "entdecken", "options": ["etwas Neues finden", "etwas zudecken", "etwas kaputt machen"], "answer": 0, "explain": "= finden.", "t": t("etwas Neues findet")},
   {"q": "sich entfernen", "options": ["weggehen", "näherkommen", "schlafen"], "answer": 0, "explain": "= weiter weg gehen.", "t": t("immer weiter weg")},
   {"q": "entwaffnen", "options": ["die Waffe wegnehmen", "eine Waffe kaufen", "kämpfen"], "answer": 0, "explain": "Waffe weg.", "t": t("Waffe wegnehme")},
   {"q": "enthüllen", "options": ["die Hülle wegnehmen", "etwas einpacken", "etwas waschen"], "answer": 0, "explain": "Hülle weg.", "t": t("Hülle weg")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "ent-Verben werden immer zusammengeschrieben.", "answer": True, "explain": "„… immer zusammengeschrieben …“", "t": t("zusammengeschrieben")},
   {"q": "„ent-“ hat eine direkte Übersetzung ins Englische.", "answer": False, "explain": "„Es hat keine direkte Übersetzung …“", "t": t("keine direkte Übersetzung")},
   {"q": "„entlaufen“ benutzt man oft mit Tieren.", "answer": True, "explain": "„… mit Tieren, die aus dem Zoo entlaufen.“", "t": t("mit Tieren")},
   {"q": "Der Kaffee unter dem Tuch ist kalt.", "answer": False, "explain": "„Der ist ja noch warm.“", "t": t("noch warm")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Partizip II ohne ge-", "instruction_de": "Ergänzen Sie das Partizip II.", "instruction_en": "Partizip II.", "items": [
   {"q": "Ich habe ein tolles Café ___. (entdecken)", "answers": ["entdeckt"], "explain": "ohne ge-."},
   {"q": "Der Löwe ist aus dem Zoo ___. (entlaufen)", "answers": ["entlaufen"], "explain": "ist entlaufen."},
   {"q": "Sie hat das Denkmal ___. (enthüllen)", "answers": ["enthüllt"], "explain": "ohne ge-."},
   {"q": "Wir haben uns im Urlaub gut ___. (entspannen)", "answers": ["entspannt"], "explain": "ohne ge-."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "mir ist … entfallen", "instruction_de": "Ergänzen Sie das Pronomen im Dativ.", "instruction_en": "Dative pronoun.", "items": [
   {"q": "Janusch erzählt eine Geschichte. ___ ist ein Wort entfallen. (er)", "answers": ["Ihm"], "explain": "er → ihm."},
   {"q": "Wie heißt sie noch mal? Der Name ist ___ entfallen. (ich)", "answers": ["mir"], "explain": "ich → mir."},
   {"q": "Fällt ___ eine Lösung ein? (du)", "answers": ["dir"], "explain": "du → dir."}]},
  {"id": "6", "type": "gap", "skill": "Wortschatz", "title_de": "Welches ent-Verb?", "instruction_de": "Ergänzen Sie das passende Verb.", "instruction_en": "Which ent- verb?", "items": [
   {"q": "Nach der Arbeit will ich mich ___. (relax)", "answers": ["entspannen"], "explain": "sich entspannen."},
   {"q": "Unser Hund ist ___. (ran away)", "answers": ["entlaufen"], "explain": "entlaufen."},
   {"q": "Kinder ___ gern neue Dinge. (discover)", "answers": ["entdecken"], "explain": "entdecken."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["von mir.", "Janusch", "sich", "entfernt"], "answer": "Janusch entfernt sich von mir.", "alt": []},
   {"words": ["entfallen.", "Das Wort", "ihm", "ist"], "answer": "Das Wort ist ihm entfallen.", "alt": ["Ihm ist das Wort entfallen."]},
   {"words": ["eine Flasche Kaffee.", "entdeckt", "Er"], "answer": "Er entdeckt eine Flasche Kaffee.", "alt": []},
   {"words": ["entlaufen.", "aus dem Zoo", "Ein Löwe ist"], "answer": "Ein Löwe ist aus dem Zoo entlaufen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Grammatik", "title_de": "Trennbar oder nicht?", "instruction_de": "Welcher Satz ist richtig?", "instruction_en": "Which is correct?", "items": [
   {"q": "entdecken", "options": ["Ich entdecke einen Fehler.", "Ich decke einen Fehler ent.", "Ich habe einen Fehler geentdeckt."], "answer": 0, "explain": "untrennbar, ohne ge-.", "t": t("entdeckt eine Flasche")},
   {"q": "zudecken", "options": ["Ich decke das Kind zu.", "Ich zudecke das Kind.", "Ich habe das Kind zugedeckt zu."], "answer": 0, "explain": "zu- ist trennbar.", "t": t("zugedeckt")},
   {"q": "entspannen (Perfekt)", "options": ["Ich habe mich entspannt.", "Ich habe mich geentspannt.", "Ich bin mich entspannt."], "answer": 0, "explain": "haben + entspannt.", "t": t("entspannt")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Eine kleine Geschichte", "instruction_de": "Schreiben Sie eine kurze Geschichte (60–80 Wörter) mit mindestens fünf ent-Verben aus dem Kapitel (im Perfekt oder Präteritum).", "instruction_en": "Write a short story with five ent- verbs.",
   "items": [{"q": "Geschichte mit ent-Verben"}],
   "model": "Letzten Sonntag wollte ich mich im Park entspannen. Plötzlich habe ich einen kleinen Hund entdeckt, der ganz allein war. Er war offensichtlich entlaufen. Ich wollte ihn fangen, aber er hat sich immer weiter von mir entfernt. Zum Glück kam eine Frau mit einer Leine. „Das ist Bello!“, rief sie. Sie hat mir ihren Namen gesagt, aber leider ist er mir sofort wieder entfallen. Bello war glücklich, und ich konnte mich endlich entspannen."}],
 speaking_mission={"goal": "Pantomime wie im Video: Spielen Sie ein ent-Verb vor – die anderen raten. / Act out an ent- verb.",
  "prep": ["ein ent-Verb wählen", "eine kleine Szene überlegen"],
  "starters": ["Du entdeckst …", "Du entfernst dich …", "Dir ist … entfallen!", "Ist das „entspannen“?"],
  "checklist": ["I guessed with a full sentence.", "I used the correct form.", "I explained the meaning.", "I gave an example."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ist „ent-“ trennbar?", "a": "nein"}, {"q": "Partizip II von „entlaufen“?", "a": "entlaufen (ist entlaufen)"}, {"q": "Grundbedeutung von „ent-“?", "a": "weg, aufhören, entfernen"},
   {"q": "Mir ist der Name ___. (vergessen)", "a": "entfallen"}, {"q": "Welche Silbe ist in „entdecken“ betont?", "a": "-de-"}, {"q": "Gegenteil von „verhüllen“?", "a": "enthüllen"}],
  "can_do": ["I understand ent-.", "I know eight ent- verbs.", "I can form the Partizip II without ge-.", "I can say that I've forgotten something."]},
 sprachmemo={"prompts": ["Wie entspannen Sie sich am liebsten?", "Was haben Sie zuletzt entdeckt (ein Ort, ein Lied, ein Buch)?", "Ist Ihnen schon mal ein wichtiges Wort entfallen?", "Erzählen Sie eine Geschichte mit „entlaufen“."]},
 culture_note={"title": "Wortbildung im Deutschen", "text": "German builds many words from a small number of stems. The stem 'deck-' gives die Decke (blanket, ceiling), decken (den Tisch decken = set the table), zudecken, bedecken, aufdecken (to uncover a scandal), verdecken (to hide) and entdecken (to discover) – the prefix changes the meaning. Learning prefixes like ent-, ver-, zer-, be-, ab- and an- therefore multiplies your vocabulary: if you know the stem and the typical meaning of the prefix, you can often guess a new verb. The same is true for nouns: die Entdeckung, der Entdecker, die Entspannung."})
