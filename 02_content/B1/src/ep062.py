"""ep062 – What is typical German? (2) | Easy German 21"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(62, "DEVdK94aXSI", "What is typical German? (2) | Easy German 21", 333)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Was ist typisch deutsch? Sagen Sie es uns!"), (P(1), "Also ich würde sagen: Bierchen trinken. Currywurst."),
 (I, "Typisch deutsch?"), (P(2), "Was ist denn typisch deutsch? Ich wüsste nicht, was typisch deutsch ist.", unc("ASR: 'we ich wüste nicht was'")),
 (P(3), "Keine Spontanität."), (P(4), "Ach, typisch deutsch: Bratwurst, Gemütlichkeit, Zuverlässigkeit."), (I, "Okay. Und für Sie?"), (P(5), "Bier und Schweinshaxe."),
 (I, "Was ist für dich typisch deutsch?"), (P(6), "Dass wir fleißig sind und ordentlich."), (P(7), "Kartoffel."), (P(8), "Ordentlich."),
 (I, "Was ist für dich typisch deutsch?"), (P(9), "Bockwurst.", unc("ASR: 'bockwus'")),
 (P(10), "Es gibt ja diese Klischees, die im Ausland so kursieren. Da würde ich jetzt sagen: Ich bin in Deutschland, also ist das für mich hier typisch deutsch.", unc("Start of the answer unclear")),
 (P(11), "Klöße."), (P(12), "Weiß ich nicht. Ich glaube, das ist die Angepasstheit."), (P(13), "Oje, das weiß ich jetzt gar nicht. Gute Frage. Typisch deutsch: Pünktlichkeit.", unc("ASR: 'typisch durchpunktlichkeit'")),
 (I, "Was ist für Sie typisch deutsch?"), (P(14), "Ich glaube, dass wir sehr korrekt und sehr pünktlich sind. Immer noch, im Verhältnis zu allen anderen."),
 (P(15), "Pünktlichkeit und Effizienz, Ordentlichkeit. Die sogenannten deutschen Tugenden."), (P(16), "Sauerkraut. Ja, alles, was mit Kartoffeln zu tun hat."),
 (P(17), "Immer hektisch, immer in Eile. Pünktlichkeit erwarten. Ordentlichkeit.", unc("Start of the answer unclear")),
 (I, "Was ist für Sie typisch deutsch?"), (P(18), "Fällt mir nichts ein. Das ist alles nur so Klischee, was erzählt wird, ne? Eigentlich nicht.", unc("ASR: 'gibt nicht spontan nichts ein'")),
 (I, "Sind Sie stolz, Deutscher zu sein?"), (P(19), "Ach so, stolz … Ich kann es nicht ändern. Ich bin halt in Deutschland geboren worden.", unc("Part of the answer unclear")),
 (P(20), "Stolz darauf, dass man ein Vaterland hat? Ja, kann man sein. Ja, wieso nicht?"), (P(21), "Ja, ist mir eigentlich egal, welche Nationalität ich habe."),
 (P(22), "Stolz? Ich bin zufrieden. Da kann man durchaus mit leben."), (P(23), "Ja, ich bin glücklich. Auf jeden Fall."),
 (P(24), "Ich bin keine Deutsche, aber ich bin stolz, hier zu sein, bei euch."), (P(25), "Ja, würde ich schon sagen. Wir fühlen uns wohl in Deutschland, und ich möchte eigentlich auch bleiben."),
 (P(26), "Ja und nein. Also, das sind sehr nette Leute. Es gibt die vielleicht, die nicht so die Ausländer mögen.", unc("ASR: 'stop was war die Frage sehr'")),
 (I, "Also würden Sie auch sagen, dass der Döner zu Deutschland gehört?"), (P(27), "Sieht man allein schon daran, dass es keine deutschen Pommesbuden mehr gibt.", unc("Question partly unclear; shop name omitted")),
 (I, "Wenn du nicht in Deutschland leben würdest, wo würdest du denn dann gerne leben? In welchem Land?"), (P(28), "Italien. Schönes Land an sich."),
 (P(29), "Ich würde auch gerne in einem anderen Land leben: Argentinien."), (I, "Ja?"), (P(29), "Weil man da Tango tanzen kann, und ich bin leidenschaftliche Tangotänzerin."),
 (P(30), "Griechenland."), (I, "Warum Griechenland? Das ist eine sehr interessante Antwort."), (P(30), "Ich mache jedes Jahr dort Urlaub. Ich fühle mich da sehr wohl. Die Mentalität. Jetzt gerade Athen am besten.", unc("Answer partly unclear")),
 (P(31), "Kanada."), (P(32), "Nee, also ich lebe hier gerne."), (P(33), "Schweden. Ich neige zu Skandinavien."),
 (P(34), "Zum Beispiel Spanien, Italien, Frankreich, Jugoslawien. Da versteht man sich mit den Leuten.", unc("ASR: 'da mus ber versteht mit Leute'")),
 (P(35), "Ich glaube, mir ist das ziemlich gleich, welche Nationalität ich habe. Aber in Deutschland leben hat seine Vorteile, auf jeden Fall."),
 (P(36), "Deutschland ist das beste Land, in dem ich mir vorstellen könnte zu leben."), (I, "Sehen Sie das auch so, dass das hier so eine multikulturelle Kultur ist?"),
 (P(37), "Ich wollte schon immer nach Australien. Australien war für mich so ein Lebenstraum, irgendwann mal hinzugehen.", unc("ASR: 'ich woll schon immer … irgendwon mal hinzugehen'")),
 (P(38), "Es muss immer ein Zusammenleben sein, ne? Ausländer und Deutsche."),
 (I, "Entschuldigung, können wir Ihnen ein paar Fragen stellen?"), (P(39), "Ein paar Fragen stellen? Keine Zeit. Tut mir leid."), (I, "Ja, verstehe ich."),
 (I, "Entschuldigung, haben Sie zwei Minuten? Für ein Schulprojekt."), (P(40), "Nein.", unc("ASR: 'Zein Z jetzt gleich Z Minuten'")),
 (P(41), "Keine Zeit, mein Bus, der fährt jetzt gleich."), (I, "Schade."),
]
for a in [(0, "(whole video)", "(edited)", "Early episode with weak lower-case captions and many one-word answers; unclear passages flagged or shortened.", "medium"),
          (30, "Hakenkreuz", "(omitted)", "Provocative one-word answer (Nazi symbol) omitted from the learning text", "high"),
          (61, "die jungleute vor heute nichts gut er meint", "(omitted)", "Unintelligible passage omitted", "low"),
          (127, "friend Problem", "(omitted)", "Unclear fragment omitted", "low"), (161, "auszu", "(omitted)", "Unclear fragment", "low"),
          (194, "doch weil ich deutsche jetzt nicht ganz so cool finde ich bin mal deutscher e was soll ich dazu sagen", "(omitted)", "Incoherent ASR passage; not reconstructed", "low"),
          (211, "King Döner und der Döner in King Döner", "der Döner", "Shop name and ASR repetition removed", "medium"),
          (21, "zu verlässigkeit", "Zuverlässigkeit", "ASR", "high"), (30, "schweinshachse", "Schweinshaxe", "ASR", "high"),
          (85, "angepastheit", "Angepasstheit", "ASR", "high"), (279, "multiultikulturelle", "multikulturelle", "ASR", "high"),
          (287, "deutschechuldigung", "Deutsche. – Entschuldigung", "ASR", "high"), (318, "am besten h abhauen ne", "(omitted)", "Unclear end", "low")]:
    c.log(*a)
V = c.vocab
V("Spontanität", "Nomen", "spontaneity", "Keine Spontanität.", "Im Urlaub mag ich Spontanität.", article="die", plural="(kein Plural)", group="Eigenschaften", note="spontan")
V("Gemütlichkeit", "Nomen", "cosiness, comfort", "Bratwurst, Gemütlichkeit, Zuverlässigkeit.", "Im Winter genießen wir die Gemütlichkeit zu Hause.", article="die", plural="(kein Plural)", group="Eigenschaften", note="gemütlich")
V("Schweinshaxe", "Nomen", "pork knuckle", "Bier und Schweinshaxe.", "In Bayern isst man gern Schweinshaxe.", article="die", plural="die Schweinshaxen", level="extra", group="Essen")
V("ordentlich", "Adj.", "tidy, orderly", "Dass wir fleißig sind und ordentlich.", "Sein Zimmer ist immer ordentlich.", group="Eigenschaften", note="die Ordnung; die Ordentlichkeit")
V("Klischee", "Nomen", "cliché, stereotype", "Es gibt ja diese Klischees, die im Ausland so kursieren.", "Das ist doch nur ein Klischee!", article="das", plural="die Klischees", group="Meinung")
V("kursieren", "Verb", "to circulate", "die im Ausland so kursieren", "Im Internet kursieren viele Gerüchte.", level="extra", group="Meinung", forms="kursiert – hat kursiert")
V("Ausland", "Nomen", "abroad, foreign countries", "die im Ausland so kursieren", "Sie hat ein Jahr im Ausland studiert.", article="das", plural="(kein Plural)", group="Länder", note="ins Ausland / im Ausland; der Ausländer")
V("Kloß", "Nomen", "dumpling", "Klöße.", "Zum Braten gibt es Klöße und Rotkohl.", article="der", plural="die Klöße", group="Essen", note="süddeutsch auch: der Knödel")
V("angepasst", "Adj./Partizip", "conformist, adapted", "Ich glaube, das ist die Angepasstheit.", "Er ist sehr angepasst und fällt nie auf.", group="Eigenschaften", note="sich anpassen; die Angepasstheit")
V("korrekt", "Adj.", "correct, proper", "dass wir sehr korrekt und sehr pünktlich sind", "Sie ist immer sehr korrekt.", group="Eigenschaften")
V("im Verhältnis zu", "Ausdruck + Dat.", "compared with, in relation to", "im Verhältnis zu allen anderen", "Im Verhältnis zu Berlin ist München teuer.", level="expression", group="Vergleich")
V("Effizienz", "Nomen", "efficiency", "Pünktlichkeit und Effizienz", "Die Effizienz der Firma ist hoch.", article="die", plural="(kein Plural)", group="Eigenschaften", note="effizient")
V("sogenannt", "Adj.", "so-called", "Die sogenannten deutschen Tugenden.", "Das ist das sogenannte Wirtschaftswunder.", group="Sprache")
V("hektisch", "Adj.", "hectic", "Immer hektisch, immer in Eile.", "Montags ist es im Büro sehr hektisch.", group="Eigenschaften", note="die Hektik")
V("in Eile sein", "Ausdruck", "to be in a hurry", "Immer hektisch, immer in Eile.", "Entschuldigung, ich bin in Eile.", level="expression", group="Zeit", note="sich beeilen")
V("einfallen", "Verb, trennbar + Dat.", "to occur to someone", "Fällt mir nichts ein.", "Mir fällt sein Name nicht ein.", group="Denken", forms="fällt ein – ist eingefallen")
V("Vaterland", "Nomen", "fatherland, homeland", "Stolz darauf, dass man ein Vaterland hat?", "Das Wort Vaterland klingt heute altmodisch.", article="das", plural="die Vaterländer", level="extra", group="Land", note="neutraler: die Heimat")
V("Nationalität", "Nomen", "nationality", "Ja, ist mir eigentlich egal, welche Nationalität ich habe.", "Welche Nationalität haben Sie?", article="die", plural="die Nationalitäten", group="Land", note="die Staatsangehörigkeit")
V("zufrieden", "Adj.", "content, satisfied", "Ich bin zufrieden.", "Bist du mit deiner Wohnung zufrieden?", group="Gefühle", note="die Zufriedenheit")
V("sich wohlfühlen", "Verb, reflexiv, trennbar", "to feel at home, to feel comfortable", "Wir fühlen uns wohl in Deutschland", "Ich fühle mich in Berlin sehr wohl.", group="Gefühle", forms="fühlt sich wohl – hat sich wohlgefühlt")
V("Pommesbude", "Nomen (ugs.)", "chip shop, fries stand", "dass es keine deutschen Pommesbuden mehr gibt", "An der Ecke ist eine Pommesbude.", article="die", plural="die Pommesbuden", level="extra", group="Essen")
V("leidenschaftlich", "Adj.", "passionate", "ich bin leidenschaftliche Tangotänzerin", "Er ist ein leidenschaftlicher Koch.", group="Eigenschaften", note="die Leidenschaft")
V("Mentalität", "Nomen", "mentality", "Die Mentalität.", "Die Mentalität im Süden ist entspannter.", article="die", plural="die Mentalitäten", group="Land")
V("neigen zu", "Verb + Dat.", "to tend towards", "Ich neige zu Skandinavien.", "Er neigt zu Übertreibungen.", group="Denken", forms="neigt – hat geneigt")
V("sich verstehen mit", "Verb, reflexiv", "to get on with", "Da versteht man sich mit den Leuten.", "Ich verstehe mich gut mit meinen Kollegen.", group="Beziehungen", forms="versteht sich – hat sich verstanden")
V("multikulturell", "Adj.", "multicultural", "dass das hier so eine multikulturelle Kultur ist", "Berlin ist eine multikulturelle Stadt.", group="Land")
V("Lebenstraum", "Nomen", "lifelong dream", "Australien war für mich so ein Lebenstraum", "Ein eigenes Café ist ihr Lebenstraum.", article="der", plural="die Lebensträume", group="Gefühle")
V("Zusammenleben", "Nomen", "living together, coexistence", "Es muss immer ein Zusammenleben sein, ne?", "Das Zusammenleben in der WG klappt gut.", article="das", plural="(kein Plural)", group="Beziehungen", note="zusammenleben")
c.grammar_lib("wenn_konj2", ["Wenn du nicht in Deutschland leben würdest, wo würdest du denn dann gerne leben?", "Ich würde auch gerne in einem anderen Land leben", "Deutschland ist das beste Land, in dem ich mir vorstellen könnte zu leben."],
 new=["Wenn ich in einem anderen Land leben würde, würde ich nach Kanada gehen.", "Wenn ich mehr Zeit hätte, würde ich Tango lernen.", "Ich könnte mir vorstellen, in Schweden zu leben."],
 note="Unreal conditions: Wenn ich … würde / hätte / wäre, würde ich … Also useful: Ich könnte mir vorstellen, … zu + infinitive.",
 title_en="Wenn du nicht hier leben würdest …")
c.grammar_new("laender_nationalitaeten", "Länder, Nationalitäten, Sprachen", "Countries, nationalities, languages",
 "For each country, German has a noun for the person (masculine and feminine) and an adjective, which is also the language. Many follow patterns: -er / -erin (Italien – der Italiener – die Italienerin – italienisch), -e / -in (n-declension: der Franzose – die Französin, der Schwede – die Schwedin, der Grieche – die Griechin). Der Deutsche is special: it is an adjectival noun (ein Deutscher, eine Deutsche, die Deutschen). Countries usually have no article (in Italien), but some do: die Schweiz, die Türkei, die USA (in der Schweiz, in die Türkei).",
 {"head": ["Land", "Person (m / f)", "Adjektiv / Sprache"], "rows": [["Italien", "der Italiener / die Italienerin", "italienisch"], ["Spanien", "der Spanier / die Spanierin", "spanisch"], ["Griechenland", "der Grieche / die Griechin", "griechisch"], ["Schweden", "der Schwede / die Schwedin", "schwedisch"], ["Frankreich", "der Franzose / die Französin", "französisch"], ["Deutschland", "ein Deutscher / eine Deutsche", "deutsch"]]},
 ["Ich bin keine Deutsche, aber ich bin stolz, hier zu sein, bei euch.", "Ja, ist mir eigentlich egal, welche Nationalität ich habe.", "Es muss immer ein Zusammenleben sein, ne? Ausländer und Deutsche."],
 ["Meine Nachbarin ist Griechin.", "Er spricht Schwedisch und Spanisch.", "Viele Italiener leben in München."],
 "Adjectives of nationality are written in lower case (deutsches Essen), but the language as a noun is capitalised: Ich spreche Deutsch. Auf Deutsch.",
 [{"q": "Spanien → die ___", "a": "Spanierin"}, {"q": "Griechenland → der ___", "a": "Grieche"}, {"q": "Ich bin ___ Deutscher. (ein / eine)", "a": "ein"}])
c.grammar_lib("reflexiv", ["Wir fühlen uns wohl in Deutschland", "Da versteht man sich mit den Leuten.", "Ich fühle mich da sehr wohl."],
 new=["Ich fühle mich in meiner neuen Stadt wohl.", "Verstehst du dich gut mit deinen Nachbarn?", "Wir haben uns sofort wohlgefühlt."],
 note="Feelings and relationships are often reflexive: sich wohlfühlen, sich verstehen mit, sich freuen, sich ärgern. The reflexive pronoun changes with the person: ich mich, du dich, wir uns.",
 title_en="Review: sich wohlfühlen, sich verstehen")
t = c.t
c.write(
 title_de="Typisch deutsch? (Teil 2)", title_en="What is typical German? Part 2",
 hook="More answers to the big question: beer and pork knuckle, potatoes and dumplings, efficiency and 'no spontaneity'. Then: are you proud to be German – and if you didn't live in Germany, where would you live? Italy, Argentina for the tango, Greece, Sweden, Australia …",
 study_time_min=140,
 outcomes=[{"de": "Ich kann Klischees nennen und kommentieren.", "en": "I can name and comment on clichés."},
  {"de": "Ich kann Länder, Nationalitäten und Sprachen nennen.", "en": "I can name countries, nationalities and languages."},
  {"de": "Ich kann sagen, wo ich gern leben würde.", "en": "I can say where I would like to live."},
  {"de": "Ich kann sagen, wo und warum ich mich wohlfühle.", "en": "I can say where and why I feel at home."},
  {"de": "Ich kann irreale Bedingungen ausdrücken.", "en": "I can express unreal conditions."}],
 toc={"kommunikation": ["Klischees kommentieren", "über Wunschländer sprechen", "höflich ablehnen"], "wortschatz": ["Eigenschaften", "Essen", "Länder und Gefühle"], "grammatik": ["Wenn du nicht hier leben würdest …", "Länder, Nationalitäten, Sprachen", "sich wohlfühlen, sich verstehen"], "aussprache": ["Wortakzent bei -ität und -ion"], "landeskunde": "Döner, Currywurst und Pommesbude", "film": "What is typical German? (2)"},
 meet_episode={"intro": "The second part of the early street survey: more clichés, the question of pride, and the question where people would live if not in Germany. At the end, some people simply have no time.",
  "speakers": [], "format": "Street interviews; very short answers; weak captions.",
  "before_watch": ["Which German food do you know?", "Where would you live if not in your country?", "Where do you feel at home?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which food is mentioned?", "options": ["Currywurst, Bratwurst, Schweinshaxe, Klöße, Sauerkraut", "Pizza and pasta", "Sushi"], "answer": 0},
   {"q": "Which third question is asked?", "options": ["Where would you live if not in Germany?", "What is your job?", "What do you eat at Christmas?"], "answer": 0},
   {"q": "How does the video end?", "options": ["People have no time for questions", "With a song", "With a quiz"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 15 call the 'German virtues'?", "options": ["Punctuality, efficiency, orderliness", "Beer and sausages", "Spontaneity"], "answer": 0, "t": t("Effizienz")},
   {"q": "What does Person 18 think of the clichés?", "options": ["They are just clichés", "They are all true", "She doesn't know any"], "answer": 0, "t": t("nur so Klischee")},
   {"q": "Why would Person 29 live in Argentina?", "options": ["To dance tango", "For the weather", "For work"], "answer": 0, "t": t("Tango tanzen")},
   {"q": "Why Greece for Person 30?", "options": ["Holidays every year, feels at home, the mentality", "Family", "Work"], "answer": 0, "t": t("jedes Jahr dort Urlaub")},
   {"q": "Why can't Person 41 answer?", "options": ["The bus is leaving", "She doesn't speak German", "She is at work"], "answer": 0, "t": t("mein Bus")}]}},
 vocab_map={"title": "Typisch deutsch (2)", "groups": [
   {"label": "Eigenschaften", "items": ["die Spontanität", "die Gemütlichkeit", "ordentlich", "angepasst", "korrekt", "die Effizienz", "hektisch", "in Eile sein", "leidenschaftlich"]},
   {"label": "Essen", "items": ["die Schweinshaxe", "der Kloß", "die Pommesbude"]},
   {"label": "Länder", "items": ["das Ausland", "das Vaterland", "die Nationalität", "die Mentalität", "multikulturell", "das Zusammenleben"]},
   {"label": "Denken und Gefühle", "items": ["das Klischee", "kursieren", "im Verhältnis zu", "sogenannt", "einfallen", "zufrieden", "sich wohlfühlen", "neigen zu", "sich verstehen mit", "der Lebenstraum"]}]},
 pronunciation={"focus": "Wortakzent bei -ität und -ion", "explanation": "Nouns ending in -ität and -ion are always stressed on the last syllable: Spontani-TÄT, Mentali-TÄT, Nationali-TÄT, Na-TION; -enz is stressed too: Effi-ZIENZ. These nouns are always feminine: die Mentalität, die Nation, die Effizienz.",
  "items": [{"de": "Spontanität", "note": "spon-ta-ni-TÄT"}, {"de": "Nationalität", "note": "na-tio-na-li-TÄT"}, {"de": "Effizienz", "note": "ef-fi-ZIENZ"}, {"de": "Mentalität", "note": "men-ta-li-TÄT"}],
  "task": "Sagen Sie: „Mir ist die Nationalität egal – die Mentalität ist wichtiger als die Effizienz.“"},
 real_life=[{"title": "Neue Kollegin", "context": "In der Kaffeeküche. / In the office kitchen.", "lines": [
   {"speaker": "Paul", "text": "Woher kommst du eigentlich?"}, {"speaker": "Eleni", "text": "Ich bin Griechin, aus Thessaloniki. Ich lebe seit drei Jahren hier."},
   {"speaker": "Paul", "text": "Und, fühlst du dich wohl in Deutschland?"}, {"speaker": "Eleni", "text": "Ja, sehr. Nur die Spontanität fehlt mir manchmal. Hier plant man alles."},
   {"speaker": "Paul", "text": "Das ist wohl typisch deutsch!"}]},
  {"title": "Auf der Straße", "context": "Eine Umfrage für ein Schulprojekt. / A survey for a school project.", "lines": [
   {"speaker": "Schülerin", "text": "Entschuldigung, haben Sie zwei Minuten für ein Schulprojekt?"}, {"speaker": "Passant", "text": "Tut mir leid, ich bin in Eile. Mein Bus fährt gleich."},
   {"speaker": "Schülerin", "text": "Kein Problem. Schönen Tag noch!"}, {"speaker": "Passant", "text": "Danke, gleichfalls. Viel Erfolg!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Spontanität", "spontaneity"], ["die Gemütlichkeit", "cosiness"], ["das Klischee", "stereotype"], ["das Ausland", "abroad"], ["hektisch", "hectic"], ["zufrieden", "content"], ["leidenschaftlich", "passionate"], ["der Lebenstraum", "lifelong dream"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer sagt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was findet Person 3 typisch deutsch?", "options": ["keine Spontanität", "zu viel Spontanität", "Gemütlichkeit"], "answer": 0, "explain": "„Keine Spontanität.“", "t": t("Keine Spontanität")},
   {"q": "Was glaubt Person 14?", "options": ["Die Deutschen sind korrekt und pünktlich.", "Die Deutschen sind unpünktlich.", "Die Deutschen sind spontan."], "answer": 0, "explain": "„… sehr korrekt und sehr pünktlich …“", "t": t("sehr korrekt")},
   {"q": "Was sagt Person 24?", "options": ["Sie ist keine Deutsche, aber stolz, hier zu sein.", "Sie will zurück in ihr Land.", "Sie ist Deutsche."], "answer": 0, "explain": "„Ich bin keine Deutsche, aber …“", "t": t("keine Deutsche")},
   {"q": "Wohin wollte Person 37 schon immer?", "options": ["nach Australien", "nach Kanada", "nach Schweden"], "answer": 0, "explain": "„Ich wollte schon immer nach Australien.“", "t": t("nach Australien")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 19 sagt, sie kann es nicht ändern, dass sie in Deutschland geboren ist.", "answer": True, "explain": "„Ich kann es nicht ändern.“", "t": t("nicht ändern")},
   {"q": "Person 25 möchte Deutschland bald verlassen.", "answer": False, "explain": "„… ich möchte eigentlich auch bleiben.“", "t": t("auch bleiben")},
   {"q": "Person 33 neigt zu Skandinavien.", "answer": True, "explain": "„Ich neige zu Skandinavien.“", "t": t("Skandinavien")},
   {"q": "Person 36 findet Deutschland ein schlechtes Land.", "answer": False, "explain": "„… das beste Land …“", "t": t("das beste Land")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wenn … würde", "instruction_de": "Ergänzen Sie würde, würdest oder könnte.", "instruction_en": "Fill in.", "items": [
   {"q": "Wenn du nicht in Deutschland leben ___, wo würdest du leben?", "answers": ["würdest"], "explain": "du würdest."},
   {"q": "Ich ___ gerne in Argentinien leben.", "answers": ["würde"], "explain": "ich würde."},
   {"q": "Das ist das beste Land, in dem ich mir vorstellen ___ zu leben.", "answers": ["könnte"], "explain": "können → könnte."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Nationalitäten", "instruction_de": "Ergänzen Sie die Nationalität.", "instruction_en": "Write the nationality.", "items": [
   {"q": "Sie kommt aus Griechenland. Sie ist ___.", "answers": ["Griechin"], "explain": "der Grieche – die Griechin."},
   {"q": "Er kommt aus Italien. Er ist ___.", "answers": ["Italiener"], "explain": "-er."},
   {"q": "Sie kommt aus Schweden. Sie ist ___.", "answers": ["Schwedin"], "explain": "der Schwede – die Schwedin."},
   {"q": "Er kommt aus Frankreich. Er ist ___.", "answers": ["Franzose"], "explain": "der Franzose."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Reflexivpronomen", "instruction_de": "Ergänzen Sie mich, dich, sich oder uns.", "instruction_en": "Fill in.", "items": [
   {"q": "Wir fühlen ___ wohl in Deutschland.", "answers": ["uns"], "explain": "wir – uns."},
   {"q": "Ich fühle ___ da sehr wohl.", "answers": ["mich"], "explain": "ich – mich."},
   {"q": "Da versteht man ___ mit den Leuten.", "answers": ["sich"], "explain": "man – sich."},
   {"q": "Fühlst du ___ hier wohl?", "answers": ["dich"], "explain": "du – dich."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["wohl", "Wir", "in Deutschland.", "uns", "fühlen"], "answer": "Wir fühlen uns wohl in Deutschland.", "alt": ["Wir fühlen uns in Deutschland wohl."]},
   {"words": ["nichts", "Mir", "ein.", "fällt"], "answer": "Mir fällt nichts ein.", "alt": []},
   {"words": ["in Eile.", "Ich", "leider", "bin"], "answer": "Ich bin leider in Eile.", "alt": ["Leider bin ich in Eile."]},
   {"words": ["Tango tanzen kann.", "Weil", "da", "man"], "answer": "Weil man da Tango tanzen kann.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Klischees, die im Ausland kursieren“", "options": ["die man im Ausland oft hört", "die im Ausland verboten sind", "die niemand kennt"], "answer": 0, "explain": "kursieren = verbreitet sein.", "t": t("kursieren")},
   {"q": "„im Verhältnis zu allen anderen“", "options": ["im Vergleich zu allen anderen", "zusammen mit allen anderen", "gegen alle anderen"], "answer": 0, "explain": "= verglichen mit.", "t": t("im Verhältnis zu")},
   {"q": "„Ich neige zu Skandinavien.“", "options": ["Skandinavien gefällt mir eher.", "Ich war nie in Skandinavien.", "Ich komme aus Skandinavien."], "answer": 0, "explain": "neigen zu = Tendenz zu.", "t": t("neige zu")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Wunschland", "instruction_de": "Schreiben Sie 80–100 Wörter: Wenn Sie nicht in Ihrem Land leben würden, wo würden Sie gern leben? Warum? Wo fühlen Sie sich wohl?", "instruction_en": "Write 80–100 words about where you would like to live.",
   "items": [{"q": "Land – Gründe – Mentalität – wohlfühlen"}],
   "model": "Wenn ich nicht in Deutschland leben würde, würde ich gern in Portugal leben. Ich war schon dreimal in Lissabon und habe mich dort sofort wohlgefühlt. Die Mentalität gefällt mir: Die Menschen sind entspannt, freundlich und nicht so hektisch wie bei uns. Im Verhältnis zu Deutschland ist das Wetter natürlich viel besser, und man kann fast das ganze Jahr am Meer sitzen. Ein Problem wäre die Sprache, aber ich lerne schon ein bisschen Portugiesisch. Ein Haus am Meer wäre mein Lebenstraum. Vielleicht kann ich ihn mir irgendwann erfüllen."}],
 speaking_mission={"goal": "Umfrage in der Klasse: Wo würdest du gern leben? Fragen Sie drei Personen und berichten Sie. / Class survey.",
  "prep": ["Wenn du nicht hier leben würdest, wo würdest du leben?", "Warum?", "Wo fühlst du dich wohl?"],
  "starters": ["Wenn ich nicht hier leben würde, würde ich …", "Ich neige zu …", "Ich fühle mich in … wohl, weil …", "Die Mentalität dort …", "Mir fällt nichts ein."],
  "checklist": ["I used wenn … würde.", "I named countries and nationalities.", "I used sich wohlfühlen.", "I reported the answers of others."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Griechenland → die ___", "a": "Griechin"}, {"q": "Wir fühlen ___ wohl.", "a": "uns"}, {"q": "Was ist eine Pommesbude?", "a": "ein kleiner Imbiss für Pommes, Wurst usw."},
   {"q": "Wenn ich nicht hier leben ___, würde ich nach Italien gehen.", "a": "würde"}, {"q": "Was bedeutet „in Eile sein“?", "a": "keine Zeit haben, sich beeilen"}, {"q": "Artikel von „Mentalität“?", "a": "die"}, {"q": "Spricht man „Spontanität“ auf der ersten Silbe?", "a": "Nein, auf -tät."}],
  "can_do": ["I can comment on clichés.", "I can name nationalities.", "I can say where I would like to live.", "I can politely refuse when I am in a hurry."]},
 sprachmemo={"prompts": ["Was ist für Sie typisch deutsch – und was nicht?", "Wenn Sie nicht in Ihrem Land leben würden, wo dann?", "Wo fühlen Sie sich wohl? Warum?", "Welches Klischee über Ihr Land kursiert im Ausland?"]},
 culture_note={"title": "Döner, Currywurst und Pommesbude", "text": "Two of the most popular fast foods in Germany have an immigrant or post-war story. The Döner Kebab in bread was popularised in Berlin in the early 1970s by Turkish immigrants and is today often called Germany's favourite fast food. The Currywurst is said to have been invented in Berlin in 1949, when Herta Heuwer mixed ketchup with curry powder she got from British soldiers. The classic German Imbiss or Pommesbude sells chips, sausages and Currywurst; in many cities, Döner shops have become just as common. That is why people joke that the Döner now 'belongs to Germany'."})
