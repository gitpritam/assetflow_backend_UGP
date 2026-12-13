import { Router } from "express";
import { login, logout } from "./auth.controller.js";

const AuthRouter = Router();

AuthRouter.post("/login", login);
AuthRouter.post("/logout", logout);

export default AuthRouter;
