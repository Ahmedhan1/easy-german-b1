const WRITES = /^\s*(insert|update|delete|replace)\b/i;
const NOTHING = { success: true, results: [], meta: { changes: 0, last_row_id: 0, rows_read: 0, rows_written: 0 } };

/** A query that would change something: it runs nowhere and answers as if it had found no row. */
const ignored = {
  bind: () => ignored,
  run: async () => NOTHING,
  all: async () => NOTHING,
  raw: async () => [],
  first: async () => null,
} as unknown as D1PreparedStatement;

/** The same database, in which nothing can be changed. */
export const readOnly = (database: D1Database): D1Database =>
  ({
    prepare: (query: string) => (WRITES.test(query) ? ignored : database.prepare(query)),
    async batch(queries: D1PreparedStatement[]) {
      const reading = queries.filter((query) => query !== ignored);
      const results = reading.length ? await database.batch(reading) : [];
      return queries.map((query) => (query === ignored ? NOTHING : results.shift()));
    },
  }) as unknown as D1Database;
