import "dotenv/config";

import { readFile } from "node:fs/promises";
import { pool } from "../config/db.js";

const migrationFile = "001_create_projects.sql";

const runMigration = async (): Promise<void> => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        migration_name VARCHAR(255) UNIQUE NOT NULL,
        executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    const existingMigration = await client.query(
      "SELECT id FROM schema_migrations WHERE migration_name = $1",
      [migrationFile],
    );

    if (existingMigration.rowCount && existingMigration.rowCount > 0) {
      console.log(`${migrationFile} already executed. Skipping...`);
      await client.query("COMMIT");
      return;
    }

    const sql = await readFile(
      new URL("./migrations/001_create_projects.sql", import.meta.url),
      "utf-8",
    );

    await client.query(sql);

    await client.query(
      "INSERT INTO schema_migrations (migration_name) VALUES ($1)",
      [migrationFile],
    );

    await client.query("COMMIT");

    console.log(`${migrationFile} executed successfully!`);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
};

void runMigration();
