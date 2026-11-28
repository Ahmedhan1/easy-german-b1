"""ep115 – How old are you? | Easy German 288"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(115, "hpMgonSs_Zs", "How old are you? | Easy German 288", 549, ads=[(500, 548, "Membership plug and subscribe")])
H, J, P = "Cari", "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, du warst diese Woche unterwegs. Was war deine Frage?", unc("ASR: 'januar stuft'")), (J, "Meine Frage war: Wie alt bist du?"),
 (H, "Eine komplizierte Frage."), (J, "Ja, total. Das war einmal ganz lustig: Eine Frau sagte: „Sie dürfen so was nicht fragen.“ Und ich wollte ja genau das. Deshalb frage ich.", unc("Partly unclear")),
 (H, "Mit dir unterwegs waren drei Kolleginnen. Das heißt, ihr habt als Gruppe dieses Video gedreht, und wir sehen jetzt die Resultate.", unc("Names unclear in the captions; omitted")),
 (J, "Wie alt sind Sie?"), (P(1), "47."), (P(2), "Ich bin 28 Jahre alt. Gefühlt 28.", unc("Partly unclear")),
 (P(3), "Eine Frage, die man einer Dame nicht stellen darf. Dann lüge ich.", unc("Partly unclear")), (P(3), "Okay, ich dachte, ich bin ehrlich, aber ich stelle eine Aufgabe: Ist das wichtig? Sie sind 34.", unc("Partly unclear")),
 (P(4), "Ich bin 39 Jahre alt."), (P(5), "Ich bin 34 Jahre alt."), (J, "Wie alt sind Sie?"), (P(6), "51."), (P(7), "26."),
 (P(6), "Das fragt man doch nicht! Na ja, 51."), (J, "Das ist ein schönes Alter.", unc("Partly unclear")),
 (J, "Und wie fühlt sich 28 Jahre an?"), (P(2), "Gut. Fühlt sich gut an."), (J, "Und denkst du, das ist die beste Zeit in deinem Leben?"), (P(2), "Keine Ahnung. Alles gut."),
 (J, "Und wie fühlt es sich an, 18 zu sein?"), (P(8), "Man kann tun und lassen, was man will, im Prinzip."),
 (J, "Wie alt bist du?"), (P(9), "32."), (J, "Wie fühlt sich das an?"), (P(9), "Gut."),
 (J, "Wie fühlt sich 39 an?"), (P(4), "39 fühlt sich eigentlich nicht anders an als 38. Nach dem Sport bin ich definitiv älter."), (J, "Und wann fühlen Sie sich jünger?"),
 (P(10), "Eigentlich bin ich, seit ich 40 bin, jünger als vorher. Also, ich mag meine 40.", unc("Partly unclear")),
 (J, "Wie geht es einem in Ihrem Alter?"), (P(6), "Ganz gut. Genau, das ist das Geheimnis. Dass man manche inneren Konflikte, innere Kämpfe, oder auch mit der Außenwelt, das hat sich ein bisschen zurechtsortiert, und man hat jetzt, sage ich mal, so einen Stand, von dem man aus gut weiterleben kann.", unc("Partly unclear")),
 (J, "Wie fühlt man sich mit 30? Bist du schon angekommen im Erwachsenenalter?"), (P(11), "Ja, aber ich vergesse es regelmäßig. Deswegen ist es ganz gut so.", unc("ASR: 'ich ihm pflichtet ihm regelmäßig'")),
 (J, "Wie machst du das?"), (P(11), "Freizeit. Einfach Spaß machen.", unc("Partly unclear")),
 (P(12), "Ich bin 21."), (J, "Wie fühlt sich 21 an?"), (P(12), "Fühlt sich gut an. Jetzt bin ich auf der ganzen Welt volljährig. In Amerika darf ich Bier trinken und Autos mieten und Auto fahren.", unc("Partly unclear")),
 (P(13), "Ich bin 25 Jahre alt."), (J, "Und wie fühlt sich 25 Jahre alt an?"), (P(13), "Ich bin schon eine Weile 25 jetzt, deswegen merke ich es nicht mehr ganz so stark."), (J, "Hast du dich dran gewöhnt?"), (P(13), "Ich habe mich schon daran gewöhnt, genau."),
 (J, "Und was unternehmen Sie, um für ewig jung zu bleiben? Ist der Körper wichtiger oder der Geist?"),
 (P(14), "Ja, das habe ich mich tatsächlich auch schon gefragt. Ich habe mir die Frage gestellt, aber bin da nicht so richtig auf eine Antwort gekommen. Eigentlich ist beides, glaube ich, relativ ähnlich wichtig. Und so speziell mache ich eigentlich nicht so richtig was dafür.", unc("Partly unclear")),
 (J, "Sind Sie in der Mitte des Lebens?"), (P(6), "Ja. Mit jedem Tag komme ich der Rente ein Stück näher.", unc("Partly unclear")),
 (J, "Und welche Pläne hast du für die Zukunft?"), (P(9), "Einfach mal gucken, was das Leben für mich bereithält, ehrlich gesagt."),
 (J, "Und was ist Ihrer Meinung nach das schönste Alter?"), (P(15), "Ich würde sagen, es wird immer nur besser, habe ich den Eindruck, von Jahr zu Jahr.", unc("ASR: 'immer nur wetter'")),
 (J, "Wenn Sie sich zurücklehnen: Wann war die intensivste Zeit in Ihrem Leben?"), (P(16), "Na, ich schätze, so um 30 herum. Ja, da hatte ich meine Kinder, drei Kinder, war berufstätig und musste für alles sorgen.", unc("Partly unclear")),
 (J, "Und gibt es ein Alter, das du fürchtest? Du denkst: Oh, das wird nicht so lustig?"), (P(17), "Eigentlich gar nicht."), (J, "Du siehst das gelassen?"), (P(17), "Ja, ziemlich gelassen."),
 (J, "Und was wäre für dich das perfekte Alter?"), (P(18), "Das perfekte Alter, ich glaube, das fängt gerade an. Und jetzt noch vielleicht so 10, 15, 20 Jahre.", unc("Partly unclear")),
 (J, "Welches Alter ist das schönste? Wenn du jetzt die Chance hättest, ewig zu leben, welches Alter würdest du wählen?", unc("ASR: 'ewig zu lernen'")), (P(13), "Ich glaube, jetzt. Jetzt, 25."),
 (J, "Gibt es noch Situationen, wo Sie zurückfallen in Ihre Jugend, wo Sie plötzlich das Gefühl haben: jetzt …?"), (P(19), "Ja, zum Glück! Na ja, wenn das etwas ist, was mich lebendig macht, Musik zum Beispiel, dann klar: Konzert.", unc("Partly unclear")),
 (P(20), "Ich habe donnerstags immer schon Wochenende, und da fühle ich mich dann immer sehr jung, wenn das Wochenende gerade losgeht. Und sonntags fühle ich mich dann sehr, sehr alt.", unc("Partly omitted (alcohol reference)")),
 (J, "Und gibt es Momente, wo du noch zurückfällst und dich plötzlich wie ein Teenager fühlst?"), (P(21), "Doch, auf jeden Fall. Wenn man auf Menschen trifft, auf die man einfach positiv reagiert, wo man sich wohlfühlt oder einfach mal Kind sein kann, auch in älteren Jahren.", unc("Partly unclear")),
 (J, "Und haben Sie noch Zeiten, wo Sie sich wesentlich jünger fühlen als 34 oder wesentlich jünger benehmen?"), (P(5), "Ja, ja, ja, definitiv. In Berlin geht das sehr leicht, weil man hier einfach immer bis Ende 20 bleibt, habe ich den Eindruck. Und auch das Umfeld ist nicht so seriös, habe ich den Eindruck, wie in anderen Städten.", unc("Partly unclear")),
 (H, "Wie alt bist du eigentlich?"), (J, "Ich bin schon 39."), (H, "Das stimmt nicht."), (J, "Ich bin 63."), (H, "Stimmt auch nicht."), (J, "Okay, mein letztes Wort: Ich bin 27.", unc("Partly unclear")),
 (H, "Lügner! Das ist jetzt also eure Aufgabe: Ratet, wie alt Janusch ist. Schreibt uns einen Kommentar. Ich hoffe, ihr schafft das Richtige."), (J, "Und was kriegt der Gewinner?"), (H, "Eine Gratulation von Janusch persönlich."),
 (H, "Tschüss und bis zur nächsten Woche!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews by Janusch and a group of colleagues; many short answers. Captions partly garbled; unclear passages reconstructed only where the meaning is clear, otherwise omitted.", "medium"),
          (0, "januar stuft diese woche", "Janusch, du warst diese Woche", "ASR", "medium"), (22, "die lang sofia und nehmer", "drei Kolleginnen", "Names unclear; omitted", "low"),
          (53, "eine frage die wand einer da bin ich stellen darf dann lügen sie … - 6 sie sind 34 bingo", "(shortened)", "Unclear", "low"),
          (76, "um das b steht für also abc die so also dass das man dann halt abstufungen trifft aber 28 ist gleichbleibend", "(omitted)", "Unclear", "low"),
          (101, "ich erinnere mich wahr gemacht und tritt wie fühlt sich das an ich kann ihnen versichern für mich sind sie jung", "(omitted)", "Unclear", "low"),
          (158, "eigentlich immer hier … und 34 gleichzeitig", "(shortened)", "Unclear", "low"), (189, "ich ihm pflichtet ihm regelmäßig", "ich vergesse es regelmäßig", "ASR; low confidence", "low"),
          (213, "volljährig system die schlüssel ja in amerika bier trinken und hass und etliche autos mieten", "volljährig. In Amerika darf ich Bier trinken und Autos mieten", "ASR", "low"),
          (285, "wo man sich so richtig gut 534 bestimmt das würde ich bestätigen aber es wird immer nur wetter", "es wird immer nur besser", "ASR", "low"), (304, "25 35 58", "(omitted)", "Unclear", "low"),
          (319, "selten und gibt es ein altar", "Gibt es ein Alter", "ASR", "medium"), (356, "ewig zu lernen", "ewig zu leben", "ASR; context", "medium"),
          (381, "wie soll ich nicht besorgnis auf jeden fall ist nicht mehr so schlimm wie früher die drogen ausprobieren", "(omitted)", "Drug reference omitted (content policy); unclear", "medium"),
          (407, "fahre ich dann das ganze wochenende durch … da habe ich kaum geschlafen und noch 1,8 promille", "(omitted)", "Alcohol reference omitted (content policy)", "high"),
          (446, "an dieser zeitung wie bleibt somit bis ende 20", "weil man hier einfach immer bis Ende 20 bleibt", "ASR", "low"), (455, "wie auf dem ladentisch", "(omitted)", "Unclear", "low"),
          (464, "ich bin schon 00 39 tag gab es ja natürlich", "Ich bin schon 39.", "ASR", "low"), (480, "gesunden lügner", "Lügner!", "ASR", "medium"), (487, "janisch", "Janusch", "ASR (name)", "high")]:
    c.log(*a)
V = c.vocab
V("unterwegs sein", "Ausdruck", "to be out and about", "Janusch, du warst diese Woche unterwegs.", "Ich bin viel beruflich unterwegs.", level="expression", group="Alltag")
V("kompliziert", "Adj.", "complicated", "Eine komplizierte Frage.", "Das Formular ist kompliziert.", group="Bewertung")
V("gefühlt", "Adj./Adv., ugs.", "felt, subjectively", "Gefühlt 28.", "Ich habe gefühlt zehn Stunden gewartet.", group="Gefühle")
V("lügen", "Verb", "to lie", "Dann lüge ich.", "Du lügst doch!", group="Kommunikation", forms="lügt – log – hat gelogen", note="der Lügner, die Lüge")
V("ehrlich", "Adj.", "honest", "ich dachte, ich bin ehrlich", "Sei bitte ehrlich zu mir.", group="Charakter", note="die Ehrlichkeit")
V("tun und lassen, was man will", "Ausdruck", "to do as one pleases", "Man kann tun und lassen, was man will, im Prinzip.", "Im Urlaub kann ich tun und lassen, was ich will.", level="expression", group="Freiheit")
V("Geheimnis", "Nomen", "secret", "Genau, das ist das Geheimnis.", "Kannst du ein Geheimnis behalten?", article="das", plural="die Geheimnisse", group="Kommunikation")
V("Konflikt", "Nomen", "conflict", "Dass man manche inneren Konflikte, innere Kämpfe, oder auch mit der Außenwelt", "Wir lösen den Konflikt zusammen.", article="der", plural="die Konflikte", group="Gefühle")
V("Erwachsenenalter", "Nomen", "adulthood", "Bist du schon angekommen im Erwachsenenalter?", "Im Erwachsenenalter lernt man anders.", article="das", plural="(kein Plural)", group="Lebensphasen", note="der/die Erwachsene")
V("volljährig", "Adj.", "of age, adult (legally)", "Jetzt bin ich auf der ganzen Welt volljährig.", "In Deutschland ist man mit 18 volljährig.", group="Lebensphasen", note="minderjährig")
V("eine Weile", "Ausdruck", "a while", "Ich bin schon eine Weile 25 jetzt", "Das dauert noch eine Weile.", level="expression", group="Zeit")
V("merken", "Verb", "to notice", "deswegen merke ich es nicht mehr ganz so stark", "Ich habe nichts gemerkt.", group="Wahrnehmung", forms="merkt – hat gemerkt")
V("unternehmen", "Verb", "to do, to undertake", "Und was unternehmen Sie, um für ewig jung zu bleiben?", "Was unternehmen wir am Wochenende?", group="Handeln", forms="unternimmt – unternahm – hat unternommen")
V("Geist", "Nomen", "mind, spirit", "Ist der Körper wichtiger oder der Geist?", "Ein gesunder Geist in einem gesunden Körper.", article="der", plural="die Geister", group="Körper und Seele")
V("Rente", "Nomen", "pension, retirement", "Mit jedem Tag komme ich der Rente ein Stück näher.", "Meine Oma ist seit fünf Jahren in Rente.", article="die", plural="die Renten", group="Lebensphasen", note="der Rentner")
V("bereithalten", "Verb, trennbar", "to have in store", "was das Leben für mich bereithält", "Das Leben hält viele Überraschungen bereit.", level="extra", group="Zukunft", forms="hält bereit – hat bereitgehalten")
V("den Eindruck haben", "Ausdruck", "to have the impression", "es wird immer nur besser, habe ich den Eindruck", "Ich habe den Eindruck, dass du müde bist.", level="expression", group="Denken")
V("sich zurücklehnen", "Verb, trennbar", "to lean back; to look back", "Wenn Sie sich zurücklehnen", "Lehn dich zurück und entspann dich!", group="Denken", forms="lehnt sich zurück – hat sich zurückgelehnt")
V("berufstätig", "Adj.", "working, employed", "war berufstätig und musste für alles sorgen", "Beide Eltern sind berufstätig.", group="Arbeit")
V("sorgen für", "Verb + Akk.", "to take care of, to provide for", "und musste für alles sorgen", "Sie sorgt für ihre Kinder.", group="Familie", forms="sorgt – hat gesorgt")
V("fürchten", "Verb", "to fear, to dread", "Und gibt es ein Alter, das du fürchtest?", "Viele fürchten das Alter.", group="Gefühle", forms="fürchtet – hat gefürchtet", note="die Furcht; sich fürchten vor")
V("gelassen sehen", "Ausdruck", "to take calmly", "Du siehst das gelassen?", "Ich sehe das ganz gelassen.", level="expression", group="Einstellung")
V("ewig", "Adj./Adv.", "eternal(ly), forever", "Wenn du jetzt die Chance hättest, ewig zu leben", "Ich warte schon ewig auf den Bus.", group="Zeit")
V("lebendig", "Adj.", "alive, lively", "wenn das etwas ist, was mich lebendig macht", "Die Stadt ist sehr lebendig.", group="Gefühle")
V("sich wohlfühlen", "Verb, trennbar", "to feel comfortable, to feel good", "wo man sich wohlfühlt oder einfach mal Kind sein kann", "In meiner Wohnung fühle ich mich wohl.", group="Gefühle", forms="fühlt sich wohl – hat sich wohlgefühlt")
V("sich benehmen", "Verb", "to behave", "oder wesentlich jünger benehmen", "Benimm dich!", group="Verhalten", forms="benimmt sich – benahm sich – hat sich benommen")
V("Umfeld", "Nomen", "environment, (social) surroundings", "Und auch das Umfeld ist nicht so seriös", "In meinem Umfeld haben alle Kinder.", article="das", plural="die Umfelder", group="Gesellschaft")
V("raten", "Verb", "to guess", "Ratet, wie alt Janusch ist.", "Rate mal, wer angerufen hat!", group="Kommunikation", forms="rät – riet – hat geraten")
c.grammar_lib("vergleich", ["39 fühlt sich eigentlich nicht anders an als 38.", "Eigentlich bin ich, seit ich 40 bin, jünger als vorher.", "wo Sie sich wesentlich jünger fühlen als 34"],
 new=["Ich fühle mich jünger als früher.", "Mit 30 ist man nicht anders als mit 29.", "Sie sieht viel älter aus als ihr Bruder."],
 note="anders als, jünger als, wesentlich/viel + comparative + als.", title_en="Comparing ages: jünger als, anders als")
c.grammar_lib("konj2", ["Wenn du jetzt die Chance hättest, ewig zu leben, welches Alter würdest du wählen?", "Und was wäre für dich das perfekte Alter?"],
 new=["Wenn ich noch einmal 20 wäre, würde ich mehr reisen.", "Welches Alter würdest du wählen?", "Das wäre schön!"],
 note="Hypothetical questions: Wenn du … hättest/wärst, würdest du …?", title_en="Konjunktiv II: if you could choose")
c.grammar_new("temporal_seit_mit", "Alter und Zeit: mit, seit, um … herum", "Talking about age and time: mit, seit, um … herum",
 "Age: Ich bin 25 (Jahre alt). Mit 18 ist man volljährig (at the age of). Seit ich 40 bin, … (since I've been 40). Um 30 herum (around 30). Für Lebensphasen: in der Jugend, im Erwachsenenalter, in Rente. Fragen: Wie alt bist du? Wie fühlt sich 30 an? Note: 'Wie fühlt es sich an, 18 zu sein?' – zu-infinitive at the end.",
 {"head": ["Ausdruck", "Beispiel"], "rows": [["mit + Alter", "Mit 18 ist man volljährig."], ["seit + Nebensatz", "Seit ich 40 bin, fühle ich mich jünger."], ["um … herum", "So um 30 herum hatte ich drei Kinder."], ["sich anfühlen", "Wie fühlt sich 39 an?"], ["in Rente sein", "Meine Eltern sind in Rente."]]},
 ["Und wie fühlt es sich an, 18 zu sein?", "Eigentlich bin ich, seit ich 40 bin, jünger als vorher.", "Na, ich schätze, so um 30 herum."],
 ["Mit 16 habe ich meinen ersten Job gehabt.", "Seit ich in Berlin wohne, gehe ich mehr aus.", "Um 70 herum möchte ich in Rente gehen."],
 "Not: 'Ich habe 25 Jahre' (that's French/Spanish style). Say: Ich bin 25.",
 [{"q": "Wie sagt man das Alter?", "a": "Ich bin … (Jahre alt)."}, {"q": "Mit ___ ist man in Deutschland volljährig.", "a": "18"}, {"q": "„Seit ich 40 bin“ – wo steht das Verb?", "a": "am Ende"}])
t = c.t
c.write(
 title_de="Wie alt bist du?", title_en="How old are you?",
 hook="'You can't ask that!' – Janusch asks Berliners their age anyway, how it feels to be 18, 30 or 51, what the perfect age is and whether they still sometimes feel like teenagers. At the end, you have to guess how old Janusch is.",
 study_time_min=110,
 outcomes=[{"de": "Ich kann über Alter und Lebensphasen sprechen.", "en": "I can talk about age and stages of life."},
  {"de": "Ich kann sagen, wie sich etwas anfühlt.", "en": "I can say how something feels."},
  {"de": "Ich verwende mit, seit und um … herum mit Alter.", "en": "I use mit, seit and um … herum with ages."},
  {"de": "Ich vergleiche mit jünger als, anders als.", "en": "I compare with jünger als, anders als."}],
 toc={"kommunikation": ["nach dem Alter fragen", "Gefühle beschreiben", "über das perfekte Alter sprechen"], "wortschatz": ["Lebensphasen", "Gefühle", "Einstellungen"], "grammatik": ["mit 18, seit ich 40 bin", "Vergleiche", "Konjunktiv II"], "aussprache": ["Zahlen: einundzwanzig, neununddreißig"], "landeskunde": "Volljährigkeit und Altersgrenzen", "film": "How old are you?"},
 meet_episode={"intro": "Janusch and a group of colleagues ask Berliners a question that many consider impolite: How old are you? – and how does it feel?",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Janusch", "role": "interviewer"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Street interviews.",
  "before_watch": ["Is it impolite to ask someone's age in your culture?", "What is the perfect age?", "When do you feel young?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is Janusch's question?", "options": ["How old are you?", "Where are you from?", "What is your job?"], "answer": 0},
   {"q": "How do most people feel about their age?", "options": ["Quite relaxed and positive", "Very unhappy", "Afraid"], "answer": 0},
   {"q": "What is the task at the end?", "options": ["Guess Janusch's age", "Write your age", "Answer a quiz"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What can you do at 18, says Person 8?", "options": ["Do as you please", "Drink coffee", "Drive a bus"], "answer": 0, "t": t("tun und lassen")},
   {"q": "When does Person 4 feel older?", "options": ["After sport", "In the morning", "At work"], "answer": 0, "t": t("Nach dem Sport")},
   {"q": "What is new at 21?", "options": ["You are of age everywhere in the world", "You can vote", "You can retire"], "answer": 0, "t": t("auf der ganzen Welt volljährig")},
   {"q": "When was the most intense time for Person 16?", "options": ["Around 30, with three children", "At 18", "At 60"], "answer": 0, "t": t("drei Kinder")},
   {"q": "What makes Person 19 feel young?", "options": ["Music and concerts", "Sport", "Work"], "answer": 0, "t": t("Konzert")}]}},
 vocab_map={"title": "Alter und Lebensphasen", "groups": [
   {"label": "Lebensphasen", "items": ["das Erwachsenenalter", "volljährig", "die Rente", "berufstätig", "sorgen für", "ewig"]},
   {"label": "Gefühle und Einstellungen", "items": ["gefühlt", "der Konflikt", "fürchten", "gelassen sehen", "lebendig", "sich wohlfühlen", "den Eindruck haben", "sich zurücklehnen"]},
   {"label": "Kommunikation und Verhalten", "items": ["kompliziert", "lügen", "ehrlich", "das Geheimnis", "raten", "sich benehmen", "das Umfeld"]},
   {"label": "Sonstiges", "items": ["unterwegs sein", "tun und lassen, was man will", "eine Weile", "merken", "unternehmen", "der Geist", "bereithalten"]}]},
 pronunciation={"focus": "Zahlen: einundzwanzig, neununddreißig", "explanation": "German says the units before the tens: 21 = ein-und-zwanzig, 39 = neun-und-dreißig. Stress is on the tens: einund-ZWAN-zig. Note: 30 = dreißig (with ß, not -zig), 16 = sechzehn (without s), 17 = siebzehn (without en).",
  "items": [{"de": "21", "note": "einundzwanzig"}, {"de": "39", "note": "neununddreißig"}, {"de": "47", "note": "siebenundvierzig"}, {"de": "16 / 17", "note": "sechzehn / siebzehn"}],
  "task": "Sagen Sie laut die Alter aus dem Video: 18, 21, 25, 28, 32, 34, 39, 47, 51."},
 real_life=[{"title": "Beim Kennenlernen", "context": "Zwei Menschen in einem Sprachcafé. / Two people at a language café.", "lines": [
   {"speaker": "Lea", "text": "Darf ich fragen, wie alt du bist?"}, {"speaker": "Kenji", "text": "Klar, ich bin 34. Und du?"},
   {"speaker": "Lea", "text": "Ich bin 28. Gefühlt aber 20!"}, {"speaker": "Kenji", "text": "Ich fühle mich auch jünger, seit ich in Berlin wohne."},
   {"speaker": "Lea", "text": "Das sagen viele. In Berlin bleibt man irgendwie immer Ende 20."}]},
  {"title": "Am Geburtstag", "context": "Gratulation unter Kollegen. / Birthday at work.", "lines": [
   {"speaker": "Tom", "text": "Alles Gute zum Geburtstag! Wie fühlt sich 40 an?"}, {"speaker": "Frau Bauer", "text": "Ehrlich gesagt nicht anders als 39."},
   {"speaker": "Tom", "text": "Und gibt es ein Alter, das Sie fürchten?"}, {"speaker": "Frau Bauer", "text": "Nein, ich sehe das gelassen. Es wird von Jahr zu Jahr besser!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["volljährig", "rechtlich erwachsen"], ["die Rente", "Geld im Alter nach dem Beruf"], ["gelassen", "ruhig, ohne Stress"], ["lügen", "nicht die Wahrheit sagen"], ["sich benehmen", "sich verhalten"], ["berufstätig", "arbeitet in einem Beruf"], ["raten", "eine Antwort vermuten"], ["eine Weile", "eine gewisse Zeit"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Antworten", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was sagt eine Frau zu Janusch?", "options": ["„Sie dürfen so was nicht fragen.“", "„Ich bin 100.“", "„Keine Zeit!“"], "answer": 0, "explain": "„Sie dürfen so was nicht fragen.“", "t": t("so was nicht fragen")},
   {"q": "Was ist laut Person 6 das Geheimnis ihres Alters?", "options": ["Innere Konflikte haben sich sortiert.", "Viel Sport", "Viel Schlaf"], "answer": 0, "explain": "„… das hat sich ein bisschen zurechtsortiert …“", "t": t("zurechtsortiert")},
   {"q": "Was ist für Körper und Geist wichtig, sagt Person 14?", "options": ["beides ähnlich wichtig", "nur der Körper", "nur der Geist"], "answer": 0, "explain": "„… beides … relativ ähnlich wichtig.“", "t": t("ähnlich wichtig")},
   {"q": "Wann fühlt sich Person 20 sehr alt?", "options": ["sonntags", "donnerstags", "im Sommer"], "answer": 0, "explain": "„Und sonntags fühle ich mich dann sehr, sehr alt.“", "t": t("sonntags")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "39 fühlt sich für Person 4 ganz anders an als 38.", "answer": False, "explain": "„… nicht anders als 38.“", "t": t("nicht anders an als 38")},
   {"q": "Person 10 fühlt sich seit 40 jünger als vorher.", "answer": True, "explain": "„… seit ich 40 bin, jünger als vorher.“", "t": t("seit ich 40 bin")},
   {"q": "Person 17 fürchtet ein bestimmtes Alter sehr.", "answer": False, "explain": "„Eigentlich gar nicht.“", "t": t("Eigentlich gar nicht")},
   {"q": "Janusch sagt am Ende, er ist 27.", "answer": True, "explain": "„Ich bin 27.“", "t": t("Ich bin 27")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "mit, seit, um … herum", "instruction_de": "Ergänzen Sie.", "instruction_en": "Fill in.", "items": [
   {"q": "___ 18 ist man in Deutschland volljährig.", "answers": ["Mit"], "explain": "mit + Alter."},
   {"q": "___ ich 40 bin, fühle ich mich jünger.", "answers": ["Seit"], "explain": "seit + Nebensatz."},
   {"q": "So um 30 ___ hatte ich drei Kinder.", "answers": ["herum"], "explain": "um … herum."},
   {"q": "Wie fühlt sich 39 ___?", "answers": ["an"], "explain": "sich anfühlen."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Vergleiche", "instruction_de": "Ergänzen Sie als oder den Komparativ.", "instruction_en": "Comparisons.", "items": [
   {"q": "39 fühlt sich nicht anders an ___ 38.", "answers": ["als"], "explain": "anders als."},
   {"q": "Ich fühle mich ___ als früher. (jung)", "answers": ["jünger"], "explain": "jung → jünger."},
   {"q": "Nach dem Sport bin ich definitiv ___. (alt)", "answers": ["älter"], "explain": "alt → älter."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II", "instruction_de": "Ergänzen Sie hättest, würdest oder wäre.", "instruction_en": "Konjunktiv II.", "items": [
   {"q": "Wenn du die Chance ___, ewig zu leben …", "answers": ["hättest"], "explain": "du hättest."},
   {"q": "… welches Alter ___ du wählen?", "answers": ["würdest"], "explain": "du würdest."},
   {"q": "Was ___ für dich das perfekte Alter?", "answers": ["wäre"], "explain": "es wäre."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["sich", "Wie", "an?", "fühlt", "28"], "answer": "Wie fühlt sich 28 an?", "alt": []},
   {"words": ["daran gewöhnt.", "Ich habe", "schon", "mich"], "answer": "Ich habe mich schon daran gewöhnt.", "alt": []},
   {"words": ["der Rente", "Mit jedem Tag", "näher.", "komme ich"], "answer": "Mit jedem Tag komme ich der Rente näher.", "alt": []},
   {"words": ["das gelassen.", "sehe", "Ich"], "answer": "Ich sehe das gelassen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Gefühlt 28.“", "options": ["Ich fühle mich wie 28.", "Ich bin genau 28.", "Ich weiß es nicht."], "answer": 0, "explain": "gefühlt = subjektiv.", "t": t("Gefühlt 28")},
   {"q": "„was das Leben für mich bereithält“", "options": ["was in der Zukunft passiert", "was ich gekauft habe", "was ich gestern gemacht habe"], "answer": 0, "explain": "bereithalten = in der Zukunft geben.", "t": t("bereithält")},
   {"q": "„Das Umfeld ist nicht so seriös.“", "options": ["Die Menschen um mich herum sind locker.", "Die Stadt ist gefährlich.", "Die Arbeit ist schwer."], "answer": 0, "explain": "Umfeld = Menschen und Umgebung.", "t": t("Umfeld")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Alter", "instruction_de": "Beantworten Sie die Fragen aus dem Video (60–80 Wörter): Wie fühlt sich Ihr Alter an? Was ist für Sie das perfekte Alter? Wann fühlen Sie sich jünger? Gibt es ein Alter, das Sie fürchten?", "instruction_en": "Write about your age.",
   "items": [{"q": "Wie fühlt sich mein Alter an?"}],
   "model": "Ich bin 31 Jahre alt, und ehrlich gesagt fühlt sich 31 nicht anders an als 30. Seit ich in einer neuen Stadt wohne, fühle ich mich sogar jünger als vorher, weil ich so viel Neues erlebe. Jünger fühle ich mich auch, wenn ich mit Freunden auf Konzerte gehe. Das perfekte Alter? Vielleicht so um 40 herum, wenn man weiß, was man will. Ein Alter, das ich fürchte, gibt es nicht. Ich sehe das ganz gelassen."}],
 speaking_mission={"goal": "Interview: Stellen Sie die Fragen aus dem Video (höflich!) und berichten Sie. / Interview a partner.",
  "prep": ["Darf ich fragen …?", "Wie fühlt sich … an?", "perfektes Alter?", "Wann fühlst du dich jung?"],
  "starters": ["Darf ich fragen, wie alt du bist?", "Wie fühlt sich … an?", "Wenn du … wählen könntest, …", "Seit ich … bin, …", "Mit … Jahren …"],
  "checklist": ["I asked politely.", "I used sich anfühlen.", "I used mit / seit with age.", "I used a comparison."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Wie sagt man auf Deutsch sein Alter?", "a": "Ich bin … (Jahre alt)."}, {"q": "Mit wie vielen Jahren ist man in Deutschland volljährig?", "a": "mit 18"}, {"q": "Lies laut: 39", "a": "neununddreißig"},
   {"q": "Wie fühlt sich 30 ___?", "a": "an"}, {"q": "Wie heißt das Geld im Alter nach dem Beruf?", "a": "die Rente"}, {"q": "Was ist die Aufgabe am Ende?", "a": "Janusch' Alter raten"}],
  "can_do": ["I can talk about age.", "I can say how something feels.", "I can use mit, seit, um … herum.", "I can compare ages."]},
 sprachmemo={"prompts": ["Wie fühlt sich Ihr Alter an?", "Was ist für Sie das perfekte Alter?", "Wann fühlen Sie sich jünger, als Sie sind?", "Ist es in Ihrer Kultur unhöflich, nach dem Alter zu fragen?"]},
 culture_note={"title": "Volljährigkeit und Altersgrenzen", "text": "In Germany you come of age (volljährig) at 18: you can vote in federal elections, sign contracts and get a full driving licence (accompanied driving from 17). Some states let 16-year-olds vote in local and state elections, and since 2024 16-year-olds can vote in European elections. Beer and wine may be bought from 16, spirits only from 18. The statutory retirement age is gradually rising to 67. Asking someone's age is not taboo among friends, but in formal or professional situations many Germans – like the woman in the video – find it a bit too personal."})
