"""ep186 – Do Berliners Feel Lonely? | Easy German 617"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(186, "VvxnpZ1-1LA", "Do Berliners Feel Lonely? | Easy German 617", 823, ads=[(395, 468, "App plug"), (796, 823, "Membership plug / outro")])
M, P = "Moderatorin", "Passant/in"
c.U = [
 (M, "Hi, Leute! Wir sind hier in Berlin, einer Stadt mit fast vier Millionen Einwohnern. Das heißt, man ist ständig unter Leuten, und trotzdem gibt es Momente, in denen ich mich einsam fühle. Heute möchte ich von den Menschen wissen: Wann fühlen sie sich einsam, und was hilft ihnen gegen ihre Einsamkeit? Los geht's!"),
 (M, "Wann fühlst du dich einsam?"), (P, "Ich glaube, ich fühle mich einsam, wenn ich das Gefühl habe, dass ich meine Gefühle nicht äußern kann. Also wenn ich mich nicht wohl genug fühle zu sagen, was in mir drin passiert."),
 (P, "Ich fühle mich einsam, wenn ich keine Aufgaben zu tun habe und wenn keine Freunde oder Familie in der Nähe sind."),
 (P, "Das ist eine interessante Frage. Eigentlich fast nie. Wir sind beide Musiker, und wenn wir alleine sind, setzen wir uns vor das Instrument und spielen. Einsamkeit kenne ich also fast nie.", unc("Partly unclear")),
 (P, "Ich glaube, ich fühle mich sehr einsam, wenn ich mich gar nicht mitteilen kann. Also wenn ich ganz lange keinen Kontakt mit Menschen habe, aber das Bedürfnis habe, irgendwas zu teilen, dann fühle ich mich auch in einem sehr vollen Raum einsam."),
 (P, "Ich fühle mich einsam, wenn ich etwas Intensives erlebe und meine besten Freunde gerade nicht da habe oder den Moment nicht mit ihnen teilen kann."),
 (M, "Wann fühlen Sie sich einsam?"), (P, "Wenn ich keine sozialen Kontakte habe, und das ist sehr wichtig für mich. Ich habe zum Glück meine beiden Töchter hier und meine Enkeltöchter. So habe ich Kontakte, und zwar auch sehr gute in meinem Haus. Wir haben eine sehr schöne Hausgemeinschaft."),
 (P, "Wenn ich keinen Kontakt zu meinen Freunden oder der Familie habe, dann würde ich schon sagen, dass ein Stückchen Heimat einfach fehlt. Ich verbinde diese Einsamkeit auch mit Heimat, und wenn die nicht gegeben ist, dann fehlt auf jeden Fall was."),
 (P, "Ich glaube, am einsamsten fühle ich mich, wenn ich in einem Raum mit vielen Leuten bin und merke: Ich habe keine Person, mit der ich jetzt irgendwie zusammen sein möchte, von all diesen Leuten. Dann fühlt man sich irgendwie einsam, weil man das Gefühl hat, dass alle anderen jemanden haben und man selber nicht."),
 (M, "Wann fühlen Sie sich einsam?"), (P, "Eigentlich nie."), (M, "Oh, das ist interessant. Wirklich nie? Können Sie sich an keine Situation erinnern?"), (P, "Ich bin schon sehr alt, und deswegen habe ich gelernt, mit mir selbst viel Spaß zu haben. Deswegen fühle ich mich eigentlich ganz selten einsam."),
 (P, "Also ich fühle mich am einsamsten, wenn ich in den Ferien bin und alleine bin. Wenn zum Beispiel Sommer ist und ich weiß, alle anderen machen mit Freunden Ferien, und ich bin irgendwo alleine, dann fühle ich mich am einsamsten."),
 (M, "Gab es mal einen Moment in Ihrem Leben, in dem Sie sich einsam gefühlt haben?"), (P, "Ja, sicherlich. Vor ungefähr 15 Jahren, als ich mich habe scheiden lassen, war ich eine Zeit lang einsam, bis ich mich wiedergefunden habe und mein Leben wieder sortiert habe."),
 (P, "Meine Eltern sind vor Kurzem beide verstorben, und dann fehlt natürlich die Familie. Und an Weihnachten, wenn die Familie kleiner ist, dann fühlt man sich, glaube ich, einsam."),
 (P, "Ich würde sagen, ich habe mich das letzte Mal einsam gefühlt, als meine Freundin, mit der ich zusammenwohne, mal für eine Woche weg war. Man hat sich so daran gewöhnt, dass man zu zweit ist. Und wenn man dann den Abend alleine verbringt, kommt man ins Nachdenken und denkt: Irgendwie ist es doch ganz schön, wenn man zu zweit auf der Couch sitzt."), (M, "Besonders wenn man gewohnt ist, dass immer jemand da ist."),
 (M, "Wie würdet ihr das Gefühl von Einsamkeit beschreiben?"), (P, "Ich glaube: sich klein fühlen im Gegensatz zu einer sehr großen Welt. So würde ich das formulieren."),
 (M, "Wie fühlt sich Einsamkeit an?"), (P, "Traurig."), (P, "Schlecht, wie ein altes Brötchen. Keine Ahnung, ob das ein guter Vergleich ist. Irgendwas stimmt einfach nicht."),
 (P, "Für mich ist es zerrissen. Als ob man in der Mitte durchgeschnitten ist und die eine Hälfte fehlt und die andere wehtut.", unc("Partly unclear")),
 (P, "Also für mich fühlt es sich an wie ein Loch im Magen, als ob da was fehlt, was rausgenommen wurde."),
 (P, "Bei mir ist es so in der Brust, so eine Enge. Es ist ein enges Gefühl, aber ich weiß nicht, was es einschließt, weil da irgendwie nichts ist."), (M, "Das hast du sehr schön beschrieben."), (P, "Ich glaube, bei mir ist es sehr ähnlich, auch im Brustbereich, so ein Ziehen."),
 (P, "Es ist auf jeden Fall ein schweres Gefühl. Es liegt bei mir zumindest eher auf der Brust und in der Magengegend. Es macht das Atmen schwerer. Es verwirrt den Kopf ein bisschen. Man kann nicht so klar denken."),
 (P, "Man fühlt sich in dem Moment ein bisschen hilflos, weil man nicht weiß, ob man das Richtige macht, ob man bei wichtigen Problemen Unterstützung bekommt.", unc("Partly unclear")),
 (P, "Ich glaube, es gibt auch so etwas wie eine glückliche Einsamkeit, wenn du viele glückliche Momente oder Erlebnisse hast, aber deine Lieblingsleute nicht da sind. Da ich aus Russland komme und meine Familie immer noch dort lebt, kann ich so viele Momente einfach nicht teilen. Man macht es am Telefon, aber die Qualität ist eine andere, und irgendwann habe ich einfach keine Lust mehr. Dann mache ich es lieber mit mir aus, statt noch mal anzurufen.", unc("Slang softened")),
 (P, "Ich glaube, es ist eins der schlimmsten Gefühle, weil es so schwer ist, es loszuwerden. Und ich glaube, Einsamkeit kann sich richtig leicht so reinwurmen. Wenn man einmal so richtig einsam ist, ist es auch schwer, wieder aus diesem Loch rauszukommen. Also kurz gesagt: Es ist einfach richtig schlimm, einsam zu sein.", unc("Vulgar word softened")),
 (M, "Gibt es einen Unterschied zwischen allein sein und einsam sein?"), (P, "Ja, sehr. Ich bin sehr gerne alleine und genieße das auch. Und „einsam“ würde ich eher sagen, ist das unfreiwillige Alleinsein."),
 (P, "Alleinsein ist die Sache, die du selber wählst, in meiner Wahrnehmung, und Einsamsein ist das, wo du eigentlich nicht so die Wahl hast. Vielleicht wärst du in dem Moment gerne nicht alleine, aber die Person, die du dir wünschst, ist gerade nicht da."),
 (P, "Ja, unbedingt. Es gibt dieses Alleinsein, das man zum Entspannen braucht, zum Erholen, das auch für viele Menschen wichtig und richtig ist, für mich auch. Spazieren gehe ich zum Beispiel auch alleine, aber nicht einsam, weil man sich das ja aussucht. Einsamsein ist, wenn man das Gefühl hat, man braucht jemanden oder man vermisst jemanden. Und das Alleinsein ist dieses bewusste Zeit-für-mich-Haben."),
 (P, "Ich glaube schon. Ich glaube, man kann alleine sein und trotzdem glücklich sein. Aber ich denke auch, wenn man sehr lange alleine ist, führt das oft dazu, dass man sich einsam fühlt. Also „allein“ ist wie ein Zustand, den man von außen wahrnehmen kann, und „einsam“ ist etwas, was in einem drin passiert, was niemand wirklich sehen kann. Aber ich glaube, sie sind sehr miteinander verbunden."),
 (P, "Ich glaube, ein Stück weit hat Einsamkeit auch etwas mit der Selbstwahrnehmung zu tun und damit, wie zufrieden man gerade mit sich selbst ist. Man fühlt sich schneller einsam, wenn man alleine ist und mit sich selbst sehr viel zu kämpfen hat."),
 (M, "Und was hilft bei Einsamkeit?"), (P, "Auf jeden Fall sich Strategien suchen, was man machen kann, einen Ausgleich, ein Hobby, irgendwas, was einen ein bisschen beschäftigt hält. Oder eben ganz bewusst reinfühlen, dann geht es auch mal ein bisschen schneller durch. So ist es auch mit Trauer: Wenn man es bewusst fühlt und zulässt – es gibt ja auch Momente, in denen schlechte Gefühle da sein müssen –, dann geht es manchmal schneller."),
 (M, "Was hilft euch, wenn ihr euch mal einsam fühlt?"), (P, "Freunde besuchen, offensichtlich. Nach Berlin fahren. Sonst auf jeden Fall auch Sport. Sport ist immer so ein Ventil für mich, ob es jetzt Laufen ist oder Padel oder Fitness oder Boxen, egal was, Hauptsache, man macht irgendwas. Danach fühlt man sich auf jeden Fall energiegeladener, und es steigert die gute Laune."),
 (P, "Auf jeden Fall sich mit Freunden treffen, zusammen weinen oder Eis essen gehen, das haben wir vor. Aber auf jeden Fall Musik. Musik hat mich damals gerettet."), (P, "Ich habe zwei Katzen, und die helfen bei allem."),
 (P, "Ich telefoniere dann auch gerne mit meiner Mama oder rede mit ihr, wenn sie gerade in der Nähe ist, weil ich weiß, dass ich jemanden habe, der meistens für mich da ist. Dann geht dieses Gefühl von „Ich habe niemanden“ einfach weg."),
 (P, "Für mich ist es hilfreich, mich daran zu erinnern, dass es eben genau diese Wahrnehmung ist, dass es oft vielleicht auf Missverständnissen basiert oder situativ ist, dass es eine Momentaufnahme ist, aus der diese Gefühle entstehen, und dass es nicht faktisch ist. Ich bin nicht faktisch einsam, sondern ich fühle mich einsam. Das hilft mir, das zu differenzieren."),
 (M, "Was hilft Ihnen, wenn Sie Einsamkeit verspüren?"), (P, "Fernsehen, Ablenkung. Ablenkung hilft dann schon, weil es manchmal auch unerträglich ist. Dann lenke ich mich halt ab, oder ich versuche zu schlafen."),
 (P, "Erst mal mit dem Gefühl ein bisschen sitzen und es wahrnehmen, und dann meistens irgendwelche Kunst konsumieren. Manchmal gibt es Filme, und wenn ich die gucke, fühle ich mich plötzlich einfach nicht mehr einsam, weil die Kunst einen dann inspiriert. Oder vielleicht auch einfach mal aufschreiben, wieso man sich in dem Moment so fühlt."),
 (P, "Ich habe da mein ganzes System, weil ich weiß, dass mir bestimmte Filme, Kunst, kulturelles Erleben helfen."), (M, "Welcher Film zum Beispiel?"), (P, "„Perfect Days“ von Wim Wenders, der war letztes Jahr im Kino. Das ist so ein schöner Film, wirklich ein Film gegen Einsamkeit, ein total lebensbejahender Film. Da geht es genau darum, mit dem, was du hast, zufrieden zu sein und trotzdem Schönheit daraus zu schöpfen."),
 (M, "Ich finde es wirklich schön zu hören, dass sich jeder von uns mal einsam fühlt, und manchmal kann es auch schon helfen zu wissen, dass es andere Leute gibt, die gerade das Gleiche empfinden. Jetzt sind wir gespannt: Wann fühlt ihr euch einsam, und was hilft euch gegen eure Einsamkeit? Schreibt es uns mal unten in die Kommentare. Bis zum nächsten Mal, tschüss!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews in Berlin about loneliness. Passers-by are not named. A vulgar word and slang are softened (content policy). App and membership plugs omitted.", "high"),
          (48, "eigentlich zu mir passt ja fast, find ich nie. selbst einsames glück.", "Eigentlich fast nie.", "ASR reconstruction", "low"), (104, "engelköchter / ausgemeinschaft", "Enkeltöchter / Hausgemeinschaft", "ASR", "high"),
          (362, "keinen bock", "keine Lust", "Slang softened", "high"), (390, "richtig scheiße", "richtig schlimm", "Vulgar word softened (content policy)", "high"), (761, "lebensbejahrender", "lebensbejahender", "Spelling", "high")]:
    c.log(*a)
vocab(c, """
Einsamkeit | Nomen | loneliness | was hilft ihnen gegen ihre Einsamkeit? | Viele alte Menschen leiden unter Einsamkeit. | a=die | p=(kein Plural) | g=Gefühle
einsam | Adj. | lonely | in denen ich mich einsam fühle | Nach dem Umzug war ich oft einsam. | g=Gefühle
äußern | Verb | to express | dass ich meine Gefühle nicht äußern kann | Sie äußert ihre Meinung offen. | g=Kommunikation | f=äußert – hat geäußert
sich mitteilen | Verb, trennbar, reflexiv | to communicate, to share | wenn ich mich gar nicht mitteilen kann | Kinder müssen sich mitteilen können. | l=extra | g=Kommunikation | f=teilt sich mit – hat sich mitgeteilt
Hausgemeinschaft | Nomen | community of residents in a building | Wir haben eine sehr schöne Hausgemeinschaft. | Unsere Hausgemeinschaft feiert jedes Jahr ein Fest. | a=die | p=die Hausgemeinschaften | l=extra | g=Wohnen
sich scheiden lassen | Ausdruck | to get divorced | als ich mich habe scheiden lassen | Sie haben sich letztes Jahr scheiden lassen. | l=expression | g=Familie
verstorben | Adj. | deceased | Meine Eltern sind vor Kurzem beide verstorben | Mein verstorbener Opa war Bäcker. | g=Familie
ins Nachdenken kommen | Ausdruck | to start thinking | kommt man ins Nachdenken | Nach dem Gespräch bin ich ins Nachdenken gekommen. | l=expression | g=Denken
Vergleich | Nomen | comparison | Keine Ahnung, ob das ein guter Vergleich ist. | Im Vergleich zu Berlin ist München teuer. | a=der | p=die Vergleiche | g=Sprache
Enge | Nomen | tightness, narrowness | so eine Enge | Ich spüre eine Enge in der Brust. | a=die | p=(kein Plural) | l=extra | g=Gefühle
hilflos | Adj. | helpless | Man fühlt sich in dem Moment ein bisschen hilflos | Ohne Handy fühle ich mich hilflos. | g=Gefühle
loswerden | Verb, trennbar | to get rid of | weil es so schwer ist, es loszuwerden | Ich werde die Erkältung nicht los. | g=Probleme | f=wird los – ist losgeworden
unfreiwillig | Adj. | involuntary | ist das unfreiwillige Alleinsein | Das war eine unfreiwillige Pause. | g=Gefühle
Wahrnehmung | Nomen | perception | in meiner Wahrnehmung | Die Wahrnehmung ist bei jedem anders. | a=die | p=die Wahrnehmungen | g=Denken
vermissen | Verb | to miss | oder man vermisst jemanden | Ich vermisse meine Familie. | g=Gefühle | f=vermisst – hat vermisst
Zustand | Nomen | state, condition | Also „allein“ ist wie ein Zustand | Sein Zustand ist stabil. | a=der | p=die Zustände | g=Gesundheit
Ausgleich | Nomen | balance, compensation | einen Ausgleich, ein Hobby | Sport ist ein guter Ausgleich zur Arbeit. | a=der | p=(kein Plural) | g=Freizeit
Trauer | Nomen | grief, mourning | So ist es auch mit Trauer | Die Trauer war groß. | a=die | p=(kein Plural) | g=Gefühle
zulassen | Verb, trennbar | to allow | Wenn man es bewusst fühlt und zulässt | Lass deine Gefühle zu! | g=Gefühle | f=lässt zu – hat zugelassen
Ventil | Nomen | outlet, valve | Sport ist immer so ein Ventil für mich | Musik ist mein Ventil. | a=das | p=die Ventile | l=extra | g=Freizeit
Momentaufnahme | Nomen | snapshot | dass es eine Momentaufnahme ist | Die Umfrage ist nur eine Momentaufnahme. | a=die | p=die Momentaufnahmen | l=extra | g=Denken
sich ablenken | Verb, trennbar, reflexiv | to distract oneself | Dann lenke ich mich halt ab | Ich lenke mich mit Musik ab. | g=Gefühle | f=lenkt sich ab – hat sich abgelenkt
unerträglich | Adj. | unbearable | weil es manchmal auch unerträglich ist | Die Hitze ist unerträglich. | g=Gefühle
lebensbejahend | Adj. | life-affirming | ein total lebensbejahender Film | Sie ist ein lebensbejahender Mensch. | l=extra | g=Charakter
""")
c.grammar_lib("nomen_heit_keit", ["was hilft ihnen gegen ihre Einsamkeit?", "ist das unfreiwillige Alleinsein"],
 new=["einsam → die Einsamkeit", "allein sein → das Alleinsein", "hilflos → die Hilflosigkeit"],
 note="Adjectives → nouns with -keit/-heit (die Einsamkeit); infinitive phrases as neuter nouns (das Alleinsein).", title_en="Nouns for feelings: die Einsamkeit, das Alleinsein")
c.grammar_lib("als_ob", ["als ob da was fehlt, was rausgenommen wurde"],
 new=["Es fühlt sich an, als ob etwas fehlt.", "Ich fühle mich, als wäre ich allein auf der Welt.", "Es ist, als ob mein Herz schwer wäre."],
 note="Describing feelings: Es fühlt sich an, als ob … (verb at the end) / als wäre … (verb second).", title_en="Describing feelings with als ob")
finish(c, title_de="Fühlen sich Berliner einsam?", title_en="Do Berliners feel lonely?",
 hook="A city of almost four million people – and still many feel lonely. Berliners describe loneliness ('like a hole in the stomach'), explain the difference between being alone and being lonely, and share what helps: friends, sport, music, cats, films.",
 outcomes=[("Ich beschreibe Gefühle genau.", "I describe feelings precisely."), ("Ich unterscheide allein sein und einsam sein.", "I distinguish being alone and being lonely."), ("Ich nenne Strategien gegen Einsamkeit.", "I name strategies against loneliness."), ("Ich benutze „als ob“ für Vergleiche.", "I use 'als ob' for comparisons.")],
 komm=["Gefühle beschreiben", "unterscheiden", "Tipps geben"],
 intro="In Berlin, a city of almost four million people, the presenter asks passers-by when they feel lonely and what helps them.", speakers=[("Moderatorin", "Easy German"), ("Passantinnen und Passanten", "Berlin")], fmt="Street interviews.",
 before=["When do you feel lonely?", "Is being alone the same as being lonely?", "What helps you when you feel lonely?"],
 viewing=[("How many inhabitants does Berlin have?", "Almost 4 million", "10 million", "1 million", None), ("What is the difference between 'allein' and 'einsam', according to most?", "Alone is chosen, lonely is not", "There is no difference", "Lonely is better", None),
          ("What helps many people?", "Friends, sport, music and hobbies", "Working more", "Moving away", None),
          ("Why does the musician almost never feel lonely?", "He plays his instrument", "He has many children", "He travels a lot", "Instrument"),
          ("When did one man feel lonely?", "When his girlfriend was away for a week", "At school", "On his birthday", "für eine Woche"),
          ("How does one man describe loneliness?", "Like an old bread roll", "Like a holiday", "Like a song", "altes Brötchen"),
          ("What helps the woman from Russia?", "(She sometimes prefers to deal with it alone)", "Her neighbours", "Her job", "mit mir aus"),
          ("Which film is recommended?", "'Perfect Days' by Wim Wenders", "'Titanic'", "'Matrix'", "Perfect Days")],
 tf=[("Eine ältere Frau hat ihre Töchter und Enkeltöchter in der Nähe.", True, "„… meine beiden Töchter hier und meine Enkeltöchter.“", "Töchter"),
     ("Ein älterer Mann fühlt sich sehr oft einsam.", False, "„Eigentlich nie.“", "Eigentlich nie"),
     ("Eine Frau sagt, man kann allein und trotzdem glücklich sein.", True, "„… alleine sein und trotzdem glücklich sein.“", "trotzdem glücklich"),
     ("Sport hilft laut einer Person nicht gegen schlechte Laune.", False, "„… steigert die gute Laune.“", "gute Laune")],
 dialogues=[("Neu in der Stadt", "Am Telefon. / On the phone.", """Mutter: Wie geht's dir in Hamburg?
