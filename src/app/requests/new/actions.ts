"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requestSchema } from "@/lib/requests";
import { createRequest } from "@/lib/requests-store";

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

  const result = requestSchema.safeParse(rawData);

  if (!result.success) {
    const error = result.error;
    return { errors: z.flattenError(error).fieldErrors };
  }

  createRequest(result.data);
  redirect("/requests");
}
