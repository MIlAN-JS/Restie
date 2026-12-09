import { Router } from "express";
import passport from "../config/passport.config.js";
import { googleCallbackController, authFailure } from "../controllers/auth.controller.js";

const authRouter = Router();



authRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"], session: false })
);


authRouter.get('/google/callback',passport.authenticate("google",{
    session: false,
    failureRedirect: '/'
}), googleCallbackController)


authRouter.get("/failure", authFailure);

export default authRouter;
