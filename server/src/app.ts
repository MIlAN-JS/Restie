
import express, { Request, Response } from "express";
import passport from "./config/passport.config.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();


app.use(express.json());
app.use(passport.initialize());

// ---------- Routes ----------

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);

export default app;
