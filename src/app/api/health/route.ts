import { config } from "@/lib/config";
import { connection } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    const db = await getDb();
    await db.query("select 1");
    return Response.json({
      status: "ok",
      commit: config.commit,
      database: "ok",
    });
  } catch {
    return Response.json(
      { status: "error", commit: config.commit, database: "unreachable" },
      { status: 503 },
    );
  }
}
