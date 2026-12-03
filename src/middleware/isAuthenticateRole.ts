import type { Request, Response, NextFunction } from "express";
import { CustomError } from "../error";

export async function isAuthenticateRole(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      throw new CustomError('Unauthorized', 401);
    }

    if (req.user.role !== 'ADMIN') {
      throw new CustomError('Forbidden', 403);
    }

    next();
  } catch (error) {
    next(error);
  }
}
