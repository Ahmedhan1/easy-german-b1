import { eq } from "drizzle-orm";
import type { Context } from "hono";
import { type Api, visitorOf } from "../api/context";
import { certificates, settings } from "../db/schema";
import { json } from "../shared/http";
import { countUse } from "../shared/rate-limit";
import { parseJson } from "../shared/values";

/** The settings row with the signature under the certificates. */
const SIGNATURE_SETTING = "signature";
const HOUR = 3600;
const PER_HOUR = 120;

interface Signature {
  img?: string;
  name?: string;
  title?: string;
}

/** The certificate with this number, for whoever knows it. `brief`: only what proves it, without the birth data. */
export async function certificate(c: Context<Api>) {
  const { db } = c.var;
  const id = (c.req.query("id") ?? "").toUpperCase().slice(0, 30);
  const wanted = db.select().from(certificates).where(eq(certificates.id, id));
  if (c.req.query("brief")) {
    const [found] = await wanted;
    if (!found) return json({ ok: false }, 404);
    const { level, name, score, issued, type } = found;
    return json({ ok: true, cert: { id: found.id, level, name, score, issued, type } });
  }
  const [[found], [setting], [count]] = await db.batch([
    wanted,
    db.select().from(settings).where(eq(settings.key, SIGNATURE_SETTING)),
    countUse(db, `cert:${visitorOf(c)}`, HOUR),
  ]);
  if (!found) return json({ ok: false }, 404);
  if ((count?.uses ?? 0) > PER_HOUR) return json({ ok: false }, 429);
  const { userId: _, detail, firstName, lastName, birthDate, birthPlace, ...cert } = found;
  const { img = "", name = "", title = "" } = parseJson<Signature>(setting?.value) ?? {};
  return json({
    ok: true,
    cert: {
      ...{ ...cert, detail: parseJson(detail) },
      ...{ first_name: firstName, last_name: lastName, birth_date: birthDate, birth_place: birthPlace },
    },
    signature: { img, name, title },
  });
}
