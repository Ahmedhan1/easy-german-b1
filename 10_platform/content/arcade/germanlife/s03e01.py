# BUILD YOUR GERMAN LIFE – Season 3, Episode 1 "A Help Wanted Sign" (Aushilfe gesucht) – season opener
# Source of truth for the episode: tools/life_build.py turns this into arcade_media/germanlife/s03e01/episode.json.
# Format: see s01e01.py (beat kinds shot/explore/talk/decide/recap, fx keys, when/nflag/ev/nev).
#
# Canon (package): season 3 «Work, Money, and Choices» (first job lead, trial shift, fictional payslip, competing offers,
# schedule change); premise "Discover a café opportunity"; focus "availability, work vocabulary"; hook "The café owner
# remembers the room project". Canonical mystery: Room 0 is the old community learning room of Haus Morgen; a former
# volunteer sends indirect messages (never shown). Characters as in CHARACTER_BIBLE.csv: Sofia Keller (café owner, warm
# and brisk), Lina Weber, Jonas Richter, Amira Haddad. Earlier canon kept: the German course runs Monday to Friday,
# 9–12 (S01E03); Sofia's café is closed on Sundays (S02E05); the photo of Room 0 before it closed (S02E05).
# Authored here (not in the package, flagged in GERMAN_QA_REPORT.md for review): every German line, the notice text
# (shifts Tue + Thu 7–11, Sat 8–14, 13 Taler an hour – fictional currency), the clash with the course, the three ways
# to agree a trial shift, the seeded second applicant, and how much Sofia remembers (only that neighbours learned
# together in Room 0 and the pinboard – no names, no meetings in the café yet: that belongs to S03E05).

def L(who, de, ar, en, **k):
    return {"who": who, "de": de, "ar": ar, "en": en, **k}


def O(id, de, de_b, ar, en, reply=(), fx=None, keep=False, goto=None, when=None, model=True):
    o = {"id": id, "de": de, "de_b": de_b, "ar": ar, "en": en, "reply": list(reply), "fx": fx or {}}
    if keep: o["keep"] = True
    if goto: o["goto"] = goto
    if when: o["when"] = when
    if not model: o["model"] = False
    return o


