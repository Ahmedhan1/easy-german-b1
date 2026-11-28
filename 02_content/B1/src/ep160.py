"""ep160 – We Asked Berliners What They Pay for Rent | Easy German 513"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(160, "Xc0l4MaBTEY", "We Asked Berliners What They Pay for Rent | Easy German 513", 793, ads=[(304, 380, "App plug"), (760, 793, "Membership plug")])
M, P = "Manuel", "Passant/in"
c.U = [
 (M, "Solche schönen Wohnungen gibt es in Berlin. Aber wie teuer sind sie? Ich werde heute mal hier in Berlin die Leute fragen, wie hoch ihre Miete ist und wie sie ihre Wohnung gefunden haben. Los geht's! Wie hoch ist eure Miete?"),
 (P, "560 Euro."), (M, "Warm oder kalt?"), (P, "Warm, für ein Zimmer."), (M, "Wie groß ist das?"), (P, "Weiß ich nicht, 20 Quadratmeter.", unc("Partly unclear")),
 (P, "900 Euro kalt."), (P, "760 Euro."), (M, "Für was für eine Wohnung? Wie groß, und wo liegt sie?"), (P, "50 Quadratmeter, an der Kreuzberger Straße.", unc("Street name unclear")),
 (P, "500."), (M, "Für was für eine Wohnung oder was für ein Zimmer?"), (P, "Für ein ziemlich großes Zimmer, aber ich habe zwei Mitbewohnerinnen. In Kreuzberg."),
 (P, "1300 Euro."), (M, "Ulala! Wie groß ist die Wohnung, und wo ist die?"), (P, "85 Quadratmeter in Lichtenrade."), (M, "Und ist das Warm- oder Kaltmiete?"), (P, "Das ist komplett, mit Parkplatz."),
 (P, "Über 1000 Euro."), (M, "Für was für eine Wohnung? Wie groß, und wo ist sie?"), (P, "Hier im Viertel, für fast 120 Quadratmeter."), (M, "Das geht ja noch."), (P, "Ich wohne schon lange hier. Ich bin hier geboren.", unc("Partly unclear")),
 (P, "340 Euro für eine Einzimmerwohnung, 20 Quadratmeter."), (M, "Oh, es gibt Wohnungen, die sind nur 20 Quadratmeter! Und beschreib mir die Wohnung: Wo ist die?"), (P, "Im Wedding."),
 (P, "Meine Miete ist denkbar gering, weil ich nur Hausgeld bezahle. Das bedeutet, ich wohne in einer Eigentumswohnung. Und das ist dann 150 Euro."), (M, "Das ist sozusagen der Kredit, den du abbezahlst?"), (P, "Nein, das ist eben für die gesamten Kosten, die anfallen, wenn man eine Wohnung besitzt."),
 (P, "Also ich zahle anteilig 750, und insgesamt ist die über 1500 Euro warm."), (M, "Für was für eine Wohnung? Wie groß und wo?"), (P, "Drei Zimmer in Spandau und knapp 70 Quadratmeter."),
 (P, "Manuel, du hier! Wie hoch ist deine Miete?", unc("A colleague asks Manuel")), (M, "Meine Miete: 560 warm, für eine Einraumwohnung in Friedrichshain, am Boxhagener Platz, 36 Quadratmeter. Relativ runtergekommen, also da müsste man mal neuen Boden reinmachen, eine neue Küche.", unc("Speaker attribution uncertain")),
 (P, "Ich habe knapp 35 Quadratmeter, ein Zimmer, ohne Balkon, nicht isoliert, mit Ofenheizung noch und Elektroheizung, und zahle 480 Euro kalt."),
 (M, "Wenn ihr in Deutschland eine Wohnung sucht, dann kommt ihr um zwei Begriffe nicht herum, und das sind die Warmmiete und die Kaltmiete. Die Kaltmiete, das ist der reine Preis für die Wohnung, und dazu kommen noch die Nebenkosten. Nebenkosten sind zum Beispiel so Sachen wie Heizung, Aufzug, Gebäudeversicherung, Müllabfuhr und einiges mehr. Und diese beiden Dinge zusammen, Kaltmiete plus Nebenkosten, das ist dann die Warmmiete."),
 (M, "Aber Vorsicht: In der Warmmiete ist auch nicht alles enthalten. Zum Beispiel müsst ihr euch dann noch selbst um Internet und Strom kümmern, und in manchen Fällen, wie zum Beispiel in meiner Wohnung, müsst ihr auch selbst noch einen Gasvertrag abschließen. Bei mir ist tatsächlich in der Warmmiete das warme Wasser und die Heizung nämlich noch nicht mit drin. Ihr müsst also genau nachfragen und genau in den Vertrag schauen, was in den Nebenkosten enthalten ist."),
 (M, "Wie habt ihr eure Wohnung beziehungsweise euer WG-Zimmer gefunden?"), (P, "Durch einen Arbeitskollegen, durch Connection. Der Kollege hat für die Person, mit der ich zusammenwohne, einen Mitbewohner gesucht, und dann war ich da.", unc("Partly unclear")),
 (P, "Wenn man es anders probiert, geht das hier gar nicht. Also Wartelisten von, weiß nicht, 30 Leuten vor dir.", unc("Partly unclear")),
 (P, "Ich habe diese Wohnung gefunden, indem ich mich bei der Hausverwaltung damals gemeldet habe. Und damals waren die großen Immobilienportale noch nicht so groß, also da gab es noch Hausverwaltungen, die die Wohnungen auf ihrer Internetseite hatten."),
 (M, "Und wie hast du diese Wohnung gefunden?"), (P, "Über Kleinanzeigen, tatsächlich. Ich habe anderthalb Jahre auf einem Immobilienportal gesucht und jeden Monat 30 Euro bezahlt. Dann habe ich schon aufgegeben, und dann habe ich die Wohnung über Kleinanzeigen gefunden.", unc("Platform names generalised")),
 (P, "Ach, überall habe ich geguckt. Aber eben, wenn du alleinstehend bist, ist es schwierig, eine Wohnung zu finden, wenn du nicht vielleicht zwei Drittel oder 50 Prozent deines Gehalts ausgeben willst."), (P, "Durch Freunde."),
 (M, "Wie würdest du die Wohnungslage in Berlin generell beschreiben?"), (P, "Schrecklich."), (P, "Furchtbar."),
 (P, "Es ist furchtbar. Also du kriegst nicht mal einen Besichtigungstermin, teilweise über Monate. Und ich habe auch von Leuten gehört, die wirklich gutes Geld verdienen, die seit zwei, drei Jahren von Übergangswohnung zu Übergangswohnung ziehen, weil einfach nichts klappt."),
 (P, "Ich habe schon in München gewohnt und in Stuttgart, und die Wohnungslage ist da auch immer schwierig, aber Berlin ist noch mal krasser."),
 (P, "Berlin hat aufgeschlossen zu den großen Metropolen, zu Hamburg und so weiter. Also die Preise sind jetzt vergleichbar hoch in Berlin wie in Hamburg, sowohl Immobilienpreise als auch Mietpreise."),
 (M, "Ihr kommt aus Hamburg, seid jetzt in Berlin. Könnt ihr das ein bisschen vergleichen? Wie ist die Wohnungslage in Hamburg versus Berlin?"), (P, "Ich habe jetzt gelesen, dass in Hamburg die Preise gerade sinken. Ich glaube, Berlin ist teurer."),
 (M, "Wie hoch ist die Miete im Verhältnis zu deinem Gehalt?"), (P, "Ziemlich genau die Hälfte. Früher hat man mal gesagt, maximal ein Drittel sollte man für die Miete bezahlen."),
 (P, "Ich habe auch noch meine Verlobte und unser Kind, und sie hat auch ein Einkommen. Das heißt, die Hälfte von meinem Einkommen ungefähr, also ein Drittel von unserem gemeinsamen."),
 (P, "Knapp unter einem Drittel. Ich muss ja beweisen, dass ich ein Drittel praktisch meines Nettoeinkommens ausgeben kann. Ich musste allerdings bei meinem Einkommen ein bisschen kreativ sein.", unc("Partly unclear")),
 (P, "Also ich arbeite Teilzeit und mache so 1200 bis 1400 im Monat, und wenn ich 500 Euro Miete zahle, dann ist das schon ein bisschen hart.", unc("Partly unclear")),
 (M, "Findest du den Preis fair, angemessen für deine Wohnung?"), (P, "Wenn du mich vor zehn Jahren gefragt hättest, hätte ich Nein gesagt, da hätte ich die Hälfte bezahlt. Jetzt würde ich sagen: Ich würde nicht annähernd etwas Besseres finden. Also keine Chance.", unc("Partly unclear")),
 (P, "Das ist ein fairer Preis. Ich wohne allerdings schon zehn Jahre dort. Also wenn ich da jetzt nicht so lange gewohnt hätte, wäre der Preis höher."),
 (M, "Wie ist der Kontakt zu eurem Vermieter oder der Hausverwaltung?"),
 (P, "Das ist eine riesige Firma. Ewig in der Warteschlange, und dir wird überhaupt nicht geholfen. Der Wasserhahn tropft seit drei Tagen.", unc("Company name omitted; partly unclear")),
 (P, "Ich habe gerade solche Löcher in der Wand, weil der Handwerker versprochen hat, er schickt jemanden vorbei, der die zumacht und malert. Ich habe bis heute nichts gehört. Wenn die was wollen, müssen wir schnell gehen. Wenn du was willst, dann erreichst du die wochenlang nicht oder monatelang.", unc("Company name omitted")),
 (M, "Wie ist der Kontakt zu deinem Vermieter oder der Verwaltung?"), (P, "Eigentlich ganz entspannt. Die ist cool drauf, und bei irgendeinem Problem ist sie eigentlich schnell da und kümmert sich gut um einen."), (M, "Ist das eine private Vermietung?"), (P, "Genau, das ganze Gebäude gehört einer Familie, und die kümmert sich darum, schon seit Generationen."),
 (M, "Was sollte die Berliner Politik tun, um die Lage zu entspannen?"), (P, "Boah, wenn ich das wüsste, dann würde ich zum König von Berlin gewählt werden."),
 (P, "Alles vollbauen. Also, einfach gestrickt: Wenn jemand nicht baut oder renoviert, einfach wegnehmen und selber bauen. Und dann bitte nicht so drei Geschosse, sondern gleich irgendwie zehn. Eigentlich könnte man ja ein paar Häuser noch aufstocken in Berlin und noch oben drauf bauen.", unc("Partly unclear")),
 (P, "Ich bin eher für kleinere Genossenschaften oder dass man sich mit Freunden oder Leuten zusammentut. Da gibt es ja einige Musterprojekte, wo man dann sagt: Okay, ich tue mich mit 30 Leuten zusammen, und wir können jetzt hier das Haus kaufen, und jeder bekommt seine Wohnung, und man verwaltet das alles wieder ein bisschen selber."),
 (P, "Viele Wohnungen nicht privat und nicht den großen Gesellschaften geben, sondern wirklich wie in Wien. Ich glaube, in Wien ist es so, dass viele Wohnungen von der Stadt gehalten werden. Dann sind die Preise auf jeden Fall deutlich geringer."),
 (P, "Gegen Leute vorgehen, die ihre Wohnung schwarz weitervermieten."), (M, "Was bedeutet das?"), (P, "Leute, die ins Ausland gehen oder selber eine andere Wohnung finden, geben ihre Wohnung einfach nicht frei, sondern vermieten sie unter der Hand weiter, über Kleinanzeigen oder irgendwas anderes. Und das ist verboten, man darf das nicht. Aber das ist hier in Berlin schon sehr, sehr verbreitet.", unc("Partly unclear")),
 (P, "Was ich gerne noch sagen würde: Insgesamt ist der Mieterschutz in Deutschland und in Berlin relativ hoch im Vergleich zu anderen Ländern und anderen Städten. Und das könnte alles noch viel, viel schlimmer sein, wenn es diese städtischen Wohnungsbaugesellschaften und die Genossenschaften nicht gäbe, und insgesamt diesen Anspruch der Politik, eine Bevölkerungsdurchmischung in den Quartieren sicherzustellen, also dass der Arzt neben dem Arbeiter wohnt. Ohne diese ganzen Sachen wäre das hier tausendmal schlimmer."),
 (M, "Ja, Leute, ihr habt es gehört: Es ist nicht ganz einfach, in Berlin eine Wohnung zu finden. Wenn ihr einen Tipp habt – ich kenne mehrere Leute, die eine Wohnung suchen – schreibt mir. Und ansonsten schreibt uns doch mal einen Kommentar: Wie ist denn die Lage in euren Heimatstädten und Heimatländern? Ist es da genauso schwer und so teuer wie in Berlin, eine Wohnung zu finden? Welche Tipps habt ihr vielleicht? Und wenn ihr in Berlin eine Wohnung sucht, dann gebt den Mut nicht auf! Vielen Dank fürs Zuschauen und bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin about rent. Passers-by are not named. Names of specific housing companies and online platforms are generalised. App and membership plugs omitted.", "high"),
          (39, "kreißsader straße", "Kreuzberger Straße", "ASR (uncertain)", "low"), (106, "die anfahren", "die anfallen", "ASR", "high"), (149, "runtergerockt", "runtergekommen", "Slang replaced", "medium"),
          (253, "immobilienscout / ebay kleinanzeigen", "die großen Immobilienportale / Kleinanzeigen", "Platform names generalised", "high"), (550, "deutsche wohnen / vonovia", "eine riesige Firma", "Company names omitted (complaint about a real company)", "high")]:
    c.log(*a)
vocab(c, """
Miete | Nomen | rent | wie hoch ihre Miete ist | Die Miete ist am Ersten fällig. | a=die | p=die Mieten | g=Wohnen
Warmmiete | Nomen | rent including utilities | und das sind die Warmmiete und die Kaltmiete | Die Warmmiete beträgt 900 Euro. | a=die | p=die Warmmieten | g=Wohnen
Kaltmiete | Nomen | basic rent (without utilities) | Die Kaltmiete, das ist der reine Preis für die Wohnung | Die Kaltmiete ist 700 Euro. | a=die | p=die Kaltmieten | g=Wohnen
Nebenkosten | Nomen (Pl.) | additional costs, utilities | und dazu kommen noch die Nebenkosten | Die Nebenkosten sind gestiegen. | a=die | p=(nur Plural) | g=Wohnen
Mitbewohnerin | Nomen | flatmate (f.) | aber ich habe zwei Mitbewohnerinnen | Meine Mitbewohnerin kocht gern. | a=die | p=die Mitbewohnerinnen | g=Wohnen
Eigentumswohnung | Nomen | owner-occupied flat | ich wohne in einer Eigentumswohnung | Sie haben eine Eigentumswohnung gekauft. | a=die | p=die Eigentumswohnungen | g=Wohnen
anfallen | Verb, trennbar | to arise, to be incurred (costs) | die gesamten Kosten, die anfallen | Es fallen keine Gebühren an. | l=extra | g=Geld | f=fällt an – ist angefallen
runtergekommen | Adj. | run-down | Relativ runtergekommen | Das Haus ist ziemlich runtergekommen. | g=Wohnen
Heizung | Nomen | heating | Nebenkosten sind zum Beispiel so Sachen wie Heizung | Die Heizung ist kaputt. | a=die | p=die Heizungen | g=Wohnen
Müllabfuhr | Nomen | rubbish collection | Gebäudeversicherung, Müllabfuhr und einiges mehr | Die Müllabfuhr kommt am Montag. | a=die | p=(kein Plural) | g=Wohnen
enthalten sein | Ausdruck | to be included | In der Warmmiete ist auch nicht alles enthalten. | Das Frühstück ist im Preis enthalten. | l=expression | g=Geld
einen Vertrag abschließen | Ausdruck | to sign a contract | einen Gasvertrag abschließen | Ich habe einen Handyvertrag abgeschlossen. | l=expression | g=Verträge
Warteliste | Nomen | waiting list | Also Wartelisten von, weiß nicht, 30 Leuten vor dir. | Ich stehe auf der Warteliste. | a=die | p=die Wartelisten | g=Alltag
Hausverwaltung | Nomen | property management | bei der Hausverwaltung damals gemeldet habe | Rufen Sie die Hausverwaltung an! | a=die | p=die Hausverwaltungen | g=Wohnen
aufgeben | Verb, trennbar | to give up | Dann habe ich schon aufgegeben | Gib nicht auf! | g=Handlungen | f=gibt auf – hat aufgegeben
alleinstehend | Adj. | single, living alone | wenn du alleinstehend bist | Viele Alleinstehende leben in Berlin. | g=Familie
Gehalt | Nomen | salary | 50 Prozent deines Gehalts | Mein Gehalt kommt am Monatsende. | a=das | p=die Gehälter | g=Arbeit
Besichtigungstermin | Nomen | viewing appointment | du kriegst nicht mal einen Besichtigungstermin | Der Besichtigungstermin ist um 18 Uhr. | a=der | p=die Besichtigungstermine | g=Wohnen
Übergangswohnung | Nomen | temporary flat | von Übergangswohnung zu Übergangswohnung ziehen | Wir wohnen in einer Übergangswohnung. | a=die | p=die Übergangswohnungen | l=extra | g=Wohnen
im Verhältnis zu | Ausdruck | in relation to | im Verhältnis zu deinem Gehalt | Im Verhältnis zur Größe ist es billig. | l=expression | g=Vergleich
Einkommen | Nomen | income | und sie hat auch ein Einkommen | Ihr Einkommen ist gestiegen. | a=das | p=die Einkommen | g=Geld
angemessen | Adj. | appropriate, reasonable | Findest du den Preis fair, angemessen für deine Wohnung? | Der Preis ist angemessen. | g=Bewertung
Vermieter | Nomen | landlord | Wie ist der Kontakt zu eurem Vermieter | Der Vermieter will die Miete erhöhen. | a=der | p=die Vermieter | g=Wohnen
tropfen | Verb | to drip | Der Wasserhahn tropft seit drei Tagen. | Es tropft von der Decke. | g=Wohnen | f=tropft – hat getropft
Genossenschaft | Nomen | cooperative | Ich bin eher für kleinere Genossenschaften | Wir wohnen in einer Genossenschaft. | a=die | p=die Genossenschaften | g=Wohnen
Mieterschutz | Nomen | tenant protection | Insgesamt ist der Mieterschutz in Deutschland | Der Mieterschutz ist in Deutschland stark. | a=der | p=(kein Plural) | l=extra | g=Wohnen
""")
c.grammar_lib("konj2_irreal_vergangenheit", ["Wenn du mich vor zehn Jahren gefragt hättest, hätte ich Nein gesagt", "wenn ich da jetzt nicht so lange gewohnt hätte, wäre der Preis höher"],
 new=["Wenn ich früher gesucht hätte, hätte ich eine billigere Wohnung gefunden.", "Wenn wir nicht umgezogen wären, hätten wir mehr Geld.", "Ohne die Genossenschaft wäre es schlimmer."],
 note="Konjunktiv II past: hätte/wäre + participle in both parts for unreal past situations.", title_en="Unreal past: wenn … gefragt hättest, hätte ich …")
c.grammar_new("miete_redemittel", "Über Miete und Wohnung sprechen", "Talking about rent and flats",
 "Useful patterns: Wie hoch ist deine Miete? – Ich zahle 560 Euro warm/kalt. – Die Wohnung hat 50 Quadratmeter / drei Zimmer. – Die Nebenkosten betragen … – Die Miete ist ein Drittel / die Hälfte meines Gehalts. Fractions: die Hälfte (1/2), ein Drittel (1/3), zwei Drittel (2/3), ein Viertel (1/4).",
 {"head": ["Frage", "Antwort"], "rows": [["Wie hoch ist deine Miete?", "Ich zahle 900 Euro kalt."], ["Wie groß ist die Wohnung?", "Sie hat 70 Quadratmeter, drei Zimmer."], ["Wo liegt sie?", "In Spandau / im Wedding."], ["Ist das warm oder kalt?", "Warm, mit Nebenkosten."], ["Wie viel vom Gehalt?", "Ungefähr ein Drittel / die Hälfte."]]},
 ["900 Euro kalt.", "Drei Zimmer in Spandau und knapp 70 Quadratmeter."],
 ["Die Nebenkosten betragen 200 Euro im Monat.", "Ich zahle ein Viertel meines Einkommens für die Miete.", "Die Wohnung liegt zentral, aber sie ist laut."],
 "Note 'im Wedding' (district with article) but 'in Spandau'.",
 [{"q": "Miete ohne Nebenkosten?", "a": "die Kaltmiete"}, {"q": "1/3 auf Deutsch?", "a": "ein Drittel"}, {"q": "Kaltmiete + Nebenkosten = ?", "a": "die Warmmiete"}])
finish(c, title_de="Was zahlen Berliner für Miete?", title_en="We asked Berliners what they pay for rent",
 hook="560 warm, 900 kalt, 1300 with parking – Manuel asks Berliners about their rent, how they found their flats, landlords and what politics should do. Plus: Warmmiete vs. Kaltmiete explained.",
 outcomes=[("Ich sage, wie viel Miete ich zahle und wie groß meine Wohnung ist.", "I say how much rent I pay and how big my flat is."), ("Ich verstehe Warmmiete, Kaltmiete und Nebenkosten.", "I understand Warmmiete, Kaltmiete and Nebenkosten."), ("Ich beschreibe die Wohnungssuche.", "I describe looking for a flat."), ("Ich spreche über unreale Situationen in der Vergangenheit.", "I talk about unreal past situations.")],
 komm=["über Wohnen sprechen", "Preise vergleichen", "Lösungen vorschlagen"],
 intro="Manuel asks people in Berlin how high their rent is, how they found their flats and how they see the housing situation.", speakers=[("Manuel", "Easy German"), ("Passantinnen und Passanten", "Berlin")], fmt="Street interviews.",
 before=["How much is rent in your city?", "How did you find your flat?", "How much of your income goes on rent?"],
 viewing=[("What does Manuel want to know?", "Rent and how people found their flats", "Favourite districts", "Furniture", None), ("How do most people describe the housing situation?", "Terrible", "Easy", "Getting better", None),
          ("What two terms must you know when flat hunting?", "Warmmiete and Kaltmiete", "Kaution and Makler", "WG and Zimmer", None),
          ("What does the 1300-euro rent include?", "A parking space", "Furniture", "Internet", "Parkplatz"),
          ("What does the owner of a flat pay?", "Hausgeld", "Kaltmiete", "Nothing", "Hausgeld"),
          ("How long did one woman search on a property website?", "One and a half years", "Two weeks", "Five years", "anderthalb Jahre"),
          ("How much of the salary should rent be, according to the old rule?", "Maximum one third", "Half", "A quarter", "ein Drittel"),
          ("Which city is given as a model?", "Vienna", "Paris", "London", "Wien")],
 tf=[("Bei Manuel sind Heizung und warmes Wasser in der Warmmiete enthalten.", False, "„… noch nicht mit drin.“", "nicht mit drin"),
     ("Eine Frau hat ihre Wohnung über Kleinanzeigen gefunden.", True, "„… über Kleinanzeigen gefunden.“", "Kleinanzeigen"),
     ("Laut einem Mann sinken die Preise in Hamburg gerade.", True, "„… in Hamburg die Preise gerade sinken.“", "sinken"),
     ("Eine Wohnung schwarz weiterzuvermieten ist erlaubt.", False, "„… das ist verboten …“", "verboten")],
 dialogues=[("Wohnungsbesichtigung", "Mit dem Vermieter. / With the landlord.", """Frau Roth: Wie hoch ist die Miete?
