import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listRequests } from "@/lib/requests";
import { Suspense } from "react";
import { requestFiltersSchema, type WorkRequest } from "@/lib/request-model";

export const instant = false;

interface RequestsPageProps {
  searchParams: Promise<{ team?: string; status?: string }>;
}

export default async function RequestsPage({
  searchParams,
}: RequestsPageProps) {
  const params = await searchParams;
  const filters = requestFiltersSchema.parse(params);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RequestsList filters={filters} />
    </Suspense>
  );
}

async function RequestsList({
  filters,
}: {
  filters: { team?: string; status?: string };
}) {
  const allRequests = await listRequests();
  const requests = allRequests.filter((request) => {
    if (filters.team && request.team !== filters.team) return false;
    if (filters.status && request.status !== filters.status) return false;
    return true;
  });

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Requests</h1>
        <Button asChild>
          <Link href="/requests/new">New request</Link>
        </Button>
      </div>

      <div className="mb-6 flex gap-4">
        <div className="flex gap-2">
          <Link
            href="/requests"
            className={`text-sm ${!filters.team ? "font-semibold" : "text-muted-foreground"}`}
          >
            All teams
          </Link>
          <Link
            href="/requests?team=operations"
            className={`text-sm ${filters.team === "operations" ? "font-semibold" : "text-muted-foreground"}`}
          >
            Operations
          </Link>
          <Link
            href="/requests?team=finance"
            className={`text-sm ${filters.team === "finance" ? "font-semibold" : "text-muted-foreground"}`}
          >
            Finance
          </Link>
          <Link
            href="/requests?team=support"
            className={`text-sm ${filters.team === "support" ? "font-semibold" : "text-muted-foreground"}`}
          >
            Support
          </Link>
          <Link
            href="/requests?team=engineering"
            className={`text-sm ${filters.team === "engineering" ? "font-semibold" : "text-muted-foreground"}`}
          >
            Engineering
          </Link>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          <p className="text-muted-foreground">No requests yet</p>
          <Button asChild className="mt-4">
            <Link href="/requests/new">Submit the first request</Link>
          </Button>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Team</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((request: WorkRequest) => (
              <TableRow key={request.id}>
                <TableCell className="font-medium">
                  <Link href={`/requests/${request.id}`}>{request.title}</Link>
                </TableCell>
                <TableCell className="capitalize">{request.team}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      request.priority === "high"
                        ? "destructive"
                        : request.priority === "medium"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {request.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      request.status === "done"
                        ? "default"
                        : request.status === "in-progress"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {request.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </main>
  );
}
