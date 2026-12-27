import type { Language } from "../shared/languages";

type Texts = Record<Language, string>;

const TEXTS = {
  tooMany: {
    ar: "محاولات كثيرة، جرّب بعد قليل.",
    en: "Too many attempts, please try again later.",
    de: "Zu viele Versuche – bitte später erneut.",
  },
  paused: { ar: "المتجر متوقف مؤقتًا.", en: "The shop is paused.", de: "Der Shop ist pausiert." },
  priceChanged: {
    ar: "السعر تغيّر. حدّث الصفحة وراجع الإجمالي.",
    en: "Price changed. Refresh and check the total.",
    de: "Preis geändert. Bitte neu laden und Betrag prüfen.",
  },
  phone: {
    ar: "اكتب رقم هاتف/واتساب صحيح حتى نتواصل معك.",
    en: "Please enter a valid mobile / WhatsApp number.",
    de: "Bitte gib eine gültige Handy-/WhatsApp-Nummer an.",
  },
  nothingToBuy: {
    ar: "السلة فارغة أو هذه الكتب عندك بالفعل.",
    en: "Your cart is empty or you already own these books.",
    de: "Der Warenkorb ist leer oder du hast diese Bücher schon.",
  },
  noPackage: {
    ar: "هذه الباقة غير متاحة الآن.",
    en: "This package is not available right now.",
    de: "Dieses Paket ist gerade nicht verfügbar.",
  },
  chooseLevel: {
    ar: "اختر المستوى الذي تريد أن تبدأه.",
    en: "Choose the level you want to start.",
    de: "Wähle das Niveau, mit dem du starten willst.",
  },
  inReview: {
    ar: "عندك طلب اشتراك بإيصال ينتظر المراجعة. سنرد عليك قريبًا.",
    en: "You already have a subscription request with a receipt under review. We'll get back to you soon.",
    de: "Du hast schon eine Abo-Anfrage mit Beleg in Prüfung. Wir melden uns bald.",
  },
  childNeedsAccount: {
    ar: "هذا الحساب عليه اشتراك للكبار، وباقة الأطفال تحتاج حسابًا خاصًا بالطفل. أنشئ حساب الطفل أولًا ثم اطلب الباقة له.",
    en: "This account has a plan for adults; the kids' package needs the child's own account. Create the child's account first, then order the package for it.",
    de: "Dieses Konto hat ein Paket für Erwachsene; das Kinderpaket braucht ein eigenes Konto für das Kind. Leg zuerst das Kinderkonto an und bestell das Paket dafür.",
  },
  childAccount: {
    ar: "هذا الحساب عليه باقة أطفال. اطلب باقة الكبار من حساب آخر.",
    en: "This account has a kids' package. Please order the package for adults from another account.",
    de: "Dieses Konto hat ein Kinderpaket. Bestell das Paket für Erwachsene bitte mit einem anderen Konto.",
  },
  fileType: {
    ar: "ارفع صورة (JPG / PNG) أو PDF.",
    en: "Upload a picture (JPG / PNG) or a PDF.",
    de: "Lade ein Bild (JPG / PNG) oder ein PDF hoch.",
  },
  fileSize: {
    ar: "حجم الملف يجب أن يكون أقل من 8 ميجا.",
    en: "The file must be smaller than 8 MB.",
    de: "Die Datei muss kleiner als 8 MB sein.",
  },
  dailyLimit: {
    ar: "وصلت إلى حد التحميل اليومي لهذا الكتاب. جرّب غدًا.",
    en: "Daily download limit for this book reached. Try again tomorrow.",
    de: "Tageslimit für dieses Buch erreicht. Versuch es morgen wieder.",
  },
  preparing: {
    ar: "الملف يُجهَّز، جرّب بعد قليل.",
    en: "The file is being prepared, please try again later.",
    de: "Die Datei wird vorbereitet, bitte später erneut versuchen.",
  },
} satisfies Record<string, Texts>;

export type MessageName = keyof typeof TEXTS;
export const message = (name: MessageName, language: Language): string => TEXTS[name][language];
