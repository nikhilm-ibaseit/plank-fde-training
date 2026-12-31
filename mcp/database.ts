import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import postgres from "postgres";
import { databaseServer } from "../src/mcp/database";

const url = process.env.DATABASE_URL;

if (!url || !/^postgres(ql)?:\/\//.test(url)) {
  console.error("DATABASE_URL must be a postgres:// or postgresql:// URL");
  process.exit(1);
}

const sql = postgres(url, {
  connection: {
    options: "-c default_transaction_read_only=on",
  },
});

const query = async (text: string, params?: unknown[]) => {
  const result = await sql.unsafe(text, params as never[]);
  return result as Record<string, unknown>[];
};

const server = databaseServer(query);
const transport = new StdioServerTransport();
await server.connect(transport);
