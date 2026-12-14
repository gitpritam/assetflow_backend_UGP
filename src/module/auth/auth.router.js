import { Router } from "express";
import { login, logout } from "./auth.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const AuthRouter = Router();

AuthRouter.post("/login", login);
AuthRouter.post("/logout", authenticate, logout);

export default AuthRouter;
