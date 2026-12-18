import type { Request, Response, NextFunction } from "express";

import {
  getAllExperiences as getAllExperiencesService,
  createExperience as createExperienceService,
  updateExperience as updateExperienceService,
  deleteExperience as deleteExperienceService,
} from "./experience.service.js";

import {
  createExperienceSchema,
  updateExperienceSchema,
} from "./experience.validation.js";

// Get All Experiences (Public)
export const getAllExperiences = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const experiences = await getAllExperiencesService();

    res.status(200).json({
      success: true,
      message: "Experiences retrieved successfully",
      data: experiences,
    });
  } catch (error) {
    next(error);
  }
};

// Create Experience (Admin Only)
export const createExperience = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validation = createExperienceSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const experience = await createExperienceService(validation.data);

    res.status(201).json({
      success: true,
      message: "Experience created successfully",
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};

// Update Experience (Admin Only)
export const updateExperience = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid experience ID",
      });
      return;
    }

    const validation = updateExperienceSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const experience = await updateExperienceService(id, validation.data);

    if (!experience) {
      res.status(404).json({
        success: false,
        message: "Experience not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Experience updated successfully",
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Experience (Admin Only)
export const deleteExperience = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid experience ID",
      });
      return;
    }

    const experience = await deleteExperienceService(id);

    if (!experience) {
      res.status(404).json({
        success: false,
        message: "Experience not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Experience deleted successfully",
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};
