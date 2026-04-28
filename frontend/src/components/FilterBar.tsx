import type { ChangeEvent } from "react";

type Props = {
  statusFilter: string;
  onStatusChange: (value: string) => void;
  highPriorityOnly: boolean;
  onHighPriorityToggle: (value: boolean) => void;
  search: string;
  onSearchChange: (value: string) => void;
  sortByDueDate: "asc" | "desc";
  onSortChange: (value: "asc" | "desc") => void;
};

export function FilterBar({
  statusFilter,
  onStatusChange,
  highPriorityOnly,
  onHighPriorityToggle,
  search,
  onSearchChange,
  sortByDueDate,
  onSortChange,
}: Props) {
  return (
    <div className="animate-fadeIn space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition dark:border-slate-700 dark:bg-slate-800 dark:shadow-card-dark sm:p-6">
      {/* Titre */}
      <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">🔍 Filtres & Recherche</h2>

      {/* Barre de recherche */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-400 mb-2">Recherche</label>
        <input
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-800 transition placeholder:text-slate-400 hover:border-brand-400 focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 dark:placeholder:text-slate-500"
          placeholder="🔍 Par titre ou description..."
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value)}
        />
      </div>

      {/* Grille filtres */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Statut */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-400 mb-2">Statut</label>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition hover:border-brand-400 focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="ALL">📋 Toutes</option>
            <option value="TODO">✏️ À faire</option>
            <option value="IN_PROGRESS">🚀 En cours</option>
            <option value="DONE">✅ Terminées</option>
          </select>
        </div>

        {/* Tri */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-400 mb-2">Tri (Deadline)</label>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition hover:border-brand-400 focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
            value={sortByDueDate}
            onChange={(event) => onSortChange(event.target.value as "asc" | "desc")}
          >
            <option value="asc">📅 La plus proche</option>
            <option value="desc">📅 La plus lointaine</option>
          </select>
        </div>

        {/* Priorité */}
        <label className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition cursor-pointer hover:border-brand-400 hover:bg-brand-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600">
          <input
            type="checkbox"
            checked={highPriorityOnly}
            onChange={(event) => onHighPriorityToggle(event.target.checked)}
            className="w-4 h-4 cursor-pointer"
          />
          <span>🔥 Haute priorité</span>
        </label>

        {/* Reset */}
        <button
          onClick={() => {
            onStatusChange("ALL");
            onSearchChange("");
            onHighPriorityToggle(false);
            onSortChange("asc");
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-95 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          🔄 Réinitialiser
        </button>
      </div>
    </div>
  );
}
