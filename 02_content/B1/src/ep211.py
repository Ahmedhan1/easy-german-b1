"""ep211 – What does 'ach' mean? | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(211, "T-AtG9BvwHg", "What Does 'Ach' Mean in German? | Easy German", 299, ads=[(108, 131, "App plug"), (255, 299, "App plug and outro")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (J, "Ach ja! Heute versuchen wir zu enträtseln, was der Ausdruck „ach“ im Deutschen eigentlich bedeutet."), (P, "Das ist eine prima Idee!", unc("Partly unclear")),
 (P, "„Ach“ sagt man eigentlich, wenn man erstaunt ist. Oder wenn man etwas hört, wo man sagt: Das ist aber komisch. Wo man selbst noch nicht klar ist.", unc("ASR poor; partly reconstructed")),
 (P, "Man kann seufzen, zur Erleichterung. Man kann jemanden bedauern."), (J, "Gut. Was sagen wir noch zu „ach“?"), (P, "Sich wundern. Ach!"),
 (J, "Und was sagt man, wenn man sich freut, mit „ach“?"), (P, "„Ach, ist das schön!“ Wenn man etwas sehr, sehr gut findet."), (J, "Geben Sie mir ein paar Beispiele.", unc("Partly unclear")),
 (K, "„Ach“ ist eine Interjektion und hat tatsächlich mehrere Bedeutungen. „Ach“ kann zum Beispiel Ärger ausdrücken."), (J, "Ich habe meine Handschuhe vergessen. Ach Mist!", unc("Mild swear word softened")),
 (K, "„Ach“ kann auch Verwunderung oder Überraschung ausdrücken. – Cari, wusstest du, dass die Erde rund ist? – Ach so? Ich dachte, die Erde wäre eine Scheibe!", unc("Ironic example")),
 (K, "Cari, wusstest du, dass Fliegen schlecht für die Umwelt ist? – Ach ja? Das habe ich ja noch nie gehört!", unc("Ironic example")),
 (P, "„Ach Gott“ zum Beispiel, oder „Ach herrje“. „Ach herrje“ sagt man, wenn mal etwas schiefgelaufen ist. Das kommt von „Herr Jesus“, ist mir jetzt eingefallen. Ein religiöser Ausruf.", unc("Partly unclear")),
 (J, "Was sagen Sie, wenn Sie enttäuscht sind?"), (P, "Ich würde wahrscheinlich „schade“ sagen. Oder „Ach, schade!“"),
 (P, "Wenn ich „ach“ sage, ist es meistens, wenn ich irgendwas verstanden habe, was der andere gesagt hat: „Ach so!“ Oder: „Ach ja!“ Das kann tatsächlich viele Bedeutungen haben."),
 (K, "Mit „ach“ kann man auch Abwertung ausdrücken oder zeigen, dass etwas nicht so wichtig ist. – Cari, ich brauche schon wieder eine neue Gitarre! – Ach, Quatsch!", unc("Reply partly unclear")),
 (K, "Und „ach“ kann auch resigniert sein, aber manchmal auch positiv. – Jetzt habe ich meine Handschuhe vergessen und bin auch noch in eine Pfütze getreten. – Ach je!", unc("Example partly reconstructed")),
 (P, "Und wenn man sich ärgert: „Ach, das ist aber ärgerlich!“ Das kann man auch sagen, aber das macht man selten. Ich jedenfalls."),
 (P, "Wenn man sich freut und wenn man fassungslos ist über das, was passiert.", unc("Partly unclear")),
 (K, "Wir hoffen, ihr wisst jetzt, wie man „ach“ im Deutschen benutzt und was es bedeutet. Und uns würde interessieren: Gibt es dieses Wort auch in euren Sprachen? Schreibt uns mal einen Kommentar dazu."),
]
for a in [(0, "(whole video)", "(edited)", "Short video about the interjection 'ach' with street voices. The automatic captions were of poor quality (lower case, many errors); text is reconstructed where clear and marked as uncertain elsewhere. App plugs omitted.", "medium"),
          (0, "achim deutschen", "„ach“ im Deutschen", "ASR", "high"), (84, "ach verdammt", "Ach Mist!", "Mild swear word softened", "high"), (91, "wärme scheibe", "eine Scheibe", "ASR", "medium"), (218, "in die hinterste getreten", "in eine Pfütze getreten", "ASR (uncertain)", "low")]:
    c.log(*a)
vocab(c, """
enträtseln | Verb | to decipher, to solve | Heute versuchen wir zu enträtseln | Wir enträtseln das Geheimnis. | l=extra | g=Denken | f=enträtselt – hat enträtselt
Ausdruck | Nomen | expression | was der Ausdruck „ach“ im Deutschen eigentlich bedeutet | Das ist ein typischer Ausdruck. | a=der | p=die Ausdrücke | g=Sprache
erstaunt | Adj. | astonished | wenn man erstaunt ist | Sie war erstaunt über die Nachricht. | g=Gefühle
seufzen | Verb | to sigh | Man kann seufzen | Er seufzt tief. | g=Gefühle | f=seufzt – hat geseufzt
Erleichterung | Nomen | relief | zur Erleichterung | Zu meiner Erleichterung war alles gut. | a=die | p=die Erleichterungen | g=Gefühle
bedauern | Verb | to feel sorry for, to regret | Man kann jemanden bedauern. | Ich bedauere das sehr. | g=Gefühle | f=bedauert – hat bedauert
sich wundern | Verb | to be surprised, to wonder | Sich wundern. | Ich wundere mich über sein Verhalten. | g=Gefühle | f=wundert sich – hat sich gewundert
Interjektion | Nomen | interjection | „Ach“ ist eine Interjektion | „Oh“ und „au“ sind Interjektionen. | a=die | p=die Interjektionen | l=extra | g=Grammatik
Verwunderung | Nomen | astonishment | Verwunderung oder Überraschung | Zu meiner Verwunderung kam er pünktlich. | a=die | p=(kein Plural) | l=extra | g=Gefühle
schiefgehen | Verb, trennbar | to go wrong | wenn mal etwas schiefgelaufen ist | Hoffentlich geht nichts schief! | g=Probleme | f=geht schief – ist schiefgegangen
enttäuscht | Adj. | disappointed | wenn Sie enttäuscht sind | Ich bin enttäuscht von dir. | g=Gefühle
Abwertung | Nomen | depreciation, dismissal | Abwertung ausdrücken | Das klingt nach Abwertung. | a=die | p=die Abwertungen | l=extra | g=Kommunikation
resigniert | Adj. | resigned | „ach“ kann auch resigniert sein | Sie zuckte resigniert mit den Schultern. | l=extra | g=Gefühle
ärgerlich | Adj. | annoying | das ist aber ärgerlich | Das ist wirklich ärgerlich! | g=Gefühle
fassungslos | Adj. | stunned, speechless | wenn man fassungslos ist | Wir waren fassungslos. | g=Gefühle
""")
c.grammar_new("interjektion_ach", "Die Interjektion „ach“", "The interjection 'ach'",
 "'Ach' is a short exclamation (Interjektion) that shows a feeling. Its meaning depends on the combination and the intonation. It stands outside the sentence and does not change the word order.",
 [["Ausdruck", "Bedeutung"], ["Ach so!", "Now I understand."], ["Ach ja?", "Really? (surprise, often ironic)"], ["Ach, ist das schön!", "joy, admiration"], ["Ach, schade.", "disappointment"], ["Ach herrje! / Ach je!", "something went wrong, pity"], ["Ach, Quatsch!", "dismissal: that's not important / nonsense"], ["Ach Mist!", "annoyance"]],
 ["„Ach, ist das schön!“", "„Ach, schade!“"],
 ["Ach so, jetzt verstehe ich!", "Ach ja? Das wusste ich nicht.", "Ach je, dein Handy ist kaputt?"],
 "'Ach so' (understanding) is pronounced short and falling; 'Ach so?' with rising intonation is a surprised question.",
 [("Your friend explains a word you didn't understand. You say: …", "Ach so!"), ("Your friend tells you he lost his wallet. You say: …", "Ach je! / Ach herrje!")])
finish(c, title_de="Was bedeutet „ach“?", title_en="What does 'ach' mean in German?",
 hook="Ach so! Ach ja? Ach herrje! Ach, ist das schön! The tiny word 'ach' can express understanding, surprise, joy, annoyance, pity and resignation. People in Berlin explain when they use it.",
 outcomes=[("Ich verstehe verschiedene Bedeutungen von „ach“.", "I understand the different meanings of 'ach'."), ("Ich reagiere spontan mit Interjektionen.", "I react spontaneously with interjections."), ("Ich drücke Überraschung, Freude und Ärger aus.", "I express surprise, joy and annoyance."), ("Ich achte auf die Intonation.", "I pay attention to intonation.")],
 komm=["reagieren", "Gefühle ausdrücken", "Verständnis signalisieren"],
 intro="A short episode: Janusch asks people what 'ach' means, and Cari shows examples.", speakers=[("Cari", "Easy German"), ("Janusch", "interviewer"), ("Passant/in", "passers-by")], fmt="Short word explainer with street voices.",
 before=["Do you use short words like 'oh' or 'ah' in your language?", "How do you show surprise?", "Have you heard 'ach so' before?"],
 viewing=[("When do people say 'ach', according to the first answer?", "When they're astonished", "When they're hungry", "When they're tired", "erstaunt"),
          ("What can you do with 'ach'?", "Sigh with relief, feel sorry for someone", "Count", "Order food", "seufzen"),
          ("What is 'ach' grammatically?", "An interjection", "A verb", "A noun", "Interjektion"),
          ("What does 'Ach herrje' come from?", "'Herr Jesus'", "'Herr Je'", "A name", "Herr Jesus"),
          ("When does one woman say 'ach' most often?", "When she has understood something", "When she's angry", "When she's sad", "verstanden"),
          ("What does Janusch need again?", "A new guitar", "New gloves", "A new phone", "Gitarre"),
          ("What did Janusch forget?", "His gloves", "His keys", "His hat", "Handschuhe"),
          ("What do Cari and Janusch ask at the end?", "Whether the word exists in our languages", "To buy an app", "To visit Berlin", "euren Sprachen")],
 tf=[("„Ach“ hat nur eine Bedeutung.", False, "„… hat tatsächlich mehrere Bedeutungen.“", "mehrere Bedeutungen"),
     ("Mit „ach“ kann man Ärger ausdrücken.", True, "„„Ach“ kann zum Beispiel Ärger ausdrücken.“", "Ärger ausdrücken"),
     ("„Ach, ist das schön!“ drückt Freude aus.", True, "„Wenn man etwas sehr, sehr gut findet.“", "sehr, sehr gut"),
     ("„Ach, das ist aber ärgerlich!“ sagt eine Frau sehr oft.", False, "„… aber das macht man selten.“", "selten")],
 dialogues=[("Ach so!", "Im Deutschkurs. / In German class.", """Lehrerin: „Jein“ ist eine Mischung aus Ja und Nein.
