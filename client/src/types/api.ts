export type TaskStatus = "pending" | "done" | "cancelled";

export interface Assignee {
  id: number;
  name: string;
}

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
  assigneeId: number;
  assignee: Assignee;
}

export interface CreateTaskPayload {
  title: string;
  assigneeId: number;
}

export interface UpdateTaskStatusPayload {
  status: TaskStatus;
}
