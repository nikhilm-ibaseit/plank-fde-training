import { describe, it, expect, beforeAll } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { posthogServer } from "@/mcp/posthog";

describe("posthog MCP server", () => {
  let client: Client;
  let fetchCalls: Array<{ url: string; options: RequestInit }>;

  beforeAll(async () => {
    process.env.POSTHOG_PROJECT_ID = "12345";
    process.env.POSTHOG_PERSONAL_KEY = "test-key";

    const fakeFetch = async (
      url: string | URL | Request,
      options: RequestInit = {},
    ) => {
      const urlString = typeof url === "string" ? url : url.toString();
      fetchCalls.push({ url: urlString, options });

      if (urlString.includes("/events/")) {
        return {
          ok: true,
          json: async () => ({
            count: 5,
            results: [
              {
                event: "request_submitted",
                distinct_id: "visitor-123",
                properties: {
                  requestId: "abc",
                  team: "operations",
                  $current_url: "http://localhost",
                },
                timestamp: "2026-12-31T10:00:00Z",
              },
            ],
          }),
        } as Response;
      }

      if (urlString.includes("/event_definitions/")) {
        return {
          ok: true,
          json: async () => ({
            results: [
              {
                name: "request_submitted",
                description: "A request was submitted",
                created_at: "2026-12-01T00:00:00Z",
                last_seen_at: "2026-12-31T10:00:00Z",
                volume: 42,
              },
            ],
          }),
        } as Response;
      }

      return { ok: false, status: 404 } as Response;
    };

    const server = posthogServer(fakeFetch as typeof fetch);
    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();
    client = new Client({ name: "test-client", version: "1.0.0" });
    fetchCalls = [];
    await Promise.all([
      client.connect(clientTransport),
      server.connect(serverTransport),
    ]);
  });

  it("get-events tool queries events with filters", async () => {
    const result = await client.callTool({
      name: "get-events",
      arguments: { event: "request_submitted", distinctId: "visitor-123" },
    });

    expect(result.content).toBeDefined();
    const content = result.content as Array<{ type: string; text: string }>;
    const text = content[0].text;
    const events = JSON.parse(text);
    expect(Array.isArray(events)).toBe(true);
    expect(events.length).toBeGreaterThan(0);
    expect(events[0].event).toBe("request_submitted");
    expect(events[0].properties.requestId).toBe("abc");
    expect(events[0].properties.$current_url).toBeUndefined();

    expect(fetchCalls.length).toBeGreaterThan(0);
    const lastCall = fetchCalls[fetchCalls.length - 1];
    expect(lastCall.url).toContain("/api/projects/12345/events/");
    expect(lastCall.url).toContain("event=request_submitted");
    expect(lastCall.url).toContain("distinct_id=visitor-123");
  });

  it("get-event-definitions tool lists event definitions", async () => {
    const result = await client.callTool({
      name: "get-event-definitions",
      arguments: {},
    });

    expect(result.content).toBeDefined();
    const content = result.content as Array<{ type: string; text: string }>;
    const text = content[0].text;
    const definitions = JSON.parse(text);
    expect(Array.isArray(definitions)).toBe(true);
    expect(definitions.length).toBeGreaterThan(0);
    expect(definitions[0].name).toBe("request_submitted");
    expect(definitions[0].lastSeenAt).toBeDefined();

    expect(fetchCalls.length).toBeGreaterThan(0);
    const lastCall = fetchCalls[fetchCalls.length - 1];
    expect(lastCall.url).toContain("/api/projects/12345/event_definitions/");
  });

  it("check-event-fired tool returns a sentence", async () => {
    const result = await client.callTool({
      name: "check-event-fired",
      arguments: { event: "request_submitted", minutes: 10 },
    });

    expect(result.content).toBeDefined();
    const content = result.content as Array<{ type: string; text: string }>;
    const text = content[0].text;
    expect(text).toContain("request_submitted");
    expect(text).toContain("10 minutes");
    expect(text).toMatch(/Yes|No/);

    expect(fetchCalls.length).toBeGreaterThan(0);
    const lastCall = fetchCalls[fetchCalls.length - 1];
    expect(lastCall.url).toContain("/api/projects/12345/events/");
    expect(lastCall.url).toContain("event=request_submitted");
    expect(lastCall.url).toContain("after=");
  });
});
