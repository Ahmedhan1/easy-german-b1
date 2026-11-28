"""ep064 – What do Germans like about England? | Easy German 24"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(64, "ULqUqU1XubU", "What do Germans like about England? | Easy German 24", 170)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hallo! Was magst du an England?"), (P(1), "Ich habe sehr gute Freunde da. Ich habe ein Jahr in England gelebt.", unc("ASR: 'ich auf deutschworten Deutsch'")),
 (P(2), "Ich mag das Essen: Fish and Chips."), (I, "Das ist eine gute Antwort. Überrascht jetzt auch nicht."),
 (P(3), "An England? Das ist schwer. Den britischen Akzent.", unc("Answer partly unclear")), (I, "Danke!"), (P(3), "Das kann ich gut nachmachen."),
 (P(4), "Natürlich das Bier, ne?"), (I, "Ja? Was für Bier haben Sie probiert?"), (P(4), "Ganz normales Ale. Ich kenne aber auch keine Marke, tut mir leid."),
 (P(5), "Was ich an England mag: vor allem den Weg dahin, übers Meer, die Klippen zu sehen."),
 (P(6), "Ich weiß nicht so viel von England. London fällt mir ein.", unc("ASR: 'londonfällt mir gut'")),
 (P(7), "Die Leute und das Bier."), (P(8), "Die Sprache, die Leute, die Pubs. Vor allem den Fußball."), (I, "Den Fußball."), (P(9), "Die Tradition, das Königshaus. Da fällt mir nichts ein.", unc("ASR: 'da FT mir n ein'")),
 (I, "Was magst du nicht an England? Das kannst du ehrlich sagen."), (P(10), "Ich habe gehört, die Leute da sind eher unhöflich."), (I, "Unhöflich?"), (P(10), "Ein Schotte hat das erzählt.", unc("ASR: 'Schotte erzählt deswegen'")),
 (P(11), "Was mag ich an England nicht? Den Regen. Das Wetter, den Regen. Grau ist es oft da."),
 (P(12), "Ich fand das sehr teuer in England. Also alles: das Essen, das alles war sehr teuer."),
 (I, "Hat die englische Kultur Sie beeinflusst?"), (P(13), "Eigentlich nicht. Beeinflusst hat sie mich eigentlich nicht. Aber ich bin mir bewusst, dass es sie gibt.", unc("ASR: 'aber sie ist eben bewusst sie ist bewusst dass es sie gibt'")),
 (P(14), "Ich habe nette Freunde da kennengelernt, und ja, das hat mich auch ein bisschen beeinflusst. Kann ich schon so sagen."), (I, "Groß beeinflusst?"), (P(14), "Ich sag mal: teilweise. Noch von der Musik her."), (I, "Also was für Musik?"),
 (P(15), "Jede Kultur beeinflusst Menschen, sage ich mal, ne?"), (I, "Ja, das stimmt."),
 (I, "Was magst du an England?"), (P(16), "Nichts Besonderes, leider."), (I, "Okay. Dann vielen Dank! Du sprichst sehr gut Deutsch."), (P(16), "Vielen Dank!"),
]
for a in [(0, "(whole video)", "(edited)", "Very short early episode; low-quality auto captions with many short answers. Unclear passages flagged or omitted; nothing invented.", "medium"),
          (0, "helloone sunin parad City", "(omitted)", "English intro, not intelligible", "high"),
          (35, "uh ist schwer", "Das ist schwer", "ASR", "medium"), (43, "al", "Ale", "ASR", "medium"), (52, "ach du scheiße", "(omitted)", "Swear word without context omitted", "medium"),
          (60, "Paps", "Pubs", "ASR", "high"), (125, "indck MF und S alles ja m gute W ne", "(omitted)", "Unintelligible band names", "low"),
          (142, "musst du aufnehmen er sagt dass ich gut Deutsch sprechen kann okay er spricht sehr gut deutsch", "(omitted)", "Side remark omitted", "medium")]:
    c.log(*a)
V = c.vocab
V("mögen an", "Verb + Dat.", "to like about", "Was magst du an England?", "Was magst du an deinem Job?", group="Meinung", forms="mag – hat gemocht")
V("überraschen", "Verb", "to surprise", "Überrascht jetzt auch nicht.", "Das Ergebnis hat mich überrascht.", group="Meinung", forms="überrascht – hat überrascht", note="die Überraschung")
V("Akzent", "Nomen", "accent", "Den britischen Akzent.", "Sie spricht mit einem leichten Akzent.", article="der", plural="die Akzente", group="Sprache")
V("nachmachen", "Verb, trennbar", "to imitate, to copy", "Das kann ich gut nachmachen.", "Er kann Tierstimmen nachmachen.", group="Sprache", forms="macht nach – hat nachgemacht")
V("probieren", "Verb", "to try, to taste", "Was für Bier haben Sie probiert?", "Probier mal den Kuchen!", group="Essen", forms="probiert – hat probiert")
V("Marke", "Nomen", "brand", "Ich kenne aber auch keine Marke", "Welche Marke ist dein Handy?", article="die", plural="die Marken", group="Einkaufen")
V("Klippe", "Nomen", "cliff", "übers Meer, die Klippen zu sehen", "Die weißen Klippen von Dover sind berühmt.", article="die", plural="die Klippen", group="Natur")
V("einfallen", "Verb, trennbar + Dat.", "to come to mind", "London fällt mir ein.", "Mir fällt nichts ein.", group="Denken", forms="fällt ein – ist eingefallen", note="Recycled from chapter 62")
V("Kneipe", "Nomen", "pub, bar", "Die Sprache, die Leute, die Pubs.", "Wir treffen uns in der Kneipe an der Ecke.", article="die", plural="die Kneipen", group="Freizeit", note="Im Video: der Pub (englisch)")
V("Tradition", "Nomen", "tradition", "Die Tradition, das Königshaus.", "Weihnachten hat bei uns eine lange Tradition.", article="die", plural="die Traditionen", group="Kultur", note="traditionell")
V("Königshaus", "Nomen", "royal family", "Die Tradition, das Königshaus.", "Das britische Königshaus ist sehr bekannt.", article="das", plural="die Königshäuser", group="Kultur", note="der König, die Königin")
V("ehrlich", "Adj.", "honest", "Das kannst du ehrlich sagen.", "Sag mir ehrlich deine Meinung!", group="Meinung", note="die Ehrlichkeit")
V("unhöflich", "Adj.", "impolite, rude", "die Leute da sind eher unhöflich", "Es ist unhöflich, nicht zu grüßen.", group="Eigenschaften", note="Gegenteil: höflich")
V("Schotte", "Nomen", "Scot, Scotsman", "Ein Schotte hat das erzählt.", "Mein Kollege ist Schotte.", article="der", plural="die Schotten", group="Länder", note="die Schottin; Schottland; n-Deklination")
V("grau", "Adj.", "grey", "Grau ist es oft da.", "Der Himmel ist heute ganz grau.", group="Wetter")
V("teuer", "Adj.", "expensive", "Ich fand das sehr teuer in England.", "London ist eine teure Stadt.", group="Einkaufen", note="Gegenteil: billig, günstig")
V("beeinflussen", "Verb", "to influence", "Hat die englische Kultur Sie beeinflusst?", "Die Musik hat mich stark beeinflusst.", group="Kultur", forms="beeinflusst – hat beeinflusst", note="der Einfluss")
V("sich bewusst sein", "Ausdruck + Gen.", "to be aware", "Aber ich bin mir bewusst, dass es sie gibt.", "Ich bin mir des Problems bewusst.", level="expression", group="Denken")
V("kennenlernen", "Verb, trennbar", "to get to know", "Ich habe nette Freunde da kennengelernt", "Wo habt ihr euch kennengelernt?", group="Beziehungen", forms="lernt kennen – hat kennengelernt")
V("teilweise", "Adv.", "partly, in part", "Ich sag mal: teilweise.", "Das stimmt nur teilweise.", group="Meinung")
V("von … her", "Ausdruck", "in terms of", "Noch von der Musik her.", "Vom Preis her ist das okay.", level="expression", group="Meinung")
V("Kultur", "Nomen", "culture", "Jede Kultur beeinflusst Menschen", "Ich interessiere mich für die englische Kultur.", article="die", plural="die Kulturen", group="Kultur")
V("Besonderes", "Nomen (Adj.)", "anything special", "Nichts Besonderes, leider.", "Gibt es heute etwas Besonderes?", article="das", plural="(kein Plural)", group="Meinung", note="nichts / etwas Besonderes")
V("das stimmt", "Ausdruck", "that's true", "Ja, das stimmt.", "Das stimmt, du hast recht.", level="expression", group="Meinung")
V("Fußball", "Nomen", "football, soccer", "Vor allem den Fußball.", "Am Samstag schauen wir Fußball.", article="der", plural="(kein Plural)", group="Freizeit")
c.grammar_lib("adj_nomen", ["Nichts Besonderes, leider.", "Den britischen Akzent.", "Ganz normales Ale."],
 new=["Hast du etwas Neues gehört?", "Ich wünsche dir alles Gute.", "Es gibt nichts Interessantes im Fernsehen."],
 note="After etwas, nichts, viel, wenig, alles, an adjective becomes a noun (capital letter): etwas Besonderes, nichts Neues; after alles with -e: alles Gute.",
 title_en="nichts Besonderes, etwas Neues")
c.grammar_new("moegen_an", "Was magst du an …? – mögen, gefallen, finden", "Talking about likes: mögen an, gefallen, finden",
 "To say what you like about a place or person, use mögen an + Dativ: Was magst du an England? – Ich mag das Essen. Alternatives: gefallen + Dativ (Mir gefällt die Sprache. Die Pubs gefallen mir.) and finden + Adjektiv (Ich fand das sehr teuer.). For things you don't like: Was magst du nicht an …? Mich stört der Regen.",
 {"head": ["Verb", "Struktur", "Beispiel"], "rows": [["mögen an", "Ich mag (Akk.) an (Dat.)", "Ich mag den Humor an England."], ["gefallen", "(Dat.) gefällt (Nom.)", "Mir gefällt der Akzent."], ["finden", "Ich finde (Akk.) + Adj.", "Ich fand das Essen teuer."], ["stören", "(Akk.) stört (Nom.)", "Mich stört das Wetter."]]},
 ["Was magst du an England?", "Ich fand das sehr teuer in England.", "Was magst du nicht an England?"],
 ["Was gefällt dir an Berlin?", "Mich stört der Lärm.", "Ich mag an ihr, dass sie so ehrlich ist."],
 "With gefallen and stören, the thing you like is the subject: Die Pubs gefallen mir (plural verb!).",
 [{"q": "Was magst du ___ England?", "a": "an"}, {"q": "Die Pubs gefallen ___. (ich)", "a": "mir"}, {"q": "___ stört der Regen. (ich)", "a": "Mich"}])
c.grammar_lib("perfekt_praeteritum", ["Ich habe ein Jahr in England gelebt.", "Ich habe nette Freunde da kennengelernt", "Hat die englische Kultur Sie beeinflusst?"],
 new=["Ich habe zwei Jahre in Leeds gewohnt.", "Wir haben dort viele Leute kennengelernt.", "Das Essen war teuer."],
 note="Perfekt is used for experiences in conversation; with sein and haben the Präteritum is more common: Das Essen war teuer. Ich hatte Glück.",
 title_en="Review: talking about experiences")
t = c.t
c.write(
 title_de="Was magst du an England?", title_en="What Germans like about England",
 hook="Fish and chips, the British accent, ale, the white cliffs, pubs, football and the royal family – but also rain, grey skies and high prices. A short early episode about how Germans see their neighbours across the sea.",
 study_time_min=110,
 outcomes=[{"de": "Ich kann sagen, was ich an einem Land mag und nicht mag.", "en": "I can say what I like and dislike about a country."},
  {"de": "Ich kann mögen an, gefallen und stören verwenden.", "en": "I can use mögen an, gefallen and stören."},
  {"de": "Ich kann über Einflüsse anderer Kulturen sprechen.", "en": "I can talk about cultural influences."},
  {"de": "Ich kann von Erfahrungen im Ausland erzählen.", "en": "I can talk about experiences abroad."}],
 toc={"kommunikation": ["Vorlieben nennen", "Kritik höflich äußern", "über Kultur sprechen"], "wortschatz": ["Land und Leute", "Kultur", "Meinung"], "grammatik": ["nichts Besonderes, etwas Neues", "mögen an, gefallen, stören", "Erfahrungen im Perfekt"], "aussprache": ["Englische Wörter im Deutschen"], "landeskunde": "Deutschland und Großbritannien", "film": "What do Germans like about England?"},
 meet_episode={"intro": "A very short early street survey: people in Germany say what they like – and don't like – about England.",
  "speakers": [], "format": "Street interviews; very short answers.",
  "before_watch": ["What do you know about England?", "What do you like about another country?", "Has another culture influenced you?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which food is mentioned?", "options": ["Fish and chips", "Pizza", "Sushi"], "answer": 0},
   {"q": "What do people dislike most?", "options": ["The rain and the prices", "The music", "The beer"], "answer": 0},
   {"q": "How long is the video?", "options": ["Under 3 minutes", "About 10 minutes", "Half an hour"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "How long did Person 1 live in England?", "options": ["One year", "Five years", "Six months"], "answer": 0, "t": t("ein Jahr in England")},
   {"q": "What does Person 5 like most?", "options": ["The way there across the sea and the cliffs", "London", "The food"], "answer": 0, "t": t("die Klippen")},
   {"q": "Who said that the English are impolite?", "options": ["A Scot", "A teacher", "A friend from London"], "answer": 0, "t": t("Schotte")},
   {"q": "How did England influence Person 14?", "options": ["Partly, through friends and music", "Not at all", "Very strongly, through work"], "answer": 0, "t": t("teilweise")}]}},
 vocab_map={"title": "England", "groups": [
   {"label": "Land und Leute", "items": ["der Akzent", "die Klippe", "die Kneipe", "der Fußball", "der Schotte", "grau", "teuer"]},
   {"label": "Kultur", "items": ["die Tradition", "das Königshaus", "die Kultur", "beeinflussen", "die Marke", "probieren"]},
   {"label": "Meinung", "items": ["mögen an", "überraschen", "ehrlich", "unhöflich", "teilweise", "von … her", "das stimmt", "nichts Besonderes"]},
   {"label": "Denken", "items": ["einfallen", "sich bewusst sein", "kennenlernen", "nachmachen"]}]},
 pronunciation={"focus": "Englische Wörter im Deutschen", "explanation": "Germans often use English words – Pub, Fish and Chips, Ale, Fan, cool – usually pronounced close to English but with a German accent. They become German nouns with an article: der Pub (die Pubs), das Ale, der Fan. Note: the German word for pub is die Kneipe.",
  "items": [{"de": "der Pub", "note": "[pap] – Plural: die Pubs"}, {"de": "der Akzent", "note": "ak-ZENT"}, {"de": "die Tradition", "note": "tra-di-TSION"}, {"de": "unhöflich", "note": "UN-höf-lich"}],
  "task": "Sagen Sie: „Mir gefallen die Pubs, der Akzent und die Tradition – aber nicht der Regen.“"},
 real_life=[{"title": "Nach dem Auslandsjahr", "context": "Zwei Freunde. / Two friends.", "lines": [
   {"speaker": "Ben", "text": "Wie war dein Jahr in Manchester?"}, {"speaker": "Clara", "text": "Super! Ich habe viele nette Leute kennengelernt."},
   {"speaker": "Ben", "text": "Was hat dir am besten gefallen?"}, {"speaker": "Clara", "text": "Die Pubs und der Humor. Nur das Wetter hat mich gestört – grau, grau, grau!"},
   {"speaker": "Ben", "text": "Und das Essen?"}, {"speaker": "Clara", "text": "Nichts Besonderes. Aber Fish and Chips am Meer – das war toll."}]},
  {"title": "Im Englischkurs", "context": "Eine Lehrerin fragt. / A teacher asks.", "lines": [
   {"speaker": "Lehrerin", "text": "Hat die englische Kultur Sie beeinflusst?"}, {"speaker": "Herr Yilmaz", "text": "Teilweise. Von der Musik her auf jeden Fall."},
   {"speaker": "Lehrerin", "text": "Können Sie den britischen Akzent nachmachen?"}, {"speaker": "Herr Yilmaz", "text": "Ehrlich gesagt: nicht besonders gut!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Akzent", "accent"], ["die Klippe", "cliff"], ["das Königshaus", "royal family"], ["unhöflich", "rude"], ["beeinflussen", "to influence"], ["die Marke", "brand"], ["teilweise", "partly"], ["nachmachen", "to imitate"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was mögen sie?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was für Bier hat Person 4 probiert?", "options": ["ganz normales Ale", "Pils", "Weißbier"], "answer": 0, "explain": "„Ganz normales Ale.“", "t": t("normales Ale")},
   {"q": "Was nennt Person 8 vor allem?", "options": ["den Fußball", "das Essen", "das Wetter"], "answer": 0, "explain": "„Vor allem den Fußball.“", "t": t("Vor allem den Fußball")},
   {"q": "Was mag Person 11 nicht?", "options": ["den Regen", "die Leute", "die Sprache"], "answer": 0, "explain": "„Den Regen.“", "t": t("Den Regen")},
   {"q": "Was fand Person 12?", "options": ["Alles war sehr teuer.", "Alles war billig.", "Das Essen war schlecht."], "answer": 0, "explain": "„… sehr teuer …“", "t": t("sehr teuer")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 4 kennt viele englische Biermarken.", "answer": False, "explain": "„Ich kenne aber auch keine Marke …“", "t": t("keine Marke")},
   {"q": "Person 6 weiß nicht viel über England.", "answer": True, "explain": "„Ich weiß nicht so viel von England.“", "t": t("nicht so viel von England")},
   {"q": "Person 13 sagt, die englische Kultur hat sie stark beeinflusst.", "answer": False, "explain": "„Beeinflusst hat sie mich eigentlich nicht.“", "t": t("eigentlich nicht")},
   {"q": "Person 15 meint, jede Kultur beeinflusst Menschen.", "answer": True, "explain": "„Jede Kultur beeinflusst Menschen …“", "t": t("Jede Kultur")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "nichts Besonderes", "instruction_de": "Ergänzen Sie das Adjektiv als Nomen.", "instruction_en": "Fill in the adjective as a noun.", "items": [
   {"q": "Nichts ___, leider. (besonders)", "answers": ["Besonderes"], "explain": "nichts + Adj. -es, groß."},
   {"q": "Hast du etwas ___ gehört? (neu)", "answers": ["Neues"], "explain": "etwas Neues."},
   {"q": "Ich wünsche dir alles ___. (gut)", "answers": ["Gute"], "explain": "alles + -e."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "mögen an, gefallen, stören", "instruction_de": "Ergänzen Sie an, mir, gefallen oder mich.", "instruction_en": "Fill in.", "items": [
   {"q": "Was magst du ___ England?", "answers": ["an"], "explain": "mögen an + Dativ."},
   {"q": "Die Pubs ___ mir sehr. (Plural)", "answers": ["gefallen"], "explain": "Plural: gefallen."},
   {"q": "Der Akzent gefällt ___. (ich)", "answers": ["mir"], "explain": "gefallen + Dativ."},
   {"q": "Der Regen stört ___. (ich)", "answers": ["mich"], "explain": "stören + Akkusativ."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Erfahrungen", "instruction_de": "Ergänzen Sie das Partizip.", "instruction_en": "Fill in the participle.", "items": [
   {"q": "Ich habe ein Jahr in England ___. (leben)", "answers": ["gelebt"], "explain": "ge-leb-t."},
   {"q": "Ich habe nette Freunde ___. (kennenlernen)", "answers": ["kennengelernt"], "explain": "kennen-ge-lernt."},
   {"q": "Hat die Kultur Sie ___? (beeinflussen)", "answers": ["beeinflusst"], "explain": "be-: kein ge-."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["an England?", "Was", "du", "magst"], "answer": "Was magst du an England?", "alt": []},
   {"words": ["sehr teuer", "Ich", "das", "in England.", "fand"], "answer": "Ich fand das sehr teuer in England.", "alt": []},
   {"words": ["mir", "Der Akzent", "gefällt."], "answer": "Der Akzent gefällt mir.", "alt": ["Mir gefällt der Akzent."]},
   {"words": ["nichts", "Mir", "ein.", "fällt"], "answer": "Mir fällt nichts ein.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Das kann ich gut nachmachen.“", "options": ["Das kann ich gut imitieren.", "Das kann ich später machen.", "Das kann ich reparieren."], "answer": 0, "explain": "nachmachen = imitieren.", "t": t("nachmachen")},
   {"q": "„Überrascht jetzt auch nicht.“", "options": ["Das habe ich erwartet.", "Das ist ein Schock.", "Das verstehe ich nicht."], "answer": 0, "explain": "= keine Überraschung.", "t": t("Überrascht")},
   {"q": "„von der Musik her“", "options": ["was die Musik betrifft", "aus der Musikschule", "ohne Musik"], "answer": 0, "explain": "von … her = in Bezug auf.", "t": t("Musik her")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein Land, das ich kenne", "instruction_de": "Schreiben Sie 80–100 Wörter über ein Land, das Sie besucht haben: Was mögen Sie daran? Was stört Sie? Hat das Land Sie beeinflusst?", "instruction_en": "Write 80–100 words about a country you know.",
   "items": [{"q": "mögen – stören – Einfluss"}],
   "model": "Vor fünf Jahren habe ich ein Semester in Schottland studiert. An Schottland mag ich vor allem die Landschaft: die Berge, die Seen und die Klippen an der Küste. Mir gefallen auch die Pubs, wo man abends Live-Musik hören kann. Die Leute waren immer freundlich und haben viel gelacht. Was mich gestört hat, war das Wetter: Es war oft grau und regnerisch. Auch das Essen fand ich nicht besonders gut. Die schottische Kultur hat mich teilweise beeinflusst – von der Musik her auf jeden Fall. Ich höre heute noch gern Folk."}],
 speaking_mission={"goal": "Interview: Was magst du an …? Fragen Sie einen Partner nach einem Land, das er oder sie kennt. / Ask about a country.",
  "prep": ["Was magst du an …?", "Was stört dich da?", "Hat dich die Kultur beeinflusst?"],
  "starters": ["Was magst du an …?", "Mir gefällt / gefallen …", "Mich stört …", "Von der Musik her …", "Nichts Besonderes."],
  "checklist": ["I used mögen an.", "I used gefallen and stören correctly.", "I used the Perfekt for experiences.", "I asked follow-up questions."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Was magst du ___ England?", "a": "an"}, {"q": "Die Pubs gefallen ___ (ich).", "a": "mir"}, {"q": "Nichts ___ (besonders)", "a": "Besonderes"},
   {"q": "Gegenteil von „höflich“?", "a": "unhöflich"}, {"q": "Deutsches Wort für „Pub“?", "a": "die Kneipe"}, {"q": "Partizip von „beeinflussen“?", "a": "beeinflusst"}],
  "can_do": ["I can say what I like about a country.", "I can use gefallen and stören.", "I can talk about cultural influences.", "I can talk about experiences abroad."]},
 sprachmemo={"prompts": ["Was mögen Sie an England oder an einem anderen Land?", "Was stört Sie an Ihrem eigenen Land?", "Welche Kultur hat Sie beeinflusst?"]},
 culture_note={"title": "Deutschland und Großbritannien", "text": "Germany and the United Kingdom are closely connected: the British royal family has German roots (until 1917 it was called the House of Saxe-Coburg and Gotha), and hundreds of thousands of people travel between the countries every year. English is the most popular foreign language at German schools, and many Germans spend a school exchange, an au-pair year or a semester in Britain. Since Brexit, studying and working there has become more complicated and more expensive, but British music, football and humour remain very popular in Germany."})
