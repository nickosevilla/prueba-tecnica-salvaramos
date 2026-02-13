import type { Assignee, Task, CreateTaskPayload, UpdateTaskStatusPayload } from "./types/api";

const BASE_URL = "http://localhost:3000";

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    // El backend devuelve { error: "mensaje" }; así el usuario ve el mensaje real.
    throw new Error((err as { error?: string }).error ?? "Error en la petición");
  }
  return res.json() as Promise<T>;
}

export async function fetchAssignees(): Promise<Assignee[]> {
  return request<Assignee[]>("/assignees");
}

// Filtrado por assigneeId en el backend para no traer datos innecesarios.
export async function fetchTasks(assigneeId?: number): Promise<Task[]> {
  const query = assigneeId != null ? `?assigneeId=${assigneeId}` : "";
  return request<Task[]>(`/tasks${query}`);
}

export async function createTask(payload: CreateTaskPayload): Promise<Task> {
  return request<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateTaskStatus(
  taskId: number,
  payload: UpdateTaskStatusPayload
): Promise<Task> {
  return request<Task>(`/tasks/${taskId}/status`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}
