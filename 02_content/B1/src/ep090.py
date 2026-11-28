"""ep090 – What do you think about Facebook? | Easy German 150"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(90, "KW0egCK5MKc", "What do you think about Facebook? | Easy German 150", 463, ads=[(429, 463, "Patreon plug and channel recommendation")])
H, D, P = "Cari", "Dana", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, Leute! Wir begrüßen euch vom Alexanderplatz hier in Berlin. Bei uns ist Dana von Wanted Adventure, zurück in Berlin. Wie geht's dir?"), (D, "Ja, super!"), (H, "Super, sogar mit dem Wind. Wir haben uns nicht das perfekte Wetter heute ausgesucht für diese Episode. Und was ist unser Thema heute?"), (D, "Facebook."),
 (H, "Facebook. Leute, könnt ihr euch das vorstellen? Ein Thema, mit dem alle irgendwie was zu tun haben: Entweder hassen sie es, oder sie lieben es, sie sind den ganzen Tag online."), (D, "Was ist das Peinlichste, was ihr jemals gesehen habt auf Facebook? Wir fragen jetzt die Leute zu ihren Facebook-Gewohnheiten und -Geschichten. Bis gleich!"),
 (D, "Posten Sie viel?"), (P(1), "Nee, eigentlich gar nicht. Ich lese mehr Sachen."), (D, "Ah, okay. Wie heißt das dann, Cari?"), (H, "Ein Stalker."), (D, "Richtig, genau. Stalker."),
 (P(2), "Relativ wenig. Also meine Freundesliste ist eh sehr klein, und auch die Leute, die da noch drin sind, sind sehr rar, was sie posten oder so. Leute, die zum Beispiel nur Petitionen teilen, eigentlich gar nicht. Also, die habe ich schon sehr gut aussortiert.", unc("Partly unclear")),
 (D, "Was postet ihr?"), (P(3), "Bilder, ja. Wenn meine Lieblingsmannschaft spielt, so Videos.", unc("ASR: 'wenn meine lieblingsmannschaftisch so Videos'")), (D, "Und was findest du so peinlich bei Facebook?"),
 (P(3), "Dass manche Leute ihr ganzes Leben posten. Die schreiben gerade: Ja, ich muss jetzt aufs Klo gehen.", unc("ASR partly unclear")),
 (D, "Bist du auf Facebook? Und magst du es?"), (P(4), "Nicht so wirklich."), (D, "Was postest du gerne?"), (P(4), "Ich poste da gar nichts mehr. Ich schreibe nur noch ein bisschen mit Freunden."),
 (P(5), "Ich kenne ein Beispiel von mir selbst. Da war ich mal auf einer Feier gewesen, da war ein Kostümwettbewerb, und wir haben uns als Frau verkleidet. Und das Bild hat einer reingestellt. Das war jetzt nicht so schlimm, aber ich habe es später wieder rausnehmen lassen. Das wäre jetzt ein Beispiel, was mir einfällt."),
 (D, "Benutzt du auch Facebook, oder auch nicht?"), (P(6), "Facebook schon, aber ich bin eigentlich mehr oder weniger nicht aktiv."), (D, "Nicht aktiv. Du guckst, was andere Leute posten?"), (P(6), "Eigentlich auch nicht. Ich habe mich schon mal angemeldet, und ab und zu, wenn mir jemand schreibt, antworte ich vielleicht. Aber eigentlich eher selten."),
 (H, "Okay, zurück auf der Straße, und jetzt frieren wir nicht mehr. Wir interviewen jetzt echte Menschen. Ich habe mich ein bisschen eingedeckt: Handschuhe, Mütze. Ist ja erst Mitte Mai."),
 (D, "Warst du gerade auf Facebook?"), (P(7), "Nein."), (D, "Bist du oft auf Facebook?"), (P(7), "Nein, ich habe kein Facebook."), (D, "Echt? Du bist die Erste, die wir heute treffen. Warum nicht?"), (P(7), "Ist mir zu Mainstream. Jeder hat Facebook. Ich brauche es nicht."),
 (D, "Bist du eher so jemand, der die ganze Zeit alles teilt, was er macht, oder eher so ruhig beobachtet?"), (P(8), "Ich habe es gelöscht. Also vor Kurzem."), (D, "Warum?"), (P(8), "Einfach so."), (D, "Einfach so? Macht man das denn?"), (P(8), "Doch, ja."),
 (D, "Welche sozialen Medien nutzt du?"), (P(8), "Snapchat, WhatsApp und E-Mail."),
 (D, "Kommt es vor, dass Leute irgendwas sagen oder was verabreden, und sich dann auf Facebook verabredet haben, und du kannst nicht mitreden?"), (P(8), "Ja, schon, aber es macht nichts. Die Leute, die mir wichtig sind, die schreiben mir auch so.", unc("Question partly reconstructed")),
 (D, "Gibt es irgendwas, was du mal von einem Freund gesehen hast, wo du dachtest: Oh Gott, wie kann man so was posten?"),
 (P(9), "Ja, genau, diese Live-Videos. Da war ein Freund, der hat sich zwei Stunden lang gefilmt, wie er in der Disco tanzt, anstatt einfach selber zu tanzen. Und keine Ahnung, ich habe zwei Stunden lang geguckt.", unc("Partly unclear")),
 (D, "Hast du so eine Tendenz: Wer benutzt das eher, und warum?"), (P(10), "Weiß nicht. Vielleicht Leute, die nicht so richtige soziale Kontakte haben."), (D, "Interessante Theorie."), (P(10), "Ja, es gibt ja manchmal so Leute, die teilen alles von sich, aber im echten Leben machen sie gar nicht so viel."),
 (D, "Benutzt du andere soziale Medien?"), (P(11), "Instagram."), (D, "Okay. Warum magst du Instagram?"), (P(11), "Weiß nicht. Bei Instagram weiß man nicht gleich alles über die Person, aber man kriegt auch viel mit. Also, ich weiß nicht, ich mag Instagram."),
 (D, "Und welche Posts mögen Sie nicht?"), (P(12), "Die interessieren mich nicht so sehr, wenn Leute über ihr Essen berichten."), (D, "Dann hast du Hunger?"), (P(12), "Genau. Damit kann ich nicht so viel anfangen."),
 (H, "Hallo! Guck mal, da kommt gerade ein Easy-German-Zuschauer! Das war wirklich ein Zufall. Er hat eben auf Facebook gesehen, dass wir hier sind, und ich habe ihm geschrieben, wo wir sind."),
 (D, "Hallo! Woher kommst du?"), (P(13), "USA."), (D, "Wo in den USA?"), (P(13), "In Austin, Texas."), (D, "Texas! Wir haben viele Zuschauer in Texas. Und seit wann bist du in Berlin?"), (P(13), "Seit Samstag."), (D, "Seit Samstag. Ganz frisch."),
 (D, "Was teilst du so persönlich von dir auf Facebook?"), (P(13), "Gar nichts. Also ich poste nichts."), (D, "Also bist du eher der Typ, der alles guckt, was die anderen machen? So Stalker?"),
 (D, "Und glaubst du, das Leben wäre schöner ohne Facebook? Hat Facebook das Leben verbessert oder verschlechtert?"), (P(14), "Verschlechtert."),
 (P(15), "Was ich auch richtig schlimm finde: wenn Leute ihre eigenen Sachen liken, die sie eine Sekunde vorher geschrieben haben. So: Ach, heute war ich da und da, „rofl“ und „lach weg“, Sternchen, Sternchen. Das ist auf jeden Fall ganz, ganz schlimm.", unc("Partly unclear")),
 (P(16), "Die Kommunikation unter den Leuten hat sich, finde ich, halt voll verschlechtert dadurch. Also generell durch Social Media. Es gibt nicht mehr Kommunikation als früher."), (D, "Aber keine persönliche Kommunikation?"),
 (P(16), "Ja. Also ihr habt auch so Treffen, wo ihr alle am Tisch sitzt, und jeder ist im Handy. Und das finde ich halt grausam."), (D, "Ja, ich hasse das auch."),
 (H, "Dana, es war schön mit dir."), (D, "Ja, super!"), (H, "Ich habe mich sehr gefreut, dass du uns in Berlin besucht hast."),
 (D, "Ich auch. Und ich glaube auch, dass das Thema schön war, aber wir haben noch nicht ganz so viele Antworten bekommen. Deswegen schlagen wir euch mal vor, dass ihr uns auf Deutsch in die Kommentare schreibt, was ihr an Facebook mögt oder nicht mögt."),
 (H, "Genau, die peinlichen Sachen. Erzählt uns mal: Was geht gar nicht? Was sollte man niemals auf Facebook posten? Das würde uns interessieren. Das ist ja auch unterschiedlich in der Welt, in anderen Kulturen."),
 (D, "Viele Leute haben „Essen“ gesagt, was interessant war, weil es ist nicht peinlich, aber es ist wahrscheinlich langweilig."), (H, "Ihr könnt natürlich auch über andere soziale Netzwerke reden, wie YouTube, Twitter, Instagram, wobei die auch eine ein bisschen andere Kultur haben. Also unser Ziel ist schon, über Facebook zu reden in dieser Episode. Danke fürs Zuschauen!"),
]
for a in [(0, "(whole video)", "(edited)", "Berlin episode with guest presenter Dana (Wanted Adventure) on a cold, windy day in May. Auto-generated captions of fair quality.", "medium"),
          (8, "ausesucht", "ausgesucht", "ASR", "high"), (40, "hsten sie viel", "Posten Sie viel?", "ASR", "high"), (47, "wie heißt das dann Karina", "Wie heißt das dann, Cari?", "ASR", "high"),
          (137, "wir interviewen jetzt TS echte Menschen", "Wir interviewen jetzt echte Menschen.", "ASR", "medium"), (269, "wirlich ein Zufall oft ist es kein Zufall wenn du es ein Zufall magst", "(shortened)", "Confused remark", "low"),
          (283, "wir fragen nichtich direkt", "(omitted)", "Fragment", "low"), (330, "da roffel und lach Weg", "„rofl“ und „lach weg“", "Internet slang reproduced", "low"), (404, "ihr könürele Leute", "Viele Leute", "ASR", "medium")]:
    c.log(*a)
V = c.vocab
V("sich etwas aussuchen", "Verb, reflexiv, trennbar", "to choose, to pick", "Wir haben uns nicht das perfekte Wetter heute ausgesucht", "Such dir ein Geschenk aus!", group="Alltag", forms="sucht sich aus – hat sich ausgesucht", note="Recycled from chapter 67")
V("posten", "Verb", "to post", "Posten Sie viel?", "Sie postet jeden Tag ein Foto.", group="Medien", forms="postet – hat gepostet", note="der Post")
V("Freundesliste", "Nomen", "friends list", "Also meine Freundesliste ist eh sehr klein", "Er hat 500 Leute auf seiner Freundesliste.", article="die", plural="die Freundeslisten", group="Medien")
V("teilen", "Verb", "to share", "Leute, die zum Beispiel nur Petitionen teilen", "Kannst du den Link teilen?", group="Medien", forms="teilt – hat geteilt", note="Recycled from chapter 73")
V("aussortieren", "Verb, trennbar", "to sort out, to weed out", "Also, die habe ich schon sehr gut aussortiert.", "Ich sortiere alte Kleidung aus.", group="Medien", forms="sortiert aus – hat aussortiert")
V("peinlich", "Adj.", "embarrassing", "Und was findest du so peinlich bei Facebook?", "Das Foto ist mir peinlich.", group="Gefühle", note="Recycled from chapter 86")
V("Kostümwettbewerb", "Nomen", "costume competition", "da war ein Kostümwettbewerb", "Beim Kostümwettbewerb hat sie gewonnen.", article="der", plural="die Kostümwettbewerbe", level="extra", group="Freizeit")
V("sich verkleiden", "Verb, reflexiv", "to dress up (in costume)", "und wir haben uns als Frau verkleidet", "An Karneval verkleiden sich viele Leute.", group="Freizeit", forms="verkleidet sich – hat sich verkleidet")
V("reinstellen", "Verb, trennbar (ugs.)", "to put up, to upload", "Und das Bild hat einer reingestellt.", "Ich stelle das Video morgen rein.", group="Medien", forms="stellt rein – hat reingestellt")
V("rausnehmen", "Verb, trennbar (ugs.)", "to take down, to remove", "aber ich habe es später wieder rausnehmen lassen", "Kannst du das Foto bitte rausnehmen?", group="Medien", forms="nimmt raus – hat rausgenommen")
V("aktiv", "Adj.", "active", "aber ich bin eigentlich mehr oder weniger nicht aktiv", "Sie ist in vielen Vereinen aktiv.", group="Medien")
V("sich eindecken mit", "Verb, reflexiv, trennbar", "to stock up on", "Ich habe mich ein bisschen eingedeckt: Handschuhe, Mütze.", "Vor dem Winter decken wir uns mit Holz ein.", level="extra", group="Alltag", forms="deckt sich ein – hat sich eingedeckt")
V("Mainstream", "Nomen", "mainstream", "Ist mir zu Mainstream.", "Diese Musik ist sehr Mainstream.", article="der", plural="(kein Plural)", group="Medien")
V("löschen", "Verb", "to delete", "Ich habe es gelöscht.", "Ich lösche alte Nachrichten.", group="Medien", forms="löscht – hat gelöscht")
V("soziale Medien", "Ausdruck", "social media", "Welche sozialen Medien nutzt du?", "Ich verbringe zu viel Zeit in den sozialen Medien.", level="expression", group="Medien", note="auch: Social Media")
V("mitreden können", "Ausdruck", "to be able to join in the conversation", "und du kannst nicht mitreden?", "Bei dem Thema kann ich nicht mitreden.", level="expression", group="Kommunikation")
V("anstatt … zu", "Konjunktion", "instead of", "anstatt einfach selber zu tanzen", "Anstatt zu lernen, schaut er Videos.", group="Grammatik")
V("Tendenz", "Nomen", "tendency", "Hast du so eine Tendenz: Wer benutzt das eher, und warum?", "Es gibt eine Tendenz zu mehr Online-Kommunikation.", article="die", plural="die Tendenzen", group="Denken")
V("mitkriegen", "Verb, trennbar (ugs.)", "to notice, to find out about", "aber man kriegt auch viel mit", "Hast du mitgekriegt, was passiert ist?", group="Kommunikation", forms="kriegt mit – hat mitgekriegt", note="= mitbekommen")
V("berichten über", "Verb + Akk.", "to report on", "wenn Leute über ihr Essen berichten", "Die Zeitung berichtet über den Unfall.", group="Medien", forms="berichtet – hat berichtet", note="der Bericht")
V("Zufall", "Nomen", "coincidence", "Das war wirklich ein Zufall.", "Was für ein Zufall!", article="der", plural="die Zufälle", group="Alltag", note="Recycled from chapter 60")
V("verbessern / verschlechtern", "Verb", "to improve / to make worse", "Hat Facebook das Leben verbessert oder verschlechtert?", "Das Wetter hat sich verschlechtert.", group="Meinung", forms="verbessert / verschlechtert – hat verbessert / verschlechtert")
V("liken", "Verb", "to like (online)", "wenn Leute ihre eigenen Sachen liken", "Ich habe dein Foto geliked.", group="Medien", forms="liked – hat geliked")
V("generell", "Adv.", "generally", "Also generell durch Social Media.", "Generell bin ich zufrieden.", group="Meinung")
V("persönlich", "Adj.", "personal(ly)", "Aber keine persönliche Kommunikation?", "Ich spreche lieber persönlich mit dir.", group="Kommunikation")
V("grausam", "Adj.", "terrible, cruel", "Und das finde ich halt grausam.", "Das Wetter ist grausam!", group="Meinung", note="ugs.: schrecklich")
V("vorschlagen", "Verb, trennbar", "to suggest", "Deswegen schlagen wir euch mal vor", "Ich schlage vor, wir gehen ins Kino.", group="Kommunikation", forms="schlägt vor – hat vorgeschlagen", note="Recycled from chapter 75")
V("Netzwerk", "Nomen", "network", "Ihr könnt natürlich auch über andere soziale Netzwerke reden", "Ich nutze kein soziales Netzwerk.", article="das", plural="die Netzwerke", group="Medien")
c.grammar_new("anstatt_ohne_zu", "anstatt … zu und ohne … zu", "anstatt … zu and ohne … zu",
 "anstatt … zu (also: statt … zu) = instead of doing: Er filmt sich, anstatt selber zu tanzen. ohne … zu = without doing: Er liest alles, ohne etwas zu posten. Both need the same subject in both parts. With different subjects: anstatt dass / ohne dass + verb at the end: Ich telefoniere lieber, anstatt dass wir nur chatten.",
 {"head": ["Konnektor", "Bedeutung", "Beispiel"], "rows": [["anstatt … zu", "instead of", "Er filmt sich, anstatt zu tanzen."], ["ohne … zu", "without", "Er liest, ohne zu posten."], ["anstatt dass", "instead of (other subject)", "Wir chatten, anstatt dass wir uns treffen."], ["ohne dass", "without (other subject)", "Er postet Fotos, ohne dass wir es wissen."]]},
 ["anstatt einfach selber zu tanzen", "Ich lese mehr Sachen.", "Ich poste da gar nichts mehr."],
 ["Ich lese Posts, ohne selbst etwas zu schreiben.", "Statt zu chatten, sollten wir uns treffen.", "Er hat das Foto gepostet, ohne mich zu fragen."],
 "Separable verbs: anstatt mitzureden, ohne aufzustehen.",
 [{"q": "Er filmt sich, ___ zu tanzen. (instead)", "a": "anstatt"}, {"q": "Sie liest alles, ___ etwas zu posten. (without)", "a": "ohne"}, {"q": "ohne ___ fragen (mich)", "a": "mich zu"}])
c.grammar_lib("lassen_veranlassen", ["aber ich habe es später wieder rausnehmen lassen", "Und das Bild hat einer reingestellt."],
 new=["Ich habe das Foto löschen lassen.", "Er lässt seine Seite von einer Agentur betreuen.", "Sie hat sich die Haare schneiden lassen."],
 note="etwas machen lassen = have something done by someone else. Perfect: hat … rausnehmen lassen (double infinitive).",
 title_en="Review: rausnehmen lassen")
c.grammar_lib("perfekt_praeteritum", ["Ich habe es gelöscht.", "Da war ich mal auf einer Feier gewesen", "Ich habe mich schon mal angemeldet"],
 new=["Ich habe mein Profil gelöscht.", "Er hat das Video gepostet.", "Wir haben uns auf Facebook verabredet."],
 note="Social-media verbs in the Perfekt: hat gepostet, hat geliked, hat geteilt, hat gelöscht, hat sich angemeldet. English verbs get German endings: liken → geliked.",
 title_en="Review: hat gepostet, hat geliked")
t = c.t
c.write(
 title_de="Was denkst du über Facebook?", title_en="What do you think about Facebook?",
 hook="On a freezing day in May at Alexanderplatz, Cari and Dana from 'Wanted Adventure' ask Berliners about Facebook: who posts, who only 'stalks', who has deleted their account – and what is most embarrassing: people posting every toilet visit, two-hour live videos from the disco, liking their own posts, and friends sitting together who only look at their phones.",
 study_time_min=140,
 outcomes=[{"de": "Ich kann über soziale Medien und meine Gewohnheiten sprechen.", "en": "I can talk about social media and my habits."},
  {"de": "Ich kann sagen, was ich peinlich oder schlimm finde.", "en": "I can say what I find embarrassing or bad."},
  {"de": "Ich kann anstatt … zu und ohne … zu verwenden.", "en": "I can use anstatt … zu and ohne … zu."},
  {"de": "Ich kann Vor- und Nachteile von Social Media diskutieren.", "en": "I can discuss pros and cons of social media."}],
 toc={"kommunikation": ["über Gewohnheiten sprechen", "Kritik äußern", "Vor- und Nachteile abwägen"], "wortschatz": ["Social Media", "Kommunikation", "Meinung"], "grammatik": ["anstatt … zu / ohne … zu", "rausnehmen lassen", "hat gepostet, hat geliked"], "aussprache": ["Englische Verben im Deutschen"], "landeskunde": "Datenschutz und soziale Medien in Deutschland", "film": "What do you think about Facebook?"},
 meet_episode={"intro": "Cari and Dana, an American YouTuber who reports on life in Germany, ask people at Berlin's Alexanderplatz about their Facebook habits and the most embarrassing posts they have seen.",
  "speakers": [{"name": "Cari", "role": "presenter"}, {"name": "Dana", "role": "guest presenter"}], "format": "Street interviews.",
  "before_watch": ["Which social media do you use?", "What do you post?", "What is embarrassing online?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where are Cari and Dana?", "options": ["At Alexanderplatz in Berlin", "In Munich", "In a café"], "answer": 0},
   {"q": "What is the weather like?", "options": ["Cold and windy, though it's May", "Hot", "Rainy and warm"], "answer": 0},
   {"q": "What do many people say about posting?", "options": ["They post little or nothing", "They post every hour", "They only post videos"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Cari call someone who only reads?", "options": ["A stalker", "A poster", "A fan"], "answer": 0, "t": t("Stalker")},
   {"q": "Why doesn't Person 7 have Facebook?", "options": ["It's too mainstream", "It's too expensive", "Her parents forbid it"], "answer": 0, "t": t("Mainstream")},
   {"q": "What did Person 9's friend do?", "options": ["Filmed himself dancing for two hours", "Posted his food", "Deleted all friends"], "answer": 0, "t": t("zwei Stunden lang gefilmt")},
   {"q": "Where is the viewer from Texas from?", "options": ["Austin", "Dallas", "Houston"], "answer": 0, "t": t("Austin")},
   {"q": "What does Person 16 find terrible?", "options": ["Everyone at the table looking at their phone", "Long letters", "Phone calls"], "answer": 0, "t": t("grausam")}]}},
 vocab_map={"title": "Social Media", "groups": [
   {"label": "Social Media", "items": ["posten", "die Freundesliste", "teilen", "aussortieren", "reinstellen", "rausnehmen", "löschen", "liken", "soziale Medien", "das Netzwerk", "der Mainstream", "aktiv"]},
   {"label": "Kommunikation", "items": ["mitreden können", "mitkriegen", "berichten über", "persönlich", "vorschlagen"]},
   {"label": "Meinung", "items": ["peinlich", "grausam", "generell", "verbessern / verschlechtern", "die Tendenz", "anstatt … zu"]},
   {"label": "Alltag", "items": ["sich etwas aussuchen", "der Kostümwettbewerb", "sich verkleiden", "sich eindecken mit", "der Zufall"]}]},
 pronunciation={"focus": "Englische Verben im Deutschen", "explanation": "English verbs get German endings: posten (ich poste, gepostet), liken (ich like, geliked), chatten (gechattet), streamen (gestreamt). Pronunciation stays roughly English: liken [ˈlaɪ̯kn̩], posten [ˈpoʊ̯stn̩] or [ˈpɔstn̩]. Spelling of the participle varies: geliked / gelikt – both are found.",
  "items": [{"de": "gepostet", "note": "ge-POS-tet"}, {"de": "geliked", "note": "ge-LAIKT"}, {"de": "gechattet", "note": "ge-TSCHÄT-tet"}, {"de": "die Freundesliste", "note": "FREUN-des-lis-te"}],
  "task": "Sagen Sie: „Ich habe ein Foto gepostet, drei Leute haben es geliked, und dann habe ich es wieder gelöscht.“"},
 real_life=[{"title": "In der Mensa", "context": "Zwei Studierende. / Two students.", "lines": [
   {"speaker": "Lukas", "text": "Hast du das Foto von der Party gesehen? Mein Mitbewohner hat es reingestellt."}, {"speaker": "Anna", "text": "Das, wo du verkleidet bist? Ziemlich peinlich!"},
   {"speaker": "Lukas", "text": "Ja, ich lasse es rausnehmen. Er hat es gepostet, ohne mich zu fragen."}, {"speaker": "Anna", "text": "Deshalb poste ich gar nichts mehr. Ich lese nur."},
   {"speaker": "Lukas", "text": "Also bist du ein Stalker?"}, {"speaker": "Anna", "text": "Haha, eher eine stille Beobachterin."}]},
  {"title": "Am Esstisch", "context": "Eine Familie beim Abendessen. / A family at dinner.", "lines": [
   {"speaker": "Mutter", "text": "Können wir bitte mal reden, anstatt alle aufs Handy zu schauen?"}, {"speaker": "Sohn", "text": "Ich schreibe nur kurz meiner Freundin."},
   {"speaker": "Mutter", "text": "Das kannst du nach dem Essen machen. Ich finde es grausam, wenn jeder im Handy ist."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["posten", "to post"], ["löschen", "to delete"], ["teilen", "to share"], ["peinlich", "embarrassing"], ["mitkriegen", "to notice"], ["sich verkleiden", "to dress up"], ["grausam", "terrible"], ["die Tendenz", "tendency"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Gewohnheiten", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was postet Person 3?", "options": ["Bilder und Videos von der Lieblingsmannschaft", "Essen", "Petitionen"], "answer": 0, "explain": "„Bilder … Videos.“", "t": t("Lieblingsmannschaft")},
   {"q": "Was ist mit dem Foto von Person 5 passiert?", "options": ["Er hat es rausnehmen lassen.", "Er hat es geteilt.", "Er hat es verkauft."], "answer": 0, "explain": "„… rausnehmen lassen.“", "t": t("rausnehmen lassen")},
   {"q": "Welche Medien nutzt Person 8?", "options": ["Snapchat, WhatsApp und E-Mail", "nur Facebook", "Twitter"], "answer": 0, "explain": "„Snapchat, WhatsApp und E-Mail.“", "t": t("Snapchat")},
   {"q": "Warum mag Person 11 Instagram?", "options": ["Man weiß nicht gleich alles, kriegt aber viel mit.", "Es ist neu.", "Alle Freunde sind dort."], "answer": 0, "explain": "„… man kriegt auch viel mit.“", "t": t("kriegt auch viel mit")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Es ist Mitte Mai und trotzdem kalt.", "answer": True, "explain": "„Ist ja erst Mitte Mai.“", "t": t("Mitte Mai")},
   {"q": "Person 8 hat Facebook aus einem wichtigen Grund gelöscht.", "answer": False, "explain": "„Einfach so.“", "t": t("Einfach so")},
   {"q": "Der Zuschauer aus Texas postet viel auf Facebook.", "answer": False, "explain": "„Gar nichts.“", "t": t("Gar nichts")},
   {"q": "Person 14 glaubt, Facebook hat das Leben verschlechtert.", "answer": True, "explain": "„Verschlechtert.“", "t": t("Verschlechtert.")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "anstatt / ohne … zu", "instruction_de": "Ergänzen Sie anstatt oder ohne.", "instruction_en": "Fill in anstatt or ohne.", "items": [
   {"q": "Er filmt sich, ___ selber zu tanzen.", "answers": ["anstatt", "statt"], "explain": "= instead of."},
   {"q": "Sie liest alles, ___ etwas zu posten.", "answers": ["ohne"], "explain": "= without."},
   {"q": "Er hat das Foto gepostet, ___ mich zu fragen.", "answers": ["ohne"], "explain": "= without."},
   {"q": "Lass uns reden, ___ aufs Handy zu schauen.", "answers": ["anstatt", "statt"], "explain": "= instead of."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Perfekt", "instruction_de": "Ergänzen Sie das Partizip.", "instruction_en": "Fill in the participle.", "items": [
   {"q": "Ich habe mein Profil ___. (löschen)", "answers": ["gelöscht"], "explain": "ge-lösch-t."},
   {"q": "Er hat das Video ___. (posten)", "answers": ["gepostet"], "explain": "ge-post-et."},
   {"q": "Ich habe mich ___. (anmelden)", "answers": ["angemeldet"], "explain": "an-ge-meldet."},
   {"q": "Wir haben uns als Frau ___. (verkleiden)", "answers": ["verkleidet"], "explain": "ver-: kein ge-."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "lassen", "instruction_de": "Ergänzen Sie lassen oder lasse.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich ___ das Foto rausnehmen.", "answers": ["lasse"], "explain": "ich lasse."},
   {"q": "Ich habe es rausnehmen ___.", "answers": ["lassen"], "explain": "Perfekt: doppelter Infinitiv."},
   {"q": "Wir ___ die Seite von einer Agentur machen.", "answers": ["lassen"], "explain": "wir lassen."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["mehr Sachen.", "Ich", "lese"], "answer": "Ich lese mehr Sachen.", "alt": []},
   {"words": ["zu Mainstream.", "Das", "mir", "ist"], "answer": "Das ist mir zu Mainstream.", "alt": []},
   {"words": ["gar nichts mehr.", "Ich", "da", "poste"], "answer": "Ich poste da gar nichts mehr.", "alt": []},
   {"words": ["nicht mitreden.", "Du", "kannst"], "answer": "Du kannst nicht mitreden.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Ich habe die Leute aussortiert.“", "options": ["Ich habe sie von der Liste entfernt.", "Ich habe sie sortiert.", "Ich habe sie eingeladen."], "answer": 0, "explain": "aussortieren = entfernen.", "t": t("aussortiert")},
   {"q": "„Ich habe mich eingedeckt.“", "options": ["Ich habe mir genug Sachen besorgt.", "Ich habe den Tisch gedeckt.", "Ich habe mich versteckt."], "answer": 0, "explain": "sich eindecken = Vorrat besorgen.", "t": t("eingedeckt")},
   {"q": "„Damit kann ich nicht so viel anfangen.“", "options": ["Das interessiert mich nicht.", "Das kann ich nicht starten.", "Das ist zu teuer."], "answer": 0, "explain": "= Das sagt mir nichts.", "t": t("anfangen")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Ich und Social Media", "instruction_de": "Schreiben Sie 80–100 Wörter: Welche sozialen Medien nutzen Sie? Was posten Sie? Was finden Sie peinlich? Hat Social Media die Kommunikation verbessert oder verschlechtert?", "instruction_en": "Write 80–100 words about you and social media.",
   "items": [{"q": "Nutzung – Posts – peinlich – Meinung"}],
   "model": "Ich nutze vor allem WhatsApp und Instagram. Facebook habe ich vor zwei Jahren gelöscht, weil es mir zu viel Zeit gekostet hat. Auf Instagram poste ich selten etwas, meistens schaue ich nur, was meine Freunde machen – vielleicht bin ich also ein kleiner „Stalker“. Peinlich finde ich, wenn Leute ihr ganzes Leben posten oder ihre eigenen Fotos liken. Ich glaube, Social Media hat die Kommunikation verändert: Wir schreiben mehr, aber wir reden weniger persönlich. Am schlimmsten finde ich es, wenn Freunde zusammen am Tisch sitzen und jeder ins Handy schaut, anstatt miteinander zu sprechen."}],
 speaking_mission={"goal": "Diskussion: Hat Social Media unser Leben verbessert oder verschlechtert? Sammeln Sie Argumente und diskutieren Sie. / Debate.",
  "prep": ["Welche Medien nutzt du?", "Was ist positiv?", "Was ist negativ oder peinlich?"],
  "starters": ["Ich poste selten / oft …", "Peinlich finde ich, wenn …", "Social Media hat … verbessert / verschlechtert.", "Anstatt zu chatten, sollten wir …", "Damit kann ich nicht viel anfangen."],
  "checklist": ["I described my habits.", "I used anstatt/ohne … zu.", "I gave pro and contra arguments.", "I reacted to other opinions."], "duration": "4 Minuten"},
 review={"quiz": [{"q": "Er filmt sich, ___ zu tanzen. (instead)", "a": "anstatt"}, {"q": "Partizip von „posten“?", "a": "gepostet"}, {"q": "Was bedeutet „löschen“?", "a": "entfernen, wegmachen"},
   {"q": "Ich habe das Foto rausnehmen ___.", "a": "lassen"}, {"q": "Gegenteil von „verbessern“?", "a": "verschlechtern"}, {"q": "Was ist ein „Stalker“ hier?", "a": "jemand, der nur liest und nichts postet"}],
  "can_do": ["I can talk about social media.", "I can say what is embarrassing.", "I can use anstatt/ohne … zu.", "I can discuss pros and cons."]},
 sprachmemo={"prompts": ["Welche sozialen Medien nutzen Sie und warum?", "Was haben Sie zuletzt gepostet?", "Was sollte man nie posten?", "Wie hat Social Media Ihre Kommunikation verändert?"]},
 culture_note={"title": "Datenschutz und soziale Medien in Deutschland", "text": "Many Germans are cautious about sharing personal information online. Data protection (Datenschutz) is taken very seriously, partly because of historical experiences with state surveillance under the Nazis and in the GDR. In 2018, the EU's General Data Protection Regulation (DSGVO in German) came into force. Germans use WhatsApp and Instagram widely, but surveys show they post less personal content than people in many other countries, and the right to your own image (Recht am eigenen Bild) means you normally need permission before posting a photo of someone else."})
