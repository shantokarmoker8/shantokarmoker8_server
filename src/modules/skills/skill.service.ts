import { pool } from "../../config/db.js";

import type { CreateSkillInput, UpdateSkillInput } from "./skill.validation.js";

// Get All Skills (Public)
export const getAllSkills = async () => {
  const result = await pool.query(
    `SELECT *
     FROM skills
     ORDER BY sort_order ASC, created_at DESC`,
  );

  return result.rows;
};

// Create Skill (Admin Only)
export const createSkill = async (data: CreateSkillInput) => {
  const { name, category, proficiency, is_featured, sort_order } = data;

  const result = await pool.query(
    `INSERT INTO skills (
      name,
      category,
      proficiency,
      is_featured,
      sort_order
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *`,
    [name, category, proficiency, is_featured, sort_order],
  );

  return result.rows[0];
};

// Update Skill (Admin Only)
export const updateSkill = async (id: string, data: UpdateSkillInput) => {
  const fields = Object.entries(data).filter(
    ([, value]) => value !== undefined,
  );

  const setClause = fields
    .map(([key], index) => `"${key}" = $${index + 1}`)
    .join(", ");

  const values: unknown[] = fields.map(([, value]) => value);

  values.push(id);

  const result = await pool.query(
    `UPDATE skills
     SET ${setClause},
         updated_at = NOW()
     WHERE id = $${values.length}
     RETURNING *`,
    values,
  );

  return result.rows[0] ?? null;
};

// Delete Skill (Admin Only)
export const deleteSkill = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM skills
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0] ?? null;
};
