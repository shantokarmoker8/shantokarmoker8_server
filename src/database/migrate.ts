import "dotenv/config";

import { readdir, readFile } from "node:fs/promises";
import { pool } from "../config/db.js";

const migrationsDirectory = new URL("./migrations/", import.meta.url);

const runMigrations = async (): Promise<void> => {
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        migration_name VARCHAR(255) UNIQUE NOT NULL,
        executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    const files = await readdir(migrationsDirectory);

    const migrationFiles = files.filter((file) => file.endsWith(".sql")).sort();

    const executedResult = await client.query(
      "SELECT migration_name FROM schema_migrations",
    );

    const executedMigrations = new Set(
      executedResult.rows.map((row) => row.migration_name),
    );

    for (const file of migrationFiles) {
      if (executedMigrations.has(file)) {
        console.log(`${file} already executed. Skipping...`);
        continue;
      }

      const sql = await readFile(new URL(file, migrationsDirectory), "utf-8");

      try {
        await client.query("BEGIN");

        await client.query(sql);

        await client.query(
          "INSERT INTO schema_migrations (migration_name) VALUES ($1)",
          [file],
        );

        await client.query("COMMIT");

        console.log(`${file} executed successfully!`);
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }

    console.log("All migrations completed!");
  } catch (error) {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
};

void runMigrations();
