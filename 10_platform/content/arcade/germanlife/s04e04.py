# BUILD YOUR GERMAN LIFE – Season 4, Episode 4 "The House Meeting" (Die Hausversammlung)
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s04e04/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 4 «Learning to Belong»; premise "Take part in a house meeting"; focus "opinions, turn-taking,
# compromise"; hook "Old house rules included Room 0". Earlier canon kept: Haus Morgen, Frau Neumann, Room 0 in the
# cellar as the first place of learning, the round tag of those who helped in the learning room (S04E03), the course
# project, the homework help at the centre (Herr Becker), Lina, Jonas, Amira, Sofia.
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line; the agenda (laundry
# room, common room, other business); Frau Neumann chairing; Amira's proposal of a learning corner in the common room for
# the homework help; Jonas living above it and worried about noise; three outcomes (fixed times – seeded: a tie, so a
# trial month; a trial month; postponing); the old house rules with a paragraph on Room 0 that was never removed.

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S04_E04_"
EP = {
    "id": "s04e04", "season": 4, "episode": 4, "cefr": "A2.2", "minutes": 15,
    "title": {"de": "Die Hausversammlung", "ar": "اجتماع السكان", "en": "The House Meeting"},
    "season_title": {"de": "Dazugehören lernen", "ar": "تتعلم تبقى جزء من المكان", "en": "Learning to Belong"},
    "premise": {"de": "Bei der Hausversammlung mitreden – und einen Kompromiss finden.", "ar": "تشارك في اجتماع السكان – وتلاقي حل وسط.", "en": "Having a say at the house meeting – and finding a compromise."},
    "focus": {"de": "Meinungen, sich zu Wort melden, Kompromisse", "ar": "الآراء، إنك تاخد دورك في الكلام، الحلول الوسط", "en": "opinions, turn-taking, compromise"},
    "next": {"id": "s04e05", "de": "Eine Stimme für das Projekt", "ar": "صوت للمشروع", "en": "A Voice for the Project"},
    # used only if the player has no saved life yet (normally the life of S04E03 continues)
    "start": {"day": 68, "block": 0, "money": 62000, "energy": 62, "stress": 32, "confidence": 64, "housing": "shared_room", "employment": "two_jobs",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo", "apron", "badge", "old_rota", "payslip", "meeting_card", "project_plan", "second_key", "old_note", "invitation"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): the vote on fixed times ends in a tie
    "events": [{"id": "vote_tie", "p": 0.5}],
    "focal": {"ENV_01": (50, 55)},
    "items": {
        "house_rules": {"de": "Kopie der alten Hausordnung", "ar": "نسخة من لايحة البيت القديمة", "en": "Copy of the old house rules", "img": A + "PROP_01"},
    },
    "people": [
        {"id": "neumann", "img": A + "CHAR_03", "name": "Frau Neumann", "de": "Leitet die Versammlung", "ar": "بتدير الاجتماع", "en": "Chairs the meeting"},
        {"id": "jonas", "img": A + "CHAR_02", "name": "Jonas Richter", "de": "Wohnt über dem Gemeinschaftsraum", "ar": "ساكن فوق أوضة السكان", "en": "Lives above the common room"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Hat einen Vorschlag", "ar": "عندها اقتراح", "en": "Has a proposal"},
        {"id": "lina", "img": A + "CHAR_01", "name": "Lina Weber", "de": "Schreibt das Protokoll", "ar": "بتكتب المحضر", "en": "Takes the minutes"},
    ],
    "checklist": [
        {"id": "turn", "de": "Sich zu Wort melden", "ar": "تاخد دورك في الكلام", "en": "Ask to speak"},
        {"id": "opinion", "de": "Die eigene Meinung sagen", "ar": "تقول رأيك", "en": "Say what you think"},
        {"id": "compromise", "de": "Einen Kompromiss vorschlagen", "ar": "تقترح حل وسط", "en": "Propose a compromise"},
    ],
    "map": {"img": A + "UI_02", "places": [
        {"id": "courtyard", "x": 30, "y": 65, "de": "Innenhof", "ar": "الحوش", "en": "Courtyard"},
        {"id": "common", "x": 55, "y": 40, "de": "Gemeinschaftsraum", "ar": "أوضة السكان", "en": "Common room"},
        {"id": "cellar", "x": 75, "y": 70, "de": "Keller", "ar": "البدروم", "en": "Cellar"}]},
    "checkimg": A + "UI_01",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S04E04_SC01", "de": "Einladung zur Versammlung", "ar": "دعوة للاجتماع", "en": "Notice of the meeting"},
        {"id": "S04E04_SC02", "de": "Die Waschküche", "ar": "أوضة الغسيل", "en": "The laundry room"},
        {"id": "S04E04_SC03", "de": "Wer hat das Wort?", "ar": "الدور على مين؟", "en": "Who has the floor?"},
        {"id": "S04E04_SC04", "de": "Der Kompromiss", "ar": "الحل الوسط", "en": "The compromise"},
        {"id": "S04E04_SC05", "de": "Paragraf sieben", "ar": "البند سبعة", "en": "Paragraph seven"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "courtyard", "scene": 0, "kind": "shot", "img": A + "ENV_04", "cam": "push", "amb": "street", "lines": [
            L("N", "Haus Morgen, Innenhof, Dämmerung. An der Haustür hängt ein Zettel: «Hausversammlung, Donnerstag, 19 Uhr, Gemeinschaftsraum. Alle sind eingeladen.»", "بيت مورجن، الحوش، المغرب. على باب البيت ورقة: «اجتماع السكان، الخميس، الساعة ٧، أوضة السكان. الكل معزوم.»", "House Morgen, the courtyard, dusk. A note hangs on the front door: «House meeting, Thursday, 7 pm, common room. Everyone is invited.»"),
        ], "fx": {"learn": [{"de": "die Hausversammlung, -en", "ar": "اجتماع السكان", "en": "house meeting"}, {"de": "der Innenhof, -¨e", "ar": "الحوش", "en": "courtyard"}]}},
        {"id": "stairs", "scene": 0, "kind": "shot", "img": A + "ENV_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Im Treppenhaus die Tagesordnung: Erstens: die Waschküche. Zweitens: der Gemeinschaftsraum. Drittens: Verschiedenes.", "على السلم جدول الأعمال: أولًا: أوضة الغسيل. تانيًا: أوضة السكان. تالتًا: مواضيع تانية.", "In the stairwell, the agenda: first, the laundry room. Second, the common room. Third, any other business."),
            L("AMIRA", "Punkt zwei ist meine Idee! Eine Lernecke für die Kinder von der Hausaufgabenhilfe. Im Zentrum ist es zu voll.", "النقطة التانية دي فكرتي! ركن للمذاكرة للعيال بتوع مساعدة الواجبات. المركز زحمة قوي.", "Item two is my idea! A learning corner for the children from the homework help. The centre is too full."),
        ], "fx": {"learn": [{"de": "die Tagesordnung, -en", "ar": "جدول الأعمال", "en": "agenda"}, {"de": "erstens, zweitens, drittens", "ar": "أولًا، تانيًا، تالتًا", "en": "first, second, third"}, {"de": "Verschiedenes", "ar": "مواضيع تانية / ما يستجد", "en": "any other business"}]}},
        {"id": "arrival", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Donnerstag, kurz vor sieben. Lina und Jonas kommen mit Papieren über den Hof.", "الخميس، قبل سبعة بشوية. لينا ويوناس جايين في الحوش ومعاهم ورق.", "Thursday, shortly before seven. Lina and Jonas come across the courtyard with papers."),
            L("JONAS", "Ich wohne direkt über dem Gemeinschaftsraum. Kinder, jeden Tag … ich weiß nicht.", "أنا ساكن فوق أوضة السكان على طول. عيال، كل يوم … مش عارف.", "I live right above the common room. Children, every day … I don't know."),
        ], "fx": {"learn": [{"de": "direkt über", "ar": "فوق على طول", "en": "right above"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "laundry", "scene": 1, "kind": "explore", "img": A + "ENV_03", "amb": "street", "need": 3, "lines": [
            L("N", "Vor der Versammlung gehst du schnell in die Waschküche. Punkt eins – was ist hier eigentlich das Problem?", "قبل الاجتماع بتنزل بسرعة أوضة الغسيل. النقطة الأولى – إيه المشكلة هنا أصلًا؟", "Before the meeting you pop into the laundry room. Item one – what's actually the problem here?"),
        ], "spots": [
            {"id": "machines", "x": 8, "y": 40, "w": 40, "h": 42, "de": "Die Waschmaschinen", "ar": "الغسالات", "en": "The washing machines",
             "lines": [L("N", "Drei Maschinen, eine ist kaputt. Daneben ein alter Plan, ganz unklar: Wer wäscht wann?", "تلات غسالات، واحدة بايظة. وجنبهم جدول قديم مش واضح خالص: مين يغسل إمتى؟", "Three machines, one is broken. Next to them an old schedule, completely unclear: who washes when?")],
             "fx": {"clues": ["k_machines"], "learn": [{"de": "kaputt", "ar": "بايظ", "en": "broken"}, {"de": "Wer wäscht wann?", "ar": "مين يغسل إمتى؟", "en": "Who washes when?"}]}},
            {"id": "basket", "x": 52, "y": 60, "w": 22, "h": 26, "de": "Der Wäschekorb", "ar": "سبت الغسيل", "en": "The laundry basket",
             "lines": [L("N", "Ein Korb mit nasser Wäsche, seit gestern. Ein Zettel daran: «Bitte abholen!» Mit drei Ausrufezeichen.", "سبت فيه غسيل مبلول، من امبارح. وعليه ورقة: «من فضلك تعالى خده!» بتلات علامات تعجب.", "A basket of wet laundry, since yesterday. A note on it: «Please collect!» With three exclamation marks.")],
             "fx": {"clues": ["k_basket"], "learn": [{"de": "abholen", "ar": "ييجي ياخد", "en": "to collect"}, {"de": "nass", "ar": "مبلول", "en": "wet"}]}},
            {"id": "keyhook", "x": 78, "y": 22, "w": 16, "h": 24, "de": "Das Schlüsselbrett", "ar": "لوحة المفاتيح", "en": "The key board", "insert": A + "PROP_02",
             "lines": [L("N", "Der Schlüssel für die Waschküche hängt an einem runden Schild – ohne Zeichen. Früher hatte jeder Raum so ein Schild, sagt man.", "مفتاح أوضة الغسيل متعلق في تاج مدوّر – من غير علامة. بيقولوا زمان كل أوضة كان ليها تاج زي ده.", "The key for the laundry room hangs on a round tag – without a sign. They say every room used to have a tag like that.")],
             "fx": {"clues": ["k_keyhook"], "learn": [{"de": "das Schlüsselbrett, -er", "ar": "لوحة المفاتيح", "en": "key board"}, {"de": "früher", "ar": "زمان", "en": "in the past"}]}},
            {"id": "door", "x": 56, "y": 8, "w": 18, "h": 46, "de": "Die Tür zum Keller", "ar": "باب البدروم", "en": "The door to the cellar",
             "lines": [L("N", "Hinter der Waschküche geht der Kellergang weiter. Irgendwo da hinten: Raum null.", "ورا أوضة الغسيل طرقة البدروم بتكمّل. في حتة هناك ورا: أوضة صفر.", "Behind the laundry room the cellar corridor continues. Somewhere back there: Room 0.")],
             "fx": {"clues": ["k_door"], "learn": [{"de": "der Gang, -¨e", "ar": "الطرقة / الممر", "en": "corridor"}]}},
        ]},
        # ---------------- SC03 character interaction ----------------
        {"id": "commonroom", "scene": 2, "kind": "shot", "img": A + "ENV_01", "cam": "right", "amb": "street", "lines": [
            L("N", "Der Gemeinschaftsraum ist voll. Stühle im Kreis, Wasser, Kekse. Frau Neumann leitet die Versammlung. Lina schreibt das Protokoll.", "أوضة السكان مليانة. كراسي في دايرة، ومية، وبسكوت. فراو نويمان بتدير الاجتماع. لينا بتكتب المحضر.", "The common room is full. Chairs in a circle, water, biscuits. Frau Neumann chairs the meeting. Lina takes the minutes."),
        ], "fx": {"learn": [{"de": "das Protokoll, -e", "ar": "المحضر", "en": "minutes (of a meeting)"}, {"de": "leiten", "ar": "يدير", "en": "to chair, lead"}]}},
        {"id": "turns", "scene": 2, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Bitte melden Sie sich, wenn Sie etwas sagen möchten. Einer spricht, die anderen hören zu. Herr Richter, bitte.", "من فضلكم ارفعوا إيدكم لو عايزين تقولوا حاجة. واحد يتكلم، والباقي يسمعوا. هير ريشتر، اتفضل.", "Please raise your hand if you'd like to say something. One person speaks, the others listen. Herr Richter, please."),
            L("JONAS", "Die Lernecke ist eine gute Idee. Aber ich wohne direkt darüber, und ich arbeite oft nachts. Ich brauche nachmittags Ruhe.", "ركن المذاكرة فكرة حلوة. بس أنا ساكن فوقه على طول، وبشتغل كتير بالليل. محتاج هدوء بعد الضهر.", "The learning corner is a good idea. But I live right above it, and I often work at night. I need quiet in the afternoon."),
        ], "fx": {"learn": [{"de": "sich melden", "ar": "يرفع إيده (عشان يتكلم)", "en": "to raise one's hand"}, {"de": "zuhören", "ar": "يسمع / ينصت", "en": "to listen"}]}},
        {"id": "neumanntalk", "scene": 2, "kind": "talk", "img": A + "CHAR_03", "who": "neumann", "amb": "street", "lines": [
            L("N", "Du willst auch etwas sagen. Jonas spricht noch.", "إنت كمان عايز تقول حاجة. يوناس لسه بيتكلم.", "You want to say something too. Jonas is still speaking."),
        ], "opts": [
            O("wait", "Darf ich auch etwas dazu sagen?", "Entschuldigung, darf ich auch etwas dazu sagen?",
              "(ترفع إيدك وتستنى) ممكن أقول حاجة أنا كمان؟", "(raise your hand and wait) May I say something about that too?",
              reply=[L("NEUMANN", "Natürlich. Sie sind als Nächstes dran. Bitte.", "طبعًا. إنت اللي عليه الدور. اتفضل.", "Of course. You're next. Please.")],
              fx={"rel": {"neumann": 1}, "flags": {"took_turn": True}, "check": {"turn": "done"},
                  "learn": [{"de": "Darf ich etwas dazu sagen?", "ar": "ممكن أقول حاجة في الموضوع ده؟", "en": "May I say something about that?"}, {"de": "als Nächstes dran sein", "ar": "يكون عليه الدور", "en": "to be next"}]}),
            O("interrupt", "Moment, das stimmt so nicht!", "Moment mal, das stimmt so aber nicht!",
              "استنى، الكلام ده مش مظبوط!", "Hang on, that's not right!",
              reply=[L("NEUMANN", "Bitte nicht unterbrechen. Sie kommen gleich dran.", "من فضلك ماتقاطعش. دورك جاي حالًا.", "Please don't interrupt. Your turn is coming.")],
              fx={"rel": {"neumann": -1, "jonas": -1}, "stress": 2, "flags": {"interrupted": True}, "check": {"turn": "done"},
                  "learn": [{"de": "unterbrechen", "ar": "يقاطع", "en": "to interrupt"}, {"de": "drankommen", "ar": "ييجي دوره", "en": "to have one's turn"}]}),
            O("ask", "Lina, wie läuft das hier – muss man sich melden?", "Lina, wie läuft das hier eigentlich – muss man sich vorher melden?",
              "(بصوت واطي للينا) الدنيا ماشية إزاي هنا – لازم ترفع إيدك؟", "(quietly to Lina) How does it work here – do you have to raise your hand?",
              reply=[L("LINA", "Ja. Hand heben, warten, bis Frau Neumann dich aufruft. Dann sprichst du.", "أيوه. ترفع إيدك، وتستنى لحد ما فراو نويمان تناديك. وبعدين تتكلم.", "Yes. Raise your hand, wait until Frau Neumann calls on you. Then you speak.")],
              fx={"learn": [{"de": "aufrufen", "ar": "ينادي على حد", "en": "to call on someone"}]}, keep=True),
        ]},
        {"id": "jonastalk", "scene": 2, "kind": "talk", "img": A + "CHAR_02", "who": "jonas", "amb": "street", "lines": [
            L("JONAS", "Ich bin nicht gegen die Kinder. Aber jeden Nachmittag Lärm unter mir – das geht nicht.", "أنا مش ضد العيال. بس دوشة كل يوم بعد الضهر تحتي – ماينفعش.", "I'm not against the children. But noise below me every afternoon – that won't work."),
        ], "opts": [
            O("partly", "Da hast du recht. Aber vielleicht nicht jeden Tag – nur zweimal pro Woche?", "Da hast du recht, jeden Tag ist zu viel. Aber vielleicht nur zweimal pro Woche?",
              "عندك حق. بس يمكن مش كل يوم – مرتين في الأسبوع بس؟", "You're right. But maybe not every day – only twice a week?",
              reply=[L("JONAS", "Zweimal … darüber kann man reden.", "مرتين … ده ممكن نتكلم فيه.", "Twice … we can talk about that.")],
              fx={"rel": {"jonas": 1}, "flags": {"heard_jonas": True}, "check": {"opinion": "done"},
                  "learn": [{"de": "Da hast du recht.", "ar": "عندك حق.", "en": "You're right."}, {"de": "zweimal pro Woche", "ar": "مرتين في الأسبوع", "en": "twice a week"}]}),
            O("disagree", "Das sehe ich anders. Die Kinder brauchen einen Platz.", "Das sehe ich anders. Die Kinder brauchen einen ruhigen Platz zum Lernen.",
              "أنا شايفها غير كده. العيال محتاجين مكان.", "I see it differently. The children need a place.",
              reply=[L("JONAS", "Und ich brauche meinen Schlaf. Auch das ist wichtig.", "وأنا محتاج أنام. ودي كمان حاجة مهمة.", "And I need my sleep. That's important too.")],
              fx={"rel": {"jonas": -1}, "confidence": 2, "flags": {"disagreed_jonas": True}, "check": {"opinion": "done"},
                  "learn": [{"de": "Das sehe ich anders.", "ar": "أنا شايفها غير كده.", "en": "I see it differently."}, {"de": "Meiner Meinung nach …", "ar": "في رأيي …", "en": "In my opinion …"}]}),
            O("ask", "Was genau stört dich – der Lärm oder die Uhrzeit?", "Was genau stört dich – der Lärm an sich oder die Uhrzeit?",
              "إيه بالظبط اللي مضايقك – الدوشة ولا الميعاد؟", "What exactly bothers you – the noise or the time of day?",
              reply=[L("JONAS", "Die Uhrzeit. Bis drei schlafe ich. Danach ist es mir egal.", "الميعاد. أنا بنام لحد تلاتة. بعدها مش فارقة معايا.", "The time. I sleep until three. After that I don't mind.")],
              fx={"learn": [{"de": "stören", "ar": "يضايق / يزعج", "en": "to bother, disturb"}, {"de": "Das ist mir egal.", "ar": "مش فارقة معايا.", "en": "I don't mind."}]}, keep=True),
        ]},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_04", "amb": "street", "lines": [
            L("NEUMANN", "Wir haben zwei Meinungen gehört. Hat jemand einen Vorschlag, mit dem alle leben können?", "سمعنا رأيين. حد عنده اقتراح الكل يقدر يعيش بيه؟", "We've heard two opinions. Does anyone have a proposal everyone can live with?"),
        ], "opts": [
            {"id": "times", "img": A + "ACT_02", "de": "«Lernecke dienstags und donnerstags, 15 bis 18 Uhr – sonst Ruhe.»", "ar": "«ركن المذاكرة التلات والخميس، من ٣ لـ ٦ – وغير كده هدوء.»", "en": "«Learning corner Tuesdays and Thursdays, 3 to 6 pm – quiet otherwise.»",
             "x": {"de": "Ein klarer Kompromiss: zwei Nachmittage, nach Jonas' Schlaf. Darüber wird abgestimmt.", "ar": "حل وسط واضح: يومين بعد الضهر، بعد نوم يوناس. وهيحصل تصويت عليه.", "en": "A clear compromise: two afternoons, after Jonas has slept. There will be a vote on it."},
             "fx": {"rel": {"jonas": 1, "amira": 1}, "flags": {"rule_times": True}, "check": {"compromise": "done"},
                    "learn": [{"de": "der Kompromiss, -e", "ar": "الحل الوسط", "en": "compromise"}, {"de": "abstimmen", "ar": "يصوّت", "en": "to vote"}]}},
            {"id": "trial", "img": A + "ACT_03", "de": "«Wir probieren es einen Monat – dann entscheiden wir neu.»", "ar": "«نجرّبها شهر – وبعدين نقرر من جديد.»", "en": "«Let's try it for a month – then we decide again.»",
             "x": {"de": "Ein Probemonat: Niemand muss sich jetzt festlegen. Aber die Regeln sind noch offen.", "ar": "شهر تجربة: محدش لازم يلتزم دلوقتي. بس القواعد لسه مش محددة.", "en": "A trial month: nobody has to commit now. But the rules are still open."},
             "fx": {"rel": {"amira": 1}, "stress": -2, "flags": {"rule_trial": True}, "check": {"compromise": "done"},
                    "learn": [{"de": "der Probemonat, -e", "ar": "شهر تجربة", "en": "trial month"}, {"de": "sich festlegen", "ar": "يلتزم بقرار", "en": "to commit oneself"}]},
             "show": {"stress": "−2"}},
            {"id": "postpone", "img": A + "ENV_01", "de": "«Lieber heute nichts entscheiden – beim nächsten Mal.»", "ar": "«الأحسن مانقررش حاجة النهارده – المرة الجاية.»", "en": "«Better not decide anything today – next time.»",
             "x": {"de": "Kein Streit heute. Aber die Kinder warten, und Amira ist enttäuscht.", "ar": "مفيش خناق النهارده. بس العيال مستنيين، وأميرة زعلانة.", "en": "No argument today. But the children are waiting, and Amira is disappointed."},
             "fx": {"rel": {"amira": -1}, "stress": 3, "flags": {"rule_postpone": True}, "check": {"compromise": "done"},
                    "learn": [{"de": "verschieben", "ar": "يأجّل", "en": "to postpone"}, {"de": "enttäuscht", "ar": "محبط / زعلان", "en": "disappointed"}]},
             "show": {"stress": "+3"}},
        ]},
        {"id": "vote", "scene": 3, "kind": "shot", "img": A + "ACT_02", "cam": "right", "amb": "street", "lines": [
            L("N", "Abstimmung. Die Hände gehen hoch: elf dafür, vier dagegen. Amira strahlt. Herr Becker vom Zentrum nickt: «Dann bringe ich dienstags die Kinder.»", "تصويت. الإيدين بتترفع: حداشر موافقين، وأربعة رافضين. أميرة فرحانة. هير بيكر من المركز بيهز راسه: «يبقى أجيب العيال يوم التلات.»", "A vote. The hands go up: eleven for, four against. Amira beams. Herr Becker from the centre nods: «Then I'll bring the children on Tuesdays.»", when={"rule_times": True, "nev": "vote_tie"}),
            L("N", "Abstimmung: sieben dafür, sieben dagegen. Unentschieden. Frau Neumann: «Dann machen wir einen Probemonat – mit diesen Zeiten.»", "تصويت: سبعة موافقين، وسبعة رافضين. تعادل. فراو نويمان: «يبقى نعمل شهر تجربة – بالمواعيد دي.»", "A vote: seven for, seven against. A tie. Frau Neumann: «Then we'll do a trial month – with these times.»", when={"rule_times": True, "ev": "vote_tie"}),
            L("N", "Niemand ist dagegen, es einmal zu probieren. Herr Becker und Amira planen sofort den ersten Nachmittag.", "محدش ضد إننا نجرّب. هير بيكر وأميرة بيخططوا على طول لأول يوم.", "Nobody is against trying it once. Herr Becker and Amira immediately plan the first afternoon.", when={"rule_trial": True}),
            L("N", "Punkt zwei wird verschoben. Amira packt still ihre Sachen. Herr Becker sagt: «Schade. Die Kinder hätten sich gefreut.»", "النقطة التانية اتأجلت. أميرة بتلم حاجتها وهي ساكتة. هير بيكر بيقول: «خسارة. العيال كانوا هيفرحوا.»", "Item two is postponed. Amira quietly packs her things. Herr Becker says: «A pity. The children would have been pleased.»", when={"rule_postpone": True}),
        ], "fx_if": [
            {"when": {"rule_times": True, "nev": "vote_tie"}, "fx": {"rel": {"becker": 1}, "flags": {"corner_open": True}}},
            {"when": {"rule_times": True, "ev": "vote_tie"}, "fx": {"stress": 2, "flags": {"corner_trial": True},
                                                                "journal": {"de": "Die Abstimmung war unentschieden: 7 zu 7. Jetzt gibt es einen Probemonat mit festen Zeiten – dienstags und donnerstags, 15 bis 18 Uhr.", "ar": "التصويت كان تعادل: ٧ قصاد ٧. دلوقتي فيه شهر تجربة بمواعيد ثابتة – التلات والخميس، من ٣ لـ ٦.", "en": "The vote was a tie: 7 to 7. Now there's a trial month with fixed times – Tuesdays and Thursdays, 3 to 6 pm."}}},
            {"when": {"rule_trial": True}, "fx": {"rel": {"becker": 1}, "flags": {"corner_trial": True}}},
        ], "fx": {"learn": [{"de": "dafür / dagegen", "ar": "موافق / رافض", "en": "for / against"}, {"de": "unentschieden", "ar": "تعادل", "en": "a tie, undecided"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "cards", "scene": 4, "kind": "shot", "img": A + "ACT_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Nach der Versammlung hängen Sofia und Lina das Ergebnis ans Brett. Sofia hat Kuchen dagelassen – «für die nächste Versammlung».", "بعد الاجتماع صوفيا ولينا بيعلّقوا النتيجة على اللوحة. صوفيا سابت كيك – «للاجتماع الجاي».", "After the meeting Sofia and Lina pin the result to the board. Sofia has left some cake – «for the next meeting»."),
        ], "fx": {"learn": [{"de": "das Ergebnis, -se", "ar": "النتيجة", "en": "result"}]}},
        {"id": "folder", "scene": 4, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Ich habe noch etwas für Punkt drei. Die alte Hausordnung – aus dem Schrank meiner Mutter.", "عندي حاجة كمان للنقطة التالتة. لايحة البيت القديمة – من دولاب أمي.", "I have something else for item three. The old house rules – from my mother's cupboard."),
            L("NEUMANN", "Paragraf sieben: «Raum null im Keller ist für Lernabende reserviert. Dienstags und donnerstags. Den Schlüssel verwaltet der Lernkreis.»", "البند سبعة: «أوضة صفر في البدروم محجوزة لسهرات التعليم. التلات والخميس. والمفتاح مع حلقة التعليم.»", "Paragraph seven: «Room 0 in the cellar is reserved for learning evenings. Tuesdays and Thursdays. The key is kept by the learning circle.»"),
        ], "fx": {"inv": ["+house_rules"], "clues": ["house_rules_room0"],
                  "learn": [{"de": "die Hausordnung, -en", "ar": "لايحة البيت / قواعد السكن", "en": "house rules"}, {"de": "der Paragraf, -en", "ar": "البند / المادة", "en": "paragraph, section"}, {"de": "verwalten", "ar": "يدير / يكون مسؤول عن", "en": "to manage, keep"}]}},
        {"id": "corridor", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "push", "amb": "street", "lines": [
            L("N", "Später gehst du mit Frau Neumann in den Kellergang. Kartons, ein leeres Türschild. Die Tür von Raum null.", "بعدين بتنزل مع فراو نويمان طرقة البدروم. كراتين، ويافطة باب فاضية. باب أوضة صفر.", "Later you go into the cellar corridor with Frau Neumann. Boxes, an empty door sign. The door of Room 0."),
        ], "fx": {"learn": [{"de": "das Türschild, -er", "ar": "يافطة الباب", "en": "door sign"}]}},
        {"id": "neumann", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("NEUMANN", "Diese Regel hat nie jemand gestrichen. Man hat sie nur vergessen. Dienstags und donnerstags – genau wie Ihre Lernecke.", "القاعدة دي محدش شالها أبدًا. الناس بس نسيوها. التلات والخميس – زي ركن المذاكرة بتاعكم بالظبط.", "Nobody ever removed this rule. It was just forgotten. Tuesdays and Thursdays – just like your learning corner."),
            L("NEUMANN", "Und «der Lernkreis» … wer war das wohl?", "و«حلقة التعليم» … ياترى كانوا مين؟", "And «the learning circle» … who might that have been?"),
        ], "fx": {"rel": {"neumann": 1}, "flags": {"hook_s04e04": True},
                  "learn": [{"de": "streichen", "ar": "يشطب / يلغي", "en": "to strike out, remove"}, {"de": "vergessen", "ar": "ينسى", "en": "to forget"}],
                  "journal": {"de": "Hausversammlung. In der alten Hausordnung, Paragraf 7: «Raum null ist für Lernabende reserviert. Dienstags und donnerstags. Den Schlüssel verwaltet der Lernkreis.» Die Regel wurde nie gestrichen.", "ar": "اجتماع السكان. في لايحة البيت القديمة، البند ٧: «أوضة صفر محجوزة لسهرات التعليم. التلات والخميس. والمفتاح مع حلقة التعليم.» القاعدة عمرها ما اتشالت.", "en": "House meeting. In the old house rules, paragraph 7: «Room 0 is reserved for learning evenings. Tuesdays and Thursdays. The key is kept by the learning circle.» The rule was never removed."}}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_03"},
    ],
}
