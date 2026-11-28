"""ep087 – How to learn a new language? (with Luca Lampariello) | Easy German 138"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(87, "ZqObBG-NYPI", "How to learn a new language? (with Luca Lampariello) | Easy German 138", 527, ads=[(500, 527, "Patreon support plug")])
H, L, P = "Cari", "Luca", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Leute, und herzlich willkommen zurück bei Easy German! Diese Woche sind wir frisch, ganz frisch wieder hier in Berlin auf der Straße, und bei uns ist Luca. Hallo, Luca!"), (L, "Hallo!"),
 (H, "Luca ist ein sehr bekannter Polyglott, das kann man sagen, und sein Blog heißt „The Polyglot Dream“. Luca, wie viele Sprachen sprichst du?"), (L, "13."), (H, "Verrückte Sache! Wir haben heute schon einige Sprachen gehört von ihm, und er spricht wirklich alle Sprachen fließend, das ist das Krasse dabei. Welche Sprachen sprichst du? Kannst du die ganz schnell aufzählen?"),
 (L, "Ja. Meine Muttersprache ist Italienisch. Dann spreche ich Englisch, Französisch, Deutsch, Spanisch, Holländisch, Schwedisch, Russisch, Portugiesisch, Chinesisch – oder „Chinesisch“, sagt man in Deutschland –, Japanisch, Polnisch, und ich lerne auch Ungarisch. Ich würde überhaupt nicht sagen, dass ich die Sprache fließend kann, aber ich kann die Sprache schon benutzen."),
 (H, "Dein Deutsch ist auf jeden Fall ziemlich gut. Und Luca hat einige Methoden. Also seine Spezialität ist wirklich, Methoden zu entwickeln und Methoden auch zu testen, um Sprachen zu lernen. Und das werden wir jetzt hier auf der Straße heute mal fragen: Wie lernen Menschen eine Fremdsprache? Welche Methoden benutzen sie? Wir gehen mal los. Los geht's!"),
 (L, "Sprechen Sie andere Sprachen?"), (P(1), "Ja, Französisch und Englisch."), (L, "Mit welchen Methoden haben Sie das gelernt?"), (P(1), "Meine Frau ist Französin.", unc("A joke before the answer omitted")), (L, "Ach so!"),
 (L, "Sprichst du auch andere Fremdsprachen?"), (P(2), "Ja, halt die klassischen, die man in der Schule lernt: Englisch, Französisch habe ich gelernt, und Spanisch."), (L, "Hast du vor, auch andere Fremdsprachen zu lernen, oder ist es schon genug?"), (P(2), "Ich würde total gerne BKS lernen, aber ich habe noch nie die Zeit gefunden."),
 (L, "Wie lernt man am besten eine Fremdsprache?"), (P(3), "Im Ausland zu leben. Also hier will ich mein Deutsch verbessern, deswegen bin ich hier. Dann kann man die Umgangssprache lernen. Und eigentlich immer so viele Wörter auswendig lernen, wie man kann. Und vielleicht irgendwelche Post-its zum Beispiel ans Fenster kleben, was „Fenster“ auf der Sprache bedeutet, die du lernen möchtest.", unc("Non-native speaker; lightly smoothed")),
 (L, "Hast du das schon gemacht? Deine ganze Wohnung ist mit gelben Post-its?"), (L, "Und falls du die Zeit findest: Würdest du in eine Schule gehen, oder würdest du dir die Sprache ganz selbst beibringen?"),
 (P(4), "Am liebsten würde ich in ein Land gehen, wo diese Sprache gesprochen wird, weil ich glaube, dass es am allereinfachsten ist, im direkten Kontakt mit Menschen im Alltag Sprachen zu lernen."), (P(5), "Ich glaube, die Hauptsache ist, dass man motiviert ist. Das ist das Wichtigste."),
 (P(6), "Ich glaube, das Allerwichtigste ist, dass man einfach spricht. Also ich glaube, es könnte sogar schneller gehen, wenn man einfach jetzt in irgendein Land reist, wo man überhaupt keine Ahnung hat, wie die Sprache funktioniert, und einfach dort mit den Leuten in Kontakt tritt. Es geht wahrscheinlich schneller, als wenn man sich zu Hause mit dem Vokabelheft hinsetzt, würde ich mal vermuten."),
 (H, "Wir haben gerade zwei Easy-German-Zuschauer getroffen, und Luca hat sofort losgeredet, auf Chinesisch. Und Koreanisch sprichst du auch?"), (L, "Nein, Japanisch, aber Koreanisch nein, leider nicht."), (H, "Kannst ja nicht alles, ne?"),
 (L, "Und hast du eine bestimmte Methode, die du noch benutzt, oder einfach nur zuhören und sprechen?"), (P(7), "Zuhören und sprechen, aber auch die Verben konjugieren."), (L, "Verben konjugieren?"), (P(7), "Ja, so richtig wie in der Schule: Ich bin, du bist, er ist. Und dann alles, was man lernt, im Alltag benutzen."),
 (H, "Luca, du hast ja eben die Leute gefragt, ob sie in eine Schule gehen würden oder ob sie daran glauben, dass sie selber Sprachen lernen. Woran glaubst du denn?"),
 (L, "Weil ich glaube, dass die beste Weise, eine Sprache zu lernen, ist, sich selbst die Sprache beizubringen, deswegen frage ich die ganze Zeit. Du kannst auf jeden Fall in eine Schule gehen, aber ich glaube, es kann auch schneller gehen, wenn du dir selbst die Sprache beibringst."),
 (H, "Du warst nie in einer Schule?"), (L, "Um eine Fremdsprache zu lernen? Nein."),
 (P(8), "Ich habe in der Schule Englisch und Latein gelernt, und es war nicht so, dass es mich so begeistert hat. Ich glaube, dass der Sprachunterricht in der Schule schon einfach ein bisschen falsch aufgebaut ist, oder schwierig zu machen ist. Weil, glaube ich, das Wichtigste ist, die Sprache zu sprechen und vielleicht auch einfach Erfahrungen zu sammeln in dem Land, wo die Sprache die Muttersprache ist. Die Sprache in Kommunikation zu sprechen und nicht aus dem Lehrbuch."),
 (H, "Du hast ja 13 Sprachen erfolgreich selber gelernt. Da frage ich mich natürlich: Wie hast du das gemacht? Und du hast ja auch selber Methoden entwickelt. Kannst du mal so ein Beispiel sagen, so einen Insider-Tipp von Luca?"),
 (L, "Also, das erste Mal, dass ich mir eine Fremdsprache selbst beigebracht habe, das war mit Deutsch. Und ich wusste nicht, wie ich die Grammatik lernen sollte, und dann habe ich einfach gedacht: Okay, es muss eine Methode geben. Und dann habe ich diese Methode gefunden: Das ist eine Übersetzung."),
 (L, "Also, ich übersetze zum Beispiel, um Deutsch zu lernen, Texte aus dem Deutschen ins Italienische und danach aus dem Italienischen ins Deutsche. Und das hat mir dabei geholfen, die Sprache zu entwickeln. Das heißt, nicht mit den Leuten zu reden, sondern die Strukturen der Sprache zu lernen, zu erwerben. Und danach habe ich natürlich auch im Laufe der Zeit die Sprache benutzt, um mit den Leuten zu reden."),
 (P(9), "Ich glaube, die beste Methode, um eine Sprache zu lernen, ist, mit Leuten zu quatschen."), (H, "Mit Leuten zu reden. Aber das klingt ganz einfach."), (P(9), "Ja, es ist einfach, wenn man eine Sprache schon ein bisschen spricht."),
 (P(10), "Also, ich habe eine Freundin, die lernt selbstständig Koreanisch und Chinesisch. Chinesisch in der Schule, glaube ich, und Koreanisch bringt sie sich noch selber bei. Und ich mache jetzt meinen Arabisch-Sprachkurs bei einer Privatlehrerin, und das ist natürlich super."),
 (P(10), "Also ich finde, es ist schon wichtig, wenn man jemanden hat, der Muttersprachler ist, der einem das genauso beibringen kann, wie man das auch wirklich nutzt."), (L, "Und Arabisch lernst du seit …?"), (P(10), "Seit Oktober."), (L, "Warum?"), (P(10), "Na ja, ich möchte halt ganz gerne Arabistik studieren, und deswegen mache ich das."),
 (L, "Hast du vor, andere Fremdsprachen zu lernen? Vielleicht Italienisch?"), (P(11), "Mein Papa ist Italiener, aber ich kann es leider nicht."), (L, "Du bist schon in Italien gewesen?"), (P(11), "Ja, ja, klar."),
 (L, "Und du glaubst, um Italienisch zu lernen, solltest du in eine Schule gehen, oder kannst du dir einfach die Sprache beibringen?"), (P(11), "Ich glaube, wenn man dort lebt, ist es leichter. Einfach in Italien zu wohnen."), (L, "Und wo würdest du in Italien wohnen?"), (P(11), "Venedig. Da wohnt meine Oma."), (L, "Wow, eine tolle Stadt!"),
 (H, "So, das war's, liebe Leute, mit unserer Episode heute mit Luca hier auf der Straße in Berlin. Luca, wir haben uns total gefreut, dass du dabei warst. Das war super cool. Wann kommst du denn wieder nach Berlin?"), (L, "In drei Wochen."), (H, "Cool, dann müssen wir uns noch mal treffen."), (L, "Natürlich."),
 (H, "Wenn ihr mal gucken wollt, wie Luca wirklich lernt, dann guckt ihr einfach mal auf seinem Blog vorbei, und dort könnt ihr vielleicht noch ein paar Tipps lernen, wie man zumindest eine Sprache lernen kann. Kann ja nicht jeder 13 Sprachen lernen."),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode with polyglot Luca Lampariello as guest. Auto-generated captions of fair quality; non-native passages lightly smoothed.", "medium"),
          (86, "horizontal Entschuldigung einfach", "(omitted)", "Suggestive joke omitted", "medium"), (186, "mitm bokabelheft hinsetzt würde ich mal vermn", "mit dem Vokabelheft hinsetzt, würde ich mal vermuten", "ASR", "high"),
          (219, "werben konjugieren", "Verben konjugieren", "ASR", "high"), (312, "und jetzt reicht 12 12 ja viel weniger", "(omitted)", "Unclear joke", "low"),
          (369, "um mit den Leuten zu rinnen", "um mit den Leuten zu reden", "ASR", "high"), (453, "wenedig", "Venedig", "ASR", "high"), (476, "in D Wochen", "In drei Wochen", "ASR; number unclear", "low"),
          (482, "the polyglotdream.com", "(omitted)", "Website address omitted", "high")]:
    c.log(*a)
V = c.vocab
V("Polyglott", "Nomen", "polyglot", "Luca ist ein sehr bekannter Polyglott", "Ein Polyglott spricht viele Sprachen.", article="der", plural="die Polyglotten", level="extra", group="Sprachen", note="n-Deklination")
V("aufzählen", "Verb, trennbar", "to list, to enumerate", "Kannst du die ganz schnell aufzählen?", "Zählen Sie drei Beispiele auf.", group="Kommunikation", forms="zählt auf – hat aufgezählt")
V("entwickeln", "Verb", "to develop", "Methoden zu entwickeln", "Sie hat eine neue App entwickelt.", group="Lernen", forms="entwickelt – hat entwickelt", note="die Entwicklung")
V("Methode", "Nomen", "method", "Mit welchen Methoden haben Sie das gelernt?", "Welche Methode funktioniert für dich?", article="die", plural="die Methoden", group="Lernen")
V("Fremdsprache", "Nomen", "foreign language", "Wie lernen Menschen eine Fremdsprache?", "Englisch ist meine erste Fremdsprache.", article="die", plural="die Fremdsprachen", group="Sprachen")
V("vorhaben", "Verb, trennbar", "to plan, to intend", "Hast du vor, auch andere Fremdsprachen zu lernen", "Ich habe vor, Spanisch zu lernen.", group="Pläne", forms="hat vor – hat vorgehabt", note="Recycled from chapter 65")
V("Umgangssprache", "Nomen", "colloquial language", "Dann kann man die Umgangssprache lernen.", "Im Kurs lernen wir keine Umgangssprache.", article="die", plural="(kein Plural)", group="Sprachen")
V("auswendig lernen", "Ausdruck", "to learn by heart", "so viele Wörter auswendig lernen, wie man kann", "Ich lerne das Gedicht auswendig.", level="expression", group="Lernen")
V("kleben", "Verb", "to stick, to glue", "irgendwelche Post-its zum Beispiel ans Fenster kleben", "Klebe den Zettel an die Tür.", group="Lernen", forms="klebt – hat geklebt")
V("sich etwas beibringen", "Verb, reflexiv, trennbar", "to teach oneself something", "oder würdest du dir die Sprache ganz selbst beibringen?", "Ich habe mir Gitarre selbst beigebracht.", group="Lernen", forms="bringt sich bei – hat sich beigebracht")
V("Hauptsache", "Nomen", "the main thing", "Ich glaube, die Hauptsache ist, dass man motiviert ist.", "Hauptsache, du bist glücklich.", article="die", plural="die Hauptsachen", group="Meinung", note="Recycled from chapter 72")
V("in Kontakt treten mit", "Ausdruck", "to get in touch with", "und einfach dort mit den Leuten in Kontakt tritt", "Bitte treten Sie mit uns in Kontakt.", level="expression", group="Kommunikation")
V("Vokabelheft", "Nomen", "vocabulary notebook", "als wenn man sich zu Hause mit dem Vokabelheft hinsetzt", "Ich schreibe neue Wörter in mein Vokabelheft.", article="das", plural="die Vokabelhefte", group="Lernen")
V("vermuten", "Verb", "to suppose, to guess", "würde ich mal vermuten", "Ich vermute, er kommt später.", group="Denken", forms="vermutet – hat vermutet", note="die Vermutung")
V("losreden", "Verb, trennbar (ugs.)", "to start talking", "und Luca hat sofort losgeredet, auf Chinesisch", "Sie hat sofort losgeredet.", group="Kommunikation", forms="redet los – hat losgeredet")
V("begeistern", "Verb", "to inspire, to fill with enthusiasm", "es war nicht so, dass es mich so begeistert hat", "Das Buch hat mich begeistert.", group="Gefühle", forms="begeistert – hat begeistert", note="begeistert sein von")
V("aufbauen", "Verb, trennbar", "to structure, to build", "schon einfach ein bisschen falsch aufgebaut ist", "Der Kurs ist gut aufgebaut.", group="Lernen", forms="baut auf – hat aufgebaut")
V("Erfahrungen sammeln", "Ausdruck", "to gain experience", "und vielleicht auch einfach Erfahrungen zu sammeln in dem Land", "Im Praktikum sammle ich Erfahrungen.", level="expression", group="Lernen")
V("Lehrbuch", "Nomen", "textbook", "und nicht aus dem Lehrbuch", "Im Lehrbuch gibt es viele Übungen.", article="das", plural="die Lehrbücher", group="Lernen")
V("übersetzen", "Verb", "to translate", "Texte aus dem Deutschen ins Italienische", "Kannst du mir das übersetzen?", group="Sprachen", forms="übersetzt – hat übersetzt", note="die Übersetzung")
V("Struktur", "Nomen", "structure", "die Strukturen der Sprache zu lernen", "Die Struktur des Satzes ist kompliziert.", article="die", plural="die Strukturen", group="Grammatik")
V("erwerben", "Verb", "to acquire", "die Strukturen der Sprache zu lernen, zu erwerben", "Kinder erwerben Sprachen schnell.", group="Lernen", forms="erwirbt – hat erworben", note="der Spracherwerb")
V("im Laufe der Zeit", "Ausdruck", "over time", "im Laufe der Zeit die Sprache benutzt", "Im Laufe der Zeit wird es leichter.", level="expression", group="Zeit")
V("quatschen", "Verb (ugs.)", "to chat, to natter", "mit Leuten zu quatschen", "Wir haben stundenlang gequatscht.", group="Kommunikation", forms="quatscht – hat gequatscht")
V("selbstständig", "Adj.", "independent(ly)", "die lernt selbstständig Koreanisch", "Sie arbeitet sehr selbstständig.", group="Lernen")
V("Privatlehrerin", "Nomen", "private tutor (f)", "bei einer Privatlehrerin", "Meine Privatlehrerin kommt zweimal pro Woche.", article="die", plural="die Privatlehrerinnen", group="Lernen")
V("Muttersprachler", "Nomen", "native speaker", "der Muttersprachler ist", "Ich übe mit einem Muttersprachler.", article="der", plural="die Muttersprachler", group="Sprachen", note="die Muttersprachlerin")
V("Arabistik", "Nomen", "Arabic studies", "ich möchte halt ganz gerne Arabistik studieren", "Sie studiert Arabistik in Leipzig.", article="die", plural="(kein Plural)", level="extra", group="Studium")
c.grammar_lib("um_zu", ["um Sprachen zu lernen", "um Deutsch zu lernen", "um mit den Leuten zu reden"],
 new=["Ich übersetze Texte, um die Grammatik zu verstehen.", "Er lebt im Ausland, um die Sprache zu lernen.", "Ich klebe Zettel an die Möbel, um Wörter zu lernen."],
 note="Learning strategies are often described with um … zu: Ich mache X, um Y zu lernen.",
 title_en="Review: um die Sprache zu lernen")
c.grammar_new("superlativ_praedikativ", "am besten, am einfachsten – Superlativ als Prädikat", "Superlative after the verb: am besten",
 "After sein, gehen, lernen etc. the superlative takes the form am …sten: Wie lernt man am besten? Es ist am allereinfachsten, im Ausland zu lernen. Before a noun: der/die/das …ste: die beste Methode, das Wichtigste (noun). Intensify with aller-: am allereinfachsten, das Allerwichtigste. Irregular: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten.",
 {"head": ["Grundform", "am …sten", "der/die/das …ste"], "rows": [["gut", "am besten", "die beste Methode"], ["einfach", "am einfachsten", "der einfachste Weg"], ["wichtig", "am wichtigsten", "das Wichtigste"], ["gern", "am liebsten", "–"]]},
 ["Wie lernt man am besten eine Fremdsprache?", "dass es am allereinfachsten ist, im direkten Kontakt mit Menschen im Alltag Sprachen zu lernen", "Das ist das Wichtigste."],
 ["Am besten lernt man mit Muttersprachlern.", "Die beste Methode ist für mich das Übersetzen.", "Am liebsten würde ich in Italien wohnen."],
 "am + -sten after the verb; der/die/das + -ste before a noun or as a noun (das Wichtigste).",
 [{"q": "Wie lernt man am ___? (gut)", "a": "besten"}, {"q": "Das ist die ___ Methode. (gut)", "a": "beste"}, {"q": "Am ___ würde ich in Venedig wohnen. (gern)", "a": "liebsten"}])
c.grammar_lib("inf_zu", ["Hast du vor, auch andere Fremdsprachen zu lernen", "das Wichtigste ist, die Sprache zu sprechen", "sich selbst die Sprache beizubringen"],
 new=["Ich habe vor, Arabisch zu lernen.", "Es ist wichtig, viel zu sprechen.", "Ich versuche, mir Japanisch beizubringen."],
 note="vorhaben, … zu; Das Wichtigste ist, … zu; separable: beizubringen.",
 title_en="Review: Ich habe vor, … zu lernen")
t = c.t
c.write(
 title_de="Wie lernt man eine Sprache?", title_en="How to learn a new language",
 hook="Polyglot Luca Lampariello, who speaks 13 languages, asks Berliners how they learn foreign languages: living abroad, sticky notes on the window, conjugating verbs 'like at school', chatting with people, a private teacher – and Luca reveals his own method: translating texts back and forth.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann über Lernmethoden sprechen.", "en": "I can talk about learning methods."},
  {"de": "Ich kann sagen, wie man etwas am besten lernt.", "en": "I can say how best to learn something."},
  {"de": "Ich kann meine Sprachlernpläne beschreiben.", "en": "I can describe my language plans."},
  {"de": "Ich kann Schule und Selbststudium vergleichen.", "en": "I can compare school and self-study."}],
 toc={"kommunikation": ["Lernmethoden vergleichen", "Pläne äußern", "Tipps geben"], "wortschatz": ["Sprachen", "Lernen", "Kommunikation"], "grammatik": ["um … zu lernen", "am besten, das Wichtigste", "Ich habe vor, … zu …"], "aussprache": ["Sprachnamen und Nationalitäten"], "landeskunde": "Sprachenlernen nach der Schule: Volkshochschule", "film": "How to learn a new language? (with Luca Lampariello)"},
 meet_episode={"intro": "The Italian polyglot Luca Lampariello, who has developed his own methods for learning languages, visits Easy German in Berlin and asks people how they learn foreign languages.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Luca", "role": "guest, polyglot"}], "format": "Street interviews.",
  "before_watch": ["How do you learn new words?", "Is school or self-study better?", "Which language would you like to learn next?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "How many languages does Luca speak?", "options": ["13", "5", "20"], "answer": 0},
   {"q": "What is Luca's mother tongue?", "options": ["Italian", "German", "Spanish"], "answer": 0},
   {"q": "Which method do many people recommend?", "options": ["Speaking with people / living abroad", "Only reading grammar", "Watching TV only"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Which language would Person 2 like to learn?", "options": ["BKS (Bosnian/Croatian/Serbian)", "Chinese", "Swedish"], "answer": 0, "t": t("BKS")},
   {"q": "What does Person 3 suggest?", "options": ["Sticky notes on things at home", "Watching films", "A language app"], "answer": 0, "t": t("Post-its")},
   {"q": "What does Person 8 think about school lessons?", "options": ["They are a bit badly structured", "They are perfect", "They are too short"], "answer": 0, "t": t("falsch aufgebaut")},
   {"q": "What was Luca's first method for German?", "options": ["Translating texts back and forth", "Watching TV", "Singing songs"], "answer": 0, "t": t("Übersetzung")},
   {"q": "Why is Person 10 learning Arabic?", "options": ["She wants to study Arabic studies", "For holidays", "Her family is Arab"], "answer": 0, "t": t("Arabistik")}]}},
 vocab_map={"title": "Sprachen lernen", "groups": [
   {"label": "Sprachen", "items": ["der Polyglott", "die Fremdsprache", "die Umgangssprache", "der Muttersprachler", "übersetzen", "die Struktur", "die Arabistik"]},
   {"label": "Lernen", "items": ["die Methode", "entwickeln", "auswendig lernen", "kleben", "sich etwas beibringen", "das Vokabelheft", "aufbauen", "Erfahrungen sammeln", "das Lehrbuch", "erwerben", "selbstständig", "die Privatlehrerin"]},
   {"label": "Kommunikation", "items": ["aufzählen", "in Kontakt treten mit", "losreden", "quatschen"]},
   {"label": "Sonstiges", "items": ["vorhaben", "die Hauptsache", "vermuten", "begeistern", "im Laufe der Zeit"]}]},
 pronunciation={"focus": "Sprachnamen und Nationalitäten", "explanation": "Language names: Italienisch, Holländisch, Schwedisch, Russisch, Portugiesisch, Chinesisch, Japanisch, Polnisch, Ungarisch. In southern Germany and Austria, 'Chinesisch' is often pronounced with [k]: [kiˈneːzɪʃ]; in the north with the ich-sound [çiˈneːzɪʃ] – that is the joke Luca makes. Stress is usually before -isch.",
  "items": [{"de": "Chinesisch", "note": "[çiˈneːzɪʃ] / [kiˈneːzɪʃ]"}, {"de": "Portugiesisch", "note": "por-tu-GIE-sisch"}, {"de": "Holländisch", "note": "HOL-län-disch"}, {"de": "Ungarisch", "note": "UN-ga-risch"}],
  "task": "Zählen Sie auf: „Ich spreche Deutsch, Englisch und ein bisschen Chinesisch, und ich habe vor, Ungarisch zu lernen.“"},
 real_life=[{"title": "Im Sprachcafé", "context": "Zwei Lernende tauschen Methoden. / Two learners swap methods.", "lines": [
   {"speaker": "Mina", "text": "Wie lernst du eigentlich am besten neue Wörter?"}, {"speaker": "Erik", "text": "Ich klebe Post-its an alle Möbel. Und du?"},
   {"speaker": "Mina", "text": "Ich übersetze kurze Texte hin und her – so lerne ich die Strukturen."}, {"speaker": "Erik", "text": "Interessant! Aber das Wichtigste ist, glaube ich, mit Leuten zu quatschen."},
   {"speaker": "Mina", "text": "Stimmt. Deshalb sind wir ja hier!"}]},
  {"title": "Pläne", "context": "Zwei Freundinnen. / Two friends.", "lines": [
   {"speaker": "Ella", "text": "Hast du vor, noch eine Sprache zu lernen?"}, {"speaker": "Rosa", "text": "Ja, Italienisch. Mein Vater ist Italiener, aber ich kann es leider nicht."},
   {"speaker": "Ella", "text": "Willst du in eine Schule gehen oder dir die Sprache selbst beibringen?"}, {"speaker": "Rosa", "text": "Am liebsten würde ich ein halbes Jahr in Italien leben. Das ist am einfachsten."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Fremdsprache", "foreign language"], ["auswendig lernen", "to learn by heart"], ["übersetzen", "to translate"], ["sich beibringen", "to teach oneself"], ["das Lehrbuch", "textbook"], ["quatschen", "to chat"], ["erwerben", "to acquire"], ["der Muttersprachler", "native speaker"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Methoden", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie hat Person 1 Französisch gelernt?", "options": ["Seine Frau ist Französin.", "In der Schule.", "Mit einer App."], "answer": 0, "explain": "„Meine Frau ist Französin.“", "t": t("Französin")},
   {"q": "Was ist laut Person 5 die Hauptsache?", "options": ["motiviert sein", "viel Geld", "ein gutes Buch"], "answer": 0, "explain": "„… dass man motiviert ist.“", "t": t("motiviert")},
   {"q": "Was ist für Person 6 das Allerwichtigste?", "options": ["einfach sprechen", "Grammatik", "Vokabeln"], "answer": 0, "explain": "„… dass man einfach spricht.“", "t": t("einfach spricht")},
   {"q": "Wo würde Person 11 in Italien wohnen?", "options": ["in Venedig", "in Rom", "in Mailand"], "answer": 0, "explain": "„Venedig. Da wohnt meine Oma.“", "t": t("Venedig")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Luca spricht auch Koreanisch.", "answer": False, "explain": "„… Koreanisch nein, leider nicht.“", "t": t("Koreanisch nein")},
   {"q": "Person 7 konjugiert Verben wie in der Schule.", "answer": True, "explain": "„Ich bin, du bist, er ist.“", "t": t("du bist")},
   {"q": "Luca war für Fremdsprachen oft in einer Sprachschule.", "answer": False, "explain": "„Nein.“", "t": t("Um eine Fremdsprache zu lernen")},
   {"q": "Person 10 lernt Arabisch seit Oktober.", "answer": True, "explain": "„Seit Oktober.“", "t": t("Seit Oktober")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie am besten, am liebsten, beste oder Wichtigste.", "instruction_en": "Fill in.", "items": [
   {"q": "Wie lernt man am ___ eine Fremdsprache? (gut)", "answers": ["besten"], "explain": "am + -sten."},
   {"q": "Das ist das ___. (wichtig)", "answers": ["Wichtigste"], "explain": "das + -ste (Nomen)."},
   {"q": "Die ___ Methode ist das Übersetzen. (gut)", "answers": ["beste"], "explain": "die beste."},
   {"q": "Am ___ würde ich in ein Land gehen. (gern)", "answers": ["liebsten"], "explain": "gern – lieber – am liebsten."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "um … zu", "instruction_de": "Ergänzen Sie um oder zu.", "instruction_en": "Fill in um or zu.", "items": [
   {"q": "Ich übersetze Texte, ___ Deutsch zu lernen.", "answers": ["um"], "explain": "Zweck."},
   {"q": "… um mit den Leuten ___ reden.", "answers": ["zu"], "explain": "zu + Infinitiv."},
   {"q": "Ich lebe hier, ___ mein Deutsch zu verbessern.", "answers": ["um"], "explain": "Zweck."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Pläne", "instruction_de": "Ergänzen Sie vor, zu oder beizubringen.", "instruction_en": "Fill in.", "items": [
   {"q": "Hast du ___, andere Sprachen zu lernen?", "answers": ["vor"], "explain": "vorhaben."},
   {"q": "Ich habe vor, Ungarisch ___ lernen.", "answers": ["zu"], "explain": "zu + Infinitiv."},
   {"q": "Ich versuche, mir Koreanisch ___. (beibringen)", "answers": ["beizubringen"], "explain": "bei-zu-bringen."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["am besten", "Wie", "eine Fremdsprache?", "lernt man"], "answer": "Wie lernt man am besten eine Fremdsprache?", "alt": []},
   {"words": ["selbst beigebracht.", "Ich", "mir", "Deutsch", "habe"], "answer": "Ich habe mir Deutsch selbst beigebracht.", "alt": []},
   {"words": ["motiviert ist.", "Die Hauptsache ist,", "dass man"], "answer": "Die Hauptsache ist, dass man motiviert ist.", "alt": []},
   {"words": ["ins Italienische.", "Ich", "Texte", "übersetze"], "answer": "Ich übersetze Texte ins Italienische.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Luca hat sofort losgeredet.“", "options": ["Er hat sofort angefangen zu sprechen.", "Er ist weggegangen.", "Er hat geschwiegen."], "answer": 0, "explain": "losreden = anfangen zu sprechen.", "t": t("losgeredet")},
   {"q": "„mit Leuten in Kontakt treten“", "options": ["Kontakt aufnehmen", "auf Leute treten", "Leute vermeiden"], "answer": 0, "explain": "= Kontakt aufnehmen.", "t": t("in Kontakt tritt")},
   {"q": "„Strukturen erwerben“", "options": ["Strukturen lernen und beherrschen", "Strukturen kaufen", "Strukturen vergessen"], "answer": 0, "explain": "erwerben = sich aneignen.", "t": t("erwerben")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Meine Lernmethode", "instruction_de": "Schreiben Sie 80–100 Wörter: Wie lernen Sie Deutsch am besten? Welche Methoden funktionieren für Sie, welche nicht? Was haben Sie als Nächstes vor?", "instruction_en": "Write 80–100 words about your learning method.",
   "items": [{"q": "Methoden – was funktioniert – Pläne"}],
   "model": "Ich lerne Deutsch seit zwei Jahren, und inzwischen weiß ich, wie ich am besten lerne. Wörter auswendig lernen funktioniert für mich nicht so gut, aber ich klebe Post-its an Möbel und Türen – so sehe ich die Wörter jeden Tag. Am wichtigsten ist für mich aber, mit Muttersprachlern zu quatschen. Deshalb gehe ich einmal pro Woche in ein Sprachcafé. Die Grammatik lerne ich mit einem Lehrbuch, und manchmal übersetze ich kurze Texte hin und her, wie Luca. Als Nächstes habe ich vor, ein Praktikum in Deutschland zu machen, um mehr Erfahrungen zu sammeln."}],
 speaking_mission={"goal": "Methoden-Ranking: Sammeln Sie in der Gruppe Lernmethoden und bringen Sie sie in eine Reihenfolge – von „am besten“ bis „am wenigsten hilfreich“. / Rank methods.",
  "prep": ["Welche Methoden kennst du?", "Was funktioniert für dich am besten?", "Schule oder selbst?"],
  "starters": ["Am besten lernt man …", "Die Hauptsache ist, dass …", "Ich habe mir … selbst beigebracht.", "Ich habe vor, … zu lernen.", "Das Wichtigste ist, … zu …"],
  "checklist": ["I used am besten / das Wichtigste.", "I used um … zu.", "I compared school and self-study.", "I named my plans."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "gut – besser – ?", "a": "am besten"}, {"q": "Ich habe ___, Arabisch zu lernen.", "a": "vor"}, {"q": "Was ist ein Polyglott?", "a": "jemand, der viele Sprachen spricht"},
   {"q": "Was bedeutet „auswendig lernen“?", "a": "so lernen, dass man es ohne Text weiß"}, {"q": "Infinitiv mit zu von „beibringen“?", "a": "beizubringen"}, {"q": "Lucas Methode?", "a": "Texte hin und her übersetzen"}],
  "can_do": ["I can talk about methods.", "I can use am besten.", "I can describe language plans.", "I can compare school and self-study."]},
 sprachmemo={"prompts": ["Wie lernen Sie am besten neue Wörter?", "Würden Sie lieber in eine Schule gehen oder selbst lernen? Warum?", "Welche Sprache haben Sie als Nächstes vor zu lernen?", "Was ist für Sie das Wichtigste beim Sprachenlernen?"]},
 culture_note={"title": "Sprachenlernen nach der Schule: Volkshochschule", "text": "Germany has around 850 Volkshochschulen (VHS) – adult education centres run by towns and districts. They offer affordable courses in dozens of languages, from English and Spanish to Arabic, Chinese and Bosnian/Croatian/Serbian (BKS), as well as German as a foreign language and integration courses. Many universities have language centres for students, and in big cities you can find language cafés and tandem programmes where native speakers and learners meet for free. Self-taught learners – like the polyglot Luca – combine such conversation practice with their own methods."})