A = "BYGL_S03_E01_"
EP = {
    "id": "s03e01", "season": 3, "episode": 1, "cefr": "A2.1", "minutes": 15,
    "title": {"de": "Aushilfe gesucht", "ar": "مطلوب مساعد", "en": "A Help Wanted Sign"},
    "season_title": {"de": "Arbeit, Geld und Entscheidungen", "ar": "شغل، وفلوس، واختيارات", "en": "Work, Money, and Choices"},
    "premise": {"de": "Ein Zettel am Café: Aushilfe gesucht. Wann kannst du arbeiten?", "ar": "ورقة على الكافيه: مطلوب مساعد. إنت فاضي إمتى تشتغل؟", "en": "A note at the café: help wanted. When can you work?"},
    "focus": {"de": "Verfügbarkeit, Wortschatz Arbeit", "ar": "مواعيدك المتاحة، كلمات الشغل", "en": "availability, work vocabulary"},
    "next": {"id": "s03e02", "de": "Die Probeschicht", "ar": "يوم التجربة", "en": "The Trial Shift"},
    # used only if the player has no saved life yet (normally the life of S02E05 continues)
    "start": {"day": 22, "block": 1, "money": 33000, "energy": 66, "stress": 28, "confidence": 52, "housing": "shared_room", "employment": "none",
              "inv": ["suitcase", "phone", "old_key", "tag", "old_ticket", "receipt", "card", "note", "photo", "room_photo"],
              "expenses": [{"id": "room", "de": "WG-Zimmer (Miete, fiktiv)", "ar": "إيجار الأوضة (وهمي)", "en": "Room in the flat share (rent, fictional)", "amount": 31000, "every": "month"}]},
    # one controlled surprise per player (seeded): someone else asks about the job overnight
    "events": [{"id": "other_applicant", "p": 0.5}],
    "items": {
        "apron": {"de": "Schürze vom Café", "ar": "مريلة الكافيه", "en": "Café apron", "img": A + "PROP_04"},
        "rota": {"de": "Dienstplan (Kopie)", "ar": "جدول الورديات (نسخة)", "en": "Rota (copy)", "img": A + "PROP_03"},
    },
    "people": [
        {"id": "sofia", "img": A + "CHAR_01", "name": "Sofia Keller", "de": "Hat ein Café am Fluss", "ar": "عندها كافيه على النهر", "en": "Runs a café by the river"},
        {"id": "lina", "img": A + "CHAR_02", "name": "Lina Weber", "de": "Nachbarin, kennt alle im Viertel", "ar": "جارة، عارفة كل الناس في الحي", "en": "Neighbour, knows everyone in the quarter"},
        {"id": "jonas", "img": A + "CHAR_03", "name": "Jonas Richter", "de": "Dein Mitbewohner, Musiker", "ar": "شريكك في الشقة، موسيقي", "en": "Your flatmate, musician"},
        {"id": "amira", "img": A + "CHAR_04", "name": "Amira Haddad", "de": "Aus deinem Deutschkurs", "ar": "معاك في كورس الألماني", "en": "From your German course"},
    ],
    "checklist": [
        {"id": "read", "de": "Den Zettel lesen", "ar": "تقرا الورقة", "en": "Read the notice"},
        {"id": "avail", "de": "Sagen, wann du kannst", "ar": "تقول إنت فاضي إمتى", "en": "Say when you're available"},
        {"id": "trial", "de": "Eine Probeschicht vereinbaren", "ar": "تتفق على يوم تجربة", "en": "Agree a trial shift"},
    ],
    "map": {"img": A + "UI_01", "places": [
        {"id": "cafe", "x": 35, "y": 40, "de": "Café Keller am Ufer", "ar": "كافيه كيلر على الشط", "en": "Café Keller by the river"},
        {"id": "river", "x": 55, "y": 55, "de": "Der Fluss", "ar": "النهر", "en": "The river"},
        {"id": "home", "x": 70, "y": 30, "de": "Haus Morgen", "ar": "بيت مورجن", "en": "House Morgen"}]},
    "checkimg": A + "UI_02",
    "credits": "Bilder: Dabei Deutsch (vom Team erstellt) · Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Geschichte: Dabei Deutsch · alle Namen und Dokumente sind fiktiv",
    "scenes": [
        {"id": "S03E01_SC01", "de": "Ein Zettel am Café", "ar": "ورقة على الكافيه", "en": "A note at the café"},
        {"id": "S03E01_SC02", "de": "Drinnen", "ar": "جوه", "en": "Inside"},
        {"id": "S03E01_SC03", "de": "Wann kannst du?", "ar": "إنت فاضي إمتى؟", "en": "When can you?"},
        {"id": "S03E01_SC04", "de": "Die Probeschicht", "ar": "يوم التجربة", "en": "The trial shift"},
        {"id": "S03E01_SC05", "de": "Sofia erinnert sich", "ar": "صوفيا بتفتكر", "en": "Sofia remembers"},
    ],
    "beats": [
        # ---------------- SC01 cinematic arrival ----------------
        {"id": "arrive", "scene": 0, "kind": "shot", "img": A + "CINE_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Montag, kurz nach zwölf. Der Kurs ist vorbei. Lina wartet schon an der Ecke.", "الاتنين، بعد الساعة اتناشر بشوية. الكورس خلص. لينا مستنياك على الناصية.", "Monday, just after twelve. The course is over. Lina is already waiting at the corner."),
            L("LINA", "Komm mit! Ich muss dir etwas zeigen. Es ist nicht weit – nur am Fluss entlang.", "تعالى معايا! لازم أوريك حاجة. مش بعيد – على طول النهر بس.", "Come along! I have to show you something. It's not far – just along the river."),
        ], "fx": {"learn": [{"de": "vorbei", "ar": "خلص", "en": "over"}, {"de": "am Fluss entlang", "ar": "على طول النهر", "en": "along the river"}]}},
        {"id": "street", "scene": 0, "kind": "shot", "img": A + "ENV_03", "cam": "right", "amb": "street", "lines": [
            L("N", "Kopfsteinpflaster, alte Fachwerkhäuser, Blumen vor den Fenstern. Am Ende der Straße: ein Café mit grüner Tür.", "طريق حجر، وبيوت قديمة بخشب على الحيطان، وورد قدام الشبابيك. وفي آخر الشارع: كافيه بباب أخضر.", "Cobblestones, old half-timbered houses, flowers in front of the windows. At the end of the street: a café with a green door."),
        ], "hot": {"id": "water", "x": 55, "y": 55, "w": 40, "h": 25, "de": "Der Fluss", "ar": "النهر", "en": "The river",
                   "lines": [L("N", "Das Wasser ist ruhig. Gestern war hier das Fest – heute gehen nur ein paar Leute mit Hunden spazieren.", "المية هادية. إمبارح كانت الحفلة هنا – النهارده شوية ناس بس بيتمشوا بكلابهم.", "The water is calm. Yesterday the party was here – today just a few people are walking their dogs.")],
                   "fx": {"learn": [{"de": "spazieren gehen", "ar": "يتمشى", "en": "to go for a walk"}]}},
         "fx": {"learn": [{"de": "das Fachwerkhaus, -¨er", "ar": "بيت بخشب على الحيطان (فاخفيرك)", "en": "half-timbered house"}, {"de": "am Ende der Straße", "ar": "في آخر الشارع", "en": "at the end of the street"}]}},
        {"id": "outside", "scene": 0, "kind": "shot", "img": A + "ENV_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Das Café von Sofia. Neben der Tür hängt eine Pinnwand aus Kork. Ein Zettel ist neu.", "كافيه صوفيا. جنب الباب فيه لوحة فلين. فيه ورقة جديدة.", "Sofia's café. Next to the door hangs a cork pinboard. One note is new."),
        ], "hot": {"id": "board", "x": 43, "y": 28, "w": 12, "h": 22, "de": "Die Pinnwand", "ar": "لوحة الفلين", "en": "The pinboard",
                   "lines": [L("N", "Ein Flohmarkt, ein Yogakurs, ein Fahrrad zu verkaufen – und oben, ganz groß: AUSHILFE GESUCHT.", "سوق مستعمل، وكورس يوجا، وعجلة للبيع – وفوق، بخط كبير: مطلوب مساعد.", "A flea market, a yoga class, a bike for sale – and at the top, in big letters: HELP WANTED.")],
                   "fx": {"learn": [{"de": "zu verkaufen", "ar": "للبيع", "en": "for sale"}]}},
         "fx": {"learn": [{"de": "die Pinnwand, -¨e", "ar": "لوحة الدبابيس", "en": "pinboard"}, {"de": "neu", "ar": "جديد", "en": "new"}]}},
        {"id": "lina_board", "scene": 0, "kind": "shot", "img": A + "ACT_01", "cam": "push", "amb": "street", "lines": [
            L("LINA", "Da! Hab ich heute Morgen gesehen. Ich dachte sofort an dich.", "أهي! شفتها النهارده الصبح. فكرت فيك على طول.", "There! I saw it this morning. I thought of you straight away."),
        ], "fx": {"learn": [{"de": "sofort", "ar": "على طول / فورًا", "en": "immediately"}]}},
        {"id": "notice", "scene": 0, "kind": "shot", "img": A + "PROP_01", "cam": "push", "amb": "street", "lines": [
            L("N", "Aushilfe gesucht! Dienstag und Donnerstag von sieben bis elf Uhr, Samstag von acht bis vierzehn Uhr.", "مطلوب مساعد! التلات والخميس من سبعة لحداشر، والسبت من تمانية لاتنين الضهر.", "Help wanted! Tuesday and Thursday from seven to eleven, Saturday from eight to two."),
            L("N", "Dreizehn Taler pro Stunde. Keine Erfahrung nötig. Bitte drinnen fragen.", "تلتاشر تالر في الساعة. مش لازم خبرة. اسأل جوه لو سمحت.", "Thirteen taler an hour. No experience needed. Please ask inside."),
        ], "fx": {"check": {"read": "done"}, "learn": [{"de": "die Aushilfe, -n", "ar": "مساعد / شغل جزئي", "en": "temporary help, part-time helper"},
                                                       {"de": "pro Stunde", "ar": "في الساعة", "en": "per hour"}, {"de": "Keine Erfahrung nötig.", "ar": "مش لازم خبرة.", "en": "No experience needed."}]}},
        {"id": "linatalk", "scene": 0, "kind": "talk", "img": A + "CHAR_02", "who": "lina", "amb": "street", "lines": [
            L("LINA", "Und? Das ist doch was für dich! Aber passt das mit deinem Kurs?", "ها؟ دي حاجة تنفعك! بس هتمشي مع الكورس بتاعك؟", "Well? That's something for you! But does it fit with your course?"),
        ], "opts": [
            O("calendar", "Moment, ich schaue in meinen Kalender.", "Moment, ich schaue mal kurz in meinen Kalender.",
              "لحظة، هبص في الأجندة بتاعتي.", "Just a moment, I'll look in my calendar.",
              reply=[L("LINA", "Gute Idee. Erst schauen, dann fragen. So machen das die Profis.", "فكرة حلوة. بص الأول، وبعدين اسأل. كده المحترفين بيعملوا.", "Good idea. Look first, then ask. That's how the pros do it.")],
              fx={"rel": {"lina": 1}, "flags": {"checked_calendar": True},
                  "learn": [{"de": "passen", "ar": "يناسب / يمشي", "en": "to fit, to suit"}, {"de": "der Kalender, -", "ar": "الأجندة / النتيجة", "en": "calendar"}]}),
            O("go", "Egal – ich frage einfach!", "Egal, ich gehe einfach rein und frage!",
              "مش مهم – هسأل وخلاص!", "Never mind – I'll just ask!",
              reply=[L("LINA", "Mutig! Gefällt mir. Aber denk an deinen Kurs.", "جريء! عاجبني. بس افتكر الكورس بتاعك.", "Brave! I like it. But think of your course.")],
              fx={"rel": {"lina": 1}, "confidence": 2, "flags": {"asked_straight": True},
                  "learn": [{"de": "mutig", "ar": "جريء / شجاع", "en": "brave"}, {"de": "einfach", "ar": "ببساطة / وخلاص", "en": "simply, just"}]}),
        ]},
        {"id": "amira_msg", "scene": 0, "kind": "shot", "img": A + "CHAR_04", "cam": "still", "amb": "street", "lines": [
            L("N", "Dein Handy summt. Eine Nachricht von Amira.", "موبايلك بيزن. رسالة من أميرة.", "Your phone buzzes. A message from Amira."),
            L("AMIRA", "Bis morgen um neun! Und vergiss die Hausaufgaben nicht – Seite vierzig.", "أشوفك بكرة الساعة تسعة! وما تنساش الواجب – صفحة أربعين.", "See you tomorrow at nine! And don't forget the homework – page forty."),
            L("N", "Der Kurs: Montag bis Freitag, neun bis zwölf. Und die Schichten im Café beginnen um sieben …", "الكورس: من الاتنين للجمعة، من تسعة لاتناشر. والورديات في الكافيه بتبدأ الساعة سبعة …", "The course: Monday to Friday, nine to twelve. And the shifts at the café start at seven …"),
        ], "fx": {"learn": [{"de": "die Schicht, -en", "ar": "الوردية", "en": "shift"}, {"de": "Vergiss … nicht!", "ar": "ما تنساش …!", "en": "Don't forget …!"}]}},
        # ---------------- SC02 interactive exploration ----------------
        {"id": "inside", "scene": 1, "kind": "explore", "img": A + "ENV_02", "amb": "street", "need": 3, "lines": [
            L("N", "Drinnen riecht es nach Kaffee und Zimt. Sofia ist hinten in der Küche. Schau dich um: Was macht eine Aushilfe hier?", "جوه ريحة قهوة وقرفة. صوفيا جوه في المطبخ. بص حواليك: المساعد بيعمل إيه هنا؟", "Inside it smells of coffee and cinnamon. Sofia is in the kitchen at the back. Look around: what does a helper do here?"),
        ], "spots": [
            {"id": "machine", "x": 2, "y": 40, "w": 20, "h": 28, "de": "Die Kaffeemaschine", "ar": "مكنة القهوة", "en": "The coffee machine",
             "lines": [L("N", "Eine große, glänzende Kaffeemaschine. Hier macht man Espresso, Cappuccino, Milchkaffee.", "مكنة قهوة كبيرة بتلمع. هنا بيعملوا إسبريسو، وكابتشينو، وقهوة باللبن.", "A big, shiny coffee machine. This is where you make espresso, cappuccino, milky coffee.")],
             "fx": {"clues": ["k_machine"], "learn": [{"de": "Kaffee kochen", "ar": "يعمل قهوة", "en": "to make coffee"}, {"de": "die Kaffeemaschine, -n", "ar": "مكنة القهوة", "en": "coffee machine"}]}},
            {"id": "pastry", "x": 17, "y": 72, "w": 34, "h": 26, "de": "Die Vitrine", "ar": "الفاترينة", "en": "The display case",
             "lines": [L("N", "In der Vitrine: Croissants, Zimtschnecken, ein Apfelkuchen. Jemand muss das morgens alles einräumen.", "في الفاترينة: كرواسون، ولفايف قرفة، وكيكة تفاح. لازم حد يرصهم كلهم الصبح.", "In the display case: croissants, cinnamon rolls, an apple cake. Someone has to put all this out in the morning.")],
             "insert": A + "PROP_04",
             "fx": {"clues": ["k_pastry"], "learn": [{"de": "die Vitrine, -n", "ar": "الفاترينة", "en": "display case"}, {"de": "einräumen", "ar": "يرص / يرتب", "en": "to put away, to stock"}]}},
            {"id": "menu", "x": 13, "y": 3, "w": 22, "h": 26, "de": "Die Tafel", "ar": "السبورة", "en": "The board",
             "lines": [L("N", "Die Tafel ist leer. Heute Nachmittag schreibt Sofia die Preise neu. Kreide liegt schon bereit.", "السبورة فاضية. النهارده بعد الضهر صوفيا هتكتب الأسعار من جديد. الطباشير جاهز.", "The board is empty. This afternoon Sofia will write the prices again. The chalk is ready.")],
             "fx": {"clues": ["k_menu"], "learn": [{"de": "die Tafel, -n", "ar": "السبورة", "en": "board (chalk)"}, {"de": "der Preis, -e", "ar": "السعر", "en": "price"}]}},
            {"id": "window", "x": 58, "y": 12, "w": 38, "h": 45, "de": "Die Fenster", "ar": "الشبابيك", "en": "The windows",
             "lines": [L("N", "Große Fenster zum Fluss. An den Tischen sitzt niemand – Montagmittag ist es ruhig. Samstags ist hier bestimmt viel los.", "شبابيك كبيرة على النهر. مفيش حد قاعد على الترابيزات – الاتنين الضهر هادي. أكيد يوم السبت بيبقى زحمة هنا.", "Big windows onto the river. Nobody is sitting at the tables – Monday lunchtime is quiet. On Saturdays it's surely busy here.")],
             "fx": {"clues": ["k_window"], "learn": [{"de": "ruhig", "ar": "هادي", "en": "quiet"}, {"de": "viel los", "ar": "زحمة", "en": "busy"}]}},
        ]},
        {"id": "lina_looks", "scene": 1, "kind": "shot", "img": A + "ACT_03", "cam": "right", "amb": "street", "lines": [
            L("LINA", "Schön hier, oder? So hell. Und hinten gibt es noch einen Raum, glaube ich.", "حلو هنا، صح؟ منور أوي. وفيه أوضة كمان ورا، على ما أظن.", "Nice here, isn't it? So bright. And I think there's another room at the back."),
        ], "fx": {"learn": [{"de": "hell", "ar": "منوّر", "en": "bright"}]}},
        # ---------------- SC03 character interaction ----------------
        {"id": "sofia_comes", "scene": 2, "kind": "shot", "img": A + "ACT_02", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Lina! Und du – vom Fest! Na, habt ihr gut geschlafen nach dem langen Sonntag?", "لينا! وإنت – بتاع الحفلة! ها، نمتوا كويس بعد الحد الطويل ده؟", "Lina! And you – from the party! Well, did you sleep well after the long Sunday?"),
            L("LINA", "Sofia, du suchst eine Aushilfe, oder? Ich habe vielleicht jemanden für dich.", "صوفيا، إنتي بتدوري على مساعد، صح؟ يمكن يكون عندي حد ليكي.", "Sofia, you're looking for a helper, aren't you? I might have someone for you."),
        ], "fx": {"learn": [{"de": "suchen", "ar": "يدور على", "en": "to look for"}]}},
        {"id": "sofiatalk", "scene": 2, "kind": "talk", "img": A + "CHAR_01", "who": "sofia", "amb": "street", "lines": [
            L("SOFIA", "Erfahrung brauchst du nicht, das lernst du hier. Wichtig ist nur eins: Wann hast du Zeit? Wann kannst du arbeiten?", "الخبرة مش لازمة، هتتعلمها هنا. المهم حاجة واحدة بس: إنت فاضي إمتى؟ تقدر تشتغل إمتى؟", "You don't need experience, you'll learn that here. Only one thing matters: when do you have time? When can you work?"),
        ], "opts": [
            O("ask", "Welche Schichten gibt es genau?", "Welche Schichten gibt es denn genau?",
              "إيه الورديات بالظبط؟", "Which shifts are there exactly?", keep=True,
              reply=[L("SOFIA", "Dienstag und Donnerstag früh, von sieben bis elf: Frühstück. Samstag von acht bis zwei: da ist am meisten los.", "التلات والخميس بدري، من سبعة لحداشر: الفطار. والسبت من تمانية لاتنين: ده أزحم يوم.", "Tuesday and Thursday early, seven to eleven: breakfast. Saturday from eight to two: that's when it's busiest.")],
              fx={"learn": [{"de": "früh", "ar": "بدري", "en": "early"}, {"de": "am meisten", "ar": "أكتر حاجة", "en": "the most"}]}),
            O("honest", "Vormittags habe ich Kurs. Aber samstags kann ich.", "Unter der Woche habe ich vormittags Deutschkurs, bis zwölf. Aber samstags kann ich gut.",
              "الصبح عندي كورس. بس السبت أقدر.", "In the mornings I have my course. But I can do Saturdays.",
              reply=[L("SOFIA", "Ehrlich und klar – das mag ich. Samstag ist sowieso mein wichtigster Tag.", "صريح وواضح – ده اللي بحبه. والسبت أصلًا أهم يوم عندي.", "Honest and clear – I like that. Saturday is my most important day anyway.")],
              fx={"rel": {"sofia": 2}, "confidence": 2, "flags": {"avail_honest": True}, "check": {"avail": "done"},
                  "learn": [{"de": "vormittags", "ar": "الصبح (قبل الضهر)", "en": "in the mornings"}, {"de": "samstags", "ar": "كل سبت", "en": "on Saturdays"}, {"de": "unter der Woche", "ar": "طول الأسبوع (أيام الشغل)", "en": "during the week"}]}),
            O("always", "Ich kann immer! Jeden Tag.", "Ich kann eigentlich immer – jeden Tag!",
              "أقدر في أي وقت! كل يوم.", "I can always! Every day.",
              reply=[L("SOFIA", "Immer? Auch Dienstag um sieben? Hast du da nicht deinen Kurs?", "في أي وقت؟ حتى التلات الساعة سبعة؟ مش عندك الكورس ساعتها؟", "Always? Tuesday at seven too? Don't you have your course then?"),
                     L("SOFIA", "Sag mir lieber ehrlich, wann es passt. Dann planen wir richtig.", "قولّي بصراحة أحسن إمتى بيناسبك. وبعدين نخطط صح.", "Better tell me honestly when it suits you. Then we can plan properly.")],
              fx={"stress": 5, "flags": {"avail_always": True}, "check": {"avail": "done"},
                  "learn": [{"de": "Wann passt es dir?", "ar": "إمتى يناسبك؟", "en": "When does it suit you?"}, {"de": "immer", "ar": "دايمًا", "en": "always"}]}),
        ]},
        {"id": "rota", "scene": 2, "kind": "shot", "img": A + "PROP_03", "cam": "push", "amb": "street", "lines": [
            L("N", "Sofia legt ein Klemmbrett auf die Theke: der Dienstplan. Sieben Tage, viele leere Kästchen.", "صوفيا بتحط كليبورد على البنك: جدول الورديات. سبع أيام، ومربعات فاضية كتير.", "Sofia puts a clipboard on the counter: the rota. Seven days, lots of empty boxes."),
            L("SOFIA", "Sonntag ist zu – der gehört mir. Aber hier, hier und hier brauche ich jemanden.", "الحد مقفول – ده يومي أنا. بس هنا، وهنا، وهنا محتاجة حد.", "Sunday is closed – that day is mine. But here, here and here I need someone."),
        ], "fx": {"inv": ["+rota"], "learn": [{"de": "der Dienstplan, -¨e", "ar": "جدول الورديات", "en": "rota, work schedule"}, {"de": "die Theke, -n", "ar": "البنك (الكاونتر)", "en": "counter"}]}},
        # ---------------- SC04 practical decision ----------------
        {"id": "decide", "scene": 3, "kind": "decide", "img": A + "PROP_03", "amb": "street", "lines": [
            L("SOFIA", "Machen wir zuerst eine Probeschicht. Dann sehen wir beide, ob es passt. Wann?", "نعمل الأول يوم تجربة. وبعدين إحنا الاتنين نشوف لو الموضوع ماشي. إمتى؟", "Let's start with a trial shift. Then we'll both see if it works. When?"),
        ], "opts": [
            {"id": "sat", "img": A + "PROP_04", "de": "Samstag, acht bis vierzehn Uhr", "ar": "السبت، من تمانية لاتنين", "en": "Saturday, eight to two",
             "x": {"de": "Der volle Tag – viele Gäste, viel zu lernen. Der Kurs bleibt, wie er ist.", "ar": "يوم كامل – زباين كتير، وحاجات كتير تتعلمها. والكورس زي ما هو.", "en": "The busy day – lots of guests, lots to learn. The course stays as it is."},
             "fx": {"confidence": 3, "flags": {"trial_sat": True}, "check": {"trial": "done"}, "employment": "trial",
                    "learn": [{"de": "die Probeschicht, -en", "ar": "يوم التجربة / وردية تجربة", "en": "trial shift"}]},
             "show": {"confidence": "+3"}},
            {"id": "tue", "img": A + "PROP_02", "de": "Schon morgen, Dienstag um sieben", "ar": "من بكرة، التلات الساعة سبعة", "en": "Tomorrow already, Tuesday at seven",
             "x": {"de": "Schnell und mutig. Aber dann fehlst du morgen im Kurs – und Amira wartet um neun.", "ar": "سريع وجريء. بس كده هتغيب بكرة عن الكورس – وأميرة مستنياك الساعة تسعة.", "en": "Quick and brave. But then you'll miss the course tomorrow – and Amira is waiting at nine."},
             "fx": {"confidence": 4, "stress": 6, "rel": {"amira": -1}, "flags": {"trial_tue": True, "miss_course": True}, "check": {"trial": "done"}, "employment": "trial",
                    "learn": [{"de": "fehlen", "ar": "يغيب", "en": "to be absent, to miss"}]},
             "show": {"stress": "+6", "confidence": "+4"}},
            {"id": "think", "img": A + "ENV_04", "de": "Ich überlege es mir bis morgen.", "ar": "هفكر لحد بكرة.", "en": "I'll think about it until tomorrow.",
             "x": {"de": "Eine Nacht darüber schlafen ist klug. Aber vielleicht fragt noch jemand nach dem Job …", "ar": "إنك تنام عليها ليلة ده تفكير ذكي. بس يمكن حد تاني يسأل على الشغلانة …", "en": "Sleeping on it is wise. But maybe someone else will ask about the job …"},
             "fx": {"time": 1, "energy": 4, "stress": -2, "flags": {"think_first": True},
                    "learn": [{"de": "sich etwas überlegen", "ar": "يفكر في حاجة", "en": "to think something over"}]},
             "show": {"energy": "+4"}},
        ]},
        {"id": "night", "scene": 3, "kind": "shot", "img": A + "ENV_04", "cam": "still", "amb": "street", "when": {"think_first": True}, "lines": [
            L("N", "Am Abend sitzt du auf der Terrasse am Fluss. Dreizehn Taler pro Stunde. Samstags. Neue Leute, neue Wörter.", "بالليل قاعد في التراس على النهر. تلتاشر تالر في الساعة. أيام السبت. ناس جديدة، وكلمات جديدة.", "In the evening you sit on the terrace by the river. Thirteen taler an hour. Saturdays. New people, new words."),
            L("N", "Am nächsten Morgen, vor dem Kurs, rufst du im Café an.", "تاني يوم الصبح، قبل الكورس، بتتصل بالكافيه.", "The next morning, before the course, you call the café."),
        ], "fx": {"learn": [{"de": "anrufen", "ar": "يتصل", "en": "to call (phone)"}, {"de": "am nächsten Morgen", "ar": "تاني يوم الصبح", "en": "the next morning"}]}},
        {"id": "call", "scene": 3, "kind": "shot", "img": A + "CHAR_01", "cam": "still", "amb": "street", "when": {"think_first": True}, "lines": [
            L("SOFIA", "Gut, dass du anrufst! Gestern Abend hat noch jemand gefragt. Samstag ist jetzt weg – aber Donnerstag Nachmittag, von eins bis fünf?", "كويس إنك اتصلت! إمبارح بالليل حد تاني سأل. السبت راح خلاص – بس الخميس بعد الضهر، من واحدة لخمسة؟", "Good that you're calling! Someone else asked last night. Saturday is gone now – but Thursday afternoon, one to five?", when={"ev": "other_applicant"}),
            L("DU", "Donnerstag ab eins passt. Nach dem Kurs habe ich Zeit.", "الخميس من الساعة واحدة يناسبني. بعد الكورس بكون فاضي.", "Thursday from one works. After the course I'm free.", when={"ev": "other_applicant"}),
            L("SOFIA", "Gut, dass du anrufst! Samstag ist noch frei. Ich schreibe dich ein: acht bis vierzehn Uhr.", "كويس إنك اتصلت! السبت لسه فاضي. هكتبك: من تمانية لاتنين.", "Good that you're calling! Saturday is still free. I'll put you down: eight to two.", when={"nev": "other_applicant"}),
        ], "fx_if": [
            {"when": {"ev": "other_applicant"}, "fx": {"flags": {"trial_thu": True}, "stress": 3,
                                                       "journal": {"de": "Zu lange überlegt: Samstag hat jemand anderes. Meine Probeschicht: Donnerstag, 13–17 Uhr.", "ar": "فكرت كتير: حد تاني خد السبت. يوم التجربة بتاعي: الخميس، من 1 لـ 5.", "en": "Thought too long: someone else took Saturday. My trial shift: Thursday, 1–5 pm."}}},
            {"when": {"nev": "other_applicant"}, "fx": {"flags": {"trial_sat": True}}},
        ], "fx": {"check": {"trial": "done"}, "employment": "trial",
                  "learn": [{"de": "frei", "ar": "فاضي", "en": "free, available"}, {"de": "Ich schreibe dich ein.", "ar": "هكتب اسمك (في الجدول).", "en": "I'll put you down."}, {"de": "ab eins", "ar": "من الساعة واحدة", "en": "from one o'clock"}]}},
        {"id": "keys", "scene": 3, "kind": "shot", "img": A + "PROP_02", "cam": "push", "amb": "street", "when": {"trial_tue": True}, "lines": [
            L("SOFIA", "Morgen um sieben also! Ich schließe um halb sieben auf. Sei pünktlich – die ersten Gäste kommen früh.", "يبقى بكرة الساعة سبعة! أنا بفتح الساعة ستة ونص. خليك في ميعادك – أول الزباين بيجوا بدري.", "Tomorrow at seven, then! I unlock at half past six. Be on time – the first guests come early."),
            L("N", "Du schreibst Amira: Morgen bin ich nicht im Kurs. Kannst du mir die Hausaufgaben schicken?", "بتكتب لأميرة: بكرة مش جاي الكورس. ممكن تبعتيلي الواجب؟", "You write to Amira: Tomorrow I won't be at the course. Can you send me the homework?"),
        ], "fx": {"journal": {"de": "Probeschicht morgen, Dienstag 7–11 Uhr. Dafür fehle ich im Kurs – Amira schickt die Hausaufgaben (hoffentlich).", "ar": "يوم التجربة بكرة، التلات من 7 لـ 11. وعشانه هغيب عن الكورس – أميرة هتبعت الواجب (إن شاء الله).", "en": "Trial shift tomorrow, Tuesday 7–11. I'll miss the course for it – Amira will send the homework (hopefully)."},
                  "learn": [{"de": "aufschließen", "ar": "يفتح بالمفتاح", "en": "to unlock"}, {"de": "pünktlich", "ar": "في الميعاد", "en": "on time"}]}},
        {"id": "apron", "scene": 3, "kind": "shot", "img": A + "PROP_04", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Hier, die Schürze nimmst du gleich mit. Und einen Kaffee – geht aufs Haus.", "خد، المريلة خدها معاك على طول. وقهوة كمان – على حساب المحل.", "Here, take the apron with you now. And a coffee – it's on the house."),
            L("SOFIA", "Ich habe dich eingetragen. Dienstag, sieben Uhr.", "كتبت اسمك. التلات، الساعة سبعة.", "I've put you down. Tuesday, seven o'clock.", when={"trial_tue": True}),
            L("SOFIA", "Ich habe dich eingetragen. Samstag, acht Uhr.", "كتبت اسمك. السبت، الساعة تمانية.", "I've put you down. Saturday, eight o'clock.", when={"trial_sat": True}),
            L("SOFIA", "Ich habe dich eingetragen. Donnerstag, ein Uhr.", "كتبت اسمك. الخميس، الساعة واحدة.", "I've put you down. Thursday, one o'clock.", when={"trial_thu": True}),
        ], "fx": {"inv": ["+apron"], "learn": [{"de": "die Schürze, -n", "ar": "المريلة", "en": "apron"}, {"de": "Das geht aufs Haus.", "ar": "على حساب المحل.", "en": "It's on the house."}, {"de": "eintragen", "ar": "يكتب (في جدول)", "en": "to enter, to put down"}]}},
        # ---------------- SC05 consequence and hook ----------------
        {"id": "backroom", "scene": 4, "kind": "shot", "img": A + "ENV_05", "cam": "right", "amb": "street", "lines": [
            L("SOFIA", "Und das hier ist hinten – unser ruhiger Raum. Hier machst du Pause.", "ودي الأوضة اللي ورا – أوضتنا الهادية. هنا هتاخد البريك بتاعك.", "And this is at the back – our quiet room. This is where you take your break."),
            L("LINA", "Ein Bücherregal, alte Stühle … Zeig ihr doch das Foto. Das vom Fest.", "مكتبة كتب، وكراسي قديمة … ورّيها الصورة. بتاعة الحفلة.", "A bookshelf, old chairs … Show her the photo. The one from the party."),
            L("N", "Du legst das Foto von Raum null auf den Tisch.", "بتحط صورة أوضة صفر على الترابيزة.", "You put the photo of Room 0 on the table."),
        ], "fx": {"learn": [{"de": "die Pause, -n", "ar": "البريك / الاستراحة", "en": "break"}, {"de": "das Regal, -e", "ar": "الرف / المكتبة", "en": "shelf"}]}},
        {"id": "remember", "scene": 4, "kind": "shot", "img": A + "CINE_02", "cam": "push", "amb": "street", "lines": [
            L("SOFIA", "Das … das kenne ich. Die Pinnwand mit den bunten Zetteln. Das ist Raum null, in Haus Morgen.", "ده … ده أنا عارفاه. لوحة الدبابيس اللي عليها ورق ملوّن. دي أوضة صفر، في بيت مورجن.", "That … I know that. The pinboard with the colourful notes. That's Room 0, in House Morgen."),
            L("SOFIA", "Da gab es mal ein Projekt. Nachbarn haben dort zusammen gelernt – Deutsch, Mathe, alles Mögliche.", "كان فيه مشروع هناك زمان. الجيران كانوا بيتعلموا مع بعض – ألماني، ورياضة، وكل حاجة.", "There was a project there once. Neighbours learned together there – German, maths, all sorts of things."),
            L("SOFIA", "Ich war damals ganz neu hier. Wer das organisiert hat … ich weiß es nicht mehr. Das ist lange her.", "أنا كنت لسه جديدة هنا ساعتها. مين اللي كان منظمه … مش فاكرة خلاص. ده من زمان.", "I was quite new here back then. Who organised it … I don't remember any more. That was a long time ago."),
        ], "fx": {"clues": ["sofia_remembers"], "flags": {"hook_s03e01": True},
                  "learn": [{"de": "sich erinnern", "ar": "يفتكر", "en": "to remember"}, {"de": "Das ist lange her.", "ar": "ده من زمان.", "en": "That was a long time ago."}],
                  "journal": {"de": "Sofia erkennt Raum 0 auf dem Foto: Dort gab es ein Lernprojekt für Nachbarn. Wer es organisiert hat, weiß sie nicht mehr.", "ar": "صوفيا عرفت أوضة 0 في الصورة: كان فيه مشروع تعليم للجيران هناك. مين اللي نظمه، مش فاكرة.", "en": "Sofia recognises Room 0 in the photo: there was a learning project for neighbours there. She no longer knows who organised it."}}},
        {"id": "home", "scene": 4, "kind": "shot", "img": A + "CHAR_03", "cam": "still", "amb": "street", "lines": [
            L("JONAS", "Du arbeitest bald bei Sofia? Glückwunsch! Ihr Apfelkuchen ist der beste im Viertel.", "هتشتغل عند صوفيا قريب؟ مبروك! كيكة التفاح بتاعتها أحسن واحدة في الحي.", "You'll be working at Sofia's soon? Congratulations! Her apple cake is the best in the quarter."),
            L("JONAS", "Und ein Lernprojekt in Raum null? Hm. Vielleicht weiß Frau Neumann mehr. Oder jemand, der früher hier gewohnt hat.", "ومشروع تعليم في أوضة صفر؟ همم. يمكن فراو نويمان تعرف أكتر. أو حد كان ساكن هنا زمان.", "And a learning project in Room 0? Hm. Maybe Frau Neumann knows more. Or someone who used to live here."),
        ], "fx": {"learn": [{"de": "Glückwunsch!", "ar": "مبروك!", "en": "Congratulations!"}, {"de": "bald", "ar": "قريب", "en": "soon"}]}},
        {"id": "recap", "scene": 4, "kind": "recap", "img": A + "PROP_01"},
    ],
}
