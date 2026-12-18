import type { Request, Response, NextFunction } from "express";

import {
  createBlog as createBlogService,
  getAllBlogs as getAllBlogsService,
  getBlogBySlug as getBlogBySlugService,
  updateBlog as updateBlogService,
  deleteBlog as deleteBlogService,
} from "./blog.service.js";

import { createBlogSchema, updateBlogSchema } from "./blog.validation.js";

// Create Blog (Admin Only)
export const createBlog = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validation = createBlogSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const blog = await createBlogService(validation.data);

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Published Blogs (Public)
export const getAllBlogs = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const blogs = await getAllBlogsService();

    res.status(200).json({
      success: true,
      message: "Blogs retrieved successfully",
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Published Blog by Slug (Public)
export const getBlogBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const slug = req.params.slug;

    if (typeof slug !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid blog slug",
      });
      return;
    }

    const blog = await getBlogBySlugService(slug);

    if (!blog) {
      res.status(404).json({
        success: false,
        message: "Blog not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Blog retrieved successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// Update Blog (Admin Only)
export const updateBlog = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
      return;
    }

    const validation = updateBlogSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const blog = await updateBlogService(id, validation.data);

    if (!blog) {
      res.status(404).json({
        success: false,
        message: "Blog not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Blog (Admin Only)
export const deleteBlog = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
      return;
    }

    const blog = await deleteBlogService(id);

    if (!blog) {
      res.status(404).json({
        success: false,
        message: "Blog not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};
