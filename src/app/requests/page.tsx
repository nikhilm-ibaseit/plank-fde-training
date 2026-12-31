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
import { listRequests } from "@/lib/requests-store";
import { Suspense } from "react";
import type { Request } from "@/lib/requests";

export default function RequestsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RequestsList />
    </Suspense>
  );
}

async function RequestsList() {
  const requests = listRequests();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Requests</h1>
        <Button asChild>
          <Link href="/requests/new">New request</Link>
        </Button>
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
            {requests.map((request: Request, index: number) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{request.title}</TableCell>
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
