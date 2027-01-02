"""Where a grammar rule is used: for every grammar topic one or two short passages from our own reading texts (never above the
level of the topic), with the words that show the rule marked [[ ]]. The lesson shows them in place, so nobody has to open other
pages. Writes the field «pl» into public/learn/grammar.json. Run after learn_build.py and before learn_split.py:
  python3 tools/gram_places.py [--show]"""
import json, re, sys
from pathlib import Path
LV = ["A1", "A2", "B1", "B2", "C1"]; D = Path(__file__).resolve().parent.parent / "public/learn"
W = r"[A-Za-zÄÖÜäöüß]"; AUX = r"(?:habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)"; ART = r"(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein|keine|keinen|mein|meine|meinen|meinem|meiner|ihr|ihre|ihren|ihrem|ihrer|sein|seine|seinen|seinem|seiner|unser|unsere|unseren|unserem|unserer)"
PII = r"(?:ge\w{2,}(?:t|en)|(?:an|ab|auf|aus|ein|mit|vor|zu|um|weg|nach|statt|teil|kennen)ge\w{2,}(?:t|en)|(?:be|ver|er|ent|zer)\w{2,}(?:t|en)|\w+iert)"
R = {   # topic: pattern, or (pattern, …); several groups are all marked, without a group the whole match is
 "a1-praesens": r"\b(?:Ich|ich|Er|er|Sie|sie|Wir|wir|Lina|Omar|Sara)\s+((?:wohn|lern|arbeit|mach|komm|spiel|trink|kauf|geh|koch|frag|hör|schreib|sag|find)(?:e|st|t|et|en)?)\b|\b((?:wohn|lern|arbeit|mach|komm|spiel|trink|kauf|geh|koch|frag|hör|schreib|sag|find)(?:e|st|t|et))\b\s+(?:ich|er|sie|wir|Lina)",
 "a1-vokalwechsel": r"\b(isst|fährt|liest|spricht|sieht|schläft|nimmt|trifft|hilft|läuft|gibt|wäscht|trägt|vergisst|fährst|liest|siehst|sprichst|nimmst|triffst)\b",
 "a1-sein-haben": r"\b(bin|bist|ist|sind|seid|habe|hast|hat|haben|habt)\b(?!\s+(?:\S+\s+){0,6}ge\w+)",
 "a1-pronomen": r"\b(mich|mir|dich|dir|ihn|ihm|uns|euch|ihnen|Ihnen)\b",
 "a1-satzbau": r"(?:^|(?<=[.!?] ))((?:Am|Um|Im|Heute|Morgen|Dann|Dort|Danach|Jetzt|Zuerst|Abends|Morgens|Montags|Nach|Jeden|Von|Mit)\b(?:\s+(?!(?:fährt|geht|steht|lernt|kommt|macht|isst|trinkt|ist|sind|hat|habe|bin|fahre|gehe|lerne|besucht|schaut|sprechen|haben|kaufe|koche|treffen|arbeitet|gibt|beginnt|muss|kann)\b)\S+){0,4}\s+(?:fährt|geht|steht|lernt|kommt|macht|isst|trinkt|ist|sind|hat|habe|bin|fahre|gehe|lerne|besucht|schaut|sprechen|haben|kaufe|koche|treffen|arbeitet|gibt|beginnt|muss|kann))\b",
 "a1-artikel": r"\b((?:der|die|das|ein|eine|einen|den|Der|Die|Das|Ein|Eine)\s+[A-ZÄÖÜ]\w+)",
 "a1-plural": r"\b((?:zwei|drei|vier|fünf|sechs|sieben|viele|zehn|zwölf|alle|meine)\s+(?:\w+e\s+)?[A-ZÄÖÜ]\w+(?:en|er|e|n|s))\b",
 "a1-possessiv": r"\b((?:mein|dein|sein|ihr|unser|euer|Mein|Dein|Sein|Ihr|Unser)(?:e|en|em|er|es)?)\s+(?=[A-ZÄÖÜ]\w)",
 "a1-negation": r"\b(nicht|kein|keine|keinen|keinem)\b",
 "a1-imperativ": r"(?:^|(?<=[.!?:,] ))((?:Kommen|Nehmen|Trinken|Bleiben|Rufen|Gehen|Bringen|Machen|Sprechen|Lesen|Warten|Schreiben|Essen|Fahren|Zeigen|Klicken|Prüfen|Fragen|Öffnen|Suchen)\s+Sie|Komm|Bring|Ruf|Nimm|Trink|Schreib|Lies|Geh|Kommt|Bringt|Klingel|Hol)\b(?!\s+\w+\?)",
 "a1-akkusativ": r"\b((?:einen|den|keinen|meinen|ihren|seinen|unseren)\s+(?:\w+en\s+)?[A-ZÄÖÜ]\w+)",
 "a1-modalverben": (r"\b((?:kann|kannst|können|könnt|muss|musst|müssen|will|willst|wollen|darf|dürfen|soll|sollen|möchte|möchten|Kann|Können))\b[^.!?,]*?\b(\w+en)(?=[.!?,])",),
 "a1-trennbar": r"\b((?:steht|stehe|stehen|kaufe|kauft|kaufen|ruft|rufe|rufen|fängt|fange|fahren|kommt|komme|kommen|räumt|räume|macht|mache|holt|hole|lädt|bringt|bringe|bereitet|gibt|steige|steigt|sieht|sehe|hört|geht|gehe|fährt|fahre|füllt|nimmt|probiert|zieht|dreht))\b[^.!?,]{1,60}?\b(auf|ein|an|ab|aus|mit|vor|zu|zurück|weg|fern|um|los)(?=[.!?,])",
 "a1-dativ": r"\b((?:mit|bei|nach|von|zu|aus|Mit|Nach)\s+(?:dem|der|den|einem|einer|meinem|meiner|meinen|ihrem|ihrer|ihren|seiner|seinem|unserem)\s+(?:\w+en\s+)?[A-ZÄÖÜ]\w+|(?:zum|zur|beim|vom|Zum|Beim)\s+[A-ZÄÖÜ]\w+)",
 "a1-zahlen-zeit": r"\b((?:[Uu]m|[Aa]b|[Bb]is|[Gg]egen|[Vv]on)\s+(?:\w+|\d+)\s+(?:Uhr|bis\s+\w+\s+Uhr)(?:\s+\w+ig)?|[Aa]m\s+(?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Abend|Morgen|Wochenende|Nachmittag|Vormittag)|[Ii]m\s+(?:Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Sommer|Winter|Herbst|Frühling))\b",
 "a1-hoeflich": r"\b(möchte|möchten|hätte\s+gern|hätte\s+gerne|Möchten\s+Sie|würde\s+gern|Können\s+Sie|könnten\s+Sie|bitte)\b",
 "a1-perfekt": rf"\b({AUX})\b[^.!?]{{1,70}}?\b({PII})(?=[.!?,])",
 "a2-nebensaetze": r"\b(weil|dass|wenn|Wenn)\b[^.!?,]*?\b(\w+)(?=[.!?,])",
 "a2-temporal": r"\b((?:seit|Seit|vor|Vor|ab|Ab|bis|Bis)\s+(?:\w+\s+)?(?:einem|einer|zwei|drei|vier|fünf|sechs|\d+|Montag|Freitag|September|Oktober|letztem|dem|kurzem|zum|März|Januar)(?:\s+[A-ZÄÖÜ]\w+)?|als|Als|wenn|Wenn)\b",
 "a2-perfekt": rf"\b({AUX})\b[^.!?]{{1,70}}?\b({PII})(?=[.!?,])",
 "a2-dativ": r"\b((?:hilft|helfen|helfe|gefällt|gefallen|gehört|schmeckt|dankt|danke|passt|fehlt)\s+(?:mir|dir|ihm|ihr|uns|euch|ihnen|Ihnen|dem\s+\w+|der\s+\w+|den\s+\w+|meiner\s+\w+|meinem\s+\w+)|(?:mit|bei|nach|von|zu|aus)\s+(?:dem|der|den|einem|einer|meinem|meiner|meinen|ihrem|ihrer|ihren)\s+(?:\w+en\s+)?[A-ZÄÖÜ]\w+)",
 "a2-praeteritum": r"\b(war|waren|warst|hatte|hatten|konnte|konnten|musste|mussten|wollte|wollten|durfte|durften|sollte|sollten|Hatte|War)\b",
 "a2-futur": r"\b(werde|wirst|wird|werden)\b[^.!?,]*?\b(\w+(?:en|ern|eln))(?=[.!?,])",
 "a2-wechselpraep": r"\b((?:in|an|auf|neben|unter|über|vor|hinter|zwischen|In|An|Auf|Neben|Unter|Über|Vor|Hinter)\s+(?:dem|der|den|die|das|einem|einer|einen|eine|ein|meinem|meiner|meine|meinen)\s+(?:\w+en\s+)?[A-ZÄÖÜ]\w+|(?:im|am|ins|ans|Im|Am)\s+[A-ZÄÖÜ]\w+)",
 "a2-praep-richtung": r"\b((?:nach|Nach)\s+(?:Hause|Kairo|Deutschland|Berlin|Köln|Hamburg|München|Leipzig|Bonn|Frankfurt|Ägypten|Wien)|(?:in\s+die|ins|zum|zur|bei|beim|zu)\s+(?:\w+en\s+)?[A-ZÄÖÜ]\w+|in\s+(?:Berlin|Köln|Hamburg|München|Leipzig|Kairo|Deutschland|der\s+[A-ZÄÖÜ]\w+))",
 "a2-reflexiv": r"\b(mich|sich|uns|dich)\b(?=[^.!?]*\b(?:fühl|treff|freu|entspann|beweg|interessier|bewerb|anmeld|melde|kümmer|erhol|unterhalt|ausruh|wasch|lohn|ärger|vorstell|gewöhn|verabred|einig|entschuldig|bedank|änder|konzentrier|beeil))|\b(?:(?:fühl|treff|freu|entspann|beweg|interessier|bewerb|meld|kümmer|erhol|unterhalt|wasch|lohn|ärger|gewöhn|verabred|einig|änder|konzentrier)(?:e|t|en|te|ten|st|et))\s+(?:\w+\s+){0,2}?(mich|sich|uns|dich)\b",
 "a2-verben-praep": r"\b((?:warte|warten|wartet|freue\s+mich|freut\s+sich|freuen\s+sich|interessiere\s+mich|interessiert\s+sich|kümmert\s+sich|kümmere\s+mich|denkt|denke|denken|spricht|sprechen|spreche|bittet|bitte|ärgert\s+sich|träumt|träume|achtet|achte|achten|gewöhnt|nimmt|teilnehmen|erzählt|erzähle|fragt|fragen|hängt))\s+(?:\w+\s+){0,3}?(auf|an|für|um|über|von|mit|nach|ab)\b|\b(darauf|daran|dafür|darum|darüber|davon|damit|worauf|woran|wofür|worüber)\b",
 "a2-komparation": r"\b((?:am\s+)?(?:besser|besten|mehr|meisten|lieber|liebsten|größer|größten|kleiner|billiger|günstiger|teurer|schneller|länger|kürzer|älter|jünger|höher|näher|wärmer|leichter|schwerer|einfacher|wichtiger|wichtigsten|schöner|schönsten|günstigsten|öfter|später|früher|ruhiger|gesünder)(?:e|en|er|es)?(?:\s+als)?)\b",
 "a2-adjektive": r"\b((?:der|die|das|den|dem)\s+[a-zäöü]\w+(?:e|en)\s+[A-ZÄÖÜ]\w+)",
 "a2-konjunktiv2": r"\b(würde|würden|würdest|hätte|hätten|wäre|wären|könnte|könnten|könntest|Könnten|Würden|Hätten|sollte|sollten|Könntest)\b",
 "a2-infinitiv-zu": r"\b(zu\s+[a-zäöü]\w+(?:en|ern|eln|un)|\w+zu\w{3,}en)(?=[.!?,])",
 "b1-relativsaetze": r",\s+((?:(?:in|mit|bei|für|an|auf|von|zu|aus|über|nach|unter)\s+)?(?:der|die|das|den|dem|denen|dessen|deren))\s+(?=[^.!?,]*\w+(?:t|en|te|ten|st)[.!?,])",
 "b1-vergangenheit": rf"\b(hatte|hatten|war|waren)\b(?=[^.!?]*\b{PII}[.!?,])|\b(war|waren|hatte|hatten|ging|gingen|kam|kamen|fand|fanden|begann|gab|sah|schrieb|sagte|wohnte|arbeitete|zog|bekam|blieb|dachte|wusste|wurde|wurden|fragte|stand|lernte|machte)\b",
 "b1-passiv": rf"\b(wird|werden|wurde|wurden|worden)\b[^.!?,]{{0,80}}?\b({PII})(?=[.!?,\s])",
 "b1-konnektoren": r"\b(deshalb|trotzdem|obwohl|damit|Deshalb|Trotzdem|Obwohl|Damit|deswegen|Deswegen|außerdem|Außerdem)\b",
 "b1-temporal": r"\b(während|Während|bevor|Bevor|nachdem|Nachdem|seitdem|Seitdem|bis|sobald|Sobald|solange|Solange|seit|Seit)\b(?=\s+(?:ich|er|sie|wir|man|es|der|die|das|ein|eine|meine?|ihre?)\b[^.!?]*,|\s+(?:ich|er|sie|wir|man|es|der|die|das)\b)",
 "b1-final-modal": r"\b(um|Um|ohne|Ohne|statt|Statt|anstatt)\b[^.!?,]*?\b(zu\s+\w+en|\w+zu\w+en)\b|\b(damit|Damit)\b(?=\s+(?:ich|er|sie|wir|man|der|die|das|es)\b)",
 "b1-konjunktiv2": rf"\b(hätte|hätten|wäre|wären)\b[^.!?]*?\b({PII}|können|müssen|sollen)(?=[.!?,])|\b(wäre|hätte|könnte|würde)\b",
 "b1-verben-praep": r"\b(darauf|daran|dafür|darum|darüber|davon|damit\s+\w+|dazu|dabei|worauf|woran)\b|\b(achten|achtet|verzichten|verzichtet|hängt|gehört|leidet|besteht|bewerben|bewirbt|kümmern|kümmert|interessiert|gewöhnt|entscheidet|freut|sorgt|sorgen|führt|führen|profitieren|denken|warten|beteiligen)\b\s+(?:\w+\s+){0,5}?(auf|an|für|um|über|von|mit|zu|aus|unter|zum|zur)\b",
 "b1-indirekte-fragen": r",\s+(ob|wie|wann|wo|warum|was|wer|welche[rnsm]?|woher|wohin|wie\s+\w+)\b\s+[^.!?,]*?\b(\w+(?:t|en|te|ten|ist|st))(?=[.!?,])",
 "b1-genitiv": r"\b((?:wegen|trotz|während|Wegen|Trotz|Während|statt|innerhalb|außerhalb)\s+(?:des|der|eines|einer|ihres|ihrer|meines|meiner|seines|dieser|dieses)\s+(?:\w+en\s+)?[A-ZÄÖÜ]\w+|(?:des|eines|meines|seines|ihres)\s+(?:\w+en\s+)?[A-ZÄÖÜ]\w+(?:s|es))\b",
 "b1-adjektive": rf"\b({ART}\s+[a-zäöü]\w+(?:e|en|er|es)\s+[A-ZÄÖÜ]\w+|(?:mit|für|ohne|gegen|aus)\s+[a-zäöü]\w+(?:em|er|en|e|es)\s+[A-ZÄÖÜ]\w+)",
 "b1-n-deklination": r"\b((?:den|dem|einen|einem|des|eines|meinem|meinen|unserem|jeden|vom|zum|beim|von|mit|für|als)\s+(?:\w+en\s+)?(?:Herrn|Kollegen|Kunden|Nachbarn|Studenten|Patienten|Menschen|Namen|Jungen|Praktikanten|Experten|Journalisten|Touristen))\b",
 "b1-reflexiv-lassen": r"\b(lassen|lässt|lasse|ließ|ließen|gelassen)\b",
 "b2-nominalisierung": r"\b((?:durch|bei|zur|beim|nach|wegen|trotz|für|vor|mit|die|der|Die|Der|Durch|Bei|Nach|eine)\s+(?:\w+(?:e|en|er|em)\s+)?[A-ZÄÖÜ]\w+(?:ung|keit|heit|ion|tät|nahme)(?:en)?)\b",
 "b2-partizip": rf"\b({ART}\s+(?:\w+\s+){{0,3}}?(?:\w{{3,}}end|ge\w{{2,}}(?:t|en)|(?:be|ver|er|ent)\w{{3,}}(?:t|en)|\w+iert)(?:e|en|er|es|em)\s+[A-ZÄÖÜ]\w+|(?:\w{{4,}}ende|\w{{3,}}ierte)[nrsm]?\s+[A-ZÄÖÜ]\w+)",
 "b2-passiv": rf"\b(kann|können|muss|müssen|darf|dürfen|soll|sollen|sollte|könnte|konnte|konnten|musste|mussten|müssten)\b[^.!?,]*?\b({PII}\s+werden)\b|\b(lässt\s+sich|lassen\s+sich)\b[^.!?,]*?\b(\w+en)(?=[.!?,])|\b(ist|sind)\b[^.!?,]*?\b(zu\s+\w+en)(?=[.!?,])",
 "b2-konditional": r"\b(falls|Falls|sofern|Sofern|wenn|Wenn)\b|(?:(?<=[.!?] )|^)((?:Hat|Ist|Wird|Kommt|Gibt|Will|Sollte|Hätte|Wäre|Kann)\s+\w+)(?=[^.!?]*,\s+(?:so\s+|dann\s+)?\w+)",
 "b2-konnektoren": r"\b(nicht\s+nur|sondern\s+auch|sowohl|als\s+auch|entweder|Entweder|weder|Weder|noch|zwar|Zwar|einerseits|Einerseits|andererseits|je)\b",
 "b2-vergleiche": r"\b(als\s+ob|je\s+\w+er|desto\s+\w+|umso\s+\w+|Je\s+\w+er|so\s+\w+\s+wie|genauso\s+\w+\s+wie|\w{3,}er\s+als)\b",
 "b2-indirekte-rede": r"\b(sei|seien|habe|gebe|könne|müsse|werde|wolle|solle|dürfe|komme|brauche|gehe|stehe|bleibe|sehe|wisse)\b(?=[^.!?]*[.!?,])",
 "b2-funktionsverbgefuege": r"\b((?:zur\s+Verfügung|in\s+Frage|infrage|in\s+Kauf|zum\s+Ausdruck|in\s+Anspruch|in\s+Betracht|zur\s+Sprache|unter\s+Druck|eine\s+Entscheidung|Entscheidungen|einen\s+Antrag|eine\s+Rolle|Rücksicht|Kritik|Stellung|in\s+Kraft|Verantwortung|Maßnahmen|einen\s+Beitrag|Einfluss|eine\s+Frage|zur\s+Diskussion)\s+(?:\w+\s+){0,2}?(?:stell|steh|komm|nehm|genomm|nimmt|bring|treff|getroff|spiel|üb|trät|tret|ist|trag|leist|gestellt|setz|zieh)\w*)",
 "b2-infinitiv": r"\b(\w+(?:t|en)\s+zu\s+(?:haben|sein|werden))\b|\b(\w+\s+werden\s+zu\s+\w+)\b|\b(zu\s+[a-zäöü]\w+en|\w+zu\w+en)(?=[.!?,])",
 "b2-modal-vermutung": r"\b(dürfte|dürften|müsste|müssten|könnte|könnten|soll|sollen|will|muss)\b[^.!?,]*?\b(\w+en|sein|haben)(?=[.!?,])",
 "b2-partikeln-stil": r"\b(doch|ja|mal|eben|halt|wohl|eigentlich|denn|einfach)\b",
}
R.update({"c1-nominalisierung": R["b2-nominalisierung"], "c1-partizip": R["b2-partizip"], "c1-passiv": R["b2-passiv"], "c1-indirekte-rede": R["b2-indirekte-rede"] + r"|\b(laut\s+\w+|Laut\s+\w+|zufolge)\b", "c1-modal-vermutung": R["b2-modal-vermutung"],
 "c1-konnektoren": r"\b(zwar|jedoch|dennoch|obgleich|wohingegen|hingegen|dagegen|allerdings|gleichwohl|zumal|demnach|folglich|Dennoch|Allerdings|Dagegen|Zwar|insofern|obwohl|Obwohl|während|Während|trotzdem|Trotzdem|da)\b(?!\s+(?:ist|sind)\b)",
 "c1-funktionsverbgefuege": R["b2-funktionsverbgefuege"], "c1-genitiv": r"\b((?:aufgrund|angesichts|infolge|mithilfe|anhand|hinsichtlich|zugunsten|innerhalb|außerhalb|trotz|wegen|während|mittels|anstelle|bezüglich|Aufgrund|Angesichts|Infolge|Mithilfe|Trotz|Wegen|Innerhalb|Während)\s+(?:\w+\s+){0,2}?[A-ZÄÖÜ]\w+)",
 "c1-konjunktiv2": R["b1-konjunktiv2"], "c1-satzstellung": r"(?:^|(?<=[.!?] ))((?:Nicht|Erst|Nur|Gerade|Besonders|Entscheidend|Wer|Dass|Ob|Weniger|Umso|Selbst|Gerade|Kaum)\b[^.!?,]{4,60})(?=[.!?,])",
 "c1-wortbildung": r"\b([A-ZÄÖÜ]\w{5,}(?:schaft|barkeit|losigkeit|igkeit|ismus|nis|tum)(?:en)?|\w{4,}(?:bar|los|sam|haft)(?:e|en|er|es|em)?|(?:un|miss|zer|ent)\w{5,}(?:lich|ig|bar|en|t)(?:e|en|er|es)?)\b",
 "c1-relativsaetze": r"\b(Wer|wer|was|wo|wobei|wodurch|womit|worauf|worüber|woran|wofür|wonach|weshalb)\b(?=[^.!?]*[.,])",
 "c1-modalpartikeln": r"\b(ja|doch|eben|wohl|schon|halt|eigentlich|durchaus)\b",
 "c1-feste-praepositionen": r"\b((?:abhängig|angewiesen|verantwortlich|bereit|zuständig|stolz|reich|arm|fähig|interessiert|beteiligt|Zugang|Interesse|Bedarf|Einfluss|Kritik|Nachfrage|Folgen|Antwort|Hinweis|Mangel|Verzicht|Vertrauen|Anspruch)\s+(?:\w+\s+){0,1}?(?:von|auf|für|zu|an|in|nach|über|aus|am|zum|zur|im))\b|\b(darauf|daran|dazu|davon|darin|dafür)\b",
 "c1-textkohaesion": r"\b(dabei|dadurch|diese[rsnm]?|Dabei|Dadurch|Diese[rsnm]?|deshalb|Deshalb|somit|dennoch|daher|Daher|ebenso|letztere[rsn]?|zudem|Zudem|außerdem|dagegen|stattdessen)\b",
 "c1-modalsaetze": r"\b(indem|Indem|dadurch,\s+dass|je\s+\w+er|desto\s+\w+|umso\s+\w+|Je\s+\w+er|als\s+ob|wie\s+wenn|ohne\s+dass|so\s*dass|soweit|insofern)\b"})
