import { hmac, sha256 } from "../auth/crypto";
import { escapeHtml, type Mail } from "../mail/send";
import { UNIT_NAMES } from "../shared/kids-units";
import type { Language } from "../shared/languages";
import type { ParentReport } from "./report";

interface ReportTexts
  extends Record<
    | "confirmSubject"
    | "confirmButton"
    | "days"
    | "daysBefore"
    | "streak"
    | "units"
    | "allUnits"
    | "homework"
    | "nextUnit"
    | "note"
    | "nextSession"
    | "good"
    | "middling"
    | "nothing"
    | "button"
    | "stop"
    | "aboutUnits",
    string
  > {
  confirm: (name: string) => string;
  subject: (name: string) => string;
  heading: (name: string) => string;
}
const TEXTS: Record<Language, ReportTexts> = {
  ar: {
    confirmSubject: "تأكيد التقرير الأسبوعي | dabei Deutsch",
    confirm: (name) =>
      `طُلب إرسال تقرير أسبوعي عن تقدّم ${name} في تعلّم الألمانية إلى هذا البريد. اضغط الزر لتأكيد الاشتراك. إذا لم تطلب ذلك فتجاهل الرسالة ولن يصلك شيء.`,
    confirmButton: "أكّد التقرير الأسبوعي",
    subject: (name) => `تقرير ${name} الأسبوعي | dabei Deutsch`,
    heading: (name) => `أسبوع ${name} في تعلّم الألمانية`,
    days: "أيام المذاكرة هذا الأسبوع",
    daysBefore: "الأسبوع السابق",
    streak: "أيام متتالية",
    units: "وحدات أنهاها هذا الأسبوع",
    allUnits: "إجمالي الوحدات المكتملة",
    homework: "واجبات هذا الأسبوع",
    nextUnit: "الوحدة القادمة",
    note: "رسالة من المدرّب",
    nextSession: "الجلسة القادمة",
    good: "أسبوع ممتاز! شجّعه على الاستمرار بكلمة لطيفة.",
    middling: "بداية جيدة. عشر دقائق كل يوم تصنع فرقًا كبيرًا.",
    nothing: "لم يذاكر هذا الأسبوع. اختاروا معًا وقتًا ثابتًا، عشر دقائق بعد العصر تكفي.",
    button: "افتح التقرير الكامل",
    stop: "إيقاف التقرير الأسبوعي",
    aboutUnits:
      "وحدات الأطفال مبنية على اللعب والكلام. إكمالها إنجاز جميل، لكنه لا يعني أن الطفل اجتاز مستوى A1 أو A2 للكبار.",
  },
  en: {
    confirmSubject: "Confirm the weekly report | dabei Deutsch",
    confirm: (name) =>
      `A weekly report about ${name}'s German progress was requested for this address. Press the button to confirm. If this wasn't you, ignore this message and nothing will be sent.`,
    confirmButton: "Confirm weekly report",
    subject: (name) => `${name}'s weekly report | dabei Deutsch`,
    heading: (name) => `${name}'s week of German`,
    days: "Study days this week",
    daysBefore: "Week before",
    streak: "Days in a row",
    units: "Units finished this week",
    allUnits: "Units finished in total",
    homework: "Homework this week",
    nextUnit: "Next unit",
    note: "Message from the trainer",
    nextSession: "Next session",
    good: "A great week! A kind word helps to keep it going.",
    middling: "A good start. Ten minutes a day make a big difference.",
    nothing: "No studying this week. Pick a fixed time together: ten minutes in the afternoon are enough.",
    button: "Open the full report",
    stop: "Stop the weekly report",
    aboutUnits:
      "The children's units are built on play and speaking. Finishing them is a real achievement, but it does not mean that the adult level A1 or A2 has been passed.",
  },
  de: {
    confirmSubject: "Wochenbericht bestätigen | dabei Deutsch",
    confirm: (name) =>
      `Für diese Adresse wurde ein Wochenbericht über die Fortschritte von ${name} angefordert. Bitte bestätigen Sie mit dem Button. Wenn Sie das nicht waren, ignorieren Sie diese Nachricht.`,
    confirmButton: "Wochenbericht bestätigen",
    subject: (name) => `Wochenbericht: ${name} | dabei Deutsch`,
    heading: (name) => `Die Deutsch-Woche von ${name}`,
    days: "Lerntage diese Woche",
    daysBefore: "Woche davor",
    streak: "Tage in Folge",
    units: "Einheiten diese Woche geschafft",
    allUnits: "Einheiten insgesamt",
    homework: "Hausaufgaben diese Woche",
    nextUnit: "Nächste Einheit",
    note: "Nachricht vom Trainer",
    nextSession: "Nächster Termin",
    good: "Eine tolle Woche! Ein nettes Wort hilft beim Weitermachen.",
    middling: "Ein guter Anfang. Zehn Minuten am Tag machen viel aus.",
    nothing:
      "Diese Woche wurde nicht gelernt. Suchen Sie zusammen eine feste Zeit: zehn Minuten am Nachmittag reichen.",
    button: "Ganzen Bericht öffnen",
    stop: "Wochenbericht abbestellen",
    aboutUnits:
      "Die Kindereinheiten bestehen aus Spielen und Sprechen. Sie zu schaffen ist ein schöner Erfolg, heißt aber nicht, dass die Stufe A1 oder A2 für Erwachsene bestanden ist.",
  },
};

const CAIRO_TIME: Record<Language, string> = { ar: " (بتوقيت القاهرة)", en: " (Cairo time)", de: " (Kairoer Zeit)" };
const LOCALES: Record<Language, string> = { ar: "ar-EG-u-nu-latn", en: "en", de: "de" };
const GOOD_WEEK = 4;

