import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./auth.js";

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

// Not Found Handler (must be after all routes)
app.use(notFoundHandler);

// Global Error Handler (must be last)
app.use(globalErrorHandler);

export default app;
