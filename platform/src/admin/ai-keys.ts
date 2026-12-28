import { eq } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { AI_KEYS_SETTING, secretKeys } from "../ai/config";
import { isRested, PROVIDERS, type Provider } from "../ai/providers";
import { bodyOf } from "../api/context";
import type { Database } from "../db/client";
import { settings, users } from "../db/schema";
import { anything, flag, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLimited } from "../shared/rate-limit";
import { parseJson, timestamp } from "../shared/values";
import { nameOf } from "./audit";
import type { AdminApi, Member } from "./staff";

/** Keys for the language models that the team adds. They are never shown again, only their beginning and end. */
const MAX_BODY = 20_000;
const AT_ONCE = 25;
const MOST_KEYS = 100;
const TRIES_PER_HOUR = 30;
const HOUR_SECONDS = 3600;

interface SavedKey {
  id: string;
  key: string;
  label?: string;
  on?: boolean;
  added?: string;
  /** Who added it: "admin" or "trainer:<id>". */
  by?: string;
}
type Keys = Record<Provider, SavedKey[]>;

const isProvider = (name: unknown): name is Provider => PROVIDERS.includes(name as Provider);
const keysQuery = (db: Database) => db.select().from(settings).where(eq(settings.key, AI_KEYS_SETTING));
function readKeys([row]: { value: string }[]): Keys {
  const saved = parseJson<Partial<Keys>>(row?.value) ?? {};
  const listOf = (provider: Provider) => (Array.isArray(saved[provider]) ? saved[provider] : []);
  return Object.fromEntries(PROVIDERS.map((provider) => [provider, listOf(provider)])) as Keys;
}
const saveKeys = (db: Database, keys: Keys) => {
  const value = JSON.stringify(keys);
  return db
    .insert(settings)
    .values({ key: AI_KEYS_SETTING, value })
    .onConflictDoUpdate({ target: settings.key, set: { value } });
};
const forEachProvider = <T>(value: (provider: Provider) => T) =>
  Object.fromEntries(PROVIDERS.map((provider) => [provider, value(provider)]));

const ownerOf = (member: Member) => (member.role === "admin" ? "admin" : nameOf(member));
/** A trainer sees and changes only the keys they added. */
const isMine = (member: Member) => (key: SavedKey) => member.role === "admin" || key.by === ownerOf(member);
const masked = (key: string) => `${key.slice(0, 4)}…${key.slice(-4)}`;

export async function keyList(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const [rows, trainers] = await db.batch([
    keysQuery(db),
    db.select({ id: users.id, name: users.name }).from(users).where(eq(users.role, "trainer")),
  ]);
  const keys = readKeys(rows);
  const names = new Map(trainers.map(({ id, name }) => [`trainer:${id}`, name]));
  const secret = (provider: Provider) => secretKeys(c.env, provider).length;
  const shown = ({ id, key, label, on, added, by }: SavedKey) => ({
    ...{ id, label: label || "", masked: masked(key), on: on !== false, added },
    by: !by || by === "admin" ? "الأدمن" : (names.get(by) ?? "ترينر"),
    resting: !isRested(key),
  });
  return json({
    ok: true,
    admin: member.role === "admin",
    env: forEachProvider(secret),
    total: forEachProvider((provider) => keys[provider].filter(({ on }) => on !== false).length + secret(provider)),
    keys: forEachProvider((provider) => keys[provider].filter(isMine(member)).map(shown)),
  });
}

function providerOf(key: string): Provider | null {
  if (key.startsWith("gsk_")) return "groq";
  if (key.startsWith("sk-or-")) return "openrouter";
  return key.startsWith("AIza") ? "gemini" : null;
}

const CHECKS: Record<Provider, (key: string) => Promise<Response>> = {
  groq: (key) => fetch("https://api.groq.com/openai/v1/models", { headers: { Authorization: `Bearer ${key}` } }),
  openrouter: (key) => fetch("https://openrouter.ai/api/v1/key", { headers: { Authorization: `Bearer ${key}` } }),
  gemini: (key) =>
    fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1", { headers: { "x-goog-api-key": key } }),
};

