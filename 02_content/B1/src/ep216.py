"""ep216 – Afraid of making mistakes? Learners and native speakers | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(216, "RbtIMGCizu0", "What Do Germans Think of Learners' Mistakes? | Easy German", 925, ads=[(520, 613, "Sponsor segment (language school)"), (890, 925, "Membership plug and outro")])
K, J, L, P = "Cari", "Janusch", "Lernende/r", "Muttersprachler/in"
c.U = [
 (K, "Wir machen heute ein Experiment bei Easy German. Wir haben hier Deutschlernende der Easy German Summer School, und auf der Straße haben wir deutsche Muttersprachler. Wir wollen herausfinden, was passiert, wenn man Angst hat, in der deutschen Sprache Fehler zu machen. Was passiert bei Deutschlernenden, und was denken eigentlich Muttersprachler darüber? Los geht's!"),
 (J, "Sprichst du im Alltag öfter mit Menschen, die noch Deutsch lernen? Und wie ist das für dich?"), (P, "Ja, ich spreche öfter mit Menschen, die noch Deutsch lernen, und ich finde das ganz normal. Ich lerne ja selbst auch eine andere Sprache und freue mich, wenn Leute Rücksicht auf mich nehmen. Das ist wie mit jedem anderen Menschen sprechen."),
 (P, "Ja, das kriege ich schon öfter mit, und ich versuche natürlich, mich ein bisschen anzupassen, langsam zu reden und die Leute zu unterstützen."),
 (P, "Ich habe täglich damit zu tun, weil ich in einer Bibliothek arbeite, und viele kommen zu uns, um die Sprache zu lernen. Dann zeigen wir ihnen Lehrbücher oder Arbeitsbücher, mit denen sie die Sprache lernen können."),
 (P, "Ich habe viele ausländische Freunde, und teilweise lernen sie Deutsch, meistens auf einem einfachen Niveau. Ansonsten reden wir Englisch, meistens ist es ein bisschen gemischt."),
 (K, "Wie fühlst du dich, wenn du in alltäglichen Situationen Deutsch sprechen musst?"), (L, "So allgemein ziemlich gut, nach zwei Jahren. Es hat ein bisschen gedauert, dieses Selbstbewusstsein aufzubauen, aber jetzt geht es mir normalerweise gut. Ich kann alles machen, was ich brauche.", unc("Learner German, lightly smoothed")),
 (L, "Ich fühle mich manchmal frustriert, weil ich mich nicht so gut ausdrücken kann, wie ich es in meiner Muttersprache könnte. Und ich glaube, ich fühle mich auch frustriert, weil ich denke, die anderen Menschen denken vielleicht, ich bin ein bisschen dumm oder nicht intelligent genug.", unc("Learner German, lightly smoothed")),
 (L, "Ich fühle mich unwohl, würde ich sagen. Natürlich habe ich Angst, dass ich Fehler mache, viele Fehler. Deswegen bin ich ein bisschen verschlossen, wenn ich mit anderen Menschen Deutsch spreche.", unc("Learner German, lightly smoothed")),
 (L, "Wenn ich mit Muttersprachlern zusammen bin, dann bin ich eher nervös, würde ich sagen. Aber wenn nicht, dann ist es mir egal."), (K, "Und warum bist du mit Muttersprachlern besonders nervös?"), (L, "Das ist die Frage. Ich habe immer das Gefühl, dass ich ganz doof bin, und das stört mich."),
 (J, "Und was denkst du, wenn jemand beim Deutschsprechen Fehler macht? Nervt es dich manchmal?"), (P, "Nee, weil ich auch sehr viele andere Sprachen gelernt habe, und für mich war es auch wichtig, dass ich korrigiert werde. Ich hatte einen niederländischen Chef, der hat mich nie korrigiert, und dadurch habe ich immer Fehler gemacht."), (J, "Meine Frau korrigiert mich auch nicht."), (P, "Ich verstehe schon den Sinn dahinter: dass man dadurch flüssig spricht. Aber das Problem ist, dass sich dann Fehler einschleichen."),
 (P, "Überhaupt nicht. Ich bin eigentlich schon froh, wenn jemand überhaupt Deutsch spricht. Ob man hilft, hängt davon ab: Manche Leute mögen es, wenn man ihnen hilft, manche nicht. Das merke ich relativ schnell, und dann reagiere ich entsprechend."),
 (J, "Was macht es für dich am schwierigsten, jemanden zu verstehen: falsche Grammatik, falsche Wörter oder falsche Aussprache?"), (P, "Häufig die Betonung. Grammatik ist meistens nicht das Problem. Grammatik kann man sich zurechtbauen, Vokabeln kann man umschreiben, aber wenn jemand eine falsche Betonung hat, dann muss man schon länger überlegen, was er gemeint haben könnte."),
 (P, "Ich glaube, oft verstehe ich die Menschen am wenigsten, die das falsche Herz haben. Ich habe zum Beispiel in Tokio gelebt, und wenn man sich eigentlich versteht, dann kann man sich wunderbar mit Händen und Füßen unterhalten. Schwierig wird es, wenn man sich inhaltlich nicht versteht, weil man ganz andere Werte hat. Das ist, würde ich sagen, das Schwierigste."),
 (P, "Und sonst: wenn jemand ganz schüchtern spricht und man sich nicht in die Augen schaut und nicht versucht, eine Verbindung herzustellen und miteinander um das richtige Wort zu ringen."),
 (P, "Falsche Grammatik finde ich ehrlich gesagt total charmant. Wenn man der, die, das nicht ganz draufhat, ist das immer niedlich. Ich spreche schon seit 42 Jahren Deutsch, und ich rate immer noch.", unc("Joke")),
 (P, "Die Oma meiner Kinder kommt aus England, und bei ihr ist es manchmal immer noch nicht ganz richtig, obwohl sie schon 20 Jahre hier lebt. Ich mag das eigentlich immer, weil es ein Zeichen dafür ist, dass unsere Sprache besonders ist und dass andere Sprachen auch besonders sind."),
 (K, "Denkst du, es ist ein großes Problem, wenn du einen oder zwei oder drei Artikel falsch benutzt?"), (L, "Ich weiß, es ist kein großes Problem. Ich habe mit meiner deutschen Freundin gesprochen, und sie hat gesagt, sie versteht mich. Es ist kein Problem, aber es ist ein Problem für mich.", unc("Learner German, lightly smoothed")),
 (K, "Was denkst du denn, was die Muttersprachler denken, wenn du einen Fehler machst?"), (L, "Wahrscheinlich gar nichts. Aber ich bin so böse mit mir selbst, und das sollte ich nicht machen."), (K, "Und hast du schon mal versucht, die Nervosität abzustellen?"), (L, "Das mache ich regelmäßig. Ich arbeite auf Deutsch, das hilft mir sehr.", unc("Plug omitted")),
 (L, "Ich glaube, manche Leute denken, dass ich mutig bin, und andere Leute denken, dass ich dumm bin. Aber am Ende glaube ich: Was die anderen Menschen denken, sagt mehr über diese Menschen selbst als über mich."),
 (K, "Was denkst du, was deutsche Muttersprachler denken, wenn du einen Fehler machst und nicht perfekt sprichst?"), (L, "Ich denke, sie sind begeistert davon. Sie helfen mir immer. Ich habe einen engen Freund, und wenn wir zusammen sind, sprechen wir immer Deutsch, und er hilft mir einfach. Das freut mich sehr.", unc("Friend's name omitted")),
 (J, "Was denken Sie, wenn jemand beim Deutschsprechen Fehler macht? Nervt es manchmal, besonders am Arbeitsplatz?"), (P, "Ich würde lügen, wenn ich sagen würde, es nervt mich nicht. Es nervt. Aber wenn ich selbst in ein anderes Land gehen würde, wären die Leute dort auch ein bisschen genervt, wenn ich zwei-, dreimal etwas nicht verstehe. Ich sage immer: Stell mir die Frage meinetwegen zehn- oder zwölfmal, das ist mir egal."),
 (P, "Am Ende ist es für mich eigentlich kein Problem. Wenn ich sehe, wie die Leute aufblühen und wie sie es wirklich wollen und sich Mühe geben, diese Sprache zu lernen, dann hat man eigentlich mehr Lust, dabei zu sein und zu helfen.", unc("Slang softened")),
 (P, "Eigentlich nervt es mich nicht. Ich finde es oft auch schön, wie sich das anhört, und man merkt ja, dass die Leute sich Mühe geben. Manchmal ist die Frage: Soll man das jetzt korrigieren? Ist es der Person wichtig, oder ist es auch in Ordnung, zu zeigen, dass man es trotzdem verstanden hat, und man geht einfach weiter im Gespräch?"), (J, "Was würdest du machen?"), (P, "Ich frage immer, weil manche sich das wünschen."),
 (K, "Was können Muttersprachler tun, um Menschen wie dir Mut zu machen und die Angst vor dem Deutschsprechen zu nehmen?"),
 (L, "Für mich ist es schön, wenn sie mit mir Deutsch sprechen und mich auch korrigieren, aber nicht mit einer bösen Reaktion, sondern ganz nett. Und wenn sie mich ein bisschen ermutigen, mit schönen Worten: „Du machst es gut, keine Sorge, Fehler sind normal“, solche Dinge."),
 (L, "Ich denke, es ist wichtig, nicht ins Englische zu wechseln und ein bisschen geduldig zu sein, wenn es manchmal ein bisschen langsam geht, ein Wort zu finden. Ein bisschen warten und nicht ungeduldig sein. Einfach auf Deutsch bleiben."),
 (L, "Früher, als mein Niveau noch nicht so gut war, haben viele deutsche Muttersprachler mit mir Englisch gesprochen, und dadurch habe ich ein bisschen meine Motivation verloren. Wenn Leute mit mir auf Deutsch geblieben sind, hat mir das geholfen.", unc("Learner German, lightly smoothed")),
 (L, "Ich würde sagen, dass das Gesicht wichtig ist. Wenn man sauer aussieht, ist es sehr schwierig."),
 (J, "Was würdest du Deutschlernenden sagen, die Angst haben, mit dir Deutsch zu reden?"), (P, "Dass man die Sprache nur durch Übung lernen kann und wir alle die Angst überwinden müssen. Ich fühle das. Ich finde es auch gruselig, wenn ich eine andere Sprache spreche. Aber einfach probieren, Fehler sind menschlich."),
 (P, "Das ist eigentlich wie mit jeder anderen Fremdsprache: einfach drauflosquatschen, keine Hemmungen haben."),
 (P, "Ich lerne gerade Italienisch und traue mich auch nicht, Italienisch zu sprechen, weil ich denke: Oh, ich mache alles verkehrt und sage dumme Sachen. Aber eigentlich ist es egal, ob man dumme Sachen sagt, weil es keine dummen Sachen gibt."),
 (P, "Ich würde empfehlen, generell zu Veranstaltungen zu gehen, bei denen man sich ganz natürlich austauscht. Bei uns in der Bibliothek haben wir zum Beispiel Sprachcafés oder Brettspielabende. Da kommt man natürlich ins Gespräch oder lernt automatisch die Zahlen, wenn man ein Kartenspiel spielt. Da lernt man die Sprache ganz natürlich."),
 (P, "Einfach machen. So habe ich es auch gemacht. Ich springe immer ins eiskalte Wasser und rede einfach los, alles, was mir einfällt. Und mit Menschen in Kontakt kommen, die auch gewillt sind, einen zu korrigieren. Und viel mit verschiedenen Menschen sprechen, weil die Aussprache bei allen sehr unterschiedlich ist. Jemand aus Bayern wird ganz anders sprechen als ein Berliner oder ein Hamburger."),
 (P, "Ich finde, Deutsch ist eine wahnsinnig schwere Sprache, und jeder, der versucht, sie zu lernen, kriegt meinen vollen Respekt. Ich würde ermutigen und sagen: Einfach probieren, und bei mir kann man auch Fehler machen. Ich würde das nicht schlimm finden."),
 (P, "Ich glaube, dass es zumindest in Deutschland sehr wertgeschätzt wird, wenn Leute überhaupt anfangen, Deutsch zu sprechen. Die Leute finden das eigentlich sympathisch oder manchmal sogar süß und finden auch die Fehler in Ordnung. Ich glaube, dass man diesbezüglich gar keine Angst haben muss."),
 (K, "Janusch, das waren viele interessante Antworten heute, und wir hoffen, dass wir euch ein bisschen die Angst nehmen konnten, Deutsch zu sprechen. Fehler machen ist ganz normal, das gehört dazu, wenn man eine Sprache lernt. Und guckt euch Janusch an: Der macht auch immer noch Fehler."), (J, "Stolz darauf!"),
]
for a in [(0, "(whole video)", "(edited)", "Interviews with learners from the Easy German Summer School and native speakers on the street. Nobody is named; learner German is only lightly smoothed (marked); a remark comparing another country is omitted; the sponsor segment and plugs are omitted.", "high"),
          (99, "durchstrecken", "(omitted)", "Unclear", "low"), (153, "geschlossen", "verschlossen", "Word choice", "medium"), (381, "easy german mitglied und kleine werbung", "(omitted)", "Plug omitted", "high"), (427, "max", "einen engen Freund", "Private name omitted", "high"), (475, "bock", "Lust", "Slang softened", "high"), (797, "sabel einfach los", "rede einfach los", "ASR / colloquial", "medium"), (850, "(remark about France)", "(omitted)", "Stereotype omitted", "high")]:
    c.log(*a)
vocab(c, """
Rücksicht nehmen | Ausdruck | to be considerate | wenn Leute Rücksicht auf mich nehmen | Bitte nimm Rücksicht auf die Nachbarn! | l=expression | g=Beziehungen
sich anpassen | Verb, trennbar | to adapt | mich ein bisschen anzupassen | Kinder passen sich schnell an. | g=Verhalten | f=passt sich an – hat sich angepasst
Niveau | Nomen | level | auf einem einfachen Niveau | Welches Niveau hast du? | a=das | p=die Niveaus | g=Lernen
Selbstbewusstsein | Nomen | self-confidence | dieses Selbstbewusstsein aufzubauen | Sie hat viel Selbstbewusstsein. | a=das | p=(kein Plural) | g=Gefühle
frustriert | Adj. | frustrated | Ich fühle mich manchmal frustriert | Er ist frustriert, weil es nicht klappt. | g=Gefühle
unwohl | Adj. | uncomfortable | Ich fühle mich unwohl | In großen Gruppen fühle ich mich unwohl. | g=Gefühle
verschlossen | Adj. | reserved, closed | Deswegen bin ich ein bisschen verschlossen | Er ist ein verschlossener Mensch. | g=Charakter
korrigieren | Verb | to correct | dass ich korrigiert werde | Bitte korrigier mich! | g=Lernen | f=korrigiert – hat korrigiert
flüssig | Adj. | fluent | dass man dadurch flüssig spricht | Sie spricht flüssig Deutsch. | g=Lernen
sich einschleichen | Verb, trennbar | to creep in | dass sich dann Fehler einschleichen | Ein Fehler hat sich eingeschlichen. | l=extra | g=Lernen | f=schleicht sich ein – hat sich eingeschlichen
entsprechend | Adv. | accordingly | dann reagiere ich entsprechend | Zieh dich dem Wetter entsprechend an. | g=Verhalten
Betonung | Nomen | stress, intonation | Häufig die Betonung. | Die Betonung liegt auf der ersten Silbe. | a=die | p=die Betonungen | g=Aussprache
umschreiben | Verb, trennbar | to paraphrase | Vokabeln kann man umschreiben | Wenn du das Wort nicht kennst, umschreib es! | g=Kommunikation | f=umschreibt – hat umschrieben
mit Händen und Füßen | Ausdruck | using gestures | wunderbar mit Händen und Füßen unterhalten | Wir haben uns mit Händen und Füßen verständigt. | l=expression | g=Kommunikation
ringen um | Verb | to struggle for | um das richtige Wort zu ringen | Er ringt um Worte. | l=extra | g=Kommunikation | f=ringt – hat gerungen
niedlich | Adj. | cute | ist das immer niedlich | Das Baby ist so niedlich! | g=Bewertung
abstellen | Verb, trennbar | to switch off, to stop | die Nervosität abzustellen | Stell bitte den Fernseher ab! | g=Gefühle | f=stellt ab – hat abgestellt
begeistert | Adj. | enthusiastic, thrilled | Ich denke, sie sind begeistert davon. | Wir waren begeistert vom Konzert. | g=Gefühle
aufblühen | Verb, trennbar | to blossom | wie die Leute aufblühen | Seit dem Umzug ist sie richtig aufgeblüht. | g=Entwicklung | f=blüht auf – ist aufgeblüht
sich Mühe geben | Ausdruck | to make an effort | sich Mühe geben | Er gibt sich viel Mühe. | l=expression | g=Lernen
ermutigen | Verb | to encourage | wenn sie mich ein bisschen ermutigen | Meine Lehrerin hat mich immer ermutigt. | g=Beziehungen | f=ermutigt – hat ermutigt
Hemmung | Nomen | inhibition | keine Hemmungen haben | Er hat keine Hemmungen, Fremde anzusprechen. | a=die | p=die Hemmungen | g=Gefühle
gewillt | Adj. | willing | die auch gewillt sind, einen zu korrigieren | Ich bin gewillt zu helfen. | l=extra | g=Verhalten
wertschätzen | Verb, trennbar | to appreciate | sehr wertgeschätzt wird | Ich schätze deine Hilfe sehr wert. | g=Beziehungen | f=schätzt wert – hat wertgeschätzt
diesbezüglich | Adv. | in this regard | dass man diesbezüglich gar keine Angst haben muss | Diesbezüglich habe ich keine Fragen. | l=extra | g=Kommunikation
""")
c.grammar_lib("konj2", ["Ich würde lügen, wenn ich sagen würde, es nervt mich nicht.", "wie ich es in meiner Muttersprache könnte"],
 new=["Wenn alle langsamer sprechen würden, würde ich mehr verstehen.", "Ich würde mich freuen, wenn du mich korrigierst.", "Wenn ich keine Angst hätte, würde ich mehr sprechen."], title_en="Ich würde lügen, wenn …")
c.grammar_new("passiv_praesens_b1", "Passiv Präsens", "Present passive",
 "The passive focuses on the action, not on who does it. Form: werden (conjugated) + Partizip II at the end. In subordinate clauses, 'werden' moves to the end: dass ich korrigiert werde.",
 [["Person", "Passiv Präsens"], ["ich", "werde korrigiert"], ["du", "wirst korrigiert"], ["er/sie/es", "wird korrigiert"], ["wir/sie/Sie", "werden korrigiert"], ["ihr", "werdet korrigiert"]],
 ["dass ich korrigiert werde", "sehr wertgeschätzt wird"],
 ["Ich möchte gern korrigiert werden.", "Im Sprachcafé wird viel gesprochen.", "Fehler werden meistens akzeptiert."],
 "With a modal verb: Ich möchte korrigiert werden (modal + Partizip II + werden).",
 [("Man korrigiert mich oft. → Ich ___ oft ___.", "werde … korrigiert"), ("Man schätzt Deutschlernende. → Deutschlernende ___ ___.", "werden geschätzt")])
finish(c, title_de="Angst vor Fehlern?", title_en="What do Germans think of learners' mistakes?",
 hook="Learners from the Easy German Summer School admit that they feel nervous, frustrated or 'stupid' when they make mistakes – while native speakers on the street say they find wrong articles charming, appreciate every effort and only find stress or shyness harder than grammar.",
 outcomes=[("Ich spreche über Gefühle beim Sprachenlernen.", "I talk about feelings when learning a language."), ("Ich sage, wie ich korrigiert werden möchte.", "I say how I'd like to be corrected."), ("Ich gebe Tipps gegen Sprechangst.", "I give tips against speaking anxiety."), ("Ich benutze das Passiv Präsens.", "I use the present passive.")],
 komm=["Gefühle beschreiben", "um Korrektur bitten", "ermutigen"],
 intro="An experiment: learners from the Easy German Summer School and native speakers on the street talk about the fear of making mistakes.", speakers=[("Cari", "interviewer (learners)"), ("Janusch", "interviewer (street)"), ("Lernende/r", "Summer School participants"), ("Muttersprachler/in", "native speakers on the street")], fmt="Street interviews (two perspectives).",
 before=["Are you afraid of making mistakes in German?", "Do you want to be corrected?", "What do you think native speakers think of your mistakes?"],
 viewing=[("Why does the librarian talk to learners every day?", "Many come to the library to learn German", "She teaches German", "She lives abroad", "Bibliothek"),
          ("Why does one learner feel frustrated?", "She can't express herself as in her mother tongue", "Germans are rude", "She has no time", "ausdrücken"),
          ("Why was the Dutch boss a problem for one man?", "He never corrected him", "He spoke too fast", "He was strict", "nie korrigiert"),
          ("What is hardest to understand for one native speaker?", "Wrong stress/intonation", "Wrong articles", "Accents", "Betonung"),
          ("How long has one man spoken German?", "42 years – and he still guesses", "2 years", "10 years", "42 Jahren"),
          ("What made one learner lose motivation?", "Native speakers switching to English", "Difficult grammar", "Bad teachers", "Englisch"),
          ("What does the library offer?", "Language cafés and board game evenings", "Free courses", "Translation", "Sprachcafés"),
          ("What does Janusch say about his own mistakes?", "He's proud of them", "He's ashamed", "He never makes any", "Stolz")],
 tf=[("Alle Muttersprachler finden Fehler nervig.", False, "„Eigentlich nervt es mich nicht.“", "nervt es mich nicht"),
     ("Eine Lernende ist besonders mit Muttersprachlern nervös.", True, "„Wenn ich mit Muttersprachlern zusammen bin, dann bin ich eher nervös …“", "eher nervös"),
     ("Ein Muttersprachler fragt immer, ob er korrigieren soll.", True, "„Ich frage immer …“", "Ich frage immer"),
     ("Eine Frau traut sich, ohne Angst Italienisch zu sprechen.", False, "„… traue mich auch nicht, Italienisch zu sprechen …“", "traue mich auch nicht")],
 dialogues=[("Bitte korrigieren!", "Beim Sprachtandem. / At a language tandem.", """Ana: Kannst du mich bitte korrigieren, wenn ich Fehler mache?
