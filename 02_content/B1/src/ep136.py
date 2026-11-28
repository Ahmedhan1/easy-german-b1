"""ep136 – How's Your Mood Today? | Easy German 412"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(136, "j6GRUVK_drw", "How's Your Mood Today? | Easy German 412", 663, ads=[(253, 320, "Sponsor: online tutoring platform"), (608, 663, "Comment request and membership plug")])
H, J, P = "Cari", "Janusch", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, wie bist du heute drauf?"), (J, "Ich bin heute total gut drauf."), (H, "Na ja, warum?"), (J, "Weil deine Eltern bei uns zu Besuch sind, und jeden Tag gibt es Abenteuer."),
 (H, "Das stimmt ja. Und jetzt wollen wir mal hier auf der Straße die Leute fragen, wie sie heute drauf sind und warum sie vielleicht gut oder schlecht drauf sind. Los geht's!"),
 (J, "Wie sind Sie heute drauf?"), (P(1), "Sehr gut."), (J, "Und warum?"), (P(1), "Ich bin bei meinem Sohn, meiner Schwiegertochter und meinem Enkel."),
 (J, "Wie bist du heute drauf?"), (P(2), "Sehr gut eigentlich. Für mich produktiv und wunderbar."),
 (P(3), "Ich bin gut drauf."), (J, "Und warum?"), (P(3), "Ich habe aktuell Urlaub, und genau deswegen habe ich wenig los, und ja, ich verbringe mehr Zeit zu Hause. Deswegen bin ich gut drauf.", unc("Partly unclear")),
 (P(4), "Sehr gut. Ich bin gut drauf."), (J, "Und warum?"), (P(4), "Weil das Wetter sehr schön ist, weil es warm ist. Ich liebe Wärme. Und ich komme aus dem Urlaub. Ich meine, da kann man nicht anders als glücklich sein."),
 (P(5), "Ja, ich bin heute ganz emotional, aber auch energetisch. Ich freue mich über die Sonne."), (J, "Woher kommt diese Emotionalität?"), (P(5), "Ich habe gerade schwierige Wochen und Entscheidungen zu treffen."),
 (J, "Wie gut drauf bist du heute?", unc("Partly unclear")),
 (P(6), "Ja, du siehst es an meinem Gesicht. Ich bin ganz erschöpft. Es ist so heiß in Berlin, dass ich heute Nacht ganz schlecht geschlafen habe, und ich muss jetzt erst mal zu mir kommen. Aber ich sehe Cari, meine Tochter, da stehen, und jetzt bin ich total glücklich und happy.", unc("Cari's father; ASR: 'erschüttert'")),
 (P(7), "Ich bin heute sehr gut drauf. Heute Morgen war ich schlecht drauf, weil ich auch schlecht geschlafen habe, aber jetzt bin ich super gut drauf.", unc("Cari's mother; partly unclear")),
 (P(6), "Papa und ich gehen jetzt einen Kaffee trinken. Vielleicht gibt es auch ein Eis.", unc("Speaker assignment uncertain")), (J, "Vielleicht gibt es ja. Das würde die Laune noch steigern."),
 (J, "Bist du gut drauf?"), (P(8), "Nein."), (J, "Warum denn? Weil das Wetter so schön ist?", unc("Partly unclear")),
 (J, "Welche Bedingungen müssen vorherrschen, damit du gut drauf bist?"), (P(8), "Ein kaltes Getränk und ein gutes Essen. Jetzt gleich. Dann wird es besser."),
 (P(9), "Ich bin heute sehr gut drauf. Die Sonne scheint. Ich freue mich, dass meine Sommerferien angefangen haben."),
 (P(10), "Ich bin heute gut drauf. Ich habe heute gute Laune."), (J, "Und was hat dir dabei geholfen, so gut drauf zu sein?"), (P(10), "Meine Freunde, und dass ich gerade nicht zu Hause bin, sondern im Urlaub."),
 (H, "Im Deutschen gibt es verschiedene Ausdrücke, um darüber zu sprechen, wie man drauf ist oder wie es einem geht. Man kann sagen: „Wie geht es dir?“ – „Mir geht es gut.“ Man kann sagen: „Hast du heute gute Laune?“ – „Klar habe ich gute Laune.“ Und man kann sagen: „Wie bist du drauf?“ oder „Bist du gut drauf?“, und dann kann ich antworten: „Ich bin heute gut drauf.“"),
 (H, "Ich würde all diese Ausdrücke mit meinen Freunden benutzen, und sie sind eigentlich sehr, sehr ähnlich. Aber vielleicht ist dieses „Bist du gut drauf?“ ein bisschen umgangssprachlicher im Deutschen. Und das „Wie geht es dir?“ oder „Wie geht es Ihnen?“, das könnt ihr eher benutzen, wenn ihr in einem formellen Kontext seid."),
 (J, "Wie gut drauf bist du heute?"), (P(11), "Ziemlich gut drauf. Ich hätte gedacht, dass es regnet, aber es ist relativ schön in Berlin.", unc("Partly unclear")),
 (P(12), "Ich bin heute sehr, sehr gut drauf."), (J, "Und was trägt dazu bei?"), (P(12), "Auf jeden Fall das gute Wetter, würde ich sagen, die gute Laune, die alle Leute verbreiten, und dass meine Freunde mit dabei sind."),
 (J, "Was brauchst du, um gut drauf zu sein?"), (P(13), "Meine Frau, meine Familie. Das ist das Schönste, was es überhaupt gibt. Und schönes Wetter natürlich. Eine tolle Stadt wie Berlin, viel zu machen am Tag, viele Aktivitäten, mit Menschen unterwegs zu sein, die man mag.", unc("Partly unclear")),
 (P(14), "Ja, also ich muss auf jeden Fall gesättigt sein. Das ist eine sehr große Bedingung. Also, wenn ich hungrig bin, bin ich schlecht drauf.", unc("Partly unclear")),
 (P(15), "Gute Kollegen und Sport. Also nach dem Sport bin ich auch sehr gut drauf.", unc("Partly unclear")),
 (P(16), "Wenn ich genügend Zeit für mich selbst habe, weil ich viel Ruhe und Gedanken für mich selbst brauche."),
 (P(17), "Wenn ich einfach nicht gestresst bin. Ich meine, ich habe jetzt Ferien wegen der Schule, und da kann man nicht genervt sein. Dann hat man einfach Freizeit, hat gar keine Gedanken an stressige Situationen, und dadurch ist man einfach in so einem Flow, in so einer sehr positiven Bewegung.", unc("Partly unclear")),
 (J, "Welche Bedingungen brauchst du, um gut drauf zu sein?"), (P(18), "Eine gute Seele in der Nähe, und Natur, Sonne, am besten das Meer.", unc("Partly unclear")), (P(19), "Mit dem Eis würde ich mich auf jeden Fall anschließen.", unc("Partly unclear")),
 (P(20), "Ja, ich glaube, Sonne hilft wirklich. Ruhe ist gut. Auf jeden Fall gut gelaunt aufzustehen, morgens vor allem.", unc("Partly unclear")),
 (P(21), "Eigentlich: Freunde sind das Wichtigste. So Zeit mit Freunden verbringen, das macht immer sehr viel aus, dass der Tag Spaß macht. Und ein Ziel haben für den Tag. Nicht einfach nur so vor sich hin vegetieren oder einfach nichts machen. Das ist nicht so gut. Sondern immer ein bisschen was vorhaben.", unc("Partly unclear")),
 (J, "Angenommen, du bist sehr schlecht drauf. Was machst du, um dich aufzupäppeln?"),
 (P(22), "Ich höre gerne Musik, gehe spazieren oder so, um meinen Kopf frei zu kriegen. Ja, einfach Sachen machen, die ich mag. Malen, so was.", unc("Partly unclear")),
 (P(23), "Zuallererst rausgehen, in die Natur, und laufen. Und als Nächstes direkt jemand Liebes anrufen."),
 (P(24), "Ja, ich versuche schon irgendwie, körperlich tätig zu sein, also irgendeinen Sport zu betreiben, und danach fühlt man sich schon etwas besser. Oder sich Gedanken machen, ob es sich wirklich lohnt, schlecht drauf zu sein.", unc("Partly unclear")),
 (P(25), "Meistens rufe ich meine Schwester an und erzähle, was los ist, und dann ist es schon besser.", unc("Partly unclear")),
 (P(26), "Also, erst mal sehe ich, da ist eine Eisdiele: Erst mal ein Eis essen. Dann rufe ich jemanden an, und dann geht es mir wieder besser.", unc("Partly unclear")),
 (P(27), "Ich höre meistens Musik, die mich glücklich macht, und dann fange ich auch an zu tanzen. Und wenn ich die Energie habe, dann gehe ich auch raus, unter Leute, und gucke einfach, was andere Menschen machen. Das hilft ziemlich.", unc("Partly unclear")),
 (P(28), "Ich treffe mich mit Freunden. Oder sonst gucke ich eigentlich einfach Netflix, und dann geht es eigentlich auch gleich wieder super.", unc("Partly unclear")),
 (P(29), "Mit den richtigen Leuten zusammen sein und gute Musik hören, vor allen Dingen Musik, die einen glücklich macht. Und rausgehen in die Natur, frische Luft schnappen, irgendwie ein Tier streicheln, hilft auch oft, oder jemanden umarmen, glaube ich.", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews by Janusch in Berlin (with Cari's parents appearing); captions partly garbled. Unclear passages reconstructed only where clear.", "medium"),
          (91, "erschüttert", "erschöpft", "ASR; context (slept badly)", "medium"), (100, "carina meine tochter", "Cari, meine Tochter", "ASR (name)", "medium"),
          (136, "jetzt habe ich ein glöcklein gehirn und wenn du", "(omitted)", "Unclear", "low"), (221, "es wird es relativ still wenn ich den in berlin … biertrinker … stoffe fokussiert", "(shortened)", "Unclear", "low"),
          (349, "wenn sie schlecht auch wenn die spinnen aber ansonsten ja wie die chance auf arbeit das bringt schon was", "(omitted)", "Unclear", "low"), (414, "der grünen seele", "(omitted)", "Unclear", "low"),
          (424, "morgens vor allem schön kraft so gern ein hauptsache und auf jeden fall nicht angezeigt werden", "(omitted)", "Unclear", "low"), (450, "aufzupäppeln", "aufzupäppeln", "kept (colloquial)", "high"),
          (498, "genau solche solche sachen ich denke mir einfach dass die situation viel zu klein ist …", "(omitted)", "Unclear", "low")]:
    c.log(*a)
vocab(c, """
gut drauf sein | Ausdruck, ugs. | to be in a good mood | Ich bin heute total gut drauf. | Heute bin ich richtig gut drauf. | l=expression | g=Stimmung | n=Wie bist du drauf?
zu Besuch sein | Ausdruck | to be visiting | Weil deine Eltern bei uns zu Besuch sind | Meine Schwester ist zu Besuch. | l=expression | g=Familie
Abenteuer | Nomen | adventure | und jeden Tag gibt es Abenteuer | Die Reise war ein Abenteuer. | a=das | p=die Abenteuer | g=Erlebnisse
Schwiegertochter | Nomen | daughter-in-law | Ich bin bei meinem Sohn, meiner Schwiegertochter und meinem Enkel. | Meine Schwiegertochter kommt aus Spanien. | a=die | p=die Schwiegertöchter | g=Familie | n=der Schwiegersohn
produktiv | Adj. | productive | Für mich produktiv und wunderbar. | Heute war ein produktiver Tag. | g=Stimmung
Wärme | Nomen | warmth | Ich liebe Wärme. | Ich brauche Wärme und Sonne. | a=die | p=(kein Plural) | g=Wetter
energetisch | Adj. | energetic | ich bin heute ganz emotional, aber auch energetisch | Nach dem Kaffee bin ich energetisch. | l=extra | g=Stimmung
erschöpft | Adj. | exhausted | Ich bin ganz erschöpft. | Nach der Arbeit bin ich erschöpft. | g=Stimmung
zu sich kommen | Ausdruck | to come to one's senses, to recover | ich muss jetzt erst mal zu mir kommen | Lass mich erst mal zu mir kommen. | l=expression | g=Stimmung
Laune | Nomen | mood | Das würde die Laune noch steigern. | Sie hat heute schlechte Laune. | a=die | p=die Launen | g=Stimmung | n=gute/schlechte Laune haben
steigern | Verb | to increase, to boost | Das würde die Laune noch steigern. | Sport steigert die Energie. | g=Stimmung | f=steigert – hat gesteigert
Bedingung | Nomen | condition | Welche Bedingungen müssen vorherrschen | Unter einer Bedingung: Du kochst. | a=die | p=die Bedingungen | g=Denken
vorherrschen | Verb, trennbar | to prevail | Welche Bedingungen müssen vorherrschen | In Berlin herrscht gerade gute Stimmung vor. | l=extra | g=Denken | f=herrscht vor – hat vorgeherrscht
umgangssprachlich | Adj. | colloquial | ein bisschen umgangssprachlicher im Deutschen | „Kohle“ ist umgangssprachlich. | g=Sprache
beitragen zu | Verb, trennbar + Dat. | to contribute to | Und was trägt dazu bei? | Musik trägt zu meiner guten Laune bei. | g=Stimmung | f=trägt bei – hat beigetragen
verbreiten | Verb | to spread | die gute Laune, die alle Leute verbreiten | Sie verbreitet gute Stimmung. | g=Stimmung | f=verbreitet – hat verbreitet
gesättigt | Adj. | full (after eating) | ich muss auf jeden Fall gesättigt sein | Nach dem Essen bin ich gesättigt. | l=extra | g=Essen | n=satt
genügend | Adj. | enough, sufficient | Wenn ich genügend Zeit für mich selbst habe | Hast du genügend Geld dabei? | g=Zeit
gestresst | Adj. | stressed | Wenn ich einfach nicht gestresst bin. | Vor Prüfungen bin ich gestresst. | g=Stimmung
sich anschließen | Verb, trennbar + Dat. | to agree with, to join | Mit dem Eis würde ich mich auf jeden Fall anschließen. | Ich schließe mich meiner Vorrednerin an. | g=Kommunikation | f=schließt sich an – hat sich angeschlossen
gut gelaunt | Ausdruck | in a good mood | gut gelaunt aufzustehen | Sie kommt immer gut gelaunt ins Büro. | l=expression | g=Stimmung
vor sich hin vegetieren | Ausdruck, ugs. | to vegetate | Nicht einfach nur so vor sich hin vegetieren | Am Sonntag vegetiere ich nur vor mich hin. | l=expression | g=Alltag
aufpäppeln | Verb, trennbar, ugs. | to cheer up, to nurse back | Was machst du, um dich aufzupäppeln? | Ein Tee päppelt mich auf. | l=extra | g=Stimmung | f=päppelt auf – hat aufgepäppelt
den Kopf frei kriegen | Ausdruck, ugs. | to clear one's head | um meinen Kopf frei zu kriegen | Beim Joggen kriege ich den Kopf frei. | l=expression | g=Stimmung
sich lohnen | Verb | to be worth it | ob es sich wirklich lohnt, schlecht drauf zu sein | Das lohnt sich nicht. | g=Bewertung | f=lohnt sich – hat sich gelohnt
frische Luft schnappen | Ausdruck | to get some fresh air | frische Luft schnappen | Ich gehe kurz frische Luft schnappen. | l=expression | g=Natur
streicheln | Verb | to stroke, to pet | irgendwie ein Tier streicheln, hilft auch oft | Das Kind streichelt die Katze. | g=Tiere | f=streichelt – hat gestreichelt
umarmen | Verb | to hug | oder jemanden umarmen, glaube ich | Komm, lass dich umarmen! | g=Gefühle | f=umarmt – hat umarmt
""")
c.grammar_lib("wie_gehts", ["Wie bist du heute drauf?", "„Hast du heute gute Laune?“", "„Wie geht es dir?“ – „Mir geht es gut.“"],
 new=["Wie geht es Ihnen? – Danke, gut.", "Bist du gut drauf? – Geht so.", "Ich habe heute schlechte Laune."],
 note="Formal: Wie geht es Ihnen? – Colloquial: Wie bist du drauf? / Hast du gute Laune?", title_en="Talking about your mood")
c.grammar_lib("bitten_damit", ["Welche Bedingungen müssen vorherrschen, damit du gut drauf bist?"],
 new=["Ich gehe spazieren, damit ich den Kopf frei kriege.", "Ich rufe meine Schwester an, damit es mir besser geht.", "Was brauchst du, damit du gut drauf bist?"],
 note="damit + verb at the end – the purpose or condition for something.", title_en="damit: Was brauchst du, damit …?")
c.grammar_lib("um_zu", ["Was machst du, um dich aufzupäppeln?", "um meinen Kopf frei zu kriegen"],
 new=["Ich höre Musik, um gute Laune zu bekommen.", "Ich gehe raus, um frische Luft zu schnappen.", "Sie macht Sport, um Stress abzubauen."],
 note="um … zu (same subject) vs. damit (different or same subject).", title_en="um … zu for tips against bad moods")
finish(c, title_de="Wie bist du heute drauf?", title_en="How's your mood today?",
 hook="Sunshine, holidays, friends, ice cream – or a hot night without sleep? Janusch asks Berliners how they feel today, what puts them in a good mood and what they do when they're in a bad one. Cari's parents, visiting from out of town, join in too.",
 outcomes=[("Ich kann über meine Stimmung sprechen.", "I can talk about my mood."), ("Ich kenne formelle und umgangssprachliche Ausdrücke dafür.", "I know formal and colloquial expressions for it."), ("Ich gebe Tipps gegen schlechte Laune mit um … zu.", "I give tips against bad moods with um … zu."), ("Ich frage mit damit nach Bedingungen.", "I ask about conditions with damit.")],
 komm=["nach der Stimmung fragen", "Gründe nennen", "Tipps gegen schlechte Laune geben"],
 intro="Janusch asks people in Berlin on a hot summer day how they are feeling and why.", speakers=[("Cari", "host"), ("Janusch", "interviewer"), ("Passers-by", "interviewees"), ("Cari's parents", "guests")], fmt="Street interviews with explanation.",
 before=["How are you today?", "What puts you in a good mood?", "What do you do when you're in a bad mood?"],
 viewing=[("Why is Janusch in a good mood?", "Cari's parents are visiting", "He won a prize", "It's his birthday", None), ("How are most people feeling?", "Mostly good", "Mostly bad", "Very tired", None),
          ("What helps many people feel better?", "Music, nature, friends", "Working more", "Shopping", None),
          ("Why is Person 4 in a good mood?", "Warm weather and she's back from holiday", "New job", "New flat", "Wärme"),
          ("Why is Cari's father exhausted?", "He slept badly because of the heat", "He worked all night", "He ran a marathon", "schlecht geschlafen"),
          ("Which expression is more colloquial?", "Bist du gut drauf?", "Wie geht es Ihnen?", "Guten Tag", "umgangssprachlicher"),
          ("What does Person 14 need to be in a good mood?", "To be full", "To sleep", "To work", "gesättigt"),
          ("What does Person 26 do first when in a bad mood?", "Eat an ice cream", "Go to bed", "Call her boss", "Eisdiele")],
 tf=[("Person 3 hat gerade Urlaub.", True, "„Ich habe aktuell Urlaub …“", "Urlaub"),
     ("Person 5 hat gerade leichte Wochen.", False, "„Ich habe gerade schwierige Wochen …“", "schwierige Wochen"),
     ("„Wie geht es Ihnen?“ passt in einen formellen Kontext.", True, "„… wenn ihr in einem formellen Kontext seid.“", "formellen Kontext"),
     ("Person 21 findet es gut, den ganzen Tag nichts zu machen.", False, "„… nicht so gut …“", "vegetieren")],
 dialogues=[("Montagmorgen im Büro", "Zwei Kolleginnen. / Two colleagues.", """Anna: Morgen! Wie bist du drauf?
