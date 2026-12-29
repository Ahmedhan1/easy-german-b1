import type { Access } from "../features/overview/overview";

/** The learning sections in the order of the menu. */
const SKILLS = ["learn", "gram", "read", "hear", "words", "write", "speak", "watch", "fun", "prep"] as const;
const WORK = ["beruf", "interview", "hire"] as const;
const OTHERS = ["home", "stats", "plan", "mybooks", "shop", "mag", "kids", "germany", "placement", "acct"] as const;
const COURSE = ["sess", "hw", "exam", "msgs", "files", "certs", "rank"] as const;
export type Place = (typeof SKILLS | typeof WORK | typeof OTHERS | typeof COURSE)[number];

export type GroupTitle =
  | ("learn" | "course" | "more" | "afterSubscribing")
  | ("review" | "practice" | "work" | "planAndExams" | "accountAndMore");

export interface MenuEntry {
  place: Place;
  /** Opens the packages instead of the section. */
  isLocked: boolean;
  /** Part of the plan, but only from this level on. */
  opensAt: string;
}
export interface MenuGroup {
  /** The first places of the daily menu stand there without a title. */
  title: GroupTitle | null;
  isFolded: boolean;
  entries: MenuEntry[];
}
export interface Menu {
  groups: MenuGroup[];
  /** The bar at the bottom of a phone; everything else is in the sheet behind the last button. */
  bar: Place[];
  /** Pages that belong together have one row of buttons at the top. */
  families: Place[][];
  /** The start page is the plan of the day. */
  isDaily: boolean;
  /** Only the kids' course, the trainer and the account. */
  isForKids: boolean;
}

export interface MenuAccount {
  access: Access;
  /** A subscription is running. */
  isSubscribed: boolean;
  /** Lessons are open: a subscription, the free trial or a preview. */
  canLearn: boolean;
  /** An account a parent made for a child. */
  isChild: boolean;
  hasPlan: boolean;
  /** The server lets this account read the daily articles. */
  readsDaily: boolean;
}

/** Sections a plan can leave out; the server refuses their contents then. */
const SOLD_APART: readonly Place[] = [...SKILLS.filter((place) => place !== "learn" && place !== "words"), ...WORK];

const FAMILIES: Place[][] = [
  ["words", "gram", "learn"],
  ["mag", "read", "hear", "speak", "write", "watch", "fun"],
  ["hire", "interview", "beruf"],
];
const FAMILY_TITLES = ["review", "practice", "work"] as const;
export const titleOfFamily = (family: Place[]): GroupTitle =>
  FAMILY_TITLES[FAMILIES.findIndex((all) => family.every((place) => all.includes(place)))] ?? "work";

export const isOutsidePlan = ({ access, canLearn }: MenuAccount, place: string): boolean =>
  canLearn &&
  !access.all &&
  SOLD_APART.includes(place as Place) &&
  Array.isArray(access.sec) &&
  !access.sec.includes(place);

const without = (places: readonly Place[], ...left: Place[]) => places.filter((place) => !left.includes(place));

