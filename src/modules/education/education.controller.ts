import type { Request, Response, NextFunction } from "express";

import {
  getAllEducation as getAllEducationService,
  createEducation as createEducationService,
  updateEducation as updateEducationService,
  deleteEducation as deleteEducationService,
} from "./education.service.js";

import {
  createEducationSchema,
  updateEducationSchema,
} from "./education.validation.js";

// Get All Education (Public)
export const getAllEducation = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const education = await getAllEducationService();

    res.status(200).json({
      success: true,
      message: "Education records retrieved successfully",
      data: education,
    });
  } catch (error) {
    next(error);
  }
};

// Create Education (Admin Only)
export const createEducation = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validation = createEducationSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const education = await createEducationService(validation.data);

    res.status(201).json({
      success: true,
      message: "Education record created successfully",
      data: education,
    });
  } catch (error) {
    next(error);
  }
};

// Update Education (Admin Only)
export const updateEducation = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid education ID",
      });
      return;
    }

    const validation = updateEducationSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const education = await updateEducationService(id, validation.data);

    if (!education) {
      res.status(404).json({
        success: false,
        message: "Education record not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Education record updated successfully",
      data: education,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Education (Admin Only)
export const deleteEducation = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid education ID",
      });
      return;
    }

    const education = await deleteEducationService(id);

    if (!education) {
      res.status(404).json({
        success: false,
        message: "Education record not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Education record deleted successfully",
      data: education,
    });
  } catch (error) {
    next(error);
  }
};
