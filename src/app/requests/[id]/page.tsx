import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getRequest } from "@/lib/requests";
import { setStatus } from "./actions";
import { track } from "@/lib/analytics";

export const instant = false;

interface RequestDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function RequestDetailPage({
  params,
}: RequestDetailPageProps) {
  const { id } = await params;

  if (
    !id.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
  ) {
    notFound();
  }

  const request = await getRequest(id);

  if (!request) {
    notFound();
  }

  await track("request_viewed", { requestId: request.id, team: request.team });

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{request.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-2">
            <Badge variant="outline" className="capitalize">
              {request.team}
            </Badge>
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

          <div>
            <h3 className="mb-2 text-sm font-medium text-muted-foreground">
              Details
            </h3>
            <p className="whitespace-pre-wrap">{request.details}</p>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-medium text-muted-foreground">
              Change status
            </h3>
            <form className="flex gap-2">
              {request.status !== "new" && (
                <Button
                  variant="outline"
                  size="sm"
                  formAction={setStatus.bind(null, request.id, "new")}
                >
                  New
                </Button>
              )}
              {request.status !== "in-progress" && (
                <Button
                  variant="outline"
                  size="sm"
                  formAction={setStatus.bind(null, request.id, "in-progress")}
                >
                  In Progress
                </Button>
              )}
              {request.status !== "done" && (
                <Button
                  variant="outline"
                  size="sm"
                  formAction={setStatus.bind(null, request.id, "done")}
                >
                  Done
                </Button>
              )}
            </form>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
