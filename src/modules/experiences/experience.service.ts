import { pool } from "../../config/db.js";

import type {
  CreateExperienceInput,
  UpdateExperienceInput,
} from "./experience.validation.js";

// Get All Experiences (Public)
export const getAllExperiences = async () => {
  const result = await pool.query(
    `SELECT *
     FROM experiences
     ORDER BY sort_order ASC, start_date DESC`,
  );

  return result.rows;
};

// Create Experience (Admin Only)
export const createExperience = async (data: CreateExperienceInput) => {
  const {
    company,
    designation,
    employment_type,
    location,
    start_date,
    end_date,
    is_current,
    description,
    sort_order,
  } = data;

  const result = await pool.query(
    `INSERT INTO experiences (
      company,
      designation,
      employment_type,
      location,
      start_date,
      end_date,
      is_current,
      description,
      sort_order
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *`,
    [
      company,
      designation,
      employment_type,
      location ?? null,
      start_date,
      end_date ?? null,
      is_current,
      description,
      sort_order,
    ],
  );

  return result.rows[0];
};

// Update Experience (Admin Only)
export const updateExperience = async (
  id: string,
  data: UpdateExperienceInput,
) => {
  const fields = Object.entries(data).filter(
    ([, value]) => value !== undefined,
  );

  const setClause = fields
    .map(([key], index) => `"${key}" = $${index + 1}`)
    .join(", ");

  const values: unknown[] = fields.map(([, value]) => value);

  values.push(id);

  const result = await pool.query(
    `UPDATE experiences
     SET ${setClause},
         updated_at = NOW()
     WHERE id = $${values.length}
     RETURNING *`,
    values,
  );

  return result.rows[0] ?? null;
};

// Delete Experience (Admin Only)
export const deleteExperience = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM experiences
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0] ?? null;
};
