import postgres from "postgres";
import { PGlite } from "@electric-sql/pglite";
import { schema } from "./schema";

export type Query = <
  T extends Record<string, unknown> = Record<string, unknown>,
>(
  text: string,
  params?: unknown[],
) => Promise<T[]>;

const globalForDb = globalThis as unknown as {
  db?: { query: Query };
};

async function initSchema(query: Query) {
  for (const statement of schema) {
    await query(statement);
  }
}

export async function getDb(): Promise<{ query: Query }> {
  if (globalForDb.db) return globalForDb.db;

  const url = process.env.DATABASE_URL;

  if (url && url.startsWith("postgres://")) {
    const sql = postgres(url);
    const db = {
      query: (async (text: string, params?: unknown[]) => {
        const result = await sql.unsafe(text, params as never[]);
        return result as Record<string, unknown>[];
      }) as Query,
    };
    await initSchema(db.query);
    globalForDb.db = db;
    return db;
  }

  if (url === "memory://") {
    const pglite = await PGlite.create();
    const db = {
      query: (async (text: string, params?: unknown[]) => {
        const result = await pglite.query(text, params as never[]);
        return result.rows as Record<string, unknown>[];
      }) as Query,
    };
    await initSchema(db.query);
    globalForDb.db = db;
    return db;
  }

  const pglite = await PGlite.create({ dataDir: ".data/pg" });
  const db = {
    query: (async (text: string, params?: unknown[]) => {
      const result = await pglite.query(text, params as never[]);
      return result.rows as Record<string, unknown>[];
    }) as Query,
  };
  await initSchema(db.query);
  globalForDb.db = db;
  return db;
}
