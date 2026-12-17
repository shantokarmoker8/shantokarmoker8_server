import type { Request, Response, NextFunction } from "express";
import { fromNodeHeaders } from "better-auth/node";

import { auth } from "../auth.js";

// Check whether the user is logged in
export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
      return;
    }

    res.locals.user = session.user;

    next();
  } catch (error) {
    next(error);
  }
};

// Check whether the logged-in user is an admin
export const requireAdmin = (
  _req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!res.locals.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  if (res.locals.user.role !== "admin") {
    res.status(403).json({
      success: false,
      message: "Access denied. Admin permission required.",
    });
    return;
  }

  next();
};
