import { z } from "zod";

// Common Blog Fields
const blogFields = {
  title: z
    .string()
    .trim()
    .min(1, "Blog title is required")
    .max(180, "Blog title cannot exceed 180 characters"),

  slug: z
    .string()
    .trim()
    .min(1, "Blog slug is required")
    .max(200, "Blog slug cannot exceed 200 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain lowercase letters, numbers, and hyphens only",
    ),

  excerpt: z
    .string()
    .trim()
    .min(1, "Blog excerpt is required")
    .max(400, "Blog excerpt cannot exceed 400 characters"),

  content: z.string().trim().min(1, "Blog content is required"),

  cover_image_url: z.string().url().optional(),

  tags: z.array(z.string().trim().min(1)),

  is_featured: z.boolean(),

  status: z.enum(["draft", "published"]),
};

// Create Blog Validation
export const createBlogSchema = z.object({
  ...blogFields,
  tags: blogFields.tags.default([]),
  is_featured: blogFields.is_featured.default(false),
  status: blogFields.status.default("draft"),
});

// Update Blog Validation
export const updateBlogSchema = z
  .object(blogFields)
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

// TypeScript Types
export type CreateBlogInput = z.infer<typeof createBlogSchema>;
export type UpdateBlogInput = z.infer<typeof updateBlogSchema>;
