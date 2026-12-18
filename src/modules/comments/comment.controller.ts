import type { Request, Response, NextFunction } from "express";

import {
  createComment as createCommentService,
  getCommentsByBlogId as getCommentsByBlogIdService,
  updateOwnComment as updateOwnCommentService,
  deleteOwnComment as deleteOwnCommentService,
  getAllComments as getAllCommentsService,
  moderateComment as moderateCommentService,
  deleteComment as deleteCommentService,
} from "./comment.service.js";

import {
  createCommentSchema,
  updateCommentSchema,
  moderateCommentSchema,
} from "./comment.validation.js";

// Get Approved Comments by Blog ID (Public)
export const getCommentsByBlogId = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const blogId = req.params.blogId;

    if (typeof blogId !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
      return;
    }

    const comments = await getCommentsByBlogIdService(blogId);

    res.status(200).json({
      success: true,
      message: "Comments retrieved successfully",
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

// Create Comment (Authenticated User)
export const createComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validation = createCommentSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const userId = res.locals.user.id as string;

    const comment = await createCommentService(validation.data, userId);

    if (!comment) {
      res.status(404).json({
        success: false,
        message: "Published blog not found",
      });
      return;
    }

    res.status(201).json({
      success: true,
      message: "Comment submitted successfully. Waiting for approval.",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// Update Own Comment
export const updateOwnComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid comment ID",
      });
      return;
    }

    const validation = updateCommentSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const userId = res.locals.user.id as string;

    const comment = await updateOwnCommentService(id, validation.data, userId);

    if (!comment) {
      res.status(404).json({
        success: false,
        message: "Comment not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Comment updated successfully. Waiting for approval.",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Own Comment
export const deleteOwnComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid comment ID",
      });
      return;
    }

    const userId = res.locals.user.id as string;

    const comment = await deleteOwnCommentService(id, userId);

    if (!comment) {
      res.status(404).json({
        success: false,
        message: "Comment not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Comments (Admin Only)
export const getAllComments = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const comments = await getAllCommentsService();

    res.status(200).json({
      success: true,
      message: "All comments retrieved successfully",
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

// Moderate Comment (Admin Only)
export const moderateComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid comment ID",
      });
      return;
    }

    const validation = moderateCommentSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const comment = await moderateCommentService(id, validation.data);

    if (!comment) {
      res.status(404).json({
        success: false,
        message: "Comment not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Comment moderation updated successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Any Comment (Admin Only)
export const deleteComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid comment ID",
      });
      return;
    }

    const comment = await deleteCommentService(id);

    if (!comment) {
      res.status(404).json({
        success: false,
        message: "Comment not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};
