import type { Task } from "../types/task";

type Props = {
  status: Task["status"];
  size?: "sm" | "md";
};

const statusConfig: Record<Task["status"], { emoji: string; bg: string; text: string; label: string }> = {
  TODO: { emoji: "📋", bg: "bg-slate-50 dark:bg-slate-900/30", text: "text-slate-700 dark:text-slate-400", label: "À faire" },
  IN_PROGRESS: {
    emoji: "🚀",
    bg: "bg-brand-50 dark:bg-brand-900/30",
    text: "text-brand-700 dark:text-brand-400",
    label: "En cours",
  },
  DONE: { emoji: "✅", bg: "bg-green-50 dark:bg-green-900/30", text: "text-green-700 dark:text-green-400", label: "Terminée" },
};

export function StatusBadge({ status, size = "md" }: Props) {
  const config = statusConfig[status];
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-semibold ${sizeClass} ${config.bg} ${config.text}`}>
      {config.emoji}
      {config.label}
    </span>
  );
}
