import type { Language } from "../../../shared/languages";

interface Hero {
  name: string;
  title: string;
  story: string;
  gift: string;
}
/** What the boss of a realm leaves open: two ways, and what each of them leads to. */
interface Vow {
  question: string;
  ways: [string, string];
  endings: [string, string];
}
interface DracheTexts {
  home: string;
  start: string;
  help: string;
  campaign: string;
  noSaving: string;
  fourWaves: string;
  focusHelp: string;
  sisterIsHome: string;
  anotherRoute: string;
  moves: string;
  next: string;
  replay: string;
  undo: string;
  confirm: string;
  orderSymbols: string;
  rotateTiles: string;
  followGold: string;
  hint: string;
  checkOrder: string;
  intro: string;
  bestFlight: string;
  quickFlight: string;
  dailyRun: string;
  rules: string;
  easyPace: string;
  fire: string;
  pause: string;
  sound: string;
  steer: string;
  streak: string;
  won: string;
  lost: string;
  reviewCalls: string;
  flyAgain: string;
  choosePower: string;
  dodge: string;
  resume: string;
  realms: string[];
  /** For each kind of stage. */
  goals: string[];
  stageKinds: string[];
  stages: string[];
  powers: { name: string; text: string }[];
  heroes: Hero[];
  vows: Vow[];
  relics: string[];
  riddles: string[];
}

