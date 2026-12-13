# BUILD YOUR GERMAN LIFE – Season 1, Episode 2 "A Room of Your Own" (Ein Zimmer für dich)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s01e02/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag).
#
# Canon (package): premise "Inspect the room and report a pre-existing issue"; focus "furniture, condition,
# polite requests"; hook "A scratched label reads M-0". Characters as in CHARACTER_BIBLE.csv: Lina Weber (neighbour,
# learns to delegate), Frau Neumann (formal Sie, trust through clear communication), Jonas Richter (learns
# reliability), Sofia Keller (café owner, first appearance).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the three
# defects (window that does not close, wobbly chair, dripping tap), the handover form («Übergabeprotokoll»), the
# fictional deposit, the hardware shop, Frau Neumann asking the player to keep the old key until she has checked the
# old house files (keeps the season canon: the key with tag 0 stays with the player), the label on the back of the desk.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S01_E02_"
EP = {
    "id": "s01e02", "season": 1, "episode": 2, "cefr": "A1.2–A2.1", "minutes": 15,
    "title": {"de": "Ein Zimmer für dich", "ar": "أوضة ليك", "en": "A Room of Your Own"},
    "season_title": {"de": "Ein Ort zum Anfangen", "ar": "مكان للبداية", "en": "A Place to Begin"},
    "premise": {"de": "Das Zimmer prüfen und einen alten Schaden melden.", "ar": "تفحص الأوضة وتبلّغ عن عيب قديم.", "en": "Inspect the room and report a pre-existing issue."},
    "focus": {"de": "Möbel, Zustand, höfliche Bitten", "ar": "العفش، الحالة، الطلبات بأدب", "en": "furniture, condition, polite requests"},
    "next": {"id": "s01e03", "de": "Der erste Morgen", "ar": "أول صباح", "en": "The First Morning"},
    # used only if the player has no saved life yet (normally the life of episode 1 continues)
    "start": {"day": 2, "block": 0, "money": 42000, "energy": 60, "stress": 35, "confidence": 32, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the hardware shop has the part on offer
    "events": [{"id": "shop_offer", "p": 0.5}],
    "focal": {"ACT_01": (30, 35), "ACT_02": (55, 35), "ACT_03": (40, 35), "CHAR_01": (78, 30), "CHAR_02": (55, 30), "CHAR_03": (45, 35),
              "CHAR_04": (60, 35), "CINE_01": (55, 50), "CINE_02": (55, 50), "ENV_01": (50, 55), "ENV_02": (45, 50), "ENV_03": (40, 50),
              "ENV_04": (55, 55), "ENV_05": (45, 50), "PROP_01": (45, 55), "PROP_02": (65, 60), "PROP_03": (35, 65), "PROP_04": (55, 60)},
    "items": {
        "old_key": {"de": "Alter Schlüssel mit Anhänger „0“", "ar": "مفتاح قديم عليه رقم „0“", "en": "Old key with tag “0”"},
        "protocol": {"de": "Übergabeprotokoll (Kopie)", "ar": "محضر الاستلام (نسخة)", "en": "Handover report (copy)", "img": A + "PROP_02"},
        "screws": {"de": "Schrauben und Holzleim", "ar": "مسامير وغرا خشب", "en": "Screws and wood glue"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Nachbarin von gegenüber", "ar": "الجارة اللي قصادك", "en": "Neighbour across the hall"},
        {"id": "jonas", "img": A + "CHAR_03", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "neumann", "img": A + "CHAR_01", "name": "Frau Neumann", "de": "Hausverwalterin", "ar": "مديرة العمارة", "en": "Building manager"},
        {"id": "sofia", "img": A + "CHAR_04", "name": "Sofia Keller", "de": "Café an der Ecke", "ar": "صاحبة الكافيه اللي على الناصية", "en": "Café on the corner"},
    ],
    "checklist": [
        {"id": "inspect", "de": "Das Zimmer genau ansehen", "ar": "تبص على الأوضة كويس", "en": "Look at the room carefully"},
        {"id": "report", "de": "Schäden melden", "ar": "تبلّغ عن العيوب", "en": "Report the damage"},
        {"id": "protocol", "de": "Übergabeprotokoll unterschreiben", "ar": "تمضي محضر الاستلام", "en": "Sign the handover report"},
        {"id": "return_key", "de": "Mit Frau Neumann über den alten Schlüssel sprechen", "ar": "تكلم فراو نويمان عن المفتاح القديم", "en": "Talk to Frau Neumann about the old key"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 46, "y": 46, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "Haus Morgen"},
        {"id": "shop", "x": 24, "y": 70, "de": "Baumarkt", "ar": "محل العدة", "en": "Hardware shop"},
        {"id": "cafe", "x": 78, "y": 30, "de": "Café an der Ecke", "ar": "الكافيه اللي على الناصية", "en": "Café on the corner"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Beträge und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S01E02_SC01", "de": "Der erste Blick", "ar": "أول نظرة", "en": "First look"},
        {"id": "S01E02_SC02", "de": "Was ist kaputt?", "ar": "إيه اللي بايظ؟", "en": "What is broken?"},
        {"id": "S01E02_SC03", "de": "Lina und Frau Neumann", "ar": "لينا وفراو نويمان", "en": "Lina and Frau Neumann"},
        {"id": "S01E02_SC04", "de": "Was machst du?", "ar": "هتعمل إيه؟", "en": "What do you do?"},
        {"id": "S01E02_SC05", "de": "M-0", "ar": "M-0", "en": "M-0"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "morning", "scene": 0, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "room", "lines": [
            L("N", "Montag, sieben Uhr. Die Sonne kommt durch das große Fenster.", "يوم الاتنين، الساعة سبعة. الشمس داخلة من الشباك الكبير.", "Monday, seven o'clock. The sun comes in through the big window."),
            L("N", "Dein erster Morgen im eigenen Zimmer. Ein Bett, ein Tisch, ein Schrank.", "أول صباح ليك في أوضتك. سرير، وترابيزة، ودولاب.", "Your first morning in your own room. A bed, a table, a wardrobe."),
        ]},
        {"id": "view", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "right", "amb": "street", "lines": [
            L("N", "Vom Fenster aus siehst du die Dächer von Rheinstadt.", "من الشباك بتشوف أسطح راينشتات.", "From the window you can see the roofs of Rheinstadt."),
        ], "hot": {"id": "roofs", "x": 30, "y": 20, "w": 40, "h": 35, "de": "Die Dächer", "ar": "الأسطح", "en": "The roofs",
                   "lines": [L("N", "Rote Dächer, ein Kirchturm, Hügel. Irgendwo da unten ist das Café an der Ecke.", "أسطح حمرا، وبرج كنيسة، وتلال. في حتة تحت هناك الكافيه اللي على الناصية.", "Red roofs, a church tower, hills. Somewhere down there is the café on the corner.")],
                   "fx": {"learn": [{"de": "das Dach, die Dächer", "ar": "السطح، الأسطح", "en": "roof, roofs"}]}}},
        {"id": "room", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "room", "lines": [
            L("N", "Jonas hat gestern gesagt: „Schau dir alles genau an. Am Mittwoch kommt Frau Neumann mit dem Protokoll.“", "يوناس قال امبارح: „بص على كل حاجة كويس. يوم الأربع فراو نويمان جاية بالمحضر.“", "Jonas said yesterday: “Look at everything carefully. Frau Neumann is coming with the report on Wednesday.”"),
            L("N", "Aber vielleicht kommt sie früher. Was funktioniert hier – und was nicht?", "بس يمكن تيجي بدري. إيه اللي شغال هنا – وإيه اللي لأ؟", "But maybe she'll come earlier. What works here – and what doesn't?"),
        ], "fx": {"check": {"inspect": "open"}, "learn": [{"de": "das Zimmer", "ar": "الأوضة", "en": "room"}, {"de": "funktionieren", "ar": "يشتغل", "en": "to work (function)"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "explore", "scene": 1, "kind": "explore", "img": A + "ENV_01", "amb": "room", "need": 3, "lines": [
            L("N", "Schau dir die Möbel an. Was ist in Ordnung? Was ist kaputt?", "بص على العفش. إيه اللي تمام؟ وإيه اللي بايظ؟", "Look at the furniture. What is fine? What is broken?"),
        ], "spots": [
            {"id": "window", "x": 33, "y": 4, "w": 26, "h": 46, "de": "Fenster", "ar": "الشباك", "en": "Window", "insert": A + "PROP_04",
             "lines": [L("N", "Das Fenster schließt nicht richtig. Es zieht. Und die Heizung darunter bleibt kalt.", "الشباك مش بيتقفل كويس. فيه هوا داخل. والدفاية اللي تحته فاضلة ساقعة.", "The window doesn't close properly. There's a draught. And the radiator below it stays cold.")],
             "fx": {"clues": ["defect_window"], "learn": [{"de": "Das Fenster schließt nicht.", "ar": "الشباك مش بيتقفل.", "en": "The window doesn't close."}, {"de": "die Heizung", "ar": "الدفاية / التدفئة", "en": "heating, radiator"}, {"de": "Es zieht.", "ar": "فيه تيار هوا.", "en": "There's a draught."}],
                    "journal": {"de": "Fenster: schließt nicht richtig, es zieht. Heizung darunter: kalt.", "ar": "الشباك: مش بيتقفل كويس، فيه هوا. الدفاية اللي تحته: ساقعة.", "en": "Window: doesn't close properly, draughty. Radiator below: cold."}}},
            {"id": "chair", "x": 58, "y": 48, "w": 20, "h": 32, "de": "Stuhl und Tisch", "ar": "الكرسي والترابيزة", "en": "Chair and table", "insert": A + "PROP_03",
             "lines": [L("N", "Der Stuhl ist alt. Ein Bein wackelt. Der Tisch hat Kratzer – die waren schon da.", "الكرسي قديم. رجل منه بتتهز. والترابيزة فيها خدوش – كانت موجودة من قبل.", "The chair is old. One leg wobbles. The table has scratches – they were already there.")],
             "fx": {"clues": ["defect_chair"], "learn": [{"de": "Das Bein wackelt.", "ar": "الرجل بتتهز.", "en": "The leg wobbles."}, {"de": "der Kratzer, -", "ar": "الخدش", "en": "scratch"}],
                    "journal": {"de": "Stuhl: ein Bein wackelt. Tisch: alte Kratzer (nicht von mir).", "ar": "الكرسي: رجل بتتهز. الترابيزة: خدوش قديمة (مش مني).", "en": "Chair: one leg wobbles. Table: old scratches (not mine)."}}},
            {"id": "wardrobe", "x": 80, "y": 18, "w": 19, "h": 70, "de": "Schrank", "ar": "الدولاب", "en": "Wardrobe",
             "lines": [L("N", "Der Schrank ist groß und alt. Die Tür klemmt ein bisschen, aber sie geht auf.", "الدولاب كبير وقديم. الباب بيعلّق شوية، بس بيتفتح.", "The wardrobe is big and old. The door sticks a bit, but it opens.")],
             "fx": {"learn": [{"de": "der Schrank", "ar": "الدولاب", "en": "wardrobe"}, {"de": "Die Tür klemmt.", "ar": "الباب بيعلّق.", "en": "The door sticks."}]}},
            {"id": "bed", "x": 12, "y": 55, "w": 36, "h": 30, "de": "Bett", "ar": "السرير", "en": "Bed",
             "lines": [L("N", "Das Bett ist bequem. Die Matratze ist neu. Alles in Ordnung.", "السرير مريح. المرتبة جديدة. كله تمام.", "The bed is comfortable. The mattress is new. Everything is fine.")],
             "fx": {"learn": [{"de": "bequem", "ar": "مريح", "en": "comfortable"}, {"de": "in Ordnung", "ar": "تمام / سليم", "en": "fine, in order"}]}},
            {"id": "bath", "x": 64, "y": 84, "w": 16, "h": 14, "inv": True, "de": "Das Bad nebenan", "ar": "الحمام اللي جنبك", "en": "The bathroom next door", "insert": A + "ENV_03",
             "lines": [L("N", "Im Bad tropft der Wasserhahn. Tropf, tropf, tropf – die ganze Nacht.", "في الحمام الحنفية بتنقط. نقطة، نقطة، نقطة – طول الليل.", "In the bathroom the tap drips. Drip, drip, drip – all night long.")],
             "fx": {"clues": ["defect_tap"], "learn": [{"de": "Der Wasserhahn tropft.", "ar": "الحنفية بتنقط.", "en": "The tap drips."}, {"de": "das Bad", "ar": "الحمام", "en": "bathroom"}],
                    "journal": {"de": "Bad: Der Wasserhahn tropft.", "ar": "الحمام: الحنفية بتنقط.", "en": "Bathroom: the tap drips."}}},
        ]},
        {"id": "kitchen", "scene": 1, "kind": "shot", "img": A + "ENV_02", "cam": "left", "amb": "room", "lines": [
            L("N", "In der Küche riecht es nach Kaffee. Jonas ist schon wach – das ist neu.", "في المطبخ ريحة قهوة. يوناس صاحي بدري – ودي حاجة جديدة.", "The kitchen smells of coffee. Jonas is already awake – that's new."),
        ], "fx": {"check": {"inspect": "done"}, "time": 1}},
        {"id": "jonasmorning", "scene": 1, "kind": "talk", "img": A + "CHAR_03", "who": "jonas", "amb": "room", "lines": [
            L("JONAS", "Morgen! Und, hast du gut geschlafen? Ist alles okay mit dem Zimmer?", "صباح الخير! ها، نمت كويس؟ الأوضة كلها تمام؟", "Morning! So, did you sleep well? Is everything okay with the room?"),
        ], "opts": [
            O("list", "Nicht ganz. Das Fenster, der Stuhl und der Wasserhahn sind kaputt.", "Nicht ganz: Das Fenster schließt nicht, ein Stuhlbein wackelt und der Wasserhahn tropft.",
              "مش أوي. الشباك والكرسي والحنفية بايظين.", "Not quite. The window, the chair and the tap are broken.",
              reply=[L("JONAS", "Oh, das Fenster. Das war schon bei meinem alten Mitbewohner so. Das musst du unbedingt melden.", "آه، الشباك. ده كان كده من أيام شريكي القديم. لازم تبلّغ عنه.", "Oh, the window. It was already like that with my old flatmate. You really have to report that.")],
              fx={"rel": {"jonas": 1}, "flags": {"told_jonas": True}, "learn": [{"de": "melden", "ar": "يبلّغ", "en": "to report"}]}),
            O("why", "Warum muss ich das melden?", "Warum ist es so wichtig, das jetzt schon zu melden?", "ليه لازم أبلّغ؟", "Why do I have to report it?", keep=True,
              reply=[L("JONAS", "Wegen der Kaution. Was nicht im Protokoll steht, musst du beim Auszug vielleicht bezahlen.", "عشان التأمين. اللي مش مكتوب في المحضر ممكن تدفعه لما تسيب الأوضة.", "Because of the deposit. Anything not in the report you might have to pay for when you move out.")],
              fx={"learn": [{"de": "die Kaution", "ar": "التأمين (اللي بيتدفع مقدم)", "en": "deposit"}, {"de": "das Protokoll", "ar": "المحضر", "en": "report, record"}]}),
            O("fine", "Ja, alles gut. Danke!", "Ja, eigentlich ist alles gut, danke.", "آه، كله تمام. شكرًا!", "Yes, all good. Thanks!",
              reply=[L("JONAS", "Super. Aber schau trotzdem noch mal genau hin, bevor du etwas unterschreibst.", "حلو. بس بص تاني كويس قبل ما تمضي على أي حاجة.", "Great. But take another close look before you sign anything.")],
              fx={"flags": {"said_fine": True}}),
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "linadoor", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "room", "sfx": "knock", "lines": [
            L("LINA", "Hallo! Darf ich kurz reinkommen? Frau Neumann ist unten. Sie kommt gleich hoch – heute schon, nicht am Mittwoch.", "أهلًا! ممكن أدخل ثانية؟ فراو نويمان تحت. هتطلع دلوقتي – النهارده، مش يوم الأربع.", "Hi! May I come in for a moment? Frau Neumann is downstairs. She's coming up soon – today already, not on Wednesday."),
            L("LINA", "Oh, das Fenster. Das kenne ich. Der Griff dreht sich, aber das Fenster bleibt offen.", "آه، الشباك. أنا عارفاه. المقبض بيلف، بس الشباك بيفضل مفتوح.", "Oh, the window. I know that. The handle turns, but the window stays open."),
        ], "fx": {"flags": {"lina_visit": True}, "learn": [{"de": "Darf ich …?", "ar": "ممكن …؟ (أستأذن)", "en": "May I …?"}, {"de": "der Griff", "ar": "المقبض", "en": "handle"}]}},
        {"id": "linatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "lina", "amb": "room", "lines": [
            L("LINA", "Ich habe leider nicht viel Zeit. Ich organisiere das Hoffest am Samstag – und alles bleibt an mir hängen.", "للأسف معنديش وقت كتير. أنا بنظم حفلة الحوش يوم السبت – وكل حاجة واقعة عليّا.", "Unfortunately I don't have much time. I'm organising the courtyard party on Saturday – and everything ends up on my plate."),
        ], "opts": [
            O("help_me", "Kannst du mir beim Protokoll helfen?", "Könntest du mir kurz helfen, die Schäden aufzuschreiben?", "ممكن تساعديني في المحضر؟", "Can you help me with the report?",
              reply=[L("LINA", "Klar. Schreib einfach: Was ist kaputt? Wo? Seit wann? Und mach Fotos.", "أكيد. اكتب بس: إيه اللي بايظ؟ فين؟ من إمتى؟ وصوّر.", "Sure. Just write: what is broken? Where? Since when? And take photos.")],
              fx={"rel": {"lina": 1}, "flags": {"lina_tip": True}, "confidence": 1, "learn": [{"de": "aufschreiben", "ar": "يكتب / يدوّن", "en": "to write down"}, {"de": "Seit wann?", "ar": "من إمتى؟", "en": "Since when?"}]}),
            O("offer", "Soll ich dir am Samstag helfen?", "Wenn du möchtest, kann ich dir am Samstag beim Hoffest helfen.", "تحبي أساعدك يوم السبت؟", "Shall I help you on Saturday?",
              reply=[L("LINA", "Echt? Das wäre toll. Ich muss lernen, Aufgaben abzugeben. Du kannst die Stühle tragen!", "بجد؟ ده هيبقى جميل. لازم أتعلم أوزّع الشغل. ممكن تشيل الكراسي!", "Really? That would be great. I have to learn to hand tasks over. You can carry the chairs!")],
              fx={"rel": {"lina": 3}, "flags": {"helps_hoffest": True}, "learn": [{"de": "Soll ich …?", "ar": "تحب أ…؟", "en": "Shall I …?"}, {"de": "das Hoffest", "ar": "حفلة الحوش", "en": "courtyard party"}]}),
            O("slow", "Wie bitte? Was ist ein Hoffest?", "Entschuldigung, was genau ist ein Hoffest?", "نعم؟ يعني إيه Hoffest؟", "Sorry? What is a Hoffest?", keep=True,
              reply=[L("LINA_SLOW", "Ein Fest im Hof. Alle Nachbarn kommen. Es gibt Kuchen und Musik.", "حفلة في الحوش. كل الجيران بييجوا. فيه كيك ومزيكا.", "A party in the courtyard. All the neighbours come. There's cake and music.")],
              fx={"confidence": 1, "learn": [{"de": "Was ist …?", "ar": "يعني إيه …؟", "en": "What is …?"}]}),
        ]},
        {"id": "neumanncomes", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "still", "amb": "room", "lines": [
            L("NEUMANN", "Guten Morgen! Entschuldigen Sie, dass ich so früh komme. Ich habe heute Nachmittag keine Zeit.", "صباح الخير! متأسفة إني جاية بدري كده. بعد الضهر معنديش وقت.", "Good morning! Sorry for coming so early. I don't have time this afternoon."),
            L("NEUMANN", "Ich habe das Übergabeprotokoll dabei. Wir gehen zusammen durch das Zimmer.", "معايا محضر الاستلام. هنلف في الأوضة سوا.", "I have the handover report with me. We'll go through the room together."),
        ], "fx": {"check": {"report": "open", "protocol": "open"}, "learn": [{"de": "das Übergabeprotokoll", "ar": "محضر الاستلام", "en": "handover report"}]}},
        {"id": "neumanntalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "neumann", "amb": "room", "lines": [
            L("NEUMANN", "Ist Ihnen etwas aufgefallen? Gibt es Schäden?", "لاحظت أي حاجة؟ فيه عيوب؟", "Have you noticed anything? Is there any damage?"),
        ], "opts": [
            O("polite", "Ja, leider. Könnten Sie bitte das Fenster reparieren lassen? Es schließt nicht.", "Ja, leider. Das Fenster schließt nicht richtig. Wäre es möglich, das reparieren zu lassen?",
              "أيوه، للأسف. ممكن حضرتك تخلي حد يصلّح الشباك؟ مش بيتقفل.", "Yes, unfortunately. Could you please have the window repaired? It doesn't close.",
              reply=[L("NEUMANN", "Natürlich. Danke, dass Sie das gleich sagen. Ich schreibe es auf und rufe den Handwerker an.", "طبعًا. شكرًا إنك قلت على طول. هكتبه وهكلّم الصنايعي.", "Of course. Thank you for saying so right away. I'll write it down and call the tradesman.")],
              fx={"rel": {"neumann": 2}, "confidence": 2, "flags": {"reported_window": True}, "check": {"report": "done"},
                  "learn": [{"de": "Könnten Sie bitte …?", "ar": "ممكن حضرتك … لو سمحت؟", "en": "Could you please …?"}, {"de": "reparieren lassen", "ar": "يخلي حد يصلّح", "en": "to have something repaired"}]}),
            O("rude", "Das Fenster ist kaputt. Machen Sie das!", "Das Fenster ist kaputt, das müssen Sie machen.", "الشباك بايظ. صلّحيه!", "The window is broken. Fix it!", keep=True, model=False,
              reply=[L("NEUMANN", "Hm. Ich höre Sie. Aber so spricht man im Haus Morgen nicht miteinander. Was genau ist das Problem?", "همم. سامعاك. بس في بيت مورجن مش بنكلم بعض كده. إيه المشكلة بالظبط؟", "Hm. I hear you. But that's not how we talk to each other in Haus Morgen. What exactly is the problem?")],
              fx={"rel": {"neumann": -1}, "learn": [{"de": "Könnten Sie … ? (statt: Machen Sie …!)", "ar": "ممكن حضرتك …؟ (بدل: اعملي …!)", "en": "Could you …? (instead of: Do …!)"}]}),
            O("key", "Und hier ist der alte Schlüssel mit der Null.", "Außerdem wollte ich Ihnen den alten Schlüssel mit dem Anhänger „0“ zeigen.", "ودي المفتاح القديم اللي عليه صفر.", "And here is the old key with the zero.", keep=True,
              when={"nflag": "key_talked"},
              reply=[L("NEUMANN", "Ah ja. Merkwürdig. Bitte behalten Sie ihn noch. Ich sehe in den alten Unterlagen nach, zu welcher Tür er gehört.", "آه صح. غريب. خليه معاك لسه لو سمحت. هدوّر في الورق القديم عشان أعرف هو بتاع أنهي باب.", "Ah yes. Strange. Please keep it for now. I'll look in the old files to see which door it belongs to.")],
              fx={"flags": {"key_talked": True}, "check": {"return_key": "done"}, "rel": {"neumann": 1},
                  "journal": {"de": "Frau Neumann kennt den Schlüssel mit der Null nicht. Ich soll ihn behalten. Sie sieht in den alten Unterlagen nach.", "ar": "فراو نويمان ما تعرفش المفتاح اللي عليه صفر. قالتلي أخليه معايا. هتدوّر في الورق القديم.", "en": "Frau Neumann doesn't know the key with the zero. I'm to keep it. She'll check the old files."},
                  "learn": [{"de": "behalten", "ar": "يحتفظ بـ", "en": "to keep"}, {"de": "die Unterlagen (Pl.)", "ar": "الورق / المستندات", "en": "documents, files"}]}),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_02", "amb": "room", "lines": [
            L("N", "Frau Neumann hält dir das Protokoll hin. Das Fenster steht schon drin. Was machst du mit dem Rest?", "فراو نويمان بتمدّلك المحضر. الشباك مكتوب فيه خلاص. هتعمل إيه في الباقي؟", "Frau Neumann holds out the report. The window is already on it. What do you do about the rest?"),
        ], "opts": [
            {"id": "all", "img": A + "PROP_02", "de": "Alles ins Protokoll schreiben", "ar": "تكتب كل حاجة في المحضر", "en": "Put everything in the report",
             "x": {"de": "Stuhl, Kratzer und Wasserhahn dazuschreiben. Dauert länger, aber deine Kaution ist sicher.", "ar": "تضيف الكرسي والخدوش والحنفية. هياخد وقت أطول، بس تأمينك في أمان.", "en": "Add the chair, the scratches and the tap. Takes longer, but your deposit is safe."},
             "fx": {"time": 1, "energy": -5, "confidence": 3, "rel": {"neumann": 1}, "flags": {"protocol_full": True}, "check": {"protocol": "done", "report": "done"}, "inv": ["+protocol"]}},
            {"id": "diy", "img": A + "PROP_03", "de": "Den Stuhl selbst reparieren", "ar": "تصلّح الكرسي بنفسك", "en": "Repair the chair yourself",
             "x": {"de": "Schrauben und Leim im Baumarkt kaufen. Das kostet Geld und Kraft. Der Rest steht nicht im Protokoll.", "ar": "تشتري مسامير وغرا من محل العدة. ده بياخد فلوس ومجهود. والباقي مش مكتوب في المحضر.", "en": "Buy screws and glue at the hardware shop. That costs money and energy. The rest isn't in the report."},
             "fx": {"time": 1, "energy": -10, "confidence": 2, "flags": {"diy_chair": True, "protocol_partial": True}, "check": {"protocol": "done"}, "inv": ["+protocol"]},
             "show": {"money": "9,90–12,50", "energy": "−10"}},
            {"id": "jonas", "img": A + "ENV_02", "de": "Jonas um Hilfe bitten", "ar": "تطلب مساعدة يوناس", "en": "Ask Jonas for help",
             "x": {"de": "Jonas hat Werkzeug. Kostet nichts – wenn er Wort hält. Alles kommt ins Protokoll.", "ar": "يوناس عنده عدة. مش هيكلف حاجة – لو وفّى بكلامه. وكل حاجة هتتكتب في المحضر.", "en": "Jonas has tools. Costs nothing – if he keeps his word. Everything goes into the report."},
             "fx": {"time": 1, "rel": {"jonas": 2}, "flags": {"asked_jonas": True, "protocol_full": True}, "check": {"protocol": "done", "report": "done"}, "inv": ["+protocol"]},
             "plus": {"when": {"jonas_promise_key": True}, "fx": {"rel": {"jonas": 1}, "confidence": 1}, "de": "Jonas hat gestern etwas versprochen. Heute hält er Wort.", "ar": "يوناس وعد امبارح بحاجة. والنهارده بيوفي بوعده.", "en": "Jonas promised something yesterday. Today he keeps his word."}},
            {"id": "later", "img": A + "CINE_01", "de": "Später machen", "ar": "تعملها بعدين", "en": "Do it later",
             "x": {"de": "Nur das Fenster bleibt im Protokoll. Keine Zeit, kein Geld – aber ein offenes Risiko für die Kaution.", "ar": "الشباك بس اللي في المحضر. مفيش وقت ولا فلوس – بس فيه خطر على التأمين.", "en": "Only the window stays in the report. No time, no money – but an open risk for the deposit."},
             "fx": {"stress": 5, "flags": {"protocol_later": True}, "check": {"protocol": "open"},
                    "deadline": {"id": "protocol", "day": 4, "block": 2, "de": "Übergabeprotokoll ergänzen und unterschreiben", "ar": "تكمّل محضر الاستلام وتمضيه", "en": "Complete and sign the handover report"}}},
        ]},
        # everything in the report
        {"id": "signall", "scene": 3, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "room", "when": {"protocol_full": True}, "lines": [
            L("NEUMANN", "Stuhlbein wackelt, Kratzer am Tisch, Wasserhahn tropft. So, das steht jetzt alles drin.", "رجل الكرسي بتتهز، خدوش في الترابيزة، الحنفية بتنقط. كده، كله مكتوب.", "Chair leg wobbles, scratches on the table, tap drips. There, it's all written down now."),
            L("NEUMANN", "Bitte unterschreiben Sie hier. Die Kopie ist für Sie.", "لو سمحت امضي هنا. النسخة دي ليك.", "Please sign here. The copy is for you."),
        ], "fx": {"learn": [{"de": "Bitte unterschreiben Sie hier.", "ar": "امضي هنا لو سمحت.", "en": "Please sign here."}, {"de": "die Kopie", "ar": "النسخة", "en": "copy"}],
                  "journal": {"de": "Übergabeprotokoll unterschrieben: Fenster, Stuhl, Kratzer am Tisch, Wasserhahn. Kopie bei mir.", "ar": "مضيت محضر الاستلام: الشباك، الكرسي، خدوش الترابيزة، الحنفية. النسخة معايا.", "en": "Handover report signed: window, chair, table scratches, tap. I have the copy."}}},
        # Jonas helps
        {"id": "jonashelps", "scene": 3, "kind": "shot", "img": A + "ENV_02", "cam": "left", "amb": "room", "when": {"asked_jonas": True}, "lines": [
            L("JONAS", "Werkzeug? Klar, ich hab einen Kasten unter der Spüle. Gib mir zehn Minuten.", "عدة؟ أكيد، عندي صندوق تحت الحوض. اديني عشر دقايق.", "Tools? Sure, I've got a box under the sink. Give me ten minutes."),
            L("JONAS", "So. Der Stuhl wackelt nicht mehr. Und ich war sogar pünktlich!", "كده. الكرسي مبقاش بيتهز. وكمان جيت في ميعادي!", "There. The chair doesn't wobble any more. And I was even on time!"),
        ], "fx": {"learn": [{"de": "das Werkzeug", "ar": "العدة", "en": "tools"}, {"de": "pünktlich", "ar": "في الميعاد", "en": "on time"}]}},
        # do it yourself: the hardware shop (price depends on the seeded offer)
        {"id": "shop", "scene": 3, "kind": "talk", "img": A + "PROP_03", "who": "verk", "amb": "street", "when": {"diy_chair": True}, "lines": [
            L("VERK", "Guten Tag! Kann ich Ihnen helfen?", "أهلًا! أقدر أساعدك؟", "Good afternoon! Can I help you?"),
            L("VERK", "Heute im Angebot: das Reparaturset für Möbel, neun Taler neunzig.", "عرض النهارده: طقم تصليح العفش، ٩٫٩٠ تالر.", "On offer today: the furniture repair kit, nine thalers ninety.", when={"ev": "shop_offer"}),
        ], "opts": [
            O("ask", "Ich brauche Schrauben und Holzleim für einen Stuhl, bitte.", "Ich bräuchte Schrauben und Holzleim, um ein wackliges Stuhlbein zu reparieren.",
              "محتاج مسامير وغرا خشب لكرسي لو سمحت.", "I need screws and wood glue for a chair, please.",
              reply=[L("VERK", "Gern. Zusammen zwölf Taler fünfzig.", "حاضر. مع بعض ١٢٫٥٠ تالر.", "Sure. Together that's twelve thalers fifty.", when={"nev": "shop_offer"}),
                     L("VERK", "Dann nehmen Sie das Set aus dem Angebot. Neun Taler neunzig.", "يبقى خد الطقم اللي في العرض. ٩٫٩٠ تالر.", "Then take the kit on offer. Nine thalers ninety.", when={"ev": "shop_offer"})],
              fx={"inv": ["+screws"], "confidence": 2, "price": {"base": 1250, "shop_offer": 990},
                  "learn": [{"de": "Ich brauche …", "ar": "أنا محتاج …", "en": "I need …"}, {"de": "die Schraube, -n", "ar": "المسمار (القلاووظ)", "en": "screw"}]}),
            O("which", "Was empfehlen Sie?", "Was würden Sie mir für ein wackliges Stuhlbein empfehlen?", "حضرتك تنصحني بإيه؟", "What do you recommend?", keep=True,
              reply=[L("VERK", "Leim und zwei lange Schrauben. Der Leim muss eine Nacht trocknen.", "غرا ومسمارين طوال. والغرا لازم ينشف ليلة.", "Glue and two long screws. The glue has to dry overnight.")],
              fx={"learn": [{"de": "empfehlen", "ar": "ينصح بـ", "en": "to recommend"}, {"de": "trocknen", "ar": "ينشف", "en": "to dry"}]}),
        ]},
        {"id": "repaired", "scene": 3, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "room", "when": {"diy_chair": True}, "lines": [
            L("N", "Am Abend reparierst du den Stuhl. Er wackelt nicht mehr. Aber Kratzer und Wasserhahn stehen nicht im Protokoll.", "بالليل بتصلّح الكرسي. مبقاش بيتهز. بس الخدوش والحنفية مش مكتوبين في المحضر.", "In the evening you repair the chair. It doesn't wobble any more. But the scratches and the tap aren't in the report."),
        ], "fx": {"journal": {"de": "Stuhl selbst repariert. Kratzer am Tisch und Wasserhahn stehen NICHT im Protokoll.", "ar": "صلّحت الكرسي بنفسي. خدوش الترابيزة والحنفية مش مكتوبين في المحضر.", "en": "Repaired the chair myself. Table scratches and tap are NOT in the report."}}},
        # later: recovery route, the form stays with the player until Thursday
        {"id": "laterform", "scene": 3, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "room", "when": {"protocol_later": True}, "lines": [
            L("NEUMANN", "Gut. Ich lasse Ihnen das Formular hier. Bitte geben Sie es mir bis Donnerstag zurück – ergänzt und unterschrieben.", "ماشي. هسيبلك الورقة هنا. لو سمحت رجّعهالي لحد يوم الخميس – كاملة وممضية.", "Fine. I'll leave the form with you. Please give it back to me by Thursday – completed and signed."),
        ], "fx": {"learn": [{"de": "bis Donnerstag", "ar": "لحد يوم الخميس", "en": "by Thursday"}, {"de": "ergänzen", "ar": "يكمّل", "en": "to complete, add to"}],
                  "journal": {"de": "Das Protokoll muss bis Donnerstag ergänzt und unterschrieben bei Frau Neumann sein.", "ar": "المحضر لازم يكون كامل وممضي عند فراو نويمان لحد الخميس.", "en": "The report must be completed, signed and back with Frau Neumann by Thursday."}}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "desk", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "room", "lines": [
            L("LINA", "Warte mal. Hinten am Tisch ist etwas. Ein kleines Metallschild.", "استنى. فيه حاجة ورا الترابيزة. يافطة معدن صغيرة.", "Wait a moment. There's something on the back of the table. A small metal plate."),
        ]},
        {"id": "label", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "room", "overlay": {"x": 47, "y": 52, "t": "M-0", "rot": -6}, "lines": [
            L("N", "Das Schild ist zerkratzt. Man kann nur noch zwei Zeichen lesen: M und Null.", "اليافطة مخدوشة. مش باين منها غير حرفين: M وصفر.", "The plate is scratched. You can only read two characters: M and zero."),
            L("LINA", "M-0? Vielleicht stand der Tisch früher woanders. Unten im Haus, im alten Raum?", "M-0؟ يمكن الترابيزة دي كانت في حتة تانية زمان. تحت في البيت، في الأوضة القديمة؟", "M-0? Maybe the table used to be somewhere else. Downstairs in the house, in the old room?"),
        ], "fx": {"clues": ["label_m0"], "flags": {"hook_s01e02": True},
                  "journal": {"de": "Hinten am Tisch: ein Metallschild „M-0“. Null – wie der alte Schlüssel. M wie Morgen?", "ar": "ورا الترابيزة: يافطة معدن „M-0“. صفر – زي المفتاح القديم. M زي Morgen؟", "en": "On the back of the table: a metal plate “M-0”. Zero – like the old key. M for Morgen?"},
                  "learn": [{"de": "das Schild, -er", "ar": "اليافطة", "en": "sign, plate"}, {"de": "früher", "ar": "زمان", "en": "in the past"}]}},
        {"id": "notice", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "hall", "lines": [
            L("N", "Im Flur hängen Zettel am Brett. Hoffest, Waschplan, eine Wohnung zu vermieten.", "في الطرقة ورق متعلق على اللوحة. حفلة الحوش، جدول الغسيل، شقة للإيجار.", "In the hallway there are notes on the board. Courtyard party, laundry rota, a flat to rent."),
            L("N", "Ein Zettel ist neu. Kein Name. Nur eine Zeichnung: ein Schlüssel.", "فيه ورقة جديدة. من غير اسم. رسمة بس: مفتاح.", "One note is new. No name. Just a drawing: a key."),
        ], "fx": {"clues": ["notice_key"]}},
        {"id": "cafe", "scene": 4, "kind": "talk", "img": A + "CHAR_04", "who": "sofia", "amb": "street", "lines": [
            L("SOFIA", "Hallo! Du bist bestimmt die neue Person bei Jonas. Ich bin Sofia. Lina hat schon von dir erzählt. Was darf’s sein?", "أهلًا! أكيد إنت الساكن الجديد عند يوناس. أنا صوفيا. لينا حكتلي عنك. تحب تاخد إيه؟", "Hi! You must be the new person at Jonas's. I'm Sofia. Lina has already told me about you. What can I get you?"),
        ], "opts": [
            O("coffee", "Einen Kaffee, bitte.", "Ich hätte gern einen Kaffee mit Milch, bitte.", "قهوة لو سمحتي.", "A coffee, please.",
              reply=[L("SOFIA", "Kommt sofort. Zwei Taler achtzig. Und willkommen im Viertel!", "حالًا. ٢٫٨٠ تالر. وأهلًا بيك في الحي!", "Coming right up. Two thalers eighty. And welcome to the neighbourhood!")],
              fx={"energy": 10, "rel": {"sofia": 1}, "flags": {"met_sofia": True}, "price": {"base": 280}, "learn": [{"de": "Kommt sofort.", "ar": "حالًا.", "en": "Coming right up."}]}),
            O("water", "Nur ein Glas Wasser, bitte.", "Für mich bitte nur ein Glas Leitungswasser.", "كوباية مية بس لو سمحتي.", "Just a glass of water, please.",
              reply=[L("SOFIA", "Gern, das ist umsonst. Und wenn du mal Hilfe brauchst – hier hört man alles zuerst.", "حاضر، دي ببلاش. ولو احتجت مساعدة في أي وقت – هنا بنسمع كل حاجة الأول.", "Sure, that's free. And if you ever need help – you hear everything here first.")],
              fx={"energy": 3, "rel": {"sofia": 1}, "flags": {"met_sofia": True}, "learn": [{"de": "umsonst", "ar": "ببلاش", "en": "free of charge"}]}),
            O("ask", "Kennen Sie das Schild „M-0“?", "Darf ich etwas fragen? Sagt Ihnen „M-0“ etwas?", "تعرفي اليافطة „M-0“؟", "Do you know the plate “M-0”?", when={"hook_s01e02": True},
              reply=[L("SOFIA", "M-0 … Das habe ich lange nicht gehört. Früher gab es im Haus Morgen einen Treffpunkt. Aber frag lieber Frau Neumann.", "M-0 … بقالي كتير ما سمعتش ده. زمان كان فيه مكان للقاء في بيت مورجن. بس الأحسن تسأل فراو نويمان.", "M-0 … I haven't heard that in a long time. There used to be a meeting place in Haus Morgen. But you'd better ask Frau Neumann.")],
              fx={"rel": {"sofia": 2}, "flags": {"met_sofia": True, "sofia_m0": True}, "clues": ["m0_meeting_place"],
                  "journal": {"de": "Sofia (Café): Früher gab es im Haus Morgen einen Treffpunkt. Mehr will sie nicht sagen.", "ar": "صوفيا (الكافيه): زمان كان فيه مكان للقاء في بيت مورجن. ومش عايزة تقول أكتر.", "en": "Sofia (café): there used to be a meeting place in Haus Morgen. She won't say more."},
                  "learn": [{"de": "Sagt Ihnen … etwas?", "ar": "تعرف حضرتك …؟", "en": "Does … mean anything to you?"}]}),
        ]},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "CINE_02"},
    ],
}
