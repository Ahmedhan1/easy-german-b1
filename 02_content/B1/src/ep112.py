"""ep112 – Things to do around Berlin: Spreewald | Super Easy German (102)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(112, "DPAwIfF0lp0", "Things to do around Berlin: Spreewald | Super Easy German (102)", 364, ads=[(325, 338, "App plug")])
H, J, E = "Cari", "Janusch", "Caris Eltern"
c.U = [
 (H, "Hallo! Wir machen heute einen Familienausflug. Wo sind wir? Ich glaube, wir sind in Lübbenau im Spreewald.", unc("ASR: 'papiere sind wir'")),
 (H, "Wenn ihr mal nach Berlin kommt und ihr möchtet gern etwas Natur sehen außerhalb der Stadt, dann könntet ihr zum Beispiel einen Ausflug in den Spreewald machen. Das ist ein bekanntes Naturschutzgebiet, und wir sehen uns jetzt heute hier um. Los geht's!"),
 (H, "Wir sind heute in Lübbenau. Das ist eine Stadt im Spreewald, und wir sind hierhergefahren mit dem Zug. Die Fahrt hat eine Stunde gedauert, von Berlin aus."),
 (H, "Der Spreewald ist bekannt für seine Spreewaldgurken. Deshalb gibt es im Spreewald nicht nur Gurken zum Essen, sondern auch Gurkenaufkleber, Gurkenmagnete, Gurkentassen und Stromkästen mit Gurken.", unc("ASR: 'guten aufkleber'")),
 (J, "So, Leute, ich habe gedacht, wir fangen mal unser Abenteuer im Spreewald mit einem Gurkenschnaps an.", unc("Partly unclear")),
 (J, "Ist ja jetzt noch eine Gurke dabei. Sehr perfekt.", unc("Partly unclear")),
 (H, "Eine besonders beliebte Aktivität hier im Spreewald sind Bootstouren. Man kann selber Boote mieten oder sich fahren lassen, denn es gibt hier ganz viele Wasserstraßen, und man nennt die, wie ich gerade gelernt habe, Fließe. Das heißt, das sind natürliche Flüsse und Flussverzweigungen, und darauf kann man fahren wie auf einer Wasserstraße."),
 (H, "Der Fährmann erzählt uns gerade, dass es hier eine Insel gibt zwischen den Fließen, und da drauf stehen Grundstücke. Also da sind Häuser, die nur per Wasser zu erreichen sind, und es gibt sogar einen Postkahn, der jeden Tag Post und Pakete ausliefert, per Wasser.", unc("ASR: 'post kann der'")),
 (H, "Wir haben Easy-German-Fans aus Indonesien getroffen, mitten im Wald!", unc("ASR: 'easyjet fans'")),
 (H, "Das ist die Gurke, und das ist Salz. Willst du es auch probieren?", unc("Partly unclear")), (J, "Ja … Das ist ein bisschen scharf, ja, ziemlich.", unc("Partly unclear")),
 (H, "Während mein Mund noch von den Chilis brennt, geht Janusch zur Fischräucherei. Er will sich ein Brötchen kaufen.", unc("ASR: 'chilligen'")),
 (H, "Janusch hat sich nicht nur ein Fischbrötchen gekauft, sondern einen ganzen Fisch, und er macht sich jetzt mit seinem Brötchen und dem Fisch so selber ein Fischbrötchen.", unc("Partly unclear")),
 (H, "Mama und Papa, ihr wart vor 18 Jahren schon mal hier im Spreewald. Wie hat sich der Spreewald seitdem verändert?"),
 (E, "Der Spreewald ist wesentlich touristischer geworden als vor 18 Jahren. Damals lag noch Schnee, es war auch ein Karsamstag. Aber die Bootstour war genauso beschaulich wie heute. Ja, der Ort hat sich völlig verändert. Die Häuser sind alle erneuert worden. Der Ort ist modernisiert worden. Das war völlig anders.", unc("Partly unclear")),
 (H, "Ja, das war unsere Episode aus dem Spreewald. Wenn ihr mal in Berlin seid und für einen Tag dem Stadtlärm entkommen möchtet, dann empfehlen wir euch, einen Ausflug hierhin zu machen."),
 (H, "Tschüss und bis zur nächsten Woche!"),
]
for a in [(0, "(whole video)", "(edited)", "Travel video with Cari, Janusch and Cari's parents; long passages are music only. Captions partly garbled; unclear passages reconstructed only where the meaning is clear, otherwise omitted.", "medium"),
          (0, "papiere sind wir", "Wo sind wir?", "ASR", "low"), (74, "guten aufkleber", "Gurkenaufkleber", "ASR", "medium"), (79, "gurken schnaps an er wird probieren doch jetzt ist doch was", "Gurkenschnaps an. (rest omitted)", "Unclear", "low"),
          (174, "post kann der", "Postkahn, der", "ASR", "medium"), (216, "easyjet fans", "Easy-German-Fans", "ASR", "high"),
          (236, "welche ist die liga kommt das ist die gurke und das ist salz bild wenn es auch probieren ja von dir sind klein ist in hessen ist gar nicht da hat auch ein bisschen", "Das ist die Gurke, und das ist Salz. Willst du es auch probieren? … ein bisschen scharf", "Very garbled; low confidence", "low"),
          (253, "chilligen", "Chilis", "ASR", "medium"), (253, "janisch", "Janusch", "ASR (name)", "high"), (258, "online ja nur spanisch", "(omitted)", "Unclear", "low"),
          (273, "wir mal mama und papa", "Mama und Papa", "ASR", "medium"), (290, "hier wollen nach schnee es war auch ein karsamstags", "Damals lag noch Schnee, es war auch ein Karsamstag.", "ASR", "low"),
          (307, "nach zehn jahren sei das war völlig anders jahres", "Das war völlig anders.", "Unclear", "low"), (322, "mit dem quatsch den janisch so macht", "(ads)", "App plug", "high")]:
    c.log(*a)
V = c.vocab
V("Familienausflug", "Nomen", "family outing", "Wir machen heute einen Familienausflug.", "Am Sonntag machen wir einen Familienausflug an den See.", article="der", plural="die Familienausflüge", group="Freizeit", note="der Ausflug")
V("außerhalb", "Präp. + Gen.", "outside of", "etwas Natur sehen außerhalb der Stadt", "Wir wohnen außerhalb der Stadt.", group="Orte", note="Gegenteil: innerhalb")
V("Naturschutzgebiet", "Nomen", "nature reserve", "Das ist ein bekanntes Naturschutzgebiet", "Im Naturschutzgebiet darf man keine Blumen pflücken.", article="das", plural="die Naturschutzgebiete", group="Natur")
V("sich umsehen", "Verb, trennbar", "to look around", "und wir sehen uns jetzt heute hier um", "Ich sehe mich nur ein bisschen um.", group="Reisen", forms="sieht sich um – hat sich umgesehen")
V("die Fahrt dauert", "Ausdruck", "the journey takes", "Die Fahrt hat eine Stunde gedauert, von Berlin aus.", "Die Fahrt nach Hamburg dauert zwei Stunden.", level="expression", group="Reisen")
V("bekannt für", "Adj. + Akk.", "known for", "Der Spreewald ist bekannt für seine Spreewaldgurken.", "München ist bekannt für das Oktoberfest.", group="Orte")
V("Gurke", "Nomen", "cucumber; gherkin", "Deshalb gibt es im Spreewald nicht nur Gurken zum Essen", "Ich esse gern saure Gurken.", article="die", plural="die Gurken", group="Essen", note="saure Gurke = pickled gherkin")
V("Aufkleber", "Nomen", "sticker", "sondern auch Gurkenaufkleber, Gurkenmagnete, Gurkentassen", "Auf meinem Laptop sind viele Aufkleber.", article="der", plural="die Aufkleber", group="Souvenirs")
V("Abenteuer", "Nomen", "adventure", "wir fangen mal unser Abenteuer im Spreewald mit einem Gurkenschnaps an", "Die Reise war ein echtes Abenteuer.", article="das", plural="die Abenteuer", group="Reisen")
V("beliebt", "Adj.", "popular", "Eine besonders beliebte Aktivität hier im Spreewald sind Bootstouren.", "Das Café ist bei Studenten sehr beliebt.", group="Bewertung")
V("Bootstour", "Nomen", "boat trip", "Eine besonders beliebte Aktivität hier im Spreewald sind Bootstouren.", "Wir machen eine Bootstour auf der Spree.", article="die", plural="die Bootstouren", group="Freizeit")
V("mieten", "Verb", "to rent, to hire", "Man kann selber Boote mieten", "Wir mieten ein Fahrrad für den Tag.", group="Freizeit", forms="mietet – hat gemietet")
V("sich fahren lassen", "Ausdruck", "to be driven, to be taken", "oder sich fahren lassen", "Nach der Party lasse ich mich mit dem Taxi fahren.", level="expression", group="Verkehr")
V("Wasserstraße", "Nomen", "waterway", "denn es gibt hier ganz viele Wasserstraßen", "Der Kanal ist eine wichtige Wasserstraße.", article="die", plural="die Wasserstraßen", group="Natur")
V("Fließ", "Nomen", "stream, small river (Spreewald)", "und man nennt die, wie ich gerade gelernt habe, Fließe", "Das Boot fährt durch ein schmales Fließ.", article="das", plural="die Fließe", level="extra", group="Natur")
V("Grundstück", "Nomen", "plot of land, property", "und da drauf stehen Grundstücke", "Sie haben ein Grundstück am See gekauft.", article="das", plural="die Grundstücke", group="Wohnen")
V("erreichen", "Verb", "to reach", "Häuser, die nur per Wasser zu erreichen sind", "Wir haben den Zug gerade noch erreicht.", group="Verkehr", forms="erreicht – hat erreicht")
V("ausliefern", "Verb, trennbar", "to deliver", "der jeden Tag Post und Pakete ausliefert, per Wasser", "Das Paket wird morgen ausgeliefert.", group="Post", forms="liefert aus – hat ausgeliefert")
V("brennen", "Verb", "to burn", "Während mein Mund noch von den Chilis brennt", "Die Augen brennen vom Rauch.", group="Körper", forms="brennt – brannte – hat gebrannt")
V("Fischräucherei", "Nomen", "fish smokehouse", "geht Janusch zur Fischräucherei", "In der Fischräucherei gibt es frischen Räucherfisch.", article="die", plural="die Fischräuchereien", level="extra", group="Essen")
V("Fischbrötchen", "Nomen", "fish roll/sandwich", "Janusch hat sich nicht nur ein Fischbrötchen gekauft", "An der Nordsee esse ich immer ein Fischbrötchen.", article="das", plural="die Fischbrötchen", group="Essen")
V("touristisch", "Adj.", "touristy", "Der Spreewald ist wesentlich touristischer geworden", "Die Altstadt ist sehr touristisch.", group="Reisen", note="der Tourist, der Tourismus")
V("beschaulich", "Adj.", "tranquil, peaceful", "Aber die Bootstour war genauso beschaulich wie heute.", "Das Dorf ist klein und beschaulich.", level="extra", group="Bewertung")
V("erneuern", "Verb", "to renew, to renovate", "Die Häuser sind alle erneuert worden.", "Die Straße wird erneuert.", group="Wohnen", forms="erneuert – hat erneuert")
V("entkommen", "Verb + Dat.", "to escape", "und für einen Tag dem Stadtlärm entkommen möchtet", "Am Wochenende entkommen wir dem Alltag.", group="Freizeit", forms="entkommt – ist entkommen", note="der Stadtlärm = city noise")
c.grammar_lib("konj2_modal", ["dann könntet ihr zum Beispiel einen Ausflug in den Spreewald machen"],
 new=["Ihr könntet eine Bootstour machen.", "Du könntest mit dem Zug fahren.", "Wir könnten im Spreewald übernachten."],
 note="könnte(st/n/t) + infinitive makes a polite suggestion: Ihr könntet …", title_en="Suggestions with könntet")
c.grammar_lib("passiv_modal", ["Häuser, die nur per Wasser zu erreichen sind", "Die Häuser sind alle erneuert worden.", "Der Ort ist modernisiert worden."],
 new=["Das Dorf ist nur mit dem Boot zu erreichen.", "Die Kirche ist renoviert worden.", "Der Bahnhof ist modernisiert worden."],
 note="sein + zu + infinitive = can/must be done (nur per Wasser zu erreichen = can only be reached by water). Perfect passive: ist + Partizip II + worden.",
 title_en="sein … zu + infinitive; Perfekt passive: ist … worden")
c.grammar_lib("lassen_veranlassen", ["Man kann selber Boote mieten oder sich fahren lassen"],
 new=["Ich lasse mich zum Bahnhof fahren.", "Sie lässt ihre Haare schneiden.", "Wir lassen uns die Stadt zeigen."],
 note="sich + lassen + infinitive: someone else does it for you.", title_en="sich fahren lassen: having something done")
t = c.t
c.write(
 title_de="Ausflug in den Spreewald", title_en="A day trip to the Spreewald",
 hook="One hour by train from Berlin there is a forest full of rivers – and pickled gherkins everywhere: on stickers, mugs and electricity boxes. Cari, Janusch and Cari's parents take a boat trip through the Spreewald, meet fans from Indonesia and find out how the post is delivered by boat.",
 study_time_min=90,
 outcomes=[{"de": "Ich kann einen Ausflug beschreiben.", "en": "I can describe a day trip."},
  {"de": "Ich kann Ausflugstipps geben.", "en": "I can give suggestions for trips."},
  {"de": "Ich verstehe sein … zu + Infinitiv.", "en": "I understand sein … zu + infinitive."},
  {"de": "Ich verwende sich … lassen.", "en": "I use sich … lassen."}],
 toc={"kommunikation": ["einen Ausflug vorschlagen", "Veränderungen beschreiben"], "wortschatz": ["Natur und Wasser", "Reisen und Freizeit", "Essen und Souvenirs"], "grammatik": ["könntet: Vorschläge", "zu erreichen sein, ist erneuert worden", "sich fahren lassen"], "aussprache": ["ie und ei: Fließ, Spreewald"], "landeskunde": "Der Spreewald und die Sorben", "film": "Things to do around Berlin: Spreewald"},
 meet_episode={"intro": "Cari, Janusch and Cari's parents take the train to Lübbenau in the Spreewald, a nature reserve one hour from Berlin.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Janusch", "role": "co-host"}, {"name": "Cari's parents", "role": "guests"}], "format": "Travel video.",
  "before_watch": ["Do you like day trips into nature?", "Have you ever been on a boat tour?", "What souvenirs do you buy?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where do they go?", "options": ["To the Spreewald", "To the Baltic Sea", "To the Alps"], "answer": 0},
   {"q": "What is the Spreewald famous for?", "options": ["Gherkins", "Beer", "Mountains"], "answer": 0},
   {"q": "What activity is especially popular?", "options": ["Boat trips", "Skiing", "Climbing"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "How long was the train journey?", "options": ["One hour", "Three hours", "Twenty minutes"], "answer": 0, "t": t("eine Stunde gedauert")},
   {"q": "What are 'Fließe'?", "options": ["Natural rivers and branches", "Small boats", "Gherkin shops"], "answer": 0, "t": t("Fließe")},
   {"q": "How does the post reach the houses on the island?", "options": ["By boat", "By bike", "By drone"], "answer": 0, "t": t("per Wasser")},
   {"q": "What did Janusch buy at the smokehouse?", "options": ["A whole fish", "Only a roll", "A gherkin"], "answer": 0, "t": t("einen ganzen Fisch")},
   {"q": "How has the Spreewald changed in 18 years?", "options": ["It has become more touristy", "It is emptier", "Nothing changed"], "answer": 0, "t": t("touristischer")}]}},
 vocab_map={"title": "Ausflug in den Spreewald", "groups": [
   {"label": "Natur und Wasser", "items": ["das Naturschutzgebiet", "die Wasserstraße", "das Fließ", "die Bootstour", "das Grundstück"]},
   {"label": "Reisen und Freizeit", "items": ["der Familienausflug", "außerhalb", "sich umsehen", "die Fahrt dauert", "das Abenteuer", "beliebt", "mieten", "sich fahren lassen", "erreichen", "touristisch", "beschaulich", "entkommen"]},
   {"label": "Essen und Souvenirs", "items": ["die Gurke", "der Aufkleber", "die Fischräucherei", "das Fischbrötchen", "brennen"]},
   {"label": "Sonstiges", "items": ["bekannt für", "ausliefern", "erneuern"]}]},
 pronunciation={"focus": "ie und ei: Fließ, Spreewald", "explanation": "ie is a long i [iː]: Fließ, liefern, wie. ei is pronounced like English 'eye' [aɪ]: Spreewald has ee [eː], but Fischräucherei, beliebt (ie!), Reise. Tip: say the second letter – ie sounds like i, ei sounds like 'eye'.",
  "items": [{"de": "das Fließ", "note": "[iː]"}, {"de": "die Fischräucherei", "note": "[aɪ] at the end"}, {"de": "beliebt", "note": "be-LIEBT [iː]"}, {"de": "der Spreewald", "note": "ee [eː]"}],
  "task": "Sagen Sie laut: „Die Bootstour durch die Fließe ist bei allen sehr beliebt.“"},
 real_life=[{"title": "Einen Ausflug planen", "context": "Zwei Freunde in Berlin. / Two friends in Berlin.", "lines": [
   {"speaker": "Nora", "text": "Ich will am Samstag mal raus aus der Stadt. Hast du eine Idee?"}, {"speaker": "Ben", "text": "Ihr könntet in den Spreewald fahren. Die Fahrt dauert nur eine Stunde."},
   {"speaker": "Nora", "text": "Was kann man da machen?"}, {"speaker": "Ben", "text": "Eine Bootstour! Man kann ein Boot mieten oder sich fahren lassen."},
   {"speaker": "Nora", "text": "Klingt beschaulich. Und das Essen?"}, {"speaker": "Ben", "text": "Probier unbedingt die Spreewaldgurken!"}]},
  {"title": "Am Bootsverleih", "context": "Ein Boot mieten. / Hiring a boat.", "lines": [
   {"speaker": "Sie", "text": "Guten Tag, kann man hier ein Kanu mieten?"}, {"speaker": "Mitarbeiter", "text": "Ja, für zwei Stunden oder den ganzen Tag?"},
   {"speaker": "Sie", "text": "Zwei Stunden, bitte. Ist der Weg leicht zu finden?"}, {"speaker": "Mitarbeiter", "text": "Ja, hier ist eine Karte. Die Fließe sind gut ausgeschildert."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["das Naturschutzgebiet", "geschützte Natur"], ["das Fließ", "kleiner Fluss im Spreewald"], ["mieten", "gegen Geld leihen"], ["beschaulich", "ruhig und friedlich"], ["entkommen", "weggehen, fliehen"], ["ausliefern", "zum Empfänger bringen"], ["die Fischräucherei", "dort wird Fisch geräuchert"], ["außerhalb", "nicht in der Stadt"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Der Ausflug", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie sind sie in den Spreewald gefahren?", "options": ["mit dem Zug", "mit dem Auto", "mit dem Fahrrad"], "answer": 0, "explain": "„… mit dem Zug.“", "t": t("mit dem Zug")},
   {"q": "Womit beginnt Janusch das Abenteuer?", "options": ["mit einem Gurkenschnaps", "mit einem Kaffee", "mit einer Bootstour"], "answer": 0, "explain": "„… mit einem Gurkenschnaps an.“", "t": t("Gurkenschnaps")},
   {"q": "Wen haben sie im Wald getroffen?", "options": ["Fans aus Indonesien", "Freunde aus Berlin", "einen Förster"], "answer": 0, "explain": "„… Easy-German-Fans aus Indonesien …“", "t": t("Indonesien")},
   {"q": "Wann waren Caris Eltern zuletzt im Spreewald?", "options": ["vor 18 Jahren", "letztes Jahr", "nie"], "answer": 0, "explain": "„… vor 18 Jahren …“", "t": t("vor 18 Jahren")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Im Spreewald gibt es Stromkästen mit Gurken.", "answer": True, "explain": "„… Stromkästen mit Gurken.“", "t": t("Stromkästen")},
   {"q": "Man kann im Spreewald nur mit einem Fährmann fahren.", "answer": False, "explain": "„Man kann selber Boote mieten …“", "t": t("Boote mieten")},
   {"q": "Manche Häuser sind nur per Wasser zu erreichen.", "answer": True, "explain": "„… nur per Wasser zu erreichen …“", "t": t("zu erreichen")},
   {"q": "Die Bootstour war früher viel hektischer.", "answer": False, "explain": "„… genauso beschaulich wie heute.“", "t": t("beschaulich")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Vorschläge mit könnte", "instruction_de": "Ergänzen Sie die richtige Form von könnte.", "instruction_en": "könnte forms.", "items": [
   {"q": "Ihr ___ einen Ausflug in den Spreewald machen.", "answers": ["könntet"], "explain": "ihr könntet."},
   {"q": "Du ___ ein Boot mieten.", "answers": ["könntest"], "explain": "du könntest."},
   {"q": "Wir ___ dort übernachten.", "answers": ["könnten"], "explain": "wir könnten."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "sein … zu / ist … worden", "instruction_de": "Ergänzen Sie.", "instruction_en": "Fill in.", "items": [
   {"q": "Die Häuser sind nur per Wasser ___ erreichen.", "answers": ["zu"], "explain": "sein + zu + Infinitiv."},
   {"q": "Die Häuser sind alle erneuert ___.", "answers": ["worden"], "explain": "Perfekt Passiv: worden."},
   {"q": "Der Ort ___ modernisiert worden.", "answers": ["ist"], "explain": "ist … worden."},
   {"q": "Die Insel ist nur mit dem Boot zu ___. (erreichen)", "answers": ["erreichen"], "explain": "zu + Infinitiv."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "sich … lassen", "instruction_de": "Ergänzen Sie lassen in der richtigen Form.", "instruction_en": "lassen.", "items": [
   {"q": "Man kann sich im Boot fahren ___.", "answers": ["lassen"], "explain": "Infinitiv nach kann."},
   {"q": "Ich ___ mich zum Bahnhof fahren.", "answers": ["lasse"], "explain": "ich lasse."},
   {"q": "Sie ___ sich die Stadt zeigen.", "answers": ["lässt"], "explain": "sie lässt."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["für seine Gurken.", "Der Spreewald", "bekannt", "ist"], "answer": "Der Spreewald ist bekannt für seine Gurken.", "alt": []},
   {"words": ["eine Stunde", "Die Fahrt", "gedauert.", "hat"], "answer": "Die Fahrt hat eine Stunde gedauert.", "alt": []},
   {"words": ["ein Boot", "Man kann", "mieten.", "selber"], "answer": "Man kann selber ein Boot mieten.", "alt": []},
   {"words": ["worden.", "Die Häuser", "sind", "erneuert"], "answer": "Die Häuser sind erneuert worden.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„dem Stadtlärm entkommen“", "options": ["Ruhe außerhalb der lauten Stadt finden", "in die Stadt fahren", "Musik hören"], "answer": 0, "explain": "Lärm = laute Geräusche.", "t": t("Stadtlärm")},
   {"q": "„Der Ort ist touristischer geworden.“", "options": ["Es kommen mehr Touristen.", "Es kommen weniger Touristen.", "Der Ort ist kleiner."], "answer": 0, "explain": "touristisch = für Touristen.", "t": t("touristischer")},
   {"q": "„Wir sehen uns hier um.“", "options": ["Wir schauen uns den Ort an.", "Wir treffen uns wieder.", "Wir drehen uns um."], "answer": 0, "explain": "sich umsehen = sich umschauen.", "t": t("sehen uns jetzt heute hier um")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ausflugstipp", "instruction_de": "Empfehlen Sie einem Freund in einer kurzen Nachricht (60–80 Wörter) einen Ausflug in der Nähe Ihrer Stadt: Wie kommt man hin? Wie lange dauert die Fahrt? Was kann man dort machen und essen?", "instruction_en": "Recommend a day trip.",
   "items": [{"q": "Nachricht mit Ausflugstipp"}],
   "model": "Hallo Tom, wenn du am Wochenende dem Stadtlärm entkommen möchtest, könntest du nach Potsdam fahren. Mit der S-Bahn dauert die Fahrt von Berlin nur etwa 40 Minuten. Dort kannst du dir den Park Sanssouci ansehen, der für seine Schlösser bekannt ist. Man kann auch eine Bootstour auf der Havel machen oder sich mit einer Kutsche fahren lassen. Danach solltest du unbedingt ein Stück Kuchen im Holländischen Viertel essen. Viel Spaß! Lena"}],
 speaking_mission={"goal": "Ausflugsberatung: Ihre Partnerin oder Ihr Partner besucht Ihre Stadt. Schlagen Sie zwei Ausflüge vor und vergleichen Sie. / Suggest two day trips.",
  "prep": ["zwei Ziele", "Anreise und Dauer", "Aktivitäten", "Essen"],
  "starters": ["Du könntest …", "Die Fahrt dauert …", "… ist bekannt für …", "Man kann sich … lassen.", "… ist nur mit … zu erreichen."],
  "checklist": ["I used könntest/könntet.", "I said how long the journey takes.", "I used bekannt für.", "I used sein … zu or sich … lassen."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Wofür ist der Spreewald bekannt?", "a": "für seine Gurken"}, {"q": "Was ist ein Fließ?", "a": "ein kleiner natürlicher Fluss im Spreewald"}, {"q": "„nur per Wasser zu erreichen“ bedeutet …?", "a": "Man kann nur mit dem Boot hinkommen."},
   {"q": "Perfekt Passiv: Die Häuser ___ erneuert ___.", "a": "sind … worden"}, {"q": "Vorschlag: Ihr ___ eine Bootstour machen.", "a": "könntet"}, {"q": "Wie lange dauert die Fahrt von Berlin?", "a": "eine Stunde"}],
  "can_do": ["I can describe a day trip.", "I can make suggestions.", "I can understand sein … zu.", "I can use sich … lassen."]},
 sprachmemo={"prompts": ["Welchen Ausflug können Sie in Ihrer Region empfehlen?", "Machen Sie gern Bootstouren?", "Welche Souvenirs kaufen Sie auf Reisen?", "Wie hat sich ein Ort, den Sie kennen, verändert?"]},
 culture_note={"title": "Der Spreewald und die Sorben", "text": "The Spreewald, about 100 km south-east of Berlin, is a UNESCO biosphere reserve with more than 1,000 km of waterways (Fließe). For centuries many villages could only be reached by boat; traditional flat-bottomed boats (Kähne) are still punted with a pole, and in some places the post is still delivered by boat. The region is famous for Spreewaldgurken, gherkins pickled with dill and spices, which have protected geographical status in the EU. The Spreewald is also home to the Sorbs (Wends), a Slavic minority whose language you can see on bilingual signs: Lübbenau is Lubnjow in Lower Sorbian."})
