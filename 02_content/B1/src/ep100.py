"""ep100 – Giving Presents in Germany | Easy German 228"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(100, "cVs7kCBxanY", "Giving Presents in Germany | Easy German 228", 538, ads=[(502, 538, "Online exercises (Patreon) and subscribe plug")])
H, P = "Cari", lambda n: f"Person {n}"
c.U = [
 (H, "Es ist ein trister Mittwoch in Deutschland. Es gibt keinen Menschen auf der Straße, das Wetter ist mies. Wir gehen heute trotzdem raus, denn wir brauchen eine neue Episode für euch. Unser Thema heute sind Geschenke in Deutschland. Los geht's!"),
 (H, "Zu welchen Anlässen gibt man Geschenke in Deutschland?"), (P(1), "Auf jeden Fall zu Weihnachten, zum Geburtstag. Ich glaube, viele geben zu Ostern, das machen aber nicht alle. Ich glaube, selten ist es so, dass man mal einfach so was geschenkt bekommt, wenn man irgendwas findet. Das ist eher selten."),
 (H, "Haben Deutsche eine ausgeprägte Geschenkkultur?"), (P(2), "Glaube ich nicht. Ich weiß es nicht. Was sollen die Deutschen da besonders ausgeprägt haben?", unc("Partly unclear")),
 (P(3), "Geburtstage, Weihnachten. Teilweise auch Adventskalender, die sind auch bei vielen ja Geschenke. Oder Ostern. Oder wenn man irgendwas Gutes gemacht hat, vielleicht auch, sozusagen, eine gute Note geschrieben hat.", unc("ASR: 'auch zu die kunde ruft kriegt auch mit der weiß kalender'")),
 (P(4), "Weihnachten, Ostern, Pfingsten, Geburtstage. Es gibt den schönen Spruch: „Pfingsten sind die Geschenke am geringsten, während Weihnachten am meisten einbringt.“", unc("Saying partly reconstructed from the captions")),
 (H, "Und geben Sie viele Geschenke?"), (P(5), "Ich denke, ja. Doch, ja. Entweder zu Anlässen wie dem Geburtstag oder zu irgendeinem Feiertag, aber auch, finde ich, manchmal, wenn man einfach weiß: Da freut sich jemand. Dann kann man das auch so machen."),
 (P(6), "Ich glaube, im Vergleich zu anderen Ländern ist es relativ gering. Es gibt ja schon Länder, wo man mehr Geschenke macht. In Asien ist das sehr gängig."), (H, "Und wann verschenkt man da was?"),
 (P(6), "Also auch zu Feierlichkeiten, aber die haben einfach mehr Anlässe, sozusagen. Wenn man jemanden zum ersten Mal sieht, wenn das der Boss ist, wenn es die Familienfeier ist, oder an jedem Feiertag, dann wird irgendwie immer was geschenkt. Und bei uns ist es relativ selten."),
 (H, "Findet ihr, dass man in Deutschland viel verschenkt?"), (P(7), "Glaube ich gar nicht. Also wir waren beide im Ausland gerade, und ich finde, hier verschenkt man sehr viel sorgfältiger, also mit sehr viel mehr Gedanken. In Kanada wurde bestimmt zehnmal so viel geschenkt wie hier, auch an alle Kleinkinder, aber es waren alles so Schrottgeschenke. Also alles so unnützes Zeug, was keiner gebraucht hat.", unc("ASR: 'in japan kanada'")),
 (P(8), "Bei mir ist es etwas anders. Also ich war in Südafrika, und da ist es so: Besonders an Weihnachten oder zum Geburtstag wird es halt als Fest der Liebe und der Familie und der Freunde gesehen. Also es ist gar nicht so, dass man so viel verschenkt. Das war so erfrischend, mal ohne Geschenkestress."),
 (P(8), "Und es ist schon krass, besonders jetzt wieder in Deutschland zu sein und zu merken, wie krass diese Geschenke hier sind. Also wie viele Geschenke man zu Weihnachten bekommt: Das ist echt viel."),
 (H, "Und hast du schon mal ein Geschenk bekommen, wo du dachtest: Da bin ich jetzt eher enttäuscht?"),
 (P(9), "Also enttäuscht, glaube ich, eher als Kind, wenn man sich irgendwie etwas anderes erwartet hat. Aber jetzt als Erwachsener, glaube ich, enttäuscht nicht. Aber es hat schon mal was nicht gepasst, was mir dann einfach nicht gefällt."),
 (P(10), "Ich habe gerade einen Schlüsselanhänger bekommen, und die Idee dafür war super. Aber der Anhänger selbst hat mir überhaupt nicht gefallen. Es war so eine Geschichte drumherum, die Idee war super, aber das war nicht mein Stil.", unc("Partly unclear")),
 (P(11), "Enttäuscht von einem Geschenk? Ja, man lässt es sich dann nicht wirklich anmerken. Dann sagt man: Ja, auch schön. Aber in Wirklichkeit ist es dann eine kleine Enttäuschung gewesen. Aber meistens von Verwandten, die man nicht so gut kennt und die einem dann noch was schenken, was man vielleicht mit acht gemocht hat. Ein pinkes T-Shirt oder was weiß ich.", unc("Partly unclear")),
 (P(12), "Schenken ist auch anstrengend, ja. Es gibt Leute, die bereiten sich schon ganz lange vor. Ich bin nicht so, und dann kurzfristig irgendwelche Geschenke aussuchen finde ich immer anstrengend, wenn man sich nicht langfristig damit beschäftigt. Was braucht der andere, was will der andere, womit kann man ihm eine Freude machen?", unc("Partly unclear")),
 (H, "Habt ihr schon mal etwas Peinliches oder Enttäuschendes bekommen?"),
 (P(13), "Dieses Weihnachten, von meinem Opa. Weil meine Großeltern nicht mehr so fit sind, geht mein Opa jetzt halt Geschenke einkaufen, und normalerweise hat halt meine Oma so die Hand dafür. Und dann hat er halt so etwas Hässliches gekauft, und jetzt weiß ich nicht, was ich damit machen soll. Ich habe mich natürlich bedankt.", unc("ASR: 'was richtig schließlich ist'")),
 (H, "Und was war das schlechteste Geschenk, das Sie bekommen haben?"),
 (P(14), "Das war so eine lustige Hundeleine, leider aus Amerika, wo man einen unsichtbaren Hund mitführt. Die ist dann so steif, und dann ist aber nichts dran. Das hat mir mein Vater mal geschenkt und fand das, glaube ich, sehr lustig. Ich fand's richtig blöd.", unc("Vulgar word softened")),
 (P(15), "Ich habe Unterhosen geschenkt bekommen, von meiner Gastmutter. Egal, ich habe mich trotzdem gefreut.", unc("Partly unclear")),
 (P(16), "Ich glaube, ich habe zu Weihnachten jetzt einen Flug nach Australien geschenkt bekommen. Ist ganz cool. Ich mache einen Austausch, und dann habe ich halt diese Australienreise geschenkt bekommen."),
 (H, "Was ist das beste Geschenk, das Sie in letzter Zeit bekommen haben?"), (P(17), "Ich glaube, bei meiner Familie wieder zu sein."),
 (P(18), "Ich habe jetzt das erste Mal in meinem Leben Geld geschenkt bekommen, und das finde ich eigentlich nicht so schön, weil es halt so unpersönlich ist. Aber es war Geld für meinen Skiurlaub, und darauf freue ich mich sehr. Eigentlich war das ein tolles Geschenk."),
 (H, "Und gibt es eins, das sehr positiv in Erinnerung geblieben ist?"), (P(19), "Es gibt sehr viele Positive. Von Freunden aus der Ferne, wenn man da einfach mal so Post bekommt. Es muss ja nichts Großes sein, auch nur eine Karte oder eine kleine Aufmerksamkeit.", unc("Partly unclear")),
 (P(20), "Ich habe einen neuen Computer bekommen, und da habe ich mich schon gefreut. Das war sozusagen das Beste in letzter Zeit."), (P(21), "Ich habe auch einen Laptop bekommen und ein neues Handy. Also gute Geschenke an Weihnachten dieses Jahr, auf jeden Fall."),
 (P(22), "Man sollte lieber Hoffnung verschenken und Freude und Lächeln. Auch gut verpackt.", unc("Partly unclear")),
 (H, "Das war unser Video für diese Woche. Und während ihr dieses Video seht, sind wir gerade auf dem Weg nach Vietnam. Unser nächstes Video werdet ihr also schon aus Vietnam sehen. Tschüss und bis bald aus Vietnam!"),
]
for a in [(0, "(whole video)", "(edited)", "Grey winter day in Berlin; lower-case auto captions of mixed quality. Unclear passages flagged.", "medium"),
          (0, "das wetter ist beschissen", "das Wetter ist mies", "Vulgar word replaced", "high"), (43, "wenn sie andrea", "(omitted)", "Fragment", "low"),
          (162, "schrott geschenk … unnütz ist zeigt", "Schrottgeschenke … unnützes Zeug", "ASR", "medium"), (187, "erinnerungsfeier ja naja ich hab mich schon stress gemacht mit der gastfamilie aber", "(omitted)", "Unclear", "low"),
          (282, "die kündet bereiten sich", "die bereiten sich … vor", "ASR", "low"), (314, "meine große talent kroatien", "meine Großeltern", "ASR", "medium"), (328, "ich habe mich natürlich betragen", "Ich habe mich natürlich bedankt.", "ASR", "medium"),
          (335, "aber irgendwo muss man ja hin wird in sachen also ich finde das sehr schwierig etwas geschenkt bekommt wird man nichts machen kann", "(omitted)", "Unclear", "low"),
          (359, "ich fand's richtig scheiße", "Ich fand's richtig blöd.", "Vulgar word replaced", "high"), (394, "das ist das beste geschenk das sie je bekommen hat", "(omitted)", "Fragment", "low"),
          (471, "ich habe man in selbst geschneiderten stuhl gekriegt es war ein besonderes geschenk", "(omitted)", "Unclear", "low")]:
    c.log(*a)
V = c.vocab
V("trist", "Adj.", "dreary, bleak", "Es ist ein trister Mittwoch in Deutschland.", "Der November ist oft trist.", group="Wetter")
V("mies", "Adj. (ugs.)", "lousy, awful", "das Wetter ist mies", "Ich habe miese Laune.", group="Wetter")
V("Anlass", "Nomen", "occasion", "Zu welchen Anlässen gibt man Geschenke in Deutschland?", "Zu welchem Anlass ist die Feier?", article="der", plural="die Anlässe", group="Geschenke")
V("schenken", "Verb", "to give (as a present)", "dass man mal einfach so was geschenkt bekommt", "Was schenkst du deiner Mutter?", group="Geschenke", forms="schenkt – hat geschenkt", note="Recycled from chapter 68")
V("geschenkt bekommen", "Ausdruck", "to get as a present", "dass man mal einfach so was geschenkt bekommt", "Ich habe ein Buch geschenkt bekommen.", level="expression", group="Geschenke")
V("Adventskalender", "Nomen", "Advent calendar", "Teilweise auch Adventskalender", "Jeden Tag öffne ich ein Türchen im Adventskalender.", article="der", plural="die Adventskalender", group="Feste")
V("Pfingsten", "Nomen", "Pentecost, Whitsun", "Weihnachten, Ostern, Pfingsten, Geburtstage.", "An Pfingsten haben wir zwei Tage frei.", article="das", plural="(meist ohne Artikel)", group="Feste")
V("gering", "Adj.", "small, low", "ist es relativ gering", "Die Kosten sind gering.", group="Mengen")
V("gängig", "Adj.", "common, usual", "In Asien ist das sehr gängig.", "Das ist eine gängige Meinung.", group="Meinung")
V("Feierlichkeit", "Nomen", "celebration, festivity", "Also auch zu Feierlichkeiten", "Die Feierlichkeiten dauern drei Tage.", article="die", plural="die Feierlichkeiten", group="Feste")
V("verschenken", "Verb", "to give away (as presents)", "Findet ihr, dass man in Deutschland viel verschenkt?", "Zu Weihnachten verschenke ich Bücher.", group="Geschenke", forms="verschenkt – hat verschenkt")
V("sorgfältig", "Adj.", "careful, thorough", "hier verschenkt man sehr viel sorgfältiger", "Sie arbeitet sehr sorgfältig.", group="Eigenschaften")
V("unnütz", "Adj.", "useless", "Also alles so unnützes Zeug", "Kauf nicht so viel unnützes Zeug!", group="Geschenke", note="= nutzlos")
V("erfrischend", "Adj.", "refreshing", "Das war so erfrischend, mal ohne Geschenkestress.", "Ihre Ehrlichkeit ist erfrischend.", group="Gefühle")
V("enttäuscht", "Adj./Partizip", "disappointed", "Da bin ich jetzt eher enttäuscht?", "Ich bin enttäuscht von dem Film.", group="Gefühle", note="die Enttäuschung; enttäuschen")
V("Schlüsselanhänger", "Nomen", "key ring", "Ich habe gerade einen Schlüsselanhänger bekommen", "Der Schlüsselanhänger ist aus Holz.", article="der", plural="die Schlüsselanhänger", group="Geschenke")
V("sich nichts anmerken lassen", "Ausdruck", "not to let it show", "man lässt es sich dann nicht wirklich anmerken", "Sie war traurig, aber sie hat sich nichts anmerken lassen.", level="expression", group="Gefühle")
V("Verwandte", "Nomen (Adj.)", "relative", "meistens von Verwandten, die man nicht so gut kennt", "Zu Weihnachten besuchen wir unsere Verwandten.", article="der/die", plural="die Verwandten", group="Familie", note="ein Verwandter, eine Verwandte")
V("kurzfristig", "Adj.", "at short notice", "und dann kurzfristig irgendwelche Geschenke aussuchen", "Der Termin wurde kurzfristig abgesagt.", group="Zeit", note="Gegenteil: langfristig (chapter 95)")
V("jemandem eine Freude machen", "Ausdruck", "to make someone happy", "womit kann man ihm eine Freude machen?", "Mit Blumen kannst du ihr eine Freude machen.", level="expression", group="Geschenke")
V("sich bedanken", "Verb, reflexiv", "to say thank you", "Ich habe mich natürlich bedankt.", "Ich bedanke mich für das Geschenk.", group="Höflichkeit", forms="bedankt sich – hat sich bedankt", note="Recycled from chapter 65")
V("Hundeleine", "Nomen", "dog lead", "Das war so eine lustige Hundeleine", "Nimm die Hundeleine mit!", article="die", plural="die Hundeleinen", level="extra", group="Tiere")
V("Austausch", "Nomen", "exchange", "Ich mache einen Austausch", "Sie macht einen Schüleraustausch.", article="der", plural="die Austausche", group="Schule", note="Recycled from chapter 75")
V("unpersönlich", "Adj.", "impersonal", "weil es halt so unpersönlich ist", "Ein Gutschein ist etwas unpersönlich.", group="Geschenke")
V("in Erinnerung bleiben", "Ausdruck", "to be remembered", "das sehr positiv in Erinnerung geblieben ist", "Der Tag ist mir gut in Erinnerung geblieben.", level="expression", group="Gefühle")
V("Aufmerksamkeit", "Nomen", "small gift; attention", "eine kleine Aufmerksamkeit", "Das ist nur eine kleine Aufmerksamkeit.", article="die", plural="die Aufmerksamkeiten", group="Geschenke")
V("verpacken", "Verb", "to wrap, to pack", "Auch gut verpackt.", "Ich verpacke das Geschenk.", group="Geschenke", forms="verpackt – hat verpackt", note="die Verpackung")
c.grammar_new("geschenkt_bekommen", "geschenkt bekommen – das bekommen-Passiv", "geschenkt bekommen – the 'get' passive",
 "German often uses bekommen + participle to say that you receive something: Ich habe ein Buch geschenkt bekommen (= Mir wurde ein Buch geschenkt). This 'bekommen-Passiv' works with verbs of giving: geschenkt, geschickt, erklärt, gezeigt bekommen. The person who receives is the subject. Compare with schenken (active): Mein Vater hat mir ein Buch geschenkt.",
 {"head": ["Aktiv", "bekommen-Passiv"], "rows": [["Mein Opa schenkt mir eine Uhr.", "Ich bekomme eine Uhr geschenkt."], ["Sie haben ihm Geld geschenkt.", "Er hat Geld geschenkt bekommen."], ["Die Lehrerin erklärt uns die Regel.", "Wir bekommen die Regel erklärt."]]},
 ["dass man mal einfach so was geschenkt bekommt", "Ich habe Unterhosen geschenkt bekommen", "Ich habe jetzt das erste Mal in meinem Leben Geld geschenkt bekommen"],
 ["Zum Geburtstag habe ich ein Fahrrad geschenkt bekommen.", "Was hast du zu Weihnachten geschenkt bekommen?", "Ich bekomme die Regeln immer gut erklärt."],
 "Perfekt: Ich habe … geschenkt bekommen (two participles side by side).",
 [{"q": "Ich habe einen Laptop geschenkt ___.", "a": "bekommen"}, {"q": "Er ___ einen Flug geschenkt bekommen.", "a": "hat"}, {"q": "Aktiv: Mein Vater hat ___ eine Leine geschenkt.", "a": "mir"}])
c.grammar_lib("dativ_verben", ["womit kann man ihm eine Freude machen?", "Das hat mir mein Vater mal geschenkt", "Aber der Anhänger selbst hat mir überhaupt nicht gefallen."],
 new=["Ich schenke meiner Schwester ein Buch.", "Das Geschenk hat mir gut gefallen.", "Kannst du mir helfen, es zu verpacken?"],
 note="Verbs with dative (person) + accusative (thing): schenken, geben, schicken. gefallen + dative: Das gefällt mir.",
 title_en="Review: jemandem etwas schenken")
c.grammar_lib("superlativ", ["Was war das schlechteste Geschenk, das Sie bekommen haben?", "Was ist das beste Geschenk, das Sie in letzter Zeit bekommen haben?", "Das war sozusagen das Beste in letzter Zeit."],
 new=["Das schönste Geschenk war eine Reise.", "Das beste Geschenk ist Zeit mit der Familie.", "Was war dein schlechtestes Geschenk?"],
 note="das beste / schlechteste / schönste Geschenk, das ich bekommen habe – superlative + relative clause.",
 title_en="Review: das beste Geschenk, das …")
t = c.t
c.write(
 title_de="Geschenke in Deutschland", title_en="Giving presents in Germany",
 hook="On a dreary Wednesday in Berlin, people talk about presents: when Germans give gifts, why exchange students found Germany 'crazy' at Christmas after Canada or South Africa, the worst presents ever (a lead for an invisible dog, underwear from a host mother) – and the best: a flight to Australia, or simply being with family again.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann über Geschenke und Anlässe sprechen.", "en": "I can talk about presents and occasions."},
  {"de": "Ich kann „geschenkt bekommen“ richtig benutzen.", "en": "I can use 'geschenkt bekommen'."},
  {"de": "Ich kann Enttäuschung höflich verbergen oder ausdrücken.", "en": "I can hide or express disappointment politely."},
  {"de": "Ich kann Geschenkkulturen vergleichen.", "en": "I can compare gift cultures."}],
 toc={"kommunikation": ["über Geschenke sprechen", "sich bedanken", "Kulturen vergleichen"], "wortschatz": ["Geschenke und Feste", "Gefühle", "Zeit"], "grammatik": ["geschenkt bekommen", "jemandem etwas schenken", "das beste Geschenk, das …"], "aussprache": ["Wortakzent bei ge- und ver-"], "landeskunde": "Feste und Geschenke im deutschen Jahr", "film": "Giving Presents in Germany"},
 meet_episode={"intro": "On a grey winter day, Easy German asks people in Berlin when Germans give presents, whether Germany has a strong gift culture, and what the worst and best presents were.",
  "speakers": [{"name": "Cari", "role": "presenter"}], "format": "Street interviews.",
  "before_watch": ["When do people give presents in your country?", "What was the best present you got?", "What do you say if you don't like a present?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the weather like?", "options": ["Grey and awful", "Sunny", "Snowy and beautiful"], "answer": 0},
   {"q": "When do Germans give presents?", "options": ["Christmas, birthdays, sometimes Easter", "Every Monday", "Only on weddings"], "answer": 0},
   {"q": "Where are Cari and Janusz going next?", "options": ["To Vietnam", "To Canada", "To South Africa"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where are presents very common, according to Person 6?", "options": ["In Asia", "In Germany", "In South America"], "answer": 0, "t": t("Asien")},
   {"q": "What did Person 7 think of presents in Canada?", "options": ["Many, but useless", "Few but great", "Very expensive"], "answer": 0, "t": t("Schrottgeschenke")},
   {"q": "What was refreshing in South Africa?", "options": ["Christmas without gift stress", "The weather", "The food"], "answer": 0, "t": t("Geschenkestress")},
   {"q": "What was Person 14's worst present?", "options": ["A lead for an invisible dog", "Socks", "A book"], "answer": 0, "t": t("Hundeleine")},
   {"q": "Why doesn't Person 18 usually like money as a present?", "options": ["It's impersonal", "It's too little", "It's rude"], "answer": 0, "t": t("unpersönlich")}]}},
 vocab_map={"title": "Geschenke", "groups": [
   {"label": "Geschenke", "items": ["der Anlass", "schenken", "geschenkt bekommen", "verschenken", "unnütz", "der Schlüsselanhänger", "jemandem eine Freude machen", "unpersönlich", "die Aufmerksamkeit", "verpacken"]},
   {"label": "Feste", "items": ["der Adventskalender", "Pfingsten", "die Feierlichkeit"]},
   {"label": "Gefühle", "items": ["erfrischend", "enttäuscht", "sich nichts anmerken lassen", "sich bedanken", "in Erinnerung bleiben"]},
   {"label": "Sonstiges", "items": ["trist", "mies", "gering", "gängig", "sorgfältig", "der Verwandte", "kurzfristig", "die Hundeleine", "der Austausch"]}]},
 pronunciation={"focus": "Wortakzent bei ge- und ver-", "explanation": "The prefixes ge- and ver- are never stressed: geSCHENKT, verSCHENKen, verPACKen, enttäuscht (ent- also unstressed: entTÄUSCHT). But nouns with Ge- often keep the stress on the stem too: das GeSCHENK. Separable prefixes are stressed: AUSsuchen, AUFmachen.",
  "items": [{"de": "geschenkt bekommen", "note": "ge-SCHENKT be-KOM-men"}, {"de": "verpacken", "note": "ver-PA-cken"}, {"de": "enttäuscht", "note": "ent-TÄUSCHT"}, {"de": "aussuchen", "note": "AUS-su-chen"}],
  "task": "Sagen Sie: „Ich habe ein schön verpacktes Geschenk bekommen – und war gar nicht enttäuscht!“"},
 real_life=[{"title": "Nach dem Geburtstag", "context": "Zwei Kolleginnen. / Two colleagues.", "lines": [
   {"speaker": "Eva", "text": "Was hast du zum Geburtstag geschenkt bekommen?"}, {"speaker": "Rana", "text": "Von meinen Eltern Geld für einen Kurs, und von meiner Tante einen Pullover. Der war leider nicht mein Stil."},
   {"speaker": "Eva", "text": "Hast du es dir anmerken lassen?"}, {"speaker": "Rana", "text": "Nein, ich habe mich natürlich bedankt. Sie wollte mir ja eine Freude machen."},
   {"speaker": "Eva", "text": "Das schönste Geschenk ist sowieso Zeit mit der Familie."}]},
  {"title": "Im Geschäft", "context": "Ein Kunde und eine Verkäuferin. / A customer and a shop assistant.", "lines": [
   {"speaker": "Kunde", "text": "Ich suche ein kleines Geschenk für meine Kollegin. Nur eine kleine Aufmerksamkeit."}, {"speaker": "Verkäuferin", "text": "Zu welchem Anlass?"},
   {"speaker": "Kunde", "text": "Sie hat mir beim Umzug geholfen."}, {"speaker": "Verkäuferin", "text": "Wie wäre es mit Blumen oder Schokolade? Soll ich es Ihnen verpacken?"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["der Anlass", "occasion"], ["verschenken", "to give away"], ["enttäuscht", "disappointed"], ["unnütz", "useless"], ["verpacken", "to wrap"], ["die Aufmerksamkeit", "small gift"], ["der Verwandte", "relative"], ["kurzfristig", "at short notice"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Geschenke", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie verschenkt man in Deutschland laut Person 7?", "options": ["sorgfältiger, mit mehr Gedanken", "sehr viel", "gar nicht"], "answer": 0, "explain": "„… sehr viel sorgfältiger …“", "t": t("sorgfältiger")},
   {"q": "Warum hat Person 10 der Schlüsselanhänger nicht gefallen?", "options": ["nicht ihr Stil", "zu teuer", "kaputt"], "answer": 0, "explain": "„… nicht mein Stil.“", "t": t("mein Stil")},
   {"q": "Wer hat Person 13 ein hässliches Geschenk gekauft?", "options": ["der Opa", "die Mutter", "eine Freundin"], "answer": 0, "explain": "„… von meinem Opa.“", "t": t("meinem Opa")},
   {"q": "Was hat Person 16 zu Weihnachten bekommen?", "options": ["einen Flug nach Australien", "einen Computer", "Geld"], "answer": 0, "explain": "„… einen Flug nach Australien …“", "t": t("Australien")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 1 findet, man bekommt oft einfach so Geschenke.", "answer": False, "explain": "„… eher selten.“", "t": t("eher selten")},
   {"q": "Person 11 lässt sich Enttäuschung nicht anmerken.", "answer": True, "explain": "„… man lässt es sich … nicht wirklich anmerken.“", "t": t("anmerken")},
   {"q": "Person 12 sucht Geschenke immer lange im Voraus aus.", "answer": False, "explain": "Sie macht es kurzfristig.", "t": t("kurzfristig")},
   {"q": "Für Person 17 war das beste Geschenk, wieder bei der Familie zu sein.", "answer": True, "explain": "„… bei meiner Familie wieder zu sein.“", "t": t("Familie wieder")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "geschenkt bekommen", "instruction_de": "Ergänzen Sie bekommen, habe oder geschenkt.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich habe einen Laptop geschenkt ___.", "answers": ["bekommen"], "explain": "bekommen-Passiv."},
   {"q": "Ich ___ Geld geschenkt bekommen.", "answers": ["habe"], "explain": "Perfekt mit haben."},
   {"q": "Er hat einen Flug ___ bekommen.", "answers": ["geschenkt"], "explain": "Partizip."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Dativ", "instruction_de": "Ergänzen Sie mir, ihm oder meiner.", "instruction_en": "Fill in.", "items": [
   {"q": "Das hat ___ mein Vater geschenkt. (ich)", "answers": ["mir"], "explain": "Dativ."},
   {"q": "Womit kann man ___ eine Freude machen? (er)", "answers": ["ihm"], "explain": "Dativ."},
   {"q": "Ich schenke ___ Schwester ein Buch.", "answers": ["meiner"], "explain": "die Schwester → meiner."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Superlativ", "instruction_de": "Ergänzen Sie den Superlativ.", "instruction_en": "Fill in the superlative.", "items": [
   {"q": "Das ___ Geschenk war eine Reise. (gut)", "answers": ["beste"], "explain": "gut – beste."},
   {"q": "Was war das ___ Geschenk? (schlecht)", "answers": ["schlechteste"], "explain": "-este."},
   {"q": "Das ___ war Zeit mit der Familie. (schön)", "answers": ["Schönste"], "explain": "als Nomen: das Schönste."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["geschenkt bekommen.", "Ich", "ein Buch", "habe"], "answer": "Ich habe ein Buch geschenkt bekommen.", "alt": []},
   {"words": ["natürlich bedankt.", "Ich", "mich", "habe"], "answer": "Ich habe mich natürlich bedankt.", "alt": []},
   {"words": ["eine kleine Aufmerksamkeit.", "Das", "nur", "ist"], "answer": "Das ist nur eine kleine Aufmerksamkeit.", "alt": []},
   {"words": ["nichts anmerken.", "Sie", "sich", "lässt"], "answer": "Sie lässt sich nichts anmerken.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Schrottgeschenke“", "options": ["nutzlose, billige Geschenke", "Geschenke aus Metall", "teure Geschenke"], "answer": 0, "explain": "Schrott = wertloses Zeug.", "t": t("Schrottgeschenke")},
   {"q": "„Das ist sehr gängig.“", "options": ["Das ist üblich.", "Das ist selten.", "Das ist verboten."], "answer": 0, "explain": "gängig = verbreitet.", "t": t("gängig")},
   {"q": "„Meine Oma hat die Hand dafür.“", "options": ["Sie kann das gut.", "Sie hat eine kaputte Hand.", "Sie kauft nie ein."], "answer": 0, "explain": "die Hand für etwas haben = Talent haben.", "t": t("Hand dafür")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein bestes und schlechtestes Geschenk", "instruction_de": "Schreiben Sie 80–100 Wörter: Was war das beste und das schlechteste Geschenk, das Sie bekommen haben? Wie haben Sie reagiert? Wann schenkt man in Ihrem Land?", "instruction_en": "Write 80–100 words about your best and worst present.",
   "items": [{"q": "bestes – schlechtestes – Reaktion – Kultur"}],
   "model": "Das beste Geschenk, das ich je bekommen habe, war ein Fotoalbum von meinen Freunden zu meinem 30. Geburtstag. Sie hatten Fotos aus zehn Jahren gesammelt – das ist mir sehr positiv in Erinnerung geblieben. Das schlechteste Geschenk war ein riesiger, pinker Pullover von einer Verwandten, die mich nicht so gut kennt. Ich habe mich natürlich bedankt und mir nichts anmerken lassen. In meinem Land, dem Libanon, verschenkt man sehr viel, zum Beispiel beim ersten Besuch bei jemandem. In Deutschland schenkt man seltener, aber sorgfältiger."}],
 speaking_mission={"goal": "Geschenke-Runde: Erzählen Sie von einem besonderen Geschenk. Die anderen raten, ob es das beste oder schlechteste war. / Gift story round.",
  "prep": ["Was hast du geschenkt bekommen?", "Von wem? Zu welchem Anlass?", "Wie hast du reagiert?"],
  "starters": ["Ich habe … geschenkt bekommen.", "Der Anlass war …", "Ich habe mich bedankt, aber …", "Ich habe mir nichts anmerken lassen.", "Das beste Geschenk, das ich je bekommen habe, war …"],
  "checklist": ["I used 'geschenkt bekommen'.", "I named the occasion.", "I used a superlative + relative clause.", "I described my feelings."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Ich habe ein Fahrrad geschenkt ___.", "a": "bekommen"}, {"q": "Was ist ein Anlass?", "a": "ein Grund zum Feiern / eine Gelegenheit"}, {"q": "Gegenteil von „langfristig“?", "a": "kurzfristig"},
   {"q": "Was bedeutet „enttäuscht“?", "a": "nicht zufrieden, weil man mehr erwartet hat"}, {"q": "Das hat ___ mein Vater geschenkt. (ich)", "a": "mir"}, {"q": "Was ist eine „kleine Aufmerksamkeit“?", "a": "ein kleines Geschenk"}],
  "can_do": ["I can talk about presents.", "I can use 'geschenkt bekommen'.", "I can deal with disappointment politely.", "I can compare gift cultures."]},
 sprachmemo={"prompts": ["Wann schenkt man in Ihrem Land etwas?", "Was war das beste Geschenk, das Sie je bekommen haben?", "Wie reagieren Sie, wenn Ihnen ein Geschenk nicht gefällt?", "Schenken Sie lieber Geld oder Sachen?"]},
 culture_note={"title": "Feste und Geschenke im deutschen Jahr", "text": "The main occasions for presents in Germany are Christmas (given on Christmas Eve, 24 December), birthdays and, to a lesser degree, Easter, when children look for chocolate eggs and small gifts. In December, many children (and adults) have an Advent calendar with 24 little doors. Saint Nicholas brings sweets on 6 December. When invited to someone's home, guests usually bring a small gift (Mitbringsel) such as flowers, wine or chocolates. Money is common for weddings or for young people, but many Germans find it a bit impersonal – a voucher (Gutschein) is a popular compromise."})
