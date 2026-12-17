import { Router } from "express";

import {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "./project.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Public Routes
router.get("/", getAllProjects);
router.get("/:id", getProjectById);

// Admin Only Routes
router.post("/", requireAuth, requireAdmin, createProject);
router.patch("/:id", requireAuth, requireAdmin, updateProject);
router.delete("/:id", requireAuth, requireAdmin, deleteProject);

export default router;
