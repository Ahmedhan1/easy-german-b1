"""ep057 – What do you need in life? | Easy German 340"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(57, "I0_3RJsiem4", "What do you need in life? | Easy German 340", 575,
            ads=[(534, 562, "dabei könnt ihr uns helfen … mitglied … einen dollar pro woche")])
H, J, I, P = "Cari", "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, was ist heute unser Thema bei Easy German?"), (J, "Unser Thema heute ist: Was braucht man im Leben, um einigermaßen glücklich zu sein?"), (H, "Und ist das eine ideelle Frage oder eine materielle Frage?"), (J, "Es ist eine generelle Frage."), (H, "Ich bin gespannt. Hier ist ein Mikrofon."), (J, "Danke sehr. Und los geht's!", unc("ASR: 'ist das eine ideale frage' – probably 'ideelle'")),
 (I, "Was braucht man im Leben, um glücklich zu sein?"), (P(1), "Gute Freunde, Zeit, Familie, eine tolle Frau, Kinder, Arbeit. Ja, das war's schon.", unc("ASR: 'kinderarbeit' – a list: Kinder, Arbeit")),
 (P(2), "Da sind, glaube ich, mehrere Bestandteile wesentlich. Ein wichtiger Faktor, um glücklich zu sein, ist nicht nur Gesundheit. Geld ist natürlich auch ein gewisser Faktor."),
 (P(3), "Die Ausgeglichenheit. Dass man ausgeglichen ist. Keine Ahnung, was braucht man alles? Mehrere Kleinigkeiten, die das ganze Bild zum Glück machen.", unc("ASR: 'die ausgelassenheit dass man ausgeglichen ist'")),
 (P(4), "Liebe. Ihre Freunde, andere Menschen und Liebe, und auch ein bisschen Glück, wahrscheinlich."), (P(5), "Schwierige Frage. Freunde, Selbstvertrauen, Glück, Gesundheit und Liebe. Ja, viel Liebe."), (P(6), "Sonnenschein und ein bisschen Glück."),
 (P(7), "Damit man wirklich glücklich ist, muss man sich mit glücklichen Sachen umgeben, das heißt, mit glücklichen Menschen. Man ist nicht einfach glücklich von innen heraus. Es kommt darauf an, mit wem man sich umgibt, die Leute um einen herum. Wenn man sich mit Leuten umgibt, die nur unglücklich sind, dann färbt das am Ende auf einen ab. Deswegen: Liebe steckt an, Positives steckt an.", unc("Answer partly unclear; smoothed")),
 (I, "Und was braucht man an Gegenständen im Leben, um klarzukommen?"), (P(8), "Essen, trinken und ein kleines bisschen Wärme.", unc("ASR: 'ein kleines bisschen wahr'")),
 (I, "Und was brauchst du an Elektronik, um zu überleben?"), (P(9), "Um zu überleben? Ja, eigentlich … man kann auch ohne Handy überleben. Aber ich glaube, wenn man getrennt ist von den Menschen, die man liebt, dann braucht man schon ein Handy oder Internet, um sich zu verbinden und sich ab und zu zu sprechen."),
 (P(10), "Ich habe gerade zwei Wochen ohne Elektronik hinter mir. Also gar nichts."), (I, "Und war das jetzt vorsätzlich oder ein Zufall?"), (P(10), "Vorsätzlich."), (I, "Sie haben sich vorgenommen: zwei Wochen ohne iPhone und Apps?"), (P(10), "Ja. Wir waren auf dem Wasser. Super!", unc("Answer partly unclear")),
 (P(11), "Ich möchte das auch manchmal, aber nur zehn Minuten lang."),
 (P(12), "Das hängt davon ab. Also das kann man nicht generell sagen. Ich glaube, man kann ganz gut ohne jegliche elektronische Geräte, oder vielleicht mit einem Telefon, glücklich sein. Aber man braucht nicht unbedingt ein Smartphone. Ich brauche es aber."),
 (P(13), "Na ja, eigentlich braucht man nicht viel, weil wir es früher auch ohne Elektronik geschafft haben. Das ging auch. Aber ein Smartphone ist schon wichtig. Telefon, Internet."),
 (P(14), "Ich habe selbst einen Computer und möchte darauf nicht verzichten. Das reicht eigentlich. Einen Fernseher brauchen wir nicht mehr, das geht alles über den PC heute."),
 (P(15), "Den Herd brauche ich auf jeden Fall."), (I, "Was hättest du lieber: einen Herd oder ein Smartphone?"), (P(15), "Einen Herd."), (I, "Und welche elektronischen Geräte braucht man, um klarzukommen?"), (P(16), "Ein Smartphone!"),
 (I, "Und was braucht man an Gegenständen in der Küche?"), (P(17), "Da habe ich eine Menge: Töpfe, Pfannen, Besteck, Gewürze. Ist ja gar kein Gegenstand, aber die Küche …"),
 (P(18), "Die wichtigsten Sachen in der Küche: Backofen, E-Herd, Wasser. Also in der Küche braucht man auf jeden Fall einen Herd oder Feuer, um zu kochen, und einen Kühlschrank eigentlich auch, um Sachen zu kühlen. Dann also doch wieder Elektronik. Und natürlich Lebensmittel."),
 (P(19), "Messer, einen Topf und eine Pfanne, einen Kochlöffel."), (P(20), "Töpfe, Pfannen, Löffel, also Kochlöffel, meine ich, Geschirrtücher. Alles, was man da hat."), (P(21), "Essen, und Töpfe und Schüsseln und Tassen. Ja, ein Kühlschrank."), (I, "Eine Mikrowelle?"), (P(21), "Nein, habe ich nicht."),
 (I, "Und im Badezimmer?"), (P(22), "Im Badezimmer braucht man eine Zahnbürste und vielleicht noch Seife und den Rasierapparat, falls man sich rasieren möchte."), (P(23), "Toilette, Waschbecken, Dusche."), (P(24), "Eine Seife, die Dusche, laufendes Wasser, fließendes Wasser."),
 (P(25), "Zahnbürste, Shampoo, Duschgel, Handtücher, Toilette, Klopapier, die Dusche. Sonst kann man sich nicht waschen, das wäre blöd.", unc("ASR: 'handlicher toilette'")),
 (I, "Und das Wohnzimmer?"), (P(26), "Ein Sofa, auf jeden Fall. Ein Sofa zum Entspannen und zum Drauflegen. Und ein Bücherregal."), (P(27), "Eine Couch, ein Teppich und ein Kamin."),
 (I, "Im Schlafzimmer?"), (P(28), "Ein Bett und Bettzeug und schöne Bettwäsche. Ein bequemes Bett."), (P(29), "Genau, eine schöne Matratze. Und das Wichtigste ist schöne Bettwäsche, aber auch ein bequemes Kissen."),
 (P(30), "Ich glaube, da braucht man eine Matratze, eine warme Decke und ein Kopfkissen. Die Matratze ist schon echt der Hauptbestandteil des Schlafzimmers."), (I, "Und was ist wichtiger: eine bequeme Matratze oder ein bequemes Kissen?"),
 (P(31), "Ich brauche ein Kissen. Ich stelle an ein Kissen ganz große Anforderungen. Die Matratze ist mir egal, aber ein gutes Kissen ist schon wichtig.", unc("ASR: 'ich brauche mitgerissen ich stelle lang ist ein ganz großer anforderungen'")),
 (I, "Und im Arbeitszimmer?"), (P(32), "Schreibtisch und Stuhl. Wahrscheinlich ein gutes Licht, eine gute Schreibtischlampe. Ordnung muss sein."), (P(33), "Ein Block und Stifte, ein Radiergummi."), (P(34), "Im Arbeitszimmer braucht man wahrscheinlich einen Computer, vielleicht auch eine Schreibmaschine und einen Stift."),
 (I, "Habt ihr ein Arbeitszimmer, oder ist euer Schreibtisch in der Küche, wie bei mir zum Beispiel?"), (P(35), "Ich habe derzeit kein eigenes Arbeitszimmer so richtig. Brauche ich jetzt aber auch nicht."), (I, "Arbeitest du im Bett?"), (P(35), "Eigentlich arbeite ich gar nicht."),
 (I, "Wo arbeitest du?"), (P(36), "In meinem Bett. Ich habe einen Schreibtisch, aber ich benutze ihn nicht. In meinem Bett wird meistens gearbeitet."), (P(37), "Ein Arbeitszimmer habe ich nicht."), (I, "Wo steht Ihr Schreibtisch denn?"), (P(37), "In der Küche."),
 (H, "Okay, Janusch, was brauchst du, um glücklich zu sein?"), (J, "Mein Laptop, mein iPhone. Etwas Sinn im Leben, etwas Erfolg im Leben, etwas Ruhe im Leben. Meine Gitarre und meine Boombox im Badezimmer."),
 (H, "Wir hoffen, euch hat das Video gefallen, und jetzt schreibt uns mal bitte euren Kommentar: Was braucht ihr, um glücklich zu sein? Tschüss und bis nächste Woche!"), (J, "Wichtige Frage!"),
]
for a in [(0, "(whole video)", "(edited)", "Older episode with weak lower-case ASR captions. Many lists of objects; unclear words are omitted or flagged.", "medium"),
          (0, "bei esi thermen und systeme", "bei Easy German", "ASR", "high"), (141, "liebe steckt positives an", "Liebe steckt an, Positives steckt an", "ASR", "medium"),
          (243, "den herd er brauche hier", "Den Herd brauche ich", "ASR", "medium"), (250, "ein herz", "einen Herd", "ASR (Herz → Herd)", "high"),
          (347, "im badezuber", "im Badezimmer", "ASR", "high"), (389, "ein sofa kuchen zum entspannen", "ein Sofa zum Entspannen", "ASR", "medium"),
          (417, "und sollten wissen gesellschaft matratze", "(omitted)", "Unclear fragment omitted", "low"), (451, "auch wieder gaal", "(omitted)", "Unclear fragment omitted", "low")]:
    c.log(*a)
V = c.vocab
V("einigermaßen", "Adv.", "reasonably, fairly", "Was braucht man im Leben, um einigermaßen glücklich zu sein?", "Ich spreche einigermaßen gut Deutsch.", group="Meinung")
V("materiell", "Adj.", "material", "Und ist das eine ideelle Frage oder eine materielle Frage?", "Materielle Dinge machen nicht glücklich.", group="Leben", note="Gegenteil: ideell")
V("Bestandteil", "Nomen", "component, part", "Da sind, glaube ich, mehrere Bestandteile wesentlich.", "Liebe ist ein wichtiger Bestandteil des Lebens.", article="der", plural="die Bestandteile", group="Leben", note="Hauptbestandteil = main component")
V("wesentlich", "Adj.", "essential, significant", "Da sind, glaube ich, mehrere Bestandteile wesentlich.", "Das ist ein wesentlicher Punkt.", group="Meinung")
V("Gesundheit", "Nomen", "health", "ist nicht nur Gesundheit", "Gesundheit ist das Wichtigste.", article="die", plural="(kein Plural)", group="Leben", note="gesund")
V("ausgeglichen", "Adj.", "balanced, even-tempered", "Dass man ausgeglichen ist.", "Nach dem Yoga fühle ich mich ausgeglichen.", group="Gefühle", note="die Ausgeglichenheit")
V("Selbstvertrauen", "Nomen", "self-confidence", "Freunde, Selbstvertrauen, Glück, Gesundheit und Liebe.", "Sport gibt mir Selbstvertrauen.", article="das", plural="(kein Plural)", group="Gefühle")
V("sich umgeben mit", "Verb, refl. + Präp.", "to surround oneself with", "muss man sich mit glücklichen Sachen umgeben", "Umgib dich mit positiven Menschen.", group="Leben", forms="umgibt sich – hat sich umgeben")
V("abfärben auf", "Verb, trennbar + Präp.", "to rub off on", "dann färbt das am Ende auf einen ab", "Ihre gute Laune färbt auf alle ab.", level="extra", group="Gefühle", forms="färbt ab – hat abgefärbt")
V("anstecken", "Verb, trennbar", "to infect; to be contagious", "Liebe steckt an, Positives steckt an.", "Lachen steckt an.", group="Gefühle", forms="steckt an – hat angesteckt", note="ansteckend = contagious")
V("Gegenstand", "Nomen", "object", "Und was braucht man an Gegenständen im Leben", "Das ist ein wertvoller Gegenstand.", article="der", plural="die Gegenstände", group="Dinge", note="Recycled from chapter 54")
V("überleben", "Verb", "to survive", "Und was brauchst du an Elektronik, um zu überleben?", "Man kann ohne Handy überleben.", group="Leben", forms="überlebt – hat überlebt", note="inseparable")
V("vorsätzlich", "Adj./Adv.", "deliberate(ly), on purpose", "Und war das jetzt vorsätzlich oder ein Zufall?", "Das hat er vorsätzlich gemacht.", level="extra", group="Verhalten", note="der Vorsatz = resolution")
V("Zufall", "Nomen", "coincidence, chance", "vorsätzlich oder ein Zufall", "Was für ein Zufall!", article="der", plural="die Zufälle", group="Leben", note="zufällig (chapter 41)")
V("verzichten auf", "Verb + Präp.", "to do without, to give up", "und möchte darauf nicht verzichten", "Ich verzichte auf Zucker.", group="Leben", forms="verzichtet – hat verzichtet", note="der Verzicht")
V("Herd", "Nomen", "stove, cooker", "Den Herd brauche ich auf jeden Fall.", "Das Essen steht auf dem Herd.", article="der", plural="die Herde", group="Küche")
V("Besteck", "Nomen", "cutlery", "Töpfe, Pfannen, Besteck, Gewürze", "Das Besteck liegt in der Schublade.", article="das", plural="(kein Plural)", group="Küche")
V("Gewürz", "Nomen", "spice", "Töpfe, Pfannen, Besteck, Gewürze", "Ohne Gewürze schmeckt das Essen langweilig.", article="das", plural="die Gewürze", group="Küche")
V("Kühlschrank", "Nomen", "fridge", "und einen Kühlschrank eigentlich auch, um Sachen zu kühlen", "Die Milch steht im Kühlschrank.", article="der", plural="die Kühlschränke", group="Küche")
V("Lebensmittel", "Nomen (Pl.)", "food, groceries", "Und natürlich Lebensmittel.", "Lebensmittel sind teurer geworden.", article="die", plural="die Lebensmittel", group="Küche")
V("Schüssel", "Nomen", "bowl", "Essen, und Töpfe und Schüsseln und Tassen.", "Gib mir bitte die große Schüssel.", article="die", plural="die Schüsseln", group="Küche")
V("Rasierapparat", "Nomen", "electric razor", "und den Rasierapparat, falls man sich rasieren möchte", "Mein Rasierapparat ist kaputt.", article="der", plural="die Rasierapparate", group="Bad", note="sich rasieren")
V("Waschbecken", "Nomen", "washbasin, sink", "Toilette, Waschbecken, Dusche.", "Das Waschbecken ist verstopft.", article="das", plural="die Waschbecken", group="Bad")
V("Handtuch", "Nomen", "towel", "Zahnbürste, Shampoo, Duschgel, Handtücher", "Ich brauche ein frisches Handtuch.", article="das", plural="die Handtücher", group="Bad")
V("bequem", "Adj.", "comfortable", "Ein bequemes Bett.", "Das Sofa ist sehr bequem.", group="Wohnen", note="Gegenteil: unbequem")
V("Bettwäsche", "Nomen", "bed linen", "Ein Bett und Bettzeug und schöne Bettwäsche.", "Ich wechsle jede Woche die Bettwäsche.", article="die", plural="(kein Plural)", group="Schlafzimmer")
V("Anforderung", "Nomen", "requirement, demand", "Ich stelle an ein Kissen ganz große Anforderungen.", "Der Job hat hohe Anforderungen.", article="die", plural="die Anforderungen", group="Meinung", colloc="Anforderungen stellen an + Akk.")
V("Sinn", "Nomen", "meaning, sense", "Etwas Sinn im Leben", "Was ist der Sinn des Lebens?", article="der", plural="die Sinne", group="Leben", note="sinnvoll = meaningful")
c.grammar_new("brauchen_nicht_zu", "brauchen + nicht / kein … zu", "Not needing to: brauchen nicht … zu (= nicht müssen)",
 "brauchen has two uses: with an object (Man braucht ein Smartphone) and as a modal-like verb with nicht/kein/nur + zu-infinitive meaning 'not have to' (Du brauchst nicht zu kommen = Du musst nicht kommen). In everyday speech, people often leave out zu (Du brauchst nicht kommen). With objects, nicht unbedingt softens: Man braucht nicht unbedingt ein Smartphone. Note: The opposite of müssen is nicht müssen / nicht brauchen zu – NOT nicht dürfen (= must not).",
 {"head": ["Struktur", "Bedeutung", "Beispiel"], "rows": [["brauchen + Akk.", "to need", "Man braucht einen Herd."], ["nicht unbedingt brauchen", "not necessarily need", "Man braucht nicht unbedingt ein Smartphone."], ["nicht … zu + Inf.", "don't have to", "Du brauchst nicht zu kochen."], ["nur … zu + Inf.", "only have to", "Du brauchst nur zu fragen."], ["nicht dürfen", "must not", "Hier darf man nicht rauchen."]]},
 ["Aber man braucht nicht unbedingt ein Smartphone.", "eigentlich braucht man nicht viel", "Einen Fernseher brauchen wir nicht mehr"],
 ["Du brauchst heute nicht zu kochen, wir gehen essen.", "Sie brauchen nur zu unterschreiben.", "Wir brauchen keinen Fernseher."],
 "Don't confuse: Du musst nicht kommen (no obligation) = Du brauchst nicht zu kommen. But: Du darfst nicht kommen = you are not allowed to come!",
 [{"q": "Du ___ nicht zu kommen. (no need)", "a": "brauchst"}, {"q": "Man braucht nicht ___ ein Smartphone. (necessarily)", "a": "unbedingt"}, {"q": "Sie brauchen nur ___ unterschreiben.", "a": "zu"}])
c.grammar_lib("indem_statt", ["Was braucht man im Leben, um einigermaßen glücklich zu sein?", "um sich zu verbinden und sich ab und zu zu sprechen", "einen Herd oder Feuer, um zu kochen"],
 new=["Man braucht einen Kühlschrank, um Lebensmittel zu kühlen.", "Ich lese, um zu entspannen.", "Man braucht Freunde, um glücklich zu sein."],
 note="The video's key question uses um … zu: Was braucht man, um glücklich zu sein? / um zu kochen / um klarzukommen. With reflexive verbs, the pronoun comes before zu: um sich zu verbinden.",
 title_en="Review: um … zu – what you need something for")
c.grammar_lib("verben_praep_freuen", ["muss man sich mit glücklichen Sachen umgeben", "Ich habe selbst einen Computer und möchte darauf nicht verzichten.", "Ich stelle an ein Kissen ganz große Anforderungen."],
 new=["Ich kann auf Fleisch verzichten.", "Er umgibt sich mit netten Menschen.", "Worauf kannst du nicht verzichten?"],
 note="More verbs with prepositions: verzichten auf + Akk. (do without), sich umgeben mit + Dat. (surround oneself with), Anforderungen stellen an + Akk., abfärben auf + Akk. Question: Worauf kannst du nicht verzichten? – Darauf …",
 title_en="Verbs with prepositions: verzichten auf, sich umgeben mit")
t = c.t
c.write(
 title_de="Was braucht man zum Glück?", title_en="What you need in life",
 hook="Friends, health, love, sunshine – or a good pillow? Janusch asks people what they need to be happy and which objects they couldn't live without in the kitchen, bathroom, living room, bedroom and study. One woman has just spent two weeks without any electronics.",
 study_time_min=150,
 outcomes=[{"de": "Ich kann sagen, was mich glücklich macht.", "en": "I can say what makes me happy."},
  {"de": "Ich kenne Gegenstände in allen Zimmern einer Wohnung.", "en": "I know objects in every room."},
  {"de": "Ich kann mit „um … zu“ den Zweck nennen.", "en": "I can express purpose with um … zu."},
  {"de": "Ich kann mit „brauchen nicht … zu“ sagen, was nicht nötig ist.", "en": "I can say what is not necessary."},
  {"de": "Ich kann sagen, worauf ich (nicht) verzichten kann.", "en": "I can say what I can or can't do without."}],
 toc={"kommunikation": ["über Glück sprechen", "Dinge im Haushalt beschreiben", "Prioritäten nennen"], "wortschatz": ["Glück und Leben", "Küche und Bad", "Wohnen"], "grammatik": ["brauchen nicht … zu", "um … zu", "verzichten auf, sich umgeben mit"], "aussprache": ["Komposita im Haushalt: Kühlschrank, Waschbecken, Bettwäsche"], "landeskunde": "Digital Detox und Minimalismus", "film": "What do you need in life?"},
 meet_episode={"intro": "Janusch asks people in Berlin what they need to be happy – and then very practically: which objects they need in each room. The answers range from love and friends to stoves, pillows and smartphones.",
  "speakers": ["Cari", "Janusch"], "format": "Street interviews; older episode with weak captions; many short lists.",
  "before_watch": ["What do you need to be happy?", "Which three objects could you never live without?", "Could you live two weeks without electronics?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Which answers about happiness are most common?", "options": ["Love, friends, health", "Money and cars", "Work and power"], "answer": 0},
   {"q": "Which rooms are asked about?", "options": ["Kitchen, bathroom, living room, bedroom, study", "Only the kitchen", "Garden and garage"], "answer": 0},
   {"q": "Which device do many people find important?", "options": ["The smartphone", "The TV", "The radio"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 7 say about happiness?", "options": ["It depends on the people around you.", "It comes only from inside.", "It costs money."], "answer": 0, "t": t("mit wem man sich umgibt")},
   {"q": "How long was Person 10 without electronics?", "options": ["Two weeks", "Two days", "Two months"], "answer": 0, "t": t("zwei Wochen ohne Elektronik")},
   {"q": "What would Person 15 rather have?", "options": ["A stove", "A smartphone", "A TV"], "answer": 0, "t": t("Einen Herd.")},
   {"q": "What is more important for Person 31?", "options": ["A good pillow", "A good mattress", "Nice bed linen"], "answer": 0, "t": t("gutes Kissen")},
   {"q": "Where does Person 36 work?", "options": ["In bed", "In the kitchen", "At a desk"], "answer": 0, "t": t("In meinem Bett.")}]}},
 vocab_map={"title": "Was braucht man?", "groups": [
   {"label": "Glück", "items": ["einigermaßen", "der Bestandteil", "wesentlich", "die Gesundheit", "ausgeglichen", "das Selbstvertrauen", "der Sinn", "sich umgeben mit", "abfärben auf", "anstecken"]},
   {"label": "Küche", "items": ["der Herd", "das Besteck", "das Gewürz", "der Kühlschrank", "die Lebensmittel", "die Schüssel"]},
   {"label": "Bad und Schlafzimmer", "items": ["der Rasierapparat", "das Waschbecken", "das Handtuch", "bequem", "die Bettwäsche"]},
   {"label": "Leben und Dinge", "items": ["materiell", "der Gegenstand", "überleben", "verzichten auf", "vorsätzlich", "der Zufall", "die Anforderung"]}]},
 pronunciation={"focus": "Komposita im Haushalt", "explanation": "Household words are compounds with stress on the first part: der KÜHLschrank, das WASCHbecken, die BETTwäsche, das HANDtuch, der RAsierapparat. The article comes from the last part: der Schrank, das Becken, die Wäsche, das Tuch.",
  "items": [{"de": "der Kühlschrank", "note": "KÜHL-schrank"}, {"de": "das Waschbecken", "note": "WASCH-be-cken"}, {"de": "die Bettwäsche", "note": "BETT-wä-sche"}, {"de": "der Rasierapparat", "note": "ra-SIER-ap-pa-rat"}],
  "task": "Nennen Sie fünf Dinge in Ihrer Küche und fünf in Ihrem Bad mit Artikel."},
 real_life=[{"title": "Die erste eigene Wohnung", "context": "Eine Mutter und ihr Sohn planen. / A mother and her son plan.", "lines": [
   {"speaker": "Mutter", "text": "Was brauchst du noch für die Küche?"}, {"speaker": "Felix", "text": "Einen Topf, eine Pfanne, Besteck und ein paar Schüsseln. Eine Mikrowelle brauche ich nicht."},
   {"speaker": "Mutter", "text": "Und fürs Bad? Handtücher hast du?"}, {"speaker": "Felix", "text": "Ja. Du brauchst nicht alles zu kaufen, Mama! Ich habe schon viel."},
   {"speaker": "Mutter", "text": "Gut. Aber auf ein bequemes Bett solltest du nicht verzichten."}]},
  {"title": "Digital Detox", "context": "Zwei Kolleginnen in der Pause. / Two colleagues on a break.", "lines": [
   {"speaker": "Nina", "text": "Ich war eine Woche ohne Handy im Urlaub."}, {"speaker": "Lea", "text": "Vorsätzlich? Wie hast du das überlebt?"},
   {"speaker": "Nina", "text": "Am Anfang war es schwer, aber danach war ich total ausgeglichen."}, {"speaker": "Lea", "text": "Das möchte ich auch mal machen – aber nur zehn Minuten lang!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Im Haushalt", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Herd", "stove"], ["das Besteck", "cutlery"], ["die Schüssel", "bowl"], ["das Waschbecken", "washbasin"], ["das Handtuch", "towel"], ["die Bettwäsche", "bed linen"], ["bequem", "comfortable"], ["verzichten auf", "to do without"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was braucht man?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was braucht Person 1 zum Glück?", "options": ["Freunde, Zeit, Familie, Frau, Kinder, Arbeit", "nur Geld", "Ruhe"], "answer": 0, "explain": "Die Liste von Person 1.", "t": t("Gute Freunde, Zeit, Familie")},
   {"q": "Warum braucht man laut Person 9 ein Handy?", "options": ["um mit geliebten Menschen in Kontakt zu bleiben", "um Spiele zu spielen", "für die Arbeit"], "answer": 0, "explain": "„… um sich zu verbinden …“", "t": t("um sich zu verbinden")},
   {"q": "Was braucht Person 14 nicht mehr?", "options": ["einen Fernseher", "einen Computer", "ein Telefon"], "answer": 0, "explain": "„Einen Fernseher brauchen wir nicht mehr …“", "t": t("Einen Fernseher brauchen wir nicht mehr")},
   {"q": "Was ist der Hauptbestandteil des Schlafzimmers laut Person 30?", "options": ["die Matratze", "der Schrank", "die Lampe"], "answer": 0, "explain": "„Die Matratze ist schon echt der Hauptbestandteil …“", "t": t("Hauptbestandteil")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 10 war zufällig zwei Wochen ohne Elektronik.", "answer": False, "explain": "„Vorsätzlich.“", "t": t("Vorsätzlich.")},
   {"q": "Person 21 hat eine Mikrowelle.", "answer": False, "explain": "„Nein, habe ich nicht.“", "t": t("Nein, habe ich nicht.")},
   {"q": "Cari hat ihren Schreibtisch in der Küche.", "answer": True, "explain": "„… wie bei mir zum Beispiel?“", "t": t("wie bei mir zum Beispiel")},
   {"q": "Janusch braucht seine Gitarre zum Glück.", "answer": True, "explain": "„Meine Gitarre …“", "t": t("Meine Gitarre")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "brauchen nicht … zu", "instruction_de": "Ergänzen Sie brauchst, brauchen, zu oder unbedingt.", "instruction_en": "Fill in.", "items": [
   {"q": "Du ___ heute nicht zu kochen.", "answers": ["brauchst"], "explain": "du brauchst."},
   {"q": "Wir brauchen nicht ___ warten.", "answers": ["zu"], "explain": "nicht … zu + Infinitiv."},
   {"q": "Man braucht nicht ___ ein Smartphone.", "answers": ["unbedingt"], "explain": "nicht unbedingt = not necessarily."},
   {"q": "Sie ___ nur zu unterschreiben. (Sie, formell)", "answers": ["brauchen"], "explain": "Sie brauchen."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "um … zu", "instruction_de": "Ergänzen Sie um, zu oder sich.", "instruction_en": "Fill in.", "items": [
   {"q": "Man braucht einen Herd, ___ zu kochen.", "answers": ["um"], "explain": "um … zu."},
   {"q": "Man braucht einen Kühlschrank, um Sachen ___ kühlen.", "answers": ["zu"], "explain": "um … zu."},
   {"q": "Man braucht ein Handy, um ___ zu verbinden.", "answers": ["sich"], "explain": "reflexiv vor zu."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Verben mit Präposition", "instruction_de": "Ergänzen Sie auf, mit oder an.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich möchte nicht ___ meinen Computer verzichten.", "answers": ["auf"], "explain": "verzichten auf."},
   {"q": "Man muss sich ___ glücklichen Menschen umgeben.", "answers": ["mit"], "explain": "sich umgeben mit."},
   {"q": "Ich stelle hohe Anforderungen ___ ein Kissen.", "answers": ["an"], "explain": "Anforderungen stellen an."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["um glücklich zu sein?", "Was", "man", "braucht"], "answer": "Was braucht man, um glücklich zu sein?", "alt": []},
   {"words": ["nicht", "Darauf", "verzichten.", "möchte ich"], "answer": "Darauf möchte ich nicht verzichten.", "alt": []},
   {"words": ["nicht zu kommen.", "Du", "brauchst"], "answer": "Du brauchst nicht zu kommen.", "alt": []},
   {"words": ["steckt an.", "Liebe"], "answer": "Liebe steckt an.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Grammatik", "title_de": "müssen, brauchen oder dürfen?", "instruction_de": "Welcher Satz bedeutet „Es ist nicht nötig“?", "instruction_en": "Which sentence means 'it is not necessary'?", "items": [
   {"q": "Ein Smartphone ist nicht nötig.", "options": ["Man braucht nicht unbedingt ein Smartphone.", "Man darf kein Smartphone haben.", "Man muss ein Smartphone haben."], "answer": 0, "explain": "brauchen nicht = nicht nötig.", "t": t("nicht unbedingt ein Smartphone")},
   {"q": "Ein Fernseher ist nicht mehr nötig.", "options": ["Einen Fernseher brauchen wir nicht mehr.", "Einen Fernseher dürfen wir nicht mehr.", "Einen Fernseher müssen wir haben."], "answer": 0, "explain": "brauchen nicht mehr.", "t": t("Einen Fernseher brauchen wir nicht mehr")},
   {"q": "Was man nicht braucht:", "options": ["Eigentlich braucht man nicht viel.", "Man darf nicht viel.", "Man muss viel haben."], "answer": 0, "explain": "brauchen nicht viel.", "t": t("braucht man nicht viel")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Was ich zum Glück brauche", "instruction_de": "Schreiben Sie 80–100 Wörter: Was brauchen Sie, um glücklich zu sein? Auf welche drei Gegenstände können Sie nicht verzichten, und was brauchen Sie nicht? Benutzen Sie um … zu, verzichten auf und brauchen nicht.", "instruction_en": "Write 80–100 words about what you need to be happy.",
   "items": [{"q": "Menschen – Gegenstände – was nicht nötig ist"}],
   "model": "Um glücklich zu sein, brauche ich vor allem meine Familie und ein paar gute Freunde. Gesundheit ist natürlich auch ein wesentlicher Bestandteil. Bei den Gegenständen bin ich ziemlich einfach: Auf meinen Herd kann ich nicht verzichten, weil ich jeden Tag koche. Außerdem brauche ich ein bequemes Bett, um gut zu schlafen, und mein Fahrrad, um zur Arbeit zu fahren. Einen Fernseher brauche ich dagegen nicht, und eigentlich brauche ich auch nicht ständig mein Smartphone. Letztes Jahr habe ich vorsätzlich eine Woche ohne Handy gelebt – das war sehr entspannend!"}],
 speaking_mission={"goal": "Spiel: Die einsame Insel. Sie dürfen nur fünf Gegenstände mitnehmen. Diskutieren Sie. / Desert island game.",
  "prep": ["Jede Person wählt fünf Gegenstände aus dem Video.", "Begründen Sie mit um … zu.", "Einigen Sie sich auf eine gemeinsame Liste von fünf Dingen."],
  "starters": ["Ich würde … mitnehmen, um … zu …", "Auf … kann ich nicht verzichten.", "Wir brauchen nicht unbedingt …", "Was ist wichtiger: … oder …?", "Einverstanden!"],
  "checklist": ["I used um … zu.", "I used verzichten auf.", "I used brauchen nicht.", "We agreed on a list."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Du brauchst nicht ___ kommen.", "a": "zu"}, {"q": "Gegenteil von „müssen“ (keine Pflicht)?", "a": "nicht müssen / nicht brauchen zu"}, {"q": "verzichten ___ + Akk.", "a": "auf"},
   {"q": "Was braucht man, um zu kochen?", "a": "einen Herd (und Töpfe)"}, {"q": "Was bedeutet „Liebe steckt an“?", "a": "Liebe überträgt sich auf andere"}, {"q": "Artikel von „Besteck“?", "a": "das"}, {"q": "Was ist ein Waschbecken?", "a": "ein Becken zum Händewaschen"}],
  "can_do": ["I can talk about what makes me happy.", "I can name objects in every room.", "I can use um … zu and brauchen nicht … zu.", "I can say what I can't do without."]},
 sprachmemo={"prompts": ["Was brauchen Sie, um glücklich zu sein?", "Auf welchen Gegenstand können Sie nicht verzichten?", "Könnten Sie zwei Wochen ohne Handy leben?", "Beschreiben Sie Ihre Küche: Was haben Sie, was brauchen Sie nicht?"]},
 culture_note={"title": "Digital Detox und Minimalismus", "text": "More and more Germans try a 'Digital Detox' – a few days or weeks without smartphone and internet. There are special offline holidays, hiking tours and monasteries that offer 'phone-free' stays. At the same time, minimalism is popular: people reduce their belongings, give things away on platforms like 'Kleinanzeigen' or at 'Tauschpartys' and only keep what they really need. Surveys regularly show that what Germans consider most important for happiness are not things, but health, family, partnership and friends – exactly as the people in the video say."})
