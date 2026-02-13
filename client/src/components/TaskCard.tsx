import type { Task, TaskStatus } from "../types/api";
import { updateTaskStatus } from "../api";

interface TaskCardProps {
  task: Task;
  onStatusUpdated: () => void;
}

// Etiquetas en español; los valores del enum se mantienen en inglés por consistencia con el backend.
const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pendiente",
  done: "Realizada",
  cancelled: "Cancelada",
};

const STATUS_COLORS: Record<TaskStatus, string> = {
  pending: "bg-gray-200 text-gray-800",
  done: "bg-green-200 text-green-800",
  cancelled: "bg-red-200 text-red-800",
};

const STATUS_OPTIONS: TaskStatus[] = ["pending", "done", "cancelled"];

export function TaskCard({ task, onStatusUpdated }: TaskCardProps) {
  const handleStatusChange = async (newStatus: TaskStatus) => {
    try {
      await updateTaskStatus(task.id, { status: newStatus });
      onStatusUpdated();
    } catch (e) {
      // Solo logueamos; si quisiéramos mostrar toast al usuario, sería aquí.
      console.error(e);
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-medium text-gray-900">{task.title}</h3>
        <span
          className={`rounded px-2 py-0.5 text-sm font-medium ${STATUS_COLORS[task.status]}`}
        >
          {STATUS_LABELS[task.status]}
        </span>
      </div>
      <p className="mb-3 text-sm text-gray-600">
        Responsable: <span className="font-medium">{task.assignee.name}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => handleStatusChange(status)}
            disabled={task.status === status}
            className={`rounded border px-2 py-1 text-sm transition ${
              task.status === status
                ? "cursor-default border-gray-300 bg-gray-100 text-gray-500"
                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {STATUS_LABELS[status]}
          </button>
        ))}
      </div>
    </div>
  );
}
