"""ep067 – How are you? | Easy German 31"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(67, "9SfHFwbVI5A", "How are you? | Easy German 31", 289)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Hi, ich bin Nina. Hinter der Kamera stehen Julia und Patrick. Wir sind eine Schülergruppe aus Tecklenburg und nehmen an der Medien-AG am Schillergymnasium teil, und heute drehen wir in Münster eine weitere Folge für das Easy-German-Projekt. Ja, los geht's!"),
 (I, "Findest du es schön, dass es schneit, oder ist es dir zu kalt?"), (P(1), "Ich mag's gerne."), (I, "Du magst es gerne. Bist du aus Münster?"), (P(1), "Nee, also ich studiere hier."), (I, "Und hast du jetzt gerade frei oder Pause?"), (P(1), "Ja."), (I, "Schön, gut, danke! Ciao!"),
 (I, "Wie findest du den Schnee?"), (P(2), "Nicht so gut."), (I, "Dein Schal hält dich warm, oder was?"), (P(2), "Hält mich auch nicht warm.", unc("ASR: 'dann W der Brem Schal hält Dich warm oder was HT mich auch nicht warm'")),
 (I, "Wie geht's euch?"), (P(3), "Ja, ganz gut gerade."), (I, "Ist euch nicht ein bisschen kalt bei dem Wetter?"), (P(3), "Eigentlich nicht, bis jetzt."), (I, "Habt ihr gerade auch Pause vom Studium?"), (P(3), "Wir haben jetzt gerade eine Klausur bestanden.", unc("ASR: 'wir haben jetzt gerade klausurenase bestanden'")),
 (I, "Ach so, ja, schön! Und studiert ihr beide?"), (P(3), "Zahnmedizin. Beide."), (I, "Oh, das ist ja cool! In welchem Semester seid ihr denn schon?"), (P(3), "Im fünften jetzt."), (I, "Bald fertig?"), (P(3), "Ja, sechs Semester noch."), (I, "Gut, danke euch! Das war's auch schon."),
 (I, "Geht es Ihnen gut?"), (P(4), "Gut."), (I, "Sind Sie mit dem Fahrrad unterwegs?"), (P(4), "Mit dem Fahrrad, ja. Wie jeder hier."), (I, "Was machen Sie denn hier gerade?"), (P(4), "Essen gehen."), (I, "Essen gehen? Mit wem denn?"), (P(4), "Mit einer Freundin."),
 (I, "Mit einer Freundin. Also ein bisschen lästern über heiße Typen und so?"), (P(4), "Pause machen vom Lernen."), (I, "Pause machen vom Lernen. Was gibt's denn zu lernen?"), (P(4), "Semesterarbeiten, Abschlussarbeiten."), (I, "Für was denn?"), (P(4), "Anglistik."), (I, "Okay, sehr interessant. Danke schön!"),
 (I, "Endlich Schnee?"), (P(5), "Nein, nein. Lieber Sommer."), (I, "Ja? Was ist denn dein Lieblingsurlaubsort?"), (P(5), "Spanien, eigentlich."), (I, "Spanien! Das finde ich gut, ist nämlich auch mein Lieblingsort."),
 (I, "Wir machen ein Medienprojekt, und zwar sind wir aus Tecklenburg, und wir sind hier in Münster. Kommst du auch aus Münster?"), (P(6), "Nein, ich wohne hier in einer WG. Ich mache ab Mai eine Ausbildung zur Gesundheits- und Krankenpflegerin bei der Uniklinik.", unc("ASR: 'ich n hier WG also ich ma Ausbildung ab Mai'")),
 (I, "Krankenschwester!"), (P(6), "Nichts Besonderes."), (I, "Ja, dann mal viel Spaß!"), (P(6), "Danke."),
 (I, "Moin! Guten Hunger! Na, alles fit?"), (P(7), "Alles fit."), (I, "Kommst du aus Münster?"), (P(7), "Nein, nein. Aus einem kleinen Ort.", unc("Place name unclear ('aus gesen')")), (I, "Das kenne ich leider nicht. Aber ist cool da?"), (I, "Coole Brille, wie ich sehe!"), (P(7), "Ja, ich weiß."),
 (I, "Wie geht es euch denn?"), (P(8), "Gut, gut."), (I, "Und was macht ihr hier in Münster?"), (P(8), "Wir studieren jetzt Deutsch, aber wir möchten hier unsere Ausbildung machen."), (I, "Und woher kommen Sie?"), (P(8), "Ich komme aus Bulgarien, und sie kommt aus China."),
 (I, "Okay. Und dir gefällt es gut hier? Nicht zu kalt?"), (P(8), "Nee, in Bulgarien ist es kälter als hier.", unc("ASR: 'in Bulgarien ist kaltus hier'")), (I, "Okay. Und in China?"), (P(9), "Ja, in China ist es auch kalt."), (I, "Okay, danke! Das war's schon mit all den Fragen."),
 (I, "Wer bist du? Der Dreckspatz, oder wie?"), (P(10), "Ja, also wenn ich so live auftrete, nur Gitarre und Gesang, bin ich der Dreckspatz. Das Schöne an der Straßenmusik ist, dass man da wunderbar sehen kann, ob die Songs funktionieren, die man geschrieben hat. So eine Liveprobe, quasi."),
 (I, "Dann wünschen wir noch viel Erfolg dabei!"), (P(10), "Ja, herzlichen Dank!"), (I, "Gut, mach weiter. Ciao!"),
 (I, "Finden Sie es nicht ein bisschen kalt hier?"), (P(11), "Doch, sehr kalt. Sehr kalt."), (I, "Wenn Sie sich jetzt aussuchen könnten, wo Sie gerne wären: Wo wären Sie dann?"), (P(11), "Auf den Malediven, natürlich."), (I, "Gute Antwort! Danke, das war's schon."),
 (I, "Wie geht's dir so?"), (P(12), "Ja, mir geht's ganz gut."), (I, "Du gehst auf welche Schule?"), (P(12), "Ich bin am Hans-Böckler-Berufskolleg. Ich mache gerade eine Ausbildung."),
 (I, "Und wenn du dir einen Ort aussuchen könntest, wo du jetzt gern wärst: Welcher wäre das?"), (P(12), "Irgendwo, wo es wärmer wäre. Am besten irgendwie so Australien oder so."), (I, "Okay, perfekt, danke schön!"),
 (I, "Der Tag neigt sich nun dem Ende entgegen, und wir haben viele nette Leute kennengelernt in Münster und hoffen, dass euch unser Video gefällt."),
]
for a in [(0, "(whole video)", "(edited)", "Episode filmed by a school group from Tecklenburg (media club) in snowy Münster; auto-generated captions of mixed quality.", "medium"),
          (0, "nehmen der medienag am schülergymnasium teil", "nehmen an der Medien-AG am Schillergymnasium teil", "ASR", "high"),
          (143, "nein keine heißen Chicks kein Kommentar", "(omitted)", "Unclear joking fragment omitted", "low"),
          (187, "mir Stein schwer im Magen lag sie waren vielleicht geht und nicht hinterher Schein Mirer mehr nicht", "(omitted)", "Song lyrics of the street musician – not intelligible from captions", "high"),
          (255, "der Tag neigt sich nun im Ende entgegen", "Der Tag neigt sich nun dem Ende entgegen", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("teilnehmen an", "Verb, trennbar + Dat.", "to take part in", "und nehmen an der Medien-AG am Schillergymnasium teil", "Ich nehme an einem Deutschkurs teil.", group="Schule", forms="nimmt teil – hat teilgenommen", note="der Teilnehmer")
V("AG", "Nomen (Abk.)", "after-school club (Arbeitsgemeinschaft)", "an der Medien-AG am Schillergymnasium", "Ich bin in der Theater-AG.", article="die", plural="die AGs", group="Schule")
V("drehen", "Verb", "to film, to shoot", "heute drehen wir in Münster eine weitere Folge", "Wir drehen einen kurzen Film.", group="Medien", forms="dreht – hat gedreht", note="der Dreh")
V("schneien", "Verb", "to snow", "Findest du es schön, dass es schneit", "Heute Nacht hat es geschneit.", group="Wetter", forms="es schneit – hat geschneit", note="der Schnee")
V("Schal", "Nomen", "scarf", "Dein Schal hält dich warm, oder was?", "Nimm einen Schal mit, es ist kalt!", article="der", plural="die Schals", group="Kleidung")
V("warm halten", "Verb", "to keep warm", "Hält mich auch nicht warm.", "Die Jacke hält mich warm.", group="Kleidung", forms="hält warm – hat warm gehalten")
V("Klausur", "Nomen", "exam (written)", "Wir haben jetzt gerade eine Klausur bestanden.", "Morgen schreibe ich eine Klausur in Mathe.", article="die", plural="die Klausuren", group="Studium")
V("bestehen", "Verb", "to pass (an exam)", "Wir haben jetzt gerade eine Klausur bestanden.", "Hast du die Prüfung bestanden?", group="Studium", forms="besteht – hat bestanden", note="Gegenteil: durchfallen")
V("Zahnmedizin", "Nomen", "dentistry", "Zahnmedizin. Beide.", "Sie studiert Zahnmedizin.", article="die", plural="(kein Plural)", group="Studium", note="der Zahnarzt")
V("Semester", "Nomen", "semester, term", "In welchem Semester seid ihr denn schon?", "Ich bin im dritten Semester.", article="das", plural="die Semester", group="Studium")
V("unterwegs sein", "Ausdruck", "to be out and about, to travel", "Sind Sie mit dem Fahrrad unterwegs?", "Ich bin viel mit dem Zug unterwegs.", level="expression", group="Alltag")
V("lästern über", "Verb + Akk. (ugs.)", "to gossip about, to bitch about", "Also ein bisschen lästern über heiße Typen und so?", "Sie lästern immer über die Kollegen.", group="Alltag", forms="lästert – hat gelästert")
V("Pause machen", "Ausdruck", "to take a break", "Pause machen vom Lernen.", "Lass uns kurz Pause machen.", level="expression", group="Alltag")
V("Abschlussarbeit", "Nomen", "thesis, final paper", "Semesterarbeiten, Abschlussarbeiten.", "Er schreibt gerade seine Abschlussarbeit.", article="die", plural="die Abschlussarbeiten", group="Studium")
V("Anglistik", "Nomen", "English studies", "Anglistik.", "Anglistik ist ein beliebtes Studienfach.", article="die", plural="(kein Plural)", group="Studium")
V("endlich", "Adv.", "finally, at last", "Endlich Schnee?", "Endlich ist Wochenende!", group="Zeit")
V("Lieblingsort", "Nomen", "favourite place", "ist nämlich auch mein Lieblingsort", "Das Café ist mein Lieblingsort.", article="der", plural="die Lieblingsorte", group="Reisen", note="Lieblings- + Nomen")
V("WG", "Nomen (Abk.)", "shared flat (Wohngemeinschaft)", "Nein, ich wohne hier in einer WG.", "Ich wohne mit drei Leuten in einer WG.", article="die", plural="die WGs", group="Wohnen")
V("Krankenpflegerin", "Nomen", "nurse (f)", "eine Ausbildung zur Gesundheits- und Krankenpflegerin", "Meine Schwester ist Krankenpflegerin.", article="die", plural="die Krankenpflegerinnen", group="Beruf", note="der Krankenpfleger; ugs.: die Krankenschwester")
V("Moin!", "Ausdruck", "Hi! (northern German greeting)", "Moin! Guten Hunger!", "Moin, wie geht's?", level="expression", group="Begrüßung", note="in Norddeutschland zu jeder Tageszeit")
V("alles fit?", "Ausdruck (ugs.)", "all good?", "Na, alles fit?", "Na, alles fit bei dir?", level="expression", group="Begrüßung")
V("Brille", "Nomen", "glasses", "Coole Brille, wie ich sehe!", "Ich brauche eine neue Brille.", article="die", plural="die Brillen", group="Kleidung")
V("auftreten", "Verb, trennbar", "to perform", "also wenn ich so live auftrete", "Die Band tritt heute Abend auf.", group="Musik", forms="tritt auf – ist aufgetreten", note="der Auftritt")
V("Straßenmusik", "Nomen", "busking, street music", "Das Schöne an der Straßenmusik ist", "In der Fußgängerzone gibt es oft Straßenmusik.", article="die", plural="(kein Plural)", group="Musik", note="der Straßenmusiker")
V("Erfolg", "Nomen", "success", "Dann wünschen wir noch viel Erfolg dabei!", "Viel Erfolg bei der Prüfung!", article="der", plural="die Erfolge", group="Musik", note="erfolgreich")
V("sich aussuchen", "Verb, reflexiv, trennbar", "to choose, to pick", "Wenn Sie sich jetzt aussuchen könnten, wo Sie gerne wären", "Such dir einen Platz aus!", group="Wünsche", forms="sucht sich aus – hat sich ausgesucht")
V("Berufskolleg", "Nomen", "vocational college", "Ich bin am Hans-Böckler-Berufskolleg.", "Er macht sein Fachabitur am Berufskolleg.", article="das", plural="die Berufskollegs", level="extra", group="Schule")
V("sich dem Ende neigen", "Ausdruck", "to draw to a close", "Der Tag neigt sich nun dem Ende entgegen", "Das Jahr neigt sich dem Ende zu.", level="extra", group="Zeit", note="fest: sich dem Ende zuneigen / entgegenneigen")
c.grammar_new("wie_gehts", "Wie geht's? – Befinden erfragen und beschreiben", "How are you? Asking about wellbeing",
 "Asking: Wie geht es Ihnen? / Wie geht's dir? / Wie geht's euch? / Geht es Ihnen gut? Colloquial: Na, alles fit? Alles klar? Answers: Mir geht's (ganz) gut / super / nicht so gut. In German, the person is in the dative: Mir geht es gut, ihm geht es schlecht. Feeling cold: Mir ist kalt. Ist euch nicht kalt? (also dative, not 'Ich bin kalt').",
 {"head": ["Frage", "Antwort", "Kasus"], "rows": [["Wie geht es Ihnen?", "Mir geht es gut, danke.", "Dativ"], ["Wie geht's euch?", "Uns geht's ganz gut.", "Dativ"], ["Ist dir kalt?", "Ja, mir ist sehr kalt.", "Dativ"], ["Na, alles fit?", "Alles fit! / Alles klar!", "ugs."]]},
 ["Wie geht's euch?", "Ja, mir geht's ganz gut.", "Ist euch nicht ein bisschen kalt bei dem Wetter?"],
 ["Wie geht es Ihnen heute?", "Mir ist zu warm hier drin.", "Uns geht's prima, danke!"],
 "Never say 'Ich bin kalt' for 'I am cold' – it means your personality is cold. Say: Mir ist kalt.",
 [{"q": "Wie geht es ___? (Sie)", "a": "Ihnen"}, {"q": "___ ist kalt. (ich)", "a": "Mir"}, {"q": "Wie geht's ___? (ihr)", "a": "euch"}])
c.grammar_lib("wenn_konj2", ["Wenn Sie sich jetzt aussuchen könnten, wo Sie gerne wären: Wo wären Sie dann?", "Und wenn du dir einen Ort aussuchen könntest, wo du jetzt gern wärst: Welcher wäre das?", "Irgendwo, wo es wärmer wäre."],
 new=["Wenn ich es mir aussuchen könnte, wäre ich jetzt am Strand.", "Wenn es wärmer wäre, würden wir draußen sitzen.", "Ich wäre gern irgendwo, wo die Sonne scheint."],
 note="könnte, wäre and hätte are used directly (not with würde): Wenn ich könnte, wäre ich auf den Malediven.",
 title_en="Wenn ich es mir aussuchen könnte …")
c.grammar_lib("zeitangaben", ["Im fünften jetzt.", "Ich mache ab Mai eine Ausbildung", "Ja, sechs Semester noch."],
 new=["Ab Montag arbeite ich in Münster.", "Ich bin im dritten Semester.", "Noch zwei Wochen bis zu den Ferien."],
 note="ab + time = from … on: ab Mai, ab nächster Woche. Ordinal numbers: im fünften Semester, im dritten Jahr.",
 title_en="Review: ab Mai, im fünften Semester")
t = c.t
c.write(
 title_de="Wie geht's?", title_en="How are you?",
 hook="A school media club from Tecklenburg goes out into snowy Münster: dentistry students who just passed an exam, a nursing trainee, a student who prefers summer in Spain, a busker who tests his songs on the street – and everyone would rather be somewhere warm.",
 study_time_min=130,
 outcomes=[{"de": "Ich kann fragen, wie es jemandem geht, und antworten.", "en": "I can ask how someone is and answer."},
  {"de": "Ich kann sagen, dass mir kalt oder warm ist.", "en": "I can say I am cold or warm."},
  {"de": "Ich kann über Studium und Ausbildung sprechen.", "en": "I can talk about studies and training."},
  {"de": "Ich kann sagen, wo ich gern wäre.", "en": "I can say where I would like to be."}],
 toc={"kommunikation": ["nach dem Befinden fragen", "Smalltalk über das Wetter", "Wünsche äußern"], "wortschatz": ["Winter und Kleidung", "Studium und Ausbildung", "Begrüßung"], "grammatik": ["Wie geht's? – Mir ist kalt", "Wenn ich es mir aussuchen könnte …", "ab Mai, im fünften Semester"], "aussprache": ["Moin und andere Grüße"], "landeskunde": "Schule, Ausbildung und Studium – drei Wege", "film": "How are you?"},
 meet_episode={"intro": "Another episode made by pupils during a media workshop at a Münster school. On a snowy day, Nina asks people how they are and what they are doing.",
  "speakers": [], "format": "Street interviews by pupils; snow, short answers.",
  "before_watch": ["How are you today?", "Do you like snow?", "If you could choose, where would you be now?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Who makes this video?", "options": ["A school group from Tecklenburg", "The Easy German team", "University students"], "answer": 0},
   {"q": "What is the weather like?", "options": ["Snowy and cold", "Sunny and hot", "Foggy"], "answer": 0},
   {"q": "Where would most people like to be?", "options": ["Somewhere warm", "In the mountains", "At home"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What do the two students (Person 3) study?", "options": ["Dentistry", "Medicine", "English"], "answer": 0, "t": t("Zahnmedizin")},
   {"q": "How does Person 4 travel?", "options": ["By bike, like everyone here", "By bus", "On foot"], "answer": 0, "t": t("Wie jeder hier")},
   {"q": "What training will Person 6 start in May?", "options": ["Nursing", "Banking", "Cooking"], "answer": 0, "t": t("Krankenpflegerin")},
   {"q": "Where do Persons 8 and 9 come from?", "options": ["Bulgaria and China", "Spain and Italy", "Poland and Russia"], "answer": 0, "t": t("Bulgarien")},
   {"q": "Why does the busker like street music?", "options": ["He can see if his songs work", "He earns a lot", "He meets friends"], "answer": 0, "t": t("Songs funktionieren")}]}},
 vocab_map={"title": "Wie geht's?", "groups": [
   {"label": "Winter und Kleidung", "items": ["schneien", "der Schal", "warm halten", "die Brille", "endlich"]},
   {"label": "Studium und Ausbildung", "items": ["die Klausur", "bestehen", "die Zahnmedizin", "das Semester", "die Abschlussarbeit", "die Anglistik", "die Krankenpflegerin", "das Berufskolleg"]},
   {"label": "Alltag", "items": ["unterwegs sein", "lästern über", "Pause machen", "die WG", "der Lieblingsort", "sich aussuchen", "sich dem Ende neigen"]},
   {"label": "Schule, Medien, Musik", "items": ["teilnehmen an", "die AG", "drehen", "auftreten", "die Straßenmusik", "der Erfolg", "Moin!", "alles fit?"]}]},
 pronunciation={"focus": "Grüße in Deutschland", "explanation": "Greetings differ by region: Moin (north, all day), Servus (south, Austria), Grüß Gott (Bavaria, Austria), Grüezi (Switzerland), Hallo and Guten Tag (everywhere). Moin has a long o and a short in: [mɔɪ̯n]. Ciao [tʃaʊ] is used informally for goodbye all over Germany.",
  "items": [{"de": "Moin!", "note": "Norden"}, {"de": "Servus!", "note": "Süden"}, {"de": "Grüß Gott!", "note": "Bayern, Österreich"}, {"de": "Tschüss!", "note": "überall, informell"}],
  "task": "Sagen Sie: „Moin! Na, alles fit? – Ja, mir geht's gut, nur ist mir ein bisschen kalt.“"},
 real_life=[{"title": "Vor der Uni", "context": "Zwei Kommilitoninnen treffen sich. / Two fellow students meet.", "lines": [
   {"speaker": "Lea", "text": "Moin! Na, wie geht's?"}, {"speaker": "Emma", "text": "Super! Ich habe gerade meine Klausur bestanden."},
   {"speaker": "Lea", "text": "Glückwunsch! In welchem Semester bist du jetzt?"}, {"speaker": "Emma", "text": "Im fünften. Und dir? Ist dir nicht kalt ohne Schal?"},
   {"speaker": "Lea", "text": "Doch, total! Wenn ich es mir aussuchen könnte, wäre ich jetzt in Spanien."}]},
  {"title": "Beim Arzt", "context": "Eine Krankenpflegerin und ein Patient. / A nurse and a patient.", "lines": [
   {"speaker": "Pflegerin", "text": "Guten Morgen, Herr Weber. Wie geht es Ihnen heute?"}, {"speaker": "Herr Weber", "text": "Schon besser, danke. Nur ist mir ein bisschen kalt."},
   {"speaker": "Pflegerin", "text": "Ich bringe Ihnen eine zweite Decke."}, {"speaker": "Herr Weber", "text": "Das ist nett. Vielen Dank!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Klausur", "written exam"], ["bestehen", "to pass"], ["der Schal", "scarf"], ["die WG", "shared flat"], ["auftreten", "to perform"], ["lästern", "to gossip"], ["unterwegs", "out and about"], ["sich aussuchen", "to choose"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer sagt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie findet Person 2 den Schnee?", "options": ["nicht so gut", "super", "romantisch"], "answer": 0, "explain": "„Nicht so gut.“", "t": t("Nicht so gut")},
   {"q": "Wie viele Semester haben die Zahnmedizin-Studentinnen noch?", "options": ["sechs", "zwei", "zehn"], "answer": 0, "explain": "„… sechs Semester noch.“", "t": t("sechs Semester")},
   {"q": "Was ist der Lieblingsurlaubsort von Person 5?", "options": ["Spanien", "Italien", "die Malediven"], "answer": 0, "explain": "„Spanien, eigentlich.“", "t": t("Spanien, eigentlich")},
   {"q": "Wo wäre Person 12 gern?", "options": ["in Australien", "in Bulgarien", "in China"], "answer": 0, "explain": "„… so Australien oder so.“", "t": t("Australien")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 1 kommt aus Münster.", "answer": False, "explain": "„Nee, also ich studiere hier.“", "t": t("ich studiere hier")},
   {"q": "Person 4 macht Pause vom Lernen.", "answer": True, "explain": "„Pause machen vom Lernen.“", "t": t("Pause machen vom Lernen")},
   {"q": "In Bulgarien ist es wärmer als in Münster.", "answer": False, "explain": "„… in Bulgarien ist es kälter als hier.“", "t": t("kälter als hier")},
   {"q": "Person 11 findet es sehr kalt.", "answer": True, "explain": "„Doch, sehr kalt.“", "t": t("Doch, sehr kalt")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wie geht's?", "instruction_de": "Ergänzen Sie mir, dir, Ihnen oder euch.", "instruction_en": "Fill in.", "items": [
   {"q": "Wie geht es ___? (Sie)", "answers": ["Ihnen"], "explain": "Sie → Ihnen."},
   {"q": "Wie geht's ___? (ihr)", "answers": ["euch"], "explain": "ihr → euch."},
   {"q": "___ geht's ganz gut. (ich)", "answers": ["Mir"], "explain": "ich → mir."},
   {"q": "Ist ___ nicht kalt? (du)", "answers": ["dir"], "explain": "du → dir."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Wünsche", "instruction_de": "Ergänzen Sie könnte, könntest, wäre oder wären.", "instruction_en": "Fill in.", "items": [
   {"q": "Wenn Sie es sich aussuchen könnten, wo ___ Sie dann?", "answers": ["wären"], "explain": "Sie wären."},
   {"q": "Wenn du dir einen Ort aussuchen ___ …", "answers": ["könntest"], "explain": "du könntest."},
   {"q": "Irgendwo, wo es wärmer ___.", "answers": ["wäre"], "explain": "es wäre."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Zeit", "instruction_de": "Ergänzen Sie ab, im oder noch.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich mache ___ Mai eine Ausbildung.", "answers": ["ab"], "explain": "ab = von … an."},
   {"q": "Wir sind ___ fünften Semester.", "answers": ["im"], "explain": "im + Ordinalzahl."},
   {"q": "Sechs Semester ___.", "answers": ["noch"], "explain": "noch = bleibt übrig."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["ganz gut.", "Mir", "geht's"], "answer": "Mir geht's ganz gut.", "alt": []},
   {"words": ["kalt?", "Ist", "nicht", "euch"], "answer": "Ist euch nicht kalt?", "alt": []},
   {"words": ["bestanden.", "Wir", "eine Klausur", "haben"], "answer": "Wir haben eine Klausur bestanden.", "alt": []},
   {"words": ["mit dem Fahrrad", "Ich", "unterwegs.", "bin"], "answer": "Ich bin mit dem Fahrrad unterwegs.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Na, alles fit?“", "options": ["Geht's dir gut?", "Machst du Sport?", "Bist du fertig?"], "answer": 0, "explain": "= Wie geht's? (ugs.)", "t": t("alles fit")},
   {"q": "„So eine Liveprobe, quasi.“", "options": ["ein Test vor Publikum", "eine Musikschule", "eine CD-Aufnahme"], "answer": 0, "explain": "Probe = Test.", "t": t("Liveprobe")},
   {"q": "„Nichts Besonderes.“", "options": ["nichts Spezielles", "etwas sehr Wichtiges", "etwas Neues"], "answer": 0, "explain": "= normal.", "t": t("Nichts Besonderes")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein kalter Tag", "instruction_de": "Schreiben Sie 80–100 Wörter: Wie geht es Ihnen heute? Wie ist das Wetter? Was machen Sie gerade (Schule, Studium, Arbeit)? Wo wären Sie jetzt gern?", "instruction_en": "Write 80–100 words about your day.",
   "items": [{"q": "Befinden – Wetter – Aktivität – Wunschort"}],
   "model": "Mir geht es heute ganz gut, obwohl es draußen schneit und sehr kalt ist. Zum Glück hält mich mein dicker Schal warm. Ich bin im dritten Semester und studiere Anglistik. Heute Morgen hatte ich eine Klausur, und ich glaube, ich habe sie bestanden! Jetzt mache ich Pause vom Lernen und gehe mit einer Freundin essen. Danach muss ich noch an meiner Semesterarbeit schreiben. Wenn ich es mir aussuchen könnte, wäre ich jetzt in Spanien am Strand. Aber ab Juli habe ich Semesterferien – dann fliege ich hin!"}],
 speaking_mission={"goal": "Smalltalk: Begrüßen Sie drei Personen, fragen Sie, wie es ihnen geht, und wo sie jetzt gern wären. / Greet people and make small talk.",
  "prep": ["Wie geht's dir?", "Ist dir kalt / warm?", "Wo wärst du jetzt gern?"],
  "starters": ["Moin! Na, alles fit?", "Wie geht es Ihnen?", "Mir geht's …", "Mir ist kalt.", "Wenn ich es mir aussuchen könnte, wäre ich …"],
  "checklist": ["I used the dative (mir, dir, Ihnen).", "I said mir ist kalt correctly.", "I used könnte / wäre.", "I said goodbye."], "duration": "2 Minuten"},
 review={"quiz": [{"q": "Wie geht es ___? (Sie)", "a": "Ihnen"}, {"q": "I am cold = ?", "a": "Mir ist kalt."}, {"q": "Was ist eine WG?", "a": "eine Wohngemeinschaft"},
   {"q": "Partizip von „bestehen“?", "a": "bestanden"}, {"q": "Wo sagt man „Moin“?", "a": "in Norddeutschland"}, {"q": "Wenn ich es mir aussuchen ___, wäre ich am Meer.", "a": "könnte"}],
  "can_do": ["I can ask how someone is.", "I can say I'm cold.", "I can talk about studies.", "I can say where I'd like to be."]},
 sprachmemo={"prompts": ["Wie geht es Ihnen heute?", "Mögen Sie Schnee? Warum (nicht)?", "Wo wären Sie jetzt gern?", "Was machen Sie gerade: Schule, Ausbildung, Studium oder Arbeit?"]},
 culture_note={"title": "Schule, Ausbildung und Studium – drei Wege", "text": "In this short episode, you meet people on all three typical paths of German education: pupils in a school media club (AG), trainees at a vocational college (Berufskolleg) who combine classroom learning with work in a company or hospital, and university students who count their progress in semesters. A bachelor's degree usually takes six semesters, dentistry about eleven. Many students live in shared flats (WGs). Münster, with around 60,000 students, is one of Germany's biggest university towns – and almost everyone gets around by bike."})
