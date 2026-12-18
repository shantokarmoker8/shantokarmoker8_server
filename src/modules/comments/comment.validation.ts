import { z } from "zod";

// Create Comment Validation
export const createCommentSchema = z.object({
  blog_id: z.uuid("Invalid blog ID"),

  content: z
    .string()
    .trim()
    .min(1, "Comment cannot be empty")
    .max(2000, "Comment cannot exceed 2000 characters"),
});

// Update Comment Validation
export const updateCommentSchema = z
  .object({
    content: z
      .string()
      .trim()
      .min(1, "Comment cannot be empty")
      .max(2000, "Comment cannot exceed 2000 characters"),
  })
  .strict();

// Admin Moderation Validation
export const moderateCommentSchema = z
  .object({
    status: z.enum(["approved", "rejected"]),
  })
  .strict();

// TypeScript Types
export type CreateCommentInput = z.infer<typeof createCommentSchema>;

export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;

export type ModerateCommentInput = z.infer<typeof moderateCommentSchema>;
