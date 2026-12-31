import { describe, it, expect, beforeAll } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { databaseServer } from "@/mcp/database";
import { getDb } from "@/lib/db";
import { createRequest } from "@/lib/requests";

describe("database MCP server", () => {
  let client: Client;

  beforeAll(async () => {
    process.env.DATABASE_URL = "memory://";
    const db = await getDb();
    const query = async (text: string, params?: unknown[]) =>
      db.query(text, params);
    const server = databaseServer(query);
    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();
    client = new Client({ name: "test-client", version: "1.0.0" });
    await Promise.all([
      client.connect(clientTransport),
      server.connect(serverTransport),
    ]);
  });

  it("query tool returns rows", async () => {
    await createRequest({
      title: "Test request",
      details: "Test details",
      team: "operations",
      priority: "high",
    });

    const result = await client.callTool({
      name: "query",
      arguments: { sql: "select * from requests limit 10" },
    });

    expect(result.content).toBeDefined();
    const content = result.content as Array<{ type: string; text: string }>;
    const text = content[0].text;
    const rows = JSON.parse(text);
    expect(Array.isArray(rows)).toBe(true);
    expect(rows.length).toBeGreaterThan(0);
  });

  it("schema tool returns columns and constraints", async () => {
    const result = await client.callTool({
      name: "schema",
      arguments: {},
    });

    expect(result.content).toBeDefined();
    const content = result.content as Array<{ type: string; text: string }>;
    const text = content[0].text;
    const schema = JSON.parse(text);
    expect(schema.columns).toBeDefined();
    expect(schema.constraints).toBeDefined();
    expect(Array.isArray(schema.columns)).toBe(true);
  });

  it("describe-table tool returns table details", async () => {
    const result = await client.callTool({
      name: "describe-table",
      arguments: { tableName: "requests" },
    });

    expect(result.content).toBeDefined();
    const content = result.content as Array<{ type: string; text: string }>;
    const text = content[0].text;
    const details = JSON.parse(text);
    expect(details.tableName).toBe("requests");
    expect(details.columns).toBeDefined();
    expect(details.rowCount).toBeDefined();
    expect(Array.isArray(details.sampleRows)).toBe(true);
  });

  it("describe-table tool returns error for unknown table", async () => {
    const result = await client.callTool({
      name: "describe-table",
      arguments: { tableName: "nonexistent" },
    });

    expect(result.isError).toBe(true);
    const content = result.content as Array<{ type: string; text: string }>;
    const text = content[0].text;
    expect(text).toContain("not found");
  });
});
