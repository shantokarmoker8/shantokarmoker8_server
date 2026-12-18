import { z } from "zod";

// Create Contact Validation (Public)
export const createContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),

  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(255, "Email cannot exceed 255 characters"),

  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(200, "Subject cannot exceed 200 characters"),

  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message cannot exceed 5000 characters"),
});

// Update Contact Status Validation (Admin)
export const updateContactStatusSchema = z
  .object({
    status: z.enum(["new", "read", "replied"]),
  })
  .strict();

// TypeScript Types
export type CreateContactInput = z.infer<typeof createContactSchema>;

export type UpdateContactStatusInput = z.infer<
  typeof updateContactStatusSchema
>;
