"""ep103 – What kind of person are you? | Easy German 255"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(103, "t3-kExglgdk", "What kind of person are you? | Easy German 255", 533, ads=[(500, 533, "Membership exercises and subscribe plug")])
H, J, P = "Cari", "Janosch", lambda n: f"Person {n}"
c.U = [
 (H, "Letzte Woche hat Janosch ein neues Video gemacht, und das ist so gut angekommen, dass wir ihn direkt noch mal losschicken. Hier ist Janosch!"), (J, "Hallo!"),
 (H, "Janosch geht gleich raus, und unser Thema heute ist Menschsein. Wir möchten mit Menschen darüber reden, was für Menschen sie sind, und einfach mal gucken, was sie darauf antworten. Los geht's!", unc("ASR: 'die amish geht gleich raus'")),
 (J, "Was sind Sie für ein Mensch?"), (P(1), "Ein guter Mensch. Der Welt offen, hoffentlich."), (P(2), "Fröhlich, und genießt das Leben."), (P(3), "Ein lustiger Mensch."),
 (J, "Was sind Sie für ein Mensch?"), (P(4), "Ich bin sehr ausgeglichen, würde ich sagen."), (P(5), "Lebensfroh."), (P(6), "Ein netter Mensch."),
 (P(7), "Ein normaler."), (P(8), "Ein fröhlicher Mensch."), (P(9), "Ein cooler Mensch."),
 (P(10), "Ich bin ein hoffentlich herzensguter, offener und fröhlicher Mensch, der das Leben genießt, aber auch gerne anpackt, arbeitet und leckeres Eis macht."),
 (J, "Und was zeichnet dich aus? Was zeichnet Sie aus?"), (P(11), "Spontanität."), (P(12), "Ich arbeite viel freiwillig.", unc("Partly unclear")), (P(13), "Geduld, ja."), (P(14), "Vielleicht mein Humor."), (P(15), "Toleranz."),
 (P(16), "Ehrlichkeit, Spontaneität und Selbstironie."), (P(17), "Immer gelassen zu bleiben."),
 (P(10), "Ich glaube, ich bin sehr ausgeglichen. Also, ich bin fröhlich, aber trotzdem arbeite ich gern und hart. Und ich bin ein Freund des Lebens, also ich genieße das Leben."),
 (J, "Und was sind deine Stärken?"), (P(18), "Ich kann gut mit Menschen. Ich kann, glaube ich, relativ gut kommunizieren."), (P(19), "Ich bin gutmütig."),
 (J, "Und was sind Ihre Stärken?"), (P(20), "Kann ich spontan nicht sagen."), (P(21), "Zielstrebigkeit, Genauigkeit."), (P(22), "Laut sein, argumentieren.", unc("Partly unclear")),
 (P(10), "Dass meine Stärken sind, dass ich anpacken kann, aber trotzdem auch eine gewisse Portion Leidenschaft mitbringe und Spaß an der Arbeit habe."),
 (J, "Und was macht Sie glücklich?"), (P(23), "Liebe. Ich bin gerade Vater geworden."), (J, "Gratulation!"), (P(23), "Deswegen bin ich sehr glücklich momentan."),
 (P(24), "Das Wetter, und wir sind hierher geflogen, der Flug von Saarbrücken hierher nach Berlin, über die Ferien."), (P(25), "Meine Kinder und meine Familie."), (P(26), "Dass ich in Berlin lebe."),
 (P(27), "Mein Leben, mein Verlobter."),
 (P(10), "Dass ich die Sonne genießen kann, in Berlin zu sein, dass der Sommer in Berlin so wunderbar ist. Wir haben 30 Grad den ganzen Tag. Schon seit April ist eigentlich Sommer, und es scheint so weiterzugehen. Und dafür bin ich dankbar, wirklich."),
 (J, "Und was mögen Sie gerne?"), (P(28), "Meine Familie."), (P(29), "Ehrlichkeit."), (P(30), "Essen."), (P(31), "Sommer, Sonne und Strand."),
 (P(10), "Am liebsten mag ich natürlich Eis, und zwar selbst gemachtes. Ansonsten surfe ich liebend gern. Das geht in Berlin natürlich schlecht, aber das passt dann ganz gut mit dem Eisladen zusammen: Der hat im Winter zu, und dann kann ich die Welt bereisen und wellenreiten.", unc("ASR: 'heiß und es ist dann auch selber'")),
 (J, "Und was magst du nicht so gern?"), (P(32), "Erdnüsse."), (P(33), "Was ich nicht mag, ist, wenn man unpünktlich ist. Das mag ich nicht.", unc("Partly unclear")),
 (P(34), "Streiten."), (P(35), "Zur Schule gehen."), (P(36), "Unehrlichkeit."), (P(37), "Wenn Leute das Leben zu ernst nehmen."), (P(38), "Heiße Suppe."), (P(39), "Die Rechtsextremen."), (P(40), "Schlafmangel."),
 (P(10), "Was mache ich nicht so gerne? Nur arbeiten. Also wenn ich jeden Tag zwölf Stunden arbeiten muss, dann wird es zu viel. Man braucht den Ausgleich.", unc("ASR: 'zwei stunden'; 'zwölf' fits the context")),
 (J, "Und was magst du gerne an dir?"), (P(41), "Meine Haare."), (P(42), "Meine Beine."),
 (P(43), "Meine Zuverlässigkeit, die Ehrlichkeit und, ja, die Spontaneität, und dass ich gerne lache."), (P(44), "Das weiß ich nicht."), (P(45), "Dass ich so offen bin. Ich verstehe mich mit jedem gut."),
 (P(46), "Meinen Bauch."), (P(47), "Meine Augen."),
 (P(10), "An mir selbst mag ich, dass ich Eismacher bin und ein schönes Produkt herstelle. Das finde ich toll.", unc("ASR: 'vor dezember'")),
 (J, "Und wie wurden Sie zu dem, was Sie sind?"), (P(48), "Das ist eine schwierige Frage."), (P(49), "Durch die Eltern."), (P(50), "Einfach meine Ziele verfolgen."),
 (P(51), "Ja, ich muss sagen: einfach mal selbst sein. Also Vertrauen."), (P(52), "Durch, ja, wahrscheinlich Ehrgeiz und Unterstützung von meinen Eltern."), (P(53), "Durch meine Eltern und Freunde."),
 (P(54), "Durch die Menschen, die ich kenne, bestimmt."),
 (P(10), "Vor allem durch meine Eltern. Die haben mir viel Gutes vorgelebt. Und ansonsten hat Berlin mich sicherlich geprägt, und viele Auslandserfahrungen auch, die mich Stück für Stück auch immer, auch durch neue Sprachen und das Erlernen neuer Kulturen und das Kennenlernen neuer Menschen, immer wieder auch geprägt haben."),
 (P(55), "Durch die Eltern, durch richtige Entscheidungen an den richtigen Stellen, hoffentlich. Vielleicht auch falsche Entscheidungen, weiß man ja nie so genau."),
 (H, "Und jetzt seid ihr dran! Schreibt uns in die Kommentare: Was für ein Typ Mensch seid ihr? Beantwortet die Frage für euch selbst. Wir freuen uns auf eure Antworten, und wir freuen uns, euch kennenzulernen. Wir sehen uns nächste Woche schon wieder. Bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews with very short answers; the ice-cream maker (Person 10) appears several times. Only clear answers are printed.", "medium"),
          (6, "die amish geht gleich raus", "Janosch geht gleich raus", "ASR", "high"), (44, "kleiner ausblick", "(omitted)", "Unclear", "low"), (51, "nein", "(omitted)", "Filler", "medium"),
          (93, "der dicke behaupten kämpfen", "(omitted)", "Unclear", "low"), (161, "(music)", "(omitted)", "", "high"), (172, "kann ich spontan nicht sozusagen", "Kann ich spontan nicht sagen.", "ASR", "medium"),
          (214, "in berlin lebe ich auch", "Dass ich in Berlin lebe.", "Answer split by ASR", "medium"), (221, "über mein leben über meinen verlobten", "Mein Leben, mein Verlobter.", "ASR", "medium"),
          (269, "am liebsten mag ich natürlich heiß und es ist dann auch selber", "Am liebsten mag ich natürlich Eis, und zwar selbst gemachtes.", "ASR; ice-cream maker", "low"),
          (291, "was ich nicht mag ist wenn man [music] und pünktlich ist", "wenn man unpünktlich ist", "Partly covered by music", "low"),
          (341, "zwei stunden", "zwölf Stunden", "ASR; context ('dann wird es zu viel')", "low"),
          (359, "ich mag gerne dass ich und ich bin", "(omitted)", "Unclear", "low"), (386, "also mein bauch meine augen", "Meinen Bauch. / Meine Augen.", "Separate answers", "medium"),
          (397, "ein schönes produkt vor dezember", "ein schönes Produkt herstelle", "ASR", "low"), (468, "diese werde ich ja", "(omitted)", "Unclear", "low")]:
    c.log(*a)
V = c.vocab
V("gut ankommen", "Ausdruck", "to be well received", "das ist so gut angekommen", "Die Idee ist bei allen gut angekommen.", level="expression", group="Reaktion")
V("losschicken", "Verb, trennbar", "to send off/out", "dass wir ihn direkt noch mal losschicken", "Wir schicken den Praktikanten los.", group="Handeln", forms="schickt los – hat losgeschickt")
V("offen", "Adj.", "open(-minded)", "Dass ich so offen bin.", "Sie ist offen für Neues.", group="Charakter", note="die Offenheit")
V("ausgeglichen", "Adj.", "balanced, even-tempered", "Ich bin sehr ausgeglichen, würde ich sagen.", "Nach dem Urlaub bin ich ausgeglichen.", group="Charakter", note="der Ausgleich")
V("lebensfroh", "Adj.", "full of life, cheerful", "Lebensfroh.", "Meine Oma ist sehr lebensfroh.", group="Charakter")
V("herzensgut", "Adj.", "kind-hearted", "Ich bin ein hoffentlich herzensguter, offener und fröhlicher Mensch", "Er ist ein herzensguter Mensch.", level="extra", group="Charakter")
V("anpacken", "Verb, trennbar", "to get stuck in, to roll up one's sleeves", "der das Leben genießt, aber auch gerne anpackt", "Sie packt immer mit an.", group="Arbeit", forms="packt an – hat angepackt")
V("jemanden auszeichnen", "Verb, trennbar", "to characterise, to distinguish", "Und was zeichnet dich aus?", "Geduld zeichnet gute Lehrer aus.", group="Charakter", forms="zeichnet aus – hat ausgezeichnet")
V("Spontaneität", "Nomen", "spontaneity", "Ehrlichkeit, Spontaneität und Selbstironie.", "Ich liebe seine Spontaneität.", article="die", plural="(kein Plural)", group="Eigenschaften", note="also: Spontanität; spontan")
V("Geduld", "Nomen", "patience", "Geduld, ja.", "Mit Kindern braucht man viel Geduld.", article="die", plural="(kein Plural)", group="Eigenschaften", note="geduldig")
V("Selbstironie", "Nomen", "self-irony, ability to laugh at oneself", "Ehrlichkeit, Spontaneität und Selbstironie.", "Mit etwas Selbstironie ist alles leichter.", article="die", plural="(kein Plural)", level="extra", group="Eigenschaften")
V("gelassen", "Adj.", "calm, relaxed", "Immer gelassen zu bleiben.", "Bleib gelassen, das wird schon!", group="Charakter", note="die Gelassenheit")
V("Stärke", "Nomen", "strength", "Und was sind deine Stärken?", "Meine Stärke ist Organisation.", article="die", plural="die Stärken", group="Eigenschaften", note="Gegenteil: die Schwäche")
V("gutmütig", "Adj.", "good-natured", "Ich bin gutmütig.", "Unser Hund ist sehr gutmütig.", group="Charakter")
V("Zielstrebigkeit", "Nomen", "determination, single-mindedness", "Zielstrebigkeit, Genauigkeit.", "Mit Zielstrebigkeit erreicht sie viel.", article="die", plural="(kein Plural)", group="Eigenschaften", note="zielstrebig")
V("Genauigkeit", "Nomen", "precision, accuracy", "Zielstrebigkeit, Genauigkeit.", "In diesem Job ist Genauigkeit wichtig.", article="die", plural="(kein Plural)", group="Eigenschaften", note="genau")
V("Leidenschaft", "Nomen", "passion", "eine gewisse Portion Leidenschaft mitbringe", "Kochen ist meine Leidenschaft.", article="die", plural="die Leidenschaften", group="Gefühle", note="leidenschaftlich")
V("dankbar", "Adj.", "grateful", "Und dafür bin ich dankbar, wirklich.", "Ich bin dir sehr dankbar.", group="Gefühle", note="dankbar sein für + Akk.")
V("liebend gern", "Ausdruck", "with great pleasure, love to", "Ansonsten surfe ich liebend gern.", "Ich würde liebend gern mitkommen.", level="expression", group="Vorlieben")
V("ernst nehmen", "Ausdruck", "to take seriously", "Wenn Leute das Leben zu ernst nehmen.", "Nimm das nicht so ernst!", level="expression", group="Einstellung")
V("Schlafmangel", "Nomen", "lack of sleep", "Schlafmangel.", "Schlafmangel macht krank.", article="der", plural="(kein Plural)", group="Gesundheit")
V("Ausgleich", "Nomen", "balance, compensation", "Man braucht den Ausgleich.", "Sport ist ein guter Ausgleich zur Arbeit.", article="der", plural="(kein Plural)", group="Lebensstil")
V("Zuverlässigkeit", "Nomen", "reliability", "Meine Zuverlässigkeit, die Ehrlichkeit", "Zuverlässigkeit ist mir wichtig.", article="die", plural="(kein Plural)", group="Eigenschaften", note="zuverlässig")
V("sich verstehen mit", "Verb + Dat.", "to get on with", "Ich verstehe mich mit jedem gut.", "Ich verstehe mich gut mit meiner Schwester.", group="Beziehungen")
V("Ziele verfolgen", "Ausdruck", "to pursue goals", "Einfach meine Ziele verfolgen.", "Sie verfolgt ihre Ziele konsequent.", level="expression", group="Lebensstil")
V("Ehrgeiz", "Nomen", "ambition", "wahrscheinlich Ehrgeiz und Unterstützung von meinen Eltern", "Er hat viel Ehrgeiz.", article="der", plural="(kein Plural)", group="Eigenschaften", note="ehrgeizig")
V("vorleben", "Verb, trennbar", "to set an example (by living it)", "Die haben mir viel Gutes vorgelebt.", "Eltern sollten Respekt vorleben.", level="extra", group="Beziehungen", forms="lebt vor – hat vorgelebt")
V("prägen", "Verb", "to shape, to influence", "hat Berlin mich sicherlich geprägt", "Die Reise hat mich stark geprägt.", group="Lebensstil", forms="prägt – hat geprägt")
c.grammar_lib("adj_unbest_artikel", ["Ein guter Mensch.", "Ein lustiger Mensch.", "Ich bin ein hoffentlich herzensguter, offener und fröhlicher Mensch"],
 new=["Sie ist eine offene Person.", "Er ist ein ruhiger Typ.", "Das ist ein nettes Kind."],
 note="After ein (Nominativ): -er (masc.), -e (fem.), -es (neut.).", title_en="Adjective endings after ein: ein guter Mensch")
c.grammar_lib("nomen_heit_keit", ["Ehrlichkeit, Spontaneität und Selbstironie.", "Zielstrebigkeit, Genauigkeit.", "Meine Zuverlässigkeit, die Ehrlichkeit"],
 new=["ehrlich → die Ehrlichkeit", "zuverlässig → die Zuverlässigkeit", "offen → die Offenheit"],
 note="Adjective + -keit/-heit = feminine noun for a quality. -ig/-lich/-bar usually take -keit.", title_en="Nouns for qualities: -heit, -keit")
c.grammar_lib("relativ_was", ["Und wie wurden Sie zu dem, was Sie sind?", "Was ich nicht mag, ist, wenn man unpünktlich ist."],
 new=["Das ist alles, was ich weiß.", "Was mich glücklich macht, ist meine Familie.", "Ich mache das, was mir Spaß macht."],
 note="was refers to das, alles, etwas, nichts or a whole idea; a 'was' clause can be the subject.", title_en="Relative clauses with was")
t = c.t
c.write(
 title_de="Was für ein Mensch sind Sie?", title_en="What kind of person are you?",
 hook="Happy, balanced, a little bit spontaneous? Janosch asks people in Berlin what kind of person they are, what their strengths are, what makes them happy – and what shaped them. An ice-cream maker who surfs in winter gives the longest answers.",
 study_time_min=120,
 outcomes=[{"de": "Ich kann meinen Charakter beschreiben.", "en": "I can describe my personality."},
  {"de": "Ich kann über Stärken und Vorlieben sprechen.", "en": "I can talk about strengths and likes."},
  {"de": "Ich bilde Nomen mit -heit und -keit.", "en": "I form nouns with -heit and -keit."},
  {"de": "Ich verwende Adjektivendungen nach ein.", "en": "I use adjective endings after ein."}],
 toc={"kommunikation": ["sich beschreiben", "Stärken nennen", "über Prägungen sprechen"], "wortschatz": ["Charakter", "Eigenschaften", "Gefühle und Lebensstil"], "grammatik": ["ein guter Mensch", "-heit / -keit", "Relativsatz mit was"], "aussprache": ["Endung -ig: [ɪç]"], "landeskunde": "Stärken und Schwächen im Vorstellungsgespräch", "film": "What kind of person are you?"},
 meet_episode={"intro": "Janosch asks people on the streets of Berlin what kind of person they are, what makes them happy and how they became who they are.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Janosch", "role": "interviewer"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Street interviews.",
  "before_watch": ["What kind of person are you?", "What are your strengths?", "Who shaped you most?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the topic?", "options": ["Personality", "Jobs", "Holidays"], "answer": 0},
   {"q": "What does the man who appears several times do?", "options": ["He makes ice cream", "He is a teacher", "He is a pilot"], "answer": 0},
   {"q": "Who shaped many of the people?", "options": ["Their parents", "Their teachers", "Celebrities"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why is one man very happy right now?", "options": ["He has just become a father", "He won money", "He is on holiday"], "answer": 0, "t": t("Vater geworden")},
   {"q": "What does the ice-cream maker do in winter?", "options": ["Travel and surf", "Make more ice cream", "Ski"], "answer": 0, "t": t("wellenreiten")},
   {"q": "Which food does someone not like?", "options": ["Peanuts", "Bread", "Fish"], "answer": 0, "t": t("Erdnüsse")},
   {"q": "Why does one person need balance?", "options": ["Working only is too much", "He is ill", "He has children"], "answer": 0, "t": t("Ausgleich")},
   {"q": "What else shaped the ice-cream maker?", "options": ["Berlin and time abroad", "School", "Sport"], "answer": 0, "t": t("Auslandserfahrungen")}]}},
 vocab_map={"title": "Was für ein Mensch?", "groups": [
   {"label": "Charakter (Adjektive)", "items": ["offen", "ausgeglichen", "lebensfroh", "herzensgut", "gelassen", "gutmütig", "dankbar"]},
   {"label": "Eigenschaften (Nomen)", "items": ["die Spontaneität", "die Geduld", "die Selbstironie", "die Stärke", "die Zielstrebigkeit", "die Genauigkeit", "die Zuverlässigkeit", "der Ehrgeiz", "die Leidenschaft"]},
   {"label": "Leben und Beziehungen", "items": ["anpacken", "jemanden auszeichnen", "sich verstehen mit", "Ziele verfolgen", "vorleben", "prägen", "der Ausgleich", "der Schlafmangel"]},
   {"label": "Sonstiges", "items": ["gut ankommen", "losschicken", "liebend gern", "ernst nehmen"]}]},
 pronunciation={"focus": "Endung -ig: [ɪç]", "explanation": "In standard German, -ig at the end of a word is pronounced like 'ich': gutmütig [ˈɡuːtmyːtɪç], ehrgeizig, zielstrebig. Before a vowel it is a normal g: gutmütige, zielstrebiger. In the south you also hear [ɪk].",
  "items": [{"de": "gutmütig", "note": "-ich"}, {"de": "zielstrebig", "note": "-ich"}, {"de": "ein zielstrebiger Mensch", "note": "g before a vowel"}, {"de": "die Zuverlässigkeit", "note": "-ich-keit"}],
  "task": "Sagen Sie laut: „Ich bin geduldig, zuverlässig und ehrgeizig.“"},
 real_life=[{"title": "Im Vorstellungsgespräch", "context": "Frage nach Stärken und Schwächen. / Strengths and weaknesses.", "lines": [
   {"speaker": "Personalchefin", "text": "Was würden Sie als Ihre Stärken bezeichnen?"}, {"speaker": "Sie", "text": "Ich bin sehr zuverlässig und kann gut mit Menschen kommunizieren."},
   {"speaker": "Personalchefin", "text": "Und Ihre Schwächen?"}, {"speaker": "Sie", "text": "Manchmal bin ich etwas ungeduldig. Aber ich arbeite daran."},
   {"speaker": "Personalchefin", "text": "Was zeichnet Sie im Team aus?"}, {"speaker": "Sie", "text": "Ich packe gern mit an und bleibe auch unter Stress gelassen."}]},
  {"title": "Neue Mitbewohnerin", "context": "Ein WG-Casting. / A flatshare interview.", "lines": [
   {"speaker": "Jonas", "text": "Erzähl mal, was bist du für ein Mensch?"}, {"speaker": "Selin", "text": "Ich bin ziemlich offen und lebensfroh. Ich lache gern."},
   {"speaker": "Jonas", "text": "Und was magst du gar nicht?"}, {"speaker": "Selin", "text": "Unehrlichkeit. Und wenn jemand nie aufräumt."},
   {"speaker": "Jonas", "text": "Dann verstehen wir uns bestimmt gut!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Adjektiv und Nomen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match adjective and noun.", "pairs": [["ehrlich", "die Ehrlichkeit"], ["zuverlässig", "die Zuverlässigkeit"], ["genau", "die Genauigkeit"], ["zielstrebig", "die Zielstrebigkeit"], ["geduldig", "die Geduld"], ["gelassen", "die Gelassenheit"], ["offen", "die Offenheit"], ["ehrgeizig", "der Ehrgeiz"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer sagt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Woher ist die Familie nach Berlin geflogen?", "options": ["aus Saarbrücken", "aus München", "aus Hamburg"], "answer": 0, "explain": "„… von Saarbrücken hierher nach Berlin …“", "t": t("Saarbrücken")},
   {"q": "Seit wann ist in Berlin eigentlich Sommer?", "options": ["seit April", "seit Juni", "seit März"], "answer": 0, "explain": "„Schon seit April …“", "t": t("seit April")},
   {"q": "Was mag eine Person nicht?", "options": ["heiße Suppe", "kaltes Eis", "Sonne"], "answer": 0, "explain": "„Heiße Suppe.“", "t": t("Heiße Suppe")},
   {"q": "Wer hat dem Eismacher viel Gutes vorgelebt?", "options": ["seine Eltern", "seine Freunde", "seine Lehrer"], "answer": 0, "explain": "„… meine Eltern. Die haben mir viel Gutes vorgelebt.“", "t": t("vorgelebt")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Janoschs letztes Video ist gut angekommen.", "answer": True, "explain": "„… so gut angekommen …“", "t": t("gut angekommen")},
   {"q": "Der Eismacher kann in Berlin gut surfen.", "answer": False, "explain": "„Das geht in Berlin natürlich schlecht …“", "t": t("natürlich schlecht")},
   {"q": "Der Eisladen hat im Winter zu.", "answer": True, "explain": "„Der hat im Winter zu …“", "t": t("im Winter zu")},
   {"q": "Eine Person sagt, sie habe nur richtige Entscheidungen getroffen.", "answer": False, "explain": "„Vielleicht auch falsche Entscheidungen …“", "t": t("falsche Entscheidungen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "ein + Adjektiv", "instruction_de": "Ergänzen Sie die Adjektivendung (Nominativ).", "instruction_en": "Adjective endings after ein.", "items": [
   {"q": "Er ist ein fröhlich___ Mensch.", "answers": ["er"], "explain": "der Mensch → -er."},
   {"q": "Sie ist eine offen___ Person.", "answers": ["e"], "explain": "die Person → -e."},
   {"q": "Das ist ein nett___ Kind.", "answers": ["es"], "explain": "das Kind → -es."},
   {"q": "Ich bin ein herzensgut___ Typ.", "answers": ["er"], "explain": "der Typ → -er."}]},
  {"id": "5", "type": "gap", "skill": "Wortschatz", "title_de": "-heit oder -keit?", "instruction_de": "Bilden Sie das Nomen.", "instruction_en": "Form the noun.", "items": [
   {"q": "ehrlich → die ___", "answers": ["Ehrlichkeit"], "explain": "-lich → -keit."},
   {"q": "gesund → die ___", "answers": ["Gesundheit"], "explain": "-heit."},
   {"q": "pünktlich → die ___", "answers": ["Pünktlichkeit"], "explain": "-lich → -keit."},
   {"q": "frei → die ___", "answers": ["Freiheit"], "explain": "-heit."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "was-Sätze", "instruction_de": "Ergänzen Sie was oder das.", "instruction_en": "was or das.", "items": [
   {"q": "Das ist alles, ___ ich weiß.", "answers": ["was"], "explain": "nach alles → was."},
   {"q": "___ mich glücklich macht, ist meine Familie.", "answers": ["Was"], "explain": "was-Satz als Subjekt."},
   {"q": "Das Kind, ___ dort spielt, ist mein Sohn.", "answers": ["das"], "explain": "Bezug auf ein Nomen → das."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["ausgeglichen.", "Ich", "bin", "sehr"], "answer": "Ich bin sehr ausgeglichen.", "alt": []},
   {"words": ["gut", "Ich verstehe", "mit jedem.", "mich"], "answer": "Ich verstehe mich mit jedem gut.", "alt": ["Ich verstehe mich gut mit jedem."]},
   {"words": ["hat mich", "Berlin", "geprägt.", "sicherlich"], "answer": "Berlin hat mich sicherlich geprägt.", "alt": []},
   {"words": ["was Sie sind?", "Wie wurden Sie", "zu dem,"], "answer": "Wie wurden Sie zu dem, was Sie sind?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Er packt gerne an.“", "options": ["Er arbeitet gern aktiv mit.", "Er packt gern Koffer.", "Er fasst gern Sachen an."], "answer": 0, "explain": "anpacken = mitarbeiten.", "t": t("anpackt")},
   {"q": "„Was zeichnet Sie aus?“", "options": ["Was ist typisch und besonders an Ihnen?", "Was zeichnen Sie gern?", "Was haben Sie gewonnen?"], "answer": 0, "explain": "auszeichnen = charakterisieren.", "t": t("zeichnet dich aus")},
   {"q": "„Selbstironie“", "options": ["über sich selbst lachen können", "sehr ernst sein", "andere kritisieren"], "answer": 0, "explain": "= Humor über sich selbst.", "t": t("Selbstironie")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ich über mich", "instruction_de": "Beantworten Sie die Frage aus dem Video: Was für ein Typ Mensch sind Sie? Schreiben Sie 60–80 Wörter: Charakter, Stärken, was Sie glücklich macht, was Sie nicht mögen und was Sie geprägt hat.", "instruction_en": "Describe yourself.",
   "items": [{"q": "Was für ein Mensch bin ich?"}],
   "model": "Ich bin ein ziemlich ruhiger und ausgeglichener Mensch, aber auch neugierig. Meine Stärken sind Geduld und Zuverlässigkeit: Wenn ich etwas verspreche, mache ich es auch. Glücklich machen mich meine Familie, gute Bücher und lange Spaziergänge am Wochenende. Was ich nicht mag, ist Unehrlichkeit, und ich stehe nicht gern früh auf. Geprägt haben mich vor allem meine Großeltern, die mir viel vorgelebt haben, und ein Jahr in Spanien, in dem ich viel offener geworden bin."}],
 speaking_mission={"goal": "Interview: Stellen Sie einer Partnerin oder einem Partner die Fragen aus dem Video und berichten Sie dann über sie oder ihn. / Interview a partner.",
  "prep": ["Was für ein Mensch?", "Stärken?", "Was macht glücklich?", "Was hat geprägt?"],
  "starters": ["Was bist du für ein Mensch?", "Was zeichnet dich aus?", "Sie/Er ist ein … Mensch.", "Was sie/ihn glücklich macht, ist …", "Geprägt haben sie/ihn …"],
  "checklist": ["I asked all five questions.", "I used adjective endings after ein.", "I used at least two -heit/-keit nouns.", "I reported in the third person."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "ein ___ Mensch (gut)", "a": "guter"}, {"q": "Nomen zu „zuverlässig“?", "a": "die Zuverlässigkeit"}, {"q": "Gegenteil von „Stärke“?", "a": "Schwäche"},
   {"q": "„Was zeichnet dich aus?“ bedeutet …?", "a": "Was ist besonders an dir?"}, {"q": "Wer hat viele Menschen geprägt?", "a": "die Eltern"}, {"q": "Was macht der Eismacher im Winter?", "a": "Er reist und surft."}],
  "can_do": ["I can describe my personality.", "I can talk about strengths.", "I can form -heit/-keit nouns.", "I can use adjective endings after ein."]},
 sprachmemo={"prompts": ["Was für ein Mensch sind Sie?", "Was sind Ihre Stärken?", "Was macht Sie glücklich?", "Wer oder was hat Sie geprägt?"]},
 culture_note={"title": "Stärken und Schwächen im Vorstellungsgespräch", "text": "'Was sind Ihre Stärken und Schwächen?' is one of the most common questions in German job interviews. Employers like concrete examples rather than lists of adjectives: not just 'Ich bin zuverlässig', but a short story that proves it. Typical strengths named in Germany are Zuverlässigkeit, Teamfähigkeit, Belastbarkeit (resilience) and Genauigkeit. For weaknesses, people usually choose something honest but harmless and say how they are working on it – for example 'Ich bin manchmal ungeduldig, aber ich habe gelernt, Aufgaben besser zu planen.'"})
