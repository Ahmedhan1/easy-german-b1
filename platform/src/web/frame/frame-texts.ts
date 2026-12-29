import type { Language } from "../../shared/languages";

/** What the frame of the app says about the account and about itself. */
export const ACCOUNT_TEXTS = {
  ar: {
    recordingStopped: (isKept: boolean) =>
      `أوقفنا التسجيل لأنك انتقلت إلى صفحة أخرى.${isKept ? " تسجيلك محفوظ في صفحة الواجبات." : ""}`,
    sales: {
      message: (name: string, level: string) =>
        `أهلاً، أنا ${name} وأريد أن أشترك في dabei Deutsch.${level && ` نتيجة اختبار المستوى: ${level}.`} هل يمكنك أن ترشّح لي الباقة المناسبة وطرق الدفع؟`,
      email: "البريد الإلكتروني",
      account: "رقم الحساب",
      plan: "الاشتراك الحالي",
    },
    down: {
      title: "الخدمة مشغولة الآن",
      about: "حسابك وتقدّمك محفوظان. جرّب مرة أخرى بعد قليل.",
      again: "جرّب مرة أخرى",
    },
    withoutServer:
      "الدروس والكتب تعمل. الرسائل والحجز والتصحيح تعود بعد قليل، وتقدّمك محفوظ على هذا الجهاز ويُرسل تلقائيًا.",
    offline: "لا يوجد إنترنت الآن. أكمل التعلّم: عملك لا يضيع، ويُحفظ في حسابك عندما يعود الاتصال.",
    crash: {
      title: "لم تُفتح هذه الصفحة",
      about: "غالبًا بسبب انقطاع قصير في الاتصال. تقدّمك محفوظ.",
      again: "افتحها مرة أخرى",
      home: "الرئيسية",
    },
    locked: {
      title: "هذا القسم يُفتح بعد الاشتراك",
      about: "اشترك في باقة وفريقنا سيفعّل حسابك، وعندها تُفتح كل الأقسام.",
    },
    fault: "حصل خطأ بسيط. إن تكرر، حدّث الصفحة.",
    loading: "يحمّل…",
    back: "رجوع",
    confirmed: "بريدك الإلكتروني تأكّد ✓",
    desktopSite:
      "📱 متصفحك يعرض «نسخة سطح المكتب»، لذلك تظهر الصفحة كبيرة ومقصوصة. من قائمة المتصفح ⋮ ألغِ علامة «موقع سطح المكتب» لتظهر المنصة بحجم هاتفك.",
    taster: {
      title: "أنهيت التجربة المجانية 🎉",
      about:
        "أحسنت! جرّبت الآن طريقتنا: درس، تمرين، تصحيح فوري. باقي A1 وكل المستويات، المدرّب، جلسات الكلام والامتحانات بانتظارك في الباقات.",
      packages: "شاهد الباقات",
      later: "لاحقًا",
    },
    parent: {
      title: "متابعة أطفالي",
      about: "دروس كل طفل اليوم وهذا الأسبوع، وتقدّمه، واشتراكه.",
      open: "افتح لوحة ولي الأمر",
    },
    child: {
      title: "اطلب من ولي أمرك",
      about: "هذا الجزء يفتح بالاشتراك. ولي أمرك يشترك لك من حسابه، ثم تجده مفتوحًا هنا.",
      back: "ارجع إلى دروسي",
      login: "اسم الدخول",
      password: "لتغيير كلمة المرور اطلب من ولي أمرك.",
    },
  },
  en: {
    recordingStopped: (isKept: boolean) =>
      `Recording stopped because you opened another page.${isKept ? " It is kept under Homework." : ""}`,
    sales: {
      message: (name: string, level: string) =>
        `Hi, I'm ${name} and I'd like to subscribe to dabei Deutsch.${level && ` My placement result: ${level}.`} Could you recommend the right package and payment options?`,
      email: "Email",
      account: "Account",
      plan: "Current plan",
    },
    down: {
      title: "The service is busy right now",
      about: "Your account and progress are safe. Please try again in a little while.",
      again: "Try again",
    },
    withoutServer:
      "Lessons and books work. Messages, booking and corrections will be back shortly; your progress is saved on this device and sent automatically.",
    offline:
      "You are offline right now. Keep learning: nothing is lost, and your work is stored in your account when you are back online.",
    crash: {
      title: "This page did not open",
      about: "Usually a short break in the connection. Your progress is saved.",
      again: "Open it again",
      home: "Home",
    },
    locked: {
      title: "This section opens once you subscribe",
      about: "Pick a package and our team activates your account – then every section opens.",
    },
    fault: "Something went wrong. If it happens again, reload the page.",
    loading: "Loading…",
    back: "Back",
    confirmed: "Your email is confirmed ✓",
    desktopSite:
      "📱 Your browser shows the “desktop site”, so the page looks cut off. Open the browser menu ⋮ and untick “Desktop site” to see the phone version.",
    taster: {
      title: "You finished the free taster 🎉",
      about:
        "Well done! You've tried how we teach: lesson, practice, instant correction. The rest of A1 and every level, your trainer, speaking sessions and exams are waiting in the packages.",
      packages: "See the packages",
      later: "Later",
    },
    parent: {
      title: "My children",
      about: "What each child studied today and this week, progress and subscription.",
      open: "Open the parent page",
    },
    child: {
      title: "Ask your parent",
      about: "This part opens with a subscription. Your parent subscribes from their account and then it is open here.",
      back: "Back to my lessons",
      login: "User name",
      password: "Ask your parent to change the password.",
    },
  },
  de: {
    recordingStopped: (isKept: boolean) =>
      `Die Aufnahme wurde beendet, weil du die Seite gewechselt hast.${isKept ? " Sie liegt noch unter Hausaufgaben." : ""}`,
    sales: {
      message: (name: string, level: string) =>
        `Hallo, ich bin ${name} und möchte bei dabei Deutsch starten.${level && ` Mein Einstufungsergebnis: ${level}.`} Welches Paket passt zu mir und wie kann ich zahlen?`,
      email: "E-Mail",
      account: "Konto",
      plan: "Aktuelles Paket",
    },
    down: {
      title: "Der Dienst ist gerade ausgelastet",
      about: "Dein Konto und dein Fortschritt sind sicher. Bitte versuche es gleich noch einmal.",
      again: "Erneut versuchen",
    },
    withoutServer:
      "Lektionen und Bücher funktionieren. Nachrichten, Buchung und Korrektur sind bald zurück; dein Fortschritt ist auf diesem Gerät gespeichert und wird automatisch gesendet.",
    offline:
      "Du bist gerade offline. Lerne ruhig weiter: Nichts geht verloren, und alles wird gespeichert, sobald du wieder online bist.",
    crash: {
      title: "Diese Seite ließ sich nicht öffnen",
      about: "Meist war die Verbindung kurz weg. Dein Fortschritt ist gespeichert.",
      again: "Noch einmal öffnen",
      home: "Start",
    },
    locked: {
      title: "Dieser Bereich öffnet sich nach der Buchung",
      about: "Paket wählen – unser Team schaltet dein Konto frei, dann sind alle Bereiche offen.",
    },
    fault: "Da ist etwas schiefgelaufen. Wenn es wieder passiert, lade die Seite neu.",
    loading: "Lädt…",
    back: "Zurück",
    confirmed: "Deine E-Mail ist bestätigt ✓",
    desktopSite:
      "📱 Dein Browser zeigt die „Desktopwebsite“, deshalb wirkt die Seite abgeschnitten. Öffne das Browsermenü ⋮ und entferne den Haken bei „Desktopwebsite“.",
    taster: {
      title: "Du hast die Gratis-Kostprobe geschafft 🎉",
      about:
        "Super! Du hast unsere Methode getestet: Lektion, Übung, Sofortkorrektur. Der Rest von A1 und alle Niveaus, dein Trainer, Sprech-Sessions und Prüfungen warten in den Paketen.",
      packages: "Pakete ansehen",
      later: "Später",
    },
    parent: {
      title: "Meine Kinder",
      about: "Was jedes Kind heute und diese Woche gelernt hat, Fortschritt und Abo.",
      open: "Elternseite öffnen",
    },
    child: {
      title: "Frag deine Eltern",
      about: "Dieser Teil öffnet sich mit einem Abo. Deine Eltern abonnieren in ihrem Konto, dann ist er hier offen.",
      back: "Zurück zu meinen Lektionen",
      login: "Benutzername",
      password: "Das Passwort ändern deine Eltern für dich.",
    },
  },
} satisfies Record<Language, unknown>;
