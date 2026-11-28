"""ep059 – What's your dream holiday? | Easy German 336"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(59, "ffQ0THOm6ek", "What's your dream holiday? | Easy German 336", 496)
H, I, P = "Host", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Leute! Heute ist mal wieder ein regnerischer Sonntag hier in Berlin, und wir sind trotzdem motiviert auf die Straße gegangen, um für euch ein Video zu drehen. Und da wir gerade in einer kalten Jahreszeit leben, haben wir gedacht, wir machen uns ein paar warme Gedanken, und haben das Thema ausgewählt: Was ist dein Traumurlaub oder deine Traumreise? Jetzt geht's auch schon los. Viel Spaß beim Video!"),
 (I, "Was wäre Ihre Traumreise?"), (P(1), "Eine Traumreise? Das ist eine sehr gute Frage. Das ist eigentlich immer Italien."), (I, "Warum?"), (P(1), "Weil ich die Malerei liebe, ich liebe die Architektur. Ich liebe die Renaissance sehr, und die ist dort sehr verbreitet.", unc("ASR: 'weil ich die malerei war sind ich liebe die architektur nicht jetzt dann zu'")),
 (P(2), "Ich würde am liebsten einmal um die Welt. Das wäre die Traumreise, vielleicht mit einem Boot, allein oder mit anderen.", unc("ASR: 'dann geht es die traumreise vielleicht mit einem boot allein oder mit anderen seiten'")),
 (P(3), "Später, mit der Familie, will ich sagen: einmal nach Alaska."), (I, "Warum denn nach Alaska?"), (P(3), "Ja, es interessiert mich einfach: diese Einsamkeit, die Natur, die Tiere, einfach alles."),
 (P(4), "Ich glaube, ich würde lieber so schöne Fernwanderwege machen, so von Hütte zu Hütte mit dem Hund. Und ein bisschen Regen, das wäre mir ganz egal."), (I, "Welches Land schwebt dir da so vor Augen?"), (P(4), "So Nordengland, Schottland. Schwer zu sagen, aus dem Stegreif."),
 (P(5), "Ich war viel in Südamerika. Ich glaube, ich würde gern nach Mexiko als Nächstes. Zentralamerika.", unc("Part of this answer unclear")),
 (P(6), "Das wäre auf jeden Fall, Freunde zu besuchen im Ausland, und dann mit denen gemeinsam entspannt irgendwo sitzen, sich Geschichten erzählen. Nicht so ein großes, volles Programm, mehr entspannt. Es muss nicht unbedingt etwas historisch ganz Besonderes sein, einfach irgendwo, was nett ist, und auf jeden Fall wärmeres Wetter.", unc("Start of the answer unclear")),
 (I, "Welches Land könnte das sein, oder welche Region?"), (P(6), "Irgendwas Südeuropäisches oder vielleicht Lateinamerika. Das ist schön warm."),
 (I, "Was wäre da eine Traumreise?"), (P(7), "Einmal durch die USA. Jeden Bundesstaat einmal sehen."),
 (I, "Würdet ihr eure Traumreise lieber alleine machen oder lieber mit anderen?"), (P(7), "Also ich würde sagen: zusammen. Zu dritt. Es ist ja einmalig, mit dem Hund.", unc("Answer partly unclear")),
 (I, "Wann haben Sie das letzte Mal Urlaub gemacht?"), (P(8), "Also seit einem Jahr oder so. Das war im Juli, als wir mit dem Interrail gefahren sind.", unc("ASR: 'also rauf oder seit einem jahr oder so'")),
 (I, "Wann sind Sie das letzte Mal nach Italien gereist?"), (P(1), "Letztlich jedes Jahr, ja."), (I, "Und wo da genau?"), (P(1), "Rom ist mein Schönstes. Ja, aber auch wegen der Sprache. Ich habe die Sprache gelernt.", unc("Answer partly unclear")),
 (I, "Wann hatten Sie das letzte Mal Urlaub?"), (P(9), "Ich hatte jetzt zwischen Weihnachten und Neujahr Urlaub, oder ein paar spannende Tage gemacht."),
 (P(10), "Wir machen gerade Urlaub in Berlin, für drei Tage. Aber den letzten richtigen Urlaub haben wir letztes Jahr im August gemacht, da waren wir in Polen.", unc("ASR: 'immer wusste mai waren in polen'")),
 (P(5), "Also Urlaub: Ich hatte ziemlich Glück. Ein halbes Jahr habe ich in Chile studiert und ein halbes Jahr bin ich gereist. Also ich hatte quasi die komplette Zeit Urlaub.", unc("ASR: 'und einreichen halbes jahr reisen'")),
 (I, "Wann machen Sie das nächste Mal Urlaub?"), (P(5), "Das weiß ich noch nicht. Ich besuche meinen Freund in Madrid, am Mittwoch. Das ist ein bisschen wie Urlaub."),
 (P(1), "Ich werde dieses Jahr wieder nach Italien fahren. Na ja, ich hoffe, im nächsten Monat.", unc("Answer partly unclear")),
 (I, "Steht schon was an für die nächsten Wochen?"), (P(11), "Also in den nächsten Wochen nicht so Urlaub, aber ich gehe zum Kitesurfen mit einem guten Kumpel. Darauf freue ich mich schon."), (I, "Und wohin geht's da?"), (P(11), "Nach Spanien."),
 (I, "Und denken Sie, dass Sie dieses Jahr Ihre Traumreise schon verwirklichen könnten?"), (P(4), "Wir wollen uns dieses Jahr eine andere Traumreise erfüllen. Da fahren wir nach Schottland. Das ist auch ein Traum von uns."),
 (P(6), "Eher nicht, weil ich erst vor einem halben Jahr zurückgezogen bin. Wenn, dann könnte es bisschen Südeuropa sein, vielleicht. Lateinamerika wahrscheinlich eher nicht dieses Jahr mehr.", unc("ASR: 'weil ich erst vor einem halben jahr zurückgezogen wenn das könnte'")),
 (I, "Und denken Sie: Wenn Sie Ihre Traumreise verwirklichen würden, würden Sie alleine fahren oder lieber mit anderen Leuten?"), (P(12), "Schwer zu sagen. Teils, teils. Also ich reise eigentlich auch gerne alleine, aber auch gern mit meiner Freundin. Müssen wir sehen.", unc("Answer partly unclear")),
 (I, "Also würden Sie mit dem Rucksack reisen, oder was für eine Art von Urlaub wäre das?"), (P(13), "Auto oder Wohnmobil."), (P(14), "Es ist immer ein Mischmasch aus Kultur, Spaß, Tanzen, Essen, Unterhalten. Auch für mich ein großes Gemisch."),
 (I, "Und wenn Sie jetzt nach Mexiko reisen würden, und das wäre sozusagen Ihre Traumreise: Was wäre das für eine Art von Urlaub? Also Reisen, oder Wellness, oder Entspannung, oder Wandern?"),
 (P(5), "Ich glaube, das wäre wieder ein Backpacking-Trip. Also alles, was man mitnehmen kann: viel Kultur, viel Natur. So was habe ich auch schon öfter gemacht. Einfach so eine Rundreise machen, und am besten auch ohne zeitliche Eingrenzung, also so viel Zeit nehmen, wie man halt braucht."),
 (P(5), "Das ist halt schwierig mit dem Job. Aber ich würde meinen Job vielleicht sogar dafür kündigen und dann einfach los. Und ich brauche auch nicht so viel, also mit dem Rucksack."),
 (I, "Was ist denn Urlaub? Muss man da verreisen?"), (P(15), "Laut Arbeitgeber 30 Tage im Jahr. Und ansonsten ja, so Ausflüge.", unc("Answer partly unclear")),
 (I, "Und wie viel Urlaub haben Sie insgesamt im Jahr?"), (P(16), "Ich habe gerade angefangen zu arbeiten. Deswegen ist das noch neu. Ich habe laut Plan 27 Urlaubstage. Mal schauen, wie ich diese verbringen werde."),
 (H, "Das war unser Video zum Thema Traumreise oder Traumurlaub. Wenn ihr gerade an einem schöneren, wärmeren Ort seid und euch schon Gedanken gemacht habt, welche Reise ihr demnächst machen wollt, dann schreibt das auch gerne in die Kommentare."),
 (H, "Wenn ihr noch mehr Übungen zu dieser Episode oder zu diesem Thema haben wollt, dann werdet gerne Mitglied von Easy German, denn dann bekommt ihr jede Woche interaktive Übungen, Vokabellisten und Transkripte. Und ja, das war's schon für heute, und wir wünschen euch noch ein schönes, warmes, wohliges Wochenende und bis zum nächsten Mal!"),
]
for a in [(0, "(whole video)", "(edited)", "Older episode with weak lower-case captions on a rainy day in Berlin; unclear passages flagged or shortened.", "medium"),
          (43, "die tour zu fahren ich mir durch meine traumreise", "(omitted)", "Unclear fragment omitted", "low"), (101, "das werde ich ganz egal welches land schwebt die da so vor augen", "das wäre mir ganz egal. – Welches Land schwebt dir da so vor Augen?", "ASR", "medium"),
          (121, "und darum greifen meint ramona wäre", "(omitted)", "Unclear fragment omitted", "low"), (179, "zusammen er hier zutritt", "zusammen. Zu dritt.", "ASR", "low"),
          (263, "sind dieses jahr wieder nach italien fahren", "Ich werde dieses Jahr wieder nach Italien fahren", "ASR", "medium"), (398, "und wie sieht urlaub hat diesem jahr nicht genug 12 vielleicht also einer von zweiter", "(omitted)", "Unintelligible passage omitted", "low"),
          (424, "für den jugendstil … zweimal 300 jahre keine ausflüge", "(shortened)", "ASR errors; answer shortened", "low")]:
    c.log(*a)
V = c.vocab
V("regnerisch", "Adj.", "rainy", "Heute ist mal wieder ein regnerischer Sonntag hier in Berlin", "Der Herbst ist oft regnerisch.", group="Wetter", note="der Regen; regnen")
V("motiviert", "Adj./Partizip", "motivated", "und wir sind trotzdem motiviert auf die Straße gegangen", "Ich bin heute sehr motiviert.", group="Gefühle", note="die Motivation")
V("Traumreise", "Nomen", "dream trip", "Was ist dein Traumurlaub oder deine Traumreise?", "Meine Traumreise geht nach Japan.", article="die", plural="die Traumreisen", group="Reisen")
V("Malerei", "Nomen", "painting (art)", "Weil ich die Malerei liebe", "Sie interessiert sich für moderne Malerei.", article="die", plural="(kein Plural)", group="Kultur", note="der Maler; malen")
V("Architektur", "Nomen", "architecture", "ich liebe die Architektur", "Die Architektur in Rom ist beeindruckend.", article="die", plural="(kein Plural)", group="Kultur")
V("verbreitet", "Adj.", "widespread", "und die ist dort sehr verbreitet", "Diese Meinung ist weit verbreitet.", group="Kultur", note="Recycled from chapter 27")
V("Einsamkeit", "Nomen", "solitude, loneliness", "diese Einsamkeit, die Natur, die Tiere", "Im Norden findet man Ruhe und Einsamkeit.", article="die", plural="(kein Plural)", group="Natur", note="einsam")
V("Fernwanderweg", "Nomen", "long-distance hiking trail", "ich würde lieber so schöne Fernwanderwege machen", "Der Fernwanderweg führt durch drei Länder.", article="der", plural="die Fernwanderwege", level="extra", group="Reisen")
V("Hütte", "Nomen", "hut, cabin", "so von Hütte zu Hütte mit dem Hund", "Wir übernachten in einer Hütte in den Bergen.", article="die", plural="die Hütten", group="Reisen")
V("vorschweben", "Verb, trennbar + Dat.", "to have in mind", "Welches Land schwebt dir da so vor Augen?", "Mir schwebt eine Reise nach Island vor.", level="extra", group="Planen", forms="schwebt vor – hat vorgeschwebt")
V("aus dem Stegreif", "Ausdruck", "off the cuff, spontaneously", "Schwer zu sagen, aus dem Stegreif.", "Aus dem Stegreif kann ich das nicht sagen.", level="expression", group="Redewendungen")
V("entspannt", "Adj.", "relaxed", "mehr entspannt", "Im Urlaub bin ich immer entspannt.", group="Gefühle", note="sich entspannen (chapter 24)")
V("Bundesstaat", "Nomen", "(federal) state", "Jeden Bundesstaat einmal sehen.", "Die USA haben 50 Bundesstaaten.", article="der", plural="die Bundesstaaten", group="Geografie", note="in Deutschland: das Bundesland")
V("einmalig", "Adj.", "unique, one-off", "Es ist ja einmalig", "Das war ein einmaliges Erlebnis.", group="Meinung")
V("Urlaub machen", "Ausdruck", "to go on holiday", "Wann haben Sie das letzte Mal Urlaub gemacht?", "Wir machen im August Urlaub.", level="expression", group="Reisen", note="in Urlaub fahren; Urlaub haben")
V("Interrail", "Nomen", "Interrail (rail pass)", "als wir mit dem Interrail gefahren sind", "Mit Interrail kann man durch ganz Europa fahren.", article="das", plural="(kein Plural)", level="extra", group="Reisen")
V("Kumpel", "Nomen (ugs.)", "mate, buddy", "mit einem guten Kumpel", "Ich gehe mit meinen Kumpels Fußball spielen.", article="der", plural="die Kumpel(s)", group="Freundschaft")
V("anstehen", "Verb, trennbar", "to be coming up, to be planned", "Steht schon was an für die nächsten Wochen?", "Was steht diese Woche an?", group="Planen", forms="steht an – hat angestanden", note="Recycled from chapter 31")
V("verwirklichen", "Verb", "to realise, to make come true", "dass Sie dieses Jahr Ihre Traumreise schon verwirklichen könnten", "Sie hat ihren Traum verwirklicht.", group="Planen", forms="verwirklicht – hat verwirklicht")
V("sich einen Traum erfüllen", "Ausdruck", "to make a dream come true", "Wir wollen uns dieses Jahr eine andere Traumreise erfüllen.", "Mit der Reise erfülle ich mir einen Traum.", level="expression", group="Planen")
V("teils, teils", "Ausdruck", "partly, partly; yes and no", "Schwer zu sagen. Teils, teils.", "Wie war der Urlaub? – Teils, teils.", level="expression", group="Meinung")
V("Rucksack", "Nomen", "backpack, rucksack", "Also würden Sie mit dem Rucksack reisen", "Ich reise nur mit Rucksack.", article="der", plural="die Rucksäcke", group="Reisen")
V("Wohnmobil", "Nomen", "motorhome, camper van", "Auto oder Wohnmobil.", "Mit dem Wohnmobil fahren wir nach Norwegen.", article="das", plural="die Wohnmobile", group="Reisen")
V("Rundreise", "Nomen", "round trip, tour", "Einfach so eine Rundreise machen", "Wir machen eine Rundreise durch Mexiko.", article="die", plural="die Rundreisen", group="Reisen")
V("kündigen", "Verb", "to quit (a job); to cancel", "Aber ich würde meinen Job vielleicht sogar dafür kündigen", "Sie hat ihren Job gekündigt.", group="Arbeit", forms="kündigt – hat gekündigt", note="die Kündigung")
V("verreisen", "Verb", "to go away (on a trip)", "Muss man da verreisen?", "Wir verreisen über Ostern.", group="Reisen", forms="verreist – ist verreist")
V("Urlaubstag", "Nomen", "day of holiday", "Ich habe laut Plan 27 Urlaubstage.", "Ich habe noch fünf Urlaubstage.", article="der", plural="die Urlaubstage", group="Arbeit")
V("wohlig", "Adj.", "cosy, pleasant", "ein schönes, warmes, wohliges Wochenende", "Am Kamin ist es schön wohlig.", level="extra", group="Gefühle")
c.grammar_lib("konj2", ["Was wäre Ihre Traumreise?", "Ich würde am liebsten einmal um die Welt.", "Wenn Sie Ihre Traumreise verwirklichen würden, würden Sie alleine fahren oder lieber mit anderen Leuten?"],
 new=["Meine Traumreise wäre eine Fahrt durch Kanada.", "Ich würde am liebsten mit dem Zug reisen.", "Wenn ich Zeit hätte, würde ich durch Südamerika reisen."],
 note="Dream holidays: Was wäre deine Traumreise? – Das wäre … / Ich würde am liebsten … Note: in spoken German, the infinitive is sometimes dropped: Ich würde gern nach Mexiko (fahren).",
 title_en="Dream trips: Was wäre deine Traumreise?")
c.grammar_lib("zeitangaben", ["Wann haben Sie das letzte Mal Urlaub gemacht?", "Das war im Juli, als wir mit dem Interrail gefahren sind.", "weil ich erst vor einem halben Jahr zurückgezogen bin"],
 new=["Das letzte Mal war ich im Mai im Urlaub.", "Das nächste Mal fahre ich im Herbst weg.", "Vor zwei Jahren war ich in Italien."],
 note="Holiday questions: Wann … das letzte Mal / das nächste Mal …? Answers: im Juli, letztes Jahr im August, zwischen Weihnachten und Neujahr, vor einem halben Jahr, im nächsten Monat.",
 title_en="Review: das letzte Mal, das nächste Mal, vor einem Jahr")
c.grammar_new("urlaub_ferien_reise", "Urlaub, Ferien, Reise – und die Präpositionen", "Urlaub, Ferien, Reise and their prepositions",
 "Urlaub is the time off from work (Urlaub haben / machen / nehmen; in den Urlaub fahren; im Urlaub sein). Ferien are school or university holidays (die Sommerferien, in den Ferien). Eine Reise is the trip itself (eine Reise machen; auf Reisen sein). Directions: nach + countries/cities without article (nach Italien, nach Spanien), in + countries with article (in die USA, in die Schweiz), an + water (ans Meer, an die Küste), in + mountains (in die Berge).",
 {"head": ["Ausdruck", "Bedeutung", "Beispiel"], "rows": [["Urlaub machen / haben", "be on holiday (work)", "Ich habe 30 Tage Urlaub."], ["in den Urlaub fahren", "go on holiday", "Wir fahren in den Urlaub."], ["die Ferien", "school holidays", "In den Sommerferien fahren wir weg."], ["eine Reise machen", "go on a trip", "Wir machen eine Rundreise."], ["nach / in / an + Ziel", "to …", "nach Mexiko, in die USA, ans Meer"]]},
 ["Wann haben Sie das letzte Mal Urlaub gemacht?", "Wir machen gerade Urlaub in Berlin, für drei Tage.", "Einfach so eine Rundreise machen"],
 ["Ich nehme im Juli zwei Wochen Urlaub.", "In den Ferien fahren die Kinder ans Meer.", "Wir machen eine Reise in die USA."],
 "Workers have Urlaub, schoolchildren have Ferien. And: nach Italien, but in die Türkei / in die USA (countries with article).",
 [{"q": "Ich habe 30 Tage ___ im Jahr. (work)", "a": "Urlaub"}, {"q": "Wir fahren ___ Spanien.", "a": "nach"}, {"q": "Im Sommer fahren wir ___ Meer.", "a": "ans"}])
t = c.t
c.write(
 title_de="Mein Traumurlaub", title_en="Dream holidays",
 hook="On a rainy Sunday in Berlin, Easy German collects 'warm thoughts': Italy for its Renaissance art, a boat trip around the world, the solitude of Alaska, hiking from hut to hut in Scotland, backpacking in Mexico – and people who would quit their job for the perfect trip.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann meinen Traumurlaub beschreiben.", "en": "I can describe my dream holiday."},
  {"de": "Ich kann sagen, wann ich zuletzt Urlaub gemacht habe.", "en": "I can say when I last went on holiday."},
  {"de": "Ich kann Urlaubsarten vergleichen.", "en": "I can compare types of holiday."},
  {"de": "Ich kenne den Unterschied zwischen Urlaub, Ferien und Reise.", "en": "I know Urlaub, Ferien and Reise."},
  {"de": "Ich kann Wünsche mit Konjunktiv II ausdrücken.", "en": "I can express wishes with Konjunktiv II."}],
 toc={"kommunikation": ["Reisewünsche äußern", "über den letzten Urlaub sprechen", "Pläne nennen"], "wortschatz": ["Reisen und Urlaub", "Kultur und Natur", "Arbeit und Zeit"], "grammatik": ["Was wäre deine Traumreise?", "das letzte / nächste Mal", "Urlaub, Ferien, Reise"], "aussprache": ["Länder und Regionen"], "landeskunde": "Urlaubsanspruch in Deutschland", "film": "What's your dream holiday?"},
 meet_episode={"intro": "On a cold and rainy Sunday, Easy German asks people in Berlin about their dream trip, when they were last on holiday, what their next trip is and how much holiday they have.",
  "speakers": [], "format": "Street interviews; older episode with weak captions.",
  "before_watch": ["What is your dream trip?", "When did you last go on holiday?", "Do you prefer backpacking or relaxing?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Why did Easy German choose this topic?", "options": ["Because it is cold and rainy – they want 'warm thoughts'.", "Because it is summer.", "Because of a holiday fair."], "answer": 0},
   {"q": "Which kind of trip is mentioned several times?", "options": ["Backpacking and round trips", "Cruises", "Ski holidays"], "answer": 0},
   {"q": "Which countries or regions are dream destinations?", "options": ["Italy, Alaska, Scotland, Mexico, USA", "Only Germany", "Asia only"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 1 love Italy?", "options": ["Painting, architecture and the Renaissance", "The beaches", "The food only"], "answer": 0, "t": t("die Renaissance")},
   {"q": "What attracts Person 3 to Alaska?", "options": ["Solitude, nature and animals", "The cities", "The shopping"], "answer": 0, "t": t("diese Einsamkeit")},
   {"q": "Where did Person 5 study for half a year?", "options": ["In Chile", "In Mexico", "In Spain"], "answer": 0, "t": t("in Chile studiert")},
   {"q": "Where is Person 11 going kitesurfing?", "options": ["To Spain", "To Portugal", "To Denmark"], "answer": 0, "t": t("Nach Spanien.")},
   {"q": "How many holiday days does Person 16 have?", "options": ["27", "30", "20"], "answer": 0, "t": t("27 Urlaubstage")}]}},
 vocab_map={"title": "Traumurlaub", "groups": [
   {"label": "Reisen", "items": ["die Traumreise", "die Rundreise", "der Fernwanderweg", "die Hütte", "der Rucksack", "das Wohnmobil", "das Interrail", "verreisen", "Urlaub machen"]},
   {"label": "Kultur und Natur", "items": ["die Malerei", "die Architektur", "verbreitet", "die Einsamkeit", "der Bundesstaat"]},
   {"label": "Planen", "items": ["vorschweben", "aus dem Stegreif", "anstehen", "verwirklichen", "sich einen Traum erfüllen", "teils, teils", "kündigen", "der Urlaubstag"]},
   {"label": "Gefühle", "items": ["regnerisch", "motiviert", "entspannt", "einmalig", "wohlig", "der Kumpel"]}]},
 pronunciation={"focus": "Länder und Regionen", "explanation": "Many country names end in -ien and are stressed on the syllable before: I-TA-li-en, SPA-ni-en, a-ME-ri-ka (but: A-me-ri-ka is also common), SCHOTT-land, ME-xi-ko ['mɛksiko]. Regions: Süd-EU-ro-pa, La-tein-a-ME-ri-ka, Zen-tral-a-ME-ri-ka.",
  "items": [{"de": "Italien", "note": "i-TA-li-en"}, {"de": "Schottland", "note": "SCHOTT-land"}, {"de": "Mexiko", "note": "ME-xi-ko"}, {"de": "Lateinamerika", "note": "la-TEIN-a-me-ri-ka"}],
  "task": "Sagen Sie: „Meine Traumreise wäre eine Rundreise durch Lateinamerika – von Mexiko bis Chile.“"},
 real_life=[{"title": "Im Reisebüro", "context": "Ein Paar plant den Urlaub. / A couple plans a holiday.", "lines": [
   {"speaker": "Beraterin", "text": "Was für eine Art von Urlaub schwebt Ihnen vor?"}, {"speaker": "Herr Koch", "text": "Wir möchten keine Strandferien, sondern eine Rundreise mit viel Kultur."},
   {"speaker": "Frau Koch", "text": "Am liebsten nach Italien. Ich liebe die Architektur der Renaissance."}, {"speaker": "Beraterin", "text": "Dann empfehle ich Ihnen Florenz, Siena und Rom. Wie viele Urlaubstage haben Sie?"},
   {"speaker": "Herr Koch", "text": "Zwei Wochen. Damit erfüllen wir uns einen Traum!"}]},
  {"title": "In der Mittagspause", "context": "Zwei Kollegen. / Two colleagues.", "lines": [
   {"speaker": "Ali", "text": "Wann hast du das letzte Mal Urlaub gemacht?"}, {"speaker": "Jana", "text": "Vor einem Jahr! Ich brauche dringend eine Auszeit."},
   {"speaker": "Ali", "text": "Was wäre denn deine Traumreise?"}, {"speaker": "Jana", "text": "Mit dem Wohnmobil durch Norwegen. Aber dafür bräuchte ich mehr als 27 Urlaubstage."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Reisen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Rundreise", "round trip"], ["die Hütte", "hut"], ["der Rucksack", "backpack"], ["das Wohnmobil", "motorhome"], ["die Einsamkeit", "solitude"], ["verwirklichen", "to realise"], ["kündigen", "to quit"], ["regnerisch", "rainy"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Traumreisen", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie möchte Person 2 um die Welt reisen?", "options": ["vielleicht mit einem Boot", "mit dem Flugzeug", "mit dem Fahrrad"], "answer": 0, "explain": "„… vielleicht mit einem Boot …“", "t": t("mit einem Boot")},
   {"q": "Wie möchte Person 4 reisen?", "options": ["von Hütte zu Hütte mit dem Hund", "mit dem Zug", "im Luxushotel"], "answer": 0, "explain": "„… von Hütte zu Hütte mit dem Hund.“", "t": t("von Hütte zu Hütte")},
   {"q": "Was möchte Person 7 sehen?", "options": ["jeden Bundesstaat der USA", "alle Länder Europas", "alle Hauptstädte"], "answer": 0, "explain": "„Jeden Bundesstaat einmal sehen.“", "t": t("Jeden Bundesstaat")},
   {"q": "Wohin fahren Person 4 und ihre Familie dieses Jahr?", "options": ["nach Schottland", "nach Alaska", "nach Italien"], "answer": 0, "explain": "„Da fahren wir nach Schottland.“", "t": t("nach Schottland")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 1 fährt fast jedes Jahr nach Italien.", "answer": True, "explain": "„Letztlich jedes Jahr, ja.“", "t": t("Letztlich jedes Jahr")},
   {"q": "Person 10 macht gerade Urlaub in Berlin.", "answer": True, "explain": "„Wir machen gerade Urlaub in Berlin …“", "t": t("Urlaub in Berlin")},
   {"q": "Person 5 würde nie für eine Reise kündigen.", "answer": False, "explain": "„… meinen Job vielleicht sogar dafür kündigen …“", "t": t("Job vielleicht sogar dafür kündigen")},
   {"q": "Person 6 möchte ein volles Programm mit viel Kultur.", "answer": False, "explain": "Sie möchte es entspannt.", "t": t("mehr entspannt")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II", "instruction_de": "Ergänzen Sie wäre, würde oder würden.", "instruction_en": "Fill in.", "items": [
   {"q": "Was ___ Ihre Traumreise?", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Ich ___ am liebsten um die Welt reisen.", "answers": ["würde"], "explain": "ich würde."},
   {"q": "___ Sie alleine fahren oder mit anderen?", "answers": ["Würden"], "explain": "Sie würden."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Wann?", "instruction_de": "Ergänzen Sie letzte, nächste, vor oder im.", "instruction_en": "Fill in.", "items": [
   {"q": "Wann haben Sie das ___ Mal Urlaub gemacht? (last)", "answers": ["letzte"], "explain": "das letzte Mal."},
   {"q": "Wann machen Sie das ___ Mal Urlaub? (next)", "answers": ["nächste"], "explain": "das nächste Mal."},
   {"q": "Ich bin ___ einem halben Jahr zurückgezogen.", "answers": ["vor"], "explain": "vor + Dativ."},
   {"q": "Das war ___ Juli.", "answers": ["im"], "explain": "im + Monat."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Urlaub, Ferien, Reise", "instruction_de": "Ergänzen Sie Urlaub, Ferien, Reise, nach oder ans.", "instruction_en": "Fill in.", "items": [
   {"q": "Die Schüler haben im Sommer sechs Wochen ___.", "answers": ["Ferien"], "explain": "Schule → Ferien."},
   {"q": "Ich nehme zwei Wochen ___.", "answers": ["Urlaub"], "explain": "Arbeit → Urlaub."},
   {"q": "Wir fahren ___ Mexiko.", "answers": ["nach"], "explain": "Land ohne Artikel → nach."},
   {"q": "Im August fahren wir ___ Meer.", "answers": ["ans"], "explain": "an + das = ans."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["Ihre Traumreise?", "Was", "wäre"], "answer": "Was wäre Ihre Traumreise?", "alt": []},
   {"words": ["einen Traum.", "Wir", "uns", "erfüllen"], "answer": "Wir erfüllen uns einen Traum.", "alt": []},
   {"words": ["Urlaub gemacht?", "Wann", "Sie das letzte Mal", "haben"], "answer": "Wann haben Sie das letzte Mal Urlaub gemacht?", "alt": []},
   {"words": ["mit dem Rucksack.", "Ich", "am liebsten", "reise"], "answer": "Ich reise am liebsten mit dem Rucksack.", "alt": ["Am liebsten reise ich mit dem Rucksack."]}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„aus dem Stegreif“", "options": ["spontan, ohne Vorbereitung", "mit Plan", "aus Erfahrung"], "answer": 0, "explain": "= improvisiert.", "t": t("aus dem Stegreif")},
   {"q": "„Teils, teils.“", "options": ["halb ja, halb nein", "auf keinen Fall", "ganz sicher"], "answer": 0, "explain": "= sowohl als auch.", "t": t("Teils, teils.")},
   {"q": "„Steht schon was an?“", "options": ["Ist schon etwas geplant?", "Wartest du schon?", "Bist du müde?"], "answer": 0, "explain": "anstehen = bevorstehen.", "t": t("Steht schon was an")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Traumreise", "instruction_de": "Schreiben Sie 80–100 Wörter: Was wäre Ihre Traumreise? Mit wem und wie würden Sie reisen? Wann haben Sie das letzte Mal Urlaub gemacht?", "instruction_en": "Write 80–100 words about your dream trip.",
   "items": [{"q": "Ziel – Art – mit wem – letzter Urlaub"}],
   "model": "Meine Traumreise wäre eine Rundreise durch Kanada. Am liebsten würde ich mit einem Wohnmobil fahren, von Vancouver bis zu den Rocky Mountains. Mich interessiert vor allem die Natur: die Seen, die Wälder und die Einsamkeit. Ich würde mit meiner Schwester reisen, weil wir beide gern wandern. Am Abend würden wir in kleinen Hütten übernachten und am Feuer sitzen. Das letzte Mal habe ich vor einem Jahr Urlaub gemacht, da war ich eine Woche an der Ostsee. Ich hoffe, dass ich mir meinen Traum in zwei Jahren erfüllen kann."}],
 speaking_mission={"goal": "Interview: Traumurlaub. Fragen Sie drei Personen. / Interview about dream holidays.",
  "prep": ["Was wäre deine Traumreise?", "Wann hast du das letzte Mal Urlaub gemacht?", "Würdest du lieber alleine oder mit anderen reisen?"],
  "starters": ["Was wäre deine Traumreise?", "Ich würde am liebsten …", "Wann hast du das letzte Mal Urlaub gemacht?", "Mit dem Rucksack oder lieber im Hotel?", "Das klingt einmalig!"],
  "checklist": ["I used wäre / würde.", "I used das letzte Mal / vor …", "I used Urlaub and Reise correctly.", "I asked follow-up questions."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Was ___ deine Traumreise?", "a": "wäre"}, {"q": "Urlaub oder Ferien für Schüler?", "a": "Ferien"}, {"q": "Wann hast du das ___ Mal Urlaub gemacht? (last)", "a": "letzte"},
   {"q": "Was ist eine Rundreise?", "a": "eine Reise zu mehreren Orten"}, {"q": "Was bedeutet „kündigen“ (Job)?", "a": "den Job beenden"}, {"q": "Wir fahren ___ Italien.", "a": "nach"}, {"q": "Was bedeutet „teils, teils“?", "a": "halb ja, halb nein"}],
  "can_do": ["I can describe my dream holiday.", "I can talk about my last and next holiday.", "I know Urlaub, Ferien, Reise.", "I can express wishes with Konjunktiv II."]},
 sprachmemo={"prompts": ["Was wäre Ihre Traumreise? Beschreiben Sie sie.", "Wann haben Sie das letzte Mal Urlaub gemacht? Wo?", "Reisen Sie lieber mit dem Rucksack oder lieber komfortabel?", "Wie viele Urlaubstage haben Sie im Jahr?"]},
 culture_note={"title": "Urlaubsanspruch in Deutschland", "text": "By law, employees in Germany are entitled to at least 20 working days of paid holiday per year (based on a five-day week); most collective agreements and contracts give 25 to 30 days. Many Germans use their holiday for one big trip abroad – Spain, Italy, Turkey and Austria are classic destinations – and several shorter trips. School holidays (Ferien) are staggered by federal state so that not all families travel at the same time. Long-distance hiking (Fernwandern), camping and travelling with a motorhome (Wohnmobil) have become very popular, especially since the pandemic."})
