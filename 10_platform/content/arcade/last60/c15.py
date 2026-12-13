# THE LAST 60 SECONDS – Chapter 15 «Der Anruf» (season 3 «Der falsche Name», A2.2 – season finale)
# At home: Armin's message on the answering machine and a glass capsule from the reel box with an address.
# Next morning, the café by the river. A reserved table by the window, a folded note in familiar handwriting.
# Then the phone: Eva, for the first time in years. The forty seconds still exist – "not on a tape, in a system".
# A courier leaves a sealed envelope with a blank metal token.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _kit import T, L, img, learn, shot, spot, explore, O, talk, A, quiz, order, typ, timed, chapter   # noqa: E402

n = 15
I = lambda sc, x: img(n, sc, x)   # noqa: E731

EP = chapter(
    n, T("Der Anruf", "المكالمة", "The Call"),
    T("Zwanzig Jahre Stille. Dann klingelt das Telefon.", "عشرين سنة سكوت. وبعدين التليفون بيرن.", "Twenty years of silence. Then the phone rings."),
    T("ob, Konjunktiv II höflich (hätte gern, würde gern), Präteritum", "ob، الـ Konjunktiv II للأدب (hätte gern, würde gern)، الماضي البسيط", "ob, polite Konjunktiv II (hätte gern, würde gern), simple past"),
    "A2.2", "21:10",
    [T("Der Anrufbeantworter", "جهاز الرد الآلي", "The answering machine"), T("Am Fluss", "على النهر", "By the river"), T("Der Fensterplatz", "الكرسي اللي جنب الشباك", "The window seat"),
     T("Der Anruf", "المكالمة", "The call"), T("Der Kurier", "المندوب", "The courier")],
    [
        shot("home", 0, I(1, "A"), [
            L("N", "Abends, in Miras Wohnung. Es regnet gegen das Fenster. Auf dem Schreibtisch blinkt das rote Licht vom Anrufbeantworter.", "بالليل، في شقة ميرا. المطر بيخبط في الشباك. على المكتب النور الأحمر بتاع جهاز الرد الآلي بينوّر ويطفي.", "Evening, in Mira's flat. Rain against the window. On the desk the red light of the answering machine is blinking."),
        ]),
        shot("machine", 0, I(1, "B"), [
            L("TEL", "Hier ist Armin Keller. Elias will nicht reden. Aber er hat jemandem Bescheid gesagt. Gehen Sie morgen um zehn ins Café am Fluss. Nehmen Sie Ihr Handy mit.", "أنا أرمين كيلر. إلياس مش عايز يتكلم. بس بلّغ حد. روحي بكرة الساعة عشرة الكافيه اللي على النهر. خدي موبايلك معاكي.", "This is Armin Keller. Elias doesn't want to talk. But he told someone. Go to the café by the river tomorrow at ten. Take your mobile with you."),
        ], hot=spot("capsule", 26, 68, 38, 26, T("Die Glaskapsel", "الكبسولة الإزاز", "The glass capsule"), I(1, "C"), [
            L("N", "Neben dem Gerät liegt die kleine Glaskapsel aus Armins Spulenkiste. Darin ein gefalteter Zettel: eine Adresse am Fluss. Dieselbe wie auf dem Band.", "جنب الجهاز الكبسولة الإزاز الصغيرة اللي كانت في صندوق بكرة أرمين. جواها ورقة مطبّقة: عنوان على النهر. نفس العنوان اللي في الرسالة.", "Next to the machine lies the small glass capsule from Armin's spool box. Inside a folded note: an address by the river. The same as in the message."),
        ], fx={"clues": ["capsule_address"], "check": {"message": "done"}, "learn": learn(("der Anrufbeantworter", "جهاز الرد الآلي", "answering machine"),)})),
        quiz("q_ob", 0, I(1, "D"), [
            L("MIRA", "Ich weiß nicht, ob Elias kommt. Ich weiß nicht einmal, ob er noch in der Stadt wohnt.", "مش عارفة إذا كان إلياس هييجي ولا لأ. مش عارفة حتى إذا كان لسه ساكن في البلد.", "I don't know whether Elias is coming. I don't even know whether he still lives in town."),
        ], T("Was sagt Mira?", "ميرا بتقول إيه؟", "What does Mira say?"), [
            A("unsure", "Sie ist nicht sicher, ob Elias kommt.", "هي مش متأكدة إذا كان إلياس هييجي.", "She isn't sure whether Elias is coming.", True, T("Richtig: «ob» leitet eine Ja/Nein-Frage im Nebensatz ein. Das Verb steht am Ende: «ob Elias kommt».", "صح: «ob» بتبدأ سؤال إجابته أيوه/لأ جوه جملة تانية. والفعل بييجي في الآخر: «ob Elias kommt».", "Right: «ob» introduces a yes/no question in a clause. The verb goes to the end: «ob Elias kommt».")),
            A("sure", "Sie weiß, dass Elias kommt.", "هي عارفة إن إلياس جاي.", "She knows that Elias is coming.", False, T("Das wäre «dass». Mit «ob» ist es offen.", "ده يبقى «dass». مع «ob» الموضوع لسه مش معروف.", "That would be «dass». With «ob» it's open.")),
            A("when", "Sie weiß nicht, wann Elias kommt.", "مش عارفة إلياس جاي إمتى.", "She doesn't know when Elias is coming.", False, T("«wann» fragt nach der Zeit. «ob» fragt: ja oder nein?", "«wann» بتسأل عن الوقت. «ob» بتسأل: أيوه ولا لأ؟", "«wann» asks about time. «ob» asks: yes or no?")),
        ], T("ob = ja oder nein?", "ob = أيوه ولا لأ؟", "ob = yes or no?"),
            T("ob: Ja/Nein-Frage im Nebensatz", "ob: سؤال أيوه/لأ في جملة تابعة", "ob: yes/no question in a clause"), "ob_review",
            fx={"learn": learn(("Ich weiß nicht, ob …", "مش عارف إذا كان …", "I don't know whether …"),)}),
        explore("terrace", 1, I(2, "A"), L("N", "Am nächsten Morgen. Das Café am Fluss. Die Terrasse ist fast leer. Sieh dich um.", "تاني يوم الصبح. الكافيه اللي على النهر. التراس فاضي تقريبًا. بص حواليك.", "The next morning. The café by the river. The terrace is almost empty. Look around."), [
            spot("mira", 64, 44, 10, 26, T("Mira", "ميرا", "Mira"), I(2, "B"), [
                L("MIRA", "Zehn Uhr. Niemand. Nur Kellner und Tauben. Ich warte zehn Minuten. Nicht länger.", "الساعة عشرة. مافيش حد. بس الجرسونات والحمام. هستنى عشر دقايق. مش أكتر.", "Ten o'clock. Nobody. Only waiters and pigeons. I'll wait ten minutes. No longer."),
            ], fx={"check": {"cafe": "done"}}),
            spot("table", 38, 68, 20, 14, T("Der Tisch", "الترابيزة", "The table"), I(2, "C"), [
                L("N", "Auf dem Tisch: Miras Handy und ein Kaffee. Das Display leuchtet kurz auf. Eine Nachricht ohne Absender: «Drinnen. Am Fenster.»", "على الترابيزة: موبايل ميرا وقهوة. الشاشة بتنوّر شوية. رسالة من غير اسم: «جوه. عند الشباك.»", "On the table: Mira's phone and a coffee. The screen lights up briefly. A message without a sender: «Inside. By the window.»"),
            ], fx={"clues": ["message_window"]}),
            spot("river", 18, 22, 40, 24, T("Der Fluss", "النهر", "The river"), I(2, "D"), [
                L("MIRA", "Von hier sieht man die Brücke. Und dahinter den Bahnhof. Wer mich herbestellt hat, wollte, dass ich ihn sehe.", "من هنا الكوبري باين. ووراه المحطة. اللي طلبني هنا كان عايزني أشوفها.", "From here you can see the bridge. And behind it the station. Whoever asked me here wanted me to see it."),
            ]),
        ]),
        shot("inside", 2, I(3, "A"), [
            L("N", "Drinnen, am Fenster, ist ein Tisch reserviert. Zwei Stühle. Einer bleibt leer. Auf dem Tisch liegt ein gefalteter Zettel.", "جوه، جنب الشباك، فيه ترابيزة محجوزة. كرسيين. واحد فيهم فاضي. وعلى الترابيزة ورقة مطبّقة.", "Inside, by the window, a table is reserved. Two chairs. One stays empty. A folded note lies on the table."),
        ]),
        talk("nikatalk", 2, I(3, "B"), "nika", [
            L("NIKA", "Mira? Ich bin's. Bist du da? Ist jemand gekommen?", "ميرا؟ أنا. إنتي هناك؟ حد جه؟", "Mira? It's me. Are you there? Has anyone come?"),
        ], [
            O("nobody", "Hier ist niemand. Nur ein reservierter Tisch.", "مافيش حد هنا. بس ترابيزة محجوزة.", "There's nobody here. Just a reserved table.", [
                L("NIKA", "Reserviert für wen? Frag den Kellner, ob er den Namen weiß.", "محجوزة لمين؟ اسألي الجرسون إذا كان يعرف الاسم.", "Reserved for whom? Ask the waiter whether he knows the name."),
            ], fx={"clues": ["table_reserved"]}),
            O("what", "Was soll ich machen, wenn jemand anruft?", "أعمل إيه لو حد اتصل؟", "What should I do if someone calls?", [
                L("NIKA", "Zuhören. Nicht streiten. Und mir danach alles erzählen. Jedes Wort.", "اسمعي. ماتتخانقيش. وبعدين احكيلي كل حاجة. كل كلمة.", "Listen. Don't argue. And tell me everything afterwards. Every word."),
            ], fx={"rel": {"nika": 1}}),
            O("word", "Was heißt «reserviert»?", "يعني إيه «reserviert»؟", "What does «reserviert» mean?", [
                L("NIKA", "Jemand hat den Tisch vorher bestellt. Er ist frei – aber nicht für jeden.", "حد حجز الترابيزة قبل كده. هي فاضية – بس مش لأي حد.", "Someone booked the table in advance. It's free – but not for everyone."),
            ], keep=True),
        ]),
        typ("q_haette", 2, I(3, "C"), [
            L("MIRA", "Ich hätte gern einen Tee, bitte. Und ein Glas Wasser.", "عايزة شاي لو سمحت. وكوباية مية.", "I'd like a tea, please. And a glass of water."),
        ], T("Bestell höflich: «Ich … gern einen Tee, bitte.»", "اطلب بأدب: «Ich … gern einen Tee, bitte.»", "Order politely: «Ich … gern einen Tee, bitte.»"),
            ["hätte", "haette"],
            T("Richtig: «Ich hätte gern …» ist Konjunktiv II von «haben» – höflicher als «Ich will …».", "صح: «Ich hätte gern …» هي Konjunktiv II من «haben» – أكتر أدبًا من «Ich will …».", "Right: «Ich hätte gern …» is Konjunktiv II of «haben» – more polite than «Ich will …»."),
            T("Von «haben», mit Umlaut: h-ä-tte.", "من «haben»، بالـ Umlaut: h-ä-tte.", "From «haben», with umlaut: h-ä-tte."),
            T("haben → hätte", "haben ← hätte", "haben → hätte"),
            T("Konjunktiv II höflich: Ich hätte gern …", "الـ Konjunktiv II للأدب: Ich hätte gern …", "Polite Konjunktiv II: Ich hätte gern …"), "haette",
            fx={"learn": learn(("Ich hätte gern …", "عايز … (بأدب)", "I'd like …"),)}),
        shot("note", 2, I(3, "D"), [
            L("N", "Mira öffnet den Zettel. Nur ein Satz: «Danke, dass du gekommen bist.» Die Schrift ist rund und schräg. Mira kennt sie. Von alten Geburtstagskarten.", "ميرا بتفتح الورقة. جملة واحدة بس: «شكرًا إنك جيتي.» الخط مدوّر ومايل. ميرا عارفاه. من كروت أعياد ميلاد قديمة.", "Mira opens the note. Only one sentence: «Thank you for coming.» The handwriting is round and slanted. Mira knows it. From old birthday cards."),
        ], fx={"clues": ["note_handwriting"]}),
        shot("call", 3, I(4, "A"), [
            L("N", "Das Handy klingelt. Unbekannte Nummer. Mira nimmt ab.", "الموبايل بيرن. رقم مش معروف. ميرا بترد.", "The phone rings. Unknown number. Mira answers."),
        ], hot=spot("phone", 60, 24, 16, 24, T("Das Handy", "الموبايل", "The phone"), I(4, "C"), [
            L("N", "Am anderen Ende: Atem. Dann eine Stimme, leiser als auf dem Band. Aber dieselbe.", "على الناحية التانية: نَفَس. وبعدين صوت، أوطى من اللي على الشريط. بس هو نفسه.", "On the other end: breathing. Then a voice, quieter than on the tape. But the same."),
        ], fx={"clues": ["same_voice"], "check": {"call": "done"}})),
        quiz("q_wuerde", 3, I(4, "B"), [
            L("EVAT", "Mira. Hier ist Mama. Bitte leg nicht auf. Ich würde dich gern sehen. Aber noch nicht. Erst musst du etwas verstehen.", "ميرا. أنا ماما. أرجوكي ماتقفليش. نفسي أشوفك. بس مش دلوقتي. الأول لازم تفهمي حاجة.", "Mira. It's Mum. Please don't hang up. I'd like to see you. But not yet. First you have to understand something."),
        ], T("Was möchte Eva?", "إيفا عايزة إيه؟", "What does Eva want?"), [
            A("later", "Sie möchte Mira sehen – aber später.", "عايزة تشوف ميرا – بس بعدين.", "She wants to see Mira – but later.", True, T("Richtig: «Ich würde dich gern sehen» = ein höflicher Wunsch. «Aber noch nicht» = nicht jetzt.", "صح: «Ich würde dich gern sehen» = أمنية بأدب. «Aber noch nicht» = مش دلوقتي.", "Right: «Ich würde dich gern sehen» = a polite wish. «Aber noch nicht» = not now.")),
            A("now", "Sie kommt sofort ins Café.", "جاية الكافيه على طول.", "She's coming to the café at once.", False, T("Nein: «noch nicht».", "لأ: «noch nicht».", "No: «noch nicht».")),
            A("never", "Sie will Mira nie sehen.", "مش عايزة تشوف ميرا خالص.", "She never wants to see Mira.", False, T("Das Gegenteil: «Ich würde dich gern sehen».", "العكس: «Ich würde dich gern sehen».", "The opposite: «Ich würde dich gern sehen».")),
        ], T("würde gern = möchte", "würde gern = نفسي", "würde gern = would like"),
            T("Konjunktiv II: würde + Infinitiv", "الـ Konjunktiv II: würde + المصدر", "Konjunktiv II: würde + infinitive"), "wuerde",
            fx={"flags": {"spoke_eva": True}, "rel": {"eva": 2}, "learn": learn(("Ich würde gern …", "نفسي …", "I would like to …"), ("Leg nicht auf!", "ماتقفلش!", "Don't hang up!"))}),
        shot("mira4", 3, I(4, "D"), [
            L("EVAT", "Die vierzig Sekunden gibt es noch. Nicht auf einem Band. In einem System, das jede Nacht läuft. Seit zwanzig Jahren.", "الأربعين ثانية لسه موجودين. مش على شريط. في سيستم بيشتغل كل ليلة. من عشرين سنة.", "The forty seconds still exist. Not on a tape. In a system that runs every night. For twenty years."),
            L("MIRA", "Mama, wo bist du? Warum hast du nie …", "ماما، إنتي فين؟ ليه عمرك ما …", "Mum, where are you? Why did you never …"),
            L("EVAT", "Nah genug. Pass auf dich auf. Und trau keiner Uhr am Bahnhof.", "قريبة كفاية. خلي بالك من نفسك. وماتثقيش في أي ساعة في المحطة.", "Close enough. Take care of yourself. And don't trust any clock at the station."),
        ], fx={"clues": ["forty_in_system", "clocks_warning"]}),
        shot("courier", 4, I(5, "A"), [
            L("N", "Die Leitung ist tot. Ein Mann in dunkler Jacke geht schnell zur Tür hinaus. Auf Miras Tisch liegt jetzt ein Umschlag.", "الخط فصل. راجل لابس جاكت غامق بيخرج من الباب بسرعة. وعلى ترابيزة ميرا دلوقتي فيه ظرف.", "The line is dead. A man in a dark jacket walks quickly out of the door. Now there's an envelope on Mira's table."),
        ]),
        order("q_courier", 4, I(5, "B"), [
            L("MIRA", "Moment! … Weg. Er hat nicht einmal gewartet.", "استنى! … مشي. ماستناش حتى.", "Wait! … Gone. He didn't even wait."),
        ], T("Was ist passiert? Bau den Satz im Präteritum.", "إيه اللي حصل؟ ركّب الجملة في الماضي البسيط.", "What happened? Build the sentence in the simple past."),
            [("table", "auf den Tisch"), ("env", "einen Umschlag"), ("courier", "Ein Kurier"), ("put", "legte")], ["courier", "put", "env", "table"],
            T("Richtig: «Ein Kurier legte einen Umschlag auf den Tisch.» legen → legte.", "صح: «Ein Kurier legte einen Umschlag auf den Tisch.» legen ← legte.", "Right: «Ein Kurier legte einen Umschlag auf den Tisch.» legen → legte."),
            T("Wer? – Was tat er? – Was? – Wohin?", "مين؟ – عمل إيه؟ – إيه؟ – فين؟", "Who? – What did he do? – What? – Where to?"),
            T("Ein Kurier legte …", "Ein Kurier legte …", "Ein Kurier legte …"),
            T("Präteritum: legen → legte", "الماضي البسيط: legen ← legte", "Simple past: legen → legte"), "legte",
            fx={"clues": ["courier_envelope"]}),
        timed("token", 4, I(5, "C"), [
            L("N", "Der Umschlag ist versiegelt. Durch das Papier fühlt Mira etwas Rundes, Schweres. Der Kurier ist noch auf der Straße.", "الظرف مختوم. من ورا الورق ميرا حاسة بحاجة مدوّرة وتقيلة. والمندوب لسه في الشارع.", "The envelope is sealed. Through the paper Mira feels something round and heavy. The courier is still in the street."),
        ], [
            {"id": "open", "de": "Den Umschlag sofort öffnen", "ar": "أفتح الظرف على طول", "en": "Open the envelope at once", "fx": {"flags": {"c15_open": True}, "clues": ["token_blank"]}},
            {"id": "follow", "de": "Dem Kurier nachlaufen", "ar": "أجري ورا المندوب", "en": "Run after the courier", "fx": {"flags": {"c15_follow": True}, "confidence": 2, "stress": 1}},
            {"id": "nika", "de": "Nika anrufen und alles erzählen", "ar": "أتصل بنيكا وأحكيلها كل حاجة", "en": "Call Nika and tell her everything", "fx": {"flags": {"c15_nika": True}, "rel": {"nika": 1}}},
        ], "nika"),
        shot("end", 4, I(5, "D"), [
            L("N", "Im Umschlag: eine Metallmarke. Keine Zahl, kein Name. Nur am Rand eine feine Kerbe.", "في الظرف: قطعة معدن مدوّرة. لا رقم ولا اسم. بس على الطرف حز رفيع.", "In the envelope: a metal token. No number, no name. Just a fine notch on the edge.", when={"c15_open": True}),
            L("N", "Draußen nur Regen und Fahrräder. Der Kurier ist verschwunden. Mira kommt nass zurück – der Umschlag liegt noch da.", "برّه مطر وعجل بس. المندوب اختفى. ميرا بترجع مبلولة – والظرف لسه مكانه.", "Outside only rain and bicycles. The courier has vanished. Mira comes back wet – the envelope is still there.", when={"c15_follow": True}),
            L("NIKA", "Sie hat angerufen? Wirklich sie? … Komm nach Hause. Und bring den Umschlag mit. Zu.", "هي اتصلت؟ هي بجد؟ … تعالي البيت. وهاتي الظرف معاكي. مقفول.", "She called? Really her? … Come home. And bring the envelope. Closed.", when={"c15_nika": True}),
            L("MIRA", "«Trau keiner Uhr am Bahnhof.» Dann fange ich bei den Uhren an. Heute Nacht. Nachtschicht.", "«ماتثقيش في أي ساعة في المحطة.» يبقى هبدأ بالساعات. النهارده بالليل. وردية الليل.", "«Don't trust any clock at the station.» Then I'll start with the clocks. Tonight. Night shift."),
        ], fx={"flags": {"hook_c15": True, "season3_done": True}, "journal": T("Eva Falk hat angerufen – zum ersten Mal seit Jahren. Sie würde Mira gern sehen, aber noch nicht. Die vierzig Sekunden gibt es noch, «in einem System, das jede Nacht läuft». Ihr Rat: «Trau keiner Uhr am Bahnhof.» Ein Kurier brachte einen Umschlag mit einer Metallmarke ohne Zahl.", "إيفا فالك اتصلت – لأول مرة من سنين. نفسها تشوف ميرا، بس مش دلوقتي. الأربعين ثانية لسه موجودين، «في سيستم بيشتغل كل ليلة». نصيحتها: «ماتثقيش في أي ساعة في المحطة.» مندوب جاب ظرف فيه قطعة معدن من غير رقم.", "Eva Falk called – for the first time in years. She'd like to see Mira, but not yet. The forty seconds still exist, «in a system that runs every night». Her advice: «Don't trust any clock at the station.» A courier brought an envelope with a metal token without a number.")}),
    ],
    [("mira", I(1, "D"))],
    [T("Die Nachricht abhören", "تسمع الرسالة", "Play the message") | {"id": "message"}, T("Ins Café gehen", "تروح الكافيه", "Go to the café") | {"id": "cafe"}, T("Den Anruf annehmen", "ترد على المكالمة", "Take the call") | {"id": "call"}],
    [{"id": "home", "x": 20, "y": 60, **T("Wohnung", "الشقة", "Flat")}, {"id": "cafe", "x": 65, "y": 45, **T("Café am Fluss", "الكافيه اللي على النهر", "Café by the river")}],
    I(2, "A"), I(5, "C"),
    nxt=T("Die Uhren", "الساعات", "The Clocks"),
)
