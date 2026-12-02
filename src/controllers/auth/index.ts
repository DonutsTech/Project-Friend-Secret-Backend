import { NextFunction, Request, Response } from "express";
import { LoginUser, RegisterUser } from "../../@types/user";
import { userService } from "../../services/user";
import { authService } from "../../services/auth";

class AuthController {
  async register(resquest: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const body: RegisterUser = resquest.body;
      const user = await authService.register(body);
      response.status(201).json(user);
    } catch (error) {
      next(error);
    }
  }

  async login(resquest: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const body: LoginUser = resquest.body;
      console.log(body);
      const user = await authService.login(body);
      response.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }

  async me(resquest: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const token = resquest.headers.authorization?.split(' ')[1];
      if (!token) {
        response.status(401).json({ message: 'Unauthorized' });
        return;
      }
      const payload = authService.checkToken(token);
      const user = await userService.findById(payload.sub);
      response.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController();
