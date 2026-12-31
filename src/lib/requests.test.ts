import { beforeEach, describe, expect, it, vi } from "vitest";
import { getDb } from "./db";
import { createRequest, getRequest, updateRequestStatus } from "./requests";

beforeEach(() => {
  delete (globalThis as { db?: unknown }).db;
  vi.stubEnv("DATABASE_URL", "memory://");
});

describe("updateRequestStatus", () => {
  it("saves a valid status and rejects an invalid one before writing", async () => {
    const { id } = await createRequest({
      title: "Laptop",
      details: "Needs a new battery",
      team: "operations",
      priority: "low",
    });

    await updateRequestStatus(id, "done");
    await expect(updateRequestStatus(id, "forged")).rejects.toThrow();

    expect((await getRequest(id))?.status).toBe("done");
  });
});

describe("getDb", () => {
  it("rejects an unsupported DATABASE_URL without revealing it", async () => {
    vi.stubEnv("DATABASE_URL", "mysql://user:secret@host/db");

    const error = await getDb().catch((e: Error) => e);

    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toContain("DATABASE_URL must be");
    expect((error as Error).message).not.toContain("secret");
  });

  it("connects to a postgresql:// URL instead of the local store", async () => {
    vi.stubEnv("DATABASE_URL", "postgresql://127.0.0.1:1/db");

    await expect(getDb()).rejects.toThrow("ECONNREFUSED");
  });
});
