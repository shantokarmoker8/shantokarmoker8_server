import { z } from "zod";

// Common project fields
const projectFields = {
  title: z
    .string()
    .trim()
    .min(1, "Project title is required")
    .max(150, "Project title cannot exceed 150 characters"),

  slug: z
    .string()
    .trim()
    .min(1, "Project slug is required")
    .max(180, "Project slug cannot exceed 180 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain lowercase letters, numbers, and hyphens only",
    ),

  short_description: z
    .string()
    .trim()
    .min(1, "Short description is required")
    .max(300, "Short description cannot exceed 300 characters"),

  description: z.string().optional(),

  thumbnail_url: z.string().url().optional(),

  live_url: z.string().url().optional(),

  github_url: z.string().url().optional(),

  tech_stack: z.array(z.string().trim().min(1)),

  is_featured: z.boolean(),

  status: z.enum(["draft", "published"]),

  sort_order: z.number().int(),
};

// Create Project Validation
export const createProjectSchema = z.object({
  ...projectFields,

  tech_stack: projectFields.tech_stack.default([]),
  is_featured: projectFields.is_featured.default(false),
  status: projectFields.status.default("draft"),
  sort_order: projectFields.sort_order.default(0),
});

// Update Project Validation
export const updateProjectSchema = z
  .object(projectFields)
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

// TypeScript Types
export type CreateProjectInput = z.infer<typeof createProjectSchema>;

export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
