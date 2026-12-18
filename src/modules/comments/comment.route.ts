import { Router } from "express";

import {
  getCommentsByBlogId,
  createComment,
  updateOwnComment,
  deleteOwnComment,
  getAllComments,
  moderateComment,
  deleteComment,
} from "./comment.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Public Routes
router.get("/blog/:blogId", getCommentsByBlogId);

// Authenticated User Routes
router.post("/", requireAuth, createComment);
router.patch("/:id", requireAuth, updateOwnComment);
router.delete("/:id", requireAuth, deleteOwnComment);

// Admin Only Routes
router.get("/admin/all", requireAuth, requireAdmin, getAllComments);
router.patch("/admin/:id/moderate", requireAuth, requireAdmin, moderateComment);
router.delete("/admin/:id", requireAuth, requireAdmin, deleteComment);

export default router;
