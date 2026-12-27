import type { Language, Localized } from "../../lib/language";

/** What a parent sees of a child's learning. */
export interface ChildReport {
  name: string;
  plan: Localized;
  until: string | null;
  trainer: string;
  streak: number;
  /** The last 28 days with the number of activities. */
  days: [string, number][];
  week?: { days: number; prev: number; units: string[]; next: string };
  /** On the children's course. */
  kids: boolean;
  units: { id: string; done: boolean; steps: number; avg: number }[];
  homework: number;
  learn: Record<string, number>;
  exams: { level: string; score: number }[];
  sessions: { starts_at: string; title: string | null }[];
  note: string;
}

export interface Child {
  id: number;
  name: string;
  login: string;
  age: number | null;
  /** Created by this parent, who may therefore set the password. */
  mine: boolean;
  active: boolean;
  seen: number | null;
  today: { at: string; k: string; id?: string; score?: number | null; st?: string }[];
  report: ChildReport | null;
}

interface Failure {
  ok: false;
  error?: string;
}
type Result<T> = ({ ok: true } & T) | Failure;

/** `kind` is empty for an account that follows somebody without being registered as a parent. */
export type Family = Result<{ kind: "child" | "parent" | ""; name: string; children: Child[] }>;
type Report = Result<ChildReport | { act: MailAction }>;

/** The links in the weekly e-mail confirm it or stop it. */
type MailAction = "ok" | "stop";
export type ReportLink = { token: string; mail?: number; action?: MailAction };

async function call<T>(path: string, body?: object): Promise<Result<T>> {
  try {
    const response = await fetch(path, {
      cache: "no-store",
      ...(body && {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    });
    return (await response.json()) as Result<T>;
  } catch {
    return { ok: false };
  }
}

export const getFamily = (language: Language) => call(`/api/me/family?lang=${language}`) as Promise<Family>;
export const changeFamily = (language: Language, change: object) =>
  call<{ id?: number; login?: string }>(`/api/me/family?lang=${language}`, change);
export const getReport = ({ token, mail, action }: ReportLink) =>
  call("/api/parent", mail ? { mail, token, act: action } : { token }) as Promise<Report>;

/** `#<token>` from the student's account page or `#m.<student>.<token>[.ok|.stop]` from the weekly e-mail. */
export function readReportLink(hash: string): ReportLink | null {
  const mail = /^#m\.(\d+)\.([0-9a-f]{48})(?:\.(ok|stop))?$/.exec(hash);
  if (mail) return { token: mail[2] ?? "", mail: Number(mail[1]), action: mail[3] as MailAction | undefined };
  return hash.length >= 20 ? { token: hash.slice(1) } : null;
}
