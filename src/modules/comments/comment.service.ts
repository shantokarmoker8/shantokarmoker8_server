import { pool } from "../../config/db.js";

import type {
  CreateCommentInput,
  UpdateCommentInput,
  ModerateCommentInput,
} from "./comment.validation.js";

// Get Approved Comments by Blog ID (Public)
export const getCommentsByBlogId = async (blogId: string) => {
  const result = await pool.query(
    `SELECT
       c.id,
       c.blog_id,
       c.user_id,
       c.content,
       c.created_at,
       c.updated_at,
       u.name AS author_name
     FROM comments c
     JOIN "user" u ON c.user_id = u.id
     JOIN blogs b ON c.blog_id = b.id
     WHERE c.blog_id = $1
       AND c.status = 'approved'
       AND b.status = 'published'
     ORDER BY c.created_at DESC`,
    [blogId],
  );

  return result.rows;
};

// Create Comment (Authenticated User)
export const createComment = async (
  data: CreateCommentInput,
  userId: string,
) => {
  const result = await pool.query(
    `INSERT INTO comments (
       blog_id,
       user_id,
       content
     )
     SELECT id, $2, $3
     FROM blogs
     WHERE id = $1
       AND status = 'published'
     RETURNING *`,
    [data.blog_id, userId, data.content],
  );

  return result.rows[0] ?? null;
};

// Update Own Comment
export const updateOwnComment = async (
  id: string,
  data: UpdateCommentInput,
  userId: string,
) => {
  const result = await pool.query(
    `UPDATE comments
     SET content = $1,
         status = 'pending',
         updated_at = NOW()
     WHERE id = $2
       AND user_id = $3
     RETURNING *`,
    [data.content, id, userId],
  );

  return result.rows[0] ?? null;
};

// Delete Own Comment
export const deleteOwnComment = async (id: string, userId: string) => {
  const result = await pool.query(
    `DELETE FROM comments
     WHERE id = $1
       AND user_id = $2
     RETURNING id`,
    [id, userId],
  );

  return result.rows[0] ?? null;
};

// Get All Comments (Admin Only)
export const getAllComments = async () => {
  const result = await pool.query(
    `SELECT
       c.*,
       u.name AS author_name,
       u.email AS author_email,
       b.title AS blog_title
     FROM comments c
     JOIN "user" u ON c.user_id = u.id
     JOIN blogs b ON c.blog_id = b.id
     ORDER BY c.created_at DESC`,
  );

  return result.rows;
};

// Moderate Comment (Admin Only)
export const moderateComment = async (
  id: string,
  data: ModerateCommentInput,
) => {
  const result = await pool.query(
    `UPDATE comments
     SET status = $1,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [data.status, id],
  );

  return result.rows[0] ?? null;
};

// Delete Any Comment (Admin Only)
export const deleteComment = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM comments
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0] ?? null;
};
