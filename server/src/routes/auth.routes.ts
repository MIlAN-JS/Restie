import { Router } from "express";
import passport from "../config/passport.config.js";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  googleCallbackController,
  getMeController,
  logoutController,
  authFailure,
} from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"], session: false })
);

authRouter.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/api/auth/failure",
  }),
  googleCallbackController
);

authRouter.get("/me", requireAuth, getMeController);
authRouter.post("/logout", logoutController);
authRouter.get("/failure", authFailure);

export default authRouter;
