"""ep142 – German Two-Part Conjunctions | Super Easy German 199"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(142, "UEYP6GCxr0k", "German Two-Part Conjunctions | Super Easy German 199", 460, ads=[(225, 322, "App plug (quiz game)"), (414, 460, "Membership plug")])
H, J = "Cari", "Janusch"
c.U = [
 (H, "Hallo, Leute! Ihr habt bestimmt schon mal von Konjunktionen in der deutschen Sprache gehört. Das sind Wörter, die zwei Satzteile oder Satzglieder miteinander verbinden. Typische Konjunktionen sind „und“, „sondern“, „oder“, „trotzdem“. Und es gibt Konjunktionen, die nur aus einem einzigen Wort bestehen. Es gibt aber auch Konjunktionen, die aus mehreren Wörtern bestehen, und davon möchten wir euch heute gerne drei wichtige vorstellen, nämlich die Konjunktionen „entweder … oder“, „sowohl … als auch“ und „weder … noch“. Los geht's!"),
 (J, "Schau mal hier: Ich mache ein lustiges Meme.", unc("ASR: 'mir'")), (H, "Was machst du?"), (J, "Die Leute finden mich nämlich amüsant.", unc("Partly unclear")),
 (H, "Gut. Was ist denn aus deiner Leidenschaft geworden?", unc("Partly unclear")), (J, "Jetzt mache ich sowohl Memes als auch TikTok-Videos.", unc("ASR: 'links … diktum videos'")),
 (H, "In dieser Szene habt ihr gesehen, wie Janusch mir ein selbstgemachtes Meme zeigt. Janusch erklärt dazu: „Ich mache jetzt sowohl Memes als auch TikTok-Videos.“ Und diese Konjunktion „sowohl … als auch“ bedeutet eigentlich einfach nur „und“. Janusch könnte auch sagen: „Ich mache jetzt Memes und TikTok-Videos.“ „Sowohl … als auch“ klingt allerdings ein bisschen formeller, und es klingt auch wie eine Aufzählung. Also man kann sagen: Ich mache das und das. Ich mache sowohl das als auch das."),
 (H, "Würdest du heute mal den Müll rausbringen, statt nichts zu machen?", unc("Partly unclear")), (J, "Ich denke, dass ich heute sowohl ein Meme machen kann als auch den Müll rausbringe.", unc("Partly unclear")),
 (H, "Hier seht ihr, dass „sowohl … als auch“ nicht nur zwei Satzglieder verbinden kann, sondern auch zwei ganze Nebensätze. Janusch sagt: „Ich denke, dass ich heute sowohl ein neues Meme machen kann als auch dass ich den Müll rausbringen kann.“ Es sind also zwei eigene Nebensätze, die hier verknüpft werden."),
 (J, "Guck mal, das ist gar nicht schlecht."), (H, "Und wo postest du das?"), (J, "Weiß ich noch nicht: entweder auf Facebook oder auf Instagram. Oder beides.", unc("Partly unclear")),
 (H, "Hier frage ich Janusch, wo er sein neues Meme posten möchte, und er antwortet: „Entweder auf Facebook oder auf Instagram.“ Dieses „entweder … oder“ ist eigentlich das Gleiche, als wenn man einfach nur „oder“ sagt. Janusch könnte auch sagen: „Ich poste das auf Facebook oder Instagram.“ Und man benutzt dieses „entweder … oder“ immer dann, wenn man besonders betonen möchte, dass man zwei Optionen hat oder dass es eine Auswahl gibt.", unc("ASR: 'team'")),
 (H, "Wenn ich dir zum Beispiel sagen möchte, dass du zwischen zwei Optionen wählen sollst, dann sage ich: „Entweder wir machen jetzt das, oder wir machen das.“ Das ist also eine besondere Form der Betonung, dass man zwei Auswahlmöglichkeiten hat."),
 (J, "Cari, was machen wir am Wochenende?"), (H, "Wir könnten entweder Fahrrad fahren oder ins Museum gehen."),
 (H, "Jetzt kommen wir zur dritten und letzten Konjunktion, und das ist vielleicht auch die schwierigste, denn die Konjunktion „weder … noch“ hat eine verneinende Bedeutung. Schauen wir mal rein."),
 (J, "Es tut mir leid, Cari, aber ich habe weder Lust aufs Fahrradfahren noch aufs Museum."), (H, "Was willst du denn sonst machen?"), (J, "Vielleicht noch ein, zwei Memes.", unc("Partly unclear")),
 (H, "Janusch sagt, dass er weder Lust auf Fahrradfahren noch auf einen Museumsbesuch hat. Natürlich, er will lieber Memes basteln. Dieses Wort hier, „weder … noch“, ist also eine doppelte Verneinung. Man könnte auch einfach sagen: „Ich will nicht Fahrrad fahren, und ich will nicht ins Museum gehen.“ Aber „weder … noch“ klingt ein bisschen eleganter und ist einfach eine schöne Art, zwei Sachen auf einmal zu verneinen.", unc("Partly unclear")),
 (H, "Genau wie bei den anderen Konjunktionen kann „weder … noch“ sowohl einzelne Satzglieder als auch ganze Nebensätze miteinander verbinden. Und wie das aussieht, wenn man zwei Sätze verbindet, seht ihr in der nächsten Szene."),
 (J, "So ein Mist!"), (H, "Was denn?"), (J, "Ich kann weder mein Handy finden, noch kann ich meinen Computer hochfahren."), (H, "Ja, super! Dann können wir jetzt Fahrrad fahren gehen."),
 (H, "Wir hoffen, dass ihr in diesem Video sowohl etwas Neues gelernt habt als auch Spaß hattet."),
]
for a in [(0, "(whole video)", "(edited)", "Grammar explanation by Cari with scenes acted by Janusch; captions partly garbled ('Meme' is recognised as 'mir', 'mainz', 'nimmt').", "medium"),
          (38, "egal wie schau mal hier ich mache ein lustiges mir", "Schau mal hier: Ich mache ein lustiges Meme.", "ASR", "medium"), (51, "aus deinert x.org leidenschaft", "aus deiner Leidenschaft", "ASR", "low"),
          (51, "sowohl links als auch diktum videos nimmt und tecdoc videos", "sowohl Memes als auch TikTok-Videos", "ASR", "medium"), (67, "janisch", "Janusch", "ASR (name)", "high"),
          (105, "wie ars vivendi heute mal den müll raus bringt stadt nichts zu machen", "Würdest du heute mal den Müll rausbringen, statt nichts zu machen?", "ASR; low confidence", "low"),
          (137, "kann die man niemals fertig", "(omitted)", "Unclear", "low"), (153, "wusste dass", "Weiß ich noch nicht:", "ASR", "low"), (160, "sein neues team", "sein neues Meme", "ASR", "medium"),
          (330, "vereinende bedeutung", "verneinende Bedeutung", "ASR", "high"), (330, "carli", "Cari", "ASR (name)", "high"), (346, "vielleicht noch ein zwei -", "Vielleicht noch ein, zwei Memes.", "ASR", "low"),
          (355, "natürlich ihre liebe - basteln", "Natürlich, er will lieber Memes basteln.", "ASR", "low")]:
    c.log(*a)
vocab(c, """
Konjunktion | Nomen | conjunction | Ihr habt bestimmt schon mal von Konjunktionen in der deutschen Sprache gehört. | „Und“ ist eine Konjunktion. | a=die | p=die Konjunktionen | g=Grammatik
Satzglied | Nomen | sentence element, clause part | die zwei Satzteile oder Satzglieder miteinander verbinden | Das Subjekt ist ein Satzglied. | a=das | p=die Satzglieder | l=extra | g=Grammatik
verbinden | Verb | to connect | die zwei Satzteile oder Satzglieder miteinander verbinden | Die Brücke verbindet zwei Ufer. | g=Grammatik | f=verbindet – verband – hat verbunden
bestehen aus | Verb + Dat. | to consist of | die nur aus einem einzigen Wort bestehen | Das Team besteht aus fünf Leuten. | g=Grammatik | f=besteht – bestand – hat bestanden
vorstellen | Verb, trennbar | to present | davon möchten wir euch heute gerne drei wichtige vorstellen | Ich stelle euch meinen Plan vor. | g=Kommunikation | f=stellt vor – hat vorgestellt
amüsant | Adj. | amusing | Die Leute finden mich nämlich amüsant. | Der Film war sehr amüsant. | g=Bewertung
Leidenschaft | Nomen | passion | Was ist denn aus deiner Leidenschaft geworden? | Musik ist meine Leidenschaft. | a=die | p=die Leidenschaften | g=Freizeit
selbstgemacht | Adj. | homemade | wie Janusch mir ein selbstgemachtes Meme zeigt | Der Kuchen ist selbstgemacht. | g=Freizeit
Aufzählung | Nomen | list, enumeration | es klingt auch wie eine Aufzählung | Die Aufzählung ist sehr lang. | a=die | p=die Aufzählungen | g=Grammatik | n=aufzählen
den Müll rausbringen | Ausdruck | to take out the rubbish | Würdest du heute mal den Müll rausbringen | Wer bringt heute den Müll raus? | l=expression | g=Haushalt
Nebensatz | Nomen | subordinate clause | sondern auch zwei ganze Nebensätze | Im Nebensatz steht das Verb am Ende. | a=der | p=die Nebensätze | g=Grammatik
verknüpfen | Verb | to link | die hier verknüpft werden | Wir verknüpfen die zwei Ideen. | l=extra | g=Grammatik | f=verknüpft – hat verknüpft
posten | Verb | to post (online) | Und wo postest du das? | Sie postet jeden Tag ein Foto. | g=Medien | f=postet – hat gepostet
betonen | Verb | to emphasise | wenn man besonders betonen möchte, dass man zwei Optionen hat | Ich möchte betonen, dass das wichtig ist. | g=Kommunikation | f=betont – hat betont
Option | Nomen | option | dass man zwei Optionen hat | Wir haben zwei Optionen. | a=die | p=die Optionen | g=Entscheidungen
Auswahl | Nomen | choice, selection | oder dass es eine Auswahl gibt | Die Auswahl ist groß. | a=die | p=(kein Plural) | g=Entscheidungen
wählen | Verb | to choose | zwischen zwei Optionen wählen sollst | Du kannst zwischen Tee und Kaffee wählen. | g=Entscheidungen | f=wählt – hat gewählt
Museum | Nomen | museum | oder ins Museum gehen | Wir gehen am Sonntag ins Museum. | a=das | p=die Museen | g=Freizeit
verneinend | Adj. | negating, negative | hat eine verneinende Bedeutung | „Nicht“ ist ein verneinendes Wort. | l=extra | g=Grammatik
basteln | Verb | to make, to craft | er will lieber Memes basteln | Die Kinder basteln Laternen. | g=Freizeit | f=bastelt – hat gebastelt
doppelt | Adj. | double | ist also eine doppelte Verneinung | Ich habe das Buch doppelt. | g=Grammatik
elegant | Adj. | elegant | aber „weder … noch“ klingt ein bisschen eleganter | Das klingt eleganter. | g=Bewertung
Mist | Interjektion, ugs. | damn, rubbish | So ein Mist! | Mist, ich habe den Bus verpasst! | g=Reaktionen | n=mild; neutral: So ein Pech!
hochfahren | Verb, trennbar | to boot up (computer) | noch kann ich meinen Computer hochfahren | Der Laptop fährt langsam hoch. | g=Technik | f=fährt hoch – hat hochgefahren
""")
c.grammar_new("zweiteilige_konjunktionen", "Zweiteilige Konjunktionen: sowohl … als auch, entweder … oder, weder … noch", "Two-part conjunctions",
 "Two-part conjunctions connect two words, phrases or even clauses. sowohl … als auch = both … and (like 'und', a bit more formal, sounds like a list). entweder … oder = either … or (stresses that there are two options). weder … noch = neither … nor (negates both parts – no extra 'nicht' or 'kein'!). Word order: with phrases nothing changes (Ich habe weder Zeit noch Lust). When 'entweder' or 'weder' start a main clause, the verb can come right after them or in position 2: Entweder wir fahren Rad, oder wir gehen ins Museum. – Ich kann weder mein Handy finden, noch kann ich meinen Computer hochfahren (after noch: verb second).",
 {"head": ["Konjunktion", "Bedeutung", "Beispiel"], "rows": [["sowohl … als auch", "das eine und das andere", "Ich mache sowohl Memes als auch TikToks."], ["entweder … oder", "nur eins von zwei", "Entweder Facebook oder Instagram."], ["weder … noch", "keins von beiden", "Ich habe weder Lust aufs Rad noch aufs Museum."]]},
 ["Jetzt mache ich sowohl Memes als auch TikTok-Videos.", "Wir könnten entweder Fahrrad fahren oder ins Museum gehen.", "Ich kann weder mein Handy finden, noch kann ich meinen Computer hochfahren."],
 ["Sie spricht sowohl Englisch als auch Spanisch.", "Entweder du kommst mit, oder du bleibst hier.", "Ich trinke weder Kaffee noch Tee."],
 "weder … noch already contains the negation: not 'weder … noch nicht'.",
 [{"q": "Ich mag Hunde und Katzen. → Ich mag sowohl … als auch …", "a": "sowohl Hunde als auch Katzen"}, {"q": "Ich habe keine Zeit und keine Lust. → weder … noch", "a": "Ich habe weder Zeit noch Lust."}, {"q": "Nur eins von zwei: …", "a": "entweder … oder"}])
c.grammar_lib("sowohl_als_auch", ["Ich denke, dass ich heute sowohl ein Meme machen kann als auch den Müll rausbringe."],
 new=["Ich denke, dass sowohl du als auch ich recht haben.", "Das Hotel ist sowohl günstig als auch schön.", "Sowohl Cari als auch Janusch machen Videos."],
 note="sowohl … als auch also works inside a dass-clause (verbs at the end).", title_en="sowohl … als auch in subordinate clauses")
c.grammar_lib("konj2_modal", ["Wir könnten entweder Fahrrad fahren oder ins Museum gehen.", "Würdest du heute mal den Müll rausbringen, statt nichts zu machen?"],
 new=["Wir könnten ins Kino gehen.", "Würdest du mir bitte helfen?", "Wir könnten entweder kochen oder bestellen."],
 note="Suggestions with könnten; polite requests with würdest du …?", title_en="Suggestions: Wir könnten …")
finish(c, title_de="Zweiteilige Konjunktionen", title_en="German two-part conjunctions",
 hook="Janusch has a new passion: memes. In funny scenes about memes, TikTok, rubbish and weekend plans, Cari explains three two-part conjunctions: sowohl … als auch (both … and), entweder … oder (either … or) and weder … noch (neither … nor).",
 outcomes=[("Ich verwende sowohl … als auch.", "I use sowohl … als auch."), ("Ich verwende entweder … oder für Optionen.", "I use entweder … oder for options."), ("Ich verneine zwei Dinge mit weder … noch.", "I negate two things with weder … noch."), ("Ich mache Vorschläge mit könnten.", "I make suggestions with könnten.")],
 komm=["Optionen anbieten", "zwei Dinge ablehnen", "aufzählen"],
 intro="Cari explains three two-part conjunctions, illustrated by scenes in which Janusch makes memes instead of doing chores.", speakers=[("Cari", "presenter"), ("Janusch", "actor")], fmt="Grammar video with acted scenes.",
 before=["How do you say 'neither … nor' in your language?", "What do you post on social media?", "What are you planning for the weekend?"],
 viewing=[("What is Janusch's new hobby?", "Making memes", "Painting", "Cooking", None), ("How many conjunctions are presented?", "Three", "Two", "Five", None),
          ("Which conjunction is the most difficult, according to Cari?", "weder … noch", "sowohl … als auch", "entweder … oder", None),
          ("What does sowohl … als auch basically mean?", "und", "oder", "aber", "einfach nur „und“"),
          ("Where does Janusch want to post his meme?", "Either on Facebook or on Instagram", "On TikTok only", "Nowhere", "Facebook"),
          ("What does Cari suggest for the weekend?", "Cycling or the museum", "Cinema or theatre", "Shopping", "Fahrrad fahren"),
          ("Why can't Janusch make memes at the end?", "He can't find his phone and his computer won't start", "He is tired", "He has no ideas", "hochfahren"),
          ("Why does weder … noch sound better than nicht … und nicht?", "It sounds more elegant", "It is shorter", "It is newer", "eleganter")],
 tf=[("„Trotzdem“ nennt Cari als typische Konjunktion.", True, "„… „oder“, „trotzdem“.“", "trotzdem"),
     ("„Sowohl … als auch“ klingt informeller als „und“.", False, "„… klingt allerdings ein bisschen formeller …“", "formeller"),
     ("„Entweder … oder“ betont, dass es eine Auswahl gibt.", True, "„… dass es eine Auswahl gibt.“", "Auswahl"),
     ("„Weder … noch“ ist eine doppelte Verneinung.", True, "„… eine doppelte Verneinung.“", "doppelte Verneinung")],
 dialogues=[("Wochenendpläne", "Ein Paar plant. / A couple making plans.", """Tom: Was machen wir am Samstag? Entweder wir gehen wandern, oder wir fahren an den See.
