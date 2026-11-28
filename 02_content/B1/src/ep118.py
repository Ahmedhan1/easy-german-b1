"""ep118 – German Verbs with "ZER-" | Super Easy German (129)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(118, "QrS408bNC2I", "German Verbs with \"ZER-\" | Super Easy German (129)", 348, ads=[(219, 245, "App plug"), (316, 333, "App plug")])
H, J = "Cari", "Janusch"
c.U = [
 (H, "Vor einiger Zeit haben wir ein Video gemacht mit Verben, die das Präfix „ver-“ haben, und dieses Video seht ihr hier oben. Und nach diesem Video haben uns immer wieder Leute geschrieben: Macht doch mal bitte auch Videos mit Verben, die andere Präfixe haben. Und darum geht es im heutigen Video: um Verben mit dem Präfix „zer-“.", unc("ASR: 'werben … fähre … c'")),
 (H, "Verben mit dem Präfix „zer-“ sind immer untrennbar, also sie werden immer zusammengeschrieben, in jeglicher Form. Und dieses kleine Präfix „zer-“ hat keine direkte Übersetzung. Also man kann das nicht mit einem einzigen Wort übersetzen, denn dieses Präfix ist schon sehr alt in der deutschen Sprache und hat heute keine direkte Übersetzung mehr."),
 (H, "Allerdings gibt es eine Art Gefühl oder ein Bild, das man immer hat, wenn man diese Verben hört. Und dieses Bild ist, dass etwas Ganzes in viele kleine Teile zerfällt, oder etwas kaputt gemacht wird, oder etwas getrennt wird. Also das hört man auch bei vielen Verben, zum Beispiel: zerstören, zerreißen, zerrütten. Es geht irgendwie immer etwas kaputt."),
 (H, "Wenn ihr mehr wissen möchtet oder die genaue Bedeutung wissen möchtet von diesem Präfix, dann könnt ihr einen schönen Artikel dazu lesen bei unserem Freund Emanuel. Den verlinken wir mal hier unten. Und jetzt zeigen wir euch ein paar Beispiele mit Janusch, die euch das Ganze noch mal veranschaulichen."),
 (H, "Zerreißen. Janusch reißt den Karton. Er hat jetzt einmal gerissen. Aber wenn man ganz oft reißt, bis alles ganz klein ist und fast nichts mehr da ist, dann sagt man auch zerreißen. Janusch hat den Karton zerrissen.", unc("ASR: 'sehr reißen janisch'")),
 (H, "Zertreten. Janusch tritt den Karton. Das war jetzt ein normales Treten. Janusch hat den Karton getreten. Jetzt zeigt euch Janusch, was zertreten bedeutet. Zertreten heißt, man tritt so lange auf dem Karton herum, bis der Karton in seiner ursprünglichen Form nicht mehr existiert. Deutsche machen das zum Beispiel, damit er schön in die Mülltonne passt und man Platz gespart hat. Sehr gut, Janusch!", unc("ASR: 'vertreten'")),
 (H, "Zerkleinern. Janusch zerkleinert die Walnüsse. Wenn man etwas zerkleinert, dann macht man etwas sehr, sehr klein. Man kann auch das Verb verkleinern benutzen, aber wenn man etwas verkleinert, dann existiert das später noch in einer kleineren Form. Zerkleinern heißt so etwas wie: Das, was man zerkleinert hat, ist in der ursprünglichen Form nicht mehr da. Jetzt haben wir eine zerkleinerte Walnuss. Lecker!"),
 (H, "Janusch möchte Zitronensaft haben. Janusch zerquetscht die Zitrone. Man kann auch sagen: Janusch zermatscht die Zitrone, wenn es danach matschig ist.", unc("ASR: 'die amish'")),
 (H, "Janusch hat sich Chips gekauft. Jetzt zeigt er euch, was er mit diesen Chips machen kann. Janusch verteilt einen Chip. Janusch zerdrückt einen Chip. Janusch zerbröselt einen Chip. Das heißt, er macht daraus ganz viele kleine Brösel.", unc("Partly unclear")),
 (H, "Janusch isst einen Chip. Wenn er im Mund ist, kaut man. Und wenn man etwas so lange gekaut hat, dass es nicht mehr da ist, dann ist es auch zerkaut.", unc("ASR: 'janisch ist eine schöpfung'")),
 (H, "Janusch lässt die Tasse fallen. Die Tasse zerbricht. Nein! Die Tasse ist zerbrochen. Janusch muss alles wieder aufheben."),
 (H, "Das war unser Video zum Thema Verben mit „zer-“, und wir hoffen, dass ihr jetzt ein bisschen besser verstanden habt, was dieses kleine Präfix bedeutet und in welchem Kontext es immer benutzt wird. Und wir werden natürlich in Zukunft noch mehr Verben mit Präfixen in unseren Videos thematisieren. Tschüss und bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Grammar explanation by Cari, acted out by Janusch. The captions write 'werben' for 'Verben' and garble the prefix and names; corrected.", "high"),
          (0, "fähre", "„ver-“", "ASR", "high"), (15, "umwerben mit dem präfix sie werben mit dem präfix c", "um Verben mit dem Präfix „zer-“. Verben mit dem Präfix „zer-“", "ASR", "high"),
          (81, "emanuel", "Emanuel", "Name (Your Daily German, cf. chapter 121)", "high"), (89, "sehr reißen", "Zerreißen", "ASR", "high"),
          (112, "vertreten … g treten … harnisch", "Zertreten … getreten … Janusch", "ASR", "high"), (152, "dass schön … wann platz", "damit er schön … man Platz", "ASR", "medium"),
          (178, "sehr kleiner heißt", "Zerkleinern heißt", "ASR", "high"), (245, "ships … zeigt ihr euch", "Chips … zeigt er euch", "ASR", "high"),
          (252, "sehr drückt", "zerdrückt", "ASR", "high"), (275, "janisch ist eine schöpfung wenn er im mund ist man kaut man", "Janusch isst einen Chip. Wenn er im Mund ist, kaut man.", "ASR", "medium"),
          (283, "gekauft … sehr kaut", "gekaut … zerkaut", "ASR", "high"), (311, "werben mit ca … verstanden habe", "Verben mit „zer-“ … verstanden habt", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("untrennbar", "Adj.", "inseparable", "Verben mit dem Präfix „zer-“ sind immer untrennbar", "„Verstehen“ ist untrennbar.", group="Grammatik", note="Gegenteil: trennbar")
V("übersetzen", "Verb", "to translate", "man kann das nicht mit einem einzigen Wort übersetzen", "Kannst du mir das übersetzen?", group="Sprache", forms="übersetzt – hat übersetzt", note="die Übersetzung")
V("zerfallen", "Verb", "to fall apart, to disintegrate", "dass etwas Ganzes in viele kleine Teile zerfällt", "Das alte Haus zerfällt langsam.", group="zer-Verben", forms="zerfällt – ist zerfallen")
V("kaputt machen", "Ausdruck", "to break, to destroy", "oder etwas kaputt gemacht wird", "Wer hat das Fenster kaputt gemacht?", level="expression", group="Alltag")
V("zerstören", "Verb", "to destroy", "zum Beispiel: zerstören, zerreißen, zerrütten", "Der Sturm hat viele Häuser zerstört.", group="zer-Verben", forms="zerstört – hat zerstört", note="die Zerstörung")
V("veranschaulichen", "Verb", "to illustrate", "die euch das Ganze noch mal veranschaulichen", "Ein Bild veranschaulicht die Regel.", level="extra", group="Lernen", forms="veranschaulicht – hat veranschaulicht")
V("zerreißen", "Verb", "to tear up", "Janusch hat den Karton zerrissen.", "Sie zerreißt den alten Brief.", group="zer-Verben", forms="zerreißt – zerriss – hat zerrissen", note="reißen = to tear")
V("Karton", "Nomen", "cardboard box", "Janusch reißt den Karton.", "Die Bücher sind im Karton.", article="der", plural="die Kartons", group="Alltag")
V("zertreten", "Verb", "to crush underfoot, to stamp on", "Jetzt zeigt euch Janusch, was zertreten bedeutet.", "Er zertritt die leere Dose.", group="zer-Verben", forms="zertritt – zertrat – hat zertreten", note="treten = to kick, to step")
V("ursprünglich", "Adj.", "original", "bis der Karton in seiner ursprünglichen Form nicht mehr existiert", "Die ursprüngliche Idee war anders.", group="Sprache")
V("Mülltonne", "Nomen", "dustbin, trash can", "damit er schön in die Mülltonne passt", "Die Mülltonne ist voll.", article="die", plural="die Mülltonnen", group="Haushalt")
V("Platz sparen", "Ausdruck", "to save space", "und man Platz gespart hat", "Ein Klappbett spart Platz.", level="expression", group="Haushalt")
V("zerkleinern", "Verb", "to chop up, to crush into small pieces", "Janusch zerkleinert die Walnüsse.", "Zerkleinern Sie die Zwiebeln.", group="zer-Verben", forms="zerkleinert – hat zerkleinert")
V("verkleinern", "Verb", "to make smaller, to reduce", "Man kann auch das Verb verkleinern benutzen", "Ich verkleinere das Foto.", group="Verben", forms="verkleinert – hat verkleinert", note="Gegenteil: vergrößern")
V("Walnuss", "Nomen", "walnut", "Jetzt haben wir eine zerkleinerte Walnuss.", "Im Kuchen sind Walnüsse.", article="die", plural="die Walnüsse", group="Essen")
V("zerquetschen", "Verb", "to squash", "Janusch zerquetscht die Zitrone.", "Ich habe die Tomaten im Rucksack zerquetscht.", group="zer-Verben", forms="zerquetscht – hat zerquetscht")
V("zermatschen", "Verb, ugs.", "to squash to a pulp", "Janusch zermatscht die Zitrone", "Das Kind zermatscht die Banane.", level="extra", group="zer-Verben", forms="zermatscht – hat zermatscht", note="matschig = mushy")
V("matschig", "Adj.", "mushy, muddy", "wenn es danach matschig ist", "Der Weg ist nach dem Regen matschig.", group="Eigenschaften", note="der Matsch")
V("verteilen", "Verb", "to distribute, to hand out", "Janusch verteilt einen Chip.", "Die Lehrerin verteilt die Tests.", group="Verben", forms="verteilt – hat verteilt")
V("zerdrücken", "Verb", "to crush, to squash", "Janusch zerdrückt einen Chip.", "Zerdrücke die Kartoffeln mit einer Gabel.", group="zer-Verben", forms="zerdrückt – hat zerdrückt")
V("zerbröseln", "Verb", "to crumble", "Janusch zerbröselt einen Chip.", "Er zerbröselt das Brot für die Vögel.", level="extra", group="zer-Verben", forms="zerbröselt – hat zerbröselt", note="der Brösel = crumb")
V("kauen", "Verb", "to chew", "Wenn er im Mund ist, kaut man.", "Kau gut, bevor du schluckst!", group="Körper", forms="kaut – hat gekaut")
V("zerbrechen", "Verb", "to break (into pieces)", "Die Tasse zerbricht.", "Das Glas ist zerbrochen.", group="zer-Verben", forms="zerbricht – zerbrach – ist/hat zerbrochen")
V("fallen lassen", "Ausdruck", "to drop", "Janusch lässt die Tasse fallen.", "Ich habe mein Handy fallen lassen.", level="expression", group="Alltag")
V("aufheben", "Verb, trennbar", "to pick up; to keep", "Janusch muss alles wieder aufheben.", "Kannst du den Stift aufheben?", group="Alltag", forms="hebt auf – hob auf – hat aufgehoben")
V("thematisieren", "Verb", "to address, to make a topic of", "noch mehr Verben mit Präfixen in unseren Videos thematisieren", "Der Film thematisiert die Wende.", level="extra", group="Medien", forms="thematisiert – hat thematisiert")
c.grammar_new("praefix_zer", "Verben mit „zer-“", "Verbs with the prefix zer-",
 "zer- is an inseparable, unstressed prefix. Its image: something whole breaks into many small pieces or is destroyed. Base verb + zer-: reißen → zerreißen (tear to pieces), treten → zertreten (stamp flat), drücken → zerdrücken, brechen → zerbrechen, kauen → zerkauen, fallen → zerfallen. From adjectives: klein → zerkleinern. Compare ver-: verkleinern = make smaller (it still exists); zerkleinern = into tiny pieces (the original form is gone). Partizip II without ge-: zerrissen, zertreten, zerbrochen.",
 {"head": ["Basis", "zer-Verb", "Ergebnis"], "rows": [["reißen", "zerreißen", "in viele Stücke"], ["treten", "zertreten", "flach, kaputt"], ["klein", "zerkleinern", "ganz klein"], ["quetschen", "zerquetschen", "Saft kommt raus"], ["brechen", "zerbrechen", "in Scherben"], ["kauen", "zerkauen", "nichts mehr übrig"]]},
 ["Janusch hat den Karton zerrissen.", "Janusch zerkleinert die Walnüsse.", "Die Tasse ist zerbrochen."],
 ["Er zerreißt das Foto.", "Bitte zertreten Sie die Kartons vor dem Wegwerfen.", "Das Glas ist beim Umzug zerbrochen."],
 "zer- is never separated and never stressed. Don't mix up verkleinern (smaller) and zerkleinern (into pieces).",
 [{"q": "Partizip II von „zerreißen“?", "a": "zerrissen"}, {"q": "Bild von „zer-“?", "a": "etwas geht in viele Teile kaputt"}, {"q": "verkleinern oder zerkleinern: Foto kleiner machen?", "a": "verkleinern"}])
c.grammar_lib("partizip_ohne_ge", ["Janusch hat den Karton zerrissen.", "Die Tasse ist zerbrochen.", "Jetzt haben wir eine zerkleinerte Walnuss."],
 new=["Der Brief ist zerrissen.", "Wer hat die Vase zerbrochen?", "Ich habe die Nüsse zerkleinert."],
 note="Partizip II of zer- verbs: no ge- (zerrissen, zertreten). It can also be used as an adjective: eine zerkleinerte Walnuss, ein zerbrochenes Glas.", title_en="Partizip II without ge- (also as an adjective)")
c.grammar_lib("lassen_veranlassen", ["Janusch lässt die Tasse fallen."],
 new=["Ich habe meinen Schlüssel fallen lassen.", "Lass das Glas nicht fallen!", "Er lässt das Handy liegen."],
 note="lassen + infinitive: fallen lassen (to drop), liegen lassen (to leave behind), stehen lassen. Perfect: hat fallen lassen (double infinitive).", title_en="fallen lassen, liegen lassen")
t = c.t
c.write(
 title_de="Verben mit „zer-“", title_en="Verbs with 'zer-'",
 hook="Tear a box to pieces, stamp it flat for the bin, crush walnuts, squash a lemon and crumble crisps – Janusch destroys things so you can understand the German prefix 'zer-'. And then a cup breaks …",
 study_time_min=75,
 outcomes=[{"de": "Ich verstehe das Bild hinter „zer-“.", "en": "I understand the image behind 'zer-'."},
  {"de": "Ich kenne zehn zer-Verben.", "en": "I know ten zer- verbs."},
  {"de": "Ich unterscheide verkleinern und zerkleinern.", "en": "I distinguish verkleinern and zerkleinern."},
  {"de": "Ich verwende das Partizip II als Adjektiv.", "en": "I use the Partizip II as an adjective."}],
 toc={"kommunikation": ["beschreiben, was kaputt ist", "Handlungen genau beschreiben"], "wortschatz": ["zer-Verben", "Küche", "Haushalt"], "grammatik": ["Präfix zer-", "zerbrochen, zerkleinert", "fallen lassen"], "aussprache": ["z = [ts]"], "landeskunde": "Kartons zertreten: Mülltrennung im Alltag", "film": "German Verbs with 'ZER-'"},
 meet_episode={"intro": "Cari explains the inseparable prefix zer-, and Janusch tears, stamps, crushes and breaks things to show what the verbs mean.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Janusch", "role": "actor"}], "format": "Grammar video with acted scenes.",
  "before_watch": ["Which verbs for 'breaking' do you know in German?", "What happens to a box before it goes in the bin?", "Do you know the prefix ver-?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What image does zer- create?", "options": ["Something breaks into small pieces", "Something gets bigger", "Something moves away"], "answer": 0},
   {"q": "Are zer- verbs separable?", "options": ["No, never", "Yes", "Sometimes"], "answer": 0},
   {"q": "What breaks at the end?", "options": ["A cup", "A window", "A phone"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why do Germans stamp on boxes?", "options": ["So they fit into the bin", "For fun", "To recycle them faster"], "answer": 0, "t": t("Mülltonne")},
   {"q": "What does Janusch chop up?", "options": ["Walnuts", "Onions", "Carrots"], "answer": 0, "t": t("Walnüsse")},
   {"q": "Why does he squash the lemon?", "options": ["He wants lemon juice", "He is angry", "To clean"], "answer": 0, "t": t("Zitronensaft")},
   {"q": "What does 'zerbröseln' produce?", "options": ["Many small crumbs", "Juice", "A big piece"], "answer": 0, "t": t("Brösel")},
   {"q": "Where can you read more about zer-?", "options": ["In an article by Emanuel", "In a dictionary", "On a poster"], "answer": 0, "t": t("Emanuel")}]}},
 vocab_map={"title": "Alles kaputt: zer-", "groups": [
   {"label": "zer-Verben", "items": ["zerfallen", "zerstören", "zerreißen", "zertreten", "zerkleinern", "zerquetschen", "zermatschen", "zerdrücken", "zerbröseln", "zerbrechen"]},
   {"label": "Andere Verben", "items": ["verkleinern", "verteilen", "kauen", "kaputt machen", "fallen lassen", "aufheben", "übersetzen", "veranschaulichen", "thematisieren"]},
   {"label": "Dinge und Eigenschaften", "items": ["der Karton", "die Mülltonne", "die Walnuss", "matschig", "ursprünglich", "untrennbar", "Platz sparen"]}]},
 pronunciation={"focus": "z = [ts]", "explanation": "German z is always pronounced [ts], like 'ts' in English 'cats': zer-, Zitrone, Zeit, Walnuss has no z, but Zucker does. Practise: zerreißen [tsɛɐ̯ˈraɪsn̩], zerbrechen, Zitrone. tz is also [ts]: Platz, Katze.",
  "items": [{"de": "zerreißen", "note": "[ts]erreißen"}, {"de": "die Zitrone", "note": "[ts]itrone"}, {"de": "Platz sparen", "note": "Pla[ts]"}, {"de": "zerkleinern", "note": "[ts]er-KLEI-nern"}],
  "task": "Sagen Sie schnell: „Zehn Zitronen zerquetscht man zum Zitronensaft.“"},
 real_life=[{"title": "Nach dem Umzug", "context": "Mitbewohner räumen auf. / Flatmates tidying up.", "lines": [
   {"speaker": "Kim", "text": "Wohin mit den ganzen Kartons?"}, {"speaker": "Max", "text": "Zertreten und in die Papiertonne. Dann sparen wir Platz."},
   {"speaker": "Kim", "text": "Oh nein, in diesem Karton ist ein Glas zerbrochen."}, {"speaker": "Max", "text": "Pass auf! Ich hebe die Scherben auf."}]},
  {"title": "In der Küche", "context": "Zusammen backen. / Baking together.", "lines": [
   {"speaker": "Oma", "text": "Kannst du bitte die Walnüsse zerkleinern?"}, {"speaker": "Leo", "text": "Klar. Und was mache ich mit der Zitrone?"},
   {"speaker": "Oma", "text": "Die zerquetschst du, wir brauchen den Saft."}, {"speaker": "Leo", "text": "Ups, jetzt habe ich den Zucker fallen lassen!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Basis und zer-Verb", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match base and zer- verb.", "pairs": [["reißen", "zerreißen"], ["treten", "zertreten"], ["klein", "zerkleinern"], ["drücken", "zerdrücken"], ["brechen", "zerbrechen"], ["kauen", "zerkauen"], ["fallen", "zerfallen"], ["der Brösel", "zerbröseln"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was macht Janusch?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was zerreißt Janusch?", "options": ["einen Karton", "einen Brief", "ein Foto"], "answer": 0, "explain": "„… den Karton zerrissen.“", "t": t("Karton zerrissen")},
   {"q": "Was ist der Unterschied zu „verkleinern“?", "options": ["Beim Verkleinern existiert die Sache noch.", "Es gibt keinen Unterschied.", "Verkleinern ist kaputt machen."], "answer": 0, "explain": "„… existiert das später noch in einer kleineren Form.“", "t": t("kleineren Form")},
   {"q": "Wann sagt man „zermatschen“?", "options": ["wenn es danach matschig ist", "wenn es hart ist", "wenn es kalt ist"], "answer": 0, "explain": "„… wenn es danach matschig ist.“", "t": t("matschig")},
   {"q": "Was muss Janusch am Ende machen?", "options": ["alles aufheben", "eine neue Tasse kaufen", "Kaffee kochen"], "answer": 0, "explain": "„… muss alles wieder aufheben.“", "t": t("aufheben")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "„zer-“ hat eine direkte englische Übersetzung.", "answer": False, "explain": "„… keine direkte Übersetzung.“", "t": t("keine direkte Übersetzung")},
   {"q": "Das Präfix „zer-“ ist sehr alt.", "answer": True, "explain": "„… schon sehr alt in der deutschen Sprache …“", "t": t("sehr alt")},
   {"q": "Leute wollten nach dem ver-Video mehr Präfix-Videos.", "answer": True, "explain": "„… macht doch mal bitte auch Videos …“", "t": t("andere Präfixe")},
   {"q": "Die Tasse bleibt ganz.", "answer": False, "explain": "„Die Tasse ist zerbrochen.“", "t": t("Tasse ist zerbrochen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Partizip II", "instruction_de": "Ergänzen Sie das Partizip II.", "instruction_en": "Partizip II.", "items": [
   {"q": "Janusch hat den Karton ___. (zerreißen)", "answers": ["zerrissen"], "explain": "ohne ge-."},
   {"q": "Die Tasse ist ___. (zerbrechen)", "answers": ["zerbrochen"], "explain": "ohne ge-."},
   {"q": "Er hat den Karton ___. (zertreten)", "answers": ["zertreten"], "explain": "ohne ge-."},
   {"q": "Wir haben die Nüsse ___. (zerkleinern)", "answers": ["zerkleinert"], "explain": "ohne ge-."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Partizip als Adjektiv", "instruction_de": "Ergänzen Sie die Endung.", "instruction_en": "Adjective ending.", "items": [
   {"q": "eine zerkleinert___ Walnuss", "answers": ["e"], "explain": "die Walnuss → -e."},
   {"q": "ein zerbrochen___ Glas", "answers": ["es"], "explain": "das Glas → -es."},
   {"q": "der zerrissen___ Karton", "answers": ["e"], "explain": "nach der → -e."}]},
  {"id": "6", "type": "gap", "skill": "Wortschatz", "title_de": "ver- oder zer-?", "instruction_de": "Ergänzen Sie ver- oder zer-.", "instruction_en": "ver- or zer-?", "items": [
   {"q": "Ich ___kleinere das Foto auf dem Handy.", "answers": ["ver"], "explain": "kleiner, aber noch da."},
   {"q": "Für den Salat ___kleinere ich die Zwiebeln.", "answers": ["zer"], "explain": "in kleine Stücke."},
   {"q": "Der Sturm hat das Dach ___stört.", "answers": ["zer"], "explain": "zerstört."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["die Walnüsse.", "zerkleinert", "Janusch"], "answer": "Janusch zerkleinert die Walnüsse.", "alt": []},
   {"words": ["fallen.", "Janusch", "die Tasse", "lässt"], "answer": "Janusch lässt die Tasse fallen.", "alt": []},
   {"words": ["zerbrochen.", "Die Tasse", "ist"], "answer": "Die Tasse ist zerbrochen.", "alt": []},
   {"words": ["in die Mülltonne passt.", "Er zertritt den Karton,", "damit er"], "answer": "Er zertritt den Karton, damit er in die Mülltonne passt.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Welches Verb passt?", "instruction_de": "Wählen Sie das passende Verb.", "instruction_en": "Choose the verb.", "items": [
   {"q": "Ein Glas fällt auf den Boden. Es …", "options": ["zerbricht", "zerreißt", "zerkaut"], "answer": 0, "explain": "Glas → zerbrechen.", "t": t("zerbricht")},
   {"q": "Ein Blatt Papier in viele Stücke machen:", "options": ["zerreißen", "zertreten", "zerquetschen"], "answer": 0, "explain": "Papier → zerreißen.", "t": t("zerreißen")},
   {"q": "Eine Zitrone fest drücken, bis Saft kommt:", "options": ["zerquetschen", "zerbröseln", "zerfallen"], "answer": 0, "explain": "Zitrone → zerquetschen.", "t": t("zerquetscht")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Unglückstag", "instruction_de": "Schreiben Sie über einen Tag, an dem viel kaputtgegangen ist (60–80 Wörter). Verwenden Sie mindestens fünf zer-Verben im Perfekt.", "instruction_en": "Write about a day when everything broke.",
   "items": [{"q": "Mein Unglückstag"}],
   "model": "Gestern war wirklich ein Unglückstag. Schon beim Frühstück habe ich meine Lieblingstasse fallen lassen, und sie ist zerbrochen. Dann habe ich in der Küche aus Versehen die Tomaten in meiner Tasche zerquetscht. Im Bus hat ein Kind meine Zeitung zerrissen. Auf dem Heimweg bin ich in eine Pfütze getreten und habe dabei mein Handy fallen lassen – das Display ist zerbrochen. Am Abend habe ich wütend alle alten Kartons zertreten. Danach ging es mir besser!"}],
 speaking_mission={"goal": "Was ist passiert? Beschreiben Sie Ihrem Partner drei Bilder oder Situationen mit zer-Verben. / Describe what happened.",
  "prep": ["drei kaputte Dinge", "zer-Verben im Perfekt"],
  "starters": ["Die Tasse ist …", "Er hat den Karton …", "Das ist ein zerbrochenes …", "Ich habe … fallen lassen."],
  "checklist": ["I used three zer- verbs.", "I used the Partizip II without ge-.", "I used one Partizip as an adjective.", "I used fallen lassen."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Bild von „zer-“?", "a": "etwas geht in viele Teile kaputt"}, {"q": "Partizip II von „zerbrechen“?", "a": "zerbrochen"}, {"q": "verkleinern oder zerkleinern: Zwiebeln für Suppe?", "a": "zerkleinern"},
   {"q": "Wie spricht man „z“?", "a": "[ts]"}, {"q": "Warum zertreten Deutsche Kartons?", "a": "damit sie in die Mülltonne passen"}, {"q": "Perfekt: Ich ___ die Tasse fallen ___.", "a": "habe … lassen"}],
  "can_do": ["I understand zer-.", "I know ten zer- verbs.", "I can distinguish ver- and zer-.", "I can use Partizip II as an adjective."]},
 sprachmemo={"prompts": ["Was ist bei Ihnen zuletzt zerbrochen?", "Wie zerkleinern Sie Gemüse?", "Zertreten Sie Kartons?", "Erzählen Sie, was Janusch im Video alles kaputt macht."]},
 culture_note={"title": "Kartons zertreten: Mülltrennung im Alltag", "text": "In Germany, paper and cardboard go in the blue bin (Papiertonne), packaging with the Green Dot in the yellow bin or yellow bag, organic waste in the brown bin, glass into bottle banks sorted by colour, and the rest into the black or grey residual waste bin. Because bins are emptied only every one or two weeks and space is limited, people are expected to flatten boxes – exactly what Janusch does in the video. Leaving big, unfolded boxes next to a full bin can annoy the neighbours or the building management."})