Tochter: Ehrlich gesagt fühle ich mich manchmal einsam.
Mutter: Das ist am Anfang normal. Such dir doch einen Sportverein!
Tochter: Gute Idee. Sport ist ein guter Ausgleich."""),
  ("Allein oder einsam?", "Unter Freunden. / Among friends.", """Ben: Du bist so oft allein. Bist du einsam?
Lea: Nein! Ich bin gern allein, das ist meine bewusste Zeit für mich.
Ben: Und wann fühlst du dich einsam?
Lea: Wenn ich etwas Schönes erlebe und es mit niemandem teilen kann.""")],
 open_task="Beschreiben Sie, wann Sie sich einsam fühlen (oder gefühlt haben), wie sich das anfühlt und was Ihnen hilft. Erklären Sie auch den Unterschied zwischen allein sein und einsam sein.",
 model="Ich fühle mich manchmal einsam, wenn ich am Wochenende niemanden treffe und alle meine Freunde Pläne haben. Es fühlt sich an, als ob ich unsichtbar wäre. Für mich ist allein sein etwas anderes: Wenn ich allein lese oder spazieren gehe, genieße ich das. Einsam bin ich nur, wenn ich das Alleinsein nicht gewählt habe. Gegen Einsamkeit hilft mir, meine Schwester anzurufen oder joggen zu gehen. Danach geht es mir meistens besser.",
 mission="Sammeln Sie mit einer Partnerin / einem Partner zehn Ideen gegen Einsamkeit in einer neuen Stadt und ordnen Sie sie nach „leicht“ und „schwer“.", starters=["Ich fühle mich einsam, wenn …", "Es fühlt sich an, als ob …", "Allein sein ist für mich …", "Mir hilft es, …", "Ich lenke mich ab, indem …"],
 memo=["Wann fühlen Sie sich einsam?", "Wie fühlt sich Einsamkeit an?", "Sind Sie gern allein?", "Was hilft Ihnen gegen Einsamkeit?"],
 culture=("Einsamkeit in Deutschland", "Loneliness is increasingly seen as a social problem in Germany. Studies suggest that around one in four adults feels lonely at least sometimes – and young adults are affected as often as older people. In 2023 the German government adopted a 'Strategie gegen Einsamkeit' (strategy against loneliness), and every June there is an 'Aktionswoche gegen Einsamkeit'. Many cities offer neighbourhood centres ('Nachbarschaftszentren'), clubs and volunteer projects where people can meet. The Telefonseelsorge (0800 111 0 111) is a free, anonymous helpline."),
 pron="ue", pron_items=[("die Einsamkeit", "EIN-sam-keit"), ("unfreiwillig", "UN-frei-wil-lig"), ("unerträglich", "un-er-TRÄG-lich"), ("die Wahrnehmung", "WAHR-neh-mung")])
