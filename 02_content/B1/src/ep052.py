"""ep052 – Asking "How are you?" in German | Easy German 79"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(52, "eodlfm77yks", "Asking \"How are you?\" in German | Easy German 79", 579)
H, M, R, P = "Cari", "Martin", "Reiseleiter", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Zuschauer, und herzlich willkommen zurück bei Easy German! Wir sind heute tatsächlich zurück im wunderschönen Münster, und bei uns ist unser guter Freund Martin. Martin, wie geht's dir?"), (M, "Danke, ich kann nicht klagen. Und selber?"), (H, "Bestens, bestens!"),
 (H, "Wir wollen heute mal von den Leuten wissen, wie es ihnen geht. Und Martin, glaubst du, dass du hier nette Menschen findest, die dir darauf antworten werden?"), (M, "Na ja, wir haben ja quasi Karneval, ne? Ich glaube, wir finden ein paar nette, lachende Gesichter."), (H, "Alles klar, dann gebe ich dir jetzt das Mikrofon, und wir testen das mal. Auf geht's!"),
 (M, "Hallöchen! Eine kurze Frage an euch: Wie geht's euch?"), (P(1), "Super!"), (M, "Was macht ihr heute hier?"), (P(1), "Wir gehen über den Markt, ein bisschen spazieren."), (M, "Kauft ihr was Bestimmtes ein?"), (P(1), "Eigentlich gucken wir nur. Vielleicht ein paar Blumen später."),
 (M, "Okay. Kommt ihr denn aus Münster?"), (P(1), "Ich nicht, aber meine Freundin. Also ich bin heute zu Besuch."), (M, "Ja, dann wünschen wir euch noch einen schönen Tag!"),
 (M, "Hallöchen! Kurze Frage an dich: Wie geht's dir? Was machst du heute auf dem Markt?"), (P(2), "Ich war was essen."), (M, "Okay. Hat's geschmeckt?"), (P(2), "Ja, war ganz gut. Es gab gebratene Nudeln."),
 (M, "Und wo geht's jetzt noch hin?"), (P(2), "In die Bibliothek, zum Lernen."), (M, "Ah, wirklich? Was muss denn heute noch gemacht werden?"), (P(2), "Ach, das Übliche, fürs Examen. Da muss man halt jeden Tag ein bisschen was machen."), (M, "Wunderbar. Ja, dann bedanke ich mich ganz herzlich und dir noch viel Spaß!"),
 (H, "Und was hat dich auf den Markt getrieben?"), (R, "Meine Wanderreisen, natürlich. Deswegen stehe ich hier.", unc("A tour guide promoting his walking holidays on the market")),
 (M, "Wie geht's euch?"), (P(3), "Gut."), (M, "Was macht ihr so heute auf dem Markt?"), (P(3), "Wocheneinkauf? Nee. Einfach nur so, genau."),
 (H, "Was sind das genau für Reisen?"), (R, "Das sind ökologische Wanderreisen in deutsche Nationalparks."),
 (M, "Hallo, eine kurze Frage: Wie geht's Ihnen?"), (P(4), "Gut, danke."), (M, "Was machen Sie heute hier?"), (P(4), "Ich habe gleich eine Taufe."), (M, "Eine Taufe! Das haben wir heute noch nicht gehört. Wer wird denn getauft?"), (P(4), "Ein Kind von Freunden."), (M, "Schön! Hier im Dom?"), (P(4), "Nein, in der Heilig-Kreuz-Kirche."),
 (M, "Hallo, darf ich Ihnen eine Frage stellen? Wie geht es Ihnen?"), (P(5), "Sehr gut, ja."), (M, "Was machen Sie heute hier?"), (P(5), "Wir rennen durch Münster. Wir kommen aus Aachen, sind zu Besuch in Recke und sind jetzt mit der Schwiegermutter in Münster. Die ist jetzt gerade im dm.", unc("Place names as heard ('aen' = Aachen?)")),
 (M, "Und wie gefällt Ihnen die Stadt bisher?"), (P(5), "Sehr gut. Ich kenne die Stadt schon gut. Wir kommen öfters mal vorbei. Ja, sehr schöne Stadt."),
 (H, "Wohin gehen Ihre Reisen zum Beispiel?"), (R, "Zum Beispiel nach Berchtesgaden, oder nach Rügen, oder in den Harz, oder in die Eifel, oder in die Sächsische Schweiz."),
 (M, "Hallo, wie geht es Ihnen?"), (P(6), "Danke, gut."), (M, "Und was machen Sie heute?"), (P(6), "Ich bummle über den Markt."), (M, "Suchen Sie was Bestimmtes?"), (P(6), "Nein, einfach nur einen schönen Tag auf dem Markt."),
 (H, "Und Sie organisieren diese Touren?"), (R, "Ich organisiere und führe sie durch."), (H, "Ah ja. Wie viele Leute kommen immer ungefähr mit?"), (R, "Wenn es gut läuft, so 15."),
 (M, "Wie geht's Ihnen?"), (P(7), "Gut."), (M, "Was machen Sie heute hier?"), (P(7), "Einkaufen. Wocheneinkauf fürs Wochenende."), (M, "Suchen Sie nach was Bestimmtem?"), (P(7), "Ja, Kartoffeln habe ich gesucht. Habe ich schon gefunden."), (M, "Herzlichen Glückwunsch dazu!"),
 (M, "Hallo, wie geht's dir?"), (P(8), "Gut."), (M, "Und was machst du heute hier auf dem Markt?"), (P(8), "Ach so, ja, ich habe so ein paar Blumen gekauft."), (M, "Für wen sind denn die Blumen?"), (P(8), "Ach so, die sind für mich."), (M, "Okay, man muss sich ja selber auch mal was gönnen, ne?"), (P(8), "Ja, genau."),
 (M, "Und was machst du heute noch?"), (P(8), "Ach so, ich lerne heute."), (M, "Wir haben schon viele getroffen, die heute noch lernen müssen."), (P(8), "Ja, so ist das in Münster."),
 (H, "Und welche Altersgruppe sprechen Sie an?"), (R, "Von, bis? Von Kids bis Mitte 70. Je nachdem, wer noch so auf die Füße kommt für 20 Kilometer am Tag.", unc("ASR: 'was man so ne so noch auf die Füße kriegen kann'")), (H, "20 Kilometer am Tag!"),
 (M, "Hallöchen, eine kurze Frage: Wie geht's euch?"), (P(9), "Ja, ganz gut."), (M, "Ihr habt gerade Äpfel eingekauft. Wofür sind die?"), (P(9), "Wir backen einen Kuchen. Für heute Abend, einen Apfelkuchen.", unc("ASR: 'abends für den apfelteller'")),
 (M, "Was plant ihr noch so heute?"), (P(9), "Lernen."), (M, "Oh, wofür denn?"), (P(9), "Examen."), (M, "Ja, dann wünsche ich dabei ganz viel Erfolg!"),
 (M, "Hallo, wie geht's Ihnen?"), (P(10), "Danke, gut. Und Ihnen?"), (M, "Danke, auch sehr gut. Was machen Sie heute noch?"), (P(10), "Was ich heute noch mache? Die Sonne genießen. Und auf dem Markt bin ich fertig."),
 (M, "Hallo, eine kurze Frage: Wie geht's Ihnen?"), (P(11), "Danke, gut."), (M, "Was machen Sie heute?"), (P(11), "Einkaufen. Fisch kaufen für Leute, die ich heute bewirte, die mich besuchen."),
 (M, "Hallo, eine kurze Frage: Wie geht's?"), (P(12), "Gut."), (M, "Was machst du hier?"), (P(12), "Wir kaufen scharfe Soßen."), (M, "Scharfe Soßen! Für wen denn?"), (P(12), "Für einen Geburtstag heute Abend."), (M, "Ah, schön! Wer wird denn wie alt?"), (P(12), "Die junge Dame hier."), (M, "Wie alt wirst du denn?"), (P(13), "29."), (M, "29! Ja, herzlichen Glückwunsch schon mal!"),
 (H, "Und das kann man bei Ihnen dann auf einer Homepage buchen?"), (R, "Auf der Homepage kann man sich das anschauen, ja, richtig. Die Anmeldung, die läuft immer noch persönlich."), (H, "Okay, das heißt, Sie treffen auch die Auswahl und setzen die Gruppe ein Stück weit zusammen?"), (R, "Ach, Auswahl! Ich nehme jeden mit."),
 (M, "Hallo, Cari! Was machst du denn hier?"), (H, "Ja, ich bin gerade hier so am Schlendern, am Surfen. Weißt du, was man so macht, wenn man samstags durch die Stadt läuft."), (M, "Und wie geht's dir?"), (H, "Na klar, mir geht's gut. Ich hätte gerne ein bisschen länger geschlafen, aber ansonsten geht's gut."),
 (M, "Ja, das geht wahrscheinlich vielen hier so."), (H, "Waren nur acht Stunden, und ich schlafe samstags gern mal zehn."), (M, "Ich habe gehört, du schläfst jeden Tag gern mal 10 bis 12 Stunden."), (H, "Kann sein. Das Leben in Berlin!"),
 (M, "Hallo, eine kurze Frage: Wie geht's Ihnen?"), (P(14), "Ich bin noch übermüdet momentan. Ich komme gerade aus den Staaten."), (M, "Ah, was haben Sie in den Staaten gemacht?"), (P(14), "Ich habe da gearbeitet."), (M, "Dann haben Sie noch ein bisschen Jetlag?"), (P(14), "Ja, bisschen Jetlag. Aber ich genieße das jetzt hier in Münster auf dem Markt."),
 (M, "Hallo, wie geht es Ihnen?"), (P(15), "Danke, gut."), (M, "Ich sehe, Sie haben Blumen eingekauft. Für wen sind die, wenn ich fragen darf?"), (P(15), "Die habe ich geschenkt bekommen, von meinem Mann, zum Valentinstag. Ich trage die nur, weil er auch schon andere Sachen zu tragen hat."), (M, "Dann wünsche ich Ihnen beiden noch einen schönen Valentinstag!"),
 (H, "Kann sich das auch jeder leisten?"), (R, "Nun ja, ich sage mal so: Ich meine, dass sie relativ günstig sind. Allerdings gibt es auch Leute, die dafür kein Geld haben, natürlich. Aber durchaus sind sie sehr günstig. Man kann sie sich leisten, wenn man ein arbeitender Mensch oder Rentner ist."),
 (M, "Hallo, eine kurze Frage: Wie geht's Ihnen?"), (P(16), "Sehr gut."), (M, "Was machen Sie heute hier?"), (P(16), "Auf den Markt gehen, einkaufen."), (M, "Und, sind Sie schon fündig geworden?"), (P(16), "Noch nicht, aber wir wissen genau, was wir wollen: Käse. Wir gehen zum Käsestand."),
 (M, "Hallöchen, wie geht's euch?"), (P(17), "Oh, nicht so gut."), (M, "Was macht ihr denn hier so auf dem Markt?"), (P(17), "Ganz schnell."), (M, "Okay, schönen Tag noch!"),
 (H, "Martin, hallo! Du bist jetzt seit einer Stunde unterwegs. Wie sind die Antworten?"), (M, "Ich habe tolle Leute heute getroffen, interessante Antworten gekriegt, und ich würde sagen: Macht euch selbst ein Bild davon."),
 (H, "Sehr cool. Bist du zufrieden mit deiner Rolle als Moderator?"), (M, "Ja, ich glaube, ich kann mich da einfinden, ne?"),
 (H, "Liebe Zuschauer, das war's für heute. Jetzt seid aber ihr dran: Ihr könnt uns schreiben, wie geht's euch? Das interessiert uns natürlich erst mal. Und wir haben heute ein Spezialangebot, denn Martin wird all eure Antworten korrigieren. Bitte immer nur maximal zwei Sätze, sonst wird's zu lang."),
 (H, "Schreibt uns in die Kommentare: Wie geht's euch? Und ich freue mich total, ich hoffe, du kommst noch mal zurück zu Easy German. Es war sehr schön mit dir!"), (M, "Na klar, gerne. Bis zum nächsten Mal, ciao!"),
]
for a in [(0, "(whole video)", "(edited)", "Early Easy German episode filmed at the weekly market in Münster (around carnival and Valentine's Day). Many short interviews; a tour guide is interviewed in between.", "high"),
          (68, "gebrantene Nudeln", "gebratene Nudeln", "ASR", "high"), (113, "ich hab gich eine Taufe", "Ich habe gleich eine Taufe", "ASR", "high"),
          (152, "aus dem dm rauskommt", "(omitted)", "Short exchange shortened", "medium"), (162, "berchesgarden", "Berchtesgaden", "Place name", "high"),
          (236, "gehst du noch in die BIP dafür … heute nicht aber sonst normalerweise schon", "(omitted)", "Short exchange shortened", "medium"),
          (322, "könen wir kurz mal rauhalten ne ja Frische wollen wir was wirklich verraten weiß ich nicht muss ich fragen ne", "(omitted)", "Unclear joke omitted", "low"),
          (488, "käsewäsche wahrscheinlich oder ja natürlich wosonst", "(omitted)", "Unclear name of a cheese stand omitted", "low")]:
    c.log(*a)
V = c.vocab
V("nicht klagen können", "Ausdruck", "can't complain", "Danke, ich kann nicht klagen.", "Wie geht's? – Ich kann nicht klagen.", level="expression", group="Befinden")
V("bestens", "Adv.", "excellent, very well", "Bestens, bestens!", "Mir geht's bestens.", group="Befinden")
V("Hallöchen", "Begrüßung (ugs.)", "hello there (cute, informal)", "Hallöchen! Eine kurze Frage an euch", "Hallöchen, wie geht's?", level="expression", group="Begrüßung")
V("etwas Bestimmtes", "Ausdruck", "something in particular", "Kauft ihr was Bestimmtes ein?", "Suchen Sie etwas Bestimmtes?", level="expression", group="Einkaufen")
V("zu Besuch sein", "Ausdruck", "to be visiting", "Also ich bin heute zu Besuch.", "Meine Eltern sind zu Besuch.", level="expression", group="Freizeit")
V("schmecken", "Verb", "to taste (good)", "Hat's geschmeckt?", "Die Suppe schmeckt sehr gut.", group="Essen", forms="schmeckt – hat geschmeckt")
V("das Übliche", "Ausdruck", "the usual", "Ach, das Übliche, fürs Examen.", "Was gibt's Neues? – Das Übliche.", level="expression", group="Alltag")
V("Examen", "Nomen", "(state) exam", "fürs Examen", "Sie schreibt im Juni ihr Examen.", article="das", plural="die Examen", group="Bildung")
V("Wanderreise", "Nomen", "walking holiday", "Meine Wanderreisen, natürlich.", "Wir machen eine Wanderreise in den Alpen.", article="die", plural="die Wanderreisen", group="Reisen")
V("Nationalpark", "Nomen", "national park", "in deutsche Nationalparks", "Der Nationalpark Harz ist sehr schön.", article="der", plural="die Nationalparks", group="Natur")
V("Taufe", "Nomen", "baptism, christening", "Ich habe gleich eine Taufe.", "Die Taufe ist am Sonntag in der Kirche.", article="die", plural="die Taufen", group="Feste", note="taufen; getauft werden")
V("Schwiegermutter", "Nomen", "mother-in-law", "mit der Schwiegermutter in Münster", "Meine Schwiegermutter kocht sehr gut.", article="die", plural="die Schwiegermütter", group="Familie")
V("bummeln", "Verb", "to stroll", "Ich bummle über den Markt.", "Am Samstag bummeln wir durch die Stadt.", group="Freizeit", forms="bummelt – ist gebummelt", note="der Einkaufsbummel")
V("durchführen", "Verb, trennbar", "to carry out, to lead", "Ich organisiere und führe sie durch.", "Wer führt die Tour durch?", group="Arbeit", forms="führt durch – hat durchgeführt", note="Recycled from chapter 45")
V("Wocheneinkauf", "Nomen", "weekly shopping", "Wocheneinkauf fürs Wochenende.", "Den Wocheneinkauf mache ich samstags.", article="der", plural="die Wocheneinkäufe", group="Einkaufen")
V("Herzlichen Glückwunsch!", "Ausdruck", "Congratulations!", "Herzlichen Glückwunsch dazu!", "Herzlichen Glückwunsch zum Geburtstag!", level="expression", group="Feste")
V("sich etwas gönnen", "Verb, refl.", "to treat oneself", "man muss sich ja selber auch mal was gönnen, ne?", "Heute gönne ich mir ein Eis.", group="Freizeit", forms="gönnt sich – hat sich gegönnt", note="Recycled from chapter 24")
V("Altersgruppe", "Nomen", "age group", "Und welche Altersgruppe sprechen Sie an?", "Das Buch ist für alle Altersgruppen.", article="die", plural="die Altersgruppen", group="Gesellschaft")
V("bewirten", "Verb", "to entertain (guests), to serve", "Fisch kaufen für Leute, die ich heute bewirte", "Wir bewirten heute zehn Gäste.", level="extra", group="Feste", forms="bewirtet – hat bewirtet")
V("scharf", "Adj.", "spicy; sharp", "Wir kaufen scharfe Soßen.", "Das Curry ist mir zu scharf.", group="Essen")
V("Anmeldung", "Nomen", "registration", "Die Anmeldung, die läuft immer noch persönlich.", "Die Anmeldung ist bis Freitag möglich.", article="die", plural="die Anmeldungen", group="Formulare", note="sich anmelden")
V("Auswahl", "Nomen", "selection, choice", "das heißt, Sie treffen auch die Auswahl", "Der Markt hat eine große Auswahl.", article="die", plural="(kein Plural)", group="Einkaufen", colloc="eine Auswahl treffen")
V("schlendern", "Verb", "to stroll, to saunter", "ich bin gerade hier so am Schlendern", "Wir schlendern am Fluss entlang.", group="Freizeit", forms="schlendert – ist geschlendert")
V("übermüdet", "Adj.", "overtired", "Ich bin noch übermüdet momentan.", "Nach der Nachtschicht war sie total übermüdet.", group="Befinden")
V("Jetlag", "Nomen", "jet lag", "Dann haben Sie noch ein bisschen Jetlag?", "Nach dem Flug hatte ich drei Tage Jetlag.", article="der", plural="(kein Plural)", group="Reisen")
V("etwas geschenkt bekommen", "Ausdruck", "to be given something as a present", "Die habe ich geschenkt bekommen", "Das Buch habe ich geschenkt bekommen.", level="expression", group="Feste")
V("fündig werden", "Ausdruck", "to find what one is looking for", "sind Sie schon fündig geworden?", "Auf dem Flohmarkt bin ich fündig geworden.", level="expression", group="Einkaufen")
V("sich ein Bild machen", "Ausdruck", "to form an opinion, to see for oneself", "Macht euch selbst ein Bild davon.", "Mach dir selbst ein Bild!", level="expression", group="Meinung")
c.grammar_new("befinden", "Wie geht's? – Antworten von super bis nicht so gut", "Asking and answering 'How are you?'",
 "Wie geht es dir/Ihnen? uses the dative: es geht mir/dir/Ihnen gut. Short forms: Wie geht's? – Gut, danke. Und dir/Ihnen? Answers range from very positive (bestens, super, sehr gut, ich kann nicht klagen) to neutral (es geht, ganz gut, ganz okay) and negative (nicht so gut, ich bin übermüdet, mir geht's schlecht). Germans often answer honestly – 'Wie geht's?' is a real question, not only a greeting.",
 {"head": ["😀 → 😐 → 😞", "Antwort"], "rows": [["sehr positiv", "Bestens! / Super! / Sehr gut, danke!"], ["positiv", "Gut, danke. / Ich kann nicht klagen."], ["neutral", "Ganz gut. / Es geht. / Geht so."], ["negativ", "Nicht so gut. / Ich bin übermüdet. / Mir geht's schlecht."], ["Gegenfrage", "Und dir? / Und Ihnen? / Und selber?"]]},
 ["Martin, wie geht's dir?", "Danke, ich kann nicht klagen. Und selber?", "Danke, gut. Und Ihnen?"],
 ["Wie geht es Ihnen? – Sehr gut, danke. Und Ihnen?", "Na, wie geht's? – Geht so, ich bin ein bisschen müde.", "Mir geht's heute bestens!"],
 "Not *Wie geht es du?* – it is dative: Wie geht es dir / Ihnen / euch? And not *Ich bin gut* for 'I'm fine' – say: Mir geht es gut.",
 [{"q": "Wie geht es ___? (du)", "a": "dir"}, {"q": "___ geht es gut. (ich)", "a": "Mir"}, {"q": "Danke, gut. Und ___? (Sie)", "a": "Ihnen"}])
c.grammar_lib("register", ["Hallo, darf ich Ihnen eine Frage stellen? Wie geht es Ihnen?", "Hallöchen! Eine kurze Frage an euch: Wie geht's euch?", "Kurze Frage an dich: Wie geht's dir?"],
 new=["Guten Tag, wie geht es Ihnen? (formell)", "Hey, wie geht's dir? (informell)", "Hallo zusammen, wie geht's euch? (Gruppe)"],
 note="Martin switches between du (young people, students), ihr (groups) and Sie (older people) – a typical feature of street interviews. Hallöchen is very informal and playful.",
 title_en="Review: du, ihr or Sie? – adapting to the person")
c.grammar_lib("passiv", ["Was muss denn heute noch gemacht werden?", "Wer wird denn getauft?"],
 new=["Was muss noch gekauft werden?", "Das Kind wird am Sonntag getauft.", "Die Gruppe wird persönlich zusammengestellt."],
 note="Passive in questions: Wer wird getauft? Was muss gemacht werden? – the action is in focus.", title_en="Review: Wer wird getauft? – passive questions")
t = c.t
c.write(
 title_de="Wie geht's?", title_en="Asking how people are – at the market in Münster",
 hook="It's carnival time and almost Valentine's Day: Martin asks people at the weekly market in Münster how they are. The answers: super, bestens, übermüdet with jet lag – plus a christening, scharfe Soßen for a 29th birthday, flowers for oneself and a tour guide who promotes walking holidays.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann fragen, wie es jemandem geht, und antworten.", "en": "I can ask and answer 'How are you?'"},
  {"de": "Ich kann zwischen du, ihr und Sie wechseln.", "en": "I can switch between du, ihr and Sie."},
  {"de": "Ich kann kurz Small Talk auf dem Markt machen.", "en": "I can make small talk at a market."},
  {"de": "Ich kann gratulieren und gute Wünsche aussprechen.", "en": "I can congratulate and wish people well."},
  {"de": "Ich kenne Wörter rund um Einkaufen und Freizeit.", "en": "I know words about shopping and free time."}],
 toc={"kommunikation": ["nach dem Befinden fragen", "Small Talk", "gratulieren und wünschen"], "wortschatz": ["Befinden", "Markt und Einkaufen", "Feste und Freizeit"], "grammatik": ["Wie geht es dir/Ihnen? – Dativ", "du, ihr oder Sie?", "Wer wird getauft? – Passivfragen"], "aussprache": ["Begrüßungen: Hallöchen, Moin, Servus"], "landeskunde": "Münster – Fahrräder, Studenten und Wochenmarkt", "film": "Asking \"How are you?\" in German"},
 meet_episode={"intro": "In an early Easy German episode, Cari hands the microphone to her friend Martin in Münster. At the busy Saturday market he asks dozens of people how they are and what they are doing today. In between, Cari talks to a tour guide who offers ecological walking holidays.",
  "speakers": ["Cari", "Martin"], "format": "Many very short street interviews at a weekly market.",
  "before_watch": ["How do you answer 'How are you?' in your language?", "Is it a real question or just a greeting?", "Do you like going to markets?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where was the video filmed?", "options": ["At the market in Münster", "At a station in Berlin", "In a university"], "answer": 0},
   {"q": "How do most people answer?", "options": ["Good / very good", "Badly", "They don't answer."], "answer": 0},
   {"q": "Which holiday is mentioned?", "options": ["Valentine's Day", "Christmas", "Easter"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where is Person 2 going after the market?", "options": ["To the library to study", "Home to cook", "To the cathedral"], "answer": 0, "t": t("In die Bibliothek")},
   {"q": "What kind of trips does the tour guide offer?", "options": ["Ecological walking trips to national parks", "Bus tours abroad", "Cruises"], "answer": 0, "t": t("ökologische Wanderreisen")},
   {"q": "Who are Person 8's flowers for?", "options": ["For herself", "For her mother", "For a friend"], "answer": 0, "t": t("die sind für mich")},
   {"q": "Why is Person 14 overtired?", "options": ["He just came back from the USA.", "He worked all night.", "He was at a party."], "answer": 0, "t": t("aus den Staaten")},
   {"q": "How many people usually join the tour guide's trips?", "options": ["About 15", "About 50", "About 5"], "answer": 0, "t": t("so 15")}]}},
 vocab_map={"title": "Wie geht's?", "groups": [
   {"label": "Befinden", "items": ["nicht klagen können", "bestens", "übermüdet", "der Jetlag", "Hallöchen", "das Übliche"]},
   {"label": "Markt und Einkaufen", "items": ["der Wocheneinkauf", "etwas Bestimmtes", "fündig werden", "die Auswahl", "scharf", "schmecken"]},
   {"label": "Freizeit und Feste", "items": ["bummeln", "schlendern", "zu Besuch sein", "die Taufe", "Herzlichen Glückwunsch!", "etwas geschenkt bekommen", "sich etwas gönnen", "bewirten", "die Schwiegermutter"]},
   {"label": "Reisen und Organisation", "items": ["die Wanderreise", "der Nationalpark", "durchführen", "die Altersgruppe", "die Anmeldung", "das Examen", "sich ein Bild machen"]}]},
 pronunciation={"focus": "Begrüßungen in Deutschland", "explanation": "Greetings differ by region and situation: Hallo (everywhere), Hallöchen (playful), Moin (north), Grüß Gott / Servus (south, Austria), Guten Tag (formal). Wie geht's is pronounced as one word: [viː ˈɡeːts]. The answer 'Gut, danke' has a short pause after gut.",
  "items": [{"de": "Hallöchen!", "note": "hal-LÖ-chen, ö + soft ch"}, {"de": "Wie geht's?", "note": "wie GEHTS"}, {"de": "Ich kann nicht klagen.", "note": "stress on KLA-gen"}, {"de": "Moin! / Servus!", "note": "north / south"}],
  "task": "Begrüßen Sie drei Personen: einen Freund (du), eine Gruppe (ihr) und eine ältere Dame (Sie)."},
 real_life=[{"title": "Auf dem Wochenmarkt", "context": "Eine Kundin trifft eine Nachbarin. / A customer meets her neighbour.", "lines": [
   {"speaker": "Frau Lehmann", "text": "Guten Morgen, Frau Bauer! Wie geht es Ihnen?"}, {"speaker": "Frau Bauer", "text": "Danke, ich kann nicht klagen. Und Ihnen?"},
   {"speaker": "Frau Lehmann", "text": "Bestens! Ich kaufe Fisch, heute Abend bewirte ich meine Familie."}, {"speaker": "Frau Bauer", "text": "Schön! Ich bummle nur ein bisschen. Vielleicht werde ich beim Käsestand fündig."},
   {"speaker": "Frau Lehmann", "text": "Dann noch einen schönen Samstag!"}]},
  {"title": "Unter Freunden", "context": "Zwei Studierende treffen sich. / Two students meet.", "lines": [
   {"speaker": "Tim", "text": "Hey, wie geht's dir?"}, {"speaker": "Lina", "text": "Geht so, ehrlich gesagt. Ich bin total übermüdet, ich lerne fürs Examen."},
   {"speaker": "Tim", "text": "Oh je. Dann gönn dir doch mal eine Pause! Wollen wir auf dem Markt was essen?"}, {"speaker": "Lina", "text": "Gute Idee. Danach muss ich aber wieder in die Bibliothek."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["bestens", "excellent"], ["übermüdet", "overtired"], ["bummeln", "to stroll"], ["die Taufe", "christening"], ["scharf", "spicy"], ["die Auswahl", "selection"], ["fündig werden", "to find what you want"], ["der Wocheneinkauf", "weekly shopping"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was machen sie?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was hat Person 2 gegessen?", "options": ["gebratene Nudeln", "eine Bratwurst", "Fisch"], "answer": 0, "explain": "„Es gab gebratene Nudeln.“", "t": t("gebratene Nudeln")},
   {"q": "Wo ist die Taufe von Person 4?", "options": ["in der Heilig-Kreuz-Kirche", "im Dom", "zu Hause"], "answer": 0, "explain": "„Nein, in der Heilig-Kreuz-Kirche.“", "t": t("Heilig-Kreuz-Kirche")},
   {"q": "Was hat Person 7 gesucht und gefunden?", "options": ["Kartoffeln", "Äpfel", "Blumen"], "answer": 0, "explain": "„Kartoffeln habe ich gesucht. Habe ich schon gefunden.“", "t": t("Kartoffeln")},
   {"q": "Warum kauft Person 12 scharfe Soßen?", "options": ["für einen Geburtstag", "für ein Picknick", "für die Arbeit"], "answer": 0, "explain": "„Für einen Geburtstag heute Abend.“", "t": t("Für einen Geburtstag")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Viele junge Leute müssen heute noch lernen.", "answer": True, "explain": "„Wir haben schon viele getroffen, die heute noch lernen müssen.“", "t": t("die heute noch lernen müssen")},
   {"q": "Cari hat heute zehn Stunden geschlafen.", "answer": False, "explain": "Nur acht Stunden.", "t": t("Waren nur acht Stunden")},
   {"q": "Die Frau mit den Blumen hat sie selbst gekauft.", "answer": False, "explain": "Ihr Mann hat sie ihr geschenkt.", "t": t("von meinem Mann")},
   {"q": "Beim Reiseleiter kann man sich online anmelden.", "answer": False, "explain": "„Die Anmeldung … läuft immer noch persönlich.“", "t": t("persönlich")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Wie geht es …?", "instruction_de": "Ergänzen Sie dir, Ihnen, euch oder mir.", "instruction_en": "Fill in.", "items": [
   {"q": "Hallo Martin, wie geht's ___?", "answers": ["dir"], "explain": "du → dir."},
   {"q": "Guten Tag, Frau Meyer, wie geht es ___?", "answers": ["Ihnen"], "explain": "Sie → Ihnen."},
   {"q": "Hallo zusammen, wie geht's ___?", "answers": ["euch"], "explain": "ihr → euch."},
   {"q": "Danke, ___ geht's gut.", "answers": ["mir"], "explain": "ich → mir."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "du, ihr oder Sie?", "instruction_de": "Ergänzen Sie das passende Pronomen.", "instruction_en": "Fill in the right pronoun.", "items": [
   {"q": "(zu einer älteren Dame) Was machen ___ heute hier?", "answers": ["Sie"], "explain": "formell."},
   {"q": "(zu zwei Studenten) Was macht ___ heute hier?", "answers": ["ihr"], "explain": "Gruppe, informell."},
   {"q": "(zu einer Studentin) Was machst ___ heute noch?", "answers": ["du"], "explain": "informell."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Passiv-Fragen", "instruction_de": "Ergänzen Sie wird oder werden.", "instruction_en": "Fill in.", "items": [
   {"q": "Wer ___ denn getauft?", "answers": ["wird"], "explain": "Singular."},
   {"q": "Was muss heute noch gemacht ___?", "answers": ["werden"], "explain": "Modalverb + Partizip + werden."},
   {"q": "Wie viele Kinder ___ am Sonntag getauft?", "answers": ["werden"], "explain": "Plural."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["eine Frage", "Darf ich Ihnen", "stellen?"], "answer": "Darf ich Ihnen eine Frage stellen?", "alt": []},
   {"words": ["nicht klagen.", "Ich", "kann"], "answer": "Ich kann nicht klagen.", "alt": []},
   {"words": ["fündig geworden?", "Sie", "schon", "Sind"], "answer": "Sind Sie schon fündig geworden?", "alt": []},
   {"words": ["was gönnen.", "Man muss", "sich", "auch mal"], "answer": "Man muss sich auch mal was gönnen.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Ich kann nicht klagen.“", "options": ["Mir geht es gut.", "Mir geht es schlecht.", "Ich darf nichts sagen."], "answer": 0, "explain": "= Es geht mir gut.", "t": t("ich kann nicht klagen")},
   {"q": "„Macht euch selbst ein Bild davon.“", "options": ["Seht selbst und urteilt.", "Malt ein Bild.", "Macht ein Foto."], "answer": 0, "explain": "= Bildet euch selbst eine Meinung.", "t": t("Macht euch selbst ein Bild")},
   {"q": "„Das Übliche.“", "options": ["das, was immer gemacht wird", "etwas Neues", "etwas Schlechtes"], "answer": 0, "explain": "üblich = normal.", "t": t("das Übliche")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Wie geht's euch?", "instruction_de": "Antworten Sie Martin im Kommentar (maximal zwei bis drei Sätze): Wie geht es Ihnen heute und warum? Was machen Sie heute noch? Schreiben Sie dann einen zweiten Kommentar, in dem Sie jemandem gratulieren.", "instruction_en": "Answer Martin in a short comment and write a congratulation.",
   "items": [{"q": "Befinden + Plan / Glückwunsch"}],
   "model": "Hallo Martin! Mir geht's heute bestens, weil die Sonne scheint und ich frei habe. Ich bummle gleich über den Markt und gönne mir danach einen Kaffee.\n\nLiebe Sara, herzlichen Glückwunsch zum 29. Geburtstag! Ich wünsche dir ein tolles Jahr, viel Gesundheit und viel Erfolg beim Examen. Bis heute Abend – ich bringe scharfe Soßen mit!"}],
 speaking_mission={"goal": "Machen Sie Martins Umfrage: Fragen Sie fünf Personen, wie es ihnen geht und was sie heute machen. / Do Martin's survey.",
  "prep": ["Wählen Sie du, ihr oder Sie passend zur Person.", "Stellen Sie immer eine Nachfrage.", "Verabschieden Sie sich mit einem guten Wunsch."],
  "starters": ["Hallöchen, eine kurze Frage: Wie geht's dir/euch/Ihnen?", "Was machst du heute noch?", "Suchen Sie was Bestimmtes?", "Herzlichen Glückwunsch!", "Dann noch einen schönen Tag!"],
  "checklist": ["I used dir / euch / Ihnen correctly.", "I asked a follow-up question.", "I answered with more than 'gut'.", "I used a farewell wish."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Wie geht es ___? (Sie)", "a": "Ihnen"}, {"q": "Wie sagt man „I'm fine“?", "a": "Mir geht es gut."}, {"q": "Was bedeutet „Ich kann nicht klagen“?", "a": "Mir geht es gut."},
   {"q": "Was ist eine Taufe?", "a": "eine christliche Zeremonie, oft für Babys"}, {"q": "Gegenteil von „ausgeschlafen“?", "a": "übermüdet"}, {"q": "Was sagt man zum Geburtstag?", "a": "Herzlichen Glückwunsch!"}, {"q": "Wer ___ getauft?", "a": "wird"}],
  "can_do": ["I can ask and answer how people are.", "I can choose du, ihr or Sie.", "I can make small talk at a market.", "I can congratulate and wish people well."]},
 sprachmemo={"prompts": ["Wie geht es Ihnen heute? Warum?", "Was machen Sie normalerweise samstags?", "Gratulieren Sie einer Freundin zum Geburtstag.", "Gehen Sie gern auf Wochenmärkte? Was kaufen Sie dort?"]},
 culture_note={"title": "Münster – Fahrräder, Studenten und Wochenmarkt", "text": "Münster in Westphalia is known as Germany's bicycle capital: there are more bikes than inhabitants. With about 60,000 students it is also one of Germany's biggest university towns – which explains why so many people in the video 'still have to study' on a Saturday. Every Wednesday and Saturday, a large market takes place on the Domplatz in front of St. Paul's Cathedral. In Germany, 'Wie geht's?' is usually meant as a real question: people often answer honestly, also with 'nicht so gut', and a short conversation may follow."})
