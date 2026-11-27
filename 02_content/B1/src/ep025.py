"""ep025 – Germans Answer 6 Personal Questions | Easy German 570"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(25, "JgDYckZCvAQ", "Germans Answer 6 Personal Questions | Easy German 570", 826,
            ads=[(405, 478, "unser heutiger Sponsor heißt lingopie … 7 Tage lang umsonst")])
H, J, P = "Host", "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, vervollständige bitte diesen Satz: Ich will …"), (J, "Ich will heute mit den Menschen auf der Straße reden."),
 (H, "Toller Satz! Und genau das ist heute unser Thema: Wir bitten Menschen, Sätze zu vervollständigen. Das hat vor ein paar Monaten Manuel schon mal gemacht – eine ganz tolle Episode – und du wirst das heute fortsetzen, mit anderen Fragen. Los geht's!", unc("ASR: 'wir fragen Menschen Sätze zu vervollständigen'")),
 (J, "Ich kann …"),
 (P(1), "Ich kann Basketball spielen."), (P(2), "Ich kann Sport machen."), (P(3), "Ich kann gut malen."), (P(4), "Ich kann morgen ordentlich ausschlafen."), (P(5), "Ich kann Ihre Frage jetzt beantworten."), (P(6), "Ich kann spazieren gehen."),
 (P(7), "Ich kann mich glücklich schätzen, dass ich heute hier sein darf."), (P(8), "Ich kann in manchen Bereichen zum Beispiel gut organisieren."), (P(9), "Ich kann gut mit Pflanzen und mit Kindern umgehen."), (J, "Wow!"),
 (P(10), "Ich kann auf Deutsch reden."), (J, "Wow! Wo kommst du her?"), (P(10), "Aus Frankreich und Marokko."), (J, "Wow, das ist ja toll! Ich lerne jetzt Französisch."),
 (P(11), "Ich kann alles."), (P(12), "Ich kann gut lesen.", unc("ASR: 'ich kann g lesen'")),
 (P(13), "Ich kann mir was Schönes zu essen holen, weil ich habe Hunger."), (P(14), "Ich kann heute mit meinem Freund essen gehen, weil er mich einladen wird."), (P(15), "Ich kann meine Freundin sehr gut verstehen."), (J, "Oh, solche Freunde braucht man."),
 (P(16), "Ich kann morgen auf die Arbeit gehen, würde ich sagen. Wenn Sie wollen – und wenn nicht, dann nicht."),
 (P(17), "Ich kann Einrad fahren und währenddessen jonglieren und ein Lied singen."), (J, "Wow! Kannst du sie schlagen?"),
 (P(18), "Easy, ganz einfach für mich, gar kein Problem. Ich kann auch Einrad fahren mit einem Pferd an der Hand und in so eine Tuba reinpusten."), (J, "Wow, ich bin richtig beeindruckt! Und arbeitet ihr im Zirkus?"), (P(18), "Ja, natürlich."),
 (J, "Ich kann nicht …"),
 (P(19), "Ich kann nicht gut geduldig sein, wie meine Frau."), (P(20), "Ich kann nicht so viel essen, wie ich möchte."), (P(21), "Ich kann nicht gut Mathe."), (P(22), "Ich kann nicht heute in England sein, weil ich in Berlin bin."), (J, "Logisch."),
 (P(23), "Ich kann nicht so gut streiten."), (P(24), "Ich kann mich nicht darüber beklagen, dass heute die Sonne scheint."), (P(25), "Ich kann nicht in Urlaub fliegen gerade."), (J, "Warum?"), (P(25), "Weil ich arbeiten muss."), (J, "Das ist ungerecht."),
 (P(10), "Ich kann nicht singen."), (J, "Und wenn du singen würdest, würdest du marokkanisch singen oder französisch?"), (P(10), "Ähm, oder beides. Wahrscheinlich Französisch. Ja, auch Deutsch, ein bisschen Englisch."), (J, "Das ist ein Privileg, ne? Du bist eine Polyglottin."),
 (P(26), "Ich kann nicht hochspringen."), (P(27), "Ich kann nicht jetzt weglaufen. Ist unhöflich."), (P(28), "Ich kann nicht direkt in die Kamera schauen."), (J, "Das sollst du auch nicht. Du sollst mich anschauen."),
 (P(29), "Ich kann nicht … oh Gott … ich kann nicht Spanisch sprechen."),
 (P(11), "Ich kann nicht eine Antwort finden."), (J, "Das ist toll, weil wir sind jetzt in so einem logischen Kreis: Du kannst alles, aber du kannst nicht die Antwort finden."),
 (P(30), "Ich kann nicht lügen."), (J, "Ich kann nicht lügen – und bin ich ein schöner Mensch?"), (P(30), "Ja, Sie sind ein schöner Mensch."), (J, "Ja, siehst du: Sie kann nicht lügen. Das heißt, das ist wahr."),
 (J, "Ich will …"),
 (P(31), "Ich will gerne noch den Tag hier genießen."), (P(32), "Ich will gerne morgen auf ein Konzert gehen."), (J, "Was für ein Konzert?"), (P(32), "Ein Konzert einer kanadischen Band.", unc("The band's name is not clear in the captions")),
 (P(33), "Ich will glücklich sein."), (P(34), "Ich will Oktopus-Expertin werden."), (P(35), "Ich will ganz, ganz viel lernen."), (P(36), "Ich will schön schlafen."), (P(37), "Ich will jetzt Kaffee trinken gehen."), (P(38), "Ich will heute ein Bier trinken."),
 (P(39), "Ich will nach Berlin ziehen."), (J, "Das ist eine sehr gute Idee."), (P(40), "Ich will eine gute Arbeit kriegen."),
 (P(41), "Ich will jetzt Urlaub machen."), (J, "Und was hast du … Urlaub? Arbeitest du?"), (P(41), "Äh, nein, ich arbeite gerade nicht. Ich habe jetzt mein Abi bekommen, aber ich fahre bald nach Kroatien."),
 (P(42), "Ich will in Urlaub fliegen, und ich will mir jetzt auch ein Eis holen."), (P(43), "Ich will gerne mal nach Maui fliegen."), (J, "Fantastisch! Ich auch. Nehmen Sie uns beide mit!", unc("ASR: 'nhmen uns beide mit'")),
 (P(44), "Ich will, dass sich alle Menschen vertragen. Ja, oder sich gegenseitig wertschätzen."), (P(45), "Ich will Freiheit für die Ukraine, für alle, die gute Menschen sind."),
 (P(46), "Ich will morgen auf alle Fälle meine Garnelenbecken in Ordnung bringen."), (J, "Viel Spaß dabei und viel Erfolg!"),
 (P(47), "Ich will heute noch sehen, wie die Stimmung in Deutschland ist bei einem Fußballmatch. Ich will, dass Deutschland gewinnt."), (P(48), "Ich will gleich gerne ein gutes Fußballspiel sehen."), (J, "Wer gewinnt?"), (P(48), "Ich glaube, Spanien gewinnt."),
 (J, "Ich will nicht …"),
 (P(49), "Ich will nicht noch mal zur Schule gehen."), (P(50), "Ich will nicht zu viel Bier trinken."), (P(51), "Ich will nicht unfreundlich zu anderen Menschen sein."), (P(52), "Ich will nicht von einer Biene gestochen werden."), (J, "Hast du eine Allergie?"), (P(52), "Ja."),
 (P(53), "Ich will nicht Streit, Konflikt, Gewalt. Ich will nicht, dass unsere Welt im Krieg versinkt. Bitte."), (P(10), "Ich will nicht, dass der Rassemblement National regiert."),
 (P(54), "Ich will nicht vergessen, was ich an der Uni studiert habe."), (J, "Und was hast du studiert?"), (P(54), "Klassische Archäologie."),
 (P(32), "Ich will nicht mehr krank sein, wenn ich auf das Konzert gehe."), (J, "Bist du ein bisschen krank?"), (P(32), "Bisschen erkältet."),
 (P(55), "Ich will nicht arbeiten."), (P(56), "Ich will nicht einschlafen."), (J, "Magst du nicht?"),
 (P(56), "Na ja, ich habe mich gerade so als Kind gefühlt, weißt du: Ich will jetzt nicht schlafen gehen. Als Kind habe ich das gehasst, aber jetzt als alter Mann liebe ich einen Powernap."), (J, "Stimmt, das stimmt. Darf nicht zu lange sein."), (P(56), "Nur eine halbe Stunde. Oder 15 Minuten."),
 (P(57), "Ich will nicht, dass der Sommer schnell vorbeigeht. Das will ich nicht."),
 (J, "Ich habe Lust auf …"),
 (P(58), "Ich habe Lust auf etwas Süßes, jetzt gerade."), (P(59), "Ich habe Lust auf viel Bier."), (P(60), "Ich habe Lust auf ein Eis, obwohl es gerade sehr kühl ist."), (P(61), "Ich habe Lust auf Pfannkuchen.", unc("ASR: 'pfunnkuch'")),
 (P(62), "Ich habe Lust auf ein sehr gutes Essen mit guten Drinks gleich."), (P(63), "Ich habe Lust auf viele verschiedene Erfahrungen."), (J, "Ja, du bist, keine Ahnung, 18 oder so?"), (P(63), "20."), (J, "20, Entschuldigung."),
 (P(64), "Ich habe Lust auf viel gute Laune und Leichtigkeit."), (P(65), "Ich habe Lust, Campari zu trinken.", unc("ASR: 'Campari tänken'")), (P(66), "Ich habe Lust, meine Freunde zu sehen und Kuchen zu machen.", unc("Spoken: 'Lust auf meine Freunde sehen und Kuchen machen' – smoothed")),
 (P(10), "Ich habe Lust auf den Atlantik."), (J, "Was bedeutet das?"), (P(10), "Atlantischer Ozean: Frankreich, ein Meer, ein großes Meer, Portugal, ganz viele Länder, die daran grenzen."),
 (P(67), "Ich habe Lust, so in einem Park zu tanzen."), (P(68), "Ich habe Lust darauf, im Meer zu schwimmen."), (P(69), "Ich habe Lust, nach Italien zu ziehen und dort mit voll vielen Tieren und meiner besten Freundin zu leben.", unc("ASR: 'ich habe Lust nach Italien zu auf zu leben mit voll vielen Tieren'")),
 (J, "Ich habe keine Lust auf …"),
 (P(70), "Ich habe keine Lust auf Menschen, die das Aussehen von anderen kommentieren."), (P(71), "Ich habe keine Lust auf Fußball."), (P(72), "Ich habe keine Lust auf weiteren Regen diesen Sommer."), (P(73), "Ich habe keine Lust auf aggressive Menschen."),
 (P(74), "Ich habe keine Lust auf schlechte Stimmung."), (P(75), "Ich habe keine Lust auf Stress und schlechte Laune."), (P(76), "Ich habe keine Lust auf schlechte Laune und Regentage, und die Idioten um uns herum."), (J, "Da kann ich zustimmen."),
 (P(77), "Ich habe keine Lust auf ein stressiges Wochenende."), (P(78), "Ich habe keine Lust auf große Autos in dieser Stadt."), (P(79), "Ich habe keine Lust auf Hunde."), (J, "Magst du keine Hunde?"), (P(79), "Nein."), (J, "Was für ein Monster bist du!"),
 (P(80), "Ich habe keine Lust auf Club heute Nacht."), (P(81), "Ich habe keine Lust auf Regen jetzt gleich. Das wäre nicht schön."), (P(82), "Ich habe keine Lust auf schlechtes Wetter."), (P(83), "Ich habe keine Lust auf Nazis."),
 (P(84), "Ich habe keine Lust auf Hausarbeit."), (J, "Welche Arbeit?"), (P(84), "Hausarbeit."),
 (H, "Jetzt seid ihr dran! Beantwortet doch mal unsere Fragen aus dem Video heute in den Kommentaren: Ich kann, ich kann nicht, ich will, ich will nicht, ich habe Lust auf und ich habe keine Lust auf. Janusch, was sagst du?"),
 (J, "Ich habe keine Lust darauf, mein Zimmer aufzuräumen."), (H, "Das stimmt. Janusch lebt immer noch wie ein Kind."), (J, "Wie ein Künstler, würde ich sagen."),
 (H, "War schön mit euch! Wir freuen uns, wenn ihr auch das nächste Video wieder anguckt. Schaut mal auf unseren Kanal, wir haben über 1000 Videos zum Deutschlernen. Bis bald, ciao!"),
]
for a in [(135, "in so eine tuber reinpusten", "in so eine Tuba reinpusten", "ASR", "high"),
          (217, "polyglottin", "Polyglottin", "Capitalised noun", "high"),
          (294, "Octopus Expertin", "Oktopus-Expertin", "German spelling", "high"),
          (373, "Garnelenbecken", "Garnelenbecken", "Kept (shrimp tank)", "high"),
          (522, "rassembl national", "Rassemblement National", "French political party", "high"),
          (594, "pfunnkuch", "Pfannkuchen", "ASR (flagged)", "medium"),
          (712, "ich habe keine Lust dass du viel Bier trinkst ja toll dann kannst du mit meine Frau lange in die Hand schüttel", "(omitted)", "Unclear exchange omitted", "low"),
          (749, "ich habe keine Lust auf einfach Club", "Ich habe keine Lust auf Club", "Filler removed", "medium"),
          (795, "das stimmt Jan lebt immer noch wie ein Kind", "Janusch lebt immer noch wie ein Kind", "Name", "high")]:
    c.log(*a)
V = c.vocab
V("vervollständigen", "Verb", "to complete", "Janusch, vervollständige bitte diesen Satz", "Bitte vervollständigen Sie das Formular.", group="Sprache", forms="vervollständigt – hat vervollständigt", note="vollständig = complete")
V("fortsetzen", "Verb, trennbar", "to continue", "du wirst das heute fortsetzen", "Wir setzen das Gespräch morgen fort.", group="Sprache", forms="setzt fort – hat fortgesetzt", note="die Fortsetzung = sequel")
V("ausschlafen", "Verb, trennbar", "to sleep in", "Ich kann morgen ordentlich ausschlafen.", "Am Sonntag schlafe ich immer aus.", group="Alltag", forms="schläft aus – hat ausgeschlafen")
V("sich glücklich schätzen", "Ausdruck", "to consider oneself lucky", "Ich kann mich glücklich schätzen, dass ich heute hier sein darf.", "Wir können uns glücklich schätzen.", level="expression", group="Gefühle")
V("mit etwas umgehen können", "Ausdruck", "to be good with something", "Ich kann gut mit Pflanzen und mit Kindern umgehen.", "Sie kann gut mit Geld umgehen.", level="expression", group="Fähigkeiten", note="Recycled from chapter 23")
V("einladen", "Verb, trennbar", "to invite; to treat (pay for)", "weil er mich einladen wird", "Ich lade dich zum Essen ein.", group="Alltag", forms="lädt ein – hat eingeladen", note="Ich lade dich ein = I'll pay")
V("Einrad", "Nomen", "unicycle", "Ich kann Einrad fahren", "Mein Sohn lernt Einrad fahren.", article="das", plural="die Einräder", level="extra", group="Fähigkeiten")
V("jonglieren", "Verb", "to juggle", "und währenddessen jonglieren", "Er kann mit fünf Bällen jonglieren.", group="Fähigkeiten", forms="jongliert – hat jongliert")
V("währenddessen", "Adv.", "meanwhile, at the same time", "und währenddessen jonglieren", "Ich koche, und währenddessen höre ich Musik.", group="Zeit", note="während (conj./prep.) = while, during")
V("beeindruckt", "Adj./Partizip", "impressed", "ich bin richtig beeindruckt", "Ich bin von deinem Deutsch beeindruckt.", group="Gefühle", note="beeindrucken; beeindruckend = impressive")
V("geduldig", "Adj.", "patient", "Ich kann nicht gut geduldig sein, wie meine Frau.", "Sei bitte geduldig mit mir!", group="Persönlichkeit", note="die Geduld; Gegenteil: ungeduldig")
V("streiten", "Verb", "to argue", "Ich kann nicht so gut streiten.", "Meine Geschwister streiten oft.", group="Kommunikation", forms="streitet – hat gestritten", note="sich streiten; der Streit")
V("sich beklagen", "Verb, refl.", "to complain", "Ich kann mich nicht darüber beklagen, dass heute die Sonne scheint.", "Er beklagt sich über den Lärm.", group="Kommunikation", forms="beklagt sich – hat sich beklagt", note="= sich beschweren")
V("ungerecht", "Adj.", "unfair", "Das ist ungerecht.", "Ich finde die Entscheidung ungerecht.", group="Meinung", note="Gegenteil: gerecht; die Gerechtigkeit")
V("unhöflich", "Adj.", "impolite, rude", "Ich kann nicht jetzt weglaufen. Ist unhöflich.", "Es ist unhöflich, nicht zu grüßen.", group="Persönlichkeit", note="Gegenteil: höflich")
V("lügen", "Verb", "to lie", "Ich kann nicht lügen.", "Kinder sollen nicht lügen.", group="Kommunikation", forms="lügt – hat gelogen", note="die Lüge")
V("genießen", "Verb", "to enjoy", "Ich will gerne noch den Tag hier genießen.", "Genieß deinen Urlaub!", group="Gefühle", forms="genießt – hat genossen")
V("ziehen (nach)", "Verb", "to move (to a place)", "Ich will nach Berlin ziehen.", "Wir ziehen nächstes Jahr nach Hamburg.", group="Alltag", forms="zieht – ist gezogen", note="umziehen = to move house")
V("sich vertragen", "Verb, refl.", "to get along", "Ich will, dass sich alle Menschen vertragen.", "Die Kinder vertragen sich wieder.", group="Kommunikation", forms="verträgt sich – hat sich vertragen")
V("wertschätzen", "Verb", "to appreciate, to value", "oder sich gegenseitig wertschätzen", "Ich schätze deine Hilfe sehr wert.", level="extra", group="Gefühle", forms="schätzt wert – hat wertgeschätzt", note="die Wertschätzung")
V("in Ordnung bringen", "Ausdruck", "to sort out, to fix", "meine Garnelenbecken in Ordnung bringen", "Ich muss meine Papiere in Ordnung bringen.", level="expression", group="Alltag")
V("stechen", "Verb", "to sting, to stab", "Ich will nicht von einer Biene gestochen werden.", "Mich hat eine Wespe gestochen.", group="Natur", forms="sticht – hat gestochen")
V("erkältet", "Adj.", "having a cold", "Bisschen erkältet.", "Ich bin stark erkältet.", group="Gesundheit", note="die Erkältung; sich erkälten")
V("Lust auf etwas haben", "Ausdruck", "to feel like (having) something", "Ich habe Lust auf etwas Süßes, jetzt gerade.", "Hast du Lust auf Kino?", level="expression", group="Gefühle", note="Lust haben, etwas zu tun")
V("Laune", "Nomen", "mood", "Ich habe Lust auf viel gute Laune und Leichtigkeit.", "Heute habe ich schlechte Laune.", article="die", plural="die Launen", group="Gefühle", colloc="gute / schlechte Laune haben")
V("grenzen an", "Verb + Präp.", "to border on", "ganz viele Länder, die daran grenzen", "Deutschland grenzt an neun Länder.", group="Geografie", forms="grenzt – hat gegrenzt", note="die Grenze")
V("Aussehen", "Nomen", "appearance, looks", "Menschen, die das Aussehen von anderen kommentieren", "Das Aussehen ist nicht so wichtig.", article="das", plural="(kein Plural)", group="Persönlichkeit", note="aussehen (verb) = to look")
V("zustimmen", "Verb, trennbar", "to agree", "Da kann ich zustimmen.", "Ich stimme dir völlig zu.", group="Meinung", forms="stimmt zu – hat zugestimmt", note="+ Dativ: jemandem zustimmen")
c.grammar_new("modalverben_wollen_koennen", "können, wollen und ihre Verneinung", "Modal verbs können and wollen – affirmative and negative",
 "können expresses ability or possibility (I can juggle / I can sleep in tomorrow); wollen expresses a strong wish or plan (stronger than möchte). The modal verb is in position 2, the infinitive goes to the end. Negation: nicht usually goes before the infinitive or the part it negates (Ich kann nicht singen). Ich will nicht, dass … introduces a dass-clause when someone else should (not) do something. In questions and Konjunktiv II, würde + infinitive is often used for hypothetical situations.",
 {"head": ["Person", "können", "wollen"], "rows": [["ich", "kann", "will"], ["du", "kannst", "willst"], ["er/sie/es", "kann", "will"], ["wir", "können", "wollen"], ["ihr", "könnt", "wollt"], ["sie/Sie", "können", "wollen"]]},
 ["Ich kann Einrad fahren und währenddessen jonglieren und ein Lied singen.", "Ich will nicht noch mal zur Schule gehen.", "Ich will nicht, dass der Sommer schnell vorbeigeht."],
 ["Ich kann gut kochen, aber ich kann nicht backen.", "Wir wollen im Sommer nach Kroatien fahren.", "Ich will nicht, dass du traurig bist."],
 "ich will and er will (no -t!): *er willt* is wrong. wollen sounds direct; in polite requests use möchte or würde gern: Ich möchte bitte einen Kaffee – not *Ich will einen Kaffee*.",
 [{"q": "Er ___ gut malen. (können)", "a": "kann"}, {"q": "___ du mit ins Kino kommen? (wollen)", "a": "Willst"}, {"q": "Ich will nicht, ___ es regnet.", "a": "dass"}])
c.grammar_new("lust_haben", "Lust haben auf + Akk. / Lust haben, … zu + Infinitiv", "Expressing wishes: Lust haben auf (noun) and Lust haben, … zu (verb)",
 "To say what you feel like, use Lust haben auf + Akkusativ with a noun (Ich habe Lust auf ein Eis) or Lust haben + zu-infinitive with an action (Ich habe Lust, im Meer zu schwimmen). Negation with keine: Ich habe keine Lust auf Stress / keine Lust, aufzuräumen. darauf can anticipate the infinitive: Ich habe Lust darauf, im Meer zu schwimmen.",
 {"head": ["Struktur", "Beispiel"], "rows": [["Lust auf + Akk.", "Ich habe Lust auf etwas Süßes."], ["keine Lust auf + Akk.", "Ich habe keine Lust auf schlechtes Wetter."], ["Lust, … zu + Inf.", "Ich habe Lust, in einem Park zu tanzen."], ["Lust darauf, … zu + Inf.", "Ich habe Lust darauf, im Meer zu schwimmen."], ["Frage", "Hast du Lust auf Kino? / Hast du Lust, mitzukommen?"]]},
 ["Ich habe Lust auf etwas Süßes, jetzt gerade.", "Ich habe Lust darauf, im Meer zu schwimmen.", "Ich habe keine Lust darauf, mein Zimmer aufzuräumen."],
 ["Hast du Lust auf einen Spaziergang?", "Ich habe keine Lust, heute zu kochen.", "Wir haben Lust, ans Meer zu fahren."],
 "Don't mix the two structures: *Ich habe Lust auf meine Freunde sehen* is spoken German but not correct – say Ich habe Lust, meine Freunde zu sehen. And negation is keine Lust (not *nicht Lust*).",
 [{"q": "Ich habe Lust ___ eine Pizza.", "a": "auf"}, {"q": "Ich habe ___ Lust auf Regen.", "a": "keine"}, {"q": "Hast du Lust, ins Kino ___ gehen?", "a": "zu"}])
c.grammar_lib("dass_saetze", ["Ich will, dass sich alle Menschen vertragen.", "Ich will nicht, dass unsere Welt im Krieg versinkt.", "Ich kann mich nicht darüber beklagen, dass heute die Sonne scheint."],
 new=["Ich will, dass du glücklich bist.", "Ich will nicht, dass der Urlaub vorbei ist.", "Ich freue mich darüber, dass du da bist."],
 note="With wollen: Ich will etwas tun (same subject, infinitive) vs. Ich will, dass du etwas tust (different subject, dass-clause). Reflexive pronouns stand early in the dass-clause: dass sich alle Menschen vertragen.",
 title_en="Review: Ich will, dass … – wishes for other people")
t = c.t
c.write(
 title_de="Ich kann, ich will, ich habe Lust", title_en="Abilities, wishes and moods",
 hook="Janusch asks people in Berlin to finish six sentences: Ich kann …, Ich kann nicht …, Ich will …, Ich will nicht …, Ich habe Lust auf … and Ich habe keine Lust auf … The answers range from unicycling circus artists to a future octopus expert – and a man who has discovered the power nap.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann sagen, was ich kann und was ich nicht kann.", "en": "I can say what I can and can't do."},
  {"de": "Ich kann Wünsche und Pläne mit „wollen“ ausdrücken.", "en": "I can express wishes and plans with wollen."},
  {"de": "Ich kann mit „Lust haben auf / zu“ sagen, worauf ich Lust habe.", "en": "I can say what I feel like with Lust haben."},
  {"de": "Ich kann Wünsche für andere mit „Ich will, dass …“ formulieren.", "en": "I can express wishes for others with dass."},
  {"de": "Ich kann spontan auf persönliche Fragen antworten.", "en": "I can answer personal questions spontaneously."}],
 toc={"kommunikation": ["Fähigkeiten nennen", "Wünsche und Pläne äußern", "Lust und Unlust ausdrücken"], "wortschatz": ["Fähigkeiten", "Gefühle und Laune", "Persönlichkeit"], "grammatik": ["können / wollen – mit nicht", "Lust haben auf / Lust haben, … zu", "Ich will, dass …"], "aussprache": ["Satzakzent: Kontrast mit nicht und kein"], "landeskunde": "Das Abitur und das Leben nach der Schule", "film": "Germans Answer 6 Personal Questions"},
 meet_episode={"intro": "In this quick-fire episode, Janusch asks passers-by in Berlin to complete six sentences. The answers are spontaneous, funny and sometimes serious: about skills, wishes for the world, holidays, football, the weather and things people really don't want.",
  "speakers": ["Janusch"], "format": "Sentence-completion game in the street; many very short answers.",
  "before_watch": ["Complete: Ich kann … / Ich kann nicht …", "What do you really want this year?", "What do you feel like doing right now?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "How many sentence beginnings does Janusch use?", "options": ["Six", "Three", "Ten"], "answer": 0},
   {"q": "Where do two of the people work?", "options": ["In a circus", "In a hospital", "At a school"], "answer": 0},
   {"q": "What does Janusch not feel like doing at the end?", "options": ["Tidying his room", "Going to work", "Cooking"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where does Person 10 come from?", "options": ["France and Morocco", "Spain", "Italy"], "answer": 0, "t": t("Aus Frankreich und Marokko.")},
   {"q": "What can't Person 19 do as well as his wife?", "options": ["Be patient", "Cook", "Dance"], "answer": 0, "t": t("geduldig")},
   {"q": "What has Person 41 just finished?", "options": ["The Abitur (school-leaving exam)", "University", "An apprenticeship"], "answer": 0, "t": t("mein Abi bekommen")},
   {"q": "What did Person 54 study?", "options": ["Classical archaeology", "Medicine", "History of art"], "answer": 0, "t": t("Klassische Archäologie.")},
   {"q": "How long should a power nap be, according to Person 56?", "options": ["15 to 30 minutes", "Two hours", "Five minutes"], "answer": 0, "t": t("Nur eine halbe Stunde.")}]}},
 vocab_map={"title": "Ich kann, ich will, ich habe Lust", "groups": [
   {"label": "Fähigkeiten", "items": ["mit etwas umgehen können", "das Einrad", "jonglieren", "währenddessen", "vervollständigen", "fortsetzen"]},
   {"label": "Wünsche und Pläne", "items": ["genießen", "ziehen (nach)", "einladen", "ausschlafen", "in Ordnung bringen", "Lust auf etwas haben"]},
   {"label": "Persönlichkeit", "items": ["geduldig", "unhöflich", "lügen", "streiten", "sich beklagen", "das Aussehen", "zustimmen"]},
   {"label": "Gefühle", "items": ["sich glücklich schätzen", "beeindruckt", "ungerecht", "sich vertragen", "wertschätzen", "die Laune", "erkältet", "stechen", "grenzen an"]}]},
 pronunciation={"focus": "Satzakzent: Kontrast mit nicht und kein", "explanation": "In contrast sentences, the stress falls on the word that makes the difference. In 'Ich kann NICHT singen' the stress is on nicht; in 'Ich habe KEINE Lust auf Regen' it is on keine. When a person contrasts two things, both get stress: 'Ich kann Fran-ZÖ-sisch, aber nicht SPA-nisch.'",
  "items": [{"de": "Ich kann NICHT lügen.", "note": "stress on nicht"}, {"de": "Ich habe KEINE Lust auf Stress.", "note": "stress on keine"}, {"de": "Ich will nicht ARBEITEN – ich will SCHLAFEN.", "note": "contrast"}],
  "task": "Vervollständigen Sie mit Kontrast: „Ich kann …, aber ich kann nicht …“ / Complete with a contrast."},
 real_life=[{"title": "Verabredung", "context": "Zwei Freundinnen planen den Abend. / Two friends plan the evening.", "lines": [
   {"speaker": "Nora", "text": "Hast du Lust, heute Abend ins Kino zu gehen?"}, {"speaker": "Ida", "text": "Ehrlich gesagt habe ich keine Lust auf Kino. Ich bin ein bisschen erkältet."},
   {"speaker": "Nora", "text": "Oh nein! Dann komme ich mit Suppe vorbei, und wir machen es uns gemütlich."}, {"speaker": "Ida", "text": "Das ist lieb. Ich will aber nicht, dass du dich ansteckst!"}, {"speaker": "Nora", "text": "Keine Sorge, ich bin ganz gesund."}]},
  {"title": "Im Vorstellungsgespräch", "context": "Eine Chefin fragt nach Stärken und Schwächen. / A job interview.", "lines": [
   {"speaker": "Frau Kaya", "text": "Was können Sie besonders gut?"}, {"speaker": "Herr Lenz", "text": "Ich kann gut organisieren und gut mit Kunden umgehen."},
   {"speaker": "Frau Kaya", "text": "Und was können Sie nicht so gut?"}, {"speaker": "Herr Lenz", "text": "Ich bin manchmal nicht sehr geduldig. Aber ich will das verbessern."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["ausschlafen", "to sleep in"], ["geduldig", "patient"], ["lügen", "to lie"], ["genießen", "to enjoy"], ["sich vertragen", "to get along"], ["erkältet", "having a cold"], ["die Laune", "mood"], ["zustimmen", "to agree"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer sagt was?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Warum kann Person 14 heute essen gehen?", "options": ["Ihr Freund lädt sie ein.", "Sie hat Geburtstag.", "Sie hat frei."], "answer": 0, "explain": "„… weil er mich einladen wird.“", "t": t("einladen wird")},
   {"q": "Warum kann Person 25 nicht in Urlaub fliegen?", "options": ["Sie muss arbeiten.", "Sie hat kein Geld.", "Sie hat Flugangst."], "answer": 0, "explain": "„Weil ich arbeiten muss.“", "t": t("Weil ich arbeiten muss.")},
   {"q": "Was will Person 34 werden?", "options": ["Oktopus-Expertin", "Ärztin", "Lehrerin"], "answer": 0, "explain": "„Ich will Oktopus-Expertin werden.“", "t": t("Oktopus-Expertin")},
   {"q": "Warum will Person 52 nicht gestochen werden?", "options": ["Sie hat eine Allergie.", "Sie hat Angst vor Schmerzen.", "Sie ist Imkerin."], "answer": 0, "explain": "„Hast du eine Allergie?“ – „Ja.“", "t": t("Hast du eine Allergie?")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 10 spricht nur Französisch.", "answer": False, "explain": "Französisch, auch Deutsch, ein bisschen Englisch.", "t": t("auch Deutsch, ein bisschen Englisch")},
   {"q": "Person 41 fährt bald nach Kroatien.", "answer": True, "explain": "„… ich fahre bald nach Kroatien.“", "t": t("Kroatien")},
   {"q": "Person 56 hat als Kind gern geschlafen.", "answer": False, "explain": "„Als Kind habe ich das gehasst …“", "t": t("Als Kind habe ich das gehasst")},
   {"q": "Person 60 hat Lust auf ein Eis, obwohl es kühl ist.", "answer": True, "explain": "„… obwohl es gerade sehr kühl ist.“", "t": t("obwohl es gerade sehr kühl ist")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "können und wollen", "instruction_de": "Ergänzen Sie die richtige Form.", "instruction_en": "Fill in the modal verb.", "items": [
   {"q": "Er ___ Einrad fahren. (können)", "answers": ["kann"], "explain": "er kann."},
   {"q": "Wir ___ nach Berlin ziehen. (wollen)", "answers": ["wollen"], "explain": "wir wollen."},
   {"q": "___ du jonglieren? (können)", "answers": ["Kannst"], "explain": "du kannst."},
   {"q": "Sie ___ nicht noch mal zur Schule gehen. (wollen, sie = Singular)", "answers": ["will"], "explain": "sie will – ohne -t."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Lust haben", "instruction_de": "Ergänzen Sie auf, keine, zu oder darauf.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich habe Lust ___ etwas Süßes.", "answers": ["auf"], "explain": "Lust auf + Akk."},
   {"q": "Ich habe ___ Lust auf Stress.", "answers": ["keine"], "explain": "Negation: keine Lust."},
   {"q": "Hast du Lust, im Park ___ tanzen?", "answers": ["zu"], "explain": "Lust, … zu + Inf."},
   {"q": "Ich habe keine Lust ___, mein Zimmer aufzuräumen.", "answers": ["darauf"], "explain": "Platzhalter darauf."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Ich will, dass …", "instruction_de": "Ergänzen Sie das Verb am Ende.", "instruction_en": "Put the verb at the end.", "items": [
   {"q": "Ich will, dass sich alle Menschen ___. (vertragen)", "answers": ["vertragen"], "explain": "Verb am Ende."},
   {"q": "Ich will nicht, dass der Sommer schnell ___. (vorbeigehen)", "answers": ["vorbeigeht"], "explain": "trennbares Verb am Ende zusammen."},
   {"q": "Ich will, dass Deutschland ___. (gewinnen)", "answers": ["gewinnt"], "explain": "Verb am Ende."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["ausschlafen.", "Ich", "morgen", "kann"], "answer": "Ich kann morgen ausschlafen.", "alt": ["Morgen kann ich ausschlafen."]},
   {"words": ["im Meer", "Ich habe Lust,", "zu schwimmen."], "answer": "Ich habe Lust, im Meer zu schwimmen.", "alt": []},
   {"words": ["dass", "Ich will nicht,", "es", "regnet."], "answer": "Ich will nicht, dass es regnet.", "alt": []},
   {"words": ["auf", "keine Lust", "Ich habe", "schlechte Laune."], "answer": "Ich habe keine Lust auf schlechte Laune.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was passt?", "instruction_de": "Wählen Sie das passende Wort.", "instruction_en": "Choose the right word.", "items": [
   {"q": "Jemand, der immer ruhig wartet, ist …", "options": ["geduldig", "unhöflich", "beeindruckt"], "answer": 0, "explain": "geduldig = patient.", "t": t("geduldig")},
   {"q": "Wenn man etwas nicht fair findet, sagt man: „Das ist …“", "options": ["ungerecht", "ungeduldig", "unhöflich"], "answer": 0, "explain": "ungerecht = unfair.", "t": t("Das ist ungerecht.")},
   {"q": "Wenn man derselben Meinung ist, sagt man: „Da kann ich …“", "options": ["zustimmen", "streiten", "lügen"], "answer": 0, "explain": "zustimmen = to agree.", "t": t("Da kann ich zustimmen.")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Sechs Sätze über mich", "instruction_de": "Vervollständigen Sie die sechs Sätze aus dem Video und begründen Sie zwei davon mit weil oder denn (60–90 Wörter).", "instruction_en": "Complete the six sentences from the video and give reasons for two of them.",
   "items": [{"q": "Ich kann … / Ich kann nicht … / Ich will … / Ich will nicht … / Ich habe Lust auf … / Ich habe keine Lust auf …"}],
   "model": "Ich kann gut kochen, denn meine Oma hat es mir beigebracht. Ich kann aber nicht singen – das finden meine Freunde sehr lustig. Ich will nächstes Jahr nach Wien ziehen, weil ich dort einen Job gefunden habe. Ich will nicht, dass meine Freunde mich vergessen, deshalb rufe ich sie oft an. Im Moment habe ich Lust auf einen langen Spaziergang am Fluss. Und ich habe überhaupt keine Lust darauf, am Wochenende meine Wohnung aufzuräumen!"}],
 speaking_mission={"goal": "Spielen Sie das Spiel aus dem Video mit einer Partnerin oder einem Partner. / Play the game from the video.",
  "prep": ["Eine Person sagt den Satzanfang, die andere vervollständigt ihn spontan.", "Stellen Sie eine Nachfrage (Warum? Wirklich? Seit wann?).", "Wechseln Sie nach sechs Sätzen die Rollen."],
  "starters": ["Ich kann …", "Ich kann nicht …", "Ich will …", "Ich will nicht, dass …", "Ich habe Lust auf …", "Ich habe keine Lust, … zu …"],
  "checklist": ["I used können and wollen correctly.", "I used Lust auf + noun and Lust, … zu + verb.", "I used one dass-clause.", "I reacted to my partner's answers."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "er ___ (wollen)", "a": "will"}, {"q": "Ich habe Lust ___ ein Eis.", "a": "auf"}, {"q": "Negation: Ich habe ___ Lust.", "a": "keine"},
   {"q": "Was bedeutet „ausschlafen“?", "a": "lange schlafen"}, {"q": "Gegenteil von „höflich“?", "a": "unhöflich"}, {"q": "Was ist das Abi?", "a": "das Abitur, der Schulabschluss für die Uni"}, {"q": "Ich will nicht, ___ es regnet.", "a": "dass"}],
  "can_do": ["I can talk about my abilities and limits.", "I can express wishes and plans with wollen.", "I can say what I (don't) feel like with Lust haben.", "I can express wishes for others with dass."]},
 sprachmemo={"prompts": ["Was können Sie besonders gut – und was nicht?", "Was wollen Sie in den nächsten fünf Jahren machen?", "Worauf haben Sie gerade Lust?", "Worauf haben Sie überhaupt keine Lust?"]},
 culture_note={"title": "Das Abitur – und danach?", "text": "The Abitur ('Abi') is the German school-leaving exam that qualifies students for university. Most students take it after 12 or 13 years of school, at around 18 or 19. Many young Germans do not start studying or working right away: they travel, work abroad, do a voluntary social or ecological year (FSJ/FÖJ) or simply take a 'Gap Year' – a popular trip after the Abi goes to Croatia, Spain or further away. Afterwards, about half of a year group goes to university, while many others start an apprenticeship (Ausbildung) in Germany's dual vocational training system."})
