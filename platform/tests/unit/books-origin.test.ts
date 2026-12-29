import { describe, expect, it } from "vitest";
import { readableForBooks } from "../../src/edge/books-origin";
import { compareWorkers, current, old, PAYING, type Side } from "./two-workers";

/** The books site is another origin: without these headers its pages cannot read the answers of the platform. */
compareWorkers({ tables: [], inMemory: true });

const HEADERS = ["Access-Control-Allow-Origin", "Access-Control-Allow-Credentials", "Vary"];
const PATHS = [
  "/api/upload",
  "/api/me/shadow",
  "/api/me/bookday?band=1",
  "/api/me/bookwork",
  "/api/me/messages?band=1",
];

async function headersOf(side: Side, path: string, origin: string, user?: number, body?: unknown) {
  const response = await side.send(path, { headers: { Origin: origin }, ...(user && { user }), body });
  return [response.status, ...HEADERS.map((name) => response.headers.get(name))];
}

describe("requests of the books site", () => {
  it("get the same headers as from the existing Worker, refused ones as well", async () => {
    for (const path of PATHS) {
      for (const user of [PAYING, undefined]) {
        for (const body of [undefined, {}]) {
          const [expected, result] = await Promise.all(
            [old(), current()].map((side) => headersOf(side, path, "http://localhost", user, body)),
          );
          expect(result, path).toEqual(expected);
          expect(result?.[1], path).toBe("http://localhost");
        }
      }
    }
  });

  it("may ask before they send something, nobody else", async () => {
    const names = [
      ...HEADERS,
      "Access-Control-Allow-Methods",
      "Access-Control-Allow-Headers",
      "Access-Control-Max-Age",
    ];
    for (const path of [...PATHS, "/api/me", "/api/shop/order", "/api/x"]) {
      for (const origin of ["http://localhost", "https://example.com"]) {
        const [expected, result] = await Promise.all(
          [old(), current()].map(async (side) => {
            const response = await side.send(path, { method: "OPTIONS", headers: { Origin: origin } });
            return [response.status, ...names.map((name) => response.headers.get(name))];
          }),
        );
        expect(result, `${path} ${origin}`).toEqual(expected);
      }
    }
  });

  it("no other site and no other address gets them", async () => {
    for (const origin of ["https://example.com", "https://books.localhost.example.com", "null", "x"]) {
      expect((await headersOf(current(), "/api/me/messages", origin, PAYING))[1], origin).toBeNull();
    }
    expect((await headersOf(current(), "/api/me", "http://localhost", PAYING))[1]).toBeNull();
  });

  it("at the real addresses", () => {
    const allowed = (url: string, origin: string) => {
      const request = new Request(url, { headers: { Origin: origin } });
      return readableForBooks(request, new Response("{}")).headers.get("Access-Control-Allow-Origin");
    };
    const books = "https://books.dabeideutsch.com";
    expect(allowed("https://dabeideutsch.com/api/me/bookday", books)).toBe(books);
    expect(allowed("https://www.dabeideutsch.com/api/me/messages", books)).toBe(books);
    expect(allowed("https://dabeideutsch.com/api/me/bookday", "http://books.dabeideutsch.com")).toBeNull();
    expect(allowed("https://dabeideutsch.com/api/me/bookday", "https://dabeideutsch.com")).toBeNull();
    expect(allowed("https://dabeideutsch.com/api/me/learn", books)).toBeNull();
  });
});