export function menuOf(account: MenuAccount): Menu {
  const { access, isSubscribed, canLearn, isChild, hasPlan, readsDaily } = account;
  const isForKids = !access.all && (isSubscribed ? /^kids(_|$)/i.test(access.pkg ?? "") : isChild);
  const isDaily = isSubscribed && !isForKids && !isChild && hasPlan;
  const opensAt = (place: Place) => access.secAt?.[place] ?? "";
  const entry = (place: Place, isLocked = false): MenuEntry => ({
    place,
    isLocked: isLocked || isOutsidePlan(account, place),
    opensAt: opensAt(place),
  });
  const plan: Place[] = hasPlan ? ["plan"] : [];
  const skills = SKILLS.flatMap((place): Place[] => (place === "words" && readsDaily ? ["words", "mag"] : [place]));
  const group = (title: GroupTitle, entries: MenuEntry[]): MenuGroup => ({ title, isFolded: false, entries });
  const all = (places: readonly Place[]) => places.map((place) => entry(place));
  const menu = (groups: MenuGroup[], bar: Place[], families: Place[][] = []): Menu => {
    const places = groups.flatMap(({ entries }) => entries.map(({ place }) => place));
    return { groups, bar: bar.filter((place) => places.includes(place)), families, isDaily, isForKids };
  };

  if (isForKids) {
    const places: Place[] = [...plan, "kids", "mybooks", "sess", "msgs", "shop", "acct"];
    // a child never sees prices: the parent subscribes
    const hidden: Place[] = !isChild ? [] : isSubscribed ? ["shop"] : ["shop", "sess", "mybooks", "msgs"];
    return menu([group("learn", all(without(places, ...hidden)))], ["kids", "mybooks", "sess", "msgs"]);
  }

  const books: Place[] = canLearn ? ["mybooks"] : [];
  if (!isSubscribed) {
    // the daily articles are open to everybody whom the server lets read
    const closed = (places: readonly Place[]) => places.map((place) => entry(place, place !== "mag"));
    const hidden: Place[] = isChild ? ["shop", "sess", "mybooks", "msgs"] : [];
    const shown = (places: Place[]) => all(without(places, ...hidden));
    return access.trial
      ? menu(
          [
            group("learn", shown(["home", ...plan, ...books, "shop", ...skills])),
            group("more", shown(["placement", "msgs", "kids", "germany", "acct"])),
            group("afterSubscribing", closed(["beruf", "interview"])),
          ],
          ["home", "mybooks", "learn", "shop"],
        )
      : menu(
          [
            group("learn", shown(["home", ...plan, ...books, "shop", "placement", "msgs", "kids", "germany", "acct"])),
            group("afterSubscribing", closed([...skills, ...WORK])),
          ],
          ["home", "shop", "placement", "msgs"],
        );
  }

  // Train to Hire is a course of its own: a plan without it does not show it locked
  const work = isOutsidePlan(account, "hire") && !opensAt("hire") ? without(WORK, "hire") : WORK;
  const learn = all(["home", "stats", ...plan, ...books, ...skills, ...work]);
  const course = all(["sess", "hw", "exam", "msgs", "files"]);
  const shop: Place[] = isChild ? [] : ["shop"];
  const more = all([...shop, "certs", "rank", "kids", "germany", "placement", "acct"]);
  if (!isDaily) {
    return menu(
      [group("learn", learn), group("course", course), group("more", more)],
      ["home", "mybooks", "learn", "hw"],
    );
  }

  // with a plan of the day: the five places of every day first, the rest folded
  const left = new Map([...learn, ...course, ...more].map((one) => [one.place, one]));
  const take = (places: Place[]) =>
    places.flatMap((place) => {
      const one = left.get(place);
      left.delete(place);
      // the shop shows what is outside the plan
      return one && (!one.isLocked || one.opensAt) ? [one] : [];
    });
  const first = take(["home", "mybooks", "hw", "sess", "msgs"]);
  const groups = [
    ...FAMILIES.map((places, index) => ({ title: FAMILY_TITLES[index] ?? null, entries: take(places) })),
    {
      title: "planAndExams" as const,
      entries: take(["plan", "prep", "exam", "stats", "certs", "files", "rank"]),
    },
    { title: "accountAndMore" as const, entries: [...left.values()] },
  ].filter(({ entries }) => entries.length);
  const shown = groups.flatMap(({ entries }) => entries.map(({ place }) => place));
  return menu(
    [{ title: null, isFolded: false, entries: first }, ...groups.map((one) => ({ ...one, isFolded: true }))],
    ["home", "mybooks", "hw", "msgs"],
    FAMILIES.map((places) => places.filter((place) => shown.includes(place))).filter(({ length }) => length > 1),
  );
}

/** The section is in the menu and open. */
export const isOpenIn = ({ groups }: Menu, place: string): boolean =>
  groups.some(({ entries }) => entries.some((entry) => entry.place === place && !entry.isLocked));
