"""ep205 – Do you play an instrument? (street interviews) | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(205, "tjHVSxXGfbU", "Do Germans Make Music? | Easy German", 849, ads=[(316, 414, "Sponsor segment (VPN)"), (822, 849, "Membership plug and outro")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Janusch, wie lange spielst du schon Gitarre?"), (J, "Jahrzehnte."), (K, "Mal schauen, ob es hier in Berlin noch andere Musikerinnen und Musiker gibt, mit denen du vielleicht eine Band gründen kannst. Los geht's!"),
 (J, "Spielst du ein Instrument?"), (P, "Ja. Ich spiele Klavier."), (J, "Und wann hast du angefangen?"), (P, "Mit sechs Jahren."), (P, "Ich spiele Flöte und Klavier."), (P, "Leider keins."), (P, "Ich habe Fußball gespielt und Tischtennis."),
 (P, "Ursprünglich Bass, und dann habe ich mir Gitarre, Klavier und ein bisschen Schlagzeug selbst beigebracht."), (J, "Das heißt, du produzierst jetzt Musik."), (P, "Mittlerweile produziere ich ein bisschen, noch nicht so lange."),
 (P, "Ich habe vor knapp zwei Jahren mit dem Klavierspielen angefangen, und ich bin immer noch dabei. Es ist für mich ein bisschen schwer, das in meinem Alter zu lernen, aber ich finde es wunderbar."),
 (P, "Ich habe mit 50 angefangen, Gitarre zu spielen. Und ich bin jetzt ziemlich gut. Ich schreibe meine eigenen Songs."),
 (P, "Ich spiele seit zehn Jahren Gitarre, aber nicht mehr im Unterricht, sondern mittlerweile nur noch, wenn ich Spaß daran habe. Singen tue ich nicht so gut, aber trotzdem gerne, zum Beispiel mit Leuten auf einem Geburtstag. Als Kind habe ich mal Schlagzeug gespielt, nicht so lange. Ich bin eher auf der sportlichen Seite als auf der musikalischen."),
 (P, "Ich mache leider nicht mehr Musik. Bis vor etwa fünf Jahren habe ich sogar Musik im Nebenfach studiert, klassisch und ein bisschen Jazz. Ich habe Geige gelernt."),
 (P, "Ich spiele Schlagzeug. Ich fand es schon immer ein ganz tolles Instrument. Ich habe schon mit 16 angefangen, Schlagzeug zu spielen."), (J, "Oh, toll. Ich liebe Schlagzeug."),
 (P, "Mein Opa ist Schlagzeuglehrer. Und durch einen Film über eine Rockband bin ich da reingekommen. Mein Opa wohnt nur eine halbe Stunde von uns entfernt, dann fahren wir immer hin, und ich übe mit ihm."),
 (P, "Ich spiele Klavier. Es hat über meine Tochter angefangen. Sie hat vor zwei Jahren gesagt, sie möchte Klavier lernen. Und dann habe ich gesagt: Das wollte ich doch eigentlich auch schon immer mal machen."),
 (P, "Ich spiele kein Instrument, aber ich singe schon immer. Ich schreibe selbst Lieder und habe einen Kumpel, der DJ ist. Wir machen manchmal zusammen Musik. Ich singe auch zu Hause unter der Dusche, und ich hatte auch schon Auftritte.", unc("Place omitted")),
 (P, "Ich spiele mehrere Instrumente: Gitarre, Schlagzeug und ein bisschen Keyboard. Als ich zwölf war, habe ich eine Gitarre geschenkt bekommen, und seitdem spiele ich Gitarre."),
 (P, "Ich spiele Gitarre und Mundharmonika, und ich singe."), (J, "Das heißt, du bist ein ausgewachsener Musiker."), (P, "Würde ich nicht sagen. Ich mache das so nebenher. Es macht mir unheimlich Spaß, vor allem Texte zu schreiben. Die Texte, die ich schreibe, sind auf Deutsch, weil ich mich damit am besten ausdrücken kann. Und es ist auch so ein bisschen Loslassen."),
 (P, "Ich habe mit fünf, sechs angefangen und hatte Unterricht bis 19, also bis zum Ende des Gymnasiums. Und seitdem ich in Berlin wohne, habe ich kein Klavier mehr. Mein Zimmer ist zu klein für ein Klavier.", unc("Partly unclear")),
 (J, "Ich habe gehört, du spielst Saxofon. Wie lange schon?"), (P, "Ein Jahr."), (J, "Und welche Musik spielst du mit deinem Saxofon?"), (P, "Unterschiedliche, zum Beispiel Lieder mit viel Rhythmus.", unc("Song titles unclear; omitted")), (J, "Und macht es dir Spaß, Saxofon zu spielen?"), (P, "Ja!"),
 (J, "Welche Art von Musik hast du gespielt, und welche spielst du jetzt?"), (P, "Vorher klassische Sachen oder Popsongs, die auf Gitarre umgeschrieben waren, und jetzt nur noch Punk und Emo-Rock, aber auf der Akustikgitarre.", unc("Slang omitted")),
 (P, "Popmusik, Rockmusik, aber ich singe auch im Chor, manchmal klassisch. Also alles."), (J, "Fantastisch. Und hattest du deine eigene Band?"), (P, "Ja, früher, als ich jung war und zur Schule gegangen bin. Und jetzt mache ich immer noch alleine Musik."),
 (J, "Wie bist du zu deiner Musik gekommen?"), (P, "Mit ungefähr 18. Ein Freund von mir hat ein Lied von Nirvana auf der Akustikgitarre gespielt, und ich fand das so toll. Dann habe ich angefangen, das zu üben, und habe immer weitergemacht. Irgendwann habe ich angefangen, selbst Texte zu schreiben. Ich schreibe erst den Text, und die Melodie kommt später dazu."),
 (P, "Ich habe gerade erst angefangen. Ich finde, Klavier ist ein ganz schönes Instrument, und ich höre es gerne. Ich möchte etwas, wobei ich mich neu erfinden, etwas Neues lernen und im Flow sein kann."),
 (P, "Ich spiele gerne Flöte, weil meine Oma auch gerne Flöte spielt, und es macht auch Spaß, wenn man das lernt."),
 (P, "Ich schreibe ein Lied, ich nehme es auf, und dann spiele ich die Instrumente dazu. Und dann kommt es später auf eine Musikplattform.", unc("Platform and artist name omitted")),
 (P, "Ich habe als Kind einfach angefangen. Ich habe zu Hause immer rauf und runter gesungen, alle Alben auf Englisch, und habe dann einfach nicht mehr aufgehört. Dann habe ich bei Musicals mitgespielt und nette Leute kennengelernt."),
 (J, "Und du hattest keine Eltern so wie ich, die dir gesagt haben: Du hast kein Talent, hör auf damit?"), (P, "Nein. Aber ich hatte auch niemanden, der gesagt hat: Du machst das super toll. Ich habe es einfach gemacht, weil es Spaß gemacht hat.", unc("Partly unclear")),
 (J, "Und singen Sie mit Ihrer Tochter auch?"), (P, "Tatsächlich, ja. Wir sind im Chor."),
 (P, "Ich habe acht Jahre lang im Chor gesungen. Aber dann habe ich aufgehört, weil mir der Chor ein bisschen langweilig geworden war. Jetzt suche ich immer mal wieder, wo ich wieder anfangen kann zu singen."), (J, "Und singst du alleine zu deinem Klavierspiel?"), (P, "Dafür kann ich noch nicht gut genug Klavier spielen, ehrlich gesagt. Ich muss mich so auf die Finger konzentrieren, dass das mit dem Gesang leider noch nicht klappt."),
 (P, "Ich habe eine Gesangsausbildung. Ich unterrichte Musik, ich habe Musik auch studiert, und Gesang mache ich hauptsächlich in der Kirche. Ich bin die Vorsängerin."),
 (J, "Wie ist es mit Solospielen, mit Improvisieren?"), (P, "Eigentlich bin ich nicht der Musiker, der viel improvisieren kann. Ich bin Linkshänder und spiele eine Rechtshändergitarre. Also komme ich sowieso irgendwann an meine Grenzen. Ich kann die Basics, und das reicht für das, was ich mache. Ich habe nicht den Anspruch, ein zweiter Jimi Hendrix zu werden. Dafür bin ich nicht ambitioniert genug."),
 (P, "Ich mache es so, wie ich Lust habe. Es gibt Jahre, in denen ich gar nichts schreibe, und dann gibt es Tage, an denen ich zwei Lieder schreibe. Aber die Pausen dazwischen werden länger."),
 (P, "Ich habe bis jetzt einen Song geschrieben, aber das war ein riesiges Abenteuer. Und mittlerweile schreibe ich mir immer, wenn ich irgendwo Gedankenfetzen erwische, sie auf und versuche, sie auszubauen."),
 (J, "Wie schreibst du deine Lieder?"), (P, "Manchmal kommt mir etwas, wenn ich in der Bahn sitze, und dann schreibe ich es einfach auf dem Handy auf. Zu Hause habe ich A-cappella-Versionen von Sängern, die ich mag. Ich nehme mir den Rhythmus heraus und versuche, darauf etwas zu schreiben. Meistens, wenn ich mich vom Leben inspiriert fühle. Manchmal träume ich auch davon."),
 (P, "Es ist sehr viel Arbeit. Man fängt an zu schreiben, man fängt an zu produzieren, verbringt Stunden damit zu mixen, dann klappen Dinge nicht, dann hat man 50 Versionen. Und irgendwann ist man an dem Punkt, an dem man sagt: Okay, das ist wirklich ein Produkt, hinter dem ich stehen kann."),
 (J, "Wie fühlt es sich an, wenn man Musik macht und es gelingt?"), (P, "Sehr gut und sehr befreiend. Es macht Spaß, und dann ist man in so einem Flow, dass man gar nicht aufhören kann."),
 (J, "Was bedeutet Musik für dich? Warum machst du das?"), (P, "Musik ist eine ganz tolle Sache, um sich mit sich selbst zu beschäftigen und Gefühle auszudrücken, aber auch einfach, um etwas Schönes, Kreatives zu machen. Ich finde es ganz, ganz wichtig."),
 (J, "Wieso ist Schlagzeugspielen so wichtig?"), (P, "Wenn man zum Beispiel einen anstrengenden Tag hatte, kann man sich so richtig auspowern und auf das Schlagzeug hauen. Das macht einfach Spaß."),
 (J, "Was ist das für ein Gefühl, wenn du einen Song singst und denkst: Das passt?"), (P, "Freiheit, irgendwie. Du verbindest dich damit, du denkst an Dinge, die dir passiert sind, oder an Dinge, die du liebst. Du gehst richtig mit der Musik mit, dein Herz geht auf, du bist glücklich und frei und hast Spaß."),
 (K, "Janusch, was möchtest du jetzt noch von unseren Zuschauerinnen und Zuschauern wissen?"), (J, "Welches Instrument ihr spielt und ob ihr singt. Schreibt uns einen Kommentar!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews about making music. Passers-by are not named. Slang, a joke about heavy drinking in blues lyrics, an artist name, a shop brand and song titles that are unclear are omitted; the sponsor segment is omitted.", "high"),
          (231, "munter monika", "Mundharmonika", "ASR", "high"), (270, "yamaha kibo", "(omitted)", "Brand omitted", "high"), (429, "ja, geil", "(omitted)", "Slang omitted", "high"), (477, "smelts like teen spirit von der wana", "ein Lied von Nirvana", "ASR; title generalised", "high"), (544, "spotify / lars dasso", "eine Musikplattform", "Brand and private name omitted", "high"), (718, "saufen", "(omitted)", "Alcohol reference omitted", "high"), (648, "jimmy hendricks", "Jimi Hendrix", "Spelling", "high")]:
    c.log(*a)
vocab(c, """
eine Band gründen | Ausdruck | to start a band | mit denen du vielleicht eine Band gründen kannst | Mit 15 haben wir eine Band gegründet. | l=expression | g=Musik
sich etwas beibringen | Verb, trennbar | to teach oneself sth | habe ich mir Gitarre, Klavier und ein bisschen Schlagzeug selbst beigebracht | Ich habe mir Spanisch selbst beigebracht. | g=Lernen | f=bringt bei – hat beigebracht
Schlagzeug | Nomen | drums | Ich spiele Schlagzeug. | Mein Bruder spielt Schlagzeug. | a=das | p=die Schlagzeuge | g=Musik
Nebenfach | Nomen | minor subject | Musik im Nebenfach studiert | Mein Nebenfach ist Geschichte. | a=das | p=die Nebenfächer | g=Studium
Geige | Nomen | violin | Ich habe Geige gelernt. | Sie spielt Geige im Orchester. | a=die | p=die Geigen | g=Musik
Auftritt | Nomen | performance, gig | ich hatte auch schon Auftritte | Unser erster Auftritt war in einer Bar. | a=der | p=die Auftritte | g=Musik
Mundharmonika | Nomen | harmonica | Ich spiele Gitarre und Mundharmonika | Er spielt Mundharmonika am Lagerfeuer. | a=die | p=die Mundharmonikas | g=Musik
ausgewachsen | Adj. | fully-fledged | ein ausgewachsener Musiker | Das ist ein ausgewachsenes Problem. | l=extra | g=Bewertung
nebenher | Adv. | on the side | Ich mache das so nebenher. | Er studiert und arbeitet nebenher. | g=Arbeit
sich ausdrücken | Verb, trennbar | to express oneself | weil ich mich damit am besten ausdrücken kann | Auf Deutsch kann ich mich noch nicht gut ausdrücken. | g=Kommunikation | f=drückt sich aus – hat sich ausgedrückt
loslassen | Verb, trennbar | to let go | so ein bisschen Loslassen | Du musst lernen loszulassen. | g=Gefühle | f=lässt los – hat losgelassen
umschreiben | Verb, trennbar | to rewrite, to arrange | die auf Gitarre umgeschrieben waren | Ich schreibe den Text um. | g=Musik | f=schreibt um – hat umgeschrieben
sich neu erfinden | Ausdruck | to reinvent oneself | wobei ich mich neu erfinden | Mit 40 hat sie sich neu erfunden. | l=expression | g=Entwicklung
aufnehmen | Verb, trennbar | to record | ich nehme es auf | Wir nehmen ein Album auf. | g=Musik | f=nimmt auf – hat aufgenommen
Chor | Nomen | choir | Wir sind im Chor. | Ich singe in einem Chor. | a=der | p=die Chöre | g=Musik
Gesang | Nomen | singing, vocals | dass das mit dem Gesang leider noch nicht klappt | Sie nimmt Gesangsunterricht. | a=der | p=die Gesänge | g=Musik
improvisieren | Verb | to improvise | der viel improvisieren kann | Im Jazz improvisiert man viel. | g=Musik | f=improvisiert – hat improvisiert
Linkshänder | Nomen | left-hander | Ich bin Linkshänder | Linkshänder schreiben mit links. | a=der | p=die Linkshänder | g=Körper
an seine Grenzen kommen | Ausdruck | to reach one's limits | komme ich sowieso irgendwann an meine Grenzen | Beim Marathon bin ich an meine Grenzen gekommen. | l=expression | g=Herausforderungen
Anspruch | Nomen | aspiration, standard | Ich habe nicht den Anspruch | Sie hat hohe Ansprüche an sich. | a=der | p=die Ansprüche | g=Persönlichkeit
ambitioniert | Adj. | ambitious | nicht ambitioniert genug | Sie ist sehr ambitioniert. | g=Charakter
ausbauen | Verb, trennbar | to develop, to expand | versuche, sie auszubauen | Wir bauen das Projekt aus. | g=Planen | f=baut aus – hat ausgebaut
hinter etwas stehen | Ausdruck | to stand behind sth | ein Produkt, hinter dem ich stehen kann | Ich stehe hinter dieser Entscheidung. | l=expression | g=Meinung
befreiend | Adj. | liberating | sehr befreiend | Das Gespräch war befreiend. | g=Gefühle
sich auspowern | Verb, trennbar | to work off energy | kann man sich so richtig auspowern | Beim Sport kann ich mich auspowern. | l=extra | g=Sport | f=powert sich aus – hat sich ausgepowert
""")
c.grammar_lib("relativ_praep", ["mit denen du vielleicht eine Band gründen kannst", "ein Produkt, hinter dem ich stehen kann", "an dem man sagt"],
 new=["Das ist die Gitarre, auf der ich gelernt habe.", "Die Band, in der ich spiele, heißt „Nachtzug“.", "Das ist ein Lied, bei dem ich immer weinen muss."], title_en="mit denen / hinter dem")
c.grammar_lib("temporale_konjunktionen", ["Als ich zwölf war, habe ich eine Gitarre geschenkt bekommen", "seitdem ich in Berlin wohne, habe ich kein Klavier mehr", "wenn ich in der Bahn sitze"],
 new=["Seitdem ich Klavier spiele, bin ich ruhiger.", "Als ich klein war, wollte ich Sängerin werden.", "Wenn ich traurig bin, höre ich Musik."], title_en="als / seitdem / wenn")
finish(c, title_de="Spielst du ein Instrument?", title_en="Do Germans make music?",
 hook="Piano at six, guitar at fifty, drums with grandpa, singing in the shower and in church: Janusch looks for musicians in Berlin and asks how they started, how they write songs and what music means to them.",
 outcomes=[("Ich spreche über Instrumente und Musikstile.", "I talk about instruments and music styles."), ("Ich erzähle, wie und wann ich angefangen habe.", "I tell how and when I started."), ("Ich beschreibe, was Musik für mich bedeutet.", "I describe what music means to me."), ("Ich benutze als, seitdem und wenn.", "I use als, seitdem and wenn.")],
 komm=["erzählen", "beschreiben", "Gefühle ausdrücken"],
 intro="Janusch, a guitarist himself, asks people in Berlin whether they play an instrument or sing.", speakers=[("Cari", "Easy German"), ("Janusch", "interviewer"), ("Passant/in", "passers-by")], fmt="Street interviews.",
 before=["Do you play an instrument?", "When did you start making music?", "What does music mean to you?"],
 viewing=[("When did one woman start the guitar?", "At 50", "At 6", "At 12", "mit 50"),
          ("Who teaches the young drummer?", "His grandpa", "His mother", "A school teacher", "Opa"),
          ("How did one mother start the piano?", "Through her daughter", "At school", "From YouTube", "Tochter"),
          ("Why don't one woman's song lyrics use English?", "She expresses herself best in German", "She can't speak English", "Her fans want German", "am besten ausdrücken"),
          ("Why doesn't one woman play piano in Berlin?", "Her room is too small", "No time", "She sold it", "zu klein"),
          ("Where does the singing teacher sing mainly?", "In church", "In bars", "In the opera", "Kirche"),
          ("Why can't the left-hander improvise much?", "He plays a right-handed guitar", "He has no time", "He hates jazz", "Rechtshändergitarre"),
          ("Why is drumming important for one boy?", "To work off stress", "To get famous", "For school", "auspowern")],
 tf=[("Janusch spielt seit Jahrzehnten Gitarre.", True, "„Jahrzehnte.“", "Jahrzehnte."),
     ("Eine Frau hat acht Jahre im Chor gesungen und dann aufgehört.", True, "„Ich habe acht Jahre lang im Chor gesungen.“", "acht Jahre lang"),
     ("Ein Musiker schreibt erst die Melodie und dann den Text.", False, "„Ich schreibe erst den Text, und die Melodie kommt später dazu.“", "erst den Text"),
     ("Ein Musiker will ein zweiter Jimi Hendrix werden.", False, "„Ich habe nicht den Anspruch …“", "nicht den Anspruch")],
 dialogues=[("Musik als Hobby", "Unter Kollegen. / Among colleagues.", """Lena: Spielst du eigentlich ein Instrument?
