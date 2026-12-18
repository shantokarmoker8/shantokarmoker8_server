import { Router } from "express";

import {
  getAllExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from "./experience.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Public Route
router.get("/", getAllExperiences);

// Admin Only Routes
router.post("/", requireAuth, requireAdmin, createExperience);

router.patch("/:id", requireAuth, requireAdmin, updateExperience);

router.delete("/:id", requireAuth, requireAdmin, deleteExperience);

export default router;
