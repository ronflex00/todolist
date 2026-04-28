import { useState } from "react";
import type { Task } from "../types/task";
import { isTaskLate } from "../utils/task";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import { CategoryPill } from "./CategoryPill";

type Props = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: Task["status"]) => void;
};

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: Props) {
  const [isDeleting, setIsDeleting] = useState(false);
  const late = isTaskLate(task);
  const isCompleted = task.status === "DONE";

  const handleDelete = async () => {
    if (!confirm("Supprimer cette tâche ?")) return;
    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isToday = task.dueDate && new Date(task.dueDate).toDateString() === new Date().toDateString();
  const isTomorrow = task.dueDate && new Date(task.dueDate).toDateString() === tomorrow.toDateString();

  return (
    <article
      className={`group animate-fadeIn rounded-2xl border transition-all duration-200 hover:shadow-lg hover:scale-105 dark:shadow-card-dark sm:p-5 p-4 ${
        isCompleted
          ? "border-green-200 bg-gradient-to-br from-green-50 to-white dark:border-green-800 dark:from-green-900/20 dark:to-slate-800"
          : late
            ? "border-rose-200 bg-gradient-to-br from-rose-50 to-white dark:border-rose-800 dark:from-rose-900/20 dark:to-slate-800"
            : "border-slate-200 bg-white shadow-card dark:border-slate-700 dark:bg-slate-800"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <h3 className={`font-heading text-lg font-bold ${isCompleted ? "line-through text-slate-400" : "text-slate-900 dark:text-white"}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`mt-1 text-sm ${isCompleted ? "text-slate-400" : "text-slate-600 dark:text-slate-400"}`}>{task.description}</p>
          )}
        </div>
        <PriorityBadge priority={task.priority} size="sm" />
      </div>

      {/* Badges */}
      <div className="mt-4 flex flex-wrap gap-2">
        <StatusBadge status={task.status} size="sm" />
        <CategoryPill category={task.category} size="sm" />

        {task.dueDate && (
          <span
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              late
                ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                : isToday
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                  : isTomorrow
                    ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
            }`}
          >
            {late ? "⏰" : isToday ? "📅" : isTomorrow ? "📅" : "📅"}
            {late ? " En retard" : isToday ? " Aujourd'hui" : isTomorrow ? " Demain" : ` ${new Date(task.dueDate).toLocaleDateString("fr-FR")}`}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
        <select
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-400 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as Task["status"])}
        >
          <option value="TODO">📋 À faire</option>
          <option value="IN_PROGRESS">🚀 En cours</option>
          <option value="DONE">✅ Terminée</option>
        </select>

        <div className="flex gap-2 sm:ml-auto">
          <button
            onClick={() => onEdit(task)}
            className="flex-1 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 active:scale-95 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 sm:flex-none"
          >
            ✏️ Modifier
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex-1 rounded-lg bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-200 active:scale-95 disabled:opacity-50 dark:bg-rose-900/30 dark:text-rose-400 dark:hover:bg-rose-900/50 sm:flex-none"
          >
            {isDeleting ? "⏳" : "🗑️"} Supprimer
          </button>
        </div>
      </div>
    </article>
  );
}
