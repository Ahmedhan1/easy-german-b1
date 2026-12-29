import { and, eq, isNull } from "drizzle-orm";
import { sha256 } from "../auth/crypto";
import type { Student } from "../auth/student";
import type { Database } from "../db/client";
import { emailTokens } from "../db/schema";
import type { Language } from "../shared/languages";
import { hexNumber } from "../shared/random";
import { timestamp } from "../shared/values";
import { canSendMail, escapeHtml, isAllowanceUsed, type Mail, type MailEnv, sendMail, sentTodayQuery } from "./send";

type Kind = "verify" | "reset";
interface KindTexts {
  subject: string;
  body: string;
  button: string;
}
interface LetterTexts extends Record<Kind, KindTexts> {
  hello: (name: string) => string;
  notYou: string;
  copyLink: string;
}
const TEXTS: Record<Language, LetterTexts> = {
  ar: {
    hello: (name) => `أهلاً ${name}،`,
    verify: {
      subject: "أكّد بريدك الإلكتروني في dabei Deutsch",
      body: "اضغط على الزر حتى تأكد إن هذا البريد الإلكتروني الخاص بك. الرابط يعمل 3 أيام.",
      button: "تأكيد البريد الإلكتروني",
    },
    reset: {
      subject: "إعادة تعيين كلمة المرور – dabei Deutsch",
      body: "طلب أحدهم تغيير كلمة مرور حسابك. لو كنت أنت اضغط على الزر واختر كلمة مرور جديدة. الرابط يعمل ساعة واحدة ومرة واحدة فقط.",
      button: "اختر كلمة مرور جديدة",
    },
    notYou: "إذا لم تطلب هذا، تجاهل الرسالة وحسابك سيبقى كما هو.",
    copyLink: "إذا لم يعمل الزر، انسخ هذا الرابط:",
  },
  en: {
    hello: (name) => `Hi ${name},`,
    verify: {
      subject: "Confirm your email – dabei Deutsch",
      body: "Please confirm that this email address belongs to you. The link is valid for 3 days.",
      button: "Confirm email",
    },
    reset: {
      subject: "Reset your password – dabei Deutsch",
      body: "Someone asked to reset the password of your account. If it was you, choose a new password. The link works once and for one hour.",
      button: "Choose a new password",
    },
    notYou: "If you didn't ask for this, ignore this email – your account stays unchanged.",
    copyLink: "If the button doesn't work, copy this link:",
  },
  de: {
    hello: (name) => `Hallo ${name},`,
    verify: {
      subject: "Bestätige deine E-Mail – dabei Deutsch",
      body: "Bitte bestätige, dass diese E-Mail-Adresse dir gehört. Der Link gilt 3 Tage.",
      button: "E-Mail bestätigen",
    },
    reset: {
      subject: "Passwort zurücksetzen – dabei Deutsch",
      body: "Jemand möchte das Passwort deines Kontos zurücksetzen. Wenn du das warst, wähle ein neues Passwort. Der Link gilt einmal und eine Stunde.",
      button: "Neues Passwort wählen",
    },
    notYou: "Wenn du das nicht angefordert hast, ignoriere diese E-Mail – dein Konto bleibt unverändert.",
    copyLink: "Falls der Button nicht funktioniert, kopiere diesen Link:",
  },
};

/** Mail programs read neither classes nor style sheets, so the styles stand in the tags. */
function accountMail(language: Language, kind: Kind, name: string, link: string): Mail {
  const texts = TEXTS[language];
  const { subject, body, button } = texts[kind];
  const hello = texts.hello(name);
  const dir = language === "ar" ? "rtl" : "ltr";
  const href = escapeHtml(link);
  const html = `<!doctype html><html dir="${dir}"><body style="margin:0;background:#F3F5FA;font-family:Tahoma,Arial,sans-serif;color:#141B2D"><div style="max-width:520px;margin:0 auto;padding:28px 16px">
<div style="background:#16213A;border-radius:14px 14px 0 0;padding:18px 22px;color:#fff;font:700 18px Arial">dabei <span style="color:#F2B705">Deutsch</span></div>
<div style="background:#fff;border-radius:0 0 14px 14px;padding:24px 22px;line-height:1.7;font-size:15px" dir="${dir}"><p style="margin:0 0 10px">${escapeHtml(hello)}</p><p style="margin:0 0 20px">${escapeHtml(body)}</p>
<p style="margin:0 0 22px"><a href="${href}" style="display:inline-block;background:#F2B705;color:#0B1222;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:10px">${escapeHtml(button)}</a></p>
<p style="margin:0 0 6px;color:#5D6678;font-size:13px">${escapeHtml(texts.copyLink)}</p><p style="margin:0 0 18px;font-size:12px;word-break:break-all" dir="ltr"><a href="${href}" style="color:#3D2FA8">${href}</a></p>
<p style="margin:0;color:#5D6678;font-size:13px">${escapeHtml(texts.notYou)}</p></div><p style="text-align:center;color:#8A93A6;font-size:12px;margin-top:14px">dabeideutsch.com</p></div></body></html>`;
  const text = `${hello}\n\n${body}\n\n${button}: ${link}\n\n${texts.notYou}\n\ndabei Deutsch · dabeideutsch.com`;
  return { subject, html, text };
}

/** A secret for a link in a mail; the database only keeps its hash. An earlier link of the same kind ends. */
async function newToken(db: Database, userId: number, kind: Kind, email: string, lifetimeMs: number) {
  const token = hexNumber(32);
  const at = timestamp();
  const isEarlier = and(eq(emailTokens.userId, userId), eq(emailTokens.kind, kind), isNull(emailTokens.used));
  await db.batch([
    db.update(emailTokens).set({ used: at }).where(isEarlier),
    db.insert(emailTokens).values({
      ...{ hash: await sha256(token), userId, kind, email, created: at },
      expires: new Date(Date.now() + lifetimeMs).toISOString(),
    }),
  ]);
  return token;
}

const VERIFY_LIFETIME_MS = 3 * 86_400_000;
const RESET_LIFETIME_MS = 3_600_000;
type Receiver = Pick<Student, "id" | "email" | "firstName" | "name">;
type SiteEnv = MailEnv & { PUBLIC_ORIGIN: string };

/** Asks an account to confirm its email address; false when no mail went out. */
export async function sendVerification(
  db: Database,
  env: SiteEnv,
  { id, email, emailVerified, firstName, name }: Receiver & Pick<Student, "emailVerified">,
  language: Language,
): Promise<boolean> {
  if (!email || emailVerified || !canSendMail(env) || isAllowanceUsed(await sentTodayQuery(db))) return false;
  const token = await newToken(db, id, "verify", email, VERIFY_LIFETIME_MS);
  const link = `${env.PUBLIC_ORIGIN}/api/auth/verify?t=${token}`;
  return sendMail(db, env, email, "verify", accountMail(language, "verify", firstName || name, link));
}

/** Sends the link with which an account chooses a new password. */
export async function sendPasswordLink(
  db: Database,
  env: SiteEnv,
  { id, email, firstName, name }: Receiver,
  language: Language,
): Promise<boolean> {
  if (!email) return false;
  const token = await newToken(db, id, "reset", email, RESET_LIFETIME_MS);
  const link = `${env.PUBLIC_ORIGIN}/account/reset/?t=${token}`;
  return sendMail(db, env, email, "reset", accountMail(language, "reset", firstName || name, link));
}
