"""ep048 – How to find a room in Germany? | Super Easy German (124)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(48, "Klbzp6TyKqM", "How to find a room in Germany? | Super Easy German (124)", 265,
            ads=[(230, 252, "wenn ihr jetzt noch weiter deutsch lernen wollt … app seedlang … klingel")])
H = "Isabelle"
c.U = [
 (H, "Hallo, liebe Leute! Vor ein paar Monaten haben wir bereits ein Video über ein typisches WG-Leben gedreht. Falls ihr das verpasst habt, könnt ihr euch das gerne hier noch mal anschauen.", unc("Host's name assumed from the Super Easy German series")),
 (H, "Wir wissen, dass es in Deutschland schwierig sein kann, vor allen Dingen in den Großstädten, ein WG-Zimmer zu finden. Deswegen haben wir gedacht, drehen wir heute ein Video mit den wichtigsten Schritten, um einen leichteren Start bei der Suche zu haben."),
 (H, "Fragen, die du dir am Anfang der Suche stellen solltest: Wie viel Geld kannst du für ein WG-Zimmer oder eine Wohnung ausgeben?"),
 (H, "Schreibe ein Profil über dich: Wer bist du? Was machst du? Was sind deine Hobbys? Dieses kannst du dann immer etwas abgewandelt an verschiedene WGs senden."),
 (H, "In welchem Viertel der Stadt möchtest du leben? Was ist praktisch für dich? Bedenke, dass manche Viertel einer Stadt teurer sein können als andere Viertel."),
 (H, "In Berlin zum Beispiel gibt es einen Ring. Dieser bezeichnet eine S-Bahn-Linie, die um das Zentrum von Berlin rumfährt. Wenn ihr innerhalb des Rings wohnt, ist es wahrscheinlich teurer als außerhalb des Rings."),
 (H, "Welche Dokumente brauchst du? Die Dokumente variieren von Ort zu Ort, aber das hier sind jetzt erst mal die grundsätzlichen Dokumente, die du wahrscheinlich benötigen wirst:"),
 (H, "Dein Personalausweis. Eine Selbstauskunft: Dies ist ein Fragebogen, den du ausfüllen kannst, damit dich der Vermieter besser einschätzen kann. Zum Beispiel kannst du Angaben über deine Familie dort reinschreiben."),
 (H, "Eine Schufa: Jeder Vermieter möchte wissen, ob du wirklich deine Miete zahlen kannst. Eine Schufa zeigt, dass du noch keine Schulden von früheren Wohnungen hast."),
 (H, "Eine Mietbürgschaft: Manchmal musst du dem Vermieter zeigen, dass du noch eine andere Person hast, die für dich die Miete übernehmen würde, wenn du sie mal nicht zahlen kannst. Einen Arbeitsvertrag oder Einkommensnachweise."),
 (H, "Wo schaust du, wenn du nach einem WG-Zimmer suchst? Entweder suchst du in Facebook-Gruppen, bei eBay Kleinanzeigen oder auf Webseiten wie zum Beispiel WG-Gesucht oder Immobilienscout24. Es gibt aber auch regionale Webseiten von jeder Stadt.", unc("ASR: 'vogue anzuschauen … entweder stehst du auf facebook gruppen'")),
 (H, "Wie fährt man fort? Wenn du eine WG gefunden hast, die dir gefällt, und du ihnen eine E-Mail geschrieben hast oder dein Profil zugesendet hast und sie dich zu einem WG-Casting einladen, dann kannst du feststellen, ob die Mitbewohner zu dir passen, ob du dich gut mit ihnen verstehst."),
 (H, "Manchmal gibt es aber auch öffentliche Besichtigungszeiten für eine Wohnung, in denen du einfach mit anderen Suchenden zusammenkommst und dir die Wohnung anschaust.", unc("ASR: 'öffentliche zeiten für eine wohnung'")),
 (H, "Ein Tipp für dich: Wenn du ganz woanders wohnst und keine Möglichkeit hast, mit den Mitbewohnern persönlich in Kontakt zu kommen, dann macht doch einfach einen Skype-Termin aus, und dann könnt ihr euch darüber kennenlernen."),
 (H, "Dinge, die du nicht tun solltest: Sende niemals Geld an Vermieter, die du noch nicht persönlich kennengelernt hast. Unterschreibe keinen Mietvertrag, bevor du nicht das Zimmer persönlich angeschaut hast."),
 (H, "Wir wissen bereits aus eigenen Erfahrungen, wie frustrierend und wie schwierig manchmal der Weg bis zu einem WG-Zimmer oder einer Wohnung sein kann. Wenn ihr noch Tipps oder Geschichten darüber habt, wie ihr ein WG-Zimmer gefunden habt, dann schreibt sie uns doch gern in die Kommentare."),
 (H, "Wir wünschen euch auf jeden Fall jetzt schon mal viel Erfolg und viel Glück bei der Wohnungssuche. Vielen, vielen Dank fürs Zuschauen, und bis nächste Woche!"),
]
for a in [(0, "(whole video)", "(edited)", "Super Easy German: one presenter explains the steps; on-screen lists. Platform names as in the video (eBay Kleinanzeigen is today called 'Kleinanzeigen').", "high"),
          (0, "für ein paar monaten", "Vor ein paar Monaten", "ASR", "high"), (56, "um das zentrum von berlin rom fährt", "die um das Zentrum von Berlin rumfährt", "ASR", "high"),
          (80, "damit ich dann vermieter", "damit dich der Vermieter", "ASR", "high"), (87, "ob doch wirklich", "ob du wirklich", "ASR", "high"),
          (170, "ende niemals geld an mieter", "Sende niemals Geld an Vermieter", "ASR; context requires 'Vermieter'", "high"), (215, "schreibt jedoch gern ionen", "schreibt sie uns doch gern", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("WG", "Nomen", "shared flat (Wohngemeinschaft)", "ein Video über ein typisches WG-Leben", "Ich wohne in einer WG mit drei Leuten.", article="die", plural="die WGs", group="Wohnen", note="die Wohngemeinschaft; der Mitbewohner")
V("verpassen", "Verb", "to miss", "Falls ihr das verpasst habt", "Ich habe den Bus verpasst.", group="Alltag", forms="verpasst – hat verpasst")
V("vor allen Dingen", "Ausdruck", "above all, especially", "vor allen Dingen in den Großstädten", "Vor allen Dingen brauchst du Geduld.", level="expression", group="Kommunikation", note="= vor allem")
V("Suche", "Nomen", "search", "um einen leichteren Start bei der Suche zu haben", "Die Suche nach einer Wohnung ist schwer.", article="die", plural="die Suchen", group="Wohnen", note="die Wohnungssuche; suchen nach")
V("ausgeben", "Verb, trennbar", "to spend (money)", "Wie viel Geld kannst du für ein WG-Zimmer oder eine Wohnung ausgeben?", "Ich gebe viel Geld für Miete aus.", group="Geld", forms="gibt aus – hat ausgegeben", note="Recycled from chapter 35")
V("abgewandelt", "Adj./Partizip", "modified, adapted", "Dieses kannst du dann immer etwas abgewandelt an verschiedene WGs senden", "Ich benutze eine abgewandelte Version des Rezepts.", level="extra", group="Kommunikation", note="abwandeln = to modify")
V("Viertel", "Nomen", "district, quarter", "In welchem Viertel der Stadt möchtest du leben?", "Kreuzberg ist ein lebendiges Viertel.", article="das", plural="die Viertel", group="Stadt", note="also: quarter (ein Viertel = 1/4)")
V("bedenken", "Verb", "to consider, to bear in mind", "Bedenke, dass manche Viertel einer Stadt teurer sein können als andere Viertel.", "Bedenke, dass die Wohnung weit weg ist.", group="Planen", forms="bedenkt – hat bedacht", note="Recycled from chapter 29")
V("innerhalb / außerhalb", "Präp. + Gen.", "inside / outside", "Wenn ihr innerhalb des Rings wohnt, ist es wahrscheinlich teurer als außerhalb des Rings.", "Außerhalb der Stadt sind die Mieten niedriger.", group="Stadt", note="+ Genitiv: innerhalb des Rings")
V("variieren", "Verb", "to vary", "Die Dokumente variieren von Ort zu Ort", "Die Preise variieren stark.", group="Vergleich", forms="variiert – hat variiert")
V("benötigen", "Verb", "to need, to require", "die du wahrscheinlich benötigen wirst", "Wir benötigen Ihre Unterschrift.", group="Formulare", forms="benötigt – hat benötigt", note="formal = brauchen")
V("Personalausweis", "Nomen", "identity card", "Dein Personalausweis.", "Bitte zeigen Sie Ihren Personalausweis.", article="der", plural="die Personalausweise", group="Formulare")
V("Fragebogen", "Nomen", "questionnaire", "Dies ist ein Fragebogen, den du ausfüllen kannst", "Bitte füllen Sie den Fragebogen aus.", article="der", plural="die Fragebögen", group="Formulare")
V("ausfüllen", "Verb, trennbar", "to fill in", "den du ausfüllen kannst", "Hast du das Formular schon ausgefüllt?", group="Formulare", forms="füllt aus – hat ausgefüllt")
V("Angabe", "Nomen", "detail, information (in a form)", "Zum Beispiel kannst du Angaben über deine Familie dort reinschreiben.", "Bitte überprüfen Sie Ihre Angaben.", article="die", plural="die Angaben", group="Formulare", note="angeben = to state")
V("Schulden", "Nomen (Pl.)", "debts", "dass du noch keine Schulden von früheren Wohnungen hast", "Er hat Schulden bei der Bank.", article="die", plural="(Plural)", group="Geld", note="schulden = to owe")
V("Bürgschaft", "Nomen", "guarantee, surety", "Eine Mietbürgschaft", "Meine Eltern übernehmen die Bürgschaft.", article="die", plural="die Bürgschaften", level="extra", group="Wohnen", note="der Bürge = guarantor")
V("übernehmen", "Verb", "to take over, to cover", "die für dich die Miete übernehmen würde", "Die Firma übernimmt die Kosten.", group="Geld", forms="übernimmt – hat übernommen", note="inseparable")
V("Einkommensnachweis", "Nomen", "proof of income", "Einen Arbeitsvertrag oder Einkommensnachweise.", "Für die Wohnung brauche ich drei Einkommensnachweise.", article="der", plural="die Einkommensnachweise", level="extra", group="Formulare")
V("Kleinanzeige", "Nomen", "classified ad", "bei eBay Kleinanzeigen", "Ich habe mein Sofa über eine Kleinanzeige verkauft.", article="die", plural="die Kleinanzeigen", group="Wohnen")
V("einladen", "Verb, trennbar", "to invite", "und sie dich zu einem WG-Casting einladen", "Sie hat mich zum Casting eingeladen.", group="Kommunikation", forms="lädt ein – hat eingeladen", note="Recycled from chapter 25")
V("Mitbewohner/in", "Nomen", "flatmate", "ob die Mitbewohner zu dir passen", "Meine Mitbewohnerin kocht sehr gut.", article="der/die", plural="die Mitbewohner/innen", group="Wohnen")
V("passen zu", "Verb + Präp.", "to suit, to match", "ob die Mitbewohner zu dir passen", "Die Wohnung passt gut zu uns.", group="Beziehungen", forms="passt – hat gepasst")
V("Besichtigung", "Nomen", "viewing", "öffentliche Besichtigungszeiten für eine Wohnung", "Zur Besichtigung kamen 50 Leute.", article="die", plural="die Besichtigungen", group="Wohnen", note="besichtigen")
V("woanders", "Adv.", "somewhere else", "Wenn du ganz woanders wohnst", "Lass uns woanders hingehen.", group="Ort")
V("Mietvertrag", "Nomen", "tenancy agreement, lease", "Unterschreibe keinen Mietvertrag", "Der Mietvertrag läuft zwei Jahre.", article="der", plural="die Mietverträge", group="Wohnen")
V("unterschreiben", "Verb", "to sign", "Unterschreibe keinen Mietvertrag, bevor du nicht das Zimmer persönlich angeschaut hast.", "Bitte unterschreiben Sie hier.", group="Formulare", forms="unterschreibt – hat unterschrieben", note="inseparable; die Unterschrift")
V("frustrierend", "Adj.", "frustrating", "wie frustrierend und wie schwierig manchmal der Weg bis zu einem WG-Zimmer", "Die Suche war sehr frustrierend.", group="Gefühle")
c.grammar_new("imperativ_du", "Der Imperativ für Tipps: Schreibe! Bedenke! Sende nie …!", "The du-imperative for tips and instructions",
 "Tips and instructions often use the du-imperative: verb stem (+ -e in written or formal style) at the beginning, no subject: Schreib(e) ein Profil! Bedenke, dass … Verbs with e → i change: geben → gib, sehen → sieh, nehmen → nimm. Separable verbs put the prefix at the end: Füll den Fragebogen aus! Negation: Sende niemals …! Unterschreibe keinen Vertrag!",
 {"head": ["Infinitiv", "du-Imperativ", "Beispiel"], "rows": [["schreiben", "schreib(e)!", "Schreibe ein Profil über dich."], ["bedenken", "bedenke!", "Bedenke, dass manche Viertel teurer sind."], ["senden", "sende!", "Sende niemals Geld an Fremde."], ["ausfüllen", "füll(e) … aus!", "Füll die Selbstauskunft aus."], ["geben", "gib!", "Gib nicht zu viel Geld aus."]]},
 ["Schreibe ein Profil über dich", "Bedenke, dass manche Viertel einer Stadt teurer sein können als andere Viertel.", "Unterschreibe keinen Mietvertrag"],
 ["Vergleiche die Preise!", "Nimm alle Dokumente mit!", "Füll den Fragebogen vollständig aus!"],
 "The du-imperative has no -st and no du: Schreib! (not *Schreibst!*). With the polite Sie: Schreiben Sie! – the verb stays the infinitive form + Sie.",
 [{"q": "___ ein Profil über dich! (schreiben)", "a": "Schreib"}, {"q": "___ nicht zu viel Geld aus! (geben)", "a": "Gib"}, {"q": "Füll den Fragebogen ___!", "a": "aus"}])
c.grammar_lib("wegen_genitiv", ["Wenn ihr innerhalb des Rings wohnt, ist es wahrscheinlich teurer als außerhalb des Rings."],
 new=["Innerhalb der Stadt ist es teuer.", "Außerhalb des Zentrums gibt es mehr Platz.", "Innerhalb einer Woche habe ich ein Zimmer gefunden."],
 note="innerhalb and außerhalb take the genitive like wegen: innerhalb des Rings, außerhalb der Stadt. innerhalb can also be used for time: innerhalb einer Woche (within a week).",
 title_en="Genitive prepositions: innerhalb / außerhalb des Rings")
c.grammar_lib("bitten_damit", ["Dies ist ein Fragebogen, den du ausfüllen kannst, damit dich der Vermieter besser einschätzen kann."],
 new=["Ich schicke ein Profil, damit die WG mich kennenlernt.", "Bring deine Schufa mit, damit der Vermieter sicher ist.", "Wir machen einen Skype-Termin, damit wir uns sehen können."],
 note="damit (so that) introduces a purpose clause when the subject changes: Du füllst den Bogen aus, damit der Vermieter dich einschätzen kann. If the subject is the same, use um … zu.",
 title_en="Review: damit – so that someone else can …")
t = c.t
c.write(
 title_de="Ein WG-Zimmer finden", title_en="Finding a room in Germany",
 hook="Finding a room in a German city can be frustrating. Isabelle explains the steps: budget, profile, neighbourhood, documents (Selbstauskunft, Schufa, Bürgschaft), the best websites, the famous 'WG-Casting' – and what you should never do.",
 study_time_min=140,
 outcomes=[{"de": "Ich kenne die Schritte bei der Zimmersuche.", "en": "I know the steps for finding a room."},
  {"de": "Ich kenne wichtige Dokumente für die Wohnungssuche.", "en": "I know key documents for flat hunting."},
  {"de": "Ich kann Tipps mit dem du-Imperativ geben.", "en": "I can give tips with the du-imperative."},
  {"de": "Ich kann innerhalb und außerhalb mit Genitiv benutzen.", "en": "I can use innerhalb / außerhalb + genitive."},
  {"de": "Ich kann ein kurzes Profil für eine WG schreiben.", "en": "I can write a short profile for a shared flat."}],
 toc={"kommunikation": ["sich bei einer WG vorstellen", "Tipps geben", "warnen"], "wortschatz": ["Wohnungssuche", "Dokumente und Formulare", "Geld"], "grammatik": ["Imperativ: Schreibe! Bedenke!", "innerhalb / außerhalb + Genitiv", "damit"], "aussprache": ["Abkürzungen: WG, S-Bahn, Schufa"], "landeskunde": "WG-Leben und WG-Casting", "film": "How to find a room in Germany?"},
 meet_episode={"intro": "A short Super Easy German service episode: Isabelle explains step by step how to find a room in a shared flat (WG) in Germany – from your budget to the documents and the WG-casting – and gives important warnings against fraud.",
  "speakers": ["Isabelle"], "format": "Explanation with on-screen lists; one speaker.",
  "before_watch": ["Have you ever lived in a shared flat?", "Which documents do you need to rent a flat?", "Where would you look for a room?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the video about?", "options": ["How to find a room in a shared flat", "How to buy a house", "How to move to another country"], "answer": 0},
   {"q": "Why can it be difficult?", "options": ["Especially in big cities it is hard to find a room.", "There are no shared flats.", "It is forbidden."], "answer": 0},
   {"q": "What does the video warn against?", "options": ["Sending money to unknown landlords", "Visiting flats", "Writing e-mails"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What is the 'Ring' in Berlin?", "options": ["An S-Bahn line around the centre", "A shopping street", "A motorway"], "answer": 0, "t": t("S-Bahn-Linie")},
   {"q": "What does a Schufa show?", "options": ["That you have no debts", "Your school grades", "Your health"], "answer": 0, "t": t("keine Schulden")},
   {"q": "What is a Mietbürgschaft?", "options": ["Another person who would pay your rent if needed", "A deposit", "A contract with the city"], "answer": 0, "t": t("Mietbürgschaft")},
   {"q": "What can you do if you live far away?", "options": ["Arrange a Skype appointment", "Send money in advance", "Sign the contract online"], "answer": 0, "t": t("Skype-Termin")},
   {"q": "When should you sign a contract?", "options": ["Only after seeing the room in person", "Immediately", "Before the casting"], "answer": 0, "t": t("persönlich angeschaut")}]}},
 vocab_map={"title": "Wohnungssuche", "groups": [
   {"label": "Wohnen", "items": ["die WG", "der Mitbewohner", "das Viertel", "die Besichtigung", "der Mietvertrag", "die Kleinanzeige", "die Suche"]},
   {"label": "Dokumente", "items": ["der Personalausweis", "der Fragebogen", "ausfüllen", "die Angabe", "die Bürgschaft", "der Einkommensnachweis", "unterschreiben", "benötigen"]},
   {"label": "Geld", "items": ["ausgeben", "die Schulden", "übernehmen"]},
   {"label": "Planen und Gefühle", "items": ["bedenken", "verpassen", "variieren", "innerhalb / außerhalb", "woanders", "passen zu", "einladen", "abgewandelt", "vor allen Dingen", "frustrierend"]}]},
 pronunciation={"focus": "Abkürzungen: WG, S-Bahn, Schufa", "explanation": "Some abbreviations are spelled letter by letter with stress on the last letter: WG [veː'ɡeː], S-Bahn ['ɛsbaːn], EC-Karte. Others are read as words: Schufa ['ʃuːfa], Kita, Azubi. Note the article: die WG (die Wohngemeinschaft), die S-Bahn, die Schufa.",
  "items": [{"de": "die WG", "note": "we-GE"}, {"de": "die S-Bahn", "note": "ES-bahn"}, {"de": "die Schufa", "note": "SCHU-fa"}, {"de": "das WG-Casting", "note": "we-GE-cas-ting"}],
  "task": "Sagen Sie: „Ich suche ein WG-Zimmer innerhalb des S-Bahn-Rings und habe meine Schufa dabei.“"},
 real_life=[{"title": "Beim WG-Casting", "context": "Eine Bewerberin stellt sich vor. / A candidate introduces herself.", "lines": [
   {"speaker": "Jonas", "text": "Erzähl doch mal ein bisschen über dich!"}, {"speaker": "Amira", "text": "Ich heiße Amira, bin 24 und mache einen Master in Informatik. In meiner Freizeit koche ich gern und spiele Volleyball."},
   {"speaker": "Lea", "text": "Wie stellst du dir das WG-Leben vor?"}, {"speaker": "Amira", "text": "Ich mag es, ab und zu zusammen zu essen, aber jeder braucht auch seine Ruhe."},
   {"speaker": "Jonas", "text": "Klingt gut! Hast du noch Fragen an uns?"}, {"speaker": "Amira", "text": "Ja: Wie hoch sind die Nebenkosten, und wie putzt ihr?"}]},
  {"title": "Vorsicht, Betrug!", "context": "Zwei Freunde lesen eine Anzeige. / Two friends read an ad.", "lines": [
   {"speaker": "Ben", "text": "Schau mal: ein Zimmer in Mitte für 300 Euro! Ich soll nur die Kaution vorher überweisen."}, {"speaker": "Sara", "text": "Auf keinen Fall! Sende niemals Geld, bevor du das Zimmer gesehen hast."},
   {"speaker": "Ben", "text": "Stimmt, das ist viel zu billig innerhalb des Rings."}, {"speaker": "Sara", "text": "Genau. Das ist bestimmt Betrug."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wohnungssuche", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die WG", "shared flat"], ["der Mitbewohner", "flatmate"], ["das Viertel", "district"], ["der Fragebogen", "questionnaire"], ["die Schulden", "debts"], ["unterschreiben", "to sign"], ["der Mietvertrag", "lease"], ["die Besichtigung", "viewing"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Die Schritte", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was soll man sich am Anfang fragen?", "options": ["Wie viel Geld kann ich ausgeben?", "Wie viele Zimmer brauche ich?", "Welche Möbel habe ich?"], "answer": 0, "explain": "„Wie viel Geld kannst du … ausgeben?“", "t": t("Wie viel Geld kannst du")},
   {"q": "Was ist eine Selbstauskunft?", "options": ["ein Fragebogen für den Vermieter", "ein Ausweis", "ein Mietvertrag"], "answer": 0, "explain": "„Dies ist ein Fragebogen …“", "t": t("Selbstauskunft")},
   {"q": "Wo kann man nach Zimmern suchen?", "options": ["in Facebook-Gruppen und auf Webseiten wie WG-Gesucht", "nur in der Zeitung", "beim Bürgeramt"], "answer": 0, "explain": "Facebook-Gruppen, eBay Kleinanzeigen, WG-Gesucht …", "t": t("Facebook-Gruppen")},
   {"q": "Was macht man beim WG-Casting?", "options": ["Man sieht, ob die Mitbewohner zu einem passen.", "Man singt.", "Man unterschreibt den Vertrag."], "answer": 0, "explain": "„… ob die Mitbewohner zu dir passen …“", "t": t("ob die Mitbewohner zu dir passen")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Außerhalb des Berliner Rings ist es meistens teurer.", "answer": False, "explain": "Innerhalb ist es teurer.", "t": t("innerhalb des Rings wohnt")},
   {"q": "Die Dokumente sind überall gleich.", "answer": False, "explain": "„Die Dokumente variieren von Ort zu Ort …“", "t": t("variieren von Ort zu Ort")},
   {"q": "Man kann das Profil an verschiedene WGs senden.", "answer": True, "explain": "„… an verschiedene WGs senden.“", "t": t("an verschiedene WGs senden")},
   {"q": "Die Zimmersuche kann frustrierend sein.", "answer": True, "explain": "„… wie frustrierend und wie schwierig …“", "t": t("wie frustrierend")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Imperativ", "instruction_de": "Ergänzen Sie den du-Imperativ.", "instruction_en": "Fill in the du-imperative.", "items": [
   {"q": "___ ein Profil über dich! (schreiben)", "answers": ["Schreib", "Schreibe"], "explain": "schreiben → schreib(e)!"},
   {"q": "___, dass manche Viertel teurer sind! (bedenken)", "answers": ["Bedenke", "Bedenk"], "explain": "bedenken → bedenke!"},
   {"q": "___ nie Geld an Fremde! (senden)", "answers": ["Sende", "Send"], "explain": "senden → sende!"},
   {"q": "___ alle Dokumente mit! (nehmen)", "answers": ["Nimm"], "explain": "nehmen → nimm! (e → i)"}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "innerhalb / außerhalb", "instruction_de": "Ergänzen Sie den Artikel im Genitiv.", "instruction_en": "Fill in the genitive article.", "items": [
   {"q": "innerhalb ___ Rings (der Ring)", "answers": ["des"], "explain": "maskulin → des."},
   {"q": "außerhalb ___ Stadt (die Stadt)", "answers": ["der"], "explain": "feminin → der."},
   {"q": "innerhalb ___ Woche (eine Woche)", "answers": ["einer"], "explain": "feminin, unbestimmt → einer."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "damit", "instruction_de": "Ergänzen Sie damit oder um.", "instruction_en": "Fill in damit or um.", "items": [
   {"q": "Füll den Bogen aus, ___ der Vermieter dich einschätzen kann.", "answers": ["damit"], "explain": "anderes Subjekt → damit."},
   {"q": "Ich schreibe ein Profil, ___ ein Zimmer zu finden.", "answers": ["um"], "explain": "gleiches Subjekt → um … zu."},
   {"q": "Wir machen einen Skype-Termin, ___ wir uns kennenlernen.", "answers": ["damit"], "explain": "Nebensatz mit Subjekt → damit."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["ein Profil", "Schreibe", "über dich!"], "answer": "Schreibe ein Profil über dich!", "alt": []},
   {"words": ["keinen Mietvertrag!", "Unterschreibe", "zu früh"], "answer": "Unterschreibe keinen Mietvertrag zu früh!", "alt": []},
   {"words": ["teurer.", "Innerhalb des Rings", "ist es"], "answer": "Innerhalb des Rings ist es teurer.", "alt": []},
   {"words": ["aus.", "Ich fülle", "den Fragebogen"], "answer": "Ich fülle den Fragebogen aus.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was ist das?", "instruction_de": "Wählen Sie die richtige Erklärung.", "instruction_en": "Choose the right explanation.", "items": [
   {"q": "die Schufa", "options": ["eine Auskunft, dass man keine Schulden hat", "eine Versicherung", "ein Ausweis"], "answer": 0, "explain": "Schufa = Kreditauskunft.", "t": t("Eine Schufa zeigt")},
   {"q": "das WG-Casting", "options": ["ein Treffen zum Kennenlernen mit der WG", "ein Film", "ein Vertrag"], "answer": 0, "explain": "WG-Casting = Kennenlerntermin.", "t": t("WG-Casting")},
   {"q": "der Einkommensnachweis", "options": ["ein Beweis, wie viel man verdient", "ein Mietvertrag", "eine Rechnung"], "answer": 0, "explain": "= Gehaltsnachweis.", "t": t("Einkommensnachweise")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein WG-Profil", "instruction_de": "Schreiben Sie ein Profil (80–100 Wörter) für eine WG: Wer sind Sie? Was machen Sie? Hobbys? Was suchen Sie? Benutzen Sie damit und einen Satz mit innerhalb/außerhalb.", "instruction_en": "Write a profile for a shared flat.",
   "items": [{"q": "Name – Alter – Beruf/Studium – Hobbys – Wünsche"}],
   "model": "Hallo liebe WG! Ich heiße Daniel, bin 26 Jahre alt und komme ursprünglich aus Kairo. Seit Oktober arbeite ich als Ingenieur in Berlin und suche ab März ein Zimmer, am liebsten innerhalb des Rings. In meiner Freizeit spiele ich Fußball, koche gern ägyptisch und lerne fleißig Deutsch. Ich bin ordentlich, ruhig, aber auch gesellig – ein gemeinsamer Kochabend pro Woche wäre toll. Meine Schufa und Einkommensnachweise kann ich gern schicken. Ich würde mich freuen, euch bei einem WG-Casting kennenzulernen, damit wir sehen, ob wir zusammenpassen. Viele Grüße, Daniel"}],
 speaking_mission={"goal": "Rollenspiel: WG-Casting. / Role play: WG casting.",
  "prep": ["Zwei bis drei Personen sind die WG, eine Person ist Bewerber/in.", "Die WG stellt Fragen (Beruf, Hobbys, Putzen, Gäste).", "Die Person stellt auch Fragen (Miete, Nebenkosten, Viertel)."],
  "starters": ["Erzähl doch mal ein bisschen über dich!", "Wie stellst du dir das WG-Leben vor?", "Wie hoch ist die Miete?", "Liegt die Wohnung innerhalb des Rings?", "Ich würde gut zu euch passen, weil …"],
  "checklist": ["I introduced myself.", "I asked two questions about the flat.", "I used a genitive preposition.", "I explained why I fit."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Was ist eine WG?", "a": "eine Wohngemeinschaft"}, {"q": "Imperativ (du) von „nehmen“?", "a": "nimm!"}, {"q": "innerhalb ___ Rings", "a": "des"},
   {"q": "Was zeigt eine Schufa?", "a": "dass man keine Schulden hat"}, {"q": "Was sollte man nie tun?", "a": "Geld an unbekannte Vermieter senden / ungesehen unterschreiben"}, {"q": "damit oder um: …, ___ der Vermieter dich einschätzen kann", "a": "damit"}, {"q": "Was ist ein Fragebogen?", "a": "ein Formular mit Fragen"}],
  "can_do": ["I know the steps and documents for finding a room.", "I can give tips with the du-imperative.", "I can use innerhalb/außerhalb + genitive.", "I can introduce myself at a WG casting."]},
 sprachmemo={"prompts": ["Stellen Sie sich einer WG vor.", "Welche Dokumente braucht man für eine Wohnung in Ihrem Land?", "Geben Sie einer Freundin drei Tipps für die Zimmersuche.", "Würden Sie gern in einer WG wohnen? Warum (nicht)?"]},
 culture_note={"title": "WG-Leben und WG-Casting", "text": "The 'Wohngemeinschaft' (WG) is a German institution: millions of students and young professionals share a flat, each with their own room and a shared kitchen and bathroom. Because rooms in cities like Berlin, Munich or Hamburg are scarce, the existing flatmates choose new ones at a 'WG-Casting' – an informal interview, often with dozens of candidates. Landlords usually ask for a 'Schufa-Auskunft' (credit report), a 'Selbstauskunft' and proof of income; students often need a parent as guarantor (Bürge). Watch out for scams: fake ads with very cheap rooms that ask for a deposit before you have seen the flat are a common fraud."})
