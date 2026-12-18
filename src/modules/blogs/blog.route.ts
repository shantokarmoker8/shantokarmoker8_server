import { Router } from "express";

import {
  createBlog,
  getAllBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} from "./blog.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Public Routes
router.get("/", getAllBlogs);
router.get("/:slug", getBlogBySlug);

// Admin Only Routes
router.post("/", requireAuth, requireAdmin, createBlog);
router.patch("/:id", requireAuth, requireAdmin, updateBlog);
router.delete("/:id", requireAuth, requireAdmin, deleteBlog);

export default router;
