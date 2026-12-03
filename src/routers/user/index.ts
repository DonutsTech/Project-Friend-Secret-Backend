import { Router } from "express";
import { userController } from "../../controllers/user";
import { isAuthenticateToken } from "../../middleware/isAuthenticateToken";
import { isAuthenticateRole } from "../../middleware/isAuthenticateRole";

class UserRouter {
  public static create(router: Router): void {
    router.get("/users", isAuthenticateToken, isAuthenticateRole, userController.getAll);
    router.put("/users/:id", isAuthenticateToken, isAuthenticateRole, userController.update);
    router.delete("/users/:id", isAuthenticateToken, isAuthenticateRole, userController.delete);
  }
}

export default UserRouter;
