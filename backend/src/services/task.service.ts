import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/app-error.js";

type TaskFilters = {
  status?: string;
  priority?: string;
  search?: string;
  sortByDueDate?: "asc" | "desc";
};

type TaskInput = {
  title: string;
  description?: string | null;
  status?: string;
  priority?: string;
  dueDate?: string | null;
  category?: string | null;
};

type TaskUpdateInput = Partial<TaskInput>;

function toCompleted(status: string): boolean {
  return status === "DONE";
}

export async function listTasks(userId: string, filters: TaskFilters) {
  return prisma.task.findMany({
    where: {
      userId,
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.priority ? { priority: filters.priority } : {}),
      ...(filters.search
        ? {
            title: {
              contains: filters.search,
              mode: "insensitive",
            },
          }
        : {}),
    },
    orderBy: filters.sortByDueDate ? { dueDate: filters.sortByDueDate } : { createdAt: "desc" },
  });
}

export async function getTaskById(userId: string, taskId: string) {
  const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
  if (!task) {
    throw new AppError("Task not found", 404);
  }
  return task;
}

export async function createTask(userId: string, data: TaskInput) {
  const status = data.status ?? "TODO";

  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      status,
      priority: data.priority ?? "MEDIUM",
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      category: data.category,
      completed: toCompleted(status),
      userId,
    },
  });
}

export async function updateTask(userId: string, taskId: string, data: TaskUpdateInput) {
  await getTaskById(userId, taskId);

  const status = data.status;

  return prisma.task.update({
    where: { id: taskId },
    data: {
      title: data.title,
      description: data.description,
      status,
      priority: data.priority,
      dueDate: data.dueDate ? new Date(data.dueDate) : data.dueDate,
      category: data.category,
      completed: status ? toCompleted(status) : undefined,
    },
  });
}

export async function deleteTask(userId: string, taskId: string) {
  await getTaskById(userId, taskId);
  await prisma.task.delete({ where: { id: taskId } });
}

export async function updateTaskStatus(userId: string, taskId: string, status: string) {
  await getTaskById(userId, taskId);
  return prisma.task.update({
    where: { id: taskId },
    data: {
      status,
      completed: toCompleted(status),
    },
  });
}
