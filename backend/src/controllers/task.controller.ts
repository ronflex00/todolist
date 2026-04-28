import { Request, Response } from "express";
import {
  createTask,
  deleteTask,
  getTaskById,
  listTasks,
  updateTask,
  updateTaskStatus,
} from "../services/task.service.js";
import type { Task } from "../types/task.js";

export async function getTasks(req: Request, res: Response) {
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  const priority = typeof req.query.priority === "string" ? req.query.priority : undefined;
  const search = typeof req.query.search === "string" ? req.query.search : undefined;
  const sortByDueDate = typeof req.query.sortByDueDate === "string" ? req.query.sortByDueDate : undefined;

  const tasks = await listTasks(req.userId!, {
    status,
    priority,
    search,
    sortByDueDate: sortByDueDate as "asc" | "desc" | undefined,
  });
  return res.json({ tasks });
}

export async function getTask(req: Request, res: Response) {
  const task = await getTaskById(req.userId!, String(req.params.id));
  return res.json({ task });
}

export async function postTask(req: Request, res: Response) {
  const task = await createTask(req.userId!, req.body);
  return res.status(201).json({ task });
}

export async function putTask(req: Request, res: Response) {
  const task = await updateTask(req.userId!, String(req.params.id), req.body);
  return res.json({ task });
}

export async function removeTask(req: Request, res: Response) {
  await deleteTask(req.userId!, String(req.params.id));
  return res.status(204).send();
}

export async function patchTaskStatus(req: Request, res: Response) {
  const task = await updateTaskStatus(req.userId!, String(req.params.id), req.body.status);
  return res.json({ task });
}
