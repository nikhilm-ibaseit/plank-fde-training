import { z } from "zod";

export const workRequestSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(200),
  details: z.string().min(1).max(2000),
  team: z.enum(["operations", "finance", "support", "engineering"]),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["new", "in-progress", "done"]),
  createdAt: z.string(),
});

export type WorkRequest = z.infer<typeof workRequestSchema>;

export const requestInputSchema = z.object({
  title: z.string().min(1).max(200),
  details: z.string().min(1).max(2000),
  team: z.enum(["operations", "finance", "support", "engineering"]),
  priority: z.enum(["low", "medium", "high"]),
});

export type RequestInput = z.infer<typeof requestInputSchema>;

export const requestFiltersSchema = z.object({
  team: z
    .enum(["operations", "finance", "support", "engineering"])
    .optional()
    .catch(undefined),
  status: z.enum(["new", "in-progress", "done"]).optional().catch(undefined),
});

export type RequestFilters = z.infer<typeof requestFiltersSchema>;

export const teams = [
  "operations",
  "finance",
  "support",
  "engineering",
] as const;
export const priorities = ["low", "medium", "high"] as const;
export const statuses = ["new", "in-progress", "done"] as const;

export const teamLabels: Record<string, string> = {
  operations: "Operations",
  finance: "Finance",
  support: "Support",
  engineering: "Engineering",
};

export const priorityLabels: Record<string, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const statusLabels: Record<string, string> = {
  new: "New",
  "in-progress": "In Progress",
  done: "Done",
};
