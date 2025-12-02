import { Request, Response, NextFunction } from "express";

/**
 * POC Authentication:
 * No real login.
 * One fixed user (owner) defined in .env
 */
export function singleUserAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const ownerId = "123";
  // Attach to request
  req.user = { id: ownerId };

  next();
}

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
    }
  }
}
