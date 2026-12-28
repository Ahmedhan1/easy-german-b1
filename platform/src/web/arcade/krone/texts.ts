import type { Language } from "../../../shared/languages";

interface KroneTexts {
  toTheWorld: string;
  islands: string;
  atlasHelp: string;
  tradeRoutes: string;
  tradeHelp: string;
  keep: string;
  noTrade: string;
  cityDone: string;
  heading: string;
  flight: string;
  warp: string;
  freeBuild: string;
  spireRun: string;
  explore: string;
  undo: string;
  place: string;
  clearPlot: string;
  wrongOrder: string;
  title: string;
  intro: string;
  realmName: string;
  continueGame: string;
  enter: string;
  controls: string;
  instructions: string;
  resourcesHelp: string;
  back: string;
  rename: string;
  returnToCastle: string;
  savedHere: string;
  cannotSave: string;
  construction: string;
  plot: string;
  upgrade: string;
  remove: string;
  repair: string;
  clearBuildingPlot: string;
  built: string;
  tapToHear: string;
  visit: string;
  claim: string;
  landFirst: string;
  refills: string;
  gather: string;
  journal: string;
  destinations: string;
  setWaypoint: string;
  fastTravel: string;
  hint: string;
  united: string;
  dragonsTitle: string;
  market: string;
  autoFlight: string;
  liberate: string;
  buildUp: string;
  wellHeard: string;
  retreated: string;
  liberated: string;
  dragonCame: string;
  needsRoom: string;
  needsOpenGround: string;
  protectKeep: string;
  victory: string;
  keepLost: string;
  storm: string;
  saga: string;
  spireHint: string;
  faceFoe: string;
  onGround: string;
  rider: string;
  dismount: string;
  callDragon: string;
  mount: string;
  land: string;
  takeOff: string;
  fire: string;
  sword: string;
  raid: string;
  stormThrone: string;
  chooseRelic: string;
  stormStory: string;
  stormHelp: string;
  challenge: string;
  elite: string;
  fireOrHeal: string;
  routeIsSafe: string;
  withdrew: string;
  dodges: string;
  toRelics: string;
  newRun: string;
  resume: string;
  withdraw: string;
  heal: string;
  fury: string;
  defend: string;
  defendHelp: string;
  callWave: string;
  removeQuestion: string;
  removeNow: string;
  cancel: string;
  needsArcade: string;
  build: string;
  book: string;
  pause: string;
  climb: string;
  descend: string;
  /** What can be built at the keep, by the kind of building, and what it does. */
  buildings: string[];
  effects: string[];
  /** The errands of Lina, Bruno and Astra. */
  errands: string[];
  /** The places of the valley, and then the four islands. */
  sites: string[];
  provinces: string[];
  relics: string[];
  dragons: { name: string; gift: string }[];
  /** What can stand on a square of an island; the first one clears it. */
  pieces: string[];
}

