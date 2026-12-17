import "dotenv/config";
import app from "./app.js";
import { env } from "./config/env.js";
import { pool } from "./config/db.js";

const startServer = async (): Promise<void> => {
  try {
    await pool.query("SELECT 1");

    console.log("Neon PostgreSQL connected successfully!");

    app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

void startServer();
