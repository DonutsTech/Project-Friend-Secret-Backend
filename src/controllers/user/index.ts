import type { Request, Response, NextFunction } from 'express';
import { userService } from '../../services/user';

class UserController {
  async update(request: Request, response: Response,  next: NextFunction): Promise<void> {
    try {
      const { id } = request.params;

      if (!id || Array.isArray(id)) {
        throw new Error('User ID is required');
      }

      const updateData = request.body;
      const updatedUser = await userService.editUser(id, updateData);
      response.status(200).json({ message: 'User updated successfully' });
    } catch (error) {
      next(error);
    }
  }

  async getAll(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const users = await userService.ListUser();
      response.status(200).json(users);
    } catch (error) {
      next(error);
    }
  }

  async delete(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = request.params;

      if (!id || Array.isArray(id)) {
        throw new Error('User ID is required');
      }

      await userService.deleteUser(id);
      response.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
