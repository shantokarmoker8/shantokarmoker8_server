import { pool } from "../../config/db.js";

import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "./project.validation.js";

// Create Project
export const createProject = async (data: CreateProjectInput) => {
  const {
    title,
    slug,
    short_description,
    description,
    thumbnail_url,
    live_url,
    github_url,
    tech_stack,
    is_featured,
    status,
    sort_order,
  } = data;

  const result = await pool.query(
    `INSERT INTO projects (
      title,
      slug,
      short_description,
      description,
      thumbnail_url,
      live_url,
      github_url,
      tech_stack,
      is_featured,
      status,
      sort_order
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING *`,
    [
      title,
      slug,
      short_description,
      description ?? null,
      thumbnail_url ?? null,
      live_url ?? null,
      github_url ?? null,
      tech_stack,
      is_featured,
      status,
      sort_order,
    ],
  );

  return result.rows[0];
};

// Get All Published Projects (Public)
export const getAllProjects = async () => {
  const result = await pool.query(
    `SELECT *
     FROM projects
     WHERE status = 'published'
     ORDER BY sort_order ASC, created_at DESC`,
  );

  return result.rows;
};

// Get Single Published Project (Public)
export const getProjectById = async (id: string) => {
  const result = await pool.query(
    `SELECT *
     FROM projects
     WHERE id = $1 AND status = 'published'`,
    [id],
  );

  return result.rows[0] ?? null;
};

// Update Project (Admin Only)
export const updateProject = async (id: string, data: UpdateProjectInput) => {
  const fields = Object.entries(data);
  const values = fields.map(([, value]) => value);

  const setClause = fields
    .map(([key], index) => `"${key}" = $${index + 1}`)
    .join(", ");

  const result = await pool.query(
    `UPDATE projects
     SET ${setClause}, updated_at = NOW()
     WHERE id = $${values.length + 1}
     RETURNING *`,
    [...values, id],
  );

  return result.rows[0] ?? null;
};

// Delete Project (Admin Only)
export const deleteProject = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM projects
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0] ?? null;
};
