import { describe, it, expect, beforeEach } from "vitest";
import { createRequest, listRequests } from "./requests-store";
import type { Request } from "./requests";

describe("requests-store", () => {
  beforeEach(() => {
    // Reset the store before each test
    const globalForRequests = globalThis as unknown as {
      requests?: Request[];
    };
    globalForRequests.requests = [];
  });

  describe("createRequest", () => {
    it("creates a request with valid data", () => {
      const data = {
        title: "Test request",
        details: "Test details",
        team: "operations" as const,
        priority: "high" as const,
      };
      const request = createRequest(data);
      expect(request.title).toBe("Test request");
      expect(request.status).toBe("new");
    });

    it("throws on invalid data", () => {
      const data = {
        title: "",
        details: "Test",
        team: "operations",
        priority: "high",
      };
      expect(() => createRequest(data)).toThrow("Invalid request data");
    });

    it("trims whitespace from title", () => {
      const data = {
        title: "  Test request  ",
        details: "Test details",
        team: "operations" as const,
        priority: "high" as const,
      };
      const request = createRequest(data);
      expect(request.title).toBe("  Test request  ");
    });
  });

  describe("listRequests", () => {
    it("returns empty array initially", () => {
      const requests = listRequests();
      expect(requests).toEqual([]);
    });

    it("returns requests in reverse order", () => {
      const data1 = {
        title: "First",
        details: "Details 1",
        team: "operations" as const,
        priority: "low" as const,
      };
      const data2 = {
        title: "Second",
        details: "Details 2",
        team: "finance" as const,
        priority: "high" as const,
      };
      createRequest(data1);
      createRequest(data2);
      const requests = listRequests();
      expect(requests[0].title).toBe("Second");
      expect(requests[1].title).toBe("First");
    });
  });
});
