import { Router } from "express";
import { secretFriendController } from "../../controllers/secretFriend";
import { isAuthenticateToken } from "../../middleware/isAuthenticateToken";
import { isAuthenticateRole } from "../../middleware/isAuthenticateRole";

class SecretFriendRouter {
  public static create(router: Router): void {
    router.post("/secret-friend", isAuthenticateToken, isAuthenticateRole, secretFriendController.sortSecretFriends);
  }
}

export default SecretFriendRouter;
