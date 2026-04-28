type Props = {
  emoji: string;
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export function EmptyState({ emoji, title, subtitle, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-gradient-to-br from-slate-50 to-white py-12 px-4 text-center dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
      <p className="mb-3 text-5xl">{emoji}</p>
      <h3 className="mb-1 font-heading text-lg font-semibold text-slate-800 dark:text-white">{title}</h3>
      {subtitle && <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>}
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-2 text-sm font-semibold text-white transition hover:shadow-lg active:scale-95 dark:from-brand-700 dark:to-brand-600"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
