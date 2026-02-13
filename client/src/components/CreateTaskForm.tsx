import { useState, type FormEvent } from "react";
import type { Assignee } from "../types/api";
import { createTask } from "../api";

interface CreateTaskFormProps {
  assignees: Assignee[];
  onCreated: () => void;
}

export function CreateTaskForm({ assignees, onCreated }: CreateTaskFormProps) {
  const [title, setTitle] = useState("");
  const [assigneeId, setAssigneeId] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    // Validamos en cliente para feedback inmediato; el backend también valida.
    if (!title.trim()) {
      setError("El título es obligatorio.");
      return;
    }
    if (assigneeId === "") {
      setError("Elige un responsable.");
      return;
    }
    setLoading(true);
    try {
      await createTask({ title: title.trim(), assigneeId });
      setTitle("");
      setAssigneeId("");
      onCreated();
    } catch (err) {
      // Si el backend devolvió un mensaje en el body, lo mostramos; si no, mensaje genérico.
      setError(err instanceof Error ? err.message : "Error al crear la tarea.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-medium text-gray-900">Nueva tarea</h2>
      {error && (
        <p className="mb-3 rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>
      )}
      <div className="mb-3 flex flex-col gap-1">
        <label htmlFor="new-task-title" className="text-sm font-medium text-gray-700">
          Título
        </label>
        <input
          id="new-task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Revisar documentación"
          className="rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          disabled={loading}
        />
      </div>
      <div className="mb-4 flex flex-col gap-1">
        <label htmlFor="new-task-assignee" className="text-sm font-medium text-gray-700">
          Responsable
        </label>
        <select
          id="new-task-assignee"
          value={assigneeId}
          onChange={(e) => setAssigneeId(e.target.value === "" ? "" : Number(e.target.value))}
          className="rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          disabled={loading}
        >
          <option value="">Seleccionar...</option>
          {assignees.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Creando..." : "Crear Tarea"}
      </button>
    </form>
  );
}
