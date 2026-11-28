"""ep212 – What does 'na ja' mean? | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(212, "uqhNQ7fiQSQ", "What Does 'Na ja' Mean in German? | Easy German", 297, ads=[(248, 297, "App plug and outro")])
K, G, P = "Cari", "Gast", "Passant/in"
c.U = [
 (K, "Hallo Leute, wir haben heute Besuch von einer Zuschauerin aus Kasachstan. Willkommen in Berlin!"), (G, "Dankeschön, ich freue mich sehr."), (K, "Wir stellen euch heute ein neues Wort im Deutschen vor, und dieses Wort heißt „na ja“. Los geht's!"),
 (G, "Was bedeutet der Ausdruck „na ja“?"), (P, "Das bedeutet so viel wie: Es ist okay."), (P, "Wenn man etwas nicht so ganz genau weiß, sagt man erst mal „na ja“. Nicht Nein und nicht Ja, so etwas dazwischen.", unc("Partly unclear")),
 (P, "Man benutzt das Wort „na ja“, wenn etwas nicht so gut ist, aber auch nicht so schlecht."), (P, "Eine Mischung aus Ja und Nein."), (P, "Na ja, das ist so: Es ist nicht Ja, es ist nicht Nein."),
 (K, "„Na ja“ ist eine Interjektion, also ein Ausrufewort. Mit einer Interjektion kann man eine Stimmung ausdrücken. Viele Leute haben gesagt, dass „na ja“ zwischen Ja und Nein liegt, und tatsächlich drückt man mit „na ja“ Zweifel aus."),
 (K, "Wenn man zum Beispiel eine Frage stellt und jemand antwortet mit „na ja“, dann sagt er damit, dass er nicht wirklich zustimmt, aber die Aussage auch nicht komplett ablehnt. – Ich kann sehr gut singen. – Na ja … – In Berlin ist das Wetter immer schön. – Na ja …"),
 (P, "„Na ja“ bedeutet so viel wie: vielleicht, mal schauen, wer weiß. Wenn man etwas vage ausdrücken möchte."),
 (K, "„Das Wetter ist echt schlecht.“ – „Na ja, was will man machen?“ Mit „na ja“ kann man eine Aussage relativieren. Das heißt, man setzt etwas in eine Perspektive und gibt sozusagen ein Gegenargument: Etwas ist entweder nicht so schlecht oder eben nicht so gut.", unc("Vulgar word softened")),
 (P, "„Schmeckt dir das Essen?“ – „Na ja.“ „Wie sehe ich in diesem Kleid aus?“ – „Na ja.“ So was in die Richtung.", unc("Partly unclear")),
 (P, "„Na ja“ heißt Ja, aber nicht richtig Ja. Man wägt ab. Kann man machen, muss man nicht."),
 (P, "Wenn man versuchen würde, „na ja“ mit einer Geste auszudrücken, dann würde ich am ehesten einfach mit den Schultern zucken."),
 (G, "Können Sie ein paar Beispiele geben?"), (P, "Wenn Sie mich fragen: „Wie geht es Ihnen?“, dann kann ich antworten: „Na ja.“ Das heißt: weder gut noch schlecht."),
 (P, "Oder wenn man sich verabredet hat und einer kommt zu spät und sagt: „Entschuldigung!“, dann sagt man: „Na ja, nicht so schlimm.“"),
 (K, "Und weißt du jetzt, was „na ja“ bedeutet?"), (G, "Na ja, eigentlich schon! Und ich habe viele nette Leute kennengelernt, das war eine tolle Erfahrung."), (K, "Dankeschön, das freut mich sehr. Wir hoffen, dass ihr jetzt auch wisst, was „na ja“ bedeutet."),
]
for a in [(0, "(whole video)", "(edited)", "Short video about 'na ja' with a viewer from Kazakhstan as guest interviewer. The automatic captions were of poor quality; text is reconstructed where clear. The guest's name is not given; a vulgar word is softened; the app plug is omitted.", "medium"),
          (43, "nur wasser zwischen zürich", "so etwas dazwischen", "ASR (uncertain)", "low"), (133, "beschissen", "echt schlecht", "Vulgar word softened", "high"), (172, "maxime einen neuen freund", "(omitted)", "Unintelligible", "low")]:
    c.log(*a)
vocab(c, """
Besuch haben | Ausdruck | to have a visitor | wir haben heute Besuch von einer Zuschauerin | Am Wochenende haben wir Besuch. | l=expression | g=Alltag
dazwischen | Adv. | in between | so etwas dazwischen | Die Wahrheit liegt irgendwo dazwischen. | g=Ort
Ausrufewort | Nomen | exclamation word | also ein Ausrufewort | „Oh!“ ist ein Ausrufewort. | a=das | p=die Ausrufewörter | l=extra | g=Grammatik
Stimmung | Nomen | mood | kann man eine Stimmung ausdrücken | Die Stimmung war super. | a=die | p=die Stimmungen | g=Gefühle
Zweifel | Nomen | doubt | drückt man mit „na ja“ Zweifel aus | Ich habe Zweifel an seiner Geschichte. | a=der | p=die Zweifel | g=Denken
zustimmen | Verb, trennbar | to agree | dass er nicht wirklich zustimmt | Ich stimme dir zu. | g=Meinung | f=stimmt zu – hat zugestimmt
ablehnen | Verb, trennbar | to reject | auch nicht komplett ablehnt | Sie hat das Angebot abgelehnt. | g=Meinung | f=lehnt ab – hat abgelehnt
Aussage | Nomen | statement | die Aussage | Diese Aussage stimmt nicht. | a=die | p=die Aussagen | g=Kommunikation
vage | Adj. | vague | Wenn man etwas vage ausdrücken möchte. | Seine Antwort war sehr vage. | g=Kommunikation
relativieren | Verb | to put into perspective, to qualify | kann man eine Aussage relativieren | Er relativiert seine Kritik. | l=extra | g=Kommunikation | f=relativiert – hat relativiert
Gegenargument | Nomen | counter-argument | ein Gegenargument | Hast du ein Gegenargument? | a=das | p=die Gegenargumente | g=Diskussion
abwägen | Verb, trennbar | to weigh up | Man wägt ab. | Ich wäge die Möglichkeiten ab. | g=Entscheidungen | f=wägt ab – hat abgewogen
Geste | Nomen | gesture | mit einer Geste auszudrücken | Das war eine nette Geste. | a=die | p=die Gesten | g=Kommunikation
mit den Schultern zucken | Ausdruck | to shrug | mit den Schultern zucken | Er zuckte nur mit den Schultern. | l=expression | g=Körpersprache
weder … noch | Konjunktion | neither … nor | weder gut noch schlecht | Ich trinke weder Kaffee noch Tee. | g=Grammatik
""")
c.grammar_lib("zweiteilige_konjunktionen", ["Das heißt: weder gut noch schlecht.", "Etwas ist entweder nicht so schlecht oder eben nicht so gut."],
 new=["Der Film war weder gut noch schlecht.", "Entweder kommst du mit, oder du bleibst hier.", "Na ja, das Essen war sowohl zu salzig als auch zu kalt."], title_en="weder … noch")
c.grammar_new("na_ja_redemittel", "Zweifel und Einschränkung mit „na ja“", "Expressing doubt and qualification with 'na ja'",
 "'Na ja' signals doubt, mild disagreement or a compromise. It often introduces a qualifying sentence ('Na ja, aber …'). Typical related expressions are 'Geht so', 'Es geht', 'Nicht so ganz' and 'Jein'.",
 [["Situation", "Reaktion"], ["Doubt", "Na ja … (I don't really agree.)"], ["Qualifying", "Na ja, aber … / Na ja, eigentlich …"], ["Resignation", "Na ja, was will man machen?"], ["Forgiving", "Na ja, nicht so schlimm."], ["So-so", "Na ja. / Geht so."]],
 ["Na ja, nicht so schlimm.", "Na ja, eigentlich schon!"],
 ["Na ja, das Wetter könnte besser sein.", "Na ja, aber der Preis ist hoch.", "Wie war die Prüfung? – Na ja, geht so."],
 "'Na ja' with a long, falling tone sounds sceptical. Said too often to a person's question about their appearance or cooking, it can sound impolite!",
 [("„Hat dir der Film gefallen?“ – (so-so) …", "Na ja, geht so."), ("Your friend is 10 minutes late and apologises. You forgive him: …", "Na ja, nicht so schlimm.")])
finish(c, title_de="Was bedeutet „na ja“?", title_en="What does 'na ja' mean in German?",
 hook="Not yes, not no – something in between: a viewer from Kazakhstan asks people in Berlin what 'na ja' means, and Cari explains how Germans use it to express doubt, put things into perspective and forgive small mistakes.",
 outcomes=[("Ich verstehe die Bedeutungen von „na ja“.", "I understand the meanings of 'na ja'."), ("Ich drücke Zweifel höflich aus.", "I express doubt politely."), ("Ich relativiere eine Aussage.", "I qualify a statement."), ("Ich benutze weder … noch.", "I use weder … noch.")],
 komm=["zweifeln", "relativieren", "reagieren"],
 intro="A viewer from Kazakhstan visits Berlin and asks passers-by what 'na ja' means.", speakers=[("Cari", "Easy German"), ("Gast", "viewer from Kazakhstan"), ("Passant/in", "passers-by")], fmt="Short word explainer with street voices.",
 before=["How do you say 'so-so' in your language?", "How do you show doubt without saying 'no'?", "Have you heard 'na ja'?"],
 viewing=[("Where does the guest come from?", "Kazakhstan", "Russia", "Ukraine", "Kasachstan"),
          ("What does 'na ja' mean, according to many people?", "Something between yes and no", "Definitely yes", "Definitely no", "zwischen Ja und Nein"),
          ("What do you express with 'na ja'?", "Doubt", "Joy", "Anger", "Zweifel"),
          ("What is Cari's example about singing?", "'I can sing very well.' – 'Na ja …'", "'I love singing.'", "'Let's sing!'", "singen"),
          ("What does 'relativieren' mean?", "To put something into perspective", "To relax", "To repeat", "Perspektive"),
          ("Which gesture fits 'na ja'?", "Shrugging the shoulders", "Nodding", "Waving", "Schultern"),
          ("What does 'Na ja' mean as an answer to 'Wie geht es Ihnen?'", "Neither good nor bad", "Very good", "Very bad", "weder gut noch schlecht"),
          ("What does one say to someone who is late and apologises?", "Na ja, nicht so schlimm.", "Na ja, geh nach Hause.", "Na ja, danke.", "nicht so schlimm")],
 tf=[("„Na ja“ bedeutet immer Ja.", False, "„Es ist nicht Ja, es ist nicht Nein.“", "nicht Ja"),
     ("Mit „na ja“ stimmt man nicht wirklich zu.", True, "„… dass er nicht wirklich zustimmt …“", "nicht wirklich zustimmt"),
     ("„Na ja“ ist eine Interjektion.", True, "„„Na ja“ ist eine Interjektion …“", "Interjektion"),
     ("Der Gast hat keine netten Leute kennengelernt.", False, "„… ich habe viele nette Leute kennengelernt …“", "viele nette Leute")],
 dialogues=[("Wie war's?", "Unter Freunden. / Among friends.", """Lukas: Wie war dein Wochenende?
