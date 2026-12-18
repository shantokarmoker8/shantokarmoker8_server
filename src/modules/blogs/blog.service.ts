import { pool } from "../../config/db.js";

import type { CreateBlogInput, UpdateBlogInput } from "./blog.validation.js";

// Create Blog (Admin Only)
export const createBlog = async (data: CreateBlogInput) => {
  const {
    title,
    slug,
    excerpt,
    content,
    cover_image_url,
    tags,
    is_featured,
    status,
  } = data;

  const publishedAt = status === "published" ? new Date() : null;

  const result = await pool.query(
    `INSERT INTO blogs (
      title,
      slug,
      excerpt,
      content,
      cover_image_url,
      tags,
      is_featured,
      status,
      published_at
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *`,
    [
      title,
      slug,
      excerpt,
      content,
      cover_image_url ?? null,
      tags,
      is_featured,
      status,
      publishedAt,
    ],
  );

  return result.rows[0];
};

// Get All Published Blogs (Public)
export const getAllBlogs = async () => {
  const result = await pool.query(
    `SELECT *
     FROM blogs
     WHERE status = 'published'
     ORDER BY published_at DESC NULLS LAST, created_at DESC`,
  );

  return result.rows;
};

// Get Single Published Blog by Slug (Public)
export const getBlogBySlug = async (slug: string) => {
  const result = await pool.query(
    `SELECT *
     FROM blogs
     WHERE slug = $1 AND status = 'published'`,
    [slug],
  );

  return result.rows[0] ?? null;
};

// Update Blog (Admin Only)
export const updateBlog = async (id: string, data: UpdateBlogInput) => {
  const fields = Object.entries(data);

  const values: unknown[] = fields.map(([, value]) => value);

  const setClause = fields
    .map(([key], index) => `"${key}" = $${index + 1}`)
    .join(", ");

  const statusIndex = fields.findIndex(([key]) => key === "status");

  let finalSetClause = setClause;

  // Update published_at when status changes
  if (statusIndex !== -1) {
    values.push(data.status === "published" ? new Date() : null);

    finalSetClause += `, published_at = $${values.length}`;
  }

  const result = await pool.query(
    `UPDATE blogs
     SET ${finalSetClause}, updated_at = NOW()
     WHERE id = $${values.length + 1}
     RETURNING *`,
    [...values, id],
  );

  return result.rows[0] ?? null;
};

// Delete Blog (Admin Only)
export const deleteBlog = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM blogs
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0] ?? null;
};
