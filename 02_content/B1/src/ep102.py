"""ep102 – Losing your wallet in Germany | Easy German 249"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(102, "StEVGj7WthM", "Losing your wallet in Germany | Easy German 249", 518, ads=[(478, 507, "Patreon exercises and subscribe plug")])
H, M, P = "Cari", "Maria", lambda n: f"Person {n}"
c.U = [
 (H, "Hallo, liebe Leute! Wir sind zurück in Berlin, und bei uns ist wieder Maria. Hallo, Maria!"), (M, "Hallo!"),
 (H, "Maria, was fragst du heute die Menschen auf der Straße in Berlin?"), (M, "Was würdest du tun, wenn du dein Portemonnaie verlieren würdest?", unc("ASR: 'was hast du heute die'")),
 (H, "Sehr gute Frage. Das ist mir auch schon mal passiert. Da warte ich auf ein paar Tipps. Hier ist ein Mikrofon."), (M, "Danke schön. Und los geht's!"),
 (M, "Was würden Sie tun, wenn Sie Ihr Portemonnaie verlieren würden?"), (P(1), "Wo würde ich suchen? Ich würde nachdenken, wo ich zuletzt war, und gewisse Verstecke absuchen. Und sonst: Pech.", unc("Partly unclear")),
 (P(2), "Ich würde erst mal suchen und irgendwann zur Polizei gehen und die Karten sperren.", unc("Partly unclear")),
 (P(3), "Einfach weitergehen? Weiß ich nicht, kann ich gar nicht sagen. Es ist mir noch nie passiert, tatsächlich nicht. Also maximal zu Hause vergessen oder so."),
 (M, "Wenn Sie es nicht wiederfinden würden, was würden Sie dann machen? Würden Sie noch andere Maßnahmen ergreifen?"), (P(3), "Wenn Scheckkarten drin sind, würde ich die sperren lassen. Aber das ist mir bisher noch nicht passiert. In dem Bereich habe ich keine Erfahrung."),
 (M, "Ist Ihnen das schon mal passiert?"), (P(4), "Ja, aber ich glaube, das habe ich immer wieder gefunden. Ich glaube, es war nie ganz weg."),
 (P(4), "Einmal, da war ich 16, da bin ich in Spanien gewesen und habe meine Brieftasche liegen lassen, mit meinem gesamten Geld. Ich konnte so ein paar Brocken Spanisch und habe am nächsten Bahnhof mit dem Bahnwärter gesprochen, und die haben sie mir wieder zurückgeschickt.", unc("Reconstructed from partly garbled captions")),
 (P(5), "Ich hatte es auch schon mal verloren, aber irgendwann wieder gekriegt. Ich würde alle Stationen abklappern, an denen ich bisher an dem Tag war.", unc("Partly unclear")),
 (P(6), "Ich hatte es schon mal verloren. Dann habe ich gebetet, dass ich es wieder bekomme."), (M, "In Deutschland?"), (P(6), "Ja, das war hier in Deutschland."),
 (M, "Was haben Sie da gemacht?"), (P(6), "Genau, ich habe meine Mama angerufen, wir haben gemeinsam gebetet, dass es zurückkommt, und dann habe ich es auch wieder bekommen. Also, ich bin Christ, ich glaube an Jesus, und ich glaube auch, dass er Wunder tut und sich auch um solche Kleinigkeiten kümmert. Und genau das war so meine Erfahrung."),
 (M, "Was würdest du tun, wenn du dein Portemonnaie verlieren würdest?"), (P(7), "Erst mal würde ich mir denken: Mist! Und dann würde ich denken: Wo habe ich es gelassen? Und dann wäre ich traurig, und das war's.", unc("A vulgar word has been softened to 'Mist'")),
 (P(7), "Aber meinem Freund ist das zweimal passiert. Er ist einmal nach einer Party in die U-Bahn gestiegen, und kurz bevor die Tür geschlossen wurde, hat ihm irgendein Typ, der ausgestiegen ist, einfach das Handy geklaut. Und beim zweiten Mal war es das Portemonnaie aus der Tasche, als er geschlafen hat. Da wurde er komplett ausgeraubt.", unc("Reconstructed from garbled captions")),
 (M, "Und was hat er danach gemacht? Hat er das noch gesucht?"), (P(7), "Er hat es dann gemeldet. Bei dem Handy zum Beispiel ist er hinterhergerannt, hat die Polizei informiert und Anzeige erstattet, aber es kam gar nichts. Bei dem einen Mal war das Portemonnaie doch noch da, irgendwo, aber das Geld wurde entwendet. Aber die Ausweise, Karten und so waren noch da. Das war natürlich für ihn wichtiger als die Kohle.", unc("Partly unclear")),
 (P(8), "Dann würde ich erst mal lange überlegen und auf die Suche gehen. Ich wäre sehr nervös. Und ich habe es schon mal im Fundbüro wiederbekommen, hier in Deutschland, in Berlin. Es wurde aber gestohlen und weggeschmissen, und da habe ich es wiedergefunden.", unc("Partly unclear")),
 (M, "Und was hätten Sie getan, wenn Sie es nicht wiedergefunden hätten?"), (P(8), "Dann hätte ich mir wahrscheinlich alles neu machen lassen müssen, mit all dem, was drin ist, also die ganzen Geldkarten sperren und dies und das."),
 (P(9), "Ist mir einmal passiert, aber ich hatte Glück. Ich habe meinen Ausweis zurückgekriegt, der Rest war weg. Es war aber nicht so viel. Das kam eher zufällig: Es war in meinen Briefkasten geworfen worden.", unc("Partly unclear")),
 (P(9), "Aber ich habe selber auch schon mal ein Portemonnaie gefunden und es zur Polizei gebracht. Da war derjenige auch ganz zufrieden, denke ich."),
 (P(10), "Ich würde die Kreditkarte sperren lassen und meine Mutter anrufen.", unc("Partly unclear")),
 (P(11), "Mir ist das noch nicht passiert, zum Glück. Aber ich würde die Kreditkarte sperren und erst mal alles neu machen lassen."),
 (P(12), "Ich würde als Erstes überlegen, was ich da drin habe, und die Karten sperren. Und dann würde ich irgendwann zur Polizei gehen und hoffen, dass irgendjemand es abgegeben hat. Aber das kommt ja meistens nicht vor."),
 (M, "Ist dir das denn schon mal passiert?"), (P(12), "Nein, aber meiner Freundin gerade."), (M, "Was ist da passiert?"),
 (P(12), "Sie ist zum See gefahren, hat ihr Auto geparkt und wollte schwimmen gehen. Sie hat ihre Sachen ins Auto eingeschlossen, ist schwimmen gegangen und wiedergekommen, und das Auto war offen, ihr Rucksack war weg und die ganzen Sachen, die sie eingeschlossen hatte.", unc("Partly unclear")),
 (M, "Und hat sie es wiederbekommen?"), (P(12), "Nein. Also, die Polizei wollte dann noch alles Mögliche von ihr wissen, aber das kommt dreimal am Tag vor, hat man gesagt."),
 (P(13), "Ich habe meins schon mal verloren, und da war eine Nummer von einer Freundin drin. Da hat jemand angerufen, und dann hat sie mich angerufen, und dann haben wir uns getroffen.", unc("Partly unclear")),
 (P(14), "Zwei Wochen später hat man meinen Vater angerufen, dass es abgegeben wurde, in Lichtenberg, in der Polizeistation.", unc("Partly unclear")),
 (H, "Und Maria, wurde dir schon mal was geklaut?"), (M, "Nur mein Fahrrad wurde mir geklaut, und zwar schon viermal, in Münster auch. Aber mir ist gerade aufgefallen, seit wir in Berlin sind, habe ich ganz oft mit Diebstählen zu tun. Vielleicht liegt das an dieser Stadt, ich weiß nicht.", unc("Partly unclear")),
 (H, "Ich habe schon dreimal meine Sparkassenkarte verloren. Einmal wurde mir ein Rucksack geklaut, einmal mein Schlüssel."), (M, "Das ist ja ganz schön viel. Du Arme!"),
 (H, "Aber das Beste war: Einmal habe ich meine Sparkassenkarte in einem BVG-Automaten stecken lassen, und das ist sogar zweimal passiert. Und dann wurde ich angerufen, weil jemand meinen Namen gegoogelt, meine Telefonnummer herausgefunden und gesagt hat: „Hey, ich habe deine Karte gefunden, ich will sie dir wiederbringen.“"),
 (M, "Das ist super nett. Dass das in Berlin passiert, hätte ich nicht gedacht."), (H, "Einmal waren wir sogar noch an der gleichen Haltestelle, und der Typ hat gesagt: „Ja, ich bin noch hier.“ Und dann haben wir uns getroffen.", unc("Partly unclear")),
 (H, "Ja, das war es dann für diese Woche."),
 (M, "Danke, Cari."), (H, "Danke auch, Maria. Wir freuen uns, dich bald wiederzusehen. Wir gehen jetzt nach Hause Fußball gucken. Die WM hat angefangen. Tschüss!"),
]
for a in [(0, "(whole video)", "(edited)", "Street interviews; the auto-captions are often garbled. Unclear passages are reconstructed only where the meaning is clear and marked; the rest is omitted.", "medium"),
          (0, "bei jungs ist wieder maria", "bei uns ist wieder Maria", "ASR", "high"), (7, "was hast du heute die", "was fragst du heute die", "ASR", "high"),
          (86, "wo haben sie das darlehen", "(omitted)", "Unclear", "low"), (108, "gab es wieder geküsst", "(omitted)", "Unclear", "low"),
          (154, "scheiße", "Mist", "Vulgar word softened (content policy)", "high"),
          (179, "in bad laer hat sich irgendwie zurecht gemacht … wurde geglaubt", "als er geschlafen hat", "Garbled; meaning from 'hat da geschlafen und wohl auch ausgeraubt'", "low"),
          (188, "woanders war das mal von letzten haben die partner", "(omitted)", "Unclear", "low"), (227, "schwer körperlich", "(omitted)", "Unclear", "low"),
          (277, "da war das geld weg kam schon vor aber ich weiß gar nicht was ich da gemacht habe", "(omitted)", "Unclear speaker change", "low"),
          (364, "es wird einfach mal versuchen finden muss es also", "(omitted)", "Unclear", "low"), (388, "da muss man dann einfach alles mal waren aber es relativ entspannt", "(omitted)", "Unclear", "low"),
          (394, "also wenn man nicht so hast du schon mal monika", "(omitted)", "Unclear; possible name", "low"), (410, "übers herz … kandidiert mirjam", "(omitted)", "Unclear", "low"),
          (467, "wir haben uns dann so unverständlich zu", "(omitted)", "Unclear", "low"), (475, "das ist ein feuer noch nicht passiert", "(omitted)", "Unclear", "low")]:
    c.log(*a)
V = c.vocab
V("Portemonnaie", "Nomen", "wallet, purse", "Was würdest du tun, wenn du dein Portemonnaie verlieren würdest?", "Mein Portemonnaie ist in der Jackentasche.", article="das", plural="die Portemonnaies", group="Gegenstände", note="also: der Geldbeutel, die Geldbörse")
V("Brieftasche", "Nomen", "wallet (for notes and cards)", "habe meine Brieftasche liegen lassen", "Er steckt die Brieftasche ein.", article="die", plural="die Brieftaschen", group="Gegenstände")
V("liegen lassen", "Verb", "to leave behind (forget)", "habe meine Brieftasche liegen lassen", "Ich habe meinen Schirm im Zug liegen lassen.", group="Verlieren", forms="lässt liegen – hat liegen lassen")
V("zuletzt", "Adv.", "last (time)", "wo ich zuletzt war", "Wann hast du ihn zuletzt gesehen?", group="Zeit")
V("absuchen", "Verb, trennbar", "to search (a place)", "gewisse Verstecke absuchen", "Die Polizei sucht den Park ab.", group="Suchen", forms="sucht ab – hat abgesucht")
V("die Karte sperren (lassen)", "Ausdruck", "to (have) block(ed) a card", "Wenn Scheckkarten drin sind, würde ich die sperren lassen.", "Ruf sofort an und lass die Karte sperren!", level="expression", group="Bank")
V("Maßnahmen ergreifen", "Ausdruck", "to take measures", "Würden Sie noch andere Maßnahmen ergreifen?", "Die Stadt ergreift Maßnahmen gegen Diebstahl.", level="expression", group="Handeln")
V("ein paar Brocken", "Ausdruck", "a few words (of a language)", "Ich konnte so ein paar Brocken Spanisch", "Ich spreche ein paar Brocken Italienisch.", level="expression", group="Sprache")
V("wiederkriegen", "Verb, trennbar, ugs.", "to get back", "aber irgendwann wieder gekriegt", "Hast du dein Geld wiedergekriegt?", group="Verlieren", forms="kriegt wieder – hat wiedergekriegt", note="= wiederbekommen")
V("abklappern", "Verb, trennbar, ugs.", "to go round (all places)", "Ich würde alle Stationen abklappern", "Wir haben alle Läden abgeklappert.", level="extra", group="Suchen", forms="klappert ab – hat abgeklappert")
V("beten", "Verb", "to pray", "Dann habe ich gebetet, dass ich es wieder bekomme.", "Viele Menschen beten vor dem Essen.", group="Religion", forms="betet – hat gebetet")
V("sich kümmern um", "Verb + Akk.", "to take care of", "und sich auch um solche Kleinigkeiten kümmert", "Ich kümmere mich um die Kinder.", group="Handeln", forms="kümmert sich – hat sich gekümmert")
V("klauen", "Verb, ugs.", "to steal, to nick", "hat ihm irgendein Typ, der ausgestiegen ist, einfach das Handy geklaut", "Mir wurde das Fahrrad geklaut.", group="Kriminalität", forms="klaut – hat geklaut", note="neutral: stehlen")
V("ausrauben", "Verb, trennbar", "to rob", "Da wurde er komplett ausgeraubt.", "Die Bank wurde ausgeraubt.", group="Kriminalität", forms="raubt aus – hat ausgeraubt")
V("melden", "Verb", "to report", "Er hat es dann gemeldet.", "Melden Sie den Diebstahl bei der Polizei.", group="Polizei", forms="meldet – hat gemeldet")
V("Anzeige erstatten", "Ausdruck", "to file a police report", "hat die Polizei informiert und Anzeige erstattet", "Ich möchte Anzeige erstatten.", level="expression", group="Polizei")
V("entwenden", "Verb", "to steal (formal)", "aber das Geld wurde entwendet", "Aus dem Auto wurde eine Tasche entwendet.", level="extra", group="Kriminalität", forms="entwendet – hat entwendet")
V("Ausweis", "Nomen", "ID card", "Aber die Ausweise, Karten und so waren noch da.", "Haben Sie Ihren Ausweis dabei?", article="der", plural="die Ausweise", group="Dokumente")
V("Kohle", "Nomen, ugs.", "money, cash (lit. coal)", "Das war natürlich für ihn wichtiger als die Kohle.", "Ich habe keine Kohle mehr.", article="die", plural="(kein Plural)", group="Geld")
V("Fundbüro", "Nomen", "lost-property office", "ich habe es schon mal im Fundbüro wiederbekommen", "Frag doch mal im Fundbüro nach!", article="das", plural="die Fundbüros", group="Polizei")
V("stehlen", "Verb", "to steal", "Es wurde aber gestohlen und weggeschmissen", "Wer hat mein Rad gestohlen?", group="Kriminalität", forms="stiehlt – stahl – hat gestohlen")
V("wegschmeißen", "Verb, trennbar, ugs.", "to throw away", "Es wurde aber gestohlen und weggeschmissen", "Schmeiß das nicht weg!", group="Alltag", forms="schmeißt weg – hat weggeschmissen")
V("abgeben", "Verb, trennbar", "to hand in", "und hoffen, dass irgendjemand es abgegeben hat", "Ich habe die Tasche bei der Polizei abgegeben.", group="Polizei", forms="gibt ab – hat abgegeben")
V("einschließen", "Verb, trennbar", "to lock in", "Sie hat ihre Sachen ins Auto eingeschlossen", "Ich schließe das Geld im Schrank ein.", group="Sicherheit", forms="schließt ein – hat eingeschlossen")
V("Diebstahl", "Nomen", "theft", "habe ich ganz oft mit Diebstählen zu tun", "Der Diebstahl passierte nachts.", article="der", plural="die Diebstähle", group="Kriminalität", note="der Dieb")
V("Glück haben", "Ausdruck", "to be lucky", "aber ich hatte Glück", "Da hast du aber Glück gehabt!", level="expression", group="Gefühle")
V("zufällig", "Adj.", "by chance", "Das kam eher zufällig", "Ich habe sie zufällig getroffen.", group="Zeit")
V("stecken lassen", "Verb", "to leave (a card/key) in", "habe ich meine Sparkassenkarte in einem BVG-Automaten stecken lassen", "Ich habe den Schlüssel stecken lassen.", group="Verlieren")
c.grammar_lib("konj2", ["Was würdest du tun, wenn du dein Portemonnaie verlieren würdest?", "Ich würde erst mal suchen", "Ich wäre sehr nervös."],
 new=["Ich würde sofort die Bank anrufen.", "Wenn ich mein Handy verlieren würde, wäre ich traurig.", "Was würden Sie an meiner Stelle tun?"],
 note="Hypothetical: würde + infinitive; with sein/haben usually wäre/hätte.", title_en="Konjunktiv II: what would you do?")
c.grammar_lib("konj2_irreal_vergangenheit", ["Und was hätten Sie getan, wenn Sie es nicht wiedergefunden hätten?", "Dass das in Berlin passiert, hätte ich nicht gedacht."],
 new=["Wenn ich es nicht gefunden hätte, wäre ich zur Polizei gegangen.", "Hätte ich doch besser aufgepasst!", "Das hätte ich nie gedacht."],
 note="Past unreal: hätte/wäre + Partizip II.", title_en="Konjunktiv II in the past")
c.grammar_lib("passiv", ["aber das Geld wurde entwendet", "Es wurde aber gestohlen und weggeschmissen", "Nur mein Fahrrad wurde mir geklaut"],
 new=["Mein Portemonnaie wurde gestohlen.", "Die Karte wurde gesperrt.", "Die Tasche wurde im Fundbüro abgegeben."],
 note="Vorgangspassiv in the past: wurde + Partizip II. With a person: wurde mir geklaut (dative).", title_en="Passive (Präteritum): wurde gestohlen")
t = c.t
c.write(
 title_de="Portemonnaie verloren!", title_en="Losing your wallet",
 hook="Wallet gone – what now? Maria asks people in Berlin what they would do: retrace their steps, block their cards, go to the police or the lost-property office. And many have a story: stolen bikes, a rucksack taken at the lake – and honest strangers who brought everything back.",
 study_time_min=120,
 outcomes=[{"de": "Ich kann sagen, was ich bei einem Verlust tun würde.", "en": "I can say what I would do after losing something."},
  {"de": "Ich kann einen Diebstahl melden.", "en": "I can report a theft."},
  {"de": "Ich verwende das Passiv im Präteritum (wurde gestohlen).", "en": "I use the past passive."},
  {"de": "Ich verwende den Konjunktiv II der Vergangenheit.", "en": "I use the past subjunctive."}],
 toc={"kommunikation": ["hypothetisch sprechen", "von einem Verlust erzählen", "einen Diebstahl melden"], "wortschatz": ["Verlieren und Finden", "Kriminalität und Polizei", "Bank und Dokumente"], "grammatik": ["Konjunktiv II: würde", "hätte getan", "Passiv: wurde gestohlen"], "aussprache": ["Wortakzent: Portemonnaie"], "landeskunde": "Fundbüro und Ehrlichkeit", "film": "Losing your wallet in Germany"},
 meet_episode={"intro": "Cari and Maria are back in Berlin. Maria asks passers-by what they would do if they lost their wallet – and hears about many real losses and thefts.",
  "speakers": [{"name": "Cari", "role": "host"}, {"name": "Maria", "role": "interviewer"}, {"name": "Passers-by", "role": "interviewees"}], "format": "Street interviews.",
  "before_watch": ["Have you ever lost your wallet?", "What would you do first?", "What is in your wallet?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What is Maria's question?", "options": ["What would you do if you lost your wallet?", "How much money do you carry?", "Where do you buy wallets?"], "answer": 0},
   {"q": "What do most people say they would do?", "options": ["Block their cards", "Buy a new phone", "Nothing"], "answer": 0},
   {"q": "Where are the interviews?", "options": ["Berlin", "Munich", "Münster"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Where did the man lose his wallet at 16?", "options": ["In Spain", "In Berlin", "On a plane"], "answer": 0, "t": t("in Spanien")},
   {"q": "What was more important to the friend than the money?", "options": ["IDs and cards", "His phone", "The wallet itself"], "answer": 0, "t": t("wichtiger als die Kohle")},
   {"q": "Where did one woman get her wallet back?", "options": ["At the lost-property office", "At a bakery", "At the bank"], "answer": 0, "t": t("im Fundbüro")},
   {"q": "What was stolen at the lake?", "options": ["A rucksack", "A bike", "A car"], "answer": 0, "t": t("ihr Rucksack war weg")},
   {"q": "Where did Cari leave her bank card?", "options": ["In a ticket machine", "In a café", "On the bus"], "answer": 0, "t": t("BVG-Automaten")}]}},
 vocab_map={"title": "Verloren und gestohlen", "groups": [
   {"label": "Gegenstände und Dokumente", "items": ["das Portemonnaie", "die Brieftasche", "der Ausweis", "die Kohle"]},
   {"label": "Verlieren und Finden", "items": ["liegen lassen", "stecken lassen", "zuletzt", "absuchen", "abklappern", "wiederkriegen", "abgeben", "zufällig", "Glück haben"]},
   {"label": "Kriminalität und Polizei", "items": ["klauen", "stehlen", "entwenden", "ausrauben", "der Diebstahl", "melden", "Anzeige erstatten", "das Fundbüro"]},
   {"label": "Handeln", "items": ["die Karte sperren lassen", "Maßnahmen ergreifen", "einschließen", "sich kümmern um", "beten", "wegschmeißen", "ein paar Brocken"]}]},
 pronunciation={"focus": "Wortakzent: Portemonnaie", "explanation": "Portemonnaie comes from French. Germans say [pɔrtmɔˈneː] – stress on the last syllable, and the first e is silent: 'Port-mo-NEE'. Other French loanwords also stress the end: Büro, Café (often), Restaurant [rɛstoˈrãː].",
  "items": [{"de": "das Portemonnaie", "note": "Port-mo-NEE"}, {"de": "das Fundbüro", "note": "Fund-bü-RO"}, {"de": "der Diebstahl", "note": "DIEB-stahl"}, {"de": "Anzeige erstatten", "note": "AN-zei-ge er-STAT-ten"}],
  "task": "Sagen Sie laut: „Mein Portemonnaie wurde gestohlen. Ich möchte Anzeige erstatten.“"},
 real_life=[{"title": "Auf der Polizeiwache", "context": "Sie melden einen Diebstahl. / You report a theft.", "lines": [
   {"speaker": "Polizist", "text": "Guten Tag, was kann ich für Sie tun?"}, {"speaker": "Sie", "text": "Mein Portemonnaie wurde gestohlen. Ich möchte Anzeige erstatten."},
   {"speaker": "Polizist", "text": "Wann und wo ist das passiert?"}, {"speaker": "Sie", "text": "Heute Vormittag in der U-Bahn. Ich habe es erst zu Hause gemerkt."},
   {"speaker": "Polizist", "text": "Was war drin?"}, {"speaker": "Sie", "text": "Mein Ausweis, zwei Karten und ungefähr 50 Euro. Die Karten habe ich schon sperren lassen."}]},
  {"title": "Im Fundbüro", "context": "Sie fragen nach einer Tasche. / You ask about a bag.", "lines": [
   {"speaker": "Sie", "text": "Guten Tag, ich habe gestern im Bus meine Tasche liegen lassen. Wurde sie vielleicht abgegeben?"}, {"speaker": "Mitarbeiterin", "text": "Wie sieht sie denn aus?"},
   {"speaker": "Sie", "text": "Schwarz, aus Leder, mit einem Portemonnaie drin."}, {"speaker": "Mitarbeiterin", "text": "Moment … Ja, die ist hier. Ich brauche bitte Ihren Ausweis."},
   {"speaker": "Sie", "text": "Da habe ich aber Glück gehabt!"}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["das Fundbüro", "Ort für gefundene Sachen"], ["Anzeige erstatten", "der Polizei eine Straftat melden"], ["klauen", "stehlen (ugs.)"], ["die Kohle", "das Geld (ugs.)"], ["abklappern", "nacheinander alle Orte besuchen"], ["liegen lassen", "etwas vergessen und nicht mitnehmen"], ["die Karte sperren", "eine Karte blockieren"], ["entwenden", "stehlen (formell)"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Geschichten", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wer hat dem Mann in Spanien geholfen?", "options": ["der Bahnwärter", "die Polizei", "seine Mutter"], "answer": 0, "explain": "„… mit dem Bahnwärter gesprochen …“", "t": t("Bahnwärter")},
   {"q": "Was hat die Frau mit ihrer Mama gemacht?", "options": ["gebetet", "die Polizei angerufen", "gesucht"], "answer": 0, "explain": "„… wir haben gemeinsam gebetet …“", "t": t("gemeinsam gebetet")},
   {"q": "Wie kam der Ausweis zurück?", "options": ["Er lag im Briefkasten.", "Per Post vom Fundbüro.", "Die Polizei brachte ihn."], "answer": 0, "explain": "„… in meinen Briefkasten geworfen …“", "t": t("Briefkasten")},
   {"q": "Wie oft wurde Marias Fahrrad geklaut?", "options": ["viermal", "einmal", "dreimal"], "answer": 0, "explain": "„… schon viermal …“", "t": t("viermal")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Person 3 hat ihr Portemonnaie schon oft verloren.", "answer": False, "explain": "„Es ist mir noch nie passiert …“", "t": t("noch nie passiert")},
   {"q": "Bei dem Freund wurde das Geld entwendet, aber die Ausweise waren noch da.", "answer": True, "explain": "„… das Geld wurde entwendet …“", "t": t("Geld wurde entwendet")},
   {"q": "Die Polizei sagt, Diebstahl am See kommt selten vor.", "answer": False, "explain": "„… das kommt dreimal am Tag vor …“", "t": t("dreimal am Tag")},
   {"q": "Ein Fremder hat Caris Namen gegoogelt, um ihr die Karte zurückzugeben.", "answer": True, "explain": "„… jemand meinen Namen gegoogelt …“", "t": t("gegoogelt")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Was würden Sie tun?", "instruction_de": "Ergänzen Sie würde, wäre oder hätte.", "instruction_en": "würde, wäre or hätte.", "items": [
   {"q": "Ich ___ erst mal suchen.", "answers": ["würde"], "explain": "würde + Infinitiv."},
   {"q": "Ich ___ sehr nervös.", "answers": ["wäre"], "explain": "sein → wäre."},
   {"q": "Wenn ich kein Geld ___, würde ich meine Eltern anrufen.", "answers": ["hätte"], "explain": "haben → hätte."},
   {"q": "Was ___ du tun, wenn du dein Handy verlierst?", "answers": ["würdest"], "explain": "du würdest."}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Passiv im Präteritum", "instruction_de": "Ergänzen Sie wurde/wurden + Partizip.", "instruction_en": "Past passive.", "items": [
   {"q": "Mein Fahrrad ___ geklaut.", "answers": ["wurde"], "explain": "Singular: wurde."},
   {"q": "Die Karten ___ gesperrt.", "answers": ["wurden"], "explain": "Plural: wurden."},
   {"q": "Das Geld wurde ___. (entwenden)", "answers": ["entwendet"], "explain": "Partizip ohne ge-."},
   {"q": "Die Tasche wurde im Fundbüro ___. (abgeben)", "answers": ["abgegeben"], "explain": "trennbar: ab-ge-geben."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Konjunktiv II der Vergangenheit", "instruction_de": "Ergänzen Sie hätte oder wäre.", "instruction_en": "hätte or wäre.", "items": [
   {"q": "Was ___ Sie getan, wenn Sie es nicht gefunden hätten?", "answers": ["hätten"], "explain": "tun → haben."},
   {"q": "Ich ___ zur Polizei gegangen.", "answers": ["wäre"], "explain": "gehen → sein."},
   {"q": "Das ___ ich nicht gedacht.", "answers": ["hätte"], "explain": "denken → haben."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["sperren lassen.", "Ich", "würde", "die Karten"], "answer": "Ich würde die Karten sperren lassen.", "alt": []},
   {"words": ["gestohlen.", "wurde", "Mein Portemonnaie"], "answer": "Mein Portemonnaie wurde gestohlen.", "alt": []},
   {"words": ["Anzeige", "Ich", "erstatten.", "möchte"], "answer": "Ich möchte Anzeige erstatten.", "alt": []},
   {"words": ["dass es jemand", "abgegeben hat.", "Ich hoffe,"], "answer": "Ich hoffe, dass es jemand abgegeben hat.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„ein paar Brocken Spanisch“", "options": ["ein bisschen Spanisch", "sehr gutes Spanisch", "spanisches Essen"], "answer": 0, "explain": "= wenige Wörter.", "t": t("Brocken")},
   {"q": "„Maßnahmen ergreifen“", "options": ["etwas tun, um ein Problem zu lösen", "etwas messen", "etwas verlieren"], "answer": 0, "explain": "= handeln.", "t": t("Maßnahmen")},
   {"q": "„Du Arme!“", "options": ["Das tut mir leid für dich.", "Du hast kein Geld.", "Du bist schwach."], "answer": 0, "explain": "Mitleid ausdrücken.", "t": t("Du Arme")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Verlustmeldung", "instruction_de": "Sie haben Ihr Portemonnaie verloren. Schreiben Sie eine E-Mail an das Fundbüro (60–80 Wörter): wann, wo, wie es aussieht, was drin ist und wie man Sie erreicht.", "instruction_en": "Write to the lost-property office.",
   "items": [{"q": "E-Mail an das Fundbüro"}],
   "model": "Sehr geehrte Damen und Herren, am Dienstag, dem 12. März, habe ich gegen 18 Uhr in der U-Bahn-Linie U2 mein Portemonnaie liegen lassen. Es ist braun, aus Leder und ziemlich klein. Darin sind mein Personalausweis, meine Bankkarte, mein Führerschein und etwa 30 Euro. Die Bankkarte habe ich schon sperren lassen. Wurde das Portemonnaie vielleicht bei Ihnen abgegeben? Sie erreichen mich unter der Telefonnummer 0151 1234567. Vielen Dank im Voraus! Mit freundlichen Grüßen, Lena Fischer"}],
 speaking_mission={"goal": "Rollenspiel: Melden Sie auf der Polizeiwache einen Diebstahl. / Report a theft.",
  "prep": ["Was wurde gestohlen?", "Wann und wo?", "Was war drin?"],
  "starters": ["Mein … wurde gestohlen.", "Ich möchte Anzeige erstatten.", "Das ist heute … passiert.", "Darin waren …", "Ich habe schon …"],
  "checklist": ["I used the past passive (wurde …).", "I said when and where.", "I described the contents.", "I asked what to do next."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Wohin bringt man gefundene Sachen?", "a": "ins Fundbüro (oder zur Polizei)"}, {"q": "Was macht man als Erstes mit den Bankkarten?", "a": "Man lässt sie sperren."},
   {"q": "Passiv: Jemand hat mein Rad gestohlen. →", "a": "Mein Rad wurde gestohlen."}, {"q": "Umgangssprachlich für „stehlen“?", "a": "klauen"},
   {"q": "Was hätten Sie getan? – Ich ___ zur Polizei gegangen.", "a": "wäre"}, {"q": "„die Kohle“ bedeutet …?", "a": "das Geld (ugs.)"}],
  "can_do": ["I can talk about what I would do.", "I can report a theft.", "I can use the past passive.", "I can use hätte/wäre + Partizip."]},
 sprachmemo={"prompts": ["Haben Sie schon einmal etwas Wichtiges verloren?", "Was würden Sie tun, wenn Sie Ihr Handy verlieren würden?", "Wurde Ihnen schon einmal etwas gestohlen?", "Was tragen Sie immer in Ihrem Portemonnaie?"]},
 culture_note={"title": "Fundbüro und Ehrlichkeit", "text": "Every German town has a Fundbüro (lost-property office), usually run by the city; Deutsche Bahn and transport companies like Berlin's BVG have their own. By law, a finder must hand in or report anything worth more than 10 euros, and the owner then owes a Finderlohn (finder's reward) of 5 % of the value up to 500 euros and 3 % above that. If you lose your bank card, call the central blocking number 116 116 at once. A lost ID card (Personalausweis) must be reported to the Bürgeramt or the police."})
