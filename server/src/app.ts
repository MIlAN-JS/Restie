import express, { Request, Response } from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";
import passport from "./config/passport.config.js";
import env from "./config/env.config.js";
import authRoutes from "./routes/auth.routes.js";
import menuRoutes from "./routes/menu.routes.js";
import customerRoutes from "./routes/customer.routes.js";

const app = express();

// Behind a reverse proxy in production (Render, Railway, Nginx...), so req.ip is the real client IP
if (env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(morgan("dev"));
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

// ---------- Routes ----------

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({ message: "Welcome to the API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/customers", customerRoutes);

export default app;
