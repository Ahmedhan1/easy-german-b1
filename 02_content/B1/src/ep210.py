"""ep210 – What are your hobbies? (street interviews) | Easy German"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
from lean import vocab, finish
c = Chapter(210, "EhOONXEZRTA", "What Are Germans' Hobbies? | Easy German", 860, ads=[(293, 393, "Sponsor segment (language app)"), (848, 860, "Outtake")])
K, J, P = "Cari", "Janusch", "Passant/in"
c.U = [
 (K, "Janusch, hast du eigentlich Hobbys, oder ist das hier dein Hobby?"), (J, "Nein, das ist mein Job. Mein Hobby ist Gitarre spielen, mein Hobby ist Singen, mein Hobby ist Lesen."), (K, "Schöne Hobbys. Und heute wollen wir von den Menschen hier in Berlin wissen: Was ist dein Hobby? Los geht's!"),
 (J, "Welche Hobbys haben Sie?"), (P, "Vor allem mit dem Hund spazieren gehen. Und Fotografie ist mein Hobby. Ich lese viel, ich höre gerne Musik, und ich versuche mich im Zumba."), (J, "Und Zumba ist dieses Tanzen aus Ghana?"), (P, "Nee, hauptsächlich aus Südamerika. Meine Lehrerin kommt aus Venezuela."),
 (P, "Ich spiele Fußball und Tischtennis, also viel Sport."), (J, "Ist Sport ein Hobby?"), (P, "Ja, auf jeden Fall, wenn man es schon länger macht, würde ich sagen."),
 (P, "Wir haben sogar ein Hobby, das uns sehr verbindet, nämlich Stricken. So haben wir uns auch kennengelernt, bei einem Stricktreff in einem Kindercafé. Wir stricken sehr gerne."),
 (P, "Ich komme gerade vom Sport. Vielleicht zählt Sport. Sport ist eigentlich schon ein Hobby, oder?"), (J, "Man kann es auslegen. Ich glaube schon. Welche Hobbys hat Otto?"), (P, "Laufen, Dinge holen und im Mund tragen. Das macht ihm sehr viel Spaß.", unc("Otto is a dog")),
 (P, "Keine aktiven, aktuell. Nicht mehr so wie früher: Sport und Geige spielen. Aber ich versuche, es wieder aufzunehmen."),
 (P, "Ich mache gerne Kunst. Ich möchte Kunst studieren, und weil ich Kunst studiere, wird es ein bisschen weniger mein Hobby. Aber ich mache sehr gerne Kunst. Ich bastle sehr gerne."),
 (P, "Videospiele spielen. Ich gehe einfach gerne raus ins Café, ich gucke Fußball und entspanne, weil ich arbeitslos bin.", unc("Brand and slang generalised")),
 (P, "Einmal natürlich Skateboard fahren. Und sonst tanze ich auch immer mal wieder Ballett oder Hip-Hop. Und singen, in einem Chor."),
 (P, "Ich lese gerne, und aktuell studiere ich sehr viel."), (J, "Und was studierst du?"), (P, "Politikwissenschaft."), (J, "Ist es ein bisschen frustrierend?"), (P, "Ich würde nicht sagen frustrierend, aber es ist viel zu tun."), (J, "Und was machst du sportmäßig?"), (P, "Ich gehe ins Fitnessstudio."), (J, "Betrachtest du das als ein Hobby?"), (P, "Nicht so ganz. Ich zwinge mich eher hin, weil ich weiß, dass es wichtig ist."), (J, "Das mache ich auch."),
 (P, "Hauptsächlich Fotografieren und Sport."), (J, "Wie lebst du das aus?"), (P, "Ich halte sehr gerne einfach meine Kamera auf Menschen in gewissen Situationen. Ich betreibe sehr gerne Porträtfotografie, aber auch Landschaftsfotografie."), (J, "Aber du fotografierst nicht mehr analog, oder?"), (P, "Nee. Ich habe zwar Analogkameras zu Hause, aber die verwende ich inzwischen nicht mehr. Hauptsächlich digital."),
 (P, "Ich male sehr gerne. Ich spiele Gitarre."), (J, "Welche Gitarre spielst du?"), (P, "Eine E-Gitarre."), (J, "Und spielst du mehr Akkorde und singst dazu, oder bist du am Dudeln?"), (P, "Ich bin eher so am Dudeln, ein bisschen vor mich hin."), (J, "Ich auch übrigens."),
 (J, "Was sind in Finnland populäre Hobbys?"), (P, "Im Sommer vielleicht Radfahren, laufen, lange Spaziergänge in der Natur machen, im Sommerhaus bleiben und entspannen. Im Winter macht man Langlaufen, Schlittschuhlaufen, alle Wintersportarten. Im Winter ist es ganz dunkel, dann bleiben wir viel zu Hause. Aber jetzt im Sommer gibt es viel Licht, und wir genießen die Sonne und die Mücken."),
 (J, "Gibt es Hobbys, die du ein bisschen albern oder dämlich findest?"), (P, "Ich will nicht sagen, dass ich irgendein Hobby albern finde. Briefmarken sammeln: Wenn man eine Leidenschaft dafür hat, ist das voll schön. Solange es einem Freude bereitet und niemandem schadet, warum nicht?"),
 (P, "Wenn Leute Spaß haben, sollen sie es machen. Solange sie die anderen nicht verletzen, ist es doch in Ordnung. Solange es glücklich macht."),
 (P, "Ich glaube, es gibt keine komischen Hobbys, solange man sich wirklich mit Leidenschaft hineinbegibt. Aber es gibt natürlich klimaschädliche Hobbys."), (J, "Zum Beispiel?"), (P, "Dicke Autos fahren."),
 (P, "Angeln vielleicht, oder generell Jagen. Und Slacklinen."), (J, "Was ist das?"), (P, "Wenn man auf einem Band balanciert, zum Beispiel zwischen zwei Bäumen."),
 (P, "Ehrlich gesagt verstehe ich auch das Fahrradfahren in kompletter Montur nicht. Für wahrscheinlich 1000 Euro ist man ausgestattet, aber am Ende ist man nur Hobby-Fahrradfahrer und fährt durch die Stadt."),
 (P, "Ich weiß nicht, ob es ein Hobby ist, aber Influencer: Das kann ich nicht ernst nehmen."), (J, "Obwohl, eigentlich sind wir auch Influencer!"),
 (J, "Welches Hobby würdest du betreiben, wenn Geld und Zeit keine Rolle spielen würden?"), (P, "Das ist eine sehr gute Frage. Darüber habe ich mir tatsächlich noch keine Gedanken gemacht. Ich glaube, wahrscheinlich mehr Zeichnen oder Reisen."),
 (P, "Katzen pflegen. Ich würde gerne mit ihnen schmusen und sie streicheln. Und ich würde gerne in einem Garten arbeiten, irgendwas mit Pflanzen."),
 (P, "Tauchen und fliegen. Kleine Propellerflugzeuge fände ich voll cool."),
 (P, "Strickmaschinen finde ich richtig spannend. Die sind richtig teuer, so eine Strickmaschine kostet mehrere 1000 Euro. Aber ich glaube auch, ich würde voll gerne mehr töpfern. Ich habe eine Zeit lang viel getöpfert, aber ich finde es manchmal sehr teuer. Ich finde viele Handarbeitssachen ganz gut."),
 (P, "Ich komme ursprünglich aus Norwegen, und als ich ganz klein war, war ich ganz viel auf dem Wasser: Segeln, Wassersport. Wenn ich die Möglichkeit hätte und der Ort nicht das Problem wäre, dann würde ich sehr gerne wieder Wassersport betreiben, wieder rudern, wieder segeln."),
 (P, "Vielleicht Reiten. Das habe ich gemacht, als ich jung war."), (P, "Vielleicht würde ich ein bisschen weniger arbeiten, und dann hätte ich viel mehr Zeit für etwas in der Natur."), (J, "Das ist eine schöne Idee. Was ist dein Hobby?"), (P, "Freie Zeit. Dann kann man wählen, was man machen will."),
 (J, "Was macht dich glücklicher: dein Job oder dein Hobby?"), (P, "Das ist eine schwere Frage. Ich bin Krankenschwester auf einer Intensivstation, und der Job macht mich eigentlich auch sehr glücklich, muss ich sagen. Da würde ich ganz langweilig sagen: Beides macht mich gleich glücklich. Es ist die Mischung."),
 (P, "Sich selbst entfalten zu können und das Leben so gestalten zu können, wie man das möchte, dazu gehören auch Hobbys. Das ist ein sehr wichtiger Teil. Aber ich finde, etwas Sinnstiftendes an die Gemeinschaft zurückzugeben, ist genauso wichtig."),
 (J, "Was macht dich glücklicher: deine Arbeit oder dein Hobby? Was ist dein Job?"), (P, "Ich arbeite als Grafikdesigner, und ich muss sagen, ich habe mein Hobby schon zum Teil zum Beruf gemacht. Es ist ein großes Privileg, wenn man beides miteinander kombinieren kann. Das Privileg haben sehr viele Leute in unserer Gesellschaft nicht."),
 (P, "Ich versuche, meine Hobbys zu meinem Studium zu machen. Das fängt jetzt im September an. Meine Hobbys haben mir so viel Spaß gemacht, ich möchte sie wirklich zu meinem Leben machen."),
 (J, "Ich finde, vieles kann ja ein Hobby sein, aber nicht jedes Hobby muss man zum Beruf machen, weil es dann manchmal aufhört, ein Hobby zu sein. Ich spiele zum Beispiel Gitarre und könnte auch Konzerte geben oder zumindest auf der Straße spielen, aber ich hasse diese Vorstellung. Das ist dann sofort Arbeit."), (P, "Finde ich auch.", unc("Speaker attribution uncertain")),
 (K, "Janusch, jetzt möchte ich von dir wissen: Welches Hobby würdest du denn gerne mal ausprobieren?"), (J, "Was ich schon mache, ist, einer KI dämliche Fragen zu stellen. Das liebe ich. Aber vielleicht auch einen Hund, einen kleinen Hund.", unc("Product name generalised")), (K, "Oh, ist das ein Hobby?"), (J, "Ja, das ist mein Freund."),
 (K, "Was sagt ihr? Ist einen Hund zu haben und sich um ihn zu kümmern ein Hobby? Schreibt uns einen Kommentar hier unter das Video, und schreibt uns auch: Was sind eure Hobbys?"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews about hobbies. Passers-by are not named. Slang, brand names and a joke about partying and homelessness are omitted or generalised; the sponsor segment is omitted.", "high"),
          (133, "playstation", "Videospiele", "Brand generalised", "high"), (140, "schill mein leben", "entspanne", "Slang", "high"), (179, "gym", "Fitnessstudio", "Anglicism", "high"), (238, "duddeln", "Dudeln", "Spelling", "high"), (482, "monur", "Montur", "ASR", "high"), (588, "(Los Angeles, party, homeless)", "(omitted)", "Content policy", "high"), (813, "chpt", "einer KI", "Brand generalised", "high")]:
    c.log(*a)
vocab(c, """
verbinden | Verb | to connect, to unite | ein Hobby, das uns sehr verbindet | Musik verbindet Menschen. | g=Beziehungen | f=verbindet – hat verbunden
Stricken | Nomen | knitting | nämlich Stricken | Stricken ist wieder modern. | a=das | p=(kein Plural) | g=Handarbeit
auslegen | Verb, trennbar | to interpret | Man kann es auslegen. | Wie legst du diese Regel aus? | l=extra | g=Denken | f=legt aus – hat ausgelegt
wieder aufnehmen | Ausdruck | to take up again | ich versuche, es wieder aufzunehmen | Ich nehme das Klavierspielen wieder auf. | l=expression | g=Freizeit
basteln | Verb | to do crafts | Ich bastle sehr gerne. | Die Kinder basteln Sterne. | g=Handarbeit | f=bastelt – hat gebastelt
sich zwingen | Verb | to force oneself | Ich zwinge mich eher hin | Ich zwinge mich, früh aufzustehen. | g=Gewohnheiten | f=zwingt sich – hat sich gezwungen
ausleben | Verb, trennbar | to live out | Wie lebst du das aus? | Im Urlaub lebe ich meine Kreativität aus. | l=extra | g=Freizeit | f=lebt aus – hat ausgelebt
betreiben | Verb | to pursue, to practise | Ich betreibe sehr gerne Porträtfotografie | Er betreibt viel Sport. | g=Freizeit | f=betreibt – hat betrieben
dudeln | Verb | to noodle (on an instrument) | ich bin eher so am Dudeln | Er dudelt auf seiner Gitarre. | l=extra | g=Musik | f=dudelt – hat gedudelt
Mücke | Nomen | mosquito | wir genießen die Sonne und die Mücken | Im Sommer gibt es viele Mücken. | a=die | p=die Mücken | g=Natur
albern | Adj. | silly | die du ein bisschen albern oder dämlich findest | Sei nicht so albern! | g=Bewertung
Leidenschaft | Nomen | passion | Wenn man eine Leidenschaft dafür hat | Fotografie ist meine Leidenschaft. | a=die | p=die Leidenschaften | g=Gefühle
schaden | Verb | to harm | und niemandem schadet | Rauchen schadet der Gesundheit. | g=Gesundheit | f=schadet – hat geschadet
klimaschädlich | Adj. | harmful to the climate | klimaschädliche Hobbys | Fliegen ist klimaschädlich. | g=Umwelt
balancieren | Verb | to balance | wenn man auf einem Band balanciert | Das Kind balanciert auf der Mauer. | g=Sport | f=balanciert – hat balanciert
ausgestattet | Adj. | equipped | ist man ausgestattet | Die Küche ist gut ausgestattet. | g=Alltag
eine Rolle spielen | Ausdruck | to matter | wenn Geld und Zeit keine Rolle spielen würden | Das Alter spielt keine Rolle. | l=expression | g=Bewertung
schmusen | Verb | to cuddle | mit ihnen schmusen | Die Katze schmust gern. | g=Tiere | f=schmust – hat geschmust
töpfern | Verb | to do pottery | ich würde voll gerne mehr töpfern | Im Kurs töpfern wir Tassen. | g=Handarbeit | f=töpfert – hat getöpfert
Handarbeit | Nomen | handicraft | viele Handarbeitssachen | Das ist echte Handarbeit. | a=die | p=die Handarbeiten | g=Handarbeit
rudern | Verb | to row | wieder rudern, wieder segeln | Wir rudern über den See. | g=Sport | f=rudert – ist/hat gerudert
Intensivstation | Nomen | intensive care unit | auf einer Intensivstation | Er liegt auf der Intensivstation. | a=die | p=die Intensivstationen | g=Gesundheit
sich entfalten | Verb | to develop, to flourish | Sich selbst entfalten zu können | Hier kann ich mich entfalten. | l=extra | g=Entwicklung | f=entfaltet sich – hat sich entfaltet
sinnstiftend | Adj. | meaningful | etwas Sinnstiftendes | Meine Arbeit ist sinnstiftend. | l=extra | g=Arbeit
zum Beruf machen | Ausdruck | to turn into a career | ich habe mein Hobby schon zum Teil zum Beruf gemacht | Sie hat ihr Hobby zum Beruf gemacht. | l=expression | g=Arbeit
""")
c.grammar_lib("wenn_konj2", ["wenn Geld und Zeit keine Rolle spielen würden", "Wenn ich die Möglichkeit hätte und der Ort nicht das Problem wäre, dann würde ich sehr gerne wieder Wassersport betreiben"],
 new=["Wenn ich mehr Zeit hätte, würde ich töpfern.", "Wenn ich am Meer wohnen würde, würde ich segeln.", "Ich würde reiten, wenn es nicht so teuer wäre."], title_en="Wenn ich Zeit hätte, würde ich …")
c.grammar_new("solange_konjunktion", "Die Konjunktion „solange“", "The conjunction 'solange'",
 "'Solange' (as long as) introduces a subordinate clause with the verb at the end. It expresses a condition ('as long as / provided that') or a time span ('while').",
 [["Hauptsatz", "Nebensatz mit solange"], ["Warum nicht,", "solange es niemandem schadet?"], ["Es ist in Ordnung,", "solange sie die anderen nicht verletzen."], ["Ich bleibe,", "solange du willst."]],
 ["Solange es einem Freude bereitet und niemandem schadet, warum nicht?", "Solange sie die anderen nicht verletzen, ist es doch in Ordnung."],
 ["Solange es Spaß macht, ist jedes Hobby gut.", "Du kannst hier bleiben, solange du möchtest.", "Solange das Wetter schön ist, gehen wir raus."],
 "Don't confuse 'solange' (conjunction, one word) with 'so lange' (adverb + adjective): Ich habe so lange gewartet!",
 [("___ du glücklich bist, ist alles gut.", "Solange"), ("Ich habe ___ gewartet! (so lange / solange)", "so lange")])
finish(c, title_de="Was sind deine Hobbys?", title_en="What are Germans' hobbies?",
 hook="Knitting, Zumba, photography, skateboarding, singing in a choir – and a dog called Otto who loves fetching: Janusch asks people in Berlin about their hobbies, which hobbies they find silly, what they would do with unlimited time and money, and whether a hobby should become a job.",
 outcomes=[("Ich spreche über meine Hobbys.", "I talk about my hobbies."), ("Ich sage, was ich mit mehr Zeit und Geld machen würde.", "I say what I'd do with more time and money."), ("Ich bewerte Hobbys tolerant mit 'solange'.", "I judge hobbies tolerantly with 'solange'."), ("Ich diskutiere: Hobby oder Beruf?", "I discuss: hobby or job?")],
 komm=["beschreiben", "hypothetisch sprechen", "Meinung äußern"],
 intro="Janusch asks people in Berlin what their hobbies are and what they'd do if time and money didn't matter.", speakers=[("Cari", "Easy German"), ("Janusch", "interviewer"), ("Passant/in", "passers-by")], fmt="Street interviews.",
 before=["What are your hobbies?", "Is sport a hobby for you?", "Would you like to turn your hobby into a job?"],
 viewing=[("How did two friends meet?", "At a knitting group", "At school", "At work", "Stricktreff"),
          ("What are Otto's hobbies?", "Running and fetching things", "Sleeping", "Swimming", "Dinge holen"),
          ("Why does one student go to the gym?", "She forces herself because it's important", "She loves it", "Her friends go", "zwinge mich"),
          ("What do Finns enjoy in summer, jokingly?", "The sun and the mosquitoes", "Snow", "Saunas only", "Mücken"),
          ("Which hobbies are bad for the climate?", "Driving big cars", "Knitting", "Reading", "Dicke Autos"),
          ("What would one woman like to do more?", "Pottery", "Skiing", "Cooking", "töpfern"),
          ("Where does the sailor come from?", "Norway", "Finland", "Venezuela", "Norwegen"),
          ("Why doesn't Janusch want to play guitar in public?", "It would immediately be work", "He's shy", "He's not good enough", "sofort Arbeit")],
 tf=[("Zumba kommt aus Ghana.", False, "„Nee, hauptsächlich aus Südamerika.“", "Südamerika"),
     ("Der Fotograf fotografiert hauptsächlich digital.", True, "„Hauptsächlich digital.“", "Hauptsächlich digital."),
     ("Die Krankenschwester ist mit ihrem Job unglücklich.", False, "„… der Job macht mich eigentlich auch sehr glücklich …“", "sehr glücklich"),
     ("Der Grafikdesigner hat sein Hobby teilweise zum Beruf gemacht.", True, "„… mein Hobby schon zum Teil zum Beruf gemacht.“", "zum Teil zum Beruf")],
 dialogues=[("Neues Hobby", "Unter Freunden. / Among friends.", """Sara: Ich suche ein neues Hobby. Hast du eine Idee?