Omar: Ja, Gitarre. Seitdem ich 15 bin.
Lena: Toll! Spielst du in einer Band?
Omar: Nein, nur so nebenher. Aber ich schreibe eigene Songs."""),
  ("Anfangen", "Im Musikladen. / In a music shop.", """Kundin: Ich möchte Klavier lernen, aber ich bin schon 45.
Verkäufer: Dafür ist es nie zu spät!
Kundin: Brauche ich gleich ein Klavier?
Verkäufer: Für den Anfang reicht ein Keyboard.""")],
 open_task="Erzählen Sie von Ihrer Beziehung zur Musik. Spielen Sie ein Instrument oder singen Sie? Wann und wie haben Sie angefangen? Wenn nicht: Welches Instrument würden Sie gern lernen und warum?",
 model="Ich spiele seit drei Jahren Ukulele. Ich habe angefangen, als ich in Corona-Zeiten viel zu Hause war. Am Anfang habe ich mir alles mit Videos selbst beigebracht, später hatte ich ein paar Stunden Unterricht. Ich spiele vor allem Popsongs und singe manchmal dazu, aber nur, wenn niemand zuhört! Musik ist für mich eine Möglichkeit, nach der Arbeit loszulassen. Später würde ich gern Klavier lernen.",
 mission="Hören Sie ein deutschsprachiges Lied, das Sie noch nicht kennen. Notieren Sie fünf Wörter aus dem Text und beschreiben Sie, wie das Lied auf Sie wirkt.", starters=["Ich spiele seit …", "Als ich … war, …", "Ich habe mir … selbst beigebracht.", "Musik bedeutet für mich …", "Ich würde gern … lernen, weil …"],
 memo=["Spielen Sie ein Instrument?", "Wann haben Sie angefangen?", "Singen Sie gern?", "Welche Musik hören Sie?"],
 culture=("Musikland Deutschland", "Germany has a strong amateur music culture: millions of people sing in choirs ('Chöre') or play in local brass bands ('Blaskapellen') and orchestras. Public music schools ('Musikschulen') offer affordable lessons for children. Germany and Austria are home to composers such as Bach, Beethoven, Brahms, Mozart and Schubert. Today, German-language pop, rap and indie music are also very popular, and many young musicians publish their songs on streaming platforms."),
 pron="fremd", pron_items=[("das Keyboard", "KEE-bord (englisch)"), ("improvisieren", "im-pro-vi-SIE-ren"), ("das Saxofon", "Sa-xo-FON"), ("der Gesang", "Ge-SANG")])
