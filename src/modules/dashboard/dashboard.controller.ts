import type { Request, Response, NextFunction } from "express";

import { getDashboardStats } from "./dashboard.service.js";

// Get Dashboard Statistics (Admin Only)
export const getDashboardStatsController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const stats = await getDashboardStats();

    res.status(200).json({
      success: true,
      message: "Dashboard statistics retrieved successfully",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};
