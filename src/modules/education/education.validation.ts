import { z } from "zod";

// Create Education Validation
export const createEducationSchema = z
  .object({
    institution: z
      .string()
      .trim()
      .min(2, "Institution name must be at least 2 characters")
      .max(200),

    degree: z.string().trim().min(2).max(150),

    field_of_study: z.string().trim().min(2).max(150),

    location: z.string().trim().max(150).nullable().optional(),

    start_date: z.iso.date(),

    end_date: z.iso.date().nullable().optional(),

    is_current: z.boolean().default(false),

    grade: z.string().trim().max(50).nullable().optional(),

    description: z.string().trim().max(5000).nullable().optional(),

    sort_order: z.number().int().min(0).default(0),
  })
  .strict()
  .refine((data) => !data.end_date || data.end_date >= data.start_date, {
    message: "End date cannot be before start date",
    path: ["end_date"],
  })
  .refine((data) => !data.is_current || !data.end_date, {
    message: "Current education cannot have an end date",
    path: ["end_date"],
  });

// Update Education Validation
export const updateEducationSchema = z
  .object({
    institution: z.string().trim().min(2).max(200).optional(),

    degree: z.string().trim().min(2).max(150).optional(),

    field_of_study: z.string().trim().min(2).max(150).optional(),

    location: z.string().trim().max(150).nullable().optional(),

    start_date: z.iso.date().optional(),

    end_date: z.iso.date().nullable().optional(),

    is_current: z.boolean().optional(),

    grade: z.string().trim().max(50).nullable().optional(),

    description: z.string().trim().max(5000).nullable().optional(),

    sort_order: z.number().int().min(0).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

// TypeScript Types
export type CreateEducationInput = z.infer<typeof createEducationSchema>;

export type UpdateEducationInput = z.infer<typeof updateEducationSchema>;
