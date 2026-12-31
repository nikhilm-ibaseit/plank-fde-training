"use server";

import { revalidatePath } from "next/cache";
import { updateRequestStatus } from "@/lib/requests";
import { track } from "@/lib/analytics";

export async function setStatus(id: string, status: string) {
  const request = await updateRequestStatus(id, status);
  if (request) {
    await track("request_status_changed", {
      requestId: request.id,
      team: request.team,
      status,
    });
  }
  revalidatePath(`/requests/${id}`);
}
