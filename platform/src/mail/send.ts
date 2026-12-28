import { and, count, eq, gte } from "drizzle-orm";
import type { Database } from "../db/client";
import { mailLog } from "../db/schema";
import { parseJson, timestamp, today } from "../shared/values";

/** The service that delivers our mail: the first one there is a key for. */
export interface MailEnv {
  /** Tests: nothing is sent, the text is written into the log. */
  MAIL_MOCK?: string;
  CF_EMAIL_TOKEN?: string;
  CF_ACCOUNT_ID?: string;
  RESEND_API_KEY?: string;
  BREVO_API_KEY?: string;
  MAIL_FROM?: string;
}

export interface Mail {
  subject: string;
  html: string;
  text: string;
}
interface Letter extends Mail {
  to: string;
  from: string;
}

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
/** Text inside the HTML of a mail. */
export const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (sign) => ENTITIES[sign] ?? sign);

const SENDER = "dabei Deutsch";
/** Our own account; its number is no secret. */
const ACCOUNT_ID = "4679bb21f13d7a85e83c68ea96972c34";
const DEFAULT_FROM = "no-reply@dabeideutsch.com";
/** What the free plan of the mail service allows in a day, less a few for passwords. */
const MAILS_PER_DAY = 95;

const post = (url: string, headers: Record<string, string>, body: object) =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });

async function check(service: string, response: Response) {
  if (!response.ok) throw new Error(`${service} ${response.status} ${(await response.text()).slice(0, 160)}`);
}

async function byCloudflare(env: MailEnv, { to, from, subject, html, text }: Letter) {
  const url = `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID || ACCOUNT_ID}/email/sending/send`;
  const letter = { from: `${SENDER} <${from}>`, to, subject, html, text };
  const response = await post(url, { Authorization: `Bearer ${env.CF_EMAIL_TOKEN}` }, letter);
  const answer = parseJson<{ success?: boolean; errors?: { message?: string }[] }>(await response.text());
  if (!response.ok || !answer?.success) {
    throw new Error(`cloudflare ${response.status} ${answer?.errors?.[0]?.message ?? ""}`);
  }
}

const byResend = async (env: MailEnv, { to, from, subject, html, text }: Letter) =>
  check(
    "resend",
    await post(
      "https://api.resend.com/emails",
      { Authorization: `Bearer ${env.RESEND_API_KEY}` },
      { from: `${SENDER} <${from}>`, to: [to], subject, html, text },
    ),
  );

const byBrevo = async (env: MailEnv, { to, from, subject, html, text }: Letter) =>
  check(
    "brevo",
    await post(
      "https://api.brevo.com/v3/smtp/email",
      { "api-key": env.BREVO_API_KEY ?? "", Accept: "application/json" },
      { sender: { email: from, name: SENDER }, to: [{ email: to }], subject, htmlContent: html, textContent: text },
    ),
  );

const PROVIDERS = {
  mock: { key: "MAIL_MOCK", send: async () => undefined },
  cloudflare: { key: "CF_EMAIL_TOKEN", send: byCloudflare },
  resend: { key: "RESEND_API_KEY", send: byResend },
  brevo: { key: "BREVO_API_KEY", send: byBrevo },
} as const;

function providerOf(env: MailEnv) {
  const names = Object.keys(PROVIDERS) as (keyof typeof PROVIDERS)[];
  return names.find((name) => env[PROVIDERS[name].key]);
}
export const canSendMail = (env: MailEnv) => providerOf(env) !== undefined;

/** Mails that went out since midnight (UTC), when the allowance of the service starts again. */
export const sentTodayQuery = (db: Database) =>
  db
    .select({ n: count() })
    .from(mailLog)
    .where(and(eq(mailLog.status, "sent"), gte(mailLog.created, today())));
export const isAllowanceUsed = ([sent]: { n: number }[]) => (sent?.n ?? 0) >= MAILS_PER_DAY;

/** Sends a mail and tells whether the service took it. The log never holds links or tokens, except in tests. */
export async function sendMail(db: Database, env: MailEnv, to: string, kind: string, mail: Mail): Promise<boolean> {
  const provider = providerOf(env);
  let error = "";
  try {
    if (!provider) throw new Error("no provider");
    await PROVIDERS[provider].send(env, { ...mail, to, from: env.MAIL_FROM || DEFAULT_FROM });
  } catch (cause) {
    error = String(cause instanceof Error ? cause.message : cause).slice(0, 300) || "unknown";
  }
  await db
    .insert(mailLog)
    .values({
      ...{ created: timestamp(), toAddr: to, kind, provider: provider ?? "none", status: error ? "failed" : "sent" },
      ...{ error, body: provider === "mock" ? mail.text : null },
    })
    // a full log must not turn a sent mail into a failed one
    .catch(() => undefined);
  return !error;
}
