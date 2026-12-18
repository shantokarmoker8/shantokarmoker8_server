import type { Request, Response, NextFunction } from "express";

// Global Error Handler
export const globalErrorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  console.error(error);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
