import { StatCard } from "./StatCard";

type Stats = {
  total: number;
  done: number;
  inProgress: number;
  late: number;
  progress: number;
};

export function StatsCards({ stats }: { stats: Stats }) {
  return (
    <section className="grid gap-3 animate-slideUp sm:grid-cols-2 lg:grid-cols-5">
      <StatCard emoji="📊" label="Total" value={stats.total} color="blue" description="Tâches totales" />
      <StatCard emoji="✅" label="Terminées" value={stats.done} color="green" description={`${stats.done} complétées`} />
      <StatCard emoji="🚀" label="En cours" value={stats.inProgress} color="brand" description="À travailler" />
      <StatCard emoji="⏰" label="En retard" value={stats.late} color="rose" description={`${stats.late} urgentes`} />
      <StatCard emoji="📈" label="Progression" value={`${stats.progress}%`} color="amber" description="Tâches terminées" />
    </section>
  );
}
