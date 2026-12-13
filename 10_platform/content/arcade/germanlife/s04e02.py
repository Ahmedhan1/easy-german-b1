# BUILD YOUR GERMAN LIFE – Season 4, Episode 2 "A Message Misread" (Eine Nachricht, falsch verstanden)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s04e02/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 4 «Learning to Belong»; premise "Repair a group-chat misunderstanding"; focus "tone,
# clarification, apology"; hook "An old thread has a missing reply". Earlier canon kept: the course project «Lernort im
# Viertel» with Amira, Lina and Jonas (S04E01), Room 0 as the first place of learning in Haus Morgen, the round key-tag
# motif of the unnamed sender, Herr Becker as a volunteer at the centre, Sofia's café.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; Jonas's short
# message «Toll. Deine Kontakte sagen schon wieder ab.» read by Lina as irony; Lina leaving the project chat; three ways
# to repair it (seeded: Lina has no time, so Herr Becker helps on Tuesday); Frau Neumann's old note chain on the hallway
# board, whose last reply is missing; an unnamed envelope with an old note slip («Die Antwort liegt im Archiv.»).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S04_E02_"
EP = {
    "id": "s04e02", "season": 4, "episode": 2, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Eine Nachricht, falsch verstanden", "ar": "رسالة اتفهمت غلط", "en": "A Message Misread"},
    "season_title": {"de": "Dazugehören lernen", "ar": "تتعلم تبقى جزء من المكان", "en": "Learning to Belong"},
    "premise": {"de": "Ein Missverständnis im Gruppenchat klären.", "ar": "تصلّح سوء تفاهم في جروب الشات.", "en": "Clearing up a misunderstanding in the group chat."},
    "focus": {"de": "Ton, nachfragen, sich entschuldigen", "ar": "نبرة الكلام، الاستيضاح، الاعتذار", "en": "tone, clarification, apology"},
    "next": {"id": "s04e03", "de": "Die Einladung", "ar": "الدعوة", "en": "The Invitation"},
    # used only if the player has no saved life yet (normally the life of S04E01 continues)
    "start": {"day": 57, "block": 0, "money": 62000, "energy": 62, "stress": 32, "confidence": 62, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): Lina has no time for a meeting today
    "events": [{"id": "lina_no_time", "p": 0.5}],
    "focal": {"ENV_02": (50, 60)},
    "items": {
        "old_note": {"de": "Alter Zettel mit rundem Zeichen", "ar": "ورقة قديمة عليها علامة مدوّرة", "en": "Old note with a round sign", "img": A + "PROP_03"},
    },
    "people": [
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Hat die Projektgruppe verlassen", "ar": "خرجت من جروب المشروع", "en": "Has left the project group"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Hat die Nachricht geschrieben", "ar": "هو اللي كتب الرسالة", "en": "Wrote the message"},
        {"id": "amira", "img": A + "CHAR_03", "name": "Amira Haddad", "de": "Deine Projektpartnerin", "ar": "شريكتك في المشروع", "en": "Your project partner"},
        {"id": "neumann", "img": A + "CHAR_04", "name": "Frau Neumann", "de": "Nachbarin in Haus Morgen", "ar": "جارة في بيت مورجن", "en": "Neighbour in House Morgen"},
    ],
    "checklist": [
        {"id": "lina", "de": "Mit Lina sprechen", "ar": "تتكلم مع لينا", "en": "Talk to Lina"},
        {"id": "jonas", "de": "Mit Jonas sprechen", "ar": "تتكلم مع يوناس", "en": "Talk to Jonas"},
        {"id": "repair", "de": "Das Missverständnis klären", "ar": "توضّح سوء التفاهم", "en": "Clear up the misunderstanding"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "house", "x": 30, "y": 45, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"},
        {"id": "tram", "x": 55, "y": 70, "de": "Haltestelle", "ar": "محطة الترام", "en": "Tram stop"},
        {"id": "cafe", "x": 72, "y": 35, "de": "Café am Fluss", "ar": "كافيه النهر", "en": "Café by the river"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S04E02_SC01", "de": "Eine kurze Nachricht", "ar": "رسالة قصيرة", "en": "A short message"},
        {"id": "S04E02_SC02", "de": "Wie war das gemeint?", "ar": "كان قصده إيه؟", "en": "What was meant?"},
        {"id": "S04E02_SC03", "de": "Die andere Seite", "ar": "الناحية التانية", "en": "The other side"},
        {"id": "S04E02_SC04", "de": "Klären", "ar": "التوضيح", "en": "Clearing it up"},
        {"id": "S04E02_SC05", "de": "Eine Antwort fehlt", "ar": "رد ناقص", "en": "A reply is missing"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "street", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Abends, auf dem Heimweg. Jonas hat schlechte Nachrichten: Eine Frau aus Linas Kontakten hat das Interview abgesagt. Er tippt schnell.", "بالليل، في طريق الرجوع. يوناس عنده خبر وحش: ست من معارف لينا لغت الإنترفيو. بيكتب بسرعة.", "Evening, on the way home. Jonas has bad news: a woman from Lina's contacts has cancelled the interview. He types quickly."),
        ], "fx": {"learn": [{"de": "absagen", "ar": "يلغي (ميعاد)", "en": "to cancel"}, {"de": "tippen", "ar": "يكتب على الموبايل", "en": "to type"}]}},
        {"id": "message", "scene": 0, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "In der Projektgruppe steht: «Toll. Deine Kontakte sagen schon wieder ab.» Kein Gruß, kein Smiley.", "في جروب المشروع مكتوب: «حلو قوي. معارفك بيلغوا تاني.» من غير سلام، ومن غير سمايلي.", "In the project group it says: «Great. Your contacts are cancelling again.» No greeting, no smiley."),
            L("N", "Zehn Minuten später schreibt Lina: «Dann macht doch ohne mich weiter.» Danach: Lina hat die Gruppe verlassen.", "بعد عشر دقايق لينا بتكتب: «يبقى كمّلوا من غيري.» وبعدها: لينا خرجت من الجروب.", "Ten minutes later Lina writes: «Then just carry on without me.» After that: Lina has left the group."),
        ], "fx": {"stress": 3, "learn": [{"de": "die Gruppe verlassen", "ar": "يخرج من الجروب", "en": "to leave the group"}, {"de": "ohne mich", "ar": "من غيري", "en": "without me"}]}},
        {"id": "hallway", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Am nächsten Morgen, Haus Morgen, Treppenhaus. Lina steht am Schwarzen Brett, das Handy in der Hand.", "تاني يوم الصبح، بيت مورجن، السلم. لينا واقفة عند لوحة الإعلانات، والموبايل في إيدها.", "The next morning, House Morgen, the stairwell. Lina is standing at the notice board, her phone in her hand."),
        ], "fx": {"learn": [{"de": "das Schwarze Brett", "ar": "لوحة الإعلانات", "en": "notice board"}]}},
        {"id": "linatalk", "scene": 0, "kind": "talk", "img": A + "CHAR_01", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Hast du das gelesen? «Toll.» Ich suche seit Tagen Leute für die Interviews. Und dann so etwas.", "قريت ده؟ «حلو قوي.» أنا بقالي أيام بدوّر على ناس للإنترفيوهات. وفي الآخر حاجة زي دي.", "Did you read that? «Great.» I've been looking for people for the interviews for days. And then something like that."),
        ], "opts": [
            O("ask", "Wie hast du die Nachricht verstanden?", "Wie genau hast du die Nachricht verstanden?",
              "إنتي فهمتي الرسالة إزاي؟", "How did you understand the message?",
              reply=[L("LINA", "Ironisch natürlich. «Toll» heißt hier: Das ist deine Schuld.", "سخرية طبعًا. «حلو قوي» هنا معناها: ده ذنبك إنتي.", "Ironically, of course. «Great» here means: it's your fault.")],
              fx={"learn": [{"de": "Wie hast du das verstanden?", "ar": "فهمت ده إزاي؟", "en": "How did you understand that?"}, {"de": "ironisch", "ar": "بسخرية", "en": "ironic(ally)"}]}, keep=True),
            O("listen", "Das klingt wirklich unfreundlich. Ich verstehe, dass du sauer bist.", "Ehrlich gesagt klingt das wirklich unfreundlich. Ich verstehe, dass du sauer bist.",
              "ده باين فعلًا مش لطيف. أنا فاهم إنك زعلانة.", "That really does sound unfriendly. I understand that you're upset.",
              reply=[L("LINA", "Danke. Vielleicht war es nicht so gemeint. Aber so klingt es eben.", "شكرًا. يمكن ماكانش قصده كده. بس هو كده باين.", "Thanks. Maybe it wasn't meant like that. But that's how it sounds.")],
              fx={"rel": {"lina": 1}, "flags": {"heard_lina": True}, "check": {"lina": "done"},
                  "learn": [{"de": "Das klingt …", "ar": "ده باين … / ده صوته …", "en": "That sounds …"}, {"de": "sauer sein", "ar": "يكون زعلان / متضايق", "en": "to be annoyed"}]}),
            O("defend", "Jonas meint das bestimmt nicht so.", "Jonas meint das bestimmt nicht so. Er ist doch immer nett.",
              "يوناس أكيد مش قصده كده.", "Jonas surely doesn't mean it like that.",
              reply=[L("LINA", "Woher willst du das wissen? Du hast die Nachricht nicht bekommen – ich schon.", "وإنت عرفت منين؟ إنت مش اللي الرسالة جاتله – أنا اللي جاتلي.", "How would you know? You didn't get the message – I did.")],
              fx={"rel": {"lina": -1}, "flags": {"defended_jonas": True}, "check": {"lina": "done"},
                  "learn": [{"de": "Das ist nicht so gemeint.", "ar": "مش قصده كده.", "en": "It isn't meant like that."}, {"de": "bestimmt", "ar": "أكيد", "en": "surely, certainly"}]}),
        ]},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "kitchen", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Zu Hause, am Küchentisch. Noch einmal lesen, in Ruhe. Was steht da – und was nicht?", "في البيت، على ترابيزة المطبخ. تقرا تاني، على راحتك. إيه اللي مكتوب – وإيه اللي مش مكتوب؟", "At home, at the kitchen table. Read it once more, calmly. What does it say – and what doesn't it?"),
        ], "spots": [
            {"id": "phone", "x": 42, "y": 48, "w": 20, "h": 26, "de": "Das Handy", "ar": "الموبايل", "en": "The phone", "insert": A + "PROP_01",
             "lines": [L("N", "«Toll.» Im Gespräch hört man, ob es «super» heißt oder «schade». Im Chat fehlt die Stimme.", "«حلو قوي.» وإنت بتتكلم بتسمع إذا كانت معناها «جميل» ولا «خسارة». في الشات الصوت مش موجود.", "«Great.» In a conversation you can hear whether it means «super» or «what a pity». In a chat the voice is missing.")],
             "fx": {"clues": ["k_phone"], "learn": [{"de": "die Stimme, -n", "ar": "الصوت", "en": "voice"}, {"de": "schade", "ar": "خسارة", "en": "what a pity"}]}},
            {"id": "notebook", "x": 66, "y": 58, "w": 22, "h": 22, "de": "Das Heft", "ar": "الكشكول", "en": "The notebook", "insert": A + "PROP_02",
             "lines": [L("N", "Du schreibst drei Sätze auf: «Wie hast du das gemeint?» – «Ich habe es so verstanden: …» – «Das tut mir leid.»", "بتكتب تلات جمل: «كان قصدك إيه؟» – «أنا فهمتها كده: …» – «أنا آسف.»", "You write down three sentences: «What did you mean?» – «I understood it like this: …» – «I'm sorry.»")],
             "fx": {"clues": ["k_notebook"], "confidence": 2, "learn": [{"de": "Wie hast du das gemeint?", "ar": "كان قصدك إيه؟", "en": "What did you mean?"}, {"de": "Das tut mir leid.", "ar": "أنا آسف.", "en": "I'm sorry."}]}},
            {"id": "cups", "x": 18, "y": 52, "w": 22, "h": 24, "de": "Die zwei Tassen", "ar": "الكوبايتين", "en": "The two cups",
             "lines": [L("N", "Zwei Tassen von gestern. Jonas war hier, ihr habt Fragen geübt. Er war gut gelaunt und hat viel gelacht.", "كوبايتين من امبارح. يوناس كان هنا، وكنتوا بتتمرنوا على الأسئلة. كان مزاجه حلو وضحك كتير.", "Two cups from yesterday. Jonas was here, you practised questions. He was in a good mood and laughed a lot.")],
             "fx": {"clues": ["k_cups"], "learn": [{"de": "gut gelaunt", "ar": "مزاجه حلو", "en": "in a good mood"}]}},
            {"id": "window", "x": 70, "y": 6, "w": 26, "h": 36, "de": "Das Fenster", "ar": "الشباك", "en": "The window",
             "lines": [L("N", "Draußen regnet es wieder. Gestern Abend auch – Jonas hat an der Haltestelle geschrieben, im Regen, schnell.", "برّه بتمطر تاني. وامبارح بالليل كمان – يوناس كتب من المحطة، في المطر، بسرعة.", "It's raining again outside. Yesterday evening too – Jonas wrote at the tram stop, in the rain, quickly.")],
             "fx": {"clues": ["k_window"], "learn": [{"de": "Es regnet.", "ar": "بتمطر.", "en": "It's raining."}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "tram", "scene": 2, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Nachmittags an der Haltestelle. Regen auf dem Dach. Jonas wartet schon, die Kapuze auf dem Kopf.", "بعد الضهر عند المحطة. المطر على السقف. يوناس مستني، والكابيشون على راسه.", "Afternoon at the tram stop. Rain on the roof. Jonas is already waiting, his hood up."),
        ], "fx": {"learn": [{"de": "die Haltestelle, -n", "ar": "المحطة", "en": "stop (tram, bus)"}]}},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Lina ist weg aus der Gruppe? Warum denn? Ich habe doch nur geschrieben, dass die Frau abgesagt hat.", "لينا خرجت من الجروب؟ ليه بس؟ أنا كل اللي كتبته إن الست لغت.", "Lina has left the group? But why? I only wrote that the woman had cancelled."),
        ], "opts": [
            O("clarify", "Lina hat «Toll» ironisch verstanden – als Vorwurf.", "Lina hat dein «Toll» ironisch verstanden – als Vorwurf gegen sie.",
              "لينا فهمت «حلو قوي» بتاعتك بسخرية – كأنها لوم.", "Lina understood «Great» ironically – as a reproach.",
              reply=[L("JONAS", "Oh nein. Ich meinte: schade! Nicht: deine Schuld. Das ist ja ein Missverständnis.", "يا خبر. أنا كان قصدي: خسارة! مش: ذنبك. ده سوء تفاهم.", "Oh no. I meant: what a pity! Not: your fault. That's a misunderstanding.")],
              fx={"rel": {"jonas": 1}, "flags": {"told_jonas": True}, "check": {"jonas": "done"},
                  "learn": [{"de": "der Vorwurf, -¨e", "ar": "اللوم", "en": "reproach"}, {"de": "das Missverständnis, -se", "ar": "سوء التفاهم", "en": "misunderstanding"}]}),
            O("blame", "Das war wirklich unfreundlich von dir.", "Ehrlich gesagt: Das war wirklich unfreundlich von dir.",
              "ده كان فعلًا مش لطيف منك.", "That was really unfriendly of you.",
              reply=[L("JONAS", "Unfreundlich? Ich stand im Regen und war enttäuscht. Ich wollte doch niemanden ärgern …", "مش لطيف؟ أنا كنت واقف في المطر ومحبط. ماكانش قصدي أضايق حد …", "Unfriendly? I was standing in the rain and disappointed. I didn't want to upset anyone …")],
              fx={"rel": {"jonas": -1}, "stress": 2, "flags": {"blamed_jonas": True}, "check": {"jonas": "done"},
                  "learn": [{"de": "unfreundlich", "ar": "مش لطيف", "en": "unfriendly"}, {"de": "enttäuscht", "ar": "محبط", "en": "disappointed"}]}),
            O("ask", "Wie hast du die Nachricht gemeint?", "Sag mal, wie hast du die Nachricht eigentlich gemeint?",
              "كان قصدك إيه بالرسالة؟", "How did you mean the message?",
              reply=[L("JONAS", "Na, «toll» wie «schade»! Ich war enttäuscht – über die Absage, nicht über Lina.", "يعني «حلو قوي» بمعنى «خسارة»! كنت محبط – من الإلغاء، مش من لينا.", "Well, «great» as in «what a pity»! I was disappointed – about the cancellation, not about Lina.")],
              fx={"learn": [{"de": "Wie hast du das gemeint?", "ar": "كان قصدك إيه؟", "en": "How did you mean that?"}, {"de": "die Absage, -n", "ar": "الإلغاء / الاعتذار عن ميعاد", "en": "cancellation"}]}, keep=True),
        ]},
        {"id": "cafe", "scene": 2, "kind": "shot", "img": A + "ENV_05", "cam": "still", "amb": "street", "lines": [
            L("N", "Später im Café. Die Ecke am Fenster ist frei. Amira kommt gleich.", "بعدين في الكافيه. الركنة اللي عند الشباك فاضية. أميرة جاية حالًا.", "Later in the café. The corner by the window is free. Amira is coming in a moment."),
        ], "fx": {"learn": [{"de": "gleich", "ar": "حالًا / كمان شوية", "en": "in a moment"}]}},
        {"id": "amira", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("AMIRA", "Sofia, du schreibst doch viele Nachrichten mit Lieferanten. Wie macht man das, damit es freundlich klingt?", "صوفيا، إنتي بتكتبي رسايل كتير للموردين. الواحد يعمل إيه عشان الكلام يبان لطيف؟", "Sofia, you write lots of messages to suppliers. How do you do it so that it sounds friendly?"),
            L("SOFIA", "Ein Gruß am Anfang. Kleine Wörter wie «leider» oder «schade». Und wenn es schwierig wird: anrufen, nicht schreiben.", "سلام في الأول. كلمات صغيرة زي «للأسف» أو «خسارة». ولو الموضوع بقى صعب: اتصل، ماتكتبش.", "A greeting at the start. Little words like «leider» or «schade». And when it gets difficult: call, don't write."),
        ], "fx": {"rel": {"amira": 1}, "learn": [{"de": "leider", "ar": "للأسف", "en": "unfortunately"}, {"de": "anrufen", "ar": "يتصل", "en": "to call (phone)"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "ENV_04", "amb": "street", "lines": [
            L("N", "Am Dienstag ist Projekttreffen im Gruppenraum. Lina fehlt in der Gruppe. Was schlägst du vor?", "التلات فيه اجتماع للمشروع في أوضة المجموعات. لينا مش في الجروب. تقترح إيه؟", "On Tuesday there's a project meeting in the group room. Lina is missing from the group. What do you suggest?"),
        ], "opts": [
            {"id": "meet", "img": A + "ACT_01", "de": "Lina und Jonas sollen sich treffen und reden", "ar": "لينا ويوناس يتقابلوا ويتكلموا", "en": "Lina and Jonas should meet and talk",
             "x": {"de": "Du lädst beide an deinen Küchentisch ein. Persönlich ist schwieriger – aber ehrlicher.", "ar": "بتعزم الاتنين على ترابيزة مطبخك. وش لوش أصعب – بس أصدق.", "en": "You invite both of them to your kitchen table. In person is harder – but more honest."},
             "fx": {"rel": {"lina": 1, "jonas": 1}, "flags": {"repair_meet": True}, "check": {"repair": "done"},
                    "learn": [{"de": "persönlich", "ar": "وش لوش / شخصيًا", "en": "in person"}, {"de": "sich treffen", "ar": "يتقابلوا", "en": "to meet"}]}},
            {"id": "voice", "img": A + "PROP_01", "de": "Jonas soll eine Sprachnachricht schicken", "ar": "يوناس يبعت فويس", "en": "Jonas should send a voice message",
             "x": {"de": "Mit Stimme klingt eine Entschuldigung anders. Schnell und einfach – aber nicht von Angesicht zu Angesicht.", "ar": "الاعتذار بالصوت بيبان غير. سريع وسهل – بس مش وش لوش.", "en": "An apology sounds different with a voice. Quick and easy – but not face to face."},
             "fx": {"rel": {"jonas": 1}, "flags": {"repair_voice": True}, "check": {"repair": "done"},
                    "learn": [{"de": "die Sprachnachricht, -en", "ar": "الفويس / رسالة صوتية", "en": "voice message"}, {"de": "die Entschuldigung, -en", "ar": "الاعتذار", "en": "apology"}]}},
            {"id": "wait", "img": A + "ENV_03", "de": "Abwarten – die beiden klären das selbst", "ar": "تستنى – الاتنين هيحلوها لوحدهم", "en": "Wait – the two of them will sort it out themselves",
             "x": {"de": "Du mischst dich nicht ein. Das ist bequem – aber das Projekt wartet nicht.", "ar": "مش هتدخّل. ده مريح – بس المشروع مش هيستنى.", "en": "You don't get involved. That's comfortable – but the project won't wait."},
             "fx": {"stress": 5, "rel": {"amira": -1}, "flags": {"repair_wait": True}, "check": {"repair": "done"},
                    "learn": [{"de": "abwarten", "ar": "يستنى ويشوف", "en": "to wait and see"}, {"de": "sich einmischen", "ar": "يتدخّل", "en": "to get involved, interfere"}]},
             "show": {"stress": "+5"}},
        ]},
        {"id": "kitchenmeet", "scene": 3, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "when": {"repair_meet": True, "nev": "lina_no_time"}, "lines": [
            L("N", "Am Abend sitzen Lina und Jonas an deinem Küchentisch. Erst ist es still. Dann fragst du: «Wie habt ihr das verstanden?»", "بالليل لينا ويوناس قاعدين على ترابيزة مطبخك. في الأول سكوت. بعدين بتسأل: «إنتوا فهمتوها إزاي؟»", "In the evening Lina and Jonas are sitting at your kitchen table. At first it's quiet. Then you ask: «How did you understand it?»"),
        ], "fx": {"learn": [{"de": "still", "ar": "ساكت / هادي", "en": "quiet, silent"}]}},
        {"id": "groupmeet", "scene": 3, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "when": {"repair_meet": True, "ev": "lina_no_time"}, "lines": [
            L("N", "Lina hat heute keine Zeit. Also am Dienstag, im Gruppenraum. Herr Becker hat zugehört und hilft.", "لينا معندهاش وقت النهارده. يبقى التلات، في أوضة المجموعات. هير بيكر سمع وبيساعد.", "Lina has no time today. So on Tuesday, in the group room. Herr Becker has been listening and helps."),
            L("BECKER", "Eine Regel: Jeder sagt zuerst, wie er es verstanden hat. Dann, wie er es gemeint hat. Keiner unterbricht.", "قاعدة واحدة: كل واحد يقول الأول فهمها إزاي. وبعدين كان قصده إيه. ومحدش يقاطع.", "One rule: everyone first says how they understood it. Then how they meant it. Nobody interrupts."),
        ], "fx": {"rel": {"becker": 1}, "flags": {"becker_helped": True},
                  "learn": [{"de": "unterbrechen", "ar": "يقاطع", "en": "to interrupt"}, {"de": "zuerst … dann …", "ar": "الأول … وبعدين …", "en": "first … then …"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "repair", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("JONAS", "Lina, es tut mir leid. Ich meinte «schade», nicht «deine Schuld». Ich war enttäuscht – über die Absage.", "لينا، أنا آسف. كان قصدي «خسارة»، مش «ذنبك». كنت محبط – من الإلغاء.", "Lina, I'm sorry. I meant «what a pity», not «your fault». I was disappointed – about the cancellation.", when={"repair_meet": True}),
            L("LINA", "Und ich hätte nachfragen sollen, statt die Gruppe zu verlassen. Also: Ich bin wieder dabei.", "وأنا كان لازم أسأل، بدل ما أخرج من الجروب. يعني: أنا راجعة معاكم.", "And I should have asked instead of leaving the group. So: I'm back in.", when={"repair_meet": True}),
            L("N", "Abends kommt eine Sprachnachricht von Jonas an Lina. Eine Stunde später ist Lina wieder in der Gruppe: «Okay. Mit Stimme klingt das ganz anders.»", "بالليل يوناس بيبعت فويس للينا. بعد ساعة لينا رجعت الجروب: «ماشي. بالصوت باينة مختلفة خالص.»", "In the evening Jonas sends Lina a voice message. An hour later Lina is back in the group: «Okay. With a voice it sounds completely different.»", when={"repair_voice": True}),
            L("N", "Drei Tage lang passiert nichts. Am Dienstag fehlt Lina. Erst als Amira beide anruft, reden sie – und Lina kommt zurück.", "تلات أيام مفيش حاجة بتحصل. التلات لينا مش موجودة. لحد ما أميرة اتصلت بالاتنين، اتكلموا – ولينا رجعت.", "For three days nothing happens. On Tuesday Lina is missing. Only when Amira calls them both do they talk – and Lina comes back.", when={"repair_wait": True}),
        ], "fx": {"flags": {"group_back": True}, "learn": [{"de": "Es tut mir leid.", "ar": "أنا آسف.", "en": "I'm sorry."}, {"de": "wieder dabei sein", "ar": "يرجع يشارك", "en": "to be back in"}]},
           "fx_if": [
            {"when": {"repair_wait": True}, "fx": {"journal": {"de": "Ich habe gewartet, und die Gruppe hat drei Tage verloren. Nächstes Mal frage ich früher nach.", "ar": "استنيت، والجروب ضيّع تلات أيام. المرة الجاية هسأل بدري.", "en": "I waited, and the group lost three days. Next time I'll ask sooner."}}},
        ]},
        {"id": "board", "scene": 4, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Später im Treppenhaus. Frau Neumann pinnt einen Zettel an das Brett und lächelt: «Früher haben wir uns hier so geschrieben. Langsam – aber man hat nachgedacht.»", "بعدين على السلم. فراو نويمان بتعلّق ورقة على اللوحة وبتبتسم: «زمان كنا بنكتب لبعض كده هنا. ببطء – بس الواحد كان بيفكّر.»", "Later in the stairwell. Frau Neumann pins a note to the board and smiles: «In the old days we wrote to each other like this here. Slowly – but people thought first.»"),
        ], "fx": {"learn": [{"de": "der Zettel, -", "ar": "الورقة الصغيرة", "en": "slip of paper, note"}, {"de": "nachdenken", "ar": "يفكّر", "en": "to think (it over)"}]}},
        {"id": "neumann", "scene": 4, "kind": "shot", "img": A + "CHAR_04", "cam": "still", "amb": "street", "lines": [
            L("NEUMANN", "Ich habe noch alte Zettel von diesem Brett, in einer Mappe. Einer fragt: «Wer hat den Schlüssel für Raum null?» Darunter: «Ich frage nach. Antwort folgt.»", "لسه عندي ورق قديم من اللوحة دي، في ملف. واحدة فيهم بتسأل: «مين معاه مفتاح أوضة صفر؟» وتحتها: «هسأل. والرد جاي.»", "I still have old notes from this board, in a folder. One asks: «Who has the key for Room 0?» Below it: «I'll ask. Reply to follow.»"),
            L("NEUMANN", "Aber eine Antwort gibt es nicht. Der nächste Zettel fehlt.", "بس مفيش رد. الورقة اللي بعدها ناقصة.", "But there's no reply. The next note is missing."),
        ], "fx": {"rel": {"neumann": 1}, "clues": ["missing_reply"], "learn": [{"de": "Antwort folgt.", "ar": "الرد جاي.", "en": "Reply to follow."}, {"de": "fehlen", "ar": "يكون ناقص", "en": "to be missing"}]}},
        {"id": "envelope", "scene": 4, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Nachts, unter deiner Tür: ein Umschlag ohne Namen, mit dem runden Zeichen. Darin ein alter, gelber Zettel – dasselbe Papier wie in Frau Neumanns Mappe.", "بالليل، تحت بابك: ظرف من غير اسم، عليه العلامة المدوّرة. جواه ورقة قديمة صفرا – نفس الورق اللي في ملف فراو نويمان.", "At night, under your door: an envelope with no name, with the round sign. Inside, an old yellow note – the same paper as in Frau Neumann's folder."),
            L("N", "Darauf nur ein Satz: «Die Antwort liegt im Archiv.»", "مكتوب عليها جملة واحدة بس: «الرد موجود في الأرشيف.»", "On it, just one sentence: «The reply is in the archive.»"),
        ], "fx": {"inv": ["+old_note"], "flags": {"hook_s04e02": True},
                  "learn": [{"de": "das Archiv, -e", "ar": "الأرشيف", "en": "archive"}, {"de": "derselbe / dasselbe", "ar": "نفس الـ", "en": "the same"}],
                  "journal": {"de": "Ein Missverständnis im Chat: «Toll» klang ironisch. Und eine alte Zettel-Kette über Raum 0: «Antwort folgt» – aber die Antwort fehlt. Im Umschlag: «Die Antwort liegt im Archiv.»", "ar": "سوء تفاهم في الشات: «حلو قوي» بانت سخرية. وسلسلة ورق قديمة عن أوضة 0: «الرد جاي» – بس الرد ناقص. وفي الظرف: «الرد موجود في الأرشيف.»", "en": "A misunderstanding in the chat: «Great» sounded ironic. And an old chain of notes about Room 0: «Reply to follow» – but the reply is missing. In the envelope: «The reply is in the archive.»"}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_02"},
    ],
}
