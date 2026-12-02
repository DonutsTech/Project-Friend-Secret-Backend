import { Router } from "express";
import {authController} from "../../controllers/auth";
import { schemaValidator } from "../../middleware/schemaValidator";

class AuthRouter {
 public static create(router: Router): void {
    router.post("/login", schemaValidator('login'), authController.login);
    router.post("/register", schemaValidator('register'), authController.register);
    router.get("/me", authController.me);
  }
}

export default AuthRouter;
