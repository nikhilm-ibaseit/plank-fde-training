import { config } from "@/lib/config";
import { connection } from "next/server";

export async function GET() {
  await connection();
  return Response.json({ status: "ok", commit: config.commit });
}