export const KRONE_TEXTS: Record<Language, KroneTexts> = {
  ar: {
    toTheWorld: "رجوع للعالم",
    islands: "الجزر",
    atlasHelp: "اختر جزيرة. حلّق بنفسك أو استخدم الطيران المساعد. بعد أول هبوط يُفتح السفر الفوري والبناء الحر.",
    tradeRoutes: "طرق التجارة",
    tradeHelp:
      "صِل السوق بالمنارة بطريق. كل ٣٠ ثانية تكسب قطعة ذهب واحدة، أو ٣ لكل جزيرة إذا فتحت طريقين. صِل البستان للخشب والبرج للحجر والطاحونة للطعام.",
    keep: "القلعة",
    noTrade: "صِل السوق بالمنارة بطريق لتصدير المنتجات.",
    cityDone: "ازدهرت المدينة!",
    heading: "اتجاه",
    flight: "رحلة",
    warp: "سفر فوري",
    freeBuild: "بناء حر",
    spireRun: "سباق الأبراج",
    explore: "تجوّل",
    undo: "تراجع",
    place: "وضع",
    clearPlot: "ابعد عن مكان البناء",
    wrongOrder: "حاول الترتيب مرة أخرى",
    title: "مملكة التنانين",
    intro: "قطع حراس الرماد طريق النهر. افتح «العهد» واسمع نداء التنين بالألمانية لتوحّد الممالك.",
    realmName: "اسم المملكة",
    continueGame: "أكمل",
    enter: "ادخل العالم",
    controls: "التحكم",
    instructions:
      "حرّك العصا أو استخدم W و S للتقدم والرجوع و A و D للّف. اسحب المشهد للنظر حولك. ↑ و ↓ أو Q و E للارتفاع والانخفاض. L هبوط، R نزول أو استدعاء أو ركوب، F هجوم. اضغط اسم المكان لاختيار وجهة. اضغط كلمة ألمانية لتسمعها وترى مثالًا وتجمع الموارد بعد الهبوط.",
    resourcesHelp: "الموارد بالترتيب: خشب، حجر، طعام. الإنتاج كل ٣٠ ثانية لعب.",
    back: "رجوع",
    rename: "تغيير الاسم",
    returnToCastle: "العودة للقلعة",
    savedHere: "الحفظ على الجهاز",
    cannotSave: "الحفظ متعذّر",
    construction: "تخطيط المملكة",
    plot: "قطعة",
    upgrade: "طوّر",
    remove: "إزالة",
    repair: "إصلاح",
    clearBuildingPlot: "ابتعد عن الأرض أولًا",
    built: "تم البناء",
    tapToHear: "اضغط Deutsch لإعادة الصوت",
    visit: "استكشف",
    claim: "استلم المكافأة",
    landFirst: "اهبط أولًا",
    refills: "بيتجدّد خلال دقيقة",
    gather: "اجمع",
    journal: "دفتر الرحلة",
    destinations: "الوجهات",
    setWaypoint: "حدد وجهتك",
    fastTravel: "سفر سريع",
    hint: "المعنى",
    united: "اتّحدت الممالك!",
    dragonsTitle: "التنانين",
    market: "سوق القوافل",
    autoFlight: "اركب تنينك للرحلة التلقائية. حرّكه لإلغاء الرحلة. افتح الكلمة عند الوصول.",
    liberate: "حرّر المنطقة · استهدف بالزر العلوي واضرب",
    buildUp: "تشييد",
    wellHeard: "أحسنت! قوة مضاعفة ٥ ثوانٍ",
    retreated: "انسحاب · يمكنك المحاولة مرة أخرى",
    liberated: "تحررت! افتح الكلمة للبناء",
    dragonCame: "وصل التنين",
    needsRoom: "جرّب مكانًا أوسع",
    needsOpenGround: "اختر أرضًا خالية",
    protectKeep: "احمِ القلعة",
    victory: "انتصار!",
    keepLost: "سقطت القلعة. تحصيناتك باقية.",
    storm: "العاصفة",
    saga: "العهد",
    spireHint: "دليل الأبراج",
    faceFoe: "واجه أقرب عدو",
    onGround: "على الأرض",
    rider: "فارس",
    dismount: "انزل",
    callDragon: "نادِ",
    mount: "اركب",
    land: "اهبط",
    takeOff: "طير",
    fire: "نار",
    sword: "سيف",
    raid: "غارة",
    stormThrone: "عرش العاصفة",
    chooseRelic: "اختر أثرًا واحدًا للمملكة",
    stormStory:
      "فولتار يحاصر قوافل النهر. نفّذ الاتجاهات الألمانية بالترتيب قبل البرق. اضغط الجملة للترجمة. يمكنك إعادة الحركة قبل انتهاء الوقت.",
    stormHelp:
      "بعد التفادي اختر النار أو العلاج. ٣ مراوغات تشحن ضربة ثلاثية. الحدّاد والأبراج يزيدان الضرر، والأسوار تقوّي درعك.",
    challenge: "ابدأ المواجهة",
    elite: "النخبة",
    fireOrHeal: "اضرب أو اتعافى",
    routeIsSafe: "الطريق آمن!",
    withdrew: "انسحبت القافلة",
    dodges: "مراوغات ناجحة",
    toRelics: "اختر أثرًا",
    newRun: "جولة جديدة",
    resume: "أكمل",
    withdraw: "انسحاب",
    heal: "علاج",
    fury: "غضب",
    defend: "دافع عن مملكتك",
    defendHelp:
      "الغزاة يتحركون نحو القلعة. واجههم بالنار أو بالسيف. الأبراج تضرب تلقائيًا، والأسوار تبطّئ الغزاة وتؤذيهم.",
    callWave: "ابدأ الدفاع",
    removeQuestion: "إزالة المبنى بدون استرداد الموارد؟",
    removeNow: "إزالة",
    cancel: "إلغاء",
    needsArcade: "اللعبة متاحة للمشتركين في الألعاب",
    build: "بناء",
    book: "دفتر",
    pause: "إيقاف",
    climb: "ارتفاع",
    descend: "انخفاض",
    buildings: ["مزرعة", "برج رماة", "سور", "حدّاد", "منشرة", "محجر"],
    effects: [
      "ينتج الطعام",
      "يطلق سهامًا تلقائيًا",
      "يصد الغزاة القريبين",
      "يزيد ضرر السيف والنار",
      "ينتج الخشب",
      "ينتج الحجر",
    ],
    errands: [
      "هات خشب وحجر من بوابتي الغرب والشرق. هعلّم تنينك يطير أسرع.",
      "اجمع موارد بوابتي الشمال والجنوب. هضيف حارسًا للقلعة.",
      "اجمع موارد البوابات الأربع لتفتح السفر السريع بينها.",
    ],
    sites: [
      "القلعة",
      "غابة الغرب",
      "منجم الشرق",
      "نار الشمال",
      "عين الجنوب",
      "Lina",
      "Bruno",
      "Astra",
      "غابة الزمرد",
      "حصن الرماد",
      "مدينة الجليد",
      "الجسر الغربي",
      "تلال الزمرّد",
      "ساحل الرماد",
      "جزيرة البلّور",
      "خليج التجّار",
    ],
    provinces: ["قرية الحطابين · خشب", "حصن الرماد · حجر", "مدينة الجليد · ذهب", "مرفأ صيد · غذاء وذهب"],
    relics: ["الريح · سرعة الطيران +٢٥٪", "الجمر · نار كل ٠٫٤٥ ثانية", "التاج · ٣ ذهب كل ٣٠ ثانية"],
    dragons: [
      {
        name: "Neris",
        gift: "تنين المدّ · طيران سريع",
      },
      {
        name: "Linde",
        gift: "تنين الغابة · حصاد مضاعف",
      },
      {
        name: "Brand",
        gift: "تنين الرماد · لهب مضاعف",
      },
      {
        name: "Frost",
        gift: "تنين الجليد · يبطّئ الأعداء",
      },
    ],
    pieces: ["إزالة", "منزل", "بستان", "طاحونة", "برج", "سوق", "نافورة", "طريق", "منارة"],
  },
  en: {
    toTheWorld: "Return",
    islands: "Islands",
    atlasHelp: "Fly yourself or use assisted flight. First landing unlocks instant travel and free building.",
    tradeRoutes: "Trade routes",
    tradeHelp:
      "Link a market and beacon to one road. Earn one gold per 30 seconds, or three per island with two or more routes. Add gardens for wood, towers for stone and mills for food.",
    keep: "Keep",
    noTrade: "Connect market and beacon by road for exports.",
    cityDone: "City flourishing!",
    heading: "Heading",
    flight: "Fly",
    warp: "Warp",
    freeBuild: "Free build",
    spireRun: "Spire run",
    explore: "Explore",
    undo: "Undo",
    place: "Place",
    clearPlot: "Clear the plot",
    wrongOrder: "Try the order again",
    title: "Dragon Realm",
    intro: "The Ash Guard cut the river route. Open Saga and follow your dragon’s German calls to reunite the realms.",
    realmName: "Realm name",
    continueGame: "Continue",
    enter: "Enter",
    controls: "Controls",
    instructions:
      "Drag the stick or use W/S to move and reverse. A/D to turn. Drag the view to look around. Q/E climb and descend, L land, R dismount, call or mount. F attacks. Choose a waypoint above. Open a German word to hear it, then collect supplies on landing.",
    resourcesHelp: "Resources: wood, stone, food. Production every 30 seconds of play.",
    back: "Back",
    rename: "Rename",
    returnToCastle: "Return to castle",
    savedHere: "Device save",
    cannotSave: "Storage blocked",
    construction: "Construction",
    plot: "Plot",
    upgrade: "Upgrade",
    remove: "Remove",
    repair: "Repair",
    clearBuildingPlot: "Clear the plot first",
    built: "Built",
    tapToHear: "Tap Deutsch to replay",
    visit: "Visit",
    claim: "Claim",
    landFirst: "Land first",
    refills: "Refills in one minute",
    gather: "Gather",
    journal: "Journal",
    destinations: "Destinations",
    setWaypoint: "Set waypoint",
    fastTravel: "Fast travel",
    hint: "Hint",
    united: "The realms stand united!",
    dragonsTitle: "Dragons",
    market: "Caravan exchange",
    autoFlight: "Mount to fly automatically. Steer to cancel. Open the word on arrival.",
    liberate: "Liberate · tap target and attack",
    buildUp: "Build",
    wellHeard: "Great! Double power for 5s",
    retreated: "Retreat · try again",
    liberated: "Free! Open the word to rebuild",
    dragonCame: "Dragon summoned",
    needsRoom: "Find open ground",
    needsOpenGround: "Find open ground",
    protectKeep: "Protect the keep",
    victory: "Victory!",
    keepLost: "Keep lost. Buildings retained.",
    storm: "Storm",
    saga: "Saga",
    spireHint: "Spire hint",
    faceFoe: "Face nearest foe",
    onGround: "Ground",
    rider: "Rider",
    dismount: "Dismount",
    callDragon: "Call",
    mount: "Ride",
    land: "Land",
    takeOff: "Fly",
    fire: "Fire",
    sword: "Sword",
    raid: "Raid",
    stormThrone: "Storm Throne",
    chooseRelic: "Equip one realm relic",
    stormStory:
      "Voltar hunts the river caravans. Enter each German direction in order before lightning strikes. Tap the sentence for a hint. Re-enter to correct.",
    stormHelp:
      "After dodging, fire or heal. Three dodges charge triple damage. Forges and towers add damage. Walls add armour.",
    challenge: "Challenge",
    elite: "Elite",
    fireOrHeal: "Fire or heal",
    routeIsSafe: "The route is safe!",
    withdrew: "The caravan withdrew",
    dodges: "Dodges",
    toRelics: "Choose relic",
    newRun: "New run",
    resume: "Resume",
    withdraw: "Withdraw",
    heal: "Heal",
    fury: "Fury",
    defend: "Defend the realm",
    defendHelp:
      "Raiders advance on the castle. Use fire or sword. Towers fire automatically and walls slow and damage raiders.",
    callWave: "Call wave",
    removeQuestion: "Remove without refund?",
    removeNow: "Remove",
    cancel: "Cancel",
    needsArcade: "Available with Arcade access",
    build: "Build",
    book: "Journal",
    pause: "Pause",
    climb: "Climb",
    descend: "Descend",
    buildings: ["Farm", "Tower", "Wall", "Forge", "Sawmill", "Quarry"],
    effects: [
      "Produces food",
      "Auto-fires at invaders",
      "Delays nearby invaders",
      "Boosts sword and fire",
      "Produces timber",
      "Produces stone",
    ],
    errands: [
      "Bring wood and stone from the west and east gates. I’ll teach your dragon to fly faster.",
      "Gather supplies at the north and south gates. I’ll guard the castle.",
      "Claim supplies at all four gates to unlock fast travel.",
    ],
    sites: [
      "Keep",
      "Westwood",
      "East mine",
      "North flame",
      "South spring",
      "Lina",
      "Bruno",
      "Astra",
      "Emerald Grove",
      "Ash Keep",
      "Ice City",
      "West Bridge",
      "Emerald Hills",
      "Cinder Coast",
      "Crystal Isle",
      "Merchant Bay",
    ],
    provinces: ["Logging village · wood", "Ash fortress · stone", "Ice city · gold", "Fishing harbour · food and gold"],
    relics: ["Wind · +25% flight", "Ember · fire every 0.45 s", "Crown · 3 gold per 30 s"],
    dragons: [
      {
        name: "Neris",
        gift: "Tide · swift flight",
      },
      {
        name: "Linde",
        gift: "Forest · double gathering",
      },
      {
        name: "Brand",
        gift: "Ash · double damage",
      },
      {
        name: "Frost",
        gift: "Ice · slows enemies",
      },
    ],
    pieces: ["Erase", "House", "Garden", "Mill", "Tower", "Market", "Fountain", "Road", "Beacon"],
  },
  de: {
    toTheWorld: "Zurück",
    islands: "Inseln",
    atlasHelp: "Fliege selbst oder mit Flugassistent. Nach der Landung kannst du frei bauen und schnellreisen.",
    tradeRoutes: "Handelswege",
    tradeHelp:
      "Verbinde Markt und Leuchtturm mit einem Weg. Alle 30 Sekunden gibt es ein Gold, ab zwei Inseln je drei. Gärten liefern Holz, Türme Stein, Mühlen Nahrung.",
    keep: "Burg",
    noTrade: "Verbinde Markt und Leuchtturm mit einem Weg für den Export.",
    cityDone: "Die Stadt blüht!",
    heading: "Richtung",
    flight: "Flug",
    warp: "Sofort",
    freeBuild: "Frei bauen",
    spireRun: "Runenflug",
    explore: "Erkunden",
    undo: "Zurück",
    place: "Setzen",
    clearPlot: "Platz freimachen",
    wrongOrder: "Reihenfolge wiederholen",
    title: "Drachenreich",
    intro:
      "Die Aschewache blockiert den Fluss. Öffne die Saga und folge den Rufen deines Drachen, um die Reiche zu vereinen.",
    realmName: "Name des Reichs",
    continueGame: "Weiter",
    enter: "Betreten",
    controls: "Steuerung",
    instructions:
      "Stick oder W/S zum Fliegen und Zurücksetzen, A/D zum Drehen. Ziehe die Ansicht, um dich umzusehen. Q/E Höhe, L landen, R absteigen, rufen oder aufsteigen. F Angriff. Wähle oben ein Ziel. Öffne ein Wort und sammle nach der Landung Vorräte.",
    resourcesHelp: "Holz, Stein, Nahrung. Produktion alle 30 Spielsekunden.",
    back: "Zurück",
    rename: "Umbenennen",
    returnToCastle: "Zur Burg",
    savedHere: "Lokaler Spielstand",
    cannotSave: "Speichern gesperrt",
    construction: "Bauplan",
    plot: "Bauplatz",
    upgrade: "Ausbau",
    remove: "Abbau",
    repair: "Reparatur",
    clearBuildingPlot: "Bauplatz freimachen",
    built: "Gebaut",
    tapToHear: "Zum Anhören Deutsch drücken",
    visit: "Erkunde",
    claim: "Abholen",
    landFirst: "Zuerst landen",
    refills: "In einer Minute wieder bereit",
    gather: "Sammeln",
    journal: "Reisebuch",
    destinations: "Ziele",
    setWaypoint: "Ziel wählen",
    fastTravel: "Schnellreise",
    hint: "Hinweis",
    united: "Das Reich ist vereint!",
    dragonsTitle: "Drachen",
    market: "Karawanenmarkt",
    autoFlight: "Aufsteigen für den Autoflug. Lenken zum Abbrechen. Öffne am Ziel das Wort.",
    liberate: "Befreien · Ziel antippen und angreifen",
    buildUp: "Bauen",
    wellHeard: "Stark! Doppelte Kraft für 5s",
    retreated: "Rückzug · versuch es erneut",
    liberated: "Befreit! Wort zum Aufbau öffnen",
    dragonCame: "Drache gerufen",
    needsRoom: "Mehr Platz nötig",
    needsOpenGround: "Freie Fläche suchen",
    protectKeep: "Verteidige die Burg",
    victory: "Sieg!",
    keepLost: "Burg gefallen. Gebäude bleiben.",
    storm: "Sturm",
    saga: "Saga",
    spireHint: "Runenhilfe",
    faceFoe: "Gegner anvisieren",
    onGround: "Boden",
    rider: "Ritter",
    dismount: "Absteigen",
    callDragon: "Rufen",
    mount: "Reiten",
    land: "Landen",
    takeOff: "Fliegen",
    fire: "Feuer",
    sword: "Schwert",
    raid: "Angriff",
    stormThrone: "Sturmthron",
    chooseRelic: "Ein Reichsrelikt wählen",
    stormStory:
      "Voltar jagt die Flusskarawanen. Gib die Richtungen vor dem Blitz der Reihe nach ein. Tippe für Hilfe. Erneute Eingabe korrigiert.",
    stormHelp:
      "Nach dem Ausweichen feuern oder heilen. Dreimal ausweichen lädt den Dreifachschlag. Schmieden und Türme stärken Angriffe, Mauern den Schutz.",
    challenge: "Kampf",
    elite: "Elite",
    fireOrHeal: "Feuern oder heilen",
    routeIsSafe: "Der Weg ist frei!",
    withdrew: "Die Karawane floh",
    dodges: "Ausgewichen",
    toRelics: "Relikt wählen",
    newRun: "Neue Runde",
    resume: "Weiter",
    withdraw: "Rückzug",
    heal: "Heilen",
    fury: "Wut",
    defend: "Burg verteidigen",
    defendHelp: "Angreifer ziehen zur Burg. Türme schießen automatisch. Mauern bremsen und verletzen sie.",
    callWave: "Angriff starten",
    removeQuestion: "Ohne Erstattung entfernen?",
    removeNow: "Entfernen",
    cancel: "Abbrechen",
    needsArcade: "Mit Arcade-Zugang verfügbar",
    build: "Bauen",
    book: "Buch",
    pause: "Pause",
    climb: "Höher",
    descend: "Sinken",
    buildings: ["Bauernhof", "Turm", "Mauer", "Schmiede", "Sägewerk", "Steinbruch"],
    effects: ["Nahrung", "Schießt automatisch", "Hält Angreifer auf", "Verstärkt Schwert und Feuer", "Holz", "Stein"],
    errands: [
      "Sammle Holz und Stein im Westen und Osten. Dein Drache fliegt dann schneller.",
      "Sammle Vorräte im Norden und Süden. Ich verteidige die Burg.",
      "Hol an allen vier Toren Vorräte, um die Schnellreise freizuschalten.",
    ],
    sites: [
      "Burg",
      "Westwald",
      "Ostmine",
      "Nordfeuer",
      "Südquelle",
      "Lina",
      "Bruno",
      "Astra",
      "Smaragdwald",
      "Ascheburg",
      "Eisstadt",
      "Westbrücke",
      "Smaragdhügel",
      "Aschenküste",
      "Kristallinsel",
      "Händlerbucht",
    ],
    provinces: ["Holzfällerdorf · Holz", "Ascheburg · Stein", "Eisstadt · Gold", "Fischereihafen · Nahrung und Gold"],
    relics: ["Wind · +25% Flugtempo", "Glut · Feuer alle 0,45 s", "Krone · 3 Gold je 30 s"],
    dragons: [
      {
        name: "Neris",
        gift: "Flut · schneller Flug",
      },
      {
        name: "Linde",
        gift: "Wald · doppelte Ernte",
      },
      {
        name: "Brand",
        gift: "Asche · doppelter Schaden",
      },
      {
        name: "Frost",
        gift: "Eis · bremst Gegner",
      },
    ],
    pieces: ["Löschen", "Haus", "Garten", "Mühle", "Turm", "Markt", "Brunnen", "Weg", "Leuchtturm"],
  },
};