Hanna: Na ja, geht so. Es hat die ganze Zeit geregnet.
Lukas: Na ja, was will man machen?
Hanna: Eben. Nächstes Wochenende wird bestimmt besser."""),
  ("Zu spät", "Vor dem Kino. / Outside the cinema.", """Ben: Entschuldigung, ich bin zehn Minuten zu spät!
Ella: Na ja, nicht so schlimm. Der Film hat noch nicht angefangen.
Ben: Hast du schon Karten?
Ella: Ja – weder Popcorn noch Getränke, aber Karten!""")],
 open_task="Schreiben Sie fünf kurze Mini-Dialoge, in denen jemand mit „na ja“ antwortet. Was bedeutet „na ja“ jeweils (Zweifel, geht so, Verzeihen, Resignation)?",
 model="1) „Ist das Restaurant gut?“ – „Na ja, das Essen ist okay, aber teuer.“ (Einschränkung) 2) „Ich bin der beste Fußballer der Welt!“ – „Na ja …“ (Zweifel) 3) „Wie geht's?“ – „Na ja, geht so.“ (weder gut noch schlecht) 4) „Sorry, ich habe dein Buch vergessen.“ – „Na ja, nicht so schlimm.“ (Verzeihen) 5) „Es regnet schon wieder.“ – „Na ja, was will man machen?“ (Resignation)",
 mission="Benutzen Sie diese Woche „na ja“ in einem Gespräch auf Deutsch – und achten Sie auf die Reaktion Ihres Gesprächspartners.", starters=["Na ja, …", "Na ja, aber …", "Na ja, geht so.", "Weder … noch …", "Na ja, was will man machen?"],
 memo=["Wann sagen Sie „na ja“?", "Wie drücken Sie in Ihrer Sprache Zweifel aus?", "Welche Geste passt zu „na ja“?", "Kennen Sie andere Wörter wie „na ja“?"],
 culture=("Na ja, tja, jein", "German has several small words for 'something in between': 'na ja' (doubt, so-so), 'tja' (resignation: 'well, what can you do?'), 'jein' (yes and no) and 'geht so' (so-so). They are very typical of spoken German and are often accompanied by a shrug. In writing, both 'na ja' and 'naja' are common; the official spelling is 'na ja'."),
 pron="melodie", pron_items=[("Na ja …", "lang, fallend"), ("Na ja, geht so.", "fallend"), ("Na ja, nicht so schlimm.", "freundlich, fallend"), ("Na ja?", "steigend: Wirklich?")])
