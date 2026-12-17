import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./auth.js";
import projectRouter from "./modules/projects/project.route.js";

const app = express();

app.use(cors());

// Better Auth handler must be before express.json()
app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use(express.json());

// Health Check
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Shanto Karmoker Portfolio API is running!",
  });
});

// Project Routes
app.use("/api/v1/projects", projectRouter);

export default app;
