import { z } from "zod";

export const requestSchema = z.object({
  title: z.string().min(1).max(200),
  details: z.string().min(1).max(2000),
  team: z.enum(["operations", "finance", "support", "engineering"]),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["new", "in-progress", "done"]).default("new"),
});

export type Request = z.infer<typeof requestSchema>;