Vermieter: 750 Euro kalt, die Nebenkosten sind 180 Euro.
Frau Roth: Sind Heizung und Wasser in den Nebenkosten enthalten?
Vermieter: Die Heizung ja, Strom und Internet müssen Sie selbst organisieren."""),
  ("WG-Zimmer", "Unter Freunden. / Among friends.", """Timo: Ich suche seit Monaten ein WG-Zimmer.
Aylin: Bei uns wird bald eins frei, 480 warm.
Timo: Echt? Wie groß ist es?
Aylin: 18 Quadratmeter, mit Balkon. Komm am Samstag vorbei!""")],
 open_task="Beschreiben Sie Ihre Wohnung (oder Ihre Traumwohnung): Größe, Lage, Miete (warm/kalt), was enthalten ist und wie Sie sie gefunden haben. Wie ist die Wohnungslage in Ihrer Stadt?",
 model="Ich wohne in einer Zweizimmerwohnung in Leipzig. Sie hat 55 Quadratmeter und einen kleinen Balkon. Die Kaltmiete beträgt 480 Euro, mit Nebenkosten zahle ich 620 Euro warm. Strom und Internet bezahle ich extra. Ich habe die Wohnung über eine Freundin gefunden, die ausgezogen ist. In Leipzig ist es noch einfacher als in Berlin, aber die Mieten steigen auch hier.",
 mission="Spielen Sie eine Wohnungsbesichtigung: Eine Person ist Vermieter/in, die andere sucht eine Wohnung und stellt mindestens fünf Fragen.", starters=["Wie hoch ist die Miete?", "Ist das warm oder kalt?", "Was ist in den Nebenkosten enthalten?", "Wie groß ist die Wohnung?", "Ab wann ist sie frei?"],
 memo=["Wie hoch ist Ihre Miete?", "Wie haben Sie Ihre Wohnung gefunden?", "Wie ist der Kontakt zum Vermieter?", "Was sollte die Politik tun?"],
 culture=("Wohnungssuche in Deutschland", "More than half of Germans rent rather than own their home – a much higher share than in most European countries. When you look for a flat, you usually need a 'Schufa-Auskunft' (credit report), proof of income (often the last three payslips) and sometimes a 'Mietschuldenfreiheitsbescheinigung' from your previous landlord. A deposit ('Kaution') of up to three months' basic rent is normal. Tenant protection is strong: landlords can't simply raise the rent or end a contract. Many cities have rent controls ('Mietpreisbremse')."),
 pron="kompositum", pron_items=[("die Warmmiete", "WARM-mie-te"), ("die Nebenkosten", "NE-ben-kos-ten"), ("die Hausverwaltung", "HAUS-ver-wal-tung"), ("der Besichtigungstermin", "be-SICH-ti-gungs-ter-min")])
