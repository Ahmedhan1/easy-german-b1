import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { unstable_readConfig as readConfig } from "wrangler";

const ROOT = join(import.meta.dirname, "../..");
const staging = readConfig({ config: join(ROOT, "wrangler.jsonc") });
const production = readConfig({ config: join(ROOT, "wrangler.production.jsonc") });
const oldSite = readFileSync(join(ROOT, "../10_platform/wrangler.toml"), "utf8").split("[env.preview")[0] ?? "";

/** Reads are safe for the files both sites share: recordings and papers never change under their name. */
const SHARED_BUCKETS = ["dabei-media", "dabei-papers"];

describe("the configuration of the live site", () => {
  it("runs the same code in the same way as staging", () => {
    for (const key of [
      "main",
      "compatibility_date",
      "compatibility_flags",
      "assets",
      "durable_objects",
      "migrations",
      "minify",
    ] as const) {
      expect(production[key], key).toEqual(staging[key]);
    }
  });

  it("has the database, licences and uploads of the existing site, staging has none of them", () => {
    const own = (config: typeof staging) => [
      ...config.d1_databases.map((one) => one.database_id),
      ...config.kv_namespaces.map((one) => one.id),
      ...config.r2_buckets.map((one) => one.bucket_name).filter((name) => !SHARED_BUCKETS.includes(name ?? "")),
    ];
    expect(own(production)).toHaveLength(3);
    for (const resource of own(production)) expect(oldSite).toContain(`"${resource}"`);
    for (const resource of own(staging)) expect(own(production)).not.toContain(resource);
    expect(production.name).not.toBe(staging.name);
  });

  it("has the public keys of the existing site and none of the switches for tests", () => {
    const { vars } = production;
    for (const name of ["GOOGLE_CLIENT_ID", "TURNSTILE_SITEKEY"])
      expect(oldSite).toContain(`${name} = "${vars[name]}"`);
    expect(Object.keys(vars).filter((name) => /MOCK|STANDBY|TEST|SECRET|PASSWORD$|_KEY$/.test(name))).toEqual([]);
    expect(vars.PASSWORD_ITERATIONS).toBe(staging.vars.PASSWORD_ITERATIONS);
  });

  it("asks the old site whose cookie it signed, and signs none in its name with another secret", () => {
    const { vars } = production;
    const name = /^name = "([^"]+)"/m.exec(oldSite)?.[1];
    expect(vars.OLD_SITE).toBe(`https://${name}.pages.dev`);
    expect(vars.LEGACY_COOKIES).toBe("drop");
    expect(staging.vars.OLD_SITE).toBeUndefined();
  });

  it("has the timer of the books site, which cannot reach a Worker on a route of the same domain", () => {
    const books = readConfig({ config: join(ROOT, "../05_digital/scale/wrangler.toml") });
    expect(books.triggers.crons).toHaveLength(1);
    expect(production.triggers.crons).toEqual(books.triggers.crons);
  });

  it("takes no visitor by itself", () => {
    expect([production.route, production.routes].filter(Boolean)).toEqual([]);
  });
});
