import cors from "cors";
import express from "express";
import { authRouter } from "./routes/auth.routes.js";
import { taskRouter } from "./routes/task.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { env } from "./utils/env.js";

export const app = express();

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: false,
  }),
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Root route for browser / simple checks
app.get("/", (_req, res) => {
  res.json({ status: "ok", api: "TaskFlow", message: "Welcome to TaskFlow API" });
});

app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);

app.use(errorMiddleware);