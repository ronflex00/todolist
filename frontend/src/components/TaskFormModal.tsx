import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES } from "../constants/categories";
import type { Task, TaskPayload } from "../types/task";
import { CategoryPill } from "./CategoryPill";

type Props = {
  open: boolean;
  initialTask?: Task | null;
  onClose: () => void;
  onSubmit: (payload: TaskPayload) => Promise<void>;
};

const EMPTY_FORM: TaskPayload = {
  title: "",
  description: "",
  status: "TODO",
  priority: "MEDIUM",
  dueDate: "",
  category: "",
};

export function TaskFormModal({ open, initialTask, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<TaskPayload>(EMPTY_FORM);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!initialTask) {
      setForm(EMPTY_FORM);
      return;
    }

    setForm({
      title: initialTask.title,
      description: initialTask.description ?? "",
      status: initialTask.status,
      priority: initialTask.priority,
      dueDate: initialTask.dueDate ? initialTask.dueDate.slice(0, 10) : "",
      category: initialTask.category ?? "",
    });
  }, [initialTask]);

  if (!open) return null;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await onSubmit({
        ...form,
        dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
        description: form.description?.trim() || null,
        category: form.category?.trim() || null,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 animate-fadeIn overflow-y-auto">
      <form className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl transition dark:bg-slate-800 animate-slideUp my-8" onSubmit={handleSubmit}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
            {initialTask ? "✏️ Modifier la tâche" : "➕ Nouvelle tâche"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5">
          {/* Titre */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Titre de la tâche *</label>
            <input
              required
              className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-800 transition placeholder:text-slate-400 hover:border-brand-400 focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder:text-slate-500"
              placeholder="Exemple: Terminer le rapport de projet"
              value={form.title}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Description</label>
            <textarea
              className="w-full h-20 rounded-lg border border-slate-200 px-4 py-2.5 text-slate-800 transition placeholder:text-slate-400 hover:border-brand-400 focus:border-brand-500 focus:outline-none resize-none dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder:text-slate-500"
              placeholder="Ajoute des détails pour t'aider plus tard..."
              value={form.description ?? ""}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            />
          </div>

          {/* Grille: Statut, Priorité, Date */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Statut</label>
              <select
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-800 transition hover:border-brand-400 focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                value={form.status}
                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value as Task["status"] }))}
              >
                <option value="TODO">📋 À faire</option>
                <option value="IN_PROGRESS">🚀 En cours</option>
                <option value="DONE">✅ Terminée</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Priorité</label>
              <select
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-800 transition hover:border-brand-400 focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                value={form.priority}
                onChange={(event) => setForm((prev) => ({ ...prev, priority: event.target.value as Task["priority"] }))}
              >
                <option value="LOW">📌 Basse</option>
                <option value="MEDIUM">⚡ Moyenne</option>
                <option value="HIGH">🔥 Haute</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Deadline</label>
              <input
                type="date"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-slate-800 transition hover:border-brand-400 focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                value={form.dueDate?.slice(0, 10) ?? ""}
                onChange={(event) => setForm((prev) => ({ ...prev, dueDate: event.target.value }))}
              />
            </div>
          </div>

          {/* Catégorie - Boutons */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Catégorie</label>
            <div className="grid gap-2 grid-cols-2 sm:grid-cols-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, category: cat.label }))}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    form.category === cat.label
                      ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                      : "border border-slate-200 bg-white text-slate-700 hover:border-brand-400 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
                  }`}
                >
                  {cat.emoji} {cat.label}
                </button>
              ))}
            </div>
            {form.category && (
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                Sélectionné: <CategoryPill category={form.category} size="sm" />
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            className="rounded-lg border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-95 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            onClick={onClose}
          >
            Annuler
          </button>
          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:shadow-lg active:scale-95 disabled:opacity-50 dark:from-brand-700 dark:to-brand-600"
            disabled={loading}
          >
            {loading ? "⏳ Enregistrement..." : "💾 Enregistrer"}
          </button>
        </div>
      </form>
    </div>
  );
}
