import type { BatchItem, BatchResponse } from "drizzle-orm/batch";
import type { Database } from "./client";
import { wasRefused } from "./patient";

/**
 * Many small questions as one. D1 works through the statements of a batch one after the other, and on the Free plan one
 * request may send 50 at most. `packedRead` answers like `db.batch`, but puts the reading queries together: every query
 * becomes one column with its rows as JSON, and a query that is asked twice runs once.
 */

type Query = BatchItem<"sqlite">;

/** What drizzle prepares for a batch. Its types keep the number of columns to themselves. */
interface Prepared {
  getQuery(): { sql: string; params: unknown[] };
  mapResult(response: unknown, isFromBatch: true): unknown;
  fields?: readonly unknown[];
}
const prepare = (query: Query) => (query as unknown as { _prepare(): Prepared })._prepare();

const own = new WeakSet<object>();
/** For stored documents (saved progress): they stay statements of their own, because one value may hold 2 MB at most. */
export const byItself = <T extends Query>(query: T): T => {
  own.add(query);
  return query;
};

/** The limits of D1 for one statement: 100 values, 100 columns, 100 KB of text. */
const MOST_VALUES = 100;
const MOST_QUERIES = 40;
const MOST_TEXT = 90_000;

interface Part {
  text: string;
  values: unknown[];
}
interface Statement extends Part {
  columns: number;
}

/**
 * The rows of a query as one JSON text. MATERIALIZED keeps the order of the rows, and it makes a value that SQLite took out
 * of a JSON document plain text again, as the query alone would return it.
 */
const asColumn = (text: string, width: number, name: string) => {
  const names = Array.from({ length: width }, (_, index) => `c${index}`).join();
  return `(WITH q(${names}) AS MATERIALIZED (${text}) SELECT json_group_array(json_array(${names})) FROM q) AS ${name}`;
};

const isPlainRead = ({ text, width }: { text: string; width: number }) => width > 0 && /^\s*select\b/i.test(text);

export async function packedRead<const Queries extends readonly Query[]>(
  db: Database,
  queries: Queries,
): Promise<BatchResponse<Queries>> {
  const all = queries.map((query) => {
    const prepared = prepare(query);
    const { sql: text, params } = prepared.getQuery();
    return { query, prepared, text, values: params, width: prepared.fields?.length ?? 0 };
  });
  const plain = () => db.batch(queries as unknown as [Query, ...Query[]]) as unknown as Promise<BatchResponse<Queries>>;
  // a batch that also changes something keeps its order
  if (!all.every(isPlainRead)) return plain();

  const statements: Statement[] = [];
  const places = new Map<string, { statement: number; column: number | null }>();
  let open: number | null = null;
  const placeOf = all.map(({ query, text, values, width }) => {
    const key = JSON.stringify([text, values]);
    const known = places.get(key);
    if (known) return known;
    if (own.has(query)) {
      const place = { statement: statements.push({ text, values, columns: 0 }) - 1, column: null };
      places.set(key, place);
      return place;
    }
    const current = open === null ? undefined : statements[open];
    const fits =
      current &&
      current.values.length + values.length <= MOST_VALUES &&
      current.columns < MOST_QUERIES &&
      current.text.length + text.length < MOST_TEXT;
    if (!fits) open = statements.push({ text: "SELECT ", values: [], columns: 0 }) - 1;
    const index = open as number;
    const target = statements[index] as Statement;
    const column = target.columns++;
    target.text += (column ? ", " : "") + asColumn(text, width, `q${column}`);
    target.values.push(...values);
    const place = { statement: index, column };
    places.set(key, place);
    return place;
  });

  const { $client } = db;
  let results: D1Result<Record<string, unknown>>[];
  try {
    results = await $client.batch(statements.map(({ text, values }) => $client.prepare(text).bind(...values)));
  } catch (error) {
    if (wasRefused(error)) throw error;
    // too long an answer, or something this SQLite cannot put together: one by one
    console.warn("packed read", String(error));
    return plain();
  }
  const answers = all.map(({ prepared }, index) => {
    const { statement, column } = placeOf[index] as { statement: number; column: number | null };
    const result = results[statement];
    if (column === null) return prepared.mapResult(result, true);
    // drizzle reads a row by its keys, in their order: a list has the keys 0, 1, 2 …
    return prepared.mapResult({ results: JSON.parse(String(result?.results[0]?.[`q${column}`])) }, true);
  });
  return answers as unknown as BatchResponse<Queries>;
}