Lukas: Klar. Immer oder nur bei wichtigen Fehlern?
Ana: Nur bei wichtigen, sonst werde ich nervös.
Lukas: Okay. Und keine Sorge: Fehler sind ganz normal."""),
  ("Auf Deutsch bleiben", "Im Café. / In a café.", """Kellner: Would you like to order in English?
Mira: Nein, danke, lieber auf Deutsch. Ich lerne noch.
Kellner: Super! Was darf es sein?
Mira: Ich hätte gern einen Tee und ein Stück Kuchen, bitte.""")],
 open_task="Wie fühlen Sie sich, wenn Sie Deutsch sprechen? Wovor haben Sie Angst? Was hilft Ihnen? Was wünschen Sie sich von Muttersprachlern?",
 model="Wenn ich Deutsch spreche, bin ich oft nervös, besonders am Telefon. Ich habe Angst, dass die anderen mich für dumm halten. Aber dieses Video hat mir gezeigt, dass viele Muttersprachler Fehler eher charmant finden. Mir hilft es, wenn die Leute langsam sprechen und geduldig sind. Ich möchte gern korrigiert werden, aber freundlich. Und ich wünsche mir, dass die Leute nicht sofort ins Englische wechseln. Mein Tipp: Gehen Sie in ein Sprachcafé – da ist die Atmosphäre ganz entspannt.",
 mission="Sagen Sie diese Woche in einem Gespräch auf Deutsch einmal bewusst: „Bitte bleiben Sie bei Deutsch“ oder „Kannst du mich korrigieren?“", starters=["Wenn ich Deutsch spreche, fühle ich mich …", "Ich habe Angst, dass …", "Mir hilft es, wenn …", "Ich möchte (nicht) korrigiert werden, weil …", "Fehler sind …"],
 memo=["Haben Sie Angst vor Fehlern?", "Möchten Sie korrigiert werden?", "Was hilft Ihnen beim Sprechen?", "Was können Muttersprachler tun?"],
 culture=("Sprachcafés und Tandems", "In many German cities, libraries, universities and adult education centres ('Volkshochschulen') organise free 'Sprachcafés' where learners and native speakers meet informally. Another popular format is the 'Sprachtandem': two people teach each other their native languages. Many learners complain that Germans switch to English too quickly – it is perfectly polite to say: 'Können wir bitte auf Deutsch weitersprechen? Ich möchte üben.'"),
 pron="melodie", pron_items=[("Kannst du mich korrigieren?", "steigend am Ende"), ("Fehler sind menschlich.", "fallend"), ("Keine Sorge!", "fallend, freundlich"), ("Einfach probieren!", "fallend, ermutigend")])
