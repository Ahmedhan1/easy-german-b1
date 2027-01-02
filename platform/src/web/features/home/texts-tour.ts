/** The pictures of the tour (platform/shots, made by scripts/take-shots.ts), in the order of the page. */
export const VIEWS = ["day", "book", "reading", "listening", "homework", "live", "games", "exam", "interview"] as const;

export const TOUR_TEXTS = {
  ar: {
    eyebrow: "جولة في المنصة",
    title: "هذا ما تراه عندما تدخل",
    lead: "صور حقيقية من حساب طالب للتجربة.",
    tryIt: "جرّب أول فصل مجانًا",
    views: [
      ["خطة لكل يوم", "تفتح المنصة فتجد خطوات اليوم بالترتيب، ووقت كل خطوة، وأين توقفت."],
      ["كتب تفاعلية", "نص وصوت وكلمات وقواعد وتمارين في الصفحة نفسها، والتصحيح فوري."],
      ["قراءة", "نصوص مصوّرة لكل مستوى. اضغط على أي كلمة لترى ترجمتها."],
      ["استماع", "حوارات من الحياة اليومية، مع النص وأسئلة بشكل الامتحان."],
      ["واجبات", "كتابة وكلام وتمارين. يُصحَّح الواجب فورًا، ويراجعه مدرّبك في باقات المدرّب."],
      ["جلسات مباشرة", "تختار الموعد الذي يناسبك وتدخل من حسابك. في باقات المدرّب."],
      ["ألعاب بالألماني", "قصص وتحقيقات وألعاب كلمات تكمل بها ما تعلّمته."],
      ["تدريب الامتحان", "امتحانات تجريبية بالأجزاء الأربعة بشكل جوته وtelc، بالوقت والدرجات."],
      ["محاكي المقابلة", "محاور يسألك بصوته وتجيب بصوتك، ثم ترى نقاط قوّتك وأخطاءك. في باقات المدرّب."],
    ],
  },
  en: {
    eyebrow: "Platform tour",
    title: "This is what you see inside",
    lead: "Real screenshots from a sample student's account.",
    tryIt: "Try the first chapter free",
    views: [
      [
        "A plan for every day",
        "Open the platform and find today's steps in order, how long each takes and where you stopped.",
      ],
      ["Interactive books", "Text, sound, words, grammar and exercises on one page, corrected at once."],
      ["Reading", "Illustrated texts for every level. Tap any word to see its translation."],
      ["Listening", "Everyday dialogues with the transcript and questions like those in the exam."],
      [
        "Homework",
        "Writing, speaking and exercises. Corrected at once, and reviewed by your trainer in the trainer packages.",
      ],
      ["Live sessions", "Pick the time that suits you and join from your account. In the trainer packages."],
      ["Games in German", "Stories, investigations and word games that put your German to use."],
      ["Exam practice", "Mock exams with all four parts in Goethe and telc format, timed and scored."],
      [
        "Interview simulator",
        "An interviewer asks out loud, you answer out loud, then see your strengths and mistakes. In the trainer packages.",
      ],
    ],
  },
  de: {
    eyebrow: "Rundgang",
    title: "Das siehst du, wenn du dich anmeldest",
    lead: "Echte Bilder aus dem Konto eines Beispielschülers.",
    tryIt: "Erstes Kapitel gratis testen",
    views: [
      [
        "Ein Plan für jeden Tag",
        "Du öffnest die Plattform und siehst die Schritte von heute, ihre Dauer und wo du aufgehört hast.",
      ],
      ["Interaktive Bücher", "Text, Ton, Wörter, Grammatik und Übungen auf einer Seite, sofort korrigiert."],
      ["Lesen", "Bebilderte Texte für jede Stufe. Tippe auf ein Wort und sieh die Übersetzung."],
      ["Hören", "Dialoge aus dem Alltag mit Text und Fragen wie in der Prüfung."],
      [
        "Hausaufgaben",
        "Schreiben, Sprechen und Übungen. Sofort korrigiert und in den Paketen mit Betreuung vom Trainer geprüft.",
      ],
      ["Live-Termine", "Du wählst eine passende Zeit und trittst aus deinem Konto bei. In den Paketen mit Betreuung."],
      ["Spiele auf Deutsch", "Geschichten, Ermittlungen und Wortspiele, in denen du dein Deutsch benutzt."],
      ["Prüfungstraining", "Modelltests mit allen vier Teilen im Format Goethe und telc, mit Zeit und Punkten."],
      [
        "Bewerbungssimulator",
        "Ein Interviewer fragt mit Stimme, du antwortest mit Stimme und siehst danach Stärken und Fehler. In den Paketen mit Betreuung.",
      ],
    ],
  },
} satisfies Record<string, { views: [string, string][] } & Record<string, unknown>>;

