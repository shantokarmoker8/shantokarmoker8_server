import type { Request, Response, NextFunction } from "express";

import {
  getAllSkills as getAllSkillsService,
  createSkill as createSkillService,
  updateSkill as updateSkillService,
  deleteSkill as deleteSkillService,
} from "./skill.service.js";

import { createSkillSchema, updateSkillSchema } from "./skill.validation.js";

// Get All Skills (Public)
export const getAllSkills = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const skills = await getAllSkillsService();

    res.status(200).json({
      success: true,
      message: "Skills retrieved successfully",
      data: skills,
    });
  } catch (error) {
    next(error);
  }
};

// Create Skill (Admin Only)
export const createSkill = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validation = createSkillSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const skill = await createSkillService(validation.data);

    res.status(201).json({
      success: true,
      message: "Skill created successfully",
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};

// Update Skill (Admin Only)
export const updateSkill = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid skill ID",
      });
      return;
    }

    const validation = updateSkillSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const skill = await updateSkillService(id, validation.data);

    if (!skill) {
      res.status(404).json({
        success: false,
        message: "Skill not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Skill updated successfully",
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Skill (Admin Only)
export const deleteSkill = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid skill ID",
      });
      return;
    }

    const skill = await deleteSkillService(id);

    if (!skill) {
      res.status(404).json({
        success: false,
        message: "Skill not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Skill deleted successfully",
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};
