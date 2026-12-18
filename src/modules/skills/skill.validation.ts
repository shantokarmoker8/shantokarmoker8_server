import { z } from "zod";

// Create Skill Validation
export const createSkillSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Skill name must be at least 2 characters")
      .max(100, "Skill name cannot exceed 100 characters"),

    category: z
      .string()
      .trim()
      .min(2, "Category must be at least 2 characters")
      .max(50, "Category cannot exceed 50 characters"),

    proficiency: z
      .enum(["beginner", "intermediate", "advanced"])
      .default("intermediate"),

    is_featured: z.boolean().default(false),

    sort_order: z
      .number()
      .int("Sort order must be an integer")
      .min(0, "Sort order cannot be negative")
      .default(0),
  })
  .strict();

// Update Skill Validation
export const updateSkillSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),

    category: z.string().trim().min(2).max(50).optional(),

    proficiency: z.enum(["beginner", "intermediate", "advanced"]).optional(),

    is_featured: z.boolean().optional(),

    sort_order: z.number().int().min(0).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

// TypeScript Types
export type CreateSkillInput = z.infer<typeof createSkillSchema>;

export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
