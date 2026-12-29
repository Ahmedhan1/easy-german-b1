import { DatabaseSync, type SQLInputValue } from "node:sqlite";

/** What D1 allows in one query; SQLite itself would take more. */
const MOST_PARAMETERS = 100;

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
    if (this.values.length > MOST_PARAMETERS) throw new Error(`D1_ERROR: too many SQL variables: ${this.query}`);
    const statement = this.database.prepare(this.query);
    statement.setReturnArrays(asArrays);
    const rowsBefore = this.changes();
    const results = statement.all(...this.values) as unknown[];
    return { success: true, results, meta: { changes: this.changes() - rowsBefore } };
  }

  /** D1 returns the rows of a batch by the names of their columns, and Drizzle reads them by place: one would be lost. */
  refuseEqualNames() {
    const names = this.database
      .prepare(this.query)
      .columns()
      .map(({ name }) => name);
    const twice = names.find((name, index) => names.indexOf(name) !== index);
    if (twice) throw new Error(`Two columns named ${twice} in a batch: ${this.query}`);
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
    for (const statement of statements) statement.refuseEqualNames();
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

/** A key-value store; `writes` counts what the free plan counts. */
export function memoryStore() {
  const values = new Map<string, string>();
  const store = {
    values,
    writes: 0,
    get: async (key: string) => values.get(key) ?? null,
    put: async (key: string, value: string) => {
      store.writes++;
      values.set(key, value);
    },
    delete: async (key: string) => void values.delete(key),
  };
  return store;
}

/** A bucket that holds whole files with what is known about them. */
export function memoryBucket(): R2Bucket {
  const files = new Map<string, { file: Uint8Array | string; options?: R2PutOptions | undefined; uploaded: Date }>();
  const head = async (key: string) => {
    const stored = files.get(key);
    return stored ? { key, customMetadata: stored.options?.customMetadata } : null;
  };
  const get = async (key: string) => {
    const stored = files.get(key);
    if (!stored) return null;
    const { file, options } = stored;
    return {
      ...{ key, customMetadata: options?.customMetadata, httpMetadata: options?.httpMetadata },
      ...{ size: file.length, body: file, httpEtag: `"${key}"` },
      writeHttpMetadata: (headers: Headers) => {
        const type = (options?.httpMetadata as R2HTTPMetadata | undefined)?.contentType;
        if (type) headers.set("Content-Type", type);
      },
      text: async () => file.toString(),
      json: async () => JSON.parse(file.toString()) as unknown,
      blob: async () => new Blob([file as Uint8Array<ArrayBuffer>]),
    };
  };
  const put = async (key: string, sent: Uint8Array | string | ReadableStream, options?: R2PutOptions) => {
    const file = sent instanceof ReadableStream ? new Uint8Array(await new Response(sent).arrayBuffer()) : sent;
    files.set(key, { file, options, uploaded: new Date() });
    return { key, size: file.length };
  };
  const list = async ({ prefix = "", limit = 1000, cursor = "0" }: R2ListOptions = {}) => {
    const found = [...files].filter(([key]) => key.startsWith(prefix)).sort(([one], [other]) => (one < other ? -1 : 1));
    const end = Number(cursor) + limit;
    return {
      objects: found
        .slice(Number(cursor), end)
        .map(([key, { file, uploaded }]) => ({ key, size: file.length, uploaded })),
      ...(found.length > end ? { truncated: true, cursor: String(end) } : { truncated: false }),
    };
  };
  const remove = async (keys: string | string[]) => {
    for (const key of [keys].flat()) files.delete(key);
  };
  return { get, head, put, list, delete: remove } as unknown as R2Bucket;
}
