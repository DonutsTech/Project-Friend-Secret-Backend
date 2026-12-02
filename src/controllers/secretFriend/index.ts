import type { Request, Response, NextFunction } from "express";
import { secretFriendService } from "../../services/secretFriend";

class SecretFriendController {
  async sortSecretFriends(_request: Request, response: Response, next: NextFunction):  Promise<void> {
    try {
      const sortedFriends = await secretFriendService.sortSecretFriends();
      response.status(200).json(sortedFriends);
    } catch (error) {
      next(error);
    }
  }
}

export const secretFriendController = new SecretFriendController();
