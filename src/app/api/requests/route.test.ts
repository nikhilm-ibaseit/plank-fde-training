import { describe, it, expect, beforeEach } from "vitest";
import { GET, POST } from "./route";
import type { Request } from "@/lib/requests";

describe("/api/requests", () => {
  beforeEach(() => {
    const globalForRequests = globalThis as unknown as {
      requests?: Request[];
    };
    globalForRequests.requests = [];
  });

  describe("GET", () => {
    it("returns empty array initially", async () => {
      const response = await GET();
      const data = await response.json();
      expect(data).toEqual([]);
    });

    it("returns requests", async () => {
      const testData = {
        title: "Test",
        details: "Details",
        team: "operations",
        priority: "high",
      };
      await POST(
        new Request("http://localhost/api/requests", {
          method: "POST",
          body: JSON.stringify(testData),
        }),
      );
      const response = await GET();
      const data = await response.json();
      expect(data).toHaveLength(1);
      expect(data[0].title).toBe("Test");
    });
  });

  describe("POST", () => {
    it("creates a request with valid data", async () => {
      const testData = {
        title: "Test request",
        details: "Test details",
        team: "operations",
        priority: "high",
      };
      const response = await POST(
        new Request("http://localhost/api/requests", {
          method: "POST",
          body: JSON.stringify(testData),
        }),
      );
      expect(response.status).toBe(201);
      const data = await response.json();
      expect(data.title).toBe("Test request");
      expect(data.status).toBe("new");
    });

    it("returns 400 for invalid data", async () => {
      const testData = {
        title: "",
        details: "Test",
        team: "operations",
        priority: "high",
      };
      const response = await POST(
        new Request("http://localhost/api/requests", {
          method: "POST",
          body: JSON.stringify(testData),
        }),
      );
      expect(response.status).toBe(400);
    });

    it("returns 400 for invalid JSON", async () => {
      const response = await POST(
        new Request("http://localhost/api/requests", {
          method: "POST",
          body: "invalid json",
        }),
      );
      expect(response.status).toBe(400);
    });
  });
});
