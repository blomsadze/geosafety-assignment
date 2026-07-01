import { z } from "zod";

export const filterSchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/)
    .default("2026-06"),
  status: z.enum(["all", "matched", "unmatched", "ignored"]).default("all"),
  search: z.string().default(""),
});

export type Filters = z.infer<typeof filterSchema>;
