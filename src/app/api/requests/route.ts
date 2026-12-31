import { requestInputSchema } from "@/lib/request-model";
import { createRequest, listRequests } from "@/lib/requests";

export async function GET() {
  const requests = await listRequests();
  return Response.json(requests);
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const result = requestInputSchema.safeParse(data);

    if (!result.success) {
      return Response.json(
        { error: "Invalid request data", details: result.error },
        { status: 400 },
      );
    }

    const newRequest = await createRequest(result.data);
    return Response.json(newRequest, { status: 201 });
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
