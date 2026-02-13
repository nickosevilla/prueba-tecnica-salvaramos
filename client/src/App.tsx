import { useState, useEffect, useCallback } from "react";
import { fetchAssignees, fetchTasks } from "./api";
import type { Assignee, Task } from "./types/api";
import { TaskFilter } from "./components/TaskFilter";
import { TaskCard } from "./components/TaskCard";
import { CreateTaskForm } from "./components/CreateTaskForm";

function App() {
  const [assignees, setAssignees] = useState<Assignee[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterAssigneeId, setFilterAssigneeId] = useState<number | "">("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargamos responsables una sola vez; el filtro de tareas se aplica en el backend.
  const loadAssignees = useCallback(async () => {
    try {
      const data = await fetchAssignees();
      setAssignees(data);
    } catch (e) {
      console.error(e);
      setError("No se pudieron cargar los responsables.");
    }
  }, []);

  const loadTasks = useCallback(async () => {
    try {
      setError(null);
      // Pasamos assigneeId al backend para no traer todas las tareas y filtrar en el cliente.
      const assigneeId = filterAssigneeId === "" ? undefined : filterAssigneeId;
      const data = await fetchTasks(assigneeId);
      setTasks(data);
    } catch (e) {
      console.error(e);
      setError("No se pudieron cargar las tareas. ¿Está el backend en http://localhost:3000?");
    } finally {
      setLoading(false);
    }
  }, [filterAssigneeId]);

  useEffect(() => {
    loadAssignees();
  }, [loadAssignees]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-2xl px-4">
        <h1 className="mb-8 text-2xl font-semibold text-gray-900">
          Gestor de Tareas
        </h1>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        <div className="mb-8">
          <CreateTaskForm assignees={assignees} onCreated={loadTasks} />
        </div>

        <div className="mb-4">
          <TaskFilter
            assignees={assignees}
            value={filterAssigneeId}
            onChange={setFilterAssigneeId}
          />
        </div>

        <section>
          <h2 className="mb-3 text-lg font-medium text-gray-800">Lista de tareas</h2>
          {loading ? (
            <p className="text-gray-500">Cargando tareas...</p>
          ) : tasks.length === 0 ? (
            <p className="rounded-lg border border-gray-200 bg-white p-4 text-gray-500">
              No hay tareas.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {tasks.map((task) => (
                <li key={task.id}>
                  <TaskCard task={task} onStatusUpdated={loadTasks} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
