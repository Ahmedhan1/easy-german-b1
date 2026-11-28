"""ep203 – How do you say no? (street interviews) | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(203, "NgWov1ntSh4", "How Do Germans Say No? | Easy German", 800, ads=[(400, 495, "Sponsor segment (tutoring platform)"), (777, 800, "Membership plug and outro")])
K, P = "Cari", "Passant/in"
c.U = [
 (K, "Nein. Dieses kleine Wörtchen fällt mir manchmal ganz schön schwer auszusprechen, und deswegen werde ich heute hier in Berlin die Leute fragen, wie sie im Alltag Nein sagen. Los geht's!"),
 (K, "Wann hast du zum letzten Mal Nein zu etwas gesagt?"), (P, "Gestern erst, zu einer Verabredung. Ich hatte keine Lust darauf, ganz ehrlich."), (K, "Und wie war das? Wie wurdest du gefragt, und wie hast du geantwortet?"), (P, "Ich wurde angerufen und habe einfach geantwortet, dass ich keine Lust habe. Ehrlich sein."), (K, "Und wie war die Reaktion?"), (P, "Völlig in Ordnung. Unter Freunden nimmt man das auch mal hin."),
 (K, "Wann war das letzte Mal, dass du Nein zu jemandem gesagt hast?"), (P, "Heute mehrmals."), (K, "Sag mal ein Beispiel."), (P, "Er wollte heute irgendwie mit mir zu einem verlassenen Ort gehen, zu den Beelitzer Heilstätten. Da habe ich Nein gesagt: „Nein, da habe ich keine Lust drauf.“", unc("Slang softened")),
 (P, "Vorhin erst, auf der Arbeit. Ich wurde gefragt, ob ich etwas mache, was ich nicht gerne machen wollte. Da habe ich Nein gesagt."), (K, "War das keine Arbeitsanweisung? Auf der Arbeit muss man ja manchmal Ja sagen."), (P, "Nee, das war keine Arbeitsanweisung. Einfach: Nein, ich brauche es nicht, ich will es nicht. Alles gut."),
 (P, "Gestern im Teammeeting habe ich Nein gesagt, als man mir vorgeschlagen hat, etwas an meiner Arbeitsweise zu verändern, was für mich technisch keinen Sinn macht. Ich habe gesagt: „Nein, lass uns bitte andere Wege suchen, um es so beizubehalten, wie es passt.“"),
 (P, "Ich wurde gefragt, ob ich eine Theaterkarte nutzen wollte, die mich nichts kosten würde. Aber da ich schon eine Verabredung hatte, habe ich gesagt: „Nein, ich verzichte auf die Theaterkarte.“"),
 (P, "Wann habe ich zum letzten Mal Nein gesagt? „Wollen Sie eine Fahrkarte kaufen?“ – „Nein.“"), (K, "Wer wollte Ihnen denn eine Fahrkarte verkaufen?"), (P, "Der Fahrkartenautomat."),
 (P, "Ich erinnere mich nicht mehr. Ich sage immer Ja. Ich bin die Ja-Sagerin."), (K, "Oh nein! Wie lebt es sich als Ja-Sagerin?"), (P, "Sehr schwer, weil man manchmal Nein sagen sollte, also Grenzen setzen. Und das merkt man erst später."), (K, "Und wieso fällt dir das so schwer?"), (P, "Ich bin einfach so erzogen. Ich wollte immer, dass die Menschen mich mögen."),
 (P, "Nein sagen fällt immer erst mal schwer. Ich bin eher ein Ja-Sager. Letztens gab es ein Jobangebot, das ich nicht machen wollte, und ich konnte nicht Nein sagen, sondern habe Ja gesagt."), (K, "Moment, erklär mir das noch mal von vorne."),
 (P, "Es ging um eine Theaterperformance, bei der ich eigentlich im Hintergrund sein und choreografisch arbeiten sollte. Aber sie haben mich als Performer gefragt, und dann konnte ich nicht Nein sagen und habe Ja gesagt."),
 (K, "Wie sind wir denn so als Deutsche? Sind wir gut im Neinsagen oder schlecht?"), (P, "Schlecht. Ich glaube auch, schlecht. Nur Japaner sind, glaube ich, noch schlechter als wir."),
 (K, "Diese Frage kommt von einer japanischen Zuschauerin. Sie hat gefragt: „Mir fällt es so schwer, Nein zu sagen, weil wir das in Japan nicht machen.“ Und du sagst, wir sind da ähnlich wie die Japaner? Wir sind doch angeblich so direkt."), (P, "Die japanische Mitbewohnerin sagt öfter Nein als ich, weil sie sich daran gewöhnt hat, dass es auch eine Welt gibt, in der man das machen kann. In unserer WG."),
 (K, "Glaubst du, dass wir Deutschen eher gut oder eher schlecht im Neinsagen sind?"), (P, "Ich glaube, eher schlecht. Die meisten aus meiner Familie sagen immer Ja und wollen immer allen helfen. Ich komme vom Dorf, da freut man sich immer, wenn der Nachbar mal rüberguckt und fragt: „Wie geht's dir? Hast du mal Zeit, mir kurz zu helfen?“ – „Na klar, ich komme rüber!“", unc("Partly unclear")),
 (P, "Wir Deutschen sagen, glaube ich, ziemlich gerne Nein. Lieber Nein als Ja, wäre meine Auffassung."),
 (P, "Ich glaube, die Berliner sind ganz gut im Neinsagen. Es gibt vielleicht andere Gegenden, wo es schwerer fällt, aber ich glaube, die Deutschen können ganz gut Nein sagen."), (K, "Aber wir Berliner sind auch dafür bekannt, unfreundlich zu sein. Hängt das zusammen?"),
 (K, "Du bist aus Slowenien nach Deutschland gezogen. Wie sind denn die Deutschen? Sind wir gut oder schlecht im Neinsagen?"), (P, "Ich würde sagen, gut. Die Deutschen sind direkter und achten nicht auf die Gefühle von anderen. Sie sagen einfach direkt Nein oder Ja. So empfinde ich das.", unc("Grammar smoothed")),
 (P, "Ich glaube, wir achten schon darauf. Deutschland ist ja super unterschiedlich. Zwischen Berlin und München ist ein riesiger Unterschied. Ich glaube schon, dass wir darauf achten, die andere Person nicht zu verletzen, und eher eine Ausrede oder eine Lüge dazwischenschieben. Aber wir sollten viel authentischer sein, zu uns stehen und die Wahrheit sagen."),
 (P, "Ich glaube, wir sind bei der Arbeit eher Ja-Sager. Ich habe das Gefühl, wir haben immer so einen Druck, dass wir alles machen und immer durchziehen und stark sein müssen. Privat dagegen habe ich das Gefühl, dass die Leute häufiger Ja sagen könnten, dass sie ein bisschen lebensfreudiger sein und mehr Möglichkeiten nutzen könnten."),
 (K, "Und jetzt ein kleines Rollenspiel. Ich bin jetzt dein Kollege und möchte heute Abend mit dir was trinken gehen. Du hast eigentlich gar nichts vor, du hättest Zeit, aber du hast einfach keine Lust. Hey, hast du Lust, heute Abend nach der Arbeit mit mir was trinken zu gehen?", unc("Drink softened; slang softened")),
 (P, "Sehr gerne, mein Lieber, aber ich bin heute sehr kaputt und will mich nach der Arbeit nur ausruhen. Deswegen lass uns das gerne auf nächste Woche verschieben."), (K, "Wow, das kam wie aus der Pistole geschossen! Ein höfliches, aber direktes, klares, ehrliches Nein."),
 (K, "Ich bin jetzt der Kollege. Ich habe so ein Herzensprojekt, und es würde mir wirklich ungemein helfen, wenn du eine Stunde länger bleiben könntest. Kannst du mir heute Nachmittag helfen? Es wäre mir wirklich wichtig."), (P, "Nein."), (K, "So würdest du das sagen?"), (P, "Ich habe so oft Ja gesagt, dass ich mittlerweile Nein sagen würde."),
 (P, "Ich würde mittlerweile sagen: „Ich muss mir das kurz überlegen“, und dann würde ich zurückkommen und Nein sagen."),
 (K, "Und jetzt im Arbeitskontext: Ich bin mal kurz dein Chef. Hey, kannst du heute spontan einspringen? Wir brauchen dringend Hilfe. Es wäre wirklich wichtig."), (P, "Nee, ich kann leider nicht. Das war's."), (K, "Direkt raus. Viele Leute finden das nicht so leicht. Was ist dein Geheimnis?"), (P, "Ich höre einfach auf mich selbst. Wenn es mir nicht guttut, dann bringt es mir auch nichts, Ja zu sagen. Das muss man lernen."),
 (K, "Wie sagen Sie zum Chef Nein?"), (P, "Dass es mir leidtut, dass ich noch einen Termin habe. Ich kann leider nicht. Gerne an einem anderen Tag, aber wenn ich einen Termin habe, geht's nicht. Ich kann mir die Zeit nicht aus den Rippen schneiden."),
 (K, "Und im privaten Bereich: Angenommen, wir sind befreundet, und ich lade dich ein: Lass uns heute Abend ins Kino gehen. Du hast eigentlich Zeit, aber einfach keine Lust. Wie würdest du mir absagen?"),
 (P, "Ich würde immer auch eine Alternative zeigen und so etwas sagen wie: „Hey Anna, gerade passt es bei mir nicht. Ich brauche gerade ein bisschen mehr Zeit für mich. Wie wäre es, wenn wir in zwei Wochen einen Kaffee zusammen trinken?“ Also immer auch eine andere Option aufzeigen. Zeigen, dass es nicht an der Person liegt, sondern eher am Moment, in dem es nicht passt."),
 (K, "Ich ziehe am Wochenende um und habe bis jetzt nur zwei Leute, die mir helfen. Kannst du mir bitte beim Umzug helfen?"), (P, "Leider nicht. Tut mir echt leid. Ich habe selbst noch Arbeit zu tun. Ich muss mein Haus aufräumen und noch Einkäufe machen. Tut mir wirklich leid."), (K, "Ist es glaubwürdig? Das hat ganz gut geklappt!"),
 (K, "Kannst du uns noch einen Tipp mitgeben, wie wir einfach Nein sagen können?"), (P, "Ich würde mich immer selbst hinterfragen, ob ein Ja mir guttun würde, ob ich Kapazitäten dafür habe und ob ich es wirklich fühle. Man muss mehr auf sich selbst hören und nicht so ein People-Pleaser sein."), (K, "Wie heißt das auf Deutsch?"), (P, "Jemand, der es allen recht machen will."),
 (P, "Man redet einfach drum herum: „Im Moment passt es mir nicht. Vielleicht ein andermal. Jetzt gerade nicht. Ich habe keine Zeit.“"),
 (P, "Ich wäge ab, und dann sage ich entweder: „Mach das selber“, oder ich sage: „Jein.“"), (K, "Jein: Das ist ein gutes deutsches Wort, die Mischung aus Ja und Nein. Und wie kann man es noch ausdrücken, wenn man diplomatisch sein möchte?"), (P, "Weiß ich nicht. Ich bin nicht verlogen. Ich kann ja sagen, ich habe keine Lust, wenn ich keine Lust habe."),
 (K, "Jetzt möchte ich von euch wissen: Welche Tipps habt ihr zum Neinsagen, und wie funktioniert das in euren Heimatländern? Schreibt mal einen Kommentar."),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews about saying no, with role plays. Passers-by are not named. Slang ('keinen Bock') softened; an invitation to drink beer changed to 'was trinken gehen'; the sponsor segment and membership plug are omitted.", "high"),
          (36, "nennt man es auch mal hin", "nimmt man das auch mal hin", "ASR", "high"), (55, "hstätte belitz", "Beelitzer Heilstätten", "ASR", "high"), (65, "keinen bock", "keine Lust", "Slang softened", "high"), (497, "ein bierchen / ein bier", "was trinken", "Alcohol reference softened", "high"), (616, "aus dem ritten", "aus den Rippen", "ASR", "high"), (724, "ich wege ab", "Ich wäge ab", "ASR", "high")]:
    c.log(*a)
vocab(c, """
Verabredung | Nomen | appointment, date | zu einer Verabredung | Ich habe heute Abend eine Verabredung. | a=die | p=die Verabredungen | g=Freizeit
hinnehmen | Verb, trennbar | to accept, to put up with | Unter Freunden nimmt man das auch mal hin. | Das nehme ich nicht hin! | g=Beziehungen | f=nimmt hin – hat hingenommen
Arbeitsanweisung | Nomen | work instruction | War das keine Arbeitsanweisung? | Der Chef gibt eine klare Arbeitsanweisung. | a=die | p=die Arbeitsanweisungen | l=extra | g=Arbeit
beibehalten | Verb, trennbar | to keep, to maintain | um es so beizubehalten | Wir behalten die alte Methode bei. | g=Arbeit | f=behält bei – hat beibehalten
verzichten auf | Verb | to do without, to decline | ich verzichte auf die Theaterkarte | Ich verzichte auf Zucker. | g=Entscheidungen | f=verzichtet – hat verzichtet
Grenzen setzen | Ausdruck | to set boundaries | also Grenzen setzen | Man muss lernen, Grenzen zu setzen. | l=expression | g=Beziehungen
erziehen | Verb | to bring up, to raise | Ich bin einfach so erzogen. | Sie erziehen ihre Kinder streng. | g=Familie | f=erzieht – hat erzogen
angeblich | Adv. | supposedly | Wir sind doch angeblich so direkt. | Er ist angeblich krank. | g=Kommunikation
Auffassung | Nomen | view, opinion | wäre meine Auffassung | Ich bin anderer Auffassung. | a=die | p=die Auffassungen | g=Meinung
verletzen | Verb | to hurt | die andere Person nicht zu verletzen | Ich wollte dich nicht verletzen. | g=Gefühle | f=verletzt – hat verletzt
Ausrede | Nomen | excuse | eine Ausrede oder eine Lüge | Das ist doch nur eine Ausrede! | a=die | p=die Ausreden | g=Kommunikation
zu sich stehen | Ausdruck | to stand by oneself | zu uns stehen und die Wahrheit sagen | Steh zu dir! | l=expression | g=Persönlichkeit
verschieben | Verb | to postpone | lass uns das gerne auf nächste Woche verschieben | Wir müssen das Treffen verschieben. | g=Planen | f=verschiebt – hat verschoben
wie aus der Pistole geschossen | Ausdruck | instantly, without hesitation | das kam wie aus der Pistole geschossen | Sie antwortete wie aus der Pistole geschossen. | l=expression | g=Kommunikation
Herzensprojekt | Nomen | pet project, labour of love | Ich habe so ein Herzensprojekt | Das Buch ist mein Herzensprojekt. | a=das | p=die Herzensprojekte | l=extra | g=Arbeit
einspringen | Verb, trennbar | to step in, to fill in | kannst du heute spontan einspringen | Kannst du morgen für mich einspringen? | g=Arbeit | f=springt ein – ist eingesprungen
absagen | Verb, trennbar | to cancel, to decline | Wie würdest du mir absagen? | Ich muss den Termin leider absagen. | g=Planen | f=sagt ab – hat abgesagt
an jemandem liegen | Ausdruck | to be because of sb | dass es nicht an der Person liegt | Es liegt nicht an dir. | l=expression | g=Beziehungen
glaubwürdig | Adj. | credible | Ist es glaubwürdig | Seine Geschichte ist nicht glaubwürdig. | g=Kommunikation
Kapazitäten | Nomen | capacity | ob ich Kapazitäten dafür habe | Ich habe gerade keine Kapazitäten. | a=die | p=die Kapazitäten (Pl.) | g=Arbeit
es allen recht machen | Ausdruck | to please everybody | Jemand, der es allen recht machen will. | Man kann es nicht allen recht machen. | l=expression | g=Persönlichkeit
abwägen | Verb, trennbar | to weigh up | Ich wäge ab | Wir wägen die Vor- und Nachteile ab. | g=Entscheidungen | f=wägt ab – hat abgewogen
Jein | Partikel | yes and no | oder ich sage: „Jein.“ | Gefällt dir der Film? – Jein. | l=extra | g=Kommunikation
verlogen | Adj. | dishonest, mendacious | Ich bin nicht verlogen. | Das finde ich verlogen. | g=Charakter
""")
c.grammar_new("absagen_redemittel", "Höflich Nein sagen", "Saying no politely",
 "A polite 'no' usually has three parts: (1) thanks or appreciation, (2) a short reason or 'leider', (3) an alternative. Konjunktiv II (würde, könnte, wäre) makes it softer. Very direct forms ('Nein.', 'Geht nicht.') are acceptable among friends or colleagues, but can sound rude to strangers.",
 [["Teil", "Redemittel"], ["Dank", "Danke für die Einladung! / Sehr gerne, aber …"], ["Grund", "Leider kann ich nicht. / Gerade passt es mir nicht. / Ich habe schon einen Termin."], ["Alternative", "Wie wäre es nächste Woche? / Lass uns das verschieben. / Vielleicht ein andermal."], ["direkt", "Nein. / Geht nicht. / Ich habe keine Lust."]],
 ["lass uns das gerne auf nächste Woche verschieben", "Leider nicht. Tut mir echt leid."],
 ["Danke, aber heute schaffe ich es leider nicht.", "Das klingt toll, aber ich habe schon etwas vor. Wie wäre es am Samstag?", "Ich würde gern helfen, aber ich habe gerade keine Kapazitäten."],
 "'Ich kann nicht' is not always enough – in German, a brief honest reason is appreciated more than a long excuse.",
 [("Make it polite: 'Nein, ich komme nicht.'", "Danke für die Einladung, aber ich kann leider nicht."), ("Add an alternative: 'Heute passt es nicht.'", "Wie wäre es nächste Woche?")])
c.grammar_lib("konj2_modal", ["wenn du eine Stunde länger bleiben könntest", "ob ein Ja mir guttun würde"],
 new=["Könntest du mir kurz helfen?", "Würdest du am Samstag einspringen?", "Hättest du morgen Zeit?"], title_en="Könntest du …?")
finish(c, title_de="Wie sagt man Nein?", title_en="How do Germans say no?",
 hook="Are Germans good at saying no – or secret people-pleasers? In Berlin, Cari asks people when they last said no, why it's sometimes so hard, and tests them in role plays with colleagues, bosses and friends.",
 outcomes=[("Ich lehne höflich ab und biete eine Alternative an.", "I decline politely and offer an alternative."), ("Ich erzähle, wann ich Nein gesagt habe.", "I tell when I said no."), ("Ich spreche über Direktheit in Kulturen.", "I talk about directness in cultures."), ("Ich bitte höflich mit Konjunktiv II.", "I ask politely using Konjunktiv II.")],
 komm=["ablehnen", "absagen", "eine Alternative vorschlagen"],
 intro="Cari asks people in Berlin how they say no in everyday life and does role plays with them.", speakers=[("Cari", "interviewer"), ("Passant/in", "passers-by")], fmt="Street interviews with role plays.",
 before=["When did you last say no?", "Is it easy for you to say no?", "Are people in your country direct?"],
 viewing=[("Why did one man cancel a meeting?", "He didn't feel like it", "He was ill", "He had to work", "keine Lust"),
          ("What did one woman decline?", "A free theatre ticket", "A job", "A dinner", "Theaterkarte"),
          ("Why is it hard for the 'Ja-Sagerin' to say no?", "She wants people to like her", "She's afraid of her boss", "She's shy", "mögen"),
          ("Who says no more often in one flat share?", "The Japanese flatmate", "The German flatmate", "Nobody", "japanische Mitbewohnerin"),
          ("Where is one person from?", "Slovenia", "Japan", "Poland", "Slowenien"),
          ("What does one man always add when he says no?", "An alternative", "A long excuse", "A joke", "Alternative"),
          ("What is a 'People-Pleaser' in German?", "Someone who wants to please everybody", "A polite person", "A liar", "allen recht machen"),
          ("What does 'Jein' mean?", "A mix of yes and no", "Never", "Of course", "Mischung aus Ja und Nein")],
 tf=[("Ein Mann hat Nein zu einem Fahrkartenautomaten gesagt.", True, "„Der Fahrkartenautomat.“", "Fahrkartenautomat"),
     ("Ein Performer hat ein Jobangebot abgelehnt.", False, "„… und ich konnte nicht Nein sagen, sondern habe Ja gesagt.“", "habe Ja gesagt"),
     ("Eine Frau findet, dass die Deutschen viel authentischer sein sollten.", True, "„… wir sollten viel authentischer sein …“", "authentischer"),
     ("Eine Frau findet diplomatische Antworten gut.", False, "„Ich bin nicht verlogen.“", "Ich bin nicht verlogen.")],
 dialogues=[("Einladung", "Unter Kollegen. / Among colleagues.", """Max: Hast du Lust, heute Abend mit ins Kino zu kommen?
