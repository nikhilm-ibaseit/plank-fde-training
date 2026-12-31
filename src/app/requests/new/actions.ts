"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requestInputSchema } from "@/lib/request-model";
import { createRequest } from "@/lib/requests";
import { track } from "@/lib/analytics";

export async function createRequestAction(
  _prevState: { errors?: Record<string, string[]> } | undefined,
  formData: FormData,
) {
  const rawData = {
    title: formData.get("title"),
    details: formData.get("details"),
    team: formData.get("team"),
    priority: formData.get("priority"),
  };

  const result = requestInputSchema.safeParse(rawData);

  if (!result.success) {
    const error = result.error;
    return { errors: z.flattenError(error).fieldErrors };
  }

  const request = await createRequest(result.data);
  await track("request_submitted", {
    requestId: request.id,
    team: request.team,
  });
  redirect("/requests");
}
