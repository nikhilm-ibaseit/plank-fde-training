import { requestSchema, type Request } from "./requests";

const globalForRequests = globalThis as unknown as {
  requests?: Request[];
};

if (!globalForRequests.requests) {
  globalForRequests.requests = [];
}

export function createRequest(data: unknown): Request {
  const result = requestSchema.safeParse(data);
  if (!result.success) {
    throw new Error("Invalid request data");
  }
  const request = result.data;
  globalForRequests.requests!.unshift(request);
  return request;
}

export function listRequests(): Request[] {
  return globalForRequests.requests!;
}
