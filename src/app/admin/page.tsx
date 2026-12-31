import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { listRequests } from "@/lib/requests";
import { Suspense } from "react";
import type { WorkRequest } from "@/lib/request-model";

export const metadata: Metadata = { title: "Admin Overview" };

export default function AdminPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminOverview />
    </Suspense>
  );
}

async function AdminOverview() {
  const requests = await listRequests();

  const statusCounts = {
    new: requests.filter((r: WorkRequest) => r.status === "new").length,
    "in-progress": requests.filter(
      (r: WorkRequest) => r.status === "in-progress",
    ).length,
    done: requests.filter((r: WorkRequest) => r.status === "done").length,
  };

  const latestRequests = requests.slice(0, 5);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Overview</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">New</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statusCounts.new}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {statusCounts["in-progress"]}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Done</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statusCounts.done}</div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Latest Requests</h2>
        {latestRequests.length === 0 ? (
          <p className="text-muted-foreground">No requests yet</p>
        ) : (
          <div className="space-y-2">
            {latestRequests.map((request: WorkRequest) => (
              <Card key={request.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium">{request.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {request.team}
                    </p>
                  </div>
                  <div className="flex gap-2">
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
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