Kursteilnehmer: Ach so! Jetzt verstehe ich.
Lehrerin: Und „ach“ allein?
Kursteilnehmer: Ach, das ist kompliziert!"""),
  ("Ach je!", "Unter Freunden. / Among friends.", """Mia: Ich habe den Zug verpasst.
Tom: Ach je! Und jetzt?
Mia: Der nächste kommt in zwei Stunden.
Tom: Ach, Quatsch – ich hole dich mit dem Auto ab!""")],
 open_task="Gibt es in Ihrer Sprache ein Wort wie „ach“? Wann benutzen Sie es? Schreiben Sie drei kurze Situationen auf Deutsch und reagieren Sie jeweils mit einer Form von „ach“.",
 model="In meiner Sprache sagen wir oft „ah“, wenn wir etwas verstehen, und „oh“, wenn wir überrascht sind. Auf Deutsch würde ich so reagieren: Meine Kollegin erklärt mir, wo der Drucker steht. Ich sage: „Ach so, danke!“ Mein Freund erzählt, dass sein Fahrrad gestohlen wurde. Ich sage: „Ach je, das tut mir leid!“ Meine Mutter schickt mir ein Foto vom Meer. Ich schreibe: „Ach, ist das schön!“",
 mission="Hören Sie diese Woche bewusst auf Interjektionen in deutschen Videos (ach, oh, na ja, tja, hm). Notieren Sie, in welcher Situation sie vorkommen.", starters=["Ach so, …", "Ach ja?", "Ach je, …", "Ach, ist das …!", "In meiner Sprache sagt man …"],
 memo=["Wann sagen Sie „ach so“?", "Wie drücken Sie Überraschung aus?", "Welche Interjektionen kennen Sie?", "Was sagen Sie, wenn etwas schiefgeht?"],
 culture=("Kleine Wörter, große Wirkung", "Spoken German is full of short interjections and particles: 'ach', 'na ja', 'tja', 'naja', 'hm', 'ne?', 'doch'. They carry a lot of emotional meaning and make speech sound natural. Learners often understand every word in a sentence but miss the tone these little words create. 'Ach herrje' is an old, slightly humorous exclamation from 'Herr Jesus'; similar religious exclamations are 'Oh Gott!' and 'Mein Gott!' – used by most Germans without any religious meaning."),
 pron="ch", pron_items=[("ach", "ach-Laut, hinten"), ("Ach so!", "kurz, fallend"), ("Ach ja?", "steigend"), ("Ach je!", "ach + je")])
