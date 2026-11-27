"""ep010 – First Time You Felt Like an Adult | Easy German 567"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(10, "2oONLoiv9Ng", "First Time You Felt Like an Adult | Easy German 567", 925, ads=[(415, 512, "ich erinnere mich noch an einen Moment … lingoda … 20 € sparen")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Janusch, du bist jetzt 64 Jahre alt. Fühlst du dich eigentlich schon so richtig erwachsen?"),
 (J, "Na, immer weniger, immer weniger. Ich fühlte mich mit 21 so richtig alt. Ich sagte sogar meinen Freunden: Ich fühle mich, als ob ich 74 wäre. Weil wir ja Philosophie studiert haben, und das war ernst."),
 (H, "Okay."), (J, "Und jetzt bin ich aber darüber hinweg."), (H, "Janusch, der Benjamin Button des echten Lebens!", unc("ASR: 'der Benjamin Watten des echten Lebens' – reference to the film character Benjamin Button")),
 (H, "Wir fragen heute auf der Straße: Wann hast du dich zum ersten Mal so richtig erwachsen gefühlt? Juhu, let's go, los geht's!"),
 (I, "Wann hast du dich zum ersten Mal so richtig erwachsen gefühlt?"),
 (P(1), "Zum ersten Mal richtig erwachsen habe ich mich gefühlt, als unser Sohn geboren wurde, als ich ihn das erste Mal in der Hand hatte. Das hat mein ganzes Leben verändert."),
 (P(2), "Zum ersten Mal in meinem Leben habe ich mich so richtig erwachsen gefühlt, als ich meine eigene Wohnung, mein eigenes Auto und meinen eigenen Job hatte, und das alle drei Sachen zusammen."), (I, "Wie alt warst du da?"), (P(2), "Da war ich 21."),
 (P(3), "Als meine Eltern auf mich gehört haben, dann war es so weit. Als das, was ich gesagt habe, ernst genommen wurde und umgesetzt wurde."),
 (P(4), "Also ich mit 14 Jahren. Da war so Männertag. Da haben wir als 14-Jährige Männertag gefeiert."), (I, "Ja, natürlich."), (P(4), "Und da habe ich mich erwachsen gefühlt. Mit Zigaretten und viel Bier."),
 (I, "Bei dir?"), (P(5), "Noch nie. Noch nie. Oder … ich habe mich immer ernst genommen gefühlt, glaube ich schon, auch als Kind."),
 (P(6), "Wie ich angefangen habe zu rauchen, mit 15."), (I, "Rauchen Sie immer noch?"), (P(6), "Nee, hab mit 45 aufgehört."), (I, "Weil Sie sich erwachsen fühlen wollten?", unc("ASR: 'weil ich mich erwachsen fühlen wollte' – speaker of this line uncertain")),
 (P(6), "Das ist so richtig: Ich sehe, endlich mit 13 angefangen, mit 45 aufgehört. Ja, so.", unc("ASR: 'das ist so richtig ich sehe endlich mit 13 angefangen' – partly unclear; age differs from the earlier 15")),
 (I, "Wann hast du dich in deinem Leben zum ersten Mal erwachsen gefühlt?"), (P(7), "Oh, ich weiß es nicht genau. Ich glaube … also mir fällt jetzt Sport ein. Ich glaube, als ich Sport gemacht habe."),
 (I, "Wie alt warst du da?"), (P(7), "Zehn oder neun."), (I, "Hast du dich mit neun erwachsen gefühlt?"), (P(7), "Glaube ich nicht. Doch, glaube ich."), (P(8), "Also ich mit 13."), (I, "Echt?"),
 (P(8), "Doch, ich glaube schon. Also es fühlte sich gut an, vielleicht besser, als es später im Erwachsenenleben war, sowieso."),
 (P(9), "Als ich 15 war, durfte ich zum Deichbrand-Konzert fahren, und wir sind zu dritt hingefahren, mit dem Nachbarsjungen und meinem Bruder, und wir durften in der Jugendherberge alleine übernachten.", unc("ASR: 'zum deischmkonzert' – name of the festival not certain (Deichbrand?)")),
 (I, "Voll schön!"), (P(9), "Ich glaube, da habe ich mich richtig, richtig erwachsen gefühlt, weil sie so viel Vertrauen in uns gelegt haben damals. Das war cool."),
 (P(10), "Das erste Mal erwachsen gefühlt habe ich mich, als ich aufs Gymnasium gekommen bin. Ja, weil es noch mal so ein neuer Abschnitt von meinem Leben war, ich neue Leute kennengelernt habe, mit denen ich jetzt jeden Tag zusammen aufwachse. Und ja, genau, das war der Moment."),
 (P(11), "Schwierige Frage."), (I, "Ja, es ist eine sehr schwierige Frage."),
 (P(11), "Also es gibt durchaus auch in der Kindheit Momente, wo man sagt: Ich brauche was, also gehe ich zu Mama. Und dass man sich dann sagt: Ach nee, ich weiß ja, wo das ist. Dass man es selber macht."),
 (P(12), "Das erste Mal habe ich mich so richtig erwachsen gefühlt, als ich hier nach Berlin gekommen bin und gemerkt habe, dass mein Kühlschrank leer ist."), (I, "Wie alt warst du dann?"),
 (P(12), "Da war ich so vielleicht 20, so ungefähr 20. Und da habe ich, glaube ich, gemerkt: Ups, ich muss jetzt was machen. Mama ist nicht mehr da sozusagen, und das muss ich jetzt alles selber machen."),
 (P(13), "So für mich selbst: Heirat oder feste Partnerschaft, auch die Geburt meines ersten Kindes."),
 (P(14), "Ich würde sagen, vor zwei Jahren ca., als ich richtig angefangen habe, mein Leben zu leben und richtig feiern zu gehen und nicht mehr nur mit Mutter rumzuhängen, sondern richtig mit Freunden auszugehen, und das jeden Tag."),
 (I, "Und das vor zwei Jahren? Warst du dann 18?"), (P(14), "Da war ich 20."),
 (I, "Wann hast du dich zum ersten Mal in deinem Leben richtig erwachsen gefühlt?"), (P(15), "Wahrscheinlich gestern."),
 (P(16), "Na, bis heute noch nicht, weil ich nicht genau weiß, was dieses Wort im Unterschied zu den anderen, nicht Erwachsenen, heißen soll."),
 (P(16), "Ich würde mich gerne als einen Menschen bezeichnen, der Erfahrungen in der Welt sammelt, so viel wie möglich, aber nie alles weiß. Also erwachsen wie ein Baum, der gefällt werden muss? Nein."),
 (I, "Und was bedeutet es, erwachsen zu sein?"),
 (P(2), "Erwachsen zu sein heißt, Verantwortung zu tragen für sich selbst und vielleicht auch für andere, und Dinge tun zu müssen, die man nicht immer machen möchte, aber machen muss."),
 (P(17), "Den Spaß am Leben zu verlieren."), (I, "Zu verlieren?"), (P(17), "Ja, deswegen versuche ich, immer mehr Kind zu sein.", unc("ASR: 'deswegen versu ich immer mehr zu sein' – a word is missing; 'Kind' is a guess from context")),
 (P(18), "Erwachsensein ist schwierig. Das erzähle ich meinen Kindern gerade, die sind 19, 23 und 27: wie schwierig es ist, erwachsen zu werden, weil man plötzlich so viel Verantwortung hat."),
 (P(18), "Man muss seine finanziellen Sachen selber regeln, man muss seine Miete bezahlen, man muss sich um Krankenversicherung kümmern. Unangenehme Sachen."),
 (P(18), "Aber es ist auch sehr schön, weil man eben sich selbst bestimmen kann. Selbstbestimmung. Man kann machen, was man will und wovon man träumt."),
 (P(19), "Na ja, genau genommen, also das Wort selbst bedeutet ja, dass man nicht mehr wächst, ne? Also dass sozusagen das körperliche Wachstum zu Ende ist."),
 (I, "Dann bin ich immer noch nicht erwachsen, weil ich wachse noch."), (P(19), "Du wächst noch? Ja, dann bist du noch nicht erwachsen. Herzlichen …"),
 (I, "Und was glaubst du: Was bedeutet es eigentlich, erwachsen zu werden? Was ist die Bedeutung von diesem Begriff?"),
 (P(20), "Es geht dann um mehr Selbstbeherrschung, glaube ich. Also es geht ja um Reife, dass man jetzt reif ist, okay, und dass man Kontrolle über seine Emotionen, seine Reaktionen hat."),
 (P(21), "Ja, ich bin jetzt erwachsen, nicht mehr ein Kind, und man ist jetzt für seine Taten verantwortlich, und die Taten haben auch Konsequenzen."),
 (I, "Gibt es jetzt in deinem Leben vielleicht Momente, wo du dich nicht so erwachsen fühlst?"), (P(16), "Ja. Vielleicht aus Spaß, vielleicht aus Nostalgie. Ja, gibt es. Oder aus Unsicherheit oder so."),
 (I, "Wie zeigt sich das? Was machst du dann?"), (P(16), "Ich werde vor meinem inneren Auge kleiner."), (I, "Das ist so süß!"),
 (I, "Gibt es Momente, wo du dich immer noch nicht so ganz besonders erwachsen fühlst?"),
 (P(22), "Das sind die besten Momente. Ich war gerade reisen, und wenn ich reise, fühle ich mich eher wie so ein Kind, das neugierig entdeckt. Dann fühle ich mich auch am besten."),
 (P(23), "Immer wenn ich was Neues kaufe, Spielzeuge für Erwachsene, dann bin ich wie ein Kind. Das ist so schön."),
 (P(24), "Ja, ich bin jetzt gerade auf dem Weg in die Bibliothek. Ich habe Bücher, Comics, Filme. Ich habe einen Donald Duck dabei."), (I, "Ne, voll schön!"),
 (P(16), "Was das Erfahren von Welt angeht: Ja, es kommt immer wieder etwas auf mich zu, das ich nicht verstehe. Ich versuche, es zu verstehen, bemühe mich darum. Das tun Kinder auch."),
 (I, "Kannst du ab und an noch in deine Jugendwelt eintauchen? Was machst du da?"), (P(25), "Musik hören. Da geht es gut."),
 (P(25), "Ja, ich kann das bei bestimmter Musik. Wenn ich bestimmte Musik aus der Jugendzeit höre, dann ist das sofort alles wieder da: die erste Liebe, der erste Liebeskummer, der erste Urlaub und so weiter."), (I, "Ja, ja. Mit Musik geht das bei mir auch."),
 (P(26), "Also ich habe ja einen Sohn, und mit dem fange ich jetzt quasi noch mal an, die ganzen Erinnerungen aus meiner Kindheit hochzuholen. Und mit dem spiele ich auch gerne und erinnere mich immer an meine Kindheit und an meine Spiele zurück."),
 (P(13), "Ich glaube, in Erinnerungen ja, aber wirklich jetzt im eigentlichen Leben würde ich jetzt sagen: nicht so."),
 (P(13), "Obwohl, wie gesagt, ich glaube, einmal Berlin, und dann auch speziell vielleicht diese Art, wie ich lebe, nicht so sehr bürgerlich ist und daher nicht so viele Zwänge vielleicht hat wie andere Personen in meinem Alter, die jetzt in der Provinz leben oder in anderen Ländern."),
 (I, "Hast du diese Fähigkeit noch, in die Jugendwelt abzutauchen?"),
 (P(27), "Ja. Ich merke das, wenn ich junge Menschen feiern gehen sehe, ihre Freiheit zu genießen. Dann erinnere ich mich halt daran, wie sich das für mich angefühlt hat damals, und kann da schon mitfühlen."),
 (P(28), "Ja, zum Beispiel: also zurückerinnern. Zurückerinnern an Dummheiten, die ich damals gemacht habe. Aber mich daran zurückzuerinnern …"), (I, "Was war die schönste Erinnerung aus der Jugend?"),
 (P(28), "Wie ich sie kennengelernt habe."), (I, "So früh? Haben Sie sich so früh kennengelernt?"), (P(29), "Sie war 17."), (I, "Sie war 17, und Sie waren 14?"),
 (P(28), "Nee, das wäre hart an der Grenze. Also ich war dann 24."), (I, "Ah, 24. Ja, oh, das ist schön."),
 (I, "Hast du noch die Fähigkeit, dich jugendlich zu fühlen oder in die jugendliche Welt abzutauchen?"),
 (P(30), "Oh ja, ja, ja, auf jeden Fall, sehr gerne und sehr oft. Ich tanze sehr gerne, und ich fühle mich jung. Ich fühle mich einfach jung noch."), (I, "Du fühlst dich nicht jung, du bist jung."), (P(30), "Das sage ich mit 64."), (J, "Das verstehe ich, ja."),
 (P(30), "Ja, ja, absolut. Fahrradfahren, Sport treiben, fröhlich sein. Ja, Träume haben, Pläne haben, mit den Kindern, also den jungen Erwachsenen, zusammen sein."),
 (I, "Und hast du das Gefühl manchmal, dass bestimmte Fähigkeiten, die wir als Jugendliche hatten, uns jetzt abhandengekommen sind, wie zum Beispiel so unbeschwert in den Tag leben und so?"),
 (P(31), "Genau das, ja. Die Ernsthaftigkeit, die nimmt jetzt überhand. Und als junger Mensch geht man so auch ein bisschen arrogant in den Tag hinein und denkt, dass die Welt auf einen wartet."),
 (P(31), "Und das ist eigentlich ein tolles Gefühl: Man kann alles erreichen, denkt man. Und wir sind so abgeklärt als Erwachsene und stellen fest, das ist vielleicht doch nicht so. Aber es wäre schon schön, manchmal so blauäugig zu sein."),
 (P(32), "Ja, das glaube ich schon. Also die Unbeschwertheit, die man vielleicht früher als Jugendlicher hatte, die ist nicht mehr so da."),
 (P(33), "Das stimmt bei mir nicht. Also ich glaube, dass ich schon das immer noch mache, was ich machen will."),
 (P(34), "Ich glaube, meine Ruhe, meine innerliche Ruhe vermiss ich sehr gern.", unc("ASR: 'vermiss ich sehr gen' – 'gern' does not fit perfectly; perhaps 'sehr'")),
 (P(35), "Ich habe gemerkt, dass einem der Mut eigentlich abhandenkommt, Neugierde mit Mut, und dass man mehr aus Angst und Sorge handelt."), (I, "Genau. Dann hilft man sich mit Bier manchmal."),
 (P(35), "Genau. Also ich merke das manchmal, wenn ich mir Kinder beobachte, die spielen: wie mutig die eigentlich sind."),
 (I, "Hast du manchmal das Gefühl, dass du mit dem Erwachsensein manche Fähigkeiten verloren hast, die du früher als Kind gehabt hast?"),
 (P(36), "Zum Beispiel auf Bäume klettern. Als Kind habe ich es geliebt, auf Bäume zu klettern, und jetzt, oh nee, wenn ich schon auf die Leiter steige, wird mir schwindelig. Oder Purzelbäume machen ist nicht mehr."),
 (H, "Ja, Janusch, das Video ist zu Ende. Was bleibt uns noch zu sagen?"), (J, "Tschüss!"),
 (H, "Er hat gerade gesagt, er hat noch nie das Ende von einem YouTube-Video geguckt. Also alles, was wir jetzt sagen, ist eh scheißegal."),
 (J, "Scheißegal ist es nicht. Es gibt immer Freaks in dieser Welt."), (H, "Aber wir glauben nicht, dass jemand das guckt. Ja, du Freak, wenn du jetzt noch zuguckst, dann schreib uns mal einen Kommentar, denn wir freuen uns darauf, was eure Antwort ist."),
 (H, "Und Janusch hat doch noch was, was er den Leuten, die noch zugucken, sagen möchte."), (J, "Ja. Du sollst ein Stichwort angeben. Derjenige, der das hier sieht, soll sich melden mit einem speziellen Stichwort."),
 (H, "Okay, wenn ihr jetzt noch zuguckt, dann gebt uns doch mal einen besonderen Smiley. Was ist dein Lieblingssmiley, Janusch?"), (J, "Das ist zu wenig. Das muss ein Stichwort sein."),
 (H, "Smiley! Ja, meiner ist dieser mit den verdrehten Augen und ausgestreckter Zunge. Okay, macht uns doch mal einen Kommentar, gebt uns diesen Smiley! Wir freuen uns. Tschüss, liebe Leute, bis bald!"), (J, "Ciao!"),
]
for a in [(7, "ich sagte sogar meinen Freund", "Ich sagte sogar meinen Freunden", "Dative plural", "medium"), (22, "darüber hin weeg", "darüber hinweg", "ASR", "high"),
          (38, "gewboren … iner Hand", "geboren … in der Hand", "ASR", "high"), (109, "hab mit 45 gehört", "hab mit 45 aufgehört", "ASR", "high"),
          (156, "deischmkonzert Fahren", "zum Deichbrand-Konzert fahren", "Festival name uncertain (unclear flag)", "low"), (247, "das gebur das Geburt mein erstes Kind", "die Geburt meines ersten Kindes", "ASR / self-correction", "medium"),
          (301, "wie ein Baum der gefällt werden muss", "wie ein Baum, der gefällt werden muss?", "Kept as spoken (a pun on 'erwachsen' = fully grown)", "medium"),
          (325, "erwachsense sein", "Erwachsensein", "Nominalised infinitive", "high"), (372, "du du wchst noch", "Du wächst noch?", "ASR", "high"),
          (682, "kennengelt", "kennengelernt", "ASR", "high"), (734, "uns jetzt abhanden geworden sind", "uns jetzt abhandengekommen sind", "Standard form 'abhandenkommen'; speaker's slip corrected", "medium"),
          (759, "so blauig zu sein", "so blauäugig zu sein", "ASR", "high"), (895, "ausgestretschten Zunge", "ausgestreckter Zunge", "ASR", "high")]:
    c.log(*a)
V = c.vocab
V("erwachsen", "Adj.", "adult, grown-up", "Fühlst du dich eigentlich schon so richtig erwachsen?", "Meine Kinder sind schon erwachsen.", group="Lebensphasen", note="erwachsen werden = to grow up")
V("Erwachsene", "Nomen (adj. Dekl.)", "adult", "mit den Kindern, also den jungen Erwachsenen, zusammen sein", "Der Eintritt kostet für Erwachsene 12 Euro.", article="der/die", plural="die Erwachsenen", group="Lebensphasen", note="ein Erwachsener / eine Erwachsene")
V("Jugendliche", "Nomen (adj. Dekl.)", "young person, teenager", "die wir als Jugendliche hatten", "Viele Jugendliche verbringen viel Zeit am Handy.", article="der/die", plural="die Jugendlichen", group="Lebensphasen", note="ein Jugendlicher / eine Jugendliche")
V("ernst nehmen", "Ausdruck", "to take seriously", "ich habe mich immer ernst genommen gefühlt", "Du musst die Warnung ernst nehmen.", level="expression", group="Kommunikation", forms="nimmt ernst – hat ernst genommen")
V("umsetzen", "Verb, trennbar", "to implement, to put into practice", "Als das, was ich gesagt habe, ernst genommen wurde und umgesetzt wurde", "Wir müssen den Plan jetzt umsetzen.", group="Handeln", forms="setzt um – hat umgesetzt")
V("aufhören", "Verb, trennbar", "to stop, to quit", "Nee, hab mit 45 aufgehört.", "Ich habe mit dem Rauchen aufgehört.", group="Gewohnheiten", forms="hört auf – hat aufgehört", colloc="aufhören mit + Dat. / aufhören zu + Inf.")
V("Vertrauen", "Nomen", "trust", "weil sie so viel Vertrauen in uns gelegt haben damals", "Ich habe großes Vertrauen in dich.", article="das", plural="–", group="Beziehungen", colloc="Vertrauen haben zu / in + Akk.")
V("übernachten", "Verb", "to stay overnight", "und wir durften in der Jugendherberge alleine übernachten", "Wir übernachten bei Freunden.", group="Reisen", forms="übernachtet – hat übernachtet")
V("Abschnitt", "Nomen", "section, phase", "weil es noch mal so ein neuer Abschnitt von meinem Leben war", "Das Studium war ein wichtiger Abschnitt in meinem Leben.", article="der", plural="die Abschnitte", group="Lebensphasen")
V("rumhängen", "Verb, trennbar (ugs.)", "to hang out, to hang around", "nicht mehr nur mit Mutter rumzuhängen", "Am Wochenende hänge ich meistens mit Freunden rum.", level="extra", group="Freizeit", forms="hängt rum – hat rumgehangen")
V("bezeichnen als", "Verb", "to describe as, to call", "Ich würde mich gerne als einen Menschen bezeichnen", "Man bezeichnet ihn als Genie.", group="Kommunikation", forms="bezeichnet – hat bezeichnet")
V("Verantwortung", "Nomen", "responsibility", "Erwachsen zu sein heißt, Verantwortung zu tragen", "Als Teamleiterin hat sie viel Verantwortung.", article="die", plural="die Verantwortungen (selten)", group="Lebensphasen", colloc="Verantwortung tragen / übernehmen für + Akk.")
V("regeln", "Verb", "to sort out, to settle", "man muss seine finanziellen Sachen selber regeln", "Ich muss noch ein paar Dinge mit der Bank regeln.", group="Alltag", forms="regelt – hat geregelt")
V("Miete", "Nomen", "rent", "man muss seine Miete bezahlen", "Die Miete in München ist sehr hoch.", article="die", plural="die Mieten", group="Alltag")
V("Krankenversicherung", "Nomen", "health insurance", "man muss sich um Krankenversicherung kümmern", "In Deutschland ist eine Krankenversicherung Pflicht.", article="die", plural="die Krankenversicherungen", group="Alltag")
V("Selbstbestimmung", "Nomen", "self-determination", "Selbstbestimmung.", "Für viele Jugendliche ist Selbstbestimmung sehr wichtig.", article="die", plural="–", level="extra", group="Werte")
V("Reife", "Nomen", "maturity", "es geht ja um Reife", "Für diese Entscheidung fehlt ihm noch die Reife.", article="die", plural="–", group="Lebensphasen", note="reif = mature, ripe")
V("verantwortlich sein für", "Ausdruck", "to be responsible for", "man ist jetzt für seine Taten verantwortlich", "Wer ist für das Projekt verantwortlich?", level="expression", group="Lebensphasen")
V("Nostalgie", "Nomen", "nostalgia", "vielleicht aus Nostalgie", "Wenn ich alte Fotos sehe, werde ich voller Nostalgie.", article="die", plural="–", group="Gefühle")
V("neugierig", "Adj.", "curious", "wie so ein Kind, das neugierig entdeckt", "Kinder sind von Natur aus neugierig.", group="Persönlichkeit", note="die Neugier / Neugierde")
V("eintauchen in", "Verb, trennbar", "to immerse oneself in, to dive into", "Kannst du ab und an noch in deine Jugendwelt eintauchen?", "Beim Lesen tauche ich in eine andere Welt ein.", group="Erinnerung", forms="taucht ein – ist eingetaucht")
V("Liebeskummer", "Nomen", "heartache, lovesickness", "die erste Liebe, der erste Liebeskummer", "Sie hat Liebeskummer und isst nur Schokolade.", article="der", plural="–", group="Gefühle")
V("Zwang", "Nomen", "constraint, compulsion", "nicht so viele Zwänge vielleicht hat", "Ohne Zwang lernt man besser.", article="der", plural="die Zwänge", level="extra", group="Gesellschaft")
V("abhandenkommen", "Verb, trennbar", "to get lost, to go missing", "dass einem der Mut eigentlich abhandenkommt", "Mir ist mein Schlüssel abhandengekommen.", level="extra", group="Veränderung", forms="kommt abhanden – ist abhandengekommen")
V("unbeschwert", "Adj.", "carefree", "wie zum Beispiel so unbeschwert in den Tag leben", "Als Kind lebt man unbeschwert.", group="Gefühle", note="Recycled from chapter 3; die Unbeschwertheit")
V("abgeklärt", "Adj.", "level-headed, (too) worldly-wise", "Und wir sind so abgeklärt als Erwachsene", "Für sein Alter wirkt er sehr abgeklärt.", level="extra", group="Persönlichkeit")
V("blauäugig", "Adj.", "naive (lit. blue-eyed)", "manchmal so blauäugig zu sein", "Es war blauäugig, ihm das Geld zu leihen.", level="extra", group="Persönlichkeit")
V("schwindelig", "Adj.", "dizzy", "wird mir schwindelig", "Auf dem Turm wird mir immer schwindelig.", group="Körper", note="Dative: Mir ist schwindelig.")
c.grammar_lib("als_wenn", ["als unser Sohn geboren wurde", "als ich aufs Gymnasium gekommen bin", "als ich hier nach Berlin gekommen bin und gemerkt habe, dass mein Kühlschrank leer ist"],
 new=["Zum ersten Mal erwachsen habe ich mich gefühlt, als ich mein erstes Gehalt bekommen habe.", "Als ich 18 wurde, bin ich ausgezogen.", "Immer wenn ich alte Lieder höre, fühle ich mich jung."],
 note="Typical pattern in this video: Zum ersten Mal … habe ich mich … gefühlt, als … – a main clause about the feeling, followed by an als-clause for the one moment in the past.", title_en="'The first time I felt …, als …': als-clauses for one moment in the past")
c.grammar_new("adj_nomen", "Adjektive als Nomen: der Erwachsene, ein Jugendlicher", "Adjectives used as nouns: der Erwachsene, ein Erwachsener",
 "Some nouns are adjectives (or participles) written with a capital letter: der/die Erwachsene, der/die Jugendliche, der/die Vorgesetzte, der/die Deutsche. They keep adjective endings, so the ending changes with the article and the case: der Erwachsene, ein Erwachsener, die Erwachsenen, mit den Jugendlichen. Neuter forms after etwas/nichts/viel/alles work the same way: etwas Neues, nichts Besonderes, das Beste.",
 {"head": ["", "maskulin", "feminin", "Plural"], "rows": [["bestimmt (Nom.)", "der Erwachsene", "die Erwachsene", "die Erwachsenen"], ["unbestimmt (Nom.)", "ein Erwachsener", "eine Erwachsene", "Erwachsene"], ["Dativ", "mit dem Jugendlichen", "mit der Jugendlichen", "mit (den) Jugendlichen"], ["neutral", "etwas Neues", "nichts Besonderes", "das Wichtigste"]]},
 ["mit den Kindern, also den jungen Erwachsenen, zusammen sein", "die wir als Jugendliche hatten", "Immer wenn ich was Neues kaufe"],
 ["Für Jugendliche unter 16 ist der Film verboten.", "Mein Nachbar ist ein Deutscher aus Hamburg.", "Gibt es etwas Neues?"],
 "The ending depends on the article: ein Erwachsener, but der Erwachsene (like ein großer Mann / der große Mann).",
 [{"q": "Das Ticket kostet für ___ 10 Euro. (Erwachsene, Plural ohne Artikel)", "a": "Erwachsene"}, {"q": "Er ist ein ___. (Jugendlich-, mask., Nom.)", "a": "Jugendlicher"}, {"q": "Ich habe etwas ___ gekauft. (neu)", "a": "Neues"}])
c.grammar_lib("inf_zu", ["Erwachsen zu sein heißt, Verantwortung zu tragen für sich selbst", "Und was bedeutet es, erwachsen zu sein?", "Als Kind habe ich es geliebt, auf Bäume zu klettern"],
 new=["Erwachsen zu sein bedeutet, Entscheidungen selbst zu treffen.", "Ich habe es immer geliebt, am Meer zu sein.", "Es ist schwer, mit dem Rauchen aufzuhören."],
 note="New patterns here: … zu sein heißt / bedeutet, … zu …  (a definition) and es lieben / es ist schwer, … zu … (es refers forward to the infinitive clause).", title_en="Defining with zu-infinitives: Erwachsen zu sein heißt, … zu …")
t = c.t
c.write(
 title_de="Wann ist man erwachsen?", title_en="Growing up and feeling like an adult",
 hook="When did you first feel like an adult? When your child was born, when your fridge was empty in a new city, when your parents finally listened to you – or yesterday? Berliners of all ages talk about responsibility, freedom, nostalgia and the childlike side they never want to lose.",
 outcomes=[{"de": "Ich kann erzählen, wann ich mich zum ersten Mal erwachsen gefühlt habe.", "en": "I can say when I first felt grown-up."},
  {"de": "Ich kann erklären, was es für mich bedeutet, erwachsen zu sein.", "en": "I can explain what being an adult means to me."},
  {"de": "Ich kann Adjektive als Nomen verwenden (der Erwachsene, ein Jugendlicher).", "en": "I can use adjectives as nouns."},
  {"de": "Ich kann mit „… zu sein heißt, … zu …“ etwas definieren.", "en": "I can define something with zu-infinitive clauses."},
  {"de": "Ich kann über Erinnerungen an die Jugend sprechen.", "en": "I can talk about memories of my youth."}],
 toc={"kommunikation": ["über Lebensphasen sprechen", "Erwachsensein definieren", "Erinnerungen erzählen"], "wortschatz": ["Lebensphasen", "Verantwortung und Alltag", "Gefühle"], "grammatik": ["als (einmal in der Vergangenheit)", "Adjektive als Nomen", "… zu sein heißt, … zu …"], "aussprache": ["Wortfamilie wachsen"], "landeskunde": "Männertag, Jugendherberge und Volljährigkeit", "film": "First Time You Felt Like an Adult"},
 meet_episode={"intro": "Janusch, 64, says he feels less and less grown-up – he felt really old at 21, when he studied philosophy. Easy German asks people in Berlin when they first felt like an adult, what being an adult means and whether they can still feel young. The answers range from becoming a parent and paying rent to dancing, comics and climbing trees.",
  "speakers": ["Janusch"], "format": "Street interviews with teenagers, young adults and older speakers; framed by a playful conversation between the hosts.",
  "before_watch": ["When did you first feel like an adult?", "What does 'being an adult' mean to you? Write three things.", "What do you still do that makes you feel young?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is the main question?", "options": ["When did you first feel like an adult?", "What is your dream job?", "Where did you grow up?"], "answer": 0},
   {"q": "Which aspects of adult life are mentioned?", "options": ["Responsibility, rent, insurance", "School, homework, holidays", "Only money"], "answer": 0},
   {"q": "What do many older speakers say?", "options": ["They still feel young sometimes.", "They never feel young.", "They want to be children again forever."], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "When did Person 1 first feel like an adult?", "options": ["When their son was born", "When they got a car", "At university"], "answer": 0, "t": t("als unser Sohn geboren wurde")},
   {"q": "What three things did Person 2 have at 21?", "options": ["Flat, car and job", "Wife, child and house", "Dog, bike and phone"], "answer": 0, "t": t("meine eigene Wohnung, mein eigenes Auto")},
   {"q": "Why did Person 12 feel grown-up in Berlin?", "options": ["Her fridge was empty and she had to do everything herself.", "She found a job.", "She got married."], "answer": 0, "t": t("dass mein Kühlschrank leer ist")},
   {"q": "Which responsibilities does Person 18 list?", "options": ["Finances, rent, health insurance", "Cooking, cleaning, shopping", "Work, sport, travel"], "answer": 0, "t": t("man muss seine Miete bezahlen")},
   {"q": "What does Person 36 no longer like doing?", "options": ["Climbing trees and ladders", "Dancing", "Reading comics"], "answer": 0, "t": t("auf Bäume zu klettern")}]}},
 vocab_map={"title": "Erwachsen werden", "groups": [
   {"label": "Lebensphasen", "items": ["erwachsen", "der/die Erwachsene", "der/die Jugendliche", "der Abschnitt", "die Reife"]},
   {"label": "Verantwortung", "items": ["die Verantwortung", "verantwortlich sein für", "regeln", "die Miete", "die Krankenversicherung", "die Selbstbestimmung"]},
   {"label": "Jung bleiben", "items": ["neugierig", "unbeschwert", "blauäugig", "eintauchen in", "rumhängen", "die Nostalgie"]},
   {"label": "Veränderung", "items": ["aufhören", "abhandenkommen", "abgeklärt", "der Zwang"]}]},
 pronunciation={"focus": "Wortfamilie wachsen", "explanation": "Many words in this video belong to the family of wachsen (to grow): erwachsen [ɛɐ̯ˈvaksn̩], der Erwachsene, aufwachsen, das Wachstum, du wächst. The letters chs are pronounced [ks]: wachsen = [ˈvaksn̩], not [ˈvaxsn̩].",
  "items": [{"de": "wachsen – du wächst", "note": "chs = [ks]"}, {"de": "erwachsen – der Erwachsene", "note": "stress: er-WACH-sen"}, {"de": "das Wachstum", "note": "WACHS-tum"}, {"de": "aufwachsen", "note": "AUF-wach-sen"}],
  "task": "Sprechen Sie: „Du wächst noch? Dann bist du noch nicht erwachsen!“ / Say the sentence with chs = [ks]."},
 real_life=[{"title": "Die erste eigene Wohnung", "context": "Eine Tochter ruft ihre Mutter an. / A daughter calls her mother.", "lines": [
   {"speaker": "Tochter", "text": "Mama, ich bin jetzt in meiner eigenen Wohnung! Aber der Kühlschrank ist leer."}, {"speaker": "Mutter", "text": "Willkommen im Erwachsenenleben! Weißt du, wo der nächste Supermarkt ist?"},
   {"speaker": "Tochter", "text": "Ja. Aber ich muss auch noch die Miete überweisen und mich um die Krankenversicherung kümmern."}, {"speaker": "Mutter", "text": "Erwachsen zu sein heißt eben, Verantwortung zu tragen."},
   {"speaker": "Tochter", "text": "Als ich bei euch gewohnt habe, war alles einfacher."}, {"speaker": "Mutter", "text": "Du schaffst das. Und am Sonntag kommst du zum Essen!"}]},
  {"title": "Ein Klassentreffen", "context": "Zwei alte Schulfreunde treffen sich nach 30 Jahren. / Two old school friends meet after 30 years.", "lines": [
   {"speaker": "Frank", "text": "Weißt du noch, als wir als Jugendliche auf dem Schuldach gesessen haben?"}, {"speaker": "Ulla", "text": "Natürlich! Wir waren so blauäugig und dachten, die Welt wartet auf uns."},
   {"speaker": "Frank", "text": "Und heute? Fühlst du dich erwachsen?"}, {"speaker": "Ulla", "text": "Bei der Arbeit schon. Aber wenn ich Musik aus den 90ern höre, bin ich sofort wieder 16."},
   {"speaker": "Frank", "text": "Geht mir genauso. Das ist das Schönste am Älterwerden: Man kann immer wieder in die Jugend eintauchen."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Verantwortung", "responsibility"], ["die Miete", "rent"], ["die Reife", "maturity"], ["neugierig", "curious"], ["blauäugig", "naive"], ["übernachten", "to stay overnight"], ["der Liebeskummer", "heartache"], ["schwindelig", "dizzy"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wer hat was erlebt?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wann hat sich Person 3 erwachsen gefühlt?", "options": ["Als ihre Eltern auf sie gehört haben", "Als sie 30 wurde", "Als sie ein Auto hatte"], "answer": 0, "explain": "„Als meine Eltern auf mich gehört haben …“", "t": t("Als meine Eltern auf mich gehört haben")},
   {"q": "Was durfte Person 9 mit 15 machen?", "options": ["Zu einem Konzert fahren und in der Jugendherberge übernachten", "Allein in den Urlaub fliegen", "Auto fahren"], "answer": 0, "explain": "„… in der Jugendherberge alleine übernachten.“", "t": t("Jugendherberge")},
   {"q": "Warum versucht Person 17, „mehr Kind zu sein“?", "options": ["Weil Erwachsensein bedeutet, den Spaß am Leben zu verlieren", "Weil sie keine Arbeit hat", "Weil sie Kinder liebt"], "answer": 0, "explain": "„Den Spaß am Leben zu verlieren.“", "t": t("Den Spaß am Leben zu verlieren.")},
   {"q": "Wann fühlt sich Person 25 wieder jung?", "options": ["Wenn sie Musik aus der Jugendzeit hört", "Beim Sport", "Beim Kochen"], "answer": 0, "explain": "„… dann ist das sofort alles wieder da …“", "t": t("Musik aus der Jugendzeit")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Janusch fühlte sich mit 21 sehr alt.", "answer": True, "explain": "„Ich fühlte mich mit 21 so richtig alt.“", "t": t("Ich fühlte mich mit 21 so richtig alt")},
   {"q": "Person 16 fühlt sich schon lange erwachsen.", "answer": False, "explain": "„Na, bis heute noch nicht …“", "t": t("bis heute noch nicht")},
   {"q": "Die Kinder von Person 18 sind 19, 23 und 27.", "answer": True, "explain": "„… die sind 19, 23 und 27.“", "t": t("19, 23 und 27")},
   {"q": "Person 30 ist 24 Jahre alt.", "answer": False, "explain": "Sie sagt: „Das sage ich mit 64.“", "t": t("Das sage ich mit 64.")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "als", "instruction_de": "Ergänzen Sie den Satz mit als und dem Verb am Ende.", "instruction_en": "Complete with als and the verb at the end.", "items": [
   {"q": "Ich habe mich erwachsen gefühlt, ___ ich meine erste Wohnung hatte.", "answers": ["als"], "explain": "One moment in the past → als."},
   {"q": "Als unser Sohn geboren ___, hat sich alles verändert. (werden, Präteritum)", "answers": ["wurde"], "explain": "Passiv Präteritum, verb at the end."},
   {"q": "Als ich nach Berlin gekommen ___, war der Kühlschrank leer.", "answers": ["bin"], "explain": "kommen → Perfekt mit sein."},
   {"q": "Immer ___ ich alte Lieder höre, werde ich nostalgisch.", "answers": ["wenn"], "explain": "Repeated → wenn."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Adjektive als Nomen", "instruction_de": "Ergänzen Sie die richtige Endung.", "instruction_en": "Add the correct ending.", "items": [
   {"q": "Der Film ist nur für Erwachsen___ (Plural).", "answers": ["e"], "explain": "Plural ohne Artikel: Erwachsene."},
   {"q": "Mein Bruder ist ein Jugendlich___.", "answers": ["er"], "explain": "ein + mask. Nom.: -er."},
   {"q": "Wir sprechen mit den Jugendlich___.", "answers": ["en"], "explain": "Dativ Plural: -en."},
   {"q": "Hast du etwas Neu___ gekauft?", "answers": ["es"], "explain": "etwas + Adjektiv-Nomen: -es."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Definitionen mit zu", "instruction_de": "Ergänzen Sie zu an der richtigen Stelle (manchmal im Verb).", "instruction_en": "Add zu (sometimes inside the verb).", "items": [
   {"q": "Erwachsen ___ sein heißt, Verantwortung zu tragen.", "answers": ["zu"], "explain": "zu + Infinitiv."},
   {"q": "Es ist schwer, mit dem Rauchen ___. (aufhören)", "answers": ["aufzuhören"], "explain": "Separable verb: auf-zu-hören."},
   {"q": "Als Kind habe ich es geliebt, auf Bäume ___ klettern.", "answers": ["zu"], "explain": "es lieben, … zu …"},
   {"q": "Jung sein bedeutet, die Welt ___. (entdecken)", "answers": ["zu entdecken"], "explain": "Inseparable verb: zu entdecken."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["habe", "Ich", "erwachsen", "mich", "gefühlt."], "answer": "Ich habe mich erwachsen gefühlt.", "alt": []},
   {"words": ["als", "Das war,", "ich", "kam.", "nach Berlin"], "answer": "Das war, als ich nach Berlin kam.", "alt": []},
   {"words": ["heißt,", "Erwachsen zu sein", "zu tragen.", "Verantwortung"], "answer": "Erwachsen zu sein heißt, Verantwortung zu tragen.", "alt": []},
   {"words": ["schwindelig.", "Auf der Leiter", "mir", "wird"], "answer": "Auf der Leiter wird mir schwindelig.", "alt": ["Mir wird auf der Leiter schwindelig."]}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Ausdrücke im Kontext", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„Ich werde vor meinem inneren Auge kleiner.“", "options": ["Ich fühle mich wieder wie ein Kind.", "Ich sehe schlechter.", "Ich verliere Gewicht."], "answer": 0, "explain": "Metapher: Sie fühlt sich jünger/kleiner.", "t": t("vor meinem inneren Auge kleiner")},
   {"q": "„Die Ernsthaftigkeit nimmt überhand.“", "options": ["Man wird zu ernst.", "Man lacht zu viel.", "Man arbeitet zu wenig."], "answer": 0, "explain": "überhandnehmen = zu stark werden.", "t": t("nimmt jetzt überhand")},
   {"q": "„Das wäre hart an der Grenze.“", "options": ["Das wäre fast nicht mehr okay.", "Das wäre an der Landesgrenze.", "Das wäre sehr einfach."], "answer": 0, "explain": "hart an der Grenze = fast zu viel / fast nicht akzeptabel.", "t": t("hart an der Grenze")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein Moment", "instruction_de": "Schreiben Sie 80–100 Wörter: Wann haben Sie sich zum ersten Mal erwachsen gefühlt? Was bedeutet Erwachsensein für Sie? Wann fühlen Sie sich noch jung? Benutzen Sie als, ein Adjektiv als Nomen und einen Satz mit … zu sein heißt, … zu …", "instruction_en": "Write 80–100 words about feeling grown-up.",
   "items": [{"q": "Wann? Warum? Was bedeutet es für Sie?"}],
   "model": "Richtig erwachsen habe ich mich zum ersten Mal gefühlt, als ich mit 19 allein nach Deutschland gekommen bin. Am ersten Abend war mein Kühlschrank leer, und niemand hat für mich gekocht. Für mich heißt erwachsen zu sein, Entscheidungen selbst zu treffen und Verantwortung zu tragen – für die Miete, die Versicherung und für meine Fehler. Trotzdem gibt es Momente, in denen ich mich noch wie eine Jugendliche fühle: wenn ich mit meinen Freundinnen tanze oder Musik aus meiner Schulzeit höre. Dann ist alles wieder da, und ich fühle mich ganz unbeschwert."}],
 speaking_mission={"goal": "Erzählen Sie eine Minute über einen Moment, in dem Sie sich erwachsen gefühlt haben. / Talk about a moment when you felt grown-up.",
  "prep": ["Wählen Sie einen Moment (Umzug, Job, Kind, Reise …).", "Notieren Sie Alter, Ort und Gefühl.", "Überlegen Sie: Was bedeutet Erwachsensein für Sie?"],
  "starters": ["Zum ersten Mal erwachsen habe ich mich gefühlt, als …", "Da war ich … Jahre alt.", "Erwachsen zu sein heißt für mich, … zu …", "Jung fühle ich mich, wenn …", "Als Jugendliche(r) …"],
  "checklist": ["I used an als-clause for a moment in the past.", "I defined 'erwachsen sein' with zu + infinitive.", "I used Erwachsene / Jugendliche correctly.", "I said when I still feel young."], "duration": "1–2 Minuten"},
 review={"quiz": [{"q": "Wie alt ist Janusch im Video?", "a": "64"}, {"q": "Ergänzen Sie: Er ist ein Jugendlich___.", "a": "Jugendlicher"}, {"q": "als oder wenn: ___ ich 18 wurde, bin ich ausgezogen.", "a": "Als"},
   {"q": "Was bedeutet „blauäugig“?", "a": "naiv"}, {"q": "Nennen Sie zwei Pflichten von Erwachsenen aus dem Video.", "a": "Miete bezahlen, Krankenversicherung, Finanzen regeln"}, {"q": "Infinitiv mit zu von „aufhören“?", "a": "aufzuhören"}, {"q": "Was ist eine Jugendherberge?", "a": "eine günstige Unterkunft für junge Leute und Gruppen"}],
  "can_do": ["I can tell when I first felt like an adult.", "I can define what being an adult means with zu + infinitive.", "I can use adjectival nouns like der Erwachsene.", "I can talk about nostalgic memories."]},
 sprachmemo={"prompts": ["Welche Antwort im Video fanden Sie am lustigsten oder schönsten?", "Wann haben Sie sich zum ersten Mal erwachsen gefühlt?", "Was vermissen Sie aus Ihrer Kindheit oder Jugend?", "Mit welchem Alter ist man in Ihrem Land „erwachsen“?"]},
 culture_note={"title": "Männertag, Jugendherberge und Volljährigkeit", "text": "One speaker remembers celebrating 'Männertag' at 14. Männertag (also Vatertag or Herrentag) falls on Ascension Day (Christi Himmelfahrt), a public holiday in May or June; especially in eastern and northern Germany, groups of men walk or cycle through the countryside, often with a handcart full of beer. Another speaker stayed alone in a Jugendherberge (youth hostel) at 15 – Germany has a dense network of youth hostels used by school classes and families. Legally, you become an adult (volljährig) at 18; from 16 you may buy beer and wine, from 18 spirits and cigarettes."})
