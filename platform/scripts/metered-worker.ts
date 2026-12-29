/**
 * The Worker with a meter, for measurements on this computer (D1_METER=1 bun run start:local): every query and every call
 * of a store is printed as «[meter] <path> <kind> <rows read> <rows written> <query>». It is no part of a deployment.
 */
import type { Env } from "../src/api/context";
import worker from "../src/edge/index";

type Print = (kind: string, meta?: D1Meta, query?: string) => void;

const texts = new WeakMap<object, string>();

function meteredStatement(
  query: string,
  statement: D1PreparedStatement,
  print: Print,
  originals: WeakMap<object, D1PreparedStatement>,
) {
  const metered: D1PreparedStatement = {
    ...statement,
    bind: (...values: unknown[]) => meteredStatement(query, statement.bind(...values), print, originals),
    async all<T>() {
      const result = await statement.all<T>();
      print("d1", result.meta, query);
      return result;
    },
    async run<T>() {
      const result = await statement.run<T>();
      print("d1", result.meta, query);
      return result;
    },
    async first<T>(column?: string) {
      const result = await metered.all<Record<string, T>>();
      const [row] = result.results;
      return (column ? row?.[column] : row) ?? null;
    },
    /** Drizzle asks for rows as lists, which come without the numbers: a reading query runs once more for them. */
    raw: (async (options: never) => {
      if (/^\s*select/i.test(query)) {
        print("d1", (await statement.all()).meta, query);
        return statement.raw(options);
      }
      const { results, meta } = await statement.all<Record<string, unknown>>();
      print("d1", meta, query);
      return results.map((row) => Object.values(row));
    }) as D1PreparedStatement["raw"],
  } as D1PreparedStatement;
  originals.set(metered, statement);
  texts.set(metered, query);
  return metered;
}

function meteredDatabase(database: D1Database, print: Print): D1Database {
  const originals = new WeakMap<object, D1PreparedStatement>();
  return {
    prepare: (query: string) => meteredStatement(query, database.prepare(query), print, originals),
    async batch<T>(statements: D1PreparedStatement[]) {
      print("trip");
      const results = await database.batch<T>(statements.map((statement) => originals.get(statement) ?? statement));
      for (const [index, { meta }] of results.entries()) print("d1", meta, texts.get(statements[index] as object));
      return results;
    },
  } as unknown as D1Database;
}

const meteredStore = <Store extends object>(store: Store, name: string, print: Print): Store =>
  new Proxy(store, {
    get(target, key) {
      const value: unknown = Reflect.get(target, key);
      if (typeof value !== "function") return value;
      return (...values: unknown[]) => {
        print(`${name}.${String(key)}`);
        return value.apply(target, values);
      };
    },
  });

export default {
  fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    const print: Print = (kind, meta, query = "") =>
      console.log(
        `[meter] ${pathname} ${kind} ${meta?.rows_read ?? 0} ${meta?.rows_written ?? 0} ${query.replace(/\s+/g, " ")}`,
      );
    print("req");
    const metered = {
      ...env,
      DB: meteredDatabase(env.DB, print),
      LIC: meteredStore(env.LIC, "kv", print),
      UPLOADS: meteredStore(env.UPLOADS, "r2", print),
    };
    return worker.fetch(request, metered, ctx);
  },
} satisfies ExportedHandler<Env>;