Lea: Danke, sehr gerne, aber heute bin ich echt kaputt.
Max: Schade!
Lea: Wie wäre es nächste Woche? Dann komme ich gern mit."""),
  ("Der Chef fragt", "Im Büro. / At the office.", """Chefin: Könnten Sie am Samstag spontan einspringen?
Herr Kaya: Das tut mir leid, aber am Samstag habe ich schon einen Termin.
Chefin: Und am Sonntag?
Herr Kaya: Jein – vielleicht zwei Stunden am Vormittag.""")],
 open_task="Wann haben Sie zuletzt Nein gesagt – oder Ja, obwohl Sie Nein sagen wollten? Erzählen Sie die Situation. Wie sagt man in Ihrem Land höflich Nein?",
 model="Letzte Woche hat mich eine Kollegin gefragt, ob ich am Wochenende für sie einspringen kann. Eigentlich wollte ich Nein sagen, weil ich total erschöpft war. Aber ich habe Ja gesagt, weil ich sie nicht verletzen wollte. Am Sonntag habe ich mich dann geärgert. Beim nächsten Mal sage ich: „Das tut mir leid, aber dieses Wochenende habe ich keine Kapazitäten. Vielleicht kann ich dir nächsten Monat helfen.“ In meinem Land sagt man selten direkt Nein – man redet lieber um den Brei herum.",
 mission="Üben Sie diese Woche ein höfliches Nein auf Deutsch: Formulieren Sie drei Absagen (Freund, Kollege, Chef) mit Dank, Grund und Alternative.", starters=["Danke für …, aber …", "Leider kann ich nicht, weil …", "Wie wäre es …?", "Es liegt nicht an dir, sondern …", "In meinem Land sagt man …"],
 memo=["Wann haben Sie zuletzt Nein gesagt?", "Fällt Ihnen Neinsagen schwer?", "Sind Sie eher Ja-Sager oder Nein-Sager?", "Wie sagt man in Ihrer Kultur Nein?"],
 culture=("Deutsche Direktheit", "Germans are often described as direct: they say 'Nein' or 'Das finde ich nicht gut' openly, and criticism is often meant about the matter, not the person ('sachlich'). For many people from cultures with more indirect communication, this can feel rude at first. But as the video shows, Germans are not all the same: many find saying no difficult, especially at work, and there are big regional differences. A typical German compromise word is 'Jein' – a mix of 'ja' and 'nein'."),
 pron="melodie", pron_items=[("Nein.", "fallend, bestimmt"), ("Leider nicht.", "fallend, weich"), ("Wie wäre es nächste Woche?", "steigend am Ende"), ("Jein.", "schwebend")])
