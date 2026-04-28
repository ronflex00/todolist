import api from "./api";
import type { Task, TaskPayload } from "../types/task";

type TaskFilters = {
  status?: string;
  priority?: string;
  search?: string;
  sortByDueDate?: "asc" | "desc";
};

export async function listTasksRequest(filters: TaskFilters = {}) {
  const { data } = await api.get<{ tasks: Task[] }>("/tasks", { params: filters });
  return data.tasks;
}

export async function createTaskRequest(payload: TaskPayload) {
  const { data } = await api.post<{ task: Task }>("/tasks", payload);
  return data.task;
}

export async function updateTaskRequest(taskId: string, payload: Partial<TaskPayload>) {
  const { data } = await api.put<{ task: Task }>(`/tasks/${taskId}`, payload);
  return data.task;
}

export async function deleteTaskRequest(taskId: string) {
  await api.delete(`/tasks/${taskId}`);
}

export async function updateTaskStatusRequest(taskId: string, status: Task["status"]) {
  const { data } = await api.patch<{ task: Task }>(`/tasks/${taskId}/status`, { status });
  return data.task;
}
