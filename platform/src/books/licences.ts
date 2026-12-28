import { eq } from "drizzle-orm";
import type { Student } from "../auth/student";
import type { Database } from "../db/client";
import { bookSyncFail, settings } from "../db/schema";
import { secretLetters } from "../shared/random";
import { parseJson, timestamp } from "../shared/values";
import { bandsOf } from "../shop/books";

/** A key of the books site, as its own store keeps it. Keys that were sold there before carry another note. */
interface Licence {
  key: string;
  name: string;
  email: string;
  note: string;
  books: number[];
  maxDevices: number;
  expires: string | null;
  active: boolean;
  created: string;
  devices: unknown[];
}
type Holder = Pick<Student, "id" | "name" | "email" | "licKey">;

const OURS = "dabei:";
const DEVICES = 3;
const TRIAL_DEVICES = 2;
const TRIAL_BOOK = 1;
const ATTEMPTS = 5;
const address = (key: string) => `lic:${key}`;

async function unusedKey(store: KVNamespace): Promise<string> {
  let key = "";
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    key = [4, 4, 4, 4].map(secretLetters).join("-");
    if (!(await store.get(address(key)))) break;
  }
  return key;
}

async function newLicence(
  store: KVNamespace,
  { name, email }: Holder,
  licence: Omit<Licence, "key" | "name" | "email" | "active" | "created" | "devices">,
) {
  const key = await unusedKey(store);
  const holder = { name: name.slice(0, 80), email: (email || "").slice(0, 120) };
  const whole: Licence = { key, ...holder, ...licence, active: true, created: timestamp(), devices: [] };
  await store.put(address(key), JSON.stringify(whole));
  return key;
}

/** A key that opens the first book until the free trial ends. */
export const trialLicence = (store: KVNamespace, student: Holder, until: number) =>
  newLicence(store, student, {
    note: `${OURS}user:${student.id}:trial`,
    books: [TRIAL_BOOK],
    maxDevices: TRIAL_DEVICES,
    expires: new Date(until).toISOString(),
  });

interface Opened {
  levels: readonly string[];
  /** The last moment the books open; null for a subscription without an end. */
  until: string | null;
  hasEnd: boolean;
  /** On how many devices they may be read. */
  devices?: number;
}
/**
 * The key of a student opens exactly the books of the levels they have now. It is only written when something in it
 * changes: the free plan allows a thousand writes a day.
 */
export async function openBooks(
  store: KVNamespace,
  student: Holder,
  { levels, until, hasEnd, devices = DEVICES }: Opened,
): Promise<string> {
  const books = [...new Set(levels.flatMap(bandsOf))];
  const note = `${OURS}user:${student.id}`;
  const stored = student.licKey ? await store.get(address(student.licKey)) : null;
  const licence = parseJson<Licence>(stored);
  if (!licence?.note?.startsWith(OURS)) {
    return newLicence(store, student, { note, books, maxDevices: devices, expires: until });
  }
  const renewed = JSON.stringify({
    ...licence,
    ...{ books, note, maxDevices: Math.max(licence.maxDevices || DEVICES, devices) },
    ...{ expires: hasEnd ? until : licence.expires, active: true },
  });
  if (renewed !== stored) await store.put(address(licence.key), renewed);
  return licence.key;
}

interface Services {
  db: Database;
  env: { LIC: KVNamespace; AI_MOCK?: string };
}
/** Local tests only: a row in the settings stands for a books site that does not answer. */
async function failForTests({ db, env }: Services) {
  if (env.AI_MOCK !== "1") return;
  const [wanted] = await db.select().from(settings).where(eq(settings.key, "test_book_sync_fail"));
  if (wanted) throw new Error("simulated books-site failure");
}

/** Like openBooks(); a failure is noted for the team, who can repeat it, and never stops the student. */
export async function syncBooks({ db, env }: Services, student: Holder, opened: Opened) {
  const ofStudent = eq(bookSyncFail.userId, student.id);
  try {
    await failForTests({ db, env });
    const key = await openBooks(env.LIC, student, opened);
    await db.delete(bookSyncFail).where(ofStudent);
    return { ok: true, key };
  } catch (cause) {
    const failed = { at: timestamp(), error: String(cause instanceof Error ? cause.message : cause).slice(0, 200) };
    await db
      .insert(bookSyncFail)
      .values({ userId: student.id, ...failed })
      .onConflictDoUpdate({ target: bookSyncFail.userId, set: failed });
    return { ok: false, key: student.licKey };
  }
}

/** Closes or opens the books of an account together with the account. Keys that were sold on the books site stay. */
export async function setBooksActive(store: KVNamespace, key: string | null, active: boolean): Promise<void> {
  const licence = key ? parseJson<Licence>(await store.get(address(key))) : null;
  if (!licence?.note?.startsWith(OURS) || licence.active === active) return;
  await store.put(address(licence.key), JSON.stringify({ ...licence, active }));
}

/** Removes the key of a deleted account; a key that was sold on the books site stays. */
export async function deleteLicence(store: KVNamespace, key: string, userId: number): Promise<void> {
  const { note = "" } = parseJson<Licence>(await store.get(address(key))) ?? {};
  const own = `${OURS}user:${userId}`;
  if (note === own || note.startsWith(`${own}:`)) await store.delete(address(key));
}