SENT = re.compile(r"(?<=[.!?“»])\s+(?=[A-ZÄÖÜ„«])")
OV = {   # chosen by hand where the pattern alone would mislead: topic -> [(text id, passage with [[marks]])]; an id starting with "+" is a short passage of our own (title after the +)
 "a1-perfekt": [("a1-neu", "Dann [[sind]] wir zum Bürgeramt [[gegangen]]. Dort [[haben]] wir uns [[angemeldet]]. Wir [[haben]] auch ein Konto bei einer Bank [[eröffnet]].")],
 "a1-trennbar": [("a1-arzt", "Sein Hals tut auch weh. Am Morgen [[ruft]] er bei Doktor Schulz [[an]]."), ("a1-nachricht", "Ich [[bringe]] Saft und Wasser [[mit]]. Kann meine Schwester Lisa auch kommen?")],
 "a2-temporal": [("a1-neu", "[[Vor drei Wochen]] bin ich nach Berlin gekommen."), ("a1-wetter", "Jetzt lebt er [[seit einem Jahr]] in Hamburg."), ("a1-nachricht", "Sag mir bitte [[bis Donnerstag]] Bescheid, ob du kommst.")],
 "a2-perfekt": [("a2-hamburg", "Wir [[sind]] mit dem Zug von Berlin [[gekommen]]. Die Fahrt [[hat]] nur zwei Stunden [[gedauert]], und wir [[haben]] ein günstiges Ticket für 25 Euro [[gefunden]]."), ("a2-urlaub", "Wir [[sind]] ins Museum [[gegangen]] und [[haben]] am Abend Karten [[gespielt]].")],
 "a2-futur": [("+Pläne für nächstes Jahr", "Im Januar [[werde]] ich einen neuen Kurs [[beginnen]]. Meine Schwester [[wird]] mir beim Lernen [[helfen]]. Im Sommer [[werden]] wir zusammen nach Hamburg [[fahren]]. Das [[wird]] bestimmt schön [[werden]]!")],
 "a2-wechselpraep": [("a2-urlaub", "Am Morgen frühstücken wir [[auf dem Balkon]] und hören die Möwen."), ("a2-ausbildung", "Um zwölf Uhr gehen alle zusammen [[in die Kantine]]."), ("a2-kleidung", "Er probiert sie [[in der Umkleidekabine]] an.")],
 "a2-reflexiv": [("a2-nachbarn", "Sie ist sehr müde und [[ärgert sich]]."), ("a2-urlaub", "Wir [[freuen uns]] schon auf deinen Apfelkuchen!")],
 "a2-verben-praep": [("a2-urlaub", "Wir [[freuen uns]] schon [[auf]] deinen Apfelkuchen!"), ("a2-zug", "Sie [[erzählt]] ihm viel [[über]] ihre Enkel, und Mahmoud kann sein Deutsch üben."), ("a2-bank", "Die Bank [[fragt]] nie [[nach]] Ihrer PIN.")],
 "a2-komparation": [("a2-online", "Immer [[mehr]] Menschen in Deutschland kaufen online ein: Kleidung, Bücher, Elektronik und sogar Lebensmittel. Ist das [[besser als]] im Geschäft?"), ("a2-fahrrad", "In Münster fahren [[mehr]] Menschen mit dem Fahrrad [[als]] mit dem Auto.")],
 "a2-konjunktiv2": [("a2-online", "Das [[wäre]] sehr schade."), ("a2-kleidung", "Den Bon [[sollten]] Sie aufheben"), ("+Im Café", "[[Könnten]] Sie mir bitte helfen? Ich [[hätte]] gern einen Tee. Und ich [[würde]] gern am Fenster [[sitzen]], wenn das möglich ist.")],
 "b1-relativsaetze": [("b1-verein", "Die Mitglieder zahlen einen Beitrag, [[der]] meistens nicht hoch [[ist]]."), ("b1-verein", "Die meisten Menschen, [[die]] in Vereinen [[arbeiten]], tun das ehrenamtlich, also ohne Bezahlung."), ("a2-anmeldung", "Jeder, [[der]] in eine Wohnung [[zieht]], muss innerhalb von zwei Wochen zum Bürgeramt gehen.")],
 "b1-passiv": [("b1-lebensmittel", "In Deutschland [[werden]] jedes Jahr etwa neun Millionen Tonnen Lebensmittel [[weggeworfen]]."), ("b1-kinderhandy", "In den Klassengruppen [[werden]] Informationen über Hausaufgaben und Termine [[ausgetauscht]].")],
 "b1-konjunktiv2": [("b1-konflikt", "Ich [[hätte]] früher mit ihm [[reden sollen]]."), ("b1-verein", "Ich [[hätte]] nie [[gedacht]], dass mir das so viel Freude macht."), ("b1-deutschlandticket", "Ich habe viele Leute kennengelernt und Landschaften gesehen, die ich sonst nie [[gesehen hätte]].")],
 "b1-verben-praep": [("b1-klima", "Aber wir [[achten auf]] kleine Dinge"), ("b1-hausarzt", "Der Beitrag [[hängt vom]] Einkommen [[ab]] und wird zur Hälfte vom Arbeitgeber bezahlt."), ("b1-klima", "Die Bürger können [[darauf]] Einfluss nehmen")],
 "b1-indirekte-fragen": [("b1-bewerbung", "Dann fragt Herr Brandt, [[ob]] sie Erfahrung mit dem Programm SAP [[hat]]."), ("b1-bewerbung", "Frau Kühn möchte wissen, [[wann]] sie [[anfangen könnte]] und welche Gehaltsvorstellung sie hat."), ("a2-nachbarn", "Dort steht zum Beispiel, [[wann]] man leise sein [[muss]].")],
 "b1-adjektive": [("b1-kinderhandy", "In Deutschland bekommen viele Kinder [[ihr erstes Smartphone]] mit etwa zehn Jahren, oft beim Wechsel auf [[die weiterführende Schule]]. Bei den Zwölfjährigen haben schon fast alle [[ein eigenes Gerät]]."), ("a2-online", "Wenn alle online kaufen, schließen [[die kleinen Läden]] in unserer Straße.")],
 "b1-n-deklination": [("a2-ausbildung", "Dann lernt er [[seinen Kollegen]] Ben kennen."), ("b1-erstewoche", "Wer eine Frage hat, schreibt oft eine kurze Nachricht im Team-Chat, statt ins Büro [[des Kollegen]] zu gehen.")],
 "b1-reflexiv-lassen": [("b1-wg", "Wenn jemand sein Geschirr tagelang [[stehen lässt]], wird es schwierig."), ("b1-konflikt", "Außerdem [[lässt]] er oft Aufgaben [[liegen]], zum Beispiel die Dokumentation."), ("b1-studienkolleg", "Wer mit einem Schulabschluss aus einem Land außerhalb der EU in Deutschland studieren möchte, muss zuerst [[prüfen lassen]], ob dieser Abschluss anerkannt wird.")],
 "b2-nominalisierung": [("b2-homeoffice", "Doch während die einen das Homeoffice als [[Gewinn]] an [[Freiheit]] feiern, warnen andere vor [[Einsamkeit]] und [[der Auflösung]] der Grenze zwischen Arbeit und Privatleben."), ("b2-fachkraefte", "Ein wichtiger Teil [[der Lösung]] ist [[die Anwerbung]] aus dem Ausland.")],
 "b2-partizip": [("b2-anerkennung", "Denn in Deutschland unterscheidet man zwischen [[reglementierten]] und nicht [[reglementierten]] Berufen."), ("b2-vegan", "„Der Staat hat mir nicht vorzuschreiben, was auf meinem Teller liegt“, ist ein häufig [[zu hörendes]] Argument.")],
 "b2-konditional": [("b2-dialekte", "[[Wenn]] jemand sagte ‚I mog nimmer‘, wusste ich nicht, dass er keinen Hunger mehr hat."), ("+Aus einem Mietvertrag", "[[Falls]] Sie ausziehen möchten, kündigen Sie bitte drei Monate vorher schriftlich. [[Sofern]] keine Schäden vorliegen, erhalten Sie die Kaution zurück. [[Sollten]] Sie Fragen haben, rufen Sie die Hausverwaltung an.")],
 "b2-vergleiche": [("b2-vegan", "[[Je mehr]] Menschen ihren Konsum reduzieren, [[desto größer]] ist der Effekt."), ("+Der neue Kollege", "Er tut so, [[als ob]] er alles [[wüsste]]. Dabei hat er genauso viele Fragen [[wie]] wir und braucht oft länger [[als]] die anderen.")],
 "b2-modal-vermutung": [("b2-fachkraefte", "Nach Schätzungen [[könnten]] in Deutschland bis 2035 mehrere Hunderttausend Pflegekräfte [[fehlen]]."), ("+Wo bleibt Jonas?", "Jonas ist noch nicht da. Er [[dürfte]] im Stau [[stehen]]. Zu Hause [[kann]] er nicht mehr [[sein]], denn das Licht ist aus. Er [[muss]] also schon [[losgefahren sein]].")],
 "b2-partikeln-stil": [("+Zwei Freundinnen am Telefon", "„Komm [[doch]] am Samstag vorbei!“ – „Da habe ich [[ja]] Deutschkurs.“ – „Dann komm [[eben]] am Sonntag.“ – „Gut. Ruf mich vorher [[mal]] an, Lina hat [[wohl]] auch Zeit.“")],
 "b2-infinitiv": [("+Im Vorstellungsgespräch", "Herr Aziz behauptet, im Ausland viel Erfahrung [[gesammelt zu haben]]. Er freut sich, zum Gespräch [[eingeladen worden zu sein]], und hofft, bald [[eingestellt zu werden]]."), ("b2-vegan", "Als vor einigen Jahren vorgeschlagen wurde, in Kantinen einen fleischfreien Tag pro Woche [[einzuführen]], sprachen Kritiker von Bevormundung.")],
 "c1-nominalisierung": [("c1-antibiotika", "Mediziner empfehlen, Antibiotika nur [[nach ärztlicher Verordnung]] einzunehmen, die Packung wie verordnet aufzubrauchen und Reste in der Apotheke abzugeben."), ("c1-land", "Für sie bedeutet [[die fehlende Anbindung]] weit mehr als [[eine Unannehmlichkeit]]: Sie erschwert den Weg [[zur Ausbildung]], zum Arzt oder zur Behörde und schränkt [[die Teilhabe]] am gesellschaftlichen Leben ein.")],
 "c1-partizip": [("c1-pflege", "Eine [[aus Tunesien stammende]] Pflegerin erzählt, das Fachliche sei ihr leichtgefallen, schwieriger seien die Dialekte der älteren Patienten gewesen."), ("c1-ehrenamt", "Vorstandsposten bleiben unbesetzt, weil sich niemand findet, der die [[damit verbundene]] Verantwortung und Bürokratie übernehmen möchte.")],
 "c1-modal-vermutung": [("+Aus der Zeitung", "Der Zeuge [[will]] den Wagen genau [[gesehen haben]]. Der Fahrer [[soll]] das Land bereits [[verlassen haben]]. Das Gericht [[wird]] sich bis Freitag [[entschieden haben]].")],
 "c1-genitiv": [("c1-ki-arbeit", "Programme, die Texte verfassen, Bilder erzeugen oder Daten auswerten, sind [[innerhalb weniger Jahre]] aus den Forschungslaboren in die Büros gewandert."), ("+Mitteilung der Verwaltung", "[[Aufgrund des hohen Andrangs]] ist das Amt heute geschlossen. [[Mithilfe unseres Online-Portals]] können Sie Ihren Antrag [[innerhalb der gesetzlichen Frist]] stellen.")],
 "c1-konjunktiv2": [("b1-konflikt", "Ich [[hätte]] früher mit ihm [[reden sollen]]."), ("c1-antibiotika", "Operationen, Chemotherapien und Organtransplantationen [[wären]] ohne wirksame Antibiotika heute kaum denkbar.")],
 "c1-wortbildung": [("c1-antibiotika", "Infektionen, die zuvor häufig tödlich verliefen, wurden plötzlich [[behandelbar]]. Operationen, Chemotherapien und Organtransplantationen wären ohne [[wirksame]] Antibiotika heute kaum [[denkbar]]."), ("c1-lebensmittel", "Ein häufig genannter Grund für die [[Verschwendung]] ist ein [[Missverständnis]]: das [[Mindesthaltbarkeitsdatum]].")],
 "c1-modalpartikeln": [("c1-schlaf", "Wer viel leisten will, so lautete lange eine verbreitete Überzeugung, müsse [[eben]] weniger schlafen."), ("+Nach der Besprechung", "„Das war [[ja]] zu erwarten.“ – „Du hättest es [[doch]] sagen können!“ – „Er hat es [[wohl]] vergessen, das kann [[schon]] passieren.“")],
 "c1-funktionsverbgefuege": [("c1-verkehr", "Inzwischen wird diese Aufteilung in immer mehr Rathäusern [[infrage gestellt]]."), ("c1-ehrenamt", "Vorstandsposten bleiben unbesetzt, weil sich niemand findet, der die damit verbundene [[Verantwortung]] und Bürokratie [[übernehmen]] möchte.")],
 "c1-feste-praepositionen": [("c1-bibliothek", "Es sei immer darum gegangen, allen Menschen [[Zugang zu]] Wissen zu verschaffen, [[unabhängig von]] ihrem Einkommen."), ("c1-antibiotika", "Gründliches Händewaschen und Impfungen verringern die Zahl der Infektionen und damit auch den [[Bedarf an]] Antibiotika.")],
}
OV.update({   # the extra topics (content/learn/grammar_x.txt): short passages of our own
 "a1-und-aber-denn": [("+Mein Samstag", "Am Samstag arbeite ich nicht, [[denn]] ich habe frei. Ich putze die Wohnung [[und]] meine Schwester kocht. Am Abend möchte ich lesen, [[aber]] meine Freunde kommen zu Besuch.")],
 "a1-war-hatte": [("+Mein erster Tag im Kurs", "Gestern [[war]] mein erster Tag im Deutschkurs. Ich [[war]] sehr nervös. Die Lehrerin [[war]] nett, und wir [[hatten]] viel Spaß. Am Nachmittag [[hatte]] ich keine Hausaufgaben.")],
 "a1-welcher-dieser": [("+Im Geschäft", "„[[Welche]] Jacke gefällt dir?“ – „[[Diese]] Jacke hier. Und [[welchen]] Pullover nimmst du?“ – „Ich nehme [[diesen]] Pullover, er ist warm.“")],
 "a1-wo-dativ": [("+Mein Zimmer", "Mein Bett steht [[neben dem]] Fenster. [[Auf dem]] Tisch liegen meine Bücher, und [[an der]] Wand hängt ein Bild. Mein Koffer ist [[unter dem]] Bett.")],
 "a2-deshalb-trotzdem": [("+Der Weg zur Arbeit", "Heute fahren keine Züge, [[deshalb]] nimmt Omar das Fahrrad. Es ist kalt und windig, [[trotzdem]] kommt er pünktlich an. Am Abend ist er müde, [[deshalb]] geht er früh ins Bett.")],
 "a2-adjektive-ein": [("+Die Wohnung", "Wir suchen [[eine helle Wohnung]] mit [[einem kleinen Balkon]]. Gestern haben wir [[eine schöne Küche]] und [[ein großes Zimmer]] gesehen, aber leider gibt es [[keinen eigenen Keller]].")],
 "a2-indirekte-fragen": [("+Am Bahnhof", "„Entschuldigung, können Sie mir sagen, [[wo]] der Zug nach Köln [[abfährt]]?“ – „An Gleis sieben.“ – „Und wissen Sie, [[ob]] er pünktlich [[ist]]?“")],
 "a2-relativsaetze": [("+Mein Haus", "Im ersten Stock wohnt eine Frau, [[die]] jeden Morgen [[läuft]]. Neben mir wohnt ein Student, [[den]] ich oft [[treffe]]. Das Haus, [[das]] gegenüber [[steht]], ist noch leer.")],
 "a1-komposita": [("+Vor der Wohnung", "Sara steht vor der [[Haustür]]. Sie sucht den [[Hausschlüssel]]. In der [[Handtasche]] sind ein [[Wörterbuch]], eine [[Fahrkarte]] und ein [[Apfelsaft]], aber kein Schlüssel.")],
 "a2-hin-her": [("+Umzug im dritten Stock", "Lina steht oben am Fenster und ruft: Kommt [[rauf]]! Tom trägt den Tisch die Treppe [[hinauf]]. Dann geht er wieder [[hinunter]] und holt die Lampe aus dem Auto [[heraus]].")],
 "b1-zweiteilig": [("+Wohin im Urlaub?", "Meine Freunde möchten [[entweder]] ans Meer [[oder]] in die Berge fahren. Ich mag [[sowohl]] das Meer [[als auch]] die Berge. Nur eine große Reise geht nicht: Ich habe [[weder]] viel Zeit [[noch]] viel Geld.")],
 "b1-wortfamilien": [("+Nach dem Umzug", "Anna war drei Monate [[arbeitslos]]. Dann hat sie eine [[Bewerbung]] an eine Bäckerei geschickt. Jetzt ist sie [[Verkäuferin]]. Die Chefin ist nie [[unfreundlich]], und der neue Beruf bietet Anna viele [[Möglichkeiten]].")],
 "a2-indefinit": [("+Im Büro am Abend", "Ist noch [[jemand]] im Büro? Nein, [[niemand]] ist da. Ich höre [[nichts]]. Auf dem Tisch liegen zwei Schlüssel. [[Einer]] gehört mir, aber [[keiner]] passt zu dieser Tür.")],
 "b1-indem-sodass": [("+Besser lernen", "Sie lernt neue Wörter, [[indem]] sie kurze Texte [[schreibt]]. Ihr Lehrer korrigiert sie sofort, [[sodass]] sie ihre Fehler gleich [[versteht]]. Man muss aber dranbleiben, [[sonst]] vergisst man alles wieder.")],
 "b1-adjektive-praep": [("+Nach einem Jahr im Beruf", "Nach einem Jahr ist Mariam [[zufrieden mit]] ihrer Stelle. Ihre Eltern sind [[stolz auf]] sie. Sie ist auch [[interessiert an]] einer Fortbildung und fragt ihren Chef danach.")],
 "b2-futur2": [("+Wo ist das Paket?", "Das Paket ist nicht da. Der Bote [[wird]] es bei den Nachbarn [[abgegeben haben]]. Oder er [[wird]] zur falschen Adresse [[gefahren sein]]. Bis morgen [[wird]] sich alles [[geklärt haben]].")],
 "b2-zustandspassiv": [("+Vor der Feier", "Um fünf Uhr werden noch Stühle gestellt. Eine Stunde später [[ist]] alles [[vorbereitet]]: Die Tische [[sind gedeckt]], das Essen [[ist gekocht]], und der Saal [[ist geschmückt]].")],
 "b2-adversativ": [("+Stadt und Land", "[[Während]] die Mieten in der Stadt weiter steigen, sind Wohnungen auf dem Land oft günstig. In der Stadt fährt alle fünf Minuten ein Bus, auf dem Land [[dagegen]] braucht man meist ein Auto. Viele Familien möchten umziehen, finden [[jedoch]] keine passende Schule.")],
 "b2-praep-grund": [("+Durchsage am Bahnhof", "[[Aufgrund einer Störung]] verspäten sich heute mehrere Züge. [[Infolge des Sturms]] liegen Bäume auf den Gleisen. [[Dank der schnellen Hilfe]] der Feuerwehr ist die Strecke bald wieder frei.")],
 "b2-satzstellung": [("+Die Reise", "Wir sind [[letzten Sommer]] [[wegen der Hitze]] [[mit dem Nachtzug]] [[in die Berge]] gefahren. Meine Schwester hat [[jeden Morgen]] [[am See]] Fotos gemacht und [[sie mir]] sofort geschickt.")],
 "a1-w-fragen": [("+Im Kurs", "„[[Wie]] heißt du?“ – „Ich heiße Nour.“ – „[[Woher]] kommst du, Nour?“ – „Aus Damaskus.“ – „Und [[wo]] wohnst du jetzt?“ – „In Mainz. Und du? [[Was]] machst du hier?“")],
 "a1-datum": [("+Eine Einladung", "Liebe Mona, [[am vierzehnten Juni]] werde ich dreißig! Wir feiern aber erst [[am zwanzigsten Juni]], das ist ein Samstag. Hast du Zeit? Bitte antworte bis zum [[ersten Juni]].")],
 "a1-du-sie": [("+Der erste Arbeitstag", "„Guten Morgen, sind [[Sie]] Herr Nasser?“ – „Ja. Und wie heißen [[Sie]]?“ – „Ich bin Petra Lang. Aber hier sagen alle du. [[Du]] kannst Petra sagen. Trinkst [[du]] Kaffee?“")],
 "a2-untrennbar": [("+Ein Missverständnis", "Omar hat seine Tante [[besucht]]. Sie hat ihm von früher [[erzählt]], aber er hat nicht alles [[verstanden]]. Um sieben ist auch sein Bruder [[angekommen]] und hat Kuchen [[mitgebracht]].")],
 "a2-faelle": [("+Das Geschenk", "[[Der Großvater]] hat Geburtstag. Lina kauft [[einen Schal]]. Sie gibt [[dem Großvater]] [[den Schal]] am Nachmittag. [[Der Schal]] gefällt [[ihm]] sehr.")],
 "b1-werden": [("+Unser Viertel", "Unser Viertel [[wird]] immer [[beliebter]]. Zurzeit [[werden]] hier zwei neue Häuser [[gebaut]], und nächstes Jahr [[wird]] auch eine Schule [[öffnen]]. Leider [[werden]] auch die Mieten [[teurer]].")],
 "b1-nicht": [("+Der falsche Tag", "Ich habe Karim gestern [[nicht]] getroffen. Er ist [[nicht]] krank, er hat nur den Termin verwechselt. Wir wollten uns [[nicht]] am Dienstag treffen, [[sondern]] am Donnerstag. Ich verstehe ihn [[nicht]]!")],
 "b1-praeteritum-stark": [("+Der alte Koffer", "Eines Morgens [[fand]] Jonas auf der Treppe einen Koffer. Er [[nahm]] ihn mit nach oben und [[dachte]] lange nach. Am Abend [[kam]] eine alte Frau. Sie [[wusste]] sofort, wem er [[gehörte]].")],
 "b2-es": [("+Eine Diskussion", "In der Sitzung ging [[es]] um die Arbeitszeit. [[Es]] war klar, dass [[es]] keine einfache Lösung gibt. Trotzdem fanden [[es]] alle gut, offen zu sprechen. [[Es]] wurde bis spät diskutiert.")],
 "b2-dessen-deren": [("+Ein Haus, viele Berufe", "Im zweiten Stock wohnt ein Koch, [[dessen]] Restaurant weit bekannt ist. Neben ihm lebt eine Übersetzerin, [[deren]] Kunden aus aller Welt kommen. Unten gibt es zwei Studenten, [[deren]] Musik man oft hört.")],
})
def marks(p, s):
    out = []
    for m in re.finditer(p, s): out += [m.span(i) for i in range(1, (m.re.groups or 0) + 1) if m.group(i)] or [m.span()]
    out = sorted(set(out)); r = []
    for a in out:
        if not r or a[0] >= r[-1][1]: r.append(a)
    return r
