import type { Task } from "../types/task";

type Props = {
  priority: Task["priority"];
  size?: "sm" | "md";
};

const priorityConfig: Record<Task["priority"], { emoji: string; bg: string; text: string }> = {
  LOW: { emoji: "📌", bg: "bg-blue-50 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400" },
  MEDIUM: { emoji: "⚡", bg: "bg-amber-50 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400" },
  HIGH: { emoji: "🔥", bg: "bg-rose-50 dark:bg-rose-900/30", text: "text-rose-700 dark:text-rose-400" },
};

export function PriorityBadge({ priority, size = "md" }: Props) {
  const config = priorityConfig[priority];
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-semibold ${sizeClass} ${config.bg} ${config.text}`}>
      {config.emoji}
      {priority}
    </span>
  );
}
