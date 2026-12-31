"use server";

import { revalidatePath } from "next/cache";
import { updateRequestStatus } from "@/lib/requests-store";

export async function setStatus(id: number, status: string) {
  updateRequestStatus(id, status);
  revalidatePath(`/requests/${id}`);
}
