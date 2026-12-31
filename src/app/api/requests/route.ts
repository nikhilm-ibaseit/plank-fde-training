import { requestSchema } from "@/lib/requests";
import { createRequest, listRequests } from "@/lib/requests-store";

export async function GET() {
  const requests = listRequests();
  return Response.json(requests);
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const result = requestSchema.safeParse(data);

    if (!result.success) {
      return Response.json(
        { error: "Invalid request data", details: result.error },
        { status: 400 },
      );
    }

    const newRequest = createRequest(result.data);
    return Response.json(newRequest, { status: 201 });
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
