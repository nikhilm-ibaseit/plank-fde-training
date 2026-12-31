import { z } from "zod";

export const requestSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(1).max(200),
  details: z.string().min(1).max(2000),
  team: z.enum(["operations", "finance", "support", "engineering"]),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["new", "in-progress", "done"]).default("new"),
});

export type Request = z.infer<typeof requestSchema>;

export const requestFiltersSchema = z.object({
  team: z
    .enum(["operations", "finance", "support", "engineering"])
    .optional()
    .catch(undefined),
  status: z.enum(["new", "in-progress", "done"]).optional().catch(undefined),
});

export type RequestFilters = z.infer<typeof requestFiltersSchema>;
