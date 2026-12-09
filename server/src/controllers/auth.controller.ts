import { Request, Response } from "express";
import { Profile } from "passport-google-oauth20";
import User from "../models/user.model.js";

type GoogleUser = Pick<Profile, "id" | "displayName" | "name" | "emails" | "photos">; 

  const googleCallbackController = async (req: Request, res: Response) => {
  try {
    const googleUser = req.user as GoogleUser | undefined;

    if (!googleUser) {
      return res.status(401).json({ message: "Google authentication failed" });
    }

    const email = googleUser.emails?.[0]?.value;
    if (!email) {
      return res.status(400).json({ message: "No email found in Google profile" });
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

    return res.status(200).json({
      message: "Google login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Google callback error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

 const authFailure = (_req: Request, res: Response) => {
  res.status(401).json({ message: "Google login failed" });
};


export { googleCallbackController, authFailure };