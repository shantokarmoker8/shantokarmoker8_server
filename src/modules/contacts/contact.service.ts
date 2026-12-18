import { pool } from "../../config/db.js";

import type {
  CreateContactInput,
  UpdateContactStatusInput,
} from "./contact.validation.js";

// Create Contact Message (Public)
export const createContact = async (data: CreateContactInput) => {
  const { name, email, subject, message } = data;

  const result = await pool.query(
    `INSERT INTO contacts (
      name,
      email,
      subject,
      message
    )
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, subject, status, created_at`,
    [name, email, subject, message],
  );

  return result.rows[0];
};

// Get All Contact Messages (Admin Only)
export const getAllContacts = async () => {
  const result = await pool.query(
    `SELECT *
     FROM contacts
     ORDER BY created_at DESC`,
  );

  return result.rows;
};

// Get Single Contact Message (Admin Only)
export const getContactById = async (id: string) => {
  const result = await pool.query(
    `SELECT *
     FROM contacts
     WHERE id = $1`,
    [id],
  );

  return result.rows[0] ?? null;
};

// Update Contact Status (Admin Only)
export const updateContactStatus = async (
  id: string,
  data: UpdateContactStatusInput,
) => {
  const result = await pool.query(
    `UPDATE contacts
     SET status = $1,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [data.status, id],
  );

  return result.rows[0] ?? null;
};

// Delete Contact Message (Admin Only)
export const deleteContact = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM contacts
     WHERE id = $1
     RETURNING id`,
    [id],
  );

  return result.rows[0] ?? null;
};
