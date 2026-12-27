/**
 * Creates the demo accounts of the staging copy through the site's own API, so every role can be tried:
 * a trainer, a subscribed student and a parent with one child. Safe to run again: existing accounts are left alone.
 *
 *   STAGING_ADMIN_PASSWORD=… DEMO_PASSWORD=… bun scripts/seed-staging.ts
 *
 * Made-up people only. The address is fixed, so this can never reach production.
 */
import { env } from "node:process";

const SITE = "https://dabei-staging.gymio-lic.workers.dev";
/** Accepted by Cloudflare's public test secret, which only staging uses. */
const BOT_CHECK = "XXXX.DUMMY.TOKEN.XXXX";
const { STAGING_ADMIN_PASSWORD, DEMO_PASSWORD } = env;
if (!STAGING_ADMIN_PASSWORD || !DEMO_PASSWORD) throw new Error("STAGING_ADMIN_PASSWORD and DEMO_PASSWORD are needed");

interface Answer {
  ok?: boolean;
  error?: string;
}

class Visitor {
  private readonly cookies = new Map<string, string>();

  async call<T = Answer>(path: string, body?: object): Promise<T> {
    const response = await fetch(SITE + path, {
      method: body ? "POST" : "GET",
      headers: {
        "Content-Type": "application/json",
        Cookie: [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; "),
      },
      ...(body && { body: JSON.stringify(body) }),
    });
    for (const line of response.headers.getSetCookie()) {
      const [pair = ""] = line.split(";");
      this.cookies.set(pair.slice(0, pair.indexOf("=")), pair.slice(pair.indexOf("=") + 1));
    }
    return (await response.json()) as T;
  }
}

async function account(form: { first_name: string; last_name: string; phone: string; email: string; kind?: string }) {
  const visitor = new Visitor();
  const signedIn = await visitor.call("/api/auth/login", { login: form.email, password: DEMO_PASSWORD });
  if (!signedIn.ok) {
    const created = await visitor.call("/api/auth/register", { ...form, password: DEMO_PASSWORD, ts: BOT_CHECK });
    if (!created.ok) throw new Error(`${form.email}: ${created.error}`);
  }
  const { user } = await visitor.call<{ user: { id: number } }>("/api/me");
  return { visitor, id: user.id };
}

const admin = new Visitor();
const login = await admin.call("/api/admin/login", { password: STAGING_ADMIN_PASSWORD, ts: BOT_CHECK });
if (!login.ok) throw new Error(`admin sign-in: ${login.error}`);

const trainerEmail = "trainer@example.com";
const trainers = await admin.call<{ email: string; id: number }[]>("/api/admin/trainers");
if (!trainers.some(({ email }) => email === trainerEmail)) {
  const trainer = { name: "Demo Trainer", phone: "01200000001", email: trainerEmail, password: DEMO_PASSWORD };
  const created = await admin.call("/api/admin/trainers", trainer);
  if (!created.ok) throw new Error(`trainer: ${created.error}`);
}
const trainerId = (await admin.call<{ email: string; id: number }[]>("/api/admin/trainers")).find(
  ({ email }) => email === trainerEmail,
)?.id;

const student = await account({
  first_name: "Lina",
  last_name: "Demo",
  phone: "01100000001",
  email: "student@example.com",
});
const enrolled = await admin.call("/api/admin/students", {
  id: student.id,
  action: "enroll",
  levels: ["A1", "A2"],
  package: "a1",
  months: 6,
  sessions: 12,
  trainer_id: trainerId,
});
if (!enrolled.ok) throw new Error(`enrolment: ${enrolled.error}`);

const parent = await account({
  first_name: "Omar",
  last_name: "Demo",
  phone: "01100000002",
  email: "parent@example.com",
  kind: "parent",
});
const { children } = await parent.visitor.call<{ children: unknown[] }>("/api/me/family");
if (!children.length) {
  const child = { act: "child", name: "Adam", age: 9, login: "adam-demo", password: DEMO_PASSWORD };
  const created = await parent.visitor.call("/api/me/family", child);
  if (!created.ok) throw new Error(`child: ${created.error}`);
}
console.log("staging accounts ready: trainer@example.com, student@example.com, parent@example.com, child adam-demo");
