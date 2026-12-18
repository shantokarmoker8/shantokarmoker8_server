import { Router } from "express";

import {
  getAllEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} from "./education.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Public Route
router.get("/", getAllEducation);

// Admin Only Routes
router.post("/", requireAuth, requireAdmin, createEducation);

router.patch("/:id", requireAuth, requireAdmin, updateEducation);

router.delete("/:id", requireAuth, requireAdmin, deleteEducation);

export default router;
