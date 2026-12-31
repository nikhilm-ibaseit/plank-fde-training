import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { posthogServer } from "../src/mcp/posthog";

const server = posthogServer();
const transport = new StdioServerTransport();
await server.connect(transport);
