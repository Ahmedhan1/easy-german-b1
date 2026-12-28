import { DatabaseSync, type SQLInputValue } from "node:sqlite";

/**
 * D1 without the emulator: the same SQLite in this process, about a hundred times faster. For tests with thousands of
 * requests one after the other; what depends on parallel requests is tested with the real local D1.
 */
class Statement {
  constructor(
    private readonly database: DatabaseSync,
    private readonly query: string,
    private readonly values: SQLInputValue[] = [],
  ) {}

  bind = (...values: SQLInputValue[]) => new Statement(this.database, this.query, values);

  execute(asArrays = false) {
    const statement = this.database.prepare(this.query);
    statement.setReturnArrays(asArrays);
    const rowsBefore = this.changes();
    const results = statement.all(...this.values) as unknown[];
    return { success: true, results, meta: { changes: this.changes() - rowsBefore } };
  }

  private changes = () => Number(this.database.prepare("SELECT total_changes() AS n").get()?.n);

  all = async () => this.execute();
  run = async () => this.execute();
  raw = async () => this.execute(true).results;
  first = async (column?: string) => {
    const row = (this.execute().results[0] ?? null) as Record<string, unknown> | null;
    return column && row ? row[column] : row;
  };
}

export function memoryDatabase(schema: string[]): D1Database {
  const database = new DatabaseSync(":memory:", { enableForeignKeyConstraints: false });
  for (const sql of schema) database.exec(sql);
  const batch = async (statements: Statement[]) => {
    database.exec("BEGIN");
    try {
      const results = statements.map((statement) => statement.execute());
      database.exec("COMMIT");
      return results;
    } catch (error) {
      database.exec("ROLLBACK");
      throw error;
    }
  };
  const prepare = (query: string) => new Statement(database, query);
  return { prepare, batch } as unknown as D1Database;
}

/** A bucket that only holds and gives back whole files. */
export function memoryBucket(): R2Bucket {
  const files = new Map<string, Uint8Array | string>();
  const get = async (key: string) => {
    const file = files.get(key);
    return file === undefined ? null : { json: async () => JSON.parse(file.toString()) as unknown };
  };
  const put = async (key: string, file: Uint8Array | string) => void files.set(key, file);
  return { get, put } as unknown as R2Bucket;
}
