import { Router } from "express";

import {
  createContact,
  getAllContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
} from "./contact.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Public Route
router.post("/", createContact);

// Admin Only Routes
router.get("/", requireAuth, requireAdmin, getAllContacts);

router.get("/:id", requireAuth, requireAdmin, getContactById);

router.patch("/:id/status", requireAuth, requireAdmin, updateContactStatus);

router.delete("/:id", requireAuth, requireAdmin, deleteContact);

export default router;