Sara: Ich habe weder Lust auf Wandern noch auf den See. Es soll regnen.
Tom: Dann könnten wir ins Kino gehen.
Sara: Gute Idee! Und danach sowohl Pizza als auch Eis!"""),
  ("Im Restaurant", "Bestellung. / Ordering.", """Kellner: Möchten Sie Suppe oder Salat dazu?
Gast: Kann ich sowohl Suppe als auch Salat haben?
Kellner: Leider nur entweder Suppe oder Salat.
Gast: Dann nehme ich den Salat. Und ich möchte weder Zwiebeln noch Knoblauch, bitte.""")],
 open_task="Schreiben Sie über Ihr Wochenende oder Ihre Hobbys (60–80 Wörter) und verwenden Sie alle drei zweiteiligen Konjunktionen mindestens einmal.",
 model="Am Wochenende habe ich meistens zwei Möglichkeiten: Entweder ich treffe mich mit Freunden in der Stadt, oder ich bleibe zu Hause und lese. Ich lese sowohl Romane als auch Comics, am liebsten auf dem Balkon. Letzten Sonntag hatte ich aber weder Lust auf Bücher noch auf Freunde – ich war einfach müde. Deshalb habe ich den ganzen Tag Memes angeschaut, so wie Janusch. Nächstes Wochenende möchte ich sowohl Sport machen als auch meine Familie besuchen.",
 mission="Entscheidungsspiel: Ihr Partner bietet Ihnen zwei Optionen an (entweder … oder). Sie antworten mit sowohl … als auch oder weder … noch und begründen.", starters=["Entweder … oder …?", "Ich möchte sowohl … als auch …", "Ich habe weder Lust auf … noch auf …", "Wir könnten …", "Dann lieber …"],
 memo=["Was machen Sie sowohl gern als auch oft?", "Was mögen Sie weder … noch …?", "Entweder Stadt oder Land – was ist Ihnen lieber?", "Welche Social-Media-Apps benutzen Sie?"],
 culture=("Memes, TikTok und Deutschlernen", "Social media are popular tools for learning German: creators post short videos with grammar tips, memes play with typical German words (like the famous 'Doch!' or long compound nouns), and many learners follow German-speaking influencers to hear everyday language. In Germany, Instagram and YouTube are the most used platforms among young people, followed by TikTok; Facebook is used more by older generations. Making memes yourself – as Janusch does – is a fun way to practise: you have to understand the language very well to be funny in it."),
 pron="melodie", pron_items=[("ENTweder … ODer", "both parts stressed"), ("SOwohl … als AUCH", "both parts stressed"), ("WEder … NOCH", "both parts stressed"), ("Ich habe weder Zeit noch Lust. ↘", "falling")])
