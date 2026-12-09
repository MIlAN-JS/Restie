import jwt, { SignOptions } from "jsonwebtoken";
import { CookieOptions } from "express";
import env from "../config/env.config.js";

export const AUTH_COOKIE_NAME = "token";

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export interface TokenPayload {
  userId: string;
}

export const signToken = (payload: TokenPayload): string =>
  jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
  });

export const verifyToken = (token: string): TokenPayload => jwt.verify(token, env.JWT_SECRET) as TokenPayload;

 



export const authCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: SEVEN_DAYS_MS,
  path: "/",
};
