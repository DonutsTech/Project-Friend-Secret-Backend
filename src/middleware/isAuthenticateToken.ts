import bcrypt from "bcrypt";
import type { Request, Response, NextFunction } from "express";
import type { User } from "../generated/prisma/client";
import { authService } from "../services/auth";
import { userModel } from "../models/user";
import { CustomError } from "../error";

export async function isAuthenticateToken(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      throw new CustomError('Unauthorized', 401);
    }

    const checkinToken = await authService.checkToken(token);

    const user: User | null = await userModel.findBy({
      id: checkinToken.sub
    });

    if (!user) {
      throw new CustomError('Unauthorized', 401);
    }

    // Verify the token here (e.g., using jwt.verify)
    // If valid, call next()
    // If invalid, return res.status(401).json({ message: "Unauthorized" });

    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    };

    next();
  } catch (error) {
    next(error);
  }
}
