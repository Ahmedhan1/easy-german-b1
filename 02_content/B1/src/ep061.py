"""ep061 – What is typical German? (1) | Easy German 20"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(61, "vkt4gNbE_YE", "What is typical German? (1) | Easy German 20", 403)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Was ist für Sie typisch deutsch?"), (P(1), "Typisch deutsch ist für mich Pünktlichkeit, Zuverlässigkeit. Bestimmte Mahlzeiten fallen mir ein, das ist ja noch typisch deutsch. Manchmal leider etwas Sturheit."),
 (P(2), "Socken in den Sandalen, Bier, Fleiß, Zuverlässigkeit, Sauberkeit, Bürokratie."),
 (P(3), "Ja, das haben wir auch schon herausgefunden: Es ist ja alles überbürokratisiert, kann man ja fast schon sagen. Es gibt ja nichts, wofür es keine Gesetze oder Vorschriften gibt. Also alles ist reglementiert. Aber das hat Vorteile, aber auch Nachteile.", unc("Speaker restarts the sentence; smoothed")),
 (P(4), "Und Currywurst."), (P(5), "Oh nein. Was ist für mich typisch deutsch? Das Spießerhafte finde ich typisch deutsch."),
 (P(6), "Es gibt ganz typisch deutsches Essen: Brezel, Pommes und Bratwurst. Luxus, Unpünktlichkeit.", unc("ASR: 'Breetzel … Unpüglichkeit'")),
 (I, "Und sonst noch irgendwas, was für die Nation steht?"), (P(7), "Ja, ich würde sagen: kalt. Nicht so diese Gastfreundschaft, die die Ausländer haben."), (I, "Haben Sie das zur WM auch so gesehen?"),
 (P(7), "Wo waren wir zur WM? In Italien. Nee, da war Deutschland schon noch der Gastfreund, das muss ich sagen.", unc("ASR: 'Wo waren wir zu wel? In Italien. Ich meine wir.'")),
 (P(8), "Überzogenheit. Etwas bis zum Extrem sozusagen durchzusetzen, manchmal auch gegen alle Vernunft. Also die mittlere, vernünftige Lösung muss manchmal leiden."),
 (I, "Also sollten die Deutschen vernünftiger sein?"), (P(8), "Ja. Ruhiger, gelassener und nicht so verstiegen."), (I, "Haben Sie ein aktuelles Beispiel?"), (P(8), "Die Energiewende. Absoluter Unsinn."),
 (P(9), "Typisch deutsch: Man sagt den Deutschen bestimmte Tugenden nach, sprich, dass man pünktlich ist, dass man ehrgeizig ist, so wie beim Fußball, und dass man diszipliniert ist. Das ist auch für mich dann, sag ich mal, typisch deutsch."),
 (P(10), "Typisch deutsch? Gemeinschaft, also unter den Völkern, das ist für mich typisch deutsch."),
 (P(11), "Rechthaberei, Meckertum. Aber ich finde das eigentlich gar nicht. Ich finde, die Leute sind weltoffen, die sind freundlich, und das ist für mich auch typisch deutsch.", unc("ASR: 'aber ich finde das immer alles gar nicht'")),
 (P(12), "Bier."), (I, "Sonst noch was?"), (P(12), "Disziplin, Ordnung, Pünktlichkeit, Stress."), (I, "Siehst du das alles bei dir selbst?"), (P(12), "Ordnung, Disziplin nicht. Nein. Stress schon, und Bier auch."),
 (P(13), "Dass man hier zum Beispiel Hilfe vom Staat kriegt, ist ganz cool.", unc("ASR: 'Hilfe vom Start'")),
 (I, "Und würden Sie sagen, Sie sind stolz, Deutscher zu sein?"), (P(14), "Nee. Nein."), (I, "Können Sie das begründen?"),
 (P(14), "Ja, weil es immer mehr wird. Die kommen aus allen Ländern hierher, und ich habe so ein Gefühl, dass ich nicht mehr deutsch bin oder dass Deutschland gar nicht mehr so ist wie früher.", unc("ASR: 'von allen heren Ländern'")),
 (P(15), "Ich bin froh, in Deutschland zu leben. Stolz, weiß ich nicht, finde ich den falschen Begriff. Aber ich bin ganz froh, in Deutschland zu leben."),
 (P(16), "Nein."), (I, "Wieso nein?"), (P(17), "Doch, wir sind zufrieden, dass wir Deutsche sind. Klar."), (I, "Du sagst nein. Wieso?"), (P(16), "Ja, ist doch cool. Also, wenn man Engländerin wäre oder so …", unc("Answer partly unclear")),
 (I, "Sind Sie stolz, Deutscher zu sein?"), (P(18), "Kann man nicht sagen. Ich bin froh, dass ich es bin, wegen der Vorteile, die man dadurch hat: die wirtschaftliche Absicherung, die Ordnung, die Zuverlässigkeit, immer noch, der Behörden. Aber stolz würde ich das nicht nennen."),
 (I, "Weißt du, wieso?"), (P(19), "Weil man hier aufgewachsen ist, weil das unsere Heimat ist und weil man hier die meisten Freunde hat.", unc("ASR: 'an all meisten Freunde'")),
 (P(20), "Nein, stolz wäre der falsche Ausdruck."), (I, "Wie würden Sie es formulieren?"), (P(20), "Ich bin ganz gerne Deutsche, aber stolz drauf bin ich nicht."),
 (P(21), "Das ist heutzutage natürlich immer schwierig mit unserer Vergangenheit. Aber mittlerweile, denke ich schon, ist auch dieses Deutschgefühl wieder ein bisschen zurückgekehrt, und natürlich bin ich auch stolz, Deutscher zu sein. Auf jeden Fall."), (I, "Und wieso?"),
 (P(21), "Ja, weil Deutschland halt ein schönes Land ist und wir auch stolz auf unser Land sein können."),
 (I, "Sind Sie froh, hier in Deutschland zu leben?"), (P(22), "Ja."), (I, "Sind Sie stolz?"), (P(22), "Da kenne ich die Sprache, da kenne ich die Leute, ich bin wie die. Ja, klar.", unc("Question and answer overlap")),
 (I, "Würden Sie auch sagen, dass Sie stolz sind, Deutsch zu sein?"), (P(23), "Was heißt Stolz? Das ist nicht meine eigene Leistung. Ich bin auf eigene Leistungen stolz, aber das haben meine Eltern vollbracht, nicht ich."),
 (I, "Jeder, der hier lebt, ist für dich automatisch deutsch?"), (P(24), "Ja."),
 (P(25), "Wurst ist die Antwort auf alles."),
]
for a in [(0, "(whole video)", "(edited)", "Early street-interview episode; captions are auto-generated but fairly good. Music/applause markers removed.", "high"),
          (106, "For you, what's typical German? Beer sausages. … Germans are sausage and beer.", "(omitted)", "Short exchange in English with a tourist (beer and sausages) – not German content", "high"),
          (263, "And do you think it's good? Germany is a good country. Yeah. Better than England. So, you would want to live here?", "(omitted)", "English exchange omitted", "high"),
          (44, "nichts, was ähm nicht irgendwie, wo es keine Gesetze oder oder Vorschriften für gibt", "nichts, wofür es keine Gesetze oder Vorschriften gibt", "Self-correction smoothed", "medium"),
          (70, "Breetzel … Unpüglichkeit", "Brezel … Unpünktlichkeit", "ASR", "medium"), (224, "Hilfe vom Start", "Hilfe vom Staat", "ASR", "medium"),
          (365, "Polizen oder alle Leute ist du bist aus. Aber ich besser gerne zurück Türkei.", "(omitted)", "Unintelligible non-native answer; not reconstructed", "low")]:
    c.log(*a)
V = c.vocab
V("typisch", "Adj.", "typical", "Was ist für Sie typisch deutsch?", "Das ist typisch für ihn!", group="Meinung")
V("Pünktlichkeit", "Nomen", "punctuality", "Typisch deutsch ist für mich Pünktlichkeit", "Pünktlichkeit ist im Job wichtig.", article="die", plural="(kein Plural)", group="Eigenschaften", note="pünktlich; Gegenteil: die Unpünktlichkeit")
V("Zuverlässigkeit", "Nomen", "reliability", "Pünktlichkeit, Zuverlässigkeit", "Ich schätze seine Zuverlässigkeit.", article="die", plural="(kein Plural)", group="Eigenschaften", note="zuverlässig")
V("Sturheit", "Nomen", "stubbornness", "Manchmal leider etwas Sturheit.", "Seine Sturheit nervt mich.", article="die", plural="(kein Plural)", group="Eigenschaften", note="stur")
V("Fleiß", "Nomen", "diligence, hard work", "Bier, Fleiß, Zuverlässigkeit", "Ohne Fleiß kein Preis.", article="der", plural="(kein Plural)", group="Eigenschaften", note="fleißig")
V("Sauberkeit", "Nomen", "cleanliness", "Sauberkeit, Bürokratie", "In der Küche ist Sauberkeit wichtig.", article="die", plural="(kein Plural)", group="Eigenschaften", note="sauber")
V("Bürokratie", "Nomen", "bureaucracy", "Sauberkeit, Bürokratie.", "Die Bürokratie in Deutschland ist kompliziert.", article="die", plural="(kein Plural)", group="Staat", note="bürokratisch")
V("Vorschrift", "Nomen", "regulation, rule", "wofür es keine Gesetze oder Vorschriften gibt", "Das ist gegen die Vorschriften.", article="die", plural="die Vorschriften", group="Staat")
V("reglementiert", "Adj./Partizip", "regulated", "Also alles ist reglementiert.", "Der Markt ist streng reglementiert.", level="extra", group="Staat")
V("Vorteil", "Nomen", "advantage", "Aber das hat Vorteile, aber auch Nachteile.", "Ein Vorteil der Stadt ist der Nahverkehr.", article="der", plural="die Vorteile", group="Meinung", note="Gegenteil: der Nachteil")
V("spießig", "Adj. (ugs.)", "petty-bourgeois, square", "Das Spießerhafte finde ich typisch deutsch.", "Meine Nachbarn sind ein bisschen spießig.", group="Eigenschaften", note="der Spießer; spießerhaft")
V("Gastfreundschaft", "Nomen", "hospitality", "Nicht so diese Gastfreundschaft, die die Ausländer haben.", "Die Gastfreundschaft in Georgien ist berühmt.", article="die", plural="(kein Plural)", group="Eigenschaften", note="gastfreundlich; der Gastgeber")
V("durchsetzen", "Verb, trennbar", "to push through, to enforce", "Etwas bis zum Extrem sozusagen durchzusetzen", "Sie hat ihre Idee durchgesetzt.", group="Handeln", forms="setzt durch – hat durchgesetzt")
V("Vernunft", "Nomen", "reason, good sense", "manchmal auch gegen alle Vernunft", "Nimm doch Vernunft an!", article="die", plural="(kein Plural)", group="Denken", note="vernünftig")
V("gelassen", "Adj.", "calm, composed", "Ruhiger, gelassener und nicht so verstiegen.", "Sie bleibt immer gelassen.", group="Eigenschaften", note="die Gelassenheit")
V("Energiewende", "Nomen", "energy transition", "Die Energiewende.", "Die Energiewende soll das Klima schützen.", article="die", plural="(kein Plural)", group="Staat")
V("Tugend", "Nomen", "virtue", "Man sagt den Deutschen bestimmte Tugenden nach", "Geduld ist eine Tugend.", article="die", plural="die Tugenden", group="Eigenschaften")
V("nachsagen", "Verb, trennbar + Dat.", "to say of someone (reputation)", "Man sagt den Deutschen bestimmte Tugenden nach", "Man sagt ihm nach, dass er sehr streng ist.", group="Meinung", forms="sagt nach – hat nachgesagt")
V("ehrgeizig", "Adj.", "ambitious", "dass man ehrgeizig ist", "Sie ist sehr ehrgeizig im Beruf.", group="Eigenschaften", note="der Ehrgeiz")
V("diszipliniert", "Adj.", "disciplined", "und dass man diszipliniert ist", "Er trainiert sehr diszipliniert.", group="Eigenschaften", note="die Disziplin")
V("Rechthaberei", "Nomen", "always wanting to be right", "Rechthaberei, Meckertum.", "Seine Rechthaberei ist anstrengend.", article="die", plural="(kein Plural)", level="extra", group="Eigenschaften", note="rechthaberisch")
V("meckern", "Verb (ugs.)", "to moan, to grumble", "Rechthaberei, Meckertum.", "Hör auf zu meckern!", group="Eigenschaften", forms="meckert – hat gemeckert", note="das Meckern; im Video: das Meckertum")
V("weltoffen", "Adj.", "cosmopolitan, open-minded", "Ich finde, die Leute sind weltoffen", "Hamburg ist eine weltoffene Stadt.", group="Eigenschaften")
V("stolz sein auf", "Ausdruck + Akk.", "to be proud of", "und wir auch stolz auf unser Land sein können", "Ich bin stolz auf meine Tochter.", level="expression", group="Gefühle", note="der Stolz")
V("begründen", "Verb", "to give reasons for", "Können Sie das begründen?", "Bitte begründen Sie Ihre Meinung.", group="Meinung", forms="begründet – hat begründet", note="der Grund, die Begründung")
V("Absicherung", "Nomen", "security, protection", "Die wirtschaftliche Absicherung", "Eine Versicherung ist eine gute Absicherung.", article="die", plural="die Absicherungen", group="Staat", note="sich absichern")
V("Heimat", "Nomen", "home, homeland", "weil das unsere Heimat ist", "Berlin ist meine zweite Heimat.", article="die", plural="(selten: die Heimaten)", group="Gefühle")
V("Leistung", "Nomen", "achievement, performance", "Ich bin auf eigene Leistungen stolz", "Das war eine tolle Leistung!", article="die", plural="die Leistungen", group="Handeln", note="leisten")
c.grammar_new("nomen_ung_keit_heit", "Eigenschaften als Nomen: -keit, -heit, -ung, -ei", "Qualities as nouns: -keit, -heit, -ung, -ei",
 "Many nouns for qualities are formed from adjectives and are always feminine: -heit (stur → die Sturheit, gelassen → die Gelassenheit), -keit after -ig, -lich, -bar, -sam (pünktlich → die Pünktlichkeit, zuverlässig → die Zuverlässigkeit, sauber → die Sauberkeit). From verbs, -ung (absichern → die Absicherung, leisten → die Leistung). -ei often sounds critical: die Rechthaberei, die Bürokratie (loan word), die Meckerei.",
 {"head": ["Basis", "Nomen", "Endung"], "rows": [["pünktlich", "die Pünktlichkeit", "-keit"], ["zuverlässig", "die Zuverlässigkeit", "-keit"], ["stur", "die Sturheit", "-heit"], ["gelassen", "die Gelassenheit", "-heit"], ["leisten", "die Leistung", "-ung"], ["recht haben", "die Rechthaberei", "-ei"]]},
 ["Typisch deutsch ist für mich Pünktlichkeit, Zuverlässigkeit.", "Manchmal leider etwas Sturheit.", "Die wirtschaftliche Absicherung"],
 ["Ehrlichkeit ist mir sehr wichtig.", "Ich bewundere ihre Gelassenheit.", "Die Lösung war eine gute Leistung."],
 "Nouns with -heit, -keit, -ung and -ei are always feminine: die. That helps you guess the article.",
 [{"q": "sauber → die ___", "a": "Sauberkeit"}, {"q": "frei → die ___", "a": "Freiheit"}, {"q": "Artikel von „Zuverlässigkeit“?", "a": "die"}])
c.grammar_lib("inf_zu", ["Sind Sie stolz, Deutscher zu sein?", "Ich bin froh, in Deutschland zu leben.", "Etwas bis zum Extrem sozusagen durchzusetzen"],
 new=["Ich bin froh, hier zu wohnen.", "Es ist wichtig, pünktlich zu sein.", "Sie ist stolz, die Prüfung bestanden zu haben."],
 note="Adjective + infinitive with zu: froh / stolz / bereit sein, … zu + infinitive. With separable verbs: durchzusetzen.",
 title_en="Review: froh / stolz sein, … zu")
c.grammar_lib("konj2", ["Also sollten die Deutschen vernünftiger sein?", "Nein, stolz wäre der falsche Ausdruck.", "Wie würden Sie es formulieren?"],
 new=["Ich würde sagen: Die Deutschen sind pünktlich.", "Man sollte nicht alles verallgemeinern.", "Das wäre ein Klischee."],
 note="Konjunktiv II for careful opinions: Ich würde sagen … / Das wäre … / Man sollte … It sounds less direct than the indicative.",
 title_en="Careful opinions: Ich würde sagen, das wäre …")
t = c.t
c.write(
 title_de="Typisch deutsch?", title_en="What is typical German?",
 hook="Punctuality, socks in sandals, bureaucracy and Currywurst – but also hospitality and open-mindedness. In the second part, the question gets harder: are Germans proud to be German? The answers range from a clear yes to 'that is not my own achievement'.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über Klischees und Eigenschaften sprechen.", "en": "I can talk about stereotypes and qualities."},
  {"de": "Ich kann Vor- und Nachteile nennen.", "en": "I can name advantages and disadvantages."},
  {"de": "Ich kann Nomen auf -keit, -heit und -ung bilden.", "en": "I can form nouns with -keit, -heit and -ung."},
  {"de": "Ich kann vorsichtig meine Meinung sagen.", "en": "I can give opinions carefully."},
  {"de": "Ich kann sagen, worauf ich stolz bin.", "en": "I can say what I am proud of."}],
 toc={"kommunikation": ["Klischees nennen", "Meinung begründen", "über Stolz und Heimat sprechen"], "wortschatz": ["Eigenschaften", "Staat und Regeln", "Gefühle"], "grammatik": ["Nomen auf -keit, -heit, -ung, -ei", "froh / stolz sein, … zu", "Ich würde sagen, das wäre …"], "aussprache": ["Die Endungen -ig und -lich"], "landeskunde": "Nationalstolz in Deutschland", "film": "What is typical German? (1)"},
 meet_episode={"intro": "An early Easy German episode: people on the street name what they find typically German – and then talk about whether they are proud to be German.",
  "speakers": [], "format": "Street interviews; many short answers.",
  "before_watch": ["What is typical of your country?", "Which clichés about Germans do you know?", "Can one be proud of one's country?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which quality is mentioned most often?", "options": ["Punctuality", "Humour", "Spontaneity"], "answer": 0},
   {"q": "What is the second question of the video?", "options": ["Are you proud to be German?", "Where do you go on holiday?", "What do you eat for breakfast?"], "answer": 0},
   {"q": "How do most people answer about pride?", "options": ["Rather 'glad' than 'proud'", "Everybody is very proud", "Nobody answers"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 3 say about German rules?", "options": ["Everything is regulated – with advantages and disadvantages", "There are no rules", "Rules are only good"], "answer": 0, "t": t("reglementiert")},
   {"q": "What is Person 8's current example of 'going to extremes'?", "options": ["The energy transition", "Football", "Bureaucracy"], "answer": 0, "t": t("Energiewende")},
   {"q": "Which of the clichés does Person 12 see in himself?", "options": ["Stress and beer", "Order and discipline", "Punctuality"], "answer": 0, "t": t("Stress schon")},
   {"q": "Which advantages does Person 18 name?", "options": ["Economic security, order, reliable authorities", "Good weather", "Cheap food"], "answer": 0, "t": t("wirtschaftliche Absicherung")},
   {"q": "Why is Person 23 not proud?", "options": ["It is not her own achievement", "She does not like Germany", "She is not German"], "answer": 0, "t": t("eigene Leistung")}]}},
 vocab_map={"title": "Typisch deutsch", "groups": [
   {"label": "Eigenschaften", "items": ["die Pünktlichkeit", "die Zuverlässigkeit", "die Sturheit", "der Fleiß", "die Sauberkeit", "spießig", "die Gastfreundschaft", "gelassen", "die Tugend", "ehrgeizig", "diszipliniert", "die Rechthaberei", "meckern", "weltoffen"]},
   {"label": "Staat und Regeln", "items": ["die Bürokratie", "die Vorschrift", "reglementiert", "die Energiewende", "die Absicherung"]},
   {"label": "Meinung", "items": ["typisch", "der Vorteil", "nachsagen", "begründen", "durchsetzen", "die Vernunft"]},
   {"label": "Gefühle", "items": ["stolz sein auf", "die Heimat", "die Leistung"]}]},
 pronunciation={"focus": "Die Endungen -ig und -lich", "explanation": "At the end of a word or before a consonant, -ig is pronounced like 'ich' in standard German: fleißig [ˈflaɪ̯sɪç], ehrgeizig, zuverlässig. Before a vowel it is a normal g: fleißige, zuverlässiger. -lich always has the ich-sound: pünktlich, freundlich. In -keit, the k is clear: Pünktlichkeit [ˈpʏŋktlɪçkaɪ̯t].",
  "items": [{"de": "zuverlässig", "note": "-ig = [ɪç]"}, {"de": "ehrgeizig", "note": "-ig = [ɪç]"}, {"de": "pünktlich", "note": "-lich = [lɪç]"}, {"de": "Zuverlässigkeit", "note": "[ɪçkaɪ̯t]"}],
  "task": "Sagen Sie: „Man sagt, die Deutschen sind pünktlich, fleißig und zuverlässig – aber ist das wirklich so?“"},
 real_life=[{"title": "Im Sprachkurs", "context": "Diskussion über Klischees. / Discussion about clichés.", "lines": [
   {"speaker": "Lehrerin", "text": "Was sagt man den Deutschen nach?"}, {"speaker": "Kenji", "text": "Pünktlichkeit und Zuverlässigkeit. In meiner Firma stimmt das auch."},
   {"speaker": "Sara", "text": "Ich würde sagen, das ist ein Klischee. Meine WG-Mitbewohner kommen immer zu spät!"}, {"speaker": "Lehrerin", "text": "Und was sagt man über Ihr Land?"},
   {"speaker": "Sara", "text": "Dass wir sehr gastfreundlich sind. Das stimmt meistens."}]},
  {"title": "Unter Freunden", "context": "Nach der Fußball-WM. / After the World Cup.", "lines": [
   {"speaker": "Max", "text": "Bist du eigentlich stolz, Deutscher zu sein?"}, {"speaker": "Jonas", "text": "Stolz wäre der falsche Ausdruck. Ich bin froh, hier zu leben."},
   {"speaker": "Max", "text": "Warum nicht stolz?"}, {"speaker": "Jonas", "text": "Weil das nicht meine eigene Leistung ist. Auf meinen Abschluss bin ich stolz."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Eigenschaften", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Pünktlichkeit", "punctuality"], ["die Zuverlässigkeit", "reliability"], ["die Sturheit", "stubbornness"], ["der Fleiß", "diligence"], ["die Gastfreundschaft", "hospitality"], ["ehrgeizig", "ambitious"], ["weltoffen", "open-minded"], ["gelassen", "calm"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Typisch deutsch", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was findet Person 5 typisch deutsch?", "options": ["das Spießerhafte", "die Gastfreundschaft", "das Wetter"], "answer": 0, "explain": "„Das Spießerhafte finde ich typisch deutsch.“", "t": t("Spießerhafte")},
   {"q": "Wie war Deutschland laut Person 7 bei der WM?", "options": ["ein guter Gastgeber", "kalt und unfreundlich", "chaotisch"], "answer": 0, "explain": "„… da war Deutschland schon noch der Gastfreund …“", "t": t("Gastfreund")},
   {"q": "Wie sollten die Deutschen laut Person 8 sein?", "options": ["ruhiger und gelassener", "schneller", "lauter"], "answer": 0, "explain": "„Ruhiger, gelassener …“", "t": t("Ruhiger, gelassener")},
   {"q": "Was findet Person 11 eigentlich typisch deutsch?", "options": ["Die Leute sind weltoffen und freundlich.", "Die Leute meckern immer.", "Die Leute sind kalt."], "answer": 0, "explain": "„… die Leute sind weltoffen …“", "t": t("weltoffen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 2 nennt Socken in Sandalen.", "answer": True, "explain": "„Socken in den Sandalen …“", "t": t("Socken in den Sandalen")},
   {"q": "Person 15 sagt, sie ist sehr stolz.", "answer": False, "explain": "„Stolz … finde ich den falschen Begriff.“", "t": t("falschen Begriff")},
   {"q": "Person 21 findet die Frage wegen der Vergangenheit schwierig.", "answer": True, "explain": "„… immer schwierig mit unserer Vergangenheit …“", "t": t("Vergangenheit")},
   {"q": "Person 20 ist gar nicht gern Deutsche.", "answer": False, "explain": "„Ich bin ganz gerne Deutsche, aber stolz drauf bin ich nicht.“", "t": t("ganz gerne Deutsche")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "-keit oder -heit?", "instruction_de": "Ergänzen Sie -keit oder -heit.", "instruction_en": "Fill in -keit or -heit.", "items": [
   {"q": "pünktlich → die Pünktlich___", "answers": ["keit"], "explain": "-lich → -keit."},
   {"q": "stur → die Stur___", "answers": ["heit"], "explain": "-heit."},
   {"q": "sauber → die Sauber___", "answers": ["keit"], "explain": "-er → -keit."},
   {"q": "gelassen → die Gelassen___", "answers": ["heit"], "explain": "-heit."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "froh / stolz sein, … zu", "instruction_de": "Ergänzen Sie zu oder die Infinitivform mit zu.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich bin froh, in Deutschland ___ leben.", "answers": ["zu"], "explain": "froh sein, … zu + Infinitiv."},
   {"q": "Sind Sie stolz, Deutscher ___ sein?", "answers": ["zu"], "explain": "stolz sein, … zu."},
   {"q": "Es ist schwer, so eine Idee ___. (durchsetzen)", "answers": ["durchzusetzen"], "explain": "trennbar: durch-zu-setzen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Vorsichtig formulieren", "instruction_de": "Ergänzen Sie würde, wäre oder sollte.", "instruction_en": "Fill in.", "items": [
   {"q": "Stolz ___ der falsche Ausdruck.", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Wie ___ Sie es formulieren?", "answers": ["würden"], "explain": "würden + Infinitiv."},
   {"q": "Man ___ nicht so stur sein. (advice)", "answers": ["sollte"], "explain": "sollte = Rat."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["typisch deutsch?", "Was", "für Sie", "ist"], "answer": "Was ist für Sie typisch deutsch?", "alt": []},
   {"words": ["Vorteile,", "Das hat", "aber auch Nachteile."], "answer": "Das hat Vorteile, aber auch Nachteile.", "alt": []},
   {"words": ["auf eigene Leistungen", "Ich", "stolz.", "bin"], "answer": "Ich bin auf eigene Leistungen stolz.", "alt": ["Auf eigene Leistungen bin ich stolz."]},
   {"words": ["bestimmte Tugenden", "Man", "den Deutschen", "nach.", "sagt"], "answer": "Man sagt den Deutschen bestimmte Tugenden nach.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Alles ist reglementiert.“", "options": ["Für alles gibt es Regeln.", "Alles ist kaputt.", "Alles ist teuer."], "answer": 0, "explain": "reglementiert = durch Regeln bestimmt.", "t": t("reglementiert")},
   {"q": "„Rechthaberei“", "options": ["immer recht haben wollen", "Gerechtigkeit", "ein Gesetz"], "answer": 0, "explain": "rechthaberisch sein.", "t": t("Rechthaberei")},
   {"q": "„Können Sie das begründen?“", "options": ["Können Sie sagen, warum?", "Können Sie das wiederholen?", "Können Sie das gründen?"], "answer": 0, "explain": "begründen = Gründe nennen.", "t": t("begründen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Typisch für mein Land", "instruction_de": "Schreiben Sie 80–100 Wörter: Was ist typisch für Ihr Land? Welche Klischees stimmen, welche nicht? Sind Sie stolz auf Ihr Land oder eher froh?", "instruction_en": "Write 80–100 words about what is typical of your country.",
   "items": [{"q": "Klischees – stimmt / stimmt nicht – Stolz oder Freude"}],
   "model": "Man sagt den Brasilianern nach, dass sie immer fröhlich sind und gern tanzen. Das stimmt teilweise: Musik und Feste sind bei uns wirklich wichtig, und die Gastfreundschaft ist groß. Pünktlichkeit ist dagegen nicht so typisch – ein Termin um acht beginnt oft erst um halb neun. Das hat Vorteile, aber auch Nachteile. Nicht alle Klischees stimmen: Nicht jeder spielt Fußball, und viele Menschen arbeiten sehr diszipliniert. Stolz wäre für mich nicht das richtige Wort. Ich würde sagen, ich bin froh, aus einem so vielfältigen Land zu kommen, und auf meine Familie bin ich stolz."}],
 speaking_mission={"goal": "Diskussion: Klischees über Deutschland und Ihr Land – stimmen sie? / Discuss clichés.",
  "prep": ["Was sagt man den Deutschen nach?", "Was sagt man über Ihr Land?", "Worauf sind Sie stolz?"],
  "starters": ["Man sagt den … nach, dass …", "Ich würde sagen, das ist ein Klischee.", "Das hat Vorteile, aber auch Nachteile.", "Stolz wäre der falsche Ausdruck.", "Ich bin froh, … zu …"],
  "checklist": ["I used nouns with -keit / -heit.", "I used Konjunktiv II for careful opinions.", "I gave reasons (weil …).", "I asked others for their opinion."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "pünktlich → die ___", "a": "Pünktlichkeit"}, {"q": "Artikel von „Sturheit“?", "a": "die"}, {"q": "Gegenteil von „Vorteil“?", "a": "Nachteil"},
   {"q": "Ich bin stolz ___ meine Familie.", "a": "auf"}, {"q": "Was ist ein „Spießer“?", "a": "jemand, der sehr konservativ und kleinbürgerlich ist"}, {"q": "Stolz ___ der falsche Ausdruck. (Konj. II)", "a": "wäre"}, {"q": "Was bedeutet „weltoffen“?", "a": "offen für andere Kulturen"}],
  "can_do": ["I can talk about clichés.", "I can form nouns with -keit/-heit/-ung.", "I can express careful opinions.", "I can talk about pride and Heimat."]},
 sprachmemo={"prompts": ["Was ist für Sie typisch deutsch?", "Welches Klischee über Ihr Land stimmt, welches nicht?", "Sind Sie stolz auf Ihr Land? Begründen Sie.", "Worauf sind Sie persönlich stolz?"]},
 culture_note={"title": "Nationalstolz in Deutschland", "text": "Because of the Nazi past, many Germans are careful with the words 'Stolz' and 'Nation'. Instead of 'Ich bin stolz, Deutscher zu sein', many prefer 'Ich bin froh, in Deutschland zu leben' or 'Ich bin gern Deutsche'. Big events like the 2006 football World Cup in Germany changed the mood a little: for the first time in decades, many people waved black-red-gold flags without discomfort. Clichés such as punctuality, order and bureaucracy are still common – but many Germans themselves see them with humour, and big cities such as Berlin, Hamburg or Cologne are known for being open and international."})
