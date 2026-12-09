import app from "./app";
import env from "./config/env.config.js";
import connectDB from "./config/db.config.js";

const PORT: number = Number(env.PORT) || 3000;

const startServer = async (): Promise<void> => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
