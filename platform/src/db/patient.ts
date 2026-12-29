/**
 * When too many ask in the same seconds, D1 refuses a query before it runs ("D1 DB is overloaded. …"). Cloudflare repeats
 * refused reads by itself, but never writes. Asking again is safe here for both: nothing of a refused query, or of a refused
 * batch, was carried out. Every other failure (a lost connection, a time limit) may have come after the change was
 * saved, and is not repeated.
 */
const REFUSED = /overloaded/i;
export const wasRefused = (error: unknown): boolean =>
  REFUSED.test(String(error)) || (error instanceof Error && error.cause !== undefined && wasRefused(error.cause));

/** The longest wait before each new attempt, in milliseconds. By chance, so that not everybody comes back together. */
const WAITS = [600, 1500, 3000, 5000];

async function patiently<T>(ask: () => Promise<T>): Promise<T> {
  for (const longest of WAITS) {
    try {
      return await ask();
    } catch (error) {
      if (!wasRefused(error)) throw error;
      await new Promise((resolve) => setTimeout(resolve, longest * (0.3 + 0.7 * Math.random())));
    }
  }
  return ask();
}

const originals = new WeakMap<object, D1PreparedStatement>();

function patientStatement(statement: D1PreparedStatement): D1PreparedStatement {
  const patient = {
    bind: (...values: unknown[]) => patientStatement(statement.bind(...values)),
    first: (...column: []) => patiently(() => statement.first(...column)),
    run: () => patiently(() => statement.run()),
    all: () => patiently(() => statement.all()),
    raw: (...options: []) => patiently(() => statement.raw(...options)),
  } as unknown as D1PreparedStatement;
  originals.set(patient, statement);
  return patient;
}

/** The same database for callers who can wait a moment. */
export const patientDatabase = (database: D1Database): D1Database =>
  ({
    prepare: (query: string) => patientStatement(database.prepare(query)),
    batch: (statements: D1PreparedStatement[]) => {
      const own = statements.map((statement) => originals.get(statement) ?? statement);
      return patiently(() => database.batch(own));
    },
  }) as unknown as D1Database;
