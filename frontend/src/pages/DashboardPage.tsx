import { useEffect, useMemo, useState } from "react";
import { DashboardHeader } from "../components/DashboardHeader";
import { EmptyState } from "../components/EmptyState";
import { FilterBar } from "../components/FilterBar";
import { FloatingActionButton } from "../components/FloatingActionButton";
import { ProgressOverview } from "../components/ProgressOverview";
import { StatsCards } from "../components/StatsCards";
import { TaskCard } from "../components/TaskCard";
import { TaskFormModal } from "../components/TaskFormModal";
import { useAuth } from "../hooks/useAuth";
import {
  createTaskRequest,
  deleteTaskRequest,
  listTasksRequest,
  updateTaskRequest,
  updateTaskStatusRequest,
} from "../services/taskService";
import type { Task, TaskPayload } from "../types/task";
import { isTaskLate } from "../utils/task";

export function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [sortByDueDate, setSortByDueDate] = useState<"asc" | "desc">("asc");
  const [highPriorityOnly, setHighPriorityOnly] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [error, setError] = useState("");
  const { user, logout } = useAuth();

  const fetchTasks = async () => {
    try {
      setError("");
      const data = await listTasksRequest({
        status: statusFilter === "ALL" ? undefined : statusFilter,
        search: search || undefined,
        priority: highPriorityOnly ? "HIGH" : undefined,
        sortByDueDate,
      });
      setTasks(data);
    } catch {
      setError("Impossible de charger les tâches.");
    }
  };

  useEffect(() => {
    void fetchTasks();
  }, [statusFilter, search, highPriorityOnly, sortByDueDate]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((task) => task.status === "DONE").length;
    const inProgress = tasks.filter((task) => task.status === "IN_PROGRESS").length;
    const late = tasks.filter((task) => isTaskLate(task)).length;
    const progress = total === 0 ? 0 : Math.round((done / total) * 100);

    return { total, done, inProgress, late, progress };
  }, [tasks]);

  const handleCreateOrUpdate = async (payload: TaskPayload) => {
    if (editingTask) {
      await updateTaskRequest(editingTask.id, payload);
    } else {
      await createTaskRequest(payload);
    }
    setEditingTask(null);
    await fetchTasks();
  };

  const handleDelete = async (taskId: string) => {
    await deleteTaskRequest(taskId);
    await fetchTasks();
  };

  const handleStatusChange = async (taskId: string, status: Task["status"]) => {
    await updateTaskStatusRequest(taskId, status);
    await fetchTasks();
  };

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setOpenModal(true);
  };

  return (
    <main className="min-h-screen bg-[#f4f8f6] px-4 py-6 transition-colors dark:bg-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Premium Header */}
        <DashboardHeader
          userName={user?.name ?? "Utilisateur"}
          onLogout={logout}
          onNewTask={handleOpenCreateModal}
        />

        {/* Stats Overview */}
        <StatsCards stats={stats} />

        {/* Progress Section */}
        <ProgressOverview
          done={stats.done}
          total={stats.total}
        />

        {/* Filters */}
        <FilterBar
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          highPriorityOnly={highPriorityOnly}
          onHighPriorityToggle={setHighPriorityOnly}
          search={search}
          onSearchChange={setSearch}
          sortByDueDate={sortByDueDate}
          onSortChange={setSortByDueDate}
        />

        {/* Error Message */}
        {error && (
          <div className="rounded-lg bg-rose-50 p-4 text-sm text-rose-700 border border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800 animate-slideUp">
            <p className="font-semibold">⚠️ Erreur</p>
            <p className="mt-1">{error}</p>
          </div>
        )}

        {/* Task Grid or Empty State */}
        {tasks.length === 0 ? (
          <EmptyState
            emoji="📭"
            title="Aucune tâche pour ce filtre"
            subtitle="Crée une nouvelle tâche pour commencer ! ✨"
            action={{
              label: "➕ Nouvelle tâche",
              onClick: handleOpenCreateModal,
            }}
          />
        ) : (
          <section className="grid gap-4 animate-fadeIn sm:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task, idx) => (
              <div key={task.id} style={{ animationDelay: `${idx * 50}ms` }} className="animate-fadeIn">
                <TaskCard
                  task={task}
                  onEdit={(targetTask) => {
                    setEditingTask(targetTask);
                    setOpenModal(true);
                  }}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              </div>
            ))}
          </section>
        )}
      </div>

      {/* Mobile Floating Action Button */}
      <FloatingActionButton onClick={handleOpenCreateModal} />

      {/* Task Form Modal */}
      <TaskFormModal
        open={openModal}
        initialTask={editingTask}
        onClose={() => {
          setOpenModal(false);
          setEditingTask(null);
        }}
        onSubmit={handleCreateOrUpdate}
      />
    </main>
  );
}