Lea: Ehrlich gesagt nicht so gut. Ich habe schlecht geschlafen.
Anna: Oh je. Komm, wir holen uns einen Kaffee, damit du wach wirst.
Lea: Gute Idee. Danach bin ich bestimmt besser gelaunt."""),
  ("Beim Arzt", "Formelle Begrüßung. / Formal greeting.", """Ärztin: Guten Tag, Herr Brandt. Wie geht es Ihnen heute?
Herr Brandt: Danke, schon besser. Die Tabletten haben geholfen.
Ärztin: Das freut mich. Schlafen Sie genug?
Herr Brandt: Ja, und ich gehe jeden Tag spazieren, um frische Luft zu schnappen.""")],
 open_task="Wie sind Sie heute drauf und warum? Was hilft Ihnen, wenn Sie schlecht gelaunt sind? Schreiben Sie einen Kommentar wie im Video (60–80 Wörter) mit um … zu und damit.",
 model="Heute bin ich ziemlich gut drauf, weil endlich die Sonne scheint und ich am Wochenende frei habe. Gestern war ich eher schlecht gelaunt, denn auf der Arbeit war viel Stress. Wenn ich schlechte Laune habe, gehe ich meistens joggen, um den Kopf frei zu kriegen. Danach rufe ich oft meine beste Freundin an, damit ich nicht allein mit meinen Gedanken bin. Und manchmal hilft auch einfach ein großes Eis!",
 mission="Stimmungs-Runde: Fragen Sie drei Personen, wie sie drauf sind, warum, und was ihnen gegen schlechte Laune hilft. Berichten Sie.", starters=["Wie bist du heute drauf?", "Ich bin gut drauf, weil …", "Was brauchst du, damit du gut drauf bist?", "Ich …, um den Kopf frei zu kriegen.", "Das würde meine Laune steigern."],
 memo=["Wie sind Sie heute drauf?", "Was trägt zu Ihrer guten Laune bei?", "Was machen Sie gegen schlechte Laune?", "Welches Wetter macht Sie glücklich?"],
 culture=("Wetter und Stimmung", "Many Germans say their mood depends strongly on the weather. After long, grey winters, the first sunny days bring people out into parks, beer gardens and ice-cream parlours (Eisdielen) – Germans eat around eight litres of ice cream per person per year. The phenomenon of feeling low in the dark season is called Winterdepression or Winterblues. Asking 'Wie geht's?' is not just small talk in Germany: people often answer honestly, including 'Nicht so gut' – so be ready for a real answer!"),
 pron="eu", pron_items=[("die Laune", "au"), ("heute", "eu = [ɔʏ]"), ("die Eisdiele", "ei – ie"), ("verbreiten", "ei")])
