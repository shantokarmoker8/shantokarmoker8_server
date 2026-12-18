import express from "express";
import cors from "cors";
import { createRequire } from "node:module";
import swaggerUi from "swagger-ui-express";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./auth.js";
import { env } from "./config/env.js";
import swaggerDocument from "./docs/swagger.js";

import projectRouter from "./modules/projects/project.route.js";
import blogRouter from "./modules/blogs/blog.route.js";
import commentRouter from "./modules/comments/comment.route.js";
import contactRouter from "./modules/contacts/contact.route.js";
import skillRouter from "./modules/skills/skill.route.js";
import experienceRouter from "./modules/experiences/experience.route.js";
import educationRouter from "./modules/education/education.route.js";
import dashboardRouter from "./modules/dashboard/dashboard.route.js";

import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";
import { apiLimiter } from "./middlewares/rate-limit.middleware.js";
import { authLimiter } from "./middlewares/auth-rate-limit.middleware.js";

// Load Helmet using CommonJS for Vercel compatibility
const require = createRequire(import.meta.url);
const helmet = require("helmet") as typeof import("helmet").default;

const app = express();

// Security Middleware
app.use(helmet());

// CORS Configuration
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);

// General API Rate Limiter
app.use("/api", apiLimiter);

// Login Rate Limiter
app.use("/api/auth/sign-in/email", authLimiter);

// Better Auth Handler
app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use(express.json());

// Health Check
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Shanto Karmoker Portfolio API is running!",
  });
});

// Swagger API Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Project Routes
app.use("/api/v1/projects", projectRouter);

// Blog Routes
app.use("/api/v1/blogs", blogRouter);

// Comment Routes
app.use("/api/v1/comments", commentRouter);

// Contact Routes
app.use("/api/v1/contacts", contactRouter);

// Skills Routes
app.use("/api/v1/skills", skillRouter);

// Experience Routes
app.use("/api/v1/experiences", experienceRouter);

// Education Routes
app.use("/api/v1/education", educationRouter);

// Dashboard Routes
app.use("/api/v1/dashboard", dashboardRouter);

// Not Found Handler
app.use(notFoundHandler);

// Global Error Handler
app.use(globalErrorHandler);

export default app;
