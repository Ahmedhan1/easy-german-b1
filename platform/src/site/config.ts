import { inArray } from "drizzle-orm";
import type { Context } from "hono";
import { PLAN_SETTING } from "../access/sections";
import { settingReader } from "../access/student-access";
import { assistantOf, isAvailable } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import { type Api, visitorOf } from "../api/context";
import { ARCADE_SETTING, type ArcadeRules, rulesOf } from "../arcade/rules";
import type { Database, RowsOf } from "../db/client";
import { settings } from "../db/schema";
import { canSendMail } from "../mail/send";
import { READING_SETTING, readingRules } from "../reading/rules";
import { json } from "../shared/http";
import type { Localized } from "../shared/languages";
import { addToTotal, countUse } from "../shared/rate-limit";
import { parseJson } from "../shared/values";
import { countryOf } from "../shop/country";
import { type Market, marketOf } from "../shop/money";
import { packagesOnSale, packagesQuery, type SoldPackage } from "../shop/packages";
import { describePlan } from "../shop/plan-description";
import type { ShopSettings } from "../shop/settings";
import defaults from "./defaults.json";

/** Contents of the pages that the team edits, each a row of the settings; until then the defaults. */
type PublicKey = keyof typeof defaults;
export const PUBLIC_KEYS = Object.keys(defaults) as PublicKey[];
const SHOP_SETTING = "shop";
const KEYS = [...PUBLIC_KEYS, ...AI_SETTINGS, SHOP_SETTING, PLAN_SETTING, ARCADE_SETTING, READING_SETTING];
const HOUR = 3600;
const VISITS_PER_HOUR = 120;

/** From abroad nobody pays with InstaPay. */
const PAYMENT_ABROAD = {
  ar: "اختر الباقة وسجّل الدخول، وستظهر لك طرق الدفع: تحويل بنكي أو تطبيق تحويل أموال مثل Taptap Send. ارفع الإيصال أو أرسله على واتساب، ونفعّل حسابك بعد وصول المبلغ.",
  en: "Choose your plan and sign in to see how to pay: bank transfer or a money transfer app such as Taptap Send. Upload the receipt or send it on WhatsApp. We activate your account once the funds arrive.",
  de: "Wähle dein Paket und melde dich an, dann siehst du die Zahlungswege: Banküberweisung oder eine Geldtransfer-App wie Taptap Send. Lade den Beleg hoch oder sende ihn per WhatsApp. Nach Zahlungseingang schalten wir dein Konto frei.",
};

interface Faq {
  q: Localized;
  a: Localized;
}
interface Builder {
  levels?: Record<string, number>;
  addons?: { id: string; price: number }[];
  /** Prices of the levels and extras in dollars and riyals, by level or id. */
  abroad?: Partial<Record<"USD" | "SAR", Record<string, number>>>;
}

/** What the answer is made of; together one way to the database, also with the queries of another page. */
export const configQueries = (db: Database) =>
  [db.select().from(settings).where(inArray(settings.key, KEYS)), packagesQuery(db)] as const;

const priceIn = (price: (pounds: number) => number, pounds: unknown) =>
  Number(pounds) > 0 ? price(Number(pounds)) : 0;

/** What a package costs in a market; its old price, if it has one, is worked out from the pounds. */
export const planPriceIn = ({ planPrice }: Market, { price_new, prices }: SoldPackage) =>
  priceIn((pounds) => planPrice(pounds, prices), price_new);

/** The contents that are different outside Egypt. */
function abroad({ labels, planPrice, bookPrice }: Market, faqs: Faq[], builder: Builder) {
  const { levels = {}, addons = [], abroad: fixed = {} } = builder;
  const own = (name: string) => ({ USD: fixed.USD?.[name], SAR: fixed.SAR?.[name] });
  const prices = Object.entries(levels).map(([level, pounds]) => [
    level,
    priceIn((value) => planPrice(value, own(level)), pounds),
  ]);
  const addonPrice = (id: string) => (pounds: number) => (own(id).USD ? planPrice(pounds, own(id)) : bookPrice(pounds));
  return {
    currency: labels,
    faqs: faqs.map((faq) => (/InstaPay/i.test(JSON.stringify(faq.a)) ? { ...faq, a: PAYMENT_ABROAD } : faq)),
    builder: {
      ...builder,
      abroad: undefined,
      levels: Object.fromEntries(prices),
      addons: addons.map((addon) => ({ ...addon, price: priceIn(addonPrice(addon.id), addon.price) })),
    },
  };
}

type ConfigContext = Pick<Context<Api>, "req" | "env" | "executionCtx" | "var">;

export function configOf(c: ConfigContext, [rows, packages]: RowsOf<ReturnType<typeof configQueries>>) {
  const { env } = c;
  const setting = settingReader(rows);
  const saved = (key: string) => parseJson<unknown>(setting(key));
  const contents = Object.fromEntries(
    PUBLIC_KEYS.map((key) => [key, setting(key) === "null" ? null : (saved(key) ?? defaults[key])]),
  );
  const market = marketOf(countryOf(c.req.raw, env), (saved(SHOP_SETTING) as Partial<ShopSettings> | null)?.fx);
  const rules = {
    planSetting: setting(PLAN_SETTING),
    games: rulesOf(saved(ARCADE_SETTING) as Partial<ArcadeRules> | null),
    hasDailyReading: readingRules(setting(READING_SETTING)).enabled,
  };
  const builder = contents.builder as Builder | null;
  return {
    ...contents,
    builder: builder && { ...builder, abroad: undefined },
    ...(market.labels && abroad(market, (contents.faqs ?? []) as Faq[], builder ?? {})),
    packages: packagesOnSale(packages).map((plan) => ({
      ...describePlan(plan, rules),
      price_new: planPriceIn(market, plan),
      price_old: priceIn(market.planPrice, plan.price_old),
      prices: undefined,
    })),
    renewal: market.renewal,
    turnstile: env.TURNSTILE_SITEKEY ?? "",
    google: env.GOOGLE_CLIENT_ID ?? "",
    mail: canSendMail(env),
    ai: isAvailable(assistantOf(c, setting)),
  };
}

/** /api/config: what every page needs to know of the school. With `visit=1` the first page of a visit counts itself. */
export async function siteConfig(c: Context<Api>) {
  const { db } = c.var;
  const queries = configQueries(db);
  if (c.req.query("visit") !== "1") return json(configOf(c, await db.batch(queries)));
  const [[count], ...rows] = await db.batch([countUse(db, `activity:${visitorOf(c)}`, HOUR), ...queries]);
  if ((count?.uses ?? 0) <= VISITS_PER_HOUR) {
    const ignore = () => undefined;
    c.executionCtx.waitUntil(addToTotal(db, "activity_visit").then(ignore, ignore));
  }
  return json(configOf(c, rows));
}
