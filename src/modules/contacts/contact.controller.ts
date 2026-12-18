import type { Request, Response, NextFunction } from "express";

import {
  createContact as createContactService,
  getAllContacts as getAllContactsService,
  getContactById as getContactByIdService,
  updateContactStatus as updateContactStatusService,
  deleteContact as deleteContactService,
} from "./contact.service.js";

import {
  createContactSchema,
  updateContactStatusSchema,
} from "./contact.validation.js";

// Create Contact Message (Public)
export const createContact = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validation = createContactSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const contact = await createContactService(validation.data);

    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully.",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Contacts (Admin Only)
export const getAllContacts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const contacts = await getAllContactsService();

    res.status(200).json({
      success: true,
      message: "Contact messages retrieved successfully",
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Contact (Admin Only)
export const getContactById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
      return;
    }

    const contact = await getContactByIdService(id);

    if (!contact) {
      res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Contact message retrieved successfully",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// Update Contact Status (Admin Only)
export const updateContactStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
      return;
    }

    const validation = updateContactStatusSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const contact = await updateContactStatusService(id, validation.data);

    if (!contact) {
      res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Contact status updated successfully",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Contact (Admin Only)
export const deleteContact = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
      return;
    }

    const contact = await deleteContactService(id);

    if (!contact) {
      res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Contact message deleted successfully",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};
