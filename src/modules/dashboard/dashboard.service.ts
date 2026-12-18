import { pool } from "../../config/db.js";

// Get Dashboard Statistics (Admin Only)
export const getDashboardStats = async () => {
  const result = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM projects) AS total_projects,
      (SELECT COUNT(*) FROM projects WHERE status = 'published') AS published_projects,
      (SELECT COUNT(*) FROM projects WHERE status = 'draft') AS draft_projects,

      (SELECT COUNT(*) FROM blogs) AS total_blogs,
      (SELECT COUNT(*) FROM blogs WHERE status = 'published') AS published_blogs,
      (SELECT COUNT(*) FROM blogs WHERE status = 'draft') AS draft_blogs,

      (SELECT COUNT(*) FROM comments) AS total_comments,
      (SELECT COUNT(*) FROM comments WHERE status = 'pending') AS pending_comments,
      (SELECT COUNT(*) FROM comments WHERE status = 'approved') AS approved_comments,
      (SELECT COUNT(*) FROM comments WHERE status = 'rejected') AS rejected_comments,

      (SELECT COUNT(*) FROM contacts) AS total_contacts,
      (SELECT COUNT(*) FROM contacts WHERE status = 'new') AS new_contacts,
      (SELECT COUNT(*) FROM contacts WHERE status = 'read') AS read_contacts,
      (SELECT COUNT(*) FROM contacts WHERE status = 'replied') AS replied_contacts,

      (SELECT COUNT(*) FROM skills) AS total_skills,
      (SELECT COUNT(*) FROM experiences) AS total_experiences,
      (SELECT COUNT(*) FROM education) AS total_education
  `);

  const stats = result.rows[0];

  // PostgreSQL COUNT returns bigint, convert values to numbers
  return Object.fromEntries(
    Object.entries(stats).map(([key, value]) => [key, Number(value)]),
  );
};
