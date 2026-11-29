import { z } from "zod";

export const todoBodySchema = z
  .object({
    id: z.number().min(1, "id is required"),
    task: z.string().trim().min(1, "task is required"),
    status: z.string().trim().min(1, "status is required"),
  })
  .strict();

export type TodoBody = z.infer<typeof todoBodySchema>;
