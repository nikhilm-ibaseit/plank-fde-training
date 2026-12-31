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
  const requestWithId = { ...request, id: nextId++ };
  globalForRequests.requests!.unshift(requestWithId);
  return requestWithId;
}

let nextId = 1;

export function listRequests(): Request[] {
  return globalForRequests.requests!;
}

export function getRequest(id: number): Request | undefined {
  return globalForRequests.requests!.find((r) => r.id === id);
}

export function updateRequestStatus(
  id: number,
  status: string,
): Request | undefined {
  const request = getRequest(id);
  if (!request) return undefined;

  const result = requestSchema.safeParse({ ...request, status });
  if (!result.success) return undefined;

  request.status = result.data.status;
  return request;
}
