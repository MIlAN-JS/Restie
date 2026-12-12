import { Request, Response } from "express";
import { Profile } from "passport-google-oauth20";
import User from "../models/user.model.js";
import env from "../config/env.config.js";
import { AUTH_COOKIE_NAME, authCookieOptions, signToken } from "../utils/token.util.js";

type GoogleUser = Pick<Profile, "id" | "displayName" | "name" | "emails" | "photos">;

const googleCallbackController = async (req: Request, res: Response) => {
  try {
    const googleUser = req.user as GoogleUser | undefined;

    if (!googleUser) {
      return res.redirect(`${env.CLIENT_URL}/login?error=google_auth_failed`);
    }

    const email = googleUser.emails?.[0]?.value;
    if (!email) {
      return res.redirect(`${env.CLIENT_URL}/login?error=no_email`);
    }

    let user = await User.findOne({ googleId: googleUser.id });

    if (!user) {
      user = await User.create({
        googleId: googleUser.id,
        name: googleUser.displayName,
        email,
        avatar: googleUser.photos?.[0]?.value,
      });
    }

    const token = signToken({ userId: user._id.toString() });

    res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions);
    return res.redirect(env.CLIENT_URL);
  } catch (error) {
    console.error("Google callback error:", error);
    return res.redirect(`${env.CLIENT_URL}/login?error=server_error`);
  }
};

const getMeController = async (req: Request, res: Response) => {
  try {
    console.log("========== GET ME CONTROLLER EXECUTED ==========");
    const user = await User.findById(req.userId);

    if (!user) {
      res.clearCookie(AUTH_COOKIE_NAME, { ...authCookieOptions, maxAge: undefined });
      return res.status(401).json({ message: "User not found" });
    }

    return res.status(200).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Get me error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


const logoutController = (_req: Request, res: Response) => {
  res.clearCookie(AUTH_COOKIE_NAME, { ...authCookieOptions, maxAge: undefined });
  return res.status(200).json({ message: "Logged out successfully" });
};

const authFailure = (_req: Request, res: Response) => {
  res.redirect(`${env.CLIENT_URL}/login?error=google_auth_failed`);
};

export { googleCallbackController, getMeController, logoutController, authFailure };
