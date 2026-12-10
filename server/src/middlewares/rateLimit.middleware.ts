import rateLimit from "express-rate-limit";

export const customerFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many submissions, please try again later" },
});
