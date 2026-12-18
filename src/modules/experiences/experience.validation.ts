import { z } from "zod";

// Create Experience Validation
export const createExperienceSchema = z
  .object({
    company: z
      .string()
      .trim()
      .min(2, "Company name must be at least 2 characters")
      .max(150, "Company name cannot exceed 150 characters"),

    designation: z
      .string()
      .trim()
      .min(2, "Designation must be at least 2 characters")
      .max(150, "Designation cannot exceed 150 characters"),

    employment_type: z.enum([
      "full_time",
      "part_time",
      "internship",
      "contract",
      "freelance",
    ]),

    location: z
      .string()
      .trim()
      .max(150, "Location cannot exceed 150 characters")
      .nullable()
      .optional(),

    start_date: z.iso.date(),

    end_date: z.iso.date().nullable().optional(),

    is_current: z.boolean().default(false),

    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters"),

    sort_order: z.number().int().min(0).default(0),
  })
  .strict()
  .refine((data) => !data.end_date || data.end_date >= data.start_date, {
    message: "End date cannot be before start date",
    path: ["end_date"],
  })
  .refine((data) => !data.is_current || !data.end_date, {
    message: "Current experience cannot have an end date",
    path: ["end_date"],
  });

// Update Experience Validation
export const updateExperienceSchema = z
  .object({
    company: z.string().trim().min(2).max(150).optional(),

    designation: z.string().trim().min(2).max(150).optional(),

    employment_type: z
      .enum(["full_time", "part_time", "internship", "contract", "freelance"])
      .optional(),

    location: z.string().trim().max(150).nullable().optional(),

    start_date: z.iso.date().optional(),

    end_date: z.iso.date().nullable().optional(),

    is_current: z.boolean().optional(),

    description: z.string().trim().min(10).optional(),

    sort_order: z.number().int().min(0).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

// TypeScript Types
export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;

export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
