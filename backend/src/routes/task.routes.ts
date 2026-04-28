import { Router } from "express";
import { z } from "zod";
import {
  getTask,
  getTasks,
  patchTaskStatus,
  postTask,
  putTask,
  removeTask,
} from "../controllers/task.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/validate.middleware.js";

const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  status: z.string().optional(),
  priority: z.string().optional(),
  dueDate: z.string().datetime({ offset: true }).optional().nullable(),
  category: z.string().optional().nullable(),
});

const statusSchema = z.object({
  status: z.string(),
});

export const taskRouter = Router();

taskRouter.use(authMiddleware);
taskRouter.get("/", getTasks);
taskRouter.post("/", validateBody(taskSchema), postTask);
taskRouter.get("/:id", getTask);
taskRouter.put("/:id", validateBody(taskSchema.partial().extend({ title: z.string().min(1).optional() })), putTask);
taskRouter.delete("/:id", removeTask);
taskRouter.patch("/:id/status", validateBody(statusSchema), patchTaskStatus);

