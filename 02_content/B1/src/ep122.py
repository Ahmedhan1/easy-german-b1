"""ep122 – German Computer Vocabulary | Super Easy German (137)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "00_project/scripts"))
from chapter_kit import Chapter, unc
c = Chapter(122, "7Q85m9aMFbk", "German Computer Vocabulary | Super Easy German (137)", 319, ads=[(290, 305, "App plug")])
J = "Janusch"
c.U = [
 (J, "Hallo, Leute! Ich bin hier in meinem Homeoffice, wo ich euch heute einige Vokabeln rund ums Arbeiten am Laptop vorstellen möchte. Los geht's!", unc("Speaker identified from the video; partly unclear")),
 (J, "Also, mein Schreibtisch ist immer relativ leer. Ich habe eigentlich hier nur einen Laptop, das Wichtigste. Das Wasser und den Kaffee, auch sehr wichtig. Das Ladekabel vom Laptop, sonst kann ich natürlich nicht mehr arbeiten.", unc("ASR: 'flade wert'")),
 (J, "Dann brauche ich manchmal auch Kopfhörer, wenn ich in Videokonferenzen bin. Ich nutze auch manchmal eine externe Maus. Und auch sehr wichtig: eine externe Festplatte.", unc("ASR: 'auf höherer … keine fünf konferenzen'")),
 (J, "So, ich muss den Laptop aufklappen und starten. Passwort, das kann ich euch leider nicht zeigen. Und los geht's!", unc("Partly unclear")),
 (J, "Am Laptop haben wir die Tastatur mit den verschiedenen einzelnen Tasten, hier zum Beispiel die Enter-Taste, die Leertaste und noch viele mehr, ein Trackpad, die Lautsprecher und einen Bildschirm."),
 (J, "Akku leer. Gerade okay. Zurück an die Arbeit!", unc("Partly unclear")),
 (J, "Jetzt zeigen wir euch mal, wie man seine Daten auf dem Desktop sortiert. Schauen wir mal: Wir haben hier verschiedene Ordner. Nun kann ich meine Dokumente und Fotos in die richtigen Ordner verschieben.", unc("ASR: 'partner … momente'; a phone call with Cari before this part is unclear and omitted")),
 (J, "Genau, die Fotos von Cari schicke ich ihr gleich mal. Ich bin noch gar nicht mit dem Internet verbunden. Also erst mal WLAN aktivieren, das richtige Netzwerk aussuchen, anmelden. So, nun öffnen wir eine neue E-Mail, schreiben den Text: „Partyfotos“.", unc("Partly unclear")),
 (J, "Die Fotos kann ich als Anhang … also, ich muss die Fotos anhängen.", unc("Partly unclear")),
 (J, "So, jetzt öffnen wir ein neues Dokument. Das benennen wir, dann schreiben wir. Jetzt können wir das Dokument sichern. Das liegt jetzt auf dem Desktop. Und wir können auch schon mal gleich gucken, ob wir das als PDF ablegen: als PDF sichern. Und schon ist es auch als PDF gesichert. Ganz wichtig, wenn man Sachen verschickt.", unc("Partly unclear")),
 (J, "Jetzt können wir die PDF öffnen. Hier drückt man auf Drucken, wenn man einen Drucker hat. Leider keinen Drucker, aber man könnte es theoretisch machen.", unc("Partly unclear")),
 (J, "Das war unsere Episode rund ums Arbeiten am Laptop. Ich hoffe, ihr habt einiges gelernt. Einen schönen Arbeitstag und bis bald!", unc("Partly unclear")),
]
for a in [(0, "(whole video)", "(edited)", "Janusch shows his home office and works on the laptop; the captions are often garbled. A phone call with Cari (about 1:45–2:50) is largely unintelligible and omitted.", "medium"),
          (0, "wo möchte ich", "wo ich … möchte", "ASR", "medium"), (22, "hier in rom an laptop … das wasser am café", "hier nur einen Laptop … das Wasser und den Kaffee", "ASR", "low"),
          (29, "flade wert von laptops", "das Ladekabel vom Laptop", "ASR", "medium"), (37, "auf höherer wenn ich keine fünf konferenzen bin", "Kopfhörer, wenn ich in Videokonferenzen bin", "ASR; low confidence", "low"),
          (46, "so er für den laptop aufklappen und starrte", "So, ich muss den Laptop aufklappen und starten", "ASR", "low"),
          (105, "lässt das layout von kari … rein gefunkt … sympathie zinsmeister … wenn du gewinnst die minimal über schickste", "(omitted)", "Phone call, unintelligible", "low"),
          (183, "partner nun kann ich meine momente", "Ordner. Nun kann ich meine Dokumente", "ASR", "medium"), (191, "kahric die schick hier", "Cari schicke ich ihr", "ASR", "medium"),
          (213, "partyfotos andersherum es geht", "„Partyfotos“", "ASR", "low"), (222, "als anderen städten haben also anfangs während die fotos anhängen", "als Anhang … die Fotos anhängen", "ASR; low confidence", "low"),
          (237, "das nenne wäre dann", "Das benennen wir, dann", "ASR", "low"), (273, "hier drückt man die datei … leider keinen druck", "Hier drückt man auf Drucken … Leider keinen Drucker", "ASR", "medium")]:
    c.log(*a)
V = c.vocab
V("Homeoffice", "Nomen", "home office, working from home", "Ich bin hier in meinem Homeoffice", "Heute arbeite ich im Homeoffice.", article="das", plural="die Homeoffices", group="Arbeit")
V("Schreibtisch", "Nomen", "desk", "Also, mein Schreibtisch ist immer relativ leer.", "Auf meinem Schreibtisch liegen viele Papiere.", article="der", plural="die Schreibtische", group="Büro")
V("Ladekabel", "Nomen", "charging cable", "Das Ladekabel vom Laptop", "Hast du ein Ladekabel für mein Handy?", article="das", plural="die Ladekabel", group="Technik", note="laden = to charge")
V("Kopfhörer", "Nomen", "headphones", "Dann brauche ich manchmal auch Kopfhörer", "Ich höre Musik mit Kopfhörern.", article="der", plural="die Kopfhörer", group="Technik")
V("Videokonferenz", "Nomen", "video conference", "wenn ich in Videokonferenzen bin", "Die Videokonferenz beginnt um zehn.", article="die", plural="die Videokonferenzen", group="Arbeit")
V("Maus", "Nomen", "mouse", "Ich nutze auch manchmal eine externe Maus.", "Klick mit der linken Maustaste!", article="die", plural="die Mäuse", group="Technik")
V("Festplatte", "Nomen", "hard drive", "Und auch sehr wichtig: eine externe Festplatte.", "Ich speichere meine Fotos auf der Festplatte.", article="die", plural="die Festplatten", group="Technik")
V("aufklappen", "Verb, trennbar", "to open (a laptop, lid)", "ich muss den Laptop aufklappen und starten", "Klapp den Laptop auf!", group="Technik", forms="klappt auf – hat aufgeklappt", note="Gegenteil: zuklappen")
V("Passwort", "Nomen", "password", "Passwort, das kann ich euch leider nicht zeigen.", "Ich habe mein Passwort vergessen.", article="das", plural="die Passwörter", group="Internet")
V("Tastatur", "Nomen", "keyboard", "Am Laptop haben wir die Tastatur", "Die Tastatur hat deutsche Umlaute.", article="die", plural="die Tastaturen", group="Technik")
V("Taste", "Nomen", "key (on a keyboard)", "mit den verschiedenen einzelnen Tasten", "Drück die Enter-Taste!", article="die", plural="die Tasten", group="Technik", note="die Leertaste = space bar")
V("Lautsprecher", "Nomen", "loudspeaker", "die Lautsprecher und einen Bildschirm", "Die Lautsprecher sind zu leise.", article="der", plural="die Lautsprecher", group="Technik")
V("Bildschirm", "Nomen", "screen", "die Lautsprecher und einen Bildschirm", "Der Bildschirm ist sehr hell.", article="der", plural="die Bildschirme", group="Technik")
V("Akku", "Nomen", "battery (rechargeable)", "Akku leer.", "Mein Akku ist fast leer.", article="der", plural="die Akkus", group="Technik")
V("Daten", "Nomen, Plural", "data", "wie man seine Daten auf dem Desktop sortiert", "Die Daten sind gesichert.", article="die", plural="die Daten", group="Computer")
V("Ordner", "Nomen", "folder", "Wir haben hier verschiedene Ordner.", "Leg einen neuen Ordner an.", article="der", plural="die Ordner", group="Computer")
V("verschieben", "Verb", "to move (files); to postpone", "in die richtigen Ordner verschieben", "Ich verschiebe die Datei in den Papierkorb.", group="Computer", forms="verschiebt – verschob – hat verschoben")
V("verbunden sein mit", "Ausdruck", "to be connected to", "Ich bin noch gar nicht mit dem Internet verbunden.", "Bist du mit dem WLAN verbunden?", level="expression", group="Internet")
V("WLAN", "Nomen", "Wi-Fi", "Also erst mal WLAN aktivieren", "Wie ist das WLAN-Passwort?", article="das", plural="(kein Plural)", group="Internet")
V("sich anmelden", "Verb, trennbar", "to log in, to sign in", "das richtige Netzwerk aussuchen, anmelden", "Melde dich mit deinem Passwort an.", group="Internet", forms="meldet sich an – hat sich angemeldet", note="Gegenteil: sich abmelden")
V("anhängen", "Verb, trennbar", "to attach", "ich muss die Fotos anhängen", "Ich hänge die Rechnung an die E-Mail an.", group="Internet", forms="hängt an – hat angehängt", note="der Anhang")
V("Dokument", "Nomen", "document", "jetzt öffnen wir ein neues Dokument", "Bitte schicken Sie mir das Dokument.", article="das", plural="die Dokumente", group="Computer")
V("sichern", "Verb", "to save, to back up", "Jetzt können wir das Dokument sichern.", "Vergiss nicht, die Datei zu sichern!", group="Computer", forms="sichert – hat gesichert", note="also: speichern")
V("ablegen", "Verb, trennbar", "to file, to store", "ob wir das als PDF ablegen", "Leg die Datei im Ordner „Rechnungen“ ab.", group="Computer", forms="legt ab – hat abgelegt")
V("Drucker", "Nomen", "printer", "wenn man einen Drucker hat", "Der Drucker hat kein Papier mehr.", article="der", plural="die Drucker", group="Technik", note="drucken")
V("theoretisch", "Adj./Adv.", "theoretically", "aber man könnte es theoretisch machen", "Theoretisch ist das möglich.", group="Denken")
c.grammar_lib("trennbare_verben_ab", ["ich muss den Laptop aufklappen und starten", "ob wir das als PDF ablegen", "ich muss die Fotos anhängen"],
 new=["Ich klappe den Laptop auf.", "Ich hänge die Datei an.", "Melde dich zuerst an!"],
 note="Many computer verbs are separable: aufklappen, anmelden, abmelden, anhängen, ablegen, herunterladen, hochladen. With modal verbs, the infinitive goes to the end in one piece.", title_en="Separable computer verbs: anmelden, anhängen, ablegen")
c.grammar_lib("reihenfolge", ["Also erst mal WLAN aktivieren, das richtige Netzwerk aussuchen, anmelden.", "So, jetzt öffnen wir ein neues Dokument. Das benennen wir, dann schreiben wir."],
 new=["Zuerst klappe ich den Laptop auf, dann gebe ich das Passwort ein.", "Danach öffne ich das Dokument.", "Zum Schluss sichere ich die Datei."],
 note="Instructions for steps: erst mal / zuerst, dann, danach, jetzt, zum Schluss. In short instructions, Germans often use the infinitive: WLAN aktivieren, anmelden.", title_en="Step-by-step instructions")
c.grammar_lib("modalverben_wollen_koennen", ["Passwort, das kann ich euch leider nicht zeigen.", "aber man könnte es theoretisch machen", "Ich bin hier in meinem Homeoffice, wo ich euch heute einige Vokabeln rund ums Arbeiten am Laptop vorstellen möchte."],
 new=["Ich kann die Datei nicht öffnen.", "Ich möchte das Dokument drucken.", "Man könnte die Fotos auch in die Cloud laden."],
 note="kann (ability), möchte (wish), könnte (theoretical possibility) + infinitive at the end.", title_en="können, möchten, könnte")
t = c.t
c.write(
 title_de="Wortschatz: Computer und Laptop", title_en="German computer vocabulary",
 hook="Laptop, charging cable, keyboard, space bar, folder, attachment, save as PDF: Janusch takes you to his home office and shows the German words you need for everyday computer work – from opening the laptop to sending holiday photos.",
 study_time_min=75,
 outcomes=[{"de": "Ich kenne wichtige Wörter rund um den Computer.", "en": "I know key computer words."},
  {"de": "Ich kann Arbeitsschritte am Laptop beschreiben.", "en": "I can describe steps on a laptop."},
  {"de": "Ich verwende trennbare Verben wie anmelden und anhängen.", "en": "I use separable verbs like anmelden and anhängen."},
  {"de": "Ich kann einfache Anleitungen geben.", "en": "I can give simple instructions."}],
 toc={"kommunikation": ["Arbeitsschritte erklären", "technische Probleme beschreiben"], "wortschatz": ["Hardware", "Dateien und Ordner", "Internet und E-Mail"], "grammatik": ["anmelden, anhängen, ablegen", "zuerst, dann, zum Schluss", "kann, möchte, könnte"], "aussprache": ["Anglizismen: Laptop, Desktop, PDF"], "landeskunde": "Homeoffice in Deutschland", "film": "German Computer Vocabulary"},
 meet_episode={"intro": "Janusch shows his home office desk and walks through everyday tasks on his laptop, naming the German words for each step.",
  "speakers": [{"name": "Janusch", "role": "presenter"}], "format": "Vocabulary video.",
  "before_watch": ["What is on your desk?", "Which computer words do you already know in German?", "Do you work from home?"]},
 viewing_tasks={"first_watch": {"instruction": "Sehen Sie das ganze Video. / Watch the whole video.", "items": [
   {"q": "Where is Janusch?", "options": ["In his home office", "In a café", "In a shop"], "answer": 0},
   {"q": "What does he send by e-mail?", "options": ["Photos", "A bill", "A song"], "answer": 0},
   {"q": "Why can't he print?", "options": ["He has no printer", "No paper", "No internet"], "answer": 0}]},
  "second_watch": {"instruction": "Sehen Sie die Abschnitte noch einmal. / Watch the sections again.", "items": [
   {"q": "Why is the charging cable important?", "options": ["Otherwise he can't work", "It is new", "It is long"], "answer": 0, "t": t("sonst kann ich")},
   {"q": "What can't he show you?", "options": ["His password", "His desk", "His keyboard"], "answer": 0, "t": t("Passwort")},
   {"q": "Which keys does he name?", "options": ["Enter and space bar", "Shift and Ctrl", "F1 and Esc"], "answer": 0, "t": t("Leertaste")},
   {"q": "What must he do before sending the e-mail?", "options": ["Activate Wi-Fi", "Buy a printer", "Call Cari"], "answer": 0, "t": t("WLAN aktivieren")},
   {"q": "In which format does he save the document?", "options": ["As a PDF", "As a photo", "As a video"], "answer": 0, "t": t("als PDF sichern")}]}},
 vocab_map={"title": "Am Laptop", "groups": [
   {"label": "Hardware", "items": ["der Schreibtisch", "das Ladekabel", "der Kopfhörer", "die Maus", "die Festplatte", "die Tastatur", "die Taste", "der Lautsprecher", "der Bildschirm", "der Akku", "der Drucker"]},
   {"label": "Dateien und Ordner", "items": ["die Daten", "der Ordner", "verschieben", "das Dokument", "sichern", "ablegen"]},
   {"label": "Internet und E-Mail", "items": ["das WLAN", "verbunden sein mit", "sich anmelden", "das Passwort", "anhängen", "die Videokonferenz"]},
   {"label": "Sonstiges", "items": ["das Homeoffice", "aufklappen", "theoretisch"]}]},
 pronunciation={"focus": "Anglizismen: Laptop, Desktop, PDF", "explanation": "Many computer words come from English but are pronounced a bit German: der Laptop [ˈlɛptɔp], der Desktop, das Trackpad. Letters in abbreviations are said in German: PDF = 'Pe-De-Ef', WLAN = 'We-Lan', USB = 'U-Es-Be'. The article must be learned: der Laptop, das Display, die App.",
  "items": [{"de": "die PDF / das PDF", "note": "Pe-De-Ef"}, {"de": "das WLAN", "note": "WE-lan"}, {"de": "der USB-Stick", "note": "U-Es-Be"}, {"de": "der Laptop", "note": "LÄP-top"}],
  "task": "Sagen Sie laut: „Ich verbinde den Laptop mit dem WLAN und sichere die Datei als PDF auf dem USB-Stick.“"},
 real_life=[{"title": "IT-Hilfe", "context": "Eine Kollegin hilft. / A colleague helps.", "lines": [
   {"speaker": "Lukas", "text": "Mein Laptop ist nicht mit dem Internet verbunden."}, {"speaker": "Hanna", "text": "Hast du das WLAN aktiviert?"},
   {"speaker": "Lukas", "text": "Ja, aber ich finde das richtige Netzwerk nicht."}, {"speaker": "Hanna", "text": "Hier, „Büro-Gast“. Jetzt meldest du dich mit dem Passwort an."},
   {"speaker": "Lukas", "text": "Super, es geht! Danke!"}]},
  {"title": "Eine Datei schicken", "context": "Am Telefon mit dem Chef. / On the phone with the boss.", "lines": [
   {"speaker": "Chef", "text": "Können Sie mir den Bericht als PDF schicken?"}, {"speaker": "Sie", "text": "Klar. Ich sichere ihn zuerst als PDF und hänge ihn dann an die E-Mail an."},
   {"speaker": "Chef", "text": "Danke. Und legen Sie ihn bitte auch im Ordner „Projekte“ ab."}, {"speaker": "Sie", "text": "Mache ich."}]}],
 exercises=[
  {"id": "1", "type": "match", "skill": "Wortschatz", "title_de": "Wörter und Bedeutungen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match.", "pairs": [["die Tastatur", "keyboard"], ["der Bildschirm", "screen"], ["die Festplatte", "hard drive"], ["der Ordner", "folder"], ["der Akku", "battery"], ["das Ladekabel", "charging cable"], ["anhängen", "to attach"], ["sichern", "to save"]]},
  {"id": "2", "type": "mc", "skill": "Hören", "title_de": "Janusch' Schreibtisch", "instruction_de": "Wählen Sie die richtige Antwort.", "instruction_en": "Choose.", "items": [
   {"q": "Wie ist Janusch' Schreibtisch?", "options": ["relativ leer", "sehr voll", "unordentlich"], "answer": 0, "explain": "„… immer relativ leer.“", "t": t("relativ leer")},
   {"q": "Was benutzt er manchmal zusätzlich?", "options": ["eine externe Maus", "einen zweiten Laptop", "ein Tablet"], "answer": 0, "explain": "„… eine externe Maus.“", "t": t("externe Maus")},
   {"q": "Was passiert mit dem Akku?", "options": ["Er ist leer.", "Er ist neu.", "Er ist voll."], "answer": 0, "explain": "„Akku leer.“", "t": t("Akku leer")},
   {"q": "Wohin verschiebt er die Fotos?", "options": ["in die richtigen Ordner", "in den Papierkorb", "auf die Festplatte"], "answer": 0, "explain": "„… in die richtigen Ordner verschieben.“", "t": t("Ordner verschieben")}]},
  {"id": "3", "type": "tf", "skill": "Hören", "title_de": "Richtig oder falsch?", "instruction_de": "Richtig oder falsch?", "instruction_en": "True or false?", "items": [
   {"q": "Janusch zeigt sein Passwort.", "answer": False, "explain": "„… kann ich euch leider nicht zeigen.“", "t": t("nicht zeigen")},
   {"q": "Er war am Anfang nicht mit dem Internet verbunden.", "answer": True, "explain": "„Ich bin noch gar nicht mit dem Internet verbunden.“", "t": t("Internet verbunden")},
   {"q": "Das Dokument liegt nach dem Speichern auf dem Desktop.", "answer": True, "explain": "„Das liegt jetzt auf dem Desktop.“", "t": t("auf dem Desktop")},
   {"q": "Janusch druckt das PDF aus.", "answer": False, "explain": "„Leider keinen Drucker …“", "t": t("Leider keinen Drucker")}]},
  {"id": "4", "type": "gap", "skill": "Grammatik", "title_de": "Trennbare Verben", "instruction_de": "Ergänzen Sie das Präfix am Satzende.", "instruction_en": "Separable prefix.", "items": [
   {"q": "Ich klappe den Laptop ___. (aufklappen)", "answers": ["auf"], "explain": "auf- am Ende."},
   {"q": "Ich melde mich mit dem Passwort ___. (anmelden)", "answers": ["an"], "explain": "an- am Ende."},
   {"q": "Er hängt die Fotos an die E-Mail ___. (anhängen)", "answers": ["an"], "explain": "an- am Ende."},
   {"q": "Wir legen das Dokument im Ordner ___. (ablegen)", "answers": ["ab"], "explain": "ab- am Ende."}]},
  {"id": "5", "type": "gap", "skill": "Wortschatz", "title_de": "Am Laptop", "instruction_de": "Ergänzen Sie das passende Wort.", "instruction_en": "Fill in.", "items": [
   {"q": "Für Leerzeichen drückt man die ___.", "answers": ["Leertaste"], "explain": "space bar."},
   {"q": "Ohne ___ kann man nicht ins Internet. (Wi-Fi)", "answers": ["WLAN"], "explain": "das WLAN."},
   {"q": "Zum Drucken braucht man einen ___.", "answers": ["Drucker"], "explain": "der Drucker."},
   {"q": "In Videokonferenzen trage ich ___.", "answers": ["Kopfhörer"], "explain": "headphones."}]},
  {"id": "6", "type": "gap", "skill": "Grammatik", "title_de": "Modalverben", "instruction_de": "Ergänzen Sie kann, möchte oder könnte.", "instruction_en": "Modal verbs.", "items": [
   {"q": "Das Passwort ___ ich euch leider nicht zeigen.", "answers": ["kann"], "explain": "Fähigkeit/Möglichkeit."},
   {"q": "Ich ___ euch heute Vokabeln vorstellen.", "answers": ["möchte"], "explain": "Wunsch."},
   {"q": "Theoretisch ___ man es drucken.", "answers": ["könnte"], "explain": "hypothetisch."}]},
  {"id": "7", "type": "order", "skill": "Satzbau", "title_de": "Sätze bauen", "instruction_de": "Bringen Sie die Wörter in die richtige Reihenfolge.", "instruction_en": "Put the words in order.", "items": [
   {"words": ["mit dem Internet", "Ich bin", "verbunden.", "nicht"], "answer": "Ich bin nicht mit dem Internet verbunden.", "alt": []},
   {"words": ["als PDF.", "das Dokument", "Wir sichern"], "answer": "Wir sichern das Dokument als PDF.", "alt": []},
   {"words": ["die Fotos", "Ich muss", "anhängen."], "answer": "Ich muss die Fotos anhängen.", "alt": []},
   {"words": ["leer.", "Der Akku", "ist"], "answer": "Der Akku ist leer.", "alt": []}]},
  {"id": "8", "type": "mc", "skill": "Wortschatz", "title_de": "Was macht man?", "instruction_de": "Wählen Sie das passende Verb.", "instruction_en": "Choose the verb.", "items": [
   {"q": "Eine Datei in einen anderen Ordner bringen:", "options": ["verschieben", "drucken", "anmelden"], "answer": 0, "explain": "verschieben.", "t": t("verschieben")},
   {"q": "Ein Foto zu einer E-Mail hinzufügen:", "options": ["anhängen", "aufklappen", "sichern"], "answer": 0, "explain": "anhängen.", "t": t("anhängen")},
   {"q": "Mit Passwort ins Netzwerk gehen:", "options": ["sich anmelden", "ablegen", "verbinden"], "answer": 0, "explain": "anmelden.", "t": t("anmelden")}]},
  {"id": "9", "type": "open", "skill": "Schreiben", "title_de": "Eine Anleitung", "instruction_de": "Ein Freund möchte Fotos per E-Mail schicken, weiß aber nicht wie. Schreiben Sie eine kurze Anleitung (60–80 Wörter) mit zuerst, dann, danach, zum Schluss und mindestens vier Wörtern aus dem Kapitel.", "instruction_en": "Write instructions for sending photos.",
   "items": [{"q": "So schickst du Fotos per E-Mail"}],
   "model": "Hallo Ben, das ist ganz einfach! Zuerst klappst du den Laptop auf und meldest dich mit deinem Passwort an. Dann aktivierst du das WLAN und verbindest dich mit deinem Netzwerk. Danach öffnest du dein E-Mail-Programm und schreibst eine neue E-Mail. Mit dem Büroklammer-Symbol kannst du die Fotos anhängen – sie liegen bestimmt im Ordner „Bilder“. Zum Schluss klickst du auf „Senden“. Und vergiss nicht, das Ladekabel einzustecken, dein Akku ist fast leer! Grüße, Mia"}],
 speaking_mission={"goal": "Technik-Hotline: Eine Person hat ein Problem (kein Internet, Datei weg, Drucker geht nicht), die andere hilft Schritt für Schritt. / Tech support role play.",
  "prep": ["ein Problem wählen", "Schritte überlegen"],
  "starters": ["Mein Laptop …", "Hast du schon …?", "Zuerst musst du …", "Dann …", "Klappt es jetzt?"],
  "checklist": ["I used five computer words.", "I used separable verbs correctly.", "I gave steps in order.", "I asked if it worked."], "duration": "3 Minuten"},
 review={"quiz": [{"q": "Was ist „die Tastatur“?", "a": "keyboard"}, {"q": "Artikel: ___ Laptop", "a": "der"}, {"q": "Wie sagt man „to attach a file“?", "a": "eine Datei anhängen"},
   {"q": "Wie spricht man „PDF“?", "a": "Pe-De-Ef"}, {"q": "Gegenteil von „sich anmelden“?", "a": "sich abmelden"}, {"q": "Was braucht man, wenn der Akku leer ist?", "a": "das Ladekabel"}],
  "can_do": ["I know key computer words.", "I can describe steps on a laptop.", "I can use separable computer verbs.", "I can give instructions."]},
 sprachmemo={"prompts": ["Was liegt auf Ihrem Schreibtisch?", "Wie schicken Sie Dokumente: als PDF, per Messenger oder per Post?", "Arbeiten Sie gern im Homeoffice?", "Was machen Sie, wenn Ihr Laptop nicht funktioniert?"]},
 culture_note={"title": "Homeoffice in Deutschland", "text": "Since the COVID-19 pandemic, working from home has become normal in many German jobs: about a quarter of employees work at least partly from home. Germans call it 'Homeoffice' (an English-looking word that doesn't mean the same in English) or more officially 'mobiles Arbeiten'. Employers and works councils agree on rules such as core hours and equipment; costs can be partly deducted from tax (Homeoffice-Pauschale). Data protection is taken seriously: passwords are not shared, and company data must be stored on approved drives."})
