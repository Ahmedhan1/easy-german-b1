import { expect, it } from "vitest";
import { type MenuAccount, menuOf } from "../../src/web/frame/menu";
import { oldLines } from "./old-app";

/** The menu of the old app for the same account: the entries as [place, locked], the bar and the rows of buttons. */
const oldMenu = new Function(
  ...["active", "canLearn", "onTrial", "ENT", "CHILD", "DP", "DR"],
  `const lang = "en", GL = ["learn", "course", "more"], SX = { after: "afterSubscribing" };
   const KID = !ENT.all && (active ? /^kids(_|$)/i.test(ENT.pkg || "") : CHILD);
   ${oldLines("app.js", "const tabs = onTrial", "if (CHILD) {")}
   ${oldLines("app.js", "if (CHILD) {", "const DP = window.DDPlan")}
   ${oldLines("app.js", "if (DP.on) tabs.splice", "const famOf = ")}
   ${oldLines("app.js", "const BK = ", "// «Komplett A1")}
   return { tabs, BK, FAMS, FN, GN, DAY: !!DAY, KID };`,
) as (...values: unknown[]) => {
  tabs: [string, string, unknown?][];
  BK: string[];
  FAMS: string[][];
  FN: string[];
  GN: string[];
  DAY: boolean;
  KID: boolean;
};

const SECTIONS = ["gram", "read", "hear", "write", "speak", "watch", "fun", "prep", "beruf", "interview", "hire"];

it("shows every kind of account the same places in the same order as before", () => {
  let compared = 0;
  const compare = (account: MenuAccount) => {
    const { access, isSubscribed, canLearn, isChild, hasPlan, readsDaily } = account;
    const old = oldMenu(isSubscribed, canLearn, !!access.trial, access, isChild, { on: hasPlan }, readsDaily);
    const titles: Record<string, string> = Object.fromEntries([
      ...["review", "practice", "work"].map((title, index) => [title, old.FN[index]]),
      ...[
        ["planAndExams", old.GN[1]],
        ["accountAndMore", old.GN[2]],
      ],
    ]);
    const menu = menuOf(account);
    const flat = menu.groups.flatMap(({ title, isFolded, entries }) => [
      ...(title ? [["-", titles[title] ?? title, isFolded]] : []),
      ...entries.map(({ place, isLocked }) => [place, isLocked]),
    ]);
    const name = JSON.stringify(account);
    expect(flat, name).toEqual(
      old.tabs.map(([place, title, mark]) => (place === "-" ? [place, title, !!mark] : [place, !!mark])),
    );
    expect([menu.bar, menu.families, menu.isDaily, menu.isForKids], name).toEqual([old.BK, old.FAMS, old.DAY, old.KID]);
    compared++;
  };
  const plans = [undefined, [], SECTIONS, SECTIONS.slice(0, 5), ["hire"], SECTIONS.filter((one) => one !== "hire")];
  for (const kind of ["new", "trial", "subscribed", "preview", "previewWithout"])
    for (const isChild of [false, true])
      for (const hasPlan of [false, true])
        for (const readsDaily of [false, true])
          for (const pkg of ["komplett", "kids", "kids_pro"])
            for (const sec of plans)
              for (const secAt of [undefined, { hire: "B1", prep: "A2" }])
                compare({
                  access: {
                    pkg,
                    sec,
                    secAt,
                    all: kind.startsWith("preview"),
                    trial: kind === "trial",
                    paid: kind === "subscribed",
                  },
                  isSubscribed: kind === "subscribed" || kind === "preview",
                  canLearn: kind !== "new",
                  ...{ isChild, hasPlan, readsDaily },
                });
  expect(compared).toBe(1440);
});
