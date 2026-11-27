"""ep024 – How Do You Spend Your Evenings? | Easy German 375"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(24, "oBXPabBZUKM", "How Do You Spend Your Evenings? | Easy German 375", 690,
            ads=[(217, 230, "wenn ihr mit unseren videos noch intensiver deutsch lernen möchte … mitglied")])
H, J, I, P = "Host", "Janusch", "Interview", lambda n: f"Person {n}"
c.U = [
 (H, "Wenn sich in Deutschland der lange Arbeitstag dem Ende neigt und es langsam dunkel wird, dann beginnt bei den Deutschen der sogenannte Feierabend. Der Feierabend ist eigentlich die freie Zeit nach der Arbeit, und man entspannt sich dann."),
 (H, "Feiert man dann, Janusch? Hat dieses Wort „feiern“ und der Feierabend etwas miteinander zu tun?", unc("ASR: 'dann feiert janisch tatsächlich' – the question is reconstructed")),
 (J, "Das ist ein Vorurteil, dass der Feierabend dafür da ist, um zu feiern. Aber tatsächlich haben beide Wörter den gleichen Ursprung. Im Mittelalter bezeichnete man mit Feierabend den Abend vor einem Fest. Aber heute benutzt man das Wort Feierabend für jeden freien Abend. Man muss nicht feiern.", unc("ASR: 'ja damals wusste man noch wie man jeden tag feiern ein' – joke omitted")),
 (H, "Und man benutzt „feiern“ auch für die Feier, also für ein Fest. Heute fragen wir die Menschen auf der Straße, wie sie ihren Feierabend verbringen. Los geht's!"),
 (I, "Wenn Sie einen harten Arbeitstag hinter sich gebracht haben – oder wenn Sie Ihren harten Arbeitstag irgendwann beenden: Was ist Ihre Vorstellung von einem angenehmen, gemütlichen Abend?"),
 (P(1), "Da muss ich ehrlich sagen: Ich habe einen Hund, und dann gehe ich erst mal mit dem Hund spazieren, so eine halbe, Dreiviertelstunde. Das ist für mich sehr entspannt, also nach so einem stressigen Arbeitstag mit dem Hund dann lange spazieren zu gehen."),
 (P(2), "Am liebsten mit meinem Freund. Wir kochen was Schönes und lassen den Abend zu Hause gemeinsam ausklingen."),
 (P(3), "Dann koche ich was Leckeres, und Fernsehen."),
 (P(4), "Im Moment komme ich nicht nach Hause, weil ich immer zu Hause bin. Ich bin Heimarbeiter in der Coronakrise. Aber die Kinder kommen nach Hause, dann wird gekocht. Manchmal macht jeder so ein bisschen was: bisschen lesen, bisschen Computer, was vorlesen, Kinder ins Bett, und dann ist Zeit für die Eltern: auf dem Sofa fernsehschauen, unterhalten, Zeitung lesen.", unc("ASR: 'aber ich hole die kinder haben kommen nach hause'")),
 (P(5), "Ich lege mich auf die Couch und entspanne mich mit meinem Kind."),
 (P(6), "Ein Feierabend, der wird erst mal nicht kommen. Aber wenn ich mit meiner restlichen Arbeit durch bin, dann werde ich hoffentlich heute Abend noch ein Buch anfangen: „Die digitale Seele“ von Moritz Riesewieck und Hans Block.", unc("Book title and authors as heard; ASR: 'hans blog'")),
 (P(7), "Ich werde heute Nacht durch Berlin spazieren mit einer Freundin und Mitte entdecken.", unc("ASR: 'und mitte entdecken spielt man kennt'")),
 (P(8), "Und kochen für meine Familie heute, nach dem harten Arbeitstag."),
 (I, "Wie gestaltest du deinen Feierabend?"),
 (P(9), "Ich werde was kochen, und zwar was Indisches: Linsen-Dal mit Naan-Brot, mit meinem Freund zusammen. Und meine Mama kommt noch vorbei, und wir machen dann zu dritt Abendessen. Und ja, ich denke, abends werde ich noch ein bisschen lesen, genau.", unc("ASR: 'mit namen brot … wir machen dann zutritt abendessen'")),
 (P(10), "Meinen Feierabend gestalte ich, indem ich einkaufen gehe, ein bisschen was koche, aufräume, lese oder noch auf Netflix oder im Fernsehen was gucke, bevor ich dann irgendwann ins Bad gehe und ins Bett."),
 (I, "Nach einem schweren Arbeitstag kommst du nach Hause, und wie verbringst du deinen Feierabend?"),
 (P(11), "Normalerweise setze ich mich irgendwie vor den Computer und Netflix, oder ich fange an, ein Buch zu lesen, oder schreibe einfach mit Freunden oder rufe sie an."),
 (P(12), "Momentan bin ich vor allen Dingen von meinen drei Kindern eingenommen. Also ich hab dann viel damit zu tun, mit den Hausaufgaben und so weiter und so weiter, also alles, was damit zusammenhängt.", unc("ASR: 'momentan haben der vor allen dingen davon eingenommen'")),
 (I, "Wie gestaltest du deinen Feierabend?"), (P(13), "Ich nehme meine Kuscheldecke und meine Katzen auf dem Sofa.", unc("ASR: 'ich mag mein team nehmen wir die kuscheldecke und gerade meine katzen'")),
 (P(14), "Nach einem schweren Arbeitstag, wenn ich nach Hause komme, gönne ich mir normalerweise erst ein bisschen Ruhe. Ich setze mich ganz gerne aufs Sofa, lese vielleicht ein paar Seiten, ab und zu natürlich auch mal Netflix, genau. Und ansonsten was Leckeres zu Abend essen und dann meistens nicht allzu spät ins Bett, weil ich am nächsten Tag wieder früh raus muss."),
 (P(15), "Nicht jeden Tag natürlich, nein. Aber meistens machen wir überhaupt was zu essen, und mal ein Bier trinken. Und ja, was lesen oder Fernsehen gucken. So ist der Tagesablauf eigentlich.", unc("ASR: 'also dass wolf meistens … das ist ja auch schon 78' – partly unclear")),
 (I, "Können Sie einen normalen Abend von Ihnen kurz beschreiben?"),
 (P(16), "Ja, ich treffe mich mit Freunden, gehe umher und trinke ein Bierchen. Oder ich gehe auch zur Volkshochschule und lerne da Gebärdensprache, zum Beispiel. Genau. Oder ich treffe mich mit Freunden im Sportverein.", unc("ASR: 'begehen umher … lernen daher gebärdensprache'")),
 (I, "Und worauf freust du dich immer am meisten am Abend?"),
 (P(17), "Ich freue mich am meisten darauf, mit Freunden Zeit zu verbringen. Das ist ja jetzt in der aktuellen Zeit eingeschränkt. Aber das ist so das Schönste: dann mit den Mitbewohnern oder Freunden zusammenzusitzen und mit denen Zeit zu verbringen."),
 (P(18), "Ich koche mir was Schönes, und manchmal schaue ich mir noch die Sterne an.", unc("ASR: 'ich werd ich komme mir was schönes'")),
 (P(19), "Am meisten freue ich mich darauf, etwas zu lesen und einfach den Arbeitstag im Kopf noch mal Revue passieren zu lassen."),
 (I, "Und was ist die Sache, auf die du dich normalerweise am meisten freust?"),
 (P(20), "Ehrlich gesagt, dass mir niemand auf den Sack geht, auf Deutsch. Dass man einfach mal für sich ist und niemanden hat, der einem wirklich auf die Nerven geht. Dass man für kurze Momente Ruhe hat. Und genau das braucht man wirklich, um morgen wieder früh aufstehen zu können und gut arbeiten zu können.", unc("Vulgar colloquial expression kept as spoken (see vocabulary note); end partly unclear")),
 (P(21), "Ich denke, es ist den Deutschen allgemein sehr wichtig, eigentlich, zur Ruhe zu kommen. Also jetzt im Moment wegen Corona kann man ja leider nicht so viele Freunde treffen. Das mache ich normalerweise gerne. Deswegen: in der Wohnung es sich gemütlich machen, wie gesagt, mit einem Buch, einfach zur Ruhe kommen."),
 (I, "Gibt es etwas, worauf Sie sich am meisten freuen?"),
 (P(22), "Wie man sieht: auf meinen Hund. Genau, das ist das Erste, was passiert, wenn wir zu Hause sind. Ich gehe eine Runde mit meinem Hund raus, entspanne, und ich komme runter vom Tag."),
 (I, "Und da wir jetzt noch viel weniger Freunde treffen, oder live treffen: Habt ihr irgendwelche Möglichkeiten, sie im Internet zu treffen?", unc("ASR: 'habt ihr interim manager der sie im internet zu treffen'")),
 (P(23), "Ja, gut, es geht über Skype oder über Zoom. Das haben wir schon ein paar Mal gemacht. Das sind eigentlich die einzigen Möglichkeiten, die einem noch bleiben. Die Kneipen sind zu, die Restaurants sind zu. Oder einfach telefonieren, das geht natürlich auch."),
 (P(24), "Ich versuche tatsächlich, so gut es geht, alles noch in Präsenz zu machen. Also wenn es geht, spazieren zu gehen mit Leuten."),
 (P(25), "Ich lebe eigentlich in den USA, in New York City. Deswegen benutze ich viel Technologie, viele Meetings oder Treffen über Zoom, über Skype. Aber alles, was ich hier in Berlin mit Leuten gemeinsam machen kann, würde ich lieber auch von Person zu Person machen und nicht über Zoom."),
 (P(26), "Und weiß ich nicht was alles: Das ist einfach nicht mein Ding. Ich treffe mich dann doch lieber mit einer Freundin auf eine Tasse Kaffee. Ich bin einfach viel eher so ein Eins-zu-eins-Mensch, als dass ich irgendwelche modernen Medien dazunehme.", unc("ASR: 'ich habe mich dann doch hier vielleicht mit einer freundin'")),
 (I, "Hast du eine Methode im Internet, wo du Freunde triffst?"), (P(27), "Freunde nicht, aber ich mache täglich, wenn es geht, Online-Yoga. Und das mache ich auch abends vorm Einschlafen, dann bin ich beruhigt."),
 (P(28), "Ja, ich denke, aufgrund von Corona hat sich extrem viel geändert. Man trifft sich nicht mehr so häufig mit Freunden, wie es üblich ist, und das frustriert dann schon. Und ich denke, da ist die Option, online auch was zu machen, attraktiver als zuvor.", unc("ASR: 'ich denke unter wert zu sein … wie attraktiv sie zuvor'")),
 (P(28), "Ich stelle selbst für mich fest, dass ich viel mehr Videospiele spiele als früher, weil es einfach die Option zu Hause ist, die immer da ist.", unc("ASR: 'videospiele testspiel als früher'")),
 (P(28), "Und ja, ich denke absolut, dass die Onlinewelt durch Corona eine viel größere Bedeutung bekommen hat."),
 (I, "Und nutzt du die neuen Möglichkeiten, die jetzt im Internet auftauchen, um auch mit Freunden abzuhängen?"),
 (P(29), "Auf jeden Fall, auf jeden Fall. Klar, so Videoanrufe. Also statt sich zu treffen, einen Videoanruf zu machen. Ich hätte niemals gedacht, dass es auch so gut ist, tatsächlich. Also ich glaube, der Aspekt, dass man sich halt sieht, ist das, was es noch mal besonderer macht, als würde man jetzt nur schreiben oder so."),
 (P(30), "Ja, auf jeden Fall, auch über WhatsApp. Wenn dann Familie, Mutter, Oma und so nicht in Berlin wohnen, dann ist es schon nett, dass man so auch Video machen kann – Skype oder WhatsApp oder so. Es ist ja letztlich egal, welches Programm man nutzt, aber die Möglichkeit ist natürlich schon toll, gerade wenn es einfach ist, auch für die älteren Jahrgänge."),
 (P(31), "Ich treffe meine Freunde nicht so viel beim Zoomen und Skypen, weil die meistens irgendwo anders leben. Aber ich habe einfach die ganze Zeit immer schon über WhatsApp Kontakt mit denen. Von daher ist es gar kein Problem.", unc("ASR: 'und so viele frauen habe ich gar nicht' – omitted")),
 (H, "Wie sieht denn eigentlich ein perfekter Feierabend aus? Was macht ihr gerne nach der Arbeit, und wie hat sich diese Zeit jetzt vielleicht durch die Coronakrise verändert? Schreibt uns mal einen Kommentar, wir freuen uns, von euch zu hören."),
 (H, "Und wenn ihr noch mehr Deutsch lernen möchtet, dann laden wir euch ein, Mitglied von Easy German zu werden. Denn dann könnt ihr zu diesem Video und auch zu allen anderen Videos Transkripte, Vokabellisten und interaktive Übungen bekommen und weiter Deutsch üben."),
 (H, "Jetzt wünschen wir euch einen schönen Feierabend und sagen: Bis bald!"),
]
for a in [(0, "(whole video)", "(edited)", "Caption quality: older episode (2020/21) with lower-case ASR captions of weaker quality. Several answers are partly unclear; such passages are marked or shortened, never invented.", "medium"),
          (16, "dann feiert janisch", "Feiert man dann, Janusch?", "Name and question reconstructed from context (flagged)", "medium"),
          (162, "hans blog", "Hans Block", "Author name of the book 'Die digitale Seele'", "medium"),
          (186, "linsen dahl mit namen brot", "Linsen-Dal mit Naan-Brot", "Food names", "high"),
          (192, "zutritt abendessen", "zu dritt Abendessen", "ASR", "high"),
          (400, "dass er niemand auf den sack geht", "dass mir niemand auf den Sack geht", "Vulgar idiom kept as spoken and explained", "high"),
          (454, "über skype oder über suchen … summen", "über Skype oder über Zoom", "ASR of 'Zoom'", "high"),
          (553, "videospiele testspiel", "Videospiele spiele", "ASR", "medium")]:
    c.log(*a)
V = c.vocab
V("Feierabend", "Nomen", "end of the working day; free time after work", "dann beginnt bei den Deutschen der sogenannte Feierabend", "Schönen Feierabend!", article="der", plural="die Feierabende", group="Freizeit", colloc="Feierabend machen / haben")
V("sich dem Ende neigen", "Ausdruck", "to draw to a close", "der lange Arbeitstag dem Ende neigt", "Der Sommer neigt sich dem Ende.", level="expression", group="Zeit", note="Formal / written style")
V("sich entspannen", "Verb, refl.", "to relax", "und man entspannt sich dann", "Am Wochenende entspanne ich mich im Garten.", group="Freizeit", forms="entspannt sich – hat sich entspannt", note="entspannt (adj.) = relaxed")
V("Ursprung", "Nomen", "origin", "haben beide Wörter den gleichen Ursprung", "Der Ursprung des Wortes ist lateinisch.", article="der", plural="die Ursprünge", level="extra", group="Sprache")
V("Vorurteil", "Nomen", "prejudice, stereotype", "Das ist ein Vorurteil", "Das ist nur ein Vorurteil über Deutsche.", article="das", plural="die Vorurteile", group="Meinung")
V("verbringen", "Verb", "to spend (time)", "wie sie ihren Feierabend verbringen", "Wie verbringst du deine Ferien?", group="Freizeit", forms="verbringt – hat verbracht", note="Zeit verbringen – but: Geld ausgeben")
V("gestalten", "Verb", "to organise, to shape, to design", "Wie gestaltest du deinen Feierabend?", "Wir gestalten den Abend gemeinsam.", group="Freizeit", forms="gestaltet – hat gestaltet")
V("Vorstellung", "Nomen", "idea, notion", "Was ist Ihre Vorstellung von einem angenehmen, gemütlichen Abend?", "Hast du eine Vorstellung, wie teuer das ist?", article="die", plural="die Vorstellungen", group="Meinung", note="also: performance, introduction")
V("etwas hinter sich bringen", "Ausdruck", "to get something over with", "einen harten Arbeitstag hinter sich gebracht haben", "Endlich habe ich die Prüfung hinter mich gebracht.", level="expression", group="Arbeit")
V("ausklingen lassen", "Ausdruck", "to end (an evening) in a relaxed way", "lassen den Abend zu Hause gemeinsam ausklingen", "Wir lassen den Tag mit einem Glas Wein ausklingen.", level="expression", group="Freizeit")
V("vorlesen", "Verb, trennbar", "to read aloud", "was vorlesen, Kinder ins Bett", "Ich lese meiner Tochter jeden Abend vor.", group="Familie", forms="liest vor – hat vorgelesen")
V("mit etwas durch sein", "Ausdruck (ugs.)", "to be finished with something", "wenn ich mit meiner restlichen Arbeit durch bin", "Bist du mit dem Buch schon durch?", level="expression", group="Arbeit")
V("vorbeikommen", "Verb, trennbar", "to drop by", "meine Mama kommt noch vorbei", "Komm doch heute Abend vorbei!", group="Familie", forms="kommt vorbei – ist vorbeigekommen")
V("zu dritt", "Ausdruck", "the three of us, as a group of three", "wir machen dann zu dritt Abendessen", "Wir fahren zu dritt in den Urlaub.", level="expression", group="Familie", note="zu zweit, zu viert …")
V("aufräumen", "Verb, trennbar", "to tidy up", "ein bisschen was koche, aufräume, lese", "Ich muss noch mein Zimmer aufräumen.", group="Haushalt", forms="räumt auf – hat aufgeräumt")
V("sich etwas gönnen", "Verb, refl.", "to treat oneself to something", "gönne ich mir normalerweise erst ein bisschen Ruhe", "Heute gönne ich mir ein Stück Kuchen.", group="Freizeit", forms="gönnt sich – hat sich gegönnt")
V("früh raus müssen", "Ausdruck (ugs.)", "to have to get up early", "weil ich am nächsten Tag wieder früh raus muss", "Ich gehe schlafen, ich muss morgen früh raus.", level="expression", group="Zeit")
V("Volkshochschule", "Nomen", "adult education centre", "ich gehe auch zur Volkshochschule", "An der Volkshochschule gibt es Deutschkurse.", article="die", plural="die Volkshochschulen", group="Freizeit", note="Abbreviation: VHS")
V("Gebärdensprache", "Nomen", "sign language", "und lerne da Gebärdensprache", "Sie unterrichtet Deutsche Gebärdensprache.", article="die", plural="die Gebärdensprachen", level="extra", group="Sprache")
V("eingeschränkt", "Adj./Partizip", "restricted, limited", "Das ist ja jetzt in der aktuellen Zeit eingeschränkt.", "Wegen der Baustelle ist der Verkehr eingeschränkt.", group="Alltag", note="einschränken; die Einschränkung")
V("Revue passieren lassen", "Ausdruck", "to look back on, to go over in one's mind", "den Arbeitstag im Kopf noch mal Revue passieren zu lassen", "Am Jahresende lasse ich das Jahr Revue passieren.", level="expression", group="Redewendungen")
V("auf die Nerven gehen", "Redewendung", "to get on someone's nerves", "der einem wirklich auf die Nerven geht", "Sein Handy geht mir auf die Nerven.", level="expression", group="Redewendungen", note="Vulgar variant in the video: auf den Sack gehen – do not use in polite situations!")
V("zur Ruhe kommen", "Ausdruck", "to calm down, to find peace", "einfach zur Ruhe kommen", "Im Urlaub komme ich endlich zur Ruhe.", level="expression", group="Freizeit")
V("es sich gemütlich machen", "Ausdruck", "to make oneself comfortable", "in der Wohnung es sich gemütlich machen", "Mach es dir gemütlich!", level="expression", group="Freizeit")
V("runterkommen", "Verb, trennbar (ugs.)", "to unwind, to calm down", "und ich komme runter vom Tag", "Nach der Arbeit brauche ich eine Stunde, um runterzukommen.", group="Freizeit", forms="kommt runter – ist runtergekommen")
V("in Präsenz", "Ausdruck", "in person", "alles noch in Präsenz zu machen", "Der Kurs findet wieder in Präsenz statt.", level="expression", group="Kommunikation", note="Gegenteil: online, digital")
V("nicht mein Ding", "Ausdruck (ugs.)", "not my thing", "Das ist einfach nicht mein Ding.", "Tanzen ist nicht mein Ding.", level="expression", group="Meinung")
V("abhängen", "Verb, trennbar (ugs.)", "to hang out", "um auch mit Freunden abzuhängen", "Am Wochenende hängen wir im Park ab.", group="Freizeit", forms="hängt ab – hat abgehangen", note="abhängen von = to depend on")
c.grammar_lib("futur1", ["dann werde ich hoffentlich heute Abend noch ein Buch anfangen", "Ich werde heute Nacht durch Berlin spazieren mit einer Freundin", "Ich werde was kochen"],
 new=["Heute Abend werde ich früh schlafen gehen.", "Wir werden am Wochenende Freunde treffen.", "Ich werde mir ein Bad gönnen."],
 note="In the video, Futur I is used for concrete plans for this evening. In everyday speech, the Präsens + time word is just as common: Heute Abend koche ich was Indisches.", title_en="Review: Futur I for plans – Ich werde heute Abend …")
c.grammar_new("verben_praep_freuen", "sich freuen auf / über; worauf? – darauf", "Verbs with prepositions: sich freuen auf (future) vs. sich freuen über (now/past)",
 "sich freuen auf + Akk. = to look forward to (something in the future). sich freuen über + Akk. = to be happy about (something that is here or has happened). Question word: worauf? / worüber? (things), auf wen? / über wen? (people). If a clause or infinitive follows, use darauf / darüber as a placeholder: Ich freue mich darauf, mit Freunden Zeit zu verbringen.",
 {"head": ["Verb", "Bedeutung", "Frage", "Platzhalter"], "rows": [["sich freuen auf + Akk.", "Zukunft: look forward to", "Worauf?", "darauf, … zu / dass …"], ["sich freuen über + Akk.", "Gegenwart/Vergangenheit: be glad about", "Worüber?", "darüber, dass …"], ["sich konzentrieren auf", "concentrate on", "Worauf?", "darauf"], ["zu tun haben mit", "be busy with", "Womit?", "damit"]]},
 ["Ich freue mich am meisten darauf, mit Freunden Zeit zu verbringen.", "Am meisten freue ich mich darauf, etwas zu lesen", "Gibt es etwas, worauf Sie sich am meisten freuen?"],
 ["Ich freue mich auf den Urlaub.", "Sie freut sich über das Geschenk.", "Wir freuen uns darauf, dass du kommst."],
 "auf = future, über = present/past: Ich freue mich auf deinen Besuch (it will happen) – Ich freue mich über deinen Besuch (you are here now). And: worauf (not *auf was* in written German).",
 [{"q": "Ich freue mich ___ das Wochenende. (Zukunft)", "a": "auf"}, {"q": "Sie freut sich ___ die Blumen. (hat sie bekommen)", "a": "über"}, {"q": "___ freust du dich am meisten?", "a": "Worauf"}])
c.grammar_new("indem_statt", "indem, statt … zu, um … zu", "Clauses of manner and purpose: indem (by doing), statt … zu (instead of), um … zu (in order to)",
 "indem answers the question 'How? / By what means?' and is a subordinating conjunction (verb at the end): Ich gestalte meinen Feierabend, indem ich koche. statt … zu + infinitive = instead of doing: statt sich zu treffen. um … zu + infinitive = in order to: um früh aufstehen zu können. With all three, the infinitive with zu goes to the end; with separable verbs, zu goes in the middle (aufzustehen).",
 {"head": ["Konnektor", "Bedeutung", "Beispiel"], "rows": [["indem + Verb am Ende", "by (doing)", "…, indem ich einkaufen gehe."], ["statt … zu + Inf.", "instead of (doing)", "statt sich zu treffen"], ["um … zu + Inf.", "in order to", "um mit Freunden abzuhängen"]]},
 ["Meinen Feierabend gestalte ich, indem ich einkaufen gehe", "Also statt sich zu treffen, einen Videoanruf zu machen.", "um auch mit Freunden abzuhängen"],
 ["Ich entspanne mich, indem ich Musik höre.", "Statt fernzusehen, lese ich ein Buch.", "Ich gehe früh ins Bett, um fit zu sein."],
 "indem is NOT the same as 'in dem' (= in which): Ich lerne, indem ich lese (by reading) vs. das Haus, in dem ich wohne. Separable verbs: um früh aufzustehen, statt fernzusehen.",
 [{"q": "Ich lerne Deutsch, ___ ich Videos schaue.", "a": "indem"}, {"q": "___ zu kochen, bestellen wir Pizza.", "a": "Statt"}, {"q": "Ich jogge, ___ fit zu bleiben.", "a": "um"}])
t = c.t
c.write(
 title_de="Schönen Feierabend!", title_en="How Germans spend their evenings",
 hook="What do Germans do when the working day is over? Janusch explains where the word 'Feierabend' comes from, and people in Berlin – during the Corona period – talk about dogs, cooking, Netflix, sign language classes, Zoom calls and simply being left in peace.",
 study_time_min=180,
 outcomes=[{"de": "Ich kann beschreiben, wie ich meinen Feierabend verbringe.", "en": "I can describe how I spend my evenings."},
  {"de": "Ich kann über Pläne für heute Abend sprechen.", "en": "I can talk about plans for tonight."},
  {"de": "Ich kann sagen, worauf ich mich freue.", "en": "I can say what I am looking forward to."},
  {"de": "Ich kann mit indem, statt … zu und um … zu Wege und Ziele ausdrücken.", "en": "I can express means and purpose with indem, statt … zu, um … zu."},
  {"de": "Ich kann online- und Präsenz-Treffen vergleichen.", "en": "I can compare online and in-person meetings."}],
 toc={"kommunikation": ["den Feierabend beschreiben", "Pläne nennen", "Vorlieben ausdrücken"], "wortschatz": ["Freizeit und Entspannung", "Familie und Haushalt", "Online-Kommunikation"], "grammatik": ["Futur I für Pläne", "sich freuen auf / über – darauf", "indem, statt … zu, um … zu"], "aussprache": ["Satzmelodie bei Aufzählungen"], "landeskunde": "Der Feierabend und die Volkshochschule", "film": "How Do You Spend Your Evenings?"},
 meet_episode={"intro": "The episode starts with the word 'Feierabend': Janusch explains that it has the same origin as 'feiern', but today means any free evening after work. Then people in Berlin – during the Corona period, when bars and restaurants were closed – describe a typical evening, what they look forward to most, and how they meet friends online.",
  "speakers": ["Janusch"], "format": "Short explanation of a word, then street interviews; older episode with some unclear audio.",
  "before_watch": ["What do you usually do after work or school?", "What do you look forward to most in the evening?", "Do you prefer meeting friends online or in person?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What does 'Feierabend' mean today?", "options": ["Free time after work", "A party every evening", "The evening before a holiday"], "answer": 0},
   {"q": "What was the situation when the video was filmed?", "options": ["The Corona crisis – bars and restaurants were closed", "Christmas time", "A train strike"], "answer": 0},
   {"q": "Which online tools do people mention?", "options": ["Skype, Zoom and WhatsApp", "Only e-mail", "TikTok"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "What does Person 1 do first after work?", "options": ["Walks the dog", "Cooks dinner", "Goes to the gym"], "answer": 0, "t": t("mit dem Hund spazieren")},
   {"q": "What will Person 9 cook?", "options": ["Something Indian: lentil dal with naan", "Pizza", "Pasta"], "answer": 0, "t": t("Linsen-Dal")},
   {"q": "What does Person 16 learn at the Volkshochschule?", "options": ["Sign language", "Spanish", "Cooking"], "answer": 0, "t": t("Gebärdensprache")},
   {"q": "What does Person 27 do every evening before sleeping?", "options": ["Online yoga", "Video games", "Reading the news"], "answer": 0, "t": t("Online-Yoga")},
   {"q": "Why does Person 28 play more video games than before?", "options": ["Because it is the option at home that is always there", "Because a friend gave him a console", "Because he works in the games industry"], "answer": 0, "t": t("Videospiele")}]}},
 vocab_map={"title": "Der Feierabend", "groups": [
   {"label": "Entspannen", "items": ["sich entspannen", "sich etwas gönnen", "zur Ruhe kommen", "runterkommen", "es sich gemütlich machen", "den Abend ausklingen lassen"]},
   {"label": "Aktivitäten", "items": ["vorlesen", "aufräumen", "vorbeikommen", "abhängen", "die Volkshochschule", "die Gebärdensprache"]},
   {"label": "Zeit und Arbeit", "items": ["der Feierabend", "verbringen", "gestalten", "etwas hinter sich bringen", "mit etwas durch sein", "früh raus müssen", "sich dem Ende neigen"]},
   {"label": "Meinung und Gefühle", "items": ["die Vorstellung", "das Vorurteil", "auf die Nerven gehen", "nicht mein Ding", "in Präsenz", "eingeschränkt", "Revue passieren lassen"]}]},
 pronunciation={"focus": "Satzmelodie bei Aufzählungen", "explanation": "When Germans list several activities, the voice goes slightly up at each item to show that more is coming, and only goes down at the last one: einkaufen ↗, kochen ↗, aufräumen ↗, lesen ↘. Short pauses separate the items.",
  "items": [{"de": "Ich koche ↗, räume auf ↗ und lese ↘.", "note": "falling only at the end"}, {"de": "bisschen lesen ↗, bisschen Computer ↗, Kinder ins Bett ↘", "note": "from the video"}, {"de": "Skype ↗, Zoom ↗ oder WhatsApp ↘", "note": "list with oder"}],
  "task": "Beschreiben Sie Ihren Abend mit vier Aktivitäten. Achten Sie auf die Melodie. / Describe your evening with four activities."},
 real_life=[{"title": "Nach der Arbeit", "context": "Zwei Kolleginnen verabschieden sich. / Two colleagues say goodbye.", "lines": [
   {"speaker": "Jana", "text": "So, ich mache jetzt Feierabend. Was hast du heute Abend noch vor?"}, {"speaker": "Mira", "text": "Ich werde mit meinem Hund spazieren gehen und dann einfach zur Ruhe kommen."},
   {"speaker": "Jana", "text": "Klingt gut. Ich freue mich schon auf mein Sofa und eine Serie."}, {"speaker": "Mira", "text": "Na dann: schönen Feierabend!"}, {"speaker": "Jana", "text": "Danke, dir auch!"}]},
  {"title": "Video oder Café?", "context": "Zwei Freunde planen ein Treffen. / Two friends plan to meet.", "lines": [
   {"speaker": "Ben", "text": "Wollen wir heute Abend zoomen?"}, {"speaker": "Sara", "text": "Ehrlich gesagt ist Zoom nicht mein Ding. Statt zu zoomen, könnten wir doch spazieren gehen."},
   {"speaker": "Ben", "text": "Gute Idee. Um sieben im Park?"}, {"speaker": "Sara", "text": "Perfekt. Ich freue mich darauf!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Feierabend-Wörter", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["sich entspannen", "to relax"], ["vorlesen", "to read aloud"], ["aufräumen", "to tidy up"], ["sich etwas gönnen", "to treat oneself"], ["abhängen", "to hang out"], ["vorbeikommen", "to drop by"], ["runterkommen", "to unwind"], ["verbringen", "to spend (time)"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Wie verbringen sie den Abend?", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Was bedeutete „Feierabend“ im Mittelalter?", "options": ["den Abend vor einem Fest", "jeden freien Abend", "eine Party nach der Arbeit"], "answer": 0, "explain": "„… den Abend vor einem Fest.“", "t": t("den Abend vor einem Fest")},
   {"q": "Was macht Person 2 am liebsten?", "options": ["mit dem Freund kochen", "allein lesen", "Sport machen"], "answer": 0, "explain": "„Am liebsten mit meinem Freund. Wir kochen …“", "t": t("Am liebsten mit meinem Freund")},
   {"q": "Warum geht Person 14 nicht so spät ins Bett?", "options": ["Er muss am nächsten Tag früh raus.", "Er ist krank.", "Seine Katze weckt ihn."], "answer": 0, "explain": "„… weil ich am nächsten Tag wieder früh raus muss.“", "t": t("früh raus muss")},
   {"q": "Worauf freut sich Person 20 am meisten?", "options": ["dass niemand ihn nervt", "auf eine Party", "auf das Abendessen"], "answer": 0, "explain": "„… niemanden hat, der einem wirklich auf die Nerven geht.“", "t": t("auf die Nerven geht")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 4 arbeitet in der Coronakrise zu Hause.", "answer": True, "explain": "„Ich bin Heimarbeiter in der Coronakrise.“", "t": t("Heimarbeiter")},
   {"q": "Person 12 hat zwei Kinder.", "answer": False, "explain": "Sie hat drei Kinder.", "t": t("drei Kindern")},
   {"q": "Person 25 lebt in New York.", "answer": True, "explain": "„Ich lebe eigentlich in den USA, in New York City.“", "t": t("New York City")},
   {"q": "Person 29 findet Videoanrufe schlecht.", "answer": False, "explain": "„Ich hätte niemals gedacht, dass es auch so gut ist …“", "t": t("Ich hätte niemals gedacht")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Futur I", "instruction_de": "Ergänzen Sie die Form von werden.", "instruction_en": "Fill in werden.", "items": [
   {"q": "Heute Abend ___ ich ein Buch anfangen.", "answers": ["werde"], "explain": "ich werde."},
   {"q": "___ du am Wochenende Freunde treffen?", "answers": ["Wirst"], "explain": "du wirst."},
   {"q": "Wir ___ zu dritt Abendessen machen.", "answers": ["werden"], "explain": "wir werden."},
   {"q": "Sie ___ heute Nacht durch Berlin spazieren. (sie = Singular)", "answers": ["wird"], "explain": "sie wird."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "auf oder über? darauf oder darüber?", "instruction_de": "Ergänzen Sie auf, über, darauf, darüber oder worauf.", "instruction_en": "Fill in.", "items": [
   {"q": "Ich freue mich ___ den Feierabend. (gleich)", "answers": ["auf"], "explain": "Zukunft → auf."},
   {"q": "Sie hat sich sehr ___ das Geschenk gefreut.", "answers": ["über"], "explain": "Vergangenheit → über."},
   {"q": "Ich freue mich ___, mit Freunden Zeit zu verbringen.", "answers": ["darauf"], "explain": "Platzhalter + Infinitiv."},
   {"q": "___ freust du dich am meisten?", "answers": ["Worauf"], "explain": "Frage nach einer Sache."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "indem, statt, um", "instruction_de": "Ergänzen Sie indem, statt oder um.", "instruction_en": "Fill in indem, statt or um.", "items": [
   {"q": "Ich entspanne mich, ___ ich mit dem Hund spazieren gehe.", "answers": ["indem"], "explain": "Wie? → indem."},
   {"q": "___ sich zu treffen, machen wir einen Videoanruf.", "answers": ["Statt"], "explain": "Alternative → statt … zu."},
   {"q": "Ich gehe früh ins Bett, ___ morgen fit zu sein.", "answers": ["um"], "explain": "Ziel → um … zu."},
   {"q": "Er lernt Gebärdensprache, ___ er einen Kurs an der VHS macht.", "answers": ["indem"], "explain": "Wie? → indem."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["indem", "Ich entspanne mich,", "lese.", "ich"], "answer": "Ich entspanne mich, indem ich lese.", "alt": []},
   {"words": ["darauf,", "Ich freue mich", "Freunde", "zu treffen."], "answer": "Ich freue mich darauf, Freunde zu treffen.", "alt": []},
   {"words": ["gemütlich.", "Heute Abend", "ich", "es mir", "mache"], "answer": "Heute Abend mache ich es mir gemütlich.", "alt": ["Ich mache es mir heute Abend gemütlich."]},
   {"words": ["fernzusehen,", "Statt", "ich", "lese", "ein Buch."], "answer": "Statt fernzusehen, lese ich ein Buch.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Ausdrücke", "instruction_de": "Was bedeutet der Ausdruck?", "instruction_en": "What does it mean?", "items": [
   {"q": "„den Arbeitstag Revue passieren lassen“", "options": ["über den Tag nachdenken", "eine Show ansehen", "den Tag vergessen"], "answer": 0, "explain": "= sich an alles erinnern, was passiert ist.", "t": t("Revue passieren")},
   {"q": "„Das ist einfach nicht mein Ding.“", "options": ["Das mag ich nicht.", "Das gehört mir nicht.", "Das ist kaputt."], "answer": 0, "explain": "= Das passt nicht zu mir.", "t": t("nicht mein Ding")},
   {"q": "„Wenn ich mit meiner Arbeit durch bin …“", "options": ["… fertig bin", "… keine Lust habe", "… müde bin"], "answer": 0, "explain": "durch sein = fertig sein (ugs.).", "t": t("durch bin")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Mein perfekter Feierabend", "instruction_de": "Schreiben Sie 80–100 Wörter: Wie sieht Ihr perfekter Feierabend aus? Worauf freuen Sie sich? Benutzen Sie indem oder um … zu und „sich freuen auf“.", "instruction_en": "Write 80–100 words about your perfect evening.",
   "items": [{"q": "Was machen Sie? Mit wem? Worauf freuen Sie sich?"}],
   "model": "Mein perfekter Feierabend beginnt, wenn ich um sechs Uhr nach Hause komme. Zuerst gönne ich mir eine Tasse Tee und ein bisschen Ruhe. Dann gehe ich eine Runde spazieren, um runterzukommen. Am liebsten koche ich danach mit meinem Partner etwas Leckeres, zum Beispiel ein Curry. Statt fernzusehen, spielen wir manchmal ein Brettspiel oder rufen meine Eltern per Video an. Ich entspanne mich am besten, indem ich vor dem Schlafen ein paar Seiten lese. Am meisten freue ich mich aber auf Freitag, denn dann treffe ich meine Freunde in unserer Lieblingskneipe."}],
 speaking_mission={"goal": "Interviewen Sie eine Person über ihren Feierabend. / Interview someone about their evenings.",
  "prep": ["Bereiten Sie vier Fragen vor.", "Fragen Sie: Was? Mit wem? Worauf freust du dich? Online oder in Präsenz?", "Erzählen Sie dann von sich."],
  "starters": ["Wie verbringst du deinen Feierabend?", "Worauf freust du dich am meisten?", "Was machst du, um runterzukommen?", "Triffst du Freunde lieber online oder in Präsenz?", "Schönen Feierabend!"],
  "checklist": ["I used sich freuen auf / darauf.", "I used indem or um … zu.", "I used one Futur I sentence.", "I asked a follow-up question."], "duration": "2–3 Minuten"},
 review={"quiz": [{"q": "Was ist der Feierabend?", "a": "die freie Zeit nach der Arbeit"}, {"q": "sich freuen ___ (Zukunft)", "a": "auf"}, {"q": "Ich entspanne mich, ___ ich lese. (wie?)", "a": "indem"},
   {"q": "Was ist die VHS?", "a": "die Volkshochschule"}, {"q": "„runterkommen“ bedeutet …", "a": "sich entspannen, ruhig werden"}, {"q": "Gegenteil von „online“?", "a": "in Präsenz"}, {"q": "Futur I: Ich ___ heute kochen.", "a": "werde"}],
  "can_do": ["I can describe my evenings and my plans.", "I can say what I look forward to.", "I can use indem, statt … zu and um … zu.", "I can compare online and in-person meetings."]},
 sprachmemo={"prompts": ["Wie sieht Ihr typischer Feierabend aus?", "Worauf freuen Sie sich nach der Arbeit am meisten?", "Wie entspannen Sie sich am besten?", "Treffen Sie Freunde lieber online oder in Präsenz? Warum?"]},
 culture_note={"title": "Feierabend und Volkshochschule", "text": "'Feierabend' is a word Germans love: it marks the clear border between work and private life. Colleagues say 'Schönen Feierabend!' when they leave, and many people do not answer work e-mails in the evening. The word comes from Middle High German 'vīrabent', the evening before a church holiday (Feiertag). Many adults use their evenings for courses at the Volkshochschule (VHS): around 900 adult education centres all over Germany offer cheap classes in languages – including German and sign language – cooking, sport, art and computers. The video was filmed during the Corona pandemic, when restaurants and bars were closed for months and video calls became part of everyday life."})
