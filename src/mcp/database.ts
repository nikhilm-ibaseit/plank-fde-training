import {
  McpServer,
  ResourceTemplate,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function databaseServer(
  query: (
    text: string,
    params?: unknown[],
  ) => Promise<Record<string, unknown>[]>,
) {
  const server = new McpServer({
    name: "workbot-database",
    version: "1.0.0",
  });

  server.registerTool(
    "query",
    {
      description: "Run a read-only SQL query and return up to 100 rows",
      inputSchema: { sql: z.string() },
    },
    async ({ sql }) => {
      try {
        const rows = await query(sql);
        const limited = rows.slice(0, 100);
        return {
          content: [{ type: "text", text: JSON.stringify(limited, null, 2) }],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : "Query failed"}`,
            },
          ],
          isError: true,
        };
      }
    },
  );

  server.registerTool(
    "schema",
    {
      description:
        "Return the full database schema with tables, columns, types and relationships",
      inputSchema: {},
    },
    async () => {
      try {
        const columns = await query(
          `select table_name, column_name, data_type, is_nullable, column_default
           from information_schema.columns
           where table_schema = 'public'
           order by table_name, ordinal_position`,
        );
        const constraints = await query(
          `select
            con.conname as constraint_name,
            con.contype as constraint_type,
            cl.relname as table_name,
            pg_get_constraintdef(con.oid) as definition
           from pg_constraint con
           join pg_class cl on con.conrelid = cl.oid
           join pg_namespace nsp on cl.relnamespace = nsp.oid
           where nsp.nspname = 'public'`,
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ columns, constraints }, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : "Schema query failed"}`,
            },
          ],
          isError: true,
        };
      }
    },
  );

  server.registerTool(
    "describe-table",
    {
      description:
        "Return details about one table, including its row count and sample rows",
      inputSchema: { tableName: z.string() },
    },
    async ({ tableName }) => {
      try {
        const tables = await query(
          `select table_name from information_schema.tables where table_schema = 'public'`,
        );
        const tableNames = tables.map((t) => t.table_name as string);
        if (!tableNames.includes(tableName)) {
          return {
            content: [
              { type: "text", text: `Error: Table '${tableName}' not found` },
            ],
            isError: true,
          };
        }

        const columns = await query(
          `select column_name, data_type, is_nullable, column_default
           from information_schema.columns
           where table_schema = 'public' and table_name = $1
           order by ordinal_position`,
          [tableName],
        );

        const countResult = await query(
          `select count(*) as count from ${tableName}`,
        );
        const rowCount = countResult[0]?.count;

        const sampleRows = await query(`select * from ${tableName} limit 5`);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                { tableName, columns, rowCount, sampleRows },
                null,
                2,
              ),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : "Describe failed"}`,
            },
          ],
          isError: true,
        };
      }
    },
  );

  server.registerResource(
    "tables",
    new ResourceTemplate("db://tables", { list: undefined }),
    {
      title: "Database Tables",
      description: "List all tables in the database",
    },
    async () => {
      const tables = await query(
        `select table_name from information_schema.tables where table_schema = 'public' order by table_name`,
      );
      return {
        contents: [
          {
            uri: "db://tables",
            mimeType: "application/json",
            text: JSON.stringify(tables, null, 2),
          },
        ],
      };
    },
  );

  return server;
}
