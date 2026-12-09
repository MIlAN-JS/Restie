import { Request, Response, NextFunction } from "express";
import { AUTH_COOKIE_NAME, verifyToken } from "../utils/token.util.js";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }

  }
}

const requireAuth = (req: Request, res: Response, next: NextFunction) => {

  const token = req.cookies?.[AUTH_COOKIE_NAME]; // accesing property of cookies from frontend 

  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const { userId } = verifyToken(token);
    req.userId = userId;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default requireAuth;
