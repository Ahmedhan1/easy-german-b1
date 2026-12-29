/**
 * The Worker with a meter, for measurements on this computer (D1_METER=1 bun run start:local): every query and every call
 * of a store is printed as «[meter] <path> <kind> <rows read> <rows written>». It is no part of a deployment.
 */
import type { Env } from "../src/api/context";
import worker from "../src/edge/index";

type Print = (kind: string, meta?: D1Meta) => void;

function meteredStatement(
  statement: D1PreparedStatement,
  print: Print,
  originals: WeakMap<object, D1PreparedStatement>,
) {
  const metered: D1PreparedStatement = {
    ...statement,
    bind: (...values: unknown[]) => meteredStatement(statement.bind(...values), print, originals),
    async all<T>() {
      const result = await statement.all<T>();
      print("d1", result.meta);
      return result;
    },
    async run<T>() {
      const result = await statement.run<T>();
      print("d1", result.meta);
      return result;
    },
    async first<T>(column?: string) {
      const result = await metered.all<Record<string, T>>();
      const [row] = result.results;
      return (column ? row?.[column] : row) ?? null;
    },
    raw: ((options: never) => {
      print("d1raw");
      return statement.raw(options);
    }) as D1PreparedStatement["raw"],
  } as D1PreparedStatement;
  originals.set(metered, statement);
  return metered;
}

function meteredDatabase(database: D1Database, print: Print): D1Database {
  const originals = new WeakMap<object, D1PreparedStatement>();
  return {
    prepare: (query: string) => meteredStatement(database.prepare(query), print, originals),
    async batch<T>(statements: D1PreparedStatement[]) {
      print("trip");
      const results = await database.batch<T>(statements.map((statement) => originals.get(statement) ?? statement));
      for (const { meta } of results) print("d1", meta);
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
    const print: Print = (kind, meta) =>
      console.log(`[meter] ${pathname} ${kind} ${meta?.rows_read ?? 0} ${meta?.rows_written ?? 0}`);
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
