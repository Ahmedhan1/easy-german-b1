/** What the student does next, for the card on the start page. */
export type Today =
  /** Every open lesson of the free trial is done. */
  | { kind: "taster" }
  | {
      kind: "next";
      level: string;
      percent: number;
      next: { step: string; title: string; go: (string | null)[] } | null;
      /** The lessons of the week are done, its homework is not. */
      waiting: string | null;
      streak: number;
      goal: number;
      done: number;
      /** Words to repeat. */
      due: number;
    };
