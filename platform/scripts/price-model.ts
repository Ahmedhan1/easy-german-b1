/**
 * What is left of every package with a trainer: bun scripts/price-model.ts [pounds a session, usual 200] …
 * The old prices are the ones of December 2026. The reasons for the new ones: docs/business/PRICING.md.
 */
import packages from "../src/shop/default-packages.json";
import { exchangeRates } from "../src/shop/money";

/** What a trainer gets for one student (the owner, 2 January 2027): a session, also after a raise, and a week's homework. */
const asked = process.argv.slice(2).map(Number).filter(Boolean);
const [pay = 200, ...others] = asked.length ? asked : [200, 250, 300];
const HOMEWORK_A_WEEK = 100;
/** InstaPay: 0.1 %, at least 0.50, at most 20 pounds a transfer. */
const fee = (price: number) => Math.min(20, Math.max(0.5, price * 0.001));
/** Pounds for a dollar as the shop counts. */
const { egp: poundsPerDollar } = exchangeRates(undefined);

/** The price of 2026 and the weeks with homework that a trainer marks; the group of the club has none. */
const WITH_TRAINER: Record<string, { old: number; weeks: number }> = {
  pro: { old: 2999, weeks: 13 },
  ziel: { old: 7999, weeks: 39 },
  komplett: { old: 9999, weeks: 52 },
  kids_pro: { old: 3499, weeks: 26 },
  private: { old: 3500, weeks: 13 },
  exam: { old: 1699, weeks: 9 },
  club: { old: 599, weeks: 0 },
};

const whole = (value: number) => Math.round(value).toLocaleString("en-US");
const share = (part: number, price: number) => `${Math.round((part / price) * 100)} %`;
const row = (...cells: (string | number)[]) => console.log(`| ${cells.join(" | ")} |`);
function head(title: string, ...cells: string[]) {
  console.log(`\n${title}\n`);
  row(...cells);
  row(...cells.map(() => "---"));
}

const sold = Object.entries(WITH_TRAINER).map(([id, { old, weeks }]) => {
  const found = packages.find((item) => item.id === id);
  if (!found) throw new Error(`No package ${id}`);
  const sessions = found.ent.sessions ?? 0;
  const cost = (value: number) => sessions * value + weeks * HOMEWORK_A_WEEK;
  return { id, old, weeks, sessions, cost, price: found.price_new, dollars: found.prices.USD };
});

head(
  `Egypt: ${pay} EGP a session with one student and ${HOMEWORK_A_WEEK} EGP a week for the homework`,
  ...["Package", "Sessions", "Weeks", "Sessions cost", "Homework costs", "Trainer in all"],
  ...["Old price", "Left", "New price", "Trainer's share", "Left", "Left of the price"],
);
for (const { id, price, old, sessions, weeks, cost } of sold) {
  const left = (from: number) => from - fee(from) - cost(pay);
  row(
    ...[id, sessions, weeks, whole(sessions * pay), whole(weeks * HOMEWORK_A_WEEK), whole(cost(pay))],
    ...[whole(old), whole(left(old)), whole(price), share(cost(pay), price), whole(left(price))],
    share(left(price), price),
  );
}

head(
  `Abroad: dollars at ${poundsPerDollar} EGP, before the fees of the transfer`,
  ...["Package", "Price", "In pounds", "Trainer's share", "Left in pounds"],
);
for (const { id, dollars, cost } of sold) {
  const price = dollars * poundsPerDollar;
  row(id, `$${dollars}`, whole(price), share(cost(pay), price), whole(price - cost(pay)));
}

head(
  "Egypt: left when a session costs more, and the pay for a session at which nothing is left",
  ...["Package", ...others.map((value) => `${value} EGP`), "Nothing left at", "At the old price"],
);
for (const { id, price, old, sessions, weeks, cost } of sold) {
  const limit = (from: number) => whole((from - fee(from) - weeks * HOMEWORK_A_WEEK) / sessions);
  row(id, ...others.map((value) => whole(price - fee(price) - cost(value))), limit(price), limit(old));
}
