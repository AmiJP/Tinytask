import { z } from "zod";

export const idParamSchema = z.object({
    id: z.string().uuid("Invalid id")
})

export const registerSchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 char").max(60),
    email: z.string().email("Invalid email"),
    password: z
    .string()
    .min(4, "Password must be at least 4 chars")
    .max(72, "Password too long")
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export const statusEnum = z.enum(["TODO", "DONE"]);

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  notes: z.string().trim().max(2000).optional(),
  status: statusEnum.optional().default("TODO"),
})

export const updateTaskSchema = createTaskSchema
  .partial()
  .superRefine((data, ctx) => {
    if (data.title !== undefined && data.title.trim().length === 0) {
      ctx.addIssue({ code: "custom", path: ["title"], message: "Title cannot be empty" });
    }
  });

export const generateShareSchema = z.object({
  userId: z.string().uuid("Invalid user id")
})
