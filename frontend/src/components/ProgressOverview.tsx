type Props = {
  done: number;
  total: number;
};

export function ProgressOverview({ done, total }: Props) {
  const percentage = total === 0 ? 0 : Math.round((done / total) * 100);

  const getMessage = () => {
    if (percentage === 0) return "On commence doucement...";
    if (percentage < 50) return "Tu es en bonne voie ! 💪";
    if (percentage < 100) return "Presque là, continue ! 🎯";
    return "Bravo, tout est terminé ! 🎉";
  };

  return (
    <div className="rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-blue-50 p-6 dark:border-brand-700 dark:from-brand-900/20 dark:via-slate-800 dark:to-slate-900">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-white">Progression</h3>
        <span className="text-2xl font-bold text-brand-600 dark:text-brand-400">{percentage}%</span>
      </div>

      <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="h-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all duration-500 dark:from-brand-600 dark:to-brand-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400">{getMessage()}</p>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
        {done} sur {total} tâches terminées
      </p>
    </div>
  );
}