def main():
    T = json.load(open(D / "reading.json"))["texts"]; f = D / "grammar.json"; J = json.load(open(f))
    BY = {t["id"]: t for t in T}
    for l in LV:
        used = {}
        for g in [x for x in J["topics"] if x["lv"] == l]:
            if g["id"] in OV:   # every hand-picked passage must really stand in its text
                g["pl"] = []
                for tid, m in OV[g["id"]]:
                    raw = m.replace("[[", "").replace("]]", "")
                    if tid[0] == "+": g["pl"].append({"t": tid[1:], "p": m}); continue
                    t = BY[tid]; low = lambda x: x[:1].lower() + x[1:]
                    if not any(raw in x or low(raw) in x for x in t["paras"]): raise SystemExit(f"{g['id']}: not in {tid}: {raw}")
                    g["pl"].append({"id": tid, "lv": t["lv"], "t": t["title"], "p": m + ("" if m[-1] in ".!?“" else " …")})
                continue
            p = R[g["id"]]; p = p[0] if isinstance(p, tuple) else p; C = []
            for t in T:
                d = LV.index(l) - LV.index(t["lv"])
                if d < 0 or d > 1: continue
                for pi, para in enumerate(t["paras"]):
                    S = SENT.split(para)
                    for i in range(len(S)):
                        for n in (2, 3):
                            if i + n > len(S): continue
                            w = " ".join(S[i:i + n]); m = marks(p, w); words = len(w.split())
                            if not m or words > 60 or words < 12: continue
                            kinds = len({w[a:b].lower() for a, b in m}); per = sum(bool(marks(p, x)) for x in S[i:i + n]) / n
                            C.append((per * 2 + min(kinds, 4) - max(0, words - 34) / 14 - d * .8 - used.get(t["id"], 0) * .5, t["id"], pi, i, n, w, m, t))
            C.sort(key=lambda c: -c[0]); pick = []
            for c in C:
                if c[1] not in [x[1] for x in pick]: pick.append(c)
                if len(pick) == 2: break
            g["pl"] = []
            for c in pick:
                used[c[1]] = used.get(c[1], 0) + 1; w = c[5]
                for a, b in reversed(c[6]): w = w[:a] + "[[" + w[a:b] + "]]" + w[b:]
                g["pl"].append({"id": c[1], "lv": c[7]["lv"], "t": c[7]["title"], "p": w})
            if "--show" in sys.argv: print(f"\n# {g['id']} {g['de']}" + ("  !!! NONE" if not pick else "")); [print("  ", x["id"], "|", x["p"]) for x in g["pl"]]
    if "--show" not in sys.argv: f.write_text(json.dumps(J, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
if __name__ == "__main__": main()
