/**
 * What is left of every package with a trainer: bun scripts/price-model.ts [pounds a session, usual 200] …
 * Pounds only. The old prices are the ones of December 2026. Read docs/business/PRICING.md for the reasons.
 */
import packages from "../src/shop/default-packages.json";

const PAY = process.argv.slice(2).map(Number).filter(Boolean);
/** What a trainer gets for one session (the owner, 2 January 2027); the others show what a raise would mean. */
const [pay = 200, ...others] = PAY.length ? PAY : [200, 250, 300];
const SESSION_MINUTES = 45;
/** InstaPay: 0.1 %, at least 0.50, at most 20 pounds a transfer. */
const fee = (price: number) => Math.min(20, Math.max(0.5, price * 0.001));
/** Assumed: minutes for one text or recording, and for messages in a week. Nobody has measured them yet. */
const MARKING_MINUTES = 6;
const MESSAGE_MINUTES_A_WEEK = 10;

const OLD_PRICES: Record<string, number> = {
  pro: 2999,
  ziel: 7999,
  komplett: 9999,
  exam: 1699,
  club: 599,
  private: 3500,
  kids_pro: 3499,
};
/** Texts and recordings a trainer reads in the whole package (10 + 8 a level, 24 in C1) and the weeks it runs. */
const WORK: Record<string, { tasks: number; weeks: number }> = {
  pro: { tasks: 18, weeks: 13 },
  ziel: { tasks: 54, weeks: 39 },
  komplett: { tasks: 96, weeks: 52 },
  exam: { tasks: 16, weeks: 9 },
  club: { tasks: 0, weeks: 0 },
  private: { tasks: 0, weeks: 13 },
  kids_pro: { tasks: 0, weeks: 26 },
};

const whole = (value: number) => Math.round(value).toLocaleString("en-US");
const share = (part: number, price: number) => `${Math.round((part / price) * 100)} %`;
const row = (...cells: (string | number)[]) => console.log(`| ${cells.join(" | ")} |`);

const sold = packages.flatMap(({ id, price_new: price, ent }) => {
  const work = WORK[id];
  const sessions = ent.sessions ?? 0;
  return work && sessions ? [{ id, price, old: OLD_PRICES[id] ?? 0, sessions, ...work }] : [];
});

console.log(`Trainer: ${pay} EGP a session of ${SESSION_MINUTES} minutes, one student in a session\n`);
row(
  "Package",
  "Sessions",
  "Cost of sessions",
  "Old price",
  "Share",
  "Left",
  "New price",
  "Share",
  "Left",
  "Price of a session",
);
row(..."----------".split("").map(() => "---"));
for (const { id, price, old, sessions } of sold) {
  const cost = sessions * pay;
  const left = (from: number) => whole(from - fee(from) - cost);
  const [before, after] = [
    [whole(old), share(cost, old), left(old)],
    [whole(price), share(cost, price), left(price)],
  ];
  row(id, sessions, whole(cost), ...before, ...after, whole(price / sessions));
}

const hourly = (pay / SESSION_MINUTES) * 60;
console.log(
  `\nWith marking and messages paid as well (ASSUMED times, ${whole(hourly)} EGP an hour as in the sessions)\n`,
);
row("Package", "Hours beside the sessions", "Their cost", "Left at the old price", "Left at the new price");
row(..."-----".split("").map(() => "---"));
for (const { id, price, old, sessions, tasks, weeks } of sold) {
  const hours = (tasks * MARKING_MINUTES + weeks * MESSAGE_MINUTES_A_WEEK) / 60;
  const left = (from: number) => {
    const rest = from - fee(from) - sessions * pay - hours * hourly;
    return `${whole(rest)} (${share(rest, from)})`;
  };
  row(id, hours.toFixed(1), whole(hours * hourly), left(old), left(price));
}

console.log(
  "\nLeft at the new price when a session costs more (marking not paid), and the pay at which nothing is left\n",
);
row("Package", ...others.map((value) => `${value} EGP`), "Nothing left at", "At the old price");
row(...["", ...others, "", ""].map(() => "---"));
for (const { id, price, old, sessions } of sold) {
  const limit = (from: number) => whole((from - fee(from)) / sessions);
  row(id, ...others.map((value) => whole(price - fee(price) - sessions * value)), limit(price), limit(old));
}

console.log("\nSpeaking Club by the number of students in the group (4 sessions a month)\n");
const club = sold.find(({ id }) => id === "club");
if (club) {
  row("Students", "Paid in all", "Cost of sessions", "Left");
  row(..."----".split("").map(() => "---"));
  for (const students of [1, 2, 4, 6]) {
    const paid = students * (club.price - fee(club.price));
    row(students, whole(paid), whole(club.sessions * pay), whole(paid - club.sessions * pay));
  }
}