type Checked = { key: string; provider: Provider } | { key: string; why: string; isKnown?: boolean };
/** Which service a pasted key belongs to, and whether that service accepts it. */
async function check(key: string, chosen: unknown, keys: Keys, isMock: boolean): Promise<Checked> {
  const provider = isProvider(chosen) ? chosen : providerOf(key);
  if (!provider) {
    const why = "لا نعرف إلى أي مزوّد ينتمي هذا المفتاح (Groq يبدأ بـ gsk_ ، OpenRouter بـ sk-or- ، Gemini بـ AIza)";
    return { key, why };
  }
  if (!/^[\w.-]{20,200}$/.test(key)) return { key, why: "شكله ليس مظبوط، انسخه كامل" };
  const isKnown = PROVIDERS.some((one) => keys[one].some((saved) => saved.key === key));
  if (isKnown) return { key, why: "متضاف من قبل", isKnown };
  if (isMock) return { key, provider };
  const answer = await CHECKS[provider](key).catch(() => null);
  return answer?.ok ? { key, provider } : { key, why: `${provider} رفضه (${answer?.status || "لا يوجد اتصال"})` };
}

const addSchema = z.object({ keys: anything, key: anything, provider: anything, label: text(40) });
export async function addKeys(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, MAX_BODY, addSchema);
  const by = ownerOf(member);
  if (await isLimited(db, `keys:${by}`, TRIES_PER_HOUR, HOUR_SECONDS)) {
    return failure("محاولات كثيرة، انتظر قليلًا.", 429);
  }
  const pasted = String(body.keys || body.key || "")
    .split(/[\s,;]+/)
    .map((key) => key.replace(/^["']|["']$/g, ""))
    .filter(Boolean);
  const wanted = [...new Set(pasted)].slice(0, AT_ONCE);
  if (!wanted.length) return failure("الصق المفاتيح الأول (كل مفتاح في سطر).", 400);
  const before = readKeys(await keysQuery(db));
  const checked = await Promise.all(wanted.map((key) => check(key, body.provider, before, Boolean(c.env.AI_MOCK))));
  // read again: the services took their time to answer
  const keys = readKeys(await keysQuery(db));
  const results = checked.map((result) => {
    const key = masked(result.key);
    if ("why" in result) return { key, ok: false, why: result.why, ...(result.isKnown && { dup: true }) };
    const { provider } = result;
    if (keys[provider].length >= MOST_KEYS) {
      return { key, ok: false, pv: provider, why: "وصلت لأقصى عدد (100 مفتاح للمزوّد)" };
    }
    const id = crypto.randomUUID().slice(0, 8);
    keys[provider].push({ id, key: result.key, label: body.label, on: true, added: timestamp(), by });
    return { key, ok: true, pv: provider };
  });
  const added = results.filter(({ ok }) => ok).length;
  if (added) {
    await saveKeys(db, keys);
    return json({ ok: true, added, results });
  }
  const reasons = results.map(({ key, why }) => `${key} – ${why}`).join(" · ");
  return json({ ok: false, added, results, error: `ولا مفتاح اتضاف: ${reasons}` }, 400);
}

const changeSchema = z.object({ provider: anything, id: anything, on: flag });
/** The saved keys, and the one the request names if this member may change it. */
async function wantedKey(c: Context<AdminApi>) {
  const { provider, id, on } = await bodyOf(c, MAX_BODY, changeSchema);
  if (!isProvider(provider)) return { refusal: failure("provider", 400) };
  const keys = readKeys(await keysQuery(c.var.db));
  const key = keys[provider].find((saved) => saved.id === id);
  if (!key || !isMine(c.var.member)(key)) return { refusal: failure("هذا المفتاح لا الخاص بك", 404) };
  return { keys, key, provider, on };
}

export async function switchKey(c: Context<AdminApi>) {
  const { refusal, keys, key, on } = await wantedKey(c);
  if (refusal) return refusal;
  key.on = on;
  await saveKeys(c.var.db, keys);
  return json({ ok: true });
}

export async function removeKey(c: Context<AdminApi>) {
  const { refusal, keys, key, provider } = await wantedKey(c);
  if (refusal) return refusal;
  keys[provider] = keys[provider].filter((saved) => saved !== key);
  await saveKeys(c.var.db, keys);
  return json({ ok: true });
}