Leo: Wie wäre es mit Töpfern? Das ist total entspannend.
Sara: Ist das nicht teuer?
Leo: Ein bisschen. Aber solange es dir Spaß macht, lohnt es sich."""),
  ("Traumhobby", "In der Pause. / During the break.", """Ina: Was würdest du machen, wenn Zeit und Geld keine Rolle spielen würden?
Tom: Ich würde tauchen lernen und um die Welt reisen.
Ina: Und ich würde ein kleines Flugzeug fliegen.
Tom: Wow! Das wäre ein teures Hobby.""")],
 open_task="Stellen Sie Ihre Hobbys vor. Seit wann machen Sie sie? Was gefällt Ihnen daran? Welches Hobby würden Sie anfangen, wenn Zeit und Geld keine Rolle spielen würden? Würden Sie Ihr Hobby gern zum Beruf machen?",
 model="Mein liebstes Hobby ist Fotografieren. Ich habe vor fünf Jahren damit angefangen, als ich meine erste Kamera geschenkt bekommen habe. Am liebsten mache ich Porträts von Menschen auf dem Markt. Außerdem gehe ich zweimal pro Woche schwimmen, aber ehrlich gesagt zwinge ich mich manchmal hin. Wenn Zeit und Geld keine Rolle spielen würden, würde ich segeln lernen. Mein Hobby zum Beruf machen möchte ich aber nicht, denn dann wäre es Arbeit.",
 mission="Suchen Sie im Internet einen Verein oder Kurs für ein Hobby in einer deutschen Stadt. Notieren Sie: Was, wann, wo, wie viel kostet es?", starters=["Mein Hobby ist …", "Ich mache das seit …", "Wenn ich mehr Zeit hätte, würde ich …", "Solange es Spaß macht, …", "Ich würde mein Hobby (nicht) zum Beruf machen, weil …"],
 memo=["Was sind Ihre Hobbys?", "Welches Hobby finden Sie seltsam?", "Was würden Sie mit unbegrenzter Zeit machen?", "Hobby oder Beruf – was macht Sie glücklicher?"],
 culture=("Vereine in Deutschland", "Germany has around 600,000 registered clubs ('eingetragene Vereine', e.V.) – from football and choir to knitting, allotment gardening ('Schrebergarten') and even dog training. Almost half of all Germans are members of at least one club. Clubs are a big part of local social life and a classic way to meet people. The most popular sports in clubs are football, gymnastics ('Turnen') and tennis."),
 pron="kompositum", pron_items=[("die Porträtfotografie", "Por-TRÄT-fo-to-gra-fie"), ("die Strickmaschine", "STRICK-ma-schi-ne"), ("das Fitnessstudio", "FIT-ness-stu-di-o"), ("die Intensivstation", "In-ten-SIEF-sta-tion")])
