type Props = {
  emoji: string;
  label: string;
  value: string | number;
  description?: string;
  color: "blue" | "green" | "brand" | "rose" | "amber";
};

const colorGradients: Record<Props["color"], string> = {
  blue: "from-blue-500 to-blue-600",
  green: "from-green-500 to-green-600",
  brand: "from-brand-500 to-brand-600",
  rose: "from-rose-500 to-rose-600",
  amber: "from-amber-500 to-amber-600",
};

const bgColors: Record<Props["color"], string> = {
  blue: "bg-blue-50 dark:bg-blue-900/20",
  green: "bg-green-50 dark:bg-green-900/20",
  brand: "bg-brand-50 dark:bg-brand-900/20",
  rose: "bg-rose-50 dark:bg-rose-900/20",
  amber: "bg-amber-50 dark:bg-amber-900/20",
};

export function StatCard({ emoji, label, value, description, color }: Props) {
  return (
    <article className={`group animate-fadeIn rounded-2xl border border-opacity-20 p-5 shadow-card transition hover:shadow-lg hover:scale-105 dark:shadow-card-dark sm:p-6 ${bgColors[color]}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">{label}</p>
          <p className="mt-2 font-heading text-3xl font-bold text-slate-800 dark:text-white">{value}</p>
          {description && <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{description}</p>}
        </div>
        <div className={`rounded-xl bg-gradient-to-br ${colorGradients[color]} p-3 text-2xl shadow-lg`}>{emoji}</div>
      </div>
    </article>
  );
}
