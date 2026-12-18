import { Router } from "express";

import { getDashboardStatsController } from "./dashboard.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Admin Only Route
router.get("/stats", requireAuth, requireAdmin, getDashboardStatsController);

export default router;
