import { useTheme } from "../hooks/useTheme";

type Props = {
  userName: string;
  onNewTask: () => void;
  onLogout: () => void;
};

export function DashboardHeader({ userName, onNewTask, onLogout }: Props) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="animate-slideUp rounded-3xl bg-gradient-to-r from-brand-600 via-brand-500 to-brand-400 p-6 text-white shadow-card transition-shadow dark:shadow-card-dark sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Greeting & Title */}
        <div className="flex-1">
          <p className="text-sm text-brand-100">👋 Bonjour {userName},</p>
          <h1 className="mt-1 font-heading text-3xl font-bold sm:text-4xl">✨ TaskFlow</h1>
          <p className="mt-2 text-sm text-brand-100">Organise tes priorités et avance étape par étape.</p>
        </div>

        {/* Right: Actions */}
        <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:flex-col sm:gap-3">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white/25 active:scale-95"
            title={theme === "light" ? "Mode sombre" : "Mode clair"}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button
            onClick={onNewTask}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white/25 active:scale-95"
          >
            ➕ <span className="hidden sm:inline">Nouvelle tâche</span>
          </button>

          <button
            onClick={onLogout}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold transition hover:bg-white/10 active:scale-95"
          >
            👋 <span className="hidden sm:inline">Déconnexion</span>
          </button>
        </div>
      </div>
    </header>
  );
}