export const DRACHE_TEXTS: Record<Language, DracheTexts> = {
  ar: {
    home: "البداية",
    start: "ابدأ المغامرة",
    help: "اسحب للتوجيه أو استخدم الأسهم. مرّ بالحلقات الذهبية واشحن الدرع من البلورات. اختر البوابة التي تحمل معنى النداء الألماني.",
    campaign: "خريطة الحملة",
    noSaving: "الحفظ غير متاح",
    fourWaves: "٤ موجات",
    focusHelp: "تركيز Q يبطّئ الزمن. الدرع مع النار يطلق نبضة مضاعفة.",
    sisterIsHome: "رجعت أخت لينا!",
    anotherRoute: "جرّب مسارًا آخر",
    moves: "حركات",
    next: "التالي",
    replay: "أعد المحاولة",
    undo: "تراجع",
    confirm: "تأكيد",
    orderSymbols: "رتّب الرموز حسب الدليل الألماني",
    rotateTiles: "لفّ القطع لتوصيل النور بين السهمين",
    followGold: "اتبع الأطراف الذهبية",
    hint: "تلميح",
    checkOrder: "راجع الترتيب",
    intro: "ثلاث ممالك، تنين واحد. اتبع النداءات الألمانية واكسر سيطرة تنين العاصفة.",
    bestFlight: "أفضل رحلة",
    quickFlight: "طيران سريع",
    dailyRun: "تحدي اليوم",
    rules:
      "اختر المسار باللمس أو 1، 2، 3. اختراق ٣ بوابات صحيحة يفتح المنطقة التالية. احمِ نفسك بالدرع أو فجّر الألغام بالنار F.",
    easyPace: "سرعة هادئة",
    fire: "نار",
    pause: "توقف",
    sound: "الصوت",
    steer: "اسحب للتوجيه · اجمع الطاقة",
    streak: "سلسلة صحيحة",
    won: "حرّرت الممالك!",
    lost: "هبوط اضطراري",
    reviewCalls: "راجع النداءات",
    flyAgain: "رحلة جديدة",
    choosePower: "اختر قوة",
    dodge: "⚠ غيّر مكانك أو اضرب بالنار",
    resume: "أكمل",
    realms: ["وادي الشمس", "جزر الجمر", "عرش العاصفة"],
    goals: [
      "اخترق الحلقات الذهبية",
      "",
      "المس البلورات السماوية",
      "فجّر الألغام بالنار",
      "",
      "اختر البوابة الصحيحة لصد الهجوم",
    ],
    stageKinds: ["سباق الحلقات", "فكّ الرموز", "إنقاذ البلورات", "تدمير الألغام", "صِل الشعاع", "مواجهة الزعيم"],
    stages: [
      "ممر الصقور",
      "شفرة المرسى",
      "فوانيس الضباب",
      "سياج الشوك",
      "منارة الريح",
      "حرّاس القمم",
      "سباق الرماد",
      "وعد الحدّاد",
      "سفن مفقودة",
      "قلب الأتون",
      "قفل النحاس",
      "آكل الجمر",
      "مدار القمر",
      "وصية النجوم",
      "نداء بعيد",
      "وابل الشهب",
      "عين المرصد",
      "آخر نجمة",
    ],
    powers: [
      {
        name: "قلب العنقاء",
        text: "استعد قلبين فورًا",
      },
      {
        name: "درع الجليد",
        text: "درع ٤ ثوانٍ وطاقة كاملة",
      },
      {
        name: "جاذبية النجوم",
        text: "مدى أوسع للحلقات والبلورات",
      },
    ],
    heroes: [
      {
        name: "Lina",
        title: "رسولة القمم",
        story: "فقدتُ أختي في عاصفة. وجدتُ علامتها على أول منارة. إن أضأناها فقد تجد طريق البيت.",
        gift: "جذب الحلقات والبلورات من بعيد",
      },
      {
        name: "Bruno",
        title: "حدّاد الرماد",
        story: "صنعتُ الأقفال التي حبست الرياح. ظننتها تحمي الميناء. الآن يجب أن أكسرها قبل أن تتجمد السفن.",
        gift: "نار أسرع وقلب إضافي",
      },
      {
        name: "Astra",
        title: "حارسة المرصد",
        story: "التنين يحرس آخر نجمة. الرسالة التي سمعناها ليست تهديدًا؛ إنها أخت لينا تطلب النجدة من داخل المرصد.",
        gift: "درع أطول وإبطاء الزمن",
      },
    ],
    vows: [
      {
        question: "لينا: المنارة مطفأة وهناك سفينة تغرق. فيمَ نستخدم آخر شعلة؟",
        ways: ["أنقذ الطاقم · قلبان إضافيان", "نوّر المنارة · وقت أطول عند البوابات"],
        endings: ["الطاقم الناجي بيدوّر على أخت لينا.", "ضوء المنارة كشف طريقًا سريًا."],
      },
      {
        question: "برونو: بقيت عندي سبيكة واحدة. أأصنع درعًا للقرية أم أقوّي لهب التنين؟",
        ways: ["احمِ القرية · درع تلقائي لكل موجة", "قوّي اللهب · النار بلا تكلفة طاقة"],
        endings: ["أهل القرية بنوا جسرًا للمرصد.", "برونو صهر أقفال المرصد."],
      },
      {
        question: "أسترا: إن فككنا اللعنة أنقذنا الحارس، وإن كسرنا البلورة حررنا أخت لينا أسرع. قرّر.",
        ways: ["فك اللعنة · أربع بوابات وقلب إضافي", "اكسر البلورة · ثلاث بوابات أسرع"],
        endings: [
          "رجعت أخت لينا على ظهر الحارس بعد ما تحرر من اللعنة.",
          "خرجت أخت لينا من البلورة. اختفى الحارس وبقيت ريشة زرقاء.",
        ],
      },
    ],
    relics: ["درع الجبل · قلب إضافي", "نبض الطاقة · شحنة بعد كل موجة", "جناح الزمن · تجدد أسرع"],
    riddles: [
      "القمر بعد الشمس والنجمة في الآخر.",
      "القمر أولًا والشمس أخيرًا. الزهرة قبل النجمة.",
      "القلب أخيرًا وقبله القمر مباشرة. التاج في الوسط والنجمة قبل الشمس.",
    ],
  },
  en: {
    home: "Home",
    start: "Take flight",
    help: "Drag or steer with the arrows. Fly through rings and collect crystals to charge your shield. Choose the gate that matches the German call.",
    campaign: "Campaign",
    noSaving: "Saving unavailable",
    fourWaves: "4 waves",
    focusHelp: "Focus Q slows time. Fire while shielded for a larger blast.",
    sisterIsHome: "Lina’s sister is home!",
    anotherRoute: "Try another route",
    moves: "moves",
    next: "Next",
    replay: "Replay",
    undo: "Undo",
    confirm: "Confirm",
    orderSymbols: "Order the symbols using the clue",
    rotateTiles: "Rotate tiles to connect both arrows",
    followGold: "Follow the gold outlines",
    hint: "Hint",
    checkOrder: "Check the order",
    intro: "Three realms. One dragon. Follow the German calls and break the storm dragon’s hold.",
    bestFlight: "Best flight",
    quickFlight: "Quick flight",
    dailyRun: "Daily run",
    rules: "Tap a gate or press 1, 2, 3. Clear three calls per realm. Shield with Space or destroy mines with F.",
    easyPace: "Easy pace",
    fire: "Fire",
    pause: "Pause",
    sound: "Sound",
    steer: "Drag to steer · Gather energy",
    streak: "Correct streak",
    won: "Realms restored!",
    lost: "Emergency landing",
    reviewCalls: "Review calls",
    flyAgain: "Fly again",
    choosePower: "Choose your power",
    dodge: "⚠ Dodge or use fire",
    resume: "Resume",
    realms: ["Sun Valley", "Ember Isles", "Storm Throne"],
    goals: [
      "Fly through gold rings",
      "",
      "Catch blue crystals",
      "Burn mines with fire",
      "",
      "Choose the right gates to strike",
    ],
    stageKinds: ["Ring race", "Decode", "Crystal rescue", "Siege", "Beam puzzle", "Boss duel"],
    stages: [
      "Falcon Pass",
      "Harbour code",
      "Fog lanterns",
      "Thorn wall",
      "Wind beacon",
      "Summit guard",
      "Ash race",
      "Smith’s oath",
      "Lost ships",
      "Furnace heart",
      "Copper lock",
      "Ember eater",
      "Moon orbit",
      "Star letter",
      "Distant call",
      "Meteor rain",
      "Observatory lens",
      "The last star",
    ],
    powers: [
      {
        name: "Phoenix heart",
        text: "Restore two hearts",
      },
      {
        name: "Ice shield",
        text: "Four-second shield and full charge",
      },
      {
        name: "Star magnet",
        text: "Wider ring and crystal collection",
      },
    ],
    heroes: [
      {
        name: "Lina",
        title: "Sky courier",
        story:
          "I lost my sister in a storm. Her mark is on the first beacon. Light it and she might find her way home.",
        gift: "Extended pickup range",
      },
      {
        name: "Bruno",
        title: "Ash smith",
        story:
          "I forged the locks that bound the wind to protect the port. Now I must break them before the ships freeze.",
        gift: "Fast fire and an extra heart",
      },
      {
        name: "Astra",
        title: "Star keeper",
        story: "The dragon guards the last star. That call was no threat. Lina’s sister is trapped in the observatory.",
        gift: "Long shield and time dilation",
      },
    ],
    vows: [
      {
        question: "Lina: A ship is sinking below the dark beacon. Where should our last flare go?",
        ways: ["Rescue crew · two hearts", "Light beacon · more gate time"],
        endings: ["The rescued crew is searching for Lina’s sister.", "The beacon revealed a hidden passage."],
      },
      {
        question: "Bruno: One ingot left. Protect the village or strengthen the dragon’s flame?",
        ways: ["Guard village · automatic wave shield", "Forge embers · fire costs no energy"],
        endings: ["The villagers built a bridge to the observatory.", "Bruno melted the observatory locks."],
      },
      {
        question:
          "Astra: We can lift the curse to save the guardian, or break the crystal to reach Lina’s sister sooner.",
        ways: ["Lift curse · four gates, one extra heart", "Break crystal · three faster gates"],
        endings: [
          "Lina’s sister rode home on the freed guardian.",
          "Lina’s sister stepped out. The guardian vanished, leaving one blue feather.",
        ],
      },
    ],
    relics: ["Mountain armour · +1 HP", "Recharge each wave", "Faster focus recovery"],
    riddles: [
      "The moon follows the sun. The star is last.",
      "Moon first, sun last. Flower before star.",
      "Heart last, moon immediately before it. Crown in the middle, star before sun.",
    ],
  },
  de: {
    home: "Start",
    start: "Losfliegen",
    help: "Ziehe oder nutze die Pfeile. Fliege durch Ringe und lade deinen Schild mit Kristallen. Wähle das passende Tor.",
    campaign: "Kampagne",
    noSaving: "Speichern nicht möglich",
    fourWaves: "4 Wellen",
    focusHelp: "Fokus Q verlangsamt die Zeit. Feuer mit Schild wirkt weiter.",
    sisterIsHome: "Linas Schwester ist zurück!",
    anotherRoute: "Anderer Kurs",
    moves: "Züge",
    next: "Weiter",
    replay: "Wiederholen",
    undo: "Zurück",
    confirm: "Prüfen",
    orderSymbols: "Ordne die Zeichen nach dem Hinweis",
    rotateTiles: "Drehe die Teile und verbinde die Pfeile",
    followGold: "Folge dem Goldrand",
    hint: "Tipp",
    checkOrder: "Prüfe die Reihenfolge",
    intro: "Drei Reiche. Ein Drache. Folge den Rufen und besiege den Sturmdrachen.",
    bestFlight: "Bester Flug",
    quickFlight: "Schnellflug",
    dailyRun: "Tagesflug",
    rules: "Tippe auf ein Tor oder drücke 1, 2, 3. Löse drei Aufgaben pro Reich. Schild: Leertaste. Feuer: F.",
    easyPace: "Langsam",
    fire: "Feuer",
    pause: "Pause",
    sound: "Ton",
    steer: "Ziehen · Energie sammeln",
    streak: "Serie",
    won: "Reiche befreit!",
    lost: "Notlandung",
    reviewCalls: "Rückblick",
    flyAgain: "Nochmal",
    choosePower: "Wähle eine Kraft",
    dodge: "⚠ Ausweichen oder feuern",
    resume: "Weiter",
    realms: ["Sonnental", "Glutinseln", "Sturmthron"],
    goals: [
      "Durchquere goldene Ringe",
      "",
      "Fange blaue Kristalle",
      "Zerstöre Minen mit Feuer",
      "",
      "Greife durch die richtigen Tore an",
    ],
    stageKinds: ["Ringrennen", "Entschlüsseln", "Kristallrettung", "Belagerung", "Lichtweg", "Drachenkampf"],
    stages: [
      "Falkenpass",
      "Hafencode",
      "Nebellaternen",
      "Dornenwall",
      "Windfeuer",
      "Gipfelwache",
      "Ascherennen",
      "Schmiedeeid",
      "Verlorene Schiffe",
      "Ofenherz",
      "Kupferschloss",
      "Glutfresser",
      "Mondbahn",
      "Sternenbrief",
      "Fernruf",
      "Meteorregen",
      "Sternenauge",
      "Letzter Stern",
    ],
    powers: [
      {
        name: "Phönixherz",
        text: "Zwei Herzen zurück",
      },
      {
        name: "Eisschild",
        text: "Vier Sekunden Schutz und volle Energie",
      },
      {
        name: "Sternmagnet",
        text: "Größerer Sammelradius",
      },
    ],
    heroes: [
      {
        name: "Lina",
        title: "Himmelsbotin",
        story: "Meine Schwester verschwand im Sturm. Ihr Zeichen ist am ersten Leuchtturm. Zeig ihr den Heimweg.",
        gift: "Größere Reichweite",
      },
      {
        name: "Bruno",
        title: "Ascheschmied",
        story:
          "Ich schmiedete die Windsperren zum Schutz des Hafens. Nun muss ich sie brechen, bevor die Schiffe einfrieren.",
        gift: "Schnellfeuer und ein Herz mehr",
      },
      {
        name: "Astra",
        title: "Sternwächterin",
        story:
          "Der Drache bewacht den letzten Stern. Das war keine Drohung. Linas Schwester ist in der Sternwarte gefangen.",
        gift: "Langer Schild und Zeitlupe",
      },
    ],
    vows: [
      {
        question: "Lina: Unter dem dunklen Turm sinkt ein Schiff. Wohin mit der letzten Leuchtrakete?",
        ways: ["Crew retten · zwei Herzen", "Turm beleuchten · mehr Zeit am Tor"],
        endings: ["Die Crew sucht Linas Schwester.", "Das Licht zeigte einen Geheimgang."],
      },
      {
        question: "Bruno: Noch ein Barren. Das Dorf schützen oder das Drachenfeuer verstärken?",
        ways: ["Dorf schützen · Schild je Welle", "Glut schmieden · Feuer ohne Energie"],
        endings: ["Das Dorf baute eine Brücke zur Sternwarte.", "Bruno schmolz die Schlösser der Sternwarte."],
      },
      {
        question:
          "Astra: Brechen wir den Fluch und retten den Wächter oder zerschlagen wir den Kristall, um schneller zu Lina zurückzukehren?",
        ways: ["Fluch lösen · vier Tore, ein Herz mehr", "Kristall brechen · drei schnellere Tore"],
        endings: [
          "Linas Schwester flog auf dem befreiten Wächter heim.",
          "Linas Schwester trat heraus. Vom Wächter blieb nur eine blaue Feder.",
        ],
      },
    ],
    relics: ["Bergpanzer · +1 Herz", "Energie je Welle", "Schnellerer Fokus"],
    riddles: ["☀ … ★", "☾ … ☀", "★ … ♥"],
  },
};