/** Week 2 of the real plan for A2 in 90 days with a trainer (learn/daily/a2-90-12), minutes without the optional steps. */
export const WEEK_MINUTES = [105, 110, 95, 105, 105, 65, 85];
export const WEEK_TEXTS = {
  ar: {
    eyebrow: "كيف تسير المذاكرة؟",
    title: "أسبوع من خطة حقيقية",
    lead: "الأسبوع الثاني من خطة A2 مع مدرّب في 90 يومًا. الوقت يشمل تمارين كتابك الدراسي.",
    day: "اليوم",
    minutes: "دقيقة",
    days: [
      "كلمات الأسبوع، وقاعدة الماضي Perfekt، وفصل من الكتاب التفاعلي.",
      "نص «Ein Wochenende in Hamburg» مع أسئلة وإملاء، وفصل من الكتاب.",
      "استماع «Pläne fürs Wochenende»، وكلمات، وفصل من الكتاب.",
      "كلام: تسجّل «Gemeinsam etwas planen» وتأخذ تصحيحًا فوريًا.",
      "كتابة: رسالة عن تدفئة معطّلة في الشقة، يراجعها مدرّبك.",
      "يوم خفيف: استماع وإملاء وما فاتك من الأسبوع.",
      "جلسة مباشرة مع مدرّبك، ومراجعة تصحيحات الأسبوع.",
    ],
  },
  en: {
    eyebrow: "How studying works",
    title: "One week of a real plan",
    lead: "Week 2 of the A2 plan with a trainer over 90 days. The time includes exercises in your course book.",
    day: "Day",
    minutes: "min",
    days: [
      "Words of the week, the past tense with Perfekt and a chapter of the interactive book.",
      "The text «Ein Wochenende in Hamburg» with questions and a dictation, and a chapter of the book.",
      "Listening: «Pläne fürs Wochenende», words and a chapter of the book.",
      "Speaking: you record «Gemeinsam etwas planen» and get feedback at once.",
      "Writing: a message about a broken heating, reviewed by your trainer.",
      "A light day: listening, a dictation and whatever is left of the week.",
      "A live session with your trainer, and the corrections of the week.",
    ],
  },
  de: {
    eyebrow: "So läuft das Lernen",
    title: "Eine Woche aus einem echten Plan",
    lead: "Woche 2 des A2-Plans mit Trainer über 90 Tage. Die Zeit enthält Übungen in deinem Kursbuch.",
    day: "Tag",
    minutes: "Min.",
    days: [
      "Wörter der Woche, das Perfekt und ein Kapitel im interaktiven Buch.",
      "Der Text «Ein Wochenende in Hamburg» mit Fragen und Diktat, dazu ein Kapitel im Buch.",
      "Hören: «Pläne fürs Wochenende», Wörter und ein Kapitel im Buch.",
      "Sprechen: Du nimmst «Gemeinsam etwas planen» auf und bekommst sofort Feedback.",
      "Schreiben: eine Nachricht über die kaputte Heizung, geprüft von deinem Trainer.",
      "Ein leichter Tag: Hören, Diktat und was von der Woche übrig ist.",
      "Live-Termin mit deinem Trainer und die Korrekturen der Woche.",
    ],
  },
};
