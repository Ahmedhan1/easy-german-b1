import { describe, expect, it } from "vitest";
import { isGerman } from "../../src/web/frame/german-marks";

describe("German texts on a page in another language", () => {
  it.each(["der Bahnhof", "Ich gehe heute ins Kino und das ist gut", "Wir müssen Käse für dich kaufen"])(
    "knows «%s»",
    (text) => {
      expect(isGerman(text, true)).toBe(true);
    },
  );
  it.each(["I am at home with friends", "The bus will come", "درس عن der Bahnhof", "die"])("leaves «%s»", (text) => {
    expect(isGerman(text, true)).toBe(false);
  });
  it("needs one German word where the page is Arabic", () => {
    expect(isGerman("Guten Tag und willkommen", false)).toBe(true);
    expect(isGerman("Guten Tag und willkommen", true)).toBe(false);
  });
});
