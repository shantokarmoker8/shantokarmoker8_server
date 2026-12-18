import { pool } from "../../config/db.js";

import type {
  CreateEducationInput,
  UpdateEducationInput,
} from "./education.validation.js";

// Get All Education (Public)
export const getAllEducation = async () => {
  const result = await pool.query(
    `SELECT
       id,
       institution,
       degree,
       field_of_study,
       location,
       TO_CHAR(start_date, 'YYYY-MM-DD') AS start_date,
       TO_CHAR(end_date, 'YYYY-MM-DD') AS end_date,
       is_current,
       grade,
       description,
       sort_order,
       created_at,
       updated_at
     FROM education
     ORDER BY sort_order ASC, start_date DESC`,
  );

  return result.rows;
};

// Get Education By ID
const getEducationById = async (id: string) => {
  const result = await pool.query(
    `SELECT
       id,
       institution,
       degree,
       field_of_study,
       location,
       TO_CHAR(start_date, 'YYYY-MM-DD') AS start_date,
       TO_CHAR(end_date, 'YYYY-MM-DD') AS end_date,
       is_current,
       grade,
       description,
       sort_order,
       created_at,
       updated_at
     FROM education
     WHERE id = $1`,
    [id],
  );

  return result.rows[0] ?? null;
};

// Create Education (Admin Only)
export const createEducation = async (data: CreateEducationInput) => {
  const {
    institution,
    degree,
    field_of_study,
    location,
    start_date,
    end_date,
    is_current,
    grade,
    description,
    sort_order,
  } = data;

  const result = await pool.query(
    `INSERT INTO education (
      institution,
      degree,
      field_of_study,
      location,
      start_date,
      end_date,
      is_current,
      grade,
      description,
      sort_order
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
    RETURNING id`,
    [
      institution,
      degree,
      field_of_study,
      location ?? null,
      start_date,
      end_date ?? null,
      is_current,
      grade ?? null,
      description ?? null,
      sort_order,
    ],
  );

  return getEducationById(result.rows[0].id);
};

// Update Education (Admin Only)
export const updateEducation = async (
  id: string,
  data: UpdateEducationInput,
) => {
  const fields = Object.entries(data).filter(
    ([, value]) => value !== undefined,
  );

  if (fields.length === 0) {
    return getEducationById(id);
  }

  const setClause = fields
    .map(([key], index) => `"${key}" = $${index + 1}`)
    .join(", ");

  const values: unknown[] = fields.map(([, value]) => value);

  values.push(id);

  const result = await pool.query(
    `UPDATE education
     SET ${setClause},
         updated_at = NOW()
     WHERE id = $${values.length}
     RETURNING id`,
    values,
  );

  if (!result.rows[0]) {
    return null;
  }

  return getEducationById(id);
};

// Delete Education (Admin Only)
export const deleteEducation = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM education
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0] ?? null;
};