/** The key in the links of these mails: whoever has the mail may confirm, open or stop the report. */
export const reportKey = async (secret: string, userId: number, mail: string) =>
  (await sha256(await hmac(secret, `pmail:${userId}:${mail}`))).slice(0, 48);
export const reportAddress = async (env: { SECRET: string; PUBLIC_ORIGIN: string }, userId: number, mail: string) =>
  `${env.PUBLIC_ORIGIN}/parent/#m.${userId}.${await reportKey(env.SECRET, userId, mail)}`;

function rowsOf(report: ParentReport, language: Language): [label: string, value: string][] {
  const texts = TEXTS[language];
  const { week, units, streak, kids } = report;
  const [session] = report.sessions;
  const nameOf = (unit: string) => UNIT_NAMES[unit] ?? unit;
  const when =
    session &&
    new Date(session.starts_at).toLocaleString(LOCALES[language], {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Africa/Cairo",
    }) + CAIRO_TIME[language];
  const ofUnits: [string, string][] = [
    [texts.units, week.units.map(nameOf).join(" · ") || "0"],
    [texts.allUnits, `${units.filter(({ done }) => done).length} / ${Object.keys(UNIT_NAMES).length}`],
  ];
  return [
    [texts.days, `${week.days} / 7`],
    [texts.daysBefore, `${week.prev} / 7`],
    [texts.streak, String(streak)],
    ...(kids || units.length ? ofUnits : [[texts.homework, String(week.hw)] as [string, string]]),
    ...(week.next ? [[texts.nextUnit, nameOf(week.next)] as [string, string]] : []),
    ...(when ? [[texts.nextSession, when] as [string, string]] : []),
  ];
}

/** Mail programs read neither classes nor style sheets, so the styles stand in the tags. */
const frame = (dir: string, content: string) =>
  `<!doctype html><html dir="${dir}"><body style="margin:0;background:#F3F5FA;font-family:Tahoma,Arial,sans-serif;color:#141B2D"><div style="max-width:560px;margin:0 auto;padding:28px 16px"><div style="background:#0B1F3A;border-radius:14px 14px 0 0;padding:18px 22px;color:#fff;font:700 18px Arial">dabei <span style="color:#F2B705">Deutsch</span></div><div dir="${dir}" style="background:#fff;border-radius:0 0 14px 14px;padding:24px 22px;line-height:1.8;font-size:15px">${content}</div></div></body></html>`;
const opening = (heading: string, lead: string) =>
  `<h2 style="margin:0 0 10px;font-size:20px">${escapeHtml(heading)}</h2><p style="margin:0 0 16px">${escapeHtml(lead)}</p>`;
const button = (link: string, label: string) =>
  `<p style="margin:0 0 18px"><a href="${escapeHtml(link)}" style="display:inline-block;background:#F2B705;color:#0B1222;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:10px">${escapeHtml(label)}</a></p>`;
const direction = (language: Language) => (language === "ar" ? "rtl" : "ltr");

/** Asks the owner of the address whether the weekly report is wanted. */
export function confirmationMail(language: Language, name: string, address: string): Mail {
  const texts = TEXTS[language];
  const subject = texts.confirmSubject;
  const lead = texts.confirm(name);
  const link = `${address}.ok`;
  return {
    subject,
    html: frame(direction(language), opening(subject, lead) + button(link, texts.confirmButton)),
    text: [subject, "", lead, "", "", `${texts.confirmButton}: ${link}`].join("\n"),
  };
}

export function weeklyMail(language: Language, report: ParentReport, address: string): Mail {
  const texts = TEXTS[language];
  const { name, week, note, kids } = report;
  const heading = texts.heading(name);
  const lead = week.days >= GOOD_WEEK ? texts.good : week.days ? texts.middling : texts.nothing;
  const rows = rowsOf(report, language);
  const stop = `${address}.stop`;
  const side = language === "ar" ? "left" : "right";
  const cell = "padding:9px 0;border-top:1px solid #E6EBF3";
  const table = rows.map(
    ([label, value]) =>
      `<tr><td style="${cell};color:#4b5568">${escapeHtml(label)}</td><td style="${cell};font-weight:700;text-align:${side}"><span dir="auto">${escapeHtml(value)}</span></td></tr>`,
  );
  const html = [
    opening(heading, lead),
    `<table style="width:100%;border-collapse:collapse;margin:0 0 18px">${table.join("")}</table>`,
    note &&
      `<div style="background:#FFF8E1;border-radius:10px;padding:12px 16px;margin:0 0 18px"><b>${escapeHtml(texts.note)}</b><br>${escapeHtml(note)}</div>`,
    button(address, texts.button),
    kids && `<p style="margin:0 0 14px;font-size:13px;color:#4b5568">${escapeHtml(texts.aboutUnits)}</p>`,
    `<p style="margin:0;font-size:13px"><a href="${escapeHtml(stop)}" style="color:#4b5568">${escapeHtml(texts.stop)}</a></p>`,
  ];
  const text = [
    ...[heading, "", lead, "", ...rows.map(([label, value]) => `${label}: ${value}`)],
    ...(note ? ["", `${texts.note}: ${note}`] : []),
    ...["", `${texts.button}: ${address}`],
    ...(kids ? ["", texts.aboutUnits, ""] : []),
    `${texts.stop}: ${stop}`,
  ];
  return {
    subject: texts.subject(name),
    html: frame(direction(language), html.filter(Boolean).join("")),
    text: text.join("\n"),
  };
}
