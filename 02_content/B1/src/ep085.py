"""ep085 – Easy German - Basic Phrases: Was geht ab?"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(85, "gm2-ptH3SpI", "Easy German - Basic Phrases: Was geht ab?", 292)
S = "Sprecher"
c.U = [(S, x) for x in [
 "Was geht ab?", "Alles fit?", "Alles bestens.", "Och, es geht so.", "Alles beim Alten.", "Schönes Wetter heute!", "Danke!", "Vielen Dank!", "Bitte!", "Keine Ursache!", "Gern geschehen.", "Genau.",
 "Hallo!", "Hi!", "Guten Morgen!", "Guten Abend!", "Guten Tag!", "Tag!", "Auf Wiedersehen!", "Tschüss!", "Ciao!", "Schönen Tag noch!", "Mach's gut!", "Hau rein!", "Halt die Ohren steif!", "Dann noch viel Spaß!",
 "Ebenso!", "Ebenfalls!", "Gleichfalls!", "Du auch!", "Du hast doch nicht mehr alle Tassen im Schrank!", "Du spinnst!", "Du bist bescheuert!", "Alter!", "Idiot!", "Trottel!", "Dufter Typ!",
 "Alles Roger in Kambodscha!", "Alles fit im Schritt?", "Alles cool in Istanbul?", "Alles fresh in Marrakesch?", "Feierabend!", "Entspann dich mal!", "Chill mal!", "Bleib mal locker!",
 "Schluss mit lustig!", "Ende im Gelände!", "Aus die Maus!", "Ende aus, Nikolaus!", "Die Party ist vorbei!", "Immer geschmeidig bleiben!", "Keine Panik auf der Titanic!"]]
for a in [(0, "(whole video)", "(edited)", "Phrase video of colloquial German: every expression is spoken twice. The transcript lists each phrase once. Insults that are sexist, ableist or vulgar are not printed; they are listed here only as omitted.", "high"),
          (147, "ey du spastst", "(omitted)", "Ableist slur – not printed", "high"), (164, "Tussi … Tante … Trulla … Uschi … Schnitte", "(omitted)", "Derogatory terms for women – not printed", "high"),
          (180, "spasemak … DEP", "(omitted)", "Unclear / derogatory", "high"), (196, "Arschloch … Drecksack", "(omitted)", "Vulgar insults – not printed", "high"),
          (206, "kambodchja", "Kambodscha", "Spelling", "high"), (223, "makaresh", "Marrakesch", "Spelling", "high")]:
    c.log(*a)
V = c.vocab
V("Was geht ab?", "Ausdruck (ugs.)", "What's up?", "Was geht ab?", "Hey Leute, was geht ab?", level="expression", group="Begrüßung", note="sehr informell, jugendlich")
V("Alles bestens.", "Ausdruck", "All good, everything's fine.", "Alles bestens.", "Wie läuft's? – Alles bestens!", level="expression", group="Befinden")
V("Es geht so.", "Ausdruck", "So-so.", "Och, es geht so.", "Wie war der Film? – Es geht so.", level="expression", group="Befinden")
V("Alles beim Alten.", "Ausdruck", "Nothing's changed.", "Alles beim Alten.", "Und bei dir? – Alles beim Alten.", level="expression", group="Befinden")
V("Keine Ursache!", "Ausdruck", "Don't mention it!", "Keine Ursache!", "Danke für die Hilfe! – Keine Ursache!", level="expression", group="Höflichkeit", note="= Gern geschehen / Bitte")
V("Gern geschehen.", "Ausdruck", "You're welcome.", "Gern geschehen.", "Vielen Dank! – Gern geschehen.", level="expression", group="Höflichkeit", note="Recycled from chapter 82")
V("Mach's gut!", "Ausdruck", "Take care!", "Mach's gut!", "Tschüss, mach's gut!", level="expression", group="Abschied")
V("Hau rein!", "Ausdruck (ugs.)", "Take it easy! / See ya! (slang)", "Hau rein!", "Bis morgen, hau rein!", level="expression", group="Abschied", note="sehr salopp")
V("Halt die Ohren steif!", "Redewendung", "Keep your chin up!", "Halt die Ohren steif!", "Viel Glück bei der Prüfung – halt die Ohren steif!", level="expression", group="Abschied")
V("Ebenso! / Ebenfalls! / Gleichfalls!", "Ausdruck", "Same to you!", "Gleichfalls!", "Schönes Wochenende! – Danke, gleichfalls!", level="expression", group="Höflichkeit", note="Antwort auf gute Wünsche")
V("nicht alle Tassen im Schrank haben", "Redewendung (ugs.)", "to be crazy", "Du hast doch nicht mehr alle Tassen im Schrank!", "Der hat doch nicht alle Tassen im Schrank!", level="expression", group="Kritik", note="unhöflich")
V("spinnen", "Verb (ugs.)", "to be crazy, to talk nonsense", "Du spinnst!", "Du spinnst wohl! Das mache ich nicht.", group="Kritik", forms="spinnt – hat gesponnen")
V("bescheuert", "Adj. (ugs.)", "stupid, daft", "Du bist bescheuert!", "Das ist eine bescheuerte Idee.", group="Kritik", note="unhöflich")
V("Alter!", "Interjektion (ugs.)", "Dude! / Man!", "Alter!", "Alter, hast du das gesehen?", level="expression", group="Jugendsprache")
V("dufter Typ", "Ausdruck (ugs., etwas veraltet)", "great guy", "Dufter Typ!", "Dein Bruder ist ein dufter Typ.", level="expression", group="Lob", note="dufte = toll (berlinerisch, alt)")
V("Alles Roger in Kambodscha!", "Ausdruck (Spaß)", "Everything's fine! (rhyme)", "Alles Roger in Kambodscha!", "Wie geht's? – Alles Roger in Kambodscha!", level="expression", group="Reime", note="Roger = verstanden (Funk)")
V("Feierabend", "Nomen", "end of work, time off", "Feierabend!", "Endlich Feierabend!", article="der", plural="die Feierabende", group="Alltag", note="Recycled from chapter 76")
V("sich entspannen", "Verb, reflexiv", "to relax", "Entspann dich mal!", "Am Wochenende entspanne ich mich.", group="Ruhe", forms="entspannt sich – hat sich entspannt")
V("chillen", "Verb (ugs.)", "to chill, to relax", "Chill mal!", "Wir chillen im Park.", group="Ruhe", forms="chillt – hat gechillt")
V("locker bleiben", "Ausdruck (ugs.)", "to stay relaxed", "Bleib mal locker!", "Bleib locker, das wird schon.", level="expression", group="Ruhe")
V("Schluss mit lustig!", "Ausdruck", "Enough fun! / Now it's serious!", "Schluss mit lustig!", "Jetzt ist Schluss mit lustig, wir müssen arbeiten.", level="expression", group="Ende")
V("Ende im Gelände!", "Ausdruck (ugs.)", "That's it! / Game over!", "Ende im Gelände!", "Kein Geld mehr – Ende im Gelände!", level="expression", group="Ende")
V("Aus die Maus!", "Ausdruck (ugs.)", "That's it, it's over!", "Aus die Maus!", "Fernseher aus – aus die Maus!", level="expression", group="Ende")
V("geschmeidig", "Adj.", "smooth, supple; (ugs.) relaxed", "Immer geschmeidig bleiben!", "Die Creme macht die Haut geschmeidig.", group="Ruhe")
V("Keine Panik auf der Titanic!", "Ausdruck (Spaß)", "Don't panic! (humorous rhyme)", "Keine Panik auf der Titanic!", "Wir schaffen das – keine Panik auf der Titanic!", level="expression", group="Reime")
c.grammar_new("register_umgangssprache", "Register: neutral, umgangssprachlich, Jugendsprache", "Register: neutral, colloquial, youth slang",
 "The same function can be expressed in different registers. Neutral: Wie geht es Ihnen/dir? – Auf Wiedersehen. – Danke, gleichfalls. Colloquial: Alles fit? – Mach's gut! – Keine Ursache. Youth slang / very informal: Was geht ab? – Hau rein! – Alter! – Chill mal! Humorous rhymes (Alles Roger in Kambodscha, Keine Panik auf der Titanic) are only used among friends. Criticism (Du spinnst!, Du bist bescheuert!) is rude and only possible between close friends – with strangers it is an insult.",
 {"head": ["Funktion", "neutral", "umgangssprachlich / Jugendsprache"], "rows": [["fragen", "Wie geht es dir?", "Alles fit? / Was geht ab?"], ["antworten", "Gut, danke.", "Alles bestens. / Alles Roger!"], ["sich verabschieden", "Auf Wiedersehen.", "Mach's gut! / Hau rein!"], ["beruhigen", "Bitte bleiben Sie ruhig.", "Chill mal! / Bleib locker!"], ["beenden", "Wir sind fertig.", "Aus die Maus! / Ende im Gelände!"]]},
 ["Was geht ab?", "Mach's gut!", "Bleib mal locker!"],
 ["Wie geht es Ihnen, Frau Weber? – Gut, danke.", "Na, alles fit? – Alles bestens!", "Schönes Wochenende! – Danke, gleichfalls!"],
 "With your boss or strangers: neutral forms. With friends: colloquial. 'Hau rein!' or 'Alter!' to a teacher would sound strange or rude.",
 [{"q": "Neutral für „Mach's gut!“?", "a": "Auf Wiedersehen."}, {"q": "Antwort auf „Schönen Tag noch!“", "a": "Gleichfalls! / Ebenfalls!"}, {"q": "Antwort auf „Danke!“ (informell)", "a": "Keine Ursache!"}])
c.grammar_lib("imperativ_du", ["Entspann dich mal!", "Bleib mal locker!", "Halt die Ohren steif!"],
 new=["Mach's gut!", "Chill mal!", "Hab einen schönen Tag!"],
 note="Imperative with du: verb stem without -st (entspann dich, bleib, halt). 'mal' makes it softer and more casual: Chill mal!",
 title_en="Imperative: Bleib mal locker!")
c.grammar_lib("modalpartikeln_bitte", ["Entspann dich mal!", "Du hast doch nicht mehr alle Tassen im Schrank!", "Och, es geht so."],
 new=["Komm doch mal vorbei!", "Das ist doch klar!", "Hör mal zu!"],
 note="Modal particles colour the tone: mal (casual, softer), doch (emphasis, reproach or encouragement), och (hesitation).",
 title_en="Particles: mal, doch, och")
t = c.t
c.write(
 title_de="Was geht ab? – Umgangssprache", title_en="Basic phrases: Was geht ab?",
 hook="From 'Was geht ab?' and 'Alles fit?' to 'Halt die Ohren steif!', 'Keine Panik auf der Titanic!' and 'Aus die Maus!' – a quick tour of colloquial greetings, answers, goodbyes, mild criticism and funny rhymes, with a guide to when you can (and can't) use them.",
 study_time_min=100,
 outcomes=[{"de": "Ich verstehe umgangssprachliche Begrüßungen und Verabschiedungen.", "en": "I understand colloquial greetings and goodbyes."},
  {"de": "Ich kann auf Dank und gute Wünsche reagieren.", "en": "I can respond to thanks and good wishes."},
  {"de": "Ich kenne das passende Register.", "en": "I know the right register."},
  {"de": "Ich verstehe lustige Reime und Redewendungen.", "en": "I understand funny rhymes and idioms."}],
 toc={"kommunikation": ["begrüßen und verabschieden", "auf Dank reagieren", "beruhigen"], "wortschatz": ["Umgangssprache", "Redewendungen", "Reime"], "grammatik": ["Register", "Imperativ: Bleib mal locker!", "mal, doch, och"], "aussprache": ["Verkürzungen: Mach's gut, geht's"], "landeskunde": "Jugendsprache in Deutschland", "film": "Basic Phrases: Was geht ab?"},
 meet_episode={"intro": "A phrase video with colloquial German – every expression is spoken twice. Some insults from the video are not printed in this book.",
  "speakers": [], "format": "Phrase list, each phrase repeated.",
  "before_watch": ["How do you greet friends in your language?", "Which German slang do you know?", "When is slang rude?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "What kind of language is it?", "options": ["Colloquial and slang", "Formal business German", "Legal language"], "answer": 0},
   {"q": "Which groups of phrases are there?", "options": ["Greetings, thanks, goodbyes, criticism, rhymes, endings", "Only greetings", "Only insults"], "answer": 0},
   {"q": "How is each phrase spoken?", "options": ["Twice", "Once", "Sung"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Which phrase means 'nothing's changed'?", "options": ["Alles beim Alten.", "Alles fit?", "Alles bestens."], "answer": 0, "t": t("Alles beim Alten")},
   {"q": "Which answer means 'same to you'?", "options": ["Gleichfalls!", "Keine Ursache!", "Genau!"], "answer": 0, "t": t("Gleichfalls")},
   {"q": "Which phrase means 'keep your chin up'?", "options": ["Halt die Ohren steif!", "Hau rein!", "Chill mal!"], "answer": 0, "t": t("Ohren steif")},
   {"q": "Which rhyme uses a city in Turkey?", "options": ["Alles cool in Istanbul?", "Alles fresh in Marrakesch?", "Alles Roger in Kambodscha!"], "answer": 0, "t": t("Istanbul")},
   {"q": "Which phrase is about a famous ship?", "options": ["Keine Panik auf der Titanic!", "Aus die Maus!", "Ende im Gelände!"], "answer": 0, "t": t("Titanic")}]}},
 vocab_map={"title": "Umgangssprache", "groups": [
   {"label": "Begrüßung und Befinden", "items": ["Was geht ab?", "Alles bestens.", "Es geht so.", "Alles beim Alten.", "Alter!"]},
   {"label": "Höflichkeit und Abschied", "items": ["Keine Ursache!", "Gern geschehen.", "Ebenso! / Ebenfalls! / Gleichfalls!", "Mach's gut!", "Hau rein!", "Halt die Ohren steif!"]},
   {"label": "Kritik und Lob", "items": ["nicht alle Tassen im Schrank haben", "spinnen", "bescheuert", "dufter Typ"]},
   {"label": "Ruhe und Ende", "items": ["der Feierabend", "sich entspannen", "chillen", "locker bleiben", "geschmeidig", "Schluss mit lustig!", "Ende im Gelände!", "Aus die Maus!", "Alles Roger in Kambodscha!", "Keine Panik auf der Titanic!"]}]},
 pronunciation={"focus": "Verkürzungen: Mach's gut, geht's", "explanation": "In colloquial speech, 'es' is shortened to 's: Mach's gut! (Mach es gut), Wie geht's? (Wie geht es?), Gibt's was Neues? The e in -e endings is often dropped: Ich hab (habe), Tschüss. 'Ciao' is pronounced [tʃaʊ̯].",
  "items": [{"de": "Mach's gut!", "note": "= Mach es gut!"}, {"de": "Wie geht's?", "note": "= Wie geht es?"}, {"de": "Tschüss!", "note": "short ü"}, {"de": "Ciao!", "note": "[tʃaʊ̯]"}],
  "task": "Spielen Sie: „Na, wie geht's? – Alles bestens! – Mach's gut! – Du auch!“"},
 real_life=[{"title": "Unter Freunden", "context": "Zwei Freunde treffen sich zufällig. / Two friends meet by chance.", "lines": [
   {"speaker": "Kai", "text": "Ey, Alter, was geht ab?"}, {"speaker": "Jonas", "text": "Alles fit! Und bei dir?"},
   {"speaker": "Kai", "text": "Alles beim Alten. Morgen habe ich eine Prüfung."}, {"speaker": "Jonas", "text": "Keine Panik auf der Titanic! Du schaffst das. Halt die Ohren steif!"},
   {"speaker": "Kai", "text": "Danke! Hau rein!"}, {"speaker": "Jonas", "text": "Du auch!"}]},
  {"title": "Im Büro", "context": "Neutral mit einer Kollegin. / Neutral with a colleague.", "lines": [
   {"speaker": "Frau Kurz", "text": "Danke für Ihre Hilfe, Herr Albers."}, {"speaker": "Herr Albers", "text": "Gern geschehen."},
   {"speaker": "Frau Kurz", "text": "Schönes Wochenende!"}, {"speaker": "Herr Albers", "text": "Danke, gleichfalls! Auf Wiedersehen."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Was passt?", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["Was geht ab?", "What's up?"], ["Keine Ursache!", "Don't mention it!"], ["Gleichfalls!", "Same to you!"], ["Mach's gut!", "Take care!"], ["Chill mal!", "Relax!"], ["Aus die Maus!", "That's it!"], ["Du spinnst!", "You're crazy!"], ["Alles beim Alten.", "Nothing's changed."]]},
  {"id": "2", "type": "mc", "skill": "Wortschatz", "title_de": "Richtig reagieren", "instruction_de": "Wählen Sie die passende Reaktion.", "instruction_en": "Choose the right response.", "items": [
   {"q": "„Vielen Dank!“", "options": ["Keine Ursache!", "Gleichfalls!", "Hau rein!"], "answer": 0, "explain": "Antwort auf Dank.", "t": t("Keine Ursache")},
   {"q": "„Schönen Tag noch!“", "options": ["Ebenfalls!", "Bitte!", "Genau!"], "answer": 0, "explain": "Antwort auf Wünsche.", "t": t("Ebenfalls")},
   {"q": "„Alles fit?“", "options": ["Alles bestens.", "Gern geschehen.", "Tschüss!"], "answer": 0, "explain": "Antwort auf Befinden.", "t": t("Alles bestens")},
   {"q": "Jemand ist sehr nervös.", "options": ["Bleib mal locker!", "Ende im Gelände!", "Dufter Typ!"], "answer": 0, "explain": "beruhigen.", "t": t("locker")}]},
  {"id": "3", "type": "tf", "skill": "Wortschatz", "title_de": "Register", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "„Hau rein!“ kann man gut zum Chef sagen.", "answer": False, "explain": "sehr salopp.", "t": t("Hau rein")},
   {"q": "„Gleichfalls!“ ist überall höflich.", "answer": True, "explain": "neutral.", "t": t("Gleichfalls")},
   {"q": "„Du bist bescheuert!“ ist eine Beleidigung.", "answer": True, "explain": "unhöflich.", "t": t("bescheuert")},
   {"q": "„Feierabend“ ist das Ende des Arbeitstages.", "answer": True, "explain": "Feierabend = Arbeitsende.", "t": t("Feierabend")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Imperativ du", "instruction_de": "Ergänzen Sie den Imperativ.", "instruction_en": "Fill in the imperative.", "items": [
   {"q": "___ dich mal! (sich entspannen)", "answers": ["Entspann", "Entspanne"], "explain": "du entspannst → Entspann!"},
   {"q": "___ mal locker! (bleiben)", "answers": ["Bleib", "Bleibe"], "explain": "Bleib!"},
   {"q": "___ die Ohren steif! (halten)", "answers": ["Halt", "Halte"], "explain": "Halt!"},
   {"q": "___ mal! (chillen)", "answers": ["Chill"], "explain": "Chill!"}]},
  {"id": "5", "type": "gap", "skill": "Grammatik", "title_de": "Neutral sagen", "instruction_de": "Ergänzen Sie die neutrale Form.", "instruction_en": "Fill in the neutral form.", "items": [
   {"q": "„Mach's gut!“ → Auf ___!", "answers": ["Wiedersehen"], "explain": "neutral."},
   {"q": "„Was geht ab?“ → Wie ___ es Ihnen?", "answers": ["geht"], "explain": "neutral."},
   {"q": "„Keine Ursache!“ → Gern ___.", "answers": ["geschehen"], "explain": "neutral."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Partikeln", "instruction_de": "Ergänzen Sie mal oder doch.", "instruction_en": "Fill in mal or doch.", "items": [
   {"q": "Entspann dich ___!", "answers": ["mal"], "explain": "mal = locker."},
   {"q": "Du hast ___ nicht mehr alle Tassen im Schrank!", "answers": ["doch"], "explain": "doch = Betonung, Vorwurf."},
   {"q": "Chill ___!", "answers": ["mal"], "explain": "mal."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["steif!", "Halt", "die Ohren"], "answer": "Halt die Ohren steif!", "alt": []},
   {"words": ["mal locker!", "Bleib"], "answer": "Bleib mal locker!", "alt": []},
   {"words": ["alle Tassen", "Du hast", "nicht mehr", "im Schrank!", "doch"], "answer": "Du hast doch nicht mehr alle Tassen im Schrank!", "alt": []},
   {"words": ["auf der Titanic!", "Keine Panik"], "answer": "Keine Panik auf der Titanic!", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was bedeutet das?", "instruction_de": "Wählen Sie die richtige Bedeutung.", "instruction_en": "Choose the meaning.", "items": [
   {"q": "„Alles Roger in Kambodscha!“", "options": ["Alles in Ordnung!", "Ich fahre nach Kambodscha.", "Roger ist mein Freund."], "answer": 0, "explain": "Spaßreim = alles okay.", "t": t("Kambodscha")},
   {"q": "„Schluss mit lustig!“", "options": ["Jetzt wird es ernst.", "Das war lustig.", "Lass uns lachen."], "answer": 0, "explain": "= kein Spaß mehr.", "t": t("Schluss mit")},
   {"q": "„Immer geschmeidig bleiben!“", "options": ["Bleib entspannt!", "Mach Sport!", "Sei vorsichtig!"], "answer": 0, "explain": "geschmeidig (ugs.) = locker.", "t": t("geschmeidig")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Chat unter Freunden", "instruction_de": "Schreiben Sie einen kurzen Chat (8–10 Nachrichten) zwischen zwei Freunden. Benutzen Sie mindestens sechs Ausdrücke aus dem Video. Schreiben Sie danach dieselbe Situation neutral (3–4 Sätze).", "instruction_en": "Write an informal chat and a neutral version.",
   "items": [{"q": "informell – neutral"}],
   "model": "Lena: Hey, was geht ab? – Mo: Alles fit! Und bei dir? – Lena: Alles beim Alten. Ich hab morgen mein Vorstellungsgespräch. – Mo: Keine Panik auf der Titanic! Du schaffst das. – Lena: Danke! Bin trotzdem nervös. – Mo: Chill mal, bleib locker. Danach gehen wir feiern! – Lena: Super, dann Schluss mit lustig, ich muss jetzt lernen. – Mo: Halt die Ohren steif! Hau rein! – Lena: Du auch! Neutral: Guten Tag, wie geht es Ihnen? – Danke, gut. Ich habe morgen ein Vorstellungsgespräch. – Viel Erfolg! – Vielen Dank, Ihnen auch einen schönen Tag."}],
 speaking_mission={"goal": "Registerwechsel: Spielen Sie dieselbe Szene zweimal – einmal unter Freunden, einmal mit einer Chefin. / Same scene, two registers.",
  "prep": ["Begrüßung", "Wie geht's?", "Verabschiedung mit guten Wünschen"],
  "starters": ["Was geht ab? / Guten Tag!", "Alles fit? / Wie geht es Ihnen?", "Mach's gut! / Auf Wiedersehen!", "Gleichfalls!", "Keine Ursache! / Gern geschehen."],
  "checklist": ["I used informal phrases with friends.", "I used neutral phrases with the boss.", "I responded to wishes (gleichfalls).", "I avoided rude words."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Antwort auf „Danke!“ (informell)?", "a": "Keine Ursache!"}, {"q": "Was bedeutet „Halt die Ohren steif!“?", "a": "Gib nicht auf! / Viel Kraft!"}, {"q": "Neutral für „Hau rein!“?", "a": "Auf Wiedersehen / Tschüss"},
   {"q": "Was ist Feierabend?", "a": "das Ende des Arbeitstages"}, {"q": "Imperativ: ___ dich mal! (entspannen)", "a": "Entspann"}, {"q": "Ist „Du bist bescheuert!“ höflich?", "a": "Nein, unhöflich."}],
  "can_do": ["I understand colloquial phrases.", "I can respond to thanks and wishes.", "I choose the right register.", "I understand rhymes and idioms."]},
 sprachmemo={"prompts": ["Wie begrüßen Sie Freunde, wie Ihre Chefin?", "Welchen umgangssprachlichen Ausdruck finden Sie am lustigsten?", "Gibt es in Ihrer Sprache lustige Reime wie „Keine Panik auf der Titanic“?", "Was sagen Sie, wenn jemand sehr nervös ist?"]},
 culture_note={"title": "Jugendsprache in Deutschland", "text": "German youth slang changes quickly and mixes in English, Turkish and Arabic words – 'Alter', 'chillen', 'cringe', 'wallah' or 'lost' are examples. Every year the publisher Langenscheidt chooses a 'Jugendwort des Jahres' (youth word of the year). Rhyming phrases such as 'Alles Roger in Kambodscha' or 'Keine Panik auf der Titanic' are older and used jokingly by people of all ages. Learners should understand slang, but use it carefully: what sounds cool among friends can sound strange or rude at work or with older people."})
