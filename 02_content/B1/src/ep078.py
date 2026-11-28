"""ep078 – Finding friends in Germany | Easy German 105"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(78, "HxG69OMZ47A", "Finding friends in Germany | Easy German 105", 527)
H, P = "Cari", lambda n: f"Person {n}"
c.U = [
 (H, "Worum geht's heute, ganz, ganz knapp? Die Episode, die wir heute drehen, da geht es um die deutsche Freundschaftskultur: Wie findet man Freunde in Deutschland? Das ist tatsächlich auch eine Frage von unseren Zuschauern, die neu nach Deutschland kommen und manchmal Probleme haben, Anschluss zu finden."),
 (H, "Hallo, liebe Leute, und herzlich willkommen zurück bei Easy German! Wir sind heute zurück in Münster, und wir haben heute ein besonderes Thema für euch, und zwar geht es darum: Wie findet man Freunde in Deutschland?"),
 (H, "Vielleicht erinnert sich der eine oder andere: Letzte Woche bei „Cari antwortet“ habe ich eine Frage vorgelesen von einem Zuschauer aus den Philippinen, und der fragte: Sind die Deutschen Rassisten? Ich habe Schwierigkeiten damit, Freunde zu finden in Deutschland."),
 (H, "Und wir haben daraufhin gesagt: Die Deutschen sind nicht alle Rassisten, auf keinen Fall, sondern in Deutschland gibt es so eine bestimmte Reserviertheit, so ein bisschen eine andere Kultur. Es ist nicht so einfach, mit Menschen in Deutschland ins Gespräch zu kommen, wie in anderen Ländern."),
 (H, "Und heute fragen wir mal dazu hier Menschen in Münster: Wie findet man eigentlich Freunde? Woher kennen Sie Ihre Freunde, und was haben Sie für Tipps für euch, wenn ihr neu in Deutschland seid? Wie lernt man Menschen kennen? Los geht's!"),
 (H, "Wir würden gern von dir wissen: Die Freunde, die du heute hast, so deine besten Freunde, wo hast du die kennengelernt?"),
 (P(1), "Meine engsten Freunde habe ich tatsächlich entweder über andere Freunde kennengelernt oder im Internet, tatsächlich. Ich habe jetzt noch Freunde, die ich vor 15 Jahren, als ich das erste Mal hier nach Münster gekommen bin, im Münster-Chat kennengelernt habe."),
 (H, "Sag uns noch mal: Die guten Freunde, die du hast, wo hast du die kennengelernt?"), (P(2), "Im Kindergarten."), (H, "Echt? Also die meisten Leute aus deinem Freundeskreis kennst du schon so lange?"), (P(2), "Ja, das stimmt. Also ich habe auch nicht besonders viele Freunde, eher so engere, und dann passt das."),
 (P(3), "Oder Schule. Eigentlich kennen wir uns alle schon seit der Grundschule. Nach wie vor."), (H, "Und du hängst immer noch mit den Leuten aus der Grundschule rum?"), (P(3), "Genau, ja."),
 (P(4), "In der Uni, in der Schule, im Kindergarten. Also da, wo man öffentlich mit anderen Leuten zu tun hat, eigentlich."), (P(5), "Nee, ich glaube, viele lernt man auf Reisen kennen, tatsächlich. Also viele Freunde habe ich im Erasmus kennengelernt."),
 (P(6), "Ich glaube, viel beim Feiern. Und beim Musikmachen: Wir haben zusammen auch immer viel gespielt. Und dann meistens über Nachpartys und über an der Theke stehen und blöd rumfragen.", unc("ASR: 'über anthke stehen'")),
 (H, "Gibt's denn den Münster-Chat noch?"), (P(1), "Ich glaube nicht. Das war ja hier von dieser Münsteraner Telekommunikationsfirma, und die gibt's, glaube ich, nicht mehr."),
 (H, "Wie ist denn der typische Deutsche?"), (P(7), "Vielleicht ein bisschen reserviert, ja. Dass man auf den ersten Blick denkt: Oh Gott, die ist aber arrogant oder so. Und dass man dann erst mal so ein bisschen arbeiten muss, um hinter die Fassade zu kommen."),
 (P(8), "Eigentlich ist das relativ witzig, weil ich vorhin noch eine ähnliche Diskussion hatte, und da war auch die Frage: Wo findet man Freunde, oder wo kann man Kontakte knüpfen? Und das Schlimme ist eigentlich, dass es wirklich nur über Feiern geht oder über Alkohol, weil die Leute dadurch lockerer werden."),
 (P(8), "Und diese verspannte Art ist, glaube ich, der Grund, warum wir so reserviert sind."), (P(9), "Man kann auch gut nüchtern feiern. Martin war ein Jahr lang nüchtern feiern, das war ganz gut.", unc("ASR: 'Feier martin war wir ein Jahr lang nüchtern feiern'")),
 (P(1), "Also damals hat man sich, wenn man neu in Münster war, im Münster-Chat angemeldet. Damals gab es ja auch noch ISDN und so, das können sich die Leute von heute ja gar nicht mehr vorstellen."),
 (P(1), "Aber da hat man sich dann abends, wenn man von der Arbeit oder von der Uni gekommen ist, im Münster-Chat getroffen, irgendwie verabredet, in der Kneipe, und dann hat man da weiter gechattet."), (H, "Und worüber hat man da so gechattet?"), (P(1), "Über alles Mögliche. Ganz normalen Small Talk. Das ist halt nichts anderes, als wenn man sich privat irgendwo mit Leuten trifft."),
 (H, "Glaubst du, dass es in Deutschland schwieriger ist, Freunde zu finden, als in anderen Ländern?"), (P(10), "Nein, glaube ich nicht. Also zumindest in meinem Bekanntenkreis sind da alle sehr offen."),
 (H, "Uns haben tatsächlich Leute geschrieben, die haben gesagt: Ich bin jetzt seit einem Jahr in Deutschland, ich finde keine Freunde. Vielleicht liegt das daran, dass ich Ausländer bin?"), (P(10), "Ach so. Nee, nee, das glaube ich nicht."),
 (P(11), "Ich meine, das Ding ist: Wir sind ja irgendwie auch alle nur Menschen, ne? Also ich finde, sich selber den Stempel zu geben und zu sagen: Ich finde keine Freunde, weil ich vielleicht Ausländer bin … Man kann das ja auf tausend Sachen beziehen. Also ich glaube nicht, dass bei Leuten in unserem Freundeskreis Leute dem Gegenüber verschlossen sind.", unc("Answer shortened; partly unclear")),
 (H, "Wenn jetzt ein Ausländer neu nach Münster kommt zum Beispiel: Wie trifft der Freunde, wie kann der Anschluss finden, Menschen kennenlernen? Was würdest du ihm empfehlen?"),
 (P(1), "Also da würde ich ehrlich gesagt nicht den Chat empfehlen. Aber es gibt ja hier in Münster schon einige Anlaufstellen, wo man sich dann auch mal freizeittechnisch ein bisschen umgucken kann nach Freunden. Es gibt da hinten an der Warendorfer Straße so ein Begegnungszentrum. Ich glaube, da muss man einfach mal ein bisschen die Augen offen halten und am Freizeitprogramm teilnehmen. Das ist, glaube ich, die einfachste Methode."),
 (H, "Und was würdest du jemandem, der neu nach Deutschland kommt oder neu in eine Stadt zieht, raten? Wie lernt man Menschen kennen?"),
 (P(12), "Die Sprache, glaube ich, ist nicht so das Problem. Mit Englisch kommt man ja im Moment gut klar. Ich würde sagen: einfach offen auf die Leute zugehen. In der Schule vielleicht, oder sich irgendwelchen Hobbys anschließen. Da gibt's ja so Sportgruppen oder so."),
 (P(11), "Ich meine, das Ding ist wahrscheinlich, dass man relativ offen sein muss. Und dass man sich überlegt, dass man gar nicht so viel wagen muss, weil man dann auch gar nicht so viel verliert."),
 (P(13), "Ich glaube, am besten an Orten, wo viele Menschen sind: zum Beispiel in der Uni, in der Schule, im Kindergarten, in öffentlichen Einrichtungen, in der Kirche oder in der Moschee, was auch immer. Auf Partys findet man auch Freunde, theoretisch. Das ist natürlich erst mal ein bisschen oberflächlich, aber man muss die Leute halt kennenlernen."),
 (P(14), "Also ich lerne im Ausland witzigerweise immer schneller Leute kennen als hier."), (P(15), "Freundschaften schließen sich auch eher beim Feiern gehen, finde ich."), (P(16), "Also man braucht Hobbys. Einfach nur zu Hause sitzen und darauf warten, dass was passiert: Da kann man lange warten."),
 (H, "Ja, liebe Leute, das war's mit unserer Episode für heute: Freunde finden in Deutschland. Ihr habt gesehen, es gibt unheimlich viele Tipps von den Menschen hier, wie man Menschen kennenlernt. Und wir möchten jetzt mal von euch wissen: Was ist denn eure witzigste Geschichte, eure witzigste Gelegenheit, wo ihr Menschen kennengelernt habt, in Deutschland oder anderswo?"),
 (H, "Wir freuen uns über Tipps. Und gebt nicht auf: Die Deutschen sind ein bisschen zurückhaltend, ein bisschen verschlossen, habt ihr gelernt. Gebt nicht auf, ihr findet auf jeden Fall Freunde in Deutschland! Danke fürs Zuschauen und bis zur nächsten Woche bei Easy German!"),
]
for a in [(0, "(whole video)", "(edited)", "Münster episode presented by Cari; auto-generated captions of good quality; owner-supplied json3 has identical text.", "high"),
          (24, "bei Kari antwortet", "bei „Cari antwortet“", "Name of format", "high"), (150, "Münsteraner Telekom Firma", "Münsteraner Telekommunikationsfirma", "Company name generalised", "medium"),
          (269, "das ist vielleicht finde ich auch keine Frau weil ich Mann bin … von Sexualität und deswegen ist so finde ich die rassismusdebatte dann darin so ein bisschen", "(omitted)", "Confused passage shortened", "medium"),
          (391, "selber erfinden muss", "(omitted)", "Fragment", "low"), (397, "da trifft man jetzt Kerle sage ich jetzt mal aber Freunde triffst du da nicht … da kannst auch einfach mit den was trinken gehen", "(omitted)", "Unclear exchange shortened", "low"),
          (422, "klingelt einm jemand an der mit dir chatten will … wir sind von Münsteraner freundschaftsverbund brauchen Sie noch einen Freund", "(omitted)", "Joke dialogue, partly unclear", "low"),
          (479, "here back with another quick German language tip … the word eng … close friends", "(summarised in vocabulary: eng)", "English language tip at the end; its content is used for the vocabulary entry 'eng'", "high")]:
    c.log(*a)
V = c.vocab
V("Anschluss finden", "Ausdruck", "to make contacts, to fit in", "die neu nach Deutschland kommen und manchmal Probleme haben, Anschluss zu finden", "In der neuen Stadt habe ich schnell Anschluss gefunden.", level="expression", group="Freundschaft")
V("Freundschaftskultur", "Nomen", "culture of friendship", "da geht es um die deutsche Freundschaftskultur", "Jedes Land hat seine eigene Freundschaftskultur.", article="die", plural="(kein Plural)", group="Freundschaft")
V("Schwierigkeit", "Nomen", "difficulty", "Ich habe Schwierigkeiten damit, Freunde zu finden", "Hast du Schwierigkeiten mit der Grammatik?", article="die", plural="die Schwierigkeiten", group="Probleme", note="Schwierigkeiten haben mit + Dat.")
V("Reserviertheit", "Nomen", "reserve, aloofness", "in Deutschland gibt es so eine bestimmte Reserviertheit", "Seine Reserviertheit wirkt kühl.", article="die", plural="(kein Plural)", group="Eigenschaften", note="reserviert")
V("ins Gespräch kommen", "Ausdruck", "to get talking", "mit Menschen in Deutschland ins Gespräch zu kommen", "Im Zug bin ich mit einer Frau ins Gespräch gekommen.", level="expression", group="Freundschaft")
V("eng", "Adj.", "close; narrow; tight", "Meine engsten Freunde habe ich tatsächlich entweder über andere Freunde kennengelernt", "Sie ist meine engste Freundin.", group="Freundschaft", note="eng = narrow (eine enge Gasse), tight (enge Hose), close (enge Freunde)")
V("Freundeskreis", "Nomen", "circle of friends", "die meisten Leute aus deinem Freundeskreis", "In meinem Freundeskreis kochen alle gern.", article="der", plural="die Freundeskreise", group="Freundschaft", note="der Bekanntenkreis")
V("nach wie vor", "Ausdruck", "still, as before", "Nach wie vor.", "Ich wohne nach wie vor in Münster.", level="expression", group="Zeit")
V("rumhängen mit", "Verb, trennbar (ugs.)", "to hang out with", "Und du hängst immer noch mit den Leuten aus der Grundschule rum?", "Am Wochenende hänge ich mit Freunden rum.", group="Freizeit", forms="hängt rum – hat rumgehangen")
V("Theke", "Nomen", "bar counter", "über an der Theke stehen", "Wir bestellen an der Theke.", article="die", plural="die Theken", group="Freizeit")
V("auf den ersten Blick", "Ausdruck", "at first sight", "Dass man auf den ersten Blick denkt", "Auf den ersten Blick wirkt er streng.", level="expression", group="Eindruck")
V("arrogant", "Adj.", "arrogant", "Oh Gott, die ist aber arrogant", "Er wirkt arrogant, ist aber nett.", group="Eigenschaften")
V("Fassade", "Nomen", "facade", "um hinter die Fassade zu kommen", "Hinter der Fassade ist er sehr freundlich.", article="die", plural="die Fassaden", group="Eindruck")
V("Kontakte knüpfen", "Ausdruck", "to make contacts", "oder wo kann man Kontakte knüpfen?", "Auf der Messe knüpfe ich viele Kontakte.", level="expression", group="Freundschaft")
V("verspannt", "Adj.", "tense, uptight", "Und diese verspannte Art", "Nach der Arbeit bin ich oft verspannt.", group="Eigenschaften", note="Gegenteil: entspannt")
V("nüchtern", "Adj.", "sober", "Man kann auch gut nüchtern feiern.", "Er fährt nur nüchtern Auto.", group="Freizeit", note="Recycled from chapter 73")
V("sich anmelden", "Verb, reflexiv, trennbar", "to register, to sign up", "im Münster-Chat angemeldet", "Ich melde mich für den Kurs an.", group="Medien", forms="meldet sich an – hat sich angemeldet")
V("sich verabreden", "Verb, reflexiv", "to arrange to meet", "irgendwie verabredet, in der Kneipe", "Wir haben uns für Freitag verabredet.", group="Freundschaft", forms="verabredet sich – hat sich verabredet", note="die Verabredung")
V("Bekanntenkreis", "Nomen", "circle of acquaintances", "Also zumindest in meinem Bekanntenkreis sind da alle sehr offen.", "In meinem Bekanntenkreis gibt es viele Lehrer.", article="der", plural="die Bekanntenkreise", group="Freundschaft", note="der/die Bekannte")
V("liegen an", "Verb + Dat.", "to be due to", "Vielleicht liegt das daran, dass ich Ausländer bin?", "Woran liegt das? – Es liegt am Wetter.", group="Probleme", forms="liegt – hat gelegen")
V("verschlossen", "Adj.", "reserved, closed", "Leute dem Gegenüber verschlossen sind", "Sie ist am Anfang ein bisschen verschlossen.", group="Eigenschaften", note="Gegenteil: offen")
V("empfehlen", "Verb", "to recommend", "Was würdest du ihm empfehlen?", "Ich empfehle dir einen Sportverein.", group="Tipps", forms="empfiehlt – hat empfohlen")
V("Anlaufstelle", "Nomen", "point of contact, place to go", "Aber es gibt ja hier in Münster schon einige Anlaufstellen", "Die Beratungsstelle ist eine gute Anlaufstelle.", article="die", plural="die Anlaufstellen", group="Tipps")
V("Begegnungszentrum", "Nomen", "community centre, meeting centre", "Es gibt da hinten an der Warendorfer Straße so ein Begegnungszentrum.", "Im Begegnungszentrum gibt es ein Sprachcafé.", article="das", plural="die Begegnungszentren", level="extra", group="Tipps", note="die Begegnung")
V("zugehen auf", "Verb, trennbar + Akk.", "to approach", "einfach offen auf die Leute zugehen", "Geh einfach auf die Leute zu!", group="Tipps", forms="geht zu – ist zugegangen")
V("sich anschließen", "Verb, reflexiv, trennbar + Dat.", "to join", "oder sich irgendwelchen Hobbys anschließen", "Ich habe mich einem Chor angeschlossen.", group="Tipps", forms="schließt sich an – hat sich angeschlossen")
V("wagen", "Verb", "to dare, to risk", "dass man gar nicht so viel wagen muss", "Wer nichts wagt, der nichts gewinnt.", group="Tipps", forms="wagt – hat gewagt")
V("zurückhaltend", "Adj.", "reserved, restrained", "Die Deutschen sind ein bisschen zurückhaltend", "Am Anfang war sie sehr zurückhaltend.", group="Eigenschaften", note="die Zurückhaltung")
c.grammar_new("ratschlaege", "Ratschläge geben", "Giving advice",
 "Ways to give advice: Ich würde dir empfehlen, … zu … / Ich würde sagen: einfach … / Am besten (geht man) … / Man muss / sollte … / Du könntest … / Imperativ: Geh einfach auf die Leute zu! / Gebt nicht auf! Asking for advice: Was würdest du mir empfehlen / raten? Was habt ihr für Tipps? Note: raten + Dativ (Ich rate dir …), empfehlen + Dativ + Akkusativ (Ich empfehle dir einen Verein).",
 {"head": ["Form", "Beispiel"], "rows": [["Ich würde … empfehlen.", "Ich würde dir einen Sportverein empfehlen."], ["Am besten …", "Am besten gehst du offen auf die Leute zu."], ["Du solltest / könntest …", "Du könntest dich einer Sportgruppe anschließen."], ["Imperativ", "Gebt nicht auf!"], ["raten + Dat.", "Ich rate dir, am Freizeitprogramm teilzunehmen."]]},
 ["Was würdest du ihm empfehlen?", "Ich würde sagen: einfach offen auf die Leute zugehen.", "Gebt nicht auf, ihr findet auf jeden Fall Freunde in Deutschland!"],
 ["Am besten meldest du dich in einem Verein an.", "Ich rate dir, ins Sprachcafé zu gehen.", "Du solltest nicht nur zu Hause sitzen."],
 "Advice with würde or könnte sounds friendlier than with müssen: Du könntest … instead of Du musst …",
 [{"q": "Was ___ du mir empfehlen? (würde)", "a": "würdest"}, {"q": "Ich rate ___, offen zu sein. (du)", "a": "dir"}, {"q": "___ nicht auf! (ihr, aufgeben)", "a": "Gebt"}])
c.grammar_lib("relativ_akk_dat", ["Ich habe jetzt noch Freunde, die ich vor 15 Jahren … im Münster-Chat kennengelernt habe.", "Die Freunde, die du heute hast", "Die guten Freunde, die du hast"],
 new=["Das ist die Freundin, die ich im Erasmus kennengelernt habe.", "Der Verein, dem ich mich angeschlossen habe, ist super.", "Die Leute, mit denen ich Musik mache, sind meine besten Freunde."],
 note="Relative pronoun in the accusative or dative: die Freunde, die ich kennengelernt habe (Akk.); der Verein, dem ich mich angeschlossen habe (Dat.); die Leute, mit denen … (Dat. Plural: denen).",
 title_en="Review: Freunde, die ich kennengelernt habe")
c.grammar_lib("da_woerter", ["Ich habe Schwierigkeiten damit, Freunde zu finden", "Vielleicht liegt das daran, dass ich Ausländer bin?", "und darauf warten, dass was passiert"],
 new=["Es liegt daran, dass ich neu bin.", "Ich warte darauf, dass jemand anruft.", "Ich habe Probleme damit, Leute anzusprechen."],
 note="da(r)- + preposition prepares a dass-clause or infinitive: liegen an → daran, dass …; warten auf → darauf, dass …; Schwierigkeiten haben mit → damit, … zu …",
 title_en="Review: daran, dass … / darauf warten, dass …")
t = c.t
c.write(
 title_de="Freunde finden in Deutschland", title_en="Finding friends in Germany",
 hook="Are Germans just reserved – or is it really hard to make friends here? In Münster, Cari asks where people met their best friends (kindergarten, Erasmus, an old local chat room) and collects tips for newcomers: be open, join a club, and don't wait at home for something to happen.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann erzählen, wo ich meine Freunde kennengelernt habe.", "en": "I can say where I met my friends."},
  {"de": "Ich kann Ratschläge geben und um Rat bitten.", "en": "I can give and ask for advice."},
  {"de": "Ich kann über Freundschaft und Kultur sprechen.", "en": "I can talk about friendship and culture."},
  {"de": "Ich kann Relativsätze im Akkusativ und Dativ bilden.", "en": "I can form relative clauses in the accusative and dative."}],
 toc={"kommunikation": ["von Freundschaften erzählen", "Tipps geben", "Erfahrungen vergleichen"], "wortschatz": ["Freundschaft", "Eigenschaften", "Tipps und Orte"], "grammatik": ["Ratschläge geben", "Freunde, die ich kennengelernt habe", "daran, dass …"], "aussprache": ["Das Wort „eng“ und das ng"], "landeskunde": "Kokosnuss-Kultur? Freunde finden in Deutschland", "film": "Finding friends in Germany"},
 meet_episode={"intro": "After a viewer from the Philippines asked whether Germans are racist because he couldn't find friends, Cari goes out in Münster to ask how people make friends – and what they would recommend to newcomers.",
  "speakers": [{"name": "Cari", "role": "presenter"}], "format": "Street interviews.",
  "before_watch": ["Where did you meet your best friends?", "Is it easy to make friends in Germany?", "What would you recommend to a newcomer?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Why did Easy German make this episode?", "options": ["A viewer had problems finding friends", "For a competition", "Because of a new law"], "answer": 0},
   {"q": "How are Germans described?", "options": ["Reserved, but friendly behind the facade", "Very open with strangers", "Unfriendly to everyone"], "answer": 0},
   {"q": "What is Cari's final message?", "options": ["Don't give up!", "Go home", "Learn English"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where did Person 1 meet friends 15 years ago?", "options": ["In the Münster chat room", "At university", "At work"], "answer": 0, "t": t("Münster-Chat kennengelernt")},
   {"q": "Where did Person 2 meet her good friends?", "options": ["In kindergarten", "On holiday", "At a party"], "answer": 0, "t": t("Kindergarten.")},
   {"q": "Where did Person 5 meet many friends?", "options": ["On Erasmus", "In a sports club", "At church"], "answer": 0, "t": t("Erasmus")},
   {"q": "Why do Germans make friends at parties, according to Person 8?", "options": ["Alcohol makes people more relaxed", "Parties are free", "There is music"], "answer": 0, "t": t("lockerer werden")},
   {"q": "What does Person 12 recommend?", "options": ["Approach people openly, join hobby groups", "Use only English", "Stay at home"], "answer": 0, "t": t("Sportgruppen")}]}},
 vocab_map={"title": "Freunde finden", "groups": [
   {"label": "Freundschaft", "items": ["Anschluss finden", "die Freundschaftskultur", "ins Gespräch kommen", "eng", "der Freundeskreis", "der Bekanntenkreis", "Kontakte knüpfen", "sich verabreden", "rumhängen mit"]},
   {"label": "Eigenschaften und Eindruck", "items": ["die Reserviertheit", "arrogant", "die Fassade", "auf den ersten Blick", "verspannt", "verschlossen", "zurückhaltend"]},
   {"label": "Tipps", "items": ["empfehlen", "die Anlaufstelle", "das Begegnungszentrum", "zugehen auf", "sich anschließen", "wagen", "sich anmelden"]},
   {"label": "Sonstiges", "items": ["die Schwierigkeit", "nach wie vor", "die Theke", "nüchtern", "liegen an"]}]},
 pronunciation={"focus": "Das ng in eng, Gespräch, Anschluss", "explanation": "ng is one sound [ŋ] as in English 'sing' – there is no g sound after it: eng [ɛŋ], engste [ˈɛŋstə], Zeitung, Begegnung. But in Anschluss, Angebot, angehen the n and g belong to different parts of the word: an|gehen [ˈanɡeːən].",
  "items": [{"de": "eng / engste", "note": "[ŋ] – no g"}, {"de": "Begegnung", "note": "-gnung: [ɡnʊŋ]"}, {"de": "angehen", "note": "an-ge-hen: n + g"}, {"de": "Freundschaft", "note": "FREUND-schaft"}],
  "task": "Sagen Sie: „Meine engste Freundin habe ich bei einer Begegnung im Begegnungszentrum kennengelernt.“"},
 real_life=[{"title": "Neu in der Stadt", "context": "Eine neue Kollegin fragt um Rat. / A new colleague asks for advice.", "lines": [
   {"speaker": "Rosa", "text": "Ich bin seit drei Monaten hier und habe Schwierigkeiten, Anschluss zu finden. Was würdest du mir empfehlen?"}, {"speaker": "Jan", "text": "Am besten schließt du dich einem Verein an. Machst du Sport?"},
   {"speaker": "Rosa", "text": "Ich spiele Volleyball."}, {"speaker": "Jan", "text": "Super! Ich spiele in einem Verein, dem du dich anschließen könntest. Komm doch am Donnerstag mit!"},
   {"speaker": "Rosa", "text": "Gern! Vielleicht liegt es daran, dass ich zu zurückhaltend bin."}]},
  {"title": "Im Sprachcafé", "context": "Zwei Teilnehmende. / Two participants.", "lines": [
   {"speaker": "Ali", "text": "Die Deutschen wirken auf den ersten Blick verschlossen, oder?"}, {"speaker": "Hanna", "text": "Ja, ein bisschen reserviert. Aber hinter der Fassade sind die meisten sehr nett."},
   {"speaker": "Ali", "text": "Wie hast du deine Freunde hier kennengelernt?"}, {"speaker": "Hanna", "text": "Über andere Freunde, und hier im Begegnungszentrum. Gib nicht auf!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["Anschluss finden", "to fit in"], ["zurückhaltend", "reserved"], ["der Freundeskreis", "circle of friends"], ["empfehlen", "to recommend"], ["sich verabreden", "to arrange to meet"], ["die Fassade", "facade"], ["wagen", "to dare"], ["die Theke", "bar counter"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Freunde", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was fragte der Zuschauer aus den Philippinen?", "options": ["Sind die Deutschen Rassisten?", "Wo kann man Deutsch lernen?", "Wie teuer ist Münster?"], "answer": 0, "explain": "„Sind die Deutschen Rassisten?“", "t": t("Rassisten?")},
   {"q": "Seit wann kennt Person 3 ihre Freunde?", "options": ["seit der Grundschule", "seit der Uni", "seit letztem Jahr"], "answer": 0, "explain": "„… seit der Grundschule.“", "t": t("Grundschule")},
   {"q": "Was ist laut Person 7 typisch deutsch?", "options": ["reserviert, auf den ersten Blick arrogant", "sehr offen", "laut"], "answer": 0, "explain": "„Vielleicht ein bisschen reserviert …“", "t": t("reserviert, ja")},
   {"q": "Was empfiehlt Person 1 für Neue in Münster?", "options": ["Anlaufstellen und ein Begegnungszentrum", "den Chat", "Partys"], "answer": 0, "explain": "„… nicht den Chat empfehlen …“", "t": t("Anlaufstellen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Den Münster-Chat gibt es heute noch.", "answer": False, "explain": "„Ich glaube nicht.“", "t": t("Ich glaube nicht")},
   {"q": "Person 2 hat sehr viele Freunde.", "answer": False, "explain": "„… nicht besonders viele Freunde, eher so engere …“", "t": t("engere")},
   {"q": "Person 12 sagt, die Sprache ist nicht das größte Problem.", "answer": True, "explain": "„Die Sprache … ist nicht so das Problem.“", "t": t("nicht so das Problem")},
   {"q": "Person 14 lernt in Deutschland schneller Leute kennen als im Ausland.", "answer": False, "explain": "„… im Ausland … schneller …“", "t": t("schneller Leute kennen")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Ratschläge", "instruction_de": "Ergänzen Sie würdest, besten, dir oder Gebt.", "instruction_en": "Fill in.", "items": [
   {"q": "Was ___ du ihm empfehlen?", "answers": ["würdest"], "explain": "du würdest."},
   {"q": "Am ___ geht man offen auf die Leute zu.", "answers": ["besten"], "explain": "am besten."},
   {"q": "Ich empfehle ___ einen Sportverein.", "answers": ["dir"], "explain": "empfehlen + Dativ."},
   {"q": "___ nicht auf!", "answers": ["Gebt"], "explain": "Imperativ ihr: Gebt."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Relativpronomen", "instruction_de": "Ergänzen Sie die, dem oder denen.", "instruction_en": "Fill in die, dem or denen.", "items": [
   {"q": "Freunde, ___ ich im Chat kennengelernt habe", "answers": ["die"], "explain": "Akkusativ Plural."},
   {"q": "der Verein, ___ ich mich angeschlossen habe", "answers": ["dem"], "explain": "sich anschließen + Dativ."},
   {"q": "die Leute, mit ___ ich Musik mache", "answers": ["denen"], "explain": "mit + Dativ Plural."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "da-Wörter", "instruction_de": "Ergänzen Sie daran, darauf oder damit.", "instruction_en": "Fill in.", "items": [
   {"q": "Vielleicht liegt das ___, dass ich Ausländer bin.", "answers": ["daran"], "explain": "liegen an."},
   {"q": "Ich habe Schwierigkeiten ___, Freunde zu finden.", "answers": ["damit"], "explain": "Schwierigkeiten mit."},
   {"q": "Da kann man lange ___ warten, dass was passiert.", "answers": ["darauf"], "explain": "warten auf."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["kennengelernt?", "Wo", "deine Freunde", "hast du"], "answer": "Wo hast du deine Freunde kennengelernt?", "alt": []},
   {"words": ["auf die Leute zu!", "offen", "Geh", "einfach"], "answer": "Geh einfach offen auf die Leute zu!", "alt": []},
   {"words": ["Anschluss", "Ich", "schnell", "gefunden.", "habe"], "answer": "Ich habe schnell Anschluss gefunden.", "alt": []},
   {"words": ["ein bisschen", "Die Deutschen", "zurückhaltend.", "sind"], "answer": "Die Deutschen sind ein bisschen zurückhaltend.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„hinter die Fassade kommen“", "options": ["die Person wirklich kennenlernen", "hinter ein Haus gehen", "eine Fassade bauen"], "answer": 0, "explain": "= das wahre Gesicht sehen.", "t": t("Fassade")},
   {"q": "„meine engsten Freunde“", "options": ["meine besten Freunde", "meine dünnsten Freunde", "meine neuen Freunde"], "answer": 0, "explain": "eng = nah, vertraut.", "t": t("engsten Freunde")},
   {"q": "„sich den Stempel geben“", "options": ["sich selbst ein Etikett geben", "einen Stempel kaufen", "Post verschicken"], "answer": 0, "explain": "= sich selbst kategorisieren.", "t": t("Stempel")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Tipps für Neue", "instruction_de": "Schreiben Sie 80–100 Wörter: Eine Person ist neu in Ihrer Stadt und findet keine Freunde. Geben Sie ihr Ratschläge. Erzählen Sie auch, wo Sie Ihre Freunde kennengelernt haben.", "instruction_en": "Write 80–100 words of advice for a newcomer.",
   "items": [{"q": "eigene Erfahrung – Ratschläge – Ermutigung"}],
   "model": "Liebe Sofia, ich kann gut verstehen, dass du Schwierigkeiten hast, Anschluss zu finden. Als ich nach Hamburg gezogen bin, ging es mir genauso. Die Leute wirken auf den ersten Blick ein bisschen zurückhaltend, aber hinter der Fassade sind sie sehr nett. Meine engsten Freunde habe ich in einem Chor kennengelernt, dem ich mich im ersten Monat angeschlossen habe. Ich würde dir empfehlen, ein Hobby zu suchen: einen Sportverein, einen Sprachkurs oder ein Begegnungszentrum. Am besten gehst du einfach offen auf die Leute zu. Und vor allem: Gib nicht auf! Liebe Grüße, Tom"}],
 speaking_mission={"goal": "Beratungsgespräch: Eine Person ist neu und sucht Freunde, die andere gibt Tipps. Dann tauschen Sie die Rollen. / Advice role-play.",
  "prep": ["Seit wann bist du hier?", "Was machst du gern?", "Wo hast du schon gesucht?"],
  "starters": ["Ich habe Schwierigkeiten, Anschluss zu finden.", "Was würdest du mir empfehlen?", "Am besten …", "Du könntest dich … anschließen.", "Gib nicht auf!"],
  "checklist": ["I asked for advice.", "I gave at least three tips.", "I used a relative clause.", "I encouraged my partner."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Was würdest du mir ___? (recommend)", "a": "empfehlen"}, {"q": "der Verein, ___ ich mich angeschlossen habe", "a": "dem"}, {"q": "Das liegt ___, dass … (an)", "a": "daran"},
   {"q": "Was bedeutet „Anschluss finden“?", "a": "Kontakte und Freunde finden"}, {"q": "Gegenteil von „verschlossen“?", "a": "offen"}, {"q": "Imperativ (ihr) von „aufgeben“?", "a": "Gebt auf!"}],
  "can_do": ["I can say where I met my friends.", "I can give advice.", "I can talk about friendship cultures.", "I can use relative clauses."]},
 sprachmemo={"prompts": ["Wo haben Sie Ihre besten Freunde kennengelernt?", "Ist es in Deutschland schwer, Freunde zu finden? Warum (nicht)?", "Welchen Tipp würden Sie einer neuen Person geben?", "Was ist Ihre witzigste Geschichte, wie Sie jemanden kennengelernt haben?"]},
 culture_note={"title": "Kokosnuss-Kultur? Freunde finden in Deutschland", "text": "Intercultural researchers sometimes describe Germany as a 'coconut culture': hard on the outside, soft on the inside. Germans often keep a clear line between acquaintances (Bekannte) and friends (Freunde), and it can take time before someone calls you a friend – but these friendships are often deep and long-lasting. Many Germans have known their closest friends since school. The classic way to meet people as an adult is through a club (Verein): Germany has more than 600,000 registered clubs, from sports and music to gardening. Language cafés, community centres (Begegnungszentren) and volunteer work are also good places for newcomers."})
