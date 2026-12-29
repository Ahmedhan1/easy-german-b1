import { and, asc, eq, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { legacySetCookie } from "../auth/legacy-cookies";
import { noViewCookie, viewCookie, viewerOf } from "../auth/view";
import { openBooks } from "../books/licences";
import { enrollments, settings, users } from "../db/schema";
import { anything, integer } from "../shared/fields";
import { json } from "../shared/http";
import { LEVELS } from "../shared/levels";
import { placeOf } from "../shared/places";
import { ACCESS_SETTING, lastMoment, subscriptionQuery } from "../shared/subscription";
import { timestamp } from "../shared/values";
import { auditEntry } from "./audit";
import type { AdminApi } from "./staff";
import { mayWorkWith, notYours } from "./students";

/** The platform as the team looks at it: with an account of its own, or as one of the students. */
const schema = z.object({ user: integer(), off: anything, go: anything });

/** Opens the platform as a student sees it, for two hours and for reading only. */
export async function viewAsStudent(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { user, off, go } = await bodyOf(c, 1000, schema);
  if (off) {
    const answer = json({ ok: true });
    answer.headers.append("Set-Cookie", noViewCookie);
    return answer;
  }
  if (!(await mayWorkWith(db, member, user))) return notYours();
  await auditEntry(db, member, "student.view", user);
  const place = placeOf(go);
  const url = place?.startsWith("/") ? `/api/me/books?to=${encodeURIComponent(place)}` : `/app/${place || "#home"}`;
  const answer = json({ ok: true, url });
  answer.headers.append("Set-Cookie", await viewCookie(c.env.SECRET, viewerOf(member), user));
  return answer;
}

const YEAR_MS = 365 * 86_400_000;
const PREVIEW_DEVICES = 10;
const PREVIEW_PLAN = { levels: JSON.stringify(LEVELS), sessionsTotal: 999 };

/** The hidden account with every level and book in which a member of the team looks around. */
export async function openPreview(c: Context<AdminApi>) {
  const { env, var: visit } = c;
  const { db, member } = visit;
  const note = `preview:${member.role}:${member.userId}`;
  const who = member.role === "admin" ? "الأدمن" : member.name || "ترينر";
  const name = `معاينة – ${who}`;
  const [[known], [access]] = await db.batch([
    db
      .select()
      .from(users)
      .where(and(eq(users.role, "preview"), eq(users.note, note)))
      .orderBy(asc(users.id))
      .limit(1),
    db.select().from(settings).where(eq(settings.key, ACCESS_SETTING)),
  ]);
  const created = timestamp();
  const [added] = known
    ? [known]
    : await db.insert(users).values({ created, role: "preview", name, status: "active", note, lang: "ar" }).returning();
  if (!added) throw new Error("the preview account was not stored");

  const end = new Date(Date.now() + YEAR_MS).toISOString();
  const until = lastMoment(end, access?.value);
  const opened = {
    ...{ levels: LEVELS, hasEnd: true, devices: PREVIEW_DEVICES },
    until: until === null ? null : new Date(until).toISOString(),
  };
  const [[plan], licKey] = await Promise.all([
    subscriptionQuery(db, added.id),
    openBooks(env.LIC, added, opened).catch((error: unknown) => {
      console.error("the books of the preview account did not open", error);
      return added.licKey;
    }),
  ]);
  const usually = (column: string, value: string) => sql`COALESCE(${sql.identifier(column)}, ${value})`;
  await db.batch([
    plan
      ? db
          .update(enrollments)
          .set({ ...PREVIEW_PLAN, end })
          .where(eq(enrollments.id, plan.id))
      : db.insert(enrollments).values({
          ...{ userId: added.id, created, package: "معاينة", currentLevel: "A1", start: created, end },
          ...PREVIEW_PLAN,
        }),
    // a complete profile, so that the platform opens straight away; this account never gets a certificate
    db
      .update(users)
      .set({
        ...{ licKey, status: "active", name, firstName: "معاينة", lastName: who },
        ...{ birthDate: usually("birth_date", "2000-01-01"), birthPlace: usually("birth_place", "Kairo") },
        ...{ country: usually("country", "Egypt"), city: usually("city", "Cairo") },
      })
      .where(eq(users.id, added.id)),
  ]);
  const answer = json({ ok: true, url: "/app/" });
  const session = { realm: "student", identity: String(added.id), issuedAt: new Date() } as const;
  answer.headers.append("Set-Cookie", await legacySetCookie(env.SECRET, session));
  // no student is being looked at any more
  answer.headers.append("Set-Cookie", noViewCookie);
  return answer;
}
