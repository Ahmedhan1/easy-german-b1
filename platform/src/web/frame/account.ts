import type { Language } from "../../shared/languages";
import type { NextBooking } from "../features/live/lessons";
import type { Notice } from "../features/notes/notes";
import type { Access, Enrollment } from "../features/overview/overview";
import type { Certificate } from "../features/student/certificates";
import { get } from "../lib/api";
import { CONFIG_PATH, freshConfig, keepConfig, newVisit, visitCounted } from "../lib/config-request";
import type { SiteConfig } from "../lib/config-types";
import { forget, read, readText, write, writeText } from "../lib/storage";
import { accountPath } from "./account-path";
import { Offline, type Server } from "./server";

/** Who is signed in, what they may open and how far they are (/api/me). */
export interface Account {
  ok: true;
  user: {
    id: number;
    name: string;
    status: string;
    role: string;
    /** The name and the phone are there. */
    basics: boolean;
    /** The key of the interactive books. */
    lic_key?: string | null;
    complete?: boolean;
    email_verified?: boolean;
  } & Partial<
    Record<
      "phone" | "email" | "first_name" | "last_name" | "country" | "city" | "birth_date" | "birth_place",
      string | null
    >
  >;
  ent?: Access & { expired?: unknown };
  enrollment: (Enrollment & { title?: string; start: string | null; current_level?: string | null }) | null;
  level: string | null;
  family?: { kind: string; login?: string | null; children?: { id: number; name: string }[] } | null;
  arcade_open?: boolean;
  /** The daily articles are open. */
  reading?: boolean;
  /** The end of the last free trial. */
  trial?: number | null;
  placement: { review: string; level?: string | null; final?: { start?: string } | null } | null;
  /** A trainer looks at the app of this student. */
  view?: true;
  points?: number;
  rank?: number;
  streak?: number;
  certificates?: Certificate[];
  trainer: { name?: string | null; phone?: string | null } | null;
  unread?: number;
  notices?: Notice[];
  /** The volumes of the daily plan. */
  daily?: string[];
  next_session: NextBooking | null;
  exam?: { open?: number; total?: number } | null;
}
type Answers = Record<string, unknown>;

/** The last known account of this browser: the lessons still open when the server does not answer. */
const COPY = "dd_me";
const COPY_AGE = 7 * 86_400_000;
const local = () => localStorage;
const session = () => sessionStorage;
export const forgetAccount = () => forget(local, COPY);

function keepCopy(account: Account) {
  const { phone, email, birth_date, birth_place, city, lic_key, ...user } = account.user;
  write(local, COPY, { at: Date.now(), me: { ...account, user, next_session: null } });
}
function readCopy(): Account | null {
  const copy = read<{ at: number; me: Account }>(local, COPY);
  return copy && Date.now() - copy.at < COPY_AGE ? copy.me : null;
}

/** Where a link led before the student had to sign in. */
const TARGET = "dd_go";
export function keepTarget() {
  if (/^#[a-z]+(\/|$)/.test(location.hash) && location.hash !== "#home") writeText(session, TARGET, location.hash);
}
function restoreTarget() {
  const target = readText(session, TARGET);
  forget(session, TARGET);
  if (target && !location.hash && !location.search) history.replaceState(null, "", `/app/${target}`);
}

const pause = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export type Start =
  | { kind: "ready"; account: Account; answers: Answers; config: SiteConfig; isOffline: boolean }
  /** The server does not answer and this browser knows no account. */
  | { kind: "down" }
  | { kind: "signedOut" };

/** Asks who is signed in, together with everything the first page needs. */
export async function openAccount(language: Language, server: Server): Promise<Start> {
  const visit = newVisit();
  const early = window.__me?.language === language ? window.__me.answer : undefined;
  window.__me = undefined;
  type Answer = Partial<Account> & { pre?: Answers };
  const ask = async (request: Promise<Response>): Promise<Answer | "busy" | null> => {
    const response = await request.catch(() => null);
    if (response?.status === 503 || response?.status === 429) return "busy";
    if (!response) return null;
    return server.read<Answer>(Promise.resolve(response)).catch((error) => {
      if (error instanceof Offline) return null;
      throw error;
    });
  };
  const request = () => fetch(accountPath(language, !freshConfig(), visit));
  let answer = await ask(early ?? request());
  if (answer === "busy") {
    // very busy this second: once more a moment later
    await pause(1000 + Math.random() * 3000);
    answer = await ask(request());
  }
  if (answer === "busy" || !answer) {
    const known = readCopy();
    if (!known) return { kind: "down" };
    return {
      kind: "ready",
      account: known,
      answers: {},
      config: freshConfig() ?? (await askConfig()),
      isOffline: true,
    };
  }
  const { pre: answers = {}, ...account } = answer;
  if (!account.ok) {
    forgetAccount();
    return { kind: "signedOut" };
  }
  keepCopy(account as Account);
  restoreTarget();
  if (visit) visitCounted();
  const given = answers["/api/config"] as SiteConfig | undefined;
  if (given) keepConfig(given);
  const config = given ?? freshConfig() ?? (await askConfig());
  return { kind: "ready", account: account as Account, answers, config, isOffline: false };
}

async function askConfig(): Promise<SiteConfig> {
  const config = await get<SiteConfig>(CONFIG_PATH(false));
  if (config) keepConfig(config);
  return config ?? {};
}
