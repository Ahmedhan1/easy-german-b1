import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, test } from "vitest";
import {
  cutText,
  minuteAndSecond,
  type Note,
  type NoticeData,
  wrongAndRight,
} from "../../src/web/features/notes/notes";
import { NOTES_TEXTS } from "../../src/web/features/notes/texts";

const note = (part: Partial<Note>): Note => ({
  id: 1,
  part: "t",
  a: 0,
  b: 0,
  quote: "",
  fix: "",
  body: "",
  voice: false,
  done: null,
  ...part,
});

describe("the text of the student with the places of the comments", () => {
  const text = "Ich bin gestern Pizza gegessen <b>x</b>.";
  test("keeps every character and marks the places in their order", () => {
    const later = note({ id: 2, a: 16, b: 21, quote: "Pizza" });
    const first = note({ id: 3, a: 4, b: 7, quote: "bin" });
    const pieces = cutText(text, [later, first, note({ part: "w" })]);
    expect(pieces.map((piece) => piece.text).join("")).toBe(text);
    expect(pieces.filter((piece) => piece.note).map((piece) => piece.text)).toEqual(["bin", "Pizza"]);
  });
  test("leaves out a place that overlaps or no longer fits the text", () => {
    const pieces = cutText(text, [
      note({ a: 4, b: 15, quote: "bin gestern" }),
      note({ a: 8, b: 15, quote: "gestern" }),
      note({ a: 16, b: 21, quote: "Nudel" }),
    ]);
    expect(pieces.filter((piece) => piece.note)).toHaveLength(1);
    expect(pieces.map((piece) => piece.text).join("")).toBe(text);
  });
  test("shows the hand-in of a book in colours, also on both sides of a mark", () => {
    const book = "■ Übung 1\n   ✓ Ich komme\n   ✗ Er komme aus\nNoch offen: 2";
    const at = book.indexOf("komme aus");
    const pieces = cutText(book, [note({ a: at, b: at + 5, quote: "komme" })]);
    expect(pieces.map(({ text: part, tone }) => [part, tone])).toEqual([
      ["■ Übung 1\n", "heading"],
      ["   ✓ Ich komme\n", "right"],
      ["   ✗ Er ", "wrong"],
      ["komme", undefined],
      [" aus\n", "wrong"],
      ["Noch offen: 2", "heading"],
    ]);
  });
});

test("what was written and what is right", () => {
  const wrongAnswer: [string, string, boolean, string] = ["Satz", "Das Weter", false, "Das Wetter"];
  const rightAnswer: [string, string, boolean, string] = ["Satz", "Es regnet.", true, "Es regnet."];
  expect(wrongAndRight(note({ quote: "bin", fix: "habe" }), null)).toMatchObject({ wrong: "bin", right: "habe" });
  expect(wrongAndRight(note({ part: "q", a: 0 }), [wrongAnswer])).toMatchObject({
    question: "Satz",
    wrong: "Das Weter",
    right: "Das Wetter",
    isRight: false,
  });
  expect(wrongAndRight(note({ part: "q", a: 1 }), [wrongAnswer, rightAnswer])).toMatchObject({
    right: "",
    isRight: true,
  });
  expect(minuteAndSecond(63.4)).toBe("1:03");
});

/** The old page draws no icons but emojis, which the new one leaves out of the sentences. */
const plain = (value: unknown) => String(value ?? "").replace(/[\s▶]*[✓🎉▶]\s*/gu, "");
test("the notifications say the same as before in every language", () => {
  const code = readFileSync("../10_platform/public/app/notes.js", "utf8");
  const time = (iso: string | undefined) => `<${iso}>`;
  const data: NoticeData[] = [
    { t: "Titel", q: "Zitat", g: 70, c: 3, v: 1, p: 1, at: "a", was: "b" },
    { t: "Titel", v: 1, g: null, at: "a", was: "b" },
    { q: "Zitat", g: 40, p: 0, at: "a", was: "b" },
  ];
  for (const language of ["ar", "en", "de"] as const) {
    const context = { window: {} as { DDFix: (x: object) => { T: { k: object } } } };
    const document = { getElementById: () => ({}), addEventListener: () => undefined };
    runInNewContext(code, { ...context, document });
    const old = context.window.DDFix({ lang: language, dt: time }).T.k as Record<string, (d: object) => string[]>;
    const now = NOTES_TEXTS[language].notices;
    // new since: somebody came in with a link of the team (account/mail-links.ts)
    expect(Object.keys(now).sort()).toEqual([...Object.keys(old), "link"].sort());
    for (const [kind, text] of Object.entries(old))
      for (const one of data)
        expect([kind, ...(now[kind]?.(one, time) ?? []), ""].slice(0, 3).map(plain)).toEqual(
          [kind, ...text(one)].map(plain),
        );
  }
});
