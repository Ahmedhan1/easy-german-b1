"""ep049 – The most common prefixes for "gehen" | Super Easy German (60)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(49, "AYglFlnVKWk", "The most common prefixes for \"gehen\" | Super Easy German (60)", 394,
            ads=[(362, 380, "jetzt könnt ihr noch übungen zu diesen verben machen … patreon … abonnieren")])
H, J = "Cari", "Janusch"
c.U = [
 (H, "Vor Kurzem haben wir ein Video gemacht mit 20 Sätzen zu dem Verb „gehen“. Heute gehen wir noch einen Schritt weiter und zeigen euch Verben mit „gehen“ und einem Präfix."),
 (H, "Im Deutschen gibt es über 30 Präfixe, die mit dem Verbstamm „gehen“ kombiniert werden können. Heute zeigen wir euch jedoch nur die Verben, die am häufigsten benutzt werden."),
 (H, "Manche Verben sind leicht zu verstehen, da sie mit einer lokalen Präposition kombiniert werden und man sie sehr wörtlich übersetzen kann. Zum Beispiel: zurückgehen. Janusch geht zurück. Oder: weggehen. Janusch geht weg. Oder: vorbeigehen. Janusch geht an mir vorbei."),
 (J, "Oder: raufgehen. Ich gehe die Treppe rauf. Runtergehen: Ich gehe die Treppe runter.", unc("ASR: 'oder draufgehen ich gehe die treppe rauf'")),
 (H, "Einige Verben kann man jedoch nicht so wörtlich verstehen. Hier sind ein paar Beispiele."),
 (H, "Abgehen: Janusch, was geht heute Abend ab?"), (J, "Nichts geht ab. Ich bleibe heute zu Hause.", unc("Translation shown on screen; ASR: 'jumping ist henning harnisch'")),
 (H, "Untergehen: Die Sonne geht gleich unter. Die Flasche geht im Wasser unter.", unc("English translations on screen are not printed")),
 (H, "Umgehen: Janusch ist so gestresst."), (J, "Ich weiß nicht, wie ich damit umgehen soll."), (H, "Er kann mit Stress einfach nicht umgehen."),
 (H, "Aufgehen: Jeden Morgen geht die Sonne auf. Ich sehe es aber nie, denn ich schlafe."),
 (H, "Ausgehen: Das Licht ist ausgegangen."), (J, "Weißt du, woran das liegt?"), (H, "Ja, ich habe es ausgemacht.", unc("ASR: 'allerdings war das richtig ausgegangen'")),
 (H, "Angehen: Jetzt geht das Licht wieder an."), (J, "Ja, weil ich es angemacht habe."),
 (H, "Rausgehen: Janusch geht aus dem Haus raus."), (H, "Reingehen: Es ist kalt, ich gehe rein. Janusch geht in das Haus rein.", unc("ASR: 'auf es ist kalt vor allem reingehen'")),
 (H, "„Ausgehen“ und „rausgehen“ können auch dasselbe bedeuten. Wir benutzen „ausgehen“, wenn es offiziell und etwas feiner ist. „Rausgehen“ benutzen wir jedoch häufiger im alltäglichen Sprachgebrauch."),
 (J, "Wollen wir heute Abend ausgehen?"), (H, "Ach ja, was machen wir denn?"), (J, "Wir gehen schick essen und dann in die Oper."),
 (H, "Wollen wir heute Abend rausgehen?"), (J, "Was willst du denn machen?"), (H, "Wir können beim Griechen essen und dann in die Kneipe um die Ecke."), (J, "Okay."),
 (H, "Jemandem fremdgehen: Der Mann ist seiner Frau fremdgegangen. Die Frau geht daraufhin auch fremd. Dann lassen sie sich scheiden. Damit konnte keiner rechnen.", unc("Joke in the video; part of the sketch unclear")),
 (H, "Mitgehen: Ich muss morgen früh zum Bürgeramt. Kannst du mitgehen und für mich übersetzen?"),
 (H, "Losgehen: Okay, wollen wir mal losgehen?"), (J, "Ich muss noch einkaufen."), (H, "Jetzt können wir losgehen."), (J, "Komm schnell, Janusch, das Spiel geht gleich los!", unc("Speaker assignment in this sketch uncertain")),
 (H, "Eingehen: Meine Pflanze geht bald ein, weil ich sie nie gieße."), (J, "Ich gehe hier noch ein vor Langeweile.", unc("ASR: 'weil ich sie nie diese'")),
 (H, "Vorgehen: Wie gehen wir jetzt in der Sache vor?"), (J, "Weiß ich auch nicht, es ist kompliziert. Gehen wir essen?"),
 (J, "Du bist mir zu langsam. Ich gehe schon vor.", unc("ASR: 'ich hier schon vor'")),
 (H, "Kaputtgehen: Mist, der Staubsauger ist kaputtgegangen."), (J, "Na gut, dann bleibt es wohl dreckig."),
 (H, "Weitergehen: Die Werbung ist vorbei, der Film geht weiter."),
 (H, "Das war unser Video zu den häufigsten Präfixen, die man mit dem Verb „gehen“ verwendet."),
 (J, "Ich gehe jetzt weg und warte auf eure Klicks.", unc("ASR: 'panische ich gehe jetzt weg und warten auf eure klicks'")),
]
for a in [(0, "(whole video)", "(edited)", "Older Super Easy German episode; the English translations shown on screen are not printed. Weak captions: speakers assigned from context.", "medium"),
          (0, "zu dem werk gehen", "zu dem Verb „gehen“", "ASR", "high"), (15, "über 30 präfix … verb stamm", "über 30 Präfixe … Verbstamm", "ASR", "high"),
          (156, "something is being switch stoff", "(omitted)", "English on-screen translation, ASR noise", "high"), (181, "zulieferer kloster", "(omitted)", "English translation, ASR noise", "high"),
          (248, "teams amore", "(omitted)", "English translation, ASR noise", "high"), (257, "fuchs damit konnte keiner rechnen", "Damit konnte keiner rechnen", "ASR", "medium"),
          (308, "dubai sid", "(omitted)", "English translation, ASR noise", "high"), (337, "scheiße der staubsauger", "Mist, der Staubsauger", "Swear word softened", "medium")]:
    c.log(*a)
V = c.vocab
V("Verbstamm", "Nomen", "verb stem", "die mit dem Verbstamm „gehen“ kombiniert werden können", "Der Verbstamm von „gehen“ ist „geh-“.", article="der", plural="die Verbstämme", group="Grammatik")
V("kombinieren", "Verb", "to combine", "die mit dem Verbstamm „gehen“ kombiniert werden können", "Man kann viele Präfixe kombinieren.", group="Grammatik", forms="kombiniert – hat kombiniert")
V("zurückgehen", "Verb, trennbar", "to go back", "Janusch geht zurück.", "Ich gehe kurz zurück, ich habe mein Handy vergessen.", group="gehen-Verben", forms="geht zurück – ist zurückgegangen")
V("weggehen", "Verb, trennbar", "to go away, to leave", "Janusch geht weg.", "Geh nicht weg!", group="gehen-Verben", forms="geht weg – ist weggegangen")
V("vorbeigehen", "Verb, trennbar", "to go past", "Janusch geht an mir vorbei.", "Er ist einfach an mir vorbeigegangen.", group="gehen-Verben", forms="geht vorbei – ist vorbeigegangen", note="vorbeigehen an + Dat.")
V("Treppe", "Nomen", "stairs", "Ich gehe die Treppe rauf.", "Der Aufzug ist kaputt, wir nehmen die Treppe.", article="die", plural="die Treppen", group="Haus")
V("abgehen", "Verb, trennbar (ugs.)", "to happen (party)", "Janusch, was geht heute Abend ab?", "Auf der Party ging richtig was ab!", level="extra", group="gehen-Verben", forms="geht ab – ist abgegangen", note="Was geht ab? = What's up? (slang)")
V("untergehen", "Verb, trennbar", "to set (sun); to sink", "Die Sonne geht gleich unter.", "Die Titanic ist 1912 untergegangen.", group="gehen-Verben", forms="geht unter – ist untergegangen", note="der Sonnenuntergang")
V("umgehen mit", "Verb, trennbar + Präp.", "to deal with, to handle", "Ich weiß nicht, wie ich damit umgehen soll.", "Er kann gut mit Kindern umgehen.", group="gehen-Verben", forms="geht um – ist umgegangen", note="Recycled from chapters 23 and 25")
V("gestresst", "Adj./Partizip", "stressed", "Janusch ist so gestresst.", "Vor Prüfungen bin ich immer gestresst.", group="Gefühle", note="der Stress")
V("aufgehen", "Verb, trennbar", "to rise (sun); to open", "Jeden Morgen geht die Sonne auf.", "Die Tür geht nicht auf.", group="gehen-Verben", forms="geht auf – ist aufgegangen", note="der Sonnenaufgang")
V("ausgehen", "Verb, trennbar", "to go out; to go off (light)", "Das Licht ist ausgegangen.", "Wollen wir heute Abend ausgehen?", group="gehen-Verben", forms="geht aus – ist ausgegangen", note="Recycled from chapter 43")
V("angehen", "Verb, trennbar", "to come on (light)", "Jetzt geht das Licht wieder an.", "Der Computer geht nicht an.", group="gehen-Verben", forms="geht an – ist angegangen", note="anmachen / ausmachen = switch on / off")
V("rausgehen / reingehen", "Verb, trennbar", "to go out / in", "Janusch geht aus dem Haus raus.", "Es ist kalt, lass uns reingehen.", group="gehen-Verben", forms="geht raus – ist rausgegangen")
V("Sprachgebrauch", "Nomen", "(language) usage", "häufiger im alltäglichen Sprachgebrauch", "Im Sprachgebrauch sagt man das anders.", article="der", plural="(kein Plural)", level="extra", group="Sprache")
V("schick", "Adj.", "chic, smart", "Wir gehen schick essen und dann in die Oper.", "Du siehst heute aber schick aus!", group="Freizeit")
V("Kneipe", "Nomen", "pub, bar", "dann in die Kneipe um die Ecke", "Wir treffen uns in der Kneipe.", article="die", plural="die Kneipen", group="Freizeit")
V("fremdgehen", "Verb, trennbar", "to cheat (on a partner)", "Der Mann ist seiner Frau fremdgegangen.", "Er ist nie fremdgegangen.", level="extra", group="Beziehungen", forms="geht fremd – ist fremdgegangen")
V("sich scheiden lassen", "Ausdruck", "to get divorced", "Dann lassen sie sich scheiden.", "Meine Eltern haben sich scheiden lassen.", level="expression", group="Beziehungen", note="die Scheidung; geschieden")
V("rechnen mit", "Verb + Präp.", "to expect, to reckon with", "Damit konnte keiner rechnen.", "Mit so viel Regen habe ich nicht gerechnet.", group="Meinung", forms="rechnet – hat gerechnet")
V("mitgehen", "Verb, trennbar", "to go along", "Kannst du mitgehen und für mich übersetzen?", "Gehst du mit ins Kino?", group="gehen-Verben", forms="geht mit – ist mitgegangen")
V("losgehen", "Verb, trennbar", "to set off; to start", "Okay, wollen wir mal losgehen?", "Das Konzert geht um acht los.", group="gehen-Verben", forms="geht los – ist losgegangen", note="Los geht's! = Here we go!")
V("eingehen", "Verb, trennbar", "to die (plant); to perish", "Meine Pflanze geht bald ein, weil ich sie nie gieße.", "Ich gehe hier ein vor Langeweile! (ugs.)", group="gehen-Verben", forms="geht ein – ist eingegangen")
V("gießen", "Verb", "to water", "weil ich sie nie gieße", "Kannst du die Blumen gießen?", group="Haushalt", forms="gießt – hat gegossen")
V("vorgehen", "Verb, trennbar", "to proceed; to go ahead", "Wie gehen wir jetzt in der Sache vor?", "Geh schon mal vor, ich komme gleich.", group="gehen-Verben", forms="geht vor – ist vorgegangen", note="Die Uhr geht vor = the clock is fast")
V("kaputtgehen", "Verb, trennbar", "to break", "der Staubsauger ist kaputtgegangen", "Mein Handy ist kaputtgegangen.", group="gehen-Verben", forms="geht kaputt – ist kaputtgegangen")
V("weitergehen", "Verb, trennbar", "to continue", "Die Werbung ist vorbei, der Film geht weiter.", "Wie geht es jetzt weiter?", group="gehen-Verben", forms="geht weiter – ist weitergegangen")
V("Langeweile", "Nomen", "boredom", "Ich gehe hier noch ein vor Langeweile.", "Aus Langeweile habe ich aufgeräumt.", article="die", plural="(kein Plural)", group="Gefühle", note="langweilig")
c.grammar_new("gehen_praefixe_perfekt", "gehen + Präfix: trennbar, Perfekt mit sein", "Prefix verbs with gehen: separable, Perfekt with sein",
 "Almost all prefix verbs with gehen are separable: the prefix goes to the end (Die Sonne geht unter.) and ge- goes in the middle in the Perfekt (untergegangen). Because gehen expresses movement or change, they form the Perfekt with sein: Das Licht ist ausgegangen. Der Staubsauger ist kaputtgegangen. Exception: umgehen in the sense of 'avoid' (Er hat das Problem umgangen) is inseparable.",
 {"head": ["Verb", "Präsens", "Perfekt (sein!)"], "rows": [["untergehen", "Die Sonne geht unter.", "Die Sonne ist untergegangen."], ["ausgehen", "Das Licht geht aus.", "Das Licht ist ausgegangen."], ["kaputtgehen", "Das Handy geht kaputt.", "Das Handy ist kaputtgegangen."], ["fremdgehen", "Er geht fremd.", "Er ist fremdgegangen."], ["losgehen", "Das Spiel geht los.", "Das Spiel ist losgegangen."]]},
 ["Die Sonne geht gleich unter.", "Das Licht ist ausgegangen.", "der Staubsauger ist kaputtgegangen"],
 ["Wir sind gestern Abend ausgegangen.", "Die Pflanze ist leider eingegangen.", "Der Film ist gleich weitergegangen."],
 "Not *hat ausgegangen* – it must be ist ausgegangen. Also: the light goes off by itself (Das Licht geht aus) vs. someone switches it off (Ich mache das Licht aus).",
 [{"q": "Die Sonne ___ jeden Morgen auf.", "a": "geht"}, {"q": "Der Staubsauger ___ kaputtgegangen.", "a": "ist"}, {"q": "Wir sind gestern aus___. (ausgehen)", "a": "gegangen"}])
c.grammar_new("ausgehen_rausgehen", "Ähnliche Verben unterscheiden: ausgehen / rausgehen, angehen / anmachen", "Similar verbs: ausgehen vs. rausgehen, angehen vs. anmachen",
 "ausgehen (go out in the evening) sounds a bit more formal and 'fancy' (Oper, schick essen); rausgehen is everyday language (Kneipe um die Ecke) and also means simply leaving a building. For lights and machines: angehen / ausgehen describe what happens by itself (intransitive, sein), anmachen / ausmachen describe what a person does (transitive, haben).",
 {"head": ["ohne Objekt (sein)", "mit Objekt (haben)"], "rows": [["Das Licht geht an.", "Ich mache das Licht an."], ["Das Licht ist ausgegangen.", "Ich habe das Licht ausgemacht."], ["Wir gehen heute aus. (fein)", "–"], ["Wir gehen raus. (Alltag)", "–"]]},
 ["Jetzt geht das Licht wieder an.", "Ja, weil ich es angemacht habe.", "Wir benutzen „ausgehen“, wenn es offiziell und etwas feiner ist."],
 ["Die Heizung geht automatisch an.", "Mach bitte den Fernseher aus!", "Lass uns rausgehen, die Sonne scheint!"],
 "Don't say *Ich gehe das Licht an* – a person 'macht' the light on: Ich mache das Licht an.",
 [{"q": "Das Licht ___ automatisch an. (by itself)", "a": "geht"}, {"q": "Ich ___ das Licht aus. (person does it)", "a": "mache"}, {"q": "Im Alltag: Wollen wir ___gehen? (Kneipe)", "a": "raus"}])
c.grammar_lib("da_woerter", ["Ich weiß nicht, wie ich damit umgehen soll.", "Damit konnte keiner rechnen.", "Weißt du, woran das liegt?"],
 new=["Mit Kritik kann ich gut umgehen.", "Damit habe ich nicht gerechnet.", "Woran liegt es, dass das Licht ausgeht?"],
 note="Verbs with prepositions: umgehen mit, rechnen mit, liegen an → damit, woran.", title_en="Review: damit umgehen, damit rechnen")
t = c.t
c.write(
 title_de="Gehen mit Präfix", title_en="The most common prefix verbs with gehen",
 hook="Weggehen, untergehen, umgehen, ausgehen, fremdgehen, eingehen, kaputtgehen … Cari and Janusch present the most common prefix verbs with gehen in short, funny scenes – from the sunrise Janusch never sees to a plant that dies of thirst.",
 study_time_min=150,
 outcomes=[{"de": "Ich kenne 20 häufige Verben mit gehen + Präfix.", "en": "I know 20 common gehen-prefix verbs."},
  {"de": "Ich bilde das Perfekt dieser Verben mit sein.", "en": "I form their Perfekt with sein."},
  {"de": "Ich unterscheide ausgehen / rausgehen und angehen / anmachen.", "en": "I distinguish ausgehen/rausgehen and angehen/anmachen."},
  {"de": "Ich verstehe übertragene Bedeutungen (umgehen mit, eingehen).", "en": "I understand figurative meanings."},
  {"de": "Ich kann einen Abend planen (ausgehen, losgehen).", "en": "I can plan an evening out."}],
 toc={"kommunikation": ["einen Abend planen", "über Probleme sprechen", "Bewegung beschreiben"], "wortschatz": ["gehen-Verben", "Freizeit", "Beziehungen"], "grammatik": ["gehen + Präfix: Perfekt mit sein", "angehen vs. anmachen, ausgehen vs. rausgehen", "damit umgehen, damit rechnen"], "aussprache": ["Betonung bei trennbaren Verben: UNtergehen, WEGgehen"], "landeskunde": "Ausgehen in Deutschland: Kneipe, Grieche, Oper", "film": "The most common prefixes for \"gehen\""},
 meet_episode={"intro": "A Super Easy German vocabulary episode: after an earlier video with 20 sentences with gehen, Cari and Janusch now show the most common prefix verbs. First come verbs you can translate literally, then verbs with figurative meanings, each acted out in a short scene.",
  "speakers": ["Cari", "Janusch"], "format": "Older episode; short sketches with English translations on screen (not printed).",
  "before_watch": ["How many verbs with gehen do you know?", "What does 'Los geht's!' mean?", "What do you do when you 'go out'?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "How many prefixes can combine with gehen?", "options": ["More than 30", "Five", "Exactly 20"], "answer": 0},
   {"q": "Which verbs are easy to understand?", "options": ["Verbs with local prepositions like zurück, weg", "All of them", "None"], "answer": 0},
   {"q": "Which is more everyday: ausgehen or rausgehen?", "options": ["rausgehen", "ausgehen", "both are formal"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What can Janusch not deal with?", "options": ["Stress", "Cold", "Noise"], "answer": 0, "t": t("nicht umgehen")},
   {"q": "Why does the narrator never see the sunrise?", "options": ["She is asleep.", "She lives in the north.", "It is always cloudy."], "answer": 0, "t": t("denn ich schlafe")},
   {"q": "What is the 'fancy' evening plan?", "options": ["Eating well and the opera", "Pub and Greek food", "Cinema"], "answer": 0, "t": t("in die Oper")},
   {"q": "Why will the plant die?", "options": ["It is never watered.", "It is too cold.", "It has no light."], "answer": 0, "t": t("weil ich sie nie gieße")},
   {"q": "What broke?", "options": ["The vacuum cleaner", "The light", "The TV"], "answer": 0, "t": t("Staubsauger ist kaputtgegangen")}]}},
 vocab_map={"title": "gehen + Präfix", "groups": [
   {"label": "wörtlich", "items": ["zurückgehen", "weggehen", "vorbeigehen", "rausgehen / reingehen", "mitgehen", "losgehen", "weitergehen", "die Treppe"]},
   {"label": "übertragen", "items": ["abgehen", "untergehen", "umgehen mit", "aufgehen", "ausgehen", "angehen", "eingehen", "vorgehen", "kaputtgehen", "fremdgehen"]},
   {"label": "Freizeit und Beziehungen", "items": ["schick", "die Kneipe", "sich scheiden lassen", "rechnen mit", "gießen"]},
   {"label": "Sprache und Gefühle", "items": ["der Verbstamm", "kombinieren", "der Sprachgebrauch", "gestresst", "die Langeweile"]}]},
 pronunciation={"focus": "Betonung bei trennbaren Verben", "explanation": "In all these verbs the prefix carries the stress: WEGgehen, UNtergehen, AUSgehen, KAPUTTgehen, FREMDgehen. In the sentence, the separated prefix at the end is stressed too: Die Sonne geht UNter. Das Licht geht AN.",
  "items": [{"de": "Die Sonne geht UNter.", "note": "stress on unter"}, {"de": "Wir gehen heute AUS.", "note": "stress on aus"}, {"de": "Das Licht ist AUSgegangen.", "note": "AUS-ge-gan-gen"}, {"de": "Der Film geht WEIter.", "note": "stress on weiter"}],
  "task": "Sagen Sie fünf Sätze mit verschiedenen gehen-Verben und betonen Sie das Präfix."},
 real_life=[{"title": "Wohin heute Abend?", "context": "Zwei Freunde planen den Abend. / Two friends plan the evening.", "lines": [
   {"speaker": "Tim", "text": "Was geht heute Abend ab?"}, {"speaker": "Ida", "text": "Ich wollte eigentlich zu Hause bleiben, aber ich gehe hier ein vor Langeweile."},
   {"speaker": "Tim", "text": "Dann lass uns rausgehen! Beim Griechen essen und dann in die Kneipe?"}, {"speaker": "Ida", "text": "Gute Idee. Wann gehen wir los?"},
   {"speaker": "Tim", "text": "In einer Stunde. Ich gehe schon mal vor und reserviere einen Tisch."}]},
  {"title": "Pech im Haushalt", "context": "Mitbewohner am Telefon. / Flatmates on the phone.", "lines": [
   {"speaker": "Nora", "text": "Du, das Licht im Flur geht nicht mehr an."}, {"speaker": "Ali", "text": "Und gestern ist auch noch der Staubsauger kaputtgegangen!"},
   {"speaker": "Nora", "text": "Damit konnte keiner rechnen. Wie gehen wir jetzt vor?"}, {"speaker": "Ali", "text": "Ich gehe heute zum Baumarkt und kaufe eine neue Glühbirne."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "gehen-Verben", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["weggehen", "to go away"], ["untergehen", "to set, to sink"], ["aufgehen", "to rise"], ["eingehen", "to die (plant)"], ["kaputtgehen", "to break"], ["losgehen", "to set off, to start"], ["weitergehen", "to continue"], ["umgehen mit", "to deal with"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Was passiert?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was macht Janusch heute Abend?", "options": ["Er bleibt zu Hause.", "Er geht in die Oper.", "Er geht in die Kneipe."], "answer": 0, "explain": "„Nichts geht ab. Ich bleibe heute zu Hause.“", "t": t("Ich bleibe heute zu Hause")},
   {"q": "Warum ist das Licht ausgegangen?", "options": ["Jemand hat es ausgemacht.", "Es ist kaputt.", "Der Strom ist weg."], "answer": 0, "explain": "„Ja, ich habe es ausgemacht.“", "t": t("ich habe es ausgemacht")},
   {"q": "Warum soll jemand zum Bürgeramt mitgehen?", "options": ["um zu übersetzen", "um zu bezahlen", "um zu fahren"], "answer": 0, "explain": "„… mitgehen und für mich übersetzen?“", "t": t("für mich übersetzen")},
   {"q": "Was passiert nach der Werbung?", "options": ["Der Film geht weiter.", "Der Film ist zu Ende.", "Das Licht geht an."], "answer": 0, "explain": "„… der Film geht weiter.“", "t": t("der Film geht weiter")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Alle gehen-Verben kann man wörtlich übersetzen.", "answer": False, "explain": "Einige kann man nicht so wörtlich verstehen.", "t": t("nicht so wörtlich verstehen")},
   {"q": "„Ausgehen“ klingt etwas feiner als „rausgehen“.", "answer": True, "explain": "„… wenn es offiziell und etwas feiner ist.“", "t": t("etwas feiner")},
   {"q": "Beim Rausgehen essen sie beim Griechen.", "answer": True, "explain": "„Wir können beim Griechen essen …“", "t": t("beim Griechen")},
   {"q": "Die Pflanze bekommt jeden Tag Wasser.", "answer": False, "explain": "„… weil ich sie nie gieße.“", "t": t("nie gieße")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Präfix ans Ende", "instruction_de": "Ergänzen Sie das Präfix.", "instruction_en": "Fill in the prefix.", "items": [
   {"q": "Die Sonne geht gleich ___. (untergehen)", "answers": ["unter"], "explain": "untergehen."},
   {"q": "Jeden Morgen geht die Sonne ___. (aufgehen)", "answers": ["auf"], "explain": "aufgehen."},
   {"q": "Der Film geht ___. (weitergehen)", "answers": ["weiter"], "explain": "weitergehen."},
   {"q": "Janusch geht an mir ___. (vorbeigehen)", "answers": ["vorbei"], "explain": "vorbeigehen."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Perfekt mit sein", "instruction_de": "Ergänzen Sie ist / sind und das Partizip.", "instruction_en": "Fill in.", "items": [
   {"q": "Das Licht ___ ausgegangen.", "answers": ["ist"], "explain": "sein."},
   {"q": "Der Staubsauger ist kaputt___.", "answers": ["gegangen"], "explain": "kaputtgegangen."},
   {"q": "Wir ___ gestern ausgegangen.", "answers": ["sind"], "explain": "wir sind."},
   {"q": "Meine Pflanze ist leider ein___.", "answers": ["gegangen"], "explain": "eingegangen."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "angehen oder anmachen?", "instruction_de": "Ergänzen Sie geht oder mache.", "instruction_en": "Fill in geht or mache.", "items": [
   {"q": "Das Licht ___ von allein an.", "answers": ["geht"], "explain": "ohne Person → angehen."},
   {"q": "Ich ___ das Licht an.", "answers": ["mache"], "explain": "Person + Objekt → anmachen."},
   {"q": "Der Computer ___ nicht an.", "answers": ["geht"], "explain": "ohne Objekt → angehen."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["unter.", "Die Sonne", "gleich", "geht"], "answer": "Die Sonne geht gleich unter.", "alt": []},
   {"words": ["damit", "Ich weiß nicht,", "umgehen soll.", "wie ich"], "answer": "Ich weiß nicht, wie ich damit umgehen soll.", "alt": []},
   {"words": ["kaputtgegangen.", "Der Staubsauger", "ist"], "answer": "Der Staubsauger ist kaputtgegangen.", "alt": []},
   {"words": ["heute Abend", "Wollen wir", "ausgehen?"], "answer": "Wollen wir heute Abend ausgehen?", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Was geht heute Abend ab?“", "options": ["Was passiert heute Abend?", "Wer geht weg?", "Wann ist es dunkel?"], "answer": 0, "explain": "abgehen (ugs.) = passieren, Party.", "t": t("was geht heute Abend ab?")},
   {"q": "„Ich gehe hier noch ein vor Langeweile.“", "options": ["Mir ist extrem langweilig.", "Ich gehe ins Haus.", "Ich bin krank."], "answer": 0, "explain": "eingehen (ugs.) = es nicht aushalten.", "t": t("vor Langeweile")},
   {"q": "„Ich gehe schon vor.“", "options": ["Ich gehe schon mal los.", "Ich gehe zurück.", "Ich bleibe hier."], "answer": 0, "explain": "vorgehen = vorausgehen.", "t": t("Ich gehe schon vor.")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ein verrückter Abend", "instruction_de": "Schreiben Sie eine kleine Geschichte (80–100 Wörter) im Perfekt mit mindestens sechs gehen-Verben (ausgehen, losgehen, kaputtgehen, weitergehen …).", "instruction_en": "Write a short story in the Perfekt with six gehen-verbs.",
   "items": [{"q": "Geschichte mit sechs gehen-Verben"}],
   "model": "Letzten Samstag sind meine Freundin und ich ausgegangen. Um acht sind wir losgegangen, aber nach zehn Minuten ist mein Schuh kaputtgegangen! Ich bin schnell nach Hause zurückgegangen und habe andere Schuhe angezogen. Dann sind wir in eine kleine Kneipe reingegangen. Plötzlich ist das Licht ausgegangen – ein Stromausfall! Alle haben gelacht, und die Party ist einfach mit Kerzen weitergegangen. Um drei Uhr morgens sind wir nach Hause gegangen. Auf dem Heimweg ist schon fast die Sonne aufgegangen."}],
 speaking_mission={"goal": "Spiel: Ein Verb – zwei Sätze. Ziehen Sie ein gehen-Verb und bilden Sie einen Satz im Präsens und einen im Perfekt. / One verb, two sentences.",
  "prep": ["Schreiben Sie 15 gehen-Verben auf Karten.", "Ziehen Sie eine Karte.", "Sagen Sie einen Satz im Präsens und einen im Perfekt (mit sein!)."],
  "starters": ["Die Sonne geht …", "Gestern ist … gegangen.", "Wollen wir …gehen?", "Ich weiß nicht, wie ich damit umgehen soll.", "Los geht's!"],
  "checklist": ["I put the prefix at the end.", "I used sein in the Perfekt.", "I used one verb with a figurative meaning.", "I stressed the prefix."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Perfekt von „ausgehen“?", "a": "ist ausgegangen"}, {"q": "Die Sonne geht ___. (rises)", "a": "auf"}, {"q": "Was bedeutet „eingehen“ bei Pflanzen?", "a": "sterben"},
   {"q": "Das Licht ___ an. (by itself)", "a": "geht"}, {"q": "Alltagssprache: aus- oder rausgehen?", "a": "rausgehen"}, {"q": "Was bedeutet „Los geht's!“?", "a": "Let's go! / It starts!"}, {"q": "mit Stress ___ (to deal with)", "a": "umgehen"}],
  "can_do": ["I know common gehen-prefix verbs.", "I form their Perfekt with sein.", "I distinguish angehen/anmachen.", "I can plan an evening out."]},
 sprachmemo={"prompts": ["Wann sind Sie das letzte Mal ausgegangen? Erzählen Sie.", "Was ist bei Ihnen zuletzt kaputtgegangen?", "Wie gehen Sie mit Stress um?", "Wann geht bei Ihnen im Winter die Sonne auf und unter?"]},
 culture_note={"title": "Ausgehen in Deutschland", "text": "'Ausgehen' in Germany can mean many things – from a fancy evening at the opera (Germany has over 80 opera houses, more than any other country) to a beer in the 'Kneipe um die Ecke'. A very German tradition is going to 'den Griechen' or 'den Italiener': people name the restaurant after the nationality of its cuisine. Greek restaurants became popular in West Germany from the 1960s, when many Greek guest workers came to Germany and opened restaurants. In big cities, nightlife starts late: clubs often only fill up after midnight."})
