"""ep082 – Easy German Basic Phrases - Hospitality"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(82, "jA9niNF7WoE", "Easy German Basic Phrases - Hospitality", 270)
S = "Sprecher"
c.U = [(S, x) for x in [
 "Willkommen in unserem Hotel!", "Entschuldigen Sie bitte.", "Bitte schön!", "Gern geschehen.", "Guten Tag!", "Tschüss!", "Auf Wiedersehen!", "Gute Reise!", "Wie geht es Ihnen?",
 "Haben Sie eine Reservierung?", "Wie heißen Sie bitte?", "Genießen Sie Ihren Aufenthalt bei uns!", "Benötigen Sie etwas?", "Die Toiletten sind im Erdgeschoss.", "Haben Sie gut geschlafen?",
 "Das Doppelzimmer hat ein eigenes Bad.", "Hat es Ihnen geschmeckt?", "Möchten Sie noch etwas trinken?", "Möchten Sie gerne einen Kaffee?", "Bitte folgen Sie mir zu Ihrem Tisch.",
 "Möchten Sie einen Aperitif?", "Darf ich Ihnen die Speisekarte geben?", "Welchen Wein bevorzugen Sie?", "Bevorzugen Sie einen trockenen oder lieblichen Wein?", "Wie möchten Sie bezahlen?",
 "Wir akzeptieren Kreditkarten.", "Können Sie die Rechnung teilen?", "Hier ist der Tafellöffel.", "Das Besteck fehlt.", "Hier sind Messer und Gabel.", "Das Geschirr ist dreckig.",
 "Wir haben keine Stoffservietten.", "Heute bieten wir ein Dreigangmenü an.", "Möchten Sie jetzt bestellen?", "Ich empfehle Ihnen ein kaltes Bier.", "Wir servieren das Mittagessen auf der Terrasse.",
 "Behalten Sie das Wechselgeld.", "Vielen Dank für das Trinkgeld!", "Das ist eine kalte Vorspeise.", "Möchten Sie das Rindfleisch durch oder halb durch?", "Zum Hauptgang servieren wir Gemüse.",
 "Das Tagesmenü ist Fisch.", "Wie wär's mit einem Sekt?", "Möchten Sie Wasser mit oder ohne Kohlensäure?", "Dieser Rotwein ist ein guter Jahrgang."]]
for a in [(0, "(whole video)", "(edited)", "Phrase video: every sentence is spoken twice. The transcript lists each phrase once. Auto captions are clear; only spelling corrected.", "high"),
          (100, "ein Aperitiv … ein aperativ", "einen Aperitif", "Spelling; der Aperitif", "high"), (118, "welchen Wein Bor sie", "(repeat omitted)", "ASR in the repetition", "high"),
          (175, "stoffservierten", "Stoffservietten", "ASR", "high"), (223, "rinnfleisch", "Rindfleisch", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("Reservierung", "Nomen", "reservation, booking", "Haben Sie eine Reservierung?", "Ich habe eine Reservierung auf den Namen Weber.", article="die", plural="die Reservierungen", group="Hotel", note="reservieren")
V("Aufenthalt", "Nomen", "stay", "Genießen Sie Ihren Aufenthalt bei uns!", "Wir wünschen Ihnen einen schönen Aufenthalt.", article="der", plural="die Aufenthalte", group="Hotel", note="Recycled from chapter 80")
V("benötigen", "Verb", "to need (formal)", "Benötigen Sie etwas?", "Benötigen Sie Hilfe mit dem Gepäck?", group="Hotel", forms="benötigt – hat benötigt", note="= brauchen (formell)")
V("Erdgeschoss", "Nomen", "ground floor", "Die Toiletten sind im Erdgeschoss.", "Die Rezeption ist im Erdgeschoss.", article="das", plural="die Erdgeschosse", group="Hotel", note="1. Stock = first floor")
V("Doppelzimmer", "Nomen", "double room", "Das Doppelzimmer hat ein eigenes Bad.", "Wir hätten gern ein Doppelzimmer.", article="das", plural="die Doppelzimmer", group="Hotel", note="das Einzelzimmer")
V("schmecken", "Verb + Dat.", "to taste (good)", "Hat es Ihnen geschmeckt?", "Die Suppe schmeckt mir sehr gut.", group="Restaurant", forms="schmeckt – hat geschmeckt")
V("folgen", "Verb + Dat.", "to follow", "Bitte folgen Sie mir zu Ihrem Tisch.", "Folgen Sie den Schildern.", group="Restaurant", forms="folgt – ist gefolgt")
V("Aperitif", "Nomen", "aperitif", "Möchten Sie einen Aperitif?", "Als Aperitif nehme ich einen Sekt.", article="der", plural="die Aperitifs", level="extra", group="Restaurant")
V("Speisekarte", "Nomen", "menu", "Darf ich Ihnen die Speisekarte geben?", "Könnte ich bitte die Speisekarte haben?", article="die", plural="die Speisekarten", group="Restaurant", note="Achtung: das Menü = set meal")
V("bevorzugen", "Verb", "to prefer", "Welchen Wein bevorzugen Sie?", "Ich bevorzuge Tee.", group="Restaurant", forms="bevorzugt – hat bevorzugt")
V("trocken / lieblich", "Adj.", "dry / sweet (wine)", "Bevorzugen Sie einen trockenen oder lieblichen Wein?", "Ich mag lieber trockenen Wein.", group="Restaurant")
V("akzeptieren", "Verb", "to accept", "Wir akzeptieren Kreditkarten.", "Akzeptieren Sie Kartenzahlung?", group="Bezahlen", forms="akzeptiert – hat akzeptiert")
V("Rechnung teilen", "Ausdruck", "to split the bill", "Können Sie die Rechnung teilen?", "Wir möchten die Rechnung teilen.", level="expression", group="Bezahlen", note="auch: getrennt zahlen")
V("Besteck", "Nomen", "cutlery", "Das Besteck fehlt.", "Das Besteck liegt neben dem Teller.", article="das", plural="(kein Plural)", group="Restaurant")
V("Messer / Gabel", "Nomen", "knife / fork", "Hier sind Messer und Gabel.", "Kann ich bitte noch eine Gabel haben?", article="das / die", plural="die Messer / die Gabeln", group="Restaurant", note="der Löffel = spoon")
V("Geschirr", "Nomen", "crockery, dishes", "Das Geschirr ist dreckig.", "Ich spüle das Geschirr.", article="das", plural="(kein Plural)", group="Restaurant")
V("Serviette", "Nomen", "napkin", "Wir haben keine Stoffservietten.", "Könnten Sie mir eine Serviette bringen?", article="die", plural="die Servietten", group="Restaurant")
V("Dreigangmenü", "Nomen", "three-course meal", "Heute bieten wir ein Dreigangmenü an.", "Das Dreigangmenü kostet 35 Euro.", article="das", plural="die Dreigangmenüs", group="Restaurant", note="der Gang = course")
V("Wechselgeld", "Nomen", "change (money)", "Behalten Sie das Wechselgeld.", "Hier ist Ihr Wechselgeld.", article="das", plural="(kein Plural)", group="Bezahlen")
V("Vorspeise", "Nomen", "starter", "Das ist eine kalte Vorspeise.", "Als Vorspeise nehme ich eine Suppe.", article="die", plural="die Vorspeisen", group="Restaurant", note="die Hauptspeise, die Nachspeise")
V("durch / halb durch", "Ausdruck", "well done / medium (meat)", "Möchten Sie das Rindfleisch durch oder halb durch?", "Das Steak bitte halb durch.", level="expression", group="Restaurant", note="auch: englisch = rare")
V("Hauptgang", "Nomen", "main course", "Zum Hauptgang servieren wir Gemüse.", "Was gibt es zum Hauptgang?", article="der", plural="die Hauptgänge", group="Restaurant")
V("Sekt", "Nomen", "sparkling wine", "Wie wär's mit einem Sekt?", "Zum Geburtstag trinken wir Sekt.", article="der", plural="die Sekte", group="Restaurant")
V("Kohlensäure", "Nomen", "carbonation, fizz", "Möchten Sie Wasser mit oder ohne Kohlensäure?", "Ich trinke Wasser ohne Kohlensäure.", article="die", plural="(kein Plural)", group="Restaurant", note="still / sprudelnd")
V("Jahrgang", "Nomen", "vintage; year group", "Dieser Rotwein ist ein guter Jahrgang.", "Wir sind derselbe Jahrgang.", article="der", plural="die Jahrgänge", level="extra", group="Restaurant")
c.grammar_new("hoefliche_fragen_sie", "Höflich fragen im Service: möchten, darf ich, können Sie", "Polite service questions",
 "In hotels and restaurants staff use the formal Sie and polite modal forms: Möchten Sie …? (offer), Darf ich Ihnen …? (permission to serve), Benötigen Sie etwas? (need), Bitte folgen Sie mir. (polite imperative with Sie). Guests ask: Können Sie …? / Könnten Sie …? (more polite) / Ich hätte gern … Thanks and answers: Bitte schön! – Danke schön! – Gern geschehen.",
 {"head": ["Funktion", "Service", "Gast"], "rows": [["anbieten", "Möchten Sie einen Kaffee?", "Ja, gern. / Nein, danke."], ["erlauben", "Darf ich Ihnen die Speisekarte geben?", "Ja, bitte."], ["bitten", "Bitte folgen Sie mir.", "Könnten Sie die Rechnung teilen?"], ["danken", "Gern geschehen.", "Vielen Dank!"]]},
 ["Möchten Sie noch etwas trinken?", "Darf ich Ihnen die Speisekarte geben?", "Können Sie die Rechnung teilen?"],
 ["Möchten Sie einen Nachtisch?", "Darf ich Ihren Mantel nehmen?", "Könnten Sie mir bitte noch eine Gabel bringen?"],
 "With Sie, the imperative keeps the pronoun after the verb: Folgen Sie mir! Behalten Sie das Wechselgeld!",
 [{"q": "___ Sie noch etwas trinken? (offer)", "a": "Möchten"}, {"q": "___ ich Ihnen die Speisekarte geben?", "a": "Darf"}, {"q": "Behalten ___ das Wechselgeld!", "a": "Sie"}])
c.grammar_lib("dativ_verben", ["Hat es Ihnen geschmeckt?", "Bitte folgen Sie mir zu Ihrem Tisch.", "Darf ich Ihnen die Speisekarte geben?"],
 new=["Das Essen hat mir sehr gut geschmeckt.", "Folgen Sie mir bitte.", "Ich empfehle Ihnen den Fisch."],
 note="Dative verbs in service language: schmecken, folgen, helfen, danken; with two objects: geben, empfehlen, bringen (Ihnen = dative, die Speisekarte = accusative).",
 title_en="Review: Hat es Ihnen geschmeckt?")
c.grammar_lib("adj_nomen", ["Das ist eine kalte Vorspeise.", "Ich empfehle Ihnen ein kaltes Bier.", "Bevorzugen Sie einen trockenen oder lieblichen Wein?"],
 new=["Ich hätte gern einen trockenen Weißwein.", "Wir haben eine warme Suppe.", "Möchten Sie ein großes Bier?"],
 note="Adjective endings after ein/eine in the accusative: einen trockenen Wein (m), eine kalte Vorspeise (f), ein kaltes Bier (n).",
 title_en="Review: einen trockenen Wein, ein kaltes Bier")
t = c.t
c.write(
 title_de="Im Hotel und im Restaurant", title_en="Basic phrases: hospitality",
 hook="Forty-five essential phrases for hotels and restaurants – from 'Haben Sie eine Reservierung?' and 'Die Toiletten sind im Erdgeschoss' to 'Möchten Sie das Rindfleisch durch oder halb durch?' and 'Behalten Sie das Wechselgeld'.",
 study_time_min=100,
 outcomes=[{"de": "Ich verstehe typische Sätze im Hotel und im Restaurant.", "en": "I understand typical hotel and restaurant phrases."},
  {"de": "Ich kann als Gast höflich bestellen und bezahlen.", "en": "I can order and pay politely as a guest."},
  {"de": "Ich kann im Service höfliche Fragen stellen.", "en": "I can ask polite service questions."},
  {"de": "Ich kenne Wörter für Besteck, Gänge und Getränke.", "en": "I know words for cutlery, courses and drinks."}],
 toc={"kommunikation": ["im Hotel einchecken", "im Restaurant bestellen", "bezahlen"], "wortschatz": ["Hotel", "Restaurant", "Bezahlen"], "grammatik": ["Möchten Sie …? Darf ich …?", "Hat es Ihnen geschmeckt?", "einen trockenen Wein"], "aussprache": ["Höfliche Intonation"], "landeskunde": "Arbeiten in der Gastronomie", "film": "Basic Phrases – Hospitality"},
 meet_episode={"intro": "A phrase video for people who work in – or visit – hotels and restaurants. Each sentence is spoken twice, slowly and clearly.",
  "speakers": [], "format": "Phrase list, each sentence repeated.",
  "before_watch": ["What do you say when you arrive at a hotel?", "Which restaurant words do you already know?", "How do you ask for the bill?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Who would say most of these sentences?", "options": ["Hotel and restaurant staff", "Doctors", "Teachers"], "answer": 0},
   {"q": "How often is each sentence spoken?", "options": ["Twice", "Once", "Three times"], "answer": 0},
   {"q": "Which form of address is used?", "options": ["Sie (formal)", "du (informal)", "ihr"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where are the toilets?", "options": ["On the ground floor", "In the basement", "On the first floor"], "answer": 0, "t": t("Erdgeschoss")},
   {"q": "What does the double room have?", "options": ["Its own bathroom", "A balcony", "A kitchen"], "answer": 0, "t": t("eigenes Bad")},
   {"q": "What is missing?", "options": ["The cutlery", "The bread", "The menu"], "answer": 0, "t": t("Besteck fehlt")},
   {"q": "Where is lunch served?", "options": ["On the terrace", "In the garden", "In the room"], "answer": 0, "t": t("Terrasse")},
   {"q": "What is the dish of the day?", "options": ["Fish", "Beef", "Vegetables"], "answer": 0, "t": t("Tagesmenü ist Fisch")}]}},
 vocab_map={"title": "Hotel und Restaurant", "groups": [
   {"label": "Hotel", "items": ["die Reservierung", "der Aufenthalt", "benötigen", "das Erdgeschoss", "das Doppelzimmer"]},
   {"label": "Restaurant", "items": ["schmecken", "folgen", "der Aperitif", "die Speisekarte", "bevorzugen", "trocken / lieblich", "das Besteck", "Messer / Gabel", "das Geschirr", "die Serviette", "das Dreigangmenü", "die Vorspeise", "der Hauptgang", "durch / halb durch", "der Sekt", "die Kohlensäure", "der Jahrgang"]},
   {"label": "Bezahlen", "items": ["akzeptieren", "Rechnung teilen", "das Wechselgeld"]}]},
 pronunciation={"focus": "Höfliche Intonation", "explanation": "Polite yes/no questions rise at the end: Möchten Sie einen KAFfee? ↗ Wh-questions fall: Wie möchten Sie beZAHlen? ↘ Greetings and wishes are said with a friendly, slightly rising-falling melody: Gute REIse! Herzlich WILLkommen!",
  "items": [{"de": "Möchten Sie noch etwas trinken?", "note": "rising ↗"}, {"de": "Wie möchten Sie bezahlen?", "note": "falling ↘"}, {"de": "Gern geschehen.", "note": "GERN ge-sche-hen"}, {"de": "Erdgeschoss", "note": "ERD-ge-schoss"}],
  "task": "Sagen Sie freundlich: „Willkommen in unserem Hotel! Haben Sie eine Reservierung?“"},
 real_life=[{"title": "An der Rezeption", "context": "Ein Gast checkt ein. / A guest checks in.", "lines": [
   {"speaker": "Rezeptionistin", "text": "Guten Tag und willkommen in unserem Hotel! Haben Sie eine Reservierung?"}, {"speaker": "Herr Okafor", "text": "Ja, auf den Namen Okafor. Ein Doppelzimmer für drei Nächte."},
   {"speaker": "Rezeptionistin", "text": "Hier ist Ihr Schlüssel. Das Zimmer hat ein eigenes Bad. Benötigen Sie noch etwas?"}, {"speaker": "Herr Okafor", "text": "Wo ist das Frühstück?"},
   {"speaker": "Rezeptionistin", "text": "Im Erdgeschoss, ab sieben Uhr. Genießen Sie Ihren Aufenthalt!"}]},
  {"title": "Im Restaurant", "context": "Ein Paar bestellt und bezahlt. / A couple orders and pays.", "lines": [
   {"speaker": "Kellner", "text": "Bitte folgen Sie mir zu Ihrem Tisch. Darf ich Ihnen die Speisekarte geben?"}, {"speaker": "Frau Lind", "text": "Danke. Wir nehmen das Dreigangmenü. Das Steak bitte halb durch."},
   {"speaker": "Kellner", "text": "Möchten Sie Wasser mit oder ohne Kohlensäure?"}, {"speaker": "Herr Lind", "text": "Ohne, bitte. – Später: Wir möchten zahlen. Können Sie die Rechnung teilen?"},
   {"speaker": "Kellner", "text": "Natürlich. Hat es Ihnen geschmeckt?"}, {"speaker": "Frau Lind", "text": "Sehr gut! Behalten Sie das Wechselgeld."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Speisekarte", "menu"], ["das Besteck", "cutlery"], ["die Vorspeise", "starter"], ["der Hauptgang", "main course"], ["das Wechselgeld", "change"], ["das Erdgeschoss", "ground floor"], ["die Serviette", "napkin"], ["bevorzugen", "to prefer"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was sagt man?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was sagt man, wenn jemand „Danke“ sagt?", "options": ["Gern geschehen.", "Gute Reise.", "Entschuldigen Sie."], "answer": 0, "explain": "„Gern geschehen.“", "t": t("Gern geschehen")},
   {"q": "Was fragt man nach dem Essen?", "options": ["Hat es Ihnen geschmeckt?", "Haben Sie gut geschlafen?", "Wie heißen Sie?"], "answer": 0, "explain": "„Hat es Ihnen geschmeckt?“", "t": t("geschmeckt")},
   {"q": "Wie bezahlt man laut Video?", "options": ["auch mit Kreditkarte", "nur bar", "nur online"], "answer": 0, "explain": "„Wir akzeptieren Kreditkarten.“", "t": t("Kreditkarten")},
   {"q": "Was ist das Gegenteil von „trockenem“ Wein?", "options": ["lieblicher Wein", "nasser Wein", "roter Wein"], "answer": 0, "explain": "trocken – lieblich.", "t": t("lieblichen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Heute gibt es ein Dreigangmenü.", "answer": True, "explain": "„Heute bieten wir ein Dreigangmenü an.“", "t": t("Dreigangmenü")},
   {"q": "Es gibt Stoffservietten.", "answer": False, "explain": "„Wir haben keine Stoffservietten.“", "t": t("Stoffservietten")},
   {"q": "Zum Hauptgang gibt es Gemüse.", "answer": True, "explain": "„Zum Hauptgang servieren wir Gemüse.“", "t": t("Gemüse")},
   {"q": "Das Geschirr ist sauber.", "answer": False, "explain": "„Das Geschirr ist dreckig.“", "t": t("dreckig")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Höfliche Fragen", "instruction_de": "Ergänzen Sie Möchten, Darf, Können oder Sie.", "instruction_en": "Fill in.", "items": [
   {"q": "___ Sie einen Kaffee?", "answers": ["Möchten"], "explain": "Angebot."},
   {"q": "___ ich Ihnen die Speisekarte geben?", "answers": ["Darf"], "explain": "Erlaubnis."},
   {"q": "___ Sie die Rechnung teilen?", "answers": ["Können", "Könnten"], "explain": "Bitte."},
   {"q": "Bitte folgen ___ mir.", "answers": ["Sie"], "explain": "Imperativ Sie."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Dativ", "instruction_de": "Ergänzen Sie Ihnen oder mir.", "instruction_en": "Fill in.", "items": [
   {"q": "Hat es ___ geschmeckt? (Sie)", "answers": ["Ihnen"], "explain": "schmecken + Dativ."},
   {"q": "Bitte folgen Sie ___. (ich)", "answers": ["mir"], "explain": "folgen + Dativ."},
   {"q": "Ich empfehle ___ ein kaltes Bier. (Sie)", "answers": ["Ihnen"], "explain": "empfehlen + Dativ."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Adjektivendungen", "instruction_de": "Ergänzen Sie die Endung.", "instruction_en": "Fill in the ending.", "items": [
   {"q": "Ich empfehle Ihnen ein kalt___ Bier.", "answers": ["es"], "explain": "neutral Akk.: -es."},
   {"q": "Bevorzugen Sie einen trocken___ Wein?", "answers": ["en"], "explain": "maskulin Akk.: -en."},
   {"q": "Das ist eine kalt___ Vorspeise.", "answers": ["e"], "explain": "feminin: -e."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["eine Reservierung?", "Haben", "Sie"], "answer": "Haben Sie eine Reservierung?", "alt": []},
   {"words": ["das Wechselgeld.", "Behalten", "Sie"], "answer": "Behalten Sie das Wechselgeld.", "alt": []},
   {"words": ["auf der Terrasse.", "Wir", "das Mittagessen", "servieren"], "answer": "Wir servieren das Mittagessen auf der Terrasse.", "alt": []},
   {"words": ["bezahlen?", "Wie", "Sie", "möchten"], "answer": "Wie möchten Sie bezahlen?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Benötigen Sie etwas?“", "options": ["Brauchen Sie etwas?", "Möchten Sie bezahlen?", "Sind Sie müde?"], "answer": 0, "explain": "benötigen = brauchen.", "t": t("Benötigen")},
   {"q": "„halb durch“ (Fleisch)", "options": ["medium", "roh", "sehr gut gebraten"], "answer": 0, "explain": "= innen noch rosa.", "t": t("halb durch")},
   {"q": "„ein guter Jahrgang“", "options": ["ein gutes Jahr für den Wein", "ein langes Jahr", "ein junger Kellner"], "answer": 0, "explain": "Jahrgang = Erntejahr.", "t": t("Jahrgang")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Restaurantbesuch", "instruction_de": "Schreiben Sie einen Dialog (8–10 Zeilen) im Restaurant: begrüßen, bestellen, Problem (z. B. Besteck fehlt), bezahlen mit Trinkgeld.", "instruction_en": "Write a restaurant dialogue.",
   "items": [{"q": "begrüßen – bestellen – Problem – bezahlen"}],
   "model": "Kellnerin: Guten Abend! Haben Sie eine Reservierung? – Gast: Ja, auf den Namen Hassan. – Kellnerin: Bitte folgen Sie mir. Darf ich Ihnen die Speisekarte geben? – Gast: Danke. Ich nehme die Suppe als Vorspeise und den Fisch zum Hauptgang. – Kellnerin: Möchten Sie Wasser mit oder ohne Kohlensäure? – Gast: Ohne, bitte. Entschuldigen Sie, das Besteck fehlt. – Kellnerin: Oh, hier sind Messer und Gabel. – Gast (später): Ich möchte bitte zahlen. – Kellnerin: Hat es Ihnen geschmeckt? Das macht 23,50 Euro. – Gast: Sehr gut! Machen Sie 26. Behalten Sie den Rest."}],
 speaking_mission={"goal": "Rollenspiel: Hotel und Restaurant. Eine Person arbeitet im Service, die andere ist Gast. Tauschen Sie die Rollen. / Role-play.",
  "prep": ["Ankunft im Hotel", "Bestellung im Restaurant", "Bezahlen"],
  "starters": ["Willkommen! Haben Sie eine Reservierung?", "Darf ich Ihnen …?", "Möchten Sie …?", "Ich hätte gern …", "Können Sie die Rechnung teilen?"],
  "checklist": ["I used Sie throughout.", "I used möchten / darf ich / können.", "I solved a small problem politely.", "I paid with a tip."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Wo ist das Erdgeschoss?", "a": "unten, auf Straßenhöhe"}, {"q": "Hat es ___ geschmeckt? (Sie)", "a": "Ihnen"}, {"q": "Was ist Besteck?", "a": "Messer, Gabel, Löffel"},
   {"q": "Gegenteil von „trocken“ (Wein)?", "a": "lieblich"}, {"q": "Was sagt man auf „Danke“?", "a": "Gern geschehen. / Bitte schön."}, {"q": "Was ist eine Vorspeise?", "a": "der erste Gang"}],
  "can_do": ["I understand hotel and restaurant phrases.", "I can order and pay.", "I can ask polite service questions.", "I know restaurant vocabulary."]},
 sprachmemo={"prompts": ["Beschreiben Sie Ihr letztes Restaurant-Erlebnis.", "Was bestellen Sie gern als Vorspeise und Hauptgang?", "Wie bezahlen Sie meistens?", "Haben Sie schon in der Gastronomie gearbeitet?"]},
 culture_note={"title": "Arbeiten in der Gastronomie", "text": "Germany's hotel and restaurant sector (Gastronomie or Gastgewerbe) employs around two million people, and many newcomers to Germany find their first job there. Typical training occupations are Hotelfachmann/-frau, Restaurantfachmann/-frau and Koch/Köchin, usually as a three-year dual vocational training. Service staff address guests with Sie and use polite forms such as 'Darf ich …?' and 'Möchten Sie …?'. In restaurants, guests normally pay at the table: the waiter brings the bill, you say the total including the tip, and you can ask to pay separately (getrennt) or together (zusammen)."})
