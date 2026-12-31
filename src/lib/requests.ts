import { getDb } from "./db";
import {
  workRequestSchema,
  type WorkRequest,
  type RequestInput,
} from "./request-model";

export async function createRequest(input: RequestInput): Promise<WorkRequest> {
  const db = await getDb();
  const rows = await db.query<{
    id: string;
    title: string;
    details: string;
    team: string;
    priority: string;
    status: string;
    createdAt: Date;
  }>(
    `insert into requests (title, details, team, priority, status)
     values ($1, $2, $3, $4, 'new')
     returning id, title, details, team, priority, status, created_at as "createdAt"`,
    [input.title, input.details, input.team, input.priority],
  );
  const row = rows[0];
  return workRequestSchema.parse({
    ...row,
    createdAt: row.createdAt.toISOString(),
  });
}

export async function listRequests(): Promise<WorkRequest[]> {
  const db = await getDb();
  const rows = await db.query<{
    id: string;
    title: string;
    details: string;
    team: string;
    priority: string;
    status: string;
    createdAt: Date;
  }>(
    `select id, title, details, team, priority, status, created_at as "createdAt"
     from requests
     order by created_at desc`,
  );
  return rows.map((row) =>
    workRequestSchema.parse({
      ...row,
      createdAt: row.createdAt.toISOString(),
    }),
  );
}

export async function getRequest(id: string): Promise<WorkRequest | undefined> {
  const db = await getDb();
  const rows = await db.query<{
    id: string;
    title: string;
    details: string;
    team: string;
    priority: string;
    status: string;
    createdAt: Date;
  }>(
    `select id, title, details, team, priority, status, created_at as "createdAt"
     from requests
     where id = $1`,
    [id],
  );
  if (rows.length === 0) return undefined;
  const row = rows[0];
  return workRequestSchema.parse({
    ...row,
    createdAt: row.createdAt.toISOString(),
  });
}

export async function updateRequestStatus(
  id: string,
  status: string,
): Promise<WorkRequest | undefined> {
  const validStatus = workRequestSchema.shape.status.parse(status);
  const db = await getDb();
  const rows = await db.query<{
    id: string;
    title: string;
    details: string;
    team: string;
    priority: string;
    status: string;
    createdAt: Date;
  }>(
    `update requests
     set status = $2
     where id = $1
     returning id, title, details, team, priority, status, created_at as "createdAt"`,
    [id, validStatus],
  );
  if (rows.length === 0) return undefined;
  const row = rows[0];
  return workRequestSchema.parse({
    ...row,
    createdAt: row.createdAt.toISOString(),
  });
}
