import { expect, test } from "vitest";
import { type Certificate, gradeOf, namesOf, resultOf } from "../../src/web/cert/results";

const exam: Certificate = {
  id: "DD-1",
  level: "B1",
  name: "Mona Ali Hassan",
  score: 84,
  issued: "2026-05-01T10:00:00Z",
  type: "exam",
};

test("an exam without points shows its score, one with points the parts out of 25", () => {
  expect(resultOf(exam)).toEqual({
    grade: ["gut", "good"],
    parts: [{ title: "GESAMT · SCORE", value: "84 %" }],
    total: undefined,
  });
  const result = resultOf({ ...exam, detail: { points: { Lesen: 21.5, Grammatik: 20, Hören: 0 } } });
  expect(result.parts).toEqual([
    { title: "SPRACHBAUSTEINE · LANGUAGE ELEMENTS", value: "20,00 / 25" },
    { title: "HÖREN · LISTENING", value: "0,00 / 25" },
    { title: "LESEN · READING", value: "21,50 / 25" },
  ]);
  expect(result.total).toBe("84 / 100");
});

test("the total of a placement test is the sum of its parts", () => {
  expect(resultOf({ ...exam, type: "placement", detail: { points: { Lesen: 21.4, Hören: 10.2 } } }).total).toBe(
    "32 / 100",
  );
});

test("grades and names", () => {
  expect([95, 80, 79, 60, 59].map((score) => gradeOf(score)[0])).toEqual([
    "sehr gut",
    "gut",
    "befriedigend",
    "ausreichend",
    "nicht bestanden",
  ]);
  expect(namesOf(exam)).toEqual({ first: "Mona", last: "Ali Hassan" });
  expect(namesOf({ ...exam, first_name: "Mona", last_name: "Hassan" })).toEqual({ first: "Mona", last: "Hassan" });
});
