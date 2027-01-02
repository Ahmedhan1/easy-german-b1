import { eq, notInArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { DEFAULT_RULES, PLAN_SETTING } from "../access/sections";
import { settingReader } from "../access/student-access";
import { AI_KEYS_SETTING, AI_SETTING, type AiConfig, aiConfig } from "../ai/config";
import { bodyOf } from "../api/context";
import { ARCADE_SETTING, type ArcadeRules, rulesOf } from "../arcade/rules";
import { ADMIN_PASSWORD_SETTING } from "../auth/staff";
import { type Topics, VIDEOS_FILE, VIDEOS_SETTING } from "../books/library";
import { packages2, settings } from "../db/schema";
import { READING_SETTING, readingRules } from "../reading/rules";
import { contentFile } from "../shared/content";
import { anything, text } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { parseJson } from "../shared/values";
import { marketOf } from "../shop/money";
import { allPackages, PLAN_INTROS } from "../shop/packages";
import { describePlan } from "../shop/plan-description";
import type { ShopSettings } from "../shop/settings";
import { configQueries, PUBLIC_KEYS, planPriceIn } from "../site/config";
import defaults from "../site/defaults.json";
import { ERRORS_SETTING } from "../visitors/activity";
import { type AdminApi, PERMISSIONS_SETTING } from "./staff";

/** What the admin edits: texts and rules of the site, packages, videos. */
const SITE_LIMIT = 400_000;
/** Never shown: keys, passwords, permissions, and what has a page of its own. */
const HIDDEN = [AI_KEYS_SETTING, ERRORS_SETTING, PERMISSIONS_SETTING, ADMIN_PASSWORD_SETTING];
const EDITABLE = [
  ...PUBLIC_KEYS,
  ...[AI_SETTING, "signature", "alerts", "access", ARCADE_SETTING, PLAN_SETTING, READING_SETTING, "rules"],
];
const EMPTY = {
  ...defaults,
  signature: { img: "", name: "", title: "" },
  alerts: { email: "" },
  access: { enforce_end: true, grace_days: 7 },
  [PLAN_SETTING]: { sections: DEFAULT_RULES },
};

export async function siteSettings(c: Context<AdminApi>) {
  const rows = await c.var.db.select().from(settings).where(notInArray(settings.key, HIDDEN));
  const saved = <T>(key: string) => parseJson<T>(settingReader(rows)(key));
  const readable = rows.filter(({ value }) => value === "null" || parseJson(value) !== null);
  return json({
    ...EMPTY,
    ...Object.fromEntries(readable.map(({ key, value }) => [key, parseJson(value)])),
    [AI_SETTING]: aiConfig(saved<AiConfig>(AI_SETTING)),
    [ARCADE_SETTING]: rulesOf(saved<Partial<ArcadeRules>>(ARCADE_SETTING)),
  });
}

export async function saveSettings(c: Context<AdminApi>) {
  const sent = await bodyOf(c, SITE_LIMIT, z.record(z.string(), z.unknown()));
  const rows = EDITABLE.filter((key) => key in sent).map((key) => ({ key, value: JSON.stringify(sent[key]) }));
  if (rows.length) {
    await c.var.db
      .insert(settings)
      .values(rows)
      .onConflictDoUpdate({ target: settings.key, set: { value: sql`excluded.value` } });
  }
  return json({ ok: true });
}

/** Every package with its prices abroad and with what the page will say about it. */
export async function packageList(c: Context<AdminApi>) {
  const [rows, packages] = await c.var.db.batch(configQueries(c.var.db));
  const setting = settingReader(rows);
  const rates = parseJson<Partial<ShopSettings>>(setting("shop"))?.fx;
  const rules = {
    planSetting: setting(PLAN_SETTING),
    games: rulesOf(parseJson<Partial<ArcadeRules>>(setting(ARCADE_SETTING))),
    hasDailyReading: readingRules(setting(READING_SETTING)).enabled,
  };
  const [dollars, riyals] = [marketOf("US", rates), marketOf("SA", rates)];
  const nothingAdded = { ar: [], en: [], de: [] };
  return json(
    allPackages(packages).map((plan) => {
      const shown = describePlan({ ...plan, extras: nothingAdded }, rules);
      return {
        ...{ ...plan, usd: planPriceIn(dollars, plan), sar: planPriceIn(riyals, plan) },
        ...{ preview: shown.features, intro: shown.tagline },
        extras: plan.extras || (Object.hasOwn(PLAN_INTROS, plan.id) ? {} : plan.features),
      };
    }),
  );
}

const MOST_PACKAGES = 30;
const LONGEST_PACKAGE = 20_000;
const abroadSchema = z.object({ USD: z.number().positive(), SAR: z.number().positive() }).partial().optional();
const isPrice = (value: unknown) => Number.isSafeInteger(value) && Number(value) >= 0;
const packageSchema = z
  .looseObject({ id: z.string().regex(/^[\w-]{1,30}$/), prices: abroadSchema })
  .refine(({ price_new, price_old }) => isPrice(price_new) && isPrice(price_old || 0))
  .refine((plan) => JSON.stringify(plan).length <= LONGEST_PACKAGE);
const packagesSchema = z.object({
  packages: z
    .array(packageSchema)
    .min(1)
    .max(MOST_PACKAGES)
    .refine((list) => new Set(list.map(({ id }) => id.toLowerCase())).size === list.length)
    .nullable()
    .catch(null),
});
const WRONG_PACKAGES = "راجع أكواد الباقات والأسعار. لازم الكود يكون فريد والأسعار أرقام صحيحة غير سالبة.";

/** Replaces the whole list, in the order in which it is sent. */
export async function savePackages(c: Context<AdminApi>) {
  const { db } = c.var;
  const { packages } = await bodyOf(c, SITE_LIMIT, packagesSchema);
  if (!packages) return failure(WRONG_PACKAGES, 400);
  const rows = packages.map(({ id, active, preview: _, ...plan }, sort) =>
    db.insert(packages2).values({
      ...{ id, sort, data: JSON.stringify(plan) },
      active: active === 0 || active === false ? 0 : 1,
    }),
  );
  await db.batch([db.delete(packages2), ...rows]);
  return json({ ok: true });
}

interface Video {
  id: string;
  /** Channel, title and length. */
  c: string;
  t: string;
  d: string;
}
const MOST_VIDEOS = 6;
const videoSchema = z.object({ id: anything, c: anything, t: anything, d: anything });
const asText = (value: unknown, maxLength: number) => String(value || "").slice(0, maxLength);
const videoOf = ({ id, c, t, d }: Partial<z.output<typeof videoSchema>>): Video => ({
  ...{ id: String(id || ""), c: asText(c, 80), t: asText(t, 160), d: asText(d, 8) },
});
const isVideoId = (id: string) => /^[\w-]{11}$/.test(id);

const topicsOf = async (assets: Fetcher) => (await contentFile<Topics>(assets, VIDEOS_FILE))?.topics ?? [];

export async function videoTopics(c: Context<AdminApi>) {
  const [[row], topics] = await Promise.all([
    c.var.db.select().from(settings).where(eq(settings.key, VIDEOS_SETTING)),
    topicsOf(c.env.ASSETS),
  ]);
  const ov = parseJson<Record<string, unknown>>(row?.value) ?? {};
  return json({
    ok: true,
    ov,
    topics: topics.map((topic) => ({
      ...{ ...topic, def: topic.vids },
      ...(Array.isArray(ov[topic.id]) && { vids: ov[topic.id], custom: true }),
    })),
  });
}

const topicSchema = z.object({ topic: text(200), vids: anything });
/** Changes the videos of a topic; `vids: null` brings back our own list. */
export async function saveVideos(c: Context<AdminApi>) {
  const { topic, vids } = await bodyOf(c, 60_000, topicSchema);
  const topics = await topicsOf(c.env.ASSETS);
  if (!topics.some(({ id }) => id === topic)) return failure("هذا الموضوع غير موجود.", 400);
  const path = `$."${topic}"`;
  const saved = sql`CASE WHEN json_type(CASE WHEN json_valid(${settings.value}) THEN ${settings.value} ELSE '0' END) = 'object' THEN ${settings.value} ELSE '{}' END`;
  if (vids === null) {
    const value = sql`json_remove(${saved}, ${path})`;
    await c.var.db.update(settings).set({ value }).where(eq(settings.key, VIDEOS_SETTING));
    return json({ ok: true });
  }
  const list = z.array(videoSchema).max(MOST_VIDEOS).safeParse(vids);
  if (!list.success) return failure("من 0 لـ 6 فيديوهات للموضوع.", 400);
  const videos = list.data.map(videoOf);
  if (!videos.every(({ id }) => isVideoId(id))) return failure("رقم فيديو يوتيوب خطأ.", 400);
  // only this topic: somebody else may change another one at the same moment
  await c.var.db
    .insert(settings)
    .values({ key: VIDEOS_SETTING, value: JSON.stringify({ [topic]: videos }) })
    .onConflictDoUpdate({
      target: settings.key,
      set: { value: sql`json_set(${saved}, ${path}, json(${JSON.stringify(videos)}))` },
    });
  return json({ ok: true });
}

const NOT_ALLOWED_ELSEWHERE = [401, 403];
/** Whether a video exists and may be shown on other sites, before it is added; YouTube tells its channel and title. */
export async function checkVideo(c: Context<AdminApi>) {
  const link = cleanText(c.req.query("u"), 2000);
  const id = (/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/.exec(link) ?? /^([\w-]{11})$/.exec(link))?.[1];
  if (!id) return failure("هذا ليس رابط يوتيوب.", 400);
  const address = encodeURIComponent(`https://www.youtube.com/watch?v=${id}`);
  const response = await fetch(`https://www.youtube.com/oembed?format=json&url=${address}`).catch(() => null);
  if (!response?.ok) {
    const isForbidden = NOT_ALLOWED_ELSEWHERE.includes(response?.status ?? 0);
    return failure(isForbidden ? "صاحب الفيديو يمنع تشغيله داخل المواقع." : "الفيديو غير موجود أو خاص.", 400);
  }
  const { author_name, title } = parseJson<{ author_name?: string; title?: string }>(await response.text()) ?? {};
  return json({ ok: true, v: videoOf({ id, c: author_name, t: title }) });
}

export async function browserErrors(c: Context<AdminApi>) {
  const [row] = await c.var.db.select().from(settings).where(eq(settings.key, ERRORS_SETTING));
  return json({ ok: true, items: parseJson<unknown[]>(row?.value) ?? [] });
}
export async function forgetBrowserErrors(c: Context<AdminApi>) {
  await c.var.db.delete(settings).where(eq(settings.key, ERRORS_SETTING));
  return json({ ok: true });
}
