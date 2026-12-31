import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

type Fetch = typeof fetch;

export function posthogServer(fetch: Fetch = globalThis.fetch) {
  const server = new McpServer({
    name: "workbot-posthog",
    version: "1.0.0",
  });

  const projectId = process.env.POSTHOG_PROJECT_ID;
  const apiKey = process.env.POSTHOG_PERSONAL_KEY;
  const apiHost = "https://us.posthog.com";

  if (!projectId || !apiKey) {
    throw new Error("POSTHOG_PROJECT_ID and POSTHOG_PERSONAL_KEY must be set");
  }

  server.registerTool(
    "get-events",
    {
      description: "Query recent events by name, visitor or time range",
      inputSchema: {
        event: z.string().optional(),
        distinctId: z.string().optional(),
        after: z.string().optional(),
      },
    },
    async ({ event, distinctId, after }) => {
      try {
        const params = new URLSearchParams();
        if (event) params.set("event", event);
        if (distinctId) params.set("distinct_id", distinctId);
        if (after) params.set("after", after);

        const url = `${apiHost}/api/projects/${projectId}/events/?${params.toString()}`;
        const response = await fetch(url, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });

        if (!response.ok) {
          throw new Error(`PostHog API error: ${response.status}`);
        }

        const data = await response.json();
        const events = (data.results || []).map(
          (e: Record<string, unknown>) => {
            const props = (e.properties || {}) as Record<string, unknown>;
            const cleanProps = Object.fromEntries(
              Object.entries(props).filter(([key]) => !key.startsWith("$")),
            );
            return { ...e, properties: cleanProps };
          },
        );

        return {
          content: [{ type: "text", text: JSON.stringify(events, null, 2) }],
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
    "get-event-definitions",
    {
      description:
        "List every event name the project has seen, and when each was last seen",
      inputSchema: {},
    },
    async () => {
      try {
        const url = `${apiHost}/api/projects/${projectId}/event_definitions/`;
        const response = await fetch(url, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });

        if (!response.ok) {
          throw new Error(`PostHog API error: ${response.status}`);
        }

        const data = await response.json();
        const definitions = (data.results || []).map(
          (d: Record<string, unknown>) => ({
            name: d.name,
            description: d.description,
            createdAt: d.created_at,
            lastSeenAt: d.last_seen_at,
            volume: d.volume,
          }),
        );

        return {
          content: [
            { type: "text", text: JSON.stringify(definitions, null, 2) },
          ],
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
    "check-event-fired",
    {
      description:
        "Check whether a specific event was captured in the last N minutes",
      inputSchema: {
        event: z.string(),
        minutes: z.number().default(10),
      },
    },
    async ({ event, minutes }) => {
      try {
        const after = new Date(Date.now() - minutes * 60 * 1000).toISOString();
        const params = new URLSearchParams({ event, after });

        const url = `${apiHost}/api/projects/${projectId}/events/?${params.toString()}`;
        const response = await fetch(url, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });

        if (!response.ok) {
          throw new Error(`PostHog API error: ${response.status}`);
        }

        const data = await response.json();
        const count = data.count || (data.results || []).length;

        const message =
          count > 0
            ? `Yes, ${event} fired ${count} time${count === 1 ? "" : "s"} in the last ${minutes} minutes.`
            : `No, ${event} did not fire in the last ${minutes} minutes.`;

        return {
          content: [{ type: "text", text: message }],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : "Check failed"}`,
            },
          ],
          isError: true,
        };
      }
    },
  );

  return server;
}
