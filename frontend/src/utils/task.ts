import type { Task, TaskStatus } from "../types/task";

export function formatStatus(status: TaskStatus) {
  if (status === "IN_PROGRESS") return "En cours";
  if (status === "DONE") return "Terminée";
  return "À faire";
}

export function isTaskLate(task: Task) {
  if (!task.dueDate || task.status === "DONE") return false;
  return new Date(task.dueDate).getTime() < Date.now();
}
