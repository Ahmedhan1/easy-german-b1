import type { Language } from "./language";

/** The number as WhatsApp wants it: 05######## is Saudi Arabia, any other number with a leading 0 is Egypt. */
function internationalNumber(number: string): string {
  const digits = number.replace(/\D/g, "").replace(/^00/, "");
  if (/^05\d{8}$/.test(digits)) return `966${digits.slice(1)}`;
  return digits.startsWith("0") ? `20${digits.slice(1)}` : digits;
}

export const whatsappLink = (number: string, text: string): string =>
  `https://wa.me/${internationalNumber(number)}?text=${encodeURIComponent(text)}`;

const LABELS: Record<Language, { page: string; level: string }> = {
  ar: { page: "الصفحة", level: "نتيجة اختبار المستوى" },
  en: { page: "Page", level: "Placement test result" },
  de: { page: "Seite", level: "Ergebnis Einstufungstest" },
};

/** The greeting with what sales needs to answer at once: the page, and the placement result when there is one. */
export function questionText(greeting: string, language: Language): string {
  let level: string | null = null;
  try {
    level = localStorage.getItem("dd_level");
  } catch {
    // blocked storage: the message goes without the level
  }
  const title = (document.querySelector("h1")?.textContent ?? document.title).replace(/\s+/g, " ").trim().slice(0, 90);
  const labels = LABELS[language];
  return [
    greeting,
    "",
    `${labels.page}: ${title}`,
    location.origin + location.pathname,
    ...(level ? [`${labels.level}: ${level}`] : []),
  ]
    .join("\n")
    .trim();
}
