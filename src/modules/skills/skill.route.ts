import { Router } from "express";

import {
  getAllSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from "./skill.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Public Route
router.get("/", getAllSkills);

// Admin Only Routes
router.post("/", requireAuth, requireAdmin, createSkill);

router.patch("/:id", requireAuth, requireAdmin, updateSkill);

router.delete("/:id", requireAuth, requireAdmin, deleteSkill);

export default router;
