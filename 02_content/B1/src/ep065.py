"""ep065 – What are you doing today? | Easy German 26"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(65, "pax3jiBaO-Q", "What are you doing today? | Easy German 26", 409)
I, P = "Interview", lambda n: f"Person {n}"
c.U = [
 (I, "Guten Tag, herzlich willkommen zu einer neuen Folge von Easy German! Ich bin mal wieder in Münster, meiner Heimatstadt, wo es viele Fahrräder gibt und leider nicht so tolles Wetter heute."),
 (I, "Erst mal muss ich mich bei euch bedanken. Ich habe in der letzten Folge darum gebeten, dass ihr für mich abstimmt, weil ich so einen Wettbewerb gewinnen wollte. Und ich habe diesen Wettbewerb tatsächlich gewonnen, weil über 600 Leute von euch abgestimmt haben, und ich habe jetzt ein total tolles Kameraequipment. Also, vielen, vielen Dank!"),
 (I, "Ja, wie gesagt, heute Münster, und ich werde jetzt einfach mal losgehen und die Münsteraner fragen, was sie heute so vorhaben."),
 (P(1), "Was ich heute mache? Heute wird meine Küche aufgebaut."), (I, "Wird aufgebaut? Du lässt aufbauen?"), (P(1), "Ja. Ja, weil ich handwerklich völlig unbegabt bin."), (I, "Da geht's mir ähnlich. Und wieso neue Küche?"),
 (P(1), "Weil ich umgezogen bin."), (I, "Und warum bist du umgezogen?"), (P(1), "Aufgrund einer Trennung."), (I, "Oh nein. Erzähl uns mehr!"), (P(1), "Nein, auf keinen Fall."),
 (I, "Na gut. Also ihr seid jetzt nicht mehr zusammen. Du bist also available?"), (P(1), "Yes. Yes. Ich stehe im Schaufenster."),
 (I, "Hallo! Wie heißt du?"), (P(2), "Jana."), (I, "Hallo, Jana. Was hast du heute vor?"), (P(2), "Ich habe heute das Fenster dekoriert und bin jetzt gleich fertig."),
 (I, "Zeig mal ein bisschen. Was hast du denn hier so gemacht?"), (P(2), "Ja, ich habe halt die Figuren neu angezogen, Hosen angezogen. Die Ballons waren jetzt schon drin, die hatten wir beim Jubiläum drin. Deswegen war heute nur Warenwechsel.", unc("ASR: 'den Charls angezogen … Warnwechsel'")),
 (I, "Und arbeitest du, oder was machst du?"), (P(2), "Ich arbeite, genau, als Filialleitung."), (I, "Ach, Filialleitung!"), (P(2), "Du machst mich ganz nervös. Abteilungsleitung."), (I, "Ah, hast dich also schon mal befördert."), (P(2), "Ja, genau. Mal eben kurz befördert.", unc("Shop name omitted")),
 (I, "Was hast du heute vor?"), (P(3), "Ich habe heute gar nichts vor."), (I, "Echt? Das ist ja toll! So ein bisschen wie Loriot, der einfach im Sessel sitzt und sagt: Ich mache nichts."), (P(3), "Ist herrlich."),
 (P(3), "Ich habe heute das erste Mal seit, glaube ich, einem halben Jahr gar nichts vor."), (I, "Und was hast du bis jetzt gemacht? Warst ein bisschen shoppen?"), (P(3), "Genau, ich war ein bisschen einkaufen. Und jetzt was essen. Und ich lasse es mir einfach gut gehen, ne?"),
 (I, "Wie lange arbeitest du hier schon?"), (P(4), "Bisschen länger als ein Jahr."), (I, "Und machst du das hauptberuflich?"), (P(4), "Nein, ich bin Studentin."), (I, "Was studierst du denn?"), (P(4), "Jura."), (I, "Oh, möchtest du mal Richterin werden?"),
 (P(4), "Richtig, da hat man viel Zeit zum Golfspielen nebenbei."), (I, "Ja, oder für andere Dinge. Es scheint der einzige Grund zu sein, warum irgendjemand in Münster Richter werden will oder Jura studiert. Ich habe nämlich schon so einige von deiner Sorte getroffen, die Richter werden wollen, damit sie Golf spielen können."),
 (P(4), "Meistens wollen das ja die Frauen werden, nicht die Männer. Die Männer wollen meistens in die freie Wirtschaft, wegen des Geldes.", unc("ASR: 'wegen die Geld'")), (I, "Und du willst natürlich nur Gutes tun."), (P(4), "Nein, ich möchte kein Geld. Ich möchte nur richten."),
 (I, "Was studierst du denn?"), (P(5), "Geschichte und Niederlandistik."), (I, "Niederlandistik! Das ist ja krass. Sprich doch mal ein bisschen Niederländisch für uns!"), (P(5), "Nee."),
 (I, "Wo kommt ihr denn her? Bestimmt aus den Niederlanden."), (P(6), "Ja, ja. Ich habe gerade Ferien."), (I, "Ah, cool. Ich habe gerade eine angehende Niederländischlehrerin getroffen. Die möchte den Deutschen Niederländisch beibringen. Was ja Sinn macht, weil die Niederländer alle Deutsch sprechen."), (P(6), "Na ja, nicht alle."),
 (I, "Wie kommt das, dass dort alle Deutsch lernen?"), (P(6), "Der Unterricht ist gut in den Niederlanden.", unc("Non-native speaker; ASR: 'Das Unterricht Deutsch lernen. Das Unterricht ist gut in Niederlanden.'")),
 (I, "Wie lange lernst du denn schon Deutsch?"), (P(6), "Etwa zwei oder drei Jahre jetzt."), (I, "Zwei, drei Jahre erst? Dafür sprichst du aber sehr gut."), (P(6), "Ah, danke."),
 (I, "Studierst du auch hier? Was studierst du denn?"), (P(7), "Physik und Niederländisch."), (I, "Was ist hier eigentlich los? Ich treffe nur Jurastudierende und Niederlandistikstudierende, und Niederländer habe ich auch schon getroffen."),
 (I, "Na gut, dann grüßt einfach alle auf Holländisch!"), (P(6), "Groetjes allemaal!", unc("Dutch: 'greetings to everyone'; ASR: 'Groute allemal'")),
 (I, "Was kochst du als Erstes in der neuen Küche?"), (P(1), "Wahrscheinlich Spaghetti."), (I, "Wo kommt die Küche denn her? War die teuer?"), (P(1), "Es geht. Sie war erschwinglich.", unc("Shop name omitted")),
 (I, "Ich habe einen Schrank von da. Der ist so schlecht, dass ich beim letzten Umzug kurz davor war, ihn wirklich auf die Straße zu stellen und einfach einmal dagegenzutreten, weil der immer auseinanderfällt."), (P(1), "Vielleicht liegt's an der Montage."),
 (I, "Ja, das kann wirklich sein, weil ich den Schrank natürlich auch selbst zusammengebaut habe. Und du lässt zusammenbauen."), (P(1), "Da fehlen mir im Moment noch die finanziellen Mittel.", unc("Speaker attribution uncertain")), (I, "Ja, vielleicht kommt das noch. Und Glück in der Liebe, ne?"), (I, "Schönen Tag noch!"), (P(1), "Euch auch."),
 (I, "Studiert ihr Musik, oder könnt ihr das einfach so?"), (P(8), "Nee, wir können das einfach so. Wir machen das halt gern als Hobby und studieren aber quasi was anderes, das nichts damit zu tun hat."),
 (P(8), "Ich mache eine Ausbildung zur Ergotherapeutin, und Vera studiert Biodiversität."), (I, "Cool. Und wie lange spielst du schon Harfe?"), (P(8), "Ich spiele, seit ich acht bin, also jetzt seit 13 Jahren ungefähr.", unc("ASR: 'Hafe'")),
 (I, "Okay, dann sagt noch mal tschüss zu unserem Easy-German-Publikum!"), (P(8), "Okay, tschüss! Bis bald! Ciao!"),
]
for a in [(0, "(whole video)", "(edited)", "Early episode in Münster; auto-generated captions of fair quality. Shop/brand names omitted; music breaks removed.", "medium"),
          (60, "Hallo. Was?", "(omitted)", "Fragment", "low"), (98, "Massimouti", "(omitted)", "Shop name omitted", "high"), (115, "geil", "toll", "Colloquial word softened in host's line", "medium"),
          (245, "Mit welcher Motivationstudierst du niederländisch? Wie man halt studiert, ne? Und sprichst du auch schon Deutsch oder noch nicht? Nein. Jawohl. Nein. Nicht. Nicht.", "(omitted)", "Confused exchange omitted", "low"),
          (256, "No deout in Nederlands.", "(omitted)", "Unclear Dutch fragment", "low"), (269, "von Poco … Ist die Po aber eine sehr schöne hochwertige", "(omitted)", "Brand name omitted", "high"),
          (277, "Der ist so scheiße", "Der ist so schlecht", "Vulgar word softened", "medium"), (301, "nur eins. Genau. Siehst du? Me an.", "(omitted)", "Unclear fragment", "low"),
          (348, "Ich hatte 8 Jahre Gang Unterricht. … in Sardin Echt?", "(omitted)", "Unclear answer during music", "low")]:
    c.log(*a)
V = c.vocab
V("sich bedanken bei", "Verb, reflexiv", "to thank", "Erst mal muss ich mich bei euch bedanken.", "Ich bedanke mich bei Ihnen für die Hilfe.", group="Höflichkeit", forms="bedankt sich – hat sich bedankt", note="für + Akk.")
V("bitten um", "Verb + Akk.", "to ask for", "Ich habe in der letzten Folge darum gebeten", "Darf ich Sie um Hilfe bitten?", group="Höflichkeit", forms="bittet – hat gebeten")
V("abstimmen", "Verb, trennbar", "to vote", "dass ihr für mich abstimmt", "Wir stimmen über den Plan ab.", group="Medien", forms="stimmt ab – hat abgestimmt", note="die Abstimmung")
V("Wettbewerb", "Nomen", "competition", "weil ich so einen Wettbewerb gewinnen wollte", "Sie hat den Wettbewerb gewonnen.", article="der", plural="die Wettbewerbe", group="Medien")
V("vorhaben", "Verb, trennbar", "to plan, to intend", "was sie heute so vorhaben", "Was hast du am Wochenende vor?", group="Pläne", forms="hat vor – hat vorgehabt")
V("aufbauen", "Verb, trennbar", "to assemble, to set up", "Heute wird meine Küche aufgebaut.", "Wir bauen das Zelt auf.", group="Wohnen", forms="baut auf – hat aufgebaut")
V("handwerklich", "Adj.", "manual, practical (crafts)", "weil ich handwerklich völlig unbegabt bin", "Er ist handwerklich sehr geschickt.", group="Eigenschaften", note="das Handwerk")
V("unbegabt", "Adj.", "untalented", "weil ich handwerklich völlig unbegabt bin", "Ich bin völlig unbegabt im Zeichnen.", group="Eigenschaften", note="Gegenteil: begabt")
V("umziehen", "Verb, trennbar", "to move (house)", "Weil ich umgezogen bin.", "Wir ziehen nächsten Monat um.", group="Wohnen", forms="zieht um – ist umgezogen", note="der Umzug")
V("Trennung", "Nomen", "separation, break-up", "Aufgrund einer Trennung.", "Nach der Trennung war sie traurig.", article="die", plural="die Trennungen", group="Beziehungen", note="sich trennen")
V("aufgrund", "Präp. + Gen.", "due to, because of", "Aufgrund einer Trennung.", "Aufgrund des Wetters fällt das Spiel aus.", group="Sprache", note="formell; = wegen")
V("Schaufenster", "Nomen", "shop window", "Ich stehe im Schaufenster.", "Im Schaufenster liegen schöne Schuhe.", article="das", plural="die Schaufenster", group="Arbeit")
V("dekorieren", "Verb", "to decorate", "Ich habe heute das Fenster dekoriert", "Wir dekorieren den Tisch mit Blumen.", group="Arbeit", forms="dekoriert – hat dekoriert", note="die Dekoration")
V("Jubiläum", "Nomen", "anniversary", "die hatten wir beim Jubiläum drin", "Die Firma feiert ihr 50-jähriges Jubiläum.", article="das", plural="die Jubiläen", group="Arbeit")
V("Filialleitung", "Nomen", "branch management, store manager", "Ich arbeite, genau, als Filialleitung.", "Die Filialleitung ist heute nicht da.", article="die", plural="die Filialleitungen", level="extra", group="Arbeit", note="die Filiale")
V("befördern", "Verb", "to promote", "Ah, hast dich also schon mal befördert.", "Sie wurde zur Chefin befördert.", group="Arbeit", forms="befördert – hat befördert", note="die Beförderung")
V("herrlich", "Adj.", "wonderful, glorious", "Ist herrlich.", "Das Wetter ist heute herrlich!", group="Gefühle")
V("es sich gut gehen lassen", "Ausdruck", "to treat oneself, to enjoy oneself", "Und ich lasse es mir einfach gut gehen, ne?", "Im Urlaub lassen wir es uns gut gehen.", level="expression", group="Freizeit")
V("hauptberuflich", "Adj.", "as one's main job, full-time", "Und machst du das hauptberuflich?", "Er ist hauptberuflich Lehrer.", group="Arbeit", note="Gegenteil: nebenberuflich")
V("Jura", "Nomen", "law (subject)", "Jura.", "Sie studiert Jura in Münster.", article="(ohne Artikel)", plural="(kein Plural)", group="Studium")
V("freie Wirtschaft", "Ausdruck", "private sector", "Die Männer wollen meistens in die freie Wirtschaft", "In der freien Wirtschaft verdient man mehr.", level="expression", group="Arbeit")
V("angehend", "Adj.", "prospective, future", "eine angehende Niederländischlehrerin", "Er ist angehender Arzt.", group="Studium")
V("beibringen", "Verb, trennbar + Dat.", "to teach", "Die möchte den Deutschen Niederländisch beibringen.", "Mein Vater hat mir Schwimmen beigebracht.", group="Lernen", forms="bringt bei – hat beigebracht")
V("erschwinglich", "Adj.", "affordable", "Sie war erschwinglich.", "Die Wohnungen hier sind noch erschwinglich.", group="Geld")
V("auseinanderfallen", "Verb, trennbar", "to fall apart", "weil der immer auseinanderfällt", "Das alte Buch fällt auseinander.", group="Wohnen", forms="fällt auseinander – ist auseinandergefallen")
V("zusammenbauen", "Verb, trennbar", "to assemble", "weil ich den Schrank natürlich auch selbst zusammengebaut habe", "Kannst du mir helfen, das Regal zusammenzubauen?", group="Wohnen", forms="baut zusammen – hat zusammengebaut")
V("finanzielle Mittel", "Ausdruck", "financial means", "Da fehlen mir im Moment noch die finanziellen Mittel.", "Für die Reise fehlen mir die finanziellen Mittel.", level="expression", group="Geld")
V("Ausbildung", "Nomen", "vocational training", "Ich mache eine Ausbildung zur Ergotherapeutin", "Nach der Schule macht er eine Ausbildung.", article="die", plural="die Ausbildungen", group="Studium", note="eine Ausbildung zum / zur … machen")
c.grammar_new("lassen_passiv", "etwas machen lassen und Vorgangspassiv", "Having something done: lassen and the passive",
 "If you don't do something yourself but someone else does it for you, use lassen + infinitive: Ich lasse meine Küche aufbauen. Du lässt zusammenbauen. The same idea in the passive (werden + Partizip II) focuses on the action, not on the person: Heute wird meine Küche aufgebaut. The person who does it is often unknown or unimportant.",
 {"head": ["Form", "Struktur", "Beispiel"], "rows": [["selbst machen", "Subjekt + Verb", "Ich baue die Küche auf."], ["machen lassen", "lassen + Infinitiv", "Ich lasse die Küche aufbauen."], ["Passiv", "werden + Partizip II", "Die Küche wird aufgebaut."], ["Perfekt (lassen)", "haben + lassen + Inf.", "Ich habe die Küche aufbauen lassen."]]},
 ["Heute wird meine Küche aufgebaut.", "Du lässt aufbauen?", "Und du lässt zusammenbauen."],
 ["Ich lasse mir die Haare schneiden.", "Das Auto wird morgen repariert.", "Wir haben die Wohnung streichen lassen."],
 "In the Perfekt, lassen stays in the infinitive: Ich habe die Küche aufbauen lassen (not: gelassen).",
 [{"q": "Ich mache es nicht selbst: Ich ___ die Küche aufbauen.", "a": "lasse"}, {"q": "Die Küche ___ heute aufgebaut. (Passiv)", "a": "wird"}, {"q": "Ich habe den Schrank aufbauen ___.", "a": "lassen"}])
c.grammar_lib("trennbare_verben_ab", ["was sie heute so vorhaben", "Was hast du heute vor?", "Ich habe heute gar nichts vor."],
 new=["Was hast du morgen vor?", "Wir ziehen im Mai um.", "Er baut den Schrank selbst zusammen."],
 note="Separable verbs in this chapter: vorhaben, aufbauen, umziehen, abstimmen, beibringen, zusammenbauen, auseinanderfallen. In the main clause, the prefix goes to the end.",
 title_en="Review: separable verbs (vorhaben, umziehen, aufbauen)")
c.grammar_lib("genitiv", ["Aufgrund einer Trennung.", "Die Männer wollen meistens in die freie Wirtschaft, wegen des Geldes."],
 new=["Aufgrund des Regens bleiben wir zu Hause.", "Wegen des Umzugs habe ich keine Zeit.", "Während des Studiums hat sie gejobbt."],
 note="aufgrund and wegen take the genitive in standard German (aufgrund einer Trennung, wegen des Geldes). In spoken German, wegen + dative is common: wegen dem Geld.",
 title_en="Review: aufgrund / wegen + genitive")
t = c.t
c.write(
 title_de="Was hast du heute vor?", title_en="What are you doing today?",
 hook="On a grey day in Münster, Easy German asks people about their plans: a man is having his new kitchen assembled after a break-up, a shop assistant decorates the window, a law student wants to be a judge 'for the golf', and two young women play the harp in the street.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über meine Pläne für den Tag sprechen.", "en": "I can talk about my plans for the day."},
  {"de": "Ich kann sagen, was ich selbst mache und was ich machen lasse.", "en": "I can say what I do myself and what I have done."},
  {"de": "Ich kann trennbare Verben wie vorhaben und umziehen verwenden.", "en": "I can use separable verbs like vorhaben and umziehen."},
  {"de": "Ich kann Gründe mit aufgrund und wegen angeben.", "en": "I can give reasons with aufgrund and wegen."}],
 toc={"kommunikation": ["nach Plänen fragen", "sich bedanken", "über Arbeit und Studium sprechen"], "wortschatz": ["Pläne und Alltag", "Wohnen und Umzug", "Arbeit und Studium"], "grammatik": ["machen lassen und Passiv", "trennbare Verben", "aufgrund / wegen + Genitiv"], "aussprache": ["Der Wortakzent bei trennbaren Verben"], "landeskunde": "Loriot – ein deutscher Humorist", "film": "What are you doing today?"},
 meet_episode={"intro": "An early episode in Münster: after thanking viewers for voting in a film competition (she won new camera equipment), the host asks people what they are doing today.",
  "speakers": [], "format": "Street interviews and a little street music.",
  "before_watch": ["What are you doing today?", "Do you assemble furniture yourself?", "What would you do on a day with no plans?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What does the host thank the viewers for?", "options": ["For voting – she won a competition", "For buying a book", "For watching 100 videos"], "answer": 0},
   {"q": "Which subjects do many people study?", "options": ["Law and Dutch studies", "Medicine and art", "Physics only"], "answer": 0},
   {"q": "Which instrument is played at the end?", "options": ["The harp", "The violin", "The piano"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why does Person 1 not build the kitchen himself?", "options": ["He is not good with his hands", "He has no time", "He has a broken arm"], "answer": 0, "t": t("unbegabt")},
   {"q": "Why did Person 1 move?", "options": ["Because of a break-up", "Because of a new job", "Because of the rent"], "answer": 0, "t": t("Trennung")},
   {"q": "What did Jana do today?", "options": ["She decorated the shop window", "She went shopping", "She studied"], "answer": 0, "t": t("dekoriert")},
   {"q": "Why do Dutch people speak good German, according to Person 6?", "options": ["Good teaching at school", "German TV", "Family"], "answer": 0, "t": t("Unterricht")},
   {"q": "How long has Person 8 played the harp?", "options": ["About 13 years", "Two years", "Since last summer"], "answer": 0, "t": t("13 Jahren")}]}},
 vocab_map={"title": "Was hast du vor?", "groups": [
   {"label": "Pläne und Alltag", "items": ["vorhaben", "es sich gut gehen lassen", "herrlich", "sich bedanken bei", "bitten um", "abstimmen", "der Wettbewerb"]},
   {"label": "Wohnen und Umzug", "items": ["aufbauen", "umziehen", "die Trennung", "aufgrund", "erschwinglich", "auseinanderfallen", "zusammenbauen", "finanzielle Mittel", "handwerklich", "unbegabt"]},
   {"label": "Arbeit", "items": ["das Schaufenster", "dekorieren", "das Jubiläum", "die Filialleitung", "befördern", "hauptberuflich", "freie Wirtschaft"]},
   {"label": "Studium", "items": ["Jura", "angehend", "beibringen", "die Ausbildung"]}]},
 pronunciation={"focus": "Wortakzent bei trennbaren und untrennbaren Verben", "explanation": "Separable verbs are stressed on the prefix: VORhaben, AUFbauen, UMziehen, ABstimmen, BEIbringen. Inseparable prefixes (be-, ver-, er-, ent-, zer-, ge-) are never stressed: beFÖRdern, beDANken, erFÜLlen. This also tells you whether there is a ge- in the participle: AUFgebaut but beFÖRdert.",
  "items": [{"de": "vorhaben", "note": "VOR-ha-ben"}, {"de": "umziehen", "note": "UM-zie-hen"}, {"de": "befördern", "note": "be-FÖR-dern"}, {"de": "beibringen", "note": "BEI-brin-gen"}],
  "task": "Sagen Sie: „Was hast du heute vor? – Ich ziehe um und baue meine Küche auf.“"},
 real_life=[{"title": "Am Telefon", "context": "Zwei Freundinnen planen den Tag. / Two friends plan the day.", "lines": [
   {"speaker": "Mira", "text": "Hey! Was hast du heute vor?"}, {"speaker": "Sanne", "text": "Heute wird mein neues Bett geliefert. Ich lasse es auch gleich aufbauen."},
   {"speaker": "Mira", "text": "Du baust es nicht selbst zusammen?"}, {"speaker": "Sanne", "text": "Nein, ich bin handwerklich völlig unbegabt! Und du?"},
   {"speaker": "Mira", "text": "Ich habe gar nichts vor. Ich lasse es mir einfach gut gehen."}]},
  {"title": "Im Laden", "context": "Ein Kunde und eine Verkäuferin. / A customer and a sales assistant.", "lines": [
   {"speaker": "Kunde", "text": "Die Dekoration im Schaufenster ist toll! Haben Sie das gemacht?"}, {"speaker": "Verkäuferin", "text": "Ja, danke! Wir feiern unser Jubiläum: zehn Jahre."},
   {"speaker": "Kunde", "text": "Herzlichen Glückwunsch! Arbeiten Sie hauptberuflich hier?"}, {"speaker": "Verkäuferin", "text": "Nein, nebenbei. Ich studiere Jura."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["vorhaben", "to plan"], ["umziehen", "to move house"], ["die Trennung", "break-up"], ["das Schaufenster", "shop window"], ["befördern", "to promote"], ["erschwinglich", "affordable"], ["beibringen", "to teach"], ["der Wettbewerb", "competition"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Pläne", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was gewinnt die Moderatorin?", "options": ["ein Kameraequipment", "eine Reise", "Geld"], "answer": 0, "explain": "„… ein total tolles Kameraequipment.“", "t": t("Kameraequipment")},
   {"q": "Was hat Person 3 heute vor?", "options": ["gar nichts", "arbeiten", "umziehen"], "answer": 0, "explain": "„Ich habe heute gar nichts vor.“", "t": t("gar nichts vor")},
   {"q": "Was studiert Person 5?", "options": ["Geschichte und Niederlandistik", "Jura", "Physik"], "answer": 0, "explain": "„Geschichte und Niederlandistik.“", "t": t("Geschichte")},
   {"q": "Was kocht Person 1 als Erstes in der neuen Küche?", "options": ["Spaghetti", "Suppe", "Pizza"], "answer": 0, "explain": "„Wahrscheinlich Spaghetti.“", "t": t("Spaghetti")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Über 600 Leute haben für die Moderatorin abgestimmt.", "answer": True, "explain": "„… über 600 Leute …“", "t": t("über 600 Leute")},
   {"q": "Person 4 arbeitet hauptberuflich im Laden.", "answer": False, "explain": "„Nein, ich bin Studentin.“", "t": t("ich bin Studentin")},
   {"q": "Person 6 lernt seit zehn Jahren Deutsch.", "answer": False, "explain": "„Etwa zwei oder drei Jahre …“", "t": t("zwei oder drei Jahre")},
   {"q": "Die beiden Musikerinnen studieren Musik.", "answer": False, "explain": "„… studieren aber quasi was anderes …“", "t": t("als Hobby")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "lassen oder Passiv", "instruction_de": "Ergänzen Sie lasse, lässt, wird oder lassen.", "instruction_en": "Fill in.", "items": [
   {"q": "Heute ___ meine Küche aufgebaut.", "answers": ["wird"], "explain": "Passiv: werden + Partizip II."},
   {"q": "Du ___ die Küche aufbauen?", "answers": ["lässt"], "explain": "du lässt."},
   {"q": "Ich ___ mir die Haare schneiden.", "answers": ["lasse"], "explain": "ich lasse."},
   {"q": "Wir haben die Wohnung streichen ___.", "answers": ["lassen"], "explain": "Perfekt: haben + Inf. + lassen."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Trennbare Verben", "instruction_de": "Ergänzen Sie das Präfix.", "instruction_en": "Fill in the prefix.", "items": [
   {"q": "Was hast du heute ___?", "answers": ["vor"], "explain": "vorhaben."},
   {"q": "Wir ziehen nächste Woche ___.", "answers": ["um"], "explain": "umziehen."},
   {"q": "Sie bringt den Kindern Schwimmen ___.", "answers": ["bei"], "explain": "beibringen."},
   {"q": "Der Schrank fällt immer ___.", "answers": ["auseinander"], "explain": "auseinanderfallen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "aufgrund und wegen", "instruction_de": "Ergänzen Sie den Artikel im Genitiv.", "instruction_en": "Fill in the genitive article.", "items": [
   {"q": "Aufgrund ___ Trennung ist er umgezogen. (eine)", "answers": ["einer"], "explain": "feminin: einer."},
   {"q": "Wegen ___ Geldes. (das)", "answers": ["des"], "explain": "neutral: des + -es."},
   {"q": "Aufgrund ___ Wetters bleiben wir zu Hause. (das)", "answers": ["des"], "explain": "des Wetters."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["heute", "Was", "du", "vor?", "hast"], "answer": "Was hast du heute vor?", "alt": []},
   {"words": ["aufbauen.", "Ich", "meine Küche", "lasse"], "answer": "Ich lasse meine Küche aufbauen.", "alt": []},
   {"words": ["umgezogen.", "Ich", "bin", "aufgrund einer Trennung"], "answer": "Ich bin aufgrund einer Trennung umgezogen.", "alt": ["Aufgrund einer Trennung bin ich umgezogen."]},
   {"words": ["gut gehen.", "Ich", "es mir", "lasse"], "answer": "Ich lasse es mir gut gehen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Ich bin handwerklich völlig unbegabt.“", "options": ["Ich kann nichts reparieren oder bauen.", "Ich arbeite nicht gern.", "Ich habe keine Werkzeuge."], "answer": 0, "explain": "unbegabt = ohne Talent.", "t": t("handwerklich")},
   {"q": "„Ich lasse es mir gut gehen.“", "options": ["Ich genieße die Zeit.", "Ich gehe gut zu Fuß.", "Mir geht es schlecht."], "answer": 0, "explain": "= es sich schön machen.", "t": t("gut gehen")},
   {"q": "„Die Küche war erschwinglich.“", "options": ["Sie war nicht zu teuer.", "Sie war sehr teuer.", "Sie war kaputt."], "answer": 0, "explain": "erschwinglich = bezahlbar.", "t": t("erschwinglich")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Tag", "instruction_de": "Schreiben Sie 80–100 Wörter: Was haben Sie heute oder am Wochenende vor? Was machen Sie selbst, was lassen Sie machen?", "instruction_en": "Write 80–100 words about your plans.",
   "items": [{"q": "Pläne – selbst machen / machen lassen – Freizeit"}],
   "model": "Am Samstag habe ich viel vor, denn ich bin letzten Monat umgezogen. Am Vormittag wird endlich mein neues Sofa geliefert. Ich lasse es aufbauen, weil ich handwerklich nicht sehr begabt bin. Das Regal für das Wohnzimmer baue ich aber selbst zusammen – hoffentlich fällt es nicht auseinander! Am Nachmittag gehe ich zum Friseur und lasse mir die Haare schneiden. Am Sonntag habe ich gar nichts vor. Dann lasse ich es mir einfach gut gehen: Ich schlafe lange, koche Spaghetti und lese ein Buch."}],
 speaking_mission={"goal": "Umfrage: Was hast du heute / am Wochenende vor? Fragen Sie drei Personen. / Ask about plans.",
  "prep": ["Was hast du heute vor?", "Machst du das selbst oder lässt du es machen?", "Wann hast du mal gar nichts vor?"],
  "starters": ["Was hast du heute vor?", "Ich lasse … machen.", "Heute wird … geliefert / aufgebaut.", "Ich habe gar nichts vor.", "Ich lasse es mir gut gehen."],
  "checklist": ["I used vorhaben.", "I used lassen + infinitive.", "I used one passive sentence.", "I asked follow-up questions."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Was hast du heute ___?", "a": "vor"}, {"q": "Ich ___ die Küche aufbauen. (nicht selbst)", "a": "lasse"}, {"q": "Die Küche ___ aufgebaut. (Passiv)", "a": "wird"},
   {"q": "Perfekt von „umziehen“?", "a": "ist umgezogen"}, {"q": "aufgrund + Kasus?", "a": "Genitiv"}, {"q": "Was bedeutet „erschwinglich“?", "a": "bezahlbar, nicht zu teuer"}, {"q": "Gegenteil von „hauptberuflich“?", "a": "nebenberuflich"}],
  "can_do": ["I can talk about my plans.", "I can say what I have done for me.", "I can use separable verbs.", "I can give reasons with aufgrund / wegen."]},
 sprachmemo={"prompts": ["Was haben Sie heute vor?", "Was lassen Sie machen, was machen Sie selbst?", "Wann sind Sie zuletzt umgezogen? Wie war das?", "Was machen Sie an einem Tag ohne Pläne?"]},
 culture_note={"title": "Loriot – ein deutscher Humorist", "text": "Loriot (Vicco von Bülow, 1923–2011) is one of Germany's most beloved humorists. His TV sketches from the 1970s, often about everyday misunderstandings, marriage and bourgeois life, are still quoted today. In the famous sketch 'Feierabend', a husband sits in his armchair and insists to his wife that he just wants to sit there and do nothing – 'Ich möchte nur hier sitzen.' That is why the host compares a person with no plans to Loriot. Many of his phrases, such as 'Ein Klavier, ein Klavier!' or 'Früher war mehr Lametta', have become part of the German language."})
