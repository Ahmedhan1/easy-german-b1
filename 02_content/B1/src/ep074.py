"""ep074 – What do you love about Germany? | Easy German 69"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(74, "KEQ77U0KkWM", "What do you love about Germany? | Easy German 69", 288)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo, liebe Zuschauer von Easy German! Wir sind heute im wunderschönen Berlin, bei bestem Wetter. Unser Gast ist mit uns, aus Namibia. Den ganzen weiten Weg gereist, nur um Menschen in Berlin zu fragen, was die Leute hier in Deutschland an Deutschland mögen.", unc("Guest's name unclear in the captions")),
 (I, "Genau, denn wir wollen heute rausfinden: Was finden Leute eigentlich gut an Deutschland? Was lieben sie sogar in Deutschland? Und was lieben sie vielleicht auch gar nicht an Deutschland? Und unser Gast ist da eigentlich der perfekte Ansprechpartner, ne? Ja, wir werden jetzt mal losgehen und gucken, was so an Antworten kommt. Viel Spaß!"),
 (I, "Hallo! Was magst du an Deutschland?"), (P(1), "Oh, wow. Im Dezember ist das aber eine schwierige Frage, bei dem Wetter. Was mag ich an Deutschland? Schnitzel, würde ich sagen."),
 (P(2), "Was ich an Deutschland mag? Ja, eigentlich nur Berlin. Ich bin Berliner.", unc("ASR: 'ich bin Berlin ich bin Berlin'")), (P(3), "Am meisten gefällt mir auf jeden Fall Berlin."), (P(4), "Konzerte. Konzerte und Schwimmbäder."),
 (P(5), "Deutschland ist cool, multikulti. Es gibt sehr viele Kulturen, und es macht Spaß, hier zu leben. Es gibt immer was Neues."), (P(6), "Es gibt Multikulti überall. Also es gibt alle möglichen Nationalitäten und Kulturen. Ja, ist cool.", unc("ASR: 'es gibt mfit überall'")),
 (P(7), "Berlin. Berlin halt. Berlin ist einzigartig, anders kann man es nicht sagen. In Berlin kann man vieles, was man woanders nicht kann."),
 (P(8), "In Deutschland mag ich, dass es weltoffen ist, dass man tun und lassen kann, was man will. Also man ist nicht in irgendwelchen Zwängen gefangen.", unc("ASR: 'in Deutschland mal Welt offen ist … so großartig will also ist man nicht irgendwelche Zwänge gerht'")),
 (P(9), "Deutschland ist sehr ehrlich, und es ist ganz klar. Alles ist ganz klar angesagt. Wenn man irgendwelche Sachen braucht, dann gibt es dafür Papiere, und die muss man besorgen, und wenn man die besorgt, dann bekommt man das."),
 (P(9), "Ich lebe in ganz vielen anderen Ländern, und da ist es nicht so, das ist viel schwieriger. Und das finde ich sehr gut in Deutschland. Das ist ein bisschen trocken und langweilig manchmal, aber es ist auch ein ganz ehrliches Land."),
 (P(10), "Es gibt vieles hier, was es in anderen Ländern nicht gibt. Alleine, dass wir hier gut versichert sind, eine Krankenversicherung haben. Und das sind so Sachen: Man fühlt sich einfach wohl."), (I, "Gut gesagt."),
 (P(11), "Man kann nie richtig fallen, weil es immer einen Staat gibt, der einem hilft. Das ist eine gute Sache. Hier in Deutschland muss keiner hungern. In anderen Ländern gibt es zum Beispiel kein Hartz IV."), (I, "Keine Sozialhilfe, ja, genau. Die soziale Absicherung."),
 (P(12), "Ich war in Neuseeland, und da ist das eben nicht so. Da ist es so: Wenn dir da gekündigt wird, dann bist du raus, dann musst du dir was suchen, und sonst hast du kein Geld.", unc("ASR: 'wenn du da gekündigt wirst dann bist du raus'")),
 (P(13), "Was ich gut an Deutschland finde, ist auf jeden Fall die Bundesliga. Und vielleicht das Sozialsystem an sich, was vielleicht noch verbesserungswürdig ist, aber so grundsätzlich finde ich das schon ganz gut. Und auch vielleicht eine funktionierende Demokratie, die wir haben. Das ist auch noch eine Sache, die ich gut finde."),
 (P(14), "Ich finde die Mentalität der Deutschen gut. Ich finde die Landschaften wunderschön, vor allen Dingen die Hauptstadt. Ich fühle mich hier wohl."),
 (I, "Und gibt es etwas Tolles hier in Deutschland, das es vielleicht in anderen Ländern nicht gibt?"), (P(15), "Ja, wir leben sehr frei, wir haben Demokratie, die Infrastruktur. Dass wir uns halt ziemlich sicher fühlen können hier in Deutschland, und dadurch, durch das Rechtssystem und so was, ein relativ stabiles, konstantes Leben führen können."),
 (I, "Was magst du nicht an Deutschland? Vielleicht gibt es etwas, was man nicht mag?"), (P(16), "Den Schnee. Der Schnee sieht immer sehr komisch aus, muss ich sagen.", unc("Speaker is the guest from Namibia (probably)")),
]
for a in [(0, "(whole video)", "(edited)", "Short Berlin episode in December with a guest from Namibia; auto-generated captions of fair quality.", "medium"),
          (1, "Kender", "Unser Gast", "Name unclear in captions", "low"), (24, "kpender ist da eigentlich der perfekte ansprechfah", "unser Gast ist da eigentlich der perfekte Ansprechpartner", "ASR", "medium"),
          (84, "multiulti", "multikulti", "ASR", "high"), (163, "stat", "Staat", "ASR", "high"), (177, "hz4", "Hartz IV", "ASR", "high"), (209, "fine ich", "finde ich", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("rausfinden", "Verb, trennbar (ugs.)", "to find out", "denn wir wollen heute rausfinden", "Ich muss rausfinden, wann der Zug fährt.", group="Kommunikation", forms="findet raus – hat rausgefunden", note="standard: herausfinden")
V("Ansprechpartner", "Nomen", "contact person", "der perfekte Ansprechpartner", "Wer ist hier mein Ansprechpartner?", article="der", plural="die Ansprechpartner", group="Kommunikation", note="die Ansprechpartnerin")
V("Schwimmbad", "Nomen", "swimming pool", "Konzerte und Schwimmbäder.", "Im Sommer gehe ich ins Schwimmbad.", article="das", plural="die Schwimmbäder", group="Freizeit")
V("einzigartig", "Adj.", "unique", "Berlin ist einzigartig", "Die Landschaft ist einzigartig.", group="Meinung")
V("woanders", "Adv.", "elsewhere", "was man woanders nicht kann", "Lass uns woanders essen.", group="Orte")
V("weltoffen", "Adj.", "open-minded, cosmopolitan", "dass es weltoffen ist", "Die Stadt ist sehr weltoffen.", group="Gesellschaft", note="Recycled from chapter 61")
V("tun und lassen, was man will", "Ausdruck", "to do as one pleases", "dass man tun und lassen kann, was man will", "Im Urlaub kann ich tun und lassen, was ich will.", level="expression", group="Freiheit")
V("Zwang", "Nomen", "constraint, compulsion", "Also man ist nicht in irgendwelchen Zwängen gefangen.", "Ohne Zwang lernt man besser.", article="der", plural="die Zwänge", group="Freiheit")
V("ehrlich", "Adj.", "honest", "Deutschland ist sehr ehrlich", "Sei ehrlich zu mir!", group="Eigenschaften", note="Recycled from chapter 64")
V("besorgen", "Verb", "to get, to obtain", "und die muss man besorgen", "Kannst du Brot besorgen?", group="Behörden", forms="besorgt – hat besorgt")
V("trocken", "Adj.", "dry; (fig.) dull", "Das ist ein bisschen trocken und langweilig manchmal", "Der Vortrag war sehr trocken.", group="Eigenschaften")
V("versichert sein", "Ausdruck", "to be insured", "dass wir hier gut versichert sind", "Bist du gegen Unfälle versichert?", level="expression", group="Staat", note="die Versicherung")
V("Krankenversicherung", "Nomen", "health insurance", "eine Krankenversicherung haben", "In Deutschland braucht jeder eine Krankenversicherung.", article="die", plural="die Krankenversicherungen", group="Staat")
V("Staat", "Nomen", "state", "weil es immer einen Staat gibt, der einem hilft", "Der Staat zahlt Kindergeld.", article="der", plural="die Staaten", group="Staat", note="staatlich")
V("hungern", "Verb", "to go hungry, to starve", "Hier in Deutschland muss keiner hungern.", "Niemand sollte hungern müssen.", group="Staat", forms="hungert – hat gehungert", note="der Hunger")
V("Sozialhilfe", "Nomen", "social welfare (benefit)", "Keine Sozialhilfe, ja, genau.", "Er bekommt Sozialhilfe.", article="die", plural="(kein Plural)", group="Staat", note="heute: das Bürgergeld")
V("soziale Absicherung", "Ausdruck", "social security", "Die soziale Absicherung.", "Die soziale Absicherung ist in Deutschland gut.", level="expression", group="Staat", note="die Absicherung (chapter 61)")
V("kündigen", "Verb", "to dismiss; to quit", "Wenn dir da gekündigt wird", "Ihm wurde gekündigt.", group="Arbeit", forms="kündigt – hat gekündigt", note="jemandem kündigen (+ Dat.)")
V("Bundesliga", "Nomen", "Bundesliga (top German football league)", "ist auf jeden Fall die Bundesliga", "Am Samstag läuft die Bundesliga.", article="die", plural="(kein Plural)", group="Freizeit")
V("Sozialsystem", "Nomen", "social system", "Und vielleicht das Sozialsystem an sich", "Das Sozialsystem muss reformiert werden.", article="das", plural="die Sozialsysteme", group="Staat")
V("verbesserungswürdig", "Adj.", "in need of improvement", "was vielleicht noch verbesserungswürdig ist", "Der Service ist verbesserungswürdig.", level="extra", group="Meinung", note="verbessern + würdig")
V("grundsätzlich", "Adj./Adv.", "basically, in principle", "aber so grundsätzlich finde ich das schon ganz gut", "Grundsätzlich bin ich einverstanden.", group="Meinung")
V("Demokratie", "Nomen", "democracy", "eine funktionierende Demokratie, die wir haben", "Deutschland ist eine Demokratie.", article="die", plural="die Demokratien", group="Staat", note="demokratisch")
V("Hauptstadt", "Nomen", "capital city", "vor allen Dingen die Hauptstadt", "Berlin ist die Hauptstadt von Deutschland.", article="die", plural="die Hauptstädte", group="Orte")
V("sicher", "Adj.", "safe; sure", "Dass wir uns halt ziemlich sicher fühlen können", "Hier fühle ich mich sicher.", group="Staat", note="die Sicherheit")
V("Rechtssystem", "Nomen", "legal system", "durch das Rechtssystem und so was", "Das Rechtssystem schützt die Bürger.", article="das", plural="die Rechtssysteme", group="Staat")
V("stabil", "Adj.", "stable", "ein relativ stabiles, konstantes Leben führen können", "Die Wirtschaft ist stabil.", group="Staat", note="die Stabilität")
V("ein Leben führen", "Ausdruck", "to lead a life", "ein relativ stabiles, konstantes Leben führen können", "Sie führt ein ruhiges Leben.", level="expression", group="Leben")
c.grammar_lib("relativ_tabelle", ["weil es immer einen Staat gibt, der einem hilft", "eine funktionierende Demokratie, die wir haben", "Es gibt vieles hier, was es in anderen Ländern nicht gibt."],
 new=["Ich wünsche mir einen Job, der mir Spaß macht.", "Das ist eine Stadt, die ich liebe.", "Es gibt nichts, was mir hier fehlt."],
 note="Relative pronouns agree with the noun (der Staat → der, die Demokratie → die). After vieles, nichts, alles, etwas: was.",
 title_en="Review: relative clauses – ein Staat, der einem hilft")
c.grammar_new("passiv_dativ", "Passiv mit Dativ: Ihm wird gekündigt.", "Passive with dative verbs: Ihm wird gekündigt",
 "Some verbs take a dative object: kündigen (jemandem), helfen, danken, gratulieren. In the passive, the dative stays dative – there is no subject, and the verb is always singular: Man kündigt mir. → Mir wird gekündigt. Man hilft den Leuten. → Den Leuten wird geholfen. Compare with the accusative: Man entlässt ihn. → Er wird entlassen.",
 {"head": ["Aktiv", "Passiv", "Hinweis"], "rows": [["Die Firma kündigt mir.", "Mir wird gekündigt.", "Dativ bleibt"], ["Der Staat hilft den Menschen.", "Den Menschen wird geholfen.", "Verb: Singular"], ["Die Firma entlässt ihn.", "Er wird entlassen.", "Akkusativ → Subjekt"]]},
 ["Wenn dir da gekündigt wird", "weil es immer einen Staat gibt, der einem hilft", "Hier in Deutschland muss keiner hungern."],
 ["Mir wurde nach zwei Jahren gekündigt.", "Hier wird jedem geholfen.", "Ihr wurde zum Geburtstag gratuliert."],
 "With dative verbs there is no 'ich werde gekündigt' – correct is 'mir wird gekündigt'. (Colloquially, 'ich wurde gekündigt' is common but non-standard.)",
 [{"q": "Man hilft uns. → Uns ___ geholfen.", "a": "wird"}, {"q": "Man kündigt ihm. → ___ wird gekündigt.", "a": "Ihm"}, {"q": "Man dankt den Helfern. → Den Helfern wird ___.", "a": "gedankt"}])
c.grammar_lib("adj_unbest_artikel", ["eine funktionierende Demokratie", "ein relativ stabiles, konstantes Leben", "ein ganz ehrliches Land"],
 new=["Deutschland hat ein gutes Sozialsystem.", "Berlin ist eine einzigartige Stadt.", "Ich wünsche mir ein ruhiges Leben."],
 note="After ein/eine: ein stabiles Leben (neuter, -es), eine funktionierende Demokratie (feminine, -e), ein ehrlicher Mensch (masculine, -er).",
 title_en="Review: ein stabiles Leben, eine funktionierende Demokratie")
t = c.t
c.write(
 title_de="Was liebst du an Deutschland?", title_en="What do you love about Germany?",
 hook="Schnitzel, concerts and swimming pools, Berlin's uniqueness – and, again and again, things many people take for granted: health insurance, social security, a working democracy and the feeling that 'you can never fall too far'. A guest from Namibia finds only one thing strange: the snow.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann sagen, was ich an einem Land schätze.", "en": "I can say what I appreciate about a country."},
  {"de": "Ich kann über den Sozialstaat sprechen.", "en": "I can talk about the welfare state."},
  {"de": "Ich kann das Passiv mit Dativverben bilden.", "en": "I can form the passive with dative verbs."},
  {"de": "Ich kann Relativsätze für Beschreibungen nutzen.", "en": "I can use relative clauses to describe."}],
 toc={"kommunikation": ["Vorzüge eines Landes nennen", "Länder vergleichen", "Kritik vorsichtig äußern"], "wortschatz": ["Staat und Gesellschaft", "Freizeit", "Meinung"], "grammatik": ["ein Staat, der einem hilft", "Mir wird gekündigt.", "ein stabiles Leben"], "aussprache": ["Komposita betonen"], "landeskunde": "Der Sozialstaat in Deutschland", "film": "What do you love about Germany?"},
 meet_episode={"intro": "On a sunny December day in Berlin, Easy German and a guest from Namibia ask people what they love about Germany – and what they don't.",
  "speakers": [], "format": "Street interviews.",
  "before_watch": ["What do you like about Germany?", "What does your country do better?", "Is health insurance normal in your country?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where does the guest come from?", "options": ["Namibia", "New Zealand", "Brazil"], "answer": 0},
   {"q": "What do many people praise?", "options": ["Social security and freedom", "The weather", "Cheap prices"], "answer": 0},
   {"q": "What is the one thing the guest finds strange?", "options": ["The snow", "The food", "The bureaucracy"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 1 like?", "options": ["Schnitzel", "Beer", "Bread"], "answer": 0, "t": t("Schnitzel")},
   {"q": "What does Person 9 find good, though a bit dry?", "options": ["Clear rules and paperwork", "The weather", "The nightlife"], "answer": 0, "t": t("Papiere")},
   {"q": "What happens in New Zealand if you lose your job, says Person 12?", "options": ["You have no money", "The state pays", "You get a new job"], "answer": 0, "t": t("Neuseeland")},
   {"q": "What does Person 13 like besides the Bundesliga?", "options": ["The social system and democracy", "The cars", "The beer"], "answer": 0, "t": t("Demokratie")},
   {"q": "Why does Person 15 feel safe?", "options": ["Because of the legal system", "Because of the police", "Because of family"], "answer": 0, "t": t("Rechtssystem")}]}},
 vocab_map={"title": "Deutschland", "groups": [
   {"label": "Staat und Gesellschaft", "items": ["der Staat", "die Krankenversicherung", "versichert sein", "die Sozialhilfe", "die soziale Absicherung", "das Sozialsystem", "die Demokratie", "das Rechtssystem", "hungern", "kündigen"]},
   {"label": "Freiheit und Sicherheit", "items": ["weltoffen", "tun und lassen, was man will", "der Zwang", "sicher", "stabil", "ein Leben führen"]},
   {"label": "Meinung", "items": ["einzigartig", "ehrlich", "trocken", "verbesserungswürdig", "grundsätzlich"]},
   {"label": "Alltag", "items": ["rausfinden", "der Ansprechpartner", "das Schwimmbad", "woanders", "besorgen", "die Bundesliga", "die Hauptstadt"]}]},
 pronunciation={"focus": "Komposita betonen", "explanation": "German compound nouns are stressed on the FIRST part: KRANKENversicherung, SOZIALsystem, RECHTSsystem, HAUPTstadt, SCHWIMMbad, BUNDESliga. The article comes from the last part: die Kranken|versicherung (die Versicherung).",
  "items": [{"de": "Krankenversicherung", "note": "KRAN-ken-ver-si-che-rung"}, {"de": "Sozialsystem", "note": "so-ZIAL-sys-tem"}, {"de": "Hauptstadt", "note": "HAUPT-stadt"}, {"de": "Bundesliga", "note": "BUN-des-li-ga"}],
  "task": "Sagen Sie: „In der Hauptstadt gibt es Schwimmbäder, die Bundesliga und eine gute Krankenversicherung.“"},
 real_life=[{"title": "Neu in Deutschland", "context": "Ein Neuankömmling und eine Beraterin. / A newcomer and an adviser.", "lines": [
   {"speaker": "Amir", "text": "Brauche ich in Deutschland wirklich eine Krankenversicherung?"}, {"speaker": "Beraterin", "text": "Ja, jeder muss versichert sein. Dafür werden fast alle Kosten übernommen."},
   {"speaker": "Amir", "text": "Und wenn mir gekündigt wird?"}, {"speaker": "Beraterin", "text": "Dann bekommen Sie Arbeitslosengeld. Man kann hier nicht so tief fallen."},
   {"speaker": "Amir", "text": "Das ist gut zu wissen. Ich muss nur die Papiere besorgen."}]},
  {"title": "Länder vergleichen", "context": "Zwei Studierende. / Two students.", "lines": [
   {"speaker": "Lea", "text": "Was magst du an Deutschland?"}, {"speaker": "Sam", "text": "Dass man tun und lassen kann, was man will. Und alles ist ganz klar geregelt."},
   {"speaker": "Lea", "text": "Ist das nicht ein bisschen trocken?"}, {"speaker": "Sam", "text": "Manchmal schon. Aber grundsätzlich finde ich es gut."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["einzigartig", "unique"], ["die Krankenversicherung", "health insurance"], ["der Staat", "state"], ["hungern", "to go hungry"], ["grundsätzlich", "basically"], ["besorgen", "to obtain"], ["die Demokratie", "democracy"], ["stabil", "stable"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was mögen sie?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was mag Person 4?", "options": ["Konzerte und Schwimmbäder", "Schnitzel", "die Bundesliga"], "answer": 0, "explain": "„Konzerte und Schwimmbäder.“", "t": t("Schwimmbäder")},
   {"q": "Was sagt Person 7 über Berlin?", "options": ["Es ist einzigartig.", "Es ist langweilig.", "Es ist zu teuer."], "answer": 0, "explain": "„Berlin ist einzigartig …“", "t": t("einzigartig")},
   {"q": "Warum fühlt sich Person 10 wohl?", "options": ["weil man gut versichert ist", "wegen des Wetters", "wegen der Arbeit"], "answer": 0, "explain": "„… gut versichert …“", "t": t("versichert")},
   {"q": "Was gefällt Person 14?", "options": ["die Mentalität und die Landschaften", "das Essen", "der Schnee"], "answer": 0, "explain": "„Ich finde die Mentalität der Deutschen gut.“", "t": t("Mentalität")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Das Video wurde im Dezember gedreht.", "answer": True, "explain": "„Im Dezember ist das aber eine schwierige Frage …“", "t": t("Dezember")},
   {"q": "Person 9 lebt nur in Deutschland.", "answer": False, "explain": "„Ich lebe in ganz vielen anderen Ländern …“", "t": t("vielen anderen Ländern")},
   {"q": "Person 13 findet das Sozialsystem perfekt.", "answer": False, "explain": "„… verbesserungswürdig …“", "t": t("verbesserungswürdig")},
   {"q": "Person 11 sagt, in Deutschland muss keiner hungern.", "answer": True, "explain": "„Hier in Deutschland muss keiner hungern.“", "t": t("hungern")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Relativpronomen", "instruction_de": "Ergänzen Sie der, die, das oder was.", "instruction_en": "Fill in.", "items": [
   {"q": "Es gibt einen Staat, ___ einem hilft.", "answers": ["der"], "explain": "der Staat → der."},
   {"q": "eine Demokratie, ___ funktioniert", "answers": ["die"], "explain": "die Demokratie → die."},
   {"q": "Es gibt vieles, ___ es woanders nicht gibt.", "answers": ["was"], "explain": "vieles → was."},
   {"q": "ein Land, ___ ich liebe", "answers": ["das"], "explain": "das Land → das."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Passiv mit Dativ", "instruction_de": "Ergänzen Sie das Passiv.", "instruction_en": "Fill in the passive.", "items": [
   {"q": "Man kündigt dir. → Dir ___ gekündigt.", "answers": ["wird"], "explain": "wird + Partizip II."},
   {"q": "Man hilft den Menschen. → Den Menschen wird ___.", "answers": ["geholfen"], "explain": "helfen → geholfen."},
   {"q": "Man hat mir gekündigt. → ___ wurde gekündigt.", "answers": ["Mir"], "explain": "Dativ bleibt."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Adjektivendungen", "instruction_de": "Ergänzen Sie die Endung.", "instruction_en": "Fill in the ending.", "items": [
   {"q": "eine funktionierend___ Demokratie", "answers": ["e"], "explain": "feminin: -e."},
   {"q": "ein stabil___ Leben", "answers": ["es"], "explain": "neutral: -es."},
   {"q": "ein ehrlich___ Land", "answers": ["es"], "explain": "neutral: -es."},
   {"q": "ein gut___ Staat", "answers": ["er"], "explain": "maskulin: -er."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["muss", "Hier", "hungern.", "keiner"], "answer": "Hier muss keiner hungern.", "alt": []},
   {"words": ["wohl.", "Ich", "hier", "mich", "fühle"], "answer": "Ich fühle mich hier wohl.", "alt": []},
   {"words": ["einzigartig.", "Berlin", "ist"], "answer": "Berlin ist einzigartig.", "alt": []},
   {"words": ["gekündigt.", "Mir", "wurde"], "answer": "Mir wurde gekündigt.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Man kann nie richtig fallen.“", "options": ["Der Staat hilft, wenn es einem schlecht geht.", "Man fällt nie hin.", "Man verliert nie den Job."], "answer": 0, "explain": "= sozial abgesichert.", "t": t("richtig fallen")},
   {"q": "„Das ist noch verbesserungswürdig.“", "options": ["Das kann noch besser werden.", "Das ist perfekt.", "Das ist sehr schlecht."], "answer": 0, "explain": "verbesserungswürdig = nicht optimal.", "t": t("verbesserungswürdig")},
   {"q": "„Ansprechpartner“", "options": ["Person, die man fragen kann", "Partner zum Tanzen", "Kollege"], "answer": 0, "explain": "= Kontaktperson.", "t": t("Ansprechpartner")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Was ich an Deutschland schätze", "instruction_de": "Schreiben Sie 80–100 Wörter: Was mögen Sie an Deutschland (oder an Ihrem Land)? Was ist verbesserungswürdig? Vergleichen Sie mit einem anderen Land.", "instruction_en": "Write 80–100 words about what you appreciate about a country.",
   "items": [{"q": "positiv – verbesserungswürdig – Vergleich"}],
   "model": "Ich lebe seit zwei Jahren in Deutschland. Was ich hier besonders schätze, ist die soziale Absicherung: Jeder ist krankenversichert, und wenn einem gekündigt wird, bekommt man Arbeitslosengeld. In meinem Heimatland ist das nicht so. Außerdem fühle ich mich sicher, und ich kann tun und lassen, was ich will. Die Bürokratie finde ich allerdings verbesserungswürdig: Für alles braucht man Papiere, und manches dauert sehr lange. Das ist manchmal ein bisschen trocken. Grundsätzlich bin ich aber froh, hier zu leben – nur an den grauen Winter muss ich mich noch gewöhnen."}],
 speaking_mission={"goal": "Diskussion: Was macht ein Land lebenswert? Sammeln Sie in der Gruppe fünf Punkte und vergleichen Sie zwei Länder. / Discussion.",
  "prep": ["Was ist dir in einem Land wichtig?", "Was ist in Deutschland gut?", "Was ist in deinem Land besser?"],
  "starters": ["Was ich an … schätze, ist …", "Es gibt einen Staat, der …", "In meinem Land ist das nicht so.", "Grundsätzlich finde ich …", "Das ist noch verbesserungswürdig."],
  "checklist": ["I used relative clauses.", "I compared two countries.", "I named positive and negative points.", "I used adjective endings after ein/eine."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "ein Staat, ___ einem hilft", "a": "der"}, {"q": "Man kündigt mir. → Mir ___ gekündigt.", "a": "wird"}, {"q": "eine funktionierend___ Demokratie", "a": "e"},
   {"q": "Was ist die Bundesliga?", "a": "die höchste deutsche Fußballliga"}, {"q": "Was bedeutet „einzigartig“?", "a": "es gibt es nur einmal"}, {"q": "Artikel von „Krankenversicherung“?", "a": "die"}],
  "can_do": ["I can say what I appreciate about a country.", "I can talk about the welfare state.", "I can form the passive with dative verbs.", "I can use relative clauses."]},
 sprachmemo={"prompts": ["Was mögen Sie an Deutschland?", "Was ist in Ihrem Land besser?", "Wie wichtig ist Ihnen soziale Sicherheit?", "Was fanden Sie in Deutschland am Anfang komisch?"]},
 culture_note={"title": "Der Sozialstaat in Deutschland", "text": "Germany's Basic Law (Grundgesetz) defines the country as a 'social federal state' (sozialer Bundesstaat). Almost everyone must have health insurance; most employees pay into statutory health, pension, unemployment and long-term-care insurance, with employers paying about half. People who lose their job receive unemployment benefit (Arbeitslosengeld), and those without enough income can get basic income support – called Hartz IV from 2005 to 2022, and Bürgergeld since 2023. Many Germans see this system as a big advantage, even if they also find it bureaucratic and 'verbesserungswürdig'."})
